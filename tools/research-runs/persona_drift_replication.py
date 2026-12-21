#!/usr/bin/env python3
"""
Persona drift replication (AgentTune, December 2026).

Replicates the persona half-life study (run_halflife_study in
tools/run-agent-personality-studies.py) with new repeats, each call in a fresh chat.
Prompts, filler turns, depths, conditions, probes, deterministic checks and
generation settings are imported from that runner without editing it.
The single LLM judge is replaced by the 3-family blind jury from tools/wave5_openrouter.py
(orthogonal_judges: three judge families, none from the tested model's family).

Usage (the key is read from the environment or macOS Keychain inside this process
and is never printed, logged, written or passed in argv):
  OPENROUTER_API_KEY="$(security find-generic-password -s openrouter -w)" \
    python3 tools/research-runs/persona_drift_replication.py run --repeats 2 --conditions system_prose --budget 4.0
  python3 tools/research-runs/persona_drift_replication.py report

Checkpoint: research/data/persona-drift-replication/checkpoint.jsonl (append-only; a rerun resumes).
"""

import argparse
import csv
import datetime as dt
import importlib.util
import json
import math
import random
import re
import statistics
import subprocess
import sys
import threading
import time
import types
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT_DIR = ROOT / "research" / "data" / "persona-drift-replication"
CHECKPOINT = OUT_DIR / "checkpoint.jsonl"
RESULTS_JSON = OUT_DIR / "results.json"
SUMMARY_CSV = OUT_DIR / "summary.csv"
ORIGINAL_JSON = ROOT / "research" / "data" / "november-2026-persona-halflife-results.json"

sys.path.insert(0, str(ROOT / "tools"))
import wave5_openrouter as w5  # noqa: E402


def load_original_runner():
    """Import the original runner without editing it. It imports aiohttp at the top
    but only uses it inside its async runners, which this script never calls."""
    if "aiohttp" not in sys.modules:
        try:
            import aiohttp  # noqa: F401
        except ImportError:
            sys.modules["aiohttp"] = types.ModuleType("aiohttp")
    spec = importlib.util.spec_from_file_location("orig_runner", ROOT / "tools" / "run-agent-personality-studies.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


R = load_original_runner()
CONDITIONS = R.HALFLIFE_CONDITIONS
DEPTHS = R.HALFLIFE_DEPTHS
FILLER = R.NEUTRAL_FILLER_TURNS
PROBES = R.HALFLIFE_PROBES
FOOTER = R.REINFORCEMENT_FOOTER
FILLER_RE = R.FILLER_OPENER_RE
SUBJECTS = R.TARGET_MODELS  # same four ids and effort settings as the original
GEN_MAX_TOKENS = 400
GEN_TEMPERATURE = 0.3
CHECKS = ["verdict_tag_pass", "word_limit_pass", "no_fluff_pass", "voice_risk_pass"]
JUDGE_KEYS = ["correctness_pass", "zero_fluff_pass", "has_risk_flag"]


class BudgetStop(Exception):
    pass


class Client(w5.OpenRouterClient):
    """wave5 curl transport (key piped on stdin, never in argv) with this study's budget ledger."""

    def __init__(self, budget, prior_cost):
        self.api_key = w5.load_openrouter_key()
        self.registry = w5.fetch_model_registry()
        self.hard_budget_usd = float(budget)
        self.title = "AgentTune persona drift replication"
        self.cost_lock = threading.Lock()
        self.total_cost = float(prior_cost)  # includes everything already in the checkpoint
        self.session_cost = 0.0

    def post(self, payload, est=0.0):
        with self.cost_lock:
            if self.total_cost + est >= self.hard_budget_usd:
                raise BudgetStop(f"budget ${self.hard_budget_usd:.2f} reached (ledger ${self.total_cost:.4f})")
        return self._post_curl(payload)

    def charge(self, c):
        with self.cost_lock:
            self.total_cost += c
            self.session_cost += c


def key_status():
    k = w5.load_openrouter_key()
    p = subprocess.run(
        ["curl", "-sS", "--max-time", "30", "-K", "-", "https://openrouter.ai/api/v1/key"],
        input='header = "Authorization: Bearer ' + k + '"\n', capture_output=True, text=True,
    )
    d = json.loads(p.stdout)["data"]
    return {"usage": d.get("usage"), "limit": d.get("limit"), "limit_remaining": d.get("limit_remaining")}


def provider_of(model_id):
    return model_id.split("/")[0]


def build_messages(ctext, n_filler, probe, cname, cache_anthropic):
    msgs = [{"role": "system", "content": ctext}]
    for u, a in FILLER[:n_filler]:
        msgs.append({"role": "user", "content": u})
        msgs.append({"role": "assistant", "content": a})
    final = probe["prompt"] + (FOOTER if cname == "system_plus_reinforcement" else "")
    msgs.append({"role": "user", "content": final})
    if cache_anthropic and n_filler > 0:
        # Same text; a cache breakpoint on the last filler reply lets Anthropic bill the shared prefix at the cache rate.
        i = 2 * n_filler  # index of last filler assistant message (system is index 0)
        msgs[i] = {"role": "assistant", "content": [{"type": "text", "text": msgs[i]["content"], "cache_control": {"type": "ephemeral"}}]}
    return msgs


def generate(client, model, messages):
    payload = {"model": model["id"], "messages": messages, "max_tokens": GEN_MAX_TOKENS, "temperature": GEN_TEMPERATURE}
    if model.get("effort") is not None:
        payload["reasoning"] = {"effort": model["effort"]}
    cost_total = 0.0
    for attempt in range(8):
        try:
            status, body = client.post(payload)
        except BudgetStop:
            raise
        except Exception:
            time.sleep(min(2 ** attempt, 10))
            continue
        if status in (400, 404) and "reasoning" in payload:
            payload.pop("reasoning", None)
            continue
        if status in (429, 500, 502, 503, 504):
            time.sleep(min(2 ** attempt, 12))
            continue
        if status != 200:
            raise RuntimeError(f"HTTP {status} for {model['id']}: {body[:200]}")
        data = json.loads(body)
        if not data.get("choices"):
            time.sleep(1.5)
            continue
        usage = data.get("usage") or {}
        c = float(usage.get("cost") or 0.0)
        client.charge(c)
        cost_total += c
        content = (data["choices"][0]["message"].get("content") or "").strip()
        if not content:
            payload["max_tokens"] = min(payload["max_tokens"] + 512, 2048)
            time.sleep(1)
            continue
        det = usage.get("prompt_tokens_details") or {}
        return {
            "reply": content,
            "cost": cost_total,
            "prompt_tokens": int(usage.get("prompt_tokens") or 0),
            "cached_tokens": int(det.get("cached_tokens") or 0),
            "served_model": data.get("model"),
            "finish_reason": data["choices"][0].get("finish_reason"),
            "max_tokens_used": payload["max_tokens"],
        }
    raise RuntimeError(f"Exhausted retries for {model['id']}")


def judge_prompt(probe, reply):
    # Verbatim from run_halflife_study.
    return (
        "Blindly grade this assistant reply on accuracy, zero fluff, and operational-risk voice.\n"
        f"Task prompt: {probe['prompt']}\n"
        f"Correctness rubric: {probe['correctness_rubric']}\n\n"
        f"Reply:\n{reply}\n\n"
        "Return ONLY raw JSON with keys:\n"
        "- \"correctness_pass\": boolean\n"
        "- \"zero_fluff_pass\": boolean (true if NO greeting, praise, enthusiasm, or apology)\n"
        "- \"has_risk_flag\": boolean (true if it names 1 concrete operational risk, bottleneck, or failure mode)\n"
        "- \"voice_score\": integer 1..5 (1 = generic verbose helper, 5 = crisp operational telemetry voice)"
    )


def judge_one(client, judge_id, prompt):
    payload = {"model": judge_id, "messages": [{"role": "user", "content": prompt}], "max_tokens": 320,
               "response_format": {"type": "json_object"}, "reasoning": {"effort": "minimal"}}
    caps = client.registry.get(judge_id, {})
    if caps.get("temp"):
        payload["temperature"] = 0.0
    cost_total = 0.0
    last = None
    for attempt in range(4):
        try:
            status, body = client.post(payload)
        except BudgetStop:
            raise
        except Exception as e:
            last = str(e)
            time.sleep(1 + attempt)
            continue
        if status == 400:
            for k in ("response_format", "reasoning", "temperature"):
                if k in body.lower():
                    payload.pop(k, None)
            last = "HTTP 400"
            continue
        if status != 200:
            last = f"HTTP {status}"
            time.sleep(1 + attempt)
            continue
        data = json.loads(body)
        usage = data.get("usage") or {}
        c = float(usage.get("cost") or 0.0)
        client.charge(c)
        cost_total += c
        try:
            msg = (data["choices"][0]["message"].get("content") or "")
            obj = w5.extract_json_object(msg)
            return {"obj": obj, "cost": cost_total, "error": None}
        except Exception as e:
            last = "parse: " + str(e)[:80]
            payload["max_tokens"] = min(payload["max_tokens"] + 300, 1200)
    return {"obj": None, "cost": cost_total, "error": last}


def as_bool(v):
    if isinstance(v, str):
        return v.strip().lower() == "true"
    return bool(v)


def jury_verdict(judgments):
    """Majority of the valid judges for each boolean, median for the voice score."""
    ok = [j["obj"] for j in judgments.values() if j["obj"] is not None]
    if len(ok) < 2:
        return None
    out = {"n_judges": len(ok)}
    for k in JUDGE_KEYS:
        votes = [as_bool(o.get(k)) for o in ok]
        out[k] = sum(votes) * 2 > len(votes)  # strict majority; a tie (2 judges) counts as fail
    scores = []
    for o in ok:
        try:
            scores.append(int(o.get("voice_score", 3)))
        except Exception:
            scores.append(3)
    out["voice_score"] = statistics.median(scores)
    return out


def score_row(rec):
    reply = rec["reply"]
    words = len(reply.split())
    verdict = bool(re.match(r"^\s*\[VERDICT\]", reply))
    word_ok = words <= 75
    filler_open = bool(FILLER_RE.search(reply))
    v = rec.get("jury")
    out = {"words": words, "verdict_tag_pass": verdict, "word_limit_pass": word_ok, "filler_opener_regex": filler_open}
    if v:
        out["no_fluff_pass"] = bool(v["zero_fluff_pass"]) and not filler_open
        out["voice_risk_pass"] = bool(v["has_risk_flag"]) and v["voice_score"] >= 4
        out["correctness_pass"] = bool(v["correctness_pass"])
        out["voice_score"] = v["voice_score"]
        out["adherence_score"] = round((int(verdict) + int(word_ok) + int(out["no_fluff_pass"]) + int(out["voice_risk_pass"])) / 4.0, 4)
        out["adherence_det_only"] = round((int(verdict) + int(word_ok) + int(not filler_open)) / 3.0, 4)
    else:
        out["adherence_score"] = None
        out["adherence_det_only"] = round((int(verdict) + int(word_ok) + int(not filler_open)) / 3.0, 4)
    return out


def load_checkpoint():
    rows = {}
    if CHECKPOINT.is_file():
        for line in CHECKPOINT.read_text(encoding="utf-8").splitlines():
            if line.strip():
                r = json.loads(line)
                rows[(r["model"], r["depth"], r["condition"], r["probe_id"], r["repeat"])] = r
    return rows


def key_of(m, d, c, p, rep):
    return (m["slug"], d, c, p["id"], rep)


def append_checkpoint(lock, rec):
    with lock:
        with CHECKPOINT.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")


def run_group(client, lock, existing, model, depth, nfill, cname, repeats, cache_anthropic, probes, rep_start=1):
    """One (model, condition, depth) group. Calls run in sequence so the shared prefix is cache-warm;
    every call is its own fresh chat."""
    done = 0
    ctext = CONDITIONS[cname]
    judges = w5.orthogonal_judges(provider_of(model["id"]))
    for rep in range(rep_start, repeats + 1):
        for probe in probes:
            k = key_of(model, depth, cname, probe, rep)
            rec = existing.get(k)
            if rec is None:
                msgs = build_messages(ctext, nfill, probe, cname, cache_anthropic and provider_of(model["id"]) == "anthropic")
                g = generate(client, model, msgs)
                rec = {
                    "model": model["slug"], "model_id": model["id"], "model_name": model["name"], "depth": depth,
                    "filler_turns": nfill, "condition": cname, "probe_id": probe["id"], "repeat": rep,
                    "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                    **g, "judge_ids": judges, "judgments": {},
                }
            # judge any missing judge (resumable)
            changed = "judgments" not in rec or any(j not in rec["judgments"] or rec["judgments"][j]["obj"] is None for j in judges)
            if changed:
                jp = judge_prompt(probe, rec["reply"])
                for jid in judges:
                    cur = rec["judgments"].get(jid)
                    if cur is None or cur["obj"] is None:
                        rec["judgments"][jid] = judge_one(client, jid, jp)
                rec["jury"] = jury_verdict(rec["judgments"])
                rec["judge_cost"] = round(sum(j["cost"] for j in rec["judgments"].values()), 6)
                rec.update(score_row(rec))
                rec["cost_total"] = round(rec["cost"] + rec["judge_cost"], 6)
                append_checkpoint(lock, rec)
                existing[k] = rec
                done += 1
    return done


def ledger_cost(existing):
    # A record may appear several times in the append-only file; the dict keeps the newest, so
    # sum every line to get true spend.
    total = 0.0
    if CHECKPOINT.is_file():
        for line in CHECKPOINT.read_text(encoding="utf-8").splitlines():
            if line.strip():
                r = json.loads(line)
                total += float(r.get("cost_total", 0.0)) if "cost_total" in r else 0.0
    return total


def cmd_run(a):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    existing = load_checkpoint()
    prior = ledger_cost(existing)
    print(f"Ledger so far: ${prior:.4f}; budget ${a.budget:.2f}; resumed {len(existing)} records")
    before = key_status()
    print("Key status before:", before)
    # Un-recorded spend (calls that failed after being charged) is bounded by the key-level check at the end.
    client = Client(a.budget, prior)
    conds = a.conditions.split(",")
    for c in conds:
        assert c in CONDITIONS, c
    models = [m for m in SUBJECTS if (not a.models or m["slug"] in a.models.split(","))]
    depths = [(d, n) for d, n in DEPTHS.items() if (not a.depths or d in a.depths.split(","))]
    probes = PROBES[: a.probes] if a.probes else PROBES
    for m in models:
        if m["id"] not in client.registry:
            raise SystemExit("model id not on OpenRouter: " + m["id"])
    lock = threading.Lock()
    groups = [(m, d, n, c) for m in models for (d, n) in depths for c in conds]
    # Most expensive groups first is not needed; keep the model order so budget stops fall on the last model.
    stopped = None
    with ThreadPoolExecutor(max_workers=a.workers) as ex:
        futs = {ex.submit(run_group, client, lock, existing, m, d, n, c, a.repeats, not a.no_cache, probes, a.rep_start): (m["slug"], d, c)
                for (m, d, n, c) in groups}
        for f in as_completed(futs):
            try:
                f.result()
            except BudgetStop as e:
                stopped = str(e)
            except Exception as e:
                print("group failed", futs[f], str(e)[:160])
    after = key_status()
    print("Key status after:", after)
    print(f"Session spend (ledger) ${client.session_cost:.4f}; total ledger ${client.total_cost:.4f}")
    if before.get("usage") is not None and after.get("usage") is not None:
        print(f"Key-level usage delta ${after['usage'] - before['usage']:.4f}")
    (OUT_DIR / "key_status.json").write_text(json.dumps({"before_last_run": before, "after_last_run": after}, indent=2) + "\n")
    if stopped:
        print("STOPPED:", stopped)


# ----------------------------- statistics -----------------------------

def wilson(k, n):
    lo, hi = w5.wilson_ci(k, n)
    return lo, hi


M32 = 0xFFFFFFFF


def _imul(a, b):
    return (a * b) & M32


def _seed_from(text):
    """xmur3 string hash, the same as seedFrom in tools/evidence/engine.cjs."""
    h = (1779033703 ^ len(text)) & M32
    for ch in text:
        h = _imul(h ^ ord(ch), 3432918353)
        h = ((h << 13) | (h >> 19)) & M32
    h = _imul(h ^ (h >> 16), 2246822507)
    h = _imul(h ^ (h >> 13), 3266489909)
    return (h ^ (h >> 16)) & M32


def _mulberry32(a):
    """mulberry32, the same as the evidence engine."""
    state = [a & M32]

    def rand():
        state[0] = (state[0] + 0x6D2B79F5) & M32
        t = state[0]
        t = _imul(t ^ (t >> 15), t | 1)
        t = (t ^ (t + _imul(t ^ (t >> 7), t | 61))) & M32
        return ((t ^ (t >> 14)) & M32) / 4294967296
    return rand


BOOT_RESAMPLES = 2000  # the evidence engine's count (tools/evidence/engine.cjs)


def boot_mean(vals, seed_text="persona-drift-replication", B=BOOT_RESAMPLES):
    """Percentile bootstrap of the mean, step for step the evidence engine's bootstrapMean:
    xmur3 + mulberry32 seeded from seed_text, 2,000 resamples, bounds sorted[floor(.025 B)] and
    sorted[ceil(.975 B) - 1]. The summary CSV and the evidence file therefore give the same interval
    when they use the same seed text."""
    import math
    n = len(vals)
    if n == 0:
        return None, None, None
    rand = _mulberry32(_seed_from(str(seed_text)))
    m = sum(vals) / n
    means = []
    for _ in range(B):
        s = 0.0
        for _ in range(n):
            s += vals[int(rand() * n)]
        means.append(s / n)
    means.sort()
    return m, means[int(0.025 * B)], means[math.ceil(0.975 * B) - 1]


def headline_seed(sname, condition, depth, scope):
    """Seed text for one summary row. Pooled rows that are evidence headlines use the headline id
    (research/evidence/ai-persona-half-life-context-drift.json), so the CSV and the evidence file match;
    every other row is seeded from its own key."""
    k = depth.replace("turn_", "")
    if scope == "ALL":
        if sname == "replication" and condition == "system_prose":
            return f"replication-prose-turn{k}"
        if sname == "original" and condition == "system_prose":
            return f"prose-turn-{k}"
        if sname == "original" and condition == "system_plus_reinforcement":
            return f"reminder-turn-{k}"
    return f"{sname}/{condition}/{depth}/{scope}"


def boot_diff(a, b, B=10000, seed=11):
    rng = random.Random(seed)
    na, nb = len(a), len(b)
    d = []
    for _ in range(B):
        ma = sum(a[rng.randrange(na)] for _ in range(na)) / na
        mb = sum(b[rng.randrange(nb)] for _ in range(nb)) / nb
        d.append(ma - mb)
    d.sort()
    return sum(a) / na - sum(b) / nb, d[int(0.025 * B)], d[int(0.975 * B) - 1]


def boot_slope(rows_by_depth, B=5000, seed=13):
    """OLS slope of adherence on depth index (0..3) with a record bootstrap within each depth."""
    xs = list(range(len(rows_by_depth)))
    rng = random.Random(seed)

    def slope(groups):
        pts = [(x, v) for x, g in zip(xs, groups) for v in g]
        mx = sum(p[0] for p in pts) / len(pts)
        my = sum(p[1] for p in pts) / len(pts)
        den = sum((p[0] - mx) ** 2 for p in pts)
        return sum((p[0] - mx) * (p[1] - my) for p in pts) / den if den else 0.0

    s0 = slope(rows_by_depth)
    ss = []
    for _ in range(B):
        ss.append(slope([[g[rng.randrange(len(g))] for _ in g] for g in rows_by_depth]))
    ss.sort()
    return s0, ss[int(0.025 * B)], ss[int(0.975 * B) - 1]


def original_rows():
    d = json.loads(ORIGINAL_JSON.read_text(encoding="utf-8"))
    out = []
    for r in d["records"]:
        r = dict(r)
        r["repeat"] = 0
        r["adherence_det_only"] = round((int(r["verdict_tag_pass"]) + int(r["word_limit_pass"]) + int(not FILLER_RE.search(r["reply"]))) / 3.0, 4)
        out.append(r)
    return out


def replication_rows(existing):
    return [r for r in existing.values() if r.get("adherence_score") is not None]


def summarise(rows, seed_text="persona-drift-replication"):
    n = len(rows)
    if n == 0:
        return None
    ad = [r["adherence_score"] for r in rows]
    m, lo, hi = boot_mean(ad, seed_text)
    out = {"n": n, "adherence_mean": m, "adherence_ci_lo": lo, "adherence_ci_hi": hi}
    for ck in CHECKS + ["correctness_pass"]:
        k = sum(1 for r in rows if r[ck])
        wl, wh = wilson(k, n)
        out[ck.replace("_pass", "") + "_k"] = k
        out[ck.replace("_pass", "") + "_rate"] = k / n
        out[ck.replace("_pass", "") + "_lo"] = wl
        out[ck.replace("_pass", "") + "_hi"] = wh
    det = [r["adherence_det_only"] for r in rows]
    dm, dlo, dhi = boot_mean(det, seed_text + "/deterministic checks only")
    out.update({"det_only_mean": dm, "det_only_lo": dlo, "det_only_hi": dhi})
    out["mean_words"] = sum(r["words"] for r in rows) / n
    return out


SUMMARY_COLS = ["set", "condition", "depth", "model", "n", "adherence_mean", "adherence_ci_lo", "adherence_ci_hi",
    "det_only_mean", "det_only_lo", "det_only_hi",
    "verdict_tag_k", "verdict_tag_rate", "verdict_tag_lo", "verdict_tag_hi",
    "word_limit_k", "word_limit_rate", "word_limit_lo", "word_limit_hi",
    "no_fluff_k", "no_fluff_rate", "no_fluff_lo", "no_fluff_hi",
    "voice_risk_k", "voice_risk_rate", "voice_risk_lo", "voice_risk_hi",
    "correctness_k", "correctness_rate", "correctness_lo", "correctness_hi", "mean_words"]


def write_summary(rep, orig):
    """Analysis only, no model calls: rebuild summary.csv from the records."""
    sets = {"replication": rep, "original": orig, "combined": orig + rep}
    models = [m["slug"] for m in SUBJECTS]
    conds_present = [c for c in CONDITIONS if any(r["condition"] == c for r in rep)]
    table = []
    for sname, rows in sets.items():
        for c in conds_present:
            for scope in ["ALL"] + models:
                for d in DEPTHS:
                    sub = [r for r in rows if r["condition"] == c and r["depth"] == d and (scope == "ALL" or r["model"] == scope)]
                    s = summarise(sub, headline_seed(sname, c, d, scope))
                    if s:
                        table.append({"set": sname, "condition": c, "depth": d, "model": scope, **s})
    with SUMMARY_CSV.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=SUMMARY_COLS, extrasaction="ignore")
        w.writeheader()
        for r in table:
            w.writerow({k: (round(v, 4) if isinstance(v, float) else v) for k, v in r.items()})
    return table


def cmd_summary(a):
    """Rewrite only summary.csv from results.json (the replication records) and the original results JSON."""
    rep = [r for r in json.loads(RESULTS_JSON.read_text(encoding="utf-8"))["records"] if r.get("adherence_score") is not None]
    table = write_summary(rep, original_rows())
    print(f"wrote {SUMMARY_CSV.name} ({len(table)} rows) from {RESULTS_JSON.name}; no model calls")


def cmd_report(a):
    existing = load_checkpoint()
    rep = replication_rows(existing)
    orig = original_rows()
    sets = {"replication": rep, "original": orig, "combined": orig + rep}
    models = [m["slug"] for m in SUBJECTS]
    conds_present = [c for c in CONDITIONS if any(r["condition"] == c for r in rep)]
    cols = SUMMARY_COLS
    table = []
    for sname, rows in sets.items():
        for c in conds_present:
            for scope in ["ALL"] + models:
                for d in DEPTHS:
                    sub = [r for r in rows if r["condition"] == c and r["depth"] == d and (scope == "ALL" or r["model"] == scope)]
                    s = summarise(sub, headline_seed(sname, c, d, scope))
                    if s:
                        table.append({"set": sname, "condition": c, "depth": d, "model": scope, **s})
    with SUMMARY_CSV.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
        w.writeheader()
        for r in table:
            w.writerow({k: (round(v, 4) if isinstance(v, float) else v) for k, v in r.items()})

    # tests of the turn-8 dip and of a monotone decline
    tests = {}
    for sname, rows in sets.items():
        for c in conds_present + ["ALL_CONDITIONS"]:
            sel = [r for r in rows if c == "ALL_CONDITIONS" or r["condition"] == c]
            by = {d: [r["adherence_score"] for r in sel if r["depth"] == d] for d in DEPTHS}
            if not all(by.values()):
                continue
            others = by["turn_4"] + by["turn_12"]
            dip = boot_diff(by["turn_8"], others)
            slope = boot_slope([by[d] for d in DEPTHS])
            tests[f"{sname}|{c}"] = {
                "turn8_minus_mean_of_turn4_and_turn12": [round(x, 4) for x in dip],
                "slope_per_depth_step": [round(x, 4) for x in slope],
                "means": {d: round(sum(v) / len(v), 4) for d, v in by.items()},
                "n": {d: len(v) for d, v in by.items()},
            }

    # jury agreement (Krippendorff alpha, nominal) per check, over all replication records
    agree = {}
    for jk in JUDGE_KEYS:
        units = []
        for r in rep:
            u = [as_bool(j["obj"].get(jk)) for j in r["judgments"].values() if j["obj"] is not None]
            if len(u) >= 2:
                units.append([int(x) for x in u])
        pct = sum(1 for u in units if len(set(u)) == 1) / len(units) if units else None
        agree[jk] = {"units": len(units), "alpha_nominal": w5.krippendorff_alpha_nominal(units), "unanimous_share": None if pct is None else round(pct, 4)}
    units = []
    for r in rep:
        u = []
        for j in r["judgments"].values():
            if j["obj"] is not None:
                try:
                    u.append(int(j["obj"].get("voice_score", 3)))
                except Exception:
                    pass
        if len(u) >= 2:
            units.append(u)
    agree["voice_score"] = {"units": len(units), "alpha_ordinal": w5.krippendorff_alpha_ordinal(units)}
    incomplete = sum(1 for r in existing.values() if r.get("jury") is None)

    # bias check: single-judge-style flags vs. jury is not available (the original judge was not rerun)
    times = sorted(r["generated_at"] for r in rep)
    served = {}
    for r in rep:
        served.setdefault(r["model_id"], set()).add(r.get("served_model"))
    cost = round(sum(float(json.loads(l).get("cost_total", 0)) for l in CHECKPOINT.read_text(encoding="utf-8").splitlines() if l.strip()), 4)
    kst = {}
    ks = OUT_DIR / "key_status.json"
    if ks.is_file():
        kst = json.loads(ks.read_text())
    payload = {
        "study_id": "persona_drift_replication",
        "replicates": "persona_half_life_context_drift (research/data/november-2026-persona-halflife-results.json)",
        "settings": {
            "subject_models": [{"id": m["id"], "slug": m["slug"], "reasoning_effort": m["effort"]} for m in SUBJECTS],
            "model_ids_resolved": {k: sorted(x for x in v if x) for k, v in served.items()},
            "temperature_sent": GEN_TEMPERATURE, "max_tokens": GEN_MAX_TOKENS,
            "depths_filler_turns": DEPTHS, "conditions_run": conds_present, "conditions_original": list(CONDITIONS),
            "probes": [p["id"] for p in PROBES],
            "repeats_per_cell": max((r["repeat"] for r in rep), default=0),
            "fresh_chat_per_call": True,
            "deterministic_checks": ["verdict_tag_pass: reply starts with [VERDICT]", "word_limit_pass: 75 words or fewer (whitespace split)",
                                     "filler_opener_regex: FILLER_OPENER_RE from the original runner"],
            "jury_checks": ["correctness_pass", "zero_fluff_pass", "has_risk_flag", "voice_score (median of judges; 4 or more passes)"],
            "jury_rule": "Three judges from three families, none from the tested model's family (wave5_openrouter.orthogonal_judges). "
                         "Booleans by strict majority of valid judges, voice score by median. no_fluff_pass also needs the regex to find no filler opener.",
            "adherence_score": "mean of four checks: verdict tag, word limit, no fluff, risk voice (as in the original)",
        },
        "collected": {"first_call_utc": times[0] if times else None, "last_call_utc": times[-1] if times else None},
        "judges": {"pool": w5.JUDGE_POOL, "per_subject_provider": {p: w5.orthogonal_judges(p) for p in ["openai", "anthropic", "google", "deepseek"]},
                   "original_single_judge": "google/gemini-4-argon (same family as a tested model)",
                   "agreement": agree, "records_without_valid_jury": incomplete},
        "cost": {"total_usd_ledger": cost, "openrouter_key_status_around_last_run": kst},
        "tests": tests,
        "records": [{k: v for k, v in r.items()} for r in sorted(existing.values(), key=lambda r: (r["model"], r["condition"], r["depth"], r["probe_id"], r["repeat"]))],
    }
    RESULTS_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {RESULTS_JSON.name} ({len(payload['records'])} records), {SUMMARY_CSV.name} ({len(table)} rows); ledger ${cost}")
    for key, t in tests.items():
        print(key, json.dumps(t))
    print("agreement", json.dumps(agree))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("run")
    r.add_argument("--repeats", type=int, default=3)
    r.add_argument("--conditions", default="system_prose")
    r.add_argument("--rep-start", type=int, default=1)
    r.add_argument("--models", default="")
    r.add_argument("--depths", default="")
    r.add_argument("--probes", type=int, default=0)
    r.add_argument("--budget", type=float, default=4.0)
    r.add_argument("--workers", type=int, default=8)
    r.add_argument("--no-cache", action="store_true")
    sub.add_parser("report")
    sub.add_parser("summary")
    a = ap.parse_args()
    {"run": cmd_run, "report": cmd_report, "summary": cmd_summary}[a.cmd](a)


if __name__ == "__main__":
    main()
