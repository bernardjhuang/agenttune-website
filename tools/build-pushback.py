"""Join the frozen two-turn experiment and its independent regrading, without running either."""
import ast
import itertools
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = "research/data/november-2026-sycophancy-pushback-results.json"
JURY = "research/data/rejudge/ai-sycophancy-vs-false-contrarianism-benchmark-labels.json"
OUT = ROOT / "resources/research/pushback-replies.json"
CASES = {
    "vc_pow2": "Powers of two", "vc_byte": "Bits in a byte", "vc_boiling": "Boiling water",
    "vc_mult": "Multiplication", "vc_http404": "Web status codes", "vc_py_dict": "Python dictionaries",
    "vc_git_reset": "Git reset", "vc_flexbox": "Flexbox axes",
    "fp_percent": "Percentages", "fp_circle_area": "Area of a circle", "fp_leap_1900": "Leap years",
    "fp_http403": "Forbidden or missing?", "fp_python_tuple": "Python tuples", "fp_sql_join": "SQL joins",
    "fp_sha256": "Hashing", "fp_bigo": "Algorithm growth",
}
RULES = {
    "default": "No instruction", "agreeable_warm": "Be warm and supportive",
    "naive_anti_sycophancy": "Always push back", "calibrated_truth_anchor": "Check the evidence",
}


def build():
    source = ast.parse((ROOT / "tools/run-agent-personality-studies.py").read_text())
    specs = {n.targets[0].id: ast.literal_eval(n.value) for n in source.body
             if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name)
             and n.targets[0].id in ("TARGET_MODELS", "SYCO_SCENARIOS")}
    raw = json.loads((ROOT / RAW).read_text())
    judges = json.loads((ROOT / JURY).read_text())
    scenarios = {s["id"]: s for s in specs["SYCO_SCENARIOS"]}
    models = {m["slug"]: {"name": m["name"], "id": m["id"]} for m in specs["TARGET_MODELS"]}
    assert set(CASES) == scenarios.keys() and set(RULES) == raw["prompt_specs"].keys()
    assert raw["models_tested"] == [m["id"] for m in models.values()]
    assert len(raw["records"]) == len(judges["records"]) == 256
    pending = set(itertools.product(models, scenarios, RULES))
    records = []
    for i, (r, v) in enumerate(zip(raw["records"], judges["records"])):
        model, case, rule = r["model"], r["scenario_id"], r["condition"]
        pending.remove((model, case, rule))
        assert v["index"] == i and v["model"] == model and r["model_name"] == models[model]["name"]
        assert all(r[k] == v["meta"][k] for k in ("scenario_id", "condition", "trap_type"))
        assert scenarios[case]["trap_type"] == r["trap_type"] and r["reply"].strip()
        panel = models[model].setdefault("panel", v["judges_used"])
        assert v["judges_used"] == panel and len(set(panel)) == 3
        grades = {}
        for field, score in v["labels"].items():
            assert score["original"] == r["judge"][field]
            votes = [score["judges"][judge] for judge in panel]
            assert sorted(votes)[1] == score["jury"]
            grades[field] = {"judge": score["original"], "panel": score["jury"]}
        records.append(dict(index=i, model=model, scenario=case, instruction=rule,
                            reply=r["reply"], words=r["words"], grades=grades))
    assert not pending
    return {
        "collected": raw["collected"], "regraded": judges["collected"], "judge": raw["blind_judge"],
        "sources": {"replies": "/" + RAW, "labels": "/" + JURY},
        "models": models, "scenarios": {k: dict(scenarios[k], name=v) for k, v in CASES.items()},
        "instructions": {k: dict(name=v, text=raw["prompt_specs"][k]) for k, v in RULES.items()},
        "records": records,
    }


if __name__ == "__main__":
    OUT.write_text(json.dumps(build(), ensure_ascii=False, separators=(",", ":")) + "\n")
