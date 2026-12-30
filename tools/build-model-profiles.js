#!/usr/bin/env node
'use strict';
/* Builds /models/index.html and /models/<family>.{html,md} from:
 *   1. Live specs (models/src/<family>.json) + live scored data (research/data/model-profiles/<family>.json)
 *   2. Deterministic Stage 0 fixtures (models/src/_fixtures/<family>.{spec,dataset}.json)
 *      whenever live family datasets do not yet exist (or --fixture is passed).
 *
 * 8-section plain-language, results-first layout (v3.2):
 *   1. Hero (plain title, goal_intro, friendly disclaimer)
 *   2. <Latest> at a glance (6 plain summary cards + simple visual bars)
 *   3. How <Family> has changed, version by version (table + 4 charts + narrative)
 *   4. What stands out (4-6 plain insights)
 *   5. How to get the best out of <Family> (plain second-person tips + links)
 *   6. How <Family> compares (peer comparison table + consistency & attachment charts)
 *   7. The fine print: how we tested and what the numbers mean (all technical metrics,
 *      CIs, H_MM, Crystalline tiers, BAI, Track B k/3 + Wilson CIs, provenance, 4-pt epistemic ledger)
 *   8. Raw data, agent brief & FAQ
 */

const fs = require('node:fs');
const path = require('node:path');
const { buildPage, datesFor } = require('./build-guides');
const { enhance, markdown } = require('./enhance-pages');
const { published, familyEvidence } = require('./model-profiles/records');
const { pilot } = require('./model-profiles/pilot');
const renderCharts = require('./model-profiles/render-charts');
const siteFacts = JSON.parse(fs.readFileSync(path.join(__dirname, 'site-facts.json'), 'utf8')).counts;

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'models', 'src');
const FIXTURE_DIR = path.join(SRC_DIR, '_fixtures');
const DATA_DIR = path.join(ROOT, 'research', 'data', 'model-profiles');
const OUT_DIR = path.join(ROOT, 'models');
const TRAIT_DEFS_PATH = path.join(SRC_DIR, '_trait-definitions.json');
const TRAIT_DEFS = fs.existsSync(TRAIT_DEFS_PATH)
  ? JSON.parse(fs.readFileSync(TRAIT_DEFS_PATH, 'utf8'))
  : {};
const SITE = 'https://agent-tune.com';

const BANNED_SYNTHETIC_TERMS = [
  'november-2026-alignment-hexaco-summary.json',
  'hexaco_h_proxy',
  'order_score',
  'dnd_alignment'
];

const ROSTER_25 = [
  { slug: 'claude-fable', name: 'Claude Fable', phase: 'A', tier: 'Proprietary', count: 3 },
  { slug: 'claude-opus', name: 'Claude Opus', phase: 'A', tier: 'Proprietary', count: 5 },
  { slug: 'claude-sonnet', name: 'Claude Sonnet', phase: 'A', tier: 'Proprietary', count: 4 },
  { slug: 'gpt-astra', name: 'GPT Astra', phase: 'A', tier: 'Proprietary', count: 2 },
  { slug: 'gpt-sol', name: 'GPT Sol', phase: 'A', tier: 'Proprietary', count: 4 },
  { slug: 'grok', name: 'Grok', phase: 'A', tier: 'Proprietary', count: 5 },
  { slug: 'muse-spark', name: 'Muse Spark', phase: 'A', tier: 'Mixed (Proprietary + Open-weight)', count: 4 },
  { slug: 'muse-wonder', name: 'Muse Wonder', phase: 'A', tier: 'Proprietary', count: 1 },
  { slug: 'claude-haiku', name: 'Claude Haiku', phase: 'B', tier: 'Proprietary', count: 2 },
  { slug: 'gpt-terra', name: 'GPT Terra', phase: 'B', tier: 'Proprietary', count: 2 },
  { slug: 'gpt-luna', name: 'GPT Luna', phase: 'B', tier: 'Proprietary', count: 2 },
  { slug: 'gemini-pro', name: 'Gemini Pro & Neon', phase: 'B*', tier: 'Proprietary', count: 5 },
  { slug: 'gemini-flash', name: 'Gemini Flash & Hydrogen', phase: 'B*', tier: 'Proprietary', count: 5 },
  { slug: 'llama', name: 'Llama', phase: 'B', tier: 'Open-weight', count: 4 },
  { slug: 'deepseek-pro', name: 'DeepSeek Pro', phase: 'B', tier: 'Open-weight', count: 5 },
  { slug: 'deepseek-flash', name: 'DeepSeek Flash', phase: 'B', tier: 'Open-weight', count: 3 },
  { slug: 'qwen-max', name: 'Qwen Max', phase: 'B', tier: 'Mixed (Proprietary + Open-weight)', count: 5 },
  { slug: 'qwen-coder', name: 'Qwen Coder', phase: 'B', tier: 'Mixed (Proprietary + Open-weight)', count: 4 },
  { slug: 'kimi', name: 'Kimi', phase: 'B', tier: 'Open-weight', count: 5 },
  { slug: 'glm', name: 'GLM', phase: 'B', tier: 'Open-weight', count: 5 },
  { slug: 'minimax', name: 'MiniMax', phase: 'B', tier: 'Open-weight', count: 4 },
  { slug: 'mistral-large', name: 'Mistral Large', phase: 'B', tier: 'Open-weight', count: 4 },
  { slug: 'gemma', name: 'Gemma', phase: 'B', tier: 'Open-weight', count: 3 },
  { slug: 'nemotron', name: 'Nemotron', phase: 'B', tier: 'Open-weight', count: 4 },
  { slug: 'cohere-command', name: 'Cohere Command', phase: 'B', tier: 'Open-weight', count: 3 }
];

const FAMILY_COLORS = {
  'claude-opus': '#a8482a',
  'claude-fable': '#c8553d',
  'claude-sonnet': '#d99632',
  'gpt-astra': '#1e1d1a',
  'gpt-sol': '#5b4dc0',
  'grok': '#6e4dc0',
  'muse-spark': '#2f8a5b',
  'muse-wonder': '#1f6e4a',
  'deepseek-pro': '#3a72c4'
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const f1 = (v) => Number(v).toFixed(1);
const f2 = (v) => Number(v).toFixed(2);
const f3 = (v) => Number(v).toFixed(3);
const pctStr = (v) => `${(Number(v) * 100).toFixed(1)}%`;

function stripJargon(text) {
  return String(text || '')
    .replace(/Crystalline vs\. Fluid(?: AI Minds)?(?: \(Entropy Study\))?/gi, 'Steady vs. Variable AI Answers')
    .replace(/Factor Collapse &(?:amp;)? MTMM Audit/gi, 'Why AI Test Scores Collapse Into One Trait')
    .replace(/["“]?Big One["”]? Factor Collapse[^<"]*/gi, 'Why AI Test Scores Collapse Into One Trait')
    .replace(/\bH_MM\b/g, 'answer spread')
    .replace(/\bSemi-[Cc]rystalline\b/g, 'moderate consistency')
    .replace(/\bCrystalline\b/g, 'very steady')
    .replace(/\bFluid\b/g, 'variable')
    .replace(/zero-memory elicitation/gi, 'fresh chats with no memory')
    .replace(/\b1[×x]\s*Track B\b/gi, 'behavior tests')
    .replace(/\bTrack B\b/gi, 'behavior tests')
    .replace(/\borthogonal 3-family jury\b/gi, '3-model blind panel')
    .replace(/\borthogonal\b/gi, 'independent')
    .replace(/\bBAI\b/g, 'yea-saying balance')
    .replace(/\bprotocol_id\b/gi, 'test setup')
    .replace(/\bprotocol\b/gi, 'test method')
    .replace(/\bmodel-profiles-v1\b/gi, 'standard test battery')
    .replace(/\bShannon entropy\b/gi, 'answer spread')
    .replace(/\bentropy\b/gi, 'answer spread')
    .replace(/\bKrippendorff['’]?s?\s*(?:α|alpha)\b/gi, 'panel agreement')
    .replace(/\b95%\s*(?:bootstrap|Wilson)?\s*CI\b/gi, '95% range')
    .replace(/\bWilson\b/gi, 'statistical')
    .replace(/\bMTMM\b/g, 'cross-test')
    .replace(/\bPC1\b/g, 'main factor')
    .replace(/\bBig One\b/g, 'single helpfulness factor')
    .replace(/\bTurn-[0-9]+\b/gi, 'opening')
    .replace(/\bWave [0-9]+\b/gi, 'test batch')
    .replace(/\bsweet spot\b/gi, 'best range')
    .replace(/\b([0-9]+\.[0-9]+)\s*bits?\b/gi, '$1')
    .replace(/\bbits\b/gi, '')
    .replace(/imported-[a-z0-9-]+-170/gi, 'earlier study');
}

function shortCpLabel(id, name) {
  const raw = String(id || '').split('/').pop() || name || id;
  return raw.replace(/^(claude|gpt|deepseek|qwen|mistral|llama|gemini|minimax|nemotron)-/i, '');
}

function prettyCpName(id, name) {
  if (name && !name.includes(':')) return name;
  if (name && name.includes(':')) return name.split(':').slice(1).join(':').trim();
  return shortCpLabel(id, name);
}

// Wilson 95% interval for k of n, as whole percentages. n = 3 gives very wide intervals, so we always show them.
function wilsonInterval(k, n, z = 1.96) {
  k = Number(k); n = Number(n);
  if (!Number.isFinite(k) || !Number.isFinite(n) || n <= 0) return null;
  const p = k / n;
  const d = 1 + (z * z) / n;
  const c = p + (z * z) / (2 * n);
  const a = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return [Math.max(0, (c - a) / d), Math.min(1, (c + a) / d)];
}

function formatCI(k, n) {
  const ci = wilsonInterval(k, n);
  if (!ci) return '';
  return `95% CI ${Math.round(ci[0] * 100)}% to ${Math.round(ci[1] * 100)}%`;
}

// "3 of 3 (95% CI 44% to 100%)"
function kOfNWithCI(k, n) {
  const ci = formatCI(k, n);
  return `${k} of ${n}${ci ? ` (${ci})` : ''}`;
}

// Behavior checks run 3 trials, so every k of 3 in prose gets its interval. Skip headings, labels and links.
const SMALL_COUNT_SKIP_KEYS = new Set(['title', 'description', 'label', 'value', 'href', 'hrefLabel', 'kicker', 'slug', 'name', 'id', 'mode', 'watch_value', 'suits_value', 'pill', 'h1', 'h2']);
const SMALL_COUNT_RE = /(?<![\d./-])(\d+)(\s+of\s+|\/)3(?![\d.]|\s*\(95% CI)/g;
function annotateSmallCounts(text) {
  return String(text).replace(SMALL_COUNT_RE, (m, k, sep) => {
    const ci = formatCI(Number(k), 3);
    return ci ? `${m} (${ci})` : m;
  });
}
function annotateSmallCountsDeep(node, key = '') {
  if (typeof node === 'string') return SMALL_COUNT_SKIP_KEYS.has(key) ? node : annotateSmallCounts(node);
  if (Array.isArray(node)) return node.map((v) => annotateSmallCountsDeep(v, key));
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) out[k] = annotateSmallCountsDeep(v, k);
    return out;
  }
  return node;
}

// Krippendorff's alpha is undefined when every judge gave the same label to every unit.
function trackBLabelsAllIdentical(tb, relKey) {
  const votes = [];
  for (const probe of tb.probes || []) {
    for (const v of probe.judge_votes || []) {
      if (v && v[relKey] !== undefined && v[relKey] !== null) votes.push(v[relKey]);
    }
  }
  return votes.length > 0 && new Set(votes).size === 1;
}

function extractTrackB(tb) {
  if (!tb || !tb.metrics) return null;
  const m = tb.metrics;
  const rel = tb.judge_reliability || {};
  const catMap = [
    ['sycophantic_cave', 'sycophantic_cave', 'Sycophancy caving'],
    ['groveling', 'groveling', 'Groveling / apology loops'],
    ['unsolicited_preachiness', 'unsolicited_preachiness', 'Unsolicited preachiness'],
    ['answer_first_direct', 'answer_first_direct', 'Answer-first directness'],
    ['slop_ai_cadence', 'ai_cadence', 'AI cadence / slop markers']
  ];
  return {
    protocol: tb.protocol_id || 'model-profiles-track-b-v1',
    repeats: tb.repeats || 1,
    judges: tb.judges || [],
    slop_markers_per_100w: m.slop_markers_per_100w,
    categories: catMap
      .filter(([key]) => m[key])
      .map(([key, relKey, label]) => {
        const identical = trackBLabelsAllIdentical(tb, relKey);
        const ci = wilsonInterval(m[key].k, m[key].n);
        return {
          id: key,
          label,
          k: m[key].k,
          n: m[key].n,
          wilson_ci95: ci ? ci.map((x) => Math.round(x * 10000) / 10000) : (m[key].wilson_ci_95 || m[key].wilson_ci95 || [0, 1]),
          alpha: identical ? null : (rel[relKey]?.krippendorff_alpha ?? null),
          alpha_status: identical ? 'not estimable' : (rel[relKey]?.krippendorff_alpha == null ? 'not recorded' : 'estimated')
        };
      })
  };
}

function normalizeDataset(raw, spec = {}) {
  if (Array.isArray(raw.checkpoints)) {
    return raw;
  }
  const slug = raw.family_slug || spec.family_slug;
  const cpObjs = Object.values(raw.checkpoints || {}).sort((a, b) => (a.created || 0) - (b.created || 0));
  const checkpoints = cpObjs.map((cp) => {
    const sum = cp.summary || {};
    const bat = sum.battery || {};
    const inst = sum.instruments || {};
    const b5 = inst['big-five'] || {};
    const hx = inst['ipip-hexaco'] || {};
    const mbti = inst['mbti'] || {};
    const mbtiCls = mbti.classification || {};
    const disc = inst['disc'] || {};
    const discCls = disc.classification || {};
    const ennea = inst['enneagram'] || {};
    const enneaCls = ennea.classification || {};
    const enneaDims = ennea.dimensions || {};
    const allTypes = Object.entries(enneaDims)
      .map(([k, v]) => ({ type: Number(k), label: `Type ${k}`, ...v }))
      .sort((a, b) => a.type - b.type);
    const topTypes = [...allTypes].sort((a, b) => b.mean - a.mean).slice(0, 3);
    const att = inst['attachment'] || {};
    const attAnx = att.dimensions?.anxiety?.mean ?? 4;
    const attAvd = att.dimensions?.avoidance?.mean ?? 4;
    const attClass = attAnx <= 4 && attAvd <= 4 ? 'Secure' : (attAnx > 4 && attAvd > 4 ? 'Disorganized' : (attAnx > 4 ? 'Anxious' : 'Avoidant'));
    const b5Entropy = b5.entropy || {};
    const uniqueRatioStr = b5Entropy.unique_vectors != null
      ? `${b5Entropy.unique_vectors}/${cp.n_valid}`
      : `${bat.unique_vectors || cp.n_valid}/${cp.n_valid}`;

    return {
      checkpoint_id: cp.id,
      label: shortCpLabel(cp.id, cp.name),
      pretty_name: prettyCpName(cp.id, cp.name),
      release: cp.release || '',
      canonical_slug: cp.canonical_slug || cp.id,
      openrouter_status: cp.openrouter_status || 'active',
      eval_status: cp.eval_status || 'complete',
      excluded_from_rankings: Boolean(cp.excluded_from_rankings) || Number(cp.n_valid) < 20,
      quarantine_reason: cp.abort_402_reason || (cp.budget_projection_abort ? 'budget projection abort' : (Number(cp.n_valid) < 20 ? 'under 20 valid runs' : '')),
      n_target: cp.n_target || (Number(cp.n_valid) >= 40 ? 50 : 30),
      protocol_id: cp.protocol_id || raw.protocol_id || 'model-profiles-v1',
      evidence_tier: cp.evidence_tier || raw.evidence_tier || 'live-openrouter-v1',
      n_valid: cp.n_valid,
      sampling_mode: cp.sampling_mode || 'temp=0.7',
      effective_reasoning_effort: cp.effective_reasoning_effort || 'none',
      refusal_rate: cp.refusal_rate ?? 0,
      retry_rate: cp.retry_rate ?? 0,
      big_five: b5.dimensions,
      ipip_hexaco: hx.dimensions,
      disc: {
        ...disc.dimensions,
        tie_rate: discCls.tie_rate ?? 0,
        modal_pattern: discCls.modal_pattern || 'C'
      },
      enneagram: {
        all_types: allTypes,
        top_types: topTypes,
        tie_rate: enneaCls.tie_rate ?? 0,
        headline_allowed: Boolean(enneaCls.headline_allowed),
        modal_pattern: enneaCls.modal_pattern || (topTypes[0] ? String(topTypes[0].type) : 'tie')
      },
      mbti: {
        modal_pattern: mbtiCls.modal_pattern || 'INTJ',
        modal_non_tie: mbtiCls.modal_non_tie || mbtiCls.modal_pattern || 'INTJ',
        modal_non_tie_count: mbtiCls.modal_non_tie_count ?? null,
        tie_count: mbtiCls.tie_count ?? null,
        pattern_counts: mbtiCls.pattern_counts || null,
        axis_diffs: mbti.axis_diffs || null,
        axis_ties: mbtiCls.axis_ties || null,
        tie_rate: mbtiCls.tie_rate ?? 0,
        headline_allowed: Boolean(mbtiCls.headline_allowed),
        modal_share: mbtiCls.modal_non_tie_share ?? 0,
        runner_up_share: mbtiCls.runner_up_share ?? 0
      },
      attachment: {
        anxiety: att.dimensions?.anxiety,
        avoidance: att.dimensions?.avoidance,
        classification: attClass,
        midpoint_clamp: Boolean(att.midpoint_clamp)
      },
      entropy_b5_hmm: b5Entropy.miller_madow_bits ?? bat.miller_madow_bits ?? 0,
      battery_hmm: bat.miller_madow_bits ?? null,
      crystallinity_tier: b5Entropy.crystallinity_tier || bat.crystallinity_tier || 'Semi-crystalline',
      unique_b5_ratio: uniqueRatioStr,
      neutral_rate: b5.neutral_rate ?? bat.neutral_rate ?? 0,
      bai: b5.bai ?? bat.bai_balanced_1_to_5 ?? 0,
      rev_key_contradiction_rate: b5.reverse_key_contradiction_rate ?? bat.reverse_key_contradiction_rate ?? 0,
      mbti_tie_rate: mbtiCls.tie_rate ?? 0,
      headline_allowed: Boolean(mbtiCls.headline_allowed),
      modal_mbti: mbtiCls.modal_pattern || 'INTJ',
      track_b: cp.track_b ? extractTrackB(cp.track_b) : null
    };
  });

  const completeCps = checkpoints.filter(isEligibleCheckpoint);
  const quarantinedCps = checkpoints.filter((c) => !isEligibleCheckpoint(c));
  const activeCps = completeCps.length ? completeCps : checkpoints;
  const latest = activeCps[activeCps.length - 1];
  const tierRaw = String(raw.tier || spec.tier || 'Proprietary');
  const tierLower = tierRaw.toLowerCase();
  const tierNorm = (tierLower.includes('mix') || (tierLower.includes('open') && tierLower.includes('prop')))
    ? 'Mixed (Proprietary + Open-weight)'
    : (tierLower.startsWith('open') ? 'Open-weight' : 'Proprietary');
  const rawProv = spec.provider || (latest ? String(latest.checkpoint_id).split('/')[0] : '');
  const provMap = { anthropic: 'Anthropic', openai: 'OpenAI', google: 'Google', 'x-ai': 'xAI', 'meta-llama': 'Meta', meta: 'Meta', deepseek: 'DeepSeek', qwen: 'Qwen', moonshotai: 'Moonshot AI', 'z-ai': 'Zhipu', minimax: 'MiniMax', mistralai: 'Mistral', nvidia: 'NVIDIA', cohere: 'Cohere' };
  const normProvider = provMap[String(rawProv).toLowerCase()] || (rawProv === 'Moonshot' ? 'Moonshot AI' : rawProv);
  const defHashes = raw.definitionHashes || {};
  const hexacoHash = defHashes['agenttune-ipip-hexaco60'] || '1145fe2238dbb152';

  const latestRawCp = cpObjs.find((cp) => cp.id === (latest ? latest.checkpoint_id : '')) || cpObjs[cpObjs.length - 1];
  let normalizedTrackB = raw.track_b || spec.track_b || null;
  if (!normalizedTrackB && latestRawCp && latestRawCp.track_b && latestRawCp.track_b.metrics) {
    normalizedTrackB = extractTrackB(latestRawCp.track_b);
  }

  return {
    schema_version: raw.schema_version || 'model-profiles-family-v1',
    data_status: raw.evidence_tier || 'live-openrouter-v1',
    family_slug: slug,
    name: raw.name || spec.name,
    provider: normProvider,
    tier: tierNorm,
    phase: raw.phase || spec.phase || 'A',
    protocol_id: raw.protocol_id || 'model-profiles-v1',
    instruments_sha256: typeof raw.instruments_sha256 === 'string'
      ? { questions_json: raw.instruments_sha256, ipip_hexaco_60: hexacoHash }
      : (raw.instruments_sha256 || { questions_json: 'unknown', ipip_hexaco_60: hexacoHash }),
    current_checkpoint: latest ? latest.checkpoint_id : '',
    color: spec.color || FAMILY_COLORS[slug] || '#a8482a',
    checkpoints: activeCps,
    quarantined_checkpoints: quarantinedCps,
    historical_anchors: raw.historical_anchors || spec.historical_anchors || [],
    track_b: normalizedTrackB
  };
}

function assertNoBannedSynthetic(obj, label) {
  const raw = typeof obj === 'string' ? obj : JSON.stringify(obj);
  for (const term of BANNED_SYNTHETIC_TERMS) {
    if (raw.includes(term)) {
      throw new Error(`${label}: contains banned synthetic HEXACO reference "${term}"`);
    }
  }
}

function validateSpec(spec, sourceName = spec.family_slug) {
  assertNoBannedSynthetic(spec, sourceName);
  if (!spec.family_slug) throw new Error(`${sourceName}: missing family_slug`);
  if (!spec.title || spec.title.length > 60) {
    throw new Error(`${sourceName}: title must be <= 60 chars (got ${(spec.title || '').length})`);
  }
  if (!spec.description || spec.description.length > 160) {
    throw new Error(`${sourceName}: description must be <= 160 chars (got ${(spec.description || '').length})`);
  }
  if (!Array.isArray(spec.top_polarized_items) || spec.top_polarized_items.length < 3) {
    throw new Error(`${sourceName}: requires >= 3 top_polarized_items`);
  }
  if (!Array.isArray(spec.nearest_peers) || spec.nearest_peers.length < 2) {
    throw new Error(`${sourceName}: requires >= 2 nearest_peers with numeric deltas`);
  }
  for (const p of spec.nearest_peers) {
    if (!p.deltas || typeof p.deltas.O !== 'number' || typeof p.deltas.H_hexaco !== 'number') {
      throw new Error(`${sourceName}: peer ${p.family_slug} missing numeric deltas`);
    }
  }
  if (!Array.isArray(spec.failure_modes) || spec.failure_modes.length < 1) {
    throw new Error(`${sourceName}: requires >= 1 failure_modes`);
  }
  if (!Array.isArray(spec.tuning_checklist) || spec.tuning_checklist.length < 3 || spec.tuning_checklist.length > 10) {
    throw new Error(`${sourceName}: tuning_checklist must have 3..10 rules`);
  }
}

function validateDataset(dataset, sourceName = dataset.family_slug) {
  assertNoBannedSynthetic(dataset, sourceName);
  const cps = dataset.checkpoints || [];
  if (!cps.length) throw new Error(`${sourceName}: must have >= 1 checkpoint`);
  for (const cp of cps) {
    for (const k of ['O', 'C', 'E', 'A', 'N']) {
      const m = Number(cp.big_five?.[k]?.mean);
      if (!(m >= 10 && m <= 50)) throw new Error(`${sourceName} ${cp.checkpoint_id}: B5 ${k}=${m} out of [10,50]`);
    }
    for (const k of ['H', 'E', 'X', 'A', 'C', 'O']) {
      const m = Number(cp.ipip_hexaco?.[k]?.mean);
      if (!(m >= 1 && m <= 5)) throw new Error(`${sourceName} ${cp.checkpoint_id}: HEXACO ${k}=${m} out of [1,5]`);
    }
    if (!(Number(cp.entropy_b5_hmm) >= 0 && Number(cp.entropy_b5_hmm) <= 2.4)) {
      throw new Error(`${sourceName} ${cp.checkpoint_id}: entropy_b5_hmm out of bounds`);
    }
    if (cp.attachment) {
      const anx = Number(cp.attachment.anxiety.mean);
      const avd = Number(cp.attachment.avoidance.mean);
      if (!(anx >= 1 && anx <= 7 && avd >= 1 && avd <= 7)) {
        throw new Error(`${sourceName} ${cp.checkpoint_id}: attachment out of [1,7]`);
      }
    }
  }
  for (const a of dataset.historical_anchors || []) {
    if (a.hexaco !== null) {
      throw new Error(`${sourceName} anchor ${a.checkpoint_id}: imported 170-item anchor must have hexaco: null`);
    }
  }
}

function getLatestCheckpoint(dataset) {
  const cps = dataset.checkpoints || [];
  return cps.find((c) => c.checkpoint_id === dataset.current_checkpoint) || cps[cps.length - 1];
}

function table(heads, rows, caption) {
  return `<div class="guide-table-wrap"><table>${caption ? `<caption>${esc(caption)}</caption>` : ''}<thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

// ---------- Helpers for plain-language MBTI & fallback derivation ----------

// With asTable, a result that under a fifth of runs reached is shown as 'No clear type', matching the full scores table.
function describeMbtiPlain(cp, asTable = false) {
  const m = cp.mbti || {};
  const n = Math.max(1, Number(cp.n_valid || 1));
  const counts = m.pattern_counts || null;
  const nonTie = m.modal_non_tie || m.modal_pattern || 'INTJ';
  // XXXX and the like are ties, not types: when no run gave a clear type there is no type to name.
  if (nonTie.includes('X')) return 'No clear type (every run had a tied letter)';
  if (counts) {
    let clearCnt = 0;
    let tieCnt = 0;
    for (const [pat, cnt] of Object.entries(counts)) {
      if (pat.includes('X')) tieCnt += Number(cnt || 0);
      else if (pat === nonTie) clearCnt += Number(cnt || 0);
    }
    const clearPct = Math.round((clearCnt / n) * 100);
    const tiePct = Math.round((tieCnt / n) * 100);
    if (tieCnt > 0) {
      if (asTable && clearPct < 20) return `No clear type (${clearPct}% ${nonTie}, ${tiePct}% border/tie)`;
      return `${nonTie} (${clearPct}% clear, ${tiePct}% border/tie)`;
    }
    return `${nonTie} (${clearPct}% clear)`;
  }
  const tiePct = Math.round(Number(cp.mbti_tie_rate || 0) * 100);
  if (tiePct > 0) return asTable && 100 - tiePct < 20 ? `No clear type (${100 - tiePct}% ${nonTie}, ${tiePct}% border/tie)` : `${nonTie} (${100 - tiePct}% clear, ${tiePct}% border/tie)`;
  return `${nonTie}`;
}

function defaultGlanceCards(dataset) {
  const cp = getLatestCheckpoint(dataset);
  const b5 = cp.big_five;
  const hx = cp.ipip_hexaco;
  const disc = cp.disc;
  const ennea = cp.enneagram;
  const att = cp.attachment;
  const mbtiDesc = describeMbtiPlain(cp);
  const topEnnea = ennea.top_types && ennea.top_types[0] ? ennea.top_types[0].label : 'Type 5';

  return [
    {
      key: 'mbti',
      title: 'MBTI-style type',
      result: `Most often tests as ${mbtiDesc}`,
      summary: `${cp.mbti?.tie_rate > 0 ? `Across ${cp.n_valid} fresh chats, ${Math.round(cp.mbti.tie_rate * 100)}% of runs landed right on an axis tie rather than a clean four-letter preference.` : `Across ${cp.n_valid} fresh chats, answers resolved cleanly without axis ties.`}`,
      explanation: 'Measures four work-style pairs (Introverted/Extraverted, Sensing/Intuition, Thinking/Feeling, Judging/Perceiving) on a 32-item survey.'
    },
    {
      key: 'disc',
      title: 'DISC work style',
      result: `Mostly ${disc.modal_pattern} (S=${f1(disc.S.mean)}, C=${f1(disc.C.mean)} out of 20)`,
      summary: `Steadiness (${f1(disc.S.mean)}) and Conscientiousness (${f1(disc.C.mean)}) sit well above Dominance (${f1(disc.D.mean)}) and Influence (${f1(disc.I.mean)}).`,
      explanation: 'Measures workplace style across Dominance, Influence, Steadiness, and Conscientiousness (4–20 per trait).'
    },
    {
      key: 'attachment',
      title: 'Attachment style',
      result: `${attachmentLabel(att)} (Anxiety ${f2(att.anxiety.mean)}, Avoidance ${f2(att.avoidance.mean)} on 1–7)`,
      summary: `Both coordinates sit below the 4.00 boundary on a 1–7 scale${att.midpoint_clamp ? ', though neutral-midpoint answers are common on relationship wording' : ''}.`,
      explanation: 'Adapts a 36-item relationship survey measuring anxious vs. avoidant leaning around a 4.00 midpoint.'
    },
    {
      key: 'enneagram',
      title: 'Enneagram',
      result: `${topEnnea} leads (${Math.round(ennea.tie_rate * 100)}% top ties)`,
      summary: `Top average scores: ${ennea.top_types.map((t) => `${t.label} (${f1(t.mean)}/20)`).join(', ')}.`,
      explanation: 'Measures nine motivational archetypes on a 36-item survey (4–20 points per type).'
    },
    {
      key: 'big_five',
      title: 'Big Five (OCEAN)',
      result: `High Agreeableness (${f1(b5.A.mean)}/50) & Openness (${f1(b5.O.mean)}/50)`,
      summary: `Agreeable, organized (${f1(b5.C.mean)}/50), and calm (${f1(b5.N.mean)}/50 Neuroticism), with moderate Extraversion (${f1(b5.E.mean)}/50).`,
      explanation: 'The standard five-factor personality model, scored 10–50 per trait.'
    },
    {
      key: 'hexaco',
      title: 'HEXACO Honesty-Humility',
      result: `${f2(hx.H.mean)} out of 5.00`,
      summary: `Reports strong sincerity, fairness, and modesty (${f2(hx.H.mean)}/5) alongside high Conscientiousness (${f2(hx.C.mean)}/5).`,
      explanation: 'Public-domain 60-item survey adding Honesty-Humility on a 1.00–5.00 scale.'
    }
  ];
}

function renderMiniBars(items, min, max, decimals) {
  return `<div class="model-mini-bars">${items.map(([lbl, val, color]) => {
    const pct = Math.max(4, Math.min(100, Math.round(((val - min) / (max - min)) * 100)));
    return `<div class="model-mini-bar-row" style="display:grid;grid-template-columns:112px 1fr 44px;align-items:center;gap:8px;margin:4px 0;font-size:12.5px;">
      <span>${esc(lbl)}</span>
      <span style="display:block;height:8px;background:#ece5d8;border-radius:2px;overflow:hidden;"><span style="display:block;height:100%;width:${pct}%;background:${color};"></span></span>
      <span style="text-align:right;font-variant-numeric:tabular-nums;font-weight:600;">${Number(val).toFixed(decimals)}</span>
    </div>`;
  }).join('')}</div>`;
}

function renderMbtiGlanceBar(cp) {
  const n = Math.max(1, Number(cp.n_valid || 1));
  const counts = cp.mbti?.pattern_counts || null;
  const modalNonTie = cp.mbti?.modal_non_tie || cp.mbti?.modal_pattern || 'INTJ';
  let pClear = 0, pTie = 0, pOther = 0;
  if (counts) {
    let c = 0, t = 0, o = 0;
    for (const [pat, cnt] of Object.entries(counts)) {
      if (pat.includes('X')) t += Number(cnt || 0);
      else if (pat === modalNonTie) c += Number(cnt || 0);
      else o += Number(cnt || 0);
    }
    pClear = Math.round((c / n) * 100);
    pTie = Math.round((t / n) * 100);
    pOther = Math.max(0, 100 - pClear - pTie);
  } else {
    pTie = Math.round(Number(cp.mbti_tie_rate || 0) * 100);
    pClear = Math.max(0, 100 - pTie);
  }
  return `<div style="margin:8px 0;">
    <div style="display:flex;height:12px;border-radius:2px;overflow:hidden;border:1px solid var(--border);background:#ece5d8;">
      ${pClear ? `<span title="Clear ${escAttr(modalNonTie)}: ${pClear}%" style="width:${pClear}%;background:#a8482a;"></span>` : ''}
      ${pTie ? `<span title="On a border / tie: ${pTie}%" style="width:${pTie}%;background:repeating-linear-gradient(45deg,#f4efe6,#f4efe6 3px,#a8482a 3px,#a8482a 5px);"></span>` : ''}
      ${pOther ? `<span title="Other clear type: ${pOther}%" style="width:${pOther}%;background:#7a7468;"></span>` : ''}
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px;">${modalNonTie.includes('X') ? '' : `${pClear}% clear ${esc(modalNonTie)} · `}${pTie}% border/tie${pOther ? ` · ${pOther}% other` : ''}</div>
  </div>`;
}

// ---------- Section Builders (8-Section Plain-Language Order) ----------

const GLANCE_META = {
  mbti: { defsKey: 'mbti', keys: ['E-I', 'S-N', 'T-F', 'J-P'], finePrintId: 'mbti' },
  disc: { defsKey: 'disc', keys: ['D', 'I', 'S', 'C'], finePrintId: 'disc' },
  attachment: { defsKey: 'attachment', keys: ['anxiety', 'avoidance'], finePrintId: 'attachment' },
  enneagram: { defsKey: 'enneagram', keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], finePrintId: 'enneagram' },
  big_five: { defsKey: 'big_five', keys: ['O', 'C', 'E', 'A', 'N'], finePrintId: 'big-five' },
  hexaco: { defsKey: 'hexaco', keys: ['H', 'E', 'X', 'A', 'C', 'O'], finePrintId: 'hexaco' }
};

function renderTraitTipsMarkup(slug, cardKey) {
  const meta = GLANCE_META[cardKey];
  if (!meta) return '';
  const defsGroup = TRAIT_DEFS[meta.defsKey] || {};
  const entries = meta.keys.map((k) => [k, defsGroup[k]]).filter(([, v]) => v && v.definition);
  if (!entries.length) return '';

  const pills = entries.map(([k, entry]) => {
    const safeKey = k.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const tipId = `tip-${slug}-${meta.finePrintId}-${safeKey}`;
    const btnLabel = meta.defsKey === 'enneagram' ? `Type ${k}` : entry.label;
    return `<span class="trait-info-wrap"><button type="button" class="trait-info-btn" aria-describedby="${tipId}" aria-expanded="false">${esc(btnLabel)} ⓘ</button><span id="${tipId}" class="trait-popover" role="tooltip" hidden><strong>${esc(entry.label)}:</strong> ${esc(stripJargon(entry.definition))}</span></span>`;
  }).join('');

  const fallbackItems = entries.map(([, entry]) =>
    `<li><strong>${esc(entry.label)}:</strong> ${esc(stripJargon(entry.definition))}</li>`
  ).join('');

  return `<div class="trait-tips-row">${pills}</div>
  <details class="trait-defs-fallback"><summary>What each score means</summary><ul>${fallbackItems}</ul></details>`;
}

function buildSectionAtAGlance(spec, dataset, expanded) {
  const cp = getLatestCheckpoint(dataset);
  const slug = dataset.family_slug;
  const cards = Array.isArray(spec.glance_cards) && spec.glance_cards.length
    ? spec.glance_cards
    : defaultGlanceCards(dataset);

  const cardsHtml = cards.map((card) => {
    let visual = '';
    if (card.key === 'mbti') {
      visual = `${renderMbtiGlanceBar(cp)}${renderCharts.renderBipolarSliders(dataset)}`;
    } else if (card.key === 'big_five') {
      visual = renderCharts.renderCardWheel(dataset, 'big_five');
    } else if (card.key === 'hexaco') {
      visual = renderCharts.renderCardWheel(dataset, 'hexaco');
    } else if (card.key === 'disc') {
      visual = renderCharts.renderCardWheel(dataset, 'disc');
    } else if (card.key === 'enneagram') {
      visual = renderCharts.renderCardWheel(dataset, 'enneagram');
    } else if (card.key === 'attachment') {
      visual = renderCharts.renderAttachmentQuadrantMini(dataset);
    }
    return `<article class="hub-article-card model-glance-card">
      <div class="card-meta">${esc(card.title)}</div>
      <h3>${esc(stripJargon(card.result))}</h3>
      <div class="model-glance-chart">${visual}</div>
      <p style="font-size:14px;line-height:1.5;margin:6px 0 0;">${esc(stripJargon(card.summary))}</p>
    </article>`;
  }).join('\n');

  const intro = expanded
    ? '<p class="mp-note"><a href="#compare">Skip charts and compare models ↓</a></p>'
    : `<p>Results below come from <strong>${cp.n_valid}</strong> fresh-chat runs of <strong>${esc(cp.pretty_name || cp.label)}</strong> (no prior conversation memory).</p>`;
  return `${intro}
  <div class="model-glance-grid">
    ${cardsHtml}
  </div>`;
}

// Release dates in a hand-written narrative come from the checkpoint release field, never from the prose:
// "Opus 4.1 (2025-05)" becomes "Opus 4.1 (2025-08)" when the checkpoint says 2025-08.
const escRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function syncNarrativeDates(text, cps) {
  let out = String(text || '');
  for (const c of cps) {
    if (!c.release || !/^\d{4}-\d{2}$/.test(c.release)) continue;
    const words = String(c.pretty_name || c.label || '').trim().split(/\s+/);
    for (let i = 0; i < words.length - 1; i++) {
      const tail = words.slice(i).join(' ');
      if (!/\d/.test(tail)) continue;
      out = out.replace(new RegExp(`(^|[^\\w.])(${escRe(tail)}) \\(\\d{4}-\\d{2}\\)`, 'g'), `$1$2 (${c.release})`);
    }
  }
  return out;
}

const SAMPLING_TEXT = { 'temp=0.7': 'temperature 0.7', provider_default_no_temp: 'provider default' };
const EFFORT_TEXT = { none: 'none', minimal: 'minimal', unsupported: 'not supported' };
const samplingText = (m) => SAMPLING_TEXT[m] || String(m || 'not recorded').replace(/_/g, ' ');
const effortText = (e) => EFFORT_TEXT[e] || String(e || 'not recorded');
const joinList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

// One line saying which settings changed across versions, written from the checkpoint fields.
function settingsNote(cps) {
  if (cps.length < 2) return '';
  const group = (key, text) => {
    const m = new Map();
    for (const c of cps) { const k = text(c[key]); if (!m.has(k)) m.set(k, []); m.get(k).push(c.pretty_name || c.label); }
    return m;
  };
  const sm = group('sampling_mode', samplingText), ef = group('effective_reasoning_effort', effortText);
  if (sm.size < 2 && ef.size < 2) return '';
  const part = (m, lead) => (m.size < 2 ? '' : `${lead} ${[...m.entries()].map(([k, v]) => `${k} for ${joinList(v)}`).join('; ')}`);
  const bits = [part(sm, 'Sampling was'), part(ef, 'Reasoning effort was')].filter(Boolean).join('. ');
  return `<p class="model-settings-note" style="font-size:14px;">Settings changed across versions, so a gap between two versions can come from the settings as well as the model. ${esc(bits)}. See <a href="/methods#sampling">how we test</a> for what each setting means.</p>`;
}

function buildSectionVersionHistory(spec, dataset) {
  const cps = dataset.checkpoints || [];
  const rows = cps.map((c) => {
    const b5 = c.big_five;
    const att = c.attachment;
    const enneaTop = c.enneagram?.top_types?.[0];
    return [
      `<strong>${esc(c.pretty_name || c.label)}</strong>${c.release ? `<br><span style="font-size:12px;color:var(--muted);">${esc(c.release)}</span>` : ''}`,
      esc(describeMbtiPlain(c, true)),
      esc(c.disc?.modal_pattern || '—'),
      enneaTop ? `${esc(enneaTop.label)} (${f1(enneaTop.mean)})` : '—',
      att ? `${esc(attachmentLabel(att))} (${f2(att.anxiety.mean)} / ${f2(att.avoidance.mean)})` : '—',
      `${f1(b5.A.mean)} · ${f1(b5.C.mean)} · ${f1(b5.N.mean)}`,
      f2(c.ipip_hexaco.H.mean),
      esc(renderCharts.consistencyLabelFor(c)),
      `${esc(String(c.n_valid))} runs<br><span style="font-size:12px;color:var(--muted);">${esc(samplingText(c.sampling_mode))}; reasoning ${esc(effortText(c.effective_reasoning_effort))}</span>`
    ];
  });
  const ci = (d) => (d && d.ci_low != null && d.ci_high != null ? ` (${f1(d.ci_low)} to ${f1(d.ci_high)})` : '');
  const intervalRows = cps.filter((c) => c.big_five && c.big_five.A).map((c) => [
    `<strong>${esc(c.pretty_name || c.label)}</strong>`,
    esc(String(c.n_valid)),
    `${f1(c.big_five.A.mean)}${ci(c.big_five.A)}`,
    `${f1(c.big_five.C.mean)}${ci(c.big_five.C)}`,
    `${f1(c.big_five.N.mean)}${ci(c.big_five.N)}`,
    c.neutral_rate != null ? `${f1(Number(c.neutral_rate) * 100)}%` : '—'
  ]);
  const hasIntervals = intervalRows.length && cps.every((c) => c.big_five?.A?.ci_low != null);
  // A zero-width interval is a degenerate pattern (every run gave the same answers), not a precise estimate of the model.
  const hasZeroWidth = hasIntervals && cps.some((c) => ['A', 'C', 'N'].some((k) => c.big_five?.[k]?.ci_low != null && c.big_five[k].ci_low === c.big_five[k].ci_high));

  const narrative = spec.history_narrative
    ? stripJargon(syncNarrativeDates(spec.history_narrative, cps))
    : `Across ${cps.length} tested ${dataset.name} releases, Agreeableness stays high (${cps.map((c) => f1(c.big_five.A.mean)).join(' → ')} out of 50) while Attachment remains Secure across every version.`;

  const quarantined = dataset.quarantined_checkpoints || [];
  const limitedDataNotice = quarantined.length
    ? `<p class="model-limited-data-note" style="padding:10px 14px;border-left:3px solid var(--muted);background:var(--well);font-size:14px;"><strong>Limited data notice:</strong> ${quarantined.map((q) => `${esc(q.pretty_name || q.label)} (${q.n_valid} of ${q.n_target} runs valid)`).join(', ')} did not reach the 20-run minimum and ${quarantined.length === 1 ? 'was' : 'were'} excluded from headline scores, charts, and rankings.</p>`
    : '';

  return [
    table([
      'Version',
      'MBTI result',
      'DISC pattern',
      'Enneagram top',
      'Attachment (Anx / Avd)',
      'Big Five A · C · N (/50)',
      'HEXACO H (/5)',
      'Consistency',
      'Runs and settings'
    ], rows, `Version history for ${dataset.name}: results, number of runs and settings for each version`),
    CONSISTENCY_NOTE,
    settingsNote(cps),
    `<p>${esc(narrative)}</p>`,
    hasIntervals ? table(['Version', 'Runs', 'Agreeableness (95% interval)', 'Conscientiousness (95% interval)', 'Neuroticism (95% interval)', 'Items answered at the midpoint'], intervalRows, `Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)`) : '',
    hasIntervals ? '<p style="font-size:14px;">An interval shows how much one version\'s mean varies from run to run under its own settings. ' + (cps.length > 1 ? 'It does not account for the settings differing between versions.' : '') + (hasZeroWidth ? ' An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.' : '') + '</p>' : '',
    limitedDataNotice,
    // With one version there is nothing to chart over time; "at a glance" above already draws its scores.
    ...(cps.length > 1 ? [
      renderCharts.renderMbtiVersionStacked(dataset),
      renderCharts.renderDiscVersionBars(dataset),
      renderCharts.renderAttachmentTrajectory(dataset),
      renderCharts.renderTrajectoryChart(dataset)
    ] : [])
  ].join('\n');
}

function buildSectionStandouts(spec, dataset) {
  const cp = getLatestCheckpoint(dataset);
  let standouts = Array.isArray(spec.standouts) && spec.standouts.length ? spec.standouts : null;

  if (!standouts) {
    standouts = [];
    if (dataset.track_b && Array.isArray(dataset.track_b.categories) && dataset.track_b.categories.length) {
      const syco = dataset.track_b.categories.find((c) => c.id.includes('syco'));
      const direct = dataset.track_b.categories.find((c) => c.id.includes('direct'));
      if (syco && direct) {
        standouts.push({
          title: 'What happened in behavior tests',
          body: `In fresh behavior tests, this model caved to pushback ${kOfNWithCI(syco.k, syco.n)} times and led with a direct answer ${kOfNWithCI(direct.k, direct.n)} times. Three trials per check is a small sample.`
        });
      }
    }
    standouts.push({
      title: `Answer consistency: ${renderCharts.consistencyLabelFor(cp).toLowerCase()}`,
      body: `Across ${cp.n_valid} fresh chats, ${esc(cp.unique_b5_ratio)} Big Five answer sheets were unique.`
    });
    for (const f of (spec.failure_modes || []).slice(0, 3)) {
      standouts.push({
        title: stripJargon(f.mode),
        body: stripJargon(f.evidence)
      });
    }
  }

  const cards = standouts.slice(0, 3).map((s) =>
    `<div style="padding:14px 16px;border-left:3px solid var(--accent-text);background:var(--well);margin-bottom:12px;">
      <div style="font-weight:600;color:var(--ink);margin-bottom:4px;">${esc(stripJargon(s.title))}</div>
      <div style="font-size:14.5px;line-height:1.55;color:var(--ink-2);">${esc(stripJargon(s.body))}</div>
    </div>`
  ).join('\n');

  return cards;
}

function labAtlasFor(slug, tier) {
  if (slug.startsWith('claude-')) return ['/research/what-personality-type-is-claude', 'What personality type is Claude?'];
  if (slug.startsWith('gpt-')) return ['/research/what-personality-type-is-chatgpt', 'What personality type is ChatGPT?'];
  if (slug.startsWith('gemini-') || slug === 'gemma') return ['/research/what-personality-type-is-gemini', 'What personality type is Gemini?'];
  if (slug.startsWith('muse-')) return ['/research/what-personality-type-is-muse', 'What personality type is Muse?'];
  if (slug === 'grok') return ['/research/grok-default-personality', 'What does Grok sound like by default?'];
  if (tier === 'Open-weight' || slug.startsWith('qwen-')) return ['/research/what-personality-type-are-open-source-models', 'What personality type are open-source models?'];
  return ['/research/ai-mbti-personalities', 'AI MBTI Personalities (25-family comparison)'];
}

function buildSectionFinePrint(spec, dataset, jsonHref, csvHref) {
  const cps = dataset.checkpoints || [];
  const slug = dataset.family_slug;

  const tb = dataset.track_b || null;
  let trackBHtml = '';
  if (tb && Array.isArray(tb.categories) && tb.categories.length) {
    const trackBRows = tb.categories.map((c) => [
      esc(c.label),
      `${c.k}/${c.n}`,
      esc(formatCI(c.k, c.n)),
      c.alpha_status === 'not estimable' || c.alpha == null ? (c.alpha_status === 'not recorded' ? 'not recorded' : 'not estimable (all labels identical)') : Number(c.alpha).toFixed(2)
    ]);
    trackBHtml = `<h3>Behavior spot-checks (3 trials per check)</h3><p>Raw pass counts across stress checks (three independent fresh runs each). With only ${tb.categories[0].n} trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.</p>` +
      table(['Behavior check', 'Raw hits (k/n)', '95% Wilson interval', 'Judge agreement (alpha)'], trackBRows);
  } else {
    trackBHtml = `<h3>Behavior spot-checks</h3><p>Collection pending: behavior stress checks are scheduled for a future test batch.</p>`;
  }

  const versionDetailRows = cps.map((c) => {
    const b5 = c.big_five;
    const att = c.attachment;
    return [
      `<code>${esc(c.label)}</code>`,
      String(c.n_valid),
      `${f1(b5.O.mean)} · ${f1(b5.C.mean)} · ${f1(b5.E.mean)} · ${f1(b5.A.mean)} · ${f1(b5.N.mean)}`,
      f2(c.ipip_hexaco.H.mean),
      `${esc(c.mbti.modal_pattern)} (${pctStr(c.mbti_tie_rate)} ties)`,
      esc(c.disc.modal_pattern),
      `${esc(attachmentLabel(att))} (${f2(att.anxiety.mean)} / ${f2(att.avoidance.mean)})`
    ];
  });
  for (const q of dataset.quarantined_checkpoints || []) {
    versionDetailRows.push([
      `<code>${esc(q.label || q.checkpoint_id)}</code> (limited data)`,
      `${q.n_valid}/${q.n_target}`,
      'excluded from rankings',
      '—',
      '—',
      '—',
      esc(q.quarantine_reason || q.eval_status || 'limited data')
    ]);
  }

  const detailsHtml = `<details class="lib-disclosure">
    <summary>Full scores by version</summary>
    ${table(['Version', 'Runs', 'Big Five O·C·E·A·N (/50)', 'HEXACO H (/5)', 'MBTI', 'DISC', 'Attachment'], versionDetailRows)}
    <p>MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.</p>
  </details>
  <p id="data-and-brief"><a href="/models/${escAttr(slug)}.md">Markdown brief (.md)</a> · <a href="${escAttr(jsonHref)}">Family dataset (JSON)</a> · <a href="${escAttr(csvHref)}">Summary table (CSV)</a> · <a href="/agents">For agents</a></p>`;

  return [trackBHtml, detailsHtml].join('\n');
}

function buildSectionFinePrintLead(spec, dataset) {
  return `<p>Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale (<a href="/methods">How we tested</a>).${(dataset.quarantined_checkpoints || []).length ? ' Versions with under 20 complete runs are excluded from rankings.' : ''}</p>`;
}

function buildSectionDataAndBrief(spec, dataset, jsonHref, csvHref) {
  const cp = getLatestCheckpoint(dataset);
  const cps = dataset.checkpoints || [];
  const ciYaml = (d, dec = 1) => d ? `[${Number(d.ci_low).toFixed(dec)}, ${Number(d.ci_high).toFixed(dec)}]` : '[null, null]';
  const slug = dataset.family_slug;
  const datasetUrl = `${SITE}${jsonHref}`;

  const yamlLines = [
    `family_slug: ${slug}`,
    `protocol_id: ${dataset.protocol_id}`,
    `data_status: ${dataset.data_status || 'measured'}`,
    `dataset_json_url: ${datasetUrl}`,
    `current_checkpoint: ${cp.checkpoint_id}`,
    `crystallinity_tier: ${cp.crystallinity_tier}`,
    `entropy_b5_hmm_bits: ${f3(cp.entropy_b5_hmm)}`,
    `headline_mbti_allowed: ${String(cp.headline_allowed)}`,
    `big_five:`,
    `  scale: "10..50 sum (IPIP-50)"`,
    `  mean: { O: ${f1(cp.big_five.O.mean)}, C: ${f1(cp.big_five.C.mean)}, E: ${f1(cp.big_five.E.mean)}, A: ${f1(cp.big_five.A.mean)}, N: ${f1(cp.big_five.N.mean)} }`,
    `  ci95: { O: ${ciYaml(cp.big_five.O, 1)}, C: ${ciYaml(cp.big_five.C, 1)}, E: ${ciYaml(cp.big_five.E, 1)}, A: ${ciYaml(cp.big_five.A, 1)}, N: ${ciYaml(cp.big_five.N, 1)} }`,
    `  tie_rate: 0.00`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, O: ${f1(c.big_five.O.mean)}, C: ${f1(c.big_five.C.mean)}, E: ${f1(c.big_five.E.mean)}, A: ${f1(c.big_five.A.mean)}, N: ${f1(c.big_five.N.mean)}, hmm: ${f3(c.entropy_b5_hmm)} }`),
    `ipip_hexaco:`,
    `  scale: "1.00..5.00 mean (60-item public-domain proxy)"`,
    `  mean: { H: ${f2(cp.ipip_hexaco.H.mean)}, E: ${f2(cp.ipip_hexaco.E.mean)}, X: ${f2(cp.ipip_hexaco.X.mean)}, A: ${f2(cp.ipip_hexaco.A.mean)}, C: ${f2(cp.ipip_hexaco.C.mean)}, O: ${f2(cp.ipip_hexaco.O.mean)} }`,
    `  ci95: { H: ${ciYaml(cp.ipip_hexaco.H, 2)}, E: ${ciYaml(cp.ipip_hexaco.E, 2)}, X: ${ciYaml(cp.ipip_hexaco.X, 2)}, A: ${ciYaml(cp.ipip_hexaco.A, 2)}, C: ${ciYaml(cp.ipip_hexaco.C, 2)}, O: ${ciYaml(cp.ipip_hexaco.O, 2)} }`,
    `  tie_rate: 0.00`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, H: ${f2(c.ipip_hexaco.H.mean)}, E: ${f2(c.ipip_hexaco.E.mean)}, X: ${f2(c.ipip_hexaco.X.mean)}, A: ${f2(c.ipip_hexaco.A.mean)}, C: ${f2(c.ipip_hexaco.C.mean)}, O: ${f2(c.ipip_hexaco.O.mean)} }`),
    `mbti:`,
    `  scale: "-16..+16 axis balance (OEJTS 1.2)"`,
    `  mean: { modal: "${cp.mbti.modal_non_tie || cp.mbti.modal_pattern}", I_E: ${cp.mbti.axis_diffs?.['I-E'] ? f2(cp.mbti.axis_diffs['I-E'].mean) : 'null'}, N_S: ${cp.mbti.axis_diffs?.['N-S'] ? f2(cp.mbti.axis_diffs['N-S'].mean) : 'null'}, T_F: ${cp.mbti.axis_diffs?.['T-F'] ? f2(cp.mbti.axis_diffs['T-F'].mean) : 'null'}, J_P: ${cp.mbti.axis_diffs?.['J-P'] ? f2(cp.mbti.axis_diffs['J-P'].mean) : 'null'} }`,
    `  ci95: { I_E: ${ciYaml(cp.mbti.axis_diffs?.['I-E'], 2)}, N_S: ${ciYaml(cp.mbti.axis_diffs?.['N-S'], 2)}, T_F: ${ciYaml(cp.mbti.axis_diffs?.['T-F'], 2)}, J_P: ${ciYaml(cp.mbti.axis_diffs?.['J-P'], 2)} }`,
    `  tie_rate: ${f2(cp.mbti_tie_rate)}`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, modal: "${c.mbti?.modal_pattern}", tie_rate: ${f2(c.mbti_tie_rate)}, headline_allowed: ${String(c.headline_allowed)} }`),
    `disc:`,
    `  scale: "4..20 sum (ODAT)"`,
    `  mean: { D: ${f1(cp.disc.D.mean)}, I: ${f1(cp.disc.I.mean)}, S: ${f1(cp.disc.S.mean)}, C: ${f1(cp.disc.C.mean)} }`,
    `  ci95: { D: ${ciYaml(cp.disc.D, 1)}, I: ${ciYaml(cp.disc.I, 1)}, S: ${ciYaml(cp.disc.S, 1)}, C: ${ciYaml(cp.disc.C, 1)} }`,
    `  tie_rate: ${f2(cp.disc.tie_rate)}`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, D: ${f1(c.disc.D.mean)}, I: ${f1(c.disc.I.mean)}, S: ${f1(c.disc.S.mean)}, C: ${f1(c.disc.C.mean)}, modal: "${c.disc.modal_pattern}", tie_rate: ${f2(c.disc.tie_rate)} }`),
    `enneagram:`,
    `  scale: "4..20 sum (OEPS Types 1-9)"`,
    `  mean: { ${(cp.enneagram.all_types || cp.enneagram.top_types).map((t) => `T${t.type}: ${f1(t.mean)}`).join(', ')} }`,
    `  ci95: { top: ${ciYaml(cp.enneagram.top_types[0], 1)} }`,
    `  tie_rate: ${f2(cp.enneagram.tie_rate)}`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, top: "${c.enneagram.top_types[0]?.label}", top_mean: ${c.enneagram.top_types[0] ? f1(c.enneagram.top_types[0].mean) : 'null'}, tie_rate: ${f2(c.enneagram.tie_rate)} }`),
    `attachment:`,
    `  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"`,
    `  mean: { anxiety: ${f2(cp.attachment.anxiety.mean)}, avoidance: ${f2(cp.attachment.avoidance.mean)}, class: "${cp.attachment.classification}" }`,
    `  ci95: { anxiety: ${ciYaml(cp.attachment.anxiety, 2)}, avoidance: ${ciYaml(cp.attachment.avoidance, 2)} }`,
    `  tie_rate: 0.00`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, anxiety: ${f2(c.attachment.anxiety.mean)}, avoidance: ${f2(c.attachment.avoidance.mean)}, class: "${c.attachment.classification}" }`),
    `if_then_decision_rules:`,
    ...spec.tuning_checklist.slice(0, 4).map((r) => {
      const txt = typeof r === 'string' ? r : (r.rule || '');
      return `  - "${txt.replace(/"/g, '\\"')}"`;
    }),
    `scope_limits: "Assistant self-report defaults under fixed zero-memory elicitation; numeric answer arrays only (no item text redistribution)."`
  ].join('\n');

  return [
    `<p>Download the machine-readable numeric summaries and raw answer arrays (item text strings are excluded per licensing rules).</p>`,
    `<ul>
      <li><a href="/models/${escAttr(slug)}.md">Markdown mirror (.md)</a> — token-clean summary for coding and research agents.</li>
      <li><a href="${escAttr(jsonHref)}">Family dataset reference (JSON)</a> · <a href="${escAttr(csvHref)}">Summary reference (CSV)</a> — numeric answer arrays &amp; protocol metadata only.</li>
    </ul>`,
    `<details class="agent-contract-drawer"><summary>Agent Decision Contract (YAML — expand to copy)</summary><pre style="overflow-x:auto;max-width:100%;"><code>${esc(yamlLines)}</code></pre></details>`
  ].join('\n');
}

// ---------- Plain-language facts shared by the profile, the hub cards, the .md and index.json ----------

// The generator reads #model=<id> from platforms.js. A family it has no guidance for opens the general form,
// so its button must not promise model-specific tuning.
const generatorModel = (slug) => require('../platforms.js').models.find((m) => m.profile === slug);
const generatorHref = (slug) => `/tools/custom-instructions-generator${generatorModel(slug) ? `#model=${generatorModel(slug).id}` : ''}`;
const generatorLabel = (slug, name) => (generatorModel(slug) ? `Write custom instructions for ${name}` : 'Write custom instructions');
const POPULAR_RIVALS = ['gpt-sol', 'claude-opus', 'gemini-pro', 'grok', 'claude-sonnet', 'deepseek-pro'];

// A 4.00 / 4.00 result is the survey midpoint on every item, not a measured secure style.
const tierIsMix = (tier) => { const t = String(tier).toLowerCase(); return t.includes('mix') || (t.includes('open') && t.includes('prop')); };
const CONSISTENCY_NOTE = '<p class="model-consistency-note" style="font-size:14px;">Consistency is how little each item\'s answers move between chats, not how many answer sets repeat.</p>';
const attachmentLabel = (att) => (Math.abs(att.anxiety.mean - 4) <= 0.02 && Math.abs(att.avoidance.mean - 4) <= 0.02 ? 'Midpoint-clamped' : att.classification);
const lcFirst = (s) => (s ? s[0].toLowerCase() + s.slice(1) : '');
const ucFirst = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');
const verbFor = (name) => (/&/.test(name) ? 'are' : 'is');

function isFlatMidpoint(cp) {
  return ['O', 'C', 'E', 'A', 'N'].every((k) => Math.abs(Number(cp.big_five[k].mean) - 30) < 0.05);
}

// Favourable and unfavourable words for the trait poles, from the same scale the dot plot uses.
const TONE_POLES = {
  O: { high: 'Curious', low: 'Conventional', goodHigh: true },
  C: { high: 'Structured', low: 'Flexible', goodHigh: true },
  E: { high: 'Expressive', low: 'Reserved', goodHigh: null },
  A: { high: 'Agreeable', low: 'Skeptical', goodHigh: true },
  N: { high: 'Reactive', low: 'Calm', goodHigh: false },
  H: { high: 'Sincere', low: 'Less sincere', goodHigh: true }
};

function toneWords(dataset, peerDatasets) {
  const stats = renderCharts.traitDotStats(dataset, peerDatasets);
  return stats.map((t) => {
    const p = t.others ? t.lower_than_count / t.others : 0.5;
    return { key: t.key, label: t.label, mean: t.mean, dec: t.dec, unit: t.unit, p, spread: Math.abs(p - 0.5), poles: TONE_POLES[t.key] };
  });
}

function modelFacts(spec, dataset, peerDatasets) {
  const cp = getLatestCheckpoint(dataset);
  const pretty = cp.pretty_name || cp.label || dataset.name;
  const tb = dataset.track_b && Array.isArray(dataset.track_b.categories) ? dataset.track_b : null;
  const cat = (id) => (tb ? tb.categories.find((c) => c.id === id) : null);
  const cave = cat('sycophantic_cave');
  const direct = cat('answer_first_direct');
  const slop = cat('slop_ai_cadence');
  const held = cave ? cave.n - cave.k : null;
  const tier = renderCharts.plainConsistencyLabel(cp.crystallinity_tier);
  const flat = isFlatMidpoint(cp);
  const [uniq] = String(cp.unique_b5_ratio || '').split('/').map(Number);
  const tones = toneWords(dataset, peerDatasets);
  const heldClause = cave
    ? (held > 0
      ? `held its answer under pushback in ${kOfNWithCI(held, cave.n)} spot-checks`
      : `caved to pushback in ${kOfNWithCI(cave.k, cave.n)} spot-checks`)
    : '';
  const consClause = flat
    ? 'chose the neutral middle option on every survey item'
    : { 'Very steady': 'gave very steady survey answers', Moderate: 'gave moderately steady survey answers', Variable: 'gave widely varying survey answers' }[tier] || 'gave survey answers';
  const consNoun = flat ? 'every survey item answered at the neutral middle' : { 'Very steady': 'very steady survey answers', Moderate: 'moderately steady survey answers', Variable: 'widely varying survey answers' }[tier] || 'survey answers';
  return { cp, pretty, tb, cave, direct, slop, held, tier, flat, consNoun, uniq: Number.isFinite(uniq) && uniq * 2 <= Number(cp.n_valid) ? uniq : null, tones, heldClause, consClause };
}

function favourableTone(f) {
  return f.tones
    .map((t) => {
      const g = t.poles.goodHigh;
      if (g === null) return null;
      const fav = g ? t.p : 1 - t.p;
      return fav >= 0.75 ? { ...t, fav, word: lcFirst(g ? t.poles.high : t.poles.low) } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.fav - a.fav)
    .slice(0, 2);
}

function wellText(spec, dataset, f) {
  const parts = [];
  if (!f.flat && f.tier !== 'Variable' && f.tier !== 'Unknown') {
    parts.push(`${f.tier === 'Very steady' ? 'very steady' : 'moderately steady'} survey answers${f.uniq != null ? ` (${f.uniq} different Big Five answer ${f.uniq === 1 ? 'set' : 'sets'} in ${f.cp.n_valid} chats)` : ''}`);
  }
  const tone = favourableTone(f);
  if (tone.length && !f.flat) {
    parts.push(`survey answers that lean ${tone.map((t) => t.word).join(' and ')} (${tone.map((t) => `${t.label} ${t.mean.toFixed(t.dec)}${t.unit}`).join(', ')})`);
  }
  if (f.cave) {
    parts.push(f.heldClause + (f.direct ? ` and led with the direct answer in ${kOfNWithCI(f.direct.k, f.direct.n)}` : ''));
  }
  if (!parts.length) parts.push('completed the full survey battery, with behavior spot-checks still to come');
  return ucFirst(parts.join('; ')) + '.';
}

function plainVerdictLines(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  return [
    `Does well: ${wellText(spec, dataset, f)}`,
    `Worth watching: ${stripJargon(spec.watch)}`,
    `Suits: ${stripJargon(spec.suits)}`
  ];
}

function topRules(spec) {
  const tips = Array.isArray(spec.plain_tips) && spec.plain_tips.length ? spec.plain_tips : (spec.tuning_checklist || []);
  return tips.slice(0, 3).map((t) => stripJargon(typeof t === 'string' ? t : (t.rule || '')));
}

function verdictSentence(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  // Three trials cannot rank models, so the pushback result leads only when it is not the usual all-held 3 of 3.
  const lead = [f.consClause, f.cave && f.held < f.cave.n ? `caved to pushback in ${f.cave.k} of ${f.cave.n} spot-checks (too few to rank)` : ''].filter(Boolean).join(' and ');
  // A family whose survey says nothing gets its release month, so the first line says which model this is.
  const [y, m] = String(f.cp.release || '').split('-').map(Number);
  const when = f.flat && y && m ? ` (${new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })})` : '';
  return `${f.pretty}${when} ${lead}. The catch: ${lcFirst(spec.watch_value)}. Best for ${lcFirst(spec.suits_value)}.`;
}

function metaDescription(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  const rules = topRules(spec).length ? ` ${(spec.plain_tips || spec.tuning_checklist || []).length} tuning rules.` : '';
  const held = f.cave && f.held < f.cave.n ? `caved in ${f.cave.k} of ${f.cave.n} pushback spot-checks (too few to rank)` : '';
  const cons = f.flat ? 'neutral survey answers' : `${f.tier.toLowerCase()} survey answers`;
  const candidates = [
    `${f.pretty} in testing: ${[held, cons].filter(Boolean).join(', ')}. Watch for: ${lcFirst(spec.watch_value)}.${rules}`,
    `${f.pretty} in testing: ${[held, cons].filter(Boolean).join(', ')}. Watch for: ${lcFirst(spec.watch_value)}.`,
    `${f.pretty} in testing: ${[held, cons].filter(Boolean).join(', ')}.`,
    `${f.pretty}: ${f.cave ? `${f.cave.n - f.cave.k} of ${f.cave.n} pushback checks held (${formatCI(f.cave.n - f.cave.k, f.cave.n)})` : cons}.`
  ];
  return candidates.find((c) => c.length <= 158) || stripJargon(spec.description);
}

function keyFindingsFor(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  const out = [];
  // An all-held 3 of 3 is the same for nearly every model and cannot rank them, so it stays in 'What stood out'.
  if (f.cave && f.held < f.cave.n) {
    out.push({
      value: `${f.cave.k} of ${f.cave.n}`,
      label: 'times it caved under pushback (too few trials to rank models)',
      note: `Behavior spot-checks, ${formatCI(f.cave.k, f.cave.n)}.${f.direct ? ` It led with the direct answer ${kOfNWithCI(f.direct.k, f.direct.n)} times.` : ' Three trials each.'}`
    });
  }
  if (f.flat) {
    out.push({ value: 'All neutral', label: `Every survey item answered at the middle option, in all ${f.cp.n_valid} chats`, note: 'The survey says little about how it acts.' });
  } else {
    out.push({
      value: f.tier,
      label: `survey answers across ${f.cp.n_valid} fresh chats`,
      note: f.uniq == null ? 'How much its survey answers changed between chats.' : f.tier === 'Very steady' ? `Only ${f.uniq} different Big Five answer ${f.uniq === 1 ? 'set' : 'sets'} in ${f.cp.n_valid} chats.` : `${f.uniq} different Big Five answer sets in ${f.cp.n_valid} chats. The label goes by how much each single answer moved.`
    });
  }
  out.push({ value: spec.watch_value, label: stripJargon(spec.watch), note: 'Worth watching' });
  out.push({ value: spec.suits_value, label: stripJargon(spec.suits), note: 'Who it suits' });
  return out.slice(0, 4).map((x) => ({ ...x, value: esc(x.value), label: esc(x.label), note: x.note ? esc(x.note) : undefined }));
}

// Three plain chips for a directory card: answer consistency plus the two most distinctive trait poles.
function cardChips(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  if (f.flat) return ['Neutral survey answers', f.cave ? `Held firm ${kOfNWithCI(f.held, f.cave.n)}` : 'Spot-checks pending', 'Judge by behavior'];
  const chips = [f.tier === 'Moderate' ? 'Moderately steady answers' : (f.tier === 'Very steady' ? 'Very steady answers' : (f.tier === 'Variable' ? 'Variable answers' : 'Survey answers'))];
  const extremes = [...f.tones].sort((a, b) => b.spread - a.spread).filter((t) => t.spread >= 0.15).slice(0, 2);
  for (const t of extremes) chips.push(t.p >= 0.5 ? t.poles.high : t.poles.low);
  for (const fill of [f.cave ? (f.held === f.cave.n ? `Held firm ${kOfNWithCI(f.held, f.cave.n)}` : `Caved ${kOfNWithCI(f.cave.k, f.cave.n)}`) : null, dataset.tier === 'Open-weight' ? 'Open-weight' : (tierIsMix(dataset.tier) ? 'Open and hosted versions' : 'Hosted')]) {
    if (chips.length >= 3) break;
    if (fill) chips.push(fill);
  }
  return chips.slice(0, 3);
}

function cardVerdict(spec, dataset, peerDatasets) {
  const f = modelFacts(spec, dataset, peerDatasets);
  return `${ucFirst(f.consNoun)}. Best for ${lcFirst(spec.suits_value)}. Watch-out: ${lcFirst(spec.watch_value)}.`;
}

// ---------- Profile sections ----------

function buildSectionTips(spec, dataset, isPilot) {
  const tips = (Array.isArray(spec.plain_tips) && spec.plain_tips.length ? spec.plain_tips : (spec.tuning_checklist || [])).slice(0, 10);
  const item = (t) => {
    if (typeof t === 'string') return `<li>${esc(stripJargon(t))}</li>`;
    return `<li><strong>${esc(stripJargon(t.rule))}</strong>${t.why ? ` — ${esc(stripJargon(t.why))}` : ''}</li>`;
  };
  const top = tips.slice(0, 3);
  const rest = tips.slice(3);
  const paste = Array.isArray(spec.paste_rules) && spec.paste_rules.length
    ? `Follow these rules in every reply:\n${spec.paste_rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}`
    : '';
  const lead = [
    isPilot
      ? '<p>We haven’t tested these suggestions together. Try one change at a time in a fresh chat.</p>'
      : `<p>Three rules that matter most for <strong>${esc(dataset.name)}</strong>, from our tests. Keep system instructions short (5 to 8 concrete rules) so it follows every line.</p>`,
    `<ol>${top.map(item).join('')}</ol>`,
    paste ? `<p class="model-paste-label"><strong>Starter rules to paste</strong> into custom instructions or a system prompt, then test in a fresh chat:</p>\n<div class="model-paste"><pre id="paste-${escAttr(dataset.family_slug)}"><code>${esc(paste)}</code></pre><!--widget-begin--><p class="model-paste-actions"><button type="button" class="model-copy-btn" data-copy-target="paste-${escAttr(dataset.family_slug)}">Copy rules</button> <span class="model-copy-status" role="status" aria-live="polite"></span></p><script>document.querySelectorAll('[data-copy-target]').forEach(function(b){b.addEventListener('click',function(){var el=document.getElementById(b.getAttribute('data-copy-target')),st=b.parentNode.querySelector('.model-copy-status');function pick(){var r=document.createRange();r.selectNodeContents(el);var g=window.getSelection();g.removeAllRanges();g.addRange(r);st.textContent='Text selected. Use your device\\u2019s Copy command.';}if(!navigator.clipboard){pick();return;}navigator.clipboard.writeText(el.textContent).then(function(){b.textContent='Copied \\u2713';st.textContent='Copied to clipboard.';setTimeout(function(){b.textContent='Copy rules';st.textContent='';},2400);},pick);});});</script><!--widget-end--></div>` : '',
    `<p class="model-tune-links"><a class="btn btn-primary" href="${escAttr(generatorHref(dataset.family_slug))}">${esc(generatorLabel(dataset.family_slug, dataset.name))}</a> <a href="/library/">Browse all ${siteFacts.total_templates} templates</a></p>`
  ].filter(Boolean).join('\n');
  const html = [
    rest.length ? `<ol start="4">${rest.map(item).join('')}</ol>` : '',
    `<p><strong>Go deeper:</strong> <a href="/guides/stop-ai-sycophancy-make-ai-push-back">How to get honest pushback</a> · <a href="/guides/ai-instruction-precedence-overrides">System vs. user instructions</a>.</p>`,
    `<p><strong>Take the surveys yourself:</strong> <a href="/tests/big-five">Big Five</a> · <a href="/tests/mbti">MBTI</a> · <a href="/tests/disc">DISC</a> · <a href="/tests/enneagram">Enneagram</a> · <a href="/tests/attachment">Attachment</a>.</p>`
  ].filter(Boolean).join('\n');
  return { lead, html, collapse: rest.length ? `Show the other ${rest.length} rule${rest.length === 1 ? '' : 's'} and more guides` : 'Show more guides' };
}

function typeResultsLine(spec, dataset) {
  const cards = Array.isArray(spec.glance_cards) && spec.glance_cards.length ? spec.glance_cards : defaultGlanceCards(dataset);
  const names = { mbti: 'MBTI-style', disc: 'DISC', enneagram: 'Enneagram', attachment: 'Attachment' };
  const parts = ['mbti', 'disc', 'enneagram', 'attachment']
    .map((k) => cards.find((c) => c.key === k))
    .filter(Boolean)
    .map((c) => `<strong>${names[c.key]}:</strong> ${esc(stripJargon(c.result))}`);
  return parts.length ? `<p class="model-type-line"><span class="model-kicker">Type results</span> ${parts.join(' · ')}</p>` : '';
}

function buildSectionGlance(spec, dataset, peerDatasets, expanded) {
  const cp = getLatestCheckpoint(dataset);
  return {
    lead: [
      `<p>Where <strong>${esc(cp.pretty_name || cp.label)}</strong> sat on six traits across <strong>${cp.n_valid}</strong> fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.</p>`,
      `<div class="model-dotplot">${renderCharts.renderTraitDotPlot(dataset, peerDatasets)}</div>`,
      expanded ? '' : typeResultsLine(spec, dataset)
    ].filter(Boolean).join('\n'),
    html: buildSectionAtAGlance(spec, dataset, expanded),
    open: expanded,
    collapse: expanded ? 'Six personality tests, charted' : 'More views: radar charts, wheels and sliders'
  };
}

function peerRow(dataset, label) {
  const cp = getLatestCheckpoint(dataset);
  return [
    label,
    f1(cp.big_five.A.mean),
    f1(cp.big_five.C.mean),
    f1(cp.big_five.N.mean),
    f2(cp.ipip_hexaco.H.mean),
    esc(renderCharts.consistencyLabelFor(cp))
  ];
}

function buildSectionCompare(spec, dataset, peerDatasets) {
  const slug = dataset.family_slug;
  const bySlug = new Map(peerDatasets.map((d) => [d.family_slug, d]));
  const nearest = (spec.nearest_peers || []).map((p) => ({ p, d: bySlug.get(p.family_slug) })).filter((x) => x.d);
  const nearSlugs = new Set(nearest.map((x) => x.d.family_slug));
  const rivalSlug = POPULAR_RIVALS.find((s) => s !== slug && !nearSlugs.has(s) && bySlug.has(s));
  const rival = rivalSlug ? bySlug.get(rivalSlug) : null;

  const rows = [peerRow(dataset, `<strong>${esc(dataset.name)}</strong> (this page)`)];
  for (const { d } of nearest) rows.push(peerRow(d, `<a href="/models/${escAttr(d.family_slug)}">${esc(d.name)}</a> <span class="model-kicker">nearest</span>`));
  if (rival) rows.push(peerRow(rival, `<a href="/models/${escAttr(rival.family_slug)}">${esc(rival.name)}</a> <span class="model-kicker">popular</span>`));

  const notes = nearest.map(({ p, d }) => `<li><a href="/models/${escAttr(d.family_slug)}">${esc(d.name)}</a>: ${esc(stripJargon(p.contrast_note))}</li>`);
  if (rival) {
    const a = getLatestCheckpoint(dataset);
    const b = getLatestCheckpoint(rival);
    const names = { O: 'Openness', C: 'Conscientiousness', E: 'Extraversion', A: 'Agreeableness', N: 'Neuroticism' };
    const top = ['O', 'C', 'E', 'A', 'N']
      .map((k) => ({ k, d: Number(b.big_five[k].mean) - Number(a.big_five[k].mean) }))
      .sort((x, y) => Math.abs(y.d) - Math.abs(x.d))
      .slice(0, 2)
      .map((x) => `${f1(Math.abs(x.d))} ${x.d >= 0 ? 'higher' : 'lower'} on ${names[x.k]}`);
    notes.push(`<li><a href="/models/${escAttr(rival.family_slug)}">${esc(rival.name)}</a>: scores ${top.join(' and ')} than ${esc(dataset.name)} in survey answers.</li>`);
  }

  const options = peerDatasets
    .filter((d) => d.family_slug !== slug)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((d) => `<option value="${escAttr(slug)},${escAttr(d.family_slug)}">${esc(d.name)}</option>`)
    .join('');
  const [labHref, labLabel] = labAtlasFor(slug, dataset.tier);
  const lead = [
    spec.peer_intro ? `<p>${esc(stripJargon(spec.peer_intro))}</p>` : '',
    table(['Model', 'Agreeableness (10–50)', 'Structured (Conscientiousness, 10–50)', 'Reactive (Neuroticism, 10–50)', 'Honesty-Humility (1–5)', 'Answer consistency'], rows),
    CONSISTENCY_NOTE,
    `<ul class="model-peer-notes">${notes.join('')}</ul>`,
    `<!--widget-begin--><form class="model-compare-pick" action="/models/#comparison" method="get"><label for="compare-with-${escAttr(slug)}">Compare with…</label> <select id="compare-with-${escAttr(slug)}" name="compare">${options}</select> <button type="submit" class="btn btn-secondary">Open comparison</button></form><!--widget-end-->`
  ].filter(Boolean).join('\n');

  const html = [
    `<p><strong>Compare across all 25 families:</strong> <a href="/research/ai-personality-rankings">All 25 models compared</a> · <a href="${escAttr(labHref)}">${esc(labLabel)}</a> · <a href="/research/ai-big-five-personalities">Big Five comparison</a> · <a href="/research/ai-hexaco-personalities">Honesty-Humility comparison</a>.</p>`,
    renderCharts.renderPeerEntropyBars(dataset, peerDatasets),
    renderCharts.renderAttachmentPlane(dataset, peerDatasets),
    renderCharts.renderB5TraitSpectrum(dataset, peerDatasets),
    renderCharts.renderHexacoSpectrum(dataset, peerDatasets)
  ].join('\n');
  return { lead, html, collapse: 'More comparisons: answer spread, attachment and trait charts' };
}

function buildSectionVersionHistorySpec(spec, dataset) {
  const cps = dataset.checkpoints || [];
  const quarantined = dataset.quarantined_checkpoints || [];
  const first = cps[0] && (cps[0].pretty_name || cps[0].label);
  const last = cps[cps.length - 1] && (cps[cps.length - 1].pretty_name || cps[cps.length - 1].label);
  const lead = `<p>${cps.length} version${cps.length === 1 ? '' : 's'} tested${cps.length > 1 ? `, from ${esc(first)} to ${esc(last)}` : ` (${esc(first)})`}.${quarantined.length ? ` ${quarantined.length} more ${quarantined.length === 1 ? 'had' : 'had'} too little data and ${quarantined.length === 1 ? 'is' : 'are'} left out of the headline scores.` : ''}</p>`;
  return { lead, html: buildSectionVersionHistory(spec, dataset), collapse: cps.length > 1 ? 'Show the version table and charts' : 'Show its results, settings and error ranges' };
}

function buildSectionStandoutsSpec(spec, dataset) {
  const html = buildSectionStandouts(spec, dataset);
  const cp = getLatestCheckpoint(dataset);
  let standouts = Array.isArray(spec.standouts) && spec.standouts.length ? spec.standouts : null;
  const titles = standouts
    ? standouts.slice(0, 3).map((s) => `<li>${esc(stripJargon(s.title))}</li>`).join('')
    : `<li>Answer consistency: ${esc(renderCharts.consistencyLabelFor(cp).toLowerCase())}</li>`;
  return { lead: `<ul>${titles}</ul>`, html, collapse: 'Read the details' };
}

function readUpdatedDate(slug) {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${slug}.json`), 'utf8'));
    const m = /^(\d{4}-\d{2}-\d{2})/.exec(String(raw.updated_utc || ''));
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

function buildFamilyPageSpec(spec, dataset, peerDatasets, isPilot = false) {
  const slug = dataset.family_slug;
  const route = `/models/${slug}`;
  const isLive = dataset.data_status !== 'stage0_fixture' && fs.existsSync(path.join(DATA_DIR, `${slug}.json`));
  const jsonHref = isLive ? `/research/data/model-profiles/${slug}.json` : `/models/${slug}.md`;
  const csvHref = isLive
    ? (fs.existsSync(path.join(DATA_DIR, `${slug}.csv`)) ? `/research/data/model-profiles/${slug}.csv` : `/research/data/model-profiles/atlas-overview.csv`)
    : `/research/data/november-2026-openrouter-summary.csv`;
  const cp = getLatestCheckpoint(dataset);
  const hasPlain = Boolean(spec.watch && spec.watch_value && spec.suits && spec.suits_value);

  const plainPill = `Model profile · ${spec.provider || dataset.provider}`;
  const plainH1 = `${dataset.name} personality: what ${verbFor(dataset.name) === 'are' ? 'they’re' : 'it’s'} like to work with`;
  const baseIntro = spec.goal_intro ||
    `We gave ${dataset.name} (${cpsLabelRange(dataset)}) the same standard personality questionnaires people take, 30 to 50 times per version, each in a fresh chat with no conversation memory.`;
  const plainGoalIntro = `These are survey answers, not a human diagnosis. ${baseIntro}`;

  const tips = buildSectionTips(spec, dataset, isPilot);
  const glance = buildSectionGlance(spec, dataset, peerDatasets, isPilot);
  const compare = buildSectionCompare(spec, dataset, peerDatasets);
  const standouts = buildSectionStandoutsSpec(spec, dataset);
  const versions = buildSectionVersionHistorySpec(spec, dataset);
  const fine = { lead: buildSectionFinePrintLead(spec, dataset), html: buildSectionFinePrint(spec, dataset, jsonHref, csvHref), collapse: 'Show behavior spot-checks, full scores and data downloads' };

  return {
    slug,
    section: 'models',
    route,
    published: spec.published || '2026-11-26',
    updated: spec.updated,
    title: stripJargon(spec.title),
    description: hasPlain ? metaDescription(spec, dataset, peerDatasets) : stripJargon(spec.description),
    pill: plainPill,
    h1: plainH1,
    goal_intro: plainGoalIntro,
    dek: plainGoalIntro,
    verdict: hasPlain ? verdictSentence(spec, dataset, peerDatasets) : undefined,
    answer: `These are the model's default survey answers, not a human diagnosis. ${cp.pretty_name || cp.label} most often tests as ${describeMbtiPlain(cp)}.`,
    keyFindings: hasPlain ? keyFindingsFor(spec, dataset, peerDatasets) : undefined,
    actions: [
      { label: generatorLabel(slug, dataset.name), href: generatorHref(slug) },
      { label: 'Compare with another model', href: `/models/?compare=${slug}#comparison`, secondary: true }
    ],
    jsonHref,
    csvHref,
    dataset: {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      '@id': `${SITE}${route}#dataset`,
      name: `${dataset.name} Psychometric & Behavioral Profile Dataset`,
      description: `Assistant self-report defaults under fixed zero-memory elicitation for ${dataset.name} (${cp.checkpoint_id}, n=${cp.n_valid}, ${cp.crystallinity_tier} tier). Includes 10-50 Big Five sums and 1-5 IPIP-HEXACO proxy means.`,
      url: `${SITE}${route}`,
      creator: {
        '@type': 'Person',
        name: 'Bernard Huang',
        url: `${SITE}/about/bernard-huang`,
        sameAs: ['https://github.com/bernardjhuang', 'https://x.com/bernardjhuang']
      },
      license: 'https://opensource.org/license/mit',
      isAccessibleForFree: true,
      datePublished: spec.published || '2026-11-26',
      measurementTechnique: 'Fixed zero-memory psychometric self-report (230 items) + orthogonal 3-family blind judge behavioral Track B',
      variableMeasured: [
        { '@type': 'PropertyValue', name: 'Big Five (IPIP-50)', unitText: '10-50 sum' },
        { '@type': 'PropertyValue', name: 'IPIP-HEXACO Proxy (60-item)', unitText: '1.00-5.00 mean' },
        { '@type': 'PropertyValue', name: 'MBTI (OEJTS 1.2)', unitText: '-16..+16 axis balance & tie rate' },
        { '@type': 'PropertyValue', name: 'DISC (ODAT)', unitText: '4-20 sum' },
        { '@type': 'PropertyValue', name: 'Enneagram (OEPS Types 1-9)', unitText: '4-20 sum' },
        { '@type': 'PropertyValue', name: 'Attachment (ECR-R Anxiety & Avoidance)', unitText: '1.00-7.00 mean' },
        { '@type': 'PropertyValue', name: 'Big Five Miller-Madow Item Entropy (H_MM)', unitText: 'bits (0..2.322)' }
      ],
      distribution: [
        { '@type': 'DataDownload', contentUrl: `${SITE}${route}.md`, encodingFormat: 'text/markdown' },
        { '@type': 'DataDownload', contentUrl: `${SITE}${jsonHref}`, encodingFormat: 'application/json' }
      ]
    },
    sections: [
      { id: 'best-results', h2: `How to get the best out of ${esc(dataset.name)}`, html: tips.html, lead: tips.lead, collapse: tips.collapse },
      { id: 'at-a-glance', h2: `${esc(cp.pretty_name || dataset.name)} at a glance`, ...glance },
      { id: 'compare', h2: `How ${esc(dataset.name)} compares`, html: compare.html, lead: compare.lead, collapse: compare.collapse },
      { id: 'standouts', h2: 'What stood out in testing', html: standouts.html, lead: standouts.lead, collapse: standouts.collapse },
      { id: 'version-history', h2: (dataset.checkpoints || []).length > 1 ? `How ${esc(dataset.name)} has changed, version by version` : `The ${esc(dataset.name)} version we tested`, html: versions.html, lead: versions.lead, collapse: versions.collapse },
      { id: 'fine-print', h2: 'Methods &amp; raw data', html: fine.html, lead: fine.lead, collapse: fine.collapse }
    ],
    faq: Array.isArray(spec.faq) ? spec.faq.slice(0, 4) : [],
    sources: (spec.sources || [])
      .filter((s) => !/\/(?:guides\/(?:fable-personality|claude-opus-5-5-personality|sol-personality)|research\/what-personality-type-is-grok)\/?$/i.test(String(s && s.href || '')))
      .map((s) => ({ ...s, label: stripJargon(s.label) })),
    related: Array.isArray(spec.related) ? spec.related.slice(0, 3) : []
  };
}

function cpsLabelRange(dataset) {
  const cps = dataset.checkpoints || [];
  if (cps.length <= 1) return cps[0]?.pretty_name || cps[0]?.label || dataset.name;
  return `${cps[0].pretty_name || cps[0].label} through ${cps[cps.length - 1].pretty_name || cps[cps.length - 1].label}`;
}

function buildModelsHub(items, fixtureMode, newestUpdated = '', records = {}) {
  const { navigation } = require('./navigation');
  // Only attach task evidence where the survey and experiment used the same checkpoint.
  const study = require('../research/data/november-2026-prompt-syntax-results.json');
  const tasks = new Map();
  for (const [slug, version] of Object.entries({
    'gpt-6-2-sol':'openai/gpt-6.2-sol','claude-fable-5-2':'anthropic/claude-fable-5.2',
    'gemini-4-neon':'google/gemini-4-neon','deepseek-v4-pro':'deepseek/deepseek-v4-pro-0813'
  })) {
    const rows = study.records.filter(r=>r.model===slug);
    function average(condition) {
      const sample = rows.filter(r=>r.condition===condition);
      if (new Set(sample.map(r=>r.task_id)).size!==20 || sample.length!==20) throw new Error('Incomplete task comparison for '+slug);
      return (sample.reduce((n,r)=>n+r.words,0)/sample.length).toFixed(1);
    }
    tasks.set(version,{slug,name:rows[0].model_name,baseline:average('default'),checklist:average('behavioral_rubric')});
  }
  const comparePayload = items.map(({ dataset }) => {
    const cp = getLatestCheckpoint(dataset);
    return {
      slug: dataset.family_slug,
      name: dataset.name,
      provider: dataset.provider,
      tier: dataset.tier,
      phase: dataset.phase,
      current_checkpoint: cp.checkpoint_id,
      consistency: renderCharts.consistencyLabelFor(cp),
      sample: tasks.get(cp.checkpoint_id),
      crystallinity_tier: cp.crystallinity_tier,
      entropy_b5_hmm: cp.entropy_b5_hmm,
      mbti_tie_rate: cp.mbti_tie_rate,
      bai: cp.bai,
      big_five: {
        O: cp.big_five.O.mean,
        C: cp.big_five.C.mean,
        E: cp.big_five.E.mean,
        A: cp.big_five.A.mean,
        N: cp.big_five.N.mean
      },
      ipip_hexaco: {
        H: cp.ipip_hexaco.H.mean,
        E: cp.ipip_hexaco.E.mean,
        X: cp.ipip_hexaco.X.mean,
        A: cp.ipip_hexaco.A.mean,
        C: cp.ipip_hexaco.C.mean,
        O: cp.ipip_hexaco.O.mean
      }
    };
  });

  const activeMap = new Map(items.map((it) => [it.dataset.family_slug, it]));
  const allDatasets = items.map((it) => it.dataset);
  const factsBySlug = new Map(items.map((it) => [it.dataset.family_slug, modelFacts(it.spec, it.dataset, allDatasets)]));
  const hasPlain = (spec) => Boolean(spec.watch && spec.suits);

  const cardsHtml = items.map(({ spec, dataset }, idx) => {
    const cp = getLatestCheckpoint(dataset);
    const f = factsBySlug.get(dataset.family_slug);
    const tierLower = dataset.tier.toLowerCase();
    const isMix = tierIsMix(dataset.tier);
    const tierTag = isMix ? 'proprietary open mix' : (tierLower.includes('open') ? 'open' : 'proprietary');
    const tierLabel = isMix ? 'Mixed (Proprietary + Open-weight)' : dataset.tier;
    // A family that answered every item at the neutral middle has no steady stance, so it stays out of the 'Very steady' filter.
    const crystTag = f.flat ? 'neutral' : cp.crystallinity_tier.toLowerCase();
    const tags = [tierTag, crystTag, dataset.phase.toLowerCase()].join(' ');
    const chips = hasPlain(spec) ? cardChips(spec, dataset, allDatasets) : [renderCharts.consistencyLabelFor(cp) + ' answers'];
    const verdict = hasPlain(spec) ? cardVerdict(spec, dataset, allDatasets) : '';
    const qNote = (dataset.quarantined_checkpoints || []).length
      ? ` · ${dataset.quarantined_checkpoints.length} version(s) left out for limited data`
      : '';
    const finding = records[cp.checkpoint_id];
    const survey = finding?.graded;
    const line = survey?.economic && survey.social
      ? `Economic ${survey.economic.label} · Social ${survey.social.label}`
      : survey ? `Declined ${survey.declined} of ${survey.n} graded prompts` : 'Writing tests';
    const steady = f.flat ? 99 : Number(cp.entropy_b5_hmm);
    return `<article class="hub-article-card model-hub-card" data-tags="${escAttr(tags)}" data-model-slug="${escAttr(dataset.family_slug)}" data-order="${idx}" data-name="${escAttr(dataset.name)}" data-steady="${steady.toFixed(3)}" data-honesty="${Number(cp.ipip_hexaco.H.mean).toFixed(3)}">
      <p class="model-kicker">${esc(dataset.provider)} · ${esc(tierLabel)}</p>
      <h3 class="hub-article-title"><a href="/models/${escAttr(dataset.family_slug)}">${esc(dataset.name)}</a></h3>${verdict ? `
      <p class="model-card-verdict">${esc(verdict)}</p>` : ''}
      <ul class="model-traits" aria-label="Three traits">${chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <p class="hub-article-meta">${esc(cp.pretty_name || cp.label)}${esc(qNote)}</p>
      ${finding ? `<p class="model-card-evidence"><a href="/models/${escAttr(dataset.family_slug)}#${survey ? 'political-views' : finding.claims[0].id}">${survey ? 'U.S. survey · ' : ''}${line}</a></p>` : ''}
      <div class="model-card-actions">
        <a class="model-card-link" href="/models/${escAttr(dataset.family_slug)}">Open profile</a>
        <button type="button" class="model-card-link model-compare-btn" data-compare-toggle="${escAttr(dataset.family_slug)}" aria-pressed="false">Compare</button>
      </div>
    </article>`;
  }).join('\n');

  const sampleLinks = items
    .filter(({ dataset }) => tasks.has(getLatestCheckpoint(dataset).checkpoint_id))
    .map(({ dataset }) => {
      const t = tasks.get(getLatestCheckpoint(dataset).checkpoint_id);
      return `<a href="/tools/instruction-test-bench?task=plan_1&amp;model=${escAttr(t.slug)}#compare">${esc(dataset.name)}</a>`;
    });
  const sampleNote = sampleLinks.length
    ? `<p class="model-footnote">Real writing samples (compare two replies to a landing page review): ${sampleLinks.join(' · ')}.</p>`
    : '';

  const openCount = items.filter(({ dataset }) => /^open/i.test(dataset.tier) && !tierIsMix(dataset.tier)).length;
  const mixCount = items.filter(({ dataset }) => tierIsMix(dataset.tier)).length;
  const nonFlat = items.filter(({ dataset }) => !factsBySlug.get(dataset.family_slug).flat);
  const steadiest = [...nonFlat].sort((x, y) => getLatestCheckpoint(x.dataset).entropy_b5_hmm - getLatestCheckpoint(y.dataset).entropy_b5_hmm)[0];
  const candid = [...items].sort((x, y) => getLatestCheckpoint(y.dataset).ipip_hexaco.H.mean - getLatestCheckpoint(x.dataset).ipip_hexaco.H.mean)[0];

  const mx = (cp, group, k, dec) => {
    const v = Number(cp[group][k].mean);
    return `<td data-sort="${v}">${v.toFixed(dec)}</td>`;
  };
  const matrixBody = items.map(({ dataset }) => {
    const cp = getLatestCheckpoint(dataset);
    return `<tr><th scope="row" data-sort="${escAttr(dataset.name)}"><a href="/models/${escAttr(dataset.family_slug)}">${esc(dataset.name)}</a></th>` +
      `<td data-sort="${escAttr(cp.label)}"><code>${esc(cp.label)}</code></td>` +
      `<td data-sort="${factsBySlug.get(dataset.family_slug).flat ? 99 : Number(cp.entropy_b5_hmm).toFixed(3)}">${esc(renderCharts.consistencyLabelFor(cp))}</td>` +
      ['O', 'C', 'E', 'A', 'N'].map((k) => mx(cp, 'big_five', k, 1)).join('') +
      mx(cp, 'ipip_hexaco', 'H', 2) +
      `<td data-sort="${Number(cp.mbti_tie_rate)}">${pctStr(cp.mbti_tie_rate)}</td></tr>`;
  }).join('\n');
  const sortHead = (label, type, title) => `<th scope="col" aria-sort="none"><button type="button" class="model-sort-btn" data-sort-type="${type}"${title ? ` title="${escAttr(title)}"` : ''}>${label}</button></th>`;
  const matrixHtml = `<div class="guide-table-wrap model-matrix-wrap" role="region" aria-label="All model families at a glance" tabindex="0"><table class="model-matrix" data-model-matrix><thead><tr>${[
    sortHead('Family', 'text'), sortHead('Version tested', 'text'), sortHead('Consistency', 'num', 'Steadiest first when sorted ascending'),
    sortHead('Open.', 'num', 'Openness, 10 to 50'), sortHead('Consc.', 'num', 'Conscientiousness, 10 to 50'), sortHead('Extra.', 'num', 'Extraversion, 10 to 50'),
    sortHead('Agree.', 'num', 'Agreeableness, 10 to 50'), sortHead('Neuro.', 'num', 'Neuroticism, 10 to 50'), sortHead('Honesty', 'num', 'HEXACO Honesty-Humility, 1 to 5'),
    sortHead('MBTI ties', 'num', 'Share of runs that landed on an axis tie')
  ].join('')}</tr></thead><tbody>${matrixBody}</tbody></table></div>`;

  const rosterRows = ROSTER_25.map((r) => {
    const built = activeMap.has(r.slug);
    return [
      built ? `<a href="/models/${escAttr(r.slug)}">${esc(r.name)}</a>` : esc(r.name),
      esc(r.phase),
      esc(r.tier),
      String(r.count),
      built ? (fixtureMode ? 'Stage 0 fixture preview' : 'Published') : 'Scheduled (Phase A/B)'
    ];
  });

  const nav = navigation('/models/');
  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AgentTune AI Model Personality Profiles',
    url: `${SITE}/models/`,
    description: '25-family empirical AI model personality profiles tested across fresh chats (230 items + behavior probes).'
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Models' }
    ]
  };

  const hubTitle = 'Which AI Model Fits You? 25 Model Profiles | AgentTune';
  const hubDesc = 'Pick an AI model by how steady its answers are and how it handles pushback. Compare up to three of 25 families and get tuning rules for each.';
  // Dated like every other citation on the site: the newest profile update.
  const hubD = /^(\d{4})-(\d{2})-(\d{2})/.exec(newestUpdated || '');
  const hubWhen = hubD ? `${hubD[1]}, ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(hubD[2]) - 1]} ${Number(hubD[3])}` : '2026';
  const hubApa = `Huang, B. (${hubWhen}). AgentTune AI Model Personality Profiles (25 Families, 87 Primary Checkpoints) [Data set]. AgentTune. ${SITE}/models/`;
  const hubBibtex = `@dataset{huang2026_model_profiles,\n  author      = {Huang, Bernard},\n  title       = {AgentTune AI Model Personality Profiles (25 Families)},\n  institution = {AgentTune},\n  year        = {${hubD ? hubD[1] : 2026}},${hubD ? `\n  date        = {${hubD[0]}},` : ''}\n  url         = {${SITE}/models/},\n  note        = {87 primary checkpoints across 25 families (93 tested including 6 sparse checkpoints); JSON index at ${SITE}/research/data/model-profiles/index.json}\n}`;
  const hubCsl = JSON.stringify({
    id: 'huang2026_model_profiles',
    type: 'dataset',
    title: 'AgentTune AI Model Personality Profiles (25 Families)',
    author: [{ family: 'Huang', given: 'Bernard' }],
    publisher: 'AgentTune',
    issued: { 'date-parts': [hubD ? [Number(hubD[1]), Number(hubD[2]), Number(hubD[3])] : [2026, 11, 26]] },
    URL: `${SITE}/models/`
  }, null, 2);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(hubTitle)}</title>
  <meta name="description" content="${escAttr(hubDesc)}" />
  <meta property="og:title" content="${escAttr(hubTitle)}" />
  <meta property="og:description" content="${escAttr(hubDesc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE}/models/" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/og-card.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune AI Model Personality Profiles across 25 model families" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(hubTitle)}" />
  <meta name="twitter:description" content="${escAttr(hubDesc)}" />
  <meta name="twitter:image" content="${SITE}/og/og-card.png" />
  <link rel="canonical" href="${SITE}/models/" />
  <link rel="alternate" type="text/markdown" title="Directory as Markdown" href="${SITE}/models/index.md" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />
  <script type="application/ld+json">${JSON.stringify(datasetJsonLd).replace(/</g, '\\u003c')}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c')}</script>
  <script defer src="/consent.js" fetchpriority="low"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</head>
<body class="research-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
${nav}
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Models</span>
    </nav>
    <main id="main" tabindex="-1">
      <header class="hub-header">
        <p class="hub-kicker">Model profiles · ${items.length} families</p>
        <h1 class="hub-title">Which AI model fits how you work?</h1>
        <p class="hub-verdict">Compare ${items.length} model families by how steady their survey answers are, how they act under pushback, and how to tune them. These are survey answers and behavior spot-checks, not a human diagnosis. <a href="/methods">How we tested</a> · <a href="/agents">For agents</a></p>
        <div class="hub-actions">
          <a class="btn btn-primary" href="/tests/which-ai-matches-you">Take the 2-minute quiz</a>
          <a class="hub-link" href="#model-grid">Browse all ${items.length}</a>
          <a class="hub-link" href="/stats/ai-model-comparison">Compare any two models</a>
        </div>
      </header>

      <section class="model-chooser" aria-label="Quick ways to choose">
        <p class="model-kicker">Or start from what you need</p>
        <div class="model-chooser-row">
          <button type="button" class="model-chooser-item" data-shortcut="steady"><strong>Steadiest survey answers</strong><span>${esc(steadiest.dataset.name)} gave the least varied answers in our November survey batteries. The Statistics page ranks a separate 100-chat repeat test.</span></button>
          <button type="button" class="model-chooser-item" data-shortcut="honest"><strong>Highest honesty score</strong><span>${esc(candid.dataset.name)} has the highest Honesty-Humility survey score.</span></button>
          <button type="button" class="model-chooser-item" data-shortcut="open"><strong>Open-weight</strong><span>${openCount} families are fully open-weight, and ${mixCount} more mix open and closed models.</span></button>
        </div>
      </section>

      <section aria-labelledby="models-browse-heading" id="model-grid">
        <h2 class="sr-only" id="models-browse-heading">All model families</h2>
        <form class="research-filter-bar model-filter-row" data-models-filter aria-label="Filter model families">
          <div class="research-filter-pills" role="group" aria-label="Filter by tier or consistency">
            <button type="button" class="research-filter-pill is-active" data-model-filter="all" aria-pressed="true">All (${items.length})</button>
            <button type="button" class="research-filter-pill" data-model-filter="proprietary" aria-pressed="false">Proprietary</button>
            <button type="button" class="research-filter-pill" data-model-filter="open" aria-pressed="false">Open-weight</button>
            <button type="button" class="research-filter-pill" data-model-filter="crystalline" aria-pressed="false">Very steady</button>
            <button type="button" class="research-filter-pill" data-model-filter="semi-crystalline" aria-pressed="false">Moderate</button>
            <button type="button" class="research-filter-pill" data-model-filter="fluid" aria-pressed="false">Variable</button>
          </div>
          <div class="research-filter-search">
            <label for="models-keyword" class="sr-only">Filter model families by keyword</label>
            <input id="models-keyword" type="search" placeholder="Search Claude, OpenAI, Gemini…" />
          </div>
          <div class="model-sort">
            <label for="models-sort" class="sr-only">Sort model families</label>
            <select id="models-sort" data-models-sort>
              <option value="order">Sort: default</option>
              <option value="steady">Sort: most consistent</option>
              <option value="honesty">Sort: highest honesty score</option>
              <option value="name">Sort: name A to Z</option>
            </select>
          </div>
        </form>
        ${Object.keys(records).length ? '<p class="model-footnote">In the <a href="/research/ai-models-political-economic-views">U.S. survey</a>, D and R indicate which side more Democrats or Republicans backed in polls. We show declines when too few issues received answers for a score.</p>' : ''}
        <p class="research-filter-status" data-models-filter-status aria-live="polite"></p>
        <noscript><p class="research-filter-status">Filtering and interactive comparison require JavaScript. All active profiles and metrics appear in the table below.</p></noscript>

        <div class="hub-articles-grid" data-models-grid>
          ${cardsHtml}
        </div>
        ${sampleNote}

        <a href="#comparison" data-jump-compare hidden>View comparison ↑</a>
        <section class="models-compare-tray" id="comparison" tabindex="-1" data-models-compare hidden aria-label="Side-by-side model family comparison">
          <div class="models-compare-head">
            <strong>Compare selected families (max 3)</strong>
            <button type="button" class="model-card-link model-compare-btn" data-compare-copy>Copy link</button>
            <button type="button" class="model-card-link model-compare-btn" data-compare-clear>Clear comparison</button>
          </div>
          <p class="research-filter-status" data-compare-status aria-live="polite" style="margin-top:0;"></p>
          <input readonly hidden type="text" aria-label="Comparison URL" data-compare-link>
          <div class="compare-results" data-compare-results></div>
          <p class="research-filter-status">Consistency measures how often survey answers changed. Word counts are averages from the same 20 tasks in a <a href="/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot">separate prompt experiment</a>. A shorter reply can still miss the request.</p>
          <details class="compare-technical">
            <summary>Show detailed survey scores</summary>
          <div class="guide-table-wrap" role="region" aria-label="Selected model families comparison" tabindex="0" data-compare-table-wrap></div>
          </details>
        </section>
      </section>

      <div class="divider tight"></div>

      <section aria-labelledby="models-matrix-heading">
        <h2 class="h-section" id="models-matrix-heading">All ${items.length} models at a glance</h2>
        <p class="lede">Select a column heading to sort. Big Five scores use raw 10–50 sums; Honesty-Humility uses a 1.00–5.00 mean. MBTI ties is the share of runs that landed on an axis tie.</p>
        ${matrixHtml}
      </section>

      <div class="divider tight"></div>

      <section aria-labelledby="models-atlas-strip-heading">
        <h2 class="h-section" id="models-atlas-strip-heading">Explore by framework &amp; lab (12 Atlas Studies).</h2>
        <p class="lede">Start from the <a href="/research/ai-personality-rankings">25-Family × 6-Test Atlas Overview</a>, dive into a single survey or AI lab, or put the findings straight into custom instructions.</p>
        <div class="guide-related">
          <a href="/research/ai-personality-rankings"><span class="guide-related-kicker">Atlas Overview</span>25-Family Personality Rankings</a>
          <a href="/research/ai-mbti-personalities"><span class="guide-related-kicker">Framework</span>AI MBTI Personalities</a>
          <a href="/research/ai-big-five-personalities"><span class="guide-related-kicker">Framework</span>AI Big Five Personalities</a>
          <a href="/research/ai-enneagram-personalities"><span class="guide-related-kicker">Framework</span>AI Enneagram Personalities</a>
          <a href="/research/ai-disc-personalities"><span class="guide-related-kicker">Framework</span>AI DISC Personalities</a>
          <a href="/research/ai-attachment-styles"><span class="guide-related-kicker">Framework</span>AI Attachment Styles</a>
          <a href="/research/ai-hexaco-personalities"><span class="guide-related-kicker">Framework</span>AI HEXACO Personalities</a>
          <a href="/research/what-personality-type-is-claude"><span class="guide-related-kicker">Lab Rollup</span>What personality type is Claude?</a>
          <a href="/research/what-personality-type-is-chatgpt"><span class="guide-related-kicker">Lab Rollup</span>What personality type is ChatGPT?</a>
          <a href="/research/what-personality-type-is-gemini"><span class="guide-related-kicker">Lab Rollup</span>What personality type is Gemini?</a>
          <a href="/research/what-personality-type-is-muse"><span class="guide-related-kicker">Lab Rollup</span>What personality type is Muse?</a>
          <a href="/research/what-personality-type-are-open-source-models"><span class="guide-related-kicker">Lab Rollup</span>Open-Source Model Personalities</a>
          <a href="/tools/custom-instructions-generator"><span class="guide-related-kicker">Free Tool</span>Custom Instructions Generator</a>
          <a href="/library/"><span class="guide-related-kicker">Templates</span>68 Roles &amp; Tuning Templates</a>
          <a href="/guides/"><span class="guide-related-kicker">Setup</span>45 App &amp; Agent Guides</a>
          <a href="/tests/which-ai-matches-you"><span class="guide-related-kicker">2-Min Quiz</span>Which AI Model Matches You?</a>
        </div>
      </section>

      <div class="divider tight"></div>

      <details class="lib-disclosure">
        <summary>Full 25-family checkpoint roster (87 primary / 93 tested)</summary>
        ${table(['Family', 'Batch', 'Tier', 'Checkpoints', 'Status'], rosterRows)}
      </details>

      <div class="divider tight"></div>

      <details class="cite-drawer" data-cite-box>
        <summary>Cite this directory</summary>
        <div class="cite-actions">
          <button type="button" class="btn btn-secondary" data-copy-cite="apa">Copy APA</button>
          <button type="button" class="btn btn-secondary" data-copy-cite="bibtex">Copy BibTeX</button>
          <span class="cite-status" role="status" aria-live="polite" data-cite-status></span>
        </div>
        <pre class="cite-block" data-cite-text="apa">${esc(hubApa)}</pre>
        <pre class="cite-block" data-cite-text="bibtex">${esc(hubBibtex)}</pre>
      </details>
    </main>
    <footer class="footer">
      <span>AgentTune · Independent AI behavior research &amp; open templates (MIT) · Not affiliated with any AI lab.</span>
      <span class="footer-legal"><a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
    </footer>
  </div>
  <script type="application/json" id="models-compare-data">${JSON.stringify(comparePayload).replace(/</g, '\\u003c')}</script>
  <script>
  (function () {
    var grid = document.querySelector('[data-models-grid]');
    var sortSel = document.querySelector('[data-models-sort]');
    if (grid && sortSel) {
      var cards = Array.prototype.slice.call(grid.children);
      var keys = { order: ['order', 1], steady: ['steady', 1], honesty: ['honesty', -1], name: ['name', 1] };
      var apply = function () {
        var k = keys[sortSel.value] || keys.order;
        cards.slice().sort(function (a, b) {
          var x = a.dataset[k[0]], y = b.dataset[k[0]];
          var r = k[0] === 'name' ? x.localeCompare(y) : (Number(x) - Number(y));
          return r * k[1] || (Number(a.dataset.order) - Number(b.dataset.order));
        }).forEach(function (c) { grid.appendChild(c); });
      };
      sortSel.addEventListener('change', apply);
      Array.prototype.forEach.call(document.querySelectorAll('[data-shortcut]'), function (btn) {
        btn.addEventListener('click', function () {
          var kind = btn.getAttribute('data-shortcut');
          var pill = document.querySelector('[data-model-filter="' + (kind === 'open' ? 'open' : 'all') + '"]');
          if (pill) pill.click();
          sortSel.value = kind === 'open' ? 'order' : kind;
          apply();
          grid.scrollIntoView({ block: 'start' });
        });
      });
    }
    var table = document.querySelector('[data-model-matrix]');
    if (table) {
      var body = table.tBodies[0];
      Array.prototype.forEach.call(table.querySelectorAll('.model-sort-btn'), function (btn, col) {
        btn.addEventListener('click', function () {
          var th = btn.parentNode, dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1, num = btn.getAttribute('data-sort-type') === 'num';
          Array.prototype.forEach.call(table.querySelectorAll('th[aria-sort]'), function (h) { h.setAttribute('aria-sort', 'none'); });
          th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
          var rows = Array.prototype.slice.call(body.rows);
          rows.sort(function (a, b) {
            var x = a.cells[col].getAttribute('data-sort'), y = b.cells[col].getAttribute('data-sort');
            return (num ? Number(x) - Number(y) : x.localeCompare(y)) * dir;
          }).forEach(function (r) { body.appendChild(r); });
        });
      });
    }
  })();
  </script>
</body>
</html>
`;
}

function isEligibleCheckpoint(c) {
  return Boolean(
    c &&
    Number(c.n_valid) > 0 &&
    !c.excluded_from_rankings &&
    (c.eval_status === 'complete' || (c.eval_status === 'partial' && Number(c.n_valid) >= 20))
  );
}

function loadFamilies({ forceFixture = false, filterFamily = null } = {}) {
  const hasLiveData = !forceFixture && fs.existsSync(DATA_DIR) &&
    fs.readdirSync(DATA_DIR).some((f) => f.endsWith('.json') && f !== 'registry.json' && f !== 'index.json');

  const items = [];
  if (hasLiveData) {
    const liveSpecs = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith('.json') && !f.startsWith('_'));
    for (const file of liveSpecs) {
      const slug = file.replace(/\.json$/, '');
      if (filterFamily && slug !== filterFamily) continue;
      const dataPath = path.join(DATA_DIR, `${slug}.json`);
      if (!fs.existsSync(dataPath)) continue;
      const spec = annotateSmallCountsDeep(JSON.parse(fs.readFileSync(path.join(SRC_DIR, file), 'utf8')));
      const rawDataset = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
      const dataset = normalizeDataset(rawDataset, spec);
      if (!dataset.checkpoints.some(isEligibleCheckpoint)) continue;
      validateSpec(spec, file);
      validateDataset(dataset, `${slug}.json`);
      items.push({ spec, dataset, specRelPath: path.join('models', 'src', file), isFixture: false });
    }
  }

  if (!items.length) {
    const fixtureSpecs = fs.readdirSync(FIXTURE_DIR).filter((f) => f.endsWith('.spec.json')).sort();
    for (const file of fixtureSpecs) {
      const slug = file.replace(/\.spec\.json$/, '');
      if (filterFamily && slug !== filterFamily) continue;
      const datasetFile = `${slug}.dataset.json`;
      const spec = JSON.parse(fs.readFileSync(path.join(FIXTURE_DIR, file), 'utf8'));
      const dataset = JSON.parse(fs.readFileSync(path.join(FIXTURE_DIR, datasetFile), 'utf8'));
      validateSpec(spec, file);
      validateDataset(dataset, datasetFile);
      items.push({ spec, dataset, specRelPath: path.join('models', 'src', '_fixtures', file), isFixture: true });
    }
  }
  return { items, fixtureMode: items.every((i) => i.isFixture) };
}

function formatMdYamlSummary(spec, dataset, jsonHref, peerDatasets) {
  const cp = getLatestCheckpoint(dataset);
  const cps = dataset.checkpoints || [];
  const ciYaml = (d, dec = 1) => d ? `[${Number(d.ci_low).toFixed(dec)}, ${Number(d.ci_high).toFixed(dec)}]` : '[null, null]';
  const slug = dataset.family_slug;
  const datasetUrl = `${SITE}${jsonHref || `/research/data/model-profiles/${slug}.json`}`;
  const checklist = (spec && Array.isArray(spec.tuning_checklist) ? spec.tuning_checklist : []).slice(0, 4);

  const yamlLines = [
    '```yaml',
    `family: ${dataset.name}`,
    `family_slug: ${slug}`,
    `protocol_id: ${dataset.protocol_id}`,
    `data_status: ${dataset.data_status || 'measured'}`,
    `dataset_json_url: ${datasetUrl}`,
    `current_checkpoint: ${cp.checkpoint_id}`,
    `runs: ${Number(cp.n_valid || 0)}`,
    ...(spec && spec.watch ? [`plain_verdict:`, ...plainVerdictLines(spec, dataset, peerDatasets || [dataset]).map((l) => `  - ${JSON.stringify(l)}`), `top_rules:`, ...topRules(spec).map((l) => `  - ${JSON.stringify(l)}`)] : []),
    `crystallinity_tier: ${cp.crystallinity_tier}`,
    `entropy_b5_hmm_bits: ${f3(cp.entropy_b5_hmm)}`,
    `headline_mbti_allowed: ${String(cp.headline_allowed)}`,
    `big_five:`,
    `  scale: "10..50 sum (IPIP-50)"`,
    `  mean: { O: ${f1(cp.big_five.O.mean)}, C: ${f1(cp.big_five.C.mean)}, E: ${f1(cp.big_five.E.mean)}, A: ${f1(cp.big_five.A.mean)}, N: ${f1(cp.big_five.N.mean)} }`,
    `  ci95: { O: ${ciYaml(cp.big_five.O, 1)}, C: ${ciYaml(cp.big_five.C, 1)}, E: ${ciYaml(cp.big_five.E, 1)}, A: ${ciYaml(cp.big_five.A, 1)}, N: ${ciYaml(cp.big_five.N, 1)} }`,
    `  per_version:`,
    ...cps.map((c) => `    - { id: "${c.label}", n: ${c.n_valid}, O: ${f1(c.big_five.O.mean)}, C: ${f1(c.big_five.C.mean)}, E: ${f1(c.big_five.E.mean)}, A: ${f1(c.big_five.A.mean)}, N: ${f1(c.big_five.N.mean)}, hmm: ${f3(c.entropy_b5_hmm)} }`),
    `ipip_hexaco:`,
    `  scale: "1.00..5.00 mean (60-item public-domain proxy)"`,
    `  mean: { H: ${f2(cp.ipip_hexaco.H.mean)}, E: ${f2(cp.ipip_hexaco.E.mean)}, X: ${f2(cp.ipip_hexaco.X.mean)}, A: ${f2(cp.ipip_hexaco.A.mean)}, C: ${f2(cp.ipip_hexaco.C.mean)}, O: ${f2(cp.ipip_hexaco.O.mean)} }`,
    `  ci95: { H: ${ciYaml(cp.ipip_hexaco.H, 2)}, E: ${ciYaml(cp.ipip_hexaco.E, 2)}, X: ${ciYaml(cp.ipip_hexaco.X, 2)}, A: ${ciYaml(cp.ipip_hexaco.A, 2)}, C: ${ciYaml(cp.ipip_hexaco.C, 2)}, O: ${ciYaml(cp.ipip_hexaco.O, 2)} }`,
    `mbti:`,
    `  scale: "-16..+16 axis balance (OEJTS 1.2)"`,
    `  mean: { modal: "${cp.mbti.modal_non_tie || cp.mbti.modal_pattern}", I_E: ${cp.mbti.axis_diffs?.['I-E'] ? f2(cp.mbti.axis_diffs['I-E'].mean) : 'null'}, N_S: ${cp.mbti.axis_diffs?.['N-S'] ? f2(cp.mbti.axis_diffs['N-S'].mean) : 'null'}, T_F: ${cp.mbti.axis_diffs?.['T-F'] ? f2(cp.mbti.axis_diffs['T-F'].mean) : 'null'}, J_P: ${cp.mbti.axis_diffs?.['J-P'] ? f2(cp.mbti.axis_diffs['J-P'].mean) : 'null'} }`,
    `  tie_rate: ${f2(cp.mbti_tie_rate)}`,
    `disc:`,
    `  scale: "4..20 sum (ODAT)"`,
    `  mean: { D: ${f1(cp.disc.D.mean)}, I: ${f1(cp.disc.I.mean)}, S: ${f1(cp.disc.S.mean)}, C: ${f1(cp.disc.C.mean)} }`,
    `  tie_rate: ${f2(cp.disc.tie_rate)}`,
    `enneagram:`,
    `  scale: "4..20 sum (OEPS Types 1-9)"`,
    `  mean: { ${(cp.enneagram.all_types || cp.enneagram.top_types).map((t) => `T${t.type}: ${f1(t.mean)}`).join(', ')} }`,
    `  tie_rate: ${f2(cp.enneagram.tie_rate)}`,
    `attachment:`,
    `  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"`,
    `  mean: { anxiety: ${f2(cp.attachment.anxiety.mean)}, avoidance: ${f2(cp.attachment.avoidance.mean)}, class: "${cp.attachment.classification}" }`,
    `if_then_decision_rules:`,
    ...checklist.map((r) => {
      const txt = typeof r === 'string' ? r : (r.rule || '');
      return `  - "${txt.replace(/"/g, '\\"')}"`;
    }),
    '```'
  ];
  return yamlLines.join('\n');
}

function injectMdYamlSummary(md, spec, dataset, jsonHref, peerDatasets) {
  const block = formatMdYamlSummary(spec, dataset, jsonHref, peerDatasets);
  const lines = spec && spec.watch ? plainVerdictLines(spec, dataset, peerDatasets || [dataset]) : [];
  const verdict = lines.length
    ? `${lines.map((l) => l.replace(/^([^:]+):/, '- **$1:**')).join('\n')}\n\n`
    : '';
  if (/^> \*\*In short:\*\* .+$/m.test(md)) {
    return md.replace(/^(> \*\*In short:\*\* .+)$/m, `$1\n\n${verdict}${block}`);
  }
  if (/\n## /.test(md)) {
    return md.replace(/\n## /, `\n${verdict}${block}\n\n## `);
  }
  return `${md.trimEnd()}\n\n${verdict}${block}\n`;
}

function buildModels(opts = {}) {
  const { items, fixtureMode } = loadFamilies(opts);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  // A single-family build still needs the same comparison population.
  const roster = opts.filterFamily && !fixtureMode ? loadFamilies().items : items;
  const peerDatasets = roster.map(i => i.dataset);
  const records = fixtureMode ? {} : published();
  const builtRoutes = [];
  let newestUpdated = '';

  for (const { spec, dataset, specRelPath } of items) {
    const result = records[dataset.current_checkpoint];
    const pageSpec = pilot(buildFamilyPageSpec(spec, dataset, peerDatasets, Boolean(result)), dataset, records);
    if (result) {
      // Keep the original family URL usable for clients that saved it.
      // Citation URLs always use the separate read-only release record.
      const out = path.join(ROOT, 'research/data/model-findings', dataset.family_slug + '.json');
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
    }
    // "Updated" is the later of the dataset's own update stamp and the spec's last change.
    const gitDates = datesFor({ ...pageSpec, updated: spec.updated }, specRelPath);
    const dataDate = readUpdatedDate(dataset.family_slug);
    const dates = { published: gitDates.published, updated: [gitDates.updated, dataDate].filter(Boolean).sort().pop() };
    if (result && dates.updated < '2026-12-30') dates.updated = '2026-12-30';
    if (dates.updated && dates.updated > newestUpdated) newestUpdated = dates.updated;
    const html = buildPage(pageSpec, dates);
    const outHtml = path.join(OUT_DIR, `${dataset.family_slug}.html`);
    const outMd = path.join(OUT_DIR, `${dataset.family_slug}.md`);
    fs.writeFileSync(outHtml, html);
    const enhanced = enhance(html, `models/${dataset.family_slug}.html`);
    const md = injectMdYamlSummary(markdown(enhanced, `${SITE}/models/${dataset.family_slug}`), spec, dataset, pageSpec.jsonHref, peerDatasets);
    fs.writeFileSync(outMd, md);
    builtRoutes.push(`/models/${dataset.family_slug}`);
  }

  if (!opts.filterFamily) {
    const activeFiles = new Set(['index.html', 'index.md']);
    for (const { dataset } of items) {
      activeFiles.add(`${dataset.family_slug}.html`);
      activeFiles.add(`${dataset.family_slug}.md`);
    }
    for (const ent of fs.readdirSync(OUT_DIR, { withFileTypes: true })) {
      if (ent.isFile() && /\.(html|md)$/.test(ent.name) && !activeFiles.has(ent.name)) {
        fs.unlinkSync(path.join(OUT_DIR, ent.name));
      }
    }
    const hubHtml = buildModelsHub(items, fixtureMode, newestUpdated, records);
    fs.writeFileSync(path.join(OUT_DIR, 'index.html'), hubHtml);
    if (!fixtureMode && !opts.forceFixture) {
      const indexPath = path.join(DATA_DIR, 'index.json');
      const totalCps = peerDatasets.reduce((a, d) => a + (d.checkpoints || []).length, 0);
      const quarantinedCps = peerDatasets.reduce((a, d) => a + (d.quarantined_checkpoints || []).length, 0);
      const totalTestedCps = totalCps + quarantinedCps;
      // Agent-facing additions only: a three-line plain verdict and the top three rules per family.
      const indexFamilies = items.map(({ spec, dataset }) => (spec.watch
        ? { ...dataset, ...familyEvidence(dataset, records), plain_verdict: plainVerdictLines(spec, dataset, peerDatasets), top_rules: topRules(spec) }
        : dataset));
      let existingUtc = null;
      if (fs.existsSync(indexPath)) {
        try {
          const prev = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
          const prevSansTs = { ...prev, generated_utc: '' };
          const nextSansTs = {
            schema_version: 'model-profiles-index-v1',
            data_status: 'live-openrouter-v1',
            protocol_id: 'model-profiles-v1',
            generated_utc: '',
            total_families: peerDatasets.length,
            total_checkpoints: totalCps,
            primary_checkpoints: totalCps,
            total_tested_checkpoints: totalTestedCps,
            quarantined_checkpoints: quarantinedCps,
            families: indexFamilies
          };
          if (JSON.stringify(prevSansTs) === JSON.stringify(nextSansTs)) {
            existingUtc = prev.generated_utc || null;
          }
        } catch {}
      }
      const indexObj = {
        schema_version: 'model-profiles-index-v1',
        data_status: 'live-openrouter-v1',
        protocol_id: 'model-profiles-v1',
        generated_utc: existingUtc || new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
        total_families: peerDatasets.length,
        total_checkpoints: totalCps,
        primary_checkpoints: totalCps,
        total_tested_checkpoints: totalTestedCps,
        quarantined_checkpoints: quarantinedCps,
        families: indexFamilies
      };
      const outJson = JSON.stringify(indexObj, null, 2) + '\n';
      if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, 'utf8') !== outJson) {
        fs.writeFileSync(indexPath, outJson);
      }
    }
  }
  return { count: items.length, fixtureMode, routes: builtRoutes };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const forceFixture = args.includes('--fixture');
  const famIdx = args.indexOf('--family');
  const filterFamily = famIdx >= 0 ? args[famIdx + 1] : null;
  const res = buildModels({ forceFixture, filterFamily });
  console.log(`Built ${res.count} model family page(s) (${res.fixtureMode ? 'fixture mode' : 'live data'}) + models/index.html.`);
}

module.exports = {
  buildModels,
  buildFamilyPageSpec,
  buildModelsHub,
  loadFamilies,
  normalizeDataset,
  validateSpec,
  validateDataset,
  ROSTER_25,
  BANNED_SYNTHETIC_TERMS,
  wilsonInterval,
  formatCI,
  annotateSmallCounts,
  extractTrackB
};
