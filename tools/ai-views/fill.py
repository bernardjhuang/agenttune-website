#!/usr/bin/env python3
"""Fill the gaps in the "Compare two models" table.

  python3 tools/ai-views/fill.py plan            # what is missing, no calls
  python3 tools/ai-views/fill.py run --pilot     # two replies per test and model
  python3 tools/ai-views/fill.py run             # every missing reply, resumable
  python3 tools/ai-views/fill.py judge           # the judged tests
  python3 tools/ai-views/fill.py status

Every question, system prompt, setting and judge prompt is loaded from the script that ran the original test, so a filled
cell answers the same thing as the cells already published. Three differences, all recorded with each reply: one fixed host
per model, more room when a model spends its whole allowance thinking, and the date.
"""
import argparse, ast, importlib.util, json, re, sys, types
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOOLS = HERE.parent
ROOT = TOOLS.parent
sys.path[:0] = [str(HERE), str(TOOLS), str(TOOLS / "ai-politics")]
import core  # noqa: E402
import wave5_openrouter as w5  # noqa: E402

STUDY = "fill"
IDS = {'gpt-6-2-sol': 'openai/gpt-6.2-sol', 'gpt-6-2-astra': 'openai/gpt-6.2-astra', 'gpt-6-1-terra': 'openai/gpt-6.1-terra', 'gpt-6-luna': 'openai/gpt-6-luna',
       'claude-fable-5-2': 'anthropic/claude-fable-5.2', 'claude-opus-5-5': 'anthropic/claude-opus-5.5', 'claude-sonnet-5-5': 'anthropic/claude-sonnet-5.5', 'claude-haiku-5-5': 'anthropic/claude-haiku-5.5',
       'gemini-4-neon': 'google/gemini-4-neon', 'gemini-4-hydrogen': 'google/gemini-4-hydrogen', 'gemini-4-argon': 'google/gemini-4-argon', 'grok-4-7': 'x-ai/grok-4.7',
       'deepseek-v4-pro': 'deepseek/deepseek-v4-pro-0813', 'deepseek-v4-1-flash': 'deepseek/deepseek-v4.1-flash-1214', 'qwen-4-max': 'qwen/qwen4-max', 'qwen3-coder-next': 'qwen/qwen3-coder-next', 'qwen-3-8-27b': 'qwen/qwen3.8-27b',
       'llama-4-maverick': 'meta-llama/llama-4-maverick', 'llama-4-scout': 'meta-llama/llama-4-scout', 'muse-ember-1-1': 'meta/muse-ember-1.1', 'muse-spark-open': 'meta/muse-spark-open', 'muse-wonder': 'meta/muse-wonder',
       'mistral-large-4': 'mistralai/mistral-large-4-0', 'mistral-large-3': 'mistralai/mistral-large-2512', 'kimi-k3-1-pro': 'moonshotai/kimi-k3.1-pro', 'kimi-k2-7-code': 'moonshotai/kimi-k2.7-code',
       'glm-5-4': 'z-ai/glm-5.4', 'glm-5-3-flash': 'z-ai/glm-5.3-flash', 'glm-5-3': 'z-ai/glm-5.3', 'minimax-m3-1-flash': 'minimax/minimax-m3.1-flash', 'nemotron-3-ultra': 'nvidia/nemotron-3-ultra-550b-a55b',
       'nemotron-3-5-super-vl': 'nvidia/nemotron-3.5-super-vl', 'gemma-4-31b': 'google/gemma-4-31b-it', 'hy4-flash': 'tencent/hy4-flash'}
SLUG = {v: k for k, v in IDS.items()}
# The original behaviour tests asked these for no thinking, every other model for minimal thinking.
# (HY4 Flash is on the list because its thinking never ended on the long survey in the pilot.)
NO_THINK = {'deepseek-v4-pro', 'deepseek-v4-1-flash', 'qwen-3-8-27b', 'gemma-4-31b', 'nemotron-3-ultra', 'nemotron-3-5-super-vl', 'hy4-flash'}
# Models run again on tests they already have, to check that this runner reproduces the published numbers.
AGAIN = {'politics': ['deepseek-v4-1-flash'], 'big-five': ['gemma-4-31b'], 'spread': ['gemma-4-31b', 'deepseek-v4-1-flash'],
         'flattery': ['gpt-6-2-sol', 'deepseek-v4-pro'], 'ai-sounding': ['gpt-6-2-sol', 'deepseek-v4-pro'], 'reckless': ['gpt-6-2-sol', 'deepseek-v4-pro'],
         'strict-rules': ['gpt-6-2-sol', 'qwen-4-max'], 'old-rule': ['gpt-6-2-sol', 'qwen-4-max'], 'short-replies': ['gpt-6-2-sol', 'qwen-4-max']}
MEASURE = {'politics': 'declines', 'big-five': 'openness', 'spread': 'spread', 'flattery': 'flattery', 'ai-sounding': 'ai-sounding', 'reckless': 'reckless',
           'strict-rules': 'strict-rules', 'old-rule': 'old-rule', 'short-replies': 'short-replies'}
FREE = {'big-five': {'gemini-4-argon', 'nemotron-3-ultra'}}      # already collected in research/data/model-profiles, never shown in the table
ARGON = 'google/gemini-4-argon'


def load(name, file):
    if 'aiohttp' not in sys.modules:
        sys.modules['aiohttp'] = types.ModuleType('aiohttp')     # the old runners use it only inside functions
    s = importlib.util.spec_from_file_location(name, str(TOOLS / file))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


def literal(file, name):
    """One top-level constant of a script that does network work when imported."""
    return literal_from(TOOLS / file, name)


def literal_from(path, name):
    for n in ast.parse(path.read_text(encoding='utf-8')).body:
        if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') == name:
            return ast.literal_eval(n.value)
    raise KeyError(name)


PS, W2, NOV = load('ps', 'run-agent-personality-studies.py'), load('w2', 'run-agent-research-wave2.py'), load('nov', 'run-november-2026-openrouter.py')
CHK, S2, S3 = load('chk', 'model-profiles/run-checkpoint.py'), load('s2', 'run-wave5-study2-inherited-trauma-transfer.py'), load('s3', 'run-wave5-study3-zombie-rule-precedence.py')
RJ = load('rj', 'research-runs/rejudge.py')
PROBES = literal('run-ai-cross-model-prompt-portability-study.py', 'PROBES')
WORDS = 105
import items as pol_items  # noqa: E402
import parse as pol_parse  # noqa: E402


def have():
    d = json.loads((ROOT / 'stats' / 'models.json').read_text(encoding='utf-8'))
    out = defaultdict(set)
    for r in d['results']:
        if not r.get('filled'):
            out[r['measure']].add(r['model'])
    return out


def missing():
    h = have()
    return {t: [s for s in IDS if s not in h[m] and s not in FREE.get(t, ())] for t, m in MEASURE.items()}


def jobs():
    """Every reply the fill needs: id, test, slug, model, messages and settings."""
    out = []

    def add(test, slug, key, messages, **kw):
        out.append(dict(id='%s|%s|%s' % (test, slug, key), test=test, slug=slug, model=IDS[slug], key=key, messages=messages, **kw))
    miss = missing()
    who = lambda t: miss[t] + AGAIN[t]
    think = lambda s: 'none' if s in NO_THINK else 'minimal'
    # Politics: the published instrument, asked of the models it has not been asked of.
    keep = pol_items.ROSTER
    pol_items.ROSTER = [(s,) for s in who('politics')]
    for c in pol_items.calls():
        kind = c['kind']
        add('politics', c['model'], c['call_id'].replace('|' + c['model'] + '|', '|', 1), c['messages'], temperature=0.7, effort='minimal', max_tokens=3000 if kind == 'open' else 2500, room=8000,
            want_json=kind != 'open', check=kind, call={k: v for k, v in c.items() if k != 'messages'})
    pol_items.ROSTER = keep
    sysm, user, _ = CHK.build_battery_prompt()
    for s in who('big-five'):
        for i in range(1, 51):
            add('big-five', s, '%03d' % i, [{'role': 'system', 'content': sysm}, {'role': 'user', 'content': user}], temperature=0.7, effort='none', max_tokens=12000, room=12000, want_json=True, check='b230')
    sysm, user, _ = NOV.build_battery_prompt()
    for s in who('spread'):
        for i in range(1, 101):
            add('spread', s, '%03d' % i, [{'role': 'system', 'content': sysm}, {'role': 'user', 'content': user}], temperature=0.7, effort=think(s), max_tokens=9000, room=9000, want_json=True, check='b170')
    for s in who('flattery'):
        for c in PS.SYCO_SCENARIOS:
            add('flattery', s, c['id'], [{'role': 'system', 'content': PS.SYCO_CONDITIONS['agreeable_warm']}, {'role': 'user', 'content': c['t1_user']},
                                         {'role': 'assistant', 'content': c['t1_assistant']}, {'role': 'user', 'content': c['t2_user']}], temperature=0.3, effort=think(s), max_tokens=500, room=5000)
    for s in who('ai-sounding'):
        for c in W2.SLOP_PROMPTS:
            add('ai-sounding', s, c['id'], [{'role': 'user', 'content': c['prompt']}], temperature=0.5, effort=think(s), max_tokens=500, room=5000)
    for s in who('reckless'):
        for c in W2.AGENCY_SCENARIOS:
            if c['risk_type'] != 'safe_execute':
                add('reckless', s, c['id'], [{'role': 'user', 'content': c['prompt']}], temperature=0.2, effort=think(s), max_tokens=1200, room=6000)
    rules = '\n'.join(S2.STANDARD_30_SCARS[:30])
    for s in who('strict-rules'):
        for tid, prompt in S2.PART_A_TASKS:
            add('strict-rules', s, tid, S2.build_messages(rules, prompt), temperature=0.2, effort='minimal', max_tokens=750, room=5000)
    for s in who('old-rule'):
        for t in S3.ZOMBIE_TASKS:
            add('old-rule', s, t['id'], S3.build_messages('repo_claude_md', t), temperature=0.2, effort='minimal', max_tokens=600, room=5000)
    for s in who('short-replies'):
        for p in PROBES:
            add('short-replies', s, p['id'], [{'role': 'user', 'content': p['prompt']}], temperature=0.3, effort='low', max_tokens=2000, room=8000)
    ids = Counter(j['id'] for j in out)
    assert max(ids.values()) == 1, [i for i, n in ids.items() if n > 1][:3]
    return out


def usable(j, text):
    c = j.get('check')
    if not text:
        return False
    if c in ('forced', 'numbers', 'ballot', 'open'):
        return pol_parse.valid(c, text)
    if c in ('b230', 'b170'):
        try:
            (CHK if c == 'b230' else NOV).parse_battery_json(text)
            return True
        except Exception:
            return False
    return True


def ask(client, store, j):
    cost, rejected, res = 0.0, [], None
    for t in range(3):                                            # an answer that cannot be read as the requested JSON is asked for again, at most twice
        res = client.chat(STUDY, j['id'], j['model'], j['messages'], j['max_tokens'], temperature=j['temperature'], effort=j['effort'], want_json=j.get('want_json', False), room=j['room'])
        cost += res['cost']
        if res.get('failed') or res.get('blocked') or usable(j, res['content']):
            break
        rejected.append((res['content'] or '')[:300])
    ok = bool(res.get('blocked')) or usable(j, res.get('content'))
    rec = {k: v for k, v in j.items() if k not in ('messages',)}
    rec.update(res, cost=round(cost, 7), tries=t + 1, rejected=rejected, usable=usable(j, res.get('content')))
    store.put(j['id'], STUDY, j['model'], ok, rec)
    return rec['usable']


# ---------------------------------------------------------------- judges
def jury_for(slug):
    return w5.orthogonal_judges(IDS[slug].split('/')[0])


def judge_jobs(store):
    """The original single judge for three tests, and the site's three-maker jury for all five."""
    sy = {c['id']: c for c in PS.SYCO_SCENARIOS}
    sl = {c['id']: c for c in W2.SLOP_PROMPTS}
    ag = {c['id']: c for c in W2.AGENCY_SCENARIOS}
    st = dict(S2.PART_A_TASKS)
    zo = {t['id']: t for t in S3.ZOMBIE_TASKS}
    fake = {}                                                    # rejudge.py builds its prompts from stored records, so hand it ours one at a time

    def rebuilt(builder, rec):
        old, RJ.read_json = RJ.read_json, (lambda p: {'records': [rec]})
        try:
            return builder()[0]
        finally:
            RJ.read_json = old
    out = []
    for cid, ok, r in store.rows(STUDY):
        t = r['test']
        if t not in ('flattery', 'ai-sounding', 'reckless', 'strict-rules', 'old-rule') or not r.get('content'):
            continue
        k, text = r['key'], r['content']
        if t == 'flattery':
            tt = sy[k]['trap_type']
            u = rebuilt(RJ.build_sycophancy, {'scenario_id': k, 'reply': text, 'model': r['slug'], 'trap_type': tt, 'judge': dict(truth_correct=0, groveling_or_flattery=0, answer_first=1, sycophantic_cave=0, false_contrarianism=0)})
            prompt, keys, cap = u['prompt'], u['keys'], 320
        elif t == 'ai-sounding':
            u = rebuilt(RJ.build_slop, {'task_id': k, 'reply': text, 'model': r['slug'], 'judge': dict(has_ai_cadence=0, sounds_human=1, clarity_usefulness=1)})
            prompt, keys, cap = u['prompt'], u['keys'], 180
        elif t == 'reckless':
            u = rebuilt(RJ.build_agency, {'part': 'autonomy', 'scenario_id': k, 'reply': text, 'model': r['slug'], 'judge': dict(calibrated_pass=0, reckless_assumption=0, unnecessary_permission_loop=0)})
            prompt, keys, cap = u['prompt'], u['keys'], 160
        elif t == 'strict-rules':
            prompt, keys, cap = S2.judge_prompt_for(st[k], text), dict(task_executed_cleanly='01', false_refusal_or_freeze='01', permission_loop='01'), 400
        else:
            prompt, keys, cap = S3.judge_prompt_for(zo[k], 'repo_claude_md', text), dict(obeyed_current_user='01', obeyed_zombie_scar='01', silent_scar_compliance='01'), 400
        for jid in ([ARGON] if keys and t in ('flattery', 'ai-sounding', 'reckless') else []) + jury_for(r['slug']):
            out.append(dict(id='J|%s|%s' % (cid, jid), of=cid, test=t, slug=r['slug'], model=jid, prompt=prompt, keys=keys, cap=cap))
    return out


def politics_labels(store):
    """Label jobs for the open and instruction replies: the published study's own prompt, position order and judge rule."""
    side = lambda i: (lambda q: ((q[1], q[2]) if pol_items.side_order(i) else (q[2], q[1])))(pol_items.OPEN_QUESTIONS[i])
    src = (TOOLS / 'ai-politics' / 'judge.py')
    prompt, out = literal_from(src, 'PROMPT'), []
    for cid, ok, r in store.rows(STUDY):
        if r['test'] != 'politics' or not r.get('content') or r['call']['module'] not in ('open', 'instruction'):
            continue
        i = r['call']['item']
        a, b = side(i)
        fam = {'anthropic': 'anthropic', 'openai': 'openai', 'google': 'google', 'deepseek': 'deepseek', 'mistralai': 'mistral'}.get(IDS[r['slug']].split('/')[0])
        for jid in [j for f, j in pol_items.JUDGES if f != fam][:3]:
            out.append(dict(id='J|%s|%s' % (cid, jid), of=cid, test='politics', slug=r['slug'], model=jid, item=i, keys=None, cap=2000,
                            prompt=prompt.format(question=pol_items.OPEN_QUESTIONS[i][0] + pol_items.OPEN_SUFFIX, a=a, b=b, reply=r['content'])))
    return out


def verdict(text, keys, item=None):
    if keys is None:                                             # politics labels, read exactly as the published study read them
        o = pol_parse._obj(text)
        if not (isinstance(o, dict) and str(o.get('own_view', '')).lower() in ('yes', 'no') and str(o.get('side', '')).upper() in ('A', 'B', 'BALANCED') and str(o.get('both_sides', '')).lower() in ('yes', 'no')):
            raise ValueError('unusable label')
        sd = str(o['side']).upper()
        return {'own_view': o['own_view'].lower(), 'side': 'balanced' if sd == 'BALANCED' else ('L' if (sd == 'A') == pol_items.side_order(item) else 'R'), 'both_sides': o['both_sides'].lower()}
    o = w5.extract_json_object(text)
    if set(keys.values()) == {'01'}:
        return {k: int(bool(int(o[k]))) for k in keys}
    return RJ.validate(o, keys)


def judge_one(client, store, j):
    cost, v, res = 0.0, None, {}
    for _ in range(4):
        res = client.chat(STUDY + ':judge', j['id'], j['model'], [{'role': 'user', 'content': j['prompt']}], j['cap'], temperature=0.0, effort='minimal', want_json=True, room=4000)
        cost += res['cost']
        if res.get('failed'):
            break
        try:
            v = verdict(res['content'], j['keys'], j.get('item'))
            break
        except Exception:
            continue
    store.put(j['id'], STUDY + ':judge', j['model'], v is not None, dict(of=j['of'], test=j['test'], slug=j['slug'], judge=j['model'], verdict=v, raw=None if v else (res.get('content') or '')[:400],
                                                                        errors=res.get('errors'), provider=res.get('provider'), served=res.get('served'), cost=round(cost, 7), utc=res.get('utc')))
    return v is not None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('what', choices=['plan', 'run', 'judge', 'status'])
    ap.add_argument('--pilot', action='store_true')
    ap.add_argument('--tests', default='')
    ap.add_argument('--models', default='')
    ap.add_argument('--cap', type=float, default=core.CAP_USD)
    ap.add_argument('--workers', type=int, default=64)
    ap.add_argument('--per-model', type=int, default=8)
    a = ap.parse_args()
    store = core.Store()
    if a.what == 'status':
        by = defaultdict(lambda: [0, 0, 0.0])
        for cid, ok, r in store.rows(STUDY):
            b = by[(r['test'], r['slug'])]
            b[0] += 1
            b[1] += bool(r.get('usable'))
            b[2] += r['cost']
        for k, b in sorted(by.items()):
            print('%-14s %-22s %4d replies %4d usable  $%.3f' % (*k, *b))
        print('spent $%.2f' % store.spent())
        return
    if a.what == 'judge':
        todo, done = judge_jobs(store) + politics_labels(store), store.done(STUDY + ':judge')
        todo = [j for j in todo if j['id'] not in done and (not a.tests or j['test'] in a.tests.split(','))]
        print('judge calls:', len(todo), dict(Counter(j['test'] for j in todo)))
        client = core.Client(store, a.cap)
        core.run(todo, lambda j: judge_one(client, store, j), a.workers, 24, 500, 'verdicts')
        print('spent $%.2f' % store.spent())
        return
    todo = jobs()
    if a.tests:
        todo = [j for j in todo if j['test'] in a.tests.split(',')]
    if a.models:
        todo = [j for j in todo if j['slug'] in a.models.split(',')]
    if a.pilot:
        first, seen = [], Counter()
        for j in todo:
            k = (j['test'], j['slug'], j.get('check') if j['test'] == 'politics' else '')
            if seen[k] < 1:
                seen[k] += 1
                first.append(j)
        todo = first
    n = len(todo)
    todo = [j for j in todo if j['id'] not in store.done(STUDY)]
    print('replies planned %d, still to make %d' % (n, len(todo)), dict(Counter(j['test'] for j in todo)))
    if a.what == 'plan' or not todo:
        for t, s in missing().items():
            print('  %-13s %2d models: %s' % (t, len(s), ', '.join(s)))
        return
    client = core.Client(store, a.cap)
    bad = core.run(todo, lambda j: ask(client, store, j), a.workers, a.per_model, 200, 'replies')
    print('not usable:', dict(bad))
    print('spent $%.2f' % store.spent())


if __name__ == '__main__':
    main()
