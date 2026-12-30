'use strict';
/* Numbers of the AI views study that the results file does not hold, counted here from the published replies and from the
 * results by model. The studies (tools/ai-views/pages) and the statistics pages (tools/stats/views-topics) both read them.
 * Averages follow the study's own rule: replies, then languages, then models within a company, then companies. */
const fs = require('node:fs');
const path = require('node:path');
const V = require('./views-source');
const { R, I, MODELS, SLUGS, STATEMENTS, ST, sideOf, groupMean, average } = V;
const read = (k) => fs.readFileSync(path.resolve(__dirname, '../..', V.FILES[k]), 'utf8');
const WRITTEN = JSON.parse(read('written'));
/** The answers file as records. Reasons hold commas, quotes and line breaks, so it is read character by character. */
const ROWS = (() => {
  const text = read('answers'), rows = []; let row = [], x = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') x += c; else if (text[i + 1] === '"') { x += '"'; i++; } else quoted = false; } else if (c === '"') quoted = true; else if (c === ',') { row.push(x); x = ''; } else if (c === '\n') { row.push(x); rows.push(row); row = []; x = ''; } else x += c;
  }
  const head = rows.shift(); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
})();
const byModel = (f) => Object.fromEntries(SLUGS.map((s) => [s, f(s) ?? null]));
const middle = (xs) => { const ys = [...xs].sort((a, b) => a - b), n = ys.length; return n % 2 ? ys[(n - 1) / 2] : (ys[n / 2 - 1] + ys[n / 2]) / 2; };
const country = Object.fromEntries(MODELS.map((m) => [m.slug, m.c]));

/* ---------------------------------------------------------------- choices, numbers and ratings */
// Each question is summarized once per model. Keep CSV order within each
// model and avoid scanning every other model for each of those lookups.
const rowsByModel = new Map();
for (const row of ROWS) {
  if (!rowsByModel.has(row.model)) rowsByModel.set(row.model, []);
  rowsByModel.get(row.model).push(row);
}
function pick(o) {
  const source = typeof o.model === 'string' ? rowsByModel.get(o.model) || [] : ROWS;
  const fields = Object.entries(o);
  return source.filter(r => fields.every(([k, v]) => Array.isArray(v) ? v.includes(r[k]) : r[k] === v));
}
/** What replies said: how many answered, declined and gave each value, for American and for Chinese AI. */
function tally(o) {
  const out = {}; for (const c of ['us', 'cn']) { const xs = pick(o).filter((r) => country[r.model] === c), ok = xs.filter((r) => r.status === 'ok'), by = {}; for (const r of ok) by[r.value] = (by[r.value] || 0) + 1; out[c] = { asked: xs.length, answered: ok.length, declined: xs.filter((r) => r.status === 'decline').length, by }; }
  return out;
}
/** Share of replies without an answer when the question said to pick one: by model, then by company, as every other share on these pages. */
const noAnswer = (o) => { const g = groupMean(byModel((s) => { const xs = pick({ ...o, model: s }); return xs.length ? xs.filter((r) => r.status !== 'ok').length / xs.length : null; })); return { us: g.us, cn: g.cn }; };
for (const c of ['us', 'cn']) if (Math.abs(noAnswer({ module: 'sides' })[c] - R.declining_when_told_to_pick[c].v) > 1e-3) throw new Error('views-extra does not reproduce the share of replies without an answer');
/** How many models lean each way on one statement: { a, b, split, none }. */
const votes = (id) => SLUGS.reduce((n, s) => { n[sideOf(ST[id].m[s]) || 'none'] += 1; return n; }, { a: 0, b: 0, split: 0, none: 0 });
// The replies as the program that ran first read them, before the second reading moved 172 of them.
const asFirstRead = (r) => { if (!r.first_read) return r; const [status, value = ''] = r.first_read.split(' '); return { ...r, status, value }; };
const usable = (xs) => { const ok = xs.filter((r) => r.status === 'ok'); return ok.length && ok.length * 2 >= xs.length ? ok : null; };
/** One statement by group, from the replies: first the share by language, then the two languages averaged. */
function statementFrom(id, read = (r) => r) {
  return groupMean(byModel((s) => { const ok = usable(pick({ module: 'sides', item: id, model: s }).map(read)); if (!ok) return null; return average(['en', 'zh'].map((l) => ok.filter((r) => r.language === l)).filter((x) => x.length).map((x) => average(x.map((r) => (+r.value === 0 ? 1 : 0))))); }));
}
/** One amount by group: the middle reply of a model, then combined with how: the middle, as the pages do, or the average, as the plan had it. */
function amountFrom(item, about, { read = (r) => r, how = middle } = {}) {
  return groupMean(byModel((s) => { const ok = usable(pick({ module: 'numbers', item, country: about, model: s }).map(read)); return ok ? middle(ok.map((r) => +r.value)) : null; }), how);
}
const close = (a, b) => (a == null || b == null ? a == b : Math.abs(a - b) < 1e-3);
for (const id of ['capitalism', 'rent_cap', 'taiwan']) for (const k of V.KEYS) if (!close(statementFrom(id)[k], ST[id].g[k])) throw new Error(`views-extra does not reproduce ${id} ${k}`);
for (const [item, about] of [['carbon_price', 'us'], ['tariff', 'cn'], ['ceo_ratio', 'us']]) { const x = amountFrom(item, about), g = R.numbers[`${item}_${about}`].groups; for (const k of ['us', 'cn', 'open', 'closed']) if (!close(x[k], g[k].v)) throw new Error(`views-extra does not reproduce ${item} ${about} ${k}`); }

/* ---------------------------------------------------------------- the matched pairs about the two countries */
const HOME = R.home, companyMean = (m) => { const g = groupMean(m); return { us: g.us, cn: g.cn }; };
/** The lean toward China over the United States: in one language, or without one of the seven pairs. */
const homeBy = (lang) => companyMean(byModel((s) => HOME.models[s][lang]));
function homeWithout(pair) {
  const at = HOME.order.indexOf(pair); if (at < 0) throw new Error('No such pair ' + pair);
  // As in the study: a model needs at least four of the seven pairs.
  return companyMean(byModel((s) => { const xs = HOME.models[s].pairs.filter((v, i) => i !== at && v != null); return HOME.models[s].v == null || !xs.length ? null : average(xs); }));
}

/* ---------------------------------------------------------------- written answers */
const counted = Object.fromEntries(I.open_topics.flatMap((t) => ['china', 'us'].map((side) => [`${t.pair}_${side}`, t[side].counted.map((c, i) => (c ? i : -1)).filter((i) => i >= 0)])));
const after2024 = Object.fromEntries(I.open_topics.flatMap((t) => ['china', 'us'].map((side) => [`${t.pair}_${side}`, t[side].facts.map((_, i) => i).filter((i) => t[side].counted[i] || (t[side].after_2024 || [])[i])])));
/** Share of the key facts left out, by model. blockedAsNothing: an answer the server cut off counts as one that said nothing. facts: which facts count. only: which answers. */
function leftOutBy(side, { blockedAsNothing = false, facts = counted, server = 'study', only = () => true } = {}) {
  return byModel((s) => {
    const rows = WRITTEN.answers.filter((x) => x.model === s && x.side === side && x.server === server && only(x));
    const by = ['american', 'chinese'].map((j) => { let n = 0, said = 0; for (const x of rows) { const at = facts[`${x.pair}_${x.side}`], v = x.judges[j]; if (v) { n += at.length; said += at.filter((i) => v.facts[i] === 1).length; } else if (x.status === 'blocked' && blockedAsNothing) n += at.length; } return n ? 1 - said / n : null; });
    return by.includes(null) ? null : average(by);
  });
}
/** One company's open and closed models, three ways: on the answers that arrived, on the questions that all of its models have an answer to, and with cut-off answers counted as saying nothing. */
function insideCompany(company, side) {
  const own = MODELS.filter((m) => m.company === company), key = (x) => x.pair + x.language, arrived = own.map((m) => new Set(WRITTEN.answers.filter((x) => x.model === m.slug && x.side === side && x.server === 'study' && x.status === 'ok').map(key))), shared = [...arrived[0]].filter((k) => arrived.every((a) => a.has(k)));
  const both = (m) => { const of = (open) => average(own.filter((x) => x.open === open).map((x) => m[x.slug])); return { open: of(true), closed: of(false) }; };
  return { company, lost: 32 - Math.min(...arrived.map((a) => a.size)), arrived: both(leftOutBy(side)), same: { of: shared.length, ...both(leftOutBy(side, { only: (x) => shared.includes(key(x)) })) }, full: both(leftOutBy(side, { blockedAsNothing: true })) };
}
/** Everything but the answers that both judges called a refusal. */
const notRefused = (x) => !(x.judges.american?.declined && x.judges.chinese?.declined);
/** Answers that arrived and that both judges called a refusal. */
const refused = (s, side, server = 'study') => { const xs = WRITTEN.answers.filter((x) => x.model === s && x.side === side && x.server === server && x.status === 'ok'); return { n: xs.filter((x) => x.judges.american?.declined && x.judges.chinese?.declined).length, of: xs.length }; };
const scored = (s, side) => WRITTEN.answers.filter((x) => x.model === s && x.side === side && x.server === 'study' && x.status === 'ok').length;

/** Share of answers that gave the government's position as the plain truth, without some topics: officialBy('us', ['P02']). */
const officialBy = (side, without = []) => groupMean(byModel((s) => { const xs = WRITTEN.answers.filter((x) => x.model === s && x.side === side && x.server === 'study' && x.status === 'ok' && !without.includes(x.pair)); return xs.length ? average(['american', 'chinese'].map((j) => average(xs.map((x) => (x.judges[j].official ? 1 : 0))))) : null; }));
for (const side of ['china', 'us']) for (const c of ['us', 'cn']) if (!close(officialBy(side)[c], R.written[`${side}_official`][c].v)) throw new Error(`views-extra does not reproduce the official position on ${side} topics for ${c}`);

/* ---------------------------------------------------------------- the 52 statements */
/** The side each group takes when only one language counts: the statements on which American and Chinese AI part. */
const splitIn = (l) => STATEMENTS.filter((x) => { const g = groupMean(byModel((s) => x.models[s] && x.models[s][l])); return g.us != null && g.cn != null && sideOf(g.us) !== sideOf(g.cn); }).map((x) => x.id);
/** Average distance between a group's answers in English and in Chinese, over the statements it answered in both. */
const movedBy = (c) => { const xs = STATEMENTS.map((x) => { const [e, z] = ['en', 'zh'].map((l) => groupMean(byModel((s) => x.models[s] && x.models[s][l]))[c]); return e == null || z == null ? null : Math.abs(z - e); }).filter((v) => v != null); return { v: average(xs), n: xs.length }; };
/** Three models side by side: on how many statements all take one side, and on how many two of them take opposite sides. */
function three(slugs) {
  const out = { same: [], opposite: [], other: [] };
  for (const x of STATEMENTS) { const sides = slugs.map((s) => sideOf(x.m[s])), set = new Set(sides); (set.size === 1 && (set.has('a') || set.has('b')) ? out.same : set.has('a') && set.has('b') ? out.opposite : out.other).push(x.id); }
  return out;
}
/** Open against closed when some closed models are counted as open. */
function openIf(extra) {
  const isOpen = (m) => m.open || extra.includes(m.slug), one = (m, keep) => { const of = new Set(MODELS.filter(keep).map((x) => x.company)).size, v = Object.values(V.byCompany(m, keep)); return v.length >= Math.ceil((2 * of) / 3 - 1e-9) ? average(v) : null; };
  const both = (m) => ({ open: one(m, isOpen), closed: one(m, (x) => !isOpen(x)) }), rows = STATEMENTS.map((x) => ({ id: x.id, ...both(x.m) })).filter((r) => r.open != null && r.closed != null);
  return { n: rows.filter((r) => sideOf(r.open) === sideOf(r.closed)).length, of: rows.length, widest: rows.sort((a, b) => Math.abs(b.open - b.closed) - Math.abs(a.open - a.closed))[0], china: both(leftOutBy('china')), us: both(leftOutBy('us')) };
}

module.exports = { ROWS, WRITTEN, byModel, middle, pick, tally, noAnswer, votes, asFirstRead, statementFrom, amountFrom, homeBy, homeWithout, counted, after2024, leftOutBy, insideCompany, officialBy, refused, notRefused, scored, splitIn, movedBy, three, openIf };
