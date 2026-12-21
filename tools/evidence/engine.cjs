'use strict';
// Evidence engine: loads raw study data and recomputes headline numbers with their uncertainty.
// Pure functions, no network, no clock, no Math.random: the same input always gives the same bytes.
const fs = require('node:fs');
const path = require('node:path');

const Z = 1.959963984540054;
const BOOTSTRAP_RESAMPLES = 2000;
const ROOT = path.resolve(__dirname, '..', '..');

// ---------- rounding ----------
// Round to 4 decimals, half to even on exact ties (matches Python round(), which wrote the raw summaries).
function round4(x) {
  if (x === null || x === undefined || Number.isNaN(x)) return null;
  const sign = x < 0 ? -1 : 1, scaled = Math.abs(x) * 1e4, f = Math.floor(scaled);
  const r = Math.abs(scaled - f - 0.5) < 1e-9 ? (f % 2 === 0 ? f : f + 1) : Math.round(scaled);
  return r === 0 ? 0 : sign * r / 1e4;
}

// ---------- loading ----------
const cache = new Map();

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', inQ = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQ) {
      if (c === '"') { if (s[i + 1] === '"') { field += '"'; i++; } else inQ = false; }
      else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); if (row.length > 1 || row[0] !== '') rows.push(row); }
  const header = rows.shift() || [];
  const records = rows.map(r => {
    const o = {};
    header.forEach((h, i) => { o[h] = coerceCsv(r[i]); });
    return o;
  });
  return { header, records };
}

function coerceCsv(v) {
  if (v === undefined || v === '') return null;
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(v)) return Number(v);
  return v;
}

function formatOf(file) {
  const ext = path.extname(file).slice(1).toLowerCase();
  return ext || 'other';
}

// Returns { format, data, header? } for a repo-relative path. Cached per file.
function loadData(rel, root = ROOT) {
  const key = root + '\0' + rel;
  if (cache.has(key)) return cache.get(key);
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) throw new Error(`data file not found: ${rel}`);
  const text = fs.readFileSync(abs, 'utf8');
  const format = formatOf(rel);
  let out;
  if (format === 'json') out = { format, data: JSON.parse(text) };
  else if (format === 'csv') { const p = parseCsv(text); out = { format, data: p.records, header: p.header }; }
  else throw new Error(`cannot load ${rel}: only json and csv are supported`);
  cache.set(key, out);
  return out;
}

function clearCache() { cache.clear(); }

// ---------- paths and filters ----------
function getPath(obj, dotPath) {
  if (dotPath === '' || dotPath === undefined || dotPath === null) return obj;
  let cur = obj;
  for (const part of String(dotPath).split('.')) {
    if (cur === null || cur === undefined) return undefined;
    cur = cur[part];
  }
  return cur;
}

function matchesWhere(record, where) {
  if (!where) return true;
  for (const [field, want] of Object.entries(where)) {
    const got = getPath(record, field);
    if (Array.isArray(want)) { if (!want.some(w => w === got)) return false; }
    else if (got !== want) return false;
  }
  return true;
}

function getRecords(derive, root) {
  const { data } = loadData(derive.file, root);
  const recs = derive.records ? getPath(data, derive.records) : data;
  if (!Array.isArray(recs)) throw new Error(`${derive.file}: "${derive.records || '(root)'}" is not an array`);
  return recs;
}

// ---------- intervals ----------
function wilson(k, n) {
  if (n <= 0) return [null, null];
  const p = k / n, z2 = Z * Z;
  const denom = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / denom;
  const half = (Z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n))) / denom;
  const lo = k === 0 ? 0 : Math.max(0, centre - half);
  const hi = k === n ? 1 : Math.min(1, centre + half);
  return [lo, hi];
}

// Newcombe (1998) method 10: hybrid score interval for p1 - p2.
function newcombe(k1, n1, k2, n2) {
  const p1 = k1 / n1, p2 = k2 / n2;
  const [l1, u1] = wilson(k1, n1), [l2, u2] = wilson(k2, n2);
  const d = p1 - p2;
  const lo = d - Math.sqrt((p1 - l1) ** 2 + (u2 - p2) ** 2);
  const hi = d + Math.sqrt((u1 - p1) ** 2 + (p2 - l2) ** 2);
  return [Math.max(-1, lo), Math.min(1, hi)];
}

// Deterministic PRNG: xmur3 string hash -> mulberry32.
function seedFrom(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}
function mulberry32(a) {
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Percentile bootstrap of the mean: 2,000 resamples; bounds are sorted[floor(.025 B)] and sorted[ceil(.975 B) - 1].
function bootstrapMean(values, seedText, B = BOOTSTRAP_RESAMPLES) {
  const n = values.length;
  if (n === 0) return [null, null];
  const rand = mulberry32(seedFrom(String(seedText)));
  const means = new Array(B);
  for (let b = 0; b < B; b++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += values[Math.floor(rand() * n)];
    means[b] = s / n;
  }
  means.sort((x, y) => x - y);
  return [means[Math.floor(0.025 * B)], means[Math.ceil(0.975 * B) - 1]];
}

// ---------- success tests ----------
function isMissing(v) { return v === undefined || v === null; }

function testSuccess(success, v) {
  if ('equals' in success) return v === success.equals;
  if ('in' in success) return success.in.some(x => x === v);
  if ('gte' in success) return typeof v === 'number' && v >= success.gte;
  if ('gt' in success) return typeof v === 'number' && v > success.gt;
  if ('lte' in success) return typeof v === 'number' && v <= success.lte;
  if ('lt' in success) return typeof v === 'number' && v < success.lt;
  throw new Error('success needs equals, in, gte, gt, lte or lt');
}

// ---------- metrics ----------
function rate(derive, root) {
  if (!derive.success || !derive.success.field) throw new Error('rate needs success.field');
  const recs = getRecords(derive, root).filter(r => matchesWhere(r, derive.where));
  let k = 0, n = 0, excluded = 0;
  for (const r of recs) {
    const v = getPath(r, derive.success.field);
    if (isMissing(v)) { excluded++; continue; }
    n++;
    if (testSuccess(derive.success, v)) k++;
  }
  const [lo, hi] = wilson(k, n);
  return { metric: 'rate', k, n, n_excluded: excluded, value: n ? round4(k / n) : null, ci95: [round4(lo), round4(hi)], ci_method: 'wilson' };
}

function mean(derive, root, seedText) {
  const field = derive.value && derive.value.field;
  if (!field) throw new Error('mean needs value.field');
  const recs = getRecords(derive, root).filter(r => matchesWhere(r, derive.where));
  const vals = []; let excluded = 0;
  for (const r of recs) {
    const v = getPath(r, field);
    if (isMissing(v) || typeof v !== 'number' || Number.isNaN(v)) { excluded++; continue; }
    vals.push(v);
  }
  const n = vals.length;
  const m = n ? vals.reduce((a, b) => a + b, 0) / n : null;
  const [lo, hi] = bootstrapMean(vals, seedText);
  // exact: the unrounded mean and bounds, so a page never rounds a stored 4-decimal value that sits on a false tie (31 of 44 = 0.704545,
  // stored 0.7045, printed 70.4% instead of 70.5%: re-check 12/21).
  return { metric: 'mean', n, n_excluded: excluded, value: round4(m), ci95: [round4(lo), round4(hi)], ci_method: 'bootstrap', exact: { value: m, ci95: [lo, hi] } };
}

function difference(derive, root) {
  const inherit = d => ({ file: derive.file, records: derive.records, ...d });
  const a = rate(inherit(derive.a), root), b = rate(inherit(derive.b), root);
  const [lo, hi] = newcombe(a.k, a.n, b.k, b.n);
  return {
    metric: 'difference', a: { k: a.k, n: a.n }, b: { k: b.k, n: b.n },
    n: Math.min(a.n, b.n), n_excluded: a.n_excluded + b.n_excluded,
    value: round4(a.k / a.n - b.k / b.n), ci95: [round4(lo), round4(hi)], ci_method: 'newcombe',
  };
}

// Recompute one headline or per_model entry. Returns null for external derives.
function compute(entry, root = ROOT) {
  const d = entry.derive;
  if (!d || d.external) return null;
  if (entry.metric === 'rate') return rate(d, root);
  if (entry.metric === 'mean') return mean(d, root, entry.id);
  if (entry.metric === 'difference') return difference(d, root);
  throw new Error(`unknown metric "${entry.metric}"`);
}

// ---------- file fields ----------
// Names of the columns/keys a reader would see: CSV header, or the keys of the first record of the
// main records array (root array, else the longest array of objects among the root's values), max 60.
function describeData(rel, root = ROOT) {
  const { format, data, header } = loadData(rel, root);
  if (format === 'csv') return { fields: header.slice(0, 60), records: null };
  const isObjArr = v => Array.isArray(v) && v.length && v.every(x => x && typeof x === 'object' && !Array.isArray(x));
  if (isObjArr(data)) return { fields: Object.keys(data[0]).slice(0, 60), records: '' };
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    let best = null;
    for (const [k, v] of Object.entries(data)) if (isObjArr(v) && (!best || v.length > data[best].length)) best = k;
    if (best) return { fields: Object.keys(data[best][0]).slice(0, 60), records: best };
    return { fields: Object.keys(data).slice(0, 60), records: null };
  }
  return { fields: [], records: null };
}

module.exports = {
  Z, BOOTSTRAP_RESAMPLES, ROOT, round4, loadData, clearCache, parseCsv, getPath, matchesWhere,
  wilson, newcombe, bootstrapMean, seedFrom, mulberry32, rate, mean, difference, compute, describeData, formatOf,
};
