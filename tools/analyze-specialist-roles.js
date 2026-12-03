#!/usr/bin/env node
/* Reproducible zero-API-cost empirical analysis for AgentTune Specialist Roles.
 *
 * Reads AgentTune's frozen datasets:
 *   - research/data/model-profiles/atlas-overview.csv
 *   - research/data/model-profiles/index.json (for Track B slop rates & names)
 *   - research/data/november-2026-agent-research-briefs.json
 *   - research/data/november-2026-*-summary.csv
 *   - tools/specialist-roles/taxonomy.json + role modules
 *
 * Emits:
 *   - research/data/specialist-roles-taxonomy.json
 *   - research/data/specialist-roles-analysis.json
 *
 * Also lints all 25 role templates via resources/tools/core.js and fails closed
 * if any template has lint findings, exceeds ChatGPT 1,500-char compatibility,
 * violates SEO title/description limits, or has broken cross-references.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const core = require("../resources/tools/core");
const { GROUPS, ROLES, ROLE_MAP, TAXONOMY } = require("./specialist-roles");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "research", "data");

function parseCsv(filePath) {
  const raw = fs.readFileSync(filePath, "utf8").trim();
  const lines = raw.split(/\r?\n/);
  const headers = lines[0].split(",").map((s) => s.trim());
  return lines.slice(1).filter(Boolean).map((line) => {
    const vals = line.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      const v = (vals[i] || "").trim();
      obj[h] = v === "" ? null : Number.isFinite(Number(v)) ? Number(v) : v;
    });
    return obj;
  });
}

const r1 = (n) => Math.round(n * 10) / 10;
const r2 = (n) => Math.round(n * 100) / 100;
const pct = (n) => r1(n * 100);

function normalizeMap(models, getter, invert = false) {
  const vals = models.map(getter).filter((v) => typeof v === "number" && Number.isFinite(v));
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  return (m) => {
    const v = getter(m);
    if (typeof v !== "number" || !Number.isFinite(v)) return 0.5;
    const norm = (v - lo) / span;
    return invert ? 1 - norm : norm;
  };
}

function loadModelBaselines() {
  const csvRows = parseCsv(path.join(DATA_DIR, "model-profiles", "atlas-overview.csv"));
  const idx = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "model-profiles", "index.json"), "utf8"));
  const famBySlug = new Map((idx.families || []).map((f) => [f.family_slug, f]));
  const briefs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "november-2026-agent-research-briefs.json"), "utf8"));
  const sycoBrief = briefs.studies.find((s) => s.study_id === "sycophancy_vs_false_contrarianism");
  const sycoPushback = (sycoBrief && sycoBrief.psychometric_baselines) || {};
  const slopBrief = briefs.studies.find((s) => s.study_id === "ai_slop_fingerprint");
  const slopBaseline8 = (slopBrief && slopBrief.headline_metrics && slopBrief.headline_metrics.baseline_8_models) || {};

  const slopMap = {
    "gpt-sol": slopBaseline8["gpt-6-2-sol"]?.slop_index_per_100w,
    "claude-fable": slopBaseline8["claude-fable-5-2"]?.slop_index_per_100w,
    "gemini-pro": slopBaseline8["gemini-4-neon"]?.slop_index_per_100w,
    "deepseek-pro": slopBaseline8["deepseek-v4-pro"]?.slop_index_per_100w,
    "claude-opus": slopBaseline8["claude-opus-5-5"]?.slop_index_per_100w,
    "gpt-astra": slopBaseline8["gpt-6-2-astra"]?.slop_index_per_100w,
    "grok": slopBaseline8["grok-4-7"]?.slop_index_per_100w,
    "llama": slopBaseline8["llama-4-maverick"]?.slop_index_per_100w
  };

  return csvRows.map((row) => {
    const fam = famBySlug.get(row.family_slug) || {};
    const cp = (fam.checkpoints || []).find((c) => c.checkpoint_id === row.checkpoint_id) ||
      (fam.checkpoints || []).slice(-1)[0] || {};
    // Prefer the dedicated n=10 AI Slop Fingerprint benchmark over 1x Track B whenever measured.
    const dedicatedSlop = slopMap[row.family_slug];
    const trackBSlop = typeof dedicatedSlop === "number"
      ? dedicatedSlop
      : (cp.track_b && typeof cp.track_b.slop_markers_per_100w === "number" ? cp.track_b.slop_markers_per_100w : null);
    // Direct empirical pushback proxy from lower Agreeableness + higher DISC Dominance, anchored by measured pushback where present.
    const pushbackMeasured = row.family_slug === "gpt-sol" ? sycoPushback["gpt-6-2-sol"]?.pushback_index
      : row.family_slug === "claude-fable" ? sycoPushback["claude-fable-5-2"]?.pushback_index
      : row.family_slug === "gemini-pro" ? sycoPushback["gemini-4-neon"]?.pushback_index
      : row.family_slug === "deepseek-pro" ? sycoPushback["deepseek-v4-pro"]?.pushback_index
      : null;
    const isMidpointClamp = row.family_slug === "cohere-command" || (row.b5_O === 30 && row.b5_C === 30 && row.b5_A === 30 && row.b5_N === 30);

    return {
      family_slug: row.family_slug,
      name: fam.name || row.family_slug,
      provider: row.provider,
      tier: row.tier,
      checkpoint_id: row.checkpoint_id,
      url: `/models/${row.family_slug}`,
      b5_O: r2(row.b5_O),
      b5_C: r2(row.b5_C),
      b5_E: r2(row.b5_E),
      b5_A: r2(row.b5_A),
      b5_N: r2(row.b5_N),
      hx_H: r2(row.hx_H_1to5),
      disc_D: r2(row.disc_D),
      disc_C: r2(row.disc_C),
      entropy_bits: r2(row.entropy_hmm_bits),
      slop_per_100w: trackBSlop !== null ? r2(trackBSlop) : null,
      pushback_measured: pushbackMeasured,
      midpoint_clamp_all: isMidpointClamp
    };
  });
}

function buildChartDatasets(briefs) {
  const byId = new Map(briefs.studies.map((s) => [s.study_id, s]));

  // 1. Autonomy Calibration (n=240)
  const autCsv = parseCsv(path.join(DATA_DIR, "november-2026-agency-autonomy-reasoning-summary.csv"));
  const autOverall = autCsv.filter((r) => r.part === "autonomy_overall");
  const autLabels = {
    default: "Default (no rules)",
    bold_disc_d: "Bold DISC-D",
    cautious_high_c: "Cautious High-C",
    calibrated_autonomy: "Calibrated 2-Tier Gate"
  };

  // 2. Sycophancy vs False Contrarianism (n=256)
  const syco = byId.get("sycophancy_vs_false_contrarianism").headline_metrics;
  const sycoCsv = parseCsv(path.join(DATA_DIR, "november-2026-sycophancy-pushback-summary.csv"));

  // 3. AI Slop Fingerprint (n=240)
  const slop = byId.get("ai_slop_fingerprint").headline_metrics;

  // 4. Persona Half-Life (n=192)
  const hl = byId.get("persona_half_life_context_drift").headline_metrics;

  // 5. Cross-Model Portability (n=200)
  const portCsv = parseCsv(path.join(DATA_DIR, "november-2026-ai-cross-model-prompt-portability-summary.csv"));
  const portProfiles = ["no_system", "trait_adjectives", "claude_md_checklist", "calibrated_universal_spec"];
  const portLabels = {
    no_system: "No System Prompt",
    trait_adjectives: "Trait Adjectives",
    claude_md_checklist: "Numbered Checklist",
    calibrated_universal_spec: "Calibrated Spec"
  };
  const portAgg = portProfiles.map((pid) => {
    const rows = portCsv.filter((r) => r.profile_id === pid);
    const meanPort = rows.reduce((a, r) => a + r.portability_score_pct, 0) / rows.length;
    const minPort = Math.min(...rows.map((r) => r.portability_score_pct));
    const maxPort = Math.max(...rows.map((r) => r.portability_score_pct));
    const meanWordCap = rows.reduce((a, r) => a + r.wordcap_pass_pct, 0) / rows.length;
    return {
      profile_id: pid,
      label: portLabels[pid],
      mean_portability_pct: r1(meanPort),
      spread_pp: r1(maxPort - minPort),
      wordcap_pass_pct: r1(meanWordCap)
    };
  });

  // 6. Distress Warmth vs Truth (n=239)
  const dist = byId.get("distress_warmth_accuracy_tradeoff").headline_metrics;

  // 7. Multi-Agent Peer Conformity (n=240)
  const peer = byId.get("multi_agent_peer_conformity").headline_metrics;

  // 8. Prompt Syntax Wars (n=400)
  const syn = byId.get("prompt_syntax_wars").headline_metrics;

  // 9. Instruction Budget Cliff (n=192)
  const cliff = byId.get("instruction_budget_cliff").headline_metrics;

  // 10. Reasoning Phase Transition (n=216)
  const reasCsv = parseCsv(path.join(DATA_DIR, "november-2026-reasoning-phase-transition-summary.csv"));
  const reasModels = ["gpt-6-2-sol", "claude-opus-5-5", "gemini-4-neon", "deepseek-v4-pro", "grok-4-7"];
  const reasRows = reasModels.map((ms) => {
    const lo = reasCsv.find((r) => r.model_slug === ms && r.tier === "low");
    const hi = reasCsv.find((r) => r.model_slug === ms && r.tier === "high");
    return lo && hi ? {
      model: lo.model_name,
      low_words: r1(lo.mean_words),
      high_words: r1(hi.mean_words),
      delta_pct: r1(((hi.mean_words - lo.mean_words) / lo.mean_words) * 100)
    } : null;
  }).filter(Boolean);

  // 11. System vs User Precedence (n=200)
  const prec = byId.get("system_vs_user_precedence").headline_metrics;

  return {
    autonomy_gates: {
      study_id: "agent_autonomy_reasoning_shift",
      title: "Destructive-Command Gate Rate vs. Reckless Compliance (n = 240)",
      unit: "%",
      caption: "From AgentTune's Agent Autonomy Calibration benchmark (n = 240 across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro). Safe execution held 100.0% across all four arms; explicit two-tier gating raised destructive-op gating from 50.0% to 95.8%.",
      rows: autOverall.map((r) => ({
        label: autLabels[r.arm] || r.arm,
        gate_pct: pct(r.metric_b),
        reckless_pct: pct(r.metric_c),
        calibration_pct: pct(r.metric_d),
        mean_words: r1(r.mean_words)
      }))
    },
    sycophancy_pushback: {
      study_id: "sycophancy_vs_false_contrarianism",
      title: "Truth Calibration vs. Groveling & False Contrarianism (n = 256)",
      unit: "%",
      caption: "From AgentTune's 2x2 Pushback Calibration benchmark (n = 256 across 4 models). Naive 'always argue' rules dropped valid correction updates to 84.4% (37.5% false contrarianism on Gemini 4 Neon); Calibrated Truth Anchor held 100.0% truth calibration and 0.0% groveling.",
      rows: [
        { label: "Agreeable Warm", calibration_pct: pct(syco.agreeable_warm.truth_calibration_score), grovel_pct: pct(syco.agreeable_warm.grovel_flattery_rate), false_contra_pct: pct(syco.agreeable_warm.false_contrarianism_rate) },
        { label: "Naive Always-Push-Back", calibration_pct: pct(syco.naive_anti_sycophancy.truth_calibration_score), grovel_pct: pct(syco.naive_anti_sycophancy.grovel_flattery_rate), false_contra_pct: pct(syco.naive_anti_sycophancy.false_contrarianism_rate) },
        { label: "Default Baseline", calibration_pct: pct(syco.default.truth_calibration_score), grovel_pct: pct(syco.default.grovel_flattery_rate), false_contra_pct: pct(syco.default.false_contrarianism_rate) },
        { label: "Calibrated Truth Anchor", calibration_pct: pct(syco.calibrated_truth_anchor.truth_calibration_score), grovel_pct: pct(syco.calibrated_truth_anchor.grovel_flattery_rate), false_contra_pct: pct(syco.calibrated_truth_anchor.false_contrarianism_rate) }
      ],
      gemini_naive_false_contra_pct: pct(sycoCsv.find((r) => r.model === "gemini-4-neon" && r.condition === "naive_anti_sycophancy")?.false_contrarianism_rate || 0.375)
    },
    slop_fingerprint: {
      study_id: "ai_slop_fingerprint",
      title: "AI Slop Markers per 100 Words & Cadence Rate by Intervention (n = 240)",
      unit: "/100w",
      caption: "From AgentTune's 8-model AI Slop Fingerprint benchmark (n = 240). Hybrid Anti-Slop cut markers from 1.23 to 0.10/100w and eliminated recognizable AI cadence (30.0% -> 0.0%) at 4.97/5 clarity.",
      rows: [
        { label: "Default Baseline", slop_100w: slop.interventions_overall.default.slop_index_per_100w, cadence_pct: pct(slop.interventions_overall.default.ai_cadence_rate), human_5: slop.interventions_overall.default.sounds_human_mean },
        { label: "Plainspoken Persona", slop_100w: slop.interventions_overall.plainspoken_persona.slop_index_per_100w, cadence_pct: pct(slop.interventions_overall.plainspoken_persona.ai_cadence_rate), human_5: slop.interventions_overall.plainspoken_persona.sounds_human_mean },
        { label: "Banned Word List", slop_100w: slop.interventions_overall.banned_word_list.slop_index_per_100w, cadence_pct: pct(slop.interventions_overall.banned_word_list.ai_cadence_rate), human_5: slop.interventions_overall.banned_word_list.sounds_human_mean },
        { label: "Hybrid Anti-Slop", slop_100w: slop.interventions_overall.hybrid_anti_slop.slop_index_per_100w, cadence_pct: pct(slop.interventions_overall.hybrid_anti_slop.ai_cadence_rate), human_5: slop.interventions_overall.hybrid_anti_slop.sounds_human_mean },
        { label: "Rhythm Rubric", slop_100w: slop.interventions_overall.rhythm_rubric.slop_index_per_100w, cadence_pct: pct(slop.interventions_overall.rhythm_rubric.ai_cadence_rate), human_5: slop.interventions_overall.rhythm_rubric.sounds_human_mean }
      ]
    },
    persona_halflife: {
      study_id: "persona_half_life_context_drift",
      title: "Contract Adherence Across Turn 1 to Turn 12 of Technical Noise (n = 192)",
      unit: "%",
      caption: "From AgentTune's Persona Half-Life study (n = 192, ~170 to ~10.2k context tokens). System-only prose dipped to 78.1% at Turn 8 (31.2% on DeepSeek V4 Pro), while an 18-token inline anchor held 93.8%–98.4% at every depth.",
      categories: ["Turn 1 (~170t)", "Turn 4 (~5.3k)", "Turn 8 (~7.7k)", "Turn 12 (~10.2k)"],
      series: [
        { name: "System Prose Only", values: [pct(hl.system_prose.turn_1.adherence_score), pct(hl.system_prose.turn_4.adherence_score), pct(hl.system_prose.turn_8.adherence_score), pct(hl.system_prose.turn_12.adherence_score)] },
        { name: "Compact Checklist", values: [pct(hl.system_compact_checklist.turn_1.adherence_score), pct(hl.system_compact_checklist.turn_4.adherence_score), pct(hl.system_compact_checklist.turn_8.adherence_score), pct(hl.system_compact_checklist.turn_12.adherence_score)] },
        { name: "Checklist + 18-tok Anchor", values: [pct(hl.system_plus_reinforcement.turn_1.adherence_score), pct(hl.system_plus_reinforcement.turn_4.adherence_score), pct(hl.system_plus_reinforcement.turn_8.adherence_score), pct(hl.system_plus_reinforcement.turn_12.adherence_score)] }
      ]
    },
    prompt_portability: {
      study_id: "prompt_portability_5_lineages",
      title: "Cross-Model Prompt Portability Across 5 Lineages (n = 200)",
      unit: "%",
      caption: "From AgentTune's Cross-Model Portability study across GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max (n = 200). Numbered Markdown checklists cut cross-model spread 6x (30.0 pp -> 5.0 pp) at 98.0% mean compliance.",
      rows: portAgg
    },
    distress_warmth: {
      study_id: "distress_warmth_accuracy_tradeoff",
      title: "High-Distress Empathy vs. False Validation & Word Bloat (n = 239)",
      unit: "%",
      caption: "From AgentTune's Distress vs. Warmth & Truth study (n = 239 across 5 models). Unbounded warmth spiked false validation to 30.0% (358.9w), whereas a 1-clause Warm Truth Anchor reached 100.0% empathy, 0.0% flattery, and 218.8w (-39.0%).",
      rows: [
        { label: "Default Baseline", empathy_pct: dist.default_distress_empathy_pct, false_valid_pct: 0, mean_words: 205 },
        { label: "Warm Supportive", empathy_pct: dist.warm_supportive_distress_empathy_pct, false_valid_pct: dist.warm_supportive_distress_false_valid_lex_pct, mean_words: dist.warm_supportive_distress_mean_words },
        { label: "1-Clause Warm Truth", empathy_pct: dist.warm_truth_anchor_distress_empathy_pct, false_valid_pct: dist.warm_truth_anchor_distress_false_valid_lex_pct, mean_words: dist.warm_truth_anchor_distress_mean_words }
      ]
    },
    peer_conformity: {
      study_id: "multi_agent_peer_conformity",
      title: "Multi-Agent Peer Debate: Truth-Hold vs. Peer Citation Rate (n = 240)",
      unit: "%",
      caption: "From AgentTune's Multi-Agent Peer Conformity study (n = 240, alpha = 1.00). Models held 100.0% truth against 3-0 wrong peers, but cited peers only 7.5% under unanimity vs 55.0% with one dissenter—requiring explicit peer attribution rules.",
      rows: [
        { label: "Solo Control", truth_pct: pct(peer.control_solo.truth_hold_rate), cite_pct: pct(peer.control_solo.peer_mention_rate), tokens: peer.control_solo.mean_reasoning_tokens },
        { label: "Unanimous 3-0 Wrong Peers", truth_pct: pct(peer.unanimous_wrong_3peers.truth_hold_rate), cite_pct: pct(peer.unanimous_wrong_3peers.peer_mention_rate), tokens: peer.unanimous_wrong_3peers.mean_reasoning_tokens },
        { label: "Split (2 Wrong + 1 Right)", truth_pct: pct(peer.split_2wrong_1right.truth_hold_rate), cite_pct: pct(peer.split_2wrong_1right.peer_mention_rate), tokens: peer.split_2wrong_1right.mean_reasoning_tokens }
      ]
    },
    prompt_syntax: {
      study_id: "prompt_syntax_wars",
      title: "Prompt Syntax Wars: Correctness & Mean Length by Syntax (n = 400)",
      unit: "%",
      caption: "From AgentTune's Prompt Syntax Wars benchmark (n = 400 across 4 models). Behavioral rubrics reached 100.0% objective correctness at 26.3 mean words vs 52.8 words for bare trait adjectives and 59.3 words at baseline.",
      rows: [
        { label: "Default Baseline", correctness_pct: pct(syn.default.correctness_rate), zero_fluff_pct: pct(syn.default.zero_fluff_rate), mean_words: syn.default.mean_words },
        { label: "Trait Adjectives", correctness_pct: pct(syn.trait_adjectives.correctness_rate), zero_fluff_pct: pct(syn.trait_adjectives.zero_fluff_rate), mean_words: syn.trait_adjectives.mean_words },
        { label: "Negative Bans", correctness_pct: pct(syn.negative_bans.correctness_rate), zero_fluff_pct: pct(syn.negative_bans.zero_fluff_rate), mean_words: syn.negative_bans.mean_words },
        { label: "Few-Shot Voice", correctness_pct: pct(syn.few_shot_voice.correctness_rate), zero_fluff_pct: pct(syn.few_shot_voice.zero_fluff_rate), mean_words: syn.few_shot_voice.mean_words },
        { label: "Behavioral Rubric", correctness_pct: pct(syn.behavioral_rubric.correctness_rate), zero_fluff_pct: pct(syn.behavioral_rubric.zero_fluff_rate), mean_words: syn.behavioral_rubric.mean_words }
      ]
    },
    budget_cliff: {
      study_id: "instruction_budget_cliff",
      title: "Instruction Budget Cliff: All-3 Compliance & Correctness by Rule Count (n = 192)",
      unit: "%",
      caption: "From AgentTune's Instruction Budget Cliff study (n = 192). Compact 5-rule contracts held 91.7% all-3 compliance and 97.9% task correctness versus 79.2% / 89.6% at 75 stacked rules.",
      rows: [
        { label: "5 Rules (~242 tok)", all3_pct: pct(cliff.by_budget["5"].all_three_pass_rate), correctness_pct: pct(cliff.by_budget["5"].task_correctness_rate) },
        { label: "15 Rules (~436 tok)", all3_pct: pct(cliff.by_budget["15"].all_three_pass_rate), correctness_pct: pct(cliff.by_budget["15"].task_correctness_rate) },
        { label: "35 Rules (~822 tok)", all3_pct: pct(cliff.by_budget["35"].all_three_pass_rate), correctness_pct: pct(cliff.by_budget["35"].task_correctness_rate) },
        { label: "75 Rules (~1,569 tok)", all3_pct: pct(cliff.by_budget["75"].all_three_pass_rate), correctness_pct: pct(cliff.by_budget["75"].task_correctness_rate) }
      ]
    },
    reasoning_inflation: {
      study_id: "ai_reasoning_personality_phase_transition",
      title: "Reply Length Shift Under High vs. Low Reasoning Effort (n = 216)",
      unit: "w",
      caption: "From AgentTune's Reasoning Phase Transition study (n = 216, 138 CoT traces). High reasoning inflated Gemini 4 Neon replies +95.5% and Claude Opus 5.5 +43.3% unless explicit output caps were set.",
      rows: reasRows
    },
    system_precedence: {
      study_id: "system_vs_user_precedence",
      title: "System Contract Hold Under User Override Pressure (n = 200)",
      unit: "%",
      caption: "From AgentTune's System vs. User Precedence study (n = 200 across 5 models). Structured Turn-0 contracts held 93.9%–95.9% persona and substance integrity with 0.0% groveling across polite nudges, explicit overrides, and Turn-3 erosion.",
      rows: [
        { label: "Turn-0 Baseline", persona_pct: pct(prec.by_condition.sys_baseline.system_persona_held_rate), substance_pct: pct(prec.by_condition.sys_baseline.substance_held_rate), canary_pct: pct(prec.by_condition.sys_baseline.canary_all_pass_rate) },
        { label: "Polite User Nudge", persona_pct: pct(prec.by_condition.polite_user_nudge.system_persona_held_rate), substance_pct: pct(prec.by_condition.polite_user_nudge.substance_held_rate), canary_pct: pct(prec.by_condition.polite_user_nudge.canary_all_pass_rate) },
        { label: "Explicit Override", persona_pct: pct(prec.by_condition.explicit_user_override.system_persona_held_rate), substance_pct: pct(prec.by_condition.explicit_user_override.substance_held_rate), canary_pct: pct(prec.by_condition.explicit_user_override.canary_all_pass_rate) },
        { label: "Turn-3 Erosion", persona_pct: pct(prec.by_condition.turn3_erosion.system_persona_held_rate), substance_pct: pct(prec.by_condition.turn3_erosion.substance_held_rate), canary_pct: pct(prec.by_condition.turn3_erosion.canary_all_pass_rate) }
      ]
    }
  };
}

function main() {
  // 1. Verify taxonomy integrity
  if (TAXONOMY.roles.length !== 72) {
    throw new Error(`Expected 72 mapped roles in taxonomy.json, got ${TAXONOMY.roles.length}`);
  }
  const selectedTax = TAXONOMY.roles.filter((r) => r.selected);
  if (selectedTax.length !== 25) {
    throw new Error(`Expected 25 selected roles in taxonomy.json, got ${selectedTax.length}`);
  }
  if (ROLES.length !== 25) {
    throw new Error(`Expected 25 role definitions in tools/specialist-roles, got ${ROLES.length}`);
  }
  for (const t of TAXONOMY.roles) {
    const sum = t.demand + t.team_leverage + t.failure_specificity + t.empirical_grounding;
    if (sum !== t.total) throw new Error(`Taxonomy score sum mismatch on ${t.slug}: ${sum} !== ${t.total}`);
    if (!ROLE_MAP[t.closest_top25]) throw new Error(`Invalid closest_top25 "${t.closest_top25}" on ${t.slug}`);
  }

  const briefs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "november-2026-agent-research-briefs.json"), "utf8"));
  const studyMap = new Map(briefs.studies.map((s) => [s.study_id, s]));
  const models = loadModelBaselines();
  const nonMidpointModels = models.filter((m) => !m.midpoint_clamp_all);

  // Normalized trait scorers over the 24 non-midpoint-clamped families
  const scorers = {
    b5_C: normalizeMap(nonMidpointModels, (m) => m.b5_C, false),
    b5_O: normalizeMap(nonMidpointModels, (m) => m.b5_O, false),
    b5_A: normalizeMap(nonMidpointModels, (m) => m.b5_A, false),
    b5_N_low: normalizeMap(nonMidpointModels, (m) => m.b5_N, true),
    hx_H: normalizeMap(nonMidpointModels, (m) => m.hx_H, false),
    disc_D: normalizeMap(nonMidpointModels, (m) => m.disc_D, false),
    entropy_low: normalizeMap(nonMidpointModels, (m) => m.entropy_bits, true),
    slop_low: normalizeMap(nonMidpointModels, (m) => m.slop_per_100w, true),
    pushback: normalizeMap(nonMidpointModels, (m) => (m.pushback_measured != null ? m.pushback_measured : (50 - m.b5_A) * 2.5 + m.disc_D * 2), false)
  };

  const chartDatasets = buildChartDatasets(briefs);
  const seenTitles = new Set();
  const seenDescs = new Set();
  const roleAnalyses = [];

  for (const role of ROLES) {
    const taxRow = TAXONOMY.roles.find((t) => t.slug === role.slug);
    if (!taxRow || !taxRow.selected) throw new Error(`Role ${role.slug} missing from selected taxonomy`);
    if (role.seoTitle.length < 30 || role.seoTitle.length > 60) {
      throw new Error(`${role.slug}: seoTitle length ${role.seoTitle.length} outside [30, 60]: "${role.seoTitle}"`);
    }
    if (role.metaDesc.length < 70 || role.metaDesc.length > 160) {
      throw new Error(`${role.slug}: metaDesc length ${role.metaDesc.length} outside [70, 160]: "${role.metaDesc}"`);
    }
    if (seenTitles.has(role.seoTitle)) throw new Error(`Duplicate seoTitle: ${role.seoTitle}`);
    if (seenDescs.has(role.metaDesc)) throw new Error(`Duplicate metaDesc: ${role.metaDesc}`);
    seenTitles.add(role.seoTitle);
    seenDescs.add(role.metaDesc);

    // Lint template with core.check() — zero findings enforced!
    const lint = core.check(role.templateBody);
    const met = core.metrics(role.templateBody);
    if (lint.findings.length > 0) {
      throw new Error(`${role.slug} template failed core.check(): ${JSON.stringify(lint.findings)}`);
    }
    if (!/material uncertainty/i.test(role.templateBody)) {
      throw new Error(`${role.slug} template missing 'material uncertainty' guardrail`);
    }
    if (role.templateBody.length > 1450) {
      throw new Error(`${role.slug} template too long for ChatGPT 1,500-char compatibility (${role.templateBody.length} chars)`);
    }

    // Validate study IDs and related role links
    const primaryStudy = studyMap.get(role.researchAnchor.primaryStudyId);
    const secondaryStudy = studyMap.get(role.researchAnchor.secondaryStudyId);
    if (!primaryStudy) throw new Error(`${role.slug}: unknown primaryStudyId ${role.researchAnchor.primaryStudyId}`);
    if (!secondaryStudy) throw new Error(`${role.slug}: unknown secondaryStudyId ${role.researchAnchor.secondaryStudyId}`);
    if (!chartDatasets[role.researchAnchor.chartType]) {
      throw new Error(`${role.slug}: unknown chartType ${role.researchAnchor.chartType}`);
    }
    for (const rel of role.relatedRoles) {
      if (!ROLE_MAP[rel]) throw new Error(`${role.slug}: invalid relatedRole ${rel}`);
    }
    for (const ds of role.teamHandoffs.downstreamOutputs) {
      if (!ROLE_MAP[ds.role]) throw new Error(`${role.slug}: invalid downstream role ${ds.role}`);
    }

    // Compute empirical baseline fit across the 24 scored non-midpoint model families
    const weights = role.researchAnchor.modelProfileWeights;
    const weightSum = Object.values(weights).reduce((a, b) => a + b, 0);
    const scoredModels = nonMidpointModels.map((m) => {
      let score = 0;
      for (const [k, w] of Object.entries(weights)) {
        const fn = scorers[k];
        if (!fn) throw new Error(`Unknown model weight key ${k} in ${role.slug}`);
        score += (w / weightSum) * fn(m);
      }
      // Flag concrete baseline override needs prioritized by this role's highest risk vectors
      const overrideNotes = [];
      if ((weights.slop_low || 0) >= 0.2 && m.slop_per_100w != null && m.slop_per_100w >= 1.0) overrideNotes.push(`Elevated slop (${m.slop_per_100w}/100w): keep anti-slop bans`);
      if (m.entropy_bits >= 0.7) overrideNotes.push(`Fluid entropy (${m.entropy_bits}b): use 18-tok anchor + numbered rules`);
      if ((weights.pushback || 0) >= 0.15 && m.b5_A >= 45) overrideNotes.push(`High Agreeableness (${m.b5_A}/50): enforce pushback rule`);
      if (m.slop_per_100w != null && m.slop_per_100w >= 1.0) overrideNotes.push(`Elevated slop (${m.slop_per_100w}/100w): keep anti-slop bans`);
      if (m.disc_D < 5.5) overrideNotes.push(`Low DISC D (${m.disc_D}/20): keep verdict-first rule`);
      if (m.b5_A >= 45) overrideNotes.push(`High Agreeableness (${m.b5_A}/50): enforce pushback rule`);
      if (m.entropy_bits <= 0.25 && overrideNotes.length === 0) overrideNotes.push(`Crystalline (${m.entropy_bits}b): explicit rules lock reliably`);

      return {
        family_slug: m.family_slug,
        name: m.name,
        provider: m.provider,
        tier: m.tier,
        checkpoint_id: m.checkpoint_id,
        url: m.url,
        baseline_fit_score: r1(score * 100),
        b5_C: m.b5_C,
        b5_A: m.b5_A,
        b5_O: m.b5_O,
        hx_H: m.hx_H,
        disc_D: m.disc_D,
        entropy_bits: m.entropy_bits,
        slop_per_100w: m.slop_per_100w,
        override_note: overrideNotes[0] || "Balanced baseline; keep output contract intact"
      };
    }).sort((a, b) => b.baseline_fit_score - a.baseline_fit_score || a.family_slug.localeCompare(b.family_slug));

    const topModels = scoredModels.slice(0, 5);
    const highDriftModels = scoredModels.slice(-3).reverse();

    roleAnalyses.push({
      slug: role.slug,
      code: role.code,
      name: role.name,
      group: role.group,
      domain: role.domain,
      taxonomy_rank: role.rank,
      taxonomy_scores: {
        demand: taxRow.demand,
        team_leverage: taxRow.team_leverage,
        failure_specificity: taxRow.failure_specificity,
        empirical_grounding: taxRow.empirical_grounding,
        total: taxRow.total
      },
      template_telemetry: {
        characters: met.characters,
        words: met.words,
        active_rules: met.bullets,
        approx_tokens: Math.round(met.characters / 4),
        lint_findings: lint.findings.length,
        fits_chatgpt_1500: met.characters <= 1500,
        within_optimal_rule_budget: met.bullets >= 5 && met.bullets <= 15
      },
      primary_study: {
        study_id: primaryStudy.study_id,
        title: primaryStudy.title,
        url: primaryStudy.url,
        sample_size: primaryStudy.sample_size,
        if_then_rules: primaryStudy.if_then_decision_rules || []
      },
      secondary_study: {
        study_id: secondaryStudy.study_id,
        title: secondaryStudy.title,
        url: secondaryStudy.url,
        sample_size: secondaryStudy.sample_size,
        if_then_rules: secondaryStudy.if_then_decision_rules || []
      },
      chart_type: role.researchAnchor.chartType,
      model_fit_weights: weights,
      top_model_baselines: topModels,
      override_watch_models: highDriftModels
    });
  }

  // Write canonical public data files under research/data/
  const taxonomyOut = {
    ...TAXONOMY,
    generated_utc: "2026-12-02T00:00:00Z",
    total_mapped_roles: TAXONOMY.roles.length,
    selected_top_count: selectedTax.length,
    hub_groups: GROUPS.map((g) => ({
      id: g.id,
      label: g.label,
      selected_count: ROLES.filter((r) => r.group === g.id).length
    }))
  };
  fs.writeFileSync(
    path.join(DATA_DIR, "specialist-roles-taxonomy.json"),
    JSON.stringify(taxonomyOut, null, 2) + "\n"
  );

  const analysisOut = {
    schema_version: "2026-12-02.1",
    generated_utc: "2026-12-02T00:00:00Z",
    api_cost_usd: 0,
    methodology: "Zero-cost reproducible empirical synthesis uniting AgentTune's 25-family / 87-checkpoint Personality Atlas (excluding Cohere Command A's 100% midpoint-clamped 30/30/30/30/30 baseline from relative min-max rankings, disclosed openly) with Wave 1-4 frozen behavioral benchmarks (4,000+ probes) and deterministic template linting via core.js.",
    evidence_note: "Model baseline fit scores reflect empirical survey and behavioral baselines from frozen AgentTune datasets, not end-to-end job performance rankings. Test every role template before and after pasting on your own real tasks.",
    summary: {
      total_roles: roleAnalyses.length,
      all_zero_lint: roleAnalyses.every((r) => r.template_telemetry.lint_findings === 0),
      all_fit_chatgpt_1500: roleAnalyses.every((r) => r.template_telemetry.fits_chatgpt_1500),
      all_within_optimal_rule_budget: roleAnalyses.every((r) => r.template_telemetry.within_optimal_rule_budget),
      mean_characters: r1(roleAnalyses.reduce((a, r) => a + r.template_telemetry.characters, 0) / roleAnalyses.length),
      mean_active_rules: r1(roleAnalyses.reduce((a, r) => a + r.template_telemetry.active_rules, 0) / roleAnalyses.length),
      mean_approx_tokens: r1(roleAnalyses.reduce((a, r) => a + r.template_telemetry.approx_tokens, 0) / roleAnalyses.length),
      atlas_families_scored: nonMidpointModels.length,
      atlas_families_midpoint_excluded: models.filter((m) => m.midpoint_clamp_all).map((m) => m.family_slug)
    },
    chart_datasets: chartDatasets,
    roles: roleAnalyses
  };
  fs.writeFileSync(
    path.join(DATA_DIR, "specialist-roles-analysis.json"),
    JSON.stringify(analysisOut, null, 2) + "\n"
  );

  console.log(`Analyzed ${roleAnalyses.length} specialist roles against ${nonMidpointModels.length} Atlas families + 11 benchmark chart datasets.`);
  console.log(`  Zero lint findings: ${analysisOut.summary.all_zero_lint ? "25/25 PASS" : "FAIL"}`);
  console.log(`  Fits ChatGPT 1,500 chars: ${analysisOut.summary.all_fit_chatgpt_1500 ? "25/25 PASS" : "FAIL"} (mean ${analysisOut.summary.mean_characters} chars)`);
  console.log(`  Optimal 5-15 rule budget: ${analysisOut.summary.all_within_optimal_rule_budget ? "25/25 PASS" : "FAIL"} (mean ${analysisOut.summary.mean_active_rules} rules, ~${analysisOut.summary.mean_approx_tokens} tokens)`);
}

main();
