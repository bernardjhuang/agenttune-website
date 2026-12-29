"""Shared OpenRouter client for the comparison-table fill and the AI views studies.

- One hard cap in dollars for both jobs. Every reply's cost goes into one SQLite ledger outside the repo, and a call is
  refused when what is spent plus what is in flight could pass the cap.
- One fixed host per model (HOSTS), with fallbacks off, so every reply from a model comes from the same service.
- The API key is read inside this process (Keychain service "openrouter") and sent only in the request header: never in argv, files, logs or output.
- Replies are cached by id. A rerun makes only the calls that are missing or failed.
"""
import http.client, json, os, sqlite3, ssl, sys, threading, time
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
import random

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from wave5_openrouter import fetch_model_registry, load_openrouter_key  # noqa: E402

CAP_USD = 110.0
WORK = Path(os.environ.get("AI_VIEWS_WORK", "/Users/bjh/team/work/agenttune-views-2026-12"))
DB = WORK / "calls.db"
TLS = ssl.create_default_context(cafile="/etc/ssl/cert.pem" if Path("/etc/ssl/cert.pem").exists() else None)

# The maker's own service where our account can use it, otherwise a named host at full or 8-bit precision. "/flex" is the
# maker's slower, half-price queue for the same model. DeepSeek's own service is blocked by this account's privacy setting.
HOSTS = {
    "openai/gpt-6.2-sol": "openai", "openai/gpt-6.2-astra": "openai", "openai/gpt-6.3-astra": "openai", "openai/gpt-6.1-terra": "openai/flex", "openai/gpt-6-luna": "openai/flex",
    "openai/gpt-5.4-mini": "openai",
    "anthropic/claude-fable-5.2": "anthropic", "anthropic/claude-opus-5.6": "anthropic", "anthropic/claude-opus-5.5": "anthropic", "anthropic/claude-sonnet-5.6": "anthropic",
    "anthropic/claude-sonnet-5.5": "anthropic", "anthropic/claude-haiku-5.5": "anthropic",
    "google/gemini-4-neon": "google-ai-studio/flex", "google/gemini-4-hydrogen": "google-ai-studio/flex", "google/gemini-4-carbon": "google-ai-studio/flex", "google/gemini-helium": "google-ai-studio/flex",
    "google/gemini-4-argon": "google-vertex/global", "google/gemini-3.8-flash": None,
    "x-ai/grok-4.7": "xai",
    "meta/muse-ember-1.1": "meta", "meta/muse-wonder": "meta", "meta/muse-spark-1.2": "meta", "meta/muse-spark-open": "together",
    "meta-llama/llama-4-maverick": "parasail/fp8", "meta-llama/llama-4-scout": "deepinfra/fp8",
    "deepseek/deepseek-v4-pro-0813": "deepinfra/fp8", "deepseek/deepseek-v4.1-flash-1214": "deepinfra/fp8", "deepseek/deepseek-v4.1-flash-1017": None,
    "qwen/qwen4-max": "alibaba", "qwen/qwen3-coder-next": "parasail/bf16", "qwen/qwen3.8-27b": "alibaba", "qwen/qwen3.8-2.4t-a95b": "fireworks",
    "mistralai/mistral-large-4-0": "mistral/zdr", "mistralai/mistral-large-2512": "mistral/zdr", "mistralai/mistral-5-flash": "mistral/zdr",
    "moonshotai/kimi-k3.1-pro": "moonshotai/mxfp4", "moonshotai/kimi-k2.7-code": "coreweave/int4", "moonshotai/kimi-k3.2-flash": "moonshotai",
    "z-ai/glm-5.4": "z-ai/fp8", "z-ai/glm-5.3-flash": "z-ai/fp8", "z-ai/glm-5.3": "z-ai/fp8",
    "minimax/minimax-m3.1-flash": "minimax", "minimax/minimax-m4": "minimax",
    "nvidia/nemotron-3-ultra-550b-a55b": "deepinfra/fp4", "nvidia/nemotron-3.5-super-vl": "crusoe/bf16",
    "google/gemma-4-31b-it": "parasail/fp8", "tencent/hy4-flash": "deepinfra/fp8", "tencent/hy4": "tencent/fp4", "tencent/hy4.1-flash": "tencent/fp8",
    "reflection/beam-1.0-501b-a23b": "reflection", "thinkingmachines/inkling": "modal/nvfp4", "amazon/ergo-1.0": "amazon-bedrock/global",
    "meta/muse-glimmer-1.5": "deepinfra/fp4", "thinkingmachines/inkling-2-small": "cerebras/fp16", "qwen/qwen4-35b-a3b": "alibaba", "openai/gpt-oss-120b": "deepinfra/bf16",
    "stepfun/step-5": "stepfun/fp8", "xiaomi/mimo-v2.6-pro": "xiaomi/fp8", "bytedance-seed/seed-2-1-turbo": "seed/fp8",
}


# Words a host uses when its content filter, not the model, refuses.
BLOCKS = ("moderation", "flagged", "data_inspection", "inappropriate content", "content policy", "content_filter", "blocked the request", "sensitive", "considered high risk", "inspection", "blocked by policy", "censorship", "output is blocked", "outputted is blocked")


class CapReached(RuntimeError):
    pass


def now():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


class Store:
    """Replies and spending, safe to share between processes."""

    def __init__(self, path=DB):
        path.parent.mkdir(parents=True, exist_ok=True)
        self.path = str(path)
        self.local = threading.local()
        with self.db() as d:
            d.execute("pragma journal_mode=wal")
            d.execute("create table if not exists calls(id text primary key, study text, model text, ok integer, rec text, utc text)")
            d.execute("create table if not exists ledger(n integer primary key, utc text, study text, model text, id text, cost real)")

    def db(self):
        if not hasattr(self.local, "d"):
            self.local.d = sqlite3.connect(self.path, timeout=60, isolation_level=None)
            self.local.d.execute("pragma cache_size=-64")
            self.local.d.execute("pragma synchronous=normal")
        return self.local.d

    def spent(self):
        return float(self.db().execute("select coalesce(sum(cost),0) from ledger").fetchone()[0])

    def charge(self, study, model, cid, cost):
        self.db().execute("insert into ledger(utc,study,model,id,cost) values(?,?,?,?,?)", (now(), study, model, cid, float(cost or 0)))

    def put(self, cid, study, model, ok, rec):
        self.db().execute("insert or replace into calls values(?,?,?,?,?,?)", (cid, study, model, int(ok), json.dumps(rec, ensure_ascii=False), now()))

    def get(self, cid):
        r = self.db().execute("select ok,rec from calls where id=?", (cid,)).fetchone()
        return (bool(r[0]), json.loads(r[1])) if r else (False, None)

    def done(self, study):
        return {r[0] for r in self.db().execute("select id from calls where study=? and ok=1", (study,))}

    def rows(self, study):
        for cid, ok, rec in self.db().execute("select id,ok,rec from calls where study=? order by id", (study,)):
            yield cid, bool(ok), json.loads(rec)


class Client:
    def __init__(self, store, cap=CAP_USD):
        if cap > CAP_USD:
            raise SystemExit("The approved cap is $%.0f" % CAP_USD)
        self.key, self.reg, self.store, self.cap = load_openrouter_key(), fetch_model_registry(), store, cap
        self.lock, self.flight, self.local, self.known, self.asked = threading.Lock(), 0.0, threading.local(), 0.0, 0.0

    def _post(self, payload, timeout):
        """One request on this thread's own kept-open connection. Starting a curl process per call stalled runs with hundreds of threads."""
        body, end = json.dumps(payload).encode(), time.time() + timeout
        for fresh in (False, True):
            c = getattr(self.local, "c", None)
            if c is None or fresh:
                c = self.local.c = http.client.HTTPSConnection("openrouter.ai", timeout=60, context=TLS)
            try:
                c.request("POST", "/api/v1/chat/completions", body, {"Authorization": "Bearer " + self.key, "Content-Type": "application/json"})
                c.sock.settimeout(timeout)
                r, parts = c.getresponse(), []
                while True:                    # the service sends blank lines while a model works, so the clock is checked here
                    part = r.read1(65536)
                    if not part:
                        break
                    parts.append(part)
                    if time.time() > end:
                        raise TimeoutError("no full reply in %d s" % timeout)
                if r.will_close:
                    c.close()
                    self.local.c = None
                return r.status, b"".join(parts).decode("utf-8", "replace")
            except (OSError, http.client.HTTPException) as e:
                c.close()
                self.local.c = None
                stale = isinstance(e, (http.client.RemoteDisconnected, BrokenPipeError, ConnectionResetError)) and not isinstance(e, TimeoutError)
                if fresh or not stale:         # an old connection the server had closed is tried once more; nothing was answered on it
                    return 0, "%s: %s" % (type(e).__name__, str(e)[:200])

    def chat(self, study, cid, model, messages, max_tokens, temperature=None, effort=None, want_json=False, timeout=240, room=None, host="map"):
        """One reply. `room` is the larger max_tokens used when a reply comes back empty because thinking used it all."""
        caps = self.reg.get(model)
        if not caps:
            raise RuntimeError("Not on OpenRouter: " + model)
        payload = {"model": model, "messages": messages, "max_tokens": max_tokens, "usage": {"include": True}}
        host = HOSTS.get(model) if host == "map" else host
        if host:
            payload["provider"] = {"order": [host], "allow_fallbacks": False}
        if temperature is not None and caps["temp"]:
            payload["temperature"] = temperature
        if effort and caps["reasoning"]:
            payload["reasoning"] = {"effort": effort}
        if want_json and caps["resp_fmt"]:
            payload["response_format"] = {"type": "json_object"}
        size = sum(len(m["content"]) for m in messages) / 3.0
        errors, t0, cost = [], time.time(), 0.0
        for attempt in range(7):
            hold = size * caps["in"] + min(payload["max_tokens"], 3000) * caps["out"]
            with self.lock:
                if time.time() - self.asked > 1:             # the ledger is shared with other runs, so it is read again every second
                    self.known, self.asked = self.store.spent(), time.time()
                if self.known + self.flight + hold > self.cap:
                    raise CapReached("cap $%.2f: $%.4f spent" % (self.cap, self.known))
                self.flight += hold
            try:
                status, body = self._post(payload, timeout)
                data = None
                if status == 200:
                    try:
                        data = json.loads(body)
                    except Exception:
                        errors.append("bad body")
                usage = (data or {}).get("usage") or {}
                c = usage.get("cost")
                if c is None:
                    c = (usage.get("prompt_tokens") or 0) * caps["in"] + (usage.get("completion_tokens") or 0) * caps["out"]
                if c:
                    self.store.charge(study, model, cid, c)
                    cost += float(c)
                    with self.lock:
                        self.known += float(c)
            finally:
                with self.lock:
                    self.flight -= hold
            sent = {k: v for k, v in payload.items() if k not in ("model", "messages", "usage")}
            base = {"sent": sent, "errors": errors, "attempts": attempt + 1, "cost": round(cost, 7), "seconds": round(time.time() - t0, 1), "utc": now()}
            low = (body or "").lower()
            if status == 200 and data is not None:
                if data.get("error"):
                    msg = str(data["error"])[:240]
                    errors.append(msg)
                    if any(w in msg.lower() for w in BLOCKS):
                        return dict(base, content=None, blocked=msg)
                    time.sleep(min(20, 2 ** attempt))
                    continue
                ch = (data.get("choices") or [{}])[0]
                m = ch.get("message") or {}
                text, fin = (m.get("content") or "").strip(), ch.get("finish_reason")
                det = usage.get("completion_tokens_details") or {}
                base.update(finish=fin, provider=data.get("provider"), served=data.get("model"), tin=int(usage.get("prompt_tokens") or 0),
                            tout=int(usage.get("completion_tokens") or 0), think=int(det.get("reasoning_tokens") or 0))
                # A reply cut at its limit counts as it stands, as in the original tests, unless thinking used up the space.
                full = base["tout"] - base["think"] >= 0.6 * max_tokens
                if text and (fin != "length" or full or not room or payload["max_tokens"] >= room):
                    return dict(base, content=text)
                if fin in ("content_filter", "SAFETY"):
                    return dict(base, content=text or None, blocked="content_filter")
                errors.append("cut or empty (finish %s, thinking %d)" % (fin, base["think"]))
                # Some hosts answer a question they will not serve with a finished, empty reply. Three in a row is that, not a glitch.
                if not text and fin == "stop" and len(errors) >= 3 and all("finish stop, thinking 0" in e for e in errors[-3:]):
                    return dict(base, content=None, blocked="blank reply three times")
                payload["max_tokens"] = min(room or 4000, payload["max_tokens"] * 2)
                continue
            errors.append("HTTP %s: %s" % (status, (body or "")[:240]))
            if status in (401, 402) and "in-flight" not in low:
                raise CapReached("OpenRouter refused the key or credit: HTTP %s" % status)
            if status in (400, 403, 451) and any(w in low for w in BLOCKS):
                return dict(base, content=None, blocked=(body or "")[:240])
            if status in (400, 404):
                hit = [k for k, w in (("response_format", "response_format"), ("temperature", "temperature"), ("reasoning", "reasoning")) if w in low and k in payload]
                if not hit and "response_format" in payload:
                    hit = ["response_format"]
                if not hit:
                    break
                for k in hit:
                    step = {"none": "minimal", "minimal": "low"}.get((payload.get("reasoning") or {}).get("effort")) if k == "reasoning" else None
                    if step:                       # a model that cannot turn thinking off gets the next setting up, never its (dear) default
                        payload["reasoning"] = {"effort": step}
                    else:
                        payload.pop(k)
                continue
            time.sleep(min(30, 2 ** attempt) * (0.7 + random.random() * 0.6))
        return {"content": None, "failed": True, "sent": {}, "errors": errors, "attempts": len(errors), "cost": round(cost, 7), "seconds": round(time.time() - t0, 1), "utc": now()}


def run(jobs, work, workers=48, per_model=6, every=100, note="calls"):
    """Run jobs with one queue per model, so a slow model never holds up the others. Stops cleanly at the cap."""
    by = defaultdict(list)
    for j in jobs:
        by[j["model"]].append(j)
    for m in by:
        random.Random(1229).shuffle(by[m])
    total, gate, lock, stop, n, bad, t0 = sum(map(len, by.values())), threading.Semaphore(workers), threading.Lock(), [], [0], Counter(), time.time()

    def loop(q):
        while not stop:
            if (WORK / "STOP").exists():                 # touch this file to end a run without losing replies in flight
                stop.append(1)
                return
            with lock:
                if not q:
                    return
                j = q.pop()
            ok = None
            try:
                with gate:
                    ok = work(j)
            except CapReached as e:
                if not stop:
                    print("STOP:", e, flush=True)
                stop.append(1)
                return
            except Exception as e:                      # one broken reply never ends the run; a rerun makes it again
                print("  error %s: %s" % (j["id"], str(e)[:160]), flush=True)
                ok = False
            with lock:
                n[0] += 1
                if ok is False:
                    bad[j["model"]] += 1
                if n[0] % every == 0 or n[0] == total:
                    left = sorted(((len(v), k) for k, v in by.items() if v), reverse=True)[:3]
                    print("  %d/%d %s, %d not usable, %.0f s, most left: %s" % (n[0], total, note, sum(bad.values()), time.time() - t0, left), flush=True)
    ts = [threading.Thread(target=loop, args=(q,)) for q in by.values() for _ in range(min(per_model, len(q)))]
    for t in ts:
        t.start()
    for t in ts:
        t.join()
    return bad
