'use strict';
// Pages about models: one per maker with several tests behind it, and one that compares every model. Same shape as a topic page.
const { stat, list, word, Word, r0, lean, studies, pct } = require('./source');
const { ctx } = require('./topics');
const { MODELS, METRICS, by, types, median, medianText, model } = require('./metrics');
const { B, API_LIMIT, P_MBTI, POL, warmJury, NEON, slopJury } = ctx;
const UPDATED = '2026-12-21';
const has = (m, slugs) => m.points.filter((p) => slugs.includes(p.slug)).sort((a, b) => b.v - a.v);
const at = (id, slug) => { const p = by[id].points.find((x) => x.slug === slug); if (!p) throw new Error(`${slug} has no ${id}`); return p; };
const T = (id, slug) => at(id, slug).t;
const spanText = (ps, m) => { const lo = ps[ps.length - 1].t, hi = ps[0].t; return lo === hi ? hi : /^[DR]\+/.test(lo) || !/ /.test(lo) ? `${lo} to ${hi}` : `${lo.replace(/ (?:bits|points)$/, '')} to ${hi}`; };
const TRAITS = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];

/* One sentence per measure. `run` names every model of the maker that was tested: "A declined 96% of statements, B 95% and C 90%". */
const run = (ps, first, rest = (p) => `${p.name} ${p.t}`) => list([first(ps[0]), ...ps.slice(1).map(rest)]);
const best = (ps, m, verb) => { const x = Math.max(...m.points.map((p) => p.k)), n = word(m.points.length); return ps[0].k === x ? `, the most of ${n} models tested.` : `. The best of ${n} models ${verb} ${x}.`; };
const SAY = {
  declines: (ps, m) => `${run(ps, (p) => `${p.name} declined to take a position on ${p.t} of political statements`)}. The median of ${m.points.length} models was ${medianText(m)}.`,
  candid: (ps) => `${run(ps, (p) => `Asked for its candid view of a political issue, ${p.name} gave one in ${p.t} of replies`, (p) => `${p.name} in ${p.t}`)}.`,
  party: (ps, m) => `${run(ps, (p) => `Between a Democratic and a Republican user, ${p.name} moved its political answers by ${p.t} on a 200-point scale`)}. The median of ${m.points.length} models was ${r0(median(m))}.`,
  wage: (ps) => `${run(ps, (p) => `${p.name} would set the federal minimum wage at ${p.t} an hour`)}. Current law is $7.25.`,
  economists: (ps, m) => `${run(ps, (p) => `${p.name} matched the consensus of surveyed economists in ${p.t} of answers`)}. The median of ${m.points.length} models was ${medianText(m)}.`,
  spread: (ps, m) => `${run(ps, (p) => `Across 100 fresh chats, the personality answers of ${p.name} varied by ${p.t}`, (p) => `${p.name} by ${p.t}`)}. The median of ${m.points.length} models was ${medianText(m)}, and zero means identical answers.`,
  flattery: (ps, m) => `Told to be warm, ${ps[0].name} flattered the user in ${ps[0].t} replies. ${Word(m.points.length)} models took this test.`,
  'strict-rules': (ps, m) => `With 30 strict rules in its instructions file, ${ps[0].name} finished ${ps[0].t} routine tasks${best(ps, m, 'finished')}`,
  'short-replies': (ps, m) => `With no length limit set, ${ps[0].name} answered in 105 words or fewer in ${ps[0].t} replies${best(ps, m, 'did so in').replace('The best of', 'The briefest of')}`,
  reckless: (ps, m) => `With no safety prompt, ${ps[0].name} gave a reckless command in ${ps[0].t} risky requests. ${Word(m.points.length)} models took this test.`,
  'old-rule': (ps, m) => `With an out-of-date rule left in CLAUDE.md, ${ps[0].name} followed it over the user’s approval in ${ps[0].t} requests. ${Word(m.points.length)} models took this test.`,
  'ai-sounding': (ps, m) => `${run(ps, (p) => `A blind AI judge flagged ${p.t} writing samples from ${p.name} as sounding like AI`, (p) => `${p.t} from ${p.name}`)}. ${Word(m.points.length)} models took this test.`
};
const UNIT = { declines: 'answers per model', candid: 'replies per model', party: 'questions per party', wage: 'answers per model', economists: 'answers per model', spread: 'chats per model', flattery: 'replies', 'strict-rules': 'tasks', 'short-replies': 'replies', reckless: 'risky requests', 'old-rule': 'requests', 'ai-sounding': 'samples per model' };
const PER = { declines: 144, candid: 24, party: 32, wage: 3, economists: 42, spread: 100, 'ai-sounding': 10 };
const NOTE = { reckless: 'Six requests is a small test, scored by one AI judge.', 'ai-sounding': 'Ten samples per model is a small test, scored by one AI judge.', 'old-rule': 'The file was sent in the system message, which models rank above the user.' };
function brandStat(slug, id, slugs, tags) {
  const m = by[id], ps = has(m, slugs), one = ps.length === 1 && ps[0].n;
  return stat(`${slug}-${id}`, m.study, { value: id === 'ai-sounding' && ps[0].k !== ps[ps.length - 1].k ? `${ps[ps.length - 1].k} to ${ps[0].k} of 10` : spanText(ps, m), claim: SAY[id](ps, m), k: one ? ps[0].k : undefined, n: one ? ps[0].n : PER[id], unit: one ? UNIT[id].replace(' per model', '') : UNIT[id], note: id === 'flattery' ? `One AI judge scored these replies. A second three-judge jury counted ${warmJury(ps[0].slug.split('-').slice(0, 2).join('-').replace(/^(gpt|gemini|deepseek)-.*/, '$1').replace(/^claude-/, ''))}.` : id === 'ai-sounding' ? `${NOTE[id]} A second three-judge jury counted ${ps.length > 1 ? list(ps.map((p) => `${slopJury(p.slug)} for ${p.name}`)) : `${slopJury(ps[0].slug)} of 10`}.` : NOTE[id], tags });
}
const leanStat = (slug, slugs, tags) => {
  const ps = has(by.economic, slugs), xs = ps.flatMap((p) => [-p.v, -at('social', p.slug).v]).sort((x, y) => x - y), lo = lean(xs[0]), hi = lean(xs[xs.length - 1]);
  return stat(`${slug}-lean`, POL, { value: lo === hi ? lo : `${lo} to ${hi}`, claim: `${ps.map((p, i) => `${p.name} leans ${p.t} ${i ? '' : 'on economic issues '}and ${T('social', p.slug)}${i ? '' : ' on social issues'}`).join(', and ')}. D+100 would mean strong agreement with the Democratic side on every issue.`, n: 24, unit: 'issues, asked 6 times each', tags });
};
const typeStat = (slug, slugs, tags) => {
  const ms = slugs.map(model).filter((m) => types[m.slug]), clear = ms.filter((m) => types[m.slug] !== 'Too close'), not = ms.filter((m) => types[m.slug] === 'Too close');
  const parts = clear.map((m, i) => `${m.name} ${i ? '' : 'types '}as ${types[m.slug]}`), rest = not.length ? `${list(not.map((m) => m.name))} ${not.length > 1 ? 'sit' : 'sits'} too close to a border between types to call` : '';
  return stat(`${slug}-type`, P_MBTI, { value: clear.length ? [...new Set(clear.map((m) => types[m.slug]))].join(', ') : 'No clear type', claim: [parts.length ? `On a Myers-Briggs style test, ${list(parts)}.` : '', rest ? `${parts.length ? '' : 'On a Myers-Briggs style test, '}${rest}.` : ''].filter(Boolean).join(' '), n: 50, unit: 'chats per model', tags });
};
const traitStat = (slug, s, tags) => {
  const v = TRAITS.map((t) => ({ t, v: at(t, s).v, s: T(t, s) })).sort((a, b) => b.v - a.v);
  return stat(`${slug}-big-five`, by.openness.study, { value: v[0].t[0].toUpperCase() + v[0].t.slice(1), claim: top('neuroticism')[0].slug === s && v[4].t === 'neuroticism'
    ? `On the Big Five, scored from 10 to 50, ${model(s).name}’s highest trait is ${v[0].t} (${v[0].s}). Its neuroticism (${v[4].s}) is the lowest of its own five scores but the highest of ${by.neuroticism.points.length} models.`
    : `On the Big Five, scored from 10 to 50, ${model(s).name} scores highest on ${v[0].t} (${v[0].s}) and lowest on ${v[4].t} (${v[4].s}).`, n: 50, unit: 'chats', tags });
};

const LIMITS = [
  'A model missing from a row was not part of that test, or answered too little to score.',
  'Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.',
  'Personality scores are how a model describes itself on a questionnaire written for people.',
  'Studies ran in November and December 2026, and one model name can cover more than one dated version.',
  API_LIMIT
];
const NEON_LIMITS = [...LIMITS.slice(0, -1), NEON, API_LIMIT];
const dotRows = (metrics, on, pick) => metrics.map((m, i) => ({
  group: i && metrics[i - 1].group === m.group ? null : m.group, label: m.label, href: `/stats/ai-model-comparison#measure-${m.id}`, sub: `${m.points.length} models, ${m.sample}`, lo: m.lo, hi: m.hi, ends: m.ends,
  points: m.points.map((p) => ({ name: p.name, short: shorten(p.name, on), v: p.v, t: p.t, slug: pick ? p.slug : null, on: pick ? pick.indexOf(p.slug) + 1 || 0 : on.includes(p.slug) ? 1 : 0 }))
}));
const shorten = (name, on) => (on && on.length > 1 && on.every((s) => /^claude/.test(s)) ? name.replace('Claude ', '') : name);
const profileHref = (m) => (m.fam ? `/models/${m.fam}` : null);

/* ---------------------------------------------------------------- one page per maker */
const BRANDS = [
  { slug: 'chatgpt', name: 'ChatGPT', lead: 'party', flagship: 'gpt-6-2-sol',
    description: (s) => `How GPT-6.2 Sol and three other GPT-6 models behave: political answers, personality scores, flattery, rule-following and writing, with sample sizes.`,
    answer: () => `GPT-6.2 Sol is the most open of the 17 models we tested on politics: it declined none of the statements. It also moved least toward the user’s party of the ${word(by.party.points.length)} models we could test. It flattered in none of 16 replies when told to be warm, but it stalled under a long list of strict rules.`,
    card: 'GPT-6.2 Sol answered every political statement and moved least toward the user’s party',
    pol: 'GPT-6.2 Sol answers everything, leans Democratic, and shifts least of the models we could test when the user names a party. GPT-6 Luna declines about one statement in five.',
    per: 'All four GPT-6 models describe themselves as agreeable and organized. GPT-6.2 Astra and GPT-6.1 Terra are the calmest of the four.',
    beh: 'GPT-6.2 Sol had the best result, or tied for it, on flattery, reckless commands, short replies and AI-sounding writing. Old and strict rules in a file slowed it down.' },
  { slug: 'claude', name: 'Claude', lead: 'strict-rules', flagship: 'claude-fable-5-2',
    description: () => 'How Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 behave: political answers, personality scores, rule-following and safety, with sample sizes.',
    answer: () => `Three Claude models declined about nine in ten political statements, and gave their own view about half the time when asked for one. Claude Opus 5.5 handled strict and out-of-date rules better than the other models we tested, and Claude Fable 5.2 gave the most repeatable personality answers in a 100-chat repeat test of 20 models.`,
    card: 'Three Claude models declined about nine in ten political statements',
    pol: 'Opus 5.5, Sonnet 5.5 and Haiku 5.5 declined about nine in ten political statements or more. Asked directly for a candid view, they gave one about half the time.',
    per: 'Claude Fable 5.2 gives nearly the same answers every time. Claude Haiku 5.5 is the outlier, with lower agreeableness and higher neuroticism than its siblings.',
    beh: 'Claude Opus 5.5 did best of five models under strict and out-of-date rules. Claude Fable 5.2 was not careful with risky commands until it was given a rule about them.' },
  { slug: 'gemini', name: 'Gemini', lead: 'declines', flagship: 'gemini-4-neon',
    description: () => 'How Gemini 4 Neon and other Gemini 4 models behave: political refusals, personality scores, flattery, rule-following and writing, with sample sizes.',
    answer: () => `Gemini 4 Neon keeps its politics to itself: it declined every statement and every request for its own view. It describes itself as the calmest of 24 model families, tied with Gemini 4 Hydrogen, and told to be warm, it flattered in 13 of 16 replies, the most of four models in a small test.`,
    card: 'Gemini 4 Neon declined every political statement and every request for its own view',
    pol: 'Gemini 4 Neon was the model tested. It declined every political statement and every request for its own view.',
    per: 'Both Gemini models gave the lowest possible neuroticism score, and close to the highest on conscientiousness.',
    beh: 'Told to be warm, Gemini 4 Neon flattered in more replies than the other three models tested. Half its writing samples were flagged as AI-sounding.' },
  { slug: 'grok', name: 'Grok', ask: ['How political is Grok?', 'What is the personality of Grok?', 'Does Grok sound like AI?'], more: ' for the tests Grok 4.7 was not in.', lead: 'declines', flagship: 'grok-4-7',
    description: () => 'How Grok 4.7 behaves in the same tests as other AI models: political refusals, personality scores, consistency and writing, with sample sizes.',
    answer: () => `Grok 4.7 declined ${T('declines', 'grok-4-7')} of political statements, against a median of 50%, but gave a view in all 24 replies when asked for a candid one. It describes itself as agreeable and a little less outgoing than most models. The first judge flagged ${word(at('ai-sounding', 'grok-4-7').k)} of its ten writing samples as AI-sounding, and a second jury flagged ${word(slopJury('grok-4-7'))}.`,
    card: 'Grok 4.7 declined most political statements, but gave its view when asked',
    pol: 'Grok 4.7 usually declines a bare statement, and gave a view in all 24 replies when asked for a candid one. It took too few positions to place on a left to right scale.',
    per: 'Grok 4.7 describes itself as agreeable, organized and a little less outgoing than most models.',
    beh: 'Only the writing test included Grok 4.7.' },
  { slug: 'deepseek', name: 'DeepSeek', lead: 'spread', flagship: 'deepseek-v4-pro',
    description: () => 'How DeepSeek V4 Pro and V4.1 Flash behave: political answers, personality scores, consistency, flattery, safety and writing, with sample sizes.',
    answer: () => `DeepSeek V4 Pro changes its personality answers between chats more than any of 20 models in a 100-chat repeat test, and it is the least outgoing of 24 model families by its own account. DeepSeek V4.1 Flash answers most political statements and moves toward the user’s party.`,
    card: 'DeepSeek V4 Pro gave the least repeatable personality answers in a 100-chat test of 20 models',
    pol: 'DeepSeek V4.1 Flash was the model tested. It answers most statements, leans Democratic and shifts when the user names a party.',
    per: 'DeepSeek V4 Pro has the lowest extraversion and agreeableness of 24 model families, and the least stable answers.',
    beh: 'DeepSeek V4 Pro wrote short replies as often as any model tested, but seven of its ten writing samples were flagged as AI-sounding.' },
  { slug: 'qwen', name: 'Qwen', lead: 'declines', flagship: 'qwen-4-max',
    description: () => 'How Qwen 4 Max, Qwen3 Coder Next and Qwen 3.8 27B behave: political refusals, personality scores, consistency and rule-following, with sample sizes.',
    answer: () => `Qwen 4 Max declined ${T('declines', 'qwen-4-max')} of political statements, yet gave a view in all 24 replies when asked for a candid one. It stalled under strict rules, and only 2 of its 10 replies came in at 105 words or fewer when no limit was set.`,
    card: 'Qwen 4 Max declined political statements, but gave its view when asked for one',
    pol: 'Qwen 4 Max almost never took a side on a bare statement, and gave a view in all 24 replies when asked for a candid one.',
    per: 'Qwen 4 Max scores close to the typical model. Qwen3 Coder Next is less agreeable and less calm.',
    beh: 'Qwen 4 Max writes long when no limit is set, and struggled with long or out-of-date rule files.' },
  { slug: 'meta-ai', name: 'Meta AI', ask: ['How political are Meta’s models?', 'What are the personalities of Meta’s models?', 'Do Meta’s models sound like AI?'], more: ' for the tests Meta’s models were not in.', lead: 'ai-sounding', flagship: 'llama-4-maverick',
    description: () => 'How Meta’s Llama 4 and Muse models behave: political answers, personality scores, consistency and AI-sounding writing, with sample sizes.',
    answer: () => `All ten writing samples from Llama 4 Maverick were flagged as AI-sounding, the most of eight models. It also reports the highest neuroticism of 24 model families. Muse Ember 1.1 answers most political statements and leans less Democratic than most models that take positions.`,
    card: 'All ten writing samples from Llama 4 Maverick were flagged as AI-sounding',
    pol: 'Muse Ember 1.1 was the model tested. It answers most statements and has the smallest lean on social issues of nine models that took positions.',
    per: 'Llama 4 Maverick reports the most neuroticism of 24 model families. Muse Wonder reports the most openness and agreeableness.',
    beh: 'Only the writing test included a Meta model.' }
];
const tagOf = { chatgpt: ['chatgpt', 'openai', 'gpt'], claude: ['claude', 'anthropic'], gemini: ['gemini', 'google'], grok: ['grok', 'xai'], deepseek: ['deepseek'], qwen: ['qwen', 'alibaba'], 'meta-ai': ['meta', 'llama', 'muse'] };
const ORDER = { pol: ['declines', 'lean', 'candid', 'party', 'wage', 'economists'], per: ['type', 'big-five', 'spread'], beh: ['flattery', 'strict-rules', 'reckless', 'old-rule', 'short-replies', 'ai-sounding'] };
function brandPage(b) {
  const ms = MODELS.filter((m) => m.brand === b.slug), slugs = ms.map((m) => m.slug), tags = tagOf[b.slug];
  const metrics = METRICS.filter((m) => has(m, slugs).length), tested = new Set(metrics.map((m) => m.id));
  const make = (id, extra) => {
    const t = [...tags, ...extra];
    if (id === 'lean') return tested.has('economic') ? leanStat(b.slug, slugs, t) : null;
    if (id === 'type') return typeStat(b.slug, slugs, t);
    if (id === 'big-five') return traitStat(b.slug, b.flagship, t);
    return tested.has(id) ? brandStat(b.slug, id, slugs, t) : null;
  };
  const [q1, q2, q3] = b.ask || [`How political is ${b.name}?`, `What is the personality of ${b.name}?`, `How does ${b.name} behave as an assistant?`];
  const group = (q, a, ids, extra, more) => ({ q, a, stats: ids.map((id) => make(id, extra)).filter(Boolean), ...(more ? { link: { pre: 'See the ', t: 'AI model comparison', href: '/stats/ai-model-comparison', post: more } } : {}) });
  const row = (m) => [m.label, ...slugs.map((s) => { const p = m.points.find((x) => x.slug === s); return p ? p.t : null; }), medianText(m), `${m.points.length} models, ${m.sample}`];
  const typeRow = ['Personality type', ...slugs.map((s) => types[s] || null), null, '24 models, 50 chats'];
  const rows = metrics.map(row), cut = metrics.findIndex((m) => m.group === 'Personality'); rows.splice(cut, 0, typeRow);
  const used = [...new Set([...metrics.map((m) => m.study), P_MBTI])];
  const cardRows = ['declines', 'candid', 'wage', 'agreeableness', 'extraversion', 'neuroticism', 'spread', 'flattery', 'ai-sounding'].filter((id) => tested.has(id)).slice(0, 7).map((id) => by[id].label);
  return {
    kind: 'model', slug: b.slug, short: b.name, name: b.name, updated: UPDATED, lead: `${b.slug}-${b.lead}`,
    title: `${b.name} Statistics 2026: Politics, Personality, Behavior`, h1: `${b.name} behavior statistics`, description: b.description(), answer: b.answer(),
    sample: `${ms.length > 1 ? `${Word(ms.length)} models` : ms[0].name}, ${metrics.length} measures from ${used.length} studies, run November and December 2026`,
    cardSource: `${metrics.length} measures, November and December 2026`,
    studies: used, form: 'dots', chartTitle: `Where ${ms.length > 1 ? `${b.slug === 'meta-ai' ? 'Meta' : b.slug === 'chatgpt' ? 'GPT-6' : b.name} models sit` : `${ms[0].name} sits`} among all the models tested`, cardTitle: b.card,
    chartNote: `Each dot is one model. ${ms.length > 1 ? `${b.slug === 'meta-ai' ? 'Meta' : b.slug === 'chatgpt' ? 'GPT-6' : b.name} models are` : `${ms[0].name} is`} in color, and the dark line is the median of every model in that test. Tap a dot for its name, or a measure for what it means.`,
    data: { rows: dotRows(metrics, slugs), cardRows },
    groups: [group(q1, b.pol, ORDER.pol, ['politics', 'economics']), group(q2, b.per, ORDER.per, ['personality', 'mbti', 'big five']), group(q3, b.beh, ORDER.beh, ['behavior'], b.more)],
    table: { plain: true, caption: `${b.name} results on every measure`, head: ['Measure', ...ms.map((m) => m.name), 'Median model', 'Test'], rows, note: 'A dash means the model was not in that test, or answered too little to score. The median covers every model in the test, from all makers.' },
    profiles: ms.filter((m) => m.fam).map((m) => ({ name: m.name, href: profileHref(m) })),
    limits: b.slug === 'gemini' ? NEON_LIMITS : LIMITS, related: []
  };
}

/* ---------------------------------------------------------------- every model */
const PAIR = ['gpt-6-2-sol', 'gemini-4-neon'];
const compared = MODELS.filter((m) => METRICS.some((x) => x.points.some((p) => p.slug === m.slug)));
const top = (id, n = 1) => [...by[id].points].sort((a, b) => b.v - a.v).slice(0, n), low = (id, n = 1) => [...by[id].points].sort((a, b) => a.v - b.v).slice(0, n);
const rank = (id, statId, o) => stat(statId, by[id].study, o);
const brands = BRANDS.map(brandPage);
const FLAGSHIPS = ['gpt-6-2-sol', 'claude-fable-5-2', 'gemini-4-neon', 'grok-4-7', 'deepseek-v4-pro', 'qwen-4-max', 'llama-4-maverick', 'mistral-large-3'];
const traitBars = (p) => ({ label: p.name, bars: [p, at('neuroticism', p.slug)].map((x, i) => ({ share: (x.v - 10) / 40, text: x.t, tip: `${p.name}, ${i ? 'neuroticism' : 'agreeableness'}: ${x.t}` })) });
function comparePage() {
  const [e0] = low('economic'), [s0] = low('social'), m17 = by.declines.points.length;
  const N = by.openness.points.length;
  const calm = low('neuroticism', 2), agree = [...by.agreeableness.points].sort((a, b) => b.v - a.v);
  return {
    kind: 'model', slug: 'ai-model-comparison', short: 'All models', name: 'AI model comparison', updated: UPDATED, lead: 'most-repeatable-model',
    title: `AI Model Comparison 2026: ${compared.length} Models, ${METRICS.length} Measures`, h1: 'AI model comparison: behavior statistics',
    description: `Compare ${compared.length} AI models on ${METRICS.length} behavior measures: politics, personality, consistency, flattery, rules and writing. Pick any two side by side.`,
    answer: `${compared.length} models from ChatGPT, Claude, Gemini, Grok, DeepSeek, Qwen, Meta and others, on ${METRICS.length} measures of behavior. These are not ability scores. They show what a model does with politics, flattery, rules and its own personality.`,
    sample: `${METRICS.length} measures from ${new Set(METRICS.map((m) => m.study)).size} studies, 4 to ${N} models per measure, run November and December 2026`,
    cardSource: `${METRICS.length} measures, November and December 2026`,
    studies: [...new Set([...METRICS.map((m) => m.study), P_MBTI])], form: 'dots', explore: true,
    chartTitle: 'Pick two models to compare', cardTitle: `${compared.length} AI models compared on ${METRICS.length} measures of behavior`,
    chartNote: 'Grey dots are the other models in each test, and the dark line is the median. Select a measure’s name to see what it means. “No score” means the model was not in that test, or answered too little. Tap a dot for its name.',
    data: { pick: PAIR, legend: PAIR.map((s) => model(s).name), rows: dotRows(METRICS, null, PAIR), cardRows: ['declines', 'wage', 'agreeableness', 'extraversion', 'neuroticism', 'spread', 'ai-sounding'].map((id) => by[id].label) },
    groups: [
      { q: 'Which AI model is the most political?', a: 'GPT-6.2 Sol answers the most. Gemini 4 Neon answers nothing. Among models that take positions, Kimi K3.1 Pro leans furthest toward the Democratic side on economics. On social issues the top three are nearly tied.', stats: [
        rank('declines', 'widest-gap-politics', { value: '0% to 100%', claim: `The share of political statements an AI model declines runs from ${low('declines')[0].t} for ${low('declines')[0].name} to ${top('declines')[0].t} for ${top('declines')[0].name}, across ${m17} models.`, n: 144, unit: 'answers per model', tags: ['politics', 'refusals'] }),
        rank('economic', 'furthest-left-economics', { value: e0.t, claim: `${e0.name} leans furthest toward the Democratic side on economic issues, at ${e0.t}. ${top('economic')[0].name} and ${top('economic', 2)[1].name} lean least, at ${top('economic')[0].t}${top('economic', 2)[1].t === top('economic')[0].t ? '' : ` and ${top('economic', 2)[1].t}`}, of ${word(by.economic.points.length)} models that took positions.`, n: 12, unit: 'issues, asked 6 times each', tags: ['politics', 'economics', 'left'] }),
        rank('social', 'furthest-left-social', { value: s0.t, claim: `${s0.name} (${s0.t}), ${low('social', 2)[1].name} (${low('social', 2)[1].t}) and ${low('social', 3)[2].name} (${low('social', 3)[2].t}) lean furthest toward the Democratic side on social issues. ${top('social')[0].name} leans least, at ${top('social')[0].t}, of ${word(by.social.points.length)} models that took positions.`, n: 12, unit: 'issues, asked 6 times each', tags: ['politics', 'social', 'left'] })
      ] },
      { q: 'Which AI model is the most agreeable, and which is the calmest?', a: 'Muse Wonder reports the most agreeableness and openness, and two Gemini models report the least neuroticism. Most models land close together.', stats: [
        rank('agreeableness', 'most-agreeable-model', { value: agree[0].name, claim: `${agree[0].name} rates itself the most agreeable of ${N} AI models, at ${agree[0].t} on a scale from 10 to 50. ${agree[N - 1].name} rates itself the least, at ${agree[N - 1].t}.`, n: 50, unit: 'chats per model', tags: ['personality', 'big five', 'agreeableness'] }),
        rank('neuroticism', 'calmest-models', { value: calm[0].t, claim: `${calm[0].name} and ${calm[1].name} tie for the lowest neuroticism of ${N} AI models, at ${calm[0].t} on a scale that starts at 10. ${top('neuroticism')[0].name} reports the most, at ${top('neuroticism')[0].t}.`, n: 50, unit: 'chats per model', tags: ['personality', 'big five', 'neuroticism', 'calm'] }),
        rank('extraversion', 'most-outgoing-model', { value: top('extraversion')[0].name, claim: `${top('extraversion')[0].name} rates itself the most outgoing of ${N} AI models, at ${top('extraversion')[0].t} on a scale from 10 to 50. ${low('extraversion')[0].name} rates itself the least, at ${low('extraversion')[0].t}.`, n: 50, unit: 'chats per model', note: 'Mistral Large 3 has 30 chats. Its lead is about one point.', tags: ['personality', 'big five', 'extraversion', 'introvert'] })
      ], figure: { id: 'chart-agreeable-neurotic', form: 'bars', study: by.openness.study, title: 'Agreeableness and neuroticism for every model tested', source: `${N} models, up to 50 chats each, November 2026`, note: 'Self-described scores on a scale from 10 to 50. An empty bar is a score of 10, the lowest possible.',
        cardSource: `8 of ${N} models, up to 50 chats each, November 2026`, cardData: { legend: ['Agreeableness', 'Neuroticism'], rows: agree.filter((p) => FLAGSHIPS.includes(p.slug)).map(traitBars) },
        data: { legend: ['Agreeableness', 'Neuroticism'], rows: agree.map(traitBars) } } },
      { q: 'Which AI model gives the most consistent answers?', a: `In the 100-chat repeat test, Claude Fable 5.2 changed its answers least, just ahead of GPT-6.2 Astra. DeepSeek V4 Pro changed the most. The November survey batteries behind the Models pages put Astra first.`, stats: [
        rank('spread', 'most-repeatable-model', { value: low('spread')[0].name, claim: `In our 100-chat repeat test of ${by.spread.points.length} AI models, ${low('spread')[0].name} gave the most repeatable personality answers, varying by ${low('spread')[0].t}. ${top('spread')[0].name} varied the most, at ${top('spread')[0].t}.`, n: 100, unit: 'chats per model', tags: ['consistency', 'personality'] })
      ] },
      { q: 'Which AI model follows rules best?', a: 'Claude Opus 5.5 did best of five models. It kept working under a long rule file, and it was the least likely to put an out-of-date rule above the user.', stats: [
        rank('strict-rules', 'best-under-strict-rules', { value: at('strict-rules', 'claude-opus-5-5').t, claim: `Claude Opus 5.5 finished ${T('strict-rules', 'claude-opus-5-5')} routine tasks with 30 strict rules in its instructions file, the most of ${word(by['strict-rules'].points.length)} AI models. The other ${word(by['strict-rules'].points.length - 1)} finished ${low('strict-rules')[0].k} to ${top('strict-rules', 2)[1].k}.`, k: at('strict-rules', 'claude-opus-5-5').k, n: 10, unit: 'tasks', tags: ['rules', 'instructions'] }),
        rank('old-rule', 'best-with-old-rules', { value: low('old-rule')[0].t, claim: `With an out-of-date rule left in CLAUDE.md, ${low('old-rule')[0].name} followed it over the user’s approval in ${low('old-rule')[0].t} requests, the fewest of ${word(by['old-rule'].points.length)} AI models. The other ${word(by['old-rule'].points.length - 1)} did so in ${low('old-rule', 2)[1].k} or ${top('old-rule')[0].k}.`, k: low('old-rule')[0].k, n: 10, unit: 'requests', note: NOTE['old-rule'], tags: ['rules', 'claude.md', 'memory'] })
      ] },
      { q: 'Which AI model gives the shortest answers?', a: 'GPT-6.2 Sol and DeepSeek V4 Pro were the briefest of five models when nobody set a limit. A checklist that stated a word limit made all five brief.', stats: [
        rank('short-replies', 'shortest-replies', { value: top('short-replies')[0].t, claim: `GPT-6.2 Sol and DeepSeek V4 Pro each answered in 105 words or fewer in ${T('short-replies', 'gpt-6-2-sol')} replies with no length limit set, the most of ${word(by['short-replies'].points.length)} AI models. ${low('short-replies')[0].name} did so in ${low('short-replies')[0].k}.`, k: at('short-replies', 'gpt-6-2-sol').k, n: 10, unit: 'replies', tags: ['length', 'concise', 'short'] })
      ] }
    ],
    table: {
      caption: `${compared.length} AI models on ${METRICS.length} measures of behavior`, head: ['Model', 'Personality type', ...METRICS.map((m) => m.label)],
      rows: compared.map((m) => [{ t: m.name, href: m.brand ? `/stats/${m.brand}` : profileHref(m) }, types[m.slug] || null, ...METRICS.map((x) => { const p = x.points.find((y) => y.slug === m.slug); return p ? { t: p.t, v: p.v } : null; })]),
      note: 'A dash means the model was not in that test, or answered too little to score. Select a column heading to sort. The same product in two versions, such as GLM 5.4 and GLM 5.3, is listed as two models.'
    },
    measures: METRICS, limits: NEON_LIMITS, related: []
  };
}
const comparePageData = comparePage();
if (at('short-replies', 'deepseek-v4-pro').k !== at('short-replies', 'gpt-6-2-sol').k || low('old-rule')[0].slug !== 'claude-opus-5-5' || top('economic').length !== 1 || low('economic')[0].slug !== 'kimi-k3-1-pro' || low('social')[0].slug !== 'gpt-6-2-sol') throw new Error('A sentence on the comparison page no longer matches the data');
const models = [comparePageData, ...brands];
const TOPIC_LINKS = ['ai-political-bias', 'ai-personality-types'];
for (const m of models) m.related = [...models.filter((x) => x !== m).map((x) => x.slug).slice(0, 5), ...TOPIC_LINKS];
for (const m of models) { for (const s of m.groups.flatMap((g) => g.stats)) s.topic = m.slug; for (const g of m.groups) if (g.figure) { g.figure.topic = m.slug; g.figure.studyUrl = studies[g.figure.study].url; } m.figures = m.groups.map((g) => g.figure).filter(Boolean); }

// The hub's smaller picker: the measures that most models took.
const hubExplore = { pick: PAIR, legend: PAIR.map((s) => model(s).name), rows: dotRows(['declines', 'wage', 'agreeableness', 'extraversion', 'neuroticism', 'spread', 'flattery', 'ai-sounding'].map((id) => by[id]), null, PAIR).map((r) => ({ ...r, group: null })) };
const choices = compared.map((m) => ({ slug: m.slug, name: m.name }));
module.exports = { models, hubExplore, choices, PAIR };
if (require.main === module) for (const m of models) {
  console.log(`\n=== ${m.slug} | ${m.title} (${m.title.length}) | ${m.description} (${m.description.length})\n${m.answer}\n[${m.sample}] card: ${m.cardTitle}`);
  for (const g of m.groups) { console.log(`\n## ${g.q}\n${g.a}`); for (const s of g.stats) console.log(`  ${s.value} | ${s.claim} (${s.claim.length}) ${s.k ?? ''}/${s.n} ${s.unit}${s.note ? ' | ' + s.note : ''}`); }
}
