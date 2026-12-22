'use strict';
// Reads the published study files and turns them into the small records the statistics pages print.
// Nothing on a statistics page is typed by hand: a claim is a template around values returned from here.
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '../..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const json = (p) => JSON.parse(read(p));

const studies = Object.fromEntries(json('research/data/studies.json').studies.map((s) => [s.id, s]));
const study = (id) => { if (!studies[id]) throw new Error('Unknown study ' + id); return studies[id]; };
const headline = (id, key) => {
  const h = study(id).headlines.find((x) => x.id === key);
  if (!h) throw new Error(`No headline ${key} in ${id}`);
  return h;
};

// Simple CSV: the summary files have no quoted commas in the columns used here.
function csv(p) {
  const [head, ...rows] = read(p).trim().split(/\r?\n/).map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

// Rounding is half to even, as on the study pages.
function roundEven(v, d = 0) {
  const f = 10 ** d, x = Math.abs(v) * f, fl = Math.floor(x + 1e-9), diff = x - fl;
  const r = Math.abs(diff - 0.5) < 1e-9 ? (fl % 2 ? fl + 1 : fl) : Math.round(x);
  return (Math.sign(v) * r) / f || 0;
}
// 42%, 4.2%, 0.9%: one decimal under 10, none above. Never rounds a non-zero share to 0% or a partial one to 100%.
function pct(p) {
  const v = p * 100;
  if (v === 0 || v === 100) return v + '%';
  if (v > 99 && v < 100) return roundEven(v, 1) >= 100 ? '99.9%' : roundEven(v, 1) + '%';
  return (v < 10 ? roundEven(v, 1) : roundEven(v)) + '%';
}
const wilson = (k, n, z = 1.96) => {
  const p = k / n, d = 1 + (z * z) / n, c = p + (z * z) / (2 * n), a = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  // With no hits the lower end is exactly 0, with all hits the upper end is exactly 1; floating point lands just short.
  return [k === 0 ? 0 : Math.max(0, (c - a) / d), k === n ? 1 : Math.min(1, (c + a) / d)];
};
const num = (v, d = 2) => Number(v).toLocaleString('en-US', { maximumFractionDigits: d });
const r0 = (v) => Math.sign(v) * Math.round(Math.abs(v)); // half away from zero: the politics study's own rule, so D+ and R+ round alike
const lean = (v) => (r0(v) === 0 ? 'even' : (v > 0 ? 'D+' : 'R+') + Math.abs(r0(v)));
const list = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);
const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const word = (n) => WORDS[n] || String(n);
const Word = (n) => word(n)[0].toUpperCase() + word(n).slice(1);
const month = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

/* One statistic. `value` is the display number, `claim` a sentence that stands on its own when quoted.
 * With k and n it is a share: the page draws a bar with its 95% interval. */
function stat(id, studyId, o) {
  const s = study(studyId);
  const hasRate = Number.isFinite(o.k) && Number.isFinite(o.n) && o.n > 0;
  // We chose the models, so a count of models is not a sample of anything and gets no interval.
  const ci = o.ci === null || /^model/.test(o.unit) ? null : o.ci || (hasRate ? wilson(o.k, o.n) : null);
  return {
    id, value: o.value, claim: o.claim, k: hasRate ? o.k : null, n: Number.isFinite(o.n) ? o.n : null, unit: o.unit,
    share: hasRate ? o.k / o.n : null, ci: hasRate ? ci : null, ciText: hasRate && ci ? `${pct(ci[0])} to ${pct(ci[1])}` : o.ciText || null,
    note: o.note || null, study: studyId, studyTitle: s.title, studyUrl: s.url, collected: s.collected.end || s.collected.start,
    judge: s.judge.tier, tags: o.tags || []
  };
}
// A share taken straight from a study's headline list, with that headline's own interval.
function fromHeadline(id, studyId, key, o) {
  const h = headline(studyId, key);
  if (!Number.isFinite(h.k) || !Number.isFinite(h.n)) throw new Error(`${studyId}/${key} has no count`);
  return stat(id, studyId, { value: pct(h.k / h.n), k: h.k, n: h.n, ci: h.ci95, ...o, claim: typeof o.claim === 'function' ? o.claim(h) : o.claim });
}

module.exports = { ROOT, read, json, csv, study, studies, headline, stat, fromHeadline, pct, roundEven, wilson, num, r0, lean, list, word, Word, month, mean };
