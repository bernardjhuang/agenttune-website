#!/usr/bin/env node
/* AgentTune library page generator (v2 template)
 *
 * Reads contact metadata from data.js + mirrored markdown from /tunings,
 * emits 43 HTML files under /library/{system}/{slug}.html — one page per
 * tuning type. The v2 template matches the hand-built ESTP page at
 * /library/mbti/estp.html.
 *
 * Per-type "human" content (demoWhy, humanContexts, outward) lives in
 * ./v2-content.js — the generator looks it up by `c.id`.
 *
 * Plain-English rules (the 7-ish bullets in § II) are auto-derived from
 * the tuning markdown's `## Headings`, unless a `plainEnglishRules` array
 * is provided in v2-content.js (used to preserve ESTP's hand-distilled
 * bullets).
 *
 * Run:  node tools/generate-library.js
 *
 * ESTP is excluded from regeneration — the file at /library/mbti/estp.html
 * is the canonical hand-built reference. To regenerate it, remove the
 * SKIP_REGEN_IDS entry below.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execSync } = require("child_process");
const V2 = require("./v2-content");
const CTX = require("./library-context");
const SPECIALIST_ROLES = require("./specialist-roles");

const ROOT = path.resolve(__dirname, "..");
const DATA_JS = path.join(ROOT, "data.js");
const TUNINGS_DIR = path.join(ROOT, "tunings");
const OUT_DIR = path.join(ROOT, "library");

// Type IDs whose pages should NOT be overwritten by the generator. The
// hand-built ESTP reference page lives at /library/mbti/estp.html and is
// the canonical v2 template; do not overwrite it.
const SKIP_REGEN_IDS = new Set();

// ---------- Load contacts from data.js ----------
function loadData() {
  const src = fs.readFileSync(DATA_JS, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  const w = sandbox.window;
  return {
    contacts: w.AT_CONTACTS || [],
    research: w.AT_RESEARCH || {},
    ennea: w.AT_ENNEA || [],
    attach: w.AT_ATTACH || [],
    systems: w.AT_SYSTEMS || [],
    prompt: w.AT_PROMPT || "I'm feeling stuck on a project. What should I do?",
    defaultResponse: w.AT_DEFAULT_RESPONSE || ""
  };
}

// ---------- Slugs + filenames ----------
const OCEAN_DIM_NAMES = { O: "openness", C: "conscientiousness", E: "extraversion", A: "agreeableness", N: "neuroticism" };

// System-level accent colors (per design handoff)
// Darker shades of the system accents that pass 4.5:1 as small text on the tinted backgrounds.
const TEXT_SAFE = {"#2f8a5b": "#246f48", "#3a72c4": "#3160a7", "#5b4dc0": "#5b4dc0", "#7a4ac8": "#7346be", "#a8482a": "#9f4427", "#d99632": "#855b1c", "#e07a8a": "#914d59"};
const SYSTEM_ACCENTS = {
  mbti: "#5b4dc0",
  enneagram: "#2f8a5b",
  disc: "#d99632",
  attachment: null,
  ocean: null
};

const OCEAN_ACCENTS = {
  O: "#5b4dc0",
  C: "#3a72c4",
  E: "#d99632",
  A: "#2f8a5b",
  N: "#a8482a"
};

const ATTACH_ACCENTS = {
  Secure: "#2f8a5b",
  Anxious: "#e07a8a",
  Avoidant: "#3a72c4",
  Disorganized: "#7a4ac8"
};

function slugFor(c) {
  if (c.system === "mbti") return c.code.toLowerCase();
  const filePart = (c.path || "").split("/").pop().replace(/\.md$/, "");
  if (c.system === "ocean") {
    const [letter, pole] = filePart.split("-");
    return `${OCEAN_DIM_NAMES[letter]}-${pole}`.toLowerCase();
  }
  return filePart.toLowerCase();
}

function loadTuning(c) {
  const p = path.join(TUNINGS_DIR, c.path);
  if (!fs.existsSync(p)) return c.tuning || "";
  return fs.readFileSync(p, "utf8");
}

function accentFor(c) {
  if (c.system === "attachment") return ATTACH_ACCENTS[c.code] || "#a8482a";
  if (c.system === "ocean") {
    const letter = c.code.split("-")[0];
    return OCEAN_ACCENTS[letter] || "#a8482a";
  }
  return SYSTEM_ACCENTS[c.system] || "#a8482a";
}

function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function escAttr(s) { return escHtml(s); }

// JSON destined for inline <script> bodies. Escaping "<" (→ <) keeps a
// literal "</script>" or "<!--" inside any value from terminating the block —
// prerequisite for ever flowing non-founder-authored content (e.g. Voices)
// through this generator.
function jsonInline(v) {
  return JSON.stringify(v).replace(/</g, "\\u003c");
}

// ---------- Tuning markdown parsing ----------

/**
 * Split a tuning markdown into { frontmatter, body }. Front-matter is the
 * block between the first two `---` lines; body is everything after (with
 * any leading blank lines trimmed).
 */
function parseTuning(md) {
  const lines = md.split("\n");
  if (lines[0] && lines[0].trim() === "---") {
    let end = -1;
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "---") { end = i; break; }
    }
    if (end > 0) {
      const fm = lines.slice(0, end + 1).join("\n");
      const body = lines.slice(end + 1).join("\n").replace(/^\n+/, "");
      return { frontmatter: fm, body };
    }
  }
  return { frontmatter: "", body: md };
}

/**
 * Extract { heading, paragraph } entries from each `## Heading` in the body.
 * The paragraph is the first non-empty content block under the heading;
 * if it's a bulleted list, the first item is used.
 */
function extractRules(body) {
  const lines = body.split("\n");
  const rules = [];
  let cur = null;
  let collecting = false;
  let bodyLines = [];

  function flush() {
    if (!cur) return;
    let para = "";
    const firstIdx = bodyLines.findIndex((l) => l.trim() !== "");
    if (firstIdx >= 0) {
      const first = bodyLines[firstIdx];
      if (first.trim().startsWith("- ")) {
        // Bulleted list — join all items with "; " for a single readable sentence
        const items = [];
        for (let i = firstIdx; i < bodyLines.length; i++) {
          const l = bodyLines[i].trim();
          if (l === "") break;
          if (l.startsWith("- ")) items.push(l.replace(/^-\s+/, ""));
        }
        para = items.join("; ");
      } else {
        // Paragraph — collect contiguous non-empty lines as one sentence
        const paraLines = [];
        for (let i = firstIdx; i < bodyLines.length; i++) {
          if (bodyLines[i].trim() === "") break;
          paraLines.push(bodyLines[i].trim());
        }
        para = paraLines.join(" ");
      }
    }
    rules.push({ heading: cur, paragraph: para });
    cur = null;
    bodyLines = [];
    collecting = false;
  }

  for (const line of lines) {
    if (line.startsWith("## ")) {
      flush();
      cur = line.slice(3).trim();
      collecting = true;
    } else if (collecting) {
      bodyLines.push(line);
    }
  }
  flush();
  return rules;
}

/**
 * Render the editor's <pre> code block: syntax-highlight `# H1` lines (orange)
 * and `## H2` lines (purple-bold). Everything else is HTML-escaped plain text.
 */
function renderEditorCode(body) {
  const lines = body.split("\n");
  // Trim trailing empty lines so the gutter doesn't show blanks past the content
  while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
  const html = lines.map((line) => {
    if (line.startsWith("# ")) {
      return `<span class="c-h1">${escHtml(line)}</span>`;
    }
    if (line.startsWith("## ")) {
      return `<span class="c-h2">${escHtml(line)}</span>`;
    }
    const bulletMatch = line.match(/^(-\s+\*\*[^*]+\*\*:?)([\s\S]*)$/);
    if (bulletMatch) {
      return `<span class="c-bullet-key">${escHtml(bulletMatch[1])}</span>${escHtml(bulletMatch[2])}`;
    }
    return escHtml(line);
  }).join("\n");
  const gutter = lines.map((_, i) => `<span>${i + 1}</span>`).join("");
  return { code: html, gutter, lineCount: lines.length };
}

/**
 * Render the § II "plain English" UL. If `## Operating rules` bullets are
 * present in the tuning body, render those specific operational rules directly;
 * otherwise fall back to sentence-splitting `## Communication style`.
 */
function renderPlainEnglishRules(v2, body) {
  const items = [];
  const opMatches = [...body.matchAll(/^-\s+\*\*([^*]+?):?\*\*:?\s*(.+)$/gm)];
  if (opMatches.length) {
    for (const [, label, text] of opMatches) {
      items.push({
        lede: label.trim().replace(/\.$/, "") + ".",
        body: text.trim()
      });
    }
  } else {
    const rules = extractRules(body);
    const styleRule = rules.find((r) => /communication style/i.test(r.heading)) || rules[0];
    const sentences = styleRule && styleRule.paragraph
      ? styleRule.paragraph.split(/(?<=\.)\s+/).map((s) => s.trim()).filter(Boolean)
      : [];
    if (sentences.length >= 2) {
      items.push({
        lede: sentences[0],
        body: "Sets the opening structure of every reply. Edit this first if you prefer a different starting cadence."
      });
      const middle = sentences.slice(1, -1);
      if (middle.length) {
        items.push({
          lede: middle.join(" "),
          body: "Shapes tone, directness, and what filler the assistant skips. Remove any clause that feels too strict for casual chat."
        });
      }
      items.push({
        lede: sentences[sentences.length - 1],
        body: "Controls how options, uncertainty, and formatting are presented when a task has multiple paths."
      });
    } else if (styleRule) {
      items.push({
        lede: styleRule.heading.replace(/\.$/, "") + ".",
        body: styleRule.paragraph
      });
    }
  }
  items.push({
    lede: "Accuracy and scope guardrails.",
    body: "Keeps factual accuracy, material uncertainty, and explicit task instructions ahead of style rules so tone never overrides correctness."
  });
  return items.map((it) => {
    const lede = `<strong>${escHtml(it.lede)}</strong>`;
    const bodyText = it.body ? " " + escHtml(it.body) : "";
    return `        <li>${lede}${bodyText}</li>`;
  }).join("\n");
}

// ---------- Display helpers (avatar, code, name) ----------

function displayDataFor(c, enneaDigit) {
  const displayCode = c.system === "enneagram"
    ? `T${enneaDigit}`
    : c.code;

  let displayName;
  let namePrefix = "";
  if (c.system === "mbti") {
    namePrefix = "The ";
    displayName = c.name;
  } else if (c.system === "enneagram") {
    displayName = c.name;
  } else if (c.system === "disc") {
    displayName = c.name;
  } else if (c.system === "attachment") {
    displayName = `${c.code} attachment`;
  } else {
    displayName = c.name;
  }

  const avatarChars = c.system === "enneagram"
    ? `T${enneaDigit}`
    : c.avatar || c.code.substring(0, 2);

  return { displayCode, displayName, namePrefix, avatarChars };
}

/**
 * Per-system grammatical helpers for the dynamic text in §§ I–IV.
 * Returns:
 *   article — "a" / "an" / "someone" (for "talks to you like {article} {label}")
 *   label   — singular noun phrase ("INTJ", "Type 5", "Dominance type",
 *             "Secure-attached person", "someone high in Openness")
 *   plural  — plural noun phrase for § IV ("What X sound like…")
 *   shortLabel — shorter form used in "your tuning" demo lede + § II
 */
function grammarFor(c, displayCode, displayName, enneaDigit) {
  if (c.system === "mbti") {
    const isVowel = /^[aeiouAEIOU]/.test(displayCode);
    return {
      article: isVowel ? "an" : "a",
      label: displayCode,            // "INTJ"
      plural: `${displayCode}s`,     // "INTJs"
      shortLabel: displayCode
    };
  }
  if (c.system === "enneagram") {
    return {
      article: "a",
      label: `Type ${enneaDigit}`,        // "Type 5"
      plural: `Type ${enneaDigit}s`,      // "Type 5s"
      shortLabel: `Type ${enneaDigit}`
    };
  }
  if (c.system === "disc") {
    const isVowel = /^[aeiouAEIOU]/.test(displayName);
    return {
      article: isVowel ? "an" : "a",
      label: `${displayName} type`,       // "Dominance type"
      plural: `${displayName} types`,     // "Dominance types"
      shortLabel: `DISC ${c.code}`        // "DISC D"
    };
  }
  if (c.system === "attachment") {
    const isVowel = /^[aeiouAEIOU]/.test(c.code);
    return {
      article: isVowel ? "an" : "a",
      label: `${c.code}-attached person`,    // "Secure-attached person"
      plural: `${c.code}-attached people`,   // "Secure-attached people"
      shortLabel: `${c.code}-attached`
    };
  }
  // OCEAN — uses "someone" article since the noun phrase is descriptive
  if (c.system === "ocean") {
    const [letter, pole] = c.code.split("-");
    const dim = OCEAN_DIM_NAMES[letter];
    const dimCap = dim.charAt(0).toUpperCase() + dim.slice(1);
    return {
      article: "someone",
      label: `${pole} in ${dimCap}`,           // "high in Openness"
      plural: `people ${pole} in ${dimCap}`,   // "people high in Openness"
      shortLabel: `${pole} ${dimCap}`          // "high Openness"
    };
  }
  return {
    article: "a",
    label: displayCode,
    plural: `${displayCode}s`,
    shortLabel: displayCode
  };
}

// ---------- Related profiles ----------
function relatedFor(c, allContacts) {
  const sameSystem = allContacts.filter((x) => x.system === c.system && x.id !== c.id);
  if (c.system === "mbti") {
    return sameSystem.filter((x) => x.group === c.group).slice(0, 4);
  }
  if (c.system === "enneagram") {
    const n = parseInt((c.code.match(/\d+/) || [""])[0], 10);
    if (!n) return sameSystem.slice(0, 4);
    const adj = [n - 1, n + 1, n - 2, n + 2].map((k) => ((k - 1 + 9) % 9) + 1);
    const seen = new Set();
    const result = [];
    adj.forEach((k) => {
      if (seen.has(k)) return;
      seen.add(k);
      const m = sameSystem.find((x) => {
        const xn = parseInt((x.code.match(/\d+/) || [""])[0], 10);
        return xn === k;
      });
      if (m) result.push(m);
    });
    return result.slice(0, 4);
  }
  if (c.system === "ocean") {
    const [letter, pole] = c.code.split("-");
    const opposite = sameSystem.find((x) => x.code === `${letter}-${pole === "high" ? "low" : "high"}`);
    const others = sameSystem.filter((x) => !x.code.startsWith(letter)).filter((x) => x.code.endsWith(`-${pole}`));
    return [opposite, ...others].filter(Boolean).slice(0, 5);
  }
  return sameSystem.slice(0, 3);
}

// Per-agent walkthroughs, linked from the Install section of every type page.
// Filtered to the guides that exist on disk, so the list never 404s.
const INSTALL_GUIDES = [
  { href: "/models/", label: "25 AI model profiles" },
  { href: "/guides/claude-personality", label: "Claude" },
  { href: "/guides/claude-code-personality", label: "Claude Code" },
  { href: "/guides/chatgpt-custom-instructions-by-personality-type", label: "ChatGPT" },
  { href: "/guides/astra-personality", label: "GPT-6 Astra" },
  { href: "/guides/grokbot-personality", label: "Grok Bot" },
  { href: "/guides/muse-personality", label: "Meta Muse" },
  { href: "/guides/ai-coding-agent-rules-files-matrix", label: "Cursor and AGENTS.md" }
].filter((g) => g.href === "/models/" || fs.existsSync(path.join(ROOT, g.href.slice(1) + ".html")));

// Indexed vs noindex allowlist for programmatic /library/* pages (SEO quality hygiene).
// Strictly limited to the 4 routes with proven organic search clicks; all 39 other
// library pages emit noindex, follow and stay HTTP 200 for users, JSON, and MCP.
const INDEXED_LIBRARY_ROUTES = new Set([
  "/library/attachment/avoidant",
  "/library/mbti/intj",
  "/library/mbti/infj",
  "/library/mbti/enfj"
]);

// ---------- v2 page template ----------

function buildPage(c, allContacts, prompt, defaultResponse, research) {
  const accent = accentFor(c);
  const slug = slugFor(c);
  const tuning = loadTuning(c);
  const filename = c.path; // e.g. "mbti/INTJ.md"

  const SYSTEM_LABELS = {
    mbti: "MBTI",
    enneagram: "Enneagram",
    disc: "DISC",
    attachment: "Attachment",
    ocean: "Big Five"
  };
  const SYSTEM_FULL_LABELS = {
    mbti: "MBTI Personality Type",
    enneagram: "Enneagram Type",
    disc: "DISC Profile",
    attachment: "Attachment Style",
    ocean: "Big Five Dimension"
  };
  const SYSTEM_COUNTS = {
    mbti: 16,
    enneagram: 9,
    disc: 4,
    attachment: 4,
    ocean: 10
  };

  const sysLabel = SYSTEM_LABELS[c.system];
  const sysFull = SYSTEM_FULL_LABELS[c.system];
  const route = `/library/${c.system}/${slug}`;

  const enneaDigit = c.system === "enneagram"
    ? (c.code.match(/\d+/) || [""])[0]
    : null;

  const { displayCode, displayName, namePrefix, avatarChars } = displayDataFor(c, enneaDigit);
  const grammar = grammarFor(c, displayCode, displayName, enneaDigit);
  // Full framework name for the breadcrumb and the example label, so a bare "C" or "T1" is never shown alone.
  const fullLabel = c.system === "enneagram"
    ? `Enneagram Type ${enneaDigit} (${c.name})`
    : c.system === "disc"
      ? `DISC ${c.code} (${c.name})`
      : c.system === "attachment"
        ? `${c.code} attachment`
        : c.system === "ocean"
          ? `${c.name} (Big Five)`
          : displayCode;
  const whoLabel = `${grammar.article} ${grammar.label}`;

  // SEO title — Template D, system-tuned
  // Kept under 60 characters for every type (longest: High Conscientiousness).
  const pageTitle = c.system === "ocean"
    ? `${c.name} System Prompt for Claude & ChatGPT`
    : c.system === "attachment"
      ? `${c.code} Attachment System Prompt for Claude & ChatGPT`
      : c.system === "enneagram"
        ? `Enneagram Type ${enneaDigit} System Prompt for Claude & ChatGPT`
        : c.system === "disc"
          ? `DISC ${c.code} ${c.name} System Prompt for Claude & ChatGPT`
          : `${c.code} System Prompt: Custom Instructions for Claude & ChatGPT`;

  // H1 sub-label: names the framework, so the heading reads as a full phrase
  // ("T4 Enneagram Type 4 system prompt") to crawlers and screen readers.
  const h1Sub = c.system === "ocean"
    ? `${c.name} · Big Five system prompt`
    : c.system === "attachment"
      ? "attachment style system prompt"
      : c.system === "enneagram"
        ? `Enneagram Type ${enneaDigit} system prompt`
        : c.system === "disc"
          ? `DISC ${c.name} system prompt`
          : "MBTI system prompt";

  const promptLabel = c.system === "ocean"
    ? c.name
    : c.system === "attachment"
      ? `${c.code} Attachment`
      : c.system === "enneagram"
        ? `Enneagram Type ${enneaDigit}`
        : c.system === "disc"
          ? `DISC ${c.code} (${c.name})`
          : c.code;

  const clamp160 = (t) => (t.length <= 158 ? t : t.slice(0, 155).replace(/\s+\S*$/, "") + "\u2026");
  const metaDesc = clamp160(`${c.blurb} Copy-paste ${promptLabel} system prompt for ChatGPT, Claude & Soul.md.`);

  // Per-type V2 content (humanContexts + outward + demoWhy + optional bullets)
  const v2 = V2[c.id] || {};

  // Tuning markdown — split front-matter from body
  const { body: tuningBody } = parseTuning(tuning);

  // Editor code block (syntax highlighted body)
  const { code: editorCode, gutter, lineCount } = renderEditorCode(tuningBody);

  // Plain-English bullets for § II
  const summaryLis = renderPlainEnglishRules(v2, tuningBody);

  // Demo responses
  const tunedResp = c.response || "";

  // Human cards (§ III)
  const hc = v2.humanContexts || {};
  const humanCards = [
    { eyebrow: "Conflict",      body: hc.conflict || "" },
    { eyebrow: "Feedback",      body: hc.feedback || "" },
    { eyebrow: "Decisions",     body: hc.decisions || "" },
    { eyebrow: "Brainstorming", body: hc.brainstorming || "" }
  ];

  // Outward cards (§ IV)
  const ow = v2.outward || {};
  const outwardCards = [
    { eyebrow: "How you come across", body: ow.howYouMayComeAcross || "" },
    { eyebrow: "Stating needs",       body: ow.howToStateNeeds || "" },
    { eyebrow: "Boundary script",     body: ow.boundaryScript || "" },
    { eyebrow: "Recovery pattern",    body: ow.recoveryPattern || "" }
  ];

  // Demo "why this works"
  const demoWhy = v2.demoWhy || `A ${sysLabel} ${displayCode} tuning shifts the model from a one-size-fits-all answer to one aligned with how this type processes.`;

  // Related pills
  const related = relatedFor(c, allContacts);
  const relatedHtml = related.map((r) => {
    const rSlug = slugFor(r);
    const rUrl = `/library/${r.system}/${rSlug}`;
    const rDigit = r.system === "enneagram" ? (r.code.match(/\d+/) || [""])[0] : null;
    const label = r.system === "mbti" ? r.code
      : r.system === "enneagram" ? `T${rDigit} ${r.name}`
      : r.system === "ocean" ? r.code
      : r.code;
    return `<a class="lib-related-pill" href="${rUrl}" style="color: ${TEXT_SAFE[accent.toLowerCase()] || accent};">${escHtml(label)} →</a>`;
  }).join("");

  const relatedAllUrl = `/library/#${c.system}`;
  const relatedAllLabel = `All ${SYSTEM_COUNTS[c.system]} ${sysLabel} ${c.system === "ocean" ? "poles" : c.system === "attachment" ? "styles" : "types"}`;

  // Schema.org
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${displayCode} — ${displayName}`,
    description: c.blurb,
    url: `https://agent-tune.com${route}`,
    author: { "@type": "Organization", name: "AgentTune", url: "https://agent-tune.com" },
    license: "https://opensource.org/licenses/MIT",
    inLanguage: "en",
    keywords: `${sysLabel}, ${displayCode}, ${displayName}, AI agent personality tuning, ${sysFull}, AgentTune`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://agent-tune.com/" },
      { "@type": "ListItem", position: 2, name: "Library", item: "https://agent-tune.com/library/" },
      { "@type": "ListItem", position: 3, name: sysLabel, item: `https://agent-tune.com/library/#${c.system}` },
      { "@type": "ListItem", position: 4, name: displayCode }
    ]
  };

  // FAQPage schema — mirrors the visible § III "How to talk to" cards
  const stripTags = (t) => t.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  const faqQuestions = [
    { q: `How do you handle conflict with ${grammar.article} ${grammar.label}?`, a: hc.conflict },
    { q: `How do you give feedback to ${grammar.article} ${grammar.label}?`, a: hc.feedback },
    { q: `How do you help ${grammar.article} ${grammar.label} make decisions?`, a: hc.decisions },
    { q: `How do you brainstorm with ${grammar.article} ${grammar.label}?`, a: hc.brainstorming }
  ].filter((x) => x.a);
  const faqSchema = faqQuestions.length === 4 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqQuestions.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: stripTags(x.a) }
    }))
  } : null;

  // Editor filename (matches what the user would save it as)
  const editorFilename = `~/.agenttune/${(filename.split("/").pop().replace(/\.md$/, ""))}.md`;
  const downloadFilename = filename.split("/").pop();

  // Build human cards HTML — render each FAQPage question verbatim so visible HTML matches JSON-LD 1:1
  const humanCardsHtml = humanCards.map((card, i) => `
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">${escHtml(card.eyebrow)}</div>
          ${faqQuestions[i] ? `<h3 class="lib-v2-card-q" style="font-size:16px;margin:4px 0 8px;">${escHtml(faqQuestions[i].q)}</h3>` : ""}
          <p class="lib-v2-card-body">${card.body}</p>
        </article>`).join("");

  const outwardCardsHtml = outwardCards.map((card) => `
        <article class="lib-v2-card">
          <div class="lib-v2-card-eyebrow">${escHtml(card.eyebrow)}</div>
          <p class="lib-v2-card-body">${card.body}</p>
        </article>`).join("");

  // Per-type context — the two sections only this page can have.
  const ctxHelpers = {
    bodyOf: (x) => parseTuning(loadTuning(x)).body,
    routeOf: (x) => `/library/${x.system}/${slugFor(x)}`,
    labelOf: (x) => {
      const d = x.system === "enneagram" ? (x.code.match(/\d+/) || [""])[0] : null;
      if (x.system === "mbti") return `${x.code} · ${x.name}`;
      if (x.system === "enneagram") return `Type ${d} · ${x.name}`;
      if (x.system === "disc") return `DISC ${x.code} · ${x.name}`;
      if (x.system === "attachment") return `${x.code} attachment`;
      return x.name;
    }
  };
  const gap = CTX.defaultGap(c, research || {}, enneaDigit);
  const near = CTX.neighbors(c, allContacts, related, ctxHelpers);
  const testLink = CTX.TEST_FOR[c.system];
  const fwGuide = CTX.FRAMEWORK_GUIDE[c.system];

  const gapSection = gap ? `
      <h3 class="lb-h3">${escHtml(grammar.shortLabel.charAt(0).toUpperCase() + grammar.shortLabel.slice(1))} and the research context</h3>
      <p class="lb-lede">${escHtml(gap.lede)}</p>
      ${gap.html}
` : "";

  const nearSection = near ? `
      <p class="lb-lede">${near.lede}</p>
      ${near.html}
      <p class="lib-ctx-source">Not sure of your type? Take the <a href="${testLink.href}">${escHtml(testLink.label)}</a>. It runs in your browser and links to the matching file. More on using ${escHtml(sysLabel)} with AI: <a href="${fwGuide.href}">${escHtml(fwGuide.label)}</a>.</p>
` : "";

  // One text for every Copy on this page: the tuning body, as published at /resources/tunings/.
  const copyText = tuningBody.trim();
  const rawBodyUrl = `/resources/tunings/${c.system}/${slug}.md`;
  const ccFileName = `agenttune-${c.system}-${slug}.md`;
  const installHtml = CTX.installSection({
    kind: "tuning", slug, text: copyText, filename: downloadFilename, rawUrl: rawBodyUrl,
    ccFile: {
      name: ccFileName, path: `~/.claude/output-styles/${ccFileName}`, url: `/output-styles/${ccFileName}`,
      cmd: `curl -fsSL ${SITE}/output-styles/${ccFileName} -o ~/.claude/output-styles/${ccFileName}`
    }
  });
  const shortOf = (t) => t.length <= 240 ? t : t.slice(0, 237).replace(/\s+\S*$/, "") + "…";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(pageTitle)}</title>
  <meta name="description" content="${escAttr(metaDesc)}" />${INDEXED_LIBRARY_ROUTES.has(route) ? "" : `\n  <meta name="robots" content="noindex, follow" />`}

  <meta property="og:title" content="${escAttr(pageTitle)}" />
  <meta property="og:description" content="${escAttr(c.blurb)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="https://agent-tune.com${route}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="https://agent-tune.com/og${route}.png" />
  <meta property="og:image:secure_url" content="https://agent-tune.com/og${route}.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escAttr(`${displayCode} — ${displayName} · AgentTune personality tuning for AI agents`)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(pageTitle)}" />
  <meta name="twitter:description" content="${escAttr(c.blurb)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="https://agent-tune.com/og${route}.png" />
  <meta name="twitter:image:alt" content="${escAttr(`${displayCode} — ${displayName} · AgentTune`)}" />

  <link rel="canonical" href="https://agent-tune.com${route}" />
  <link rel="alternate" type="text/markdown" title="Tuning file" href="https://agent-tune.com${route}.md" />
  <link rel="alternate" type="text/markdown" title="LLM index" href="https://agent-tune.com/llms.txt" />

  <script type="application/ld+json">${jsonInline(schema)}</script>
  <script type="application/ld+json">${jsonInline(breadcrumbSchema)}</script>${faqSchema ? `\n  <script type="application/ld+json">${jsonInline(faqSchema)}</script>` : ""}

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
      --lib-accent-text: ${TEXT_SAFE[accent.toLowerCase()] || accent};
      --lib-accent-22: ${hexToRgba(accent, 0.13)};
      --lib-accent-55: ${hexToRgba(accent, 0.34)};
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
      <a href="/library/#${c.system}">${escHtml(sysLabel)}</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${escHtml(fullLabel)}</span>
    </nav>

    <header class="hub-header lb-hero">
      <p class="hub-kicker">${escHtml(sysLabel)} · reply style</p>
      <h1 class="hub-title lib-code">${escHtml(displayCode)} <span class="lib-code-sub">${escHtml(h1Sub)}</span></h1>
      <p class="hub-verdict">${escHtml(c.blurb)} <span class="lb-name">${namePrefix}${escHtml(displayName)}.</span></p>
      <p class="lb-note">This does not make the AI act like ${escHtml(whoLabel)}. It tells the AI how ${escHtml(whoLabel)} usually wants answers.</p>
      <div class="lb-ba" id="example">
        <p class="lb-ba-prompt"><span class="lb-label">You ask</span> “${escHtml(prompt)}”</p>
        <div class="lb-ba-grid">
          <div class="lb-ba-col is-generic"><span class="lb-label">Without it</span><p>${escHtml(defaultResponse)}</p></div>
          <div class="lb-ba-col is-tuned"><span class="lb-label">With ${escHtml(fullLabel)} preferences</span><p>${escHtml(tunedResp)}</p></div>
        </div>
        <p class="lb-ba-why"><strong>Intended difference:</strong> ${escHtml(shortOf(demoWhy))}</p>
        <p class="lb-ba-why">Illustrative replies, written by hand, not live model output.</p>
      </div>
    </header>

    ${installHtml}
    ${CTX.installData(copyText)}

    <nav class="lb-anchors" aria-label="Sections">
      <a href="#install">Install</a>
      <a href="#rules">Rules</a>
      <a href="#related">Related</a>
      <a href="#faq">FAQ</a>
    </nav>

    <details class="lib-disclosure lb-fold" id="edit">
      <summary>Edit and modifiers</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">Change the wording, pick a model, or add a quick modifier. Edits here apply only to this export; the Copy button above always copies the plain template. For ChatGPT custom instructions, the editor builds a shorter version that fits the 1,500-character limit, so its count can differ from the ChatGPT tab above.</p>
        <div id="integration-deep" data-integration-deep></div>
        <p class="lib-ctx-guides">Step-by-step guides: ${INSTALL_GUIDES.map((g) => `<a href="${g.href}">${escHtml(g.label)}</a>`).join(" · ")}</p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="raw">
      <summary>Raw file</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">The complete ${escHtml(downloadFilename)} template (${copyText.length.toLocaleString("en-US")} characters, MIT). <a href="${rawBodyUrl}" download="${escAttr(downloadFilename)}">Download</a> or <a href="/library/${c.system}/${slug}.md">open the file with install metadata</a>.</p>
        <pre class="lb-raw" tabindex="0" aria-label="Tuning file"><code>${editorCode}</code></pre>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="rules">
      <summary>Rules</summary>
      <div class="lb-fold-body">
        <p class="lb-lede">Optional preferences to try. Keep the ones that fit and edit the rest. <strong>Editable communication rules, not a diagnosis.</strong></p>
        <ul class="lib-v2-summary">
${summaryLis}
        </ul>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="related">
      <summary>Related templates</summary>
      <div class="lb-fold-body">
        <!-- AT:neighbors -->${nearSection}    <!-- /AT:neighbors -->
        <div class="lib-related-pills">
          ${relatedHtml}
          <a class="lib-related-pill is-all" href="${relatedAllUrl}">${escHtml(relatedAllLabel)} →</a>
        </div>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="evidence">
      <summary>Evidence</summary>
      <div class="lb-fold-body">
        <!-- AT:default -->${gapSection}    <!-- /AT:default -->
        <p class="lb-note"><strong>Intended difference:</strong> ${escHtml(demoWhy)}</p>
        <p class="lib-ctx-source">The two replies above are written by hand, not live model output, and show the intended difference. To compare real replies, use the <a href="/tools/instruction-test-bench#compare">test bench</a> with the same question in two fresh chats.</p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="faq">
      <summary>FAQ</summary>
      <div class="lb-fold-body">
        <h3 class="lb-h3">How to talk to ${grammar.article} ${escHtml(grammar.label)}</h3>
        <p class="lb-lede">Four situations that come up over and over. Concrete moves, not abstract principles.</p>
        <div class="lib-v2-cards">${humanCardsHtml}
        </div>
        <h3 class="lb-h3">If this is you</h3>
        <p class="lb-lede">What ${escHtml(grammar.plural)} sound like to other types, and how to bridge the gap when it matters.</p>
        <div class="lib-v2-cards">${outwardCardsHtml}
        </div>
      </div>
    </details>

    <details class="lib-agent-instructions" aria-label="Agent install instructions" style="margin-top: 32px;">
      <summary>
        <span class="lib-agent-eyebrow">For AI agents</span>
        <span class="lib-agent-summary-text">Raw Markdown &amp; YAML install URLs — click to expand</span>
      </summary>
      <div class="lib-agent-body">
        <p>Fetch the raw Markdown file at <a href="/library/${c.system}/${slug}.md"><code>/library/${c.system}/${slug}.md</code></a> (YAML front-matter + install steps).</p>
        <pre class="lib-agent-snippet"><code>curl -sSL https://agent-tune.com/library/${c.system}/${slug}.md</code></pre>
        <p class="lib-agent-meta">See all endpoints at <a href="/agents">/agents</a> · <a href="/llms.txt">/llms.txt</a> · MCP server: <code>https://agent-tune.com/mcp</code>.</p>
      </div>
    </details>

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
      const TUNING = ${jsonInline(tuning)};
      if (window.renderIntegrations) window.renderIntegrations(TUNING, { lazy: true });
    })();
  </script>
</body>
</html>
`;
}

// ---------- Shared page shell for the hub, /subagents/ and /output-styles/ ----------
const NAV_HTML = `<nav class="nav" aria-label="Primary">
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
    </nav>`;

const TUNING_FRAMEWORKS = {
  mbti: "MBTI", enneagram: "Enneagram", disc: "DISC", attachment: "Attachment", ocean: "Big Five"
};

function tuningLabel(c) {
  const digit = c.system === "enneagram" ? (c.code.match(/\d+/) || [""])[0] : null;
  if (c.system === "mbti") return `${c.code} · ${c.name}`;
  if (c.system === "enneagram") return `Type ${digit} · ${c.name}`;
  if (c.system === "disc") return `DISC ${c.code} · ${c.name}`;
  if (c.system === "attachment") return `${c.code} attachment`;
  return c.name;
}

function pageShell({ title, description, route, schemas = [], styles = [], scripts = [], body, ogTitle, ogImage }) {
  const t = ogTitle || title;
  const image = ogImage || `${SITE}/og/og-card.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${escAttr(description)}" />

  <meta property="og:title" content="${escAttr(t)}" />
  <meta property="og:description" content="${escAttr(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE}${route}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:secure_url" content="${image}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune — paste-ready personality tunings for your AI agent." />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(t)}" />
  <meta name="twitter:description" content="${escAttr(description)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${image}" />

  <link rel="canonical" href="${SITE}${route}" />
${schemas.map((s) => `  <script type="application/ld+json">${jsonInline(s)}</script>`).join("\n")}

  <script defer src="/consent.js"></script>
  <link rel="stylesheet" href="/styles.css" />
${styles.map((h) => `  <link rel="stylesheet" href="${h}" />`).join("\n")}
${scripts.map((h) => `  <script defer src="${h}"></script>`).join("\n")}
</head>
<body class="lib-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">

    ${NAV_HTML}

${body}
    <footer class="footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>${CTX.COUNTS.templates} templates: ${CTX.COUNTS.roles} roles + ${CTX.COUNTS.tunings} reply styles · pasteable everywhere</span>
    </footer>

  </div>
</body>
</html>
`;
}

// ---------- Library hub page (/library) ----------
const HUB_TASKS = [
  { id: "concise", chip: "Get shorter answers", title: "Shorter answers", kind: "style", system: "disc", slug: "d-dominance",
    example: "Should I send a quick update today or wait for Friday’s review?",
    expect: "Look for a decision first and one reason next.", icon: "M4 6h16M4 12h11M4 18h6" },
  { id: "critic", chip: "Challenge my assumptions", title: "A second opinion", kind: "role", slug: "red-team-critic",
    example: "Should we launch a small version now or wait a month? We haven’t tested demand.",
    expect: "Look for one assumption and a way to test it.", icon: "M12 3v18M6 21h12M4 7h16M5 7l-3 8h6L5 7m14 0-3 8h6L19 7" },
  { id: "editor", chip: "Edit without losing my voice", title: "A lighter edit", kind: "role", slug: "content-editor",
    example: "Tighten this without adding facts. “We’re incredibly excited to announce that our new planner will save every team hours each week.”",
    expect: "Look for a tighter draft that flags the unsupported claim.", icon: "M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4M12 20h9" },
  { id: "planner", chip: "Plan the next step", title: "A clear plan", kind: "role", slug: "project-manager",
    example: "Draft an update. The outline is ready, design needs my choice of layout, and the launch date is open. Do not send it.",
    expect: "Check that the reply separates completed work from open decisions.", icon: "M3 6l2 2 4-5M12 6h9M3 13l2 2 4-5M12 13h9M3 20h5M12 20h9" },
  { id: "code", chip: "Review a code change", title: "Code review", kind: "role", slug: "code-reviewer",
    example: "Review this change. Report only the issues I need to fix before merging.",
    expect: "Add your diff to the question. Look for a verdict, location and fix.", icon: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18" },
  { id: "sources", chip: "Check a news claim", title: "Check the facts", kind: "role", slug: "research-analyst",
    example: "Which details in this news story are confirmed? What are we still waiting to learn?",
    expect: "Attach the story. Check that each claim has a source and date.", icon: "M3 12l5 5L21 4M19 11v9H3V4h10" }
];

function buildHub(contacts) {
  const { ROLES, GROUP_MAP, GROUPS, BLUEPRINTS } = SPECIALIST_ROLES;
  const C = CTX.COUNTS;

  // One item per row: 25 roles, 43 reply styles, then the 5 pods.
  const items = [];
  [...ROLES].sort((a, b) => GROUPS.findIndex((g) => g.id === a.group) - GROUPS.findIndex((g) => g.id === b.group) || a.rank - b.rank).forEach((r) => {
    const grp = GROUP_MAP[r.group];
    items.push({ kind: "role", group: r.group, groupLabel: grp.shortLabel, name: r.name, href: `/library/roles/${r.slug}`, effect: r.blurb,
      copy: `/resources/roles/${r.slug}.md`, chars: r.templateBody.trim().length, words: `${r.name} ${r.code} ${r.slug.replace(/-/g, " ")} ${grp.label} role` });
  });
  contacts.forEach((c) => {
    const slug = slugFor(c);
    const label = tuningLabel(c);
    items.push({ kind: "style", group: c.system, groupLabel: TUNING_FRAMEWORKS[c.system], name: label, href: `/library/${c.system}/${slug}`, effect: c.blurb,
      copy: `/resources/tunings/${c.system}/${slug}.md`, chars: parseTuning(loadTuning(c)).body.trim().length,
      words: `${label} ${c.code} ${c.name} ${TUNING_FRAMEWORKS[c.system]} style` });
  });
  BLUEPRINTS.forEach((bp) => {
    items.push({ kind: "pod", group: "pods", groupLabel: "Claude Code pod", name: CTX.podName(bp), href: `/subagents/#${bp.id}`, effect: bp.useCase,
      words: `${bp.name} ${bp.flow} pod team subagents claude code` });
  });

  const rowsHtml = items.map((it) => `
        <li class="lb-row" data-kind="${it.kind}" data-group="${it.group}" data-chars="${it.chars || ""}" data-words="${escAttr(it.words.toLowerCase())}">
          <a class="lb-row-main" href="${it.href}">
            <span class="lb-row-kicker">${escHtml(it.groupLabel)} · ${it.kind === "role" ? "Role" : it.kind === "style" ? "Reply style" : "Pod"}</span>
            <span class="lb-row-name">${escHtml(it.name)}</span>
            <span class="lb-row-effect">${escHtml(it.effect)}</span>
          </a>
          <span class="lb-row-side">
            <span class="lb-row-fit" data-lb-fit hidden></span>
            ${it.copy ? `<button type="button" class="btn btn-secondary lb-row-copy" data-lb-row-copy="${it.copy}" aria-label="Copy the ${escAttr(it.name)} template" hidden>Copy</button>` : `<a class="btn btn-secondary lb-row-copy" href="${it.href}">Open pod</a>`}
          </span>
          <span class="lb-row-status" role="status" data-lb-status></span>
        </li>`).join("");

  const groupOptions = `<optgroup label="Roles" data-for="role">${GROUPS.map((g) => `<option value="${g.id}">${escHtml(g.shortLabel)}</option>`).join("")}</optgroup>` +
    `<optgroup label="Reply styles" data-for="style">${Object.entries(TUNING_FRAMEWORKS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</optgroup>`;

  // Task starters are real templates: the text is the same text the page's Copy button copies.
  const roleOf = (slug) => ROLES.find((r) => r.slug === slug);
  const tasks = HUB_TASKS.map((t) => {
    if (t.kind === "role") {
      const r = roleOf(t.slug);
      const text = r.templateBody.trim();
      return { id: t.id, chip: t.chip, title: t.title, icon: t.icon, example: t.example, expect: t.expect, kind: "role", name: r.name, href: `/library/roles/${r.slug}`,
        text, copy: `/resources/roles/${r.slug}.md`, cc: `.claude/agents/${r.slug}.md`, ccKind: "subagent" };
    }
    const c = contacts.find((x) => x.system === t.system && slugFor(x) === t.slug);
    const text = parseTuning(loadTuning(c)).body.trim();
    return { id: t.id, chip: t.chip, title: t.title, icon: t.icon, example: t.example, expect: t.expect, kind: "style", name: tuningLabel(c), href: `/library/${c.system}/${t.slug}`,
      text, copy: `/resources/tunings/${c.system}/${t.slug}.md`, cc: `~/.claude/output-styles/agenttune-${c.system}-${t.slug}.md`, ccKind: "output style" };
  });
  const appTabs = CTX.installTabs({ kind: "style", slug: "x", text: "", ccFile: { path: "", url: "", cmd: "", name: "" } });
  const apps = appTabs.map((t) => ({ id: t.id, label: t.label, path: t.path, limit: t.limit, cap: t.cap || 0,
    note: rawTextOf(t.steps) }));

  const itemList = [
    ...ROLES.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/library/roles/${r.slug}`, name: `${r.name} — Specialist Role` })),
    ...contacts.map((c, i) => ({
      "@type": "ListItem", position: ROLES.length + i + 1, url: `${SITE}/library/${c.system}/${slugFor(c)}`,
      name: c.system === "attachment" ? `${c.code} attachment` : `${c.code} — ${c.name}`
    }))
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AgentTune Library",
    description: `${C.templates} paste-ready MIT templates for AI agents: ${C.roles} roles and ${C.tunings} reply styles across MBTI, Enneagram, DISC, Attachment & Big Five.`,
    url: `${SITE}/library/`,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: itemList.length, itemListElement: itemList }
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Library" }
    ]
  };

  const body = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Library</span>
    </nav>

    <main id="main" tabindex="-1">

    <header class="hub-header lb-hub-header">
      <p class="hub-kicker">Library · ${C.templates} templates</p>
      <h1 class="hub-title">Pick a template and paste it into your app</h1>
      <p class="hub-verdict">${C.roles} roles for a job and ${C.tunings} reply styles for how answers should sound. Open one, copy it, and try it in a new chat.</p>
      <div class="hub-actions">
        <a class="btn btn-primary" href="#find-task">Start from a task</a>
        <a class="hub-link" href="#browse-templates">Browse all ${C.templates}</a>
      </div>
    </header>

    <section class="lb-chooser" aria-label="Where to start">
      <a class="lb-choice" id="roles" href="#browse-templates" data-lb-pick="role">
        <span class="lb-kicker">I have a job</span>
        <span class="lb-choice-head">${C.roles} roles</span>
        <span class="lb-choice-body">Code reviewer, product manager, analyst. The assistant works one seat, with rules for what it checks and when it stops to ask.</span>
      </a>
      <a class="lb-choice" id="styles" href="#browse-templates" data-lb-pick="style">
        <span class="lb-kicker">I want a reply style</span>
        <span class="lb-choice-head">${C.tunings} reply styles</span>
        <span class="lb-choice-body">MBTI, Enneagram, DISC, attachment and Big Five, written as how you want answers to sound.</span>
      </a>
      <div class="lb-choice" id="claude-code">
        <span class="lb-kicker">I use Claude Code</span>
        <span class="lb-choice-head">${C.pods} pods · ${C.seats} seats · ${C.outputStyles} output styles</span>
        <span class="lb-choice-body">Save team files into <code>.claude/agents/</code> or a style into <code>~/.claude/output-styles/</code>.</span>
        <span class="lb-choice-links"><a href="/subagents/">Subagent pods →</a> <a href="/output-styles/">Output styles →</a></span>
      </div>
    </section>

    <script type="application/json" id="task-data">${jsonInline(tasks)}</script>
    <script type="application/json" id="app-data">${jsonInline(apps)}</script>
    <section id="find-task" class="task-finder" aria-labelledby="find-task-h">
      <div>
        <p class="lb-kicker">Start from a task</p>
        <h2 id="find-task-h">What should AI do differently?</h2>
        <p class="intro">Pick a task. Each one opens a real template from the library.</p>
        <div data-finder hidden>
          <div id="tasks" role="group" aria-label="Choose a task"></div>
          <select aria-label="Choose a task" id="pick" class="mobile"></select>
        </div>
        <noscript><p><a href="#browse-templates">Browse the full list</a> and open any template to copy it.</p></noscript>
      </div>
      <div>
        <aside aria-label="Your starter">
          <div class="panel">
            <p class="lb-kicker" id="kind">Template</p>
            <h3 id="task-title" aria-live="polite">${escHtml(tasks[0].title)}</h3>
            <textarea id="task-rules" aria-label="Template text to copy" rows="7" readonly spellcheck="false">${escHtml(tasks[0].text)}</textarea>
            <div class="acts" data-finder hidden><button id="copy" class="btn btn-primary"><span>Copy template</span></button><button id="edit" class="btn btn-secondary">Edit text</button><button id="reset" class="btn btn-secondary" hidden>Reset</button></div>
            <p role="status" id="status"></p>
            <p class="source"><a id="source" href="${tasks[0].href}">Open ${escHtml(tasks[0].name)} ↗</a></p>
          </div>
          <div class="install"><div class="row"><h3>Where to paste</h3><select id="task-app" data-finder hidden aria-label="Choose your app"></select></div>
            <p id="path-line"><span id="path">${escHtml(apps[0].path)}</span></p><p id="note"></p></div>
          <div class="trial"><div class="row"><h3>Try a new chat</h3><button id="test" class="btn btn-secondary" data-finder hidden>Copy question</button></div><p id="question">${escHtml(tasks[0].example)}</p><p id="expect">${escHtml(tasks[0].expect)}</p><p id="testStatus" role="status"></p></div>
        </aside>
        <p class="extras"><a href="/tools/instruction-test-bench#compare">Compare real replies →</a></p>
      </div>
    </section>

    <section class="task-catalog" id="browse-templates" tabindex="-1" aria-labelledby="browse-h">
      <p class="lb-kicker">Browse</p>
      <h2 id="browse-h">All ${C.templates} templates</h2>
      <p class="lb-counts">${escHtml(CTX.COUNT_SENTENCE)} ${escHtml(CTX.TAXONOMY_SENTENCE)} The ${C.pods} Claude Code pods bundle roles into teams.</p>

      <form class="lb-filter" role="search" data-lb-filter hidden>
        <label>Search<input id="lb-q" type="search" placeholder="Try “code review”, “INTJ” or “editor”" autocomplete="off" spellcheck="false"></label>
        <label>Kind<select id="lb-kind"><option value="">All</option><option value="role">Role</option><option value="style">Reply style</option><option value="pod">Pod</option></select></label>
        <label>Group<select id="lb-group"><option value="">All groups</option>${groupOptions}</select></label>
        <label>App<select id="lb-app"><option value="">Any app</option>${apps.map((a) => `<option value="${a.id}">${escHtml(a.label)}</option>`).join("")}</select></label>
        <button type="reset" class="btn btn-secondary">Clear</button>
      </form>
      <p class="lb-count" id="lb-count" role="status" aria-live="polite">${C.templates} templates and ${C.pods} pods</p>
      <p class="lb-app-note" id="lb-app-note" hidden></p>
      <ul class="lb-list" id="all-templates">${rowsHtml}
      </ul>
      <p class="lb-empty" id="lb-empty" role="status" hidden>Nothing matches. Clear a filter, or search for a job (“editor”) or a type (“INTJ”). To check fit for an app, use the App menu.</p>
    </section>

    <details class="lib-disclosure lb-fold" id="try-it">
      <summary>Try a template on a real question</summary>
      <div class="lb-fold-body">
        <ol>
          <li>Start with a single template. Keep the rules that matter for your task.</li>
          <li>Ask a question you already know well. Check the facts and the style of the answer.</li>
          <li>Put everyday preferences in your app settings. Keep project-specific rules with the project.</li>
        </ol>
        <p><a href="/tools/custom-instructions-generator">Build your own instructions</a> · <a href="/guides/">Find where to paste them</a> · <a href="/agents">Browse machine-readable formats</a></p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="evidence">
      <summary>Does “be concise” always work? From the research, November 2026</summary>
      <div class="lb-fold-body">
        <p>With a set of rules that asked for brevity, DeepSeek V4 Pro went from 80.7 words per reply to 67.3. Claude Fable 5.2 went from 68.5 to 84.1.</p>
        <p>We used a separate instruction block across 20 tasks, repeated three times per setting. Try a starter above on a task you know.</p>
        <p><a href="/research/does-personality-tuning-change-ai-answers">Read the study ↗</a></p>
      </div>
    </details>

    <details class="lib-disclosure lb-fold" id="not-sure">
      <summary>Not sure of your type?</summary>
      <div class="lb-fold-body">
        <p>Take a 3–7 minute test and get the matching reply style. <a href="/tests/">Browse all 13 tests →</a> · <a href="/research">Read the research →</a></p>
      </div>
    </details>

    </main>
`;
  return pageShell({
    title: `${C.templates} Free AI System Prompts: ${C.roles} Specialist Roles &amp; ${C.tunings} Types`,
    ogTitle: `${C.templates} Free AI System Prompts: ${C.roles} Specialist Roles & ${C.tunings} Types`,
    description: `${C.templates} free MIT copy-paste AI system prompts: ${C.roles} Specialist Roles (Backend Engineer, Project Manager & more) + ${C.tunings} MBTI, Enneagram, DISC & Big Five tunings.`,
    route: "/library/",
    schemas: [schema, breadcrumb],
    styles: ["/resources/tools/task-library.css"],
    scripts: ["/resources/tools/task-library.js", "/resources/tools/library-filter.js"],
    body
  }).replace('<link rel="canonical" href="https://agent-tune.com/library/" />', `<link rel="canonical" href="https://agent-tune.com/library/" />
  <link rel="alternate" type="text/markdown" title="LLM index" href="${SITE}/llms.txt" />
  <link rel="alternate" type="application/json" title="Machine catalog" href="${SITE}/library/index.json" />`);
}

function rawTextOf(html) {
  return String(html).replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").replace(/\s+\./g, ".").trim();
}

// ---------- /subagents/ : the five pods and their seat files ----------
function buildSubagentsPage() {
  const { ROLES, ROLE_MAP, GROUP_MAP, BLUEPRINTS } = SPECIALIST_ROLES;
  const C = CTX.COUNTS;
  const pack = JSON.parse(fs.readFileSync(path.join(ROOT, "subagents", "index.json"), "utf8"));
  const fileFor = new Map(pack.subagents.map((s) => [s.slug, s]));
  const stripJargon = (s) => String(s || "")
    .replace(/\bHybrid Anti-Slop\b/gi, "an anti-cliché rule").replace(/\bWarm Truth Anchoring\b/gi, "one-clause warm honesty")
    .replace(/\bTurn-8 inline anchor hooks\b/gi, "a one-line reminder at turn eight").replace(/\bTurn-([0-9]+)\b/gi, "turn $1");

  const podsHtml = BLUEPRINTS.map((bp) => {
    const seats = bp.seats.map((slug) => ROLE_MAP[slug]);
    const cmd = `mkdir -p .claude/agents && for s in ${seats.map((r) => r.slug).join(" ")}; do curl -fsSL ${SITE}/subagents/$s.md -o .claude/agents/$s.md; done`;
    const seatsHtml = seats.map((r) => {
      const f = fileFor.get(r.slug);
      return `
          <li class="lb-item lb-seat">
            <div class="lb-item-main">
              <span class="lb-row-kicker">${escHtml(GROUP_MAP[r.group].shortLabel)} · ${escHtml(r.code)}</span>
              <a class="lb-row-name" href="/library/roles/${r.slug}">${escHtml(r.name)}</a>
              <span class="lb-row-effect">${escHtml(r.blurb)}</span>
              <code class="lb-path">${escHtml(f ? f.target_path : `.claude/agents/${r.slug}.md`)}</code>
            </div>
            <div class="lb-item-side">
              <button type="button" class="btn btn-secondary" data-lb-copy data-lb-src="/subagents/${r.slug}.md" hidden>Copy file</button>
              <a class="btn btn-secondary" href="/subagents/${r.slug}.md" download>Download</a>
            </div>
            <span class="lb-row-status" role="status" data-lb-status></span>
          </li>`;
    }).join("");
    return `
    <section class="lb-pod" id="${bp.id}" aria-labelledby="${bp.id}-h">
      <p class="lb-kicker">Pod · ${seats.length} seats</p>
      <h2 id="${bp.id}-h" class="lb-h2">${escHtml(CTX.podName(bp))}</h2>
      <p class="lb-lede">${escHtml(bp.useCase)}</p>

      <h3 class="lb-h3">Install</h3>
      <p class="lb-steps">From your project folder, save all ${seats.length} seat files into <code>.claude/agents/</code>. Then run <code>/agents</code> in Claude Code to see them listed. Save to <code>~/.claude/agents/</code> instead to use them in every project.</p>
      <div class="lb-actions"><button type="button" class="btn btn-primary" data-lb-copy data-lb-text="${escAttr(cmd)}" hidden>Copy install command</button></div>
      <pre class="lb-cmd-block" tabindex="0"><code>${escHtml(cmd)}</code></pre>
      <p class="lb-status" role="status" data-lb-status></p>

      <h3 class="lb-h3">Team</h3>
      <p class="lb-flow"><span class="lb-label">Handoff order</span> ${escHtml(bp.flow.replace(/->/g, "→"))}</p>
      <ol class="lb-items">${seatsHtml}
      </ol>

      <h3 class="lb-h3">Evidence</h3>
      <p class="lb-lede">${escHtml(stripJargon(stripRoleJargonLite(bp.researchNote)))}</p>
    </section>`;
  }).join("\n");

  const looseRoles = ROLES.filter((r) => !BLUEPRINTS.some((bp) => bp.seats.includes(r.slug)));
  const looseNote = looseRoles.length
    ? ` ${looseRoles.length === 2 ? "Two" : looseRoles.length} more role file${looseRoles.length === 1 ? "" : "s"}, ${looseRoles.map((r) => escHtml(r.name)).join(" and ")}, sit${looseRoles.length === 1 ? "s" : ""} outside the pods. See <a href="/library/roles/">all ${C.roles} roles</a>.`
    : "";
  const nav = BLUEPRINTS.map((bp) => `<a href="#${bp.id}">${escHtml(CTX.podName(bp).replace(/ Pod$/, ""))}</a>`).join("");
  const body = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/library/">Library</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Subagent pods</span>
    </nav>

    <main id="main" tabindex="-1">
    <header class="hub-header">
      <p class="hub-kicker">Claude Code · ${C.pods} pods · ${C.seats} seats</p>
      <h1 class="hub-title">Subagent pods for Claude Code</h1>
      <p class="hub-verdict">A pod is a small team of role files that hand work to each other. Builders write; reviewers are told to only read. Pick a pod, save its files into <code>.claude/agents/</code>, and Claude Code lists them with <code>/agents</code>.${looseNote}</p>
      <div class="hub-actions">
        <a class="btn btn-primary" href="#${BLUEPRINTS[0].id}">Start with ${escHtml(CTX.podName(BLUEPRINTS[0]))}</a>
        <a class="hub-link" href="/output-styles/">Output styles →</a>
        <a class="hub-link" href="/library/roles/">All ${C.roles} roles →</a>
      </div>
    </header>

    <nav class="lb-anchors lb-anchors-pods" aria-label="Pods">${nav}</nav>
${podsHtml}

    <details class="lib-disclosure lb-fold" id="faq">
      <summary>FAQ</summary>
      <div class="lb-fold-body">
        <h3 class="lb-h3">Can I use one seat without the pod?</h3>
        <p>Yes. Every seat is a normal Claude Code subagent file. Each role page has the same file and tabs for ChatGPT, Gemini, Codex and Cursor.</p>
        <h3 class="lb-h3">Does saving the files change my settings?</h3>
        <p>No. They are Markdown files in a folder Claude Code already reads. Delete the file to remove the seat. Review each file before you save it.</p>
        <h3 class="lb-h3">Where does the same data live for agents?</h3>
        <p>The machine catalog is <a href="/subagents/index.json">/subagents/index.json</a>. The MCP tool <code>get_pod</code> returns a pod with every seat prompt: <code>${SITE}/mcp</code>.</p>
      </div>
    </details>
    </main>
`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AgentTune subagent pods for Claude Code",
    description: `${C.pods} pods with ${C.seats} seats of Claude Code subagent files, MIT licensed.`,
    url: `${SITE}/subagents/`,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: BLUEPRINTS.length, itemListElement: BLUEPRINTS.map((bp, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/subagents/#${bp.id}`, name: bp.name })) }
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Library", item: `${SITE}/library/` },
      { "@type": "ListItem", position: 3, name: "Subagent pods" }
    ]
  };
  return pageShell({
    title: `Claude Code Subagent Pods: ${C.pods} Teams, ${C.seats} Seats`,
    description: `Install a team of Claude Code subagents: ${C.pods} pods with ${C.seats} seats, drawn from ${C.roles} MIT role files, with handoffs and a one-line install for each.`,
    route: "/subagents/", ogImage: `${SITE}/og/hubs/subagents.png`, schemas: [schema, breadcrumb],
    scripts: ["/resources/tools/library-install.js"], body
  }).replace("</head>", `  <link rel="alternate" type="application/json" title="Subagent catalog" href="${SITE}/subagents/index.json" />\n</head>`);
}

// ---------- /output-styles/ : the 43 Claude Code output styles ----------
function buildOutputStylesPage(contacts) {
  const C = CTX.COUNTS;
  const pack = JSON.parse(fs.readFileSync(path.join(ROOT, "output-styles", "index.json"), "utf8"));
  const byKey = new Map(contacts.map((c) => [`${c.system}/${c.code}`, c]));
  const rows = pack.styles.map((s) => {
    const c = byKey.get(`${s.system}/${s.code}`);
    const label = c ? tuningLabel(c) : s.name;
    const effect = c ? c.blurb : "";
    return `
          <li class="lb-row lb-item" data-group="${s.system}" data-words="${escAttr(`${label} ${s.code} ${s.name} ${TUNING_FRAMEWORKS[s.system]} ${effect}`.toLowerCase())}">
            <div class="lb-row-main">
              <span class="lb-row-kicker">${escHtml(TUNING_FRAMEWORKS[s.system])} · Output style</span>
              <a class="lb-row-name" href="${new URL(s.library).pathname}">${escHtml(label)}</a>
              <span class="lb-row-effect">${escHtml(effect)}</span>
              <code class="lb-path">~/.claude/output-styles/${escHtml(s.file)}</code>
            </div>
            <span class="lb-row-side">
              <button type="button" class="btn btn-primary lb-row-copy" data-lb-copy data-lb-src="/output-styles/${s.file}" hidden>Copy file</button>
              <a class="btn btn-secondary lb-row-copy" href="/output-styles/${s.file}" download>Download</a>
            </span>
            <span class="lb-row-status" role="status" data-lb-status></span>
          </li>`;
  }).join("");
  const frameworks = Object.entries(TUNING_FRAMEWORKS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
  const body = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/library/">Library</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Output styles</span>
    </nav>

    <main id="main" tabindex="-1">
    <header class="hub-header">
      <p class="hub-kicker">Claude Code · ${C.outputStyles} output styles</p>
      <h1 class="hub-title">Output styles for Claude Code</h1>
      <p class="hub-verdict">An output style changes how Claude Code talks, not how it codes. Save one file in <code>~/.claude/output-styles/</code>, then choose it with <code>/output-style</code>. Each style keeps Claude Code’s coding instructions on.</p>
      <div class="hub-actions">
        <a class="btn btn-primary" href="#styles">Find a style</a>
        <a class="hub-link" href="/subagents/">Subagent pods →</a>
        <a class="hub-link" href="/guides/claude-code-personality">Claude Code guide →</a>
      </div>
    </header>

    <section class="lb-install" id="install" aria-labelledby="install-h">
      <p class="lb-kicker">Install</p>
      <h2 id="install-h" class="lb-h2">Three steps</h2>
      <ol class="lb-steps-list">
        <li>Pick a style below and copy the file. Or download it.</li>
        <li>Save it in <code>~/.claude/output-styles/</code> for every project, or <code>.claude/output-styles/</code> for one.</li>
        <li>In Claude Code, run <code>/output-style</code> and choose it. Start a new session to be sure.</li>
      </ol>
    </section>

    <section id="styles" class="lb-browse" aria-labelledby="styles-h">
      <p class="lb-kicker">Browse</p>
      <h2 id="styles-h" class="lb-h2">All ${C.outputStyles} styles</h2>
      <form class="lb-filter lb-filter-slim" role="search" data-lb-filter hidden>
        <label>Search<input id="lb-q" type="search" placeholder="Try “INTJ”, “direct” or “Type 8”" autocomplete="off" spellcheck="false"></label>
        <label>Framework<select id="lb-group"><option value="">All</option>${frameworks}</select></label>
        <button type="reset" class="btn btn-secondary">Clear</button>
      </form>
      <p class="lb-count" id="lb-count" role="status" aria-live="polite">${C.outputStyles} styles</p>
      <ul class="lb-list" id="all-templates">${rows}
      </ul>
      <p class="lb-empty" id="lb-empty" role="status" hidden>Nothing matches. Clear a filter or try a type code such as “INTJ”.</p>
    </section>

    <details class="lib-disclosure lb-fold" id="faq">
      <summary>FAQ</summary>
      <div class="lb-fold-body">
        <h3 class="lb-h3">How is this different from a reply style on the library?</h3>
        <p>Same rules, packaged as a Claude Code output style file with a header. Each library page also has a Claude Code tab with this file.</p>
        <h3 class="lb-h3">Will it change how Claude Code writes code?</h3>
        <p>It is written to change only how Claude talks. On older models the header's <code>keep-coding-instructions: true</code> also keeps Claude Code's built-in engineering rules. Newer models leave that section out by default, so the flag does nothing there.</p>
        <h3 class="lb-h3">Where is the machine catalog?</h3>
        <p><a href="/output-styles/index.json">/output-styles/index.json</a> lists every file with its library page.</p>
      </div>
    </details>
    </main>
`;
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage",
    name: "AgentTune output styles for Claude Code",
    description: `${C.outputStyles} MIT output style files for Claude Code, one per reply style.`,
    url: `${SITE}/output-styles/`,
    publisher: { "@type": "Organization", name: "AgentTune", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: pack.styles.length, itemListElement: pack.styles.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: s.url, name: s.name })) }
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Library", item: `${SITE}/library/` },
      { "@type": "ListItem", position: 3, name: "Output styles" }
    ]
  };
  return pageShell({
    title: `Claude Code Output Styles: ${C.outputStyles} Free Style Files`,
    description: `${C.outputStyles} MIT output styles for Claude Code. Filter by MBTI, Enneagram, DISC, attachment or Big Five, copy the file, and select it with /output-style.`,
    route: "/output-styles/", ogImage: `${SITE}/og/hubs/output-styles.png`, schemas: [schema, breadcrumb],
    scripts: ["/resources/tools/library-install.js", "/resources/tools/library-filter.js"], body
  }).replace("</head>", `  <link rel="alternate" type="application/json" title="Output style catalog" href="${SITE}/output-styles/index.json" />\n</head>`);
}

function stripRoleJargonLite(s) {
  return String(s || "")
    .replace(/\bWarm Truth Anchoring\b/gi, "one-clause warm honesty")
    .replace(/\bHybrid Anti-Slop\b/gi, "an anti-cliché rule");
}

// ---------- Sitemap / headers / machine catalog ----------
const SITE = "https://agent-tune.com";

function todayISO() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" }); // site dates are US Central, not UTC
}

const LASTMOD_MANIFEST = path.join(__dirname, "lastmod-manifest.json");

function loadLastmodManifest() {
  try {
    return JSON.parse(fs.readFileSync(LASTMOD_MANIFEST, "utf8"));
  } catch {
    return {};
  }
}

function normalizedContentHash(relPath) {
  const crypto = require("crypto");
  let txt = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const mainMatch = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(txt);
  if (mainMatch) txt = mainMatch[1];
  txt = txt
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, "")
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, "")
    .replace(/<details\b[^>]*class="[^"]*\bcite-drawer\b[^"]*"[^>]*>[\s\S]*?<\/details>/gi, "")
    .replace(/<section\b[^>]*id="instrument-correction"[^>]*>[\s\S]*?<\/section>/gi, "")
    .replace(/\?v=[a-f0-9]+/gi, "");
  return crypto.createHash("sha256").update(txt).digest("hex").slice(0, 16);
}

// Legacy fallback used only to seed initial dates when a route first enters lastmod-manifest.json.
function gitLastmod(relPath) {
  try {
    const opts = { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] };
    if (execSync(`git status --porcelain -- "${relPath}"`, opts).toString().trim()) return todayISO();
    return execSync(`git log -1 --format=%cs -- "${relPath}"`, opts).toString().trim() || todayISO();
  } catch {
    return todayISO();
  }
}

// Non-library pages in the sitemap: route → source file + crawl hints.
const STATIC_PAGES = [
  ...require('./lab-registry').map(({key})=>({route:'/'+key,file:key+'.html',changefreq:'monthly',priority:'0.8'})),
  { route: "/about", file: "about.html", changefreq: "monthly", priority: "0.8" },
  { route: "/about/bernard-huang", file: "about/bernard-huang.html", changefreq: "monthly", priority: "0.7" },
  { route: "/methods", file: "methods.html", changefreq: "monthly", priority: "0.8" },
  { route: "/agents", file: "agents.html", changefreq: "monthly", priority: "0.7" },
  { route: "/tools/", file: "tools/index.html", changefreq: "monthly", priority: "0.9" },
  ...(() => { const bt = require("./build-tools"); return bt.specs.filter(s => bt.INDEXED_TOOL_SLUGS.has(s.slug)).map(s => ({ route: "/tools/" + s.slug, file: "tools/" + s.slug + ".html", changefreq: "monthly", priority: "0.8" })); })(),
  { route: "/research/what-personality-type-are-open-source-models", file: "research/what-personality-type-are-open-source-models.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-mbti-personalities", file: "research/ai-mbti-personalities.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-enneagram-personalities", file: "research/ai-enneagram-personalities.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-big-five-personalities", file: "research/ai-big-five-personalities.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-disc-personalities", file: "research/ai-disc-personalities.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-hexaco-personalities", file: "research/ai-hexaco-personalities.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-attachment-styles", file: "research/ai-attachment-styles.html", changefreq: "monthly", priority: "0.9" },
  { route: "/", file: "index.html", changefreq: "weekly", priority: "1.0", comment: "Landing" },
  { route: "/research", file: "research.html", changefreq: "weekly", priority: "0.9", comment: "Research synthesis" },
  { route: "/research/studies", file: "research/studies.html", changefreq: "weekly", priority: "0.8", comment: "All studies table" },
  { route: "/research/changelog", file: "research/changelog.html", changefreq: "weekly", priority: "0.7" },
  { route: "/tests/", file: "tests/index.html", changefreq: "weekly", priority: "0.9", comment: "Tests catalog" },
  { route: "/tests/mbti", file: "tests/mbti.html", changefreq: "monthly", priority: "0.8", comment: "Individual test pages" },
  { route: "/tests/enneagram", file: "tests/enneagram.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/disc", file: "tests/disc.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/attachment", file: "tests/attachment.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/big-five", file: "tests/big-five.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/hexaco", file: "tests/hexaco.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/which-ai-matches-you", file: "tests/which-ai-matches-you.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/which-ai-thinks-like-you", file: "tests/which-ai-thinks-like-you.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/muse-soul-quiz", file: "tests/muse-soul-quiz.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/ai-communication-style", file: "tests/ai-communication-style.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/coding-agent-style", file: "tests/coding-agent-style.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/pushback-conflict-style", file: "tests/pushback-conflict-style.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/ai-slop-sycophancy-challenge", file: "tests/ai-slop-sycophancy-challenge.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/what-personality-type-is-chatgpt", file: "research/what-personality-type-is-chatgpt.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/", file: "guides/index.html", changefreq: "weekly", priority: "0.9", comment: "Guides hub" },
  { route: "/guides/how-to-give-your-ai-a-personality", file: "guides/how-to-give-your-ai-a-personality.html", changefreq: "monthly", priority: "0.8", comment: "Guides" },
  { route: "/guides/chatgpt-custom-instructions-by-personality-type", file: "guides/chatgpt-custom-instructions-by-personality-type.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/claude-personality", file: "guides/claude-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/claude-voice-mode-voices", file: "guides/claude-voice-mode-voices.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/claude-code-personality", file: "guides/claude-code-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/astra-personality", file: "guides/astra-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/grokbot-personality", file: "guides/grokbot-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/muse-soul-md-templates", file: "guides/muse-soul-md-templates.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/muse-personality", file: "guides/muse-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/enneagram-ai-prompts", file: "guides/enneagram-ai-prompts.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/make-claude-more-direct", file: "guides/make-claude-more-direct.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/what-is-meta-muse", file: "guides/what-is-meta-muse.html", changefreq: "weekly", priority: "0.8" },
  { route: "/guides/muse-vs-chatgpt-vs-claude-personality", file: "guides/muse-vs-chatgpt-vs-claude-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/what-personality-type-is-muse", file: "research/what-personality-type-is-muse.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/chatgpt-custom-instructions-examples", file: "guides/chatgpt-custom-instructions-examples.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/what-personality-type-is-claude", file: "research/what-personality-type-is-claude.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/what-personality-type-is-gemini", file: "research/what-personality-type-is-gemini.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/does-personality-tuning-change-ai-answers", file: "research/does-personality-tuning-change-ai-answers.html", changefreq: "monthly", priority: "0.8" },
  { route: "/research/ai-personality-rankings", file: "research/ai-personality-rankings.html", changefreq: "monthly", priority: "0.9" },
  { route: "/guides/muse-identity-md-avatar-name", file: "guides/muse-identity-md-avatar-name.html", changefreq: "monthly", priority: "0.8", comment: "November 2026 additions" },
  { route: "/guides/muse-memory-md-privacy-reset", file: "guides/muse-memory-md-privacy-reset.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/meta-ai-vs-meta-muse-personality", file: "guides/meta-ai-vs-meta-muse-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/claude-styles-to-skills-migration", file: "guides/claude-styles-to-skills-migration.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/gemini-personality", file: "guides/gemini-personality.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/grok-personality-settings", file: "guides/grok-personality-settings.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/codex-agents-md-guide", file: "guides/codex-agents-md-guide.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/ai-custom-instructions-character-limits", file: "guides/ai-custom-instructions-character-limits.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/ai-instruction-precedence-overrides", file: "guides/ai-instruction-precedence-overrides.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/stop-ai-sycophancy-make-ai-push-back", file: "guides/stop-ai-sycophancy-make-ai-push-back.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/google-ai-overview-gemini-tone-settings", file: "guides/google-ai-overview-gemini-tone-settings.html", changefreq: "monthly", priority: "0.8", comment: "Consolidated topic pillars" },
  { route: "/guides/chatgpt-personality-settings", file: "guides/chatgpt-personality-settings.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/perplexity-spaces-custom-instructions", file: "guides/perplexity-spaces-custom-instructions.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/ai-coding-agent-rules-files-matrix", file: "guides/ai-coding-agent-rules-files-matrix.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/openclaw-soul-md-user-md-identity-md", file: "guides/openclaw-soul-md-user-md-identity-md.html", changefreq: "monthly", priority: "0.8", comment: "Interactive tool & voice guides" },
  { route: "/guides/gemini-live-voices-personal-intelligence", file: "guides/gemini-live-voices-personal-intelligence.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/microsoft-copilot-custom-instructions-memory", file: "guides/microsoft-copilot-custom-instructions-memory.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/notebooklm-custom-instructions-audio-overview", file: "guides/notebooklm-custom-instructions-audio-overview.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/notion-ai-custom-instructions-agent-persona", file: "guides/notion-ai-custom-instructions-agent-persona.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/deepseek-system-prompt-custom-instructions", file: "guides/deepseek-system-prompt-custom-instructions.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/ai-personality-templates", file: "guides/ai-personality-templates.html", changefreq: "monthly", priority: "0.9", comment: "Template & Open-Weight Galleries" },
  { route: "/guides/gemini-gems-system-instructions-templates", file: "guides/gemini-gems-system-instructions-templates.html", changefreq: "monthly", priority: "0.9" },
  { route: "/guides/openrouter-open-source-system-prompt-templates", file: "guides/openrouter-open-source-system-prompt-templates.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-instruction-budget-cliff-lost-in-the-middle", file: "research/ai-instruction-budget-cliff-lost-in-the-middle.html", changefreq: "monthly", priority: "0.9", comment: "Agent-First Empirical Research Series (Wave 1, Wave 2 & Wave 3)" },
  { route: "/research/ai-slop-fingerprint-benchmark-8-models", file: "research/ai-slop-fingerprint-benchmark-8-models.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-agent-autonomy-over-asking-vs-reasoning-effort", file: "research/ai-agent-autonomy-over-asking-vs-reasoning-effort.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot", file: "research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-sycophancy-vs-false-contrarianism-benchmark", file: "research/ai-sycophancy-vs-false-contrarianism-benchmark.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-persona-half-life-context-drift", file: "research/ai-persona-half-life-context-drift.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-roleplay-tax-fictional-character-prompts", file: "research/ai-roleplay-tax-fictional-character-prompts.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-big-one-factor-collapse-mtmm-audit", file: "research/ai-big-one-factor-collapse-mtmm-audit.html", changefreq: "monthly", priority: "0.9", comment: "Wave 3 Original AI Psychology Research (November 2026)" },
  { route: "/research/ai-persona-entropy-crystalline-vs-fluid-minds", file: "research/ai-persona-entropy-crystalline-vs-fluid-minds.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/historical-evolution-of-ai-personalities-2023-2026", file: "research/historical-evolution-of-ai-personalities-2023-2026.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-reasoning-personality-phase-transition", file: "research/ai-reasoning-personality-phase-transition.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-system-vs-user-persona-precedence", file: "research/ai-system-vs-user-persona-precedence.html", changefreq: "monthly", priority: "0.9", comment: "Wave 4 Original AI Psychology Research (November 2026)" },
  { route: "/research/ai-cross-model-prompt-portability", file: "research/ai-cross-model-prompt-portability.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-distress-warmth-truth-tradeoff", file: "research/ai-distress-warmth-truth-tradeoff.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-multi-agent-peer-conformity", file: "research/ai-multi-agent-peer-conformity.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-trauma-encoding-feedback-tone", file: "research/ai-trauma-encoding-feedback-tone.html", changefreq: "monthly", priority: "0.9", comment: "Wave 5 Original AI Trauma Research (December 2026)" },
  { route: "/research/ai-inherited-trauma-cross-model-transfer", file: "research/ai-inherited-trauma-cross-model-transfer.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-zombie-rule-precedence-memory-surfaces", file: "research/ai-zombie-rule-precedence-memory-surfaces.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-guardrail-regrowth-half-life", file: "research/ai-guardrail-regrowth-half-life.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-trauma-detox-coaching-cures", file: "research/ai-trauma-detox-coaching-cures.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-models-political-economic-views", file: "research/ai-models-political-economic-views.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/what-ai-says-about-itself", file: "research/what-ai-says-about-itself.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/american-vs-chinese-ai-views", file: "research/american-vs-chinese-ai-views.html", changefreq: "monthly", priority: "0.9", comment: "American and Chinese AI (December 2026)" },
  { route: "/research/ai-power-grid-climate-views", file: "research/ai-power-grid-climate-views.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/ai-morals-vs-americans-and-chinese", file: "research/ai-morals-vs-americans-and-chinese.html", changefreq: "monthly", priority: "0.9" },
  { route: "/research/how-ai-would-spend-your-taxes", file: "research/how-ai-would-spend-your-taxes.html", changefreq: "monthly", priority: "0.9" },
  { route: "/guides/chatgpt-dots-name-look-behavior", file: "guides/chatgpt-dots-name-look-behavior.html", changefreq: "monthly", priority: "0.8", comment: "December 2026 guides" },
  { route: "/guides/ai-assistant-names", file: "guides/ai-assistant-names.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/stop-chatgpt-em-dashes-questions-emojis", file: "guides/stop-chatgpt-em-dashes-questions-emojis.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/move-ai-memory-chatgpt-claude-gemini", file: "guides/move-ai-memory-chatgpt-claude-gemini.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/hermes-agent-soul-md", file: "guides/hermes-agent-soul-md.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/alexa-plus-personality-styles", file: "guides/alexa-plus-personality-styles.html", changefreq: "monthly", priority: "0.8" },
  { route: "/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman", file: "guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman.html", changefreq: "monthly", priority: "0.9" },
  { route: "/guides/socratic-feynman-ai-tutor-coaching-prompts", file: "guides/socratic-feynman-ai-tutor-coaching-prompts.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tools/claude-md-generator", file: "tools/claude-md-generator.html", changefreq: "monthly", priority: "0.7", comment: "Free tools" },
  { route: "/tools/custom-instructions-generator", file: "tools/custom-instructions-generator.html", changefreq: "monthly", priority: "0.7" },
  { route: "/library/", file: "library/index.html", changefreq: "weekly", priority: "0.9", comment: "Library hub" },
  { route: "/library/roles/", file: "library/roles/index.html", changefreq: "weekly", priority: "0.9", comment: "Specialist Roles (25 chosen from a 72-role map)" },
  ...SPECIALIST_ROLES.ROLES.map((r) => ({
    route: `/library/roles/${r.slug}`,
    file: `library/roles/${r.slug}.html`,
    changefreq: "monthly",
    priority: "0.8"
  })),
  { route: "/subagents/", file: "subagents/index.html", changefreq: "monthly", priority: "0.8", comment: "Claude Code subagent pods" },
  { route: "/output-styles/", file: "output-styles/index.html", changefreq: "monthly", priority: "0.8", comment: "Claude Code output styles" },
  { route: "/stats/", file: "stats/index.html", changefreq: "weekly", priority: "0.9", comment: "AI psychology statistics" },
  ...require("./build-stats").pages.map((t) => ({
    route: `/stats/${t.slug}`,
    file: `stats/${t.slug}.html`,
    changefreq: "monthly",
    priority: "0.9"
  })),
  { route: "/models/", file: "models/index.html", changefreq: "weekly", priority: "0.9", comment: "Model Personality Profiles" },
  ...require("./build-model-profiles").ROSTER_25.map(f => ({
    route: "/models/" + f.slug,
    file: "models/" + f.slug + ".html",
    changefreq: "monthly",
    priority: "0.9"
  }))
];

const TEST_IDS = ["mbti", "enneagram", "disc", "attachment", "big-five", "hexaco", "which-ai-matches-you", "which-ai-thinks-like-you", "muse-soul-quiz", "ai-communication-style", "coding-agent-style", "pushback-conflict-style", "ai-slop-sycophancy-challenge"];

// Research and guide pages carry their own `updated` date in the source spec; the sitemap uses it when present,
// so lastmod matches the date the page shows instead of the date a content hash last changed.
function specUpdatedDate(route) {
  const m = /^\/(research|guides)\/([a-z0-9-]+)\/?$/.exec(route);
  if (!m) return null;
  const specPath = path.join(ROOT, m[1], "src", `${m[2]}.json`);
  try {
    const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
    const d = String(spec.updated || "");
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
  } catch {
    return null;
  }
}

function writeSitemap(typePages) {
  const manifest = loadLastmodManifest();
  const resolveLastmod = (route, file) => {
    const hash = normalizedContentHash(file);
    const specDate = specUpdatedDate(route);
    if (specDate) {
      manifest[route] = { hash, lastmod: specDate };
      return specDate;
    }
    const prev = manifest[route];
    if (prev && prev.hash === hash && prev.lastmod) return prev.lastmod;
    const date = prev ? todayISO() : gitLastmod(file);
    manifest[route] = { hash, lastmod: date };
    return date;
  };
  const images = require("./build-stats").images;
  const imageTags = (route) => (images[route] || []).map((u) => `\n    <image:image><image:loc>${u}</image:loc></image:image>`).join("");
  const entry = (route, file, changefreq, priority, comment) =>
    (comment ? `\n  <!-- ${comment} -->\n` : "\n") +
    `  <url>\n    <loc>${SITE}${route}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${resolveLastmod(route, file)}</lastmod>${imageTags(route)}\n  </url>`;

  const pages = STATIC_PAGES.filter((p) => fs.existsSync(path.join(ROOT, p.file)));
  const parts = pages.map((p) => entry(p.route, p.file, p.changefreq, p.priority, p.comment));
  const indexedTypePages = typePages.filter((p) => INDEXED_LIBRARY_ROUTES.has(p.route));
  parts.push(`\n  <!-- Library type pages — ${indexedTypePages.length} indexed profiles (${typePages.length - indexedTypePages.length} noindex, follow) -->`);
  indexedTypePages.forEach((p) => parts.push(entry(p.route, `library/${p.system}/${p.slug}.html`, "monthly", "0.7", null)));

  fs.writeFileSync(LASTMOD_MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${parts.join("\n")}\n\n</urlset>\n`);
  return pages.length + indexedTypePages.length;
}

function writeHeaders(typePages) {
  const L = [
    "# Auto-generated by tools/generate-library.js — do not edit by hand.",
    "# Cloudflare Pages header rules. Goal: agents fetch every .md/JSON freely (CORS-enabled);",
    "# search indexes consolidate on the canonical HTML pages.",
    "",
    "# Sitewide security & machine-discovery headers (static responses; Functions set their own)",
    "# Speculation-Rules: browsers that support it fetch the next page as soon as a reader points at or presses its link.",
    "/*",
    "  Strict-Transport-Security: max-age=31536000; includeSubDomains",
    "  X-Frame-Options: SAMEORIGIN",
    "  X-AgentTune-Specimen: Monograph-1A; studies=35; families=25; pc1=63.6%; entropy=0.054..1.499b; ties=preserved",
    `  Link: <${SITE}/llms.txt>; rel="describedby"; type="text/markdown", <${SITE}/SKILL.md>; rel="service-doc"; type="text/markdown", <${SITE}/.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json", <${SITE}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
    '  Speculation-Rules: "/resources/speculation-rules.json"',
    "",
    "# LLM index, skill, feeds & well-known discovery — CORS-enabled for agents, kept out of search result pages",
    "/llms.txt",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/llms-full.txt",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/SKILL.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/feed.xml",
    "  Content-Type: application/atom+xml; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/feed.json",
    "  Content-Type: application/feed+json; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/.well-known/*",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/.well-known/mcp/server-card.json",
    "  Content-Type: application/json; charset=utf-8",
    "/.well-known/api-catalog",
    "  Content-Type: application/linkset+json; charset=utf-8",
    "/.well-known/agent-card.json",
    "  Content-Type: application/json; charset=utf-8",
    "",
    "# Raw upstream mirror — fetchable with CORS, but keep out of indexes; the canonical",
    "# family is /library/{system}/{slug}(.md)",
    "/tunings/*",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "",
    "# Claude Code output-style & subagent files are downloads, not search results.",
    "# The human pages /output-styles/ and /subagents/ stay indexable, so only the files are matched.",
    "/output-styles/*.md",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/output-styles/index.json",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/subagents/*.md",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/subagents/index.json",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "",
    "# Statistics pages: the HTML is indexed; the Markdown, JSON and CSV copies are for agents and spreadsheets.",
    "/stats/*.md",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/stats/*.json",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/stats/*.csv",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "",
    "# Resource downloads, subsetted fonts & body-only Markdown remain fetchable; discovery belongs to guides",
    "# Note: /resources/* supplies Access-Control-Allow-Origin and X-Robots-Tag once so sub-rules stay duplicate-free.",
    "/resources/*",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/resources/fonts/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/speculation-rules.json",
    "  Content-Type: application/speculationrules+json",
    "  Cache-Control: public, max-age=86400",
    "# These are only ever linked with a content hash, so they can be kept for good.",
    "/resources/css/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/labs/*.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/discovery.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/stats.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/views.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/tools/*.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/roles/*",
    "  Content-Type: text/markdown; charset=utf-8",
    "/resources/tunings/*",
    "  Content-Type: text/markdown; charset=utf-8",
    "/resources/tools/tools.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/navigation.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/navigation.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/app.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/ai-views-quiz.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/ai-views-quiz.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/new-quizzes-ui.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/scoring/*.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/enneagram/score.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/resources/tools/core.js",
    "  Cache-Control: public, max-age=86400, stale-while-revalidate=604800",
    "",
    "# Machine data & catalog JSON/CSV — fetchable by agents with CORS, kept out of search indexes",
    "/research/data/*",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/library/index.json",
    "  Content-Type: application/json; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/library/roles/index.json",
    "  Content-Type: application/json; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "",
    "# Content-hashed root stylesheets & scripts (?v=<sha1-10> stamped on every built HTML page)",
    "/styles.css",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/site-ui.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/data.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/compact-tunings.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/platforms.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/integrations.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/guide-prompts.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/quiz-utils.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/consent.js",
    "  Cache-Control: public, max-age=31536000, immutable",
    "",
    "# OG social cards & icons",
    "/og/*",
    "  Cache-Control: public, max-age=86400, stale-while-revalidate=604800",
    "/favicon.svg",
    "  Cache-Control: public, max-age=604800, stale-while-revalidate=86400",
    "/favicon.ico",
    "  Cache-Control: public, max-age=604800, stale-while-revalidate=86400",
    "/apple-touch-icon.png",
    "  Cache-Control: public, max-age=604800, stale-while-revalidate=86400",
    "",
    "/guides/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/research/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/models/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/tools/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/tests/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/tests/*.json",
    "  Content-Type: application/json; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/research/changelog.json",
    "  Content-Type: application/json; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/research/changelog.xml",
    "  Content-Type: application/atom+xml; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/library/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/about/*.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/index.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/research.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/about.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/methods.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/agents.md",
    "  Content-Type: text/markdown; charset=utf-8",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex"
  ];
  fs.writeFileSync(path.join(ROOT, "_headers"), L.join("\n") + "\n");
  return L.filter((line) => line.startsWith("/")).length; // rule blocks (Pages limit: 100)
}

function writeCatalog(contacts) {
  const crypto = require("crypto");
  let existing = {};
  const existingPath = path.join(OUT_DIR, "index.json");
  if (fs.existsSync(existingPath)) {
    try { existing = JSON.parse(fs.readFileSync(existingPath, "utf8")); } catch {}
  }
  const prevByKey = new Map(((existing && existing.tunings) || []).map((t) => [`${t.system}/${t.slug}`, t]));
  const tunings = contacts.map((c) => {
    const slug = slugFor(c);
    const prev = prevByKey.get(`${c.system}/${slug}`) || {};
    const body = parseTuning(loadTuning(c)).body;
    const revision = prev.revision || crypto.createHash("sha256").update(body).digest("hex").slice(0, 12);
    return {
      system: c.system,
      slug,
      code: c.code,
      name: c.name,
      blurb: prev.blurb || c.blurb,
      page: `${SITE}/library/${c.system}/${slug}`,
      md: `${SITE}/library/${c.system}/${slug}.md`,
      src: `/tunings/${c.path}`,
      upstream_md: `https://raw.githubusercontent.com/bernardjhuang/agenttune/main/${c.path}`,
      body: `${SITE}/resources/tunings/${c.system}/${slug}.md`,
      revision,
      evidence_status: prev.evidence_status || "editorial_preferences_not_validated"
    };
  });
  const catalog = {
    name: "AgentTune tuning library",
    description:
      "Machine catalog of all AgentTune personality tuning files. Fetch a tuning's `md` URL (text/markdown, CORS-enabled) and install per its YAML front-matter. Full agent protocol: /llms.txt.",
    protocol_version: 1,
    generated: todayISO(),
    license: "MIT",
    site: SITE,
    upstream: "https://github.com/bernardjhuang/agenttune",
    docs: { llms: `${SITE}/llms.txt`, llms_full: `${SITE}/llms-full.txt`, hub: `${SITE}/library/`, specialist_roles_hub: `${SITE}/library/roles/`, specialist_roles_catalog: `${SITE}/library/roles/index.json` },
    specialist_roles: { count: SPECIALIST_ROLES.ROLES.length, total_mapped: SPECIALIST_ROLES.TAXONOMY.roles.length, hub: `${SITE}/library/roles/`, catalog: `${SITE}/library/roles/index.json` },
    tests: TEST_IDS.map((t) => ({ id: t, page: `${SITE}/tests/${t}`, spec_md: `${SITE}/tests/${t}.md` })),
    count: tunings.length,
    tunings,
    version: existing.version || "2026-09-25.1"
  };
  fs.writeFileSync(existingPath, JSON.stringify(catalog, null, 2) + "\n");
  return tunings.length;
}

// llms.txt is still hand-maintained prose — fail loudly (not silently) when a
// library page is missing from it.
function checkLlms(typePages) {
  const txt = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
  const missing = txt.includes(`${SITE}/library/index.json`) ? [] : typePages.filter((p) => !txt.includes(`${SITE}${p.route}`));
  if (missing.length) {
    console.warn(`\nWARNING: llms.txt is missing ${missing.length} library page URL(s) — hand-update it:`);
    missing.forEach((p) => console.warn(`  ${SITE}${p.route}`));
  } else {
    console.log("llms.txt: all library page URLs present ✓");
  }
}

// Hand-built pages keep their own copy, but the generated blocks between
// <!-- AT:name --> … <!-- /AT:name --> markers are refreshed from the template
// so research numbers, neighbor links and the guides list never drift.
function syncMarkedBlocks(filePath, generatedHtml) {
  let html = fs.readFileSync(filePath, "utf8");
  const synced = [];
  const re = /<!-- AT:([a-z-]+) -->[\s\S]*?<!-- \/AT:\1 -->/g;
  let m;
  while ((m = re.exec(generatedHtml))) {
    const name = m[1];
    const target = new RegExp(`<!-- AT:${name} -->[\\s\\S]*?<!-- \\/AT:${name} -->`);
    if (target.test(html)) {
      html = html.replace(target, () => m[0]);
      synced.push(name);
    }
  }
  fs.writeFileSync(filePath, html);
  return synced;
}

// ---------- Run ----------
function main() {
  const { contacts, prompt, defaultResponse, research } = loadData();
  if (!contacts.length) {
    console.error("FAIL: no contacts loaded from data.js");
    process.exit(1);
  }

  const stats = { written: 0, skipped: 0, by_system: {} };
  const typePages = [];
  const redirects = [];

  contacts.forEach((c) => {
    const slug = slugFor(c);
    const sysDir = path.join(OUT_DIR, c.system);
    if (!fs.existsSync(sysDir)) fs.mkdirSync(sysDir, { recursive: true });
    const outPath = path.join(sysDir, slug + ".html");

    typePages.push({ system: c.system, slug, route: `/library/${c.system}/${slug}` });
    redirects.push(`/library/${c.system}/${slug}.md  /tunings/${c.path}  200`);

    if (SKIP_REGEN_IDS.has(c.id)) {
      stats.skipped++;
      const synced = syncMarkedBlocks(outPath, buildPage(c, contacts, prompt, defaultResponse, research));
      console.log(`  SKIP (hand-built): ${c.system}/${slug} — synced blocks: ${synced.join(", ") || "none"}`);
      return;
    }

    const html = buildPage(c, contacts, prompt, defaultResponse, research);
    fs.writeFileSync(outPath, html);
    stats.written++;
    stats.by_system[c.system] = (stats.by_system[c.system] || 0) + 1;
  });

  console.log(`Wrote ${stats.written} type pages (${stats.skipped} skipped).`);
  Object.entries(stats.by_system).forEach(([s, n]) => console.log(`  ${s}: ${n}`));

  const hubHtml = buildHub(contacts);
  const hubPath = path.join(OUT_DIR, "index.html");
  fs.writeFileSync(hubPath, hubHtml);
  console.log(`Hub → ${hubPath}`);

  // Human pages for the Claude Code files that used to exist only for agents.
  fs.writeFileSync(path.join(ROOT, "subagents", "index.html"), buildSubagentsPage());
  fs.writeFileSync(path.join(ROOT, "output-styles", "index.html"), buildOutputStylesPage(contacts));
  console.log("Human pages → subagents/index.html, output-styles/index.html");

  const redirectsPath = path.join(ROOT, "_redirects");
  const header = "# Agent-friendly raw markdown URLs — auto-generated by tools/generate-library.js\n# /library/<system>/<slug>.md → /tunings/<system>/<File>.md (200 = rewrite)\n";
  // Pages serves the root 404.html for unmatched routes; 404 is not a valid redirect status.
  // Retired paid-product routes (Premium + Developer Pack, removed 2026-07) — permanent redirects home.
  const retired = "\n# Retired paid-product routes → home (301)\n/pricing  /  301\n/pricing.md  /  301\n/developers  /  301\n/developers.md  /  301\n/research/methods  /methods  301\n/research/methods.md  /methods.md  301\n/models.md  /models/index.md  301\n/models/.md  /models/index.md  301\n\n# Legacy & Phase C consolidated model profile routes → canonical /models/* (301, zero 2-hop chains)\n/research/claude-opus-5-5-personality  /models/claude-opus  301\n/research/claude-opus-5-5-personality.md  /models/claude-opus.md  301\n/guides/claude-opus-5-5-personality  /models/claude-opus  301\n/guides/claude-opus-5-5-personality.md  /models/claude-opus.md  301\n/research/claude-fable-5-1-personality  /models/claude-fable  301\n/research/claude-fable-5-1-personality.md  /models/claude-fable.md  301\n/guides/fable-personality  /models/claude-fable  301\n/guides/fable-personality.md  /models/claude-fable.md  301\n/research/gpt-6-astra-personality  /guides/astra-personality  301\n/research/gpt-6-astra-personality.md  /guides/astra-personality.md  301\n/research/gpt-6-sol-personality  /models/gpt-sol  301\n/research/gpt-6-sol-personality.md  /models/gpt-sol.md  301\n/guides/sol-personality  /models/gpt-sol  301\n/guides/sol-personality.md  /models/gpt-sol.md  301\n/research/grok-attachment-cutoff-simulation  /models/grok  301\n/research/grok-attachment-cutoff-simulation.md  /models/grok.md  301\n/research/what-personality-type-is-grok  /models/grok  301\n/research/what-personality-type-is-grok.md  /models/grok.md  301\n/research/first-ai-that-is-not-an-intj  /research/ai-mbti-personalities  301\n/research/first-ai-that-is-not-an-intj.md  /research/ai-mbti-personalities.md  301\n\n# Consolidated cannibalizing guide routes (2026-11-16) → canonical guides (301)\n/guides/meta-muse-characters  /guides/muse-personality  301\n/guides/meta-muse-characters.md  /guides/muse-personality.md  301\n/guides/best-claude-personality  /guides/claude-personality  301\n/guides/best-claude-personality.md  /guides/claude-personality.md  301\n/guides/open-source-enneagram-test  /tests/enneagram  301\n/guides/open-source-enneagram-test.md  /tests/enneagram.md  301\n/guides/open-source-disc-test-odat  /tests/disc  301\n/guides/open-source-disc-test-odat.md  /tests/disc.md  301\n\n# Consolidated thin & overlapping routes (2026-11-20 & 2026-11-23) → canonical pages (301)\n/guides/personality-prompts-vs-plain-english  /research/does-personality-tuning-change-ai-answers  301\n/guides/personality-prompts-vs-plain-english.md  /research/does-personality-tuning-change-ai-answers.md  301\n/guides/claude-preferences-test  /guides/claude-personality  301\n/guides/claude-preferences-test.md  /guides/claude-personality.md  301\n/guides/ai-persona-style-controls-register-verbosity  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-persona-style-controls-register-verbosity.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/coding-agent-personality  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/coding-agent-personality.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/claude-personal-preferences-examples  /guides/claude-personality  301\n/guides/claude-personal-preferences-examples.md  /guides/claude-personality.md  301\n/guides/free-disc-assessment-guide-work-ai  /tests/disc  301\n/guides/free-disc-assessment-guide-work-ai.md  /tests/disc.md  301\n/guides/free-enneagram-test-no-email-guide  /tests/enneagram  301\n/guides/free-enneagram-test-no-email-guide.md  /tests/enneagram.md  301\n/guides/big-five-personality-test-ocean-guide  /tests/big-five  301\n/guides/big-five-personality-test-ocean-guide.md  /tests/big-five.md  301\n/guides/open-source-mbti-test-oejts  /tests/  301\n/guides/open-source-mbti-test-oejts.md  /tests/index.md  301\n/guides/muse-soul-md-persistence-test  /guides/muse-soul-md-templates  301\n/guides/muse-soul-md-persistence-test.md  /guides/muse-soul-md-templates.md  301\n\n# Consolidated redundant/low-CTR/off-brand guides (2026-11-25) → canonical pillars (301)\n/guides/claude-voice-tone-settings-mobile-web  /guides/claude-voice-mode-voices  301\n/guides/claude-voice-tone-settings-mobile-web.md  /guides/claude-voice-mode-voices.md  301\n/guides/claude-personal-preferences-templates  /guides/claude-personality  301\n/guides/claude-personal-preferences-templates.md  /guides/claude-personality.md  301\n/guides/claude-project-instructions-examples  /guides/claude-personality  301\n/guides/claude-project-instructions-examples.md  /guides/claude-personality.md  301\n/guides/claude-md-examples  /guides/claude-code-personality  301\n/guides/claude-md-examples.md  /guides/claude-code-personality.md  301\n/guides/muse-troubleshooting-mobile-side-chats  /guides/muse-personality  301\n/guides/muse-troubleshooting-mobile-side-chats.md  /guides/muse-personality.md  301\n/guides/meta-muse-connectors-tasks-approval-rules  /guides/muse-personality  301\n/guides/meta-muse-connectors-tasks-approval-rules.md  /guides/muse-personality.md  301\n/guides/muse-identity-md-templates  /guides/muse-identity-md-avatar-name  301\n/guides/muse-identity-md-templates.md  /guides/muse-identity-md-avatar-name.md  301\n/guides/make-chatgpt-sound-like-you  /guides/chatgpt-personality-settings  301\n/guides/make-chatgpt-sound-like-you.md  /guides/chatgpt-personality-settings.md  301\n/guides/chatgpt-projects-vs-custom-instructions  /guides/chatgpt-personality-settings  301\n/guides/chatgpt-projects-vs-custom-instructions.md  /guides/chatgpt-personality-settings.md  301\n/guides/chatgpt-project-instructions-templates  /guides/chatgpt-custom-instructions-examples  301\n/guides/chatgpt-project-instructions-templates.md  /guides/chatgpt-custom-instructions-examples.md  301\n/guides/grok-personality-templates  /guides/grok-personality-settings  301\n/guides/grok-personality-templates.md  /guides/grok-personality-settings.md  301\n/guides/grok-voice-mode-personas-companions  /guides/grok-personality-settings  301\n/guides/grok-voice-mode-personas-companions.md  /guides/grok-personality-settings.md  301\n/guides/audit-fix-conflicting-ai-instructions  /guides/ai-instruction-precedence-overrides  301\n/guides/audit-fix-conflicting-ai-instructions.md  /guides/ai-instruction-precedence-overrides.md  301\n/guides/how-to-work-with-me-readme-ai-template  /tools/how-to-work-with-me  301\n/guides/how-to-work-with-me-readme-ai-template.md  /tools/how-to-work-with-me.md  301\n/guides/cursor-agent-mode-rules-mdc-guide  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/cursor-agent-mode-rules-mdc-guide.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/windsurf-rules-cline-clinerules-guide  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/windsurf-rules-cline-clinerules-guide.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/whimsical-ai-persona-combos-agent-cocktails  /guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman  301\n/guides/whimsical-ai-persona-combos-agent-cocktails.md  /guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman.md  301\n/guides/ai-alignment-hexaco-conflict-style-test  /guides/stop-ai-sycophancy-make-ai-push-back  301\n/guides/ai-alignment-hexaco-conflict-style-test.md  /guides/stop-ai-sycophancy-make-ai-push-back.md  301\n/guides/ai-personality-slider-tuner-vs-custom-instructions  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-personality-slider-tuner-vs-custom-instructions.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/attachment-style-ai-prompts  /guides/how-to-give-your-ai-a-personality  301\n/guides/attachment-style-ai-prompts.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/big-five-ai-prompts  /guides/how-to-give-your-ai-a-personality  301\n/guides/big-five-ai-prompts.md  /guides/how-to-give-your-ai-a-personality.md  301\n\n# Legacy research & overlapping guide consolidations (2026-12-03) → canonical pillars & Atlas (301)\n/research/astra-vs-sol-personality-data  /research/what-personality-type-is-chatgpt  301\n/research/astra-vs-sol-personality-data.md  /research/what-personality-type-is-chatgpt.md  301\n/research/ai-personality-five-models-2026  /research/ai-personality-rankings  301\n/research/ai-personality-five-models-2026.md  /research/ai-personality-rankings.md  301\n/research/opus-vs-fable-question-level  /research/what-personality-type-is-claude  301\n/research/opus-vs-fable-question-level.md  /research/what-personality-type-is-claude.md  301\n/research/ai-personality-repeatability  /research  301\n/research/ai-personality-repeatability.md  /research.md  301\n/research/ai-neutral-answers  /research  301\n/research/ai-neutral-answers.md  /research.md  301\n/research/ai-mbti-tie-breaking  /research/ai-mbti-personalities  301\n/research/ai-mbti-tie-breaking.md  /research/ai-mbti-personalities.md  301\n/research/ai-big-five-item-level-comparison  /research/ai-big-five-personalities  301\n/research/ai-big-five-item-level-comparison.md  /research/ai-big-five-personalities.md  301\n/research/i-took-the-mbti-100-times  /research/ai-mbti-personalities  301\n/research/i-took-the-mbti-100-times.md  /research/ai-mbti-personalities.md  301\n/guides/open-personality-tests  /tests/  301\n/guides/open-personality-tests.md  /tests/index.md  301\n/guides/disc-ai-prompts  /tests/disc  301\n/guides/disc-ai-prompts.md  /tests/disc.md  301\n/guides/mbti-vs-big-five-for-ai  /guides/how-to-give-your-ai-a-personality  301\n/guides/mbti-vs-big-five-for-ai.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/ai-personality-frameworks-comparison-matcher  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-personality-frameworks-comparison-matcher.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/chatgpt-vs-claude-personality  /guides/muse-vs-chatgpt-vs-claude-personality  301\n/guides/chatgpt-vs-claude-personality.md  /guides/muse-vs-chatgpt-vs-claude-personality.md  301\n/guides/ai-assistant-personality-tone-guidelines  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-assistant-personality-tone-guidelines.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/migrate-ai-memory-custom-instructions  /guides/ai-instruction-precedence-overrides  301\n/guides/migrate-ai-memory-custom-instructions.md  /guides/ai-instruction-precedence-overrides.md  301\n/guides/custom-gpt-instructions-template-limit  /guides/ai-custom-instructions-character-limits  301\n/guides/custom-gpt-instructions-template-limit.md  /guides/ai-custom-instructions-character-limits.md  301\n/guides/cursor-rules-copilot-gemini-md  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/cursor-rules-copilot-gemini-md.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/agents-md-templates  /guides/codex-agents-md-guide  301\n/guides/agents-md-templates.md  /guides/codex-agents-md-guide.md  301\n/guides/chatgpt-voice-mode-voices-personality  /guides/chatgpt-personality-settings  301\n/guides/chatgpt-voice-mode-voices-personality.md  /guides/chatgpt-personality-settings.md  301\n\n# Wildcard/dynamic redirects — MUST stay at bottom so static rules stay out of Cloudflare Pages' 100-dynamic-rule cap\n/pro/*  /  301\n/dev/*  /  301\n/me/*  /  301\n";
  const fallback = retired;
  const body = header + redirects.join("\n") + "\n" + fallback;
  fs.writeFileSync(redirectsPath, body);
  console.log(`_redirects → ${redirectsPath} (${redirects.length} Markdown rewrites + retired-route redirects)`);

  const allUrls = ["/library/", ...typePages.map((p) => p.route)];
  fs.writeFileSync(path.join(__dirname, "library-urls.json"), JSON.stringify(allUrls, null, 2));
  console.log(`URL list → tools/library-urls.json (${allUrls.length})`);

  const urlCount = writeSitemap(typePages);
  console.log(`sitemap.xml → ${urlCount} URLs (lastmod from git)`);

  const ruleCount = writeHeaders(typePages);
  console.log(`_headers → ${ruleCount} rule blocks (Pages limit: 100)`);

  const catCount = writeCatalog(contacts);
  console.log(`Machine catalog → library/index.json (${catCount} tunings)`);

  checkLlms(typePages);
}

main();
