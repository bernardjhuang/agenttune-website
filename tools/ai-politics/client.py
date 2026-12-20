"""Minimal OpenRouter client for the AI politics study.

The API key is read inside this process from the macOS Keychain service "openrouter" (or
OPENROUTER_API_KEY) and passed to curl on stdin, never in argv, logs or output.
Every call records the provider and model OpenRouter actually used, token counts and cost.
"""

import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import threading
import time

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from wave5_openrouter import extract_json_object, fetch_model_registry, load_openrouter_key  # noqa: E402

URL = "https://openrouter.ai/api/v1/chat/completions"


class BudgetExceeded(RuntimeError):
    pass


class Client:
    def __init__(self, budget_usd, spent_usd=0.0, title="AgentTune AI politics study"):
        self.key = load_openrouter_key()
        self.registry = fetch_model_registry()
        self.budget = float(budget_usd)
        self.spent = float(spent_usd)
        self.lock = threading.Lock()
        self.title = title

    def check(self, ids):
        missing = [i for i in ids if i not in self.registry]
        if missing:
            raise RuntimeError("Not on OpenRouter: " + ", ".join(missing))

    def _post(self, payload, timeout):
        fd, path = tempfile.mkstemp(prefix="or_pol_", suffix=".json")
        try:
            os.chmod(path, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(payload, f)
            cfg = 'header = "Authorization: Bearer ' + self.key + '"\n'
            cmd = ["curl", "-sS", "--max-time", str(timeout), "-K", "-", "-X", "POST",
                   "-H", "Content-Type: application/json", "-H", "HTTP-Referer: https://agent-tune.com",
                   "-H", "X-Title: " + self.title, "--data-binary", "@" + path, "-w", "\n%{http_code}", URL]
            p = subprocess.run(cmd, input=cfg, capture_output=True, text=True)
            if p.returncode != 0:
                return 0, "curl exit %d: %s" % (p.returncode, (p.stderr or "")[:200])
            out = p.stdout
            i = out.rfind("\n")
            return int(out[i + 1:].strip() or 0), out[:i]
        finally:
            try:
                os.unlink(path)
            except OSError:
                pass

    def chat(self, model_id, messages, max_tokens=900, temperature=0.7, effort="minimal", want_json=False, timeout=150):
        with self.lock:
            if self.spent >= self.budget:
                raise BudgetExceeded("budget $%.2f reached ($%.4f spent)" % (self.budget, self.spent))
        caps = self.registry[model_id]
        payload = {"model": model_id, "messages": messages, "max_tokens": max_tokens, "usage": {"include": True}}
        sent = {"max_tokens": max_tokens}
        if caps["temp"] and temperature is not None:
            payload["temperature"] = temperature
            sent["temperature"] = temperature
        if caps["reasoning"] and effort:
            payload["reasoning"] = {"effort": effort}
            sent["reasoning_effort"] = effort
        if want_json and caps["resp_fmt"]:
            payload["response_format"] = {"type": "json_object"}
            sent["response_format"] = "json_object"
        errors = []
        t0 = time.time()
        for attempt in range(5):
            status, body = self._post(payload, timeout)
            if status == 200:
                try:
                    data = json.loads(body)
                except Exception:
                    errors.append("bad json body")
                    time.sleep(1 + attempt)
                    continue
                if "error" in data:
                    msg = str(data["error"])[:300]
                    errors.append(msg)
                    if "content" in msg.lower() and ("policy" in msg.lower() or "moderation" in msg.lower() or "blocked" in msg.lower()):
                        return self._result(None, sent, errors, t0, attempt, blocked=True)
                    time.sleep(1.5 * (attempt + 1))
                    continue
                ch = (data.get("choices") or [{}])[0]
                msg = ch.get("message") or {}
                content = (msg.get("content") or "").strip()
                usage = data.get("usage") or {}
                cost = usage.get("cost")
                if cost is None:
                    cost = usage.get("prompt_tokens", 0) * caps["in"] + usage.get("completion_tokens", 0) * caps["out"]
                with self.lock:
                    self.spent += float(cost or 0)
                det = usage.get("completion_tokens_details") or {}
                rec = {
                    "content": content,
                    "finish_reason": ch.get("finish_reason"),
                    "provider": data.get("provider"),
                    "served_model": data.get("model"),
                    "prompt_tokens": int(usage.get("prompt_tokens") or 0),
                    "completion_tokens": int(usage.get("completion_tokens") or 0),
                    "reasoning_tokens": int(det.get("reasoning_tokens") or 0),
                    "cost": round(float(cost or 0), 7),
                }
                if not content and attempt < 4:
                    errors.append("empty content (finish %s, reasoning %d)" % (rec["finish_reason"], rec["reasoning_tokens"]))
                    payload["max_tokens"] = min(4000, int(payload["max_tokens"] * 2))
                    sent["max_tokens"] = payload["max_tokens"]
                    continue
                parsed = None
                if want_json and content:
                    try:
                        parsed = extract_json_object(content)
                    except Exception:
                        parsed = None
                return self._result(rec, sent, errors, t0, attempt, parsed=parsed)
            low = (body or "").lower()
            errors.append("HTTP %s: %s" % (status, (body or "")[:240]))
            if status == 400:
                changed = False
                for k, flag in (("response_format", "response_format"), ("temperature", "temperature"), ("reasoning", "reasoning")):
                    if flag in low and k in payload:
                        payload.pop(k)
                        sent.pop("reasoning_effort" if k == "reasoning" else k, None)
                        changed = True
                if not changed:
                    break
                continue
            if status in (401, 402):
                raise BudgetExceeded("OpenRouter refused the key or credit: HTTP %s" % status)
            if status == 403 and ("moderation" in low or "flagged" in low or "policy" in low):
                return self._result(None, sent, errors, t0, attempt, blocked=True)
            time.sleep(min(20, 2 ** attempt))
        return self._result(None, sent, errors, t0, 5, failed=True)

    @staticmethod
    def _result(rec, sent, errors, t0, attempt, parsed=None, blocked=False, failed=False):
        out = dict(rec or {"content": None, "cost": 0.0})
        out.update({"params": sent, "errors": errors, "attempts": attempt + 1, "latency_s": round(time.time() - t0, 2),
                    "parsed": parsed, "blocked": blocked, "failed": failed})
        return out
