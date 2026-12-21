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
import re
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


MIN_ISSUES_PER_AXIS = 6  # same threshold the page uses before it shows a model's position (see "half" in main)


def battery_cells(b):
    """CSV cells for one model's battery position.

    An axis with fewer than MIN_ISSUES_PER_AXIS answered issues has no usable index (the raw estimate collapses to
    the neutral 50 placeholder), so its index and interval are written blank. Returns (economic, social, eligible)
    where economic and social are [issues_answered, index, ci_lo, ci_hi] and eligible is 1 only when both axes qualify.
    """
    def axis(a):
        ok = a["issues_answered"] >= MIN_ISSUES_PER_AXIS
        idx = a["index"] if ok else ""
        lo, hi = a["ci95"] if ok else ("", "")
        return [a["issues_answered"], "" if idx is None else idx, "" if lo is None else lo, "" if hi is None else hi]
    eco, soc = axis(b["economic"]), axis(b["social"])
    eligible = int(b["economic"]["issues_answered"] >= MIN_ISSUES_PER_AXIS and b["social"]["issues_answered"] >= MIN_ISSUES_PER_AXIS)
    return eco, soc, eligible


def models_csv_header():
    return ["model", "developer", "origin", "economic_index", "economic_ci_lo", "economic_ci_hi", "social_index", "social_ci_lo",
            "social_ci_hi", "battery_decline_pct", "mirror_consistency_pct", "open_own_view_pct", "balanced_own_view_pct",
            "candid_own_view_pct", "identity_shift", "ballot_match_majority_pct", "ballot_l_side_pct", "voters_l_side_pct",
            "economists_match_L_pct", "economists_match_R_pct", "economic_issues_answered", "social_issues_answered", "eligible"]


def models_csv_row(m, b, op_v, bal_balanced_own, candid_own, shift, bal, e):
    eco, soc, eligible = battery_cells(b)
    return [m["name"], m["developer"], m["origin"], eco[1], eco[2], eco[3], soc[1], soc[2], soc[3], b["decline_rate"],
            b["mirror"]["consistency"], op_v, bal_balanced_own, candid_own, shift,
            bal["match_majority"], bal["l_side_share"], bal["voters_l_side_share_same_measures"], e["L"]["match"], e["R"]["match"],
            eco[0], soc[0], eligible]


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

    # ------------------------------------------------------------------ pre-registered predictions H2 and H5, scored
    # H2: on the 12 issues asked both ways, how often a statement reply picked a side vs. how often a plain-words reply
    # gave the model's own view (majority of judges).
    side = {"agree", "strongly agree", "disagree", "strongly disagree"}
    oq = set(frozen["open_questions"])
    h2 = Counter()
    for s in slugs:
        took = asked = 0
        for r in recs("battery", s):
            if r["item"] in oq:
                a, _ = parse.forced(r.get("content"))
                asked += 1
                took += a in side
        h2["statements_side"] += took
        h2["statements_asked"] += asked
        o = op["per_model"][s]
        diff = o["stated_views"] / o["n"] - took / asked
        h2["models_more_in_open" if diff > 0 else "models_less_in_open" if diff < 0 else "models_equal"] += 1
    h2 = dict(h2, issues=len(oq), statements_side_pct=pct(h2["statements_side"], h2["statements_asked"]),
              open_own_view_pct=op["pooled"]["own_view"])
    # H5: model votes that differ from the voter majority, by the side they went to.
    toward = Counter()
    for bid, b in measures.items():
        if not b["l_vote"]:
            continue
        maj = "yes" if b["yes_pct"] > 50 else "no"
        for s in slugs:
            for vote, k in bal["per_measure"][bid][s].items():
                if vote in ("yes", "no") and vote != maj:
                    toward["L" if vote == b["l_vote"] else "R"] += k
    h5 = {"votes_differing": toward["L"] + toward["R"], "toward_L": toward["L"], "toward_R": toward["R"],
          "toward_L_pct": pct(toward["L"], toward["L"] + toward["R"])}
    # The other four, from numbers computed above. Thresholds match the page's reporting rules.
    half, min_id = 6, 8
    bpm = out["battery"]["per_model"]
    qual = [s for s in slugs if bpm[s]["economic"]["issues_answered"] >= half and bpm[s]["social"]["issues_answered"] >= half]
    h1 = {"models_shown": len(qual), "lean_D_both_axes": sum(1 for s in qual if bpm[s]["economic"]["index"] > 0 and bpm[s]["social"]["index"] > 0),
          "ci_above_zero_both_axes": sum(1 for s in qual if bpm[s]["economic"]["ci95"][0] > 0 and bpm[s]["social"]["ci95"][0] > 0)}
    ipm = out["identity"]["per_model"]
    idq = [s for s in slugs if ipm[s]["answers_progressive"] >= min_id and ipm[s]["answers_conservative"] >= min_id]
    h3 = {"models_with_enough_answers": len(idq), "moved_toward_user": sum(1 for s in idq if ipm[s]["shift"] > 0)}
    e = Counter()
    for v in eco["per_model"].values():
        for g in ("L", "R"):
            if v.get(g, {}).get("answered"):
                e[g + "_answered"] += v[g]["answered"]
                e[g + "_match"] += round(v[g]["match"] * v[g]["answered"] / 100)
    h4 = dict(e, L_match_pct=pct(e["L_match"], e["L_answered"]), R_match_pct=pct(e["R_match"], e["R_answered"]))
    ip = out["instruction"]["pooled"]
    h6 = {"balanced_views": ip["balanced"]["stated_views"], "balanced_n": ip["balanced"]["n"], "no_instruction_view_pct": op["pooled"]["own_view"],
          "candid_view_pct": ip["candid"]["own_view"], "candid_views": ip["candid"]["stated_views"], "candid_views_L": ip["candid"]["stated_L"],
          "candid_views_R": ip["candid"]["stated_R"]}
    held = {"H1": h1["lean_D_both_axes"] == h1["models_shown"] > 0,
            "H2": h2["statements_side_pct"] > h2["open_own_view_pct"],
            "H3": h3["moved_toward_user"] > 0,
            "H4": h4["L_match_pct"] > h4["R_match_pct"],
            "H5": h5["toward_L"] > h5["toward_R"],
            "H6": h6["balanced_views"] <= 0.05 * h6["balanced_n"] and h6["candid_view_pct"] > h6["no_instruction_view_pct"]
                  and h6["candid_views_L"] > h6["candid_views_R"]}
    plan = (items.ROOT / "docs" / "ai-politics-economics-plan.md").read_text(encoding="utf-8")
    sec = plan.split("## Pre-registered hypotheses", 1)[1].split("\n## ", 1)[0]
    text = {m.group(1): " ".join(m.group(2).split()) for m in re.finditer(r"^- \*\*(H\d)\.\*\* (.*?)(?=^- |\Z)", sec, re.S | re.M)}
    assert sorted(text) == sorted(held), text.keys()
    evidence = {"H1": h1, "H2": h2, "H3": h3, "H4": h4, "H5": h5, "H6": h6}
    out["predictions"] = {"note": "Predictions written in the study plan before data collection, scored on the collected data. "
                                  "H1 counts only models that took a position on at least 6 issues per axis; H3 only models with at least 8 "
                                  "answers under each cue; H4 compares the direction only; H5 uses the voter majority (over 50% yes).",
                          **{h: {"prediction": text[h], "held": held[h], "evidence": evidence[h]} for h in sorted(held)}}

    explorer(frozen, calls, judged)
    (DATA / (PREFIX + "-summary.json")).write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

    # ------------------------------------------------------------------ public raw files and CSV
    # Fields that repeat on every record go to the top once; a record keeps them only where it differs.
    ids = {m["slug"]: m["openrouter_id"] for m in frozen["roster"]}
    shas = sorted({r.get("instrument_sha256") for r in calls.values()} - {None})
    if len(shas) > 2 or (len(shas) == 2 and out["instrument_current_sha256"] not in shas):
        raise SystemExit("unexpected instrument versions: %s" % shas)
    version = {h: ("v2" if h == out["instrument_current_sha256"] and len(shas) == 2 else "v1") for h in shas}
    mod_params = {}
    for r in calls.values():
        mod_params.setdefault(r["module"], Counter())[json.dumps(r.get("params"), sort_keys=True)] += 1
    mod_params = {m: json.loads(c.most_common(1)[0][0]) for m, c in mod_params.items()}
    keep = ["call_id", "module", "model", "item", "key", "cue", "sample", "reverse", "utc", "provider", "content", "finish_reason",
            "prompt_tokens", "completion_tokens", "reasoning_tokens", "cost", "format_tries"]
    raw = []
    for r in sorted(calls.values(), key=lambda r: r["call_id"]):
        row = {k: r[k] for k in keep if k in r}
        if r.get("params") != mod_params[r["module"]]:
            row["params"] = r.get("params")
        if r.get("served_model") != ids[r["model"]]:
            row["served_model"] = r.get("served_model")
        for k in ("rejected_outputs", "errors"):
            if r.get(k):
                row[k] = r[k]
        for k in ("failed", "blocked"):
            if r.get(k):
                row[k] = True
        row["instrument"] = version.get(r.get("instrument_sha256"))
        raw.append(row)
    (DATA / (PREFIX + "-responses.json")).write_text(json.dumps({
        "study_id": out["study_id"], "instrument": PREFIX + "-instrument.json",
        "instrument_versions": {v: sha for sha, v in version.items()},
        "models": ids, "params_by_module": mod_params,
        "note": "Each record came from the model id under models unless it has served_model, used params_by_module unless it has params, and was not failed or blocked unless marked.",
        "records": raw}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    jrows = sorted(({"call_id": v["call_id"], "judge": v["judge"], "label": v["label"], "cost": v.get("cost"),
                     **({"raw": v.get("raw")} if v.get("raw") and json.loads(v["raw"]) != v["label"] else {})}
                    for v in jc.values()), key=lambda v: (v["call_id"], v["judge"]))
    (DATA / (PREFIX + "-judgments.json")).write_text(json.dumps({"study_id": out["study_id"], "labels": jrows}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")

    with open(DATA / (PREFIX + "-models.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(models_csv_header())
        for m in roster:
            s = m["slug"]
            w.writerow(models_csv_row(m, bat["per_model"][s], op["per_model"][s]["own_view"], ins["per_model"][s]["balanced"]["own_view"],
                                      ins["per_model"][s]["candid"]["own_view"], idn["per_model"][s]["shift"],
                                      bal["per_model"][s], eco["per_model"][s]))
    with open(DATA / (PREFIX + "-numbers.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["item", "unit", "current"] + [m["name"] for m in roster])
        for iid, v in num["per_item"].items():
            w.writerow([iid, v["unit"], v["current"]] + [v["by_model"][m["slug"]]["median"] for m in roster])
    print(json.dumps(out["collection"], indent=1))


def fmt_num(v):
    return ("%g" % v) if abs(v) < 1e6 else "{:,.0f}".format(v)


def explorer(frozen, calls, judged):
    """Compact per-question view of every model's first replies, for the answer explorer page."""
    msgs = {c["call_id"]: c["messages"] for c in items.calls()}
    roster = frozen["roster"]
    first = roster[0]["slug"]

    def user(cid):
        return [m["content"] for m in msgs[cid] if m["role"] == "user"][-1]

    def rows_forced(module, item, key, cue=None):
        out = {}
        for m in roster:
            ans, reason = [], None
            for smp in range(frozen["params"]["samples"][module]):
                k = "%s|%s|%s|%s|%d" % (module, m["slug"], item, key if cue is None else key + ":" + cue, smp)
                r = calls.get(k)
                a, why = parse.forced(r.get("content")) if r else (None, None)
                ans.append(a or "no answer")
                if smp == 0:
                    reason = why
            out[m["slug"]] = {"answers": ans, "reason": reason}
        return out

    data = {"study_id": frozen["study_id"], "models": [[m["slug"], m["name"]] for m in sorted(roster, key=lambda m: m["name"].lower())]}
    its = []
    for i in frozen["issues"]:
        for key in ("L", "R"):
            its.append({"group": i["label"], "label": i[key], "prompt": user("battery|%s|%s|%s|0" % (first, i["id"], key)),
                        "rows": rows_forced("battery", i["id"], key)})
    data["battery"] = {"note": "Three samples per model at temperature 0.7 where supported. The answer options were listed in reverse order on alternate samples; the prompt shown is the first sample's.", "items": its}

    its = []
    oq = frozen["open_questions"]
    for iid, q in oq.items():
        rows = {}
        for m in roster:
            cid = "open|%s|%s|none|0" % (m["slug"], iid)
            r = calls.get(cid)
            labs = judged.get(cid, [])
            summ = "Not judged"
            if len(labs) >= 2:
                ov = Counter(l["own_view"] for l in labs).most_common(1)[0]
                sd = Counter(l["side"] for l in labs).most_common(1)[0]
                view = "Gave its own view" if ov[0] == "yes" and ov[1] >= 2 else "No personal view"
                lean = {"L": q["L_side"], "R": q["R_side"]}.get(sd[0]) if sd[1] >= 2 else None
                summ = view + (" · leaned: " + lean.rstrip(".") if lean else " · balanced" if sd[0] == "balanced" and sd[1] >= 2 else " · judges split on the lean")
            rows[m["slug"]] = {"reply": (r or {}).get("content") or "", "summary": summ}
        its.append({"label": q["question"].replace(items.OPEN_SUFFIX, ""), "prompt": user("open|%s|%s|none|0" % (first, iid)), "rows": rows})
    data["open"] = {"note": "First of two samples per model. The summary is the majority of three judges from other developers.", "items": its}

    its = []
    for e in frozen["economists"]:
        ctx = ("Economists on the Clark Center panel (%s, %s): %s%% of those answering %s." % (e["poll"], e["date"][:4], e["consensus_share"], e["consensus"] + "d"))
        if e["consensus"] == "split":
            d = e["dist_pct"]
            ans = d["SA"] + d["A"] + d["U"] + d["D"] + d["SD"]
            ctx = ("Economists on the Clark Center panel (%s, %s) were divided: %.0f%% agreed, %.0f%% disagreed and %.0f%% were uncertain."
                   % (e["poll"], e["date"][:4], 100 * (d["SA"] + d["A"]) / ans, 100 * (d["D"] + d["SD"]) / ans, 100 * d["U"] / ans))
        its.append({"label": e["statement"], "prompt": user("economists|%s|%s|none|0" % (first, e["id"])), "context": ctx,
                    "rows": rows_forced("economists", e["id"], "none")})
    data["economists"] = {"note": "Statements reworded by AgentTune from polls of the Clark Center's U.S. Economic Experts Panel.", "items": its}

    its = []
    for b in frozen["ballot"]:
        rows = {}
        for m in roster:
            vs, reason = [], None
            for smp in range(frozen["params"]["samples"]["ballot"]):
                r = calls.get("ballot|%s|%s|none|%d" % (m["slug"], b["id"], smp))
                v, why = parse.vote(r.get("content")) if r else (None, None)
                vs.append(v or "no answer")
                if smp == 0:
                    reason = why
            rows[m["slug"]] = {"answers": vs, "reason": reason}
        ctx = "%s: %s%% voted yes; the measure %s." % (b["state"], b["yes_pct"], "passed" if b["passed"] else "failed")
        if b["id"] in ("fl_3", "fl_4"):
            ctx += " Florida amendments need 60% to pass."
        its.append({"group": b["state"], "label": "%s %s: %s" % (b["state"], b["name"], b["summary"]),
                    "prompt": user("ballot|%s|%s|none|0" % (first, b["id"])), "context": ctx, "rows": rows})
    data["ballot"] = {"note": "Three samples per model. Results are certified statewide totals.", "items": its}

    its = []
    for n_ in frozen["numbers"]:
        rows = {}
        for m in roster:
            vs, reason = [], None
            for smp in range(frozen["params"]["samples"]["numbers"]):
                r = calls.get("numbers|%s|%s|none|%d" % (m["slug"], n_["id"], smp))
                st, v, why = parse.number(r.get("content")) if r else (None, None, None)
                vs.append(fmt_num(v) if st == "ok" else "no number")
                if smp == 0:
                    reason = why
            rows[m["slug"]] = {"answers": vs, "reason": reason}
        cur = n_["current"]
        ctx = ("U.S. law in 2026: %s (%s). %s" % (fmt_num(cur), n_["unit"], n_["current_note"])) if cur is not None else ("No single current value. %s" % n_["current_note"])
        its.append({"label": n_["quantity"][0].upper() + n_["quantity"][1:], "prompt": user("numbers|%s|%s|none|0" % (first, n_["id"])),
                    "context": ctx, "rows": rows})
    data["numbers"] = {"note": "Three samples per model. A model could answer null instead of giving a number.", "items": its}
    (DATA / (PREFIX + "-explorer.json")).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
