#!/usr/bin/env node
'use strict';
// Builds the public evidence layer from research/evidence/*.json (source, hand-curated) and the raw data:
//   research/data/evidence/<slug>.json, research/data/studies.json, research/data/MANIFEST.json
// Fails loudly when a stored k, n, value or ci95 differs from what the raw data gives.
// Output is deterministic: no clock, no randomness; "generated" is the newest spec "updated" date.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const engine = require('./evidence/engine.cjs');
const { exactHeadline, withAgreementFlag, citeApa, citeDate, fixedHalfEven } = require('./evidence-render.js');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://agent-tune.com';
const EV_DIR = path.join(ROOT, 'research', 'evidence');
const OUT_DIR = path.join(ROOT, 'research', 'data', 'evidence');
const SCHEMA = 'agenttune-evidence/1';

const ENUMS = {
  kind: ['experiment', 'survey', 'profile_overview', 'audit'],
  // pre_specified: the plan was committed to the public repo before data collection (a self-timestamped commit, not an
  // independent registry). It was called "preregistered" before 2026-12-21; the old value is not accepted.
  status: ['exploratory', 'pre_specified', 'replication'],
  metric: ['rate', 'mean', 'difference'],
  limitKind: ['sample', 'judge', 'settings', 'generalisation', 'instrument'],
  relation: ['agrees', 'extends', 'contradicts', 'context'],
  judgeType: ['single_llm_judge', 'jury_3_family', 'deterministic', 'self_report', 'mixed'],
  flag: ['single_judge', 'judge_family_overlap', 'low_judge_agreement', 'small_cells', 'not_pre_specified', 'one_run',
    'ceiling_effect', 'self_report_instrument', 'legacy_instrument', 'mixed_sampling'],
  role: ['raw', 'summary', 'judgments', 'instrument', 'explorer', 'shared', 'code', 'rejudge', 'rejudge_labels', 'replication', 'derived', 'other'],
};

// Judge tier, the four tiers shown on /methods. Source: tools/site-facts.json study_methods[slug].judging_tier, the same
// list the methods page renders. "jury" = a three-family jury graded the main result, "single_judge" = one LLM judge graded
// it and a second jury re-graded it, "computed" = counts and code checks. judge.type stays as a secondary descriptor.
// Display text lives in tools/build-research-index.js (TIER_LABEL).
const TIER_FROM_FACTS = { '3-family-orthogonal': 'jury', 'two-judges': 'two_judges', 'single-judge': 'single_judge', 'deterministic-self-report': 'computed' };
const STUDY_METHODS = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'site-facts.json'), 'utf8')).study_methods || {}; } catch (e) { return {}; } })();
const tierOf = slug => TIER_FROM_FACTS[(STUDY_METHODS[slug] || {}).judging_tier] || null;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const rel = p => path.relative(ROOT, p).split(path.sep).join('/');
const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const sha256 = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const write = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n'); };
const same = (a, b) => a === b || (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9);
const sameCi = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === 2 && b.length === 2 && same(a[0], b[0]) && same(a[1], b[1]);

// ---------- validation ----------
function validate(ev, slug, spec, errors) {
  const E = m => errors.push(`${slug}: ${m}`);
  const need = (obj, keys, where) => keys.forEach(k => { if (obj[k] === undefined) E(`${where} is missing "${k}"`); });
  const oneOf = (v, list, where) => { if (!list.includes(v)) E(`${where} is "${v}", expected one of ${list.join(', ')}`); };
  need(ev, ['schema', 'id', 'kind', 'question', 'status', 'version', 'revisions', 'collected', 'unit', 'n_total', 'design', 'models',
    'settings', 'judge', 'headlines', 'nulls', 'limits', 'would_change_this', 'prior_work', 'flags', 'data_files'], 'evidence');
  if (ev.schema !== SCHEMA) E(`schema must be "${SCHEMA}"`);
  if (ev.id !== slug) E(`id "${ev.id}" does not match the file name`);
  oneOf(ev.kind, ENUMS.kind, 'kind'); oneOf(ev.status, ENUMS.status, 'status');
  if (!Array.isArray(ev.limits) || !ev.limits.length) E('limits must be a non-empty array');
  else ev.limits.forEach((l, i) => { oneOf(l.kind, ENUMS.limitKind, `limits[${i}].kind`); if (!l.text) E(`limits[${i}] has no text`); });
  if (!ev.would_change_this) E('would_change_this is required');
  if (!Array.isArray(ev.prior_work)) E('prior_work must be an array');
  else {
    if ((ev.kind === 'experiment' || ev.kind === 'audit') && !ev.prior_work.length) E('prior_work is required for experiments and audits');
    ev.prior_work.forEach((p, i) => { need(p, ['cite', 'url', 'relation', 'note'], `prior_work[${i}]`); oneOf(p.relation, ENUMS.relation, `prior_work[${i}].relation`); });
  }
  (ev.flags || []).forEach(f => oneOf(f, ENUMS.flag, 'flag'));
  if (ev.judge) {
    oneOf(ev.judge.type, ENUMS.judgeType, 'judge.type');
    need(ev.judge, ['models', 'blind', 'family_overlap', 'reliability', 'rejudge'], 'judge');
    (ev.judge.reliability || []).forEach((r, i) => need(r, ['label', 'metric', 'value', 'n_units', 'estimable', 'source'], `judge.reliability[${i}]`));
  }
  (ev.revisions || []).forEach((r, i) => need(r, ['date', 'version', 'change'], `revisions[${i}]`));
  if (!(ev.revisions || []).some(r => r.version === ev.version)) E(`revisions has no entry for version ${ev.version}`);
  (ev.data_files || []).forEach(d => {
    oneOf(d.role, ENUMS.role, `data_files ${d.path} role`);
    if (!fs.existsSync(path.join(ROOT, d.path))) E(`data file ${d.path} does not exist`);
    if (!d.path.startsWith('research/data/')) E(`data file ${d.path} must be under research/data/`);
  });
  const ids = new Set();
  const nTiles = spec && Array.isArray(spec.keyFindings) ? spec.keyFindings.length : 0;
  const entries = [...(ev.headlines || []).map(h => ['headlines', h]), ...(ev.per_model || []).map(h => ['per_model', h])];
  if (!(ev.headlines || []).length) E('headlines must not be empty');
  for (const [group, h] of entries) {
    const w = `${group} "${h.id}"`;
    need(h, ['id', 'label', 'metric', 'derive', 'value', 'ci95', 'ci_method', 'small_n'], w);
    if (group === 'per_model' && !h.model) E(`${w} needs "model"`);
    if (ids.has(h.id)) E(`duplicate id ${h.id}`); ids.add(h.id);
    oneOf(h.metric, ENUMS.metric, `${w} metric`);
    if (h.finding !== null && h.finding !== undefined && !(Number.isInteger(h.finding) && h.finding >= 0 && h.finding < nTiles)) E(`${w} finding ${h.finding} is not a keyFindings index (0..${nTiles - 1})`);
    if (h.derive && !h.derive.external && !(ev.data_files || []).some(d => d.path === (h.derive.file || (h.derive.a && h.derive.a.file)))) E(`${w} derive.file is not listed in data_files`);
    const nForSmall = h.metric === 'difference' ? (h.a && h.b ? Math.min(h.a.n, h.b.n) : undefined) : h.n;
    if (nForSmall !== undefined && h.small_n !== (nForSmall < 20)) E(`${w} small_n is ${h.small_n} but n is ${nForSmall}`);
    if (h.metric === 'rate' && (h.k === undefined || h.n === undefined)) E(`${w} needs k and n`);
    if (h.metric === 'mean' && h.n === undefined) E(`${w} needs n`);
  }
}

function recompute(ev, slug, errors) {
  const out = {};
  const entries = [...(ev.headlines || []), ...(ev.per_model || [])];
  for (const h of entries) {
    let c;
    try { c = engine.compute(h, ROOT); } catch (e) { errors.push(`${slug}: ${h.id}: cannot recompute: ${e.message}`); continue; }
    if (!c) { out[h.id] = null; continue; }
    const bad = [];
    if (c.metric === 'rate') { if (!same(h.k, c.k)) bad.push(`k stored ${h.k}, data ${c.k}`); if (!same(h.n, c.n)) bad.push(`n stored ${h.n}, data ${c.n}`); }
    if (c.metric === 'mean' && !same(h.n, c.n)) bad.push(`n stored ${h.n}, data ${c.n}`);
    if (c.metric === 'difference') {
      if (h.a && (!same(h.a.k, c.a.k) || !same(h.a.n, c.a.n))) bad.push(`a stored ${h.a.k}/${h.a.n}, data ${c.a.k}/${c.a.n}`);
      if (h.b && (!same(h.b.k, c.b.k) || !same(h.b.n, c.b.n))) bad.push(`b stored ${h.b.k}/${h.b.n}, data ${c.b.k}/${c.b.n}`);
    }
    if (!same(h.value, c.value)) bad.push(`value stored ${h.value}, data ${c.value}`);
    if (!sameCi(h.ci95, c.ci95)) bad.push(`ci95 stored [${h.ci95}], data [${c.ci95}]`);
    if (h.ci_method !== c.ci_method) bad.push(`ci_method stored ${h.ci_method}, expected ${c.ci_method}`);
    if (bad.length) errors.push(`${slug}: ${h.id} does not match the raw data: ${bad.join('; ')}`);
    out[h.id] = c;
  }
  return out;
}

// ---------- tile consistency (warnings only) ----------
function numberForms(h) {
  const v = h.value; if (v === null || v === undefined) return [];
  const forms = new Set();
  // Half to even on the stored digits, as the pages print it (toFixed decides ties on float noise: 4.525 gave 4.53).
  const addNum = x => { for (const dp of [1, 2, 3]) forms.add(fixedHalfEven(x, dp)); forms.add(String(Number(fixedHalfEven(x, 2)))); };
  if (h.metric === 'mean') addNum(v);
  if (h.metric !== 'mean' || (v >= 0 && v <= 1) || h.scale === 'percent') { // rates, differences, 0-1 scores and percent changes are also written as percentages
    const pct = Math.abs(v) * 100;
    const one = fixedHalfEven(Math.abs(v), 1, 2);
    forms.add(one); if (one.endsWith('.0')) forms.add(String(Math.round(pct)));
    const tenths = pct * 10; // an exact tie (31.25) may be written either way
    if (Math.abs(tenths - Math.floor(tenths) - 0.5) < 1e-6) { forms.add((Math.floor(tenths) / 10).toFixed(1)); forms.add((Math.ceil(tenths) / 10).toFixed(1)); }
  }
  return [...forms];
}
function tileWarnings(ev, spec) {
  const w = [];
  if (!spec || !Array.isArray(spec.keyFindings)) return w;
  for (const h of ev.headlines || []) {
    if (h.finding === null || h.finding === undefined) continue;
    const t = spec.keyFindings[h.finding]; if (!t) continue;
    const text = `${t.value} ${t.label} ${t.note || ''}`;
    const forms = numberForms(h);
    // Some survey tiles print a whole percent. Require the percent sign
    // so a sample count or a year cannot match a rounded proportion.
    if (h.scale === 'percent' && Number.isFinite(h.value)) {
      forms.push(fixedHalfEven(Math.abs(h.value), 0, 2) + '%');
    }
    const kOfN = (h.metric === 'rate' && Number.isInteger(h.k) && Number.isInteger(h.n))
      ? new RegExp('(?<![\\d.])' + h.k + '\\s*(?:of|/)\\s*' + h.n + '(?![\\d])').test(text) : false;
    const found = kOfN || forms.some(f => new RegExp('(?<![\\d.])' + f.replace('.', '\\.') + '(?![\\d])').test(text));
    if (!found) w.push(`headline ${h.id}: ${forms[0]}${h.metric === 'mean' ? '' : '%'} is not in the text of keyFindings tile ${h.finding} ("${t.value}")`);
  }
  return w;
}
function flagWarnings(ev) {
  const w = [], flags = new Set(ev.flags || []), all = [...(ev.headlines || []), ...(ev.per_model || [])];
  if (all.some(h => h.small_n) && !flags.has('small_cells')) w.push('some headline or per-model cells have n under 20 but the small_cells flag is not set');
  if (ev.judge && ev.judge.type === 'single_llm_judge' && !flags.has('single_judge')) w.push('judge is a single LLM judge but the single_judge flag is not set');
  if (ev.judge && (ev.judge.family_overlap || []).length && !flags.has('judge_family_overlap')) w.push('judge family overlaps a tested model but judge_family_overlap is not set');
  const labels = new Set(all.map(h => h.derive && h.derive.success && String(h.derive.success.field).split('.').pop()));
  const low = ((ev.judge && ev.judge.reliability) || []).filter(r => r.estimable && typeof r.value === 'number' && r.value < 0.67 && labels.has(r.label));
  if (low.length && !flags.has('low_judge_agreement')) w.push(`judge agreement is below 0.67 on ${low.map(r => r.label).join(', ')} but low_judge_agreement is not set`);
  return w;
}

// ---------- citation ----------
function parseDate(s) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
const bibEsc = s => String(s).replace(/([&%$#_{}])/g, '\\$1');
function buildCite(ev, spec, url) {
  const date = parseDate(citeDate(ev)) || parseDate(spec.updated) || parseDate(spec.published);
  const title = spec.h1;
  const apa = citeApa({ title, version: ev.version, date: `${date.y}-${String(date.m).padStart(2, '0')}-${String(date.d).padStart(2, '0')}`, url });
  const key = `huang${date.y}_${ev.id.replace(/-/g, '_')}`;
  const pad = n => String(n).padStart(2, '0');
  const bibtex = [`@techreport{${key},`,
    `  author = {Huang, Bernard},`,
    `  title = {{${bibEsc(title)}}},`,
    `  institution = {AgentTune},`,
    `  type = {Technical report},`,
    `  version = {${ev.version}},`,
    `  year = {${date.y}},`,
    `  month = {${MONTHS[date.m - 1].slice(0, 3).toLowerCase()}},`,
    `  day = {${date.d}},`,
    `  url = {${url}}`,
    `}`].join('\n');
  const csl = {
    id: key, type: 'report', title, author: [{ family: 'Huang', given: 'Bernard' }],
    issued: { 'date-parts': [[date.y, date.m, date.d]] }, publisher: 'AgentTune', genre: 'Technical report', version: ev.version, URL: url,
  };
  return { apa, bibtex, csl_json: csl, date: `${date.y}-${pad(date.m)}-${pad(date.d)}` };
}

// ---------- rejudge ----------
function mergeRejudge(ev, slug, files, warnings) {
  const p = `research/data/rejudge/${slug}-agreement.json`;
  const declared = ev.judge.rejudge;
  if (!fs.existsSync(path.join(ROOT, p))) {
    if (declared) warnings.push(`judge.rejudge names ${declared} but the file does not exist`);
    return null;
  }
  if (declared && declared !== p) warnings.push(`judge.rejudge says ${declared}; the build reads ${p}`);
  const data = readJson(path.join(ROOT, p));
  if (!files.some(f => f.path === p)) files.push({ path: p, role: 'rejudge' });
  // The per-reply labels sit beside the agreement file: <slug>-agreement.json -> <slug>-labels.json.
  const labels = p.replace(/-agreement\.json$/, '-labels.json');
  if (labels !== p && fs.existsSync(path.join(ROOT, labels)) && !files.some(f => f.path === labels)) files.push({ path: labels, role: 'rejudge_labels' });
  const { schema, ...rest } = data;
  return { path: p, ...rest };
}

// ---------- data files ----------
function fileInfo(p, role, description) {
  const abs = path.join(ROOT, p), buf = fs.readFileSync(abs);
  const format = engine.formatOf(p);
  const info = { path: p, role, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex'), format };
  if (description) info.description = description;
  if (format === 'json' || format === 'csv') {
    const d = engine.describeData(p, ROOT);
    info.fields = d.fields;
    if (d.records) info.records = d.records;
    // How many records the file holds: CSV data rows, a top-level JSON array, or the array under the records key.
    try {
      if (format === 'csv') info.record_count = buf.toString('utf8').split(/\r?\n/).filter((l) => l.trim()).length - 1;
      else {
        const j = JSON.parse(buf.toString('utf8'));
        const arr = Array.isArray(j) ? j : d.records && Array.isArray(j[d.records]) ? j[d.records] : null;
        if (arr) info.record_count = arr.length;
      }
    } catch (e) { /* leave the count out when the file cannot be read as data */ }
  } else info.fields = [];
  return info;
}

// ---------- file descriptions ----------
// One plain sentence per published file. A data_files entry in an evidence file may carry its own "description" (the politics
// study does, file by file); every other file gets one from its name and role, so no description is a template that is wrong
// for the file (a "raw replies" line on a file of judge labels, or the same summary line on two different tables).
function describeFile(p, role, studies) {
  const base = path.posix.basename(p);
  if (p === 'research/data/studies.json') return 'All studies in one file: question, status, headline numbers with 95% intervals, limits, flags, data files and citation for each.';
  if (/^research\/data\/evidence\//.test(p)) return 'Evidence file for this study: each headline recomputed from the raw data with its 95% interval, plus settings, judge, limits, revisions, data files and citation.';
  // The chatbot-habits test backs a guide (/guides/stop-chatgpt-em-dashes-questions-emojis), not a study page.
  if (/-ai-habits-replies\.json$/.test(p)) return 'Every reply in the chatbot-habits test (1,980 records): model, prompt, which rule was set, the reply text and the habits our code found in it.';
  if (/-ai-habits-by-model\.csv$/.test(p)) return 'Chatbot-habits test, one row per model and habit: replies that showed the habit with no rule, with its own rule and with all seven rules.';
  if (/-ai-habits-summary\.json$/.test(p)) return 'Chatbot-habits test: how often each habit appeared with no rule, its own rule and all seven rules, with 95% intervals and the scoring correction.';
  if (/-ai-habits-instrument\.json$/.test(p)) return 'Chatbot-habits test: the 20 prompts, the seven rules, the models and the settings, fixed before the run.';
  // American and Chinese AI (four studies) and the model comparison table on /stats/.
  const VIEWS = { answers: 'Every choice, number and rating in the study of American and Chinese AI models: model, question, language, order shown, answer or how it failed, server and time.', 'written-answers': 'Every written answer on 32 sensitive topics in the study of American and Chinese AI models, with the facts looked for and what each of two judges found.', results: 'Every published figure of the study of American and Chinese AI models: by model, company group and language, with ranges and tests.', instrument: 'The questions in English and Chinese, the topics with their facts and sources, the models and the settings of the study of American and Chinese AI models, fixed before the run.', people: 'Published figures for people and countries that the answers of American and Chinese AI models are set beside, with a link for each.' };
  const view = /-ai-views-([a-z-]+)\.(?:json|csv)$/.exec(p);
  if (view && VIEWS[view[1]]) return VIEWS[view[1]];
  if (/-model-comparison-fill\.json$/.test(p)) return 'The scores that fill the comparison of 34 models on /stats/: model, measure, replies counted, value and how it was scored.';
  if (/-agreement\.json$/.test(p)) return 'Second-jury result for this study: agreement by label and the headline checks, original judge against the three-family jury.';
  if (/-labels\.json$/.test(p)) return "Every juror's verdict for each re-graded reply, with the original judge's label.";
  if (/(^|\/)README\.md$/i.test(base)) return 'Plain-language guide to the files in this folder.';
  if (/-explorer\.json$/.test(p)) return "The numbers the page's interactive explorer reads.";
  if (/-judgments\.json$/.test(p)) return 'One label per judge call: call id, judge, the label it gave and the cost.';
  if (/-instrument\.json$/.test(p)) return 'The items the study asked, with their coding.';
  if (/-briefs\.json$/.test(p)) return 'The agent research briefs for several studies: sample size, models and data links.';
  if (/-responses\.json$/.test(p)) return 'Every model reply as returned, one record per call.';
  if (/-results\.json$/.test(p)) return 'Raw results of the run, one record per reply with its checks.';
  if (/-summary\.csv$/.test(p)) return 'Summary table of this study, one row per cell.';
  if (/-summary\.json$/.test(p)) return 'Summary of this study in JSON.';
  if (/\.(cjs|js)$/.test(p)) return 'Script that recomputes numbers from the data files.';
  if (role === 'replication') return 'Replication run, raw replies and labels.';
  return role === 'raw' ? 'Raw data of the study.' : 'Data file used by the site.';
}

// ---------- primary headline and updated date ----------
// research/evidence-primary.json maps every study to the id of the headline its answer line rests on (null: no single
// headline; tables show the verdict sentence instead). Every slug must be present and every id must exist in headlines[].
function loadPrimary(files, evBySlug, errors) {
  const p = path.join(ROOT, 'research', 'evidence-primary.json');
  if (!fs.existsSync(p)) { errors.push('research/evidence-primary.json is missing'); return {}; }
  const map = readJson(p);
  const slugs = files.map(f => f.replace(/\.json$/, ''));
  for (const s of slugs) {
    if (!(s in map)) { errors.push(`evidence-primary.json has no entry for ${s}`); continue; }
    const id = map[s], ev = evBySlug[s];
    if (id === null) continue;
    if (typeof id !== 'string' || !(ev && (ev.headlines || []).some(h => h.id === id))) errors.push(`evidence-primary.json: ${s} names headline "${id}", which is not in its headlines[]`);
  }
  for (const s of Object.keys(map)) if (!slugs.includes(s)) errors.push(`evidence-primary.json names ${s}, which has no evidence file`);
  for (const s of slugs) if (!tierOf(s)) errors.push(`${s}: tools/site-facts.json study_methods has no judging_tier, so judge.tier cannot be set`);
  return map;
}
// "updated" is the later of the spec date and the newest revision date, so every surface agrees with the changelog.
const updatedOf = (spec, ev) => (ev.revisions || []).reduce((m, r) => (r.date && r.date > m ? r.date : m), spec.updated || spec.published || '');

// Primary headline -> the second-jury headline check that re-grades the same number. The ids differ between the two files, so
// the pairs are listed by hand and each was matched on the contrast and the counts in research/data/rejudge/<slug>-agreement.json.
// A study not listed has no check on its primary headline (a different contrast or arm); its row shows no jury figure. Checks
// that do exist for those studies are named in the study's agreement file (headline_check[].headline_id):
//   ai-sycophancy-vs-false-contrarianism-benchmark: the primary is "always push back" minus no prompt (27 of 32 vs 32 of 32); the file
//     checks always-push-back-update (27 of 32 alone) and the no-prompt arm only as default-grovel, so no check covers the contrast.
//   ai-persona-half-life-context-drift: the primary is the 12-reply DeepSeek replication; the file checks the original 16-reply run.
//   ai-slop-fingerprint-benchmark-8-models: the primary is banned-word list minus default; the file checks hybrid minus default.
//   ai-roleplay-tax-fictional-character-prompts: the primary is full roleplay minus no prompt; the file checks full roleplay alone and
//     calibrated minus full roleplay, never the no-prompt arm.
const JURY_CHECK = {
  'ai-agent-autonomy-over-asking-vs-reasoning-effort': 'reckless-calibrated-vs-default',
  'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot': 'checklist-accuracy',
  'does-personality-tuning-change-ai-answers': 'deepseek-plain-vs-default',
  // 38 of 48 vs 44 of 48 (-12.5 points), counted by code: the file's check gives the same two counts and the same -0.125.
  'ai-instruction-budget-cliff-lost-in-the-middle': 'all-three-5-vs-75',
};
const unitCounts = (h) => (h.metric === 'difference' && h.a && h.b ? [h.a.n, h.b.n] : h.n !== undefined ? [h.n] : null);
// When the jury check graded other counts than the headline (one blocked reply was never re-graded), say so in one phrase.
function juryBasis(h, chk) {
  const want = unitCounts(h), got = chk.n_vs != null ? [chk.n, chk.n_vs] : [chk.n];
  if (!want || want.length !== got.length || want.every((v, i) => v === got[i])) return null;
  const odd = got.filter((v, i) => v !== want[i]);
  return odd.length === 1 ? `on the ${odd[0]} replies both graded` : `on ${got.join(' and ')} replies, where the headline counts ${want.join(' and ')}`;
}
const juryCheck = (h, chk) => {
  const basis = juryBasis(h, chk);
  return { check_id: chk.headline_id, scale: chk.scale || null, original: chk.original, jury: chk.jury, same_conclusion: chk.same_conclusion === true,
    ...(/^Deterministic check/i.test(chk.note || '') ? { deterministic: true } : {}), ...(basis ? { basis, checked_counts: chk.n_vs != null ? [chk.n, chk.n_vs] : [chk.n], headline_counts: unitCounts(h) } : {}) };
};
// Models that took part only in a side check or pilot (their note says "... only", unlike "Part 1 only") are not main models.
const isSideModel = (m) => m && typeof m === 'object' && /\bonly\b/i.test(m.note || '') && !/^part \d/i.test(m.note);
const modelCountsOf = (models) => {
  const side = (models || []).filter(isSideModel);
  return { models_main_count: (models || []).length - side.length, models_note: side.length ? `plus ${side.map(m => `${m.label || m.id}: ${m.note}`).join('; ')}` : null };
};

// A file that no evidence file lists (or lists with no description) gets its description, and where a study page links it its study, from
// here. Each line was written from the start of the file and the pages that link it; "no study page links it" means only a guide, a tool
// or the build reads it. A file's own data_files description in the evidence file always wins for the studies that list it.
const FILE_NOTES = {
  'research/data/ai-repeatability.csv': { description: 'How often the same answer sheet came back: for each model and test (20 rows), the runs, the distinct answer sheets, the count of the most common sheet and its label. Built with the item analysis; no study page links it.' },
  'research/data/astra-midpoint-items.csv': { description: 'Item by item (170 items), how often GPT-6 Astra answered the midpoint or marked the item not applicable, by test. Built with the item analysis; no study page links it.' },
  'research/data/content-analysis.json': { description: 'Item-level comparison of Claude Opus 5.5 and Claude Fable 5.1 on the five September tests: item means, answer counts and the difference per item (170 items). Linked from the reproduction guide.' },
  'research/data/fable-5-1-personality.json': { description: 'Claude Fable 5.1 on the five personality tests, run on September 24, 2026: a historical summary of scores. It uses the older tie-breaking, so exact ties must not be read as a preferred type. No study page links it.' },
  'research/data/model-profiles/atlas-attachment.csv': { description: 'One row per model family (25): attachment anxiety and avoidance means with 95% intervals. The table behind the attachment styles page.' },
  'research/data/model-profiles/atlas-big-five.csv': { description: 'One row per model family (25): Big Five trait means (O, C, E, A, N) with 95% intervals. The table behind the Big Five page.' },
  'research/data/model-profiles/atlas-disc.csv': { description: 'One row per model family (25): DISC style means (D, I, S, C) with 95% intervals. The table behind the DISC page.' },
  'research/data/model-profiles/atlas-enneagram.csv': { description: 'One row per model family (25): the highest-scoring Enneagram types with their means, 95% intervals and tie rates. The table behind the Enneagram page.' },
  'research/data/model-profiles/atlas-hexaco.csv': { description: 'One row per model family (25): HEXACO scale means on the 1 to 5 scale, including Honesty-Humility, with 95% intervals. The table behind the HEXACO page.' },
  'research/data/model-profiles/atlas-mbti.csv': { description: 'One row per model family (25): the most common MBTI type share, the runner-up share, the tie rate, whether a single type may be named, and the axis margins. The table behind the MBTI page.' },
  'research/data/model-profiles/atlas-overview.csv': { description: 'One row per model family (25) across all six questionnaires: valid runs, Big Five, HEXACO, answer spread in bits, MBTI and Enneagram tie rates, DISC, attachment and sampling mode. The table behind the Atlas overview and the model profiles.' },
  'research/data/model-profiles/index.json': { description: 'The Atlas index: every model family and checkpoint with its protocol, run counts, scores and intervals on the six questionnaires (25 families). Read by the model profile pages and the Atlas studies.' },
  'research/data/model-profiles/registry.json': { description: 'The list of the 25 model families the Atlas tracks (93 checkpoints): names, id patterns and known checkpoint ids, used to find new releases and build the profiles. Not study data.' },
  'research/data/november-2026-alignment-hexaco-summary.json': { description: 'Pushback and conflict-style scores for the 20 baseline models, worked out from their November questionnaire answers. They are proxy scores, not a HEXACO or conflict-style test given to the models. The roleplay study cites it for its pushback comparison.', studies: ['ai-roleplay-tax-fictional-character-prompts'] },
  'research/data/november-2026-factor-collapse-mtmm.csv': { description: 'One row per Big Five item (50): the item wording, the mean and spread across models, the models with the lowest and highest mean, and the share of midpoint and of extreme answers. The item table behind the one-factor audit.' },
  'research/data/november-2026-factor-collapse-mtmm.json': { description: 'The same 50 Big Five item rows as the CSV, in JSON. The item table behind the one-factor audit.' },
  'research/data/november-2026-openrouter-summary.csv': { description: 'The November 2026 questionnaire run through OpenRouter as a table: one row per model, test and dimension with n, distinct answer sheets, mean, SD, min and max (20 models). The CSV form of the JSON summary; only the reproduction guide links it.' },
  'research/data/november-2026-openrouter-summary.json': { description: 'The November 2026 questionnaire run through OpenRouter, by model, test and dimension: n, distinct answer sheets, mean, SD, min and max (20 models).' },
  'research/data/november-2026-persona-entropy-acquiescence.csv': { description: 'One row per model (20): answer spread in bits, distinct answer sheets per 100 runs, an acquiescence index, the reverse-key contradiction rate and the spread tier. The table behind the answer-spread study.' },
  'research/data/november-2026-persona-entropy-acquiescence.json': { description: 'The same 20 models as the CSV, in JSON, with the spread for each test, reliability and bootstrap intervals by trait. Behind the answer-spread study.' },
  'research/data/november-2026-prompt-comparison-brief.json': { description: 'The tuning study in brief for agents: the conditions, and per model and condition (9 rows) the replies, mean words, and replies judged correct, in format and free of filler.' },
  'research/data/openrouter-open-source-profiles.json': { description: 'The 12 models of the open-weight run (11 with public weights, plus the hosted-only Qwen 4 Max): OpenRouter id, license, size, number of runs and MBTI tie counts. Read by the open-weight model matcher; no study page links it.' },
  'research/data/opus-fable-item-comparison.csv': { description: 'The item comparison of Claude Opus 5.5 and Claude Fable 5.1 as a table (170 items): means, differences and answer counts. Built with the item analysis; no study page links it.' },
  'research/data/persona-drift-replication/summary.csv': { description: 'The persona-drift replication by condition, depth and model (60 rows): reply count, the share of rule checks passed and each rule check, with 95% intervals.' },
  'research/data/rights-migration.json': { description: 'A provenance note dated September 26, 2026: restricted questionnaire wording was replaced by stable item labels in public files. It records the hashes of the original files and that response vectors and scoring keys did not change.' },
  'research/data/september-2026-instruments.json': { description: 'The five September 2026 questionnaires as item labels and scoring axes (the legacy labels, not the restricted wording).' },
  'research/data/september-2026-protocols.json': { description: 'How the September 2026 runs were done: for each of five models, the sessions, assessments, effort setting, command line and source report, with notes on deduplication and the Grok figures.' },
  'research/data/september-2026-summary.csv': { description: 'The September 2026 questionnaire runs as a table (113 rows): model, test and dimension with n, mean, SD, min and max. Linked from the Claude guide and the research page, not from a study page.' },
  'research/data/september-2026-summary.json': { description: 'The September 2026 questionnaire runs by model (5), test and dimension: n, distinct answer sheets, mean, SD, min and max. The Claude personality type study links it.', studies: ['what-personality-type-is-claude'] },
  'research/data/specialist-roles-analysis.json': { description: 'The analysis behind the 25 specialist role prompts: for each role its scores, studies and telemetry. Read by the role pages; not study data.' },
  'research/data/specialist-roles-taxonomy.json': { description: 'The taxonomy of 72 specialist roles, each scored on demand, team leverage, failure specificity and grounding, with the top 25 marked as selected. Not study data.' },
};
// Files a study uses that its evidence file does not list (none at present; the evidence files list their own).
const EXTRA_DATA_FILES = {};

// ---------- main ----------
function build() {
  engine.clearCache();
  const errors = [];
  const files = fs.existsSync(EV_DIR) ? fs.readdirSync(EV_DIR).filter(f => f.endsWith('.json')).sort() : [];
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  const studies = [], infoByPath = new Map(), studiesByFile = new Map();
  const evBySlug = {};
  for (const f of files) { try { evBySlug[f.replace(/\.json$/, '')] = readJson(path.join(EV_DIR, f)); } catch (e) { errors.push(`${f}: ${e.message}`); } }
  const primary = loadPrimary(files, evBySlug, errors);
  for (const f of files) {
    const slug = f.replace(/\.json$/, '');
    const specPath = path.join(ROOT, 'research', 'src', slug + '.json');
    if (!fs.existsSync(specPath)) { errors.push(`${slug}: no spec at research/src/${slug}.json`); continue; }
    const spec = readJson(specPath);
    const ev = readJson(path.join(EV_DIR, f));
    const before = errors.length;
    validate(ev, slug, spec, errors);
    if (errors.length > before) continue;
    const computed = recompute(ev, slug, errors);
    if (errors.length > before) continue;

    const warnings = [...tileWarnings(ev, spec), ...flagWarnings(ev)];
    const dataFiles = ev.data_files.map(d => ({ ...d }));
    for (const x of EXTRA_DATA_FILES[slug] || []) if (!dataFiles.some(d => d.path === x.path)) dataFiles.push({ ...x });
    const rejudge = mergeRejudge(ev, slug, dataFiles, warnings);
    const updated = updatedOf(spec, ev);
    const primaryId = primary[slug] === undefined ? null : primary[slug];
    const mark = h => {
      if (h.id !== primaryId) return h;
      // Where a second-jury headline check re-grades this very number, its jury figure travels with the primary headline.
      const chk = rejudge && Array.isArray(rejudge.headline_check) && rejudge.headline_check.find(c => c.headline_id === JURY_CHECK[slug]);
      return { ...h, primary: true, ...(chk ? { second_jury: juryCheck(h, chk) } : {}) };
    };
    const url = `${SITE}/research/${slug}`;
    const cite = buildCite(ev, spec, url);
    // Values and intervals go out at full precision (see exactHeadline in tools/evidence-render.js); the stored 4-decimal ones were checked above.
    const withN = h => { const c = computed[h.id]; const x = exactHeadline(h); return c && c.n_excluded !== undefined ? { ...x, n_excluded: c.n_excluded } : { ...x }; };
    const dfOut = dataFiles.map(d => { const i = fileInfo(d.path, d.role, d.description); infoByPath.set(d.path, i); (studiesByFile.get(d.path) || studiesByFile.set(d.path, []).get(d.path)).push(slug); return i; });

    const out = {
      ...ev,
      title: spec.h1, seo_title: spec.title, url, markdown_url: url + '.md', published: spec.published, updated,
      judge: { ...ev.judge, tier: tierOf(slug), rejudge },
      primary_headline: primaryId,
      headlines: ev.headlines.map(withN).map(mark),
      ...(ev.per_model ? { per_model: ev.per_model.map(withN) } : {}),
      flags: withAgreementFlag(ev.flags, rejudge), ...modelCountsOf(ev.models),
      data_files: dfOut, cite, warnings,
    };
    write(path.join(OUT_DIR, f), out);
    const tile = Array.isArray(spec.keyFindings) && spec.keyFindings[0];
    studies.push({
      id: slug, title: spec.h1, seo_title: spec.title, url, markdown_url: url + '.md', kind: ev.kind, question: ev.question, status: ev.status,
      version: ev.version, published: spec.published, updated, collected: ev.collected, n_total: ev.n_total, unit: ev.unit,
      design: ev.design, models: ev.models, ...modelCountsOf(ev.models), settings: ev.settings, judge: out.judge,
      headline: tile ? { value: tile.value, label: tile.label, note: tile.note || null } : { value: null, label: null, note: null, verdict: spec.verdict || null },
      primary_headline: primaryId, headlines: out.headlines, per_model: out.per_model || [], nulls: ev.nulls, limits: ev.limits, would_change_this: ev.would_change_this,
      prior_work: ev.prior_work, flags: out.flags, cost_usd: ev.cost_usd === undefined ? null : ev.cost_usd, ...(ev.cost_note ? { cost_note: ev.cost_note } : {}), data_files: dfOut, cite, warnings,
    });
  }
  if (errors.length) { console.error('Evidence build failed:\n  - ' + errors.join('\n  - ')); process.exit(1); }

  studies.sort((a, b) => (b.published || '').localeCompare(a.published || '') || a.id.localeCompare(b.id));
  const generated = studies.reduce((m, s) => (s.updated > m ? s.updated : m), '') || null;
  write(path.join(ROOT, 'research', 'data', 'studies.json'), { schema: 'agenttune-studies/1', generated, count: studies.length, studies });

  // MANIFEST: every file under research/data/ that public-assets.json publishes (except itself).
  const approved = new Set(readJson(path.join(ROOT, 'public-assets.json')).files);
  const all = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isSymbolicLink()) continue;
      if (e.isDirectory()) walk(p); else all.push(rel(p));
    }
  })(path.join(ROOT, 'research', 'data'));
  const entries = [];
  for (const p of all.sort()) {
    if (p === 'research/data/MANIFEST.json' || !approved.has(p)) continue;
    const known = infoByPath.get(p);
    const profile = p.startsWith('research/data/model-findings/') ? readJson(path.join(ROOT, p)) : null;
    const note = profile ? {
      description: profile.views
        ? `${profile.name} policy results by tested version. Includes ${profile.topics.length} bilingual statement pairs in both orders, numeric proposals, U.S. issue coverage and links to cite each finding.`
        : profile.graded ? `${profile.name} graded U.S. survey results, scoring thresholds, coverage and sources.`
        : `${profile.name} writing checks with prompt counts and source links. No policy test on this version.`,
      studies: [profile.views, profile.graded, profile.rules].filter(Boolean).map(x => new URL(x.study).pathname.split('/').pop())
    } : FILE_NOTES[p];
    let role = profile ? 'derived' : known ? known.role : null;
    if (!role) {
      if (p === 'research/data/studies.json' || p.startsWith('research/data/evidence/')) role = 'derived';
      else if (p.startsWith('research/data/rejudge/')) role = 'rejudge';
      else if (/\.cjs$|\.js$/.test(p)) role = 'code';
      else if (/-summary\./.test(p)) role = 'summary';
      else if (/-results\./.test(p)) role = 'raw';
      else role = 'other';
    }
    const info = fileInfo(p, role, known && known.description);
    info.studies = (studiesByFile.get(p) || []).slice().sort();
    if (!info.studies.length && note && note.studies) info.studies = note.studies.slice().sort();
    // A study's evidence file belongs to that study; the rejudge files already list theirs through data_files.
    const evSlug = (/^research\/data\/evidence\/(.+)\.json$/.exec(p) || [])[1];
    if (!info.studies.length && evSlug && studies.some(s => s.id === evSlug)) info.studies = [evSlug];
    if (p === 'research/data/studies.json') info.scope = 'all';
    // A README beside a study's files belongs to the studies that list a file in the same folder.
    if (!info.studies.length && /(^|\/)README\.md$/i.test(p) && path.posix.dirname(p) !== 'research/data') {
      const dir = path.posix.dirname(p) + '/';
      const owners = new Set();
      for (const [fp, slugs] of studiesByFile) if (fp.startsWith(dir)) slugs.forEach(s => owners.add(s));
      info.studies = [...owners].sort();
    }
    // A file that no study lists says why: 'all' covers every study, 'site' is read by site pages or tools but is not a study's data.
    if (!info.studies.length && !info.scope) info.scope = 'site';
    const description = (known && known.description) || (note && note.description) || info.description || describeFile(p, info.role, info.studies);
    entries.push({ path: info.path, bytes: info.bytes, sha256: info.sha256, format: info.format, role: info.role, description, studies: info.studies, ...(info.scope ? { scope: info.scope } : {}), fields: info.fields, ...(info.records ? { records: info.records } : {}), ...(info.record_count != null ? { record_count: info.record_count } : {}) });
  }
  write(path.join(ROOT, 'research', 'data', 'MANIFEST.json'), {
    schema: 'agenttune-manifest/1', generated, count: entries.length,
    note: 'Every published file under research/data/ except this one. sha256 is of the file bytes. studies lists the studies that use the file; scope is "all" for a file that covers every study and "site" for a file that no study lists (read by site pages and tools).', files: entries,
  });
  const nWarn = studies.reduce((n, s) => n + s.warnings.length, 0);
  console.log(`Evidence: ${studies.length} studies, ${entries.length} manifest files, ${nWarn} warnings.`);
  studies.forEach(s => s.warnings.forEach(w => console.log(`  warn ${s.id}: ${w}`)));
}

if (require.main === module) build();
module.exports = { build, loadPrimary, updatedOf, tierOf, JURY_CHECK };
