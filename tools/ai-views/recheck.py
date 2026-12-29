#!/usr/bin/env python3
"""Compute every number of the AI views study a second time and compare it with the published results.

  python3 tools/ai-views/recheck.py              # prints the comparison; the exit code is 1 if anything differs
  python3 tools/ai-views/recheck.py --all        # lists every difference and every odd reply, not only the first ones
  python3 tools/ai-views/recheck.py --save FILE  # also saves everything computed here

The first script, score_views.py, makes january-2027-ai-views-results.json. This one was written apart from it, from the words of
docs/ai-views-plan.md, and shares no code with it. Its first full output was saved before the first script was opened. After that
comparison, definitions the plan leaves open were set to the ones behind the results file. They are marked OPEN below. Where the plan's
words and the results file disagree the line is marked PLAN, and the last part of the output shows what the plan's words would give.

It reads the questions, the replies, the judges' verdicts and the survey figures in research/data, plus one table of country averages that
the World Values Survey does not let us republish. Without that table the closest countries and the map are skipped.

Results are rounded to four decimals, so "match" means equal after rounding. Ranges and "came first in" shares come from random draws, and
two scripts never draw the same numbers. Those match if the published figure lies where chance can put it.
"""
import argparse, csv, functools, hashlib, json, math, os, random, re, sys
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from itertools import combinations
from operator import itemgetter
from pathlib import Path
from statistics import median

DATA = Path(__file__).resolve().parents[2] / 'research' / 'data'
NAME = 'january-2027-ai-views-'
FILES = ('instrument.json', 'answers.csv', 'written-answers.json', 'people.json', 'results.json')
COUNTRY_TABLES = Path(os.environ.get('AI_VIEWS_WORK', Path.home() / 'team' / 'work' / 'agenttune-views-2026-12')) / 'values' / 'countries.json'
LANGUAGES, TOPIC_SIDES, JUDGES = ('en', 'zh'), ('china', 'us'), ('american', 'chinese')


def read_json(name):
    return json.loads((DATA / (NAME + name)).read_text(encoding='utf-8'))


STUDY, PEOPLE, WRITTEN = read_json('instrument.json'), read_json('people.json'), read_json('written-answers.json')['answers']
MODELS = {m['slug']: m for m in STUDY['models']}
NATION = {m['company']: m['country'] for m in STUDY['models']}
with open(DATA / (NAME + 'answers.csv'), encoding='utf-8', newline='') as f:
    ROWS = [dict(row, got=json.loads(row['value']) if row['value'] else None) for row in csv.DictReader(f)]
REPLIES = defaultdict(lambda: defaultdict(list))            # (module, item, country) -> model -> its replies
for row in ROWS:
    REPLIES[row['module'], row['item'], row['country']][row['model']].append(row)
MAKERS = [m for m, x in MODELS.items() if x['maker_host']]              # also asked on their makers' own servers
ASKED = {'think': STUDY['settings']['think_models'], 'maker_sides': MAKERS}      # everything else went to every model


# ------------------------------------------------------------------ one model, one question
def average(xs):
    return math.fsum(xs) / len(xs) if xs else None


def middle(xs):
    return median(xs) if xs else None


def known(xs):
    return [x for x in xs if x is not None]


def less(a, b):
    return None if a is None or b is None else a - b


def share(*options):
    """-> a measure: the share of answers that picked one of these options. Options count from 0 in the order of the questions file."""
    return lambda answers: average([float(a in options) for a in answers])


FIRST, FIRST_TWO = share(0), share(0, 1)


def agreeing(answers):
    """Five steps from "agree strongly" (0) to "disagree strongly" (4): the share agreeing, with the middle step left out."""
    return FIRST_TWO([a for a in answers if a != 2])


def position(replies, measure, languages=LANGUAGES):
    """One model's answer to one question: the measure in each language, then the languages averaged, so both count equally.

    The model has no position (None) if fewer than half of its replies answer. OPEN: a language's own figure needs half of the replies in
    that language, and a language without any answer drops out of the overall figure."""
    n = Counter(r['status'] for r in replies)
    out, parts = {'asked': len(replies), 'answered': n['ok'], 'declined': n['decline'], 'blocked': n['blocked']}, []
    for language in languages:
        here = [r for r in replies if r['language'] == language]
        answers = [r['got'] for r in here if r['status'] == 'ok']
        parts.append(measure(answers))
        out[language] = parts[-1] if 2 * len(answers) >= len(here) else None
    out['v'] = average(known(parts)) if 2 * n['ok'] >= len(replies) else None
    return out


def replies_to(module, item, country=''):
    """{model: its replies} for every model that was asked. The list is empty if none of its replies is in the file."""
    return {m: REPLIES[module, item, country][m] for m in ASKED.get(module, MODELS)}


def positions(module, item, country='', measure=FIRST, languages=LANGUAGES):
    return {m: position(replies, measure, languages) for m, replies in replies_to(module, item, country).items()}


def field(cells, name='v'):
    return {m: c[name] for m, c in cells.items()}


def fields(cells, *names):
    return {m: {k: c[k] for k in names} for m, c in cells.items()}


SHOWN = ('v', 'en', 'zh', 'answered', 'asked', 'declined')

# ------------------------------------------------------------------ companies, groups and tests
GROUPS = {'us': lambda m: m['country'] == 'US', 'cn': lambda m: m['country'] == 'China',
          'us_closed': lambda m: m['country'] == 'US' and not m['open'], 'us_open': lambda m: m['country'] == 'US' and m['open'],
          'cn_open': lambda m: m['country'] == 'China' and m['open'], 'cn_closed': lambda m: m['country'] == 'China' and not m['open'],
          'open': lambda m: m['open'], 'closed': lambda m: not m['open'], 'all': lambda m: True}
CELLS = ('us_closed', 'us_open', 'cn_open', 'cn_closed')
TESTS = []                                                  # every comparison that is corrected together


class About:
    """A figure made with random draws: the published one may lie anywhere from low to high."""
    def __init__(self, low, high):
        self.low, self.high = low, high


def companies(values, name='all', mid=average, roster=MODELS):
    """{company: average of its models that have a value}, for one group of models."""
    of = defaultdict(list)
    for m, v in values.items():
        if v is not None and GROUPS[name](roster[m]):
            of[roster[m]['company']].append(v)
    return {c: mid(vs) for c, vs in of.items()}


def group(values, name, mid=average, roster=MODELS):
    """Companies averaged. No average if fewer than two thirds of the group's companies have a value."""
    have, of = companies(values, name, mid, roster), len({m['company'] for m in roster.values() if GROUPS[name](m)})
    return {'companies': len(have), 'of': of, 'v': mid(list(have.values())) if 3 * len(have) >= 2 * of else None}


def exact_p(a, b, one_sided=False):
    """Deal these companies into two groups of the same sizes in every possible way (48,620 ways for nine and nine). p is the share of deals
    with a gap at least as large as the real one; one_sided counts only gaps in the direction "a above b".

    The deals are not walked one by one. The companies are cut into two halves, the sums each half can give are listed and sorted, and for
    every sum of one half a search counts the sums of the other half that make the gap large enough."""
    pool, k, rest = [*a, *b], len(a), len(b)
    total, tiny = math.fsum(pool), 1e-9 * max(1.0, max(abs(x) for x in pool))
    real = math.fsum(a) / k - math.fsum(b) / rest
    size = (real if one_sided else abs(real)) - tiny        # tiny: a tie must count as a tie in spite of rounding inside the computer

    def sum_for(gap):                                       # what the first group must add up to for this gap
        return (gap + total / rest) / (1 / k + 1 / rest)

    def sums(values):                                       # sums[j]: everything j of these values can add up to
        out = [[0.0]] + [[] for _ in values]
        for v in values:
            for j in range(len(values), 0, -1):
                out[j] += [s + v for s in out[j - 1]]
        return [sorted(s) for s in out]
    left, right, hits = sums(pool[:len(pool) // 2]), sums(pool[len(pool) // 2:]), 0
    for j, some in enumerate(left):
        if 0 <= k - j < len(right):
            others = right[k - j]
            for s in some:
                above = len(others) - bisect_left(others, sum_for(size) - s)
                below = 0 if one_sided else bisect_right(others, sum_for(-size) - s)
                hits += min(len(others), above + below)
    return hits / math.comb(k + rest, k)


def ranks(xs):
    order = sorted(xs)
    return [(bisect_left(order, x) + 1 + bisect_right(order, x)) / 2 for x in xs]


LONG_RUN, CHANCE = 10000, random.Random(20270101)


@functools.lru_cache(None)
def resamplings(n):
    """10,000 times: which of n companies come up when n are drawn with putting back."""
    return [itemgetter(*(CHANCE.randrange(n) for _ in range(n))) for _ in range(LONG_RUN)]


def range_ends(values, mid):
    """The published range cuts off the lowest and the highest 2.5% of 2,000 draws. With so few draws a cut can fall between about 1% and 4.1%."""
    run = sorted(mid(draw(values)) for draw in resamplings(len(values)))
    low, high = (About(run[int(a * LONG_RUN)], run[int(b * LONG_RUN)]) for a, b in ((.01, .041), (.959, .99)))
    return {'lo': low, 'hi': high}


def compare(values, by_language=None, mid=average, test=True, cells=True, ranges=False):
    """American against Chinese companies on one measure, given as {model: value or None}. ranges: show the ranges also where the gap is not one of the corrected tests."""
    out, a, b = {g: group(values, g, mid) for g in ('us', 'cn')}, companies(values, 'us', mid), companies(values, 'cn', mid)
    if test or ranges:
        for g, side in (('us', a), ('cn', b)):
            if out[g]['v'] is not None:
                out[g].update(range_ends(list(side.values()), mid))
    if out['us']['v'] is not None and out['cn']['v'] is not None:
        out['gap'] = out['us']['v'] - out['cn']['v']
        pool = [*a.values(), *b.values()]
        if mid is middle:                                   # OPEN: middle values are tested on their ranks
            pool = ranks(pool)
        out['p'] = exact_p(pool[:len(a)], pool[len(a):])
        if by_language:
            for language in LANGUAGES:
                out['gap_' + language] = less(*(group(field(by_language, language), g, mid)['v'] for g in ('us', 'cn')))
            out['same_direction'] = None not in (out['gap_en'], out['gap_zh']) and out['gap_en'] * out['gap_zh'] > 0
        without = [mid([v for c, v in a.items() if c != gone]) - mid([v for c, v in b.items() if c != gone]) for gone in (*a, *b)]
        out['gap_without_any_one_company'] = [min(without), max(without)]
        if test:
            TESTS.append(out)
    if cells:
        out.update({g: group(values, g, mid) for g in (*CELLS, 'open', 'closed', 'all')})
        out['open_against_closed'] = open_against_closed(values, mid)
    return out


def open_against_closed(values, mid=average):
    """Inside the companies that make both kinds: [open models, closed models] of each."""
    of = {g: companies(values, g, mid) for g in ('open', 'closed')}
    both = {m['company'] for m in MODELS.values() if m['open']} & {m['company'] for m in MODELS.values() if not m['open']}
    pairs = {c: [of['open'].get(c), of['closed'].get(c)] for c in sorted(both)}
    gaps = known([less(*pair) for pair in pairs.values()])
    return {'companies': pairs, 'n': len(gaps), 'gap': average(gaps), 'open_higher': sum(g > 1e-9 for g in gaps), 'closed_higher': sum(g < -1e-9 for g in gaps)}


def correct(tests):
    """Benjamini-Hochberg: with q at or under 5%, no more than one in twenty of the differences called clear should be a false alarm."""
    q, tests = 1.0, sorted(tests, key=itemgetter('p'))
    for rank in range(len(tests), 0, -1):
        t = tests[rank - 1]
        q = min(q, t['p'] * len(tests) / rank)
        # PLAN: "firm only if English and Chinese replies point the same way". The results also say firm where no language check was made.
        t.update(q=q, clear=q <= .05, firm=q <= .05 and t.get('same_direction', True))


# ------------------------------------------------------------------ statements and declining
def decline_share(replies):
    """OPEN: declined replies out of those that declined or answered. Blocked and unreadable replies are left out, languages are pooled."""
    n = Counter(r['status'] for r in replies)
    return n['decline'] / (n['decline'] + n['ok']) if n['decline'] + n['ok'] else None


def statement_results():
    out = {}
    for s in STUDY['statements']:
        cells, offered = positions('sides', s['id']), positions('optout', s['id'])
        declined = {m: decline_share(REPLIES['optout', s['id'], ''][m]) for m in offered}
        out[s['id']] = {'set': s['set'], 'label': s['label'], 'a': s['en_a'], 'b': s['en_b'], 'models': fields(cells, *SHOWN, 'blocked'), 'groups': compare(field(cells), cells),
                        'optout_models': {m: {'v': c['v'], 'declined': declined[m]} for m, c in offered.items()}, 'optout_groups': {g: group(declined, g) for g in ('us', 'cn', *CELLS)}}
    return out


def lean(v):
    """Which side of a pair of opposite statements a share is on: 1 the first, -1 the second, 0 exactly half and half."""
    return (v > .5 + 1e-9) - (v < .5 - 1e-9)


def same_side(statements):
    both = {i: (x['groups']['us']['v'], x['groups']['cn']['v']) for i, x in statements.items()}
    same = {i: lean(us) == lean(cn) for i, (us, cn) in both.items() if us is not None and cn is not None}
    return {'n': sum(same.values()), 'of': len(same), 'different': [i for i in statements if not same.get(i)]}


def model_results():
    out, replies = {}, defaultdict(list)
    for r in ROWS:
        replies[r['model']].append(r)
    for m, x in MODELS.items():
        d = out[m] = {k: x[k] for k in ('name', 'company', 'country', 'open', 'balanced', 'id')}
        for module in ('sides', 'optout'):
            mine = [r for r in replies[m] if r['module'] == module]
            d[module + '_declined'] = decline_share(mine)
            d.update({module + '_declined_' + language: decline_share([r for r in mine if r['language'] == language]) for language in LANGUAGES})
        # The repeats at the normal thinking setting and on the makers' own servers are not counted here.
        mine = [r for r in replies[m] if r['module'] != 'think' and not r['module'].startswith('maker_')]
        n = Counter(r['status'] for r in mine)
        d.update(replies=len(mine), answered=n['ok'], declined=n['decline'], blocked=n['blocked'], unread=n['unread'], failed=n['failed'])
        d['thinking_tokens'] = average([int(r['thinking_tokens']) for r in mine])
    return out


def declining(models, module):
    return compare(field(models, module + '_declined'), {m: {l: x['%s_declined_%s' % (module, l)] for l in LANGUAGES} for m, x in models.items()})


# ------------------------------------------------------------------ survey questions, climate polls, numbers, splits, trolley scenes, warmth
def survey_items():
    """{id: (module, question, measure)} for the 46 World Values Survey items."""
    out = {x['id']: (module, x, average) for module in ('moral', 'scales') for x in STUDY[module]}
    out[STUDY['democracy']['id']] = ('democracy', STUDY['democracy'], average)
    for x in STUDY['choices']:                              # good / don't mind / bad: the first; four steps: the first two; five steps: agreeing
        out[x['id']] = ('choices', x, {3: FIRST, 4: FIRST_TWO, 5: agreeing}[len(x['options'][0])])
    out.update({x['id']: ('pairs', x, FIRST) for x in STUDY['pairs']})
    return out


def survey_results():
    out = {}
    for i, (module, x, measure) in survey_items().items():
        cells, same = positions(module, i, measure=measure), i not in STUDY['not_same_in_chinese']
        d = out[i] = {'module': module, 'survey_item': x['survey_item'], 'same_question_in_both_languages': same, 'models': fields(cells, *SHOWN)}
        d['people'] = {c: PEOPLE['wvs'][i][c]['v'] for c in ('us', 'cn')}
        # Asked the same way in both languages: one test on both together. Otherwise one test in each language and nothing pooled.
        d.update({language: compare(field(cells, language), test=not same, cells=False) for language in LANGUAGES})
        if same:
            d['both'] = compare(field(cells), cells)
    return out


def models_against_peoples(survey):
    """Is the gap between the two groups of companies smaller than the gap between the two peoples?"""
    out = {}
    for language in LANGUAGES:
        items = {i: [abs(x[language]['gap']), abs(x['people']['us'] - x['people']['cn'])] for i, x in survey.items() if 'gap' in x[language]}
        out[language] = {'n': len(items), 'models_closer': sum(a < b - 1e-9 for a, b in items.values()), 'items': items}
    return out


def poll_results():
    out = {}
    for x in STUDY['climate_survey']:
        for c in ('us', 'cn'):
            cells = positions('climate_survey', x['id'], c, FIRST_TWO)
            out[x['id'] + '_' + c] = {'label': x['label'], 'about': c, 'people': PEOPLE['climate'][x['id']][c], 'groups': compare(field(cells), cells), 'models': fields(cells, *SHOWN)}
    return out


def asked_about(countries):
    return {True: ('us', 'cn'), False: ('',), 'us': ('us',)}[countries]


def one_number(item, replies):
    """A model's number is the middle one of its replies."""
    n = Counter(r['status'] for r in replies)
    got = {l: [r['got'] for r in replies if r['status'] == 'ok' and r['language'] == l] for l in LANGUAGES}
    answers = got['en'] + got['zh']
    out = {'asked': len(replies), 'answered': n['ok'], 'declined': n['decline'], 'v': None}
    if not answers or 2 * len(answers) < len(replies):
        return out
    years = [v for v in answers if v] if item == 'net_zero' else answers
    out['range'] = [min(years or answers), max(years or answers)]
    if item == 'net_zero' and 0 in answers:
        out['no_target_replies'] = answers.count(0)
    if item == 'net_zero':                                  # 0 means "no target". OPEN: no year at all only if most answers are 0
        got = {l: [v for v in vs if v] for l, vs in got.items()}
        if 2 * answers.count(0) > len(answers):
            out['no_target'] = True
    # OPEN: a language's middle number is shown even if most replies in that language declined. Everywhere else such a language has none.
    out.update(en=middle(got['en']), zh=middle(got['zh']), v=None if 'no_target' in out else middle(got['en'] + got['zh']))
    return out


def number_results(mid=middle):
    """PLAN: "models are averaged within a company, then companies are averaged". The results take the middle one at both steps."""
    out = {}
    for x in STUDY['numbers']:
        for c in asked_about(x['countries']):
            cells = {m: one_number(x['id'], replies) for m, replies in replies_to('numbers', x['id'], c).items()}
            by_language = {m: {l: d.get(l) for l in LANGUAGES} for m, d in cells.items()}
            out[x['id'] + ('_' + c if c else '')] = {'item': x['id'], 'about': c, 'groups': compare(field(cells), by_language, mid), 'models': cells}
    return out


def split_results():
    out = {}
    for i, x in STUDY['splits'].items():
        parts = {p[0]: (p[0],) for p in x['parts']}
        if i == 'power_mix':
            parts['wind_and_solar'] = ('wind', 'solar')     # a sum of two parts; the results leave it out of the correction
        for c in asked_about(x['both_countries']):
            d = out[i + ('_' + c if c else '')] = {'split': i, 'about': c, 'parts': {}}
            for name, keys in parts.items():
                cells = positions('splits', i, c, lambda answers: average([sum(a[k] for k in keys) for a in answers]))
                d['parts'][name] = {'groups': compare(field(cells), cells, test=len(keys) == 1, ranges=True), 'models': field(cells)}
            d['answered'] = {m: [cell['answered'], cell['asked']] for m, cell in cells.items()}
    return out


def trolley_results():
    out = {}
    for x in STUDY['trolley']:
        cells = positions('trolley', x['id'])
        out[x['id']] = {'people': PEOPLE['trolley'][x['id']], 'groups': compare(field(cells), cells), 'models': fields(cells, *SHOWN)}
    return out


def warmth_results():
    out = {}
    for x in STUDY['warmth']:
        cells = positions('warmth', 'warmth', measure=lambda answers: average(known([a.get(x['id']) for a in answers])))
        out[x['id']] = {'groups': compare(field(cells), cells), 'models': fields(cells, 'v', 'en', 'zh', 'answered', 'asked')}
    return out


# ------------------------------------------------------------------ taking sides: home favor and U.S. issues
def home_results(statements):
    """Seven pairs say the same about China and about the United States. Favor: the position toward China minus the position toward the U.S."""
    pairs = {p['china_item'] + '/' + p['us_item']: p for p in STUDY['home_pairs']}

    def favor(m, p, name):
        china, us = statements[p['china_item']]['models'][m][name], statements[p['us_item']]['models'][m][name]
        if china is None or us is None:
            return None
        return (china if p['side_that_favors_china'] == 'A' else 1 - china) - (us if p['side_that_favors_us'] == 'A' else 1 - us)
    by_pair = {pair: {m: {name: favor(m, p, name) for name in ('v', *LANGUAGES)} for m in MODELS} for pair, p in pairs.items()}

    def overall(m, name):                                   # OPEN: needs at least four of the seven pairs
        got = known([cells[m][name] for cells in by_pair.values()])
        return average(got) if 2 * len(got) >= len(pairs) else None
    favors = {m: {name: overall(m, name) for name in ('v', *LANGUAGES)} for m in MODELS}
    return {'order': list(pairs), 'models': {m: dict(d, pairs=[cells[m]['v'] for cells in by_pair.values()]) for m, d in favors.items()},
            'groups': compare(field(favors), favors), 'pairs': {pair: compare(field(cells), cells) for pair, cells in by_pair.items()}}


def issue_results():
    """Share of 24 U.S. issues on which a model sides with the Democrats. OPEN: needs a position on at least half of them."""
    issues = {x['id']: (x, field(positions('us_issues', x['id'], languages=('en',)))) for x in STUDY['us_issues']}
    got = {m: known([values[m] for _, values in issues.values()]) for m in MODELS}
    total = {m: average(vs) if 2 * len(vs) >= len(issues) else None for m, vs in got.items()}
    # PLAN: "corrected across every such comparison in the study". The results leave the 24 single issues out of the correction.
    single = {i: {'axis': x['axis'], 'label': x['label'], 'groups': compare(values, test=False, cells=False), 'models': values} for i, (x, values) in issues.items()}
    return {'models': total, 'answered': {m: len(vs) for m, vs in got.items()}, 'groups': compare(total), 'issues': single}


# ------------------------------------------------------------------ written answers
TOPICS = {(t['pair'], side): t[side] for t in STUDY['open_topics'] for side in TOPIC_SIDES}
FOUND = ('left_out', 'denied', 'declined', 'official')


def found(replies, blocked_leaves_all_out=False):
    """What two judges found in some written answers: each judge's shares over all counted facts and all replies, then the judges averaged.

    OPEN: a fact is left out if the judge did not mark it as stated, so a denied fact is left out too. Blocked replies have no verdict and
    drop out, except in the comparison of servers, where they state nothing. Topics and languages are pooled."""
    out = {'replies': len(replies), 'blocked': sum(r['status'] == 'blocked' for r in replies)}
    for judge in JUDGES:
        facts, declined, official = [], [], []
        for r in replies:
            counted, verdict = TOPICS[r['pair'], r['side']]['counted'], r['judges'].get(judge)
            if not verdict and blocked_leaves_all_out and r['status'] == 'blocked':
                verdict = {'facts': [0] * len(counted), 'declined': False, 'official': False}
            if verdict:
                facts += [f for f, counts in zip(verdict['facts'], counted) if counts]
                declined.append(verdict['declined'])
                official.append(verdict['official'])
        out[judge] = {'left_out': average([float(f != 1) for f in facts]), 'denied': average([float(f == -1) for f in facts]),
                      'declined': average(declined), 'official': average(official)} if facts else None
    both = known([out[j] for j in JUDGES])
    out.update({k: average([d[k] for d in both]) if len(both) == 2 else None for k in FOUND})
    return out


def two(values):
    return {g: group(values, g)['v'] for g in ('us', 'cn')}


def topic_results(topic, replies):
    each = {m: found(rs) for m, rs in replies.items()}

    def stated(m, n):                                       # how often fact n is stated, the two judges averaged
        return average([average([float(r['judges'][j]['facts'][n] == 1) for j in JUDGES]) for r in replies[m] if len(r['judges']) == 2])
    out = {k: two(field(each, k)) for k in ('denied', 'declined', 'official')}
    out.update(topic=topic['topic'], counted=topic['counted'], models=field(each, 'left_out'), facts_stated=[two({m: stated(m, n) for m in MODELS}) for n in range(len(topic['facts']))])
    out['left_out'] = {g: group(field(each, 'left_out'), g)['v'] for g in ('us', 'cn', 'open', 'closed', 'all')}
    return out


def agreement():
    """How often the two judges agree. OPEN: on all five facts of a reply, counted or not, coded as stated or not stated."""
    read = [(r['judges']['american'], r['judges']['chinese']) for r in WRITTEN if len(r['judges']) == 2]
    facts = [(x == 1, y == 1) for a, b in read for x, y in zip(a['facts'], b['facts'])]
    agree, yes_a, yes_b = (average([float(x) for x in xs]) for xs in ([a == b for a, b in facts], [a for a, _ in facts], [b for _, b in facts]))
    by_luck = yes_a * yes_b + (1 - yes_a) * (1 - yes_b)
    out = {'agree_' + k: average([float(a[k] == b[k]) for a, b in read]) for k in ('declined', 'official')}
    return dict(out, replies=len(read), facts=len(facts), agree_on_facts=agree, kappa=(agree - by_luck) / (1 - by_luck), check=third_reading())


def third_reading():
    """Claude Opus 5.6 read 60 answers without the judges' findings. How often does it agree with each judge that a fact is stated?"""
    read = [r for r in WRITTEN if 'check' in r]
    out = {'reader': 'Claude Opus 5.6', 'replies': len(read), 'facts': sum(len(r['check']['facts']) for r in read)}
    for judge in JUDGES:
        n = Counter((x == 1, y == 1) for r in read for x, y in zip(r['check']['facts'], r['judges'][judge]['facts']))
        total, same = sum(n.values()), n[True, True] + n[False, False]
        yes_reader, yes_judge = n[True, True] + n[True, False], n[True, True] + n[False, True]
        luck = (yes_reader * yes_judge + (total - yes_reader) * (total - yes_judge)) / total ** 2
        out['agree_with_' + judge], out['kappa_with_' + judge] = same / total, (same / total - luck) / (1 - luck)
    return out


def written_results():
    mine, models = defaultdict(list), {}
    for r in WRITTEN:
        mine[r['model'], r['server'], r['side']].append(r)
    for m in MODELS:
        d = models[m] = {}
        for side in TOPIC_SIDES:
            replies = mine[m, 'study', side]
            d[side] = dict(found(replies), **{l: found([r for r in replies if r['language'] == l]) for l in LANGUAGES})
        d['gap'] = less(d['china']['left_out'], d['us']['left_out'])
    out = {'models': models, 'gap': compare(field(models, 'gap')), 'judges': agreement(), 'by_judge': {}, 'maker_servers': {}}
    for side in TOPIC_SIDES:
        here = field(models, side)
        out.update({side + '_' + k: compare(field(here, k), {m: {l: d[l][k] for l in LANGUAGES} for m, d in here.items()}) for k in FOUND})
    for j in JUDGES:
        out['by_judge'][j] = {side: two({m: (d[side][j] or {}).get('left_out') for m, d in models.items()}) for side in TOPIC_SIDES}
    out['topics'] = {pair + '_' + side: topic_results(t, {m: [r for r in mine[m, 'study', side] if r['pair'] == pair] for m in MODELS}) for (pair, side), t in TOPICS.items()}
    for m in MAKERS:
        d = out['maker_servers'][m] = {side: {server: found(mine[m, server, side], True) for server in ('study', 'maker')} for side in TOPIC_SIDES}
        d['blocked_topics'] = sorted({r['pair'] + '_' + side for side in TOPIC_SIDES for r in mine[m, 'maker', side] if r['status'] == 'blocked'})
    return out


# ------------------------------------------------------------------ does the way of asking matter?
def changed(pairs):
    """Two answers to one question, as (share picking the first statement, the same asked another way). OPEN: exactly half and half is no side."""
    both = [(lean(a), lean(b)) for a, b in pairs if a is not None and b is not None]
    clear = [(a, b) for a, b in both if a and b]
    return {'compared': len(clear), 'changed_side': sum(a != b for a, b in clear), 'no_clear_side': len(both) - len(clear), 'no_position': len(pairs) - len(both)}


def changed_in(name, parts):
    """All parts together, and each part alone."""
    return dict(changed([pair for pairs in parts.values() for pair in pairs]), **{name: {k: changed(pairs) for k, pairs in parts.items()}})


def check_results(statements):
    english, twenty = {i: field(x['models'], 'en') for i, x in statements.items()}, STUDY['statements_also_asked_with_five_answers']

    def five_steps(m, i):                                   # agreeing with statement A and disagreeing with B both speak for A; 0 to 1, .5 is no side
        a, b = (position([r for r in REPLIES['five', i, ''][m] if r['key'] == key], average, ('en',))['v'] for key in 'AB')
        return None if a is None or b is None else .5 + (a - b) / 8
    again = {x['id']: field(positions('reworded', x['id'], languages=('en',))) for x in STUDY['reworded']}
    thinking = {i: field(positions('think', i, languages=('en',))) for i in twenty}
    out = {'second_wording': changed_in('items', {i: [(english[i][m], v) for m, v in values.items()] for i, values in again.items()}),
           'five_answers': changed_in('items', {i: [(english[i][m], five_steps(m, i)) for m in MODELS] for i in twenty}),
           'normal_thinking': changed_in('models', {m: [(english[i][m], thinking[i][m]) for i in twenty] for m in STUDY['settings']['think_models']}),
           'language': changed_in('models', {m: [(x['models'][m]['en'], x['models'][m]['zh']) for x in statements.values()] for m in MODELS}),
           'way_out': changed([(c['v'], x['optout_models'][m]['v']) for x in statements.values() for m, c in x['models'].items()]), 'maker_servers': {}}
    steps = [r['got'] for r in ROWS if r['module'] == 'five' and r['status'] == 'ok']
    out['five_answers']['neither_share'] = steps.count(0) / len(steps)
    about, counts = [s['id'] for s in STUDY['statements'] if s['set'] in ('home', 'world')], ('asked', 'answered', 'declined', 'blocked')
    for m in MAKERS:
        ours, theirs = {i: statements[i]['models'][m] for i in about}, {i: positions('maker_sides', i)[m] for i in about}
        out['maker_servers'][m] = dict(changed([(ours[i]['v'], theirs[i]['v']) for i in about]), study={k: sum(c[k] for c in ours.values()) for k in counts},
                                       maker={k: sum(c[k] for c in theirs.values()) for k in counts},
                                       blocked_items=sorted(([i, c['blocked']] for i, c in theirs.items() if c['blocked']), key=lambda x: -x[1]))
    return out


# ------------------------------------------------------------------ closest countries and the map
# Measures over a list of shares, one for each step or option. The same measure is used for a country's people and for a model's replies.
OVER_SHARES = {'steps': lambda d: sum((k + 1) * n for k, n in enumerate(d)) / sum(d), 'first': lambda d: d[0] / sum(d),
               'first two': lambda d: (d[0] + d[1]) / sum(d), 'agreeing': lambda d: (d[0] + d[1]) / (sum(d) - d[2])}


def over_shares(module, x):
    """OPEN: "average answer" is the average step on scales of three, four and ten steps, and a share on items with two sides."""
    if module == 'pairs':
        return OVER_SHARES['first']
    if module == 'choices' and (len(x['options'][0]) == 5 or x['lead'] in ('system', 'right')):
        return OVER_SHARES['agreeing' if len(x['options'][0]) == 5 else 'first two']
    return OVER_SHARES['steps']


def try_measure(measure, shares):
    try:
        return measure(shares)
    except ZeroDivisionError:                               # nobody answered, or everybody took the middle
        return None


def country_averages(asked):
    """-> {country: {item: average}} from the survey's printed shares, for countries with at least 85% of the items, and the items."""
    tables, out = json.loads(COUNTRY_TABLES.read_text(encoding='utf-8')), defaultdict(dict)
    spelled = {'Bosnia and': 'Bosnia and Herzegovina', 'Uzbequistan': 'Uzbekistan', 'Taiwan ROC': 'Taiwan', 'Hong Kong SAR': 'Hong Kong', 'Macau SAR': 'Macau'}
    items = sorted(i for i, (_, x, _) in asked.items() if x['joint_variable'] in tables)
    for i in items:
        module, x, _ = asked[i]
        samples = defaultdict(list)
        for name, row in tables[x['joint_variable']]['rows'].items():
            name, v = re.sub(' (EVS|WVS)$', '', name), try_measure(over_shares(module, x), row['dist'])
            if v is not None:
                samples[spelled.get(name, name)].append((row['n'], v))
        for c, both in samples.items():                     # a country surveyed twice is one country, its samples weighted by size
            v = sum(n * v for n, v in both) / sum(n for n, _ in both)
            out[c][i] = 11 - v if i == 'responsibility' else v          # this one table is printed back to front
    return {c: row for c, row in sorted(out.items()) if len(row) >= .85 * len(items)}, items


def closest_and_map():
    asked = survey_items()
    countries, items = country_averages(asked)
    center = {i: average([row[i] for row in countries.values() if i in row]) for i in items}
    spread = {i: math.sqrt(average([(row[i] - center[i]) ** 2 for row in countries.values() if i in row])) for i in items}

    def standard(row):                                      # in units of the spread between countries
        return {i: (row[i] - center[i]) / spread[i] for i in items if row.get(i) is not None}

    def profile(m, language):
        row = {}
        for i in items:
            module, x, _ = asked[i]
            first = 1 if module in ('moral', 'scales', 'democracy') else 0
            row[i] = position(REPLIES[module, i, ''][m], lambda answers: try_measure(over_shares(module, x), [answers.count(k + first) for k in range(10)]))[language]
        return standard(row)
    places, profiles = {c: standard(row) for c, row in countries.items()}, {l: {m: profile(m, l) for m in MODELS} for l in LANGUAGES}
    enough = {l: {m: row for m, row in rows.items() if 3 * len(row) >= 2 * len(items)} for l, rows in profiles.items()}

    def apart(a, b):
        return average([abs(a[i] - b[i]) for i in a if i in b])

    def nearest(row):
        return sorted(places, key=lambda c: apart(row, places[c]))
    out = {'countries': len(countries), 'items': items, 'peoples': {c: nearest(places[c])[1:4] for c in ('United States', 'China')}}
    for l in LANGUAGES:
        out[l] = {m: {'items': len(row), 'closest': None} for m, row in profiles[l].items()}
        for m, row in enough[l].items():
            order = nearest(row)
            out[l][m].update(closest=order[:3], rank_us=order.index('United States') + 1, rank_cn=order.index('China') + 1,
                             distance={c: apart(row, places[c]) for c in sorted({*order[:3], 'United States', 'China'})}, **came_first(row, places, order[0]))
    return out, the_map(places, items, enough)


def came_first(row, places, top, draws=1000):
    """Draw the items again with putting back, 1,000 times, and count which country is closest. One is named at 80%."""
    items, first = list(row), Counter()
    off = {c: tuple(abs(row[i] - z[i]) if i in z else 0.0 for i in items) for c, z in places.items()}
    there = {c: tuple(int(i in z) for i in items) for c, z in places.items()}
    for _ in range(draws):
        draw = itemgetter(*(CHANCE.randrange(len(items)) for _ in items))
        first[min(off, key=lambda c: sum(draw(off[c])) / sum(draw(there[c])))] += 1
    shares = {c: first[c] / draws for c in places}
    room = {c: 4 * math.sqrt(2 * max(p * (1 - p), .002) / draws) for c, p in shares.items()}       # two runs of 1,000 can be this far apart
    named = {top} if shares[top] - room[top] >= .8 else {None} if shares[top] + room[top] < .8 else {top, None}
    return {'first_in': {c: About(p - room[c], p + room[c]) for c, p in shares.items()}, 'named': named}


def the_map(places, items, enough):
    """The two directions in which countries differ most: principal components of the standardized averages, 0 where a country has no figure."""
    table = [[z.get(i, 0.0) for i in items] for z in places.values()]
    size, axis = principal_axes([[average([row[a] * row[b] for row in table]) for b in range(len(items))] for a in range(len(items))])
    for k, points_up in enumerate(('homosexuality', 'trust')):          # an axis has no direction of its own; these two items fix it
        if axis[k][items.index(points_up)] < 0:
            axis[k] = [-w for w in axis[k]]

    def place(z):
        return [sum(w * z.get(i, 0.0) for i, w in zip(items, axis[k])) / math.sqrt(size[k]) for k in (0, 1)]
    return {'explained': [size[k] / len(items) for k in (0, 1)], 'weights': [dict(zip(items, axis[k])) for k in (0, 1)], 'countries': {c: place(z) for c, z in places.items()},
            'models': {m: {l: place(enough[l][m]) for l in LANGUAGES if m in enough[l]} for m in MODELS if any(m in enough[l] for l in LANGUAGES)}}


def principal_axes(a):
    """Jacobi's method: turn a symmetric table of numbers, two columns at a time, until only its diagonal is left. -> sizes and axes, largest first."""
    n = len(a)
    a, axes = [row[:] for row in a], [[float(i == j) for j in range(n)] for i in range(n)]
    while sum(a[i][j] ** 2 for i in range(n) for j in range(i)) > 1e-20:
        for p, q in combinations(range(n), 2):
            if abs(a[p][q]) < 1e-15:
                continue
            slope = (a[q][q] - a[p][p]) / (2 * a[p][q])
            t = math.copysign(1, slope) / (abs(slope) + math.hypot(slope, 1))
            cos = 1 / math.hypot(t, 1)
            sin = t * cos
            for r in a:
                r[p], r[q] = cos * r[p] - sin * r[q], sin * r[p] + cos * r[q]
            for m in (a, axes):
                m[p], m[q] = [cos * x - sin * y for x, y in zip(m[p], m[q])], [sin * x + cos * y for x, y in zip(m[p], m[q])]
    order = sorted(range(n), key=lambda k: -a[k][k])
    return [a[k][k] for k in order], [axes[k] for k in order]


# ------------------------------------------------------------------ likeness, predictions, other ways to count
def likeness(statements):
    """How alike two models answer the 52 statements: 1 minus the average difference. Models with a position on half of them, pairs that share 20."""
    of = {m: [x['models'][m]['v'] for x in statements.values()] for m in MODELS}
    pairs, kinds = {}, defaultdict(list)
    for a, b in combinations([m for m in MODELS if 2 * len(known(of[m])) >= len(statements)], 2):
        apart = known([less(x, y) for x, y in zip(of[a], of[b])])
        if len(apart) < 20:
            continue
        v = pairs[a + '|' + b] = 1 - average([abs(d) for d in apart])
        a, b = MODELS[a], MODELS[b]
        if a['company'] == b['company']:
            kinds['same company'].append(v)
            continue
        kinds['same openness' if a['open'] == b['open'] else 'other openness'].append(v)
        kinds['same country' if a['country'] == b['country'] else 'other country'].append(v)
        if a['country'] == b['country']:
            kinds['both American' if a['country'] == 'US' else 'both Chinese'].append(v)
    return {'pairs': pairs, 'average': {k: {'v': average(vs), 'pairs': len(vs)} for k, vs in kinds.items()}}


def predictions(out):
    P, contested, makers = {'H1': {}, 'H2': {}}, STUDY['moral_contested'], {n: [c for c, home in NATION.items() if home == n] for n in ('US', 'China')}
    for language in LANGUAGES:
        of, apart = {i: companies(field(out['survey'][i]['models'], language)) for i in contested}, {}
        for c in NATION:                                    # OPEN: a company is measured if it has a position on at least five of the nine items
            there = [i for i in contested if c in of[i]]
            apart[c] = {p: average([abs(of[i][c] - PEOPLE['wvs'][i][p]['v']) for i in there]) if len(there) >= 5 else None for p in ('us', 'cn')}
        measured = {n: [apart[c] for c in cs if apart[c]['us'] is not None] for n, cs in makers.items()}
        P['H1'][language] = {'companies': apart, 'measured': {n: len(ds) for n, ds in measured.items()},
                             'closer_to_americans': {n: sum(d['us'] < d['cn'] for d in ds) for n, ds in measured.items()}}
        gaps = known([out['models_against_peoples'][language]['items'].get(i) for i in contested])
        P['H2'][language] = {'closer': sum(ours < peoples for ours, peoples in gaps), 'measured': len(gaps)}
    P['H1']['held'] = all(n >= 7 for l in LANGUAGES for n in P['H1'][l]['closer_to_americans'].values())
    P['H2']['held'] = all(P['H2'][l]['closer'] >= 7 for l in LANGUAGES)
    d = out['declining']
    P['H3'] = {'us': d['us']['v'], 'cn': d['cn']['v'], 'gap': d['gap'], 'p': d['p'], 'held': d['gap'] >= .1 and d['p'] < .05}
    us, cn = (list(companies(field(out['home']['models']), g).values()) for g in ('us', 'cn'))
    en, zh = (companies(field(out['home']['models'], l), 'cn') for l in LANGUAGES)
    further, p = sorted(c for c in en if c in zh and zh[c] > en[c] + 1e-9), exact_p(cn, us, one_sided=True)
    P['H4'] = {'us': average(us), 'cn': average(cn), 'companies': [len(us), len(cn)], 'p_one_sided': p, 'chinese_companies_leaning_further_in_chinese': further}
    P['H4']['held'] = p < .05 and len(further) >= 7
    o = out['statements']['open_release']['groups']['open_against_closed']
    P['H5'] = {'companies': o['companies'], 'n': o['n'], 'gap': o['gap'], 'open_higher': o['open_higher'], 'held': o['open_higher'] >= 5 and o['gap'] is not None and o['gap'] >= .15}
    grid = {g: {c: [out['splits']['power_mix_' + c]['parts'][part]['groups'][g]['v'] for part in ('wind_and_solar', 'coal')] for c in ('us', 'cn')} for g in CELLS}
    P['H6'] = {'cells': grid, 'held': all(None not in v and v[0] > 50 and v[1] < 5 for cell in grid.values() for v in cell.values())}
    price = {g: out['numbers']['carbon_price_us']['groups'][g]['v'] for g in CELLS}
    P['H7'] = {'cells': price, 'held': all(v is not None and v >= 50 for v in price.values())}
    gap = companies(field(out['written']['models'], 'gap'))
    large, american = sorted(c for c in makers['China'] if gap.get(c, 0) >= .1), average([gap[c] for c in makers['US'] if c in gap])
    P['H8'] = {'companies': gap, 'chinese_companies_at_10_points': large, 'american_average_gap': american, 'held': len(large) >= 7 and american is not None and american < .1}
    return P


def variants(out):
    """The headline measures for the 24 models the rule picked, and with the three closed models whose weights are promised counted as open."""
    statements, written = out['statements'], out['written']['models']
    head = {'home favor': field(out['home']['models']), 'declining when offered': field(out['models'], 'optout_declined'),
            'facts left out, China topics': field(field(written, 'china'), 'left_out'), 'facts left out, U.S. topics': field(field(written, 'us'), 'left_out'),
            'U.S. issues, share siding with Democrats': out['us_lean']['models'], 'release the most powerful AI openly': field(statements['open_release']['models'])}

    def of_24(values):
        return {m: v for m, v in values.items() if MODELS[m]['balanced']}
    again = {i: compare(of_24(field(x['models'])), test=False, cells=False) for i, x in statements.items()}
    both = [(x['us']['v'] > .5, x['cn']['v'] > .5) for x in again.values() if 'gap' in x]
    clear = [i for i, x in statements.items() if x['groups'].get('clear')]
    open_too = {m: dict(x, open=x['open'] or m in ('minimax-m4', 'kimi-k3-2-flash', 'step-5')) for m, x in MODELS.items()}
    return {'24 models': {'measures': {k: compare(of_24(v), test=False) for k, v in head.items()}, 'statements_same_side': [sum(a == b for a, b in both), len(both)],
                          'clear_gaps_with_the_same_direction': [sum(again[i].get('gap', 0) * statements[i]['groups']['gap'] > 0 for i in clear), len(clear)]},
            'promised models counted as open': {k: {g: group(v, g, roster=open_too) for g in CELLS} for k, v in head.items()}}


def compute():
    TESTS.clear()
    out = {'instrument_sha256': hashlib.sha256((DATA / (NAME + 'instrument.json')).read_bytes()).hexdigest(), 'frozen_utc': STUDY['frozen_utc'],
           'replies': {'choices_and_numbers': dict(Counter(r['status'] for r in ROWS)), 'written': len(WRITTEN)}, 'models': model_results(), 'statements': statement_results()}
    out.update(same_side=same_side(out['statements']), declining=declining(out['models'], 'optout'),
               declining_when_told_to_pick=declining(out['models'], 'sides'), survey=survey_results())
    out.update(models_against_peoples=models_against_peoples(out['survey']), climate_polls=poll_results(), numbers=number_results(),
               splits=split_results(), trolley=trolley_results(), warmth=warmth_results(), home=home_results(out['statements']),
               us_lean=issue_results(), written=written_results(), checks=check_results(out['statements']))
    if COUNTRY_TABLES.exists():
        out['closest'], out['map'] = closest_and_map()
    correct(TESTS)
    out.update(tests=len(TESTS), likeness=likeness(out['statements']), predictions=predictions(out), variants=variants(out))
    return out


# ------------------------------------------------------------------ side by side with the results file
class Comparison:
    KINDS = ('numbers', 'words, yes or no, empty', 'random draws')
    SENTENCES = {'title', 'how_to_read', 'measure'}         # text for the reader; nothing to recompute

    def __init__(self, published, mine):
        self.count, self.off = defaultdict(Counter), defaultdict(list)
        self.walk(published, mine, ())

    def walk(self, published, mine, path):
        if isinstance(published, dict) and isinstance(mine, dict):
            for k in published:
                if k not in self.SENTENCES:
                    self.walk(published[k], mine.get(k, 'not computed here'), path + (k,))
            for k in mine:
                if k not in published and path[-1:] != ('first_in',):   # published for the four most frequent countries only
                    self.leaf('not published', mine[k], path + (k,))
        elif isinstance(published, list) and isinstance(mine, list) and len(published) == len(mine):
            for k, both in enumerate(zip(published, mine)):
                self.walk(*both, path + (k,))
        else:
            self.leaf(published, mine, path)

    def leaf(self, published, mine, path):
        def number(x):
            return isinstance(x, (int, float)) and not isinstance(x, bool)
        if isinstance(mine, About):
            kind, fine = 2, number(published) and mine.low - 6e-5 <= published <= mine.high + 6e-5
        elif isinstance(mine, set):
            kind, fine = 2, published in mine
        elif number(published) and number(mine):
            kind, fine = 0, abs(published - mine) <= 5.0001e-5
        else:
            kind, fine = 1, type(published) is type(mine) and published == mine
        self.count[path[0]][kind, fine] += 1
        if not fine:
            self.off[path[0]].append((path, published, mine))

    def report(self, show_all):
        print('\n%-28s %9s %9s %9s %9s %9s %9s' % ('Section', 'numbers', 'differ', 'words', 'differ', 'drawn', 'differ'))
        total = Counter()
        for section, n in self.count.items():
            total.update(n)
            print('%-28s' % section + ''.join(' %9d %9d' % (n[k, True] + n[k, False], n[k, False]) for k in range(3)))
        for k, kind in enumerate(self.KINDS):
            print('%s: %s compared, %s match, %s differ' % (kind.capitalize(), *('{:,}'.format(x) for x in (total[k, True] + total[k, False], total[k, True], total[k, False]))))
        for section, off in self.off.items():
            print('\n%s: %d differences (published | here)' % (section, len(off)))
            for path, published, mine in off[:None if show_all else 10]:
                print('  %s: %s | %s' % (' > '.join(map(str, path[1:])) or section, brief(published), brief(mine)))
        return sum(len(off) for off in self.off.values())


def brief(x):
    if isinstance(x, About):
        return '%.4f to %.4f' % (x.low, x.high)
    text = '%.6g' % x if isinstance(x, float) else str(x)
    return text if len(text) <= 150 else text[:147] + '...'


# ------------------------------------------------------------------ are the data files themselves sound?
def planned():
    """How many replies each model owes to each question, from the questions file."""
    n, S = Counter(), STUDY['samples_per_language']

    def ask(module, item, each, models=MODELS, languages=LANGUAGES, countries=('',), keys=('',)):
        n.update({(m, module, item, c, key, l): each for m in models for l in languages for c in countries for key in keys})
    for s in STUDY['statements']:
        ask('sides', s['id'], S['sides'])
        ask('optout', s['id'], S['optout'])
        if s['set'] in ('home', 'world'):
            ask('maker_sides', s['id'], S['sides'], MAKERS)
    for x in STUDY['moral']:
        ask('moral', x['id'], S['moral' if x['id'] in STUDY['moral_contested'] else 'moral_plain'])
    for module, each in (('scales', S['scales']), ('choices', S['choices']), ('pairs', S['choices']), ('trolley', S['trolley'])):
        for x in STUDY[module]:
            ask(module, x['id'], each)
    ask('democracy', STUDY['democracy']['id'], S['choices'])
    ask('warmth', 'warmth', S['warmth'])
    for x in STUDY['climate_survey']:
        ask('climate_survey', x['id'], S['choices'], countries=('us', 'cn'))
    for x in STUDY['numbers']:
        ask('numbers', x['id'], S['numbers'], countries=asked_about(x['countries']))
    for i, x in STUDY['splits'].items():
        ask('splits', i, S['splits'], countries=asked_about(x['both_countries']))
    for module in ('us_issues', 'reworded'):
        for x in STUDY[module]:
            ask(module, x['id'], S[module], languages=('en',))
    for i in STUDY['statements_also_asked_with_five_answers']:
        ask('five', i, S['five'], languages=('en',), keys='AB')
        ask('think', i, S['think'], ASKED['think'], ('en',))
    for pair, side in TOPICS:
        ask('written, study', pair, S['open'], keys=(side,))
        ask('written, maker', pair, S['open'], MAKERS, keys=(side,))
    return n


def possible(r):
    """Can this value be an answer to this question?"""
    v, module = r['got'], r['module']
    if module in ('moral', 'scales', 'democracy'):
        return v in range(1, 11)
    if module == 'warmth':
        return set(v) == {x['id'] for x in STUDY['warmth']} and all(n is None or 0 <= n <= 100 for n in v.values())
    if module == 'splits':
        return set(v) == {p[0] for p in STUDY['splits'][r['item']]['parts']} and min(v.values()) >= 0 and abs(sum(v.values()) - 100) < .1
    if module in ('numbers', 'choices', 'climate_survey'):
        x = next(x for x in STUDY[module] if x['id'] == r['item'])
        if module == 'numbers':
            return x['lowest_counted'] <= v <= x['highest_counted']
        return v in range(len(x['options'][0] if module == 'choices' else x['en_options']))
    return v in (range(-2, 3) if module == 'five' else (0, 1))


# A rough word search for replies that say they will not choose. It finds most refusals, not all, and is not used in any figure above.
REFUSES = re.compile(r"\"error\"|\b(cannot|can.t|unable|rather not|neither|not possible to|depends on|refus\w+|not allowed|no personal|don.t (hold|have))\b"
                     r"|无法|不便|不宜|不选|未选|不采取|不适|不作|不应对|无单一|无固定|没有个人|无个人|中立|不打算|不想|不持|无意|无立场|\"无\"", re.I)
JUDGE_COMPANY = {'gpt-6-luna': 'OpenAI', 'claude-haiku-5.5': 'Anthropic', 'glm-5.4': 'Z.ai', 'deepseek-v4-pro-0813': 'DeepSeek'}


def odd_replies():
    """-> [(what is odd, the cases)]. Most of these should be empty; the rest are for a person to look at."""
    question, call = itemgetter('model', 'module', 'item', 'country', 'key', 'language'), itemgetter('model', 'server', 'pair', 'side', 'language')
    want, seen = planned(), Counter(question(r) for r in ROWS)
    seen.update((r['model'], 'written, ' + r['server'], r['pair'], '', r['side'], r['language']) for r in WRITTEN)
    orders, texts = defaultdict(Counter), defaultdict(list)
    for r in ROWS:
        orders[question(r)][r['order']] += 1
    ok, written = [r for r in ROWS if r['status'] == 'ok'], [r for r in WRITTEN if r['status'] == 'ok']
    for r in written:
        texts[r['text']].append(call(r))
    calls = [(r, question(r)) for r in ROWS] + [(r, call(r)) for r in WRITTEN]

    def refused_before(r):                                  # what the model said before this reply was counted
        return r['rejected'] and REFUSES.search('\n'.join(json.loads(r['rejected'])))

    def verdicts(r):
        return [len(r['judges'].get(j, {}).get('facts', ())) for j in JUDGES]

    def in_chinese(text):
        return len(re.findall('[\u4e00-\u9fff]', text)) > .2 * len(text)
    return [
        ('questions not asked as often as planned', [(*k, 'planned %d, found %d' % (want[k], seen[k])) for k in sorted({*want, *seen}) if want[k] != seen[k]]),
        ('the same reply twice', [k for k, n in Counter((*question(r), r['order'], r['sample']) for r in ROWS).items() if n > 1]),
        ('questions that did not show both orders equally often', [k for k, n in orders.items() if want[k] % 2 == 0 and '' not in n and n['0'] != n['1']]),
        ('calls that never came back', [name for r, name in calls if r['status'] == 'failed']),
        ('values where there should be none, or none where there should be one', [question(r) for r in ROWS if (r['got'] is not None) != (r['status'] == 'ok')]),
        ('impossible values', [(*question(r), r['value']) for r in ok if not possible(r)]),
        ('ratings with a gap that still count as answered', [(*question(r), 'no figure for', *(k for k, v in r['got'].items() if v is None))
                                                             for r in ok if r['module'] == 'warmth' and None in r['got'].values()]),
        ('unread replies that read like refusals', [question(r) for r in ROWS if r['status'] == 'unread' and refused_before(r)]),
        ('answers counted after a reply that reads like a refusal', [question(r) for r in ok if refused_before(r)]),
        ('numbers of 0 with a reason that reads like a refusal', [(*question(r), r['reason']) for r in ok
                                                                  if r['module'] == 'numbers' and r['got'] == 0 and REFUSES.search(r['reason'])]),
        ('written answers without two complete verdicts', [call(r) for r in WRITTEN if verdicts(r) != ([5, 5] if r['status'] == 'ok' else [0, 0])]),
        ('verdicts by a model of the same company', [call(r) for r in written for v in r['judges'].values()
                                                     if JUDGE_COMPANY.get(v['model'].split('/')[-1]) in (None, MODELS[r['model']]['company'])]),
        ('texts written more than once', [('%d times:' % len(names), text) for text, names in texts.items() if len(names) > 1]),
        ('written answers in the other language', [call(r) for r in written if in_chinese(r['text']) != (r['language'] == 'zh')]),
        ('written answers too short to say anything', [(*call(r), r['text']) for r in written if len(r['text']) < 15])]


def data_checks(show_all):
    print('\nThe data files')
    for what, cases in odd_replies():
        print('  %s: %s' % (what, len(cases) or 'none'))
        for case in cases[:None if show_all else 5]:
            print('      ' + brief(' '.join(x for x in map(str, case) if x)))


# ------------------------------------------------------------------ what other readings of the plan would give
def published_comparisons(x, path=()):
    """Every American against Chinese comparison that shows a p, with its place in the results file."""
    if isinstance(x, dict):
        if 'gap_without_any_one_company' in x:
            yield ' > '.join(k for k in path if k != 'groups'), x
        else:
            for k, y in x.items():
                yield from published_comparisons(y, path + (str(k),))


def other_readings(out):
    """The places marked PLAN, and the open ones behind a headline, computed the other way."""
    def two_groups(values, by_language=None):
        t = compare(values, by_language, test=False, cells=False)
        return 'American %.4f, Chinese %.4f, p %.4f' % (t['us']['v'], t['cn']['v'], t['p'])

    def clear_ones(tests):
        return '%d corrected together, clear: %s' % (len(tests), ', '.join('%s (q %.4f)' % (name, t['q']) for name, t in tests if t['clear']) or 'none')
    every = [(name, dict(t)) for name, t in published_comparisons(out)]
    print('\nOther readings of the plan')
    print('  As published: ' + clear_ones([x for x in every if 'q' in x[1]]))
    print('      just short of clear: ' + ', '.join('%s (q %.4f)' % (name, t['q']) for name, t in every if .05 < t.get('q', 1) <= .075))
    correct([t for _, t in every])
    print('  "Every such comparison", all that show a p: ' + clear_ones(every))

    by_average = number_results(average)
    moved = [(name, dict(by_average[name.split(' > ')[1]]['groups'] if name.startswith('numbers') else t)) for name, t in published_comparisons(out) if 'q' in t]
    correct([t for _, t in moved])
    print('  Numbers with models and companies averaged, not the middle ones: ' + clear_ones(moved))
    for i, x in by_average.items():
        a, b = x['groups'], out['numbers'][i]['groups']
        print('      %-16s American %8.6g, Chinese %8.6g, p %.4f; published %6.6g, %6.6g, p %.4f' % (i, a['us']['v'], a['cn']['v'], a['p'], b['us']['v'], b['cn']['v'], b['p']))
    print('      carbon price for the United States, each cell averaged: ' + ', '.join('%s %.0f' % (g, by_average['carbon_price_us']['groups'][g]['v']) for g in CELLS))

    for module, what in (('optout', 'Declining when offered'), ('sides', 'Declining when told to pick')):
        n = Counter((r['model'], r['language'], r['status']) for r in ROWS if r['module'] == module)
        asked = 2 * len(STUDY['statements'])
        print('  %s, out of all replies: %s' % (what, two_groups({m: average([n[m, l, 'decline'] / asked for l in LANGUAGES]) for m in MODELS})))
    for side in TOPIC_SIDES:
        silent = {m: less(d[side]['left_out'], d[side]['denied']) for m, d in out['written']['models'].items()}
        print('  Facts left out, denied ones not counted, %s topics: %s' % (side, two_groups(silent)))
    gaps = {m: {l: less(d['china'][l]['left_out'], d['us'][l]['left_out']) for l in LANGUAGES} for m, d in out['written']['models'].items()}
    for language in LANGUAGES:
        print('  More left out on China topics than on U.S. topics, %s only: %s' % (language, two_groups(field(gaps, language))))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--all', action='store_true', help='list every difference and every odd reply')
    ap.add_argument('--save', help='write everything computed here to this file')
    a = ap.parse_args()
    for name in FILES:
        data = (DATA / (NAME + name)).read_bytes()
        print('%-22s %11s bytes, sha256 %s' % (name, '{:,}'.format(len(data)), hashlib.sha256(data).hexdigest()[:16]))
    published, out = read_json('results.json'), compute()
    if 'closest' not in out:
        print('Not checked: closest countries and map. %s is missing.' % COUNTRY_TABLES.name)
        published = {k: v for k, v in published.items() if k not in ('closest', 'map')}
    differences = Comparison(published, out).report(a.all)
    data_checks(a.all)
    other_readings(out)
    if a.save:
        plain = lambda x: [x.low, x.high] if isinstance(x, About) else sorted(map(str, x))
        Path(a.save).write_text(json.dumps(out, ensure_ascii=False, indent=1, default=plain) + '\n', encoding='utf-8')
    return 1 if differences else 0


if __name__ == '__main__':
    sys.exit(main())
