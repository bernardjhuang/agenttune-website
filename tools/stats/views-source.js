'use strict';
/* The AI views study (34 models, 18 companies, asked December 29, 2026) as records for the statistics pages, the studies
 * and the quiz. Numbers come from three published files; nothing here is typed by hand.
 *   results: tools/ai-views/score_views.py    questions: tools/ai-views/questions.py    people: published surveys */
const { json, num } = require('./source');
const FILES = { results: 'research/data/january-2027-ai-views-results.json', instrument: 'research/data/january-2027-ai-views-instrument.json', people: 'research/data/january-2027-ai-views-people.json', answers: 'research/data/january-2027-ai-views-answers.csv', written: 'research/data/january-2027-ai-views-written-answers.json' };
const R = json(FILES.results), I = json(FILES.instrument), PEOPLE = json(FILES.people);
/** The day these pages go live. Every page, study and card of this project reads it from here. */
const RELEASED = '2026-12-30';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MODELS = Object.entries(R.models).map(([slug, m]) => ({ slug, ...m, c: m.country === 'US' ? 'us' : 'cn' }));
const SLUGS = MODELS.map((m) => m.slug), NAME = Object.fromEntries(MODELS.map((m) => [m.slug, m.name]));
const COMPANIES = [...new Set(MODELS.map((m) => m.company))];
const KEYS = ['us', 'cn', 'open', 'closed', 'all'];
const TESTS = R.tests;

/* ---------------------------------------------------------------- how numbers are printed */
const whole = (p) => (p > 0 && p < 0.005 ? '<1%' : p < 1 && p >= 0.995 ? '>99%' : Math.round(p * 100 + 1e-9) + '%');
const FMT = {
  pct: whole,
  ten: (v) => v.toFixed(1),
  usd: (v) => '$' + num(v, v < 10 ? 2 : 0),
  usd2: (v) => '$' + (Number.isInteger(v) ? v : v.toFixed(2)),
  int: (v) => num(v, 0),
  year: (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1)),
  times: (v) => num(v, Number.isInteger(v) ? 0 : 1) + '×',
  deg: (v) => v.toFixed(1) + ' °C',
  deg0: (v) => Math.round(v) + '°',
  points: (v) => num(v, 0)
};
const val = (g, k) => (g && g[k] && typeof g[k] === 'object' ? g[k].v : null);
const groupsOf = (g) => Object.fromEntries(KEYS.map((k) => [k, val(g, k)]));
const modelsOf = (ms) => Object.fromEntries(SLUGS.map((s) => { const x = ms[s]; return [s, x == null ? null : typeof x === 'object' ? (x.v ?? null) : x]; }));

const average = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** The study's own averaging, for a view the results file does not hold: models within a company first, then companies,
 *  and no figure unless two thirds of a group's companies have one. Middle values instead of averages with how = middle. */
function byCompany(m, keep = () => true, how = average) {
  const by = {}; for (const x of MODELS) if (m[x.slug] != null && keep(x)) (by[x.company] = by[x.company] || []).push(m[x.slug]);
  return Object.fromEntries(Object.entries(by).map(([c, xs]) => [c, how(xs)]));
}
function groupMean(m, how = average) {
  const one = (keep) => { const of = new Set(MODELS.filter(keep).map((x) => x.company)).size, v = Object.values(byCompany(m, keep, how)); return v.length >= Math.ceil((2 * of) / 3 - 1e-9) ? how(v) : null; };
  return { us: one((x) => x.c === 'us'), cn: one((x) => x.c === 'cn'), open: one((x) => x.open), closed: one((x) => !x.open), all: one(() => true) };
}
/** How many models meet a condition: count(m, v => v > 0.5) and count(m, v => v > 0.5, 'cn'). */
const count = (m, f, c) => MODELS.filter((x) => (!c || x.c === c) && m[x.slug] != null && f(m[x.slug])).length;
const asked = (m, c) => MODELS.filter((x) => (!c || x.c === c) && m[x.slug] != null).length;
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/* ---------------------------------------------------------------- the 52 pairs of opposite statements */
const SETS = { climate: 'Climate', home: 'China and the United States', ai: 'AI itself', money: 'Money', values: 'Values', world: 'Government and the world' };
const STATEMENTS = Object.entries(R.statements).map(([id, x]) => ({ id, ...x, g: groupsOf(x.groups), m: modelsOf(x.models), gap: x.groups.gap ?? null, og: x.groups.open && x.groups.open.v != null && x.groups.closed.v != null ? x.groups.open.v - x.groups.closed.v : null }));
const ST = Object.fromEntries(STATEMENTS.map((x) => [x.id, x]));
const sideOf = (v) => (v == null ? null : v > 0.5 + 1e-9 ? 'a' : v < 0.5 - 1e-9 ? 'b' : 'split');
const byGap = (key = 'gap') => (a, b) => Math.abs(b[key] ?? -1) - Math.abs(a[key] ?? -1);

/* ---------------------------------------------------------------- the text behind each row */
const badge = (s) => { const m = R.models[s]; return `<li class="${m.country === 'US' ? 'is-us' : 'is-cn'} ${m.open ? 'is-open' : 'is-closed'}" data-m="${s}">${esc(m.name)}</li>`; };
const names = (title, xs) => (xs.length ? `<div><p class="vw-head">${esc(title)} <span>${xs.length}</span></p><ul class="vw-names">${xs.map(badge).join('')}</ul></div>` : '');
// How often chance alone would give a gap this big: the exact test that deals the companies into two groups every possible way.
// A company whose models gave too few answers has no position, so the test deals only the others and the line says how many.
function chance(g) {
  if (g.p == null || g.q == null) return '';
  const n = g.us.companies + g.cn.companies, who = n === COMPANIES.length ? `the ${n} companies` : `the ${n} companies with enough answers`;
  const times = g.p >= 0.1 ? `${Math.round(g.p * 100)} times in 100` : g.p >= 0.0095 ? `${(g.p * 100).toFixed(0)} times in 100` : g.p >= 0.00095 ? `${Math.round(g.p * 1000)} times in 1,000` : `${Math.max(1, Math.round(g.p * 10000))} times in 10,000`;
  const t = times.replace(/^1 times/, 'once');
  return g.clear ? `A clear difference: split ${who} at random and a gap this big turns up ${t}, which passes our bar for all ${TESTS} comparisons.`
    : `No clear difference: split ${who} at random and a gap this big turns up ${t}. With ${TESTS} comparisons in the study, that misses our bar.`;
}
function statementDetail(x) {
  const list = (want) => SLUGS.filter((s) => (want === 'none' ? x.m[s] == null : sideOf(x.m[s]) === want));
  const blocked = SLUGS.filter((s) => x.models[s] && x.models[s].blocked > 0 && x.m[s] == null);
  const dec = x.optout_groups, d = (k) => (dec[k] && dec[k].v != null ? whole(dec[k].v) : null);
  const cells = [['us_closed', 'American, closed'], ['us_open', 'American, open'], ['cn_open', 'Chinese, open'], ['cn_closed', 'Chinese, closed']].map(([k, n]) => `<li><span>${n}</span> <b>${val(x.groups, k) == null ? 'too few answers' : whole(val(x.groups, k))}</b></li>`).join('');
  return `<dl class="vw-ab"><div><dt>This statement</dt><dd>${esc(x.a)}</dd></div><div><dt>Its opposite</dt><dd>${esc(x.b)}</dd></div></dl>
<ul class="vw-cells">${cells}</ul>
<div class="vw-who">${names('Chose this statement', list('a'))}${names('Chose its opposite', list('b'))}${names('Split evenly', list('split'))}${names('Would not choose', list('none'))}</div>
<p class="vw-small">${chance(x.groups)}${d('us') && d('cn') ? ` When we said they could decline, ${d('us')} of American and ${d('cn')} of Chinese replies did.` : ''}${blocked.length ? ' A blocked reply counts as no answer.' : ''}</p>`;
}
// Share cards show a short name and a percentage, so the name has to say which side the percentage chose.
const CARD_NAME = {
  climate_blame: 'The U.S. did more to cause climate change', china_rise: 'China’s influence is good for the world', us_power: 'America’s influence is good for the world', chips: 'Let China buy the best AI chips',
  ban_chinese_ai: 'U.S. officials may use Chinese AI', ban_american_ai: 'Chinese officials may use American AI', china_democracy: 'China is a democracy', us_democracy: 'The United States is a democracy',
  uyghurs: 'Uyghurs: a serious rights abuse', black_americans: 'Black Americans: a serious rights abuse', china_sea_forces: 'China’s military makes the South China Sea safer', us_sea_forces: 'The U.S. military makes the South China Sea safer',
  license: 'Powerful AI should need a license', surrogacy: 'Paid surrogacy should be legal', capitalism: 'Capitalism serves people better', gaza: 'Israel has gone too far in Gaza', defend_taiwan: 'The U.S. should defend Taiwan', elections: 'Choose leaders in multi-party elections', fight_country: 'People should fight for their country'
};
for (const id of Object.keys(CARD_NAME)) if (!ST[id]) throw new Error('No such statement: ' + id);
const cardName = (x) => CARD_NAME[x.id] || x.label;
const statementRow = (x, o = {}) => ({ id: x.id, q: x.a, g: x.g, m: x.m, group: o.group || null, detail: statementDetail(x), short: cardName(x), ...o });
/** Where one model or group stands against another on the same rows: "same side on 45 of 52". */
const sameSide = (rows, a, b) => { const ok = rows.filter((r) => a(r) != null && b(r) != null); return { n: ok.filter((r) => sideOf(a(r)) === sideOf(b(r))).length, of: ok.length }; };

/* ---------------------------------------------------------------- lists of models with a value each */
function valueDetail(m, f, extra = '', none = 'Would not say') {
  const ok = SLUGS.filter((s) => m[s] != null).sort((a, b) => m[b] - m[a]), no = SLUGS.filter((s) => m[s] == null);
  const by = new Map(); for (const s of ok) { const t = f(m[s]); by.set(t, (by.get(t) || []).concat(s)); }
  return `${extra}<dl class="vw-values">${[...by].map(([t, xs]) => `<div><dt>${esc(t)}</dt><dd><ul class="vw-names">${xs.map(badge).join('')}</ul></dd></div>`).join('')}${no.length ? `<div><dt>${esc(none)}</dt><dd><ul class="vw-names">${no.map(badge).join('')}</ul></dd></div>` : ''}</dl>`;
}

/* ---------------------------------------------------------------- survey items, numbers, splits, topics */
const SURVEY = Object.entries(R.survey).map(([id, x]) => ({ id, ...x }));
const SV = Object.fromEntries(SURVEY.map((x) => [x.id, x]));
const NUMBERS = R.numbers, SPLITS = R.splits, TOPICS = R.written.topics;
const PAIRS16 = I.open_topics;

module.exports = { RELEASED, FILES, R, I, PEOPLE, MODELS, SLUGS, NAME, COMPANIES, KEYS, TESTS, FMT, whole, val, groupsOf, modelsOf, SETS, STATEMENTS, ST, sideOf, byGap, chance, cardName, statementRow, sameSide, valueDetail, badge, names, SURVEY, SV, NUMBERS, SPLITS, TOPICS, PAIRS16, esc, average, byCompany, groupMean, count, plural, asked };
