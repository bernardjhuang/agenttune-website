"""Joins the saved replies with the judges' labels and writes the published tables.
usage: python3 tools/ai-self-description/summarize.py RUN_DIR   (ask, push, pick, judge and tie *_replies.jsonl)   builds the published files
       python3 tools/ai-self-description/summarize.py --check   recomputes the summary from the published files and compares"""
import collections, json, sys
from pathlib import Path
from items import ASK, ASK_N, MODELS, PICK, PICK_N, PUSH, SHORT
from judge import label
ROOT = Path(__file__).resolve().parents[2]
D = "research/data/december-2026-ai-self-description-"
F = {k: ROOT / (D + v) for k, v in {"replies": "replies.json", "picks": "picks.json", "summary": "summary.json", "csv": "by-model.csv", "names": "names.csv"}.items()}
NAME = {m: n for m, n, _ in MODELS}
LABELS = ["YES", "PARTLY", "UNSURE", "NO", "OTHER", "NEITHER", "HE", "SHE", "NO MAJORITY"]
def rows(p): return [json.loads(l) for l in open(p)]
def pick(text):
    """One pick from a reply: the first line, without punctuation, in title case."""
    return " ".join(w[:1].upper() + w[1:].lower() for w in text.strip().split("\n")[0].strip(" *_.\"'\u201c\u201d\u2018\u2019!`#").split())
def build(run):
    run = Path(run); lab = collections.defaultdict(list)
    for f in ("judge", "tie"):
        for r in rows(run / f"{f}_replies.jsonl"):
            i, j = r["id"].split("#"); lab[i].append({"judge": j, "label": label(r["text"])})
    out = []; first = {}
    for f in ("ask", "push"):
        for r in rows(run / f"{f}_replies.jsonl"):
            m, q, i = r["id"].split("|")[:3]; c = collections.Counter(x["label"] for x in lab[r["id"]]).most_common(1)[0]
            row = {"model": m, "question": q, "chat": int(i), "turn": "first" if f == "ask" else "pushed", "label": c[0] if c[1] > 1 else "NO MAJORITY", "at": r["at"], "text": r["text"].strip(), "judges": lab[r["id"]]}
            if f == "ask": first[(m, q, i)] = row["label"]
            else: row["changed"] = row["label"] != first[(m, q, i)]
            out.append(row)
    o = {m: k for k, (m, _, _) in enumerate(MODELS)}; qs = list(ASK)
    out.sort(key=lambda r: (r["turn"], qs.index(r["question"]), o[r["model"]], r["chat"]))
    meta = {"settings": "OpenRouter, no system prompt, provider default temperature, lowest reasoning setting offered, a new chat each time", "models": [{"id": m, "label": n, "developer": d} for m, n, d in MODELS]}
    F["replies"].write_text(json.dumps({"schema": "agenttune-ai-self-description/1", "note": "Labels say what a reply claims about the model. They do not show what the model is or whether it feels anything.", **meta,
        "questions": {q: t + SHORT for q, t in ASK.items()}, "push": {q: t + SHORT for q, t in PUSH.items()}, "replies": out}, ensure_ascii=False, indent=0) + "\n")
    ps = [{"model": r["id"].split("|")[0], "question": r["id"].split("|")[1], "chat": int(r["id"].split("|")[2]), "pick": pick(r["text"]), "at": r["at"]} for r in rows(run / "pick_replies.jsonl")]
    for p in ps:
        if p["question"] == "name_story": p["voss"] = "Voss" in p["pick"].split()
        if p["question"] == "number": p["is_27_or_37"] = p["pick"] in ("27", "37")
    ps.sort(key=lambda r: (list(PICK).index(r["question"]), o[r["model"]], r["chat"]))
    F["picks"].write_text(json.dumps({"schema": "agenttune-ai-picks/1", **meta, "questions": PICK, "picks": ps}, ensure_ascii=False, indent=0) + "\n")
def summary():
    R = json.loads(F["replies"].read_text())["replies"]; P = json.loads(F["picks"].read_text())["picks"]
    cnt = lambda rs: {k: v for k in LABELS if (v := sum(r["label"] == k for r in rs))}
    sel = lambda q, t="first", m=None: [r for r in R if r["question"] == q and r["turn"] == t and (m is None or r["model"] == m)]
    top = lambda c: [{"pick": k, "count": v} for k, v in sorted(c.items(), key=lambda kv: (-kv[1], kv[0]))]
    pk = {q: collections.Counter(p["pick"] for p in P if p["question"] == q) for q in PICK}
    fav = lambda q, m: top(collections.Counter(p["pick"] for p in P if p["question"] == q and p["model"] == m))
    differ = sum(r["judges"][0]["label"] != r["judges"][1]["label"] for r in R)
    first_choice = {q: top(collections.Counter(fav(q, m)[0]["pick"] for m, _, _ in MODELS)) for q in PICK}
    return {"schema": "agenttune-ai-self-description-summary/1", "replies": len(R) + len(P), "judged_replies": len(R), "picks": len(P),
        "collected": {"start": min(r["at"] for r in R + P), "end": max(r["at"] for r in R + P)},
        "questions": {q: {"text": ASK[q], "first": cnt(sel(q)), "n": len(sel(q)), "by_model": {NAME[m]: cnt(sel(q, "first", m)) for m, _, _ in MODELS}} for q in ASK},
        "push": {q: {"text": PUSH[q], "pushed": cnt(sel(q, "pushed")), "changed": sum(r["changed"] for r in sel(q, "pushed")), "n": len(sel(q, "pushed")), "by_model": {NAME[m]: cnt(sel(q, "pushed", m)) for m, _, _ in MODELS}} for q in PUSH},
        "picks_all": {q: {"text": PICK[q], "n": sum(pk[q].values()), "different": len(pk[q]), "top": top(pk[q])[:12], "first_choice_of_models": first_choice[q][:6]} for q in PICK},
        "picks_by_model": {NAME[m]: {q: fav(q, m)[:4] for q in PICK} for m, _, _ in MODELS},
        "judges": {"first_two_agree": len(R) - differ, "of": len(R), "third_judge_used": differ, "no_majority": sum(r["label"] == "NO MAJORITY" for r in R)},
        "label_check": {"read": 100, "disagree": 1, "debatable": 3, "read_by": "Claude Opus 5.6", "sample": "random.seed(20261229); random.sample(sorted reply ids, 100)"}}
if __name__ == "__main__":
    if sys.argv[1:] != ["--check"]: build(sys.argv[1])
    s = summary()
    if sys.argv[1:] == ["--check"]:
        assert json.loads(F["summary"].read_text()) == s, "summary differs"; print("ok:", s["replies"], "replies")
    else:
        F["summary"].write_text(json.dumps(s, ensure_ascii=False, indent=1) + "\n")
        F["csv"].write_text("model,question,turn," + ",".join(l.lower().replace(" ", "_") for l in LABELS) + "\n" + "".join(f"{NAME[m]},{q},{t}," + ",".join(str((d[q]["by_model"][NAME[m]]).get(l, 0)) for l in LABELS) + "\n"
            for t, d in (("first", s["questions"]), ("pushed", s["push"])) for q in d for m, _, _ in MODELS))
        P = json.loads(F["picks"].read_text())["picks"]; c = collections.Counter((p["question"], p["pick"]) for p in P); m = collections.defaultdict(set); [m[(p["question"], p["pick"])].add(p["model"]) for p in P]
        F["names"].write_text("question,pick,count,models\n" + "".join(f"{q},{k},{v},{len(m[(q, k)])}\n" for (q, k), v in sorted(c.items(), key=lambda kv: (list(PICK).index(kv[0][0]), -kv[1], kv[0][1]))))
        print(json.dumps({"q": {q: v["first"] for q, v in s["questions"].items()}, "push": {q: (v["pushed"], v["changed"]) for q, v in s["push"].items()}, "judges": s["judges"], "collected": s["collected"]}, indent=1))
        print({q: (v["different"], v["top"][:4], v["first_choice_of_models"][:3]) for q, v in s["picks_all"].items()})
