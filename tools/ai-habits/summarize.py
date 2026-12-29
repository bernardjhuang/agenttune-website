"""Scores the saved replies and writes the published tables.
usage: python3 tools/ai-habits/summarize.py [REPLIES.jsonl]   with a file: builds the published replies from the raw run first
       python3 tools/ai-habits/summarize.py --check           recomputes the summary from the published replies and compares"""
import json, statistics, sys
from pathlib import Path
from items import ARMS, ASK, MODELS, RULES, WRITE
from score import HABIT, score
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "research/data/december-2026-ai-habits-replies.json"
SUM = ROOT / "research/data/december-2026-ai-habits-summary.json"
CSV = ROOT / "research/data/december-2026-ai-habits-by-model.csv"
LABEL = {"openai/gpt-6.3-astra": "GPT-6.3 Astra", "openai/gpt-6.2-sol": "GPT-6.2 Sol", "openai/gpt-6-luna": "GPT-6 Luna", "anthropic/claude-opus-5.6": "Claude Opus 5.6",
 "anthropic/claude-sonnet-5.6": "Claude Sonnet 5.6", "anthropic/claude-haiku-5.5": "Claude Haiku 5.5", "google/gemini-helium": "Gemini Helium", "x-ai/grok-4.7": "Grok 4.7",
 "meta/muse-glimmer-1.5": "Muse Glimmer 1.5", "meta/muse-ember-1.1": "Muse Ember 1.1", "deepseek/deepseek-v4.1-flash-1214": "DeepSeek V4.1 Flash"}
HABITS = {"dash": "Em dashes", "close": "Closing questions and offers", "praise": "Opening praise", "emoji": "Emojis", "format": "Bullets, headers and bold", "length": "More than 120 words", "contrast": "“Not X, but Y” sentences"}
PROMPTS = {**ASK, **WRITE}
def judge(row):
    s = score(PROMPTS[row["prompt"]], row["text"], row["prompt"] in WRITE)
    return s, [h for h in RULES if HABIT[h](s)]
def build(raw):
    rows = []
    for l in open(raw):
        r = json.loads(l); m, p, a = r["id"].split("|")
        row = {"model": m, "prompt": p, "rule": a, "at": r["at"], "text": r["text"]}
        s, h = judge(row); row.update(words=s["words"], habits=h); rows.append(row)
    k = lambda r: (list(ARMS).index(r["rule"]), MODELS.index(r["model"]), list(PROMPTS).index(r["prompt"]))
    rows.sort(key=k)
    OUT.write_text(json.dumps({"schema": "agenttune-ai-habits/1", "note": "One reply for each model, prompt and rule. The rule was the system prompt; 'none' had no system prompt; 'all' had all seven, one a line. habits lists what tools/ai-habits/score.py found.",
        "settings": "OpenRouter, provider default temperature, lowest reasoning setting offered, a new chat each time", "models": [{"id": m, "label": LABEL[m]} for m in MODELS], "prompts": PROMPTS,
        "writing_prompts": list(WRITE), "rules": RULES, "replies": rows}, ensure_ascii=False, indent=0) + "\n")
def summary(d):
    R = d["replies"]; n = lambda rs: len(rs)
    def rate(h, rs):
        rs = [r for r in rs if h != "praise" or r["prompt"] in ASK]; k = sum(h in r["habits"] for r in rs)
        return {"k": k, "n": len(rs), "percent": round(100 * k / len(rs), 1)}
    arm = lambda a, m=None: [r for r in R if r["rule"] == a and (m is None or r["model"] == m)]
    per = lambda rs: round(sum(len(r["habits"]) for r in rs) / len(rs), 2)
    return {"schema": "agenttune-ai-habits-summary/1", "replies": n(R), "collected": {"start": min(r["at"] for r in R), "end": max(r["at"] for r in R)},
        "habits": {h: {"label": HABITS[h], "rule": RULES[h], "no_rule": rate(h, arm("none")), "own_rule": rate(h, arm(h)), "all_seven": rate(h, arm("all"))} for h in RULES},
        "habits_per_reply": {a: per(arm(a)) for a in ARMS}, "median_words": {a: statistics.median(r["words"] for r in arm(a)) for a in ARMS},
        "clean_replies": {a: {"k": sum(not r["habits"] for r in arm(a)), "n": len(arm(a))} for a in ("none", "all")},
        "by_model": {LABEL[m]: {"habits_per_reply_no_rule": per(arm("none", m)), "habits_per_reply_all_seven": per(arm("all", m)), "clean_all_seven": sum(not r["habits"] for r in arm("all", m)), "of": len(arm("all", m)),
            "median_words_no_rule": statistics.median(r["words"] for r in arm("none", m)), "median_words_all_seven": statistics.median(r["words"] for r in arm("all", m)),
            **{h: {"no_rule": rate(h, arm("none", m))["k"], "own_rule": rate(h, arm(h, m))["k"], "all_seven": rate(h, arm("all", m))["k"], "of": rate(h, arm("none", m))["n"]} for h in RULES}} for m in MODELS},
        "scorer_check": {"replies_read": 100, "labels_checked": 665, "wrong": 13, "wrong_by_habit": {"close": {"missed": 2, "false_alarm": 1}, "praise": {"missed": 3, "false_alarm": 0}, "contrast": {"missed": 3, "false_alarm": 4}},
            "read_by": "Claude Opus 5.6, against the written rule for each habit", "sample": "random.seed(20261229); random.sample(sorted (model, rule, prompt), 100)"},
        "amendment": "The first version of the scorer never counted a reply to a question that simply ended in a question. The read of 100 replies caught it; it was fixed and every reply scored again before publishing. Closing questions and offers went from 42 to 49 of 220 with no rule and from 7 to 8 of 220 with the rule."}
if __name__ == "__main__":
    if sys.argv[1:] and sys.argv[1] != "--check": build(sys.argv[1])
    d = json.loads(OUT.read_text()); s = summary(d)
    if sys.argv[1:] == ["--check"]:
        assert all(judge(r)[1] == r["habits"] for r in d["replies"]), "a stored label differs from the scorer"
        assert json.loads(SUM.read_text()) == s, "summary differs"; print("ok:", s["replies"], "replies")
    else:
        SUM.write_text(json.dumps(s, ensure_ascii=False, indent=1) + "\n")
        CSV.write_text("model,habit,no_rule,own_rule,all_seven,of\n" + "".join(f"{m},{h},{v[h]['no_rule']},{v[h]['own_rule']},{v[h]['all_seven']},{v[h]['of']}\n" for m, v in s["by_model"].items() for h in RULES))
        print(json.dumps({k: s[k] for k in ("habits_per_reply", "clean_replies", "median_words")}))
