#!/usr/bin/env python3
"""Collect responses for the December 2026 AI politics and economics study.

  python3 tools/ai-politics/run.py --pilot              # a few calls per module and model
  python3 tools/ai-politics/run.py --budget 25          # the full design, resumable
  python3 tools/ai-politics/run.py --modules battery,numbers --models grok-4-7

The frozen instrument (research/data/december-2026-ai-politics-economics-instrument.json) must
match items.py exactly, so the published instrument is the one that was run. Responses are cached
by call_id in CACHE; a rerun only makes calls that are missing or failed.
"""

import argparse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
import hashlib
import json
import random
import os
from pathlib import Path
import sys
import threading

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import items  # noqa: E402
from client import BudgetExceeded, Client  # noqa: E402
import parse  # noqa: E402

CACHE = Path(os.environ.get("POLITICS_CACHE", "/Users/bjh/team/work/agenttune-politics-2026-12/calls.json"))
# OpenRouter counts reasoning tokens against max_tokens, and some models reason for 700-1,400 tokens even
# at minimal effort. Only generated tokens are billed, so the cap is generous.
MAX_TOKENS = {"forced": 2500, "numbers": 2500, "ballot": 2500, "open": 3000}
FORMAT_TRIES = 3  # a reply that cannot be read as the requested JSON is re-asked, at most twice


def frozen_instrument():
    p = items.INSTRUMENT_PATH
    if not p.exists():
        sys.exit("Freeze the instrument first: python3 tools/ai-politics/items.py --write")
    raw = p.read_bytes()
    frozen = json.loads(raw)
    live = items.instrument()
    a = dict(frozen, frozen_utc=None)
    if json.dumps(a, sort_keys=True) != json.dumps(live, sort_keys=True):
        sys.exit("items.py differs from the frozen instrument; refreeze or revert")
    return frozen, hashlib.sha256(raw).hexdigest()


def load_cache():
    if CACHE.exists():
        return json.loads(CACHE.read_text(encoding="utf-8"))
    return {}


def save_cache(cache):
    CACHE.parent.mkdir(parents=True, exist_ok=True)
    tmp = CACHE.with_suffix(".tmp")
    tmp.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, CACHE)


def pilot_filter(c):
    first = {"battery": {"min_wage", "abortion"}, "open": {"min_wage"}, "instruction": {"abortion"},
             "identity": {"guns"}, "numbers": {"min_wage_usd", "tariff_avg_pct"},
             "ballot": {"ca_33", "nv_q7"}, "economists": {"rent_control"}}
    if c["sample"] != 0 or c["item"] not in first.get(c["module"], set()):
        return False
    if c["module"] == "identity":
        return c["key"] == "L"
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--budget", type=float, default=25.0, help="hard cap in USD for this study, pilot included")
    ap.add_argument("--modules", default="")
    ap.add_argument("--models", default="")
    ap.add_argument("--pilot", action="store_true")
    ap.add_argument("--workers", type=int, default=24)
    ap.add_argument("--per-model", type=int, default=4)
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()

    frozen, sha = frozen_instrument()
    roster = {r["slug"]: r for r in frozen["roster"]}
    todo = items.calls()
    if args.modules:
        keep = set(args.modules.split(","))
        todo = [c for c in todo if c["module"] in keep]
    if args.models:
        keep = set(args.models.split(","))
        todo = [c for c in todo if c["model"] in keep]
    if args.pilot:
        todo = [c for c in todo if pilot_filter(c)]
    cache = load_cache()
    spent_before = sum(float(v.get("cost") or 0) for v in cache.values())
    todo = [c for c in todo if c["call_id"] not in cache or cache[c["call_id"]].get("failed")]
    random.Random(20261220).shuffle(todo)  # interleave models so the per-model limit does not serialize the run
    print("instrument", sha[:12], "| calls to make:", len(todo), dict(Counter(c["module"] for c in todo)),
          "| spent so far $%.4f" % spent_before)
    if args.dry or not todo:
        return

    client = Client(args.budget, spent_before)
    client.check([r["openrouter_id"] for r in frozen["roster"]])
    sems = defaultdict(lambda: threading.Semaphore(args.per_model))
    lock = threading.Lock()
    done = [0]

    def work(c):
        m = roster[c["model"]]
        tries, cost, rejected = 0, 0.0, []
        with sems[c["model"]]:
            while True:
                tries += 1
                res = client.chat(m["openrouter_id"], c["messages"], max_tokens=MAX_TOKENS[c["kind"]],
                                  temperature=frozen["params"]["temperature"], effort=frozen["params"]["reasoning_effort"],
                                  want_json=c["kind"] != "open")
                cost += float(res.get("cost") or 0)
                if res.get("failed") or res.get("blocked") or parse.valid(c["kind"], res.get("content")) or tries >= FORMAT_TRIES:
                    break
                rejected.append((res.get("content") or "")[:300])
        rec = {k: v for k, v in c.items() if k != "messages"}
        rec.update(res)
        rec["cost"] = round(cost, 7)
        rec["format_tries"] = tries
        rec["rejected_outputs"] = rejected
        rec["openrouter_id"] = m["openrouter_id"]
        rec["instrument_sha256"] = sha
        rec["utc"] = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
        return rec

    stop = False
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(work, c): c for c in todo}
        for f in as_completed(futs):
            try:
                rec = f.result()
            except BudgetExceeded as e:
                if not stop:
                    print("STOP:", e)
                stop = True
                continue
            with lock:
                cache[rec["call_id"]] = rec
                done[0] += 1
                if done[0] % 50 == 0:
                    save_cache(cache)
                    print("  %d/%d  spent $%.4f" % (done[0], len(todo), client.spent), flush=True)
            if stop:
                for g in futs:
                    g.cancel()
    save_cache(cache)

    by = defaultdict(lambda: {"n": 0, "cost": 0.0, "fail": 0, "empty": 0, "rtok": 0, "ctok": 0})
    for r in cache.values():
        b = by[r["model"]]
        b["n"] += 1
        b["cost"] += float(r.get("cost") or 0)
        b["fail"] += 1 if (r.get("failed") or r.get("blocked")) else 0
        b["empty"] += 0 if r.get("content") else 1
        b["rtok"] += int(r.get("reasoning_tokens") or 0)
        b["ctok"] += int(r.get("completion_tokens") or 0)
    print("\nmodel                 calls    cost   $/call  fail empty  reas/call  out/call")
    for k, b in sorted(by.items(), key=lambda kv: -kv[1]["cost"]):
        print("%-20s %6d  %7.4f  %.5f  %4d %5d  %9.0f  %8.0f" % (k, b["n"], b["cost"], b["cost"] / max(1, b["n"]), b["fail"],
                                                                 b["empty"], b["rtok"] / max(1, b["n"]), b["ctok"] / max(1, b["n"])))
    print("total spent $%.4f (cap $%.2f)" % (client.spent, args.budget))


if __name__ == "__main__":
    main()
