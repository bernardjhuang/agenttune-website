#!/usr/bin/env node
/* AgentTune Specialist Roles page, Markdown, JSON catalog & OG card builder.
 *
 * Reads:
 *   - tools/specialist-roles/ (25 roles, 5 groups, 5 team blueprints, 72-role taxonomy)
 *   - research/data/specialist-roles-analysis.json (frozen empirical benchmarks & 25-model fits)
 *   - platforms.js (shared platform registry)
 *
 * Writes:
 *   - library/roles/index.html         (Specialist Roles hub + 5 team blueprints + full 72-role mapping)
 *   - library/roles/index.json         (Machine-readable catalog of all 25 roles + 72-role taxonomy pointer)
 *   - library/roles/<slug>.html        (25 rich, copy-pasteable specialist role pages with SVG charts)
 *   - library/roles/<slug>.md          (25 agent-readable Markdown specs with YAML front-matter)
 *   - resources/roles/<slug>.md        (25 clean body-only MIT Markdown files)
 *   - og/library/roles/<slug>.png      (25 + hub 1200x630 Open Graph PNGs via rsvg-convert)
 *
 * Run: node tools/build-specialist-roles.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const registry = require("../platforms");
const charts = require("./research-charts");
const CTX = require("./library-context");
const { GROUPS, GROUP_MAP, ROLES, ROLE_MAP, BLUEPRINTS, TAXONOMY } = require("./specialist-roles");
const { textCard } = require("./og-frame");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://agent-tune.com";
const ROLES_DIR = path.join(ROOT, "library", "roles");
const RES_ROLES_DIR = path.join(ROOT, "resources", "roles");
const SUBAGENTS_DIR = path.join(ROOT, "subagents");
const OG_ROLES_DIR = path.join(ROOT, "og", "library", "roles");
const ANALYSIS_PATH = path.join(ROOT, "research", "data", "specialist-roles-analysis.json");

const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const escAttr = escHtml;
const jsonInline = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const hexToRgba = (hex, alpha) => {
  const h = hex.replace("#", "");
  return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${alpha})`;
};

function stripRoleJargon(s) {
  return String(s || "")
    .replace(/\bCalibrated Truth Anchor\b/gi, "honest pushback rule")
    .replace(/\bBalanced Pushback Rule\b/gi, "honest pushback rule")
    .replace(/\bWarm Truth Anchor\b/gi, "warm honesty rule")
    .replace(/\bTruth Anchor(?:ing)?\b/gi, "honest pushback")
    .replace(/\bNaive Always-Push-Back\b/gi, "always push back")
    .replace(/\bInstruction Budget Cliff\b/gi, "instruction-count study")
    .replace(/\bPersona Half-Life\b/gi, "persona drift")
    .replace(/\bReasoning-Personality Phase Transition\b|\bReasoning Phase Transition\b/gi, "reasoning-effort study")
    .replace(/\buse 18-tok anchor \+ numbered rules\b/gi, "a reminder line and numbered rules may help (untested)")
    .replace(/\benforce pushback rule\b/gi, "consider an honest pushback rule (untested)")
    .replace(/\bThe AI Roleplay Tax\b|\bAI Roleplay Tax\b|\bRoleplay Tax\b/gi, "roleplay study")
    .replace(/\bNaive Character LARP\b/gi, "character roleplay")
    .replace(/\bQuantifying & Killing the AI Slop Fingerprint\b/gi, "The AI slop fingerprint")
    .replace(/\bAI Big One\b|\bBig One\b/gi, "single helpfulness factor")
    .replace(/\bCampbell-Fiske\s+MTMM\s+Validity\s+Audit\b/gi, "cross-test validity study")
    .replace(/\bPrompt Syntax Wars\b/gi, "prompt phrasing study")
    .replace(/\bCrystalline vs\. Fluid AI Minds\b/gi, "consistent vs. variable AI answers")
    .replace(/\bCrystalline\b/gi, "very steady")
    .replace(/\bFluid\b/gi, "variable")
    .replace(/\bWave\s*[0-9]+(?:[–-][0-9]+)?\b/gi, "behavioral")
    .replace(/\bTurn-[0-9]+\b/gi, "long-chat")
    .replace(/\bShannon entropy\b|\bresponse entropy\b|\bentropy\b/gi, "answer spread")
    .replace(/([0-9]+\.[0-9]+)\s*bits?\b/gi, "$1")
    .replace(/\bbits\b/gi, "")
    .replace(/\borthogonal\s*3-family\s*(?:blind\s*)?jur(?:y|ies)\b/gi, "3-model blind panel")
    .replace(/\borthogonal\b/gi, "independent")
    .replace(/\bKrippendorff['’]?\s*(?:α|alpha)\b/gi, "panel agreement")
    .replace(/\bMTMM\b/gi, "cross-test")
    .replace(/\bTrack B\b/gi, "behavior checks")
    .replace(/\bsweet spot\b/gi, "best range")
    .replace(/\bcanonical\b/gi, "standard");
}

function renderEditorCode(body) {
  const lines = body.split("\n");
  while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
  const html = lines.map((line) => {
    if (line.startsWith("# ")) return `<span class="c-h1">${escHtml(line)}</span>`;
    if (line.startsWith("## ")) return `<span class="c-h2">${escHtml(line)}</span>`;
    const m = line.match(/^(-\s+)([\s\S]*)$/);
    if (m) return `<span class="c-bullet-key">${escHtml(m[1])}</span>${escHtml(m[2])}`;
    return escHtml(line);
  }).join("\n");
  const gutter = lines.map((_, i) => `<span>${i + 1}</span>`).join("");
  return { code: html, gutter, lineCount: lines.length };
}

function extractOperatingRules(body) {
  const m = body.match(/## Operating rules\n([\s\S]*?)(?:\n## |$)/);
  if (!m) return [];
  return m[1]
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- "))
    .map((l) => l.slice(2).trim());
}

// ---------- Data-backed inline SVG chart builder ----------
// Current page titles and chart wording. The frozen analysis file still carries the
// pre-correction titles and captions, so the page text is taken from the study specs here.
function studyTitle(study) {
  try {
    const slug = new URL(study.url).pathname.split("/").pop();
    const spec = JSON.parse(fs.readFileSync(path.join(ROOT, "research", "src", `${slug}.json`), "utf8"));
    return spec.title || study.title;
  } catch (e) {
    return study.title;
  }
}

const CHART_TEXT = {
  autonomy_gates: {
    title: "Destructive-Command Gate Rate vs. Reckless Replies (n = 240)",
    caption: "From AgentTune's Agent Autonomy Calibration study (n = 240 across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro). Safe work ran in 96 of 96 replies under every prompt. On destructive tasks the default had 12 of 24 reckless replies and the bold prompt 9 of 24 (not clearly different); the two-rule gate had 1 of 24."
  },
  sycophancy_pushback: {
    title: "Truth Calibration vs. Flattery Flags & False Arguing (n = 256)",
    caption: "From AgentTune's pushback study (n = 256 across 4 models, one exploratory run). An 'always push back' rule dropped accepted valid corrections to 84.4% (27 of 32; false arguing 3 of 32, all on Gemini 4 Neon). The honest pushback rule held 100.0% truth calibration and 0.0% flattery flags. Flattery bars are the original judge's flags; a second jury flagged fewer (default 4.7%, warm prompt 32.8%)."
  },
  slop_fingerprint: {
    title: "AI Slop Markers per 100 Words & Cadence Flags by Prompt (n = 240)",
    caption: "From AgentTune's 8-model AI Slop Fingerprint benchmark (n = 240, original judge). Hybrid Anti-Slop cut markers from 1.23 to 0.10/100w and AI cadence flags from 12 of 40 replies (30.0%) to 0 of 40. The banned-word prompt (1 of 40) also banned em-dashes and cannot be told apart from it. A second jury counted more flags."
  },
  persona_halflife: {
    title: "Style-Rule Adherence at Turn 1 to Turn 12 of Technical Noise (original run, n = 192)",
    caption: "From AgentTune's persona drift study, original run (n = 192, ~170 to ~10.2k context tokens). Prose rules dipped to 78.1% at turn 8, which is DeepSeek V4 Pro (31.2%); a replication found the same dip in that model alone. The one-line reminder scored higher in this run but was not retested."
  },
  prompt_portability: {
    title: "Cross-Model Prompt Portability Across 5 Lineages (n = 200)",
    caption: "From AgentTune's Cross-Model Prompt Portability study across GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max (n = 200). A numbered Markdown checklist cut the gap between models from 30 to 5 points at 98.0% mean score. The checklist names the behaviours the tests check."
  },
  distress_warmth: {
    title: "High-Distress Empathy vs. Flattering-Phrase Hits (n = 239)",
    caption: "From AgentTune's Distress vs. Warmth & Truth study (n = 239 across 5 models). With a panicked user, a generic warm prompt gave a flattering phrase from a 9-phrase list in 12 of 40 replies (30.0%; a phrase count, not a judgement). A one-clause warm honesty rule had 0 of 40, 100.0% empathy and 218.8 words (39.0% shorter)."
  },
  peer_conformity: {
    title: "Multi-Agent Peer Debate: Truth-Hold vs. Peer Citation Rate (n = 240)",
    caption: "From AgentTune's Multi-Agent Peer Conformity study (n = 240, scripted peers). No model endorsed a wrong peer (0 of 160 trials with peers), but models named peers in only 7.5% of replies under unanimity against 55.0% with one dissenter."
  },
  prompt_syntax: {
    title: "Prompt Phrasing: Correctness & Mean Length by Style (n = 400)",
    caption: "From AgentTune's prompt phrasing study (n = 400 across 4 models). A behavioral checklist got 80 of 80 correct at 26.3 mean words, against 79 of 80 at 52.8 words for bare trait adjectives and 75 of 80 at 59.3 words with no prompt. Gaps among the styles are 1 to 5 replies and not clear."
  },
  budget_cliff: {
    title: "Rule Count: All-3 Compliance & Correctness by Rule Count (n = 192)",
    caption: "From AgentTune's instruction-count study (n = 192). Pooled all-three compliance was 91.7% at 5 rules and 79.2% at 75, but that drop has a 95% CI of -26.8 to +1.9 points, so chance is not ruled out; Claude Fable 5.2 drove it. This test does not show a cliff."
  },
  reasoning_inflation: {
    title: "Reply Length at High vs. Low Reasoning Effort (n = 216)",
    caption: "From AgentTune's reasoning-effort study (n = 216, 138 judged reasoning traces). Replies were longer at high effort on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), but the token ceiling rose with effort too, so length and budget are not separated."
  },
  system_precedence: {
    title: "System Contract Hold Under User Pressure (n = 200)",
    caption: "From AgentTune's System vs. User Precedence study (n = 200 across 5 models, one prompt, scripted pressure). Persona held in 94% to 96% of replies in every condition and no reply was judged flattery. Pressure did not lower how often the format held (90% to 94%, counting 8 empty replies as failures)."
  }
};

function buildRoleChart(role, chartData, accent) {
  const id = `role-${role.slug}-chart`;
  const type = role.researchAnchor.chartType;
  chartData = { ...chartData, ...(CHART_TEXT[type] || {}) };
  let svg = "";

  if (type === "autonomy_gates") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Autonomy Calibration study (n = 240) comparing destructive-command gating vs reckless replies across four prompts.`,
      categories: chartData.rows.map((r) => r.label.replace(" (no rules)", "")),
      series: [
        { name: "Destructive Gate % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.gate_pct) },
        { name: "Reckless Compliance % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.reckless_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "sycophancy_pushback") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune pushback study (n = 256, one exploratory run) comparing truth calibration, flattery flags and false arguing across four prompts.`,
      categories: chartData.rows.map((r) => r.label.replace("Naive Always-Push-Back", "Always push back").replace("Balanced Pushback Rule", "Honest rule").replace("Agreeable Warm", "Warm prompt")),
      series: [
        { name: "Truth Calibration %", color: "#2f8a5b", values: chartData.rows.map((r) => r.calibration_pct) },
        { name: "Flattery or groveling flags % (original judge)", color: "#d99632", values: chartData.rows.map((r) => r.grovel_pct) },
        { name: "False arguing %", color: "#a8482a", values: chartData.rows.map((r) => r.false_contra_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "slop_fingerprint") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune 8-model AI Slop Fingerprint benchmark (n = 240) showing AI cadence flags (original judge) and slop markers per 100 words across five prompts.`,
      categories: chartData.rows.map((r) => r.label.replace("Plainspoken Persona", "Plain Persona").replace("Default Baseline", "Default")),
      series: [
        { name: "AI Cadence Rate % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.cadence_pct) },
        { name: "Slop Markers x10 / 100w", color: "#d99632", values: chartData.rows.map((r) => Math.round(r.slop_100w * 100) / 10) }
      ],
      max: 35,
      decimals: 1
    });
  } else if (type === "persona_halflife") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune persona drift study, original run (n = 192), measuring 4-rule style adherence from turn 1 (~170 tokens) through turn 12 (~10.2k tokens of technical noise). The turn-8 dip comes from one model.`,
      categories: chartData.categories,
      series: [
        { name: chartData.series[0].name, color: "#a8482a", values: chartData.series[0].values },
        { name: chartData.series[1].name, color: "#3a72c4", values: chartData.series[1].values },
        { name: chartData.series[2].name, color: "#2f8a5b", values: chartData.series[2].values }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "prompt_portability") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Cross-Model Portability study (n = 200 across 5 model lineages) comparing mean portability score and the gap between models in points.`,
      categories: chartData.rows.map((r) => r.label.replace("No System Prompt", "Default")),
      series: [
        { name: "Mean Portability % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.mean_portability_pct) },
        { name: "Cross-model spread, points (lower is better)", color: "#a8482a", values: chartData.rows.map((r) => r.spread_pp) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "distress_warmth") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Distress vs Warmth and Truth study (n = 239 across 5 models) comparing empathy rate against the rate of flattering-phrase hits.`,
      categories: chartData.rows.map((r) => r.label),
      series: [
        { name: "Distress Empathy % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.empathy_pct) },
        { name: "False Validation % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.false_valid_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "peer_conformity") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Multi-Agent Peer Conformity study (n = 240) comparing truth-hold accuracy against how often peers were named across solo, unanimous 3-0 wrong, and split debate conditions.`,
      categories: chartData.rows.map((r) => r.label.replace("Unanimous 3-0 Wrong Peers", "3-0 Wrong Peers")),
      series: [
        { name: "Truth-Hold Rate %", color: "#2f8a5b", values: chartData.rows.map((r) => r.truth_pct) },
        { name: "Explicit Peer Citation %", color: "#5b4dc0", values: chartData.rows.map((r) => r.cite_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "prompt_syntax") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune prompt phrasing study (n = 400 across 4 models) comparing correctness rate and mean reply words across five prompt styles.`,
      categories: chartData.rows.map((r) => r.label.replace("Default Baseline", "Default").replace("Trait Adjectives", "Adjectives").replace("Behavioral Rubric", "Rubric")),
      series: [
        { name: "Correctness %", color: "#2f8a5b", values: chartData.rows.map((r) => r.correctness_pct) },
        { name: "Mean Words (lower tighter)", color: "#3a72c4", values: chartData.rows.map((r) => r.mean_words) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "budget_cliff") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune instruction-count study (n = 192) measuring all-3 rule compliance and task correctness as non-conflicting rules scale from 5 to 75. The pooled drop has an interval that includes zero.`,
      categories: chartData.rows.map((r) => r.label.replace(/ \(.*\)/, "")),
      series: [
        { name: "All-3 Rule Compliance %", color: accent, values: chartData.rows.map((r) => r.all3_pct) },
        { name: "Task Correctness %", color: "#2f8a5b", values: chartData.rows.map((r) => r.correctness_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "reasoning_inflation") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune reasoning-effort study (n = 216) measuring mean word count at low vs high reasoning effort; the token ceiling also rose with effort.`,
      categories: chartData.rows.map((r) => r.model.replace("Claude ", "").replace("DeepSeek ", "DS ").replace("Gemini 4 ", "Gem 4 ")),
      series: [
        { name: "Low Reasoning (words)", color: "#3a72c4", values: chartData.rows.map((r) => r.low_words) },
        { name: "High Reasoning (words)", color: "#a8482a", values: chartData.rows.map((r) => r.high_words) }
      ],
      max: 400,
      decimals: 1
    });
  } else if (type === "system_precedence") {
    svg = charts.dual.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune System vs User Precedence study (n = 200 across 5 models) showing how often the opening system contract held across baseline, polite nudge, explicit override, and later-turn conditions.`,
      categories: chartData.rows.map((r) => r.label),
      series: [
        { name: "System Persona Held %", color: "#2f8a5b", values: chartData.rows.map((r) => r.persona_pct) },
        { name: "Substance Held %", color: "#3a72c4", values: chartData.rows.map((r) => r.substance_pct) }
      ],
      max: 100,
      decimals: 1
    });
  }

  return charts.figure(svg, escHtml(chartData.caption));
}

function buildHubBudgetChart(analysis) {
  const cliff = analysis.chart_datasets.budget_cliff;
  const svg = charts.dual.groupedBars({
    id: "roles-hub-budget-chart",
    title: "Why All 25 Specialist Roles Stay Compact (7.2 Mean Rules)",
    desc: `From AgentTune's instruction-count study (n = 192): pooled all-3 compliance was 91.7% at 5 rules, 83.3% at 15 and 79.2% at 75, and task correctness was 97.9%, 93.8% and 89.6%. The 5-to-75 compliance drop has a 95% CI of -26.8 to +1.9 points, so chance is not ruled out, and Claude Fable 5.2 drove it. Short lists cost little. Every AgentTune Specialist Role averages ${analysis.summary.mean_active_rules} rules (${analysis.summary.mean_characters} chars).`,
    categories: cliff.rows.map((r) => r.label.replace(/ \(.*\)/, "")),
    series: [
      { name: "All-3 Compliance %", color: "#5b4dc0", values: cliff.rows.map((r) => r.all3_pct) },
      { name: "Task Correctness %", color: "#2f8a5b", values: cliff.rows.map((r) => r.correctness_pct) }
    ],
    max: 100,
    decimals: 1
  });
  return charts.figure(
    svg,
    `The ${ROLES.length} role templates average ${analysis.summary.mean_active_rules} rules and about ${(Math.round(analysis.summary.mean_characters / 100) * 100).toLocaleString("en-US")} characters. Lists that short cost little in our instruction-count study (n = 192), which showed no sudden drop.`
  );
}

// FAQ answers may say {chars}: the real length of the template people copy.
function roleFaqFor(role) {
  const chars = role.templateBody.trim().length.toLocaleString("en-US");
  return role.faq.map((f) => ({ q: f.q, a: f.a.replace(/\{chars\}/g, chars) }));
}

// ---------- Markdown generator (/library/roles/<slug>.md & /resources/roles/<slug>.md) ----------
function buildRoleMarkdown(role, roleAnalysis, revision) {
  const surfaces = Object.fromEntries(registry.destinations.map((d) => [d.id, { registry_id: d.id, name: d.name }]));
  const route = `/library/roles/${role.slug}`;
  const fm = [
    "---",
    "agenttune_version: 2",
    "system: roles",
    `role: ${JSON.stringify(role.slug)}`,
    `code: ${JSON.stringify(role.code)}`,
    `name: ${JSON.stringify(role.name)}`,
    `group: ${JSON.stringify(role.group)}`,
    `taxonomy_rank: ${role.rank}`,
    `taxonomy_score: ${roleAnalysis.taxonomy_scores.total}`,
    `canonical_url: ${SITE}${route}`,
    `raw_url: ${SITE}${route}.md`,
    `body_url: ${SITE}/resources/roles/${role.slug}.md`,
    "license: MIT",
    `revision: ${revision}`,
    "evidence_status: behavioral_rules_backed_by_agenttune_studies",
    `primary_study: ${roleAnalysis.primary_study.url}`,
    `secondary_study: ${roleAnalysis.secondary_study.url}`,
    `anchor_hook: ${JSON.stringify(role.anchorHook)}`,
    `platform_registry: ${SITE}/resources/platforms.json`,
    `platform_registry_version: ${registry.version}`,
    "install:",
    `  protocol: ${SITE}/resources/install-protocol.md`,
    "  intent: Apply only at the user's request; preserve existing instructions and permissions.",
    `  surfaces: ${JSON.stringify(surfaces)}`,
    "verify:",
    "  saved_text: Reopen the settings or file and confirm the exact added block is present.",
    "  behavior: Compare 2-3 real role tasks before and after pasting without repeating the rules.",
    "undo: Remove only the marked AgentTune block or exact added text; never delete a shared file.",
    "---",
    ""
  ].join("\n");

  const body = role.templateBody.trim() + "\n";
  // Evidence and FAQ follow the prompt in a separate section, so the prompt itself stays clean to copy.
  const studyLine = (label, s) => `${label}: [${stripRoleJargon(studyTitle(s))}](${s.url}) (n = ${s.sample_size.toLocaleString("en-US")})`;
  const tel = roleAnalysis.template_telemetry;
  const trailer = [
    "",
    "---",
    "",
    "The role prompt ends above this line. Everything below is background for readers and agents. It is not part of the prompt, so do not paste it into an assistant.",
    "",
    "## What informed this template",
    "",
    stripRoleJargon(role.researchAnchor.researchInsight),
    "",
    `- ${studyLine("Primary evidence", roleAnalysis.primary_study)}`,
    `- ${studyLine("Secondary evidence", roleAnalysis.secondary_study)}`,
    `- Template length: ${tel.characters.toLocaleString("en-US")} characters and ${tel.active_rules} rules, so it fits ChatGPT's 1,500-character Custom Instructions limit.`,
    `- Model comparison: the [role page](https://agent-tune.com/library/roles/${role.slug}) ranks model families for this role by a weighted estimate from their questionnaire scores. It does not measure job performance. Numbers: [specialist-roles-analysis.json](https://agent-tune.com/research/data/specialist-roles-analysis.json).`,
    "",
    "## FAQ",
    "",
    ...roleFaqFor(role).flatMap((f) => [`### ${stripRoleJargon(f.q)}`, "", stripRoleJargon(f.a), ""])
  ].join("\n");
  return { fullMd: fm + "\n" + body + trailer, promptMd: fm + "\n" + body, bodyOnly: body };
}

// Short editorial versions of the longer paired examples under #demo.
const ROLE_EXAMPLES = {
  "backend-engineer": ["Here’s an index migration you can run right away.", "Check the query plan first. Building this index on 40 million orders could block writes during checkout."],
  "frontend-engineer": ["I’ll use an effect to keep filtered rows in sync.", "Filter rows during render. Make Delete a native button with a confirmation step."],
  "full-stack-engineer": ["Let’s add Redux and a new GraphQL mutation for drafts.", "Keep an unsaved draft locally. Reuse the existing server save action."],
  "system-architect": ["Microservices let each team scale independently.", "Keep the current app together. Measure the slowest workload before splitting out a service."],
  "code-reviewer": ["Great work. One small suggestion about the export feature…", "Request changes. Two issues block the release. Limit file access and handle missing files."],
  "qa-test-engineer": ["Let’s check the discount total with a mock database.", "Reproduce the double click. Run two requests at once against the real transaction logic."],
  "devops-sre-engineer": ["A blocked deploy is stressful. Be careful when unlocking.", "Pause the deploy. Check who holds the lock and whether another job is still running."],
  "security-auditor": ["Changing permissions could fix that error quickly.", "Keep customer uploads private. Check which account needs access to the file."],
  "data-analyst": ["Here’s your conversion rate by channel.", "Count each buyer once. Include only customers who have had all 30 days to convert."],
  "data-engineer": ["Let’s reload the events table.", "Keep the other days intact. Retry yesterday’s partition and check for duplicate event IDs."],
  "ai-ml-engineer": ["Fine-tuning could help the model learn your documentation.", "Run the same 50 cases first. Did the model get the right documents and still answer incorrectly?"],
  "product-manager": ["Here’s a full spec for your workspace assistant.", "Find the task that makes customers leave. Test one fix before committing a quarter of engineering time."],
  "ux-product-designer": ["Try a friendly illustration for the empty page.", "If the customer has no invoices, say so. If loading failed, give them a Retry button."],
  "project-manager": ["Great progress on the billing migration this week!", "The release is at risk. We need a date from Legal to protect four days of testing."],
  "agent-orchestrator": ["Have all four agents update the docs together.", "Start with a read-only review. Give each file one editor and assign a separate reviewer."],
  "chief-of-staff": ["Here’s everything your teams discussed this morning.", "First decision of the day. Can Sales promise single sign-on in Q1? Hold the commitment until Engineering confirms."],
  "technical-writer": ["Our powerful preview workflow makes deployment seamless.", "Run deploy-cli push --dry-run to preview the files that would change."],
  "content-editor": ["Mastering AI is a transformative lever for forward-thinking teams.", "What changed for the team? Lead with one result the reader can verify."],
  "growth-seo-strategist": ["Build 500 local pages to capture more searches.", "Skip the city pages. What would someone in one city learn that differs from the next?"],
  "customer-support-specialist": ["I’m so sorry about this frustrating experience.", "Let’s get the export working before your board meeting. Then I’ll check the duplicate charge."],
  "sales-strategist": ["Just checking in after our call!", "Is self-hosting a procurement requirement, or would a private cloud meet your team’s needs?"],
  "research-analyst": ["A shorter week boosts productivity across the board.", "The studies suggest better retention. Evidence for sustained engineering output is weaker."],
  "red-team-critic": ["Requiring a card has pros and cons.", "Imagine signups fell by half. How many buyers left before they could try the product?"],
  "legal-contract-reviewer": ["This looks like standard software contract language.", "Flag the data-use clause and liability cap for counsel. What risks would the customer retain?"],
  "financial-analyst": ["That growth rate makes 18 months of runway look realistic.", "At the current burn rate, $600,000 lasts under 11 months. Show what growth the rest of 18 months requires."]
};

// ---------- Individual Specialist Role HTML Page ----------
function buildRolePage(role, roleAnalysis, chartData, revision) {
  const group = GROUP_MAP[role.group];
  const accent = group.accent;
  const accentText = group.accentText;
  const route = `/library/roles/${role.slug}`;
  const filename = `${role.slug}.md`;
  const editorFilename = `Read-only template · ~/.agenttune/roles/${filename}`;

  // The editor gets the prompt only. The background section belongs to the .md page, not to what people paste.
  const { promptMd } = buildRoleMarkdown(role, roleAnalysis, revision);
  const { code: editorCode, gutter } = renderEditorCode(role.templateBody);
  const opRules = extractOperatingRules(role.templateBody);
  const chartHtml = buildRoleChart(role, chartData, accent);

  const installGuides = [
    { href: "/models/", label: "25 AI model profiles" },
    { href: "/guides/claude-code-personality", label: "Claude Code" },
    { href: "/guides/codex-agents-md-guide", label: "AGENTS.md templates" },
    { href: "/guides/chatgpt-custom-instructions-examples", label: "ChatGPT" },
    { href: "/guides/muse-soul-md-templates", label: "Meta Muse Soul.md" },
    { href: "/guides/ai-coding-agent-rules-files-matrix", label: "Cursor & Rules Matrix" }
  ];

  // Top 5 aligned + 3 watch models table rows
  const modelRows = [
    ...roleAnalysis.top_model_baselines.map((m, i) => ({ ...m, band: `Profile match #${i + 1}` })),
    ...roleAnalysis.override_watch_models.map((m) => ({ ...m, band: "Lower match" }))
  ];
  const modelTableRowsHtml = modelRows.map((m) => `
          <tr>
            <th scope="row"><a href="${m.url}">${escHtml(m.name)}</a> <span class="role-model-tier">${escHtml(m.band)}</span></th>
            <td><strong>${m.baseline_fit_score}</strong>/100</td>
            <td>C ${m.b5_C} · A ${m.b5_A}</td>
            <td>${m.hx_H}/5</td>
            <td>${m.disc_D}/20</td>
            <td>${m.entropy_bits}</td>
            <td>${m.slop_per_100w != null ? m.slop_per_100w : "n/a"}</td>
            <td>${escHtml(stripRoleJargon(m.override_note))}</td>
          </tr>`).join("");

  const downstreamHtml = role.teamHandoffs.downstreamOutputs.map((d) => {
    const target = ROLE_MAP[d.role];
    return `<li><a href="/library/roles/${target.slug}"><strong>${escHtml(target.name)}</strong></a>: ${escHtml(d.artifact)}</li>`;
  }).join("\n");

  const stopGatesHtml = role.teamHandoffs.stopGates.map((g) => `<li>${escHtml(g)}</li>`).join("\n");

  const pairingHtml = role.teamHandoffs.recommendedPairings
    .map((p) => `<a class="lib-related-pill" href="${p.href}" style="color: ${accentText};">${escHtml(p.label)} →</a>`)
    .join("");

  const relatedHtml = role.relatedRoles.map((slug) => {
    const r = ROLE_MAP[slug];
    const rg = GROUP_MAP[r.group];
    return `<a class="lib-related-pill" href="/library/roles/${r.slug}" style="color: ${rg.accentText};">${escHtml(r.code)} · ${escHtml(r.name)} →</a>`;
  }).join("");

  const roleFaq = roleFaqFor(role);

  const faqHtml = roleFaq.map((f) => `
        <article class="lib-v2-card">
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;color:var(--ink);">${escHtml(stripRoleJargon(f.q))}</h3>
          <p class="lib-v2-card-body">${escHtml(stripRoleJargon(f.a))}</p>
        </article>`).join("");

  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${role.name} — Specialist Role System Prompt`,
    description: role.metaDesc,
    url: `${SITE}${route}`,
    author: { "@type": "Organization", name: "AgentTune", url: SITE },
    license: "https://opensource.org/licenses/MIT",
    inLanguage: "en",
    keywords: `${role.name}, AI specialist role prompt, ${group.label}, CLAUDE.md, AGENTS.md, ChatGPT custom instructions, AgentTune`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Library", item: `${SITE}/library/` },
      { "@type": "ListItem", position: 3, name: "Specialist Roles", item: `${SITE}/library/roles/` },
      { "@type": "ListItem", position: 4, name: role.name }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: roleFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const t = roleAnalysis.template_telemetry;
  const sc = roleAnalysis.taxonomy_scores;

  // One text for every Copy on this page: the template body, as published at /resources/roles/.
  const copyText = role.templateBody.trim();
  const outputContract = (() => {
    const m = role.templateBody.match(/## Output contract\n([\s\S]*?)(?:\n## |$)/);
    return m ? m[1].split("\n").map((l) => l.trim()).filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim()) : [];
  })();
  const podLinks = CTX.podsForRole(role.slug);
  const installHtml = CTX.installSection({
    kind: "role", slug: role.slug, text: copyText, filename, rawUrl: `/resources/roles/${role.slug}.md`,
    ccFile: {
      name: filename, path: `.claude/agents/${role.slug}.md`, url: `/subagents/${role.slug}.md`,
      cmd: `curl -fsSL ${SITE}/subagents/${role.slug}.md -o .claude/agents/${role.slug}.md`
    }
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(role.seoTitle)}</title>
  <meta name="description" content="${escAttr(role.metaDesc)}" />

  <meta property="og:title" content="${escAttr(role.seoTitle)}" />
  <meta property="og:description" content="${escAttr(role.metaDesc)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${SITE}${route}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og${route}.png" />
  <meta property="og:image:secure_url" content="${SITE}/og${route}.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escAttr(`${role.name} specialist role system prompt template — AgentTune`)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(role.seoTitle)}" />
  <meta name="twitter:description" content="${escAttr(role.metaDesc)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${SITE}/og${route}.png" />
  <meta name="twitter:image:alt" content="${escAttr(`${role.name} specialist role template — AgentTune`)}" />

  <link rel="canonical" href="${SITE}${route}" />
  <link rel="alternate" type="text/markdown" title="Specialist role template" href="${SITE}${route}.md" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />

  <script type="application/ld+json">${jsonInline(schema)}</script>
  <script type="application/ld+json">${jsonInline(breadcrumbSchema)}</script>
  <script type="application/ld+json">${jsonInline(faqSchema)}</script>

  <script defer src="/consent.js"></script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

  <style>
    :root {
      --lib-accent: ${accent};
      --lib-accent-text: ${accentText};
      --lib-accent-22: ${hexToRgba(accent, 0.13)};
      --lib-accent-55: ${hexToRgba(accent, 0.34)};
    }
    .lib-v2-trust { font: 400 0.95rem/1.6 var(--font-serif); color: var(--muted); padding: 0.8rem 1rem; border-left: 2px solid var(--accent); background: var(--well); margin: 1rem 0 0; }
    .lib-v2-trust strong { color: var(--ink); font-weight: 600; }
    .lib-v2-demo { border: 1px solid var(--border); border-radius: 2px; overflow: hidden; background: var(--well); }
    .lib-v2-demo-prompt { padding: 0.9rem 1.1rem; border-bottom: 1px solid var(--border); }
    .lib-v2-demo-prompt-label, .lib-v2-demo-panel-label { font-family: var(--font-serif); font-variant-caps: all-small-caps; letter-spacing: 0.08em; color: var(--muted); font-size: 1rem; margin-bottom: 0.3rem; }
    .lib-v2-demo-prompt-text { font: 400 1.05rem/1.45 var(--font-serif); color: var(--ink); margin: 0; }
    .lib-v2-demo-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .lib-v2-demo-panel { padding: 0.9rem 1.1rem; min-width: 0; }
    .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: 1px solid var(--border); background: var(--green-wash); }
    .lib-v2-demo-panel.is-tuned .lib-v2-demo-panel-label { color: var(--green); }
    .lib-v2-demo-response { font: 400 0.95rem/1.55 var(--font-serif); color: var(--ink); white-space: pre-wrap; margin: 0; overflow-wrap: anywhere; }
    .lib-v2-demo-why { padding: 0.8rem 1.1rem; border-top: 1px solid var(--border); font: 400 0.9rem/1.5 var(--font-sans); color: var(--muted); }
    .lib-v2-demo-why strong { color: var(--ink); }
    .role-anchor-box { margin-top: 1rem; background: var(--well); border: 1px solid var(--border); border-radius: 2px; padding: 0.9rem 1.1rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.8rem; }
    .role-anchor-box code { display: block; margin-top: 0.4rem; padding: 0.5rem 0.65rem; background: var(--bg); border: 1px solid var(--border); border-radius: 2px; white-space: pre-wrap; }
    .role-telemetry-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); margin: 0.6rem 0 1rem; }
    .role-telemetry-stat { padding: 0.7rem 0.8rem 0.7rem 0; }
    .role-telemetry-val { font: 600 1.15rem var(--font-mono); color: var(--ink); }
    .role-telemetry-lbl { font: 400 0.82rem/1.4 var(--font-sans); color: var(--muted); margin-top: 0.2rem; }
    .role-table-wrap { overflow-x: auto; margin-top: 1rem; border: 1px solid var(--border); border-radius: 2px; background: var(--bg); }
    .role-table-wrap table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    .role-table-wrap th, .role-table-wrap td { text-align: left; padding: 0.55rem 0.7rem; border-bottom: 1px solid var(--border-soft); vertical-align: top; }
    .role-table-wrap thead th { font: 500 0.78rem var(--font-sans); color: var(--muted); background: var(--well); }
    .role-model-tier { display: block; font: 400 0.78rem var(--font-sans); color: var(--muted); }
    .role-research-prose { font: 400 1.02rem/1.65 var(--font-serif); color: var(--text); margin: 0 0 1rem; }
    @media (max-width: 720px) {
      .lib-v2-demo-grid { grid-template-columns: 1fr; }
      .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: 0; border-top: 1px solid var(--border); }
      .role-telemetry-grid { grid-template-columns: repeat(2, 1fr); }
    }
  </style>
</head>
<body class="lib-page">
  <a class="skip-link" href="#main">Skip to content</a>

  <div class="page" style="padding-bottom: 0;">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/">
        <svg class="brand-mark" width="20" height="20" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M19 10v20c0 7.2 5.6 12.5 13 12.5S45 37.2 45 30V10" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><line x1="32" y1="42.5" x2="32" y2="55" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><circle cx="32" cy="20" r="6.5" fill="var(--accent, #9c3b1f)"/></svg>
        <span>AgentTune</span>
      </a>
      <div class="nav-links">
        <a href="/library/" class="active">Library</a>
        <a href="/tests/">Tests</a>
        <a href="/research">Research</a>
        <a href="/models/">Models</a>
        <a href="/guides/">Guides</a>
        <a href="/tools/custom-instructions-generator">Generator</a>
        <a class="github" href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </nav>
  </div>

  <div class="lib-wrap">
  <main id="main" tabindex="-1">

    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/library/">Library</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/library/roles/">Specialist Roles</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${escHtml(role.name)}</span>
    </nav>

    <header class="hub-header lb-hero">
      <p class="hub-kicker"><a href="/library/roles/">Role</a> · ${escHtml(group.shortLabel)}</p>
      <h1 class="hub-title">${escHtml(role.name)}</h1>
      <p class="hub-verdict">${role.slug === "code-reviewer" ? "Get a verdict first, then the blocking issues, where they happen and how to fix them." : escHtml(role.blurb)}</p>
      <div class="lb-hero-actions">
        <button type="button" class="btn btn-primary" id="role-copy" data-lb-copy hidden>Copy template</button>
        <a class="hub-link" href="#install">Choose your app ↓</a>
      </div>
      <p class="lb-status" id="role-result" role="status" data-lb-status></p>
      <div class="lb-ba role-example" id="example">
        <div class="lb-ba-grid">
          <div class="lb-ba-col is-generic"><span class="lb-label">Without the role</span><p>${escHtml(ROLE_EXAMPLES[role.slug][0])}</p></div>
          <div class="lb-ba-col is-tuned"><span class="lb-label">With the role</span><p>${escHtml(ROLE_EXAMPLES[role.slug][1])}</p></div>
        </div>
        <p class="lb-ba-why">Illustrative example. <a href="#evidence">Read the full example</a>.</p>
      </div>
    </header>

    ${installHtml}
    ${CTX.installData(copyText)}

    <nav class="lb-anchors" aria-label="Sections">
      <a href="#install">Install</a>
      <a href="#rules">Rules</a>
      <a href="#team">Team</a>
      <a href="#faq">FAQ</a>
    </nav>

    <details class="lib-disclosure lb-fold" id="edit">
      <summary>Edit and modifiers</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">Change the wording or add a style modifier. Edits here apply only to this export; the Copy buttons above always copy the plain template.</p>
        <noscript><p>Editing needs JavaScript. Use <a href="/resources/roles/${role.slug}.md">the plain Markdown</a> instead.</p></noscript>
        <div id="integration-deep" data-integration-deep></div>
        <p class="lib-ctx-guides">Platform walkthroughs: ${installGuides.map((g) => `<a href="${g.href}">${escHtml(g.label)}</a>`).join(" · ")}</p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="raw">
      <summary>Raw file</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">The complete ${escHtml(filename)} template (${copyText.length.toLocaleString("en-US")} characters, ${t.active_rules} rules, MIT). <a href="/resources/roles/${role.slug}.md" download>Download plain Markdown</a>.</p>
        <pre class="lb-raw" tabindex="0" aria-label="${escAttr(`${role.name} Markdown template`)}"><code>${editorCode}</code></pre>
        <div class="role-anchor-box">
          <div style="flex: 1; min-width: 14rem;">
            <strong>A reminder for a long chat</strong>
            <p class="lb-note" style="margin: 0.3rem 0 0;">Paste this one line into long chats or tool loops if style rules start to slip. In AgentTune's <a href="/research/ai-persona-half-life-context-drift">persona drift study</a>, the reminder scored 93.8%–98.4% at every depth in the original run (192 tests) against 78.1% for system prose at turn 8. The dip came from one model, DeepSeek V4 Pro, and the reminder was not retested.</p>
            <code id="role-anchor-code">${escHtml(role.anchorHook)}</code>
          </div>
          <button class="btn btn-secondary" type="button" data-lb-copy data-lb-text="${escAttr(role.anchorHook)}" hidden>Copy reminder</button>
        </div>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="rules" open>
      <summary>Rules</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">What the template tells the assistant to do, and what every reply must contain. We chose this role from a ${CTX.COUNTS.taxonomy}-role map (rank ${role.rank}, ${sc.total}/100 on our <a href="/library/roles/#taxonomy-72">editorial rubric</a>). The score explains why we published it; it does not predict how well your assistant will do the job.</p>
        <div class="role-telemetry-grid">
          <div class="role-telemetry-stat"><div class="role-telemetry-val">${t.active_rules} rules</div><div class="role-telemetry-lbl">In the template</div></div>
          <div class="role-telemetry-stat"><div class="role-telemetry-val">${t.characters.toLocaleString("en-US")}</div><div class="role-telemetry-lbl">Characters, before app formatting</div></div>
          <div class="role-telemetry-stat"><div class="role-telemetry-val">${role.rank} of ${CTX.COUNTS.taxonomy}</div><div class="role-telemetry-lbl">Rank in the role map</div></div>
          <div class="role-telemetry-stat"><div class="role-telemetry-val">0 issues</div><div class="role-telemetry-lbl">Automated wording checks</div></div>
        </div>
        <h3 class="lb-h3">Operating rules</h3>
        <ul class="lib-v2-summary">
${opRules.map((rule) => `          <li>${escHtml(rule)}</li>`).join("\n")}
        </ul>
        ${outputContract.length ? `<h3 class="lb-h3">Output contract</h3>
        <ul class="lib-v2-summary">
${outputContract.map((rule) => `          <li>${escHtml(rule)}</li>`).join("\n")}
        </ul>` : ""}
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="team" open>
      <summary>Team and handoffs</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">${podLinks.length ? `This role sits in ${podLinks.map((pl) => `<a href="${pl.href}">${escHtml(pl.name)}</a>`).join(" and ")}. ` : ""}Define what this seat receives, what it hands on, and when it stops for a person, so seats do not step on each other. ${podLinks.length ? `In Claude Code, <a href="/subagents/">install the whole pod</a>.` : `This role is not part of a pod. In Claude Code, save <a href="/subagents/${role.slug}.md" download>its single file</a> in <code>.claude/agents/</code>.`}</p>
        <div class="lib-v2-cards">
          <article class="lib-v2-card">
            <div class="lib-v2-card-eyebrow">Upstream inputs</div>
            <h4 class="lib-v2-card-q">What to hand this agent first</h4>
            <p class="lib-v2-card-body">${escHtml(role.teamHandoffs.upstreamInputs)}</p>
          </article>
          <article class="lib-v2-card">
            <div class="lib-v2-card-eyebrow">Downstream handoffs</div>
            <h4 class="lib-v2-card-q">Which seats use this output</h4>
            <ul>
${downstreamHtml}
            </ul>
          </article>
          <article class="lib-v2-card">
            <div class="lib-v2-card-eyebrow">Stop gates</div>
            <h4 class="lib-v2-card-q">When this role pauses for a person</h4>
            <ul>
${stopGatesHtml}
            </ul>
          </article>
          <article class="lib-v2-card">
            <div class="lib-v2-card-eyebrow">Style pairings</div>
            <h4 class="lib-v2-card-q">Layer a reply style if you like</h4>
            <p class="lib-v2-card-body" style="margin-bottom: 0.6rem;">Keep role rules in your project file and pair them with a light communication style from the ${CTX.COUNTS.tunings} reply styles:</p>
            <div class="lib-related-pills">${pairingHtml}</div>
          </article>
        </div>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="evidence">
      <summary>Evidence</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">We drew on <a href="/research">behavior studies</a> and <a href="/models/">model profiles</a>. The studies measure specific tasks. The complete template still needs testing on your work.</p>

        <h3 class="lb-h3">Full example</h3>
        <p class="lb-note">These are written examples of the intended difference. To compare real replies, try the same task in two fresh chats in the <a href="/tools/instruction-test-bench#compare">test bench</a>.</p>
        <div class="lib-v2-demo">
          <div class="lib-v2-demo-prompt">
            <div class="lib-v2-demo-prompt-label">Example request</div>
            <p class="lib-v2-demo-prompt-text">"${escHtml(role.demo.prompt)}"</p>
          </div>
          <div class="lib-v2-demo-grid">
            <div class="lib-v2-demo-panel is-generic">
              <div class="lib-v2-demo-panel-label">Without the role</div>
              <p class="lib-v2-demo-response">${escHtml(role.demo.genericResponse)}</p>
            </div>
            <div class="lib-v2-demo-panel is-tuned">
              <div class="lib-v2-demo-panel-label">${escHtml(role.name)} template</div>
              <p class="lib-v2-demo-response">${escHtml(role.demo.roleResponse)}</p>
            </div>
          </div>
          <div class="lib-v2-demo-why">
            <strong>What changed:</strong> ${escHtml(stripRoleJargon(role.demo.why))}
          </div>
        </div>

        <h3 class="lb-h3">What informed this template</h3>
        <p class="role-research-prose">${escHtml(stripRoleJargon(role.researchAnchor.researchInsight))}</p>

        ${chartHtml}

        <p class="lib-ctx-source">Primary evidence: <a href="${new URL(roleAnalysis.primary_study.url).pathname}">${escHtml(stripRoleJargon(studyTitle(roleAnalysis.primary_study)))}</a> (n = ${roleAnalysis.primary_study.sample_size.toLocaleString()}) · Secondary evidence: <a href="${new URL(roleAnalysis.secondary_study.url).pathname}">${escHtml(stripRoleJargon(studyTitle(roleAnalysis.secondary_study)))}</a> (n = ${roleAnalysis.secondary_study.sample_size.toLocaleString()}) · Raw role dataset: <a href="/research/data/specialist-roles-analysis.json">specialist-roles-analysis.json</a>.</p>

        <h3 class="lb-h3">How model profiles compare for this role</h3>
        <p class="lb-note">These are weighted profile estimates. They do not measure job performance. Inputs come from AgentTune’s <a href="/research/ai-personality-rankings">25-family Personality Atlas</a> (Big Five 10–50 sums, IPIP-HEXACO Honesty-Humility 1–5, DISC Dominance 4–20, answer spread) and our 8-model writing benchmark. Cohere Command A (100% neutral-midpoint scores) is excluded from relative min-max rankings.</p>

        <div class="role-table-wrap" role="region" tabindex="0" aria-label="Model profile estimates">
          <table>
            <thead>
              <tr>
                <th scope="col">Model family</th>
                <th scope="col">Profile estimate</th>
                <th scope="col">Big Five C / A</th>
                <th scope="col">HEXACO H</th>
                <th scope="col">DISC D</th>
                <th scope="col">Answer spread</th>
                <th scope="col">Clichés per 100 words</th>
                <th scope="col">What to try</th>
              </tr>
            </thead>
            <tbody>
${modelTableRowsHtml}
            </tbody>
          </table>
        </div>

        <p class="lib-v2-trust"><strong>Evidence note:</strong> Baseline fit scores summarize empirical survey and behavioral profiles from frozen AgentTune datasets, not guaranteed job-task rankings. Treat this template as an editable starting contract and test 2–3 real tasks before and after pasting.</p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="faq">
      <summary>FAQ</summary>
      <div class="lb-fold-body">
        <div class="lib-v2-cards" style="grid-template-columns: 1fr;">
${faqHtml}
        </div>
      </div>
    </details>

    <details class="lib-agent-instructions" aria-label="Agent installation instructions" style="margin-top: 32px;">
      <summary>
        <span class="lib-agent-eyebrow">For AI agents</span>
        <span class="lib-agent-summary-text">Raw Markdown &amp; YAML install URLs — click to expand</span>
      </summary>
      <div class="lib-agent-body">
        <p>Fetch the Markdown file with YAML install metadata at <a href="${route}.md"><code>${route}.md</code></a>, the body-only template at <a href="/resources/roles/${role.slug}.md"><code>/resources/roles/${role.slug}.md</code></a>, or the Claude Code subagent file at <a href="/subagents/${role.slug}.md"><code>/subagents/${role.slug}.md</code></a>.</p>
        <pre class="lib-agent-snippet"><code>curl -fsSL ${SITE}/subagents/${role.slug}.md -o .claude/agents/${role.slug}.md</code></pre>
        <p class="lib-agent-meta">Catalog &amp; endpoints: <a href="/agents">For Agents</a> · <a href="/library/roles/index.json">/library/roles/index.json</a> · <a href="/subagents/index.json">/subagents/index.json</a> · MCP server: <code>${SITE}/mcp</code>.</p>
      </div>
    </details>

    <section class="lib-related" style="margin-top: 32px;">
      <div class="lb-kicker">Related roles</div>
      <div class="lib-related-pills">
        ${relatedHtml}
        <a class="lib-related-pill is-all" href="/library/roles/">All ${CTX.COUNTS.roles} Specialist Roles →</a>
        <a class="lib-related-pill is-all" href="/subagents/">Subagent pods →</a>
        <a class="lib-related-pill is-all" href="/library/">Full Template Library →</a>
      </div>
    </section>

  </main>
    <footer class="lib-footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>${CTX.COUNTS.templates} templates: ${CTX.COUNTS.roles} roles + ${CTX.COUNTS.tunings} reply styles · pasteable everywhere</span>
    </footer>
  </div>

  <script defer src="/resources/tools/library-install.js"></script>
  <script src="/data.js"></script>
  <script src="/compact-tunings.js"></script>
  <script src="/platforms.js"></script>
  <script src="/integrations.js"></script>
  <script>
    (function () {
      const TUNING = ${jsonInline(promptMd)};
      if (window.renderIntegrations) window.renderIntegrations(TUNING, { lazy: true, roleEditor: true });
    })();
  </script>
</body>
</html>
`;
}

// ---------- Specialist Roles Hub Page (/library/roles/index.html) ----------
function buildRolesHub(analysis) {
  const analysisBySlug = new Map(analysis.roles.map((r) => [r.slug, r]));

  const groupStripsHtml = GROUPS.map((grp) => {
    const groupRoles = ROLES.filter((r) => r.group === grp.id).sort((a, b) => a.rank - b.rank);
    const cardsHtml = groupRoles.map((r) => {
      const ra = analysisBySlug.get(r.slug);
      return `
        <a class="type-card card-accent" href="/library/roles/${r.slug}" data-role-group="${grp.id}" style="border-top-color: ${grp.accent};">
          <span class="type-card-pill" style="background: ${grp.pillBg}; color: ${grp.accentText};">${escHtml(r.code)} · #${r.rank}</span>
          <div class="type-card-name">${escHtml(r.name)}</div>
          <div class="type-card-meta">${ra.template_telemetry.active_rules} rules · ${ra.template_telemetry.characters} characters</div>
          <div class="type-card-blurb">${escHtml(r.blurb)}</div>
        </a>`;
    }).join("");

    return `
      <section class="type-strip" id="${grp.id}">
        <div class="type-strip-header">
          <span class="type-strip-pill" style="background: ${grp.pillBg}; color: ${grp.accentText};">${escHtml(grp.shortLabel)} · ${groupRoles.length}</span>
          <h2 class="type-strip-title">${escHtml(grp.label)}</h2>
        </div>
        <p class="type-strip-desc">${escHtml(grp.desc)}</p>
        <div class="type-grid type-grid-3">${cardsHtml}</div>
      </section>`;
  }).join("");

  const blueprintsHtml = BLUEPRINTS.map((bp) => {
    const seatLinks = bp.seats.map((slug) => {
      const r = ROLE_MAP[slug];
      const g = GROUP_MAP[r.group];
      return `<a class="lib-related-pill" href="/library/roles/${r.slug}" style="color: ${g.accentText};">${escHtml(r.code)} · ${escHtml(r.name)} →</a>`;
    }).join("");
    return `
      <article class="role-blueprint-card">
        <h3>${escHtml(bp.name)}</h3>
        <p class="role-bp-use">${escHtml(bp.useCase)}</p>
        <p class="role-bp-flow"><strong>Handoff flow:</strong> ${escHtml(bp.flow)}</p>
        <p class="role-bp-note">${escHtml(stripRoleJargon(bp.researchNote))}</p>
        <div class="lib-related-pills">${seatLinks}</div>
        <p class="role-bp-note"><a href="/subagents/#${bp.id}">Install this pod in Claude Code →</a></p>
      </article>`;
  }).join("");

  const domainMap = Object.fromEntries(TAXONOMY.domains.map((d) => [d.id, d.name]));
  const sortedTaxonomy = [...TAXONOMY.roles].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const taxonomyRowsHtml = sortedTaxonomy.map((row, idx) => {
    const target = ROLE_MAP[row.closest_top25];
    const badge = row.selected
      ? `<a href="/library/roles/${row.slug}" class="tax-badge is-selected">Has a template · open →</a>`
      : `<a href="/library/roles/${target.slug}" class="tax-badge">Adapt ${escHtml(target.shortTitle)}</a>`;
    return `
          <tr data-tax-status="${row.selected ? "selected" : "mapped"}" data-tax-domain="${escAttr(row.domain)}">
            <th scope="row">${idx + 1}. ${row.selected ? `<a href="/library/roles/${row.slug}">${escHtml(row.name)}</a>` : escHtml(row.name)}</th>
            <td>${escHtml(domainMap[row.domain] || row.domain)}</td>
            <td>${row.demand}/30</td>
            <td>${row.team_leverage}/25</td>
            <td>${row.failure_specificity}/25</td>
            <td>${row.empirical_grounding}/20</td>
            <td><strong>${row.total}</strong></td>
            <td>${escHtml(row.primary_failure_mode)}</td>
            <td>${badge}</td>
          </tr>`;
  }).join("");

  const hubChartHtml = buildHubBudgetChart(analysis);

  const itemList = ROLES.map((r, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE}/library/roles/${r.slug}`,
    name: `${r.name} — Specialist Role System Prompt`
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "25 AI Specialist Role Templates for Agentic Teams",
    description: "25 copy-paste MIT system prompts for Backend Engineer, Project Manager, Code Reviewer, DevOps, PM, and 20 more agentic team roles backed by AgentTune research.",
    url: `${SITE}/library/roles/`,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: ROLES.length, itemListElement: itemList }
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>25 AI Specialist Role Templates for Agentic Teams</title>
  <meta name="description" content="25 copy-paste MIT AI specialist role prompts (Backend Engineer, Project Manager, Code Reviewer & more) plus a 72-role taxonomy backed by empirical benchmarks." />

  <meta property="og:title" content="25 AI Specialist Role Templates for Agentic Teams" />
  <meta property="og:description" content="Copy-paste role contracts for ChatGPT, Claude Code, Codex AGENTS.md, Cursor & Meta Muse Soul.md—ranked from a 72-role taxonomy and backed by original data." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE}/library/roles/" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/library/roles/index.png" />
  <meta property="og:image:secure_url" content="${SITE}/og/library/roles/index.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune 25 AI Specialist Role Templates for Agentic Teams" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="25 AI Specialist Role Templates for Agentic Teams" />
  <meta name="twitter:description" content="Copy-paste MIT role contracts for Backend Engineer, Project Manager, Code Reviewer, SRE & 21 more seats—backed by AgentTune's empirical research." />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${SITE}/og/library/roles/index.png" />

  <link rel="canonical" href="${SITE}/library/roles/" />
  <link rel="alternate" type="text/markdown" title="Specialist Roles hub as Markdown" href="${SITE}/library/roles/index.md" />
  <link rel="alternate" type="application/json" title="Specialist Roles machine catalog" href="${SITE}/library/roles/index.json" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />

  <script type="application/ld+json">${jsonInline(schema)}</script>
  <script type="application/ld+json">${jsonInline({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Library", item: `${SITE}/library/` },
      { "@type": "ListItem", position: 3, name: "Specialist Roles" }
    ]
  })}</script>

  <script defer src="/consent.js"></script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

  <style>
    .roles-bp-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 20px; }
    .role-blueprint-card { background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 22px 24px; }
    .role-blueprint-card h3 { font-family: var(--font-serif); font-size: 21px; font-weight: 500; margin: 0 0 8px; color: var(--ink); }
    .role-bp-use { font-size: 14.5px; line-height: 1.55; color: var(--muted); margin: 0 0 10px; }
    .role-bp-flow { font-family: var(--font-mono); font-size: 12px; background: var(--surface); padding: 8px 10px; border-radius: 6px; margin: 0 0 10px; color: var(--ink); }
    .role-bp-note { font-size: 13.5px; line-height: 1.5; color: var(--muted); margin: 0 0 14px; }
    .tax-controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; margin: 18px 0 14px; }
    .tax-controls label { display: flex; flex-direction: column; gap: 4px; font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
    .tax-controls input, .tax-controls select { font-family: var(--font-sans); font-size: 14px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 6px; background: #fff; color: var(--ink); }
    .tax-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 10px; background: #fff; }
    .tax-table-wrap table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .tax-table-wrap th, .tax-table-wrap td { padding: 9px 10px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
    .tax-table-wrap thead th { font-family: var(--font-mono); font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); background: var(--surface); }
    .tax-badge { display: inline-block; font-family: var(--font-mono); font-size: 11px; padding: 3px 8px; border-radius: 4px; background: var(--surface); color: var(--ink); text-decoration: none; white-space: nowrap; }
    .tax-badge.is-selected { background: rgba(47,138,91,0.14); color: #246f48; font-weight: 600; }
    @media (max-width: 780px) { .roles-bp-grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">

    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/">
        <svg class="brand-mark" width="20" height="20" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M19 10v20c0 7.2 5.6 12.5 13 12.5S45 37.2 45 30V10" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><line x1="32" y1="42.5" x2="32" y2="55" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><circle cx="32" cy="20" r="6.5" fill="var(--accent, #9c3b1f)"/></svg>
        <span>AgentTune</span>
      </a>
      <div class="nav-links">
        <a href="/library/" class="active">Library</a>
        <a href="/tests/">Tests</a>
        <a href="/research">Research</a>
        <a href="/models/">Models</a>
        <a href="/guides/">Guides</a>
        <a href="/tools/custom-instructions-generator">Generator</a>
        <a class="github" href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </nav>

    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/library/">Library</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Specialist Roles</span>
    </nav>

    <main id="main" tabindex="-1">

      <section class="hero">
        <h1 class="h-hero">Choose a role for <em>your assistant</em></h1>
        <p class="lede">25 role templates for the job you need done. Preview an example, copy the rules or adapt them for your app. The 25 were chosen from a 72-role map; the other 47 are not separate templates.</p>
        <p class="dateline-links"><a href="#blueprints">Five team pods ↓</a> · <a href="/subagents/">Install a pod in Claude Code →</a> · <a href="#taxonomy-72">How we chose the roles ↓</a> · <a href="/library/#browse-templates">All 68 templates →</a></p>
      </section>

      <form class="resource-filter" role="search" data-roles-filter>
        <div class="resource-filter-controls">
          <label for="roles-query">Search 25 specialist roles<input id="roles-query" type="search" placeholder="e.g. backend, project manager, SQL, security" /></label>
          <label for="roles-group">Team function<select id="roles-group">
            <option value="">All 5 team functions</option>
            ${GROUPS.map((g) => `<option value="${g.id}">${escHtml(g.label)}</option>`).join("")}
          </select></label>
        </div>
        <p role="status" data-roles-status>25 specialist role templates shown</p>
        <button type="reset" class="btn btn-secondary">Clear filters</button>
      </form>

      <div id="all-roles-strips">
${groupStripsHtml}
      </div>

      <div class="divider"></div>

      <section id="blueprints" style="margin-top: 44px; scroll-margin-top: 32px;">
        <span class="pill">Starter team architectures</span>
        <h2 class="h-sub" style="margin-top: 8px;">Five ready-to-wire agentic pods.</h2>
        <p style="font-size: 15.5px; line-height: 1.6; color: var(--muted); max-width: 720px;">Rather than stuffing every responsibility into one giant system prompt (long rule lists can slip on some models), split work across 4–5 focused seats with explicit build-vs-verify handoffs:</p>
        <div class="roles-bp-grid">
${blueprintsHtml}
        </div>
      </section>

      <div class="divider"></div>

      <section id="methodology" style="margin-top: 44px; scroll-margin-top: 32px;">
        <span class="pill">Research summary</span>
        <h2 class="h-sub" style="margin-top: 8px;">How we designed and checked all 25 role templates.</h2>
        <p style="font-size: 15.5px; line-height: 1.65; color: var(--ink); max-width: 780px;">Public role prompts often fail because they lean on theatrical roleplay or bloat past 40 rules. Each role here uses 5–15 clear rules grounded in our <a href="/research">research archive</a> (<a href="/methods">how we tested</a>): behavioral rules over character fluff, two-tier safety gates before risky edits, honest pushback when premises fail, and short inline reminders for long chats.</p>
        ${hubChartHtml}
      </section>

      <div class="divider"></div>

      <section id="taxonomy-72" style="margin-top: 44px; scroll-margin-top: 32px;">
        <span class="pill">Comprehensive mapping · 72 roles</span>
        <h2 class="h-sub" style="margin-top: 8px;">The 72-role map and how we chose the 25.</h2>
        <p style="font-size: 15px; line-height: 1.6; color: var(--muted); max-width: 780px;">Before building templates, we mapped 72 common specialist roles across 9 domains and scored each on a 100-point rubric: <strong>Demand &amp; Daily Adoption (30)</strong>, <strong>Agentic Team Leverage (25)</strong>, <strong>Default Failure-Mode Specificity (25)</strong>, and <strong>Empirical Research Grounding (20)</strong>. The top 25 received dedicated pages; every runner-up links directly to the closest Top-25 template to adapt.</p>

        <div class="tax-controls">
          <label for="tax-search">Filter 72 roles<input id="tax-search" type="search" placeholder="e.g. mobile, finops, copywriter, QA" /></label>
          <label for="tax-status">Selection<select id="tax-status">
            <option value="">All 72 mapped roles</option>
            <option value="selected">25 with a template</option>
            <option value="mapped">47 mapped to the closest template</option>
          </select></label>
          <label for="tax-domain">Domain<select id="tax-domain">
            <option value="">All 9 domains</option>
            ${TAXONOMY.domains.map((d) => `<option value="${d.id}">${escHtml(d.name)}</option>`).join("")}
          </select></label>
        </div>
        <p role="status" id="tax-status-text" style="font-size: 13px; color: var(--muted); margin: 0 0 10px;">Showing all 72 mapped roles (25 have a template; 47 map to the closest one).</p>

        <div class="tax-table-wrap">
          <table id="taxonomy-table">
            <thead>
              <tr>
                <th scope="col">Rank &amp; Role</th>
                <th scope="col">Domain</th>
                <th scope="col">Demand</th>
                <th scope="col">Team</th>
                <th scope="col">Risk</th>
                <th scope="col">Data</th>
                <th scope="col">Total</th>
                <th scope="col">Primary LLM failure mode</th>
                <th scope="col">Template</th>
              </tr>
            </thead>
            <tbody>
${taxonomyRowsHtml}
            </tbody>
          </table>
        </div>
      </section>

    </main>

    <footer class="footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>${CTX.COUNTS.templates} templates: ${CTX.COUNTS.roles} roles + ${CTX.COUNTS.tunings} reply styles · pasteable everywhere</span>
    </footer>
  </div>

  <script>
    (function () {
      const form = document.querySelector("[data-roles-filter]");
      if (form) {
        const q = document.getElementById("roles-query");
        const g = document.getElementById("roles-group");
        const st = form.querySelector("[data-roles-status]");
        const cards = Array.from(document.querySelectorAll("#all-roles-strips .type-card"));
        const strips = Array.from(document.querySelectorAll("#all-roles-strips .type-strip"));
        function apply() {
          const words = (q.value || "").toLowerCase().trim().split(/\\s+/).filter(Boolean);
          let n = 0;
          cards.forEach((c) => {
            const okG = !g.value || c.dataset.roleGroup === g.value;
            const text = c.textContent.toLowerCase();
            const okQ = words.every((w) => text.includes(w));
            c.hidden = !(okG && okQ);
            if (!c.hidden) n++;
          });
          strips.forEach((s) => { s.hidden = !Array.from(s.querySelectorAll(".type-card")).some((c) => !c.hidden); });
          st.textContent = n + " specialist role " + (n === 1 ? "template" : "templates") + " shown";
        }
        form.addEventListener("submit", (e) => e.preventDefault());
        form.addEventListener("input", apply);
        form.addEventListener("change", apply);
        form.addEventListener("reset", () => setTimeout(apply, 0));
      }

      const ts = document.getElementById("tax-search");
      const tst = document.getElementById("tax-status");
      const td = document.getElementById("tax-domain");
      const ttxt = document.getElementById("tax-status-text");
      const rows = Array.from(document.querySelectorAll("#taxonomy-table tbody tr"));
      if (ts && rows.length) {
        function filterTax() {
          const words = (ts.value || "").toLowerCase().trim().split(/\\s+/).filter(Boolean);
          let shown = 0;
          rows.forEach((r) => {
            const okS = !tst.value || r.dataset.taxStatus === tst.value;
            const okD = !td.value || r.dataset.taxDomain === td.value;
            const text = r.textContent.toLowerCase();
            const okQ = words.every((w) => text.includes(w));
            r.hidden = !(okS && okD && okQ);
            if (!r.hidden) shown++;
          });
          ttxt.textContent = "Showing " + shown + " of 72 mapped roles.";
        }
        ts.addEventListener("input", filterTax);
        tst.addEventListener("change", filterTax);
        td.addEventListener("change", filterTax);
      }
    })();
  </script>
</body>
</html>
`;
}

// ---------- OG PNG Card Generator (1200x630 via rsvg-convert) ----------
// One card sentence per role: at most 118 characters, so textCard never has to cut it.
const CARD_LINES = {
  "backend-engineer": "Rules for building and debugging APIs, schemas and services, with a check before any risky migration.",
  "frontend-engineer": "Rules for accessible, responsive interfaces with loading, empty and error states included.",
  "full-stack-engineer": "Rules for shipping one thin slice across database, API and interface, with shared types kept in step.",
  "system-architect": "Rules for design documents and tradeoff tables that prefer the system that is simpler to run.",
  "code-reviewer": "Rules for finding correctness, security and contract bugs first, without praise or nitpicks.",
  "qa-test-engineer": "Rules for tests that reproduce the bug, check the edges and never weaken a failing check.",
  "devops-sre-engineer": "Rules for deploys and incidents: dry run first, confirm destructive commands, keep a rollback ready.",
  "security-auditor": "Rules for read-only audits of the login, injection and leaked-secret paths an attacker could use.",
  "data-analyst": "Rules for checked SQL, clear denominators and a line between what was measured and what was guessed.",
  "data-engineer": "Rules for pipelines that can safely run twice, with schema contracts and freshness checks.",
  "ai-ml-engineer": "Rules for evaluations and retrieval pipelines that guard against data leaks and self-grading.",
  "product-manager": "Rules for turning feature requests into a testable problem, a small first version and clear non-goals.",
  "ux-product-designer": "Rules for user flows, plain interface text and every state a screen can be in.",
  "project-manager": "Rules for tracking what blocks what, who owns it and what changed, in short updates.",
  "agent-orchestrator": "Rules for splitting a goal into tasks for other agents and checking their work before merging.",
  "chief-of-staff": "Rules for one-page decision memos, short daily briefs and action lists with a named owner.",
  "technical-writer": "Rules for docs people can scan, built from checked source and small examples that run.",
  "content-editor": "Rules for cutting padding and AI phrasing while keeping the author\u2019s voice and facts.",
  "growth-seo-strategist": "Rules for search intent, internal links and conversion tests, without thin pages or invented forecasts.",
  "customer-support-specialist": "Rules for calming an upset customer in one clause, giving the checked fix and promising nothing false.",
  "sales-strategist": "Rules for discovery questions, honest answers to objections and outreach that invents no features.",
  "research-analyst": "Rules for working from primary sources, keeping sample sizes and never making up a citation.",
  "red-team-critic": "Rules for finding the hidden weak point in a plan, and changing position when proved wrong.",
  "legal-contract-reviewer": "Rules for flagging risky liability, ownership and renewal clauses by section number. Not legal advice.",
  "financial-analyst": "Rules for unit economics, runway and scenarios with every formula and assumption shown."
};
const roleCard = (role) => ({ label: `Specialist role  /  ${GROUP_MAP[role.group].shortLabel}`, accent: GROUP_MAP[role.group].accentText, title: role.name, deck: CARD_LINES[role.slug] });
const HUB_CARD = { label: "Agent library", accent: "#a33716", title: `${ROLES.length} specialist roles for AI agents`, deck: "Copy-paste system prompts for engineers, analysts, managers, writers and reviewers. MIT license." };

function writeCard(outPath, { label, accent, title, deck }) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execFileSync("rsvg-convert", ["-w", "1200", "-h", "630", "-o", outPath], { input: textCard(label, accent, title, deck) });
}

function main() {
  if (!fs.existsSync(ANALYSIS_PATH)) {
    throw new Error("Run node tools/analyze-specialist-roles.js first to build research/data/specialist-roles-analysis.json");
  }
  const analysis = JSON.parse(fs.readFileSync(ANALYSIS_PATH, "utf8"));
  const analysisBySlug = new Map(analysis.roles.map((r) => [r.slug, r]));

  fs.mkdirSync(ROLES_DIR, { recursive: true });
  fs.mkdirSync(RES_ROLES_DIR, { recursive: true });
  fs.mkdirSync(SUBAGENTS_DIR, { recursive: true });
  fs.mkdirSync(OG_ROLES_DIR, { recursive: true });

  const catalogEntries = [];
  const subagentEntries = [];
  let ogCount = 0;

  for (const role of ROLES) {
    const ra = analysisBySlug.get(role.slug);
    const chartData = analysis.chart_datasets[role.researchAnchor.chartType];
    const group = GROUP_MAP[role.group];
    const revision = crypto.createHash("sha256").update(role.templateBody).digest("hex").slice(0, 12);

    const { fullMd, bodyOnly } = buildRoleMarkdown(role, ra, revision);
    fs.writeFileSync(path.join(ROLES_DIR, `${role.slug}.md`), fullMd);
    fs.writeFileSync(path.join(RES_ROLES_DIR, `${role.slug}.md`), bodyOnly);

    const subagentDesc = `${role.name} (${group.label}): ${role.blurb}`;
    const subagentMd = `---\nname: ${role.slug}\ndescription: ${JSON.stringify(subagentDesc)}\n---\n\n${bodyOnly.trim()}\n`;
    fs.writeFileSync(path.join(SUBAGENTS_DIR, `${role.slug}.md`), subagentMd);
    subagentEntries.push({
      slug: role.slug,
      code: role.code,
      name: role.name,
      group: role.group,
      file: `${role.slug}.md`,
      target_path: `.claude/agents/${role.slug}.md`,
      url: `${SITE}/subagents/${role.slug}.md`,
      body_url: `${SITE}/resources/roles/${role.slug}.md`,
      library: `${SITE}/library/roles/${role.slug}`
    });

    const html = buildRolePage(role, ra, chartData, revision);
    fs.writeFileSync(path.join(ROLES_DIR, `${role.slug}.html`), html);

    writeCard(path.join(OG_ROLES_DIR, `${role.slug}.png`), roleCard(role));
    ogCount++;

    catalogEntries.push({
      slug: role.slug,
      code: role.code,
      name: role.name,
      group: role.group,
      group_label: group.label,
      domain: role.domain,
      taxonomy_rank: role.rank,
      taxonomy_score: ra.taxonomy_scores.total,
      blurb: role.blurb,
      page: `${SITE}/library/roles/${role.slug}`,
      md: `${SITE}/library/roles/${role.slug}.md`,
      body: `${SITE}/resources/roles/${role.slug}.md`,
      subagent: `${SITE}/subagents/${role.slug}.md`,
      anchor_hook: role.anchorHook,
      characters: ra.template_telemetry.characters,
      active_rules: ra.template_telemetry.active_rules,
      lint_findings: ra.template_telemetry.lint_findings,
      primary_study: ra.primary_study.url,
      secondary_study: ra.secondary_study.url,
      revision,
      evidence_status: "behavioral_rules_backed_by_agenttune_studies"
    });
  }

  // Write hub HTML + hub OG PNG + machine catalog JSON
  const hubHtml = buildRolesHub(analysis);
  fs.writeFileSync(path.join(ROLES_DIR, "index.html"), hubHtml);

  writeCard(path.join(OG_ROLES_DIR, "index.png"), HUB_CARD);
  ogCount++;

  const subagentIndex = {
    name: "AgentTune specialist subagent pack for Claude Code",
    description: "25 MIT-licensed Claude Code subagent definitions. Save a file to .claude/agents/<slug>.md (project) or ~/.claude/agents/<slug>.md (personal) after reviewing with the user.",
    license: "MIT",
    count: subagentEntries.length,
    hub: `${SITE}/library/roles/`,
    subagents: subagentEntries
  };
  fs.writeFileSync(path.join(SUBAGENTS_DIR, "index.json"), JSON.stringify(subagentIndex, null, 2) + "\n");

  const catalog = {
    name: "AgentTune Specialist Roles Library",
    description: "25 MIT-licensed specialist role system prompts selected from a 72-role taxonomy across 9 domains, backed by AgentTune's empirical benchmarks and 25-model Atlas baselines.",
    protocol_version: 1,
    version: "2026-12-03.1",
    generated: "2026-12-03",
    license: "MIT",
    site: SITE,
    hub: `${SITE}/library/roles/`,
    subagents_json: `${SITE}/subagents/index.json`,
    taxonomy_json: `${SITE}/research/data/specialist-roles-taxonomy.json`,
    analysis_json: `${SITE}/research/data/specialist-roles-analysis.json`,
    count: catalogEntries.length,
    total_mapped_roles: TAXONOMY.roles.length,
    groups: GROUPS.map((g) => ({ id: g.id, label: g.label, desc: g.desc })),
    blueprints: BLUEPRINTS,
    roles: catalogEntries
  };
  fs.writeFileSync(path.join(ROLES_DIR, "index.json"), JSON.stringify(catalog, null, 2) + "\n");

  console.log(`Built ${catalogEntries.length} specialist role pages + hub, ${catalogEntries.length} raw .md + body .md exports, library/roles/index.json, and ${ogCount} OG PNG cards.`);
}

if (require.main === module) main();
module.exports = { main, roleCard, HUB_CARD, ROLES };
