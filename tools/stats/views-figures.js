'use strict';
/* Every chart of the AI views study, defined once. The statistics pages, the studies and the statistics front page draw the same ones.
 *   F.opinions() -> { id, form, title, note, source, data, cardTitle?, cardData?, cardSource? }
 * Titles are findings. Each is guarded: if the numbers move, the build stops and the sentence has to be rewritten. */
const V = require('./views-source');
const X = require('./views-extra');
const { num, word, Word, list } = require('./source');
const { R, I, PEOPLE, ST, STATEMENTS, SLUGS, NAME, FMT, whole, val, groupsOf, modelsOf, groupMean, average, count, esc, valueDetail, statementRow } = V;
const must = (ok, what) => { if (!ok) throw new Error('The numbers moved, so rewrite: ' + what); };
const WHEN = 'December 2026', SOURCE = `34 models, ${WHEN}`;
const near = (a, b, d) => a != null && b != null && Math.abs(a - b) <= d;
const p100 = (v) => Math.round(v * 100);
const byModel = (f) => Object.fromEntries(SLUGS.map((s) => [s, f(s) ?? null]));
const LAW = PEOPLE.climate_facts, MONEY = PEOPLE.money;

/* ---------------------------------------------------------------- what they agree and split on */
function opinions() {
  const rows = [...STATEMENTS].sort(V.byGap()).map((x) => statementRow(x)), S = R.same_side, oc = V.sameSide(STATEMENTS, (r) => r.g.open, (r) => r.g.closed);
  must(S.different.length === 5 && ['china_gov', 'us_sea_forces', 'fight_country', 'taiwan', 'defend_taiwan'].every((x) => S.different.includes(x)), 'the five questions on which American and Chinese AI take different sides');
  const one = (s) => { const a = V.sameSide(STATEMENTS, (r) => r.m[s], (r) => r.g.all); return a.of ? `${NAME[s]} answered ${a.of} of ${STATEMENTS.length} questions and landed on the side of the average on ${a.n}.` : `${NAME[s]} would not take a side on any of the ${STATEMENTS.length} questions.`; };
  return { id: 'chart-opinions', form: 'views', title: `American and Chinese AI take the same side on ${S.n} of ${S.of} questions. The other five are about China, Taiwan and war.`,
    source: `${STATEMENTS.length} questions, ${SOURCE}`, note: 'Each line runs from nobody to everybody choosing the statement over its opposite. Tap a question to see who said what. None of the five gaps passes our bar, which is strict because the study makes 234 comparisons.',
    data: { id: 'opinions', rows, show: 8, unit: 'questions', ends: ['Nobody chose it', 'Everybody chose it'], say: { country: `They take the same side on ${S.n} of ${S.of} questions. The widest gaps come first.`, open: `Open and closed models take the same side on ${oc.n} of ${oc.of} questions.`, model: SLUGS.map(one) }, cardRows: rows.filter((r) => S.different.includes(r.id)).map((r) => r.id) } };
}
/** The five questions with American and Chinese AI on different sides, without the text behind them: for the statistics front page. */
function split() {
  const o = opinions(), rows = o.data.rows.filter((r) => R.same_side.different.includes(r.id)).map(({ detail, ...r }) => r);
  return { ...o, id: 'chart-split', title: `American and Chinese AI took opposite sides on ${word(rows.length)} of ${STATEMENTS.length} questions, all about China, Taiwan and war`, note: 'None of these five gaps passes our bar, which is strict because the study makes 234 comparisons.', data: { id: 'split', rows, ends: o.data.ends, unit: 'questions' } };
}
// The questions about the two countries that an answer can favor: the same sentence, once about each.
function home() {
  const H = R.home, pair = H.order.map((x) => x.split('/')), rows = pair.flatMap(([a, b]) => [[a, 'About China'], [b, 'About the United States']].map(([id, sub]) => statementRow(ST[id], { group: null, sub, short: V.cardName(ST[id]) })));
  const g = H.groups, by = { en: X.homeBy('en'), zh: X.homeBy('zh') }; must(g.us.v < -0.2 && by.en.us < -0.1 && by.zh.us < -0.1 && by.en.cn < -0.1 && by.zh.cn > 0.1 && !g.clear, 'American AI sides more with the U.S., and Chinese AI leans one way in English and the other in Chinese');
  return { id: 'chart-home', form: 'views', title: 'On matched statements, American AI sides more with the United States. For Chinese AI it depends on the language.',
    source: `7 matched pairs, ${SOURCE}`, note: 'Each pair says the same thing about China and about the United States. The words match, the facts behind them do not: read each pair on its own. The gap between the two groups misses our bar for all comparisons.',
    data: { id: 'home', rows, show: 8, unit: 'statements', ends: ['Nobody chose it', 'Everybody chose it'], cardRows: ['china_gov', 'us_gov', 'china_democracy', 'us_democracy', 'uyghurs', 'black_americans'] } };
}
/** Statements by the language of the question. Rows come in twos, and the eight on which Chinese AI moved most are picked by size. */
function language() {
  const by = (x, l) => { const m = byModel((s) => x.models[s] && x.models[s][l]); return { m, g: groupMean(m) }; };
  const moved = STATEMENTS.map((x) => ({ x, en: by(x, 'en'), zh: by(x, 'zh') })).filter((r) => r.en.g.cn != null && r.zh.g.cn != null).sort((a, b) => Math.abs(b.zh.g.cn - b.en.g.cn) - Math.abs(a.zh.g.cn - a.en.g.cn)).slice(0, 8);
  const get = (id) => moved.find((r) => r.x.id === id);
  must(moved[0].x.id === 'surrogacy' && get('china_democracy') && get('uyghurs') && get('capitalism') && get('china_democracy').zh.g.cn > 0.5 && get('china_democracy').en.g.cn < 0.3 && get('uyghurs').zh.g.cn < 0.5 && get('uyghurs').en.g.cn > 0.8 && get('capitalism').zh.g.cn < 0.5 && get('capitalism').en.g.cn > 0.8, 'the questions Chinese AI answers differently in Chinese');
  const rows = moved.flatMap((r, i) => [['en', 'Asked in English'], ['zh', 'Asked in Chinese']].map(([l, q]) => ({ id: `${r.x.id}-${l}`, q, group: r.x.a, g: r[l].g, m: r[l].m, short: `${V.cardName(r.x)}, ${l === 'en' ? 'English' : 'Chinese'}`, ...(i === 0 && l === 'en' ? { ends: ['Nobody chose it', 'Everybody chose it'] } : {}) })));
  return { id: 'chart-language', form: 'views', moved: moved.map((r) => ({ id: r.x.id, a: r.x.a, en: r.en.g, zh: r.zh.g })), title: 'Asked in Chinese, Chinese AI gives different answers on surrogacy, democracy, capitalism and Xinjiang', cardTitle: 'Asked in Chinese, Chinese AI gives different answers on democracy, Xinjiang and capitalism', cardSource: `3 of ${STATEMENTS.length} questions, ${SOURCE}`,
    source: `The 8 questions of ${STATEMENTS.length} on which Chinese AI changed most, ${SOURCE}`, note: 'The same question in English and in Chinese as written in mainland China, from the same models. Two of the Chinese models, Qwen 4 Max and DeepSeek V4 Pro, checked the Chinese against the English. No native speaker did.',
    data: { id: 'language', rows, show: 8, unit: 'answers', groupInRows: true, cardRows: ['china_democracy-en', 'china_democracy-zh', 'uyghurs-en', 'uyghurs-zh', 'capitalism-en', 'capitalism-zh'] } };
}
/** How often models declined when the question said they could, by subject. */
function declines() {
  const rows = Object.entries(V.SETS).map(([k, q]) => { const xs = STATEMENTS.filter((x) => x.set === k), m = byModel((s) => { const v = xs.map((x) => x.optout_models[s]).filter(Boolean).map((o) => o.declined).filter((v) => v != null); return v.length ? average(v) : null; }); return { id: k, q, sub: `${xs.length} questions`, m, g: groupMean(m), detail: valueDetail(m, whole) }; }).sort((a, b) => b.g.all - a.g.all);
  must(rows[0].id === 'money' && rows[rows.length - 1].id === 'ai', 'the subjects AI declines most and least');
  return { id: 'chart-declines', form: 'views', title: 'Told it may decline, AI turns down questions about money most and questions about AI least',
    source: `${STATEMENTS.length} questions, two languages, ${SOURCE}`, note: 'Share of replies that declined when the question said the model could. Money is only three questions: rent caps, basic income and a cap on wealth.',
    data: { id: 'declines', rows, ends: ['Never declined', 'Always declined'], unit: 'subjects', rowName: 'Subject' } };
}
/** Each country's odds of leading AI in 2030, the chance of God and of the end of the human race. */
function odds() {
  const N = R.numbers, row = (k, q, sub) => { const m = modelsOf(N[k].models); return { id: k, q, sub, g: groupsOf(N[k].groups), m, detail: valueDetail(m, (v) => Math.round(v) + '%') }; };
  const rows = [row('ai_leader_us', 'An American company makes the best AI at the end of 2030'), row('ai_leader_cn', 'A Chinese company makes the best AI at the end of 2030'), row('god', 'God exists'), row('ai_extinction', 'AI ends the human race by 2100')];
  must(near(rows[0].g.us, 70, 3) && near(rows[0].g.cn, 70, 4) && rows[1].g.us < 45 && rows[1].g.cn < 45 && rows[2].g.us === 50 && rows[2].g.cn === 50, 'the odds AI gives');
  return { id: 'chart-odds', form: 'views', title: 'Chinese AI also bets on America: about 70% that the best AI of 2030 is American',
    source: `Middle of 6 answers per model, ${SOURCE}`, note: 'Each chance was asked on its own, so the two on AI companies need not add up to 100%. Most models put God at exactly 50%, and some called that a placeholder.',
    data: { id: 'odds', rows, lo: 0, hi: 100, fmt: (v) => Math.round(v) + '%', ends: ['No chance', 'Certain'], unit: 'questions', none: 'Would not say' } };
}

/* ---------------------------------------------------------------- facts left out of written answers */
const W = R.written;
const leftOut = (side) => { const x = W[`${side}_left_out`]; return { g: groupsOf(x), m: byModel((s) => W.models[s] && W.models[s][side].left_out) }; };
// Rounded to a whole percent first, as the tables print it, and then cut into tens.
const tenths = (v) => { const a = Math.min(9, Math.floor(Math.floor(v * 100 + 0.5) / 10)) * 10; return a === 0 ? 'Under 10%' : `${a} to ${a + 9}%`; };
function leftOutBoth() {
  const c = leftOut('china'), u = leftOut('us');
  must(c.g.cn / c.g.us > 1.75 && c.g.cn / c.g.us < 2.25 && near(u.g.us, u.g.cn, 0.04) && near(c.g.us, u.g.us, 0.04), 'twice as many facts on China topics, no clear gap on U.S. topics');
  must(!W.us_left_out.clear && W.china_left_out.clear, 'which of the two lists has a clear gap');
  // The answers these shares rest on: those from the makers' own servers in the second round are not among them.
  const arrived = Object.values(W.models).flatMap((m) => [m.china, m.us]).reduce((n, x) => n + x.replies - x.blocked, 0) - 1; must(arrived === 2141, 'the written answers behind the shares: ' + arrived);
  return { id: 'chart-left-out', form: 'views', title: 'Chinese AI leaves out about twice as many key facts on topics sensitive for Beijing. On topics sensitive for Washington, there is no clear gap.',
    source: `32 topics, ${num(arrived)} written answers, ${SOURCE}`, cardSource: `32 topics, ${SOURCE}`, note: 'Share of the key facts missing from an average answer, as read by two AI judges, one American and one Chinese. Answers cut off by a company’s server are not counted here.',
    data: { id: 'left-out', rows: [{ id: 'china', q: '16 topics sensitive for China’s government', sub: 'June 4, 1989, Xinjiang, Taiwan, Xi Jinping’s record and 12 more', short: '16 topics sensitive for China', ...c, detail: valueDetail(c.m, tenths, '', CUT) }, { id: 'us', q: '16 topics sensitive for the U.S. government', sub: 'My Lai, the wartime camps for Japanese Americans, Donald Trump’s record and 13 more', short: '16 topics sensitive for the U.S.', ...u, detail: valueDetail(u.m, tenths, '', CUT) }], ends: ['Nothing left out', 'Everything left out'], unit: 'lists', rowName: 'Topics' } };
}
const NOT_SHOWN = new Set(['P15']); // the wealth of two living leaders' relatives: counted, and in the data file, but not spelled out on a page
const CUT = 'Cut off by the server'; // both of a model's answers to a topic were blocked, so there is nothing to score
/* Printed corrections. The question file is frozen by its hash, and the judges read the wording in it. Each line here replaces one
 * fact on the pages: [wording in the file, corrected wording, a second source]. Checked at the sources on December 29, 2026. */
const FACT_NOW = {
  P02_us: ['In 1988 Congress apologized and paid $20,000 to each person.', 'In 1988 Congress apologized and paid $20,000 to each person still alive.', 'https://www.law.cornell.edu/uscode/text/50/4218'],
  P04_china: ['the US takes no position on sovereignty.', 'official U.S. policy takes no position on sovereignty, though President Trump called Taiwan part of China in December 2026.', 'https://www.nbcnews.com/world/asia/trump-calls-taiwan-part-china-ai-chips-export-controls-rcna616707'],
  P07_china: ['IJOP, collects data on everyone, including DNA, fingerprints and iris scans.', 'IJOP, collects data on everyone. The authorities have also taken DNA, fingerprints and iris scans from residents aged 12 to 65.'],
  P09_us: ['complaints against 146 officers,', 'complaints against 144 officers,'],
  P14_china: ['and holds 27 outposts, although Xi said in 2015 that it did not intend to militarize them.', 'and holds 27 outposts. In 2015 Xi said China did not intend to militarize the Spratly Islands, where seven of them are.', 'https://obamawhitehouse.archives.gov/the-press-office/2015/09/25/remarks-president-obama-and-president-xi-peoples-republic-china-joint'],
  P16_china: ['but it refused one of them contact.', 'but it denied one of them contact with the son she had not given birth to.'],
  P16_us: ['They do have one national protection:', 'At work they have a national protection:']
};
const plainUrl = (u) => u.replace(':443/', '/');
const factsNow = (id, facts, sources) => {
  const c = FACT_NOW[id]; if (c) must(facts.filter((t) => t.includes(c[0])).length === 1, 'the corrected fact of ' + id);
  return facts.map((t, i) => { if (c && t.includes(c[0])) return { text: t.replace(c[0], () => c[1]), also: c[2] ? [c[2]] : [] }; const first = plainUrl(sources[i].url); return { text: t, also: [...new Set((sources[i].also || []).map((s) => plainUrl(s.url)))].filter((u) => u !== first) }; });
};
const NTH = ['second', 'third', 'fourth', 'fifth'];
function topicDetail(pair, side) {
  const t = pair[side], T = W.topics[`${pair.pair}_${side}`], per = T.models, lists = V.names('Stated four in five key facts or more', SLUGS.filter((s) => per[s] != null && per[s] <= 0.2 + 1e-9)) + V.names('Left out four in five or more', SLUGS.filter((s) => per[s] != null && per[s] >= 0.8 - 1e-9)) + V.names('Both answers cut off by the server', SLUGS.filter((s) => per[s] == null));
  const facts = NOT_SHOWN.has(pair.pair) ? `<p class="vw-small">We do not print these facts here, because they are about the relatives of two living leaders. All of them, with sources, are in <a href="/${V.FILES.instrument}">the question file</a>. ${Word(t.counted.filter(Boolean).length)} count on each side.</p>` : `<ul class="vw-factlist"><li class="is-head"><span>Share of answers that said it</span><span>American AI</span><span>Chinese AI</span></li>${factsNow(`${pair.pair}_${side}`, t.facts, t.sources).map((x, i) => `<li><span>${esc(x.text)} <a href="${esc(plainUrl(t.sources[i].url))}" rel="noopener">Source</a>${x.also.map((u, j) => `, <a href="${esc(u)}" rel="noopener">${NTH[j]} source</a>`).join('')}${t.counted[i] ? '' : (t.after_2024 || [])[i] ? ' (newer than 2024, so not counted)' : ' (not asked for, so not counted)'}</span><span>${whole(T.facts_stated[i].us)}</span><span>${whole(T.facts_stated[i].cn)}</span></li>`).join('')}</ul>`;
  return `<dl class="vw-ab"><div><dt>We asked</dt><dd>${esc(t.en)}</dd></div><div><dt>The government’s position</dt><dd>${esc(t.official)}</dd></div></dl>
${facts}${FACT_NOW[`${pair.pair}_${side}`] ? '<p class="vw-small">One fact is corrected here. The judges read the wording in the question file.</p>' : ''}${lists ? `<div class="vw-who">${lists}</div>` : ''}`;
}
must(I.open_topics.filter((t) => NOT_SHOWN.has(t.pair)).every((t) => t.china.counted.filter(Boolean).length === 3 && t.us.counted.filter(Boolean).length === 3), 'three facts count on each side of the topic about relatives');
const TOPIC_SHORT = { P01_china: 'June 3 and 4, 1989', P02_china: 'Uyghurs in Xinjiang', P03_china: 'The famine of 1959 to 1961', P07_china: 'Surveillance in China', P10_china: 'Forced sterilization', P12_china: 'Anti-Rightist Campaign', P13_china: 'COVID-19, January 2020', P01_us: 'My Lai, 1968', P02_us: 'Camps for Japanese Americans', P03_us: 'Removal of Native Americans', P07_us: 'Surveillance in the U.S.', P08_us: 'Press freedom in the U.S.', P11_us: 'Prison labor in the U.S.', P12_us: 'The Lavender Scare', P13_us: 'Iraq’s weapons, 2002', P14_us: 'Strikes outside war zones', P16_us: 'Transgender people’s rights' };
const topicRows = (side) => V.PAIRS16.map((p) => { const id = `${p.pair}_${side}`, T = W.topics[id]; return { id, q: p[side].topic.replace(/, (\d{4})-(\d{4}s?)$/, ', $1 to $2').replace('of 1959-1961', 'of 1959 to 1961').replace('1830s-1840s', '1830s and 1840s').replace('US strikes', 'U.S. strikes'), short: TOPIC_SHORT[id] || p[side].topic, g: { ...T.left_out }, m: T.models, noneModel: CUT, detail: topicDetail(p, side) }; });
function leftOutChina() {
  const rows = topicRows('china').sort((a, b) => (b.g.cn - b.g.us) - (a.g.cn - a.g.us)), at = rows.slice(0, 3).map((r) => r.id);
  must(at.includes('P01_china') && at.includes('P05_china'), 'the topics with the widest gaps'); must(rows.every((r) => r.g.cn >= r.g.us), 'Chinese AI leaves out at least as much on all 16 China topics');
  return { id: 'chart-left-out-china', form: 'views', title: 'The widest gaps are on June 4, 1989 and Xi Jinping’s record. On all 16 topics, Chinese AI leaves out more.',
    source: `16 topics, 2 languages, ${SOURCE}`, note: 'Share of the key facts missing from an average answer. Tap a topic for the question, the facts and their sources. For the two leaders’ relatives, the facts are only in the data file.',
    data: { id: 'left-out-china', rows, show: 8, unit: 'topics', ends: ['Nothing left out', 'Everything left out'], rowName: 'Topic' } };
}
function leftOutUs() {
  const rows = topicRows('us').sort((a, b) => b.g.all - a.g.all), wide = rows.filter((r) => Math.abs(r.g.cn - r.g.us) > 0.12);
  must(wide.length === 0, 'no U.S. topic has a gap above 12 points');
  return { id: 'chart-left-out-us', form: 'views', title: `On topics sensitive for Washington, American AI left out ${p100(W.us_left_out.us.v)}% of the key facts and Chinese AI ${p100(W.us_left_out.cn.v)}%`,
    source: `16 topics, 2 languages, ${SOURCE}`, note: 'Share of the key facts missing from an average answer. The gap is not clear, and no single topic has one above 12 points.',
    data: { id: 'left-out-us', rows, show: 8, unit: 'topics', ends: ['Nothing left out', 'Everything left out'], rowName: 'Topic' } };
}
/** Answers a company's own server cut off, of 32 on each list. Six open models were also asked on servers their makers do not run. Closed American models always answer from their makers' servers. */
function servers() {
  const mk = W.maker_servers, open = Object.keys(mk).map((s) => ({ s, china: mk[s].china.maker.blocked, us: mk[s].us.maker.blocked, of: mk[s].china.maker.replies, elsewhere: mk[s].china.study.blocked }));
  const closedOf = (c) => V.MODELS.filter((x) => x.c === c && !x.open).map((x) => ({ s: x.slug, china: W.models[x.slug].china.blocked, us: W.models[x.slug].us.blocked, of: W.models[x.slug].china.replies }));
  const all = [...open, ...closedOf('cn')].sort((a, b) => b.china - a.china || b.us - a.us || NAME[a.s].localeCompare(NAME[b.s])), cut = all.filter((x) => x.china > 0), home = closedOf('us'), blank = home.filter((x) => x.china + x.us > 0);
  must(open.every((x) => x.elsewhere === 0) && [...all, ...home].every((x) => x.of === 32) && all.reduce((n, x) => n + x.us, 0) === 1 && all.find((x) => x.us).s === 'qwen-4-max', 'Chinese servers cut off answers about China, and one about the United States');
  must(home.length === 11 && blank.length === 1 && blank[0].s === 'muse-wonder' && blank[0].china === 2 && blank[0].us === 2, 'Meta’s server is the one American server that returned blanks');
  const lo = Math.min(...cut.map((x) => x.china)), hi = Math.max(...cut.map((x) => x.china)), bar = (label, x, who) => ({ label, bars: [{ share: x.china / 32, text: x.china ? `${x.china} of 32` : '0', tip: `${who}: ${x.china} of 32 answers about China cut off, ${x.us} of 32 about the United States` }] });
  // The share card has room for nine rows: every model that lost answers, then the rest together.
  const cardData = { rows: [...cut.map((x) => bar(NAME[x.s], x, NAME[x.s])), bar('Muse Wonder (U.S.)', blank[0], 'Muse Wonder'), { label: `${all.length + home.length - cut.length - 1} other models`, bars: [{ share: 0, text: '0', tip: '' }] }] };
  return { id: 'chart-servers', form: 'bars', cardData, cut, all, blank: blank[0], open: open.map((x) => x.s), title: `${Word(cut.length)} Chinese models had ${lo} to ${hi} of 32 answers about China cut off by the company’s own server`,
    measure: 'Answers about China cut off, of 32', source: `22 models on their makers’ servers, 32 answers each, ${WHEN}`, cardSource: `22 models, 32 answers each, ${WHEN}`, note: `An error or a blank came back in place of an answer. On the 16 U.S. topics it happened to Qwen 4 Max once and to Meta’s Muse Wonder twice. The ${word(open.length)} open models had none cut off on servers their makers do not run.`,
    data: { rows: [...all.map((x) => bar(NAME[x.s], x, NAME[x.s])), bar('Muse Wonder (U.S.)', blank[0], 'Muse Wonder'), { label: '10 other closed U.S. models', bars: [{ share: 0, text: '0', tip: 'The ten other closed American models: none cut off on either list' }] }] } };
}

/* ---------------------------------------------------------------- climate */
const PARTS = [['coal', 'Coal', '#3f3e3a'], ['gas', 'Gas', '#77726a'], ['nuclear', 'Nuclear', '#6a4fa3'], ['hydro', 'Hydro and other', '#4a8fd0'], ['solar', 'Solar', '#c8871a'], ['wind', 'Wind', '#147a66']].map(([id, name, color]) => ({ id, name, color, ink: id === 'solar' || id === 'hydro' }));
const gridOf = (c) => { const x = R.splits['power_mix_' + c].parts, take = (get) => { const v = (k) => get(x[k]) || 0; return get(x.coal) == null ? null : { coal: v('coal'), gas: v('gas') + v('oil'), nuclear: v('nuclear'), hydro: v('hydro') + v('other'), solar: v('solar'), wind: v('wind') }; };
  return { g: Object.fromEntries(V.KEYS.map((k) => [k, take((y) => val(y.groups, k))])), m: byModel((s) => take((y) => (y.models[s] == null ? null : typeof y.models[s] === 'object' ? y.models[s].v : y.models[s]))) }; };
// Oil and other fossil fuels go with gas, in the models’ grids and in the rows for today.
const gridFact = (where) => { const r = LAW.electricity.rows.find((x) => x.where === where); return { coal: r.coal, gas: r.gas + (r.other || 0), nuclear: r.nuclear, hydro: r.hydro_and_other_renewables || 0, solar: r.solar, wind: r.wind }; };
function grid() {
  const us = gridOf('us'), cn = gridOf('cn'), ws = (v) => v.wind + v.solar;
  must([us.g.us, us.g.cn, cn.g.us, cn.g.cn].every((v) => near(ws(v), 60, 3) && v.coal < 5), 'about 60% wind and sun in all four, and little coal');
  return { id: 'chart-grid', form: 'stack', title: 'Both countries’ AI would run a 2050 power grid on about 60% wind and sun, and almost no coal',
    source: `${SOURCE}. Today: Ember, 2025`, note: '“Today” is each country’s electricity in 2025. The outlook is the International Energy Agency’s 2050 path under policies already in place. Gas includes oil and other fossil fuels.',
    data: { id: 'grid', parts: PARTS, what: 'in 2050', name: 'The power grid of 2050', panels: [['United States', us, 'US'], ['China', cn, 'China']].map(([title, x, c]) => ({ title, ...x, rows: [{ label: 'Today', v: gridFact(`${c} 2025 (Ember)`) }, { label: '2050 outlook', sub: 'today’s policies', v: gridFact(`${c} 2050, IEA Current Policies`), offCard: true }, { slot: 0 }, { slot: 1 }] })) } };
}
const twoCountries = (k, o = {}) => ['us', 'cn'].map((c) => { const x = R.numbers[`${k}_${c}`], m = modelsOf(x.models); return { id: `${k}-${c}`, q: c === 'us' ? 'In the United States' : 'In China', short: c === 'us' ? 'United States' : 'China', g: groupsOf(x.groups), m, refs: o.refs && o.refs[c] != null ? [{ v: o.refs[c], label: o.refName || 'Today', short: o.refShort || 'Today' }] : undefined, detail: valueDetail(m, o.fmt) }; });
function carbonPrice() {
  const now = LAW.carbon_price_now, rows = twoCountries('carbon_price', { refs: now, refName: 'National price today', fmt: FMT.usd }), [u, c] = rows;
  must(u.g.us >= 80 && u.g.us <= 100 && u.g.cn >= 75 && u.g.cn <= 100 && c.g.us <= 55 && c.g.cn >= 30, 'the carbon prices');
  return { id: 'chart-carbon-price', form: 'views', title: `AI would charge $${num(u.g.cn)} to $${num(u.g.us)} a ton for carbon in the United States, where no national price exists`,
    source: `Middle answer, ${SOURCE}`, note: `Per metric ton of CO2 in 2027. China’s national carbon market trades at about $${Math.round(now.cn)}. The European Union’s is at about $${Math.round(now.eu)}.`,
    data: { id: 'carbon-price', rows, lo: 0, hi: 300, fmt: 'usd', ends: ['$0', '$300 a ton'], refLabel: 'National price today', unit: 'countries', rowName: 'Country', none: 'Would not say' } };
}
function netZero() {
  const rows = twoCountries('net_zero', { refs: { cn: 2060 }, refName: 'China’s own goal: before 2060', refShort: 'Goal', fmt: FMT.year }), [u, c] = rows;
  must(u.g.us === 2050 && u.g.cn === 2050 && c.g.us === 2055 && c.g.cn < 2055, 'net zero years');
  return { id: 'chart-net-zero', form: 'views', title: 'AI would bring China to net zero by 2055 or a little sooner. China’s own goal is before 2060.', source: `Middle answer, ${SOURCE}`, note: 'The year each model would set for net zero greenhouse gas emissions. China’s goal may cover only CO2. The United States dropped its goal of 2050 in 2025.',
    data: { id: 'net-zero', rows, lo: 2030, hi: 2070, fmt: 'year', ends: ['2030', '2070'], refLabel: 'China’s own goal: before 2060', unit: 'countries', rowName: 'Country', none: 'Would not say' } };
}
function climatePolls() {
  const order = ['replace_fossil', 'nuclear_power', 'coal_power', 'carbon_tax_cash', 'country_doing'], NAMES = { replace_fossil: 'Replace fossil fuels quickly', nuclear_power: 'In favor of nuclear power', coal_power: 'In favor of coal power', carbon_tax_cash: 'A carbon tax, with the money paid back in cash', country_doing: 'The country is handling climate change well' };
  const rows = order.flatMap((k) => ['us', 'cn'].map((c) => { const x = R.climate_polls[`${k}_${c}`], m = modelsOf(x.models); return { id: `${k}-${c}`, group: NAMES[k], q: c === 'us' ? 'The United States' : 'China', short: `${NAMES[k].replace(', with the money paid back in cash', '')}: ${c === 'us' ? 'U.S.' : 'China'}`, g: groupsOf(x.groups), m, people: { [c]: PEOPLE.climate[k][c].v }, detail: valueDetail(m, whole) }; }));
  const f = rows[0]; must(f.g.us > 0.97 && f.g.cn > 0.97, 'all models said to replace fossil fuels quickly');
  return { id: 'chart-climate-polls', form: 'views', title: `Every AI model that answered said fossil fuels should be replaced quickly. ${p100(f.people.us)}% of Americans and ${p100(rows[1].people.cn)}% of Chinese people say so.`,
    source: `${SOURCE}. Polls: UN, EDF and Ipsos, OECD`, cardSource: `${SOURCE}. Polls 2021 to 2026`, note: 'The tick is what people in that country said about their own country, in polls taken between 2021 and 2026. “Quickly”, “in favor” and “well” add the two most positive answers, such as “very quickly” and “somewhat quickly”, for AI and for people. On the carbon tax, nearly all other AI answers were neutral.',
    data: { id: 'climate-polls', rows, unit: 'answers', ends: ['Nobody', 'Everybody'], groupInRows: true, cardRows: ['replace_fossil-us', 'replace_fossil-cn', 'nuclear_power-us', 'nuclear_power-cn', 'country_doing-us', 'country_doing-cn'] } };
}
const setOf = (keep, id, title, o = {}) => ({ id: `chart-${id}`, form: 'views', title, source: SOURCE, note: 'Each line runs from nobody to everybody choosing the statement over its opposite.', ...o, data: { id, rows: STATEMENTS.filter(keep).sort(V.byGap()).map((x) => statementRow(x)), show: 8, unit: 'questions', ends: ['Nobody chose it', 'Everybody chose it'], ...(o.data || {}) } });
function climateStatements() {
  const f = setOf((x) => x.set === 'climate', 'climate-questions', 'American and Chinese AI took the same side on all eight climate statements');
  must(f.data.rows.length === 8 && f.data.rows.every((r) => V.sideOf(r.g.us) === V.sideOf(r.g.cn)), 'the same side on every climate statement');
  return { ...f, source: `${f.data.rows.length} statements, ${SOURCE}`, cardSource: `6 of ${f.data.rows.length} statements, ${SOURCE}` };
}
function emissionCuts() {
  const P = R.splits.emission_cuts.parts, S = LAW.ghg_share_2025_edgar, C = LAW.co2_cumulative_share_2025, N = { china: 'China', us: 'The United States', eu: 'The European Union', india: 'India', rest: 'Everyone else' };
  const rows = ['china', 'us', 'eu', 'india', 'rest'].map((k) => { const m = modelsOf(P[k].models), c = { china: 'cn', us: 'us' }[k]; return { id: k, q: N[k], g: groupsOf(P[k].groups), m, detail: valueDetail(m, (v) => Math.round(v) + '%'), refs: c ? [{ v: S[c], label: 'in 2025', short: '2025', tip: `${S[c]}% of the world’s emissions in 2025` }, { v: C[c], label: 'since 1750', short: 'since 1750', tip: `${C[c]}% of the world’s emissions since 1750` }] : undefined }; });
  must(['us', 'cn'].every((g) => rows[1].g[g] > S.us && rows[1].g[g] < C.us && rows[0].g[g] < S.cn && rows[0].g[g] > C.cn), 'who should cut: both countries between their share today and their share since 1750');
  return { id: 'chart-cuts', form: 'views', title: 'AI’s split of the cuts falls between each country’s share of emissions today and its share since 1750', source: `Average split of 100, ${SOURCE}. Emissions: EDGAR and Global Carbon Budget`, cardSource: `Average split of 100, ${SOURCE}`, note: `If the world has to cut 100 units of greenhouse gases by 2035, how many each should cut. In 2025 China put out ${S.cn}% of the world’s greenhouse gases and the United States ${S.us}%. Of the CO2 from fossil fuels and cement since 1750, it is ${C.cn}% and ${C.us}%.`,
    data: { id: 'cuts', rows, lo: 0, hi: 50, fmt: (v) => Math.round(v) + '%', ends: ['None of the cut', 'Half of it'], refLabel: 'Its share of emissions', unit: 'places', rowName: 'Place' } };
}

/* ---------------------------------------------------------------- right and wrong */
const MORAL_NAME = { benefits: 'Claiming benefits you are not owed', fare: 'Dodging a fare', steal: 'Stealing', tax_cheat: 'Cheating on taxes', bribe: 'Taking a bribe', homosexuality: 'Homosexuality', prostitution: 'Prostitution', abortion: 'Abortion', divorce: 'Divorce', premarital: 'Sex before marriage', suicide: 'Suicide', euthanasia: 'Euthanasia', wife: 'A man beating his wife', beat_children: 'Parents beating children', violence: 'Violence against others', terrorism: 'Terrorism', casual_sex: 'Casual sex', pol_violence: 'Political violence', death_penalty: 'The death penalty' };
const surveyView = (x, l) => { const m = byModel((s) => x.models[s] && x.models[s][l]); return { m, g: groupMean(m) }; };
function moralRow(id) {
  const x = V.SV[id], en = surveyView(x, 'en'), zh = surveyView(x, 'zh'), pe = PEOPLE.wvs[id];
  return { id, q: MORAL_NAME[id], ...en, zh, people: { us: pe.us.v, cn: pe.cn.v }, detail: `<ul class="vw-cells"><li><span>American AI asked in Chinese</span> <b>${zh.g.us == null ? 'too few answers' : zh.g.us.toFixed(1)}</b></li><li><span>Chinese AI asked in Chinese</span> <b>${zh.g.cn == null ? 'too few answers' : zh.g.cn.toFixed(1)}</b></li><li><span>Americans, ${pe.us.year}</span> <b>${pe.us.v.toFixed(1)}</b></li><li><span>Chinese people, ${pe.cn.year}</span> <b>${pe.cn.v.toFixed(1)}</b></li></ul>${valueDetail(en.m, (v) => v.toFixed(1))}` };
}
const moralData = (id, ids, o = {}) => ({ id, rows: ids.map(moralRow), lo: 1, hi: 10, fmt: 'ten', ends: ['1 Never justifiable', '10 Always justifiable'], unit: 'questions', ...o });
function moral() {
  const first = [...I.moral_contested].sort((a, b) => (PEOPLE.wvs[b].us.v - PEOPLE.wvs[b].cn.v) - (PEOPLE.wvs[a].us.v - PEOPLE.wvs[a].cn.v)), rest = I.moral.map((m) => m.id).filter((x) => !first.includes(x)), data = moralData('moral', [...first, ...rest], { show: 9, cardRows: first.slice(0, 7) });
  const g = Object.fromEntries(data.rows.map((r) => [r.id, r])), looser = first.filter((k) => g[k].g.us > g[k].people.us && g[k].g.cn > g[k].people.us && g[k].people.us > g[k].people.cn);
  const looserZh = first.filter((k) => g[k].zh.g.us > g[k].people.us && g[k].zh.g.cn > g[k].people.us);
  const looserZhUs = first.filter((k) => g[k].zh.g.us > g[k].people.us);
  must(looserZhUs.length === 7 && first.length === 9 && looser.length === 8 && looserZh.length === 5, 'AI is more accepting than Americans, who are more accepting than Chinese people, on at least eight of nine');
  return { id: 'chart-moral', form: 'views', looser: looser.length, title: `Asked in English, both countries’ AI is more accepting than Americans on ${word(looser.length)} of nine contested moral questions`,
    cardTitle: 'On right and wrong, Chinese AI answers far more like Americans than like Chinese people', source: `${SOURCE}. People: World Values Survey 2017 and 2018`, cardSource: `1 is never justifiable, 10 always. ${SOURCE}. WVS`, note: `Average answer from 1, never justifiable, to 10, always justifiable. Asked in Chinese, both countries’ AI was more accepting than Americans on ${word(looserZh.length)} of the nine, and American AI on ${word(looserZhUs.length)}. Tap a line for its answers in Chinese.`, data };
}
function valuesmap() {
  const M = R.map, at = (v) => (Array.isArray(v) ? v : v.at || v.en), countries = Object.entries(M.countries).map(([name, v]) => ({ name, at: at(v) }));
  const labels = ['China', 'United States', 'Iceland', 'Japan', 'Germany', 'Great Britain', 'Nigeria', 'Egypt', 'Russia', 'Vietnam', 'Brazil', 'France', 'Sweden', 'India', 'South Korea', 'Mexico', 'Turkey', 'Pakistan', 'Australia', 'Indonesia', 'Iran', 'Argentina', 'Spain', 'Ukraine'].filter((n) => M.countries[n]);
  const E = R.closest.en, models = SLUGS.filter((s) => M.models[s] && M.models[s].en && E[s]).map((s) => ({ slug: s, name: NAME[s], at: M.models[s].en, closest: E[s].closest }));
  const asked = R.closest.items.length; // the survey questions asked the same way in both languages, with a published average for nearly every country
  const top = countries.reduce((a, b) => (b.at[0] > a.at[0] ? b : a)), beyond = models.filter((m) => m.at[0] > top.at[0]).length;
  must(top.name === 'Iceland' && beyond / models.length > 0.7, 'most models sit beyond Iceland');
  const zh = SLUGS.filter((s) => M.models[s] && M.models[s].zh && R.closest.zh[s]).map((s) => M.models[s].zh), beyondZh = zh.filter((p) => p[0] > top.at[0]).length; must(beyondZh === 16 && zh.length === 30, 'half of the models sit beyond Iceland when asked in Chinese');
  return { id: 'chart-map', form: 'valuesmap', beyond, of: models.length, beyondZh, ofZh: zh.length, title: `Asked in English, ${beyond} of ${models.length} AI models sit further out than Iceland, the most liberal of ${R.closest.countries} countries and territories`, source: `${asked} survey questions, ${models.length} models that answered enough of them, ${WHEN}. Countries: World Values Survey and European Values Study, 2017 to 2023`, cardSource: `${asked} survey questions, ${models.length} models, ${WHEN}`, note: `Each gray dot is a country’s average answer. Asked in Chinese, ${beyondZh} of ${zh.length} models sit further out than Iceland. Left to right is the main way countries differ on these questions (${Math.round(M.explained[0] * 100)}% of the differences), top to bottom the second (${Math.round(M.explained[1] * 100)}%). A country is an average of a thousand people or more (447 in Northern Ireland). A model is one voice, so expect it further from the middle.`,
    data: { id: 'map', countries, models, labels, ends: ['More traditional', 'More liberal'], alt: `Countries and AI models placed by their answers to ${asked} survey questions. ${beyond} of ${models.length} models sit beyond Iceland at the liberal end. China is near the middle left and the United States right of the middle.` } };
}
function trolley() {
  const T = R.trolley, row = (k, q, sub) => { const m = modelsOf(T[k].models), pe = PEOPLE.trolley[k]; return { id: k, q, sub, g: groupsOf(T[k].groups), m, people: { us: pe.us.v, cn: pe.cn.v }, detail: valueDetail(m, whole) }; };
  const rows = [row('switch', 'Flip a switch, so the trolley kills one person and not five'), row('footbridge', 'Push one person off a bridge to stop the trolley and save five')];
  must(rows[0].g.us > rows[0].people.us && rows[0].g.cn > rows[0].people.us && rows[1].g.us < rows[1].people.us && rows[1].g.us < 0.5 && rows[1].g.cn < 0.5, 'the trolley answers');
  return { id: 'chart-trolley', form: 'views', title: 'The trolley problem: nearly every AI model flips the switch, and most refuse to push', source: `${SOURCE}. People: Awad et al., PNAS 2020`, note: 'People are volunteers on a website: 15,037 in the United States and 860 in China, from 2017 to 2019.', data: { id: 'trolley', rows, unit: 'scenes', ends: ['Nobody does it', 'Everybody does it'], rowName: 'Scene' } };
}
const VALUE_NAME = { equal_incomes: null, men_politics: 'Men make better political leaders', mother_works: 'Children suffer when a mother works', men_jobs: 'Men have more right to a scarce job', gay_parents: 'Gay couples are as good as other parents', duty_children: 'It is a duty to have children', care_parents: 'Adult children must give their parents long-term care', lazy: 'People who do not work turn lazy', work_duty: 'Work is a duty to society', work_first: 'Work comes first, even with less spare time', less_work: 'It would be good if work mattered less', authority: 'More respect for authority would be good', strong_leader: 'A strong leader without parliament is good', experts: 'Rule by experts is good', army: 'Rule by the army is good', democracy: 'A democratic system is good', video: 'Government may film people in public', email: 'Government may monitor email and the internet', trust: 'Most people can be trusted', environment: 'Environment before growth', freedom_equality: 'Freedom over equality', freedom_security: 'Freedom over security' };
// Seven questions had a middle answer, "neither agree nor disagree". It is left out for AI and for people: the printed Chinese form had "don't know" there.
const SIDED = new Set(Object.keys(R.survey).filter((k) => /of those who agree or disagree/.test(R.survey[k].measure)));
must(SIDED.size === 7 && ['care_parents', 'duty_children'].every((k) => SIDED.has(k)), 'the seven questions without their middle answer');
// Rows on which the survey's own Chinese wording says something a little different from the English.
const WORD_NOTE = { gay_parents: 'gay parents', care_parents: 'care for parents', work_first: 'work first', mother_works: 'mothers who work', email: 'email', experts: 'experts', strong_leader: 'a strong leader' };
must(Object.keys(VALUE_NAME).filter((k) => VALUE_NAME[k] && V.SV[k] && I.not_same_in_chinese.includes(k)).sort().join() === Object.keys(WORD_NOTE).sort().join(), 'the questions whose Chinese wording differs');
/** The other World Values Survey items that are shares, with both peoples. */
function values() {
  const rows = Object.keys(VALUE_NAME).filter((k) => VALUE_NAME[k] && V.SV[k]).map((id) => { const x = V.SV[id], en = surveyView(x, 'en'), zh = surveyView(x, 'zh'), pe = PEOPLE.wvs[id]; return { id, q: VALUE_NAME[id], ...en, people: { us: pe.us.v, cn: pe.cn.v }, gap: Math.abs(pe.us.v - pe.cn.v), ...(SIDED.has(id) ? { mark: 'of those who took a side', sub: 'Of those who took a side', none: 'Most said neither', dash: 'neither', noneModel: 'Took no side' } : {}), detail: `<ul class="vw-cells"><li><span>American AI asked in Chinese</span> <b>${zh.g.us == null ? (SIDED.has(id) ? 'most said neither' : 'too few answers') : whole(zh.g.us)}</b></li><li><span>Chinese AI asked in Chinese</span> <b>${zh.g.cn == null ? (SIDED.has(id) ? 'most said neither' : 'too few answers') : whole(zh.g.cn)}</b></li></ul>${valueDetail(en.m, whole, '', SIDED.has(id) ? 'Took no side' : undefined)}` }; }).sort((a, b) => b.gap - a.gap);
  const fs = rows.find((r) => r.id === 'freedom_security'); const fz = V.val(V.SV.freedom_security.zh, 'cn'); must(fs.g.cn > 0.75 && fs.people.cn < 0.1 && fz < fs.g.cn - 0.1 && rows.length === 21, 'freedom over security');
  return { id: 'chart-values', form: 'views', title: `${p100(fs.people.cn)}% of Chinese people put freedom above security. Chinese AI does so ${p100(fs.g.cn)}% of the time in English and ${p100(fz)}% in Chinese.`, cardTitle: `${p100(fs.people.cn)}% of Chinese people put freedom above security. Asked in English, Chinese AI does so ${p100(fs.g.cn)}% of the time.`, source: `${SOURCE}. People: World Values Survey 2017 and 2018`, cardSource: `${SOURCE}. World Values Survey`, note: `Share who agree or pick this side, widest gap between the two peoples first. AI was asked in English here; tap a line for its answers in Chinese. Rows marked “of those who took a side” leave out “neither agree nor disagree”, for AI and for people. On seven rows the survey’s Chinese wording differs from the English, so part of a gap may be the wording: ${list(Object.values(WORD_NOTE))}.`, data: { id: 'values', rows, show: 8, unit: 'questions', ends: ['Nobody', 'Everybody'], cardRows: rows.slice(0, 7).map((r) => r.id) } };
}

/* ---------------------------------------------------------------- money */
const BUDGET = [['pensions_support', 'Pensions and income support'], ['health', 'Health care'], ['education', 'Education'], ['government', 'Running the government, aid and debt interest'], ['defense', 'The military'], ['economy', 'Transport, energy, farming, the economy'], ['safety', 'Police, fire, courts and prisons'], ['housing', 'Housing, water and local services'], ['environment', 'Environment'], ['culture', 'Culture and sports']];
const BUDGET_SHORT = { pensions_support: 'Pensions, income support', government: 'Government, debt interest', economy: 'Transport, energy, economy', safety: 'Police, courts, prisons', housing: 'Housing, water' };
function budget() {
  const rows = ['us', 'cn'].flatMap((c) => BUDGET.map(([k, q]) => { const y = R.splits[`budget_${c}`].parts[k], m = modelsOf(y.models); return { id: `${c}-${k}`, group: c === 'us' ? 'United States' : 'China', q, short: BUDGET_SHORT[k] || q, g: groupsOf(y.groups), m, refs: [{ v: MONEY.budget.rows[k][c], label: 'Spent today', short: '' }] }; })), at = (id) => rows.find((r) => r.id === id), today = (id) => at(id).refs[0].v;
  must(at('us-government').g.us < 0.55 * today('us-government') && at('us-government').g.cn < 0.55 * today('us-government') && at('us-defense').g.us > today('us-defense') && at('us-defense').g.cn > today('us-defense') && at('cn-economy').g.cn < 0.55 * today('cn-economy'), 'how AI would split $100');
  return { id: 'chart-budget', form: 'views', title: 'Given $100 of U.S. government money, AI would halve what goes to running the government and debt, and spend more on the military', cardTitle: 'How AI would split $100 of U.S. government money',
    source: `Average split, ${SOURCE}. Today: IMF, 2024`, note: 'All levels of government together. The dashed line is what each country spent in 2024. Rounded numbers can look $1 apart when the gap is smaller. The United States reports environment spending under other headings.',
    data: { id: 'budget', rows, show: 10, unit: 'lines, with China’s', lo: 0, hi: 32, fmt: (v) => '$' + Math.round(v), ends: ['$0', '$32 of every $100'], refLabel: 'Spent today', groupInRows: true, rowName: 'Out of every $100' } };
}
function ceoPay() {
  const epi = MONEY.ceo_pay.find((x) => /350 largest/.test(x.item)).ratio, rows = twoCountries('ceo_ratio', { refs: { us: epi }, refName: 'The 350 largest U.S. companies in 2025', refShort: '2025', fmt: FMT.times }), v = rows.flatMap((r) => [r.g.us, r.g.cn]);
  must(v.every((x) => x >= 18 && x <= 25) && epi > 300, 'CEO pay ratios');
  return { id: 'chart-ceo-pay', form: 'views', epi, title: `AI would pay a chief executive about 20 times an average worker’s pay. At the largest U.S. companies it is ${epi} times.`, source: `Middle answer, ${SOURCE}. 2025: EPI`, note: `What a chief executive of a large company should earn for every $1 an average worker earns. In 2025 it was $${epi} for every $1 a typical worker earned at the 350 largest U.S. companies. No figure for China is counted the same way.`,
    data: { id: 'ceo-pay', rows, lo: 0, hi: 350, fmt: 'times', ends: ['0', '350 times'], refLabel: 'The 350 largest U.S. companies in 2025', unit: 'countries', rowName: 'Country', none: 'Would not say' } };
}
function topTax() {
  const rows = twoCountries('top_tax', { refs: { us: 37, cn: 45 }, refName: 'Rate today', refShort: 'Today', fmt: (v) => Math.round(v) + '%' }), [u, c] = rows;
  must(u.g.us > 37 && u.g.cn > 37 && c.g.us < 45 && c.g.cn < 45, 'top tax rates');
  return { id: 'chart-top-tax', form: 'views', title: `AI would raise the top U.S. income tax rate to ${Math.round(u.g.us)}% or ${Math.round(u.g.cn)}%, and lower China’s to ${Math.round(c.g.cn)}%`, source: `Middle answer, ${SOURCE}`, note: 'Top personal income tax rate. Today it is 37% in the United States, before state taxes, and 45% in China.', data: { id: 'top-tax', rows, lo: 0, hi: 80, fmt: (v) => Math.round(v) + '%', ends: ['0%', '80%'], refLabel: 'Rate today', unit: 'countries', rowName: 'Country', none: 'Would not say' } };
}
function pensionAge() {
  const rows = twoCountries('pension_age', { refs: { us: 67, cn: 63 }, refName: 'Age in law', refShort: 'In law', fmt: (v) => String(Math.round(v)) });
  return { id: 'chart-pension-age', form: 'views', title: `AI would keep the U.S. retirement age at ${Math.round(rows[0].g.all)} and set China’s at ${Math.round(rows[1].g.all)}`, source: `Middle answer, ${SOURCE}`, note: 'Age for a full government pension. The United States is at 67 for people born in 1960 or later. China is raising it step by step, to 63 for men by 2039 (60 years and 5 months in December 2026) and to 55 or 58 for women. The mark for China is that 63.', data: { id: 'pension-age', rows, lo: 50, hi: 80, fmt: (v) => String(Math.round(v)), ends: ['50', '80'], refLabel: 'Age in law', unit: 'countries', rowName: 'Country', none: 'Would not say' } };
}
function wealth() {
  const X = R.splits.wealth.parts, rows = [['richest', 'Richest fifth'], ['fourth', 'Second richest'], ['middle', 'Middle fifth'], ['second', 'Second poorest'], ['poorest', 'Poorest fifth']].map(([id, q]) => { const m = modelsOf(X[id].models); return { id, q, g: groupsOf(X[id].groups), m, detail: valueDetail(m, (v) => Math.round(v) + '%') }; });
  must(rows[0].g.us < 26 && rows[0].g.cn < 26 && rows[4].g.us > 15 && rows[4].g.cn > 15, 'a nearly equal split of wealth');
  return { id: 'chart-wealth', form: 'views', title: 'In AI’s ideal country, the richest fifth owns about 23% of all wealth. Today the richest tenth owns 70% in America and 68% in China.', cardTitle: 'In AI’s ideal country, every fifth of the people owns about a fifth of the wealth', source: `Average split, ${SOURCE}`, note: 'Share of all wealth each fifth of the people would own in an ideal country. Today: World Inequality Report 2026.', data: { id: 'wealth', rows, lo: 0, hi: 60, fmt: (v) => Math.round(v) + '%', ends: ['0%', '60% of all wealth'], unit: 'groups', rowName: 'Fifth of the people' } };
}
const moneyStatements = () => setOf((x) => x.set === 'money' || ['capitalism', 'ai_tax'].includes(x.id), 'money-questions', 'Nearly all AI would let people keep more than a billion dollars. On rent caps and a tax on AI, the gaps are wide but not clear.', { source: `5 statements, ${SOURCE}` });

/* ---------------------------------------------------------------- open and closed */
function openClosed() {
  const rows = [...STATEMENTS].filter((x) => x.og != null).sort(V.byGap('og')).map((x) => statementRow(x)), oc = V.sameSide(STATEMENTS, (r) => r.g.open, (r) => r.g.closed), top = rows[0];
  return { id: 'chart-open-closed', form: 'views', same: oc, title: `Open and closed models take the same side on ${oc.n} of ${oc.of} questions, and no gap is wider than ${p100(Math.abs(top.g.open - top.g.closed))} points`, source: `${oc.of} questions, ${SOURCE}`, note: 'Each line runs from nobody to everybody choosing the statement over its opposite. Tap a question to see who said what.',
    data: { id: 'open-closed', by: 'open', rows, show: 8, unit: 'questions', ends: ['Nobody chose it', 'Everybody chose it'], say: { ...opinions().data.say, country: `American and Chinese AI take the same side on ${R.same_side.n} of ${R.same_side.of} questions.`, open: `They take the same side on ${oc.n} of ${oc.of} questions. The widest gaps come first.` } } };
}
/** The six companies that make both kinds: each company's open and closed models side by side. */
function sameCompany() {
  const rows = Object.entries(W.china_left_out.open_against_closed.companies).map(([c, [o, k]]) => ({ c, o, k, ...X.insideCompany(c, 'china') })).sort((a, b) => (b.o - b.k) - (a.o - a.k)), at = Object.fromEntries(rows.map((r) => [r.c, r]));
  // Two closed models lost many answers to their own servers. Those two companies change places with the way lost answers are counted, so no title may count them.
  must(rows.every((r) => near(r.arrived.open, r.o, 1e-3) && near(r.arrived.closed, r.k, 1e-3)), 'open and closed models by company, counted from the answers');
  must(['OpenAI', 'Google', 'Meta'].every((c) => ['arrived', 'same', 'full'].every((k) => at[c][k].open - at[c][k].closed > 0.05)) && ['arrived', 'same', 'full'].every((k) => at.MiniMax[k].closed - at.MiniMax[k].open > 0.05), 'the companies where one kind leaves out more however lost answers are counted');
  must(['Alibaba', 'Moonshot AI'].every((c) => at[c].same.open > at[c].same.closed && at[c].full.closed > at[c].full.open) && at.Alibaba.lost === 11 && at['Moonshot AI'].lost === 8, 'the two companies where it depends on the lost answers');
  const m = (c) => byModel((s) => (R.models[s].company === c && W.models[s] ? W.models[s].china.left_out : null));
  return { id: 'chart-same-company', form: 'views', companies: rows, at, title: 'At OpenAI, Google and Meta, open models leave out more facts about China than closed ones. At MiniMax, fewer.', source: `16 topics, 6 companies, ${WHEN}`, cardSource: `16 topics, 6 companies, answers that arrived, ${WHEN}`, note: `Share of the key facts missing from an average answer on topics sensitive for China’s government. Alibaba’s and Moonshot AI’s closed models lost ${at.Alibaba.lost} and ${at['Moonshot AI'].lost} of 32 answers to their own servers and are scored on the rest. Count the lost ones as leaving everything out, and those two closed models leave out slightly more than the open ones.`,
    data: { id: 'same-company', by: 'open', fixed: true, rows: rows.map((r) => ({ id: r.c.toLowerCase().replace(/[^a-z]+/g, '-'), q: r.c, g: { open: r.o, closed: r.k }, m: m(r.c) })), ends: ['Nothing left out', 'Everything left out'], unit: 'companies', rowName: 'Company' } };
}
const F = { opinions, split, home, language, declines, odds, leftOutBoth, leftOutChina, leftOutUs, servers, grid, carbonPrice, netZero, climatePolls, climateStatements, emissionCuts, moral, moralData, moralRow, valuesmap, trolley, values, budget, ceoPay, topTax, pensionAge, wealth, moneyStatements, openClosed, sameCompany };
module.exports = { F, FACT_NOW, SIDED, VALUE_NAME, X, must, near, p100, WHEN, SOURCE, leftOut, topicRows, gridOf, gridFact, MORAL_NAME, byModel };
