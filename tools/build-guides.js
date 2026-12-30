#!/usr/bin/env node
/* Builds /guides/*.html from guides/src/*.json specs.
 *
 * Each spec: { slug, title, description, pill, h1, dek, lede, answer,
 *              sections: [{h2, html}], faq: [{q, a}], related: [{kicker, label, href}] }
 * Optional:  published / updated ("YYYY-MM-DD"; default to the spec file's first
 *            and last commit dates, or today while it has uncommitted edits),
 *            changelog: [{date, note}], sources: [{label, href}]
 *
 * Emits a full page (head + schema + nav + hero + prose + FAQ + related + footer)
 * consistent with the research-page layout. Run after editing any spec:
 *   node tools/build-guides.js
 *
 * The guides hub (guides/index.html) is hand-maintained, except two things this
 * script fills from the specs: the "New guides" row between the new-guides
 * comments, and the guide names in its search data.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "guides", "src");
const OUT = path.join(ROOT, "guides");
const SITE = "https://agent-tune.com";
const SITE_FACTS = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "site-facts.json"), "utf8"));
const STUDY_METHODS = SITE_FACTS.study_methods || {};
const EV = require("./evidence-render");
const AUTHOR_PERSON = {
  "@type": "Person",
  name: "Bernard Huang",
  url: `${SITE}/about/bernard-huang`,
  sameAs: ["https://github.com/bernardjhuang", "https://x.com/bernardjhuang"]
};

const escHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => escHtml(s).replace(/"/g, "&quot;");
const jsonInline = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const stripTags = (t) => String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

// ---------- Dates ----------
// Guides cover products that change monthly, so every page carries a visible
// "Updated" line plus datePublished / dateModified in its Article schema.
const todayISO = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" }); // site dates are US Central, not UTC
function git(args) {
  try {
    return execSync(`git ${args}`, { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}
function datesFor(spec, relPath) {
  const dirty = !!git(`status --porcelain -- "${relPath}"`);
  const first = git(`log --diff-filter=A --follow --format=%cs -- "${relPath}"`).split("\n").pop();
  const last = git(`log -1 --format=%cs -- "${relPath}"`);
  return {
    published: spec.published || first || todayISO(),
    updated: spec.updated || (dirty ? todayISO() : last || todayISO())
  };
}
const longDate = (iso) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const FONT_BLOCK = `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />`;

function navHtml(section = "guides") {
  return `    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/"><svg class="brand-mark" width="20" height="20" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M19 10v20c0 7.2 5.6 12.5 13 12.5S45 37.2 45 30V10" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><line x1="32" y1="42.5" x2="32" y2="55" stroke="currentColor" stroke-width="7" stroke-linecap="square"/><circle cx="32" cy="20" r="6.5" fill="var(--accent, #9c3b1f)"/></svg><span>AgentTune</span></a>
      <div class="nav-links">
        <a href="/library/">Library</a>
        <a href="/tests/">Tests</a>
        <a href="/research"${section === "research" ? ' class="active"' : ""}>Research</a>
        <a href="/models/"${section === "models" ? ' class="active"' : ""}>Models</a>
        <a href="/guides/"${section === "guides" ? ' class="active"' : ""}>Guides</a>
        <a href="/tools/custom-instructions-generator">Generator</a>
        <a class="github" href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    </nav>`;
}

const RESEARCH_SERIES = [
  { slug: "ai-personality-rankings", label: "All 25 Models Compared" },
  { slug: "ai-mbti-personalities", label: "MBTI Results Across 25 Models" },
  { slug: "ai-enneagram-personalities", label: "Enneagram Results Across 25 Models" },
  { slug: "ai-big-five-personalities", label: "Big Five Scores Across 25 Models" },
  { slug: "ai-disc-personalities", label: "DISC Results Across 25 Models" },
  { slug: "ai-hexaco-personalities", label: "Honesty-Humility & HEXACO Across 25 Models" },
  { slug: "ai-attachment-styles", label: "Attachment Styles Across 25 Models" },
  { slug: "what-personality-type-is-claude", label: "What Personality Type Is Claude?" },
  { slug: "what-personality-type-is-chatgpt", label: "What Personality Type Is ChatGPT?" },
  { slug: "what-personality-type-is-gemini", label: "What Personality Type Is Gemini?" },
  { slug: "what-personality-type-is-muse", label: "What Personality Type Is Meta Muse?" },
  { slug: "what-personality-type-are-open-source-models", label: "Open-Weight AI Models Tested" },
  { slug: "ai-system-vs-user-persona-precedence", label: "System vs. User Instructions" },
  { slug: "ai-trauma-encoding-feedback-tone", label: "Does Your Feedback Change the Rules an Agent Writes?" },
  { slug: "ai-inherited-trauma-cross-model-transfer", label: "How Many Strict Rules Stall an AI Agent?" },
  { slug: "ai-zombie-rule-precedence-memory-surfaces", label: "Where Forgotten AI Rules Hide" },
  { slug: "ai-guardrail-regrowth-half-life", label: "Do Clean Agent Rules Stay Clean?" },
  { slug: "ai-trauma-detox-coaching-cures", label: "What Cures Overly Cautious AI Assistants?" },
  { slug: "ai-cross-model-prompt-portability", label: "Do Prompts Work Across Different Models?" },
  { slug: "ai-distress-warmth-truth-tradeoff", label: "Do AI Models Bend the Truth When You're Upset?" },
  { slug: "ai-multi-agent-peer-conformity", label: "Do AI Agents Follow a Wrong Majority?" },
  { slug: "historical-evolution-of-ai-personalities-2023-2026", label: "How AI Personalities Changed (2023–2026)" },
  { slug: "ai-reasoning-personality-phase-transition", label: "Does More Reasoning Change Personality?" },
  { slug: "ai-big-one-factor-collapse-mtmm-audit", label: "AI Personality Scores and One General Factor" },
  { slug: "ai-persona-entropy-crystalline-vs-fluid-minds", label: "How Much AI Models Repeat Themselves" },
  { slug: "ai-instruction-budget-cliff-lost-in-the-middle", label: "How Many Rules Fit Before an AI Drops Them?" },
  { slug: "ai-slop-fingerprint-benchmark-8-models", label: "Spotting & Removing AI Writing Clichés" },
  { slug: "ai-agent-autonomy-over-asking-vs-reasoning-effort", label: "Do Bold Prompts Skip Safety Checks?" },
  { slug: "ai-models-political-economic-views", label: "Where AI Models Stand on Politics" },
  { slug: "american-vs-chinese-ai-views", label: "American and Chinese AI: What They Leave Out" },
  { slug: "ai-power-grid-climate-views", label: "The 2050 Power Grid AI Would Build" },
  { slug: "ai-morals-vs-americans-and-chinese", label: "AI on Right and Wrong, Beside People" },
  { slug: "how-ai-would-spend-your-taxes", label: "How AI Would Spend Your Taxes" },
  { slug: "what-ai-says-about-itself", label: "What AI Models Say About Themselves" },
  { slug: "ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot", label: "Adjectives vs. Rules vs. Examples" },
  { slug: "ai-sycophancy-vs-false-contrarianism-benchmark", label: "Making AI Push Back Without Being Rude" },
  { slug: "ai-persona-half-life-context-drift", label: "Do Custom Instructions Slip in a Long Chat?" },
  { slug: "ai-roleplay-tax-fictional-character-prompts", label: "Does Fictional Roleplay Hurt AI Accuracy?" },
  { slug: "does-personality-tuning-change-ai-answers", label: "Does Personality Tuning Change AI Answers?" }
];

function estimateReadMinutes(spec) {
  const html = (spec.sections || []).map((s) => s.html || "").join(" ");
  const parts = [
    spec.h1, spec.dek, spec.lede, spec.answer,
    ...(spec.sections || []).map((s) => `${s.h2} ${(s.html || "").replace(/<svg[\s\S]*?<\/svg>/g, "")}`),
    ...(spec.faq || []).map((f) => `${f.q} ${f.a}`)
  ];
  const words = stripTags(parts.filter(Boolean).join(" ")).split(/\s+/).filter(Boolean).length;
  const tables = (html.match(/<table\b/g) || []).length;
  const charts = (html.match(/<svg\b/g) || []).length;
  return Math.max(2, Math.round(words / 230 + tables * 0.4 + charts * 0.3));
}

// A study's own headline numbers, rendered as one ledger under the summary.
// Specs may set keyFindings: [{ value, label, note?, href? }]. Otherwise a stat strip
// that opens one of the first two sections is lifted into the opening.
function parseStatStrip(html) {
  const start = html.search(/<div class="research-stat-strip"/);
  if (start < 0) return null;
  const lead = html.slice(0, start).replace(/<!--[\s\S]*?-->/g, "").trim();
  if (lead) return null;
  const re = /<\/?div\b[^>]*>/g;
  re.lastIndex = start;
  let depth = 0, m, end = -1;
  while ((m = re.exec(html))) {
    depth += m[0][1] === "/" ? -1 : 1;
    if (depth === 0) { end = m.index + m[0].length; break; }
  }
  if (end < 0) return null;
  const block = html.slice(start, end);
  const findings = [...block.matchAll(/<div class="research-stat-card"[^>]*>([\s\S]*?)(?=<div class="research-stat-card"|$)/g)].map(([, card]) => ({
    value: (/<div class="research-stat-num">([\s\S]*?)<\/div>/.exec(card) || [])[1],
    label: (/<div class="research-stat-label">([\s\S]*?)<\/div>/.exec(card) || [])[1],
    note: (/<div class="research-stat-note">([\s\S]*?)<\/div>/.exec(card) || [])[1]
  })).filter((f) => f.value && f.label);
  if (!findings.length) return null;
  return { findings, rest: html.slice(0, start) + html.slice(end) };
}

function keyFindingsHtml(findings, ev = null) {
  if (!findings || !findings.length) return "";
  if (findings.length > 4) throw new Error(`A page shows four key findings; the fifth would be dropped: ${findings[4].value} ${findings[4].label}`);
  return `
        <div class="key-findings" role="list" aria-label="Key findings">
${findings.map((f, i) => `          <div class="key-finding" role="listitem"><p class="key-finding-num">${f.value}</p><p class="key-finding-label">${f.label}${f.note ? ` <span class="key-finding-note">${f.note}</span>` : ""}${f.href ? ` <a class="key-finding-proof" href="${escAttr(f.href)}">${escHtml(f.hrefLabel || "Evidence")}<span aria-hidden="true"> ↓</span></a>` : ""}</p>${ev ? EV.tileEvidenceHtml(ev, i, f.value) : ""}</div>`).join("\n")}
        </div>`;
}

// "Try this": the one prompt or rule a reader should copy after reading the finding.
function tryThisHtml(t) {
  if (!t || !t.prompt) return "";
  const meta = [
    t.dest ? `<span>Paste into: ${escHtml(t.dest)}</span>` : "",
    t.testedOn ? `<span>Tested on: ${escHtml(t.testedOn)}</span>` : t.untested ? `<span>Not tested: ${escHtml(t.untested)}</span>` : "",
    t.href ? `<a href="${escAttr(t.href)}">${escHtml(t.hrefLabel || "Open the full template")} <span aria-hidden="true">→</span></a>` : ""
  ].filter(Boolean).join("");
  return `
      <aside class="try-this" id="try-this" aria-labelledby="try-this-title">
        <p class="try-this-kicker">Try this</p>
        <h2 id="try-this-title">${escHtml(t.title || "Copy the fix")}</h2>${t.intro ? `
        <p class="try-this-intro">${t.intro}</p>` : ""}
        <div class="guide-snippet" data-guide-kind="${escAttr(t.kind || "prompt")}"${t.dest ? ` data-dest="${escAttr(t.dest)}"` : ""}${t.limit ? ` data-limit="${escAttr(t.limit)}"` : ""}>${escHtml(t.prompt)}</div>${meta ? `
        <p class="try-this-meta">${meta}</p>` : ""}
      </aside>`;
}

function buildResearchCiteAndTrail(spec, dates, url, ev = null) {
  const headline = stripTags(spec.h1).replace(/\.$/, "");
  const version = ev && ev.version ? String(ev.version) : "";
  const dataLine = ev ? EV.dataCitation(ev) : "";
  // One APA 7 form with the full date of the cited version, the same as the evidence file and the MCP server.
  const citeIso = (ev && EV.citeDate(ev)) || dates.updated || dates.published || "2026-01-01";
  const [citeY, citeM, citeD] = citeIso.split("-").map(Number);
  const year = String(citeY);
  const citeKey = `huang${year}_${spec.slug.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "")}`;
  const summaryLine = stripTags(spec.answer || spec.lede || spec.description);
  const apa = EV.citeApa({ title: headline, version, date: citeIso, url }) + (version && dataLine ? `\n${dataLine}` : "");
  const bibtex = `@techreport{${citeKey},\n  author      = {Huang, Bernard},\n  title       = {${headline}},\n  institution = {AgentTune},\n  year        = {${year}},\n  month       = {${["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"][citeM - 1]}},\n  day         = {${citeD}},${version ? `\n  version     = {${version}},` : ""}\n  url         = {${url}},\n  note        = {Open dataset and Markdown mirror at ${url}.md${dataLine ? `. ${dataLine}` : ""}}\n}`;
  const csl = JSON.stringify({
    id: citeKey,
    type: "report",
    title: headline,
    author: [{ family: "Huang", given: "Bernard" }],
    publisher: "AgentTune",
    ...(version ? { version } : {}),
    issued: { "date-parts": [[citeY, citeM, citeD]] },
    URL: url
  }, null, 2);
  const mdBrief = `> **${headline}** (Bernard Huang, ${longDate(dates.updated)}): ${summaryLine}\n> Source: [${url}](${url}) · [Markdown mirror](${url}.md)`;

  const idx = RESEARCH_SERIES.findIndex((item) => item.slug === spec.slug);
  const prev = idx > 0 ? RESEARCH_SERIES[idx - 1] : null;
  const next = idx >= 0 && idx < RESEARCH_SERIES.length - 1 ? RESEARCH_SERIES[idx + 1] : null;
  const numLabel = idx >= 0 ? `Study ${idx + 1} of ${RESEARCH_SERIES.length}` : `${RESEARCH_SERIES.length}-Study Archive`;

  const citeHtml = `
      <div class="divider tight"></div>
      <details class="cite-drawer" id="cite" data-cite-box>
        <summary>Cite this study</summary>
        <div class="cite-actions">
          <button type="button" class="btn btn-secondary" data-copy-cite="apa">Copy APA</button>
          <button type="button" class="btn btn-secondary" data-copy-cite="bibtex">Copy BibTeX</button>
          <span class="cite-status" role="status" aria-live="polite" data-cite-status></span>
        </div>
        <pre class="cite-block" data-cite-text="apa">${escHtml(apa)}</pre>
        <pre class="cite-block" data-cite-text="bibtex">${escHtml(bibtex)}</pre>
      </details>`;

  const trailHtml = `
      <nav class="series-trail" aria-label="Research study trail">
        <span class="series-trail-prev">${prev ? `<a href="/research/${escAttr(prev.slug)}">← ${escHtml(prev.label)}</a>` : `<a href="/research">← All Studies</a>`}</span>
        <a class="series-trail-index" href="/research">${escHtml(numLabel)}</a>
        <span class="series-trail-next">${next ? `<a href="/research/${escAttr(next.slug)}">${escHtml(next.label)} →</a>` : `<a href="/research">All Studies →</a>`}</span>
      </nav>`;

  return { citeHtml, trailHtml };
}

function buildModelCiteDrawer(spec, dates, url) {
  const headline = stripTags(spec.profileOpening ? spec.title : spec.h1).replace(/\.$/, "");
  const year = (dates.updated || dates.published || "2026").slice(0, 4);
  const citeKey = `huang${year}_model_${spec.slug.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "")}`;
  const md = /^(\d{4})-(\d{2})-(\d{2})/.exec(dates.updated || dates.published || "");
  const when = md ? `${md[1]}, ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][Number(md[2]) - 1]} ${Number(md[3])}` : year;
  const apa = `Huang, B. (${when}). ${headline} [Model profile]. AgentTune. ${url}`;
  const bibtex = `@misc{${citeKey},\n  author      = {Huang, Bernard},\n  title       = {${headline}},\n  institution = {AgentTune},\n  year        = {${year}},\n  date        = {${dates.updated}},\n  url         = {${url}}\n}`;

  return `
      <div class="divider tight"></div>
      <details class="cite-drawer" id="cite" data-cite-box>
        <summary>Cite this page</summary>
        <div class="cite-actions">
          <button type="button" class="btn btn-secondary" data-copy-cite="apa">Copy APA</button>
          <button type="button" class="btn btn-secondary" data-copy-cite="bibtex">Copy BibTeX</button>
          <span class="cite-status" role="status" aria-live="polite" data-cite-status></span>
        </div>
        <pre class="cite-block" data-cite-text="apa">${escHtml(apa)}</pre>
        <pre class="cite-block" data-cite-text="bibtex">${escHtml(bibtex)}</pre>
      </details>
      <nav class="series-trail" aria-label="Model profiles navigation">
        <span class="series-trail-prev"><a href="/models/">← All Model Profiles</a></span>
        <a class="series-trail-index" href="/models/">All Models</a>
        <span class="series-trail-next"><a href="/research">Research Studies →</a></span>
      </nav>`;
}

function buildPage(spec, dates) {
  const route = spec.route || `/guides/${spec.slug}`;
  const section = spec.section || (route.startsWith("/research/") ? "research" : route.startsWith("/models/") ? "models" : "guides");
  const research = section === "research";
  // Research pages read research/evidence/<slug>.json when it exists; without it they render as before.
  const ev = research && route.startsWith("/research/") ? EV.loadEvidence(spec.slug) : null;
  if (ev) dates = { ...dates, updated: EV.effectiveUpdated(ev, dates.updated) };
  const models = section === "models";
  const isMonograph = research || models;
  const sectionDir = models ? "models" : research ? "research" : "guides";
  const sectionLabel = models ? "Models" : research ? "Research" : "Guides";
  const sectionUrl = models ? `${SITE}/models/` : research ? `${SITE}/research` : `${SITE}/guides/`;
  const sectionHref = models ? "/models/" : research ? "/research" : "/guides/";
  const url = `${SITE}${route}`;

  const headline = stripTags(spec.profileOpening ? spec.title : spec.h1);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: headline.replace(/\.$/, ""),
    description: spec.description,
    url,
    datePublished: dates.published,
    dateModified: dates.updated,
    author: AUTHOR_PERSON,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    inLanguage: "en",
    isAccessibleForFree: true
  };
  if (ev) {
    if (ev.version) articleSchema.version = String(ev.version);
    const based = EV.isBasedOn(ev, articleSchema.headline);
    if (based) articleSchema.isBasedOn = based;
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: sectionLabel, item: sectionUrl },
      { "@type": "ListItem", position: 3, name: stripTags(spec.h1).replace(/\.$/, "") }
    ]
  };
  const faqList = (spec.faq || []).slice(0, 4);
  const faqSchema = faqList.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  } : null;

  // Tables with four or more columns stack on phones, so each cell carries its column heading.
  const labelCells = (html) => html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, (table) => {
    const head = /<thead\b[^>]*>[\s\S]*?<\/thead>/.exec(table)?.[0] || "";
    const names = [...head.matchAll(/<t[hd](?=[\s>])[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((m) => stripTags(m[1]));
    if (names.length < 4) return table;
    return table.replace(/^<table\b([^>]*)>/, (m, attrs) => /\bclass="/.test(attrs)
      ? `<table${attrs.replace(/\bclass="/, 'class="guide-stack ')}>`
      : `<table class="guide-stack"${attrs}>`)
      .replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/g, (row) => {
        let column = 0;
        return row.replace(/<(th|td)(?=[\s>])([^>]*)>/g, (cell, tag, attrs) => {
          // The first cell names the row, so it needs no label.
          const name = column ? names[column] : "";
          column += Number(/\bcolspan="(\d+)"/.exec(attrs)?.[1] || 1);
          return tag === "td" && name ? `<td${attrs} data-label="${escAttr(name).replace(/&amp;(#?\w+;)/g, "&$1")}">` : cell;
        });
      });
  });
  const isGuide = section === "guides";
  let tableIndex = 0;
  const tableHtml = section => (isGuide ? labelCells(section.html) : section.html).replace(/<div class="guide-table-wrap">(\s*<table[^>]*>\s*<caption>([\s\S]*?)<\/caption>)?/g, (m, tbl, cap) => {
    const label = cap ? cap.replace(/<[^>]*>/g, '').trim() : `${section.h2.replace(/<[^>]*>/g, '')}: table ${tableIndex + 1}`;
    tableIndex++;
    return `<div class="guide-table-wrap" role="region" aria-label="${escAttr(label)}" tabindex="0">${tbl || ''}`;
  });
  // Focused setup pages put the first useful action before the table of contents.
  // The printable article includes every option. The browser adds the switches.
  const focus = section === "guides" ? spec.focus : undefined;
  const firstStep = focus && spec.sections[0];
  const heading = focus && focus.accent
    ? escHtml(spec.h1).replace(escHtml(focus.accent), '<em class="guide-title-accent">$&</em>')
    : escHtml(spec.h1);
  let bodySections = spec.sections.slice(focus ? 1 : 0);
  let findings = !focus && Array.isArray(spec.keyFindings) ? spec.keyFindings : null;
  if (!focus && !findings) {
    for (let i = 0; i < Math.min(2, bodySections.length); i++) {
      const lifted = parseStatStrip(bodySections[i].html || "");
      if (lifted) {
        findings = lifted.findings;
        bodySections = bodySections.map((sec, j) => j === i ? { ...sec, html: lifted.rest } : sec);
        break;
      }
    }
  }
  // Evidence blocks: the run card goes before "How we tested" (else after the body), then limits and prior work.
  // A page that builds its own copies (the politics study) sets spec.evidence_embedded.
  if (ev && !spec.evidence_embedded) {
    const ids = (spec.sections || []).map((s) => s.id).filter(Boolean);
    const blocks = EV.evidenceSections(ev, { existingIds: ids });
    const at = bodySections.findIndex((s) => /how we tested/i.test(stripTags(s.h2 || "")));
    const rest = [blocks.limits, blocks.priorWork].filter(Boolean);
    if (blocks.runCard && at >= 0) bodySections = [...bodySections.slice(0, at), blocks.runCard, ...bodySections.slice(at), ...rest];
    else bodySections = [...bodySections, ...[blocks.runCard].filter(Boolean), ...rest];
  }
  // Long evidence can sit behind a disclosure: { collapse: "Show all 25 rows", lead: "<p>visible summary</p>" }.
  const sectionBody = (sec) => sec.collapse
    ? `${sec.lead || ""}
        <details class="section-more"${sec.open ? " open" : ""}><summary>${escHtml(typeof sec.collapse === "string" ? sec.collapse : "Show details")}</summary>
        ${tableHtml(sec)}
        </details>`
    : tableHtml(sec);
  const sectionHtml = (sec) => `
      <section${sec.roles ? " data-guide-roles" : ""}>
        <h2${sec.id ? ` id="${escAttr(sec.id)}"` : ""}>${sec.h2}</h2>
        ${sectionBody(sec)}
      </section>`;
  const nextStepHtml = spec.nextStep && spec.nextStep.href ? `
      <aside class="next-step">
        <p class="next-step-kicker">${escHtml(spec.nextStep.kicker || "Next step")}</p>
        <p><a href="${escAttr(spec.nextStep.href)}">${escHtml(spec.nextStep.label)} <span aria-hidden="true">→</span></a>${spec.nextStep.note ? ` <span class="next-step-note">${escHtml(spec.nextStep.note)}</span>` : ""}</p>
      </aside>` : "";
  const modelPicker = spec.promptModel ? `      <aside class="model-compatibility"><div class="prompt-picker-controls"><label for="guide-model">Adapt these prompts for another model<select id="guide-model" data-guide-model="${escAttr(spec.promptModel)}" data-guide-target="${escAttr(spec.promptDestination || "anywhere")}"></select></label></div><p>The original text is shown first. Choose a model to preview adapted rules. For a full tuning and installation steps, <a data-guide-generator href="/tools/custom-instructions-generator#model=${escAttr(spec.promptModel)}&amp;target=${escAttr(spec.promptDestination || "anywhere")}">open the prompt generator →</a></p></aside>` : "";
  const afterFirst = [modelPicker, nextStepHtml].filter(Boolean).join("\n");
  const sectionsHtml = bodySections.map((sec, i) => sectionHtml(sec) + (i === 0 && afterFirst ? "\n" + afterFirst : ""))
    .join("\n      <div class=\"divider tight\"></div>\n");

  const faqHtml = faqList.length ? `
      <div class="divider tight"></div>
      <section>
        <h2>Questions people ask</h2>
        <div class="guide-faq">
${faqList.map((f) => `          <details>
            <summary>${escHtml(f.q)}</summary>
            <p>${escHtml(f.a)}</p>
          </details>`).join("\n")}
        </div>
      </section>` : "";

  const changelogHtml = spec.changelog && spec.changelog.length ? `
      <div class="divider tight"></div>
      <section>
        <h2>What changed</h2>
        <ul class="guide-changelog">
${spec.changelog.map((c) => `          <li><time datetime="${escAttr(c.date)}">${escHtml(longDate(c.date))}</time> ${c.note}</li>`).join("\n")}
        </ul>
      </section>` : "";

  const sourcesHtml = spec.sources && spec.sources.length ? `
      <div class="divider tight"></div>
      <section>
        <h2>Sources</h2>
        <ul class="guide-sources">
${spec.sources.map((x) => `          <li><a href="${escAttr(x.href)}" target="_blank" rel="noopener">${escHtml(x.label)}</a></li>`).join("\n")}
        </ul>
      </section>` : "";

  const relatedList = (spec.related || []).slice(0, 3);
  const relatedHtml = relatedList.length ? `
      <div class="divider tight"></div>
      <section>
        <h2>Keep going</h2>
        <div class="guide-related">
${relatedList.map((r) => `          <a href="${escAttr(r.href)}"><span class="guide-related-kicker">${escHtml(r.kicker)}</span>${escHtml(r.label)}</a>`).join("\n")}
        </div>
      </section>` : "";

  const tldrLabel = models ? "In short:" : research ? "Summary:" : "Quick answer:";
  const dekText = models ? (spec.goal_intro || spec.dek || "") : (spec.dek || "");

  const dataUrls = new Set();
  if (spec.jsonHref) dataUrls.add(spec.jsonHref);
  if (spec.csvHref) dataUrls.add(spec.csvHref);
  for (const s of (spec.sources || [])) {
    const m = String(s && s.href || "").match(/(?:https:\/\/agent-tune\.com)?(\/research\/data\/[^"'\s)]+\.(?:json|csv))/i);
    if (m) dataUrls.add(m[1]);
  }
  for (const sec of (spec.sections || [])) {
    for (const m of String(sec && sec.html || "").matchAll(/\/research\/data\/[^"'\s<)]+\.(?:json|csv)/gi)) dataUrls.add(m[0]);
  }
  const studyMethod = research ? STUDY_METHODS[spec.slug] || null : null;
  const actionButtons = (spec.actions || []).map((a, i) => `<a class="btn ${a.secondary || (i > 0 && !a.primary) ? "btn-secondary" : "btn-primary"}" href="${escAttr(a.href)}">${escHtml(a.label)}</a>`);
  if (!actionButtons.length && spec.tryThis && spec.tryThis.prompt) actionButtons.push(`<a class="btn btn-primary" href="#try-this">${escHtml(spec.tryThis.cta || "Try the fix")} <span aria-hidden="true">↓</span></a>`);
  const dataLinks = (research || models) ? [
    ...(spec.jsonHref ? [`<a href="${escAttr(spec.jsonHref)}">${escHtml(spec.jsonLabel || "Raw data (JSON)")}</a>`] : []),
    ...(spec.csvHref ? [`<a href="${escAttr(spec.csvHref)}">CSV</a>`] : []),
    `<a href="/${sectionDir}/${escAttr(spec.slug)}.md" rel="nofollow">Markdown</a>`,
    `<a href="#cite">Cite</a>`,
    `<a href="/methods">How we tested</a>`
  ] : [];
  const sameFamilyNote = studyMethod && studyMethod.same_family_overlap ? ` <em>Note: grader shares model family with Gemini 4 Neon.</em>` : "";
  const actionsHtml = actionButtons.length || dataLinks.length ? `
        <div class="article-actions">${actionButtons.length ? `
          <div class="article-buttons">${actionButtons.join("")}</div>` : ""}${dataLinks.length ? `
          <p class="article-data"><span class="article-data-label">Data and citation</span> ${dataLinks.join(" · ")}${sameFamilyNote}</p>` : ""}
        </div>` : "";
  const autoDataset = research && !spec.dataset && dataUrls.size ? {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${url}#dataset`,
    name: `${stripTags(spec.h1).replace(/\.$/, "")} — Dataset`,
    description: spec.description,
    url,
    creator: AUTHOR_PERSON,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    license: "https://opensource.org/license/mit",
    isAccessibleForFree: true,
    datePublished: dates.published,
    dateModified: dates.updated,
    ...(ev && ev.version ? { version: String(ev.version) } : {}),
    temporalCoverage: (dates.published || "2026-11").slice(0, 7),
    measurementTechnique: studyMethod ? studyMethod.measurementTechnique : "Reproducible LLM psychometric elicitation & behavioral evaluation",
    variableMeasured: studyMethod ? studyMethod.variableMeasured : [
      { "@type": "PropertyValue", name: "Behavioral Pass Rate / Compliance", unitText: "percentage or count" }
    ],
    distribution: [
      ...[...dataUrls].map((p) => ({
        "@type": "DataDownload",
        contentUrl: p.startsWith("http") ? p : `${SITE}${p}`,
        encodingFormat: p.endsWith(".csv") ? "text/csv" : "application/json"
      })),
      { "@type": "DataDownload", contentUrl: `${url}.md`, encodingFormat: "text/markdown" }
    ]
  } : null;
  let datasetSchema = spec.dataset || autoDataset;
  if (datasetSchema && typeof datasetSchema === "object") {
    datasetSchema = {
      ...datasetSchema,
      creator: AUTHOR_PERSON,
      dateModified: ev ? dates.updated : datasetSchema.dateModified || dates.updated,
      ...(ev && ev.version && !datasetSchema.version ? { version: String(ev.version) } : {}),
      ...(studyMethod && !datasetSchema.measurementTechnique ? { measurementTechnique: studyMethod.measurementTechnique } : {}),
      ...(studyMethod && (!datasetSchema.variableMeasured || !datasetSchema.variableMeasured.length) ? { variableMeasured: studyMethod.variableMeasured } : {}),
      ...(studyMethod && !datasetSchema.temporalCoverage ? { temporalCoverage: (dates.published || "2026-11").slice(0, 7) } : {})
    };
  }

  const needsPromptScripts = Boolean(spec.promptModel) || Boolean(spec.tryThis && spec.tryThis.prompt) || sectionsHtml.includes("guide-snippet") || firstStep?.html?.includes("guide-snippet");
  const promptScripts = !spec.promptModel && needsPromptScripts && (focus || section !== "guides")
    ? `\n  <script defer src="/guide-prompts.js"></script>`
    : needsPromptScripts
    ? `\n  <script defer src="/compact-tunings.js" fetchpriority="low"></script>\n  <script defer src="/platforms.js" fetchpriority="low"></script>\n  <script defer src="/integrations.js" fetchpriority="low"></script>\n  <script defer src="/guide-prompts.js" fetchpriority="low"></script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(spec.title)}</title>
  <meta name="description" content="${escAttr(spec.description)}" />${spec.noindex ? `\n  <meta name="robots" content="noindex, follow" />` : ""}

  <meta property="og:title" content="${escAttr(headline)}" />
  <meta property="og:description" content="${escAttr(spec.description)}" />
  <meta property="og:type" content="article" />
  <meta property="article:published_time" content="${dates.published}" />
  <meta property="article:modified_time" content="${dates.updated}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/og-card.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune — paste-ready personality tunings for your AI agent" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(headline)}" />
  <meta name="twitter:description" content="${escAttr(spec.description)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${SITE}/og/og-card.png" />

  <link rel="canonical" href="${url}" />
  <link rel="alternate" type="text/markdown" title="This article as Markdown" href="${SITE}/${sectionDir}/${spec.slug}.md" />
  <link rel="alternate" type="text/markdown" title="LLM index" href="${SITE}/llms.txt" />${isMonograph ? `
  <meta name="citation_title" content="${escAttr(headline.replace(/\.$/, ""))}" />
  <meta name="citation_author" content="Bernard Huang" />
  <meta name="citation_publication_date" content="${dates.published.replace(/-/g, "/")}" />
  <meta name="citation_online_date" content="${dates.updated.replace(/-/g, "/")}" />
  <meta name="citation_technical_report_institution" content="AgentTune" />
  <meta name="citation_public_url" content="${url}" />` : ""}

  <script type="application/ld+json">${jsonInline(articleSchema)}</script>
  <script type="application/ld+json">${jsonInline(breadcrumbSchema)}</script>${faqSchema ? `\n  <script type="application/ld+json">${jsonInline(faqSchema)}</script>` : ""}

${datasetSchema ? `<script type="application/ld+json">${jsonInline(datasetSchema)}</script>` : ""}${(spec.findingsDatasets || []).map(data => `\n  <script type="application/ld+json">${jsonInline(data)}</script>`).join("")}
  <script defer src="/consent.js" fetchpriority="low"></script>

${FONT_BLOCK}
  <link rel="stylesheet" href="/styles.css" />${section === "guides" ? '\n  <link rel="stylesheet" href="/tools/guide-polish.css" />' : ''}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</head>
<body class="research-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">

${navHtml(section)}

    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="${sectionHref}">${sectionLabel}</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${escHtml(stripTags(spec.h1).replace(/\.$/, ""))}</span>
    </nav>

    <main class="article-wrap guide-prose${focus ? " guide-focused" : ""}" id="main" tabindex="-1">
${focus ? `
      <section class="guide-opening" data-guide-opening="${escAttr(spec.slug)}">
        <header class="guide-intro">
          <p class="page-eyebrow"><a href="/guides/">Guides</a> / ${escHtml(spec.pill)}</p>
          <h1 class="h-hero h-research-hero">${heading}</h1>
        </header>
        <div class="guide-action">
          <h2 id="${escAttr(firstStep.id)}">${firstStep.h2}${firstStep.html.includes("data-guide-choices") ? '<svg class="at-signal" viewBox="0 0 104 42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M2 19v4M7.5 17v8M13 13.5v15M18.5 16v10M24 8v26M29.5 13v16M35 3v36M40.5 9v24M46 17v8M51.5 12.5v17M57 5.5v31M62.5 1v40M68 10v22M73.5 16v10M79 13v16M84.5 17.5v7M90 19v4"/></svg>' : ""}</h2>
          ${tableHtml(firstStep)}
        </div>
        <div class="guide-more">
          <p class="guide-summary">${escHtml(spec.answer)}</p>
          ${focus.steps || ""}
          <p class="guide-dateline">By <a href="/about/bernard-huang">Bernard Huang</a> · <time datetime="${dates.updated}">${escHtml(longDate(dates.updated))}</time> · <a href="${escAttr(spec.sources[0].href)}">${escHtml(focus.sourceLabel)} ↗</a></p>
        </div>
      </section><!--action-end-->` : models && spec.profileOpening ? spec.profileOpening(dates.updated) : `

      <section class="hero article-hero">
        <p class="page-eyebrow">${escHtml(spec.pill)}</p>
        <h1 class="h-hero h-research-hero">${escHtml(spec.h1)}</h1>
        <p class="guide-dateline">By <a href="/about/bernard-huang">Bernard Huang</a> · Updated <time datetime="${dates.updated}">${escHtml(longDate(dates.updated))}</time>${ev && ev.version ? ` · ${EV.versionLine(ev)}` : ""} <span class="guide-readtime">~${estimateReadMinutes(spec)} min read</span></p>
        ${ev ? EV.chipsHtml(ev) + "\n        " : ""}<div class="guide-tldr" role="note" aria-label="${models ? "Quick summary" : research ? "Summary" : "Quick answer"}"><strong>${tldrLabel}</strong> ${spec.verdict ? escHtml(spec.verdict) : spec.answer ? escHtml(spec.answer) : spec.lede}</div>${keyFindingsHtml(findings, ev)}${actionsHtml}
      </section>${tryThisHtml(spec.tryThis)}<!--action-end-->${isMonograph && dekText ? `
      <p class="lede article-lede">${escHtml(stripTags(dekText))}</p>` : ""}`}

${sectionsHtml}
${faqHtml}
${changelogHtml}
${sourcesHtml}
${relatedHtml}${ev ? EV.revisionsHtml(ev) : ""}${research ? (() => { const { citeHtml, trailHtml } = buildResearchCiteAndTrail(spec, dates, url, ev); return `${citeHtml}\n${trailHtml}`; })() : models ? buildModelCiteDrawer(spec, dates, url) : ""}

    </main>

    <footer class="footer">
      <span>AgentTune · Independent AI behavior research &amp; open templates (MIT) · Not affiliated with any AI lab.</span>
      <span class="footer-legal"><a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
    </footer>
  </div>${promptScripts}${(spec.scripts || []).map(src => `\n  <script defer src="${escAttr(src)}" fetchpriority="low"></script>`).join("")}
</body>
</html>
`;
}

// The six most recently published guides, for the row on the guides hub.
function newGuidesHtml(specs, dateOf) {
  const newest = specs
    .filter((s) => !s.noindex && (!s.route || s.route.startsWith("/guides/")) && s.section !== "research" && s.section !== "models")
    .map((s) => ({ spec: s, published: s.published || dateOf(s).published }))
    .sort((a, b) => b.published.localeCompare(a.published) || a.spec.slug.localeCompare(b.spec.slug))
    .slice(0, 6);
  return `<nav class="new-guides" aria-label="New guides">
        <p class="new-guides-label">New guides</p>
        <ul>
${newest.map(({ spec }) => `          <li><a href="${escAttr(spec.route || `/guides/${spec.slug}`)}">${escHtml(stripTags(spec.h1).replace(/\.$/, ""))}</a></li>`).join("\n")}
        </ul>
      </nav>`;
}
function fillHub(hub, row, specs) {
  const marked = /(<!--new-guides-->)[\s\S]*?(<!--\/new-guides-->)/;
  if (!marked.test(hub)) throw new Error("guides/index.html lost its new-guides comments");
  const titles = new Map(specs.map((s) => [`${SITE}${s.route || `/guides/${s.slug}`}`, s.title.replace(/\s*\|\s*AgentTune$/, "")]));
  return hub
    .replace(marked, (m, start, end) => `${start}\n      ${row}\n      ${end}`)
    .replace(/("url":"([^"]+)","name":)"(?:[^"\\]|\\.)*"/g, (m, head, url) => titles.has(url) ? head + jsonInline(titles.get(url)) : m);
}

module.exports = { newGuidesHtml, fillHub, buildPage, datesFor, RESEARCH_SERIES, estimateReadMinutes, buildResearchCiteAndTrail, parseStatStrip, keyFindingsHtml, tryThisHtml };
if (require.main === module) {
const selected = process.argv.slice(2);
const specs = fs.readdirSync(SRC).filter((f) => f.endsWith(".json") && (!selected.length || selected.includes(f.replace(/\.json$/, ""))));
for (const f of specs) {
  const spec = JSON.parse(fs.readFileSync(path.join(SRC, f), "utf8"));
  const html = buildPage(spec, datesFor(spec, path.join("guides", "src", f)));
  fs.writeFileSync(path.join(OUT, `${spec.slug}.html`), html);
  console.log(`guides/${spec.slug}.html ← ${f}`);
}
const all = fs.readdirSync(SRC).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(SRC, f), "utf8")));
const hubFile = path.join(OUT, "index.html");
fs.writeFileSync(hubFile, fillHub(fs.readFileSync(hubFile, "utf8"), newGuidesHtml(all, (s) => datesFor(s, path.join("guides", "src", `${s.slug}.json`))), all));
console.log(`${specs.length} guide pages built.`);

}
