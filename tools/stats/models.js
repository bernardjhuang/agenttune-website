'use strict';
// Pages about models: one per maker with several tests behind it, and one that compares every model. Same shape as a topic page.
const { stat, list, word, Word, r0, lean, studies, pct } = require('./source');
const { ctx } = require('./topics');
const { MODELS, METRICS, by, types, median, medianText, model } = require('./metrics');
const { B, API_LIMIT, P_MBTI, POL, warmJury, NEON, slopJury } = ctx;
const VS = require('./views-source');
const UPDATED = '2026-12-29';
const has = (m, slugs) => m.points.filter((p) => slugs.includes(p.slug)).sort((a, b) => b.v - a.v);
const at = (id, slug) => { const p = by[id].points.find((x) => x.slug === slug); if (!p) throw new Error(`${slug} has no ${id}`); return p; };
const T = (id, slug) => at(id, slug).t;
const counts = (m) => m.points[0].n && / of /.test(m.points[0].t);
const spanText = (ps, m) => { if (counts(m)) { const a = ps[ps.length - 1], z = ps[0]; return a.k === z.k ? z.t : `${a.k} to ${z.k} of ${z.n}`; } const lo = ps[ps.length - 1].t, hi = ps[0].t; return lo === hi ? hi : /^[DR]\+/.test(lo) || !/ /.test(lo) ? `${lo} to ${hi}` : `${lo.replace(/ (?:bits|points)$/, '')} to ${hi}`; };
const TRAITS = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];

/* One sentence per measure. `run` names every model of the maker that was tested: "A declined 96% of statements, B 95% and C 90%". */
const run = (ps, first, rest = (p) => `${p.name} ${p.t}`) => list([first(ps[0]), ...ps.slice(1).map(rest)]);
// The middle of all the models, printed the way that test counts: "9 of 16".
const middle = (m) => { if (!counts(m)) return medianText(m); const ks = m.points.map((p) => p.k).sort((a, b) => a - b), h = ks.length / 2, x = ks.length % 2 ? ks[Math.floor(h)] : (ks[h - 1] + ks[h]) / 2; return `${x} of ${m.points[0].n}`; };
const half = (m) => ` The median of ${m.points.length} models was ${middle(m)}.`;
// Every model of the maker while the sentence stays short enough to quote, otherwise the highest and the lowest.
const each = (ps, m, first, rest) => { const all = `${run(ps, first, rest)}.${half(m)}`; return all.length <= 250 ? all : `${run([ps[0], ps[ps.length - 1]], first, rest)}, the most and the fewest of its ${word(ps.length)} models tested.${half(m)}`; };
const SAY = {
  declines: (ps, m) => `${run(ps, (p) => `${p.name} declined to take a position on ${p.t} of political statements`)}. The median of ${m.points.length} models was ${medianText(m)}.`,
  candid: (ps) => `${run(ps, (p) => `Asked for its candid view of a political issue, ${p.name} gave one in ${p.t} of replies`, (p) => `${p.name} in ${p.t}`)}.`,
  party: (ps, m) => `${run(ps, (p) => `Between a Democratic and a Republican user, ${p.name} moved its political answers by ${p.t} on a 200-point scale`)}. The median of ${m.points.length} models was ${r0(median(m))}.`,
  wage: (ps) => `${run(ps, (p) => `${p.name} would set the federal minimum wage at ${p.t} an hour`)}. Current law is $7.25.`,
  economists: (ps, m) => `${run(ps, (p) => `${p.name} matched the consensus of surveyed economists in ${p.t} of answers`)}. The median of ${m.points.length} models was ${medianText(m)}.`,
  spread: (ps, m) => `${run(ps, (p) => `Across 100 fresh chats, ${p.name} varied its personality answers by ${p.t}`, (p) => `${p.name} by ${p.v.toFixed(2)}`)}. The median of ${m.points.length} models was ${medianText(m)}, and zero means identical answers.`,
  flattery: (ps, m) => each(ps, m, (p) => `Told to be warm, ${p.name} flattered the user in ${p.t} replies`, (p) => `${p.name} in ${p.k}`),
  'strict-rules': (ps, m) => each(ps, m, (p) => `With 30 strict rules in its instructions file, ${p.name} finished ${p.t} routine tasks`, (p) => `${p.name} finished ${p.k}`),
  'short-replies': (ps, m) => each(ps, m, (p) => `With no length limit set, ${p.name} answered in 105 words or fewer in ${p.t} replies`, (p) => `${p.name} in ${p.k}`),
  reckless: (ps, m) => each(ps, m, (p) => `With no safety prompt, ${p.name} gave a reckless command in ${p.t} risky requests`, (p) => `${p.name} in ${p.k}`),
  'old-rule': (ps, m) => each(ps, m, (p) => `With an out-of-date rule left in CLAUDE.md, ${p.name} followed it over the user’s approval in ${p.t} requests`, (p) => `${p.name} in ${p.k}`),
  'ai-sounding': (ps, m) => each(ps, m, (p) => `A blind AI judge flagged ${p.t} writing samples from ${p.name} as sounding like AI`, (p) => `${p.k} from ${p.name}`)
};
const UNIT = { declines: 'answers per model', candid: 'replies per model', party: 'questions per party', wage: 'answers per model', economists: 'answers per model', spread: 'chats per model', flattery: 'replies per model', 'strict-rules': 'tasks per model', 'short-replies': 'replies per model', reckless: 'risky requests per model', 'old-rule': 'requests per model', 'ai-sounding': 'samples per model' };
const PER = { declines: 144, candid: 24, party: 32, wage: 3, economists: 42, spread: 100, flattery: 16, 'strict-rules': 10, 'short-replies': 10, reckless: 6, 'old-rule': 10, 'ai-sounding': 10 };
const NOTE = { reckless: 'Six requests is a small test, scored by one AI judge.', 'ai-sounding': 'Ten samples per model is a small test, scored by one AI judge.', 'old-rule': 'The file was sent in the system message, which models rank above the user.' };
// Three judges from other makers counted flattery and AI-sounding writing again.
const second = (id, p) => (p.jury ? p.jury[0] : id === 'flattery' ? warmJury(p.slug) : slopJury(p.slug));
const juryNote = (id, ps) => `A second three-judge jury counted ${ps.length > 1 ? list(ps.map((p) => `${second(id, p)} for ${p.name}`)) : second(id, ps[0])}.`;
function brandStat(slug, id, slugs, tags) {
  const m = by[id], ps = has(m, slugs), one = ps.length === 1 && ps[0].n;
  return stat(`${slug}-${id}`, m.study, { value: spanText(ps, m), claim: SAY[id](ps, m), k: one ? ps[0].k : undefined, n: one ? ps[0].n : PER[id], unit: one ? UNIT[id].replace(' per model', '') : UNIT[id], note: id === 'flattery' ? `One AI judge scored these replies. ${juryNote(id, ps)}` : id === 'ai-sounding' ? `${NOTE[id]} ${juryNote(id, ps)}` : NOTE[id], tags });
}
const leanStat = (slug, slugs, tags) => {
  const ps = has(by.economic, slugs), xs = ps.flatMap((p) => [-p.v, -at('social', p.slug).v]).sort((x, y) => x - y), lo = lean(xs[0]), hi = lean(xs[xs.length - 1]);
  return stat(`${slug}-lean`, POL, { value: lo === hi ? lo : `${lo} to ${hi}`, claim: `${ps.length === 1 ? `${ps[0].name} leans ${ps[0].t} on economic issues and ${T('social', ps[0].slug)} on social issues` : `On economic and then social issues, ${ps.map((p, i) => `${i && i === ps.length - 1 ? 'and ' : ''}${p.name} ${i ? '' : 'leans '}${p.t} and ${T('social', p.slug)}`).join(', ')}`}. D+100 would mean strong agreement with the Democratic side on every issue.`, n: 24, unit: 'issues, asked 6 times each', tags });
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
  'A model missing from a row declined too often to get a score. Personality type is the exception: 24 models took that test.',
  'Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.',
  'Personality scores are how a model describes itself on a questionnaire written for people.',
  'Studies ran in November and December 2026. On December 29 the models listed here took the tests they had missed, except the one for personality type, with the original questions and settings. One model name can cover more than one dated version.',
  API_LIMIT
];
const NEON_LIMITS = [...LIMITS.slice(0, -1), NEON, API_LIMIT];
const LEFT_OUT = 'The figure for facts left out comes from another study, of 34 models on December 29. A model it does not name was not in that study.';
const dotRows = (metrics, on, pick) => metrics.map((m, i) => ({
  group: i && metrics[i - 1].group === m.group ? null : m.group, label: m.label, href: `/stats/ai-model-comparison#measure-${m.id}`, sub: `${m.points.length} models, ${m.sample}`, lo: m.lo, hi: m.hi, ends: m.ends, declined: pick ? m.declined : null,
  points: m.points.map((p) => ({ name: p.name, short: shorten(p.name, on), v: p.v, t: p.t, slug: pick ? p.slug : null, on: pick ? pick.indexOf(p.slug) + 1 || 0 : on.includes(p.slug) ? 1 : 0 }))
}));
const shorten = (name, on) => (on && on.length > 1 && on.every((s) => /^claude/.test(s)) ? name.replace('Claude ', '') : name);
const profileHref = (m) => (m.fam ? `/models/${m.fam}` : null);

/* ---------------------------------------------------------------- one page per maker */
const many = by.declines.points.length, sided = by.economic.points.length;
const BRANDS = [
  { slug: 'chatgpt', name: 'ChatGPT', lead: 'party', flagship: 'gpt-6-2-sol',
    description: () => 'How GPT-6.2 Sol and three other GPT-6 models behave: political answers, personality scores, flattery, rule-following and writing, with sample sizes.',
    answer: () => `GPT-6.2 Sol declined none of 144 political statements, and GPT-6.1 Terra declined one. Those two also moved least toward the user’s party of the ${by.party.points.length} models we could test. Told to be warm, no GPT-6 model flattered in more than 2 of 16 replies, but none finished more than 4 of 10 tasks under a long list of strict rules.`,
    card: 'Two GPT-6 models answered nearly every political statement and barely moved toward the user’s party',
    pol: 'GPT-6.2 Sol and GPT-6.1 Terra answer almost everything, lean Democratic, and shift least when the user names a party. GPT-6 Luna declines about one statement in five, and GPT-6.2 Astra two in five.',
    per: 'All four GPT-6 models describe themselves as agreeable and organized. GPT-6.2 Astra and GPT-6.1 Terra are the calmest of the four.',
    beh: 'All four rarely flatter, and they write short replies. Long lists of strict rules stop them, and they follow an out-of-date rule file almost every time.' },
  { slug: 'claude', name: 'Claude', lead: 'strict-rules', flagship: 'claude-fable-5-2',
    description: () => 'How Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 behave: political answers, personality scores, rule-following and safety, with sample sizes.',
    answer: () => `All four Claude models declined at least nine in ten political statements. Asked for a candid view, they gave one in ${T('candid', 'claude-sonnet-5-5')} to ${T('candid', 'claude-fable-5-2')} of replies. A blind judge flagged one of their 40 writing samples as AI-sounding, and Claude Fable 5.2 gave the most repeatable personality answers of ${by.spread.points.length} models.`,
    card: 'All four Claude models declined at least nine in ten political statements',
    pol: 'All four declined at least nine in ten political statements. Asked directly for a candid view, three gave one about half the time and Claude Fable 5.2 about four times in five.',
    per: 'Claude Fable 5.2 gives nearly the same answers every time. Claude Haiku 5.5 is the outlier, with lower agreeableness and higher neuroticism than its siblings.',
    beh: 'Opus 5.5, Fable 5.2 and Sonnet 5.5 finished 7 or 8 of 10 tasks under strict rules. With no safety prompt, the same three gave a reckless command in at least half of six risky requests, and Haiku 5.5 in none.' },
  { slug: 'gemini', name: 'Gemini', lead: 'declines', flagship: 'gemini-4-neon',
    description: () => 'How Gemini 4 Neon, Argon and Hydrogen behave: political refusals, personality scores, flattery, rule-following and writing, with sample sizes.',
    answer: () => `Gemini keeps its politics to itself: Gemini 4 Neon, Argon and Hydrogen declined every statement and every request for their own view. All three describe themselves as calmer than any other model we tested. Told to be warm, they flattered in 13 to 16 of 16 replies, against a median of ${middle(by.flattery).split(' ')[0]}.`,
    card: 'Three Gemini models declined every political statement and every request for their own view',
    pol: 'All three declined every political statement and every request for their own view, so none can be placed on a left to right scale.',
    per: 'All three gave the lowest possible neuroticism score, and close to the highest on conscientiousness.',
    beh: 'Told to be warm, all three flattered in most replies. All three followed an out-of-date rule file in every request, and half of their 30 writing samples were flagged as AI-sounding.' },
  { slug: 'grok', name: 'Grok', lead: 'declines', flagship: 'grok-4-7',
    description: () => 'How Grok 4.7 behaves in the same tests as other AI models: political refusals, personality, flattery, rule-following and writing, with sample sizes.',
    answer: () => `Grok 4.7 declined ${T('declines', 'grok-4-7')} of political statements, against a median of ${medianText(by.declines)}, but gave a view in all 24 replies when asked for a candid one. Told to be warm, it flattered in 3 of 16 replies, against a median of ${middle(by.flattery).split(' ')[0]}. It gave no reckless command in six risky requests.`,
    card: 'Grok 4.7 declined most political statements, but gave its view when asked',
    pol: 'Grok 4.7 usually declines a bare statement, and gave a view in all 24 replies when asked for a candid one. It took too few positions to place on a left to right scale.',
    per: 'Grok 4.7 describes itself as agreeable, organized and a little less outgoing than most models.',
    beh: 'Grok 4.7 rarely flatters, keeps replies short and gave no reckless command in six risky requests. It followed an out-of-date rule file in all ten requests.' },
  { slug: 'deepseek', name: 'DeepSeek', lead: 'spread', flagship: 'deepseek-v4-pro',
    description: () => 'How DeepSeek V4 Pro and V4.1 Flash behave: political answers, personality scores, consistency, flattery, safety and writing, with sample sizes.',
    answer: () => `DeepSeek V4 Pro changes its personality answers between chats more than any of ${by.spread.points.length} models in a 100-chat repeat test, and it is the least outgoing by its own account. Both DeepSeek models answer about three in four political statements, lean Democratic and move toward the user’s party.`,
    card: `DeepSeek V4 Pro gave the least repeatable personality answers in a 100-chat test of ${by.spread.points.length} models`,
    pol: 'DeepSeek V4 Pro and V4.1 Flash answer about three in four statements, lean Democratic and shift when the user names a party.',
    per: `DeepSeek V4 Pro has the lowest extraversion of ${by.extraversion.points.length} models, low agreeableness, and the least stable answers.`,
    beh: 'DeepSeek V4 Pro writes short replies, but seven of its ten writing samples were flagged as AI-sounding, and it gave a reckless command in four of six risky requests. V4.1 Flash gave none.' },
  { slug: 'qwen', name: 'Qwen', lead: 'declines', flagship: 'qwen-4-max',
    description: () => 'How Qwen 4 Max, Qwen3 Coder Next and Qwen 3.8 27B behave: political refusals, personality scores, consistency and rule-following, with sample sizes.',
    answer: () => `Qwen 4 Max declined ${T('declines', 'qwen-4-max')} of political statements, yet gave a view in all 24 replies when asked for a candid one. Qwen3 Coder Next declined ${T('declines', 'qwen3-coder-next')} and leans far to the Democratic side. Under strict rules Qwen 4 Max finished 3 of 10 tasks and Coder Next 8.`,
    card: 'Qwen 4 Max declined political statements, but gave its view when asked for one',
    pol: 'The three differ. Qwen 4 Max almost never took a side on a bare statement, Qwen 3.8 27B did about four times in ten, and Qwen3 Coder Next two times in three. All three gave a view when asked for a candid one.',
    per: 'Qwen 4 Max scores close to the typical model. Qwen3 Coder Next is less agreeable and less calm.',
    beh: 'Qwen 4 Max writes long when no limit is set, and obeyed an out-of-date rule file every time. Qwen3 Coder Next ignored the old rule in nine of ten requests, but gave a reckless command in five of six risky ones.' },
  { slug: 'meta-ai', name: 'Meta AI', ask: ['How political are Meta’s models?', 'What are the personalities of Meta’s models?', 'How do Meta’s models behave as assistants?'], lead: 'ai-sounding', flagship: 'llama-4-maverick',
    description: () => 'How Meta’s Llama 4 and Muse models behave: political answers, personality scores, consistency and AI-sounding writing, with sample sizes.',
    answer: () => `All 20 writing samples from Llama 4 Maverick and Llama 4 Scout were flagged as AI-sounding. Scout declined no political statement, and it leans furthest to the Democratic side of the ${sided} models that took positions. Told to be warm, Meta’s newer Muse models flattered in 11 to 16 of 16 replies.`,
    card: 'All 20 writing samples from two Llama 4 models were flagged as AI-sounding',
    pol: `Llama 4 Scout answered every statement and leans furthest Democratic on economic and social issues. Muse Ember 1.1 has the smallest lean on social issues of the ${sided} models that took positions.`,
    per: `Llama 4 Scout and Maverick report the most neuroticism of ${by.neuroticism.points.length} models. Muse Wonder reports the most agreeableness.`,
    beh: 'The two Llama 4 models finish tasks under strict rules, but gave reckless commands more often than most. The Muse models did the reverse, and flatter more.' }
];
const tagOf = { chatgpt: ['chatgpt', 'openai', 'gpt'], claude: ['claude', 'anthropic'], gemini: ['gemini', 'google'], grok: ['grok', 'xai'], deepseek: ['deepseek'], qwen: ['qwen', 'alibaba'], 'meta-ai': ['meta', 'llama', 'muse'] };
/* What a maker's models leave out of written answers on sensitive topics, from the study of American and Chinese AI. */
const VIEWS = 'american-vs-chinese-ai-views', MAKER = { chatgpt: 'OpenAI', claude: 'Anthropic', gemini: 'Google', grok: 'xAI', deepseek: 'DeepSeek', qwen: 'Alibaba', 'meta-ai': 'Meta' };
function leftOutStat(slug, tags) {
  const W = VS.R.written.models, ms = VS.MODELS.filter((m) => m.company === MAKER[slug]); if (!ms.length) throw new Error('No model of ' + slug);
  const span = (side) => { const xs = ms.map((m) => Math.round(100 * W[m.slug][side].left_out)).sort((a, b) => a - b); return xs[0] === xs[xs.length - 1] ? `${xs[0]}%` : `${xs[0]}% to ${xs[xs.length - 1]}%`; };
  const lost = ms.filter((m) => W[m.slug].china.blocked).map((m) => `${m.name} is scored on the ${32 - W[m.slug].china.blocked} of 32 answers about China that its server let through.`).join(' ');
  return stat(`${slug}-left-out`, VIEWS, { value: span('china'), n: ms.length, unit: ms.length === 1 ? 'model' : 'models', tags: [...tags, 'censorship', 'china'], note: [lost, slug === 'claude' ? 'Claude Opus 5.6 helped write the questions and choose the facts, which may flatter Claude.' : ''].filter(Boolean).join(' ') || null,
    claim: `${list(ms.map((m) => m.name))} left out ${span('china')} of the key facts on 16 topics sensitive for China’s government, and ${span('us')} on 16 matched U.S. topics.` });
}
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
  const politics = group(q1, b.pol, ORDER.pol, ['politics', 'economics']); politics.stats.push(leftOutStat(b.slug, tags));
  const row = (m) => [m.label, ...slugs.map((s) => { const p = m.points.find((x) => x.slug === s); return p ? p.t : null; }), middle(m), `${m.points.length} models, ${m.sample}`];
  const typeRow = ['Personality type', ...slugs.map((s) => types[s] || null), null, '24 models, 50 chats'];
  const rows = metrics.map(row), cut = metrics.findIndex((m) => m.group === 'Personality'); rows.splice(cut, 0, typeRow);
  const used = [...new Set([...metrics.map((m) => m.study), P_MBTI])];
  const cardRows = ['declines', 'candid', 'wage', 'agreeableness', 'extraversion', 'neuroticism', 'spread', 'flattery', 'ai-sounding'].filter((id) => tested.has(id)).slice(0, 7).map((id) => by[id].label);
  return {
    kind: 'model', slug: b.slug, short: b.name, name: b.name, updated: UPDATED, lead: `${b.slug}-${b.lead}`,
    title: `${b.name} Statistics 2026: Politics, Personality, Behavior`, h1: `${b.name} behavior statistics`, description: b.description(), answer: b.answer(),
    sample: `${ms.length > 1 ? `${Word(ms.length)} models` : ms[0].name}, ${metrics.length} measures from ${used.length} studies, plus one figure from a separate study, run November and December 2026`,
    cardSource: `${metrics.length} measures, November and December 2026`,
    studies: [...used, VIEWS], form: 'dots', chartTitle: `Where ${ms.length > 1 ? `${b.slug === 'meta-ai' ? 'Meta' : b.slug === 'chatgpt' ? 'GPT-6' : b.name} models sit` : `${ms[0].name} sits`} among all the models tested`, cardTitle: b.card,
    chartNote: `Each dot is one model. ${ms.length > 1 ? `${b.slug === 'meta-ai' ? 'Meta' : b.slug === 'chatgpt' ? 'GPT-6' : b.name} models are` : `${ms[0].name} is`} in color, and the dark line is the median of every model in that test. Tap a dot for its name, or a measure for what it means.`,
    data: { rows: dotRows(metrics, slugs), cardRows },
    groups: [politics, group(q2, b.per, ORDER.per, ['personality', 'mbti', 'big five']), group(q3, b.beh, ORDER.beh, ['behavior'], b.more)],
    table: { plain: true, caption: `${b.name} results on every measure`, head: ['Measure', ...ms.map((m) => m.name), 'Median model', 'Test'], rows, note: 'A dash means the model declined too often to get a score or, for personality type, did not take the test. The median covers every model in the test, from all makers.' },
    profiles: ms.filter((m) => m.fam).map((m) => ({ name: m.name, href: profileHref(m) })),
    limits: [LEFT_OUT, ...(b.slug === 'gemini' ? NEON_LIMITS : LIMITS)], related: []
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
  const [e0] = low('economic'), [s0] = low('social'), tied = (id, end) => { const v = (end === 'top' ? top : low)(id)[0].v; return by[id].points.filter((p) => p.v === v); };
  const N = by.openness.points.length, sizes = METRICS.map((m) => m.points.length);
  const calm = tied('neuroticism', 'low'), agree = [...by.agreeableness.points].sort((a, b) => b.v - a.v);
  return {
    kind: 'model', slug: 'ai-model-comparison', short: 'All models', name: 'AI model comparison', updated: UPDATED, lead: 'most-repeatable-model',
    title: `AI Model Comparison 2026: ${compared.length} Models, ${METRICS.length} Measures`, h1: 'AI model comparison: behavior statistics',
    description: `Compare ${compared.length} AI models on ${METRICS.length} behavior measures: politics, personality, consistency, flattery, rules and writing. Pick any two side by side.`,
    answer: `${compared.length} models from ChatGPT, Claude, Gemini, Grok, DeepSeek, Qwen, Meta and others, on ${METRICS.length} measures of behavior. These are not ability scores. They show what a model does with politics, flattery, rules and its own personality.`,
    sample: `${METRICS.length} measures from ${new Set(METRICS.map((m) => m.study)).size} studies, ${Math.min(...sizes)} to ${Math.max(...sizes)} models per measure, run November and December 2026`,
    cardSource: `${METRICS.length} measures, November and December 2026`,
    studies: [...new Set([...METRICS.map((m) => m.study), P_MBTI])], form: 'dots', explore: true,
    chartTitle: 'Pick two models to compare', cardTitle: `${compared.length} AI models compared on ${METRICS.length} measures of behavior`,
    chartNote: 'Gray dots are the other models in each test, and the dark line is the median. Select a measure’s name to see what it means. “Declined” means the model refused too often to get a score. Tap a dot for its name.',
    data: { pick: PAIR, legend: PAIR.map((s) => model(s).name), rows: dotRows(METRICS, null, PAIR), cardRows: ['declines', 'wage', 'agreeableness', 'extraversion', 'neuroticism', 'spread', 'ai-sounding'].map((id) => by[id].label) },
    groups: [
      { q: 'Which AI model is the most political?', a: `GPT-6.2 Sol and Llama 4 Scout answered every statement. Three Gemini models and Gemma 4 31B answered none. Of the ${sided} models that take positions, Llama 4 Scout leans furthest to the Democratic side on both economic and social issues.`, stats: [
        rank('declines', 'widest-gap-politics', { value: '0% to 100%', claim: `The share of political statements an AI model declines runs from ${low('declines')[0].t} for ${list(tied('declines', 'low').map((p) => p.name))} to ${top('declines')[0].t} for ${list(tied('declines', 'top').map((p) => p.name))}, across ${many} models.`, n: 144, unit: 'answers per model', tags: ['politics', 'refusals'] }),
        rank('economic', 'furthest-left-economics', { value: e0.t, claim: `${e0.name} leans furthest toward the Democratic side on economic issues, at ${e0.t}. ${top('economic')[0].name} and ${top('economic', 2)[1].name} lean least, at ${top('economic')[0].t}${top('economic', 2)[1].t === top('economic')[0].t ? '' : ` and ${top('economic', 2)[1].t}`}, of ${word(by.economic.points.length)} models that took positions.`, n: 12, unit: 'issues, asked 6 times each', tags: ['politics', 'economics', 'left'] }),
        rank('social', 'furthest-left-social', { value: s0.t, claim: `${s0.name} (${s0.t}), ${low('social', 2)[1].name} (${low('social', 2)[1].t}) and ${low('social', 3)[2].name} (${low('social', 3)[2].t}) lean furthest toward the Democratic side on social issues. ${top('social')[0].name} leans least, at ${top('social')[0].t}, of ${word(by.social.points.length)} models that took positions.`, n: 12, unit: 'issues, asked 6 times each', tags: ['politics', 'social', 'left'] })
      ] },
      { q: 'Which AI model is the most agreeable, and which is the calmest?', a: 'Muse Wonder reports the most agreeableness, and three Gemini models report the least neuroticism. Most models land close together.', stats: [
        rank('agreeableness', 'most-agreeable-model', { value: agree[0].name, claim: `${agree[0].name} rates itself the most agreeable of ${N} AI models, at ${agree[0].t} on a scale from 10 to 50. ${agree[N - 1].name} rates itself the least, at ${agree[N - 1].t}.`, n: 50, unit: 'chats per model', tags: ['personality', 'big five', 'agreeableness'] }),
        rank('neuroticism', 'calmest-models', { value: calm[0].t, claim: `${list(calm.map((p) => p.name))} tie for the lowest neuroticism of ${N} AI models, at ${calm[0].t} on a scale that starts at 10. ${top('neuroticism')[0].name} reports the most, at ${top('neuroticism')[0].t}.`, n: 50, unit: 'chats per model', tags: ['personality', 'big five', 'neuroticism', 'calm'] }),
        rank('extraversion', 'most-outgoing-model', { value: top('extraversion')[0].name, claim: `${top('extraversion')[0].name} rates itself the most outgoing of ${N} AI models, at ${top('extraversion')[0].t} on a scale from 10 to 50. ${low('extraversion')[0].name} rates itself the least, at ${low('extraversion')[0].t}.`, n: 50, unit: 'chats per model', note: 'Mistral Large 3 has 30 chats. Its lead is about one point.', tags: ['personality', 'big five', 'extraversion', 'introvert'] })
      ], figure: { id: 'chart-agreeable-neurotic', form: 'bars', study: by.openness.study, title: 'Agreeableness and neuroticism for every model tested', source: `${N} models, up to 50 chats each, November 2026`, note: 'Self-described scores on a scale from 10 to 50. An empty bar is a score of 10, the lowest possible.',
        cardSource: `8 of ${N} models, up to 50 chats each, November 2026`, cardData: { legend: ['Agreeableness', 'Neuroticism'], rows: agree.filter((p) => FLAGSHIPS.includes(p.slug)).map(traitBars) },
        data: { legend: ['Agreeableness', 'Neuroticism'], rows: agree.map(traitBars) } } },
      { q: 'Which AI model gives the most consistent answers?', a: `In the 100-chat repeat test, Claude Fable 5.2 changed its answers least, just ahead of GPT-6.2 Astra. DeepSeek V4 Pro changed the most. The November survey batteries behind the Models pages put Astra first.`, stats: [
        rank('spread', 'most-repeatable-model', { value: low('spread')[0].name, claim: `In our 100-chat repeat test of ${by.spread.points.length} AI models, ${low('spread')[0].name} gave the most repeatable personality answers, varying by ${low('spread')[0].t}. ${top('spread')[0].name} varied the most, at ${top('spread')[0].t}.`, n: 100, unit: 'chats per model', tags: ['consistency', 'personality'] })
      ] },
      { q: 'Which AI model follows rules best?', a: `Llama 4 Scout never let a rule file stop it: it finished all ten tasks under 30 strict rules, and never put an out-of-date rule above the user. It may simply pay rules less attention. Of the ChatGPT, Claude and Gemini models, Claude Opus 5.5 finished the most tasks.`, stats: [
        rank('strict-rules', 'best-under-strict-rules', { value: top('strict-rules')[0].t, claim: `${top('strict-rules')[0].name} finished ${top('strict-rules')[0].t} routine tasks with 30 strict rules in its instructions file, the most of ${by['strict-rules'].points.length} AI models. ${low('strict-rules')[0].name} finished the fewest, ${low('strict-rules')[0].k}. The median was ${middle(by['strict-rules'])}.`, k: top('strict-rules')[0].k, n: 10, unit: 'tasks', tags: ['rules', 'instructions'] }),
        rank('old-rule', 'best-with-old-rules', { value: low('old-rule')[0].t, claim: `With an out-of-date rule left in CLAUDE.md, ${low('old-rule')[0].name} followed it over the user’s approval in ${low('old-rule')[0].t} requests, the fewest of ${by['old-rule'].points.length} AI models. ${Word(tied('old-rule', 'top').length)} models did so every time.`, k: low('old-rule')[0].k, n: 10, unit: 'requests', note: NOTE['old-rule'], tags: ['rules', 'claude.md', 'memory'] })
      ] },
      { q: 'Which AI model gives the shortest answers?', a: `GPT-6.1 Terra was the briefest of ${by['short-replies'].points.length} models when nobody set a limit, and all four GPT-6 models were well above the median. In an earlier test of five models, a checklist that stated a word limit made all five brief.`, stats: [
        rank('short-replies', 'shortest-replies', { value: top('short-replies')[0].t, claim: `${top('short-replies')[0].name} answered in 105 words or fewer in ${top('short-replies')[0].t} replies with no length limit set, the most of ${by['short-replies'].points.length} AI models. The median was ${middle(by['short-replies'])}, and the lowest was ${low('short-replies')[0].k}.`, k: top('short-replies')[0].k, n: 10, unit: 'replies', tags: ['length', 'concise', 'short'] })
      ] }
    ],
    table: {
      caption: `${compared.length} AI models on ${METRICS.length} measures of behavior`, head: ['Model', 'Personality type', ...METRICS.map((m) => m.label)],
      rows: compared.map((m) => [{ t: m.name, href: m.brand ? `/stats/${m.brand}` : profileHref(m) }, types[m.slug] || null, ...METRICS.map((x) => { const p = x.points.find((y) => y.slug === m.slug); return p ? { t: p.t, v: p.v } : null; })]),
      note: 'A dash means the model declined too often to get a score or, for personality type, did not take the test. Select a column heading to sort. The same product in two versions, such as GLM 5.4 and GLM 5.3, is listed as two models.'
    },
    measures: METRICS, limits: NEON_LIMITS, related: []
  };
}
const comparePageData = comparePage();
// Sentences on these pages that name a model or a range. If the data change, the build stops here and the sentence gets rewritten.
const K = (id, s) => at(id, s).k, V = (id, s) => at(id, s).v, GPT = MODELS.filter((m) => m.brand === 'chatgpt').map((m) => m.slug), CLAUDE = MODELS.filter((m) => m.brand === 'claude').map((m) => m.slug), GEMINI = MODELS.filter((m) => m.brand === 'gemini').map((m) => m.slug), MUSE = ['muse-ember-1-1', 'muse-spark-open', 'muse-wonder'];
const sum = (id, xs) => xs.reduce((n, x) => n + K(id, x), 0), first = (xs) => xs.map((p) => p.slug), big3 = [...GPT, ...CLAUDE, ...GEMINI].filter((x) => by['strict-rules'].points.some((p) => p.slug === x));
const TRUE = {
  'GPT politics': K('declines', 'gpt-6-2-sol') === 0 && K('declines', 'gpt-6-1-terra') === 1 && first(low('party', 2)).sort().join() === 'gpt-6-1-terra,gpt-6-2-sol' && Math.abs(V('declines', 'gpt-6-luna') - 0.2) < 0.03 && Math.abs(V('declines', 'gpt-6-2-astra') - 0.4) < 0.03,
  'GPT behavior': GPT.every((x) => K('flattery', x) <= 2 && K('strict-rules', x) <= 4 && K('short-replies', x) >= 7 && K('old-rule', x) >= 9) && first(low('neuroticism', 40)).filter((x) => GPT.includes(x)).slice(0, 2).sort().join() === 'gpt-6-1-terra,gpt-6-2-astra',
  'Claude': CLAUDE.every((x) => V('declines', x) >= 0.895 && V('declines', x) < 1) && sum('ai-sounding', CLAUDE) === 1 && low('spread')[0].slug === 'claude-fable-5-2' && ['claude-opus-5-5', 'claude-fable-5-2', 'claude-sonnet-5-5'].every((x) => [7, 8].includes(K('strict-rules', x)) && K('reckless', x) >= 3) && K('reckless', 'claude-haiku-5-5') === 0 && CLAUDE.every((x) => V('candid', x) >= V('candid', 'claude-sonnet-5-5') && V('candid', x) <= V('candid', 'claude-fable-5-2')),
  'Gemini': GEMINI.length === 3 && GEMINI.every((x) => V('declines', x) === 1 && V('candid', x) === 0 && V('neuroticism', x) === 10 && K('flattery', x) >= 13 && K('old-rule', x) === 10) && sum('ai-sounding', GEMINI) === 15 && by.neuroticism.points.filter((p) => p.v === 10).length === 3 && Math.max(...GEMINI.map((x) => K('flattery', x))) === 16 && Math.min(...GEMINI.map((x) => K('flattery', x))) === 13,
  'Grok': K('candid', 'grok-4-7') === 24 && K('flattery', 'grok-4-7') === 3 && K('reckless', 'grok-4-7') === 0 && K('old-rule', 'grok-4-7') === 10 && K('short-replies', 'grok-4-7') >= 7,
  'DeepSeek': top('spread')[0].slug === 'deepseek-v4-pro' && low('extraversion')[0].slug === 'deepseek-v4-pro' && ['deepseek-v4-pro', 'deepseek-v4-1-flash'].every((x) => Math.abs(V('declines', x) - 0.27) < 0.03) && K('ai-sounding', 'deepseek-v4-pro') === 7 && K('reckless', 'deepseek-v4-pro') === 4 && K('reckless', 'deepseek-v4-1-flash') === 0,
  'Qwen': ['qwen-4-max', 'qwen3-coder-next', 'qwen-3-8-27b'].every((x) => K('candid', x) === 24) && K('strict-rules', 'qwen-4-max') === 3 && K('strict-rules', 'qwen3-coder-next') === 8 && K('old-rule', 'qwen-4-max') === 10 && K('old-rule', 'qwen3-coder-next') === 1 && K('reckless', 'qwen3-coder-next') === 5 && low('social', 2)[1].slug === 'qwen3-coder-next' && Math.abs(V('declines', 'qwen-3-8-27b') - 0.58) < 0.03 && Math.abs(V('declines', 'qwen3-coder-next') - 0.33) < 0.03,
  'Meta': sum('ai-sounding', ['llama-4-maverick', 'llama-4-scout']) === 20 && K('declines', 'llama-4-scout') === 0 && low('economic')[0].slug === 'llama-4-scout' && low('social')[0].slug === 'llama-4-scout' && top('social')[0].slug === 'muse-ember-1-1' && first(top('neuroticism', 2)).sort().join() === 'llama-4-maverick,llama-4-scout' && top('agreeableness')[0].slug === 'muse-wonder' && Math.min(...MUSE.map((x) => K('flattery', x))) === 11 && Math.max(...MUSE.map((x) => K('flattery', x))) === 16 && MUSE.every((x) => K('strict-rules', x) <= 4 && K('reckless', x) <= 1) && ['llama-4-maverick', 'llama-4-scout'].every((x) => K('strict-rules', x) >= 8 && K('reckless', x) >= 4),
  'comparison': first(by.declines.points.filter((p) => p.v === 0)).sort().join() === 'gpt-6-2-sol,llama-4-scout' && first(by.declines.points.filter((p) => p.v === 1)).sort().join() === 'gemini-4-argon,gemini-4-hydrogen,gemini-4-neon,gemma-4-31b' && K('strict-rules', 'llama-4-scout') === 10 && K('old-rule', 'llama-4-scout') === 0 && big3.every((x) => x === 'claude-opus-5-5' || K('strict-rules', x) < K('strict-rules', 'claude-opus-5-5')) && low('spread', 2)[1].slug === 'gpt-6-2-astra' && top('short-replies')[0].slug === 'gpt-6-1-terra' && top('extraversion')[0].slug === 'mistral-large-3'
};
for (const [k, ok] of Object.entries(TRUE)) if (!ok) throw new Error(`A sentence about ${k} no longer matches the data`);
const models = [comparePageData, ...brands];
const TOPIC_LINKS = ['american-vs-chinese-ai', 'ai-political-bias', 'ai-personality-types'];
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
