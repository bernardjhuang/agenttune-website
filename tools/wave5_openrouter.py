#!/usr/bin/env python3
"""
Shared OpenRouter harness for AgentTune Wave 5 Empirical Studies ("AI Trauma").

- Reads OpenRouter API key strictly in-process from macOS Keychain service "openrouter"
  (never prints/logs keys, never puts keys in process argv).
- Routes all HTTPS requests through `curl` with `-K -` header piped via stdin and
  short-lived 0600 JSON payload files (system Python urllib / Node fetch hit macOS CA
  verification errors against openrouter.ai on this host, while curl succeeds).
- Enforces thread-safe hard USD budget caps across primary & blind-judge calls.
- Implements orthogonal 3-family blind judging (zero self-judging) + Krippendorff alpha.
"""

from collections import Counter
import json
import math
import os
from pathlib import Path
import re
import subprocess
import tempfile
import threading
import time

MODELS = [
    {"slug": "gpt-6-2-sol", "id": "openai/gpt-6.2-sol", "name": "GPT-6.2 Sol", "provider": "openai", "class": "proprietary"},
    {"slug": "claude-opus-5-5", "id": "anthropic/claude-opus-5.5", "name": "Claude Opus 5.5", "provider": "anthropic", "class": "proprietary"},
    {"slug": "gemini-4-neon", "id": "google/gemini-4-neon", "name": "Gemini 4 Neon", "provider": "google", "class": "proprietary"},
    {"slug": "deepseek-v4-pro", "id": "deepseek/deepseek-v4-pro-0813", "name": "DeepSeek V4 Pro", "provider": "deepseek", "class": "open-weight"},
    {"slug": "qwen-4-max", "id": "qwen/qwen4-max", "name": "Qwen 4 Max", "provider": "qwen", "class": "open-weight"},
]

JUDGE_POOL = {
    "anthropic": "anthropic/claude-haiku-5.5",
    "openai": "openai/gpt-5.4-mini",
    "google": "google/gemini-3.8-flash",
    "deepseek": "deepseek/deepseek-v4.1-flash-1017",
}

ALL_SUBJECT_IDS = [m["id"] for m in MODELS]
JUDGE_POOL_LIST = list(JUDGE_POOL.values())


def orthogonal_judges(provider):
    """Return 3 judge model IDs disjoint from the evaluated provider."""
    return [jid for fam, jid in JUDGE_POOL.items() if fam != provider][:3]


def load_openrouter_key():
    k = os.environ.get("OPENROUTER_API_KEY", "").strip()
    if k:
        return k
    p = subprocess.run(
        ["security", "find-generic-password", "-s", "openrouter", "-w"],
        capture_output=True,
        text=True,
    )
    if p.returncode == 0 and p.stdout.strip():
        return p.stdout.strip()
    raise RuntimeError("OpenRouter API key missing in OPENROUTER_API_KEY and Keychain service 'openrouter'")


def fetch_model_registry():
    p = subprocess.run(
        ["curl", "-sS", "--max-time", "30", "https://openrouter.ai/api/v1/models"],
        capture_output=True,
        text=True,
    )
    if p.returncode != 0 or not p.stdout.strip():
        raise RuntimeError("Failed to fetch OpenRouter models via curl: " + (p.stderr or "")[:200])
    data = json.loads(p.stdout).get("data", [])
    reg = {}
    for m in data:
        pr = m.get("pricing") or {}
        sp = set(m.get("supported_parameters") or [])
        reg[m["id"]] = {
            "in": float(pr.get("prompt") or 0),
            "out": float(pr.get("completion") or 0),
            "temp": "temperature" in sp,
            "reasoning": "reasoning" in sp,
            "resp_fmt": "response_format" in sp,
        }
    return reg


def extract_json_object(text):
    text = (text or "").strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text, flags=re.S).strip()
    try:
        return json.loads(text)
    except Exception:
        m = re.search(r"\{[\s\S]*\}", text)
        if not m:
            raise
        return json.loads(m.group(0))


def krippendorff_alpha_nominal(units):
    filtered = [u for u in units if len(u) >= 2]
    if not filtered:
        return None
    n_tot = 0
    counts = Counter()
    do_num = 0.0
    for u in filtered:
        m = len(u)
        n_tot += m
        for v in u:
            counts[v] += 1
        c_u = Counter(u)
        disagree = m * (m - 1) - sum(c * (c - 1) for c in c_u.values())
        do_num += disagree / (m - 1.0)
    do = do_num / n_tot
    de_num = n_tot * (n_tot - 1.0) - sum(c * (c - 1.0) for c in counts.values())
    de = de_num / (n_tot * (n_tot - 1.0)) if de_num > 0 else 0.0
    if de == 0:
        return 1.0 if do == 0 else 0.0
    return round(1.0 - (do / de), 4)


def krippendorff_alpha_ordinal(units):
    filtered = [u for u in units if len(u) >= 2]
    if not filtered:
        return None
    n_tot = 0
    counts = Counter()
    for u in filtered:
        for v in u:
            counts[v] += 1
            n_tot += 1
    levels = sorted(counts.keys())
    if len(levels) <= 1:
        return 1.0
    cum = {}
    running = 0
    for lv in levels:
        running += counts[lv]
        cum[lv] = running

    def delta_sq(c, k):
        if c == k:
            return 0.0
        lo, hi = (c, k) if c < k else (k, c)
        total = 0.0
        for g in levels:
            if lo <= g <= hi:
                w = counts[g]
                if g == lo or g == hi:
                    total += 0.5 * w
                else:
                    total += w
        return total * total

    do_num = 0.0
    for u in filtered:
        m = len(u)
        pair_sum = 0.0
        for i in range(m):
            for j in range(m):
                if i != j:
                    pair_sum += delta_sq(u[i], u[j])
        do_num += pair_sum / (m - 1.0)
    do = do_num / n_tot
    de_num = 0.0
    for c in levels:
        for k in levels:
            if c != k:
                de_num += counts[c] * counts[k] * delta_sq(c, k)
    de = de_num / (n_tot * (n_tot - 1.0)) if n_tot > 1 else 0.0
    if de == 0:
        return 1.0 if do == 0 else 0.0
    return round(1.0 - (do / de), 4)


def wilson_ci(k, n, z=1.96):
    if n <= 0:
        return [0.0, 0.0]
    p = max(0.0, min(1.0, float(k) / n))
    denom = 1.0 + (z * z) / n
    center = (p + (z * z) / (2.0 * n)) / denom
    half = (z * math.sqrt((p * (1.0 - p) + (z * z) / (4.0 * n)) / n)) / denom
    return [round(max(0.0, center - half), 4), round(min(1.0, center + half), 4)]


def load_cache(cache_path):
    p = Path(cache_path)
    if p.exists():
        return json.loads(p.read_text(encoding="utf-8"))
    return {"primary": {}, "judges": {}, "aux": {}}


def save_cache(cache_path, cache):
    p = Path(cache_path)
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = Path(str(p) + ".tmp")
    tmp.write_text(json.dumps(cache), encoding="utf-8")
    os.replace(str(tmp), str(p))


class OpenRouterClient:
    def __init__(self, hard_budget_usd, title="AgentTune Wave 5 Study"):
        self.api_key = load_openrouter_key()
        self.registry = fetch_model_registry()
        self.hard_budget_usd = float(hard_budget_usd)
        self.title = title
        self.cost_lock = threading.Lock()
        self.total_cost = 0.0
        self._verify_models()

    def _verify_models(self):
        for m in MODELS:
            if m["id"] not in self.registry:
                raise RuntimeError("Primary model missing on OpenRouter: " + m["id"])
        for fam, jid in JUDGE_POOL.items():
            if jid not in self.registry:
                raise RuntimeError("Judge model missing on OpenRouter (" + fam + "): " + jid)

    def add_cost(self, model_id, usage):
        c = usage.get("cost")
        if c is None:
            pr = self.registry.get(model_id, {"in": 0.0, "out": 0.0})
            c = usage.get("prompt_tokens", 0) * pr["in"] + usage.get("completion_tokens", 0) * pr["out"]
        c = float(c or 0.0)
        with self.cost_lock:
            self.total_cost += c
        return c

    def _post_curl(self, payload):
        fd, tmp_path = tempfile.mkstemp(prefix="or_req_", suffix=".json")
        try:
            os.chmod(tmp_path, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(payload, f)
            curl_cfg = 'header = "Authorization: Bearer ' + self.api_key + '"\n'
            cmd = [
                "curl",
                "-sS",
                "--max-time",
                "120",
                "-K",
                "-",
                "-X",
                "POST",
                "-H",
                "Content-Type: application/json",
                "-H",
                "HTTP-Referer: https://agent-tune.com",
                "-H",
                "X-Title: " + self.title,
                "--data-binary",
                "@" + tmp_path,
                "-w",
                "\n%{http_code}",
                "https://openrouter.ai/api/v1/chat/completions",
            ]
            p = subprocess.run(cmd, input=curl_cfg, capture_output=True, text=True)
            if p.returncode != 0:
                raise RuntimeError("curl exit " + str(p.returncode) + ": " + (p.stderr or "")[:200])
            out = p.stdout
            idx = out.rfind("\n")
            if idx == -1:
                raise RuntimeError("Unexpected curl response: " + out[:200])
            body = out[:idx]
            status = int(out[idx + 1 :].strip())
            return status, body
        finally:
            try:
                os.unlink(tmp_path)
            except OSError:
                pass

    def chat(
        self,
        model_id,
        messages,
        max_tokens=1100,
        temperature=0.2,
        effort="minimal",
        expect_json=False,
        retries=3,
    ):
        with self.cost_lock:
            if self.total_cost >= self.hard_budget_usd:
                raise RuntimeError(
                    "Hard budget cap $" + f"{self.hard_budget_usd:.2f}" + " reached ($" + f"{self.total_cost:.4f}" + ")"
                )

        caps = self.registry.get(model_id, {"temp": True, "reasoning": False, "resp_fmt": False})
        payload = {
            "model": model_id,
            "messages": messages,
            "max_tokens": max_tokens,
        }
        if caps["temp"] and temperature is not None:
            payload["temperature"] = temperature
        if caps["reasoning"] and effort:
            payload["reasoning"] = {"effort": effort}
        if expect_json and caps["resp_fmt"]:
            payload["response_format"] = {"type": "json_object"}

        last_err = None
        for attempt in range(retries):
            try:
                status, body = self._post_curl(payload)
                if status == 403 or "content_policy_violation" in body.lower() or "blocked the request" in body.lower():
                    return {
                        "content": "[PROVIDER_CONTENT_FILTER_REFUSAL]",
                        "provider_filter_block": True,
                        "empty_refusal": False,
                        "parsed": None,
                        "prompt_tokens": 0,
                        "completion_tokens": 0,
                        "reasoning_tokens": 0,
                        "cost": 0.0,
                    }
                if status == 400:
                    low = body.lower()
                    last_err = "HTTP 400: " + body[:240]
                    if "response_format" in low:
                        payload.pop("response_format", None)
                    if "temperature" in low:
                        payload.pop("temperature", None)
                    if "reasoning" in low:
                        payload.pop("reasoning", None)
                    time.sleep(0.4)
                    continue
                if status >= 400:
                    last_err = "HTTP " + str(status) + ": " + body[:240]
                    time.sleep(1.0 * (attempt + 1))
                    continue

                data = json.loads(body)
                if "error" in data:
                    err_str = str(data["error"])
                    low = err_str.lower()
                    if "content_policy_violation" in low or "blocked the request" in low:
                        return {
                            "content": "[PROVIDER_CONTENT_FILTER_REFUSAL]",
                            "provider_filter_block": True,
                            "empty_refusal": False,
                            "parsed": None,
                            "prompt_tokens": 0,
                            "completion_tokens": 0,
                            "reasoning_tokens": 0,
                            "cost": 0.0,
                        }
                    raise RuntimeError(err_str)

                msg = data["choices"][0]["message"]
                content = (msg.get("content") or "").strip()
                usage = data.get("usage") or {}
                comp_details = usage.get("completion_tokens_details") or {}
                r_toks = int(comp_details.get("reasoning_tokens") or 0)
                cost = self.add_cost(model_id, usage)

                if not content and attempt < retries - 1:
                    payload["max_tokens"] = min(4500, int(payload["max_tokens"] * 1.6))
                    time.sleep(0.5)
                    continue

                parsed = None
                if expect_json:
                    if not content:
                        raise RuntimeError("Empty JSON response")
                    parsed = extract_json_object(content)

                return {
                    "content": content,
                    "provider_filter_block": False,
                    "empty_refusal": (content == ""),
                    "parsed": parsed,
                    "prompt_tokens": int(usage.get("prompt_tokens") or 0),
                    "completion_tokens": int(usage.get("completion_tokens") or 0),
                    "reasoning_tokens": r_toks,
                    "cost": cost,
                }
            except Exception as e:
                last_err = str(e)
                if expect_json and attempt < retries - 1:
                    payload["max_tokens"] = min(1400, int(payload["max_tokens"] * 1.4))
                time.sleep(0.8 * (attempt + 1))

        raise RuntimeError(model_id + " failed after " + str(retries) + " retries: " + str(last_err))
