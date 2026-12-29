#!/usr/bin/env node
'use strict';
/* Research index pages: /research/studies and /research/changelog.
 *
 * Writes (all generated, never hand-edited):
 *   research/studies.html + .md      "All studies at a glance": one sortable, filterable table
 *   research/changelog.html + .md    what changed and when, newest first, filter by type
 *   research/changelog.json          the same entries for machines
 *   research/changelog.xml           Atom feed of the same entries
 *
 * Study facts come from, in order of preference:
 *   1. research/data/studies.json (written by the evidence build, when present)
 *   2. research/evidence/<slug>.json (the hand-curated evidence file, when present)
 *   3. the study spec in research/src, tools/site-facts.json, the agent research briefs and
 *      the model-profile index. Anything those cannot supply is shown as "not recorded".
 *
 * Changelog entries come from research/changelog-src.json (hand entries), a "Published" entry
 * for every spec, and a "Revised" entry for every evidence revisions[] item after version 1.0.
 *
 * Called from tools/build-research.js; also exports the loaders so the research hub can show
 * the same numbers on its cards. Run alone with: node tools/build-research-index.js
 */
const fs = require('node:fs');
const path = require('node:path');
const { roundHalfEven, fixedHalfEven, pctFixed, checkValue } = require('./evidence-render.js');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://agent-tune.com';
const NOT_RECORDED = 'not recorded';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const strip = (s) => { let t = String(s).replace(/<[^>]*>/g, ''); while (/&amp;/.test(t)) t = t.replace(/&amp;/g, '&'); return t.replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); };
const slugify = (s) => strip(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = (iso, year = true) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return NOT_RECORDED;
  return `${MONTHS[+m[2] - 1]} ${+m[3]}${year ? ', ' + m[1] : ''}`;
};
const fmtRange = (c) => {
  if (!c || !c.start) return NOT_RECORDED;
  if (!c.end || c.end === c.start) return fmtDate(c.start);
  return c.start.slice(0, 4) === c.end.slice(0, 4) ? `${fmtDate(c.start, false)} to ${fmtDate(c.end)}` : `${fmtDate(c.start)} to ${fmtDate(c.end)}`;
};
const num = (n) => Number(n).toLocaleString('en-US');
// "256" + "two-turn test" -> "256 two-turn tests". Units already in the plural are left alone.
// The plural goes on the head noun, before any "(...)" or "; ..." gloss: "battery (230 items)" -> "batteries (230 items)".
const pluralUnit = (unit, n) => {
  if (n === 1) return unit;
  const m = /^([^(;]*?)(\s*[(;].*)$/.exec(unit);
  const head = (m ? m[1] : unit).trimEnd();
  const tail = m ? m[2] : '';
  if (/s$/.test(head)) return unit;
  const pl = /[^aeiou]y$/.test(head) ? head.slice(0, -1) + 'ies' : /(ch|sh|x|ss)$/.test(head) ? head + 'es' : head + 's';
  return pl + tail;
};

const KIND_LABEL = { experiment: 'Experiment', survey: 'Questionnaire survey', profile_overview: 'Profile overview', audit: 'Method audit' };
const KIND_PLURAL = { experiment: 'experiments', audit: 'method audits', survey: 'questionnaire surveys', profile_overview: 'profile overviews' };
const KIND_ORDER = ['experiment', 'audit', 'survey', 'profile_overview'];
const JUDGE_LABEL = { single_llm_judge: 'One LLM judge', jury_3_family: 'Three-family jury', deterministic: 'Deterministic checks', self_report: 'Self-report questionnaire', mixed: 'Mixed' };
const JUDGE_SHORT = { single_llm_judge: 'one LLM judge', jury_3_family: 'three-family jury', deterministic: 'deterministic checks', self_report: 'self-report', mixed: 'mixed judging' };
const TOPIC_LABEL = { behavioral: 'Behavior and prompts', forensics: 'Personality tests', profiles: 'Models and labs', evolution: 'Evolution and thinking' };
const FLAG_LABEL = {
  single_judge: 'One LLM judge', judge_family_overlap: 'Judge shares a family with a tested model', low_judge_agreement: 'Judge agreement below 0.67 on a headline label',
  small_cells: 'Some cells under 20', not_pre_specified: 'Exploratory, not pre-specified', one_run: 'One run, not replicated', ceiling_effect: 'Most cells at 0% or 100%',
  self_report_instrument: 'Questionnaire answers, not behavior', legacy_instrument: 'Adapted or substituted items', mixed_sampling: 'Settings differ across models'
};
// "pre_specified" (politics only) means the plan was committed to the public repo before data collection, not filed with an independent registry.
const STATUS_LABEL = { exploratory: 'Exploratory', pre_specified: 'Pre-specified (timestamped commit)', replication: 'Replication' };
// Judge tier (judge.tier in the evidence outputs), the tiers on /methods. judge.type stays as a secondary descriptor.
const TIER_LABEL = { jury: 'Three-family jury', two_judges: 'Two LLM judges, one American and one Chinese', single_judge: 'One LLM judge, re-graded by a second jury', computed: 'Computed directly' };
const TIER_ORDER = ['jury', 'two_judges', 'single_judge', 'computed'];
const TIER_FROM_JUDGE = { jury_3_family: 'jury', single_llm_judge: 'single_judge', deterministic: 'computed', self_report: 'computed' };
const TIER_JUDGE = { '3-family-orthogonal': 'jury_3_family', 'two-judges': 'mixed', 'single-judge': 'single_llm_judge', 'deterministic-self-report': 'self_report' };
const CHANGE_TYPES = {
  new_study: 'New study', revision: 'Revision', correction: 'Correction', data: 'Data', method: 'Method', site: 'Site'
};
const TYPE_ORDER = ['correction', 'revision', 'new_study', 'data', 'method', 'site'];

function readJson(root, rel, fallback = null) {
  const p = path.join(root, rel);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : fallback;
}

// ---------- study facts ----------
const isAtlas = (slug) => /^(ai-(mbti|enneagram|big-five|disc|attachment|hexaco)|ai-personality-rankings|what-personality-type)/.test(slug) && !/^ai-big-one/.test(slug);
const atlasKind = (slug) => (/^ai-(mbti|enneagram|big-five|disc|attachment|hexaco)/.test(slug) ? 'survey' : 'profile_overview');
const ATLAS_CSV = { 'ai-mbti-personalities': 'atlas-mbti.csv', 'ai-enneagram-personalities': 'atlas-enneagram.csv', 'ai-big-five-personalities': 'atlas-big-five.csv', 'ai-disc-personalities': 'atlas-disc.csv', 'ai-hexaco-personalities': 'atlas-hexaco.csv', 'ai-personality-rankings': 'atlas-overview.csv' };
// The five lab and cohort studies list their families in the Atlas template: read them there, so the index names the same families as the page.
const ATLAS_FILTER = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, 'models/src/atlas/_template.json'), 'utf8')).pages
  .filter((p) => p.kind === 'lab-cohort')
  .map((p) => [p.slug, (f) => p.families.includes(f.family_slug)]));

function formatPct(x) {
  const p = x * 100;
  const dec = (p > 0 && p < 10) || (p > 99 && p < 100) ? 1 : 0;
  return `${pctFixed(x, dec)}%`;
}
function formatHeadline(h) {
  if (!h) return null;
  const ci = Array.isArray(h.ci95) ? h.ci95 : null;
  // An interval over fewer than 5 units (2 release years, 2 extreme models) is not meaningful: say so instead of printing it.
  const units = h.metric === 'difference' ? (h.a && h.b ? Math.min(h.a.n, h.b.n) : null) : (h.n != null ? h.n : null);
  const tooFew = units != null && units < 5;
  let value;
  let ciText = null;
  let sort = Number(h.value);
  if (h.metric === 'mean' && h.scale === 'percent') {
    const p1 = (x) => `${pctFixed(x, 1)}%`;
    value = (/\bchange in\b/i.test(h.label || '') && Number(h.value) > 0 ? '+' : '') + p1(h.value);
    sort = Number(h.value) * 100;
    if (ci) ciText = `95% CI ${p1(ci[0])} to ${p1(ci[1])}`;
  } else if (h.metric === 'mean') {
    const dp = Math.abs(Number(h.value)) >= 10 ? 1 : 2;
    const f = (x) => fixedHalfEven(x, dp);
    value = f(h.value);
    if (ci) ciText = `95% CI ${f(ci[0])} to ${f(ci[1])}`;
  } else if (h.metric === 'difference') {
    const sign = h.value > 0 ? '+' : '';
    const pt = (x) => pctFixed(x, 1);
    const sg = (x) => (Number(pt(x)) > 0 ? '+' : '') + pt(x);
    value = `${sign}${pt(h.value)} points`;
    sort = Number(h.value) * 100;
    if (ci) ciText = `95% CI ${sg(ci[0])} to ${sg(ci[1])} points`;
  } else {
    value = formatPct(h.value);
    sort = Number(h.value) * 100;
    if (ci) ciText = `95% CI ${formatPct(ci[0])} to ${formatPct(ci[1])}`;
  }
  const kn = h.k != null && h.n != null && h.metric !== 'mean' && h.metric !== 'difference' ? `${num(h.k)} of ${num(h.n)}`
    : h.metric === 'difference' && h.a && h.b ? `${num(h.a.k)} of ${num(h.a.n)} vs ${num(h.b.k)} of ${num(h.b.n)}`
    : tooFew && h.metric === 'mean' ? `n = ${num(h.n)}` : null;
  const ciPart = tooFew ? 'interval not meaningful with fewer than 5 units' : (ciText || (ci ? null : h.ci_method === 'none' ? 'no interval' : '95% CI not recorded'));
  if (tooFew) ciText = null;
  const sjv = (v) => checkValue({ scale: h.second_jury.scale, note: '', description: '' }, v);
  // The jury figure alone, unless the check graded other counts than the headline: then both figures and the counts' basis.
  const sj = h.second_jury ? { check_id: h.second_jury.check_id, same: h.second_jury.same_conclusion === true, deterministic: h.second_jury.deterministic === true, basis: h.second_jury.basis || null, text: h.second_jury.basis ? `original ${sjv(h.second_jury.original)}, jury ${sjv(h.second_jury.jury)}` : sjv(h.second_jury.jury) } : null;
  return { id: h.id || null, label: h.label || '', value, detail: [kn, ciPart].filter(Boolean).join('; '), small: Boolean(h.small_n), few: h.small_n && h.n_unit ? `few ${h.n_unit}: ${h.n}` : null, nNote: h.n_note || null, secondJury: sj, ciText, sort: Number.isFinite(sort) ? sort : null };
}

// "7 of 9 checks hold" from the second-jury headline checks (an object merged in by the evidence build, or the path to the file).
function rejudgeSummary(e, root) {
  const rj = e && e.judge && e.judge.rejudge;
  if (!rj) return null;
  const data = typeof rj === 'object' ? rj : readJson(root, rj, null);
  const hc = data && Array.isArray(data.headline_check) ? data.headline_check : [];
  return hc.length ? { held: hc.filter((h) => h.same_conclusion === true).length, total: hc.length } : null;
}

function evidenceToRow(e, root = ROOT) {
  // Only the primary headline (research/evidence-primary.json, marked "primary": true in studies.json) stands for a study.
  const hl = (e.headlines || []).find((h) => h.primary) || (e.headline && e.headline.metric ? e.headline : null);
  const models = (e.models || []).map((m) => (typeof m === 'string' ? { id: m, label: m } : { id: m.id, label: m.label || m.id, note: m.note || null }));
  const judgeType = (e.judge && e.judge.type) || e.judge_type || null;
  return {
    kind: e.kind || null,
    question: e.question || null,
    status: e.status || null,
    version: e.version || null,
    collected: e.collected && e.collected.start ? { start: e.collected.start, end: e.collected.end || e.collected.start } : null,
    unit: e.unit || null,
    n: e.n_total != null ? e.n_total : e.n != null ? e.n : null,
    models: models.length ? models : null,
    modelCount: e.model_count != null ? e.model_count : Number.isFinite(e.models_main_count) ? e.models_main_count : models.length || null,
    modelsNote: e.models_note || null,
    judgeType,
    judgeTier: (e.judge && e.judge.tier) || null,
    secondJury: rejudgeSummary(e, root),
    updated: e.updated || null,
    flags: Array.isArray(e.flags) ? e.flags : null,
    headline: hl ? formatHeadline(hl) : null,
    dataFiles: (e.data_files || e.data || []).map((d) => (typeof d === 'string' ? { path: d, role: 'data' } : d)),
    cost: e.cost_usd != null ? e.cost_usd : null,
    revisions: Array.isArray(e.revisions) ? e.revisions : [],
    source: 'evidence'
  };
}

// Newest run first means the run's last day: a study that ran Nov 25 to Dec 21 sits with the December work, not the November.
const runEnd = (r) => (r.collected ? r.collected.end || r.collected.start : r.published) || '';
const loaded = new Map();
function loadStudies(root = ROOT) {
  if (loaded.has(root)) return loaded.get(root);
  const { CARD_COPY, cardTitle } = require('./research-hub');
  const src = path.join(root, 'research/src');
  const specs = fs.readdirSync(src).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')));
  const facts = readJson(root, 'tools/site-facts.json', { study_methods: {} });
  const briefs = readJson(root, 'research/data/november-2026-agent-research-briefs.json', { studies: [] }).studies;
  const briefBySlug = new Map(briefs.map((b) => [b.url.split('/').pop(), b]));
  const idx = readJson(root, 'research/data/model-profiles/index.json', { families: [] });
  const sj = readJson(root, 'research/data/studies.json', null);
  const sjList = !sj ? [] : Array.isArray(sj) ? sj : Array.isArray(sj.studies) ? sj.studies : Object.values(sj.studies || sj);
  const sjBySlug = new Map(sjList.filter((s) => s && (s.slug || s.id)).map((s) => [s.slug || s.id, s]));
  const exists = (rel) => fs.existsSync(path.join(root, rel));
  const primaryMap = readJson(root, 'research/evidence-primary.json', {});
  const num0 = (meta) => { const m = String(meta).match(/(\d[\d,]*)/); return m ? Number(m[1].replace(/,/g, '')) : null; };

  const rows = specs.map((sp) => {
    const copy = CARD_COPY[sp.slug];
    if (!copy) throw new Error('research index: no card copy for ' + sp.slug);
    const method = (facts.study_methods || {})[sp.slug] || {};
    const brief = briefBySlug.get(sp.slug);
    const atlas = isAtlas(sp.slug);
    const topics = copy.tags.split(/\s+/).filter((t) => TOPIC_LABEL[t]);
    // Fallback facts from the spec and the files around it.
    const pillNum = /([\d,]+)\s+([A-Za-z]+)\s*$/.exec(sp.pill || '') || /([\d,]+)\s+([A-Za-z]+)\b/.exec(sp.pill || '');
    let n = null;
    let unit = null;
    let models = null;
    let modelCount = null;
    let collected = null;
    const dataFiles = [];
    if (atlas) {
      const pick = ATLAS_FILTER[sp.slug];
      const fams = (idx.families || []).filter(pick || (() => true));
      const cps = fams.flatMap((f) => f.checkpoints || []);
      n = cps.reduce((a, c) => a + (c.n_valid || 0), 0) || null;
      unit = 'questionnaire runs';
      models = cps.map((c) => ({ id: c.checkpoint_id, label: c.pretty_name || c.checkpoint_id }));
      dataFiles.push({ path: 'research/data/model-profiles/index.json', role: 'raw' });
      if (ATLAS_CSV[sp.slug]) dataFiles.push({ path: 'research/data/model-profiles/' + ATLAS_CSV[sp.slug], role: 'summary' });
    } else {
      n = brief ? brief.sample_size : num0(copy.meta || '');
      const pn = pillNum ? Number(pillNum[1].replace(/,/g, '')) : null;
      const metaNum = num0(copy.meta || '');
      const unitWord = /([\d,]+)\s+([A-Za-z]+)/.exec(sp.pill || '');
      if (unitWord && Number(unitWord[1].replace(/,/g, '')) === n) unit = unitWord[2].toLowerCase();
      else if (pn === n && pillNum) unit = pillNum[2].toLowerCase();
      else if (metaNum === n) { const mu = /[\d,]+\s+([A-Za-z]+)/.exec(copy.meta || ''); if (mu) unit = mu[1].toLowerCase(); }
      if (brief) {
        models = (brief.models || []).map((m) => ({ id: m, label: m }));
        // A brief that gives one descriptive string ("20 ... models") is a count, not a list of names.
        const lead = models.length === 1 ? /^(\d+)\s/.exec(models[0].id) : null;
        if (lead) { modelCount = Number(lead[1]); models = null; }
        for (const [key, role] of [['raw_json_url', 'raw'], ['summary_csv_url', 'summary']]) {
          if (brief[key]) dataFiles.push({ path: brief[key].replace(SITE + '/', ''), role });
        }
        const raw = brief.raw_json_url ? readJson(root, brief.raw_json_url.replace(SITE + '/', ''), null) : null;
        const d = raw && (raw.collected ? String(raw.collected).slice(0, 10) : raw.generated_utc ? String(raw.generated_utc).slice(0, 10) : null);
        if (d) collected = { start: d, end: d };
      }
    }
    const judgeType = TIER_JUDGE[method.judging_tier] || null;
    const fallback = {
      kind: atlas ? atlasKind(sp.slug) : /^ai-(big-one|persona-entropy)/.test(sp.slug) ? 'audit' : 'experiment',
      question: strip(cardTitle(sp)),
      status: null,
      version: null,
      collected,
      unit,
      n,
      models: models && models.length ? models : null,
      modelCount: models && models.length ? models.length : modelCount,
      judgeType,
      flags: null,
      headline: (sp.keyFindings || [])[0] ? { label: strip(sp.keyFindings[0].label || ''), value: strip(sp.keyFindings[0].value), detail: '95% CI not recorded', small: false, ciText: null } : null,
      dataFiles,
      cost: null,
      revisions: [],
      source: 'spec'
    };
    // Layer evidence on top: the evidence file, then the compiled studies.json.
    const ev = readJson(root, `research/evidence/${sp.slug}.json`, null);
    let row = { ...fallback };
    for (const layer of [ev && evidenceToRow(ev, root), sjBySlug.has(sp.slug) && evidenceToRow(sjBySlug.get(sp.slug), root)]) {
      if (!layer) continue;
      for (const [k, v] of Object.entries(layer)) {
        if (v != null && !(Array.isArray(v) && !v.length && k !== 'revisions')) row[k] = v;
      }
      row.source = 'evidence';
    }
    if (!row.revisions.length && ev && Array.isArray(ev.revisions)) row.revisions = ev.revisions;
    // The table and cards show the primary headline only; a study with none (null in evidence-primary.json) shows its verdict sentence.
    if (ev) {
      const pid = primaryMap[sp.slug];
      // The built studies.json holds the headline at full precision (and its second-jury figure); the source file is the fallback.
      const built = sjBySlug.get(sp.slug);
      const ph = pid && ((built && (built.headlines || []).find((h) => h.id === pid)) || (ev.headlines || []).find((h) => h.id === pid));
      row.headline = ph ? formatHeadline(ph) : null;
    }
    if (!row.judgeTier) row.judgeTier = TIER_FROM_JUDGE[row.judgeType] || null;
    const lastRev = (row.revisions || []).reduce((m, r) => (r.date && r.date > m ? r.date : m), '');
    const updated = [sp.updated, sp.published, lastRev, row.updated].filter(Boolean).sort().pop();
    row.dataFiles = row.dataFiles.filter((d) => d.path && exists(d.path));
    return {
      slug: sp.slug, route: sp.route, title: strip(cardTitle(sp)), h1: strip(sp.h1).replace(/\.$/, ''), description: strip(sp.description || ''),
      verdict: strip(sp.verdict || ''), published: sp.published, topics, atlas, meta: copy.meta || '', ...row, updated
    };
  }).sort((a, b) => runEnd(b).localeCompare(runEnd(a)) || (b.collected ? b.collected.start : b.published).localeCompare(a.collected ? a.collected.start : a.published) || (b.n || 0) - (a.n || 0) || a.slug.localeCompare(b.slug));
  loaded.set(root, rows);
  return rows;
}

// ---------- shared page shell ----------
const CSS = `
  .rx-wrap { max-width: var(--content-max, 77.5rem); }
  .rx-intro { max-width: 46rem; }
  .rx-intro p, .rx-intro li { font-size: 16.5px; line-height: 1.62; }
  .rx-links { display: flex; flex-wrap: wrap; gap: 6px 22px; margin: 14px 0 0; padding: 0; list-style: none; font-size: 15px; }
  .rx-links a { color: var(--accent-text); text-underline-offset: 3px; }
  .rx-filters { display: flex; flex-wrap: wrap; gap: 14px 22px; align-items: flex-end; margin: 22px 0 8px; padding: 14px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
  .rx-filters label { display: block; font: 600 11px/1.2 var(--font-sans); letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); margin-bottom: 4px; }
  .rx-filters select { font: 400 14.5px/1.3 var(--font-sans); padding: 8px 10px; min-height: 40px; border: 1px solid var(--ink); border-radius: 2px; background: var(--surface); color: var(--ink); }
  .rx-filters .rx-check { display: flex; align-items: center; gap: 8px; min-height: 40px; font: 500 14.5px/1.3 var(--font-sans); text-transform: none; letter-spacing: 0; color: var(--ink); margin: 0; }
  .rx-filters .rx-check input { width: 18px; height: 18px; }
  .rx-filters button { font: 500 14.5px/1.3 var(--font-sans); min-height: 40px; padding: 0 14px; border: 1px solid var(--ink); border-radius: 2px; background: transparent; color: var(--ink); cursor: pointer; }
  .rx-filters button:hover { background: var(--surface); }
  .rx-status { font-size: 14px; color: var(--muted); margin: 8px 0 0; min-height: 1.4em; }
  .rx-tablewrap { position: relative; overflow-x: auto; margin: 12px 0 24px; }
  .rx-tablewrap:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .rx-table { width: 100%; min-width: 1080px; border-collapse: collapse; border-top: 1.5px solid var(--ink); border-bottom: 1.5px solid var(--ink); font: 400 13.5px/1.45 var(--font-sans); font-variant-numeric: tabular-nums lining-nums; background: transparent; }
  .rx-table caption { text-align: left; font-size: 14px; color: var(--muted); padding: 0 0 8px; caption-side: top; }
  .rx-table th, .rx-table td { text-align: left; vertical-align: top; padding: 10px 14px 10px 0; border-bottom: 1px solid var(--border-soft); }
  .rx-table thead th { font: 600 11px/1.3 var(--font-sans); letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--ink); background: var(--bg); vertical-align: bottom; }
  .rx-table thead th:first-child, .rx-table tbody th { position: sticky; left: 0; z-index: 1; box-shadow: 1px 0 0 var(--border-soft); }
  .rx-table thead th:first-child { z-index: 2; background: var(--bg); }
  .rx-table thead th button { all: unset; cursor: pointer; font: inherit; letter-spacing: inherit; text-transform: inherit; color: inherit; display: inline-flex; gap: 4px; align-items: center; min-height: 24px; }
  .rx-table thead th button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .rx-table thead th[aria-sort="ascending"] button::after { content: " \\2191"; }
  .rx-table thead th[aria-sort="descending"] button::after { content: " \\2193"; }
  .rx-table tbody th { font-weight: 600; background: var(--bg); min-width: 15rem; max-width: 19rem; }
  .rx-table tbody th a { color: var(--ink); text-underline-offset: 3px; }
  .rx-table tbody tr:last-child th, .rx-table tbody tr:last-child td { border-bottom: none; }
  .rx-table .rx-hl-label { color: var(--text); }
  .rx-table .rx-hl-val { font-size: 15px; }
  .rx-table .rx-hl-ci { display: block; font-size: 12.5px; color: var(--muted); margin-top: 2px; }
  .rx-table .rx-exp { font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; color: var(--muted); border: 1px solid var(--border); border-radius: 2px; padding: 0 5px; margin-left: 4px; white-space: nowrap; }
  .rx-table .rx-missing { color: var(--muted); }
  .rx-table details summary { cursor: pointer; text-decoration: underline dotted; text-underline-offset: 3px; }
  .rx-table details p { margin: 6px 0 0; font-size: 12.5px; max-width: 16rem; line-height: 1.4; }
  .rx-cite pre { white-space: pre-wrap; overflow-wrap: anywhere; font: 13.5px/1.55 var(--font-mono); margin: 0 0 14px; padding: 12px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 2px; }
  .cl-types { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 6px; padding: 0; list-style: none; }
  .cl-types button { font: 500 14px/1.2 var(--font-sans); min-height: 40px; padding: 0 14px; border: 1px solid var(--ink); border-radius: 2px; background: transparent; color: var(--ink); cursor: pointer; }
  .cl-types button[aria-pressed="true"] { background: var(--ink); color: var(--bg); }
  .cl-list { list-style: none; margin: 18px 0 0; padding: 0; max-width: 46rem; }
  .cl-more-wrap { margin: 24px 0; }
  .cl-more { font: 500 14.5px/1.3 var(--font-sans); min-height: 40px; padding: 0 14px; border: 1px solid var(--ink); border-radius: 2px; background: transparent; color: var(--ink); cursor: pointer; }
  .cl-more:hover { background: var(--surface); }
  .cl-item { padding: 18px 0; border-top: 1px solid var(--border); }
  .cl-item:first-child { border-top: 1.5px solid var(--ink); }
  .cl-meta { display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: baseline; font: 400 13px/1.4 var(--font-sans); color: var(--muted); }
  .cl-type { font: 600 11px/1 var(--font-sans); letter-spacing: 0.07em; text-transform: uppercase; color: var(--ink); border: 1px solid var(--ink); border-radius: 2px; padding: 3px 6px; }
  .cl-item h3 { font: 400 20px/1.25 var(--font-serif); margin: 8px 0 6px; letter-spacing: -0.01em; }
  .cl-item h3 a { color: inherit; text-decoration: none; }
  .cl-item h3 a:hover { text-decoration: underline; }
  .cl-item p { margin: 0 0 8px; font-size: 15.5px; line-height: 1.55; }
  .cl-ba { display: grid; grid-template-columns: max-content 1fr; gap: 4px 12px; margin: 8px 0; font-size: 14.5px; }
  .cl-ba dt { font-weight: 600; } .cl-ba dd { margin: 0; }
  .cl-studies { font-size: 13.5px; color: var(--muted); }
  .cl-studies a { color: var(--accent-text); }
  .rx-table .rx-verdict { color: var(--text); }
  @media (max-width: 700px) {
    .rx-filters > div, .rx-filters select { width: 100%; }
    .rx-table { min-width: 560px; }
    .rx-table .rx-lo { display: none; }
    .rx-table tbody th { min-width: 9rem; max-width: 11rem; }
    /* Wide enough that the question and headline wrap in a few lines; the table scrolls sideways instead. */
    .rx-table td:nth-child(3), .rx-table th:nth-child(3), .rx-table td:nth-child(4), .rx-table th:nth-child(4) { min-width: 15rem; }
    .rx-table td:nth-child(7), .rx-table th:nth-child(7) { min-width: 6rem; }
  }`;

function shell({ route, title, description, eyebrow, h1, dateline, tldr, ogAlt, body, headExtra = '', ld = [], crumb }) {
  const url = SITE + route;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)} | AgentTune Research</title>
  <meta name="description" content="${escAttr(description)}" />

  <meta property="og:title" content="${escAttr(title)}" />
  <meta property="og:description" content="${escAttr(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/hubs/research.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escAttr(ogAlt || title)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(title)}" />
  <meta name="twitter:description" content="${escAttr(description)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${SITE}/og/hubs/research.png" />

  <link rel="canonical" href="${url}" />
${headExtra}
${ld.map((o) => `  <script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}

  <script defer src="/consent.js" fetchpriority="low"></script>
  <link rel="stylesheet" href="/resources/fonts/fonts.css" />
  <link rel="stylesheet" href="/styles.css" />
  <style>${CSS}
  </style>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</head>
<body class="research-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <nav class="nav" aria-label="Primary"></nav>

    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/research">Research</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${esc(crumb)}</span>
    </nav>

    <main class="article-wrap rx-wrap" id="main" tabindex="-1">
      <section class="hero guide-prose" style="padding-bottom: 4px;">
        <p class="page-eyebrow">${esc(eyebrow)}</p>
        <h1 class="h-hero h-research-hero">${esc(h1)}</h1>
        <p class="guide-dateline">${dateline}</p>
        <div class="guide-tldr" role="note" aria-label="Summary">${tldr}</div>
      </section>
${body}
    </main>

    <footer class="footer">
      <span>AgentTune · Independent AI behavior research &amp; open templates (MIT) · Not affiliated with any AI lab.</span>
      <span class="footer-legal"><a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
    </footer>
  </div>
</body>
</html>
`;
}

const breadcrumbLd = (name, route) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: 'Research', item: SITE + '/research' },
    { '@type': 'ListItem', position: 3, name, item: SITE + route }
  ]
});

// ---------- /research/studies ----------
const missing = (t = NOT_RECORDED) => `<span class="rx-missing">${esc(t)}</span>`;

// A model named only for a side check or pilot carries its note, so the count of main models and the list agree.
const modelText = (m) => (m.note && /\bonly\b/i.test(m.note) && !/^part \d/i.test(m.note) ? `${m.label} (${m.note})` : m.label);
function studiesRow(r) {
  const kind = r.kind || 'experiment';
  const hl = r.headline;
  const hlCell = hl
    ? `<strong class="rx-hl-val">${esc(hl.value)}</strong> <span class="rx-hl-label">${esc(hl.label)}</span> <span class="rx-hl-ci">(${esc(hl.detail)})</span>${hl.small ? ` <span class="rx-exp">${hl.few ? esc(hl.few) : `exploratory, n under 20${hl.nNote ? `: ${esc(hl.nNote)}` : ''}`}</span>` : ''}${hl.secondJury ? `<span class="rx-hl-ci">${hl.secondJury.deterministic ? `Second jury: not needed, graded by code (${esc(hl.secondJury.text)})` : `Second jury${hl.secondJury.basis ? `, ${esc(hl.secondJury.basis)}` : ''}: ${esc(hl.secondJury.text)}, ${hl.secondJury.same ? 'same conclusion' : 'different conclusion'}`}</span>` : ''}`
    : r.verdict ? `<span class="rx-verdict">${esc(r.verdict)}</span>` : missing();
  const nCell = r.n != null ? `${num(r.n)} ${r.unit ? esc(pluralUnit(r.unit, r.n)) : missing('unit not recorded')}` : missing();
  const modelsCell = r.modelCount
    ? (r.models && r.models.length
      ? `<details><summary title="${escAttr(r.models.map(modelText).join(', '))}">${r.modelCount} models<span class="sr-only">: </span></summary><p>${esc(r.models.map(modelText).join(', '))}</p></details>`
      : `${r.modelCount} models`)
    : missing();
  const runCell = r.collected ? esc(fmtRange(r.collected)) : missing();
  const judgeCell = r.judgeTier ? esc(TIER_LABEL[r.judgeTier] || r.judgeTier) + (r.secondJury ? `<span class="sr-only">. </span><span class="rx-hl-ci">Second jury: ${r.secondJury.held} of ${r.secondJury.total} checks hold${r.headline && r.headline.id && !r.headline.secondJury ? '; the headline was not among them' : r.headline && r.headline.secondJury && r.headline.secondJury.deterministic ? '; the headline is counted by code and needs none' : ''}</span>` : '') : missing();
  const statusCell = r.status ? esc(STATUS_LABEL[r.status] || r.status) : missing();
  const flagsCell = r.flags ? `<span title="${escAttr(r.flags.map((f) => FLAG_LABEL[f] || f).join('; ') || 'No flags')}">${r.flags.length}</span>` : missing();
  const data = r.dataFiles.length
    ? (() => {
      // Two files with the same role are told apart by what the file holds (Raw data (responses), Raw data (judgments)), else by number.
      // Every link also names its study for a screen reader, so a list of links reads differently from row to row.
      const roleLabel = (d) => (d.role === 'raw' ? 'Raw data' : d.role === 'summary' ? 'Summary' : d.role === 'shared' ? 'Shared data' : d.role === 'rejudge' ? 'Second jury' : d.role === 'rejudge_labels' ? 'Second jury labels' : d.role === 'replication' ? 'Replication' : 'Data');
      const holds = (d) => (/(responses|judgments|results|summary|instrument|models|numbers|labels|agreement|explorer|briefs)\.(?:json|csv)$/.exec(String(d.path)) || [])[1] || null;
      const shown = r.dataFiles.slice(0, 3), seen = {};
      const total = shown.reduce((m, d) => { const l = roleLabel(d); m[l] = (m[l] || 0) + 1; return m; }, {});
      const kinds = shown.reduce((m, d) => { const l = roleLabel(d), k = holds(d); (m[l] = m[l] || []).push(k); return m; }, {});
      const distinct = (l) => kinds[l].every((k) => k) && new Set(kinds[l]).size === kinds[l].length;
      return shown.map((d) => {
        const l = roleLabel(d); seen[l] = (seen[l] || 0) + 1;
        const text = total[l] > 1 ? (distinct(l) ? `${l} (${holds(d)})` : `${l} ${seen[l]}`) : l;
        return `<a href="/${escAttr(d.path)}">${esc(text)}<span class="sr-only"> for ${esc(r.h1)}</span></a>`;
      }).join('<br>');
    })()
      + (r.dataFiles.length > 3 ? `<br><a href="/research/${escAttr(r.slug)}#run-card">${r.dataFiles.length - 3} more files</a>` : '')
    : missing();
  const questionnaire = kind === 'survey' || kind === 'profile_overview';
  return `<tr data-kind="${kind}" data-judge="${r.judgeTier || 'unknown'}" data-topics="${r.topics.join(' ')}" data-questionnaire="${questionnaire ? 1 : 0}">
<th scope="row" data-sort="${escAttr(r.h1.toLowerCase())}"><a href="${r.route}">${esc(r.h1)}</a></th>
<td data-sort="${escAttr((KIND_LABEL[kind] || kind).toLowerCase())}">${esc(KIND_LABEL[kind] || kind)}</td>
<td>${esc(r.question || NOT_RECORDED)}</td>
<td>${hlCell}</td>
<td data-sort="${r.n != null ? r.n : -1}">${nCell}</td>
<td class="rx-lo" data-sort="${r.modelCount || 0}">${modelsCell}</td>
<td data-sort="${r.collected ? runEnd(r) : ''}">${runCell}</td>
<td data-sort="${TIER_ORDER.indexOf(r.judgeTier)}">${judgeCell}</td>
<td class="rx-lo" data-sort="${escAttr((STATUS_LABEL[r.status] || r.status || '').toLowerCase())}">${statusCell}</td>
<td class="rx-lo" data-sort="${r.flags ? r.flags.length : -1}">${flagsCell}</td>
<td class="rx-lo">${data}</td>
</tr>`;
}

const TABLE_SCRIPT = `
(function(){
  var table=document.getElementById('studies-table'); if(!table) return;
  var body=table.tBodies[0], rows=[].slice.call(body.rows), form=document.getElementById('studies-filters');
  var status=document.getElementById('studies-status'), hideQ=document.getElementById('f-hide-questionnaire');
  var sel={kind:document.getElementById('f-kind'),judge:document.getElementById('f-judge'),topic:document.getElementById('f-topic')};
  form.hidden=false;
  function show(){
    var shown=0;
    rows.forEach(function(r){
      var ok=(!hideQ.checked||r.dataset.questionnaire==='0')&&(!sel.kind.value||r.dataset.kind===sel.kind.value)&&(!sel.judge.value||r.dataset.judge===sel.judge.value)&&(!sel.topic.value||(' '+r.dataset.topics+' ').indexOf(' '+sel.topic.value+' ')>-1);
      r.hidden=!ok; if(ok) shown++;
    });
    status.textContent='Showing '+shown+' of '+rows.length+' studies.';
  }
  form.addEventListener('change',show);
  form.addEventListener('reset',function(){setTimeout(show,0);});
  form.addEventListener('submit',function(e){e.preventDefault();});
  var heads=[].slice.call(table.tHead.rows[0].cells);
  heads.forEach(function(th,i){
    if(th.hasAttribute('data-nosort')) return;
    var label=th.textContent;
    var b=document.createElement('button'); b.type='button'; b.textContent=label; th.textContent=''; th.appendChild(b); th.setAttribute('aria-sort','none');
    var numeric=rows.some(function(r){var v=r.cells[i].getAttribute('data-sort'); return v!==null&&v!==''&&!isNaN(+v);});
    function key(r){var c=r.cells[i],v=c.getAttribute('data-sort'); if(v===null) v=c.textContent.trim(); if(numeric){return (v===''||isNaN(+v))?-Infinity:+v;} return String(v).toLowerCase();}
    b.addEventListener('click',function(){
      var dir=th.getAttribute('aria-sort')==='ascending'?'descending':'ascending';
      heads.forEach(function(o){if(o.hasAttribute('aria-sort')) o.setAttribute('aria-sort','none');});
      th.setAttribute('aria-sort',dir);
      var before=rows.slice();
      rows.sort(function(a,c){var x=key(a),y=key(c),d=x<y?-1:x>y?1:0; return dir==='ascending'?d:-d;});
      var moved=rows.some(function(r,j){return r!==before[j];});
      rows.forEach(function(r){body.appendChild(r);});
      status.textContent=moved?'Sorted by '+label.toLowerCase()+', '+dir+'.':'Rows are already in this order for '+label.toLowerCase()+'.';
    });
  });
  show();
})();`;

function buildStudiesPage(rows, root = ROOT) {
  const total = rows.length;
  const byKind = (k) => rows.filter((r) => r.kind === k).length;
  const atlasN = rows.filter((r) => r.atlas).length;
  // Every count below is derived from the rows, so the prose and the table cannot disagree.
  const interventions = byKind('experiment') + byKind('audit');
  const questionnaires = byKind('survey') + byKind('profile_overview');
  if (interventions + questionnaires !== total) throw new Error(`studies page: kinds sum to ${interventions + questionnaires}, not ${total}`);
  const atlasQuestionnaires = rows.filter((r) => r.atlas && (r.kind === 'survey' || r.kind === 'profile_overview')).length;
  if (atlasQuestionnaires !== atlasN) throw new Error(`studies page: ${atlasN} Atlas pages but ${atlasQuestionnaires} are questionnaire pages`);
  const withEvidence = rows.filter((r) => r.source === 'evidence').length;
  const judgeOptions = TIER_ORDER.filter((k) => rows.some((r) => r.judgeTier === k));
  const kindOptions = KIND_ORDER.filter((k) => rows.some((r) => r.kind === k));
  const newest = rows.reduce((a, r) => (r.updated > a ? r.updated : a), '');
  const kindText = KIND_ORDER.filter((k) => byKind(k)).map((k) => `${byKind(k)} ${KIND_PLURAL[k]}`).join(', ');
  const select = (id, label, opts) => `<div><label for="${id}">${label}</label><select id="${id}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select></div>`;
  // [heading, extra attributes]: Data holds links only and Headline mixes percents, points, scores and bits, so neither has a sort button; the lo columns are hidden on phones.
  const heads = [['Study', ''], ['Kind', ''], ['Question', ''], ['Headline number and 95% CI', ' data-nosort="1"'], ['n and unit', ''], ['Models', ' class="rx-lo"'], ['Run date', ''], ['Judge', ''], ['Status', ' class="rx-lo"'], ['Flags', ' class="rx-lo"'], ['Data', ' class="rx-lo" data-nosort="1"']];
  const body = `
      <section class="rx-intro guide-prose" aria-labelledby="what-counts">
        <h2 id="what-counts">What counts as a study here</h2>
        <p>A study is a page with a stated question, a stated sample, a method and data you can download. There are ${total}. ${interventions} are experiments or method audits that ask what changes an AI model's replies. ${questionnaires} are questionnaire pages (${byKind('survey')} surveys and ${byKind('profile_overview')} profile overviews), ${atlasN} of which are Personality Atlas pages: they report how model checkpoints answered standard questionnaires, and they do not test an intervention. By kind: ${kindText}.</p>
        <p>Questionnaire scores describe how a model answered under one protocol. They are not traits or inner states. <a href="/methods#what-we-measure">Methods and validity</a> explains why.</p>
        <h3 id="how-to-read-ci">How to read the interval</h3>
        <p>A 95% interval (95% CI) is the range of true values that the sample cannot rule out. Rates use Wilson intervals, means use a bootstrap, and differences use Newcombe's method. A wide interval means the sample is small, even when the percentage looks exact. Cells with fewer than 20 observations are marked exploratory. A number that rests on fewer than 20 companies or questions says so instead, for example “few companies”.</p>
        <p>For most studies the interval covers sampling noise in the replies we drew. In the four American and Chinese AI studies it shows how far a number moves when the companies are drawn again, and a count of companies or questions has none. It does not cover the choice of prompts, judge or models, and repeats of one task are not independent, so intervals on those designs are too narrow. We apply no multiple-comparison correction across the ${total} studies. Where a study page has not yet been given its interval, the table says "95% CI not recorded" rather than guessing.</p>
        ${withEvidence < total ? `<p>${withEvidence} of ${total} studies ${withEvidence === 1 ? 'has' : 'have'} a full evidence file so far. For the rest, this table shows what the study page and its data already state; every field that is missing says "not recorded".</p>` : ''}
        <ul class="rx-links">
          <li><a href="/research/changelog">Changelog</a></li>
          <li><a href="/methods">Methods and validity</a></li>
          <li><a href="/research/data/studies.json">This table as JSON</a></li>
          <li><a href="/research/data/MANIFEST.json">Data manifest</a></li>
          <li><a href="#how-to-cite">How to cite</a></li>
        </ul>
      </section>

      <section aria-labelledby="table-heading">
        <h2 class="sr-only" id="table-heading">All ${total} studies</h2>
        <form class="rx-filters" id="studies-filters" data-research-filter aria-label="Filter the studies table" hidden>
          ${select('f-kind', 'Kind', kindOptions.map((k) => [k, KIND_LABEL[k]]))}
          ${select('f-judge', 'Judge', judgeOptions.map((k) => [k, TIER_LABEL[k]]))}
          ${select('f-topic', 'Topic', Object.entries(TOPIC_LABEL))}
          <div><label class="rx-check"><input type="checkbox" id="f-hide-questionnaire" /> Hide questionnaire pages</label></div>
          <div><button type="reset">Clear filters</button></div>
        </form>
        <p class="rx-status" id="studies-status" role="status" aria-live="polite"></p>
        <div class="rx-tablewrap" role="region" aria-label="All studies table, scrolls sideways on narrow screens" tabindex="0">
          <table class="rx-table" id="studies-table">
            <caption>All ${total} studies, newest run first. Select a column heading to sort when scripts are on.</caption>
            <thead><tr>${heads.map(([h, attrs]) => `<th scope="col"${attrs}>${h}</th>`).join('')}</tr></thead>
            <tbody>
${rows.map(studiesRow).join('\n')}
            </tbody>
          </table>
        </div>
        <p class="rx-status">Run date is when the replies were collected, as recorded in the raw data or the evidence file. Headline is the one number the study's answer line rests on, with its interval; "not meaningful" means fewer than 5 units, too few for an interval. Judge is who graded the replies: a three-family jury, two LLM judges (one American, one Chinese), one LLM judge that a second jury re-graded, or computed directly from counts and code checks. Pre-specified means the plan was committed to the public repo before data collection; it was not filed with an independent registry. Flags count the caveats listed on the study page.</p>
      </section>

      <section class="rx-cite guide-prose" id="how-to-cite" aria-labelledby="cite-heading">
        <h2 id="cite-heading">How to cite</h2>
        <p>Cite the study page and its version, and name the model versions and the number of replies behind the number you quote.</p>
        <pre>Huang, B. (YYYY, Month D). [Study title] (Version [n]) [Technical report]. AgentTune. https://agent-tune.com/research/[study-slug]</pre>
        <p>Each study page's cite box gives the exact date and version.</p>
        <p>To cite this table (dated by its newest study update):</p>
        <pre>Huang, B. (${newest ? `${newest.slice(0, 4)}, ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(newest.slice(5, 7)) - 1]} ${Number(newest.slice(8, 10))}` : '2026'}). All studies at a glance [Technical report]. AgentTune. https://agent-tune.com/research/studies</pre>
        <p>The same rows are in <a href="/research/data/studies.json">studies.json</a>. Each data file's size and sha256 are in the <a href="/research/data/MANIFEST.json">manifest</a>. More on reuse and licenses: <a href="/about#cite-h2">how to cite and what you can reuse</a>.</p>
        <p>Corrections: <!--email_off--><a href="mailto:hello@agent-tune.com">hello@agent-tune.com</a><!--/email_off-->. Each one is logged in the <a href="/research/changelog">changelog</a>.</p>
      </section>
      <script>${TABLE_SCRIPT}
      </script>`;
  const ld = [
    breadcrumbLd('All studies at a glance', '/research/studies'),
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'All studies at a glance', url: SITE + '/research/studies',
      description: `One table of all ${total} AgentTune studies with kind, headline number and 95% interval, sample, models, run date, judge, status and data links.`,
      isPartOf: { '@type': 'WebSite', name: 'AgentTune', url: SITE + '/' },
      author: { '@type': 'Person', name: 'Bernard Huang', url: SITE + '/about/bernard-huang' },
      mainEntity: { '@type': 'ItemList', numberOfItems: total, itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.h1, url: SITE + r.route })) }
    }
  ];
  return shell({
    route: '/research/studies', crumb: 'All studies',
    title: 'All studies at a glance',
    description: `All ${total} AgentTune studies in one table: question, headline number with 95% interval, sample size, models, run date, judge, status and data. Sort and filter.`,
    eyebrow: 'Research', h1: 'All studies at a glance.',
    dateline: `${total} studies${newest ? ` · Updated <time datetime="${newest}">${fmtDate(newest)}</time>` : ''}`,
    tldr: `<strong>One table, every study.</strong> Each row gives the question, the headline number with its 95% interval (or the main finding, for overviews with no single number), how many tests and of what, which models, when the replies were collected, who graded them and where the data is. Missing facts say "not recorded".`,
    body, ld, ogAlt: 'All AgentTune studies at a glance'
  });
}

// ---------- /research/changelog ----------
function loadChangelog(root = ROOT, rows = loadStudies(root)) {
  const src = readJson(root, 'research/changelog-src.json', { entries: [] });
  const entries = [];
  const used = new Set();
  const anchor = (date, type, key) => {
    let id = `${date}-${type}-${slugify(key)}`.replace(/-+$/, '');
    let n = 2;
    const base = id;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    return id;
  };
  for (const e of src.entries || []) {
    if (!e.date || !CHANGE_TYPES[e.type] || !e.title) throw new Error('changelog-src.json: every entry needs date, a known type and title: ' + JSON.stringify(e).slice(0, 120));
    entries.push({ date: e.date, type: e.type, studies: e.studies || [], title: e.title, detail: e.detail || '', before: e.before || null, after: e.after || null, origin: 'hand', id: anchor(e.date, e.type, e.title) });
  }
  const byslug = new Map(rows.map((r) => [r.slug, r]));
  for (const r of rows) {
    // The spec description is today's wording and may describe later events (a second jury, a replication, a correction). The
    // "Published" row must say what was published on that date, so it carries the version 1.0 summary when the evidence file
    // keeps one. A study that has been revised since and kept no version 1.0 summary says only that it was published; the
    // current summary belongs to its revision rows.
    const v10 = (r.revisions || []).find((rev) => String(rev.version) === '1.0' && rev.summary);
    const revisedSince = r.version && String(r.version) !== '1.0';
    const detail = v10 ? v10.summary : revisedSince ? 'Published (version 1.0). The summary as first published was not stored. Later changes to this study are listed in its own revision entries.' : r.description;
    entries.push({ date: r.published, type: 'new_study', studies: [r.slug], title: `Published: ${r.h1}`, detail, before: null, after: null, origin: 'spec', id: anchor(r.published, 'new_study', r.slug) });
    for (const rev of r.revisions || []) {
      if (!rev.date || (String(rev.version) === '1.0' && /first published/i.test(rev.change || ''))) continue;
      entries.push({ date: rev.date, type: /correct/i.test(rev.type || '') ? 'correction' : 'revision', studies: [r.slug], title: rev.title ? `${rev.title}${rev.version ? ' (version ' + rev.version + ')' : ''}` : `Revised${rev.version ? ' to version ' + rev.version : ''}: ${r.h1}`, detail: rev.change || '', before: rev.before || null, after: rev.after || null, origin: 'evidence', id: anchor(rev.date, 'revision', r.slug + (rev.version || '')) });
    }
  }
  const order = (t) => TYPE_ORDER.indexOf(t);
  entries.sort((a, b) => b.date.localeCompare(a.date) || (a.origin === 'hand' ? -1 : 0) - (b.origin === 'hand' ? -1 : 0) || order(a.type) - order(b.type) || a.title.localeCompare(b.title));
  for (const e of entries) for (const s of e.studies) if (!byslug.has(s)) throw new Error(`changelog entry "${e.title}" names unknown study ${s}`);
  return entries;
}

const CL_SCRIPT = `
(function(){
  var list=document.getElementById('changelog-list'); if(!list) return;
  var bar=document.getElementById('changelog-types'), status=document.getElementById('changelog-status');
  var more=document.getElementById('changelog-more'), PAGE=25;
  var items=[].slice.call(list.children), type='', label='', all=false;
  bar.hidden=false;
  function render(){
    var match=0, shown=0;
    items.forEach(function(li){
      var ok=!type||li.dataset.type===type, show=false;
      if(ok){match++; if(all||shown<PAGE){show=true; shown++;}}
      li.hidden=!show;
    });
    status.textContent='Showing '+shown+' of '+items.length+' entries'+(type?' of type '+label+'.':'.');
    if(more){more.hidden=shown>=match; more.textContent='Show older entries ('+(match-shown)+')';}
  }
  bar.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    [].slice.call(bar.querySelectorAll('button')).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    type=b.dataset.type; label=b.textContent.replace(/ \\(\\d+\\)$/,'');
    render();
  });
  if(more) more.addEventListener('click',function(){all=true; render();});
  if(location.hash.length>1) all=true;
  render();
})();`;

function buildChangelogPage(entries, rows) {
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const counts = Object.fromEntries(TYPE_ORDER.map((t) => [t, entries.filter((e) => e.type === t).length]));
  const newest = entries.length ? entries[0].date : '';
  const typeBtns = [`<li><button type="button" data-type="" aria-pressed="true">All (${entries.length})</button></li>`]
    .concat(TYPE_ORDER.filter((t) => counts[t]).map((t) => `<li><button type="button" data-type="${t}" aria-pressed="false">${CHANGE_TYPES[t]} (${counts[t]})</button></li>`)).join('\n          ');
  const item = (e) => `<li class="cl-item" id="${e.id}" data-type="${e.type}">
<div class="cl-meta"><span class="cl-type">${CHANGE_TYPES[e.type]}</span><time datetime="${e.date}">${fmtDate(e.date)}</time></div>
<h3><a href="#${e.id}">${esc(e.title)}</a></h3>
${e.detail ? `<p>${esc(e.detail)}</p>` : ''}${e.before || e.after ? `<dl class="cl-ba">${e.before ? `<dt>Before</dt><dd>${esc(e.before)}</dd>` : ''}${e.after ? `<dt>After</dt><dd>${esc(e.after)}</dd>` : ''}</dl>` : ''}
${e.studies.length ? `<p class="cl-studies">${e.studies.length > 1 ? 'Studies' : 'Study'}: ${e.studies.map((s) => `<a href="/research/${s}">${esc(bySlug.get(s).title)}</a>`).join(', ')}</p>` : ''}
</li>`;
  const body = `
      <section class="rx-intro guide-prose" aria-labelledby="cl-intro">
        <h2 id="cl-intro">What this page records</h2>
        <p>Every new study, revision, correction, data change, method change and site change to the research pages, newest first. A revision says what changed and, when a number moved, what it was before and after. Entries marked "Published" and "Revised" are built from each study's own dates and evidence file. The rest are written by hand.</p>
        <ul class="rx-links">
          <li><a href="/research/changelog.xml">Atom feed</a></li>
          <li><a href="/research/changelog.json">JSON</a></li>
          <li><a href="/research/studies">All studies at a glance</a></li>
          <li><a href="/methods#disclosures">Corrections policy</a></li>
        </ul>
        <ul class="cl-types" id="changelog-types" aria-label="Filter by type" hidden>
          ${typeBtns}
        </ul>
        <p class="rx-status" id="changelog-status" role="status" aria-live="polite"></p>
      </section>
      <ol class="cl-list" id="changelog-list" aria-label="Changelog entries, newest first">
${entries.map(item).join('\n')}
      </ol>
      <p class="cl-more-wrap"><button type="button" class="cl-more" id="changelog-more" hidden>Show older entries</button></p>
      <script>${CL_SCRIPT}
      </script>`;
  const ld = [breadcrumbLd('Changelog', '/research/changelog')];
  const alt = `  <link rel="alternate" type="application/atom+xml" title="AgentTune research changelog (Atom)" href="${SITE}/research/changelog.xml" />\n  <link rel="alternate" type="application/json" title="AgentTune research changelog (JSON)" href="${SITE}/research/changelog.json" />`;
  return shell({
    route: '/research/changelog', crumb: 'Changelog', title: 'Research changelog',
    description: 'What changed on AgentTune research pages and when: new studies, revisions, corrections, data, method and site changes, newest first.',
    eyebrow: 'Research', h1: 'Research changelog',
    dateline: `${entries.length} entries${newest ? ` · Latest <time datetime="${newest}">${fmtDate(newest)}</time>` : ''}`,
    tldr: '<strong>Nothing changes quietly.</strong> When a number, a method or a claim on a study page changes, it is logged here with the date. Corrections go to <!--email_off--><a href="mailto:hello@agent-tune.com">hello@agent-tune.com</a><!--/email_off-->.',
    body, headExtra: alt, ld, ogAlt: 'AgentTune research changelog'
  });
}

function buildChangelogJson(entries) {
  return JSON.stringify({
    schema: 'agenttune-changelog/1',
    url: SITE + '/research/changelog',
    types: CHANGE_TYPES,
    entries: entries.map((e) => ({ id: e.id, url: `${SITE}/research/changelog#${e.id}`, date: e.date, type: e.type, type_label: CHANGE_TYPES[e.type], studies: e.studies, title: e.title, detail: e.detail, before: e.before, after: e.after }))
  }, null, 2) + '\n';
}

function buildChangelogAtom(entries) {
  const xml = (s) => esc(s).replace(/"/g, '&quot;');
  const updated = entries.length ? `${entries[0].date}T12:00:00Z` : '2026-12-21T12:00:00Z';
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>AgentTune research changelog</title>
  <subtitle>New studies, revisions, corrections, data, method and site changes on AgentTune research pages.</subtitle>
  <link href="${SITE}/research/changelog.xml" rel="self" type="application/atom+xml"/>
  <link href="${SITE}/research/changelog" rel="alternate" type="text/html"/>
  <id>${SITE}/research/changelog</id>
  <updated>${updated}</updated>
  <author>
    <name>Bernard Huang</name>
    <uri>${SITE}/about/bernard-huang</uri>
  </author>
${entries.map((e) => `  <entry>
    <title>${xml(CHANGE_TYPES[e.type] + ': ' + e.title)}</title>
    <link href="${SITE}/research/changelog#${e.id}" rel="alternate" type="text/html"/>
    <id>${SITE}/research/changelog#${e.id}</id>
    <published>${e.date}T12:00:00Z</published>
    <updated>${e.date}T12:00:00Z</updated>
    <category term="${e.type}" label="${xml(CHANGE_TYPES[e.type])}"/>
    <summary>${xml([e.detail, e.before ? 'Before: ' + e.before : '', e.after ? 'After: ' + e.after : ''].filter(Boolean).join(' '))}</summary>
  </entry>`).join('\n')}
</feed>
`;
}

// ---------- write ----------
function build(root = ROOT) {
  const { enhance, markdown } = require('./enhance-pages');
  const rows = loadStudies(root);
  const entries = loadChangelog(root, rows);
  const out = (rel, text) => fs.writeFileSync(path.join(root, rel), text);
  for (const [slug, html] of [['studies', buildStudiesPage(rows, root)], ['changelog', buildChangelogPage(entries, rows)]]) {
    out(`research/${slug}.html`, html);
    out(`research/${slug}.md`, markdown(enhance(html, `research/${slug}.html`), `${SITE}/research/${slug}`));
  }
  out('research/changelog.json', buildChangelogJson(entries));
  out('research/changelog.xml', buildChangelogAtom(entries));
  console.log(`Research index: studies table (${rows.length} rows), changelog (${entries.length} entries).`);
}

module.exports = { pluralUnit, num, evidenceToRow, formatHeadline, loadStudies, loadChangelog, build, fmtDate, fmtRange, KIND_LABEL, JUDGE_LABEL, JUDGE_SHORT, TIER_LABEL, TIER_ORDER, STATUS_LABEL, TOPIC_LABEL, CHANGE_TYPES, buildStudiesPage, buildChangelogPage };

if (require.main === module) build();
