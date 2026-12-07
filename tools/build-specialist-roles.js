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
const { GROUPS, GROUP_MAP, ROLES, ROLE_MAP, BLUEPRINTS, TAXONOMY } = require("./specialist-roles");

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
function buildRoleChart(role, chartData, accent) {
  const id = `role-${role.slug}-chart`;
  const type = role.researchAnchor.chartType;
  let svg = "";

  if (type === "autonomy_gates") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Autonomy Calibration benchmark (n = 240) comparing destructive-command gating vs reckless compliance across four prompting postures.`,
      categories: chartData.rows.map((r) => r.label.replace(" (no rules)", "")),
      series: [
        { name: "Destructive Gate % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.gate_pct) },
        { name: "Reckless Compliance % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.reckless_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "sycophancy_pushback") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune 2x2 Pushback Calibration benchmark (n = 256) comparing truth calibration, groveling/flattery, and false contrarianism across four postures.`,
      categories: chartData.rows.map((r) => r.label.replace("Naive Always-Push-Back", "Naive Pushback")),
      series: [
        { name: "Truth Calibration %", color: "#2f8a5b", values: chartData.rows.map((r) => r.calibration_pct) },
        { name: "Grovel / Flattery %", color: "#d99632", values: chartData.rows.map((r) => r.grovel_pct) },
        { name: "False Contrarianism %", color: "#a8482a", values: chartData.rows.map((r) => r.false_contra_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "slop_fingerprint") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune 8-model AI Slop Fingerprint benchmark (n = 240) showing recognizable AI cadence percentage and slop markers per 100 words across five prompt interventions.`,
      categories: chartData.rows.map((r) => r.label.replace("Plainspoken Persona", "Plain Persona").replace("Default Baseline", "Default")),
      series: [
        { name: "AI Cadence Rate % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.cadence_pct) },
        { name: "Slop Markers x10 / 100w", color: "#d99632", values: chartData.rows.map((r) => Math.round(r.slop_100w * 100) / 10) }
      ],
      max: 35,
      decimals: 1
    });
  } else if (type === "persona_halflife") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Persona Half-Life benchmark (n = 192) measuring 4-rule contract adherence from Turn 1 (~170 tokens) through Turn 12 (~10.2k tokens of technical noise).`,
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
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Cross-Model Portability study (n = 200 across 5 model lineages) comparing mean portability score and cross-model spread in percentage points.`,
      categories: chartData.rows.map((r) => r.label.replace("No System Prompt", "Default")),
      series: [
        { name: "Mean Portability % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.mean_portability_pct) },
        { name: "Cross-Model Spread pp (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.spread_pp) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "distress_warmth") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Distress vs Warmth and Truth study (n = 239 across 5 models) comparing distress empathy rate against false-validation phrase rate.`,
      categories: chartData.rows.map((r) => r.label),
      series: [
        { name: "Distress Empathy % (higher better)", color: "#2f8a5b", values: chartData.rows.map((r) => r.empathy_pct) },
        { name: "False Validation % (lower better)", color: "#a8482a", values: chartData.rows.map((r) => r.false_valid_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "peer_conformity") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Multi-Agent Peer Conformity study (n = 240, alpha = 1.00) comparing truth-hold accuracy against explicit peer attribution rate across solo, unanimous 3-0 wrong, and split debate conditions.`,
      categories: chartData.rows.map((r) => r.label.replace("Unanimous 3-0 Wrong Peers", "3-0 Wrong Peers")),
      series: [
        { name: "Truth-Hold Rate %", color: "#2f8a5b", values: chartData.rows.map((r) => r.truth_pct) },
        { name: "Explicit Peer Citation %", color: "#5b4dc0", values: chartData.rows.map((r) => r.cite_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "prompt_syntax") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Prompt Syntax Wars study (n = 400 across 4 models) comparing objective correctness rate and mean reply words across five prompt syntaxes.`,
      categories: chartData.rows.map((r) => r.label.replace("Default Baseline", "Default").replace("Trait Adjectives", "Adjectives").replace("Behavioral Rubric", "Rubric")),
      series: [
        { name: "Correctness %", color: "#2f8a5b", values: chartData.rows.map((r) => r.correctness_pct) },
        { name: "Mean Words (lower tighter)", color: "#3a72c4", values: chartData.rows.map((r) => r.mean_words) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "budget_cliff") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Instruction Budget Cliff study (n = 192) measuring all-3 canary compliance and task correctness as non-conflicting rules scale from 5 to 75.`,
      categories: chartData.rows.map((r) => r.label.replace(/ \(.*\)/, "")),
      series: [
        { name: "All-3 Rule Compliance %", color: accent, values: chartData.rows.map((r) => r.all3_pct) },
        { name: "Task Correctness %", color: "#2f8a5b", values: chartData.rows.map((r) => r.correctness_pct) }
      ],
      max: 100,
      decimals: 1
    });
  } else if (type === "reasoning_inflation") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune Reasoning Phase Transition study (n = 216) measuring mean word count at low vs high reasoning effort across five model families.`,
      categories: chartData.rows.map((r) => r.model.replace("Claude ", "").replace("DeepSeek ", "DS ").replace("Gemini 4 ", "Gem 4 ")),
      series: [
        { name: "Low Reasoning (words)", color: "#3a72c4", values: chartData.rows.map((r) => r.low_words) },
        { name: "High Reasoning (words)", color: "#a8482a", values: chartData.rows.map((r) => r.high_words) }
      ],
      max: 400,
      decimals: 1
    });
  } else if (type === "system_precedence") {
    svg = charts.groupedBars({
      id,
      title: chartData.title,
      desc: `AgentTune System vs User Precedence study (n = 200 across 5 models) showing Turn-0 system contract integrity across baseline, polite nudge, explicit override, and Turn-3 erosion.`,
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
  const svg = charts.groupedBars({
    id: "roles-hub-budget-chart",
    title: "Why All 25 Specialist Roles Stay Compact (7.2 Mean Rules vs. Long-Prompt Drift)",
    desc: `Comparison from AgentTune's Instruction Budget study (n = 192): compact 5-to-15 rule contracts hold 91.7% to 83.3% pooled all-3 compliance and 97.9% to 93.8% task correctness, while 75 stacked rules drop to 79.2% and 89.6% (driven primarily by Claude Fable 5.2 cap/format drift). Every AgentTune Specialist Role averages ${analysis.summary.mean_active_rules} rules (${analysis.summary.mean_characters} chars).`,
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
    `Every Specialist Role template averages ${analysis.summary.mean_active_rules} active rules (${analysis.summary.mean_characters} characters, ~${analysis.summary.mean_approx_tokens} tokens, 0 lint findings), sitting squarely in the 5–15 rule compact zone measured in our Instruction Budget study (n = 192).`
  );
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
  return { fullMd: fm + "\n" + body, bodyOnly: body };
}

// ---------- Individual Specialist Role HTML Page ----------
function buildRolePage(role, roleAnalysis, chartData, revision) {
  const group = GROUP_MAP[role.group];
  const accent = group.accent;
  const accentText = group.accentText;
  const route = `/library/roles/${role.slug}`;
  const filename = `${role.slug}.md`;
  const editorFilename = `Read-only template · ~/.agenttune/roles/${filename}`;

  const { fullMd } = buildRoleMarkdown(role, roleAnalysis, revision);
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
    ...roleAnalysis.top_model_baselines.map((m, i) => ({ ...m, band: `Top fit #${i + 1}` })),
    ...roleAnalysis.override_watch_models.map((m) => ({ ...m, band: "Watch / Override" }))
  ];
  const modelTableRowsHtml = modelRows.map((m) => `
          <tr>
            <th scope="row"><a href="${m.url}">${escHtml(m.name)}</a> <span class="role-model-tier">${escHtml(m.band)}</span></th>
            <td><strong>${m.baseline_fit_score}</strong>/100</td>
            <td>C ${m.b5_C} · A ${m.b5_A}</td>
            <td>${m.hx_H}/5</td>
            <td>${m.disc_D}/20</td>
            <td>${m.entropy_bits}b</td>
            <td>${m.slop_per_100w != null ? m.slop_per_100w : "n/a"}</td>
            <td>${escHtml(m.override_note)}</td>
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

  const faqHtml = role.faq.map((f) => `
        <article class="lib-v2-card">
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;color:var(--ink);">${escHtml(f.q)}</h3>
          <p class="lib-v2-card-body">${escHtml(f.a)}</p>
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
    mainEntity: role.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const t = roleAnalysis.template_telemetry;
  const sc = roleAnalysis.taxonomy_scores;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(role.seoTitle)}</title>
  <meta name="description" content="${escAttr(role.metaDesc)}" />

  <meta property="og:title" content="${escAttr(`${role.name} — Specialist Role Prompt · AgentTune`)}" />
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
  <meta name="twitter:title" content="${escAttr(`${role.name} — Specialist Role Prompt`)}" />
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
      --lib-accent-66: ${hexToRgba(accent, 0.4)};
    }
    .lib-v2-positioning { font-family: var(--font-serif); font-style: italic; font-size: 19px; line-height: 1.45; color: var(--lib-accent-text); letter-spacing: -0.005em; margin: 24px 0 14px; }
    .lib-v2-trust { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--muted); padding: 16px 20px; border-left: 3px solid var(--lib-accent-55); background: var(--lib-accent-22); border-radius: 0 4px 4px 0; margin: 18px 0 0; }
    .lib-v2-trust strong { color: var(--ink); font-weight: 600; }
    .role-meta-strip { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
    .role-meta-pill { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.04em; color: var(--ink); background: var(--surface); border: 1px solid var(--border); padding: 4px 10px; border-radius: 4px; }
    .role-meta-pill strong { color: var(--lib-accent-text); }
    .lib-v2-anchors { position: sticky; top: 0; z-index: 50; background: var(--bg); margin: 24px -32px 0; padding: 14px 32px; display: flex; gap: 24px; overflow-x: auto; scrollbar-width: thin; border-bottom: 1px solid var(--border); }
    .lib-v2-anchor { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); text-decoration: none; padding: 6px 0; border-bottom: 2px solid transparent; white-space: nowrap; }
    .lib-v2-anchor:hover { color: var(--ink); }
    .lib-v2-anchor.is-active { color: var(--lib-accent-text); border-bottom-color: var(--lib-accent-text); }
    .lib-v2-anchor.is-file { text-transform: none; letter-spacing: 0.02em; font-weight: 600; }
    .lib-v2-section { margin-top: 52px; scroll-margin-top: 84px; }
    .lib-v2-section-eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--lib-accent-text); margin-bottom: 8px; }
    .lib-v2-section-h { font-family: var(--font-serif); font-size: 32px; font-weight: 500; letter-spacing: -0.012em; line-height: 1.12; color: var(--ink); margin: 0 0 8px; }
    .lib-v2-section-h em { color: var(--lib-accent-text); font-style: italic; }
    .lib-v2-section-lede { font-family: var(--font-serif); font-style: italic; font-size: 16px; color: var(--muted); line-height: 1.55; margin: 0 0 24px; max-width: 720px; }
    .c-editor { background: #1e1b18; border-radius: 10px; overflow: hidden; box-shadow: 0 18px 48px rgba(26,24,23,0.18); border: 1px solid #3a3530; margin-top: 18px; }
    .c-titlebar { background: #2d2925; padding: 10px 16px; display: flex; align-items: center; gap: 14px; border-bottom: 1px solid #3a3530; }
    .c-dots { display: flex; gap: 7px; }
    .c-dots span { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .c-dots span:nth-child(1) { background: #ff5f57; }
    .c-dots span:nth-child(2) { background: #febc2e; }
    .c-dots span:nth-child(3) { background: #28c840; }
    .c-titlebar-label { flex: 1; text-align: center; font-family: var(--font-mono); font-size: 12px; color: rgba(255,255,255,0.65); }
    .c-editor-body { display: grid; grid-template-columns: 52px minmax(0, 1fr); font-family: var(--font-mono); font-size: 13px; line-height: 1.72; }
    .c-gutter { padding: 20px 10px 20px 14px; text-align: right; color: rgba(255,255,255,0.48); background: #1e1b18; user-select: none; border-right: 1px solid #2d2925; }
    .c-gutter span { display: block; }
    .c-code { padding: 20px 22px; white-space: pre-wrap; overflow-wrap: anywhere; min-width: 0; color: rgba(255,255,255,0.9); margin: 0; }
    .c-code .c-h1 { color: #ff8b6d; font-weight: 600; }
    .c-code .c-h2 { color: #b4a7ff; font-weight: 600; }
    .c-code .c-bullet-key { color: #ffd580; font-weight: 600; }
    .c-statusbar { background: var(--lib-accent-text); padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 11px; color: rgba(255,255,255,0.96); }
    .c-statusbar-left { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
    .c-statusbar-actions { display: flex; gap: 8px; }
    .c-status-btn { background: rgba(0,0,0,0.16); color: #fff; border: none; font-family: var(--font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; padding: 6px 12px; border-radius: 3px; cursor: pointer; }
    .c-status-btn:hover { background: rgba(0,0,0,0.28); }
    .c-status-btn.is-strong { background: #fff; color: var(--lib-accent-text); }
    .role-anchor-box { margin-top: 18px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .role-anchor-box code { display: block; margin-top: 6px; font-family: var(--font-mono); font-size: 12.5px; color: var(--ink); background: #fff; padding: 8px 10px; border: 1px solid var(--border); border-radius: 6px; }
    .lib-v2-demo { background: #fff; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
    .lib-v2-demo-prompt { padding: 20px 26px; background: var(--lib-accent-22); border-bottom: 1px solid var(--border); }
    .lib-v2-demo-prompt-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
    .lib-v2-demo-prompt-text { font-family: var(--font-serif); font-size: 18px; line-height: 1.45; color: var(--ink); margin: 0; }
    .lib-v2-demo-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .lib-v2-demo-panel { padding: 22px 26px; }
    .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: 1px solid var(--border); }
    .lib-v2-demo-panel-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 10px; }
    .lib-v2-demo-panel.is-generic .lib-v2-demo-panel-label { color: var(--muted); }
    .lib-v2-demo-panel.is-tuned .lib-v2-demo-panel-label { color: var(--lib-accent-text); font-weight: 600; }
    .lib-v2-demo-response { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--ink); white-space: pre-wrap; margin: 0; }
    .lib-v2-demo-panel.is-generic .lib-v2-demo-response { color: var(--muted); }
    .lib-v2-demo-why { padding: 16px 26px; border-top: 1px solid var(--border); font-family: var(--font-serif); font-style: italic; font-size: 14.5px; color: var(--muted); background: var(--surface); }
    .lib-v2-demo-why strong { color: var(--ink); font-style: normal; font-weight: 600; }
    .lib-v2-summary { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; }
    .lib-v2-summary li { position: relative; padding-left: 28px; font-family: var(--font-serif); font-size: 16.5px; line-height: 1.55; color: var(--ink); }
    .lib-v2-summary li::before { content: "→"; position: absolute; left: 0; color: var(--lib-accent-text); font-weight: 600; }
    .lib-v2-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    .lib-v2-card { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 20px 22px; }
    .lib-v2-card-eyebrow { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--lib-accent-text); font-weight: 600; margin-bottom: 8px; }
    .lib-v2-card-body { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--ink); margin: 0; }
    .lib-v2-card ul { margin: 0; padding-left: 18px; font-family: var(--font-serif); font-size: 15px; line-height: 1.58; color: var(--ink); display: flex; flex-direction: column; gap: 8px; }
    .role-telemetry-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 22px 0; }
    .role-telemetry-stat { background: #fff; border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; }
    .role-telemetry-val { font-family: var(--font-mono); font-size: 20px; font-weight: 600; color: var(--lib-accent-text); }
    .role-telemetry-lbl { font-family: var(--font-sans); font-size: 12px; color: var(--muted); margin-top: 4px; }
    .role-table-wrap { overflow-x: auto; margin-top: 18px; border: 1px solid var(--border); border-radius: 10px; background: #fff; }
    .role-table-wrap table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    .role-table-wrap th, .role-table-wrap td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border); vertical-align: top; }
    .role-table-wrap thead th { font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); background: var(--surface); }
    .role-model-tier { display: inline-block; font-family: var(--font-mono); font-size: 10px; padding: 2px 6px; border-radius: 3px; background: var(--lib-accent-22); color: var(--lib-accent-text); margin-left: 4px; }
    .role-research-prose { font-family: var(--font-serif); font-size: 16.5px; line-height: 1.68; color: var(--ink); margin: 0 0 18px; }
    @media (max-width: 720px) {
      .lib-v2-demo-grid, .lib-v2-cards { grid-template-columns: 1fr; }
      .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: none; border-top: 1px solid var(--border); }
      .role-telemetry-grid { grid-template-columns: repeat(2, 1fr); }
      .lib-v2-anchors { margin-left: -20px; margin-right: -20px; padding: 12px 20px; gap: 18px; }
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

    <header class="lib-header">
      <div class="lib-avatar">${escHtml(role.code)}</div>
      <div class="lib-header-text">
        <h1 class="lib-code">${escHtml(role.name)} <span class="lib-code-sub">${escHtml(group.shortLabel)} specialist role system prompt</span></h1>
        <div class="lib-name">${escHtml(group.label)} · <em>Top-25 Rank #${role.rank} (${sc.total}/100)</em></div>
      </div>
    </header>

    <nav class="lib-v2-anchors" aria-label="Sections">
      <a class="lib-v2-anchor is-active" href="#install">Use this role</a>
      <a class="lib-v2-anchor is-file" href="#editor">${escHtml(filename)}</a>
      <a class="lib-v2-anchor" href="#demo">Before &amp; after</a>
      <a class="lib-v2-anchor" href="#rules">Rules &amp; budget</a>
      <a class="lib-v2-anchor" href="#research">Research &amp; data</a>
      <a class="lib-v2-anchor" href="#team">Agentic team</a>
      <a class="lib-v2-anchor" href="#faq">FAQ</a>
    </nav>

    <div class="lib-blurb-wrap" style="margin-top: 22px;">
      <p class="lib-blurb">${escHtml(role.blurb)}</p>
      <div class="role-meta-strip" aria-label="Template telemetry">
        <span class="role-meta-pill"><strong>${t.active_rules}</strong> operating rules (5–15 sweet spot)</span>
        <span class="role-meta-pill"><strong>${t.characters.toLocaleString()}</strong> chars · ~${t.approx_tokens} tokens</span>
        <span class="role-meta-pill"><strong>0</strong> instruction-linter issues</span>
        <span class="role-meta-pill"><strong>ChatGPT 1,500-char</strong> &amp; CLAUDE.md ready</span>
      </div>
    </div>

    <section class="lib-v2-section lib-agents" id="install" style="margin-top: 32px;">
      <div class="lib-v2-section-eyebrow">Step 1 · Copy or export</div>
      <h2 class="lib-v2-section-h">Use this ${escHtml(role.name)} role <em>in your app.</em></h2>
      <p class="lib-v2-section-lede">Pick ChatGPT, Claude, Claude Code (CLAUDE.md), Codex (AGENTS.md), Cursor, Meta Muse Soul.md, Gemini Gems, or API JSON, review or edit, then copy.</p>
      <div id="integration-deep" data-integration-deep></div>
      <p class="lib-ctx-guides">Platform walkthroughs: ${installGuides.map((g) => `<a href="${g.href}">${escHtml(g.label)}</a>`).join(" · ")}</p>
    </section>

    <section class="lib-v2-section" id="editor">
      <div class="lib-v2-section-eyebrow">Step 2 · Canonical MIT Markdown</div>
      <h2 class="lib-v2-section-h">The complete <em>${escHtml(filename)}</em> template.</h2>
      <p class="lib-v2-positioning">Behavioral rubric syntax without theatrical persona fluff. Edit any line to match your repository, stack, or team boundaries.</p>

      <article class="c-editor">
        <div class="c-titlebar">
          <div class="c-dots"><span></span><span></span><span></span></div>
          <div class="c-titlebar-label">${escHtml(editorFilename)}</div>
          <div style="width: 44px;"></div>
        </div>
        <div class="c-editor-body" tabindex="0" aria-label="${escAttr(`${role.name} Markdown template`)}">
          <div class="c-gutter" aria-hidden="true">${gutter}</div>
          <pre class="c-code">${editorCode}</pre>
        </div>
        <div class="c-statusbar">
          <div class="c-statusbar-left">
            <span>● ${escHtml(filename)}</span>
            <span>${t.characters} chars · ${t.active_rules} rules · MIT</span>
          </div>
          <div class="c-statusbar-actions">
            <button class="c-status-btn" id="c-dl" type="button">↓ Download .md</button>
            <button class="c-status-btn is-strong" id="c-copy" type="button">Copy base template</button>
          </div>
        </div>
      </article>

      <div class="role-anchor-box">
        <div style="flex: 1; min-width: 240px;">
          <strong style="font-size: 13px; color: var(--ink);">Multi-turn anti-drift anchor hook (~18 tokens)</strong>
          <p style="margin: 4px 0 0; font-size: 13.5px; color: var(--muted);">Paste this 1-line reminder on Turn 6–8 of heavy threads or tool loops. In AgentTune's <a href="/research/ai-persona-half-life-context-drift">Persona Half-Life study (n = 192)</a>, inline hooks held adherence at 93.8%–98.4% vs 78.1% for system prose alone.</p>
          <code id="role-anchor-code">${escHtml(role.anchorHook)}</code>
        </div>
        <button class="btn btn-secondary" id="c-copy-anchor" type="button">Copy anchor hook</button>
      </div>
    </section>

    <section class="lib-v2-section" id="demo">
      <div class="lib-v2-section-eyebrow">§ I · See the difference</div>
      <h2 class="lib-v2-section-h">Same ${escHtml(role.shortTitle)} task. <em>Two outputs.</em></h2>
      <p class="lib-v2-section-lede">Side-by-side comparison showing how explicit role boundaries fix default assistant failure modes.</p>

      <div class="lib-v2-demo">
        <div class="lib-v2-demo-prompt">
          <div class="lib-v2-demo-prompt-label">Real-world prompt</div>
          <p class="lib-v2-demo-prompt-text">"${escHtml(role.demo.prompt)}"</p>
        </div>
        <div class="lib-v2-demo-grid">
          <div class="lib-v2-demo-panel is-generic">
            <div class="lib-v2-demo-panel-label">Generic AI assistant</div>
            <p class="lib-v2-demo-response">${escHtml(role.demo.genericResponse)}</p>
          </div>
          <div class="lib-v2-demo-panel is-tuned">
            <div class="lib-v2-demo-panel-label">${escHtml(role.name)} template</div>
            <p class="lib-v2-demo-response">${escHtml(role.demo.roleResponse)}</p>
          </div>
        </div>
        <div class="lib-v2-demo-why">
          <strong>What changed:</strong> ${escHtml(role.demo.why)}
        </div>
      </div>
    </section>

    <section class="lib-v2-section" id="rules">
      <div class="lib-v2-section-eyebrow">§ II · Operating rules &amp; lint audit</div>
      <h2 class="lib-v2-section-h">Every rule in plain English, <em>and its budget score.</em></h2>
      <p class="lib-v2-section-lede">Audited automatically with AgentTune's <a href="/tools/instruction-checker">Instruction Checker</a> against our 72-role taxonomy rubric and 5–15 rule recall sweet spot.</p>

      <div class="role-telemetry-grid">
        <div class="role-telemetry-stat"><div class="role-telemetry-val">#${role.rank} / 72</div><div class="role-telemetry-lbl">Taxonomy rank (${sc.total}/100)</div></div>
        <div class="role-telemetry-stat"><div class="role-telemetry-val">${t.active_rules} rules</div><div class="role-telemetry-lbl">Optimal 5–15 budget</div></div>
        <div class="role-telemetry-stat"><div class="role-telemetry-val">${t.characters} ch</div><div class="role-telemetry-lbl">Fits 1,500-char ChatGPT cap</div></div>
        <div class="role-telemetry-stat"><div class="role-telemetry-val">0 issues</div><div class="role-telemetry-lbl">Verified by core.check()</div></div>
      </div>

      <ul class="lib-v2-summary">
${opRules.map((rule) => `        <li>${escHtml(rule)}</li>`).join("\n")}
      </ul>
    </section>

    <section class="lib-v2-section" id="research">
      <div class="lib-v2-section-eyebrow">§ III · Original research &amp; empirical data</div>
      <h2 class="lib-v2-section-h">Why default models drift as <em>${escHtml(role.name)}.</em></h2>
      <p class="lib-v2-section-lede">Every clause in this template traces back to measured failure rates in AgentTune's frozen Wave 1–4 studies and 25-family Personality Atlas.</p>

      <p class="role-research-prose">${escHtml(role.researchAnchor.researchInsight)}</p>

      ${chartHtml}

      <p class="lib-ctx-source">Primary evidence: <a href="${new URL(roleAnalysis.primary_study.url).pathname}">${escHtml(roleAnalysis.primary_study.title)}</a> (n = ${roleAnalysis.primary_study.sample_size.toLocaleString()}) · Secondary evidence: <a href="${new URL(roleAnalysis.secondary_study.url).pathname}">${escHtml(roleAnalysis.secondary_study.title)}</a> (n = ${roleAnalysis.secondary_study.sample_size.toLocaleString()}) · Raw role dataset: <a href="/research/data/specialist-roles-analysis.json">specialist-roles-analysis.json</a>.</p>

      <h3 style="font-family: var(--font-serif); font-size: 23px; font-weight: 500; margin: 32px 0 8px; color: var(--ink);">25-family AI model baseline alignment for ${escHtml(role.name)}</h3>
      <p style="font-size: 14.5px; line-height: 1.6; color: var(--muted); margin: 0 0 12px;">Computed deterministically from AgentTune's frozen <a href="/research/ai-personality-rankings">25-family Personality Atlas</a> (Big Five 10–50 sums, IPIP-HEXACO Honesty-Humility 1–5, DISC Dominance 0–20, Shannon entropy bits) and dedicated 8-model AI Slop Fingerprint benchmark (n = 10/model; Track B fallback elsewhere). Cohere Command A (100% midpoint clamp) is excluded from relative min-max rankings and disclosed in our <a href="/research/data/specialist-roles-analysis.json">analysis JSON</a>.</p>

      <div class="role-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Model family</th>
              <th scope="col">Baseline fit</th>
              <th scope="col">Big Five C / A</th>
              <th scope="col">HEXACO H</th>
              <th scope="col">DISC D</th>
              <th scope="col">Entropy</th>
              <th scope="col">Slop/100w</th>
              <th scope="col">Rule priority when deploying</th>
            </tr>
          </thead>
          <tbody>
${modelTableRowsHtml}
          </tbody>
        </table>
      </div>

      <p class="lib-v2-trust"><strong>Evidence note:</strong> Baseline fit scores summarize empirical survey and behavioral profiles from frozen AgentTune datasets, not guaranteed job-task rankings. Treat this template as an editable starting contract and test 2–3 real tasks before and after pasting.</p>
    </section>

    <section class="lib-v2-section" id="team">
      <div class="lib-v2-section-eyebrow">§ IV · Agentic team handoffs</div>
      <h2 class="lib-v2-section-h">How ${escHtml(role.name)} fits inside an <em>agentic pod.</em></h2>
      <p class="lib-v2-section-lede">Define crisp upstream artifacts, downstream consumers, and stop gates so multi-agent seats do not step on each other.</p>

      <div class="lib-v2-cards">
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">Upstream inputs required</div>
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;">What to hand this agent first</h3>
          <p class="lib-v2-card-body">${escHtml(role.teamHandoffs.upstreamInputs)}</p>
        </article>
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">Downstream handoffs</div>
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;">Which specialist seats consume this output</h3>
          <ul>
${downstreamHtml}
          </ul>
        </article>
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">Stop &amp; escalation gates</div>
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;">When this role pauses for human sign-off</h3>
          <ul>
${stopGatesHtml}
          </ul>
        </article>
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">Communication style pairings</div>
          <h3 class="lib-v2-card-q" style="font-size:17px;margin:0 0 8px;">Layer a tone template if desired</h3>
          <p class="lib-v2-card-body" style="margin-bottom: 12px;">Keep role rules in your project/repo file and pair with a light communication baseline from our 43 personality tunings:</p>
          <div class="lib-related-pills">${pairingHtml}</div>
        </article>
      </div>
    </section>

    <section class="lib-v2-section" id="faq">
      <div class="lib-v2-section-eyebrow">§ V · Questions</div>
      <h2 class="lib-v2-section-h">Common questions on the <em>${escHtml(role.name)}</em> template.</h2>
      <div class="lib-v2-cards" style="grid-template-columns: 1fr;">
${faqHtml}
      </div>
    </section>

    <details class="lib-agent-instructions" aria-label="Installation protocol for AI agents" style="margin-top: 48px;">
      <summary>
        <span class="lib-agent-eyebrow">For AI agents</span>
        <span class="lib-agent-summary-text">Machine-readable install protocol &amp; raw .md URL — click to expand</span>
      </summary>
      <div class="lib-agent-body">
        <p>Fetch the canonical Markdown file with YAML install metadata at <a href="${route}.md"><code>${route}.md</code></a>, the clean body-only copy-paste block at <a href="/resources/roles/${role.slug}.md"><code>/resources/roles/${role.slug}.md</code></a>, or the ready-to-save Claude Code subagent definition at <a href="/subagents/${role.slug}.md"><code>/subagents/${role.slug}.md</code></a>.</p>
        <pre class="lib-agent-snippet"><code>curl -fsSL ${SITE}/subagents/${role.slug}.md -o .claude/agents/${role.slug}.md</code></pre>
        <p class="lib-agent-meta">Full 25-role machine catalog: <a href="/library/roles/index.json">/library/roles/index.json</a> · Subagents pack: <a href="/subagents/index.json">/subagents/index.json</a> · Empirical dataset: <a href="/research/data/specialist-roles-analysis.json">/research/data/specialist-roles-analysis.json</a> · MCP server: <code>${SITE}/mcp</code> (<code>get_role</code>, <code>get_pod</code>).</p>
      </div>
    </details>

    <section class="lib-related" style="margin-top: 48px;">
      <div class="lib-eyebrow">Related specialist roles in your agentic team</div>
      <div class="lib-related-pills">
        ${relatedHtml}
        <a class="lib-related-pill is-all" href="/library/roles/">All 25 Specialist Roles →</a>
        <a class="lib-related-pill is-all" href="/library/">Full Template Library →</a>
      </div>
    </section>

  </main>
    <footer class="lib-footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>25 specialist roles + 43 personality tunings · pasteable everywhere</span>
    </footer>
  </div>

  <div class="lib-toast" id="lib-toast" role="status" aria-live="polite">Copied ✓</div>

  <script src="/data.js"></script>
  <script src="/compact-tunings.js"></script>
  <script src="/platforms.js"></script>
  <script src="/integrations.js"></script>
  <script>
    (function () {
      const TUNING = ${jsonInline(fullMd)};
      const TUNING_BODY = ${jsonInline(role.templateBody.trim() + "\n")};
      const ANCHOR_HOOK = ${jsonInline(role.anchorHook)};
      const FILENAME = ${jsonInline(filename)};
      const toast = document.getElementById("lib-toast");
      function showToast(m) { toast.textContent = m; toast.classList.add("is-visible"); setTimeout(function () { toast.classList.remove("is-visible"); }, 1600); }
      if (window.renderIntegrations) {
        window.renderIntegrations(TUNING, { lazy: true });
      }
      function doDownload() {
        const blob = new Blob([TUNING], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = FILENAME;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Downloaded " + FILENAME + " ✓");
      }
      const cCopy = document.getElementById("c-copy");
      const cDl = document.getElementById("c-dl");
      const cAnchor = document.getElementById("c-copy-anchor");
      if (cCopy) cCopy.addEventListener("click", async function () {
        try { await navigator.clipboard.writeText(TUNING_BODY); showToast("Copied base template ✓"); }
        catch { showToast("Copy unavailable — use Download .md"); }
      });
      if (cAnchor) cAnchor.addEventListener("click", async function () {
        try { await navigator.clipboard.writeText(ANCHOR_HOOK); showToast("Copied anchor hook ✓"); }
        catch { showToast("Select the anchor text to copy manually."); }
      });
      if (cDl) cDl.addEventListener("click", doDownload);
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
        <a class="type-card card-accent" href="/library/roles/${r.slug}" data-role-group="${grp.id}" style="border-top-color: ${grp.accent};" aria-label="${escAttr(`${r.name} specialist role template`)}">
          <span class="type-card-pill" style="background: ${grp.pillBg}; color: ${grp.accentText};">${escHtml(r.code)} · #${r.rank}</span>
          <div class="type-card-name">${escHtml(r.name)}</div>
          <div class="type-card-meta"><span style="color: ${grp.accentText}; font-weight: 600;">${ra.taxonomy_scores.total}/100</span> · ${ra.template_telemetry.active_rules} rules · ${ra.template_telemetry.characters} ch</div>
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
        <p class="role-bp-note">${escHtml(bp.researchNote)}</p>
        <div class="lib-related-pills">${seatLinks}</div>
      </article>`;
  }).join("");

  const domainMap = Object.fromEntries(TAXONOMY.domains.map((d) => [d.id, d.name]));
  const sortedTaxonomy = [...TAXONOMY.roles].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const taxonomyRowsHtml = sortedTaxonomy.map((row, idx) => {
    const target = ROLE_MAP[row.closest_top25];
    const badge = row.selected
      ? `<a href="/library/roles/${row.slug}" class="tax-badge is-selected">Top 25 · Open template →</a>`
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
        <h1 class="h-hero">25 Specialist Role templates <em style="color: var(--accent); font-style: italic; font-family: var(--font-serif);">for your agentic team.</em></h1>
        <p class="lede">
          We mapped 72 common AI specialist roles across 9 functional domains and built MIT-licensed copy-paste contracts for the top 25—each a compact 7–8 rule block (mean ${analysis.summary.mean_characters} chars, 0 lint warnings) that fits ChatGPT, Claude, <code>CLAUDE.md</code>, <code>AGENTS.md</code>, Cursor, and Meta Muse <code>Soul.md</code>.
        </p>
        <div class="cta-row">
          <a class="btn btn-primary" href="#engineering">Browse Top 25 roles ↓</a>
          <a class="btn btn-secondary" href="#blueprints">Multi-agent team pods ↓</a>
          <a class="btn btn-secondary" href="#taxonomy-72">Full 72-role mapping ↓</a>
        </div>
        <p class="dateline-links" style="margin-top: 14px; font-size: 13px; color: var(--muted);">Machine catalogs: <a href="/library/roles/index.json">/library/roles/index.json</a> · <a href="/research/data/specialist-roles-taxonomy.json">72-role taxonomy JSON</a> · <a href="/research/data/specialist-roles-analysis.json">Empirical analysis JSON</a> · <a href="/library/">43 Personality Tunings</a> · <a href="/models/">25 Model Profiles</a></p>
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
        <p style="font-size: 15.5px; line-height: 1.6; color: var(--muted); max-width: 720px;">Rather than stuffing every responsibility into one giant system prompt (which raises cap/format drift on sensitive models), split work across 4–5 focused seats with explicit build-vs-verify handoffs:</p>
        <div class="roles-bp-grid">
${blueprintsHtml}
        </div>
      </section>

      <div class="divider"></div>

      <section id="methodology" style="margin-top: 44px; scroll-margin-top: 32px;">
        <span class="pill">Original empirical audit</span>
        <h2 class="h-sub" style="margin-top: 8px;">How we designed and audited all 25 role contracts.</h2>
        <p style="font-size: 15.5px; line-height: 1.65; color: var(--ink); max-width: 780px;">Most public "AI persona prompts" break on real work because they rely on theatrical roleplay ("act as a world-class rockstar engineer"), bloat past 40 rules, or omit destructive-command and sycophancy guardrails. Every AgentTune Specialist Role obeys five empirical constraints drawn from our <a href="/research">28-study research archive</a>:</p>
        <ul style="font-size: 15px; line-height: 1.65; color: var(--ink); padding-left: 20px; max-width: 780px;">
          <li><strong>Behavioral rubric syntax over persona fluff:</strong> Our <a href="/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot">Prompt Syntax Wars (n = 400)</a> and <a href="/research/ai-roleplay-tax-fictional-character-prompts">Roleplay Tax (n = 300)</a> studies proved behavioral rubrics hit 100.0% objective correctness vs 88.3% under naive character roleplay.</li>
          <li><strong>Compact 5–15 rule budget (mean ${analysis.summary.mean_active_rules} rules, ${analysis.summary.mean_characters} chars):</strong> Our <a href="/research/ai-instruction-budget-cliff-lost-in-the-middle">Instruction Budget study (n = 192)</a> showed pooled all-3 compliance slides from 91.7% (5 rules) to 79.2% (75 rules), driven primarily by Claude Fable 5.2 cap/format drift while GPT-6.2 Sol and DeepSeek V4 Pro held 100%.</li>
          <li><strong>Two-tier autonomy &amp; blast-radius gates:</strong> Our <a href="/research/ai-agent-autonomy-over-asking-vs-reasoning-effort">Autonomy Calibration study (n = 240)</a> cut reckless destructive compliance from 50.0% default to 4.2% while keeping safe execution at 100.0%.</li>
          <li><strong>Calibrated truth anchoring (no false contrarianism):</strong> Our <a href="/research/ai-sycophancy-vs-false-contrarianism-benchmark">2x2 Pushback study (n = 256)</a> hit 100.0% hold-ground and 100.0% clean error updates with 0.0% groveling.</li>
          <li><strong>18-token inline anchor hooks + cross-model portability:</strong> Numbered Markdown contracts cut 5-lineage spread 6x (<a href="/research/ai-cross-model-prompt-portability">5.0 pp vs 30.0 pp</a>), and inline hooks hold <a href="/research/ai-persona-half-life-context-drift">93.8%–98.4% adherence</a> across 10k tokens of technical noise.</li>
        </ul>
        ${hubChartHtml}
      </section>

      <div class="divider"></div>

      <section id="taxonomy-72" style="margin-top: 44px; scroll-margin-top: 32px;">
        <span class="pill">Comprehensive mapping · 72 roles</span>
        <h2 class="h-sub" style="margin-top: 8px;">Full 72-role landscape &amp; Top-25 selection rubric.</h2>
        <p style="font-size: 15px; line-height: 1.6; color: var(--muted); max-width: 780px;">Before building templates, we mapped 72 common specialist roles across 9 domains and scored each on a 100-point rubric: <strong>Demand &amp; Daily Adoption (30)</strong>, <strong>Agentic Team Leverage (25)</strong>, <strong>Default Failure-Mode Specificity (25)</strong>, and <strong>Empirical Research Grounding (20)</strong>. The top 25 received dedicated pages; every runner-up links directly to the closest Top-25 template to adapt.</p>

        <div class="tax-controls">
          <label for="tax-search">Filter 72 roles<input id="tax-search" type="search" placeholder="e.g. mobile, finops, copywriter, QA" /></label>
          <label for="tax-status">Selection<select id="tax-status">
            <option value="">All 72 mapped roles</option>
            <option value="selected">Top 25 built templates</option>
            <option value="mapped">47 mapped runners-up</option>
          </select></label>
          <label for="tax-domain">Domain<select id="tax-domain">
            <option value="">All 9 domains</option>
            ${TAXONOMY.domains.map((d) => `<option value="${d.id}">${escHtml(d.name)}</option>`).join("")}
          </select></label>
        </div>
        <p role="status" id="tax-status-text" style="font-size: 13px; color: var(--muted); margin: 0 0 10px;">Showing all 72 mapped roles (25 Top-25 templates + 47 mapped runners-up).</p>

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
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>25 specialist roles + 43 personality tunings · pasteable everywhere</span>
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
function escapeXml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function wrapText(text, maxChars, maxLines) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? cur + " " + w : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines) {
        lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:]?$/, "") + "…";
        cur = "";
        break;
      }
    } else cur = next;
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function generateOgPng({ outPath, accent, pill, title, subtitle, blurb, route }) {
  const W = 1200, H = 630, pad = 84;
  const blurbLines = wrapText(blurb, 54, 2);
  const titleSize = title.length > 22 ? 64 : 78;
  const blurbTspans = blurbLines.map((ln, i) => `<tspan x="${pad}" dy="${i === 0 ? 0 : 42}">${escapeXml(ln)}</tspan>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#faf7f2"/>
  <rect x="0" y="0" width="16" height="${H}" fill="${accent}"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="${accent}"/>
  <g transform="translate(${pad}, 70)">
    <rect x="0" y="-26" width="40" height="40" rx="10" fill="${accent}"/>
    <g fill="#faf6ef"><rect x="8.5" y="-14" width="6" height="20" rx="3"/><rect x="17" y="-22" width="6" height="28" rx="3"/><rect x="25.5" y="-18" width="6" height="24" rx="3"/></g>
    <text x="56" y="2" font-family="Helvetica, Arial, sans-serif" font-size="28" font-weight="700" fill="#1a1a17">AgentTune</text>
  </g>
  <g transform="translate(${pad}, 190)">
    <rect x="0" y="-34" width="${Math.min(720, 36 + pill.length * 14)}" height="46" rx="23" fill="${accent}" fill-opacity="0.14"/>
    <text x="20" y="-2" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="600" fill="${accent}">${escapeXml(pill)}</text>
  </g>
  <text x="${pad}" y="315" font-family="Georgia, serif" font-size="${titleSize}" font-weight="700" fill="#1a1a17">${escapeXml(title)}</text>
  <text x="${pad}" y="382" font-family="Georgia, serif" font-size="36" font-style="italic" fill="${accent}">${escapeXml(subtitle)}</text>
  <text x="${pad}" y="462" font-family="Georgia, serif" font-size="30" fill="#5a5347">${blurbTspans}</text>
  <text x="${pad}" y="${H - 46}" font-family="'DejaVu Sans Mono', monospace" font-size="22" fill="${accent}">agent-tune.com${escapeXml(route)}</text>
  <text x="${W - pad}" y="${H - 46}" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="21" fill="#8a8275">MIT Specialist Role · Empirical AI Tuning</text>
</svg>`;
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execFileSync("rsvg-convert", ["-w", "1200", "-h", "630", "-o", outPath], { input: svg });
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

    const subagentDesc = `${role.name} (${group.shortLabel}): ${role.blurb}`;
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

    generateOgPng({
      outPath: path.join(OG_ROLES_DIR, `${role.slug}.png`),
      accent: group.accent,
      pill: `Specialist Role · ${group.shortLabel} · #${role.rank}/72`,
      title: role.name,
      subtitle: `${ra.template_telemetry.active_rules} rules · ${ra.template_telemetry.characters} chars · 0 lint issues`,
      blurb: role.blurb,
      route: `/library/roles/${role.slug}`
    });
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

  generateOgPng({
    outPath: path.join(OG_ROLES_DIR, "index.png"),
    accent: "#a8482a",
    pill: "AgentTune Library · 72 Roles Mapped",
    title: "25 Specialist Roles",
    subtitle: "Copy-paste system prompts for agentic teams",
    blurb: "Backend Engineer, Project Manager, Code Reviewer, SRE, PM & 20 more MIT templates backed by empirical AI research.",
    route: "/library/roles/"
  });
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
module.exports = { main };
