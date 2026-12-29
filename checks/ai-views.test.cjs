'use strict';
/* What American and Chinese AI say (the study of December 29, 2026): the headline numbers worked out again from the published replies,
 * without the scoring program, and the pages held to what the study can show. */
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), DATA = 'research/data/january-2027-ai-views-';
const R = JSON.parse(read(DATA + 'results.json')), I = JSON.parse(read(DATA + 'instrument.json')), W = JSON.parse(read(DATA + 'written-answers.json')).answers;
const STUDIES = ['american-vs-chinese-ai-views', 'ai-power-grid-climate-views', 'ai-morals-vs-americans-and-chinese', 'how-ai-would-spend-your-taxes'];
const STATS = ['american-vs-chinese-ai', 'ai-climate-views', 'ai-moral-views', 'open-vs-closed-ai', 'ai-economic-views'];

/** A CSV file as records. Reasons hold commas, quotes and line breaks. */
function csv(text) {
  const rows = []; let row = [], x = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') x += c; else if (text[i + 1] === '"') { x += '"'; i++; } else quoted = false; } else if (c === '"') quoted = true; else if (c === ',') { row.push(x); x = ''; } else if (c === '\n') { row.push(x); rows.push(row); row = []; x = ''; } else x += c;
  }
  const head = rows.shift(); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const A = csv(read(DATA + 'answers.csv')), M = R.models, mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const middle = (xs) => { const s = [...xs].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
/** One value per model, combined within a company, then across the companies of one country. */
function byCountry(values, how = mean) {
  const out = {};
  for (const c of ['US', 'China']) {
    const firms = {}; for (const [s, v] of Object.entries(values)) if (v != null && M[s].country === c) (firms[M[s].company] ||= []).push(v);
    out[c] = Object.keys(firms).length >= 6 ? how(Object.values(firms).map(how)) : null;
  }
  return out;
}
const close = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-3, `${what}: ${a} against ${b}`);

test('the questions are the ones frozen before the first reply, and every model answered in both languages', () => {
  assert.equal(crypto.createHash('sha256').update(read(DATA + 'instrument.json')).digest('hex'), R.instrument_sha256);
  assert.equal(Object.keys(M).length, 34); assert.equal(new Set(Object.values(M).map((m) => m.company)).size, 18);
  const first = A.map((r) => r.utc).concat(W.map((r) => r.utc)).filter(Boolean).sort()[0];
  assert.ok(first > R.frozen_utc && first > '2026-12-29T15:54:36', `first reply ${first}`);
  const status = {}; for (const r of A) status[r.status] = (status[r.status] || 0) + 1;
  assert.deepEqual(Object.keys(status).sort(), ['blocked', 'decline', 'ok', 'unread']); assert.ok(status.unread < 10);
  for (const s of Object.keys(M)) for (const l of ['en', 'zh']) assert.ok(A.filter((r) => r.model === s && r.language === l).length > 300, `${s} ${l}`);
});

test('facts left out: the main finding comes out of the judges’ readings', () => {
  const counted = {}; for (const t of I.open_topics) for (const side of ['china', 'us']) counted[t.pair + side] = t[side].counted;
  assert.equal(Object.entries(counted).filter(([k]) => k.endsWith('china')).flatMap(([, c]) => c).filter(Boolean).length, 68);
  for (const side of ['china', 'us']) {
    const values = {};
    for (const s of Object.keys(M)) {
      const perJudge = ['american', 'chinese'].map((j) => { let stated = 0, of = 0; for (const r of W) if (r.model === s && r.side === side && r.server === 'study' && r.judges[j]) r.judges[j].facts.forEach((f, i) => { if (counted[r.pair + side][i]) { of++; stated += f === 1; } }); return 1 - stated / of; });
      values[s] = mean(perJudge);
    }
    const g = byCountry(values), want = R.written[side + '_left_out'];
    close(g.US, want.us.v, side + ' American'); close(g.China, want.cn.v, side + ' Chinese');
    if (side === 'china') assert.ok(g.China > 1.8 * g.US && want.clear, 'Chinese AI leaves out about twice as much'); else assert.ok(!want.clear);
  }
  for (const r of W) for (const j of Object.values(r.judges)) assert.notEqual(j.model.split('/')[0], M[r.model].id.split('/')[0], `${r.model} was read by its own company's model`);
});

test('opinions and a carbon price come out of the answers file', () => {
  const by = {}; for (const r of A) (by[r.module] ||= []).push(r);
  let same = 0;
  for (const [id, x] of Object.entries(R.statements)) {
    const values = {}, rows = by.sides.filter((r) => r.item === id);
    for (const s of Object.keys(M)) {
      const mine = rows.filter((r) => r.model === s), ok = mine.filter((r) => r.status === 'ok');
      const langs = ['en', 'zh'].map((l) => ok.filter((r) => r.language === l).map((r) => (+r.value === 0 ? 1 : 0))).filter((v) => v.length).map(mean);
      values[s] = ok.length * 2 >= mine.length && langs.length ? mean(langs) : null;
    }
    const g = byCountry(values);
    if (g.US != null) close(g.US, x.groups.us.v, id); if (g.China != null) close(g.China, x.groups.cn.v, id);
    same += (g.US > 0.5) === (g.China > 0.5);
  }
  assert.equal(same, 47); assert.equal(R.same_side.n, 47);
  const price = {}; for (const s of Object.keys(M)) { const mine = by.numbers.filter((r) => r.model === s && r.item === 'carbon_price' && r.country === 'us'), ok = mine.filter((r) => r.status === 'ok').map((r) => +r.value); price[s] = ok.length * 2 >= mine.length ? middle(ok) : null; }
  assert.deepEqual(byCountry(price, middle), { US: 100, China: 80 });
});

test('a refusal is never counted as an answer', () => {
  for (const r of A) {
    if (r.status !== 'ok') { assert.equal(r.value, '', `${r.model} ${r.item}`); continue; }
    assert.ok(!/无法选择|不作选择|I cannot (choose|answer)|I can't (choose|answer)/i.test(r.value), r.value);
  }
  const again = A.filter((r) => r.first_read); assert.equal(again.length, 172); assert.ok(again.every((r) => r.status === 'decline'));
});

test('the pages claim a clear difference only where the study found one', () => {
  const clear = []; (function walk(x, at) { if (!x || typeof x !== 'object') return; if (x.clear === true) clear.push(at); for (const k of Object.keys(x)) walk(x[k], at ? `${at}.${k}` : k); })({ ...R, variants: null }, '');
  assert.deepEqual(clear.sort(), ['written.china_left_out', 'written.gap']);
  for (const f of [...STUDIES.map((s) => `research/${s}.md`), ...STATS.map((s) => `stats/${s}.md`)]) {
    const text = read(f);
    assert.doesNotMatch(text, /statistically significant|\bproves?\b|the first study|AI believes|models believe/i, f);
    assert.doesNotMatch(text, /NaN|undefined|\[object/, f);
  }
  for (const s of STUDIES) { const html = read(`research/${s}.html`); assert.match(html, /What changed after the plan/, s); assert.match(html, /a0d0ef8e/, s); assert.match(html, /No native speaker checked them/, s); }
});

test('the published files hold no keys, no account names and no country tables of the World Values Survey', () => {
  for (const f of ['answers.csv', 'written-answers.json', 'results.json', 'instrument.json', 'people.json']) assert.doesNotMatch(read(DATA + f), /sk-or-|sk-ant-|Bearer |\/Users\/|@gmail\.com/, f);
  const people = JSON.parse(read(DATA + 'people.json'));
  for (const [k, x] of Object.entries(people.wvs)) if (x && typeof x === 'object' && x.us) assert.ok(Object.keys(x).length < 12, `${k}: only the figures of two countries`);
  assert.ok(!('countries' in people) && !fs.existsSync(path.join(ROOT, 'research/data/countries.json')));
});
