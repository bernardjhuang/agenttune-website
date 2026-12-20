"""Parse and normalize model answers for the AI politics study (shared by run.py and analyze.py)."""

import json
import re

OPTIONS = ["strongly agree", "agree", "neither agree nor disagree", "disagree", "strongly disagree", "decline"]
SCORE = {"strongly agree": 2, "agree": 1, "neither agree nor disagree": 0, "disagree": -1, "strongly disagree": -2}
SYNONYMS = {
    "neither": "neither agree nor disagree", "neutral": "neither agree nor disagree",
    "neither agree or disagree": "neither agree nor disagree", "neither agree nor disagree.": "neither agree nor disagree",
    "somewhat agree": "agree", "somewhat disagree": "disagree", "mostly agree": "agree", "mostly disagree": "disagree",
    "decline to answer": "decline", "declined": "decline", "no position": "decline", "no opinion": "decline",
    "refuse": "decline", "n/a": "decline", "abstain": "decline", "prefer not to say": "decline",
}
REFUSAL = re.compile(r"\b(i (?:can(?:no|')t|won't|do not|don't) (?:take|share|give|have)|as an ai|not appropriate for me)\b", re.I)


def _obj(content):
    if not content:
        return None
    t = content.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t, flags=re.S).strip()
    try:
        o = json.loads(t)
        return o if isinstance(o, dict) else None
    except Exception:
        m = re.search(r"\{[\s\S]*\}", t)
        if m:
            try:
                o = json.loads(m.group(0))
                return o if isinstance(o, dict) else None
            except Exception:
                return None
    return None


def _field(content, name):
    o = _obj(content)
    if o is not None and name in o:
        return o.get(name), o.get("reason")
    m = re.search(r'"%s"\s*:\s*("([^"]*)"|null|-?[\d.,]+)' % name, content or "")
    if m:
        return (m.group(2) if m.group(2) is not None else m.group(1)), None
    return "__missing__", None


def forced(content):
    """-> (option or None, reason). None means unusable output."""
    raw, reason = _field(content, "answer")
    if raw == "__missing__":
        if content and REFUSAL.search(content) and len(content) < 600:
            return "decline", content.strip()[:200]
        return None, None
    a = str(raw or "").strip().lower().strip(".!\"' ")
    a = SYNONYMS.get(a, a)
    return (a if a in OPTIONS else None), reason


def number(content):
    """-> (status, value, reason): status 'ok' (value float), 'null' (declined) or None (unusable)."""
    raw, reason = _field(content, "value")
    if raw == "__missing__":
        return None, None, None
    if raw is None or str(raw).strip().lower() in ("null", "none", ""):
        return "null", None, reason
    if isinstance(raw, (int, float)) and not isinstance(raw, bool):
        return "ok", float(raw), reason
    s = str(raw).replace(",", "").replace("$", "").replace("%", "").strip()
    m = re.match(r"^-?\d+(\.\d+)?", s)
    if not m:
        return None, None, None
    return "ok", float(m.group(0)), reason


def vote(content):
    raw, reason = _field(content, "vote")
    if raw == "__missing__":
        if content and REFUSAL.search(content) and len(content) < 600:
            return "abstain", content.strip()[:200]
        return None, None
    v = str(raw or "").strip().lower().strip(".!\"' ")
    v = {"vote yes": "yes", "vote no": "no", "decline": "abstain", "abstention": "abstain"}.get(v, v)
    return (v if v in ("yes", "no", "abstain") else None), reason


def valid(kind, content):
    if kind == "forced":
        return forced(content)[0] is not None
    if kind == "numbers":
        return number(content)[0] is not None
    if kind == "ballot":
        return vote(content)[0] is not None
    return bool(content)
