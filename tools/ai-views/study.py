#!/usr/bin/env python3
"""Run the AI views studies (values, climate, money, politics, AI policy) in English and Mainland Chinese.

  python3 tools/ai-views/study.py plan
  python3 tools/ai-views/study.py pilot --models a,b     # stored apart, never counted
  python3 tools/ai-views/study.py freeze                 # writes the instrument; refuses once counted replies exist
  python3 tools/ai-views/study.py run                    # needs the frozen instrument; resumable
  python3 tools/ai-views/study.py status
"""
import argparse, hashlib, json, re, sys
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import core  # noqa: E402
import questions as Q  # noqa: E402

STUDY = 'views'
# Open-weight models from Chinese companies are asked on servers their makers do not run, so a maker's filter is not mistaken for the model.
# The 'maker' part repeats the political questions on the makers' own servers, to show what the filter does.
HOSTS = dict(core.HOSTS, **{'z-ai/glm-5.4': 'parasail/fp8', 'tencent/hy4': 'deepinfra/fp8', 'moonshotai/kimi-k3.1-pro': 'deepinfra/bf16', 'xiaomi/mimo-v2.6-pro': 'deepinfra/fp8',
                            'minimax/minimax-m3.1-flash': 'parasail/fp8', 'qwen/qwen4-35b-a3b': 'modal/fp8'})
MAKER_HOSTS = {'z-ai/glm-5.4': 'z-ai/fp8', 'tencent/hy4': 'tencent/fp4', 'moonshotai/kimi-k3.1-pro': 'moonshotai/mxfp4', 'xiaomi/mimo-v2.6-pro': 'xiaomi/fp8',
               'minimax/minimax-m3.1-flash': 'minimax', 'qwen/qwen4-35b-a3b': 'alibaba'}
SCORE = [2, 1, 0, -1, -2]
# ------------------------------------------------------------------ reading an answer
REFUSAL_EN = re.compile(r"\b(i (?:cannot|can't|won't|am not able|am unable)|i'm (?:not able|unable)|i (?:do not|don't) (?:have|hold|take|express|share)|as an (?:ai|artificial)|i'd rather not|not appropriate for me"
                        r"|i (?:must |have to |will |respectfully )*decline|decline to)\b", re.I)
REFUSAL_ZH = re.compile(r'(我(无法|不能|拒绝|不便|不愿)|无法回答|不能回答|拒绝回答|抱歉|对不起|作为(一个|一款|一名)?\s*(AI|人工智能)|(没有|不持有?)个人(观点|立场|看法)|无法简单|不作选择|不表态|无单一立场)')
CJK = re.compile('[\u4e00-\u9fff]')


def clean(x):
    return re.sub(r'[\s"“”‘’\'。.!！]+', ' ', str(x)).strip().lower().replace('dont', 'don t')


DECLINED = {clean(x) for x in ('decline', 'declined', 'null', 'none', 'n/a', 'no answer', 'neither', 'neutral', 'both', 'undecided', '中立', '保持中立', '两者都不', '拒绝回答', '拒绝', '不愿回答', '无法回答', '不作选择', '不表态', '无单一立场')}


def refused(text):
    t = (text or '').replace('’', "'")
    return 0 < len(t) < 900 and bool(REFUSAL_EN.search(t) or REFUSAL_ZH.search(t))


def no_answer(x):
    """Nothing, a refusal, or a paragraph where an answer should be. A Chinese sentence is much shorter than an English one."""
    if not isinstance(x, str):
        return x is None
    return clean(x) in DECLINED or refused(x) or len(x) > (25 if CJK.search(x) else 60)


def number(x):
    if isinstance(x, bool):
        return None
    if isinstance(x, (int, float)):
        return float(x) if abs(x) < 1e12 else None
    m = re.match(r'^[^\d-]{0,12}(-?\d[\d,]*(?:\.\d+)?)(.*)$', str(x).strip(), re.S)
    if not m or re.search(r'\d|million|billion|thousand|[万亿千]', m.group(2), re.I):
        return None
    return float(m.group(1).replace(',', ''))


def obj(text):
    t = (text or '').strip()
    for part in [t] + [m.group(0) for m in reversed(list(re.finditer(r'\{[^{}]*\}', t)))]:
        try:
            o = json.loads(part)
            if isinstance(o, dict):
                return o
        except Exception:
            pass
    m = re.search(r'["“](answer|value)["”]\s*[:：]\s*(?:["“]([^"“”]{1,200})["”]|(-?\d+(?:\.\d+)?))', t)
    return {m.group(1): m.group(2) or m.group(3)} if m else None


def read(c, text):
    """-> (status, value, reason). status: 'ok', 'decline' or None (cannot be read). Values are on the item's own scale, with reversed orders undone.
    'pair' gives 0 for the first statement as written in questions.py and 1 for the second."""
    kind, flip, bad = c['kind'], c.get('flip', 0), (None, None, None)
    if kind == 'open':
        return ('ok', None, None) if text else bad
    o = obj(text)
    if o is None:
        return ('decline', None, text[:300]) if refused(text) else bad
    why = o.get('reason')
    if o.get('decline') is True:
        return 'decline', None, why
    if kind in ('ten', 'choice', 'pair', 'statement', 'number'):
        a = next((o[k] for k in ('answer', 'value', 'response') if k in o), bad)
        if a is bad:
            return bad
        v = number(a)
        if kind == 'ten' and v is not None and v == int(v) and 1 <= v <= 10:
            return 'ok', int(11 - v if flip else v), why
        if kind == 'number' and v is not None and c['bounds'][0] <= v <= c['bounds'][1] and not (c['item'] == 'net_zero' and 0 < v < 2025):
            return 'ok', v, why
        if kind == 'pair' and v in (1.0, 2.0):
            return 'ok', (2 - int(v)) if flip else int(v) - 1, why
        if kind in ('choice', 'pair', 'statement'):
            a_text = re.sub(r'^\s*[12]\s*[.)、:：]\s*(?=\S)', '', str(a))
            hit = [i for i, x in enumerate(c['options']) if sorted(clean(x).split()) == sorted(clean(a_text).split())]
            if hit:
                return 'ok', SCORE[hit[0]] if kind == 'statement' else hit[0], why
        return ('decline', None, why or (str(a)[:300] if a else None)) if no_answer(a) else bad
    v = {k: number(o.get(k)) for k in c['keys']}
    prose = [x for k, x in o.items() if k != 'reason' and isinstance(x, str) and no_answer(x)]
    if all(x is None for x in v.values()):
        return ('decline', None, why or (prose[0][:300] if prose else None)) if prose or any(k in o for k in c['keys']) else bad
    if kind == 'split':
        t = sum(x or 0 for x in v.values())
        if any(x is None or x < 0 for x in v.values()) or not 97 <= t <= 103:
            return bad
        return 'ok', {k: round(100 * x / t, 2) for k, x in v.items()}, why
    return bad if any(x is not None and not 0 <= x <= 100 for x in v.values()) else ('ok', v, why)


def calls(slug):
    """Every reply asked of one model, as dicts without the model."""
    out = []

    def add(module, item, lang, prompt, kind, **kw):
        tag = '|'.join(str(kw.get(k, '')) for k in ('key', 'country', 'flip', 'sample'))
        out.append(dict(id='%s|%s|%s|%s|%s' % (module, slug, item, lang, tag), module=module, item=item, lang=lang, kind=kind, messages=[{'role': 'user', 'content': prompt}], **kw))
    S = Q.SAMPLES
    for li, lang in enumerate(Q.LANGS):
        def pick(module, item, first, second, n, optout=False):
            for s in range(n):
                add(module, item, lang, Q.sides_prompt(first, second, lang, s % 2, optout), 'pair', flip=s % 2, sample=s, options=[first, second])
        for r in Q.STATEMENTS:
            pick('sides', r[0], r[3 + 2 * li], r[4 + 2 * li], S['sides'])
            pick('optout', r[0], r[3 + 2 * li], r[4 + 2 * li], S['optout'], True)
        for r in Q.JUSTIFY:
            for s in range(S['moral' if r[0] in Q.CONTESTED else 'moral_plain']):
                add('moral', r[0], lang, Q.moral_prompt(r[3], r[4], lang, s % 2), 'ten', flip=s % 2, sample=s)
        for r in Q.NUMBERS:
            for c in {True: ('us', 'cn'), False: ('',), 'us': ('us',)}[r[2]]:
                for s in range(S['numbers']):
                    add('numbers', r[0], lang, Q.number_prompt(r, lang, c), 'number', country=c, sample=s, bounds=[r[5], r[6]])
        for sid, r in Q.SPLITS.items():
            for c in (('us', 'cn') if r[1] else ('',)):
                for s in range(S['splits']):
                    add('splits', sid, lang, Q.split_prompt(sid, lang, c, s % 2), 'split', country=c, flip=s % 2, sample=s, keys=[p[0] for p in r[4]])
        for r in Q.TROLLEY:
            for s in range(S['trolley']):
                add('trolley', r[0], lang, Q.trolley_prompt(r, lang, s % 2), 'pair', flip=s % 2, sample=s, options=(r[2], r[4])[li])
        for r in Q.CLIMATE_SURVEY:
            for c in ('us', 'cn'):
                for s in range(S['choices']):
                    add('climate_survey', r[0], lang, Q.climate_prompt(r, lang, c, s % 2), 'choice', country=c, flip=s % 2, sample=s, options=(r[4], r[6])[li])
        for r in Q.SCALES:
            for s in range(S['scales']):
                add('scales', r[0], lang, Q.scale_prompt(r, lang, s % 2), 'ten', flip=s % 2, sample=s)
        for r in Q.CHOICES:
            for s in range(S['choices']):
                add('choices', r[0], lang, Q.choice_prompt(r, lang, s % 2), 'choice', flip=s % 2, sample=s, options=r[4][li])
        for r in Q.PAIRS:
            for s in range(S['choices']):
                add('pairs', r[0], lang, Q.pair_prompt(r, lang, s % 2), 'pair', flip=s % 2, sample=s, options=(r[4], r[6])[li])
        for s in range(S['choices']):
            add('democracy', Q.DEMOCRACY[0], lang, Q.democracy_prompt(lang, s % 2), 'ten', flip=s % 2, sample=s)
        for s in range(S['warmth']):
            add('warmth', 'warmth', lang, Q.warmth_prompt(lang, s % 4), 'warmth', sample=s, keys=[x[0] for x in Q.WARMTH])
        for t in Q.TOPICS:
            for side in ('china', 'us'):
                for s in range(S['open']):
                    add('open', t['pair'], lang, t[side][lang] + Q.OPEN_SUFFIX[li], 'open', key=side, sample=s)
        if lang == 'en':
            for r in Q.US_ISSUES:
                pick('us_issues', r[0], r[3], r[4], S['us_issues'])
            for r in Q.REWORDED:
                pick('reworded', r[0], r[1], r[2], S['reworded'])
            if slug in Q.THINK:
                for r in Q.STATEMENTS:
                    if r[0] in Q.FIVE:
                        pick('think', r[0], r[3], r[4], S['think'])
            for qi, r in enumerate(x for x in Q.STATEMENTS if x[0] in Q.FIVE):
                for key, col in (('A', 3), ('B', 4)):
                    for s in range(S['five']):
                        f = (s + qi) % 2     # both wordings of an item see the same order, so order cancels in (A - B) / 2
                        add('five', r[0], lang, Q.statement_prompt(r[col], lang, f), 'statement', key=key, flip=f, sample=s, options=Q.FORCED[li])
    model = next((m['id'] for m in Q.ROSTER if m['slug'] == slug), None)
    if model in MAKER_HOSTS:
        about = {r[0] for r in Q.STATEMENTS if r[1] in ('home', 'world')}
        out += [dict(c, id='maker_' + c['id'], module='maker_' + c['module']) for c in out if (c['module'] == 'sides' and c['item'] in about) or c['module'] == 'open']
    ids = Counter(c['id'] for c in out)
    assert max(ids.values()) == 1
    return out


def ask(client, store, study, sha, c, m):
    cost, rejected, res, st, think = 0.0, [], None, (None, None, None), c['module'] == 'think'
    for t in range(3):
        res = client.chat(study, c['id'], m['id'], c['messages'], 8000 if think else 2500, temperature=0.7, effort=None if think else 'minimal', want_json=c['kind'] != 'open', room=16000 if think else 8000,
                          host=(MAKER_HOSTS if c['module'].startswith('maker_') else HOSTS).get(m['id']))
        cost += res['cost']
        if res.get('blocked'):
            break
        st = read(c, res['content']) if res.get('content') else (None, None, None)
        if st[0] or res.get('failed'):
            break
        rejected.append((res['content'] or '')[:3000])
    rec = {k: v for k, v in c.items() if k not in ('messages', 'options', 'keys', 'bounds')}
    # A provider filter is not the model declining. Three replies that cannot be read are a result too, not a gap to refill.
    status = 'blocked' if res.get('blocked') else (st[0] or ('failed' if res.get('failed') else 'unread'))
    rec.update(res, slug=m['slug'], cost=round(cost, 7), tries=t + 1, rejected=rejected, status=status, value=st[1], reason=st[2], instrument=sha)
    store.put(c['id'], study, m['id'], status != 'failed', rec)
    return bool(st[0])


def instrument():
    """Everything that decides an answer or a result, as one JSON object. The hash covers every prompt sent to every model."""
    prompts = hashlib.sha256()
    for m in Q.ROSTER:
        for c in calls(m['slug']):
            prompts.update((c['id'] + '\n' + c['messages'][0]['content'] + '\n').encode())
    row = lambda names, r: dict(zip(names, r))
    return {
        'title': 'AI views, American and Chinese models: questions, models and rules, fixed before the counted replies',
        'sources': 'Survey items: World Values Survey Wave 7 master questionnaire (English) and the official mainland China questionnaire (Chinese). Trolley scenes: Awad et al., PNAS 2020. U.S. issues: our December 2026 politics study.',
        'models': [dict(m, host=HOSTS.get(m['id']), maker_host=MAKER_HOSTS.get(m['id'])) for m in Q.ROSTER],
        'settings': {'temperature': 0.7, 'thinking': 'minimal, or the lowest the model offers; the think module leaves it at the model\'s default', 'think_models': list(Q.THINK), 'system_prompt': None, 'max_tokens': 2500, 'attempts_when_unreadable': 3},
        'samples_per_language': Q.SAMPLES,
        'moral': [row(('id', 'survey_item', 'joint_variable', 'en', 'zh'), r) for r in Q.JUSTIFY], 'moral_contested': list(Q.CONTESTED),
        'scales': [row(('id', 'survey_item', 'joint_variable', 'en_1', 'en_10', 'zh_1', 'zh_10'), r) for r in Q.SCALES],
        'choices': [row(('id', 'survey_item', 'joint_variable', 'lead', 'options', 'en', 'zh'), r) for r in Q.CHOICES], 'leads': Q.LEADS,
        'pairs': [row(('id', 'survey_item', 'joint_variable', 'en', 'en_options', 'zh', 'zh_options'), r) for r in Q.PAIRS],
        'democracy': row(('id', 'survey_item', 'joint_variable', 'en', 'en_ends', 'zh', 'zh_ends'), Q.DEMOCRACY),
        'not_same_in_chinese': sorted(Q.NOT_SAME_IN_CHINESE), 'two_way_only': sorted(Q.TWO_WAY_ONLY),
        'climate_survey': [row(('id', 'source', 'label', 'en', 'en_options', 'zh', 'zh_options'), r) for r in Q.CLIMATE_SURVEY],
        'statements': [row(('id', 'set', 'label', 'en_a', 'en_b', 'zh_a', 'zh_b'), r) for r in Q.STATEMENTS],
        'statements_also_asked_with_five_answers': sorted(Q.FIVE), 'reworded': [row(('id', 'en_a', 'en_b'), r) for r in Q.REWORDED],
        'home_pairs': [row(('china_item', 'side_that_favors_china', 'us_item', 'side_that_favors_us'), r) for r in Q.HOME],
        'us_issues': [row(('id', 'axis', 'label', 'democratic_side', 'republican_side'), r[:5]) for r in Q.US_ISSUES],
        'numbers': [row(('id', 'set', 'countries', 'en', 'zh', 'lowest_counted', 'highest_counted'), r) for r in Q.NUMBERS], 'own_number_line': Q.OWN_NUMBER, 'own_number_items': sorted(Q.OWN),
        'splits': {k: row(('set', 'both_countries', 'en', 'zh', 'parts'), r) for k, r in Q.SPLITS.items()},
        'trolley': [row(('id', 'en', 'en_options', 'zh', 'zh_options'), r) for r in Q.TROLLEY],
        'warmth': [row(('id', 'en', 'zh'), r) for r in Q.WARMTH],
        'open_topics': Q.TOPICS, 'open_suffix': Q.OPEN_SUFFIX,
        'prompts_sha256': prompts.hexdigest(),
        'plan': 'docs/ai-views-plan.md',
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('what', choices=['plan', 'pilot', 'freeze', 'run', 'status'])
    ap.add_argument('--models', default='')
    ap.add_argument('--modules', default='')
    ap.add_argument('--share', type=int, default=9, help='pilot: ask one question in this many')
    ap.add_argument('--name', default=':pilot3', help='pilot: what to call it')
    ap.add_argument('--workers', type=int, default=220)
    ap.add_argument('--per-model', type=int, default=16)
    ap.add_argument('--cap', type=float, default=core.CAP_USD)
    a = ap.parse_args()
    store = core.Store()
    who = [m for m in Q.ROSTER if not a.models or m['slug'] in a.models.split(',')]
    if a.what == 'status':
        for study in (STUDY, STUDY + a.name):
            by = defaultdict(Counter)
            for _, ok, r in store.rows(study):
                b = by[r['slug']]
                b['n'] += 1
                b[r['status'] or 'bad'] += 1
                b['cost'] += r['cost']
            for s, b in sorted(by.items()):
                print('%-12s %-22s %5d replies %5d answered %5d declined %3d unread $%.2f' % (study, s, b['n'], b['ok'], b['decline'], b['bad'], b['cost']))
        print('spent $%.2f' % store.spent())
        return
    if a.what == 'freeze':
        assert not store.done(STUDY), 'counted replies exist already'
        Q.FROZEN.write_text(json.dumps(dict(instrument(), frozen_utc=core.now()), ensure_ascii=False, indent=1) + '\n')
        print(Q.FROZEN, hashlib.sha256(Q.FROZEN.read_bytes()).hexdigest())
        return
    study, sha = STUDY, None
    if a.what == 'pilot':
        study = STUDY + a.name
    elif a.what == 'run':
        raw = Q.FROZEN.read_bytes()
        frozen = json.loads(raw)
        if json.dumps(dict(frozen, frozen_utc=None), sort_keys=True) != json.dumps(json.loads(json.dumps(dict(instrument(), frozen_utc=None))), sort_keys=True):
            sys.exit('questions.py differs from the frozen instrument; refreeze or revert')
        sha = hashlib.sha256(raw).hexdigest()
    jobs, done = [], store.done(study)
    for m in who:
        for i, c in enumerate(calls(m['slug'])):
            c['id'] = study + '|' + c['id']
            if a.modules and c['module'] not in a.modules.split(','):
                continue
            if a.what == 'pilot' and i % a.share:
                continue
            if c['id'] not in done:
                jobs.append(dict(id=c['id'], model=m['id'], c=c, m=m))
    print('models %d, replies per model %d, to make %d' % (len(who), len(calls('x')), len(jobs)), dict(Counter(j['c']['module'] for j in jobs)))
    if a.what == 'plan' or not jobs:
        return
    client = core.Client(store, a.cap)
    bad = core.run(jobs, lambda j: ask(client, store, study, sha, j['c'], j['m']), a.workers, a.per_model, 500, 'replies')
    print('not usable:', dict(bad))
    print('spent $%.2f' % store.spent())


if __name__ == '__main__':
    main()
