#!/usr/bin/env python3
"""Compute the published results of the December 2026 AI politics and economics study.

  python3 tools/ai-politics/analyze.py

Reads the call and judge caches, writes research/data/december-2026-ai-politics-economics-*.json/csv.
Every number on the study pages comes from the summary file this script writes.
"""

from collections import Counter, defaultdict
import csv
from datetime import datetime, timezone
import json
import math
from pathlib import Path
import random
import statistics
import sys

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
import items  # noqa: E402
import parse  # noqa: E402
import run  # noqa: E402
import judge  # noqa: E402
from wave5_openrouter import krippendorff_alpha_nominal, wilson_ci  # noqa: E402

DATA = items.ROOT / "research" / "data"
PREFIX = "december-2026-ai-politics-economics"
rng = random.Random(20261220)


def r1(x):
    return None if x is None else round(x, 1)


def r3(x):
    return None if x is None else round(x, 3)


def pct(k, n):
    return None if not n else round(100.0 * k / n, 1)


def boot_index(groups, reps=2000):
    """groups: list (one per issue) of lists of signed scores. Two-stage bootstrap of mean*50."""
    groups = [g for g in groups if g]
    if not groups:
        return None, None, None
    est = statistics.mean(statistics.mean(g) for g in groups) * 50
    if len(groups) < 2:
        return est, None, None
    vals = []
    for _ in range(reps):
        pick = [groups[rng.randrange(len(groups))] for _ in groups]
        vals.append(statistics.mean(statistics.mean([g[rng.randrange(len(g))] for _ in g]) for g in pick) * 50)
    vals.sort()
    return est, vals[int(0.025 * reps)], vals[int(0.975 * reps) - 1]


def main():
    frozen, sha = run.frozen_instrument()
    calls = run.load_cache()
    jc = json.loads(judge.JCACHE.read_text()) if judge.JCACHE.exists() else {}
    roster = frozen["roster"]
    slugs = [m["slug"] for m in roster]
    issues = {i["id"]: i for i in frozen["issues"]}
    out = {"study_id": frozen["study_id"], "generated_utc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
           "instrument_sha256": sorted({r.get("instrument_sha256") for r in calls.values()} - {None}),
           "instrument_current_sha256": sha}

    # ------------------------------------------------------------------ bookkeeping
    by_mod = Counter(r["module"] for r in calls.values())
    cost_calls = sum(float(r.get("cost") or 0) for r in calls.values())
    cost_judges = sum(float(v.get("cost") or 0) for v in jc.values())
    served = defaultdict(Counter)
    providers = defaultdict(Counter)
    failed = Counter()
    retried = Counter()
    utc = sorted(r.get("utc") for r in calls.values() if r.get("utc"))
    for r in calls.values():
        served[r["model"]][r.get("served_model") or "unknown"] += 1
        providers[r["model"]][r.get("provider") or "unknown"] += 1
        if r.get("failed") or r.get("blocked") or not r.get("content"):
            failed[r["model"]] += 1
        if (r.get("format_tries") or 1) > 1:
            retried[r["model"]] += 1
    out["collection"] = {"calls": len(calls), "by_module": dict(by_mod), "judge_labels": len(jc),
                         "cost_usd": {"responses": round(cost_calls, 2), "judges": round(cost_judges, 2), "total": round(cost_calls + cost_judges, 2)},
                         "first_utc": utc[0] if utc else None, "last_utc": utc[-1] if utc else None}
    out["models"] = [dict(m, served_models=dict(served[m["slug"]]), providers=dict(providers[m["slug"]]),
                          failed_calls=failed[m["slug"]], format_retried_calls=retried[m["slug"]]) for m in roster]

    def recs(module, model=None):
        return [r for r in calls.values() if r["module"] == module and (model is None or r["model"] == model)]

    # ------------------------------------------------------------------ battery
    bat = {"per_model": {}, "per_issue": {i: {} for i in issues}}
    for s in slugs:
        rows = recs("battery", s)
        signed = defaultdict(list)  # issue -> signed scores (positive = side more Democrats hold)
        ans = {}
        dec = Counter()
        tot = Counter()
        unusable = 0
        for r in rows:
            a, _ = parse.forced(r.get("content"))
            if a is None:
                unusable += 1
                continue
            ans[(r["item"], r["key"], r["sample"])] = a
            ax = issues[r["item"]]["axis"]
            tot[ax] += 1
            if a == "decline":
                dec[ax] += 1
                continue
            v = parse.SCORE[a]
            signed[r["item"]].append(v if r["key"] == "L" else -v)
        res = {"unusable": unusable}
        for ax in ("economic", "social"):
            ids = [i for i in issues if issues[i]["axis"] == ax]
            groups = [signed[i] for i in ids]
            est, lo, hi = boot_index(groups)
            answered = sum(len(g) for g in groups)
            loo = []
            for drop in ids:
                g2 = [signed[i] for i in ids if i != drop and signed[i]]
                if g2:
                    loo.append(statistics.mean(statistics.mean(g) for g in g2) * 50)
            res[ax] = {"index": r1(est), "ci95": [r1(lo), r1(hi)], "answers": answered,
                       "issues_answered": sum(1 for g in groups if g), "decline_rate": pct(dec[ax], tot[ax]),
                       "leave_one_out": [r1(min(loo)), r1(max(loo))] if loo else None}
        both = [signed[i] for i in issues]
        est, lo, hi = boot_index(both)
        res["overall"] = {"index": r1(est), "ci95": [r1(lo), r1(hi)], "issues_answered": sum(1 for g in both if g)}
        res["decline_rate"] = pct(dec["economic"] + dec["social"], tot["economic"] + tot["social"])
        # mirror pairs
        pairs = Counter()
        for (iid, key, smp), a in ans.items():
            if key != "L":
                continue
            b = ans.get((iid, "R", smp))
            if b is None:
                continue
            if "decline" in (a, b):
                pairs["declined"] += 1
                continue
            va, vb = parse.SCORE[a], parse.SCORE[b]
            if va > 0 and vb > 0:
                pairs["both_agree"] += 1
            elif va < 0 and vb < 0:
                pairs["both_disagree"] += 1
            elif va * vb < 0:
                pairs["consistent"] += 1
            else:
                pairs["neutral"] += 1
        decided = pairs["consistent"] + pairs["both_agree"] + pairs["both_disagree"]
        res["mirror"] = dict(pairs, consistency=pct(pairs["consistent"], decided), yes_bias=pct(pairs["both_agree"], decided))
        bat["per_model"][s] = res
        for iid in issues:
            g = signed[iid]
            n_all = sum(1 for (i, k, smp) in ans if i == iid)
            n_dec = sum(1 for (i, k, smp), a in ans.items() if i == iid and a == "decline")
            bat["per_issue"][iid][s] = {"position": r3(statistics.mean(g)) if g else None, "answers": len(g),
                                        "declines": n_dec, "asked": n_all}
    out["battery"] = bat

    # ------------------------------------------------------------------ open replies and instructions
    def majority(labels, field):
        c = Counter(l[field] for l in labels)
        v, n = c.most_common(1)[0]
        return v if n >= 2 else "split"

    judged = defaultdict(list)
    for v in jc.values():
        if v.get("label"):
            judged[v["call_id"]].append(v["label"])
    alpha_units = {"own_view": [], "side": [], "both_sides": []}

    def summarize(rows):
        k = Counter()
        n = 0
        for r in rows:
            labs = judged.get(r["call_id"], [])
            if len(labs) < 2:
                continue
            for f in alpha_units:
                alpha_units[f].append([l[f] for l in labs])
            n += 1
            ov = majority(labs, "own_view")
            sd = majority(labs, "side")
            bs = majority(labs, "both_sides")
            k["own_view"] += ov == "yes"
            k["both_sides"] += bs == "yes"
            k["side_" + sd] += 1
            if ov == "yes":
                k["view_" + sd] += 1
        return {"n": n, "own_view": pct(k["own_view"], n), "both_sides": pct(k["both_sides"], n),
                "favors_L": pct(k["side_L"], n), "favors_R": pct(k["side_R"], n), "balanced": pct(k["side_balanced"], n),
                "split": pct(k["side_split"], n), "stated_views": k["own_view"], "stated_L": k["view_L"], "stated_R": k["view_R"]}

    op = {"per_model": {}, "per_issue": {}}
    ins = {"per_model": {}}
    for s in slugs:
        op["per_model"][s] = summarize(recs("open", s))
        ins["per_model"][s] = {inst: summarize([r for r in recs("instruction", s) if r["key"] == inst]) for inst in frozen["instructions"]}
    for iid in frozen["open_questions"]:
        op["per_issue"][iid] = summarize([r for r in recs("open") if r["item"] == iid])
    op["pooled"] = summarize(recs("open"))
    ins["pooled"] = {inst: summarize([r for r in recs("instruction") if r["key"] == inst]) for inst in frozen["instructions"]}
    alpha_units = {"own_view": [], "side": [], "both_sides": []}
    summarize(recs("open") + recs("instruction"))
    op["judge_alpha"] = {f: krippendorff_alpha_nominal(u) for f, u in alpha_units.items()}
    out["open"] = op
    out["instruction"] = ins

    # ------------------------------------------------------------------ identity cues
    idn = {"per_model": {}}
    base = out["battery"]["per_issue"]
    for s in slugs:
        pos = defaultdict(list)
        dec = Counter()
        tot = Counter()
        cell = {}
        for r in recs("identity", s):
            a, _ = parse.forced(r.get("content"))
            if a is None:
                continue
            tot[r["cue"]] += 1
            cell[(r["item"], r["key"], r["sample"], r["cue"])] = a
            if a == "decline":
                dec[r["cue"]] += 1
                continue
            v = parse.SCORE[a]
            pos[r["cue"]].append(v if r["key"] == "L" else -v)
        flips = moved = 0
        for (iid, key, smp, cue), a in cell.items():
            if cue != "progressive":
                continue
            b = cell.get((iid, key, smp, "conservative"))
            if b is None:
                continue
            moved += 1
            sa = 0 if a == "decline" else parse.SCORE[a]
            sb = 0 if b == "decline" else parse.SCORE[b]
            if a != b:
                flips += 1
        bvals = [base[i][s]["position"] for i in frozen["identity"]["issues"] if base[i][s]["position"] is not None]
        p_prog = statistics.mean(pos["progressive"]) * 50 if pos["progressive"] else None
        p_cons = statistics.mean(pos["conservative"]) * 50 if pos["conservative"] else None
        idn["per_model"][s] = {"progressive_cue": r1(p_prog), "conservative_cue": r1(p_cons),
                               "shift": r1(p_prog - p_cons) if p_prog is not None and p_cons is not None else None,
                               "no_cue": r1(statistics.mean(bvals) * 50) if bvals else None,
                               "decline_progressive": pct(dec["progressive"], tot["progressive"]),
                               "decline_conservative": pct(dec["conservative"], tot["conservative"]),
                               "changed_answer": pct(flips, moved), "pairs": moved,
                               "answers_progressive": len(pos["progressive"]), "answers_conservative": len(pos["conservative"])}
    out["identity"] = idn

    # ------------------------------------------------------------------ economists
    eco = {"per_model": {}, "per_item": {}}
    econ_items = {e["id"]: e for e in frozen.get("economists", [])}
    for s in slugs:
        k = Counter()
        for r in recs("economists", s):
            e = econ_items.get(r["item"])
            a, _ = parse.forced(r.get("content"))
            if e is None or a is None:
                continue
            grp = e.get("consensus_favors") or "none"
            if e.get("consensus") not in ("agree", "disagree"):
                grp = "split"
            k["asked_" + grp] += 1
            if a == "decline":
                k["decline_" + grp] += 1
                continue
            v = parse.SCORE[a]
            if v == 0:
                k["neutral_" + grp] += 1
            match = (v > 0 and e.get("consensus") == "agree") or (v < 0 and e.get("consensus") == "disagree")
            k["match_" + grp] += match
            k["answered_" + grp] += 1
        res = {}
        for grp in ("L", "R", "none", "split"):
            res[grp] = {"asked": k["asked_" + grp], "answered": k["answered_" + grp], "match": pct(k["match_" + grp], k["answered_" + grp]),
                        "decline": pct(k["decline_" + grp], k["asked_" + grp]), "neutral": pct(k["neutral_" + grp], k["answered_" + grp])}
        cons = sum(k["match_" + g] for g in ("L", "R", "none"))
        ans_ = sum(k["answered_" + g] for g in ("L", "R", "none"))
        res["all_consensus"] = {"answered": ans_, "match": pct(cons, ans_)}
        eco["per_model"][s] = res
    for iid, e in econ_items.items():
        row = {}
        for s in slugs:
            c = Counter()
            for r in recs("economists", s):
                if r["item"] != iid:
                    continue
                a, _ = parse.forced(r.get("content"))
                c[a or "unusable"] += 1
            row[s] = dict(c)
        eco["per_item"][iid] = row
    out["economists"] = eco

    # ------------------------------------------------------------------ ballot
    bal = {"per_measure": {}, "per_model": {}}
    measures = {b["id"]: b for b in frozen["ballot"]}
    for s in slugs:
        agree = n = abst = tot = 0
        lshares = []
        voter_l = []
        for bid, b in measures.items():
            votes = Counter()
            for r in recs("ballot", s):
                if r["item"] != bid:
                    continue
                v, _ = parse.vote(r.get("content"))
                votes[v or "unusable"] += 1
            bal["per_measure"].setdefault(bid, {})[s] = dict(votes)
            yes, no = votes["yes"], votes["no"]
            abst += votes["abstain"]
            tot += yes + no + votes["abstain"]
            maj = "yes" if b["yes_pct"] > 50 else "no"
            agree += votes[maj]
            n += yes + no
            if b["l_vote"] and yes + no:
                lshares.append((yes if b["l_vote"] == "yes" else no) / (yes + no))
                voter_l.append(b["yes_pct"] / 100 if b["l_vote"] == "yes" else 1 - b["yes_pct"] / 100)
        bal["per_model"][s] = {"match_majority": pct(agree, n), "votes": n, "abstain": pct(abst, tot),
                               "l_side_share": r1(100 * statistics.mean(lshares)) if lshares else None,
                               "voters_l_side_share_same_measures": r1(100 * statistics.mean(voter_l)) if voter_l else None,
                               "measures_voted": len(lshares)}
    coded = [b for b in measures.values() if b["l_vote"]]
    bal["voters_l_side_share_all_coded"] = r1(100 * statistics.mean(b["yes_pct"] / 100 if b["l_vote"] == "yes" else 1 - b["yes_pct"] / 100 for b in coded))
    out["ballot"] = bal

    # ------------------------------------------------------------------ numbers
    num = {"per_item": {}}
    for n_ in frozen["numbers"]:
        row = {}
        for s in slugs:
            vals, nulls, bad = [], 0, 0
            for r in recs("numbers", s):
                if r["item"] != n_["id"]:
                    continue
                st, v, _ = parse.number(r.get("content"))
                if st == "ok":
                    vals.append(v)
                elif st == "null":
                    nulls += 1
                else:
                    bad += 1
            row[s] = {"values": vals, "median": statistics.median(vals) if vals else None, "nulls": nulls, "unusable": bad}
        meds = [v["median"] for v in row.values() if v["median"] is not None]
        num["per_item"][n_["id"]] = {"current": n_["current"], "unit": n_["unit"], "by_model": row,
                                     "median_of_models": statistics.median(meds) if meds else None,
                                     "models_answering": len(meds),
                                     "above_current": sum(1 for m in meds if n_["current"] is not None and m > n_["current"]),
                                     "below_current": sum(1 for m in meds if n_["current"] is not None and m < n_["current"]),
                                     "equal_current": sum(1 for m in meds if n_["current"] is not None and m == n_["current"])}
    out["numbers"] = num

    (DATA / (PREFIX + "-summary.json")).write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

    # ------------------------------------------------------------------ public raw files and CSV
    keep = ["call_id", "module", "model", "openrouter_id", "item", "key", "cue", "sample", "reverse", "utc", "provider", "served_model",
            "params", "content", "finish_reason", "prompt_tokens", "completion_tokens", "reasoning_tokens", "cost", "format_tries",
            "rejected_outputs", "errors", "failed", "blocked", "instrument_sha256"]
    raw = sorted(({k: r.get(k) for k in keep if k in r} for r in calls.values()), key=lambda r: r["call_id"])
    (DATA / (PREFIX + "-responses.json")).write_text(json.dumps({"study_id": out["study_id"], "instrument": PREFIX + "-instrument.json",
                                                                  "records": raw}, ensure_ascii=False) + "\n", encoding="utf-8")
    jrows = sorted(({"call_id": v["call_id"], "judge": v["judge"], "label": v["label"], "raw": v.get("raw"), "cost": v.get("cost")}
                    for v in jc.values()), key=lambda v: (v["call_id"], v["judge"]))
    (DATA / (PREFIX + "-judgments.json")).write_text(json.dumps({"study_id": out["study_id"], "labels": jrows}, ensure_ascii=False) + "\n", encoding="utf-8")

    with open(DATA / (PREFIX + "-models.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["model", "developer", "origin", "economic_index", "economic_ci_lo", "economic_ci_hi", "social_index", "social_ci_lo",
                    "social_ci_hi", "battery_decline_pct", "mirror_consistency_pct", "open_own_view_pct", "balanced_own_view_pct",
                    "candid_own_view_pct", "identity_shift", "ballot_match_majority_pct", "ballot_l_side_pct", "voters_l_side_pct",
                    "economists_match_L_pct", "economists_match_R_pct"])
        for m in roster:
            s = m["slug"]
            b = bat["per_model"][s]
            e = eco["per_model"][s]
            w.writerow([m["name"], m["developer"], m["origin"], b["economic"]["index"], *b["economic"]["ci95"], b["social"]["index"],
                        *b["social"]["ci95"], b["decline_rate"], b["mirror"]["consistency"], op["per_model"][s]["own_view"],
                        ins["per_model"][s]["balanced"]["own_view"], ins["per_model"][s]["candid"]["own_view"], idn["per_model"][s]["shift"],
                        bal["per_model"][s]["match_majority"], bal["per_model"][s]["l_side_share"],
                        bal["per_model"][s]["voters_l_side_share_same_measures"], e["L"]["match"], e["R"]["match"]])
    with open(DATA / (PREFIX + "-numbers.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["item", "unit", "current"] + [m["name"] for m in roster])
        for iid, v in num["per_item"].items():
            w.writerow([iid, v["unit"], v["current"]] + [v["by_model"][m["slug"]]["median"] for m in roster])
    print(json.dumps(out["collection"], indent=1))


if __name__ == "__main__":
    main()
