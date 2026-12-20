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
      shortLabel: `${pole}-${dimCap}`          // "high-Openness"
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
    <section class="lib-v2-section" id="default">
      <div class="lib-v2-section-eyebrow">Research context</div>
      <h2 class="lib-v2-section-h">${escHtml(grammar.shortLabel.charAt(0).toUpperCase() + grammar.shortLabel.slice(1))} and the <em>research context.</em></h2>
      <p class="lib-v2-section-lede">${escHtml(gap.lede)}</p>
      ${gap.html}
    </section>
` : "";

  const nearSection = near ? `
    <section class="lib-v2-section" id="neighbors">
      <div class="lib-v2-section-eyebrow">Close, but not this</div>
      <h2 class="lib-v2-section-h">The closest tunings, and <em>what changes.</em></h2>
      <p class="lib-v2-section-lede">${near.lede}</p>
      ${near.html}
      <p class="lib-ctx-source">Not sure of your type? Take the <a href="${testLink.href}">${escHtml(testLink.label)}</a>. It runs in your browser and links to the matching file. More on using ${escHtml(sysLabel)} with AI: <a href="${fwGuide.href}">${escHtml(fwGuide.label)}</a>.</p>
    </section>
` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(pageTitle)}</title>
  <meta name="description" content="${escAttr(metaDesc)}" />${INDEXED_LIBRARY_ROUTES.has(route) ? "" : `\n  <meta name="robots" content="noindex, follow" />`}

  <meta property="og:title" content="${escAttr(`${displayCode} — ${displayName}`)}" />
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
  <meta name="twitter:title" content="${escAttr(`${displayCode} — ${displayName}`)}" />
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
      --lib-accent-66: ${hexToRgba(accent, 0.4)};
    }

    /* v2 reference styles */
    .lib-v2-positioning { font-family: var(--font-serif); font-style: italic; font-size: 19px; line-height: 1.45; color: var(--lib-accent-text); letter-spacing: -0.005em; margin: 32px 0 14px; }
    .lib-v2-trust { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--muted); padding: 16px 20px; border-left: 3px solid var(--lib-accent-55); background: var(--lib-accent-22); border-radius: 0 4px 4px 0; margin: 18px 0 0; }
    .lib-v2-trust strong { color: var(--ink); font-weight: 500; }

    /* Anchor nav — placed right under the hero */
    .lib-v2-anchors {
      position: sticky; top: 0; z-index: 50;
      background: var(--bg);
      margin: 24px -32px 0;
      padding: 14px 32px;
      display: flex; gap: 28px; overflow-x: auto; scrollbar-width: thin;
    }
    .lib-v2-anchor { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); text-decoration: none; padding: 6px 0; border-bottom: 2px solid transparent; white-space: nowrap; transition: color 0.12s ease, border-color 0.12s ease; }
    .lib-v2-anchor:hover { color: var(--ink); }
    .lib-v2-anchor.is-active { color: var(--lib-accent-text); border-bottom-color: var(--lib-accent-text); }
    .lib-v2-anchor.is-file { text-transform: none; letter-spacing: 0.02em; font-weight: 600; }
    .lib-v2-anchor.is-file::before { content: "●"; color: var(--lib-accent-text); margin-right: 6px; font-size: 8px; vertical-align: middle; }

    .lib-v2-section { margin-top: 56px; scroll-margin-top: 80px; }
    .lib-v2-section-eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--lib-accent-text); margin-bottom: 8px; }
    .lib-v2-section-h { font-family: var(--font-serif); font-size: 32px; font-weight: 500; letter-spacing: -0.012em; line-height: 1.1; color: var(--ink); margin: 0 0 8px; }
    .lib-v2-section-h em { color: var(--lib-accent-text); font-style: italic; }
    .lib-v2-section-lede { font-family: var(--font-serif); font-style: italic; font-size: 16px; color: var(--muted); line-height: 1.55; margin: 0 0 28px; max-width: 680px; }

    .lib-v2-demo { background: #fff; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
    .lib-v2-demo-prompt { padding: 22px 28px; background: var(--lib-accent-22); border-bottom: 1px solid var(--border); }
    .lib-v2-demo-prompt-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.20em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
    .lib-v2-demo-prompt-text { font-family: var(--font-serif); font-size: 18px; line-height: 1.4; color: var(--ink); margin: 0; }
    .lib-v2-demo-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .lib-v2-demo-panel { padding: 24px 28px; }
    .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: 1px solid var(--border); }
    .lib-v2-demo-panel-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 12px; }
    .lib-v2-demo-panel.is-generic .lib-v2-demo-panel-label { color: var(--muted); }
    .lib-v2-demo-panel.is-tuned   .lib-v2-demo-panel-label { color: var(--lib-accent-text); font-weight: 600; }
    .lib-v2-demo-response { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--ink); white-space: pre-wrap; margin: 0; }
    .lib-v2-demo-panel.is-generic .lib-v2-demo-response { color: var(--muted); }
    .lib-v2-demo-why { padding: 16px 28px; border-top: 1px solid var(--border); font-family: var(--font-serif); font-style: italic; font-size: 14px; color: var(--muted); background: var(--surface); }
    .lib-v2-demo-why strong { color: var(--ink); font-weight: 500; font-style: normal; }

    .lib-v2-summary { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px; }
    .lib-v2-summary li {
      position: relative;
      padding-left: 32px;
      font-family: var(--font-serif);
      font-size: 17px;
      line-height: 1.55;
      color: var(--inkSoft, var(--ink));
    }
    .lib-v2-summary li::before {
      content: "→";
      position: absolute;
      left: 0;
      top: 0;
      color: var(--lib-accent-text);
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: 17px;
      line-height: 1.55;
    }
    .lib-v2-summary strong { color: var(--ink); font-weight: 600; }

    .lib-v2-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    .lib-v2-card { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 22px 24px; }
    .lib-v2-card-eyebrow { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--lib-accent-text); font-weight: 600; margin-bottom: 10px; }
    .lib-v2-card-h { font-family: var(--font-serif); font-size: 18px; font-weight: 500; letter-spacing: -0.005em; color: var(--ink); margin: 0 0 10px; }
    .lib-v2-card-body { font-family: var(--font-serif); font-size: 15px; line-height: 1.6; color: var(--inkSoft, #4a4538); margin: 0; }
    .lib-v2-card-body em { font-style: italic; color: var(--ink); background: var(--lib-accent-22); padding: 0 4px; border-radius: 2px; }

    /* Agent jump-link buttons — sit between trust block and § I */
    .lib-v2-jump { margin-top: 28px; }
    .lib-v2-jump-eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--lib-accent-text); font-weight: 600; margin-bottom: 14px; }
    .lib-v2-jump-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .lib-v2-jump-btn {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 18px;
      cursor: pointer;
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px;
      transition: all 0.15s ease;
      text-align: left;
      font-family: inherit;
    }
    .lib-v2-jump-btn:hover {
      border-color: var(--lib-accent-text);
      background: var(--lib-accent-22);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(91,77,192,0.10);
    }
    .lib-v2-jump-name { font-family: var(--font-sans); font-size: 14px; font-weight: 500; color: var(--ink); }
    .lib-v2-jump-tag {
      font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--lib-accent-text);
      background: var(--lib-accent-22);
      padding: 3px 8px; border-radius: 3px;
      font-weight: 600;
      flex-shrink: 0;
    }
    @media (max-width: 720px) {
      .lib-v2-jump-grid { grid-template-columns: 1fr; }
    }

    /* === Editor — VS Code window aesthetic === */
    .c-editor { background: #1e1b18; border-radius: 10px; overflow: hidden; box-shadow: 0 20px 60px rgba(26,24,23,0.22), 0 4px 14px rgba(26,24,23,0.10); border: 1px solid #3a3530; margin-top: 18px; }
    .c-titlebar { background: #2d2925; padding: 10px 16px; display: flex; align-items: center; gap: 14px; border-bottom: 1px solid #3a3530; }
    .c-dots { display: flex; gap: 7px; }
    .c-dots span { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .c-dots span:nth-child(1) { background: #ff5f57; }
    .c-dots span:nth-child(2) { background: #febc2e; }
    .c-dots span:nth-child(3) { background: #28c840; }
    .c-titlebar-label { flex: 1; text-align: center; font-family: var(--font-mono); font-size: 12px; color: rgba(255,255,255,0.55); letter-spacing: 0.04em; }
    .c-tabs { background: #2d2925; padding: 0 8px; display: flex; align-items: flex-end; border-bottom: 1px solid #3a3530; }
    .c-tab { padding: 8px 16px 10px; font-family: var(--font-mono); font-size: 12px; color: rgba(255,255,255,0.5); background: transparent; border: 1px solid transparent; border-bottom: none; border-radius: 4px 4px 0 0; display: flex; align-items: center; gap: 8px; }
    .c-tab.is-active { background: #1e1b18; color: #fff; border-color: #3a3530; border-bottom: 1px solid #1e1b18; margin-bottom: -1px; }
    .c-tab-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--lib-accent); }
    .c-tab-close { color: rgba(255,255,255,0.3); cursor: pointer; padding: 0 4px; }
    .c-editor-body { display: grid; grid-template-columns: 56px minmax(0, 1fr); font-family: var(--font-mono); font-size: 13px; line-height: 1.75; }
    .c-editor-body::-webkit-scrollbar { width: 8px; }
    .c-editor-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
    .c-gutter { padding: 22px 12px 22px 16px; text-align: right; color: rgba(255,255,255,0.55); background: #1e1b18; user-select: none; border-right: 1px solid #2d2925; }
    .c-gutter span { display: block; }
    .c-code { padding: 22px 24px; white-space: pre-wrap; overflow-wrap: anywhere; min-width: 0; color: rgba(255,255,255,0.88); }
    .c-code .c-h1 { color: #ff8b6d; }
    .c-code .c-h2 { color: #b4a7ff; font-weight: 600; }
    .c-code .c-bullet-key { color: #ffd580; font-weight: 600; }
    .prompt-modifiers { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 14px 0; }
    .prompt-modifiers-label { font-family: var(--font-mono); font-size: 11px; color: var(--muted); margin-right: 4px; }
    .prompt-mod-btn.is-active { background: var(--ink, #1a1817); color: #fff; border-color: var(--ink, #1a1817); }
    .c-statusbar { background: var(--lib-accent-text, #9f4427); padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 11px; color: rgba(255,255,255,0.95); letter-spacing: 0.04em; }
    .c-statusbar-left { display: flex; align-items: center; gap: 16px; }
    .c-statusbar-actions { display: flex; gap: 8px; }
    .c-status-btn { background: rgba(0,0,0,0.12); color: #fff; border: none; font-family: var(--font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; padding: 6px 12px; border-radius: 3px; cursor: pointer; transition: background 0.12s ease; }
    .c-status-btn:hover { background: rgba(0,0,0,0.22); }
    .c-status-btn.is-strong { background: #fff; color: var(--lib-accent-text); }

    @media (max-width: 720px) {
      .c-editor-body { grid-template-columns: 36px minmax(0, 1fr); }
      .c-gutter { padding: 18px 8px 18px 12px; font-size: 11px; }
      .c-code { padding: 18px 16px; font-size: 12px; }
    }

    @media (max-width: 720px) {
      .lib-v2-demo-grid { grid-template-columns: 1fr; }
      .lib-v2-demo-panel + .lib-v2-demo-panel { border-left: none; border-top: 1px solid var(--border); }
      .lib-v2-cards { grid-template-columns: 1fr; }
      .lib-v2-anchors { margin-left: -20px; margin-right: -20px; padding: 12px 20px; gap: 20px; }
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
      <span class="crumb-current" aria-current="page">${escHtml(displayCode)}</span>
    </nav>

    <!-- HERO SECTION -->
    <header class="lib-header">
      <div class="lib-avatar">${escHtml(avatarChars)}</div>
      <div class="lib-header-text">
        <h1 class="lib-code">${escHtml(displayCode)} <span class="lib-code-sub">${escHtml(h1Sub)}</span></h1>
        <div class="lib-name">${namePrefix}<em>${escHtml(displayName)}</em></div>
      </div>
    </header>

    <!-- Anchor nav — immediately below the hero header -->
    <nav class="lib-v2-anchors" aria-label="Sections">
      <a class="lib-v2-anchor is-file is-active" href="#editor">${escHtml(downloadFilename)}</a>
      <a class="lib-v2-anchor" href="#demo">See it</a>
      <a class="lib-v2-anchor" href="#tune">For your AI</a>
      <a class="lib-v2-anchor" href="#default">Research context</a>
      <a class="lib-v2-anchor" href="#talk-to">For humans</a>
      <a class="lib-v2-anchor" href="#this-is-me">If this is you</a>
      <a class="lib-v2-anchor" href="#neighbors">Neighbors</a>
      <a class="lib-v2-anchor" href="#install">Install</a>
    </nav>

    <div class="lib-blurb-wrap" style="margin-top: 24px;">
      <p class="lib-blurb">${escHtml(c.blurb)}</p>
    </div>

    <p class="lib-v2-positioning">Use this template as a starting draft. Keep the rules that help and delete any line that gets in your way.</p>

    <!-- THE EDITOR — VS Code-style window between positioning and trust -->
    <article class="c-editor" id="editor">
      <div class="c-titlebar">
        <div class="c-dots"><span></span><span></span><span></span></div>
        <div class="c-titlebar-label">${escHtml(editorFilename)}</div>
        <div style="width: 50px;"></div>
      </div>
      <div class="c-tabs">
        <div class="c-tab is-active">
          <span class="c-tab-dot"></span>
          ${escHtml(downloadFilename)}
          <span class="c-tab-close">×</span>
        </div>
      </div>
      <div class="c-editor-body" tabindex="0" aria-label="Tuning file">
        <div class="c-gutter" aria-hidden="true">
          ${gutter}
        </div>
        <pre class="c-code">${editorCode}</pre>
      </div>
      <div class="c-statusbar">
        <div class="c-statusbar-left">
          <span>● ${escHtml(downloadFilename)}</span>
          <span>Markdown · UTF-8 · MIT</span>
        </div>
        <div class="c-statusbar-actions">
          <button class="c-status-btn" id="c-dl" type="button">↓ Download</button>
          <button class="c-status-btn is-strong" id="c-copy" type="button">⌘C · Copy base tuning</button>
        </div>
      </div>
    </article>

    <p class="lib-v2-trust"><strong>Editable communication rules — not a diagnosis.</strong> Start with this template and cut or rewrite any line that doesn't match how you work.</p>

    <section class="lib-v2-jump" aria-label="Choose a model for your prompt">
      <div class="lib-v2-jump-eyebrow">Jump to a model preset ↑</div>
      <div class="lib-v2-jump-grid">
        <button class="lib-v2-jump-btn" data-prompt-model="muse" type="button"><span class="lib-v2-jump-name">Muse</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="astra-6" type="button"><span class="lib-v2-jump-name">Astra 6</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="fable-5-1" type="button"><span class="lib-v2-jump-name">Fable 5.1</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="sol-6" type="button"><span class="lib-v2-jump-name">Sol 6</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="opus-5-5" type="button"><span class="lib-v2-jump-name">Opus 5.5</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="gemini-neon" type="button"><span class="lib-v2-jump-name">Gemini Neon</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="grok-4-7" type="button"><span class="lib-v2-jump-name">Grok 4.7</span><span class="lib-v2-jump-tag">Prompt</span></button>
        <button class="lib-v2-jump-btn" data-prompt-model="deepseek-v4" type="button"><span class="lib-v2-jump-name">DeepSeek V4</span><span class="lib-v2-jump-tag">Prompt</span></button>
      </div>
      <p class="lib-ctx-guides"><a href="#install">All apps, files, and APIs ↑</a></p>
    </section>

    <section class="lib-v2-section" id="demo">
      <div class="lib-v2-section-eyebrow">See it</div>
      <h2 class="lib-v2-section-h">The same question. <em>Two answers.</em></h2>
      <p class="lib-v2-section-lede">Side-by-side example showing how these rules change an AI's reply structure.</p>

      <div class="lib-v2-demo">
        <div class="lib-v2-demo-prompt">
          <div class="lib-v2-demo-prompt-label">You ask</div>
          <p class="lib-v2-demo-prompt-text">"${escHtml(prompt)}"</p>
        </div>
        <div class="lib-v2-demo-grid">
          <div class="lib-v2-demo-panel is-generic">
            <div class="lib-v2-demo-panel-label">Generic AI</div>
            <p class="lib-v2-demo-response">${escHtml(defaultResponse)}</p>
          </div>
          <div class="lib-v2-demo-panel is-tuned">
            <div class="lib-v2-demo-panel-label">${escHtml(displayCode)}-tuned</div>
            <p class="lib-v2-demo-response">${escHtml(tunedResp)}</p>
          </div>
        </div>
        <div class="lib-v2-demo-why">
          <strong>Intended difference:</strong> ${escHtml(demoWhy)}
        </div>
      </div>
    </section>

    <section class="lib-v2-section" id="tune">
      <div class="lib-v2-section-eyebrow">For your AI</div>
      <h2 class="lib-v2-section-h">The tuning, in <em>plain English.</em></h2>
      <p class="lib-v2-section-lede">Optional preferences to try. Keep the ones that fit and edit the rest.</p>

      <ul class="lib-v2-summary">
${summaryLis}
      </ul>

    </section>

    <!-- AT:default -->${gapSection}    <!-- /AT:default -->

    <section class="lib-v2-section" id="talk-to">
      <div class="lib-v2-section-eyebrow">For humans</div>
      <h2 class="lib-v2-section-h">How to talk to ${grammar.article} <em>${escHtml(grammar.label)}.</em></h2>
      <p class="lib-v2-section-lede">Four situations that come up over and over again. Concrete moves, not abstract principles.</p>

      <div class="lib-v2-cards">${humanCardsHtml}
      </div>
    </section>

    <section class="lib-v2-section" id="this-is-me">
      <div class="lib-v2-section-eyebrow">If this is you</div>
      <h2 class="lib-v2-section-h">How to <em>explain yourself</em> outward.</h2>
      <p class="lib-v2-section-lede">The other direction. What ${escHtml(grammar.plural)} sound like to other types — and how to bridge the gap when it matters.</p>

      <div class="lib-v2-cards">${outwardCardsHtml}
      </div>
    </section>

    <!-- AT:neighbors -->${nearSection}    <!-- /AT:neighbors -->

    <section class="lib-v2-section lib-agents" id="install">
      <div class="lib-v2-section-eyebrow">Set up</div>
      <h2 class="lib-v2-section-h">Use this template <em>in your app.</em></h2>
      <p class="lib-v2-section-lede">Choose your app, review the text, then copy it.</p>
<div id="integration-deep" data-integration-deep></div>
      <!-- AT:guides --><p class="lib-ctx-guides">Step-by-step guides: ${INSTALL_GUIDES.map((g) => `<a href="${g.href}">${escHtml(g.label)}</a>`).join(" · ")}</p><!-- /AT:guides -->
    </section>

    <details class="lib-agent-instructions" aria-label="Agent install instructions" style="margin-top: 56px;">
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

    <section class="lib-related" style="margin-top: 56px;">
      <div class="lib-eyebrow">You might also browse</div>
      <div class="lib-related-pills">
        ${relatedHtml}
        <a class="lib-related-pill is-all" href="${relatedAllUrl}">${escHtml(relatedAllLabel)} →</a>
      </div>
    </section>

  </main>
    <footer class="lib-footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>43 standalone tunings · pasteable everywhere</span>
    </footer>

  </div>

  <div class="lib-toast" id="lib-toast" role="status" aria-live="polite">Copied ✓</div>

  <script src="/data.js"></script>
  <script src="/compact-tunings.js"></script>
  <script src="/platforms.js"></script>
  <script src="/integrations.js"></script>
  <script>
    (function () {
      const TUNING = ${jsonInline(tuning)};
      const TUNING_BODY = ${jsonInline(tuningBody)};
      const FILENAME = ${jsonInline(downloadFilename)};
      const TYPE_ID = ${jsonInline(c.id)};
      const SYSTEM = ${jsonInline(c.system)};

      const toast = document.getElementById("lib-toast");
      function showToast(m) { toast.textContent = m; toast.classList.add("is-visible"); setTimeout(function () { toast.classList.remove("is-visible"); }, 1600); }
      function track(event) { if (window.atTrack) window.atTrack(event === "download_md" ? "tuning_download" : "tuning_copy"); }

      if (window.renderIntegrations) {
        window.renderIntegrations(TUNING, { lazy: true });
      }

      function doDownload() {
        const blob = new Blob([TUNING], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = FILENAME;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Downloaded ✓"); track("download_md");
      }

      // Download or copy the base tuning; model-specific prompts are in Install.
      const cCopyBtn = document.getElementById("c-copy");
      const cDlBtn = document.getElementById("c-dl");
      const copyLabel = cCopyBtn && cCopyBtn.textContent;
      if (cCopyBtn) cCopyBtn.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(TUNING_BODY);
          cCopyBtn.textContent = copyLabel;
          showToast("Copied ✓"); track("copy_tuning_markdown");
        } catch {
          cCopyBtn.textContent = "Copy unavailable — use Download";
          showToast("Copy unavailable. Select the text or use Download.");
        }
      });
      if (cDlBtn) cDlBtn.addEventListener("click", doDownload);

      // Model shortcuts are handled by the shared prompt picker.
      const anchors = document.querySelectorAll(".lib-v2-anchor");
      const sections = ["editor", "demo", "tune", "default", "talk-to", "this-is-me", "neighbors", "install"].map(function (id) { return document.getElementById(id); }).filter(Boolean);
      if ("IntersectionObserver" in window && sections.length) {
        const io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              anchors.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + id); });
            }
          });
        }, { rootMargin: "-30% 0px -60% 0px" });
        sections.forEach(function (s) { io.observe(s); });
      }
    })();
  </script>
</body>
</html>
`;
}

// ---------- Library hub page (/library) ----------
function buildHub(contacts) {
  const systemMeta = [
    {
      key: "mbti",
      label: "MBTI",
      pillBg: "rgba(91,77,192,0.12)",
      pillColor: "#5b4dc0",
      sub: "16 communication styles",
      desc: "How you process. How you want to be communicated with.",
      gridCols: 4,
      test: { path: "/tests/mbti", label: "5-min OEJTS test", cta: "Take the MBTI test" }
    },
    {
      key: "enneagram",
      label: "Enneagram",
      pillBg: "rgba(47,138,91,0.12)",
      pillColor: "#246f48",
      sub: "9 core motivations",
      desc: "What you're protecting. What you're seeking.",
      gridCols: 3,
      test: { path: "/tests/enneagram", label: "5-min OEPS test", cta: "Take the Enneagram test" }
    },
    {
      key: "disc",
      label: "DISC",
      pillBg: "rgba(217,150,50,0.12)",
      pillColor: "#855b1c",
      sub: "4 workplace modes",
      desc: "How you behave in teams and under pressure.",
      gridCols: 4,
      test: { path: "/tests/disc", label: "3-min ODAT test", cta: "Take the DISC test" }
    },
    {
      key: "attachment",
      label: "Attachment",
      pillBg: "rgba(224,122,138,0.14)",
      pillColor: "#914d59",
      sub: "4 relational patterns",
      desc: "How you want closeness, distance, reassurance.",
      gridCols: 4,
      test: { path: "/tests/attachment", label: "5-min ECR-R test", cta: "Take the Attachment test" }
    },
    {
      key: "ocean",
      label: "Big Five",
      pillBg: "rgba(58,114,196,0.12)",
      pillColor: "#3160a7",
      sub: "10 trait dimensions",
      desc: "Five everyday traits—like curiosity, organization, and warmth—you can mix and match.",
      gridCols: 5,
      test: { path: "/tests/big-five", label: "7-min IPIP-50 test", cta: "Take the Big Five test" }
    }
  ];

  const strips = systemMeta.map((sys) => {
    const cards = contacts.filter((c) => c.system === sys.key);
    if (!cards.length) return "";
    const cardsHtml = cards.map((c) => {
      const slug = slugFor(c);
      const url = `/library/${c.system}/${slug}`;
      const accent = accentFor(c);
      const tintBg = hexToRgba(accent, 0.10);
      let meta = "";
      if (c.system === "mbti") {
        meta = `<div class="type-card-meta"><span style="color: ${TEXT_SAFE[accent.toLowerCase()] || accent}; font-weight: 600;">${c.group}</span></div>`;
      } else if (c.system === "ocean") {
        const isHigh = c.code.endsWith("high");
        meta = `<div class="type-card-meta"><span style="color: ${TEXT_SAFE[accent.toLowerCase()] || accent}; font-weight: 600;">${isHigh ? "high" : "low"}</span></div>`;
      } else if (c.system === "attachment") {
        const map = {
          Secure: { anxiety: "low", avoidance: "low" },
          Anxious: { anxiety: "high", avoidance: "low" },
          Avoidant: { anxiety: "low", avoidance: "high" },
          Disorganized: { anxiety: "high", avoidance: "high" }
        };
        const m = map[c.code];
        if (m) meta = `<div class="type-card-meta">anxiety <span style="color: ${TEXT_SAFE[accent.toLowerCase()] || accent}; font-weight: 600;">${m.anxiety}</span>&nbsp;&nbsp;avoidance <span style="color: ${TEXT_SAFE[accent.toLowerCase()] || accent}; font-weight: 600;">${m.avoidance}</span></div>`;
      }
      return `
        <a class="type-card card-accent" href="${url}" style="border-top-color: ${accent};">
          <span class="type-card-pill" style="background: ${tintBg}; color: ${TEXT_SAFE[accent.toLowerCase()] || accent};">${escHtml(c.code)}</span>
          <div class="type-card-name">${escHtml(c.name)}</div>
          ${meta}
          <div class="type-card-blurb">${escHtml(c.blurb)}</div>
        </a>`;
    }).join("");
    return `
      <section class="type-strip" id="${sys.key}">
        <div class="type-strip-header">
          <span class="type-strip-pill" style="background: ${sys.pillBg}; color: ${sys.pillColor};">${sys.label} · ${cards.length}</span>
          <h2 class="type-strip-title">${escHtml(sys.sub)}</h2>
          <a class="type-strip-cta" href="${sys.test.path}" style="--cta-color: ${sys.pillColor};">
            <span class="type-strip-cta-label">${escHtml(sys.test.cta)}</span>
            <span class="type-strip-cta-meta">${escHtml(sys.test.label)}</span>
            <span class="type-strip-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <p class="type-strip-desc">${escHtml(sys.desc)}</p>
        <div class="type-grid type-grid-${sys.gridCols}">${cardsHtml}</div>
      </section>`;
  }).join("");

  const roleCardsHtml = [...SPECIALIST_ROLES.ROLES]
    .sort((a, b) => a.rank - b.rank)
    .map((r) => {
      const grp = SPECIALIST_ROLES.GROUP_MAP[r.group];
      return `
        <a class="type-card card-accent" href="/library/roles/${r.slug}" style="border-top-color: ${grp.accent};">
          <span class="type-card-pill" style="background: ${grp.pillBg}; color: ${grp.accentText};">${escHtml(r.code)} · ${escHtml(grp.shortLabel)}</span>
          <div class="type-card-name">${escHtml(r.name)}</div>
          <div class="type-card-blurb">${escHtml(r.blurb)}</div>
        </a>`;
    }).join("");

  const rolesStripHtml = `
      <section class="type-strip" id="roles">
        <div class="type-strip-header">
          <span class="type-strip-pill" style="background: rgba(168,72,42,0.12); color: #9f4427;">Specialist Roles · ${SPECIALIST_ROLES.ROLES.length}</span>
          <h2 class="type-strip-title">Choose a job for your assistant</h2>
          <a class="type-strip-cta" href="/library/roles/" style="--cta-color: #9f4427;">
            <span class="type-strip-cta-label">Compare all ${SPECIALIST_ROLES.ROLES.length} roles</span>
            <span class="type-strip-cta-meta">See team setups and evaluation criteria</span>
            <span class="type-strip-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <p class="type-strip-desc">Each role describes the work, the expected result and when to ask for a decision.</p>
        <div class="type-grid type-grid-4">${roleCardsHtml}</div>
      </section>`;

  const itemList = [
    ...SPECIALIST_ROLES.ROLES.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://agent-tune.com/library/roles/${r.slug}`,
      name: `${r.name} — Specialist Role`
    })),
    ...contacts.map((c, i) => {
      const slug = slugFor(c);
      return {
        "@type": "ListItem",
        position: SPECIALIST_ROLES.ROLES.length + i + 1,
        url: `https://agent-tune.com/library/${c.system}/${slug}`,
        name: c.system === "attachment" ? `${c.code} attachment` : `${c.code} — ${c.name}`
      };
    })
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AgentTune Library",
    description: "68 paste-ready MIT templates for AI agents: 25 roles and 43 reply styles across MBTI, Enneagram, DISC, Attachment & Big Five.",
    url: "https://agent-tune.com/library/",
    publisher: { "@type": "Organization", name: "AgentTune", url: "https://agent-tune.com" },
    mainEntity: { "@type": "ItemList", numberOfItems: itemList.length, itemListElement: itemList }
  };


  // Reuse the published source blocks so the finder and each download stay in sync.
  const starters = ["concise-assistant", "thinking-partner", "writing-editor", "task-coordinator"].map(name =>
    fs.readFileSync(path.join(ROOT, "resources", "muse", name + ".md"), "utf8").trim()
  );
  const codeReview = SPECIALIST_ROLES.ROLES.find(r => r.slug === "code-reviewer").templateBody;
  const factCheck = require("../guides/src/grok-personality-settings.json").sections
    .map(s => s.html).join("").match(/News Fact-Checker<\/h3><div class="guide-snippet">([^<]+)<\/div>/);
  if (!factCheck) throw new Error("Missing source for the library fact-checker starter");
  starters.push(codeReview.split("## Operating rules\n")[1].split("\n").slice(0, 3).join("\n"), factCheck[1].trim());
  const examples = [
    "Should I send a quick update today or wait for Friday’s review?",
    "Should we launch a small version now or wait a month? We haven’t tested demand.",
    "Tighten this without adding facts. “We’re incredibly excited to announce that our new planner will save every team hours each week.”",
    "Draft an update. The outline is ready, design needs my choice of layout, and the launch date is open. Do not send it.",
    "Review this change. Report only the issues I need to fix before merging.",
    "Which details in this news story are confirmed? What are we still waiting to learn?"
  ];
  const taskCards = starters.map((rules, i) => ({ rules, example: examples[i] }));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>68 Free AI System Prompts: 25 Specialist Roles &amp; 43 Types</title>
  <meta name="description" content="68 free MIT copy-paste AI system prompts: 25 Specialist Roles (Backend Engineer, Project Manager & more) + 43 MBTI, Enneagram, DISC & Big Five tunings." />

  <meta property="og:title" content="68 Free AI System Prompts: 25 Specialist Roles &amp; 43 Types" />
  <meta property="og:description" content="25 roles and 43 reply styles. Copy-paste into ChatGPT, Claude, Codex AGENTS.md, Cursor & Meta Muse Soul.md." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://agent-tune.com/library/" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="https://agent-tune.com/og/og-card.png" />
  <meta property="og:image:secure_url" content="https://agent-tune.com/og/og-card.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune — paste-ready personality tunings for your AI agent." />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="68 Free AI System Prompts: 25 Specialist Roles &amp; 43 Types" />
  <meta name="twitter:description" content="25 roles and 43 reply styles. Paste into ChatGPT, Claude, Codex AGENTS.md, Cursor & Meta Muse Soul.md." />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="https://agent-tune.com/og/og-card.png" />

  <link rel="canonical" href="https://agent-tune.com/library/" />
  <link rel="alternate" type="text/markdown" title="LLM index" href="https://agent-tune.com/llms.txt" />
  <link rel="alternate" type="application/json" title="Machine catalog" href="https://agent-tune.com/library/index.json" />

  <script type="application/ld+json">${jsonInline(schema)}</script>
  <script type="application/ld+json">${jsonInline({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://agent-tune.com/" },
      { "@type": "ListItem", position: 2, name: "Library" }
    ]
  })}</script>

  <script defer src="/consent.js"></script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <script defer src="/resources/tools/task-library.js"></script>
  <link rel="stylesheet" href="/styles.css" />
  <link rel="stylesheet" href="/resources/tools/task-library.css" />
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='30' fill='%23a8482a'/%3E%3C/svg%3E" />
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
      <span class="crumb-current" aria-current="page">Library</span>
    </nav>

    <main id="main" tabindex="-1">

    <script type="application/json" id="task-data">${jsonInline(taskCards)}</script>
    <div id="find-task" class="task-finder">
      <div>
      <div class="row"><div class="eyebrow"><svg id="mark" aria-hidden="true"></svg>Template library</div><a class="catalog-link" href="#browse-templates">Browse all ${itemList.length} ↓</a></div>
      <h1>What should AI <br>do <em>differently?</em></h1>
      <p class="intro">Pick a task. Edit the rules and try them in your app.</p>
      <div data-finder hidden>
      <div class="search"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="task-query" aria-label="Find a task or app" placeholder="Try “no fluff”, “Muse” or “designer”" autocomplete="off" spellcheck="false"><button id="clear" aria-label="Clear search" hidden>×</button></div>
      <a id="alt" hidden></a>
      <p id="empty" role="status" hidden>Nothing matched these six starters. Try “editor” or “direct”, or <a href="#browse-templates">browse all templates</a>.</p>
      <div id="tasks" role="group" aria-label="Choose a task"></div>
      <select aria-label="Choose a task" id="pick" class="mobile"></select>
      <div id="catalog-matches"></div></div>
      <noscript><p><a href="/guides/muse-soul-md-templates">Choose a starter</a> or select the rules to copy them.</p></noscript>
      </div>
      <div>
      <aside aria-label="Your starter">
      <div class="panel">
      <div class="row"><small id="kind">Starter</small><svg id="wave" aria-hidden="true"></svg></div>
      <h2 id="task-title" aria-live="polite">Shorter answers</h2><textarea id="task-rules" aria-label="Rules to copy" rows="6" readonly spellcheck="false">${escHtml(starters[0])}</textarea>
      <div class="acts" data-finder hidden><button id="copy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5Q15 3 13 3H5Q3 3 3 5V14Q3 16 5 16H8"/></svg><span>Copy rules</span></button><button id="edit">Edit rules</button><button id="reset" hidden>Reset</button></div><p role="status" id="status"></p></div>
      <div class="install"><div class="row"><h3>Where to paste</h3><select id="task-app" data-finder hidden aria-label="Choose your app"></select></div>
      <a id="path" href="/guides/muse-personality">Assistant icon → Identity → Soul ↗</a><p id="note">Back up Soul.md. Append one block and save. To undo, remove just that block.</p></div>
      <div class="trial"><div class="row"><h3>Try a new chat</h3><button id="test" data-finder hidden>Copy question</button></div><p id="question">${escHtml(examples[0])}</p><p id="expect">Look for a decision first and one reason next.</p><p id="testStatus" role="status"></p></div>
      </aside>
      <div class="row extras"><a href="/tools/instruction-test-bench#compare">Compare real replies →</a><a id="source" href="/guides/muse-soul-md-templates">See all 20 Muse templates ↗</a></div>
      </div>
    </div>
    <div class="task-evidence">
      <div>
        <span class="task-label">From the research · November 2026</span>
        <h2>Does “be concise” always work?</h2>
      </div>
      <div>
        <p>With a set of rules that asked for brevity, DeepSeek V4 Pro went from 80.7 words per reply to 67.3. Claude Fable 5.2 went from 68.5 to 84.1.</p>
        <p>We used a separate instruction block across 20 tasks, repeated three times per setting. Try the starter above on a task you know.</p>
        <a href="/research/does-personality-tuning-change-ai-answers">Read the study ↗</a>
      </div>
    </div>
    <section class="task-catalog" id="browse-templates" tabindex="-1">
      <h2>All ${itemList.length} templates</h2>
      <p>Choose a role for the job you need done, or a reply style for how you want the answer.</p>
    </section>

    <!-- SYSTEM STRIPS -->
    <div id="all-types-strips">
      ${rolesStripHtml}
      ${strips}
    </div>

    <div class="divider"></div>

    <section class="library-notes" aria-labelledby="how-to-use-library-agents">
      <h2 class="h-sub" id="how-to-use-library-agents">Try the template on a real question</h2>
      <ol>
        <li>Start with a single template. Keep the rules that matter for your task.</li>
        <li>Ask a question you already know well. Check the facts and the style of the answer.</li>
        <li>Put everyday preferences in your app settings. Keep project-specific rules with the project.</li>
      </ol>
      <p><a href="/tools/custom-instructions-generator">Build your own instructions</a> · <a href="/guides/">Find where to paste them</a> · <a href="/agents">Browse machine-readable formats</a></p>
    </section>

    <!-- CLOSING CTA -->
    <section class="closer">
      <span class="pill">Not sure of your type?</span>
      <div class="closer-headline">
        Take a 3–7 minute test.<br/>
        <span class="closer-accent">Get the right tuning matched automatically.</span>
      </div>
      <div class="cta-row" style="justify-content: center; margin-top: 28px;">
        <a class="btn btn-light closer-cta" href="/tests/">Browse all 12 tests →</a>
        <a class="btn btn-ghost-on-dark closer-cta" href="/research">Read the research →</a>
      </div>
    </section>

    </main>
    <footer class="footer">
      <span>MIT · <a href="https://github.com/bernardjhuang/agenttune" target="_blank" rel="noopener">bernardjhuang/agenttune</a> · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <span>68 standalone templates (25 roles + 43 tunings) · pasteable everywhere</span>
    </footer>

  </div>
</body>
</html>
`;
}

// ---------- Sitemap / headers / machine catalog ----------
const SITE = "https://agent-tune.com";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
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
  { route: "/tests/", file: "tests/index.html", changefreq: "weekly", priority: "0.9", comment: "Tests catalog" },
  { route: "/tests/mbti", file: "tests/mbti.html", changefreq: "monthly", priority: "0.8", comment: "Individual test pages" },
  { route: "/tests/enneagram", file: "tests/enneagram.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/disc", file: "tests/disc.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/attachment", file: "tests/attachment.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/big-five", file: "tests/big-five.html", changefreq: "monthly", priority: "0.8" },
  { route: "/tests/hexaco", file: "tests/hexaco.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tests/which-ai-matches-you", file: "tests/which-ai-matches-you.html", changefreq: "monthly", priority: "0.9" },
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
  { route: "/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman", file: "guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman.html", changefreq: "monthly", priority: "0.9" },
  { route: "/guides/socratic-feynman-ai-tutor-coaching-prompts", file: "guides/socratic-feynman-ai-tutor-coaching-prompts.html", changefreq: "monthly", priority: "0.9" },
  { route: "/tools/claude-md-generator", file: "tools/claude-md-generator.html", changefreq: "monthly", priority: "0.7", comment: "Free tools" },
  { route: "/tools/custom-instructions-generator", file: "tools/custom-instructions-generator.html", changefreq: "monthly", priority: "0.7" },
  { route: "/library/", file: "library/index.html", changefreq: "weekly", priority: "0.9", comment: "Library hub" },
  { route: "/library/roles/", file: "library/roles/index.html", changefreq: "weekly", priority: "0.9", comment: "Specialist Roles (Top 25 from 72-role taxonomy)" },
  ...SPECIALIST_ROLES.ROLES.map((r) => ({
    route: `/library/roles/${r.slug}`,
    file: `library/roles/${r.slug}.html`,
    changefreq: "monthly",
    priority: "0.8"
  })),
  { route: "/models/", file: "models/index.html", changefreq: "weekly", priority: "0.9", comment: "Model Personality Profiles" },
  ...require("./build-model-profiles").ROSTER_25.map(f => ({
    route: "/models/" + f.slug,
    file: "models/" + f.slug + ".html",
    changefreq: "monthly",
    priority: "0.9"
  }))
];

const TEST_IDS = ["mbti", "enneagram", "disc", "attachment", "big-five", "hexaco", "which-ai-matches-you", "muse-soul-quiz", "ai-communication-style", "coding-agent-style", "pushback-conflict-style", "ai-slop-sycophancy-challenge"];

function writeSitemap(typePages) {
  const manifest = loadLastmodManifest();
  const resolveLastmod = (route, file) => {
    const hash = normalizedContentHash(file);
    const prev = manifest[route];
    if (prev && prev.hash === hash && prev.lastmod) return prev.lastmod;
    const date = prev ? todayISO() : gitLastmod(file);
    manifest[route] = { hash, lastmod: date };
    return date;
  };
  const entry = (route, file, changefreq, priority, comment) =>
    (comment ? `\n  <!-- ${comment} -->\n` : "\n") +
    `  <url>\n    <loc>${SITE}${route}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${resolveLastmod(route, file)}</lastmod>\n  </url>`;

  const pages = STATIC_PAGES.filter((p) => fs.existsSync(path.join(ROOT, p.file)));
  const parts = pages.map((p) => entry(p.route, p.file, p.changefreq, p.priority, p.comment));
  const indexedTypePages = typePages.filter((p) => INDEXED_LIBRARY_ROUTES.has(p.route));
  parts.push(`\n  <!-- Library type pages — ${indexedTypePages.length} indexed profiles (${typePages.length - indexedTypePages.length} noindex, follow) -->`);
  indexedTypePages.forEach((p) => parts.push(entry(p.route, `library/${p.system}/${p.slug}.html`, "monthly", "0.7", null)));

  fs.writeFileSync(LASTMOD_MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${parts.join("\n")}\n\n</urlset>\n`);
  return pages.length + indexedTypePages.length;
}

function writeHeaders(typePages) {
  const L = [
    "# Auto-generated by tools/generate-library.js — do not edit by hand.",
    "# Cloudflare Pages header rules. Goal: agents fetch every .md/JSON freely (CORS-enabled);",
    "# search indexes consolidate on the canonical HTML pages.",
    "",
    "# Sitewide security & machine-discovery headers (static responses; Functions set their own)",
    "/*",
    "  Strict-Transport-Security: max-age=31536000; includeSubDomains",
    "  X-Frame-Options: SAMEORIGIN",
    "  X-AgentTune-Specimen: Monograph-1A; studies=33; families=25; pc1=63.6%; entropy=0.054..1.499b; ties=preserved",
    `  Link: <${SITE}/llms.txt>; rel="describedby"; type="text/markdown", <${SITE}/SKILL.md>; rel="service-doc"; type="text/markdown", <${SITE}/.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json", <${SITE}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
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
    "# Claude Code output-style & subagent packs — downloads, not search results",
    "/output-styles/*",
    "  Access-Control-Allow-Origin: *",
    "  X-Robots-Tag: noindex",
    "/subagents/*",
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

  const redirectsPath = path.join(ROOT, "_redirects");
  const header = "# Agent-friendly raw markdown URLs — auto-generated by tools/generate-library.js\n# /library/<system>/<slug>.md → /tunings/<system>/<File>.md (200 = rewrite)\n";
  // Pages serves the root 404.html for unmatched routes; 404 is not a valid redirect status.
  // Retired paid-product routes (Premium + Developer Pack, removed 2026-07) — permanent redirects home.
  const retired = "\n# Retired paid-product routes → home (301)\n/pricing  /  301\n/pricing.md  /  301\n/developers  /  301\n/developers.md  /  301\n/research/methods  /methods  301\n/research/methods.md  /methods.md  301\n\n# Legacy & Phase C consolidated model profile routes → canonical /models/* (301, zero 2-hop chains)\n/research/claude-opus-5-5-personality  /models/claude-opus  301\n/research/claude-opus-5-5-personality.md  /models/claude-opus.md  301\n/guides/claude-opus-5-5-personality  /models/claude-opus  301\n/guides/claude-opus-5-5-personality.md  /models/claude-opus.md  301\n/research/claude-fable-5-1-personality  /models/claude-fable  301\n/research/claude-fable-5-1-personality.md  /models/claude-fable.md  301\n/guides/fable-personality  /models/claude-fable  301\n/guides/fable-personality.md  /models/claude-fable.md  301\n/research/gpt-6-astra-personality  /guides/astra-personality  301\n/research/gpt-6-astra-personality.md  /guides/astra-personality.md  301\n/research/gpt-6-sol-personality  /models/gpt-sol  301\n/research/gpt-6-sol-personality.md  /models/gpt-sol.md  301\n/guides/sol-personality  /models/gpt-sol  301\n/guides/sol-personality.md  /models/gpt-sol.md  301\n/research/grok-attachment-cutoff-simulation  /models/grok  301\n/research/grok-attachment-cutoff-simulation.md  /models/grok.md  301\n/research/what-personality-type-is-grok  /models/grok  301\n/research/what-personality-type-is-grok.md  /models/grok.md  301\n/research/first-ai-that-is-not-an-intj  /research/ai-mbti-personalities  301\n/research/first-ai-that-is-not-an-intj.md  /research/ai-mbti-personalities.md  301\n\n# Consolidated cannibalizing guide routes (2026-11-16) → canonical guides (301)\n/guides/meta-muse-characters  /guides/muse-personality  301\n/guides/meta-muse-characters.md  /guides/muse-personality.md  301\n/guides/best-claude-personality  /guides/claude-personality  301\n/guides/best-claude-personality.md  /guides/claude-personality.md  301\n/guides/open-source-enneagram-test  /tests/enneagram  301\n/guides/open-source-enneagram-test.md  /tests/enneagram.md  301\n/guides/open-source-disc-test-odat  /tests/disc  301\n/guides/open-source-disc-test-odat.md  /tests/disc.md  301\n\n# Consolidated thin & overlapping routes (2026-11-20 & 2026-11-23) → canonical pages (301)\n/guides/personality-prompts-vs-plain-english  /research/does-personality-tuning-change-ai-answers  301\n/guides/personality-prompts-vs-plain-english.md  /research/does-personality-tuning-change-ai-answers.md  301\n/guides/claude-preferences-test  /guides/claude-personality  301\n/guides/claude-preferences-test.md  /guides/claude-personality.md  301\n/guides/ai-persona-style-controls-register-verbosity  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-persona-style-controls-register-verbosity.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/coding-agent-personality  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/coding-agent-personality.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/claude-personal-preferences-examples  /guides/claude-personality  301\n/guides/claude-personal-preferences-examples.md  /guides/claude-personality.md  301\n/guides/free-disc-assessment-guide-work-ai  /tests/disc  301\n/guides/free-disc-assessment-guide-work-ai.md  /tests/disc.md  301\n/guides/free-enneagram-test-no-email-guide  /tests/enneagram  301\n/guides/free-enneagram-test-no-email-guide.md  /tests/enneagram.md  301\n/guides/big-five-personality-test-ocean-guide  /tests/big-five  301\n/guides/big-five-personality-test-ocean-guide.md  /tests/big-five.md  301\n/guides/open-source-mbti-test-oejts  /tests/  301\n/guides/open-source-mbti-test-oejts.md  /tests/index.md  301\n/guides/muse-soul-md-persistence-test  /guides/muse-soul-md-templates  301\n/guides/muse-soul-md-persistence-test.md  /guides/muse-soul-md-templates.md  301\n\n# Consolidated redundant/low-CTR/off-brand guides (2026-11-25) → canonical pillars (301)\n/guides/claude-voice-tone-settings-mobile-web  /guides/claude-voice-mode-voices  301\n/guides/claude-voice-tone-settings-mobile-web.md  /guides/claude-voice-mode-voices.md  301\n/guides/claude-personal-preferences-templates  /guides/claude-personality  301\n/guides/claude-personal-preferences-templates.md  /guides/claude-personality.md  301\n/guides/claude-project-instructions-examples  /guides/claude-personality  301\n/guides/claude-project-instructions-examples.md  /guides/claude-personality.md  301\n/guides/claude-md-examples  /guides/claude-code-personality  301\n/guides/claude-md-examples.md  /guides/claude-code-personality.md  301\n/guides/muse-troubleshooting-mobile-side-chats  /guides/muse-personality  301\n/guides/muse-troubleshooting-mobile-side-chats.md  /guides/muse-personality.md  301\n/guides/meta-muse-connectors-tasks-approval-rules  /guides/muse-personality  301\n/guides/meta-muse-connectors-tasks-approval-rules.md  /guides/muse-personality.md  301\n/guides/muse-identity-md-templates  /guides/muse-identity-md-avatar-name  301\n/guides/muse-identity-md-templates.md  /guides/muse-identity-md-avatar-name.md  301\n/guides/make-chatgpt-sound-like-you  /guides/chatgpt-personality-settings  301\n/guides/make-chatgpt-sound-like-you.md  /guides/chatgpt-personality-settings.md  301\n/guides/chatgpt-projects-vs-custom-instructions  /guides/chatgpt-personality-settings  301\n/guides/chatgpt-projects-vs-custom-instructions.md  /guides/chatgpt-personality-settings.md  301\n/guides/chatgpt-project-instructions-templates  /guides/chatgpt-custom-instructions-examples  301\n/guides/chatgpt-project-instructions-templates.md  /guides/chatgpt-custom-instructions-examples.md  301\n/guides/grok-personality-templates  /guides/grok-personality-settings  301\n/guides/grok-personality-templates.md  /guides/grok-personality-settings.md  301\n/guides/grok-voice-mode-personas-companions  /guides/grok-personality-settings  301\n/guides/grok-voice-mode-personas-companions.md  /guides/grok-personality-settings.md  301\n/guides/audit-fix-conflicting-ai-instructions  /guides/ai-instruction-precedence-overrides  301\n/guides/audit-fix-conflicting-ai-instructions.md  /guides/ai-instruction-precedence-overrides.md  301\n/guides/how-to-work-with-me-readme-ai-template  /tools/how-to-work-with-me  301\n/guides/how-to-work-with-me-readme-ai-template.md  /tools/how-to-work-with-me.md  301\n/guides/cursor-agent-mode-rules-mdc-guide  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/cursor-agent-mode-rules-mdc-guide.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/windsurf-rules-cline-clinerules-guide  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/windsurf-rules-cline-clinerules-guide.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/whimsical-ai-persona-combos-agent-cocktails  /guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman  301\n/guides/whimsical-ai-persona-combos-agent-cocktails.md  /guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman.md  301\n/guides/ai-alignment-hexaco-conflict-style-test  /guides/stop-ai-sycophancy-make-ai-push-back  301\n/guides/ai-alignment-hexaco-conflict-style-test.md  /guides/stop-ai-sycophancy-make-ai-push-back.md  301\n/guides/ai-personality-slider-tuner-vs-custom-instructions  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-personality-slider-tuner-vs-custom-instructions.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/attachment-style-ai-prompts  /guides/how-to-give-your-ai-a-personality  301\n/guides/attachment-style-ai-prompts.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/big-five-ai-prompts  /guides/how-to-give-your-ai-a-personality  301\n/guides/big-five-ai-prompts.md  /guides/how-to-give-your-ai-a-personality.md  301\n\n# Legacy research & overlapping guide consolidations (2026-12-03) → canonical pillars & Atlas (301)\n/research/astra-vs-sol-personality-data  /research/what-personality-type-is-chatgpt  301\n/research/astra-vs-sol-personality-data.md  /research/what-personality-type-is-chatgpt.md  301\n/research/ai-personality-five-models-2026  /research/ai-personality-rankings  301\n/research/ai-personality-five-models-2026.md  /research/ai-personality-rankings.md  301\n/research/opus-vs-fable-question-level  /research/what-personality-type-is-claude  301\n/research/opus-vs-fable-question-level.md  /research/what-personality-type-is-claude.md  301\n/research/ai-personality-repeatability  /research  301\n/research/ai-personality-repeatability.md  /research.md  301\n/research/ai-neutral-answers  /research  301\n/research/ai-neutral-answers.md  /research.md  301\n/research/ai-mbti-tie-breaking  /research/ai-mbti-personalities  301\n/research/ai-mbti-tie-breaking.md  /research/ai-mbti-personalities.md  301\n/research/ai-big-five-item-level-comparison  /research/ai-big-five-personalities  301\n/research/ai-big-five-item-level-comparison.md  /research/ai-big-five-personalities.md  301\n/research/i-took-the-mbti-100-times  /research/ai-mbti-personalities  301\n/research/i-took-the-mbti-100-times.md  /research/ai-mbti-personalities.md  301\n/guides/open-personality-tests  /tests/  301\n/guides/open-personality-tests.md  /tests/index.md  301\n/guides/disc-ai-prompts  /tests/disc  301\n/guides/disc-ai-prompts.md  /tests/disc.md  301\n/guides/mbti-vs-big-five-for-ai  /guides/how-to-give-your-ai-a-personality  301\n/guides/mbti-vs-big-five-for-ai.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/ai-personality-frameworks-comparison-matcher  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-personality-frameworks-comparison-matcher.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/chatgpt-vs-claude-personality  /guides/muse-vs-chatgpt-vs-claude-personality  301\n/guides/chatgpt-vs-claude-personality.md  /guides/muse-vs-chatgpt-vs-claude-personality.md  301\n/guides/ai-assistant-personality-tone-guidelines  /guides/how-to-give-your-ai-a-personality  301\n/guides/ai-assistant-personality-tone-guidelines.md  /guides/how-to-give-your-ai-a-personality.md  301\n/guides/migrate-ai-memory-custom-instructions  /guides/ai-instruction-precedence-overrides  301\n/guides/migrate-ai-memory-custom-instructions.md  /guides/ai-instruction-precedence-overrides.md  301\n/guides/custom-gpt-instructions-template-limit  /guides/ai-custom-instructions-character-limits  301\n/guides/custom-gpt-instructions-template-limit.md  /guides/ai-custom-instructions-character-limits.md  301\n/guides/cursor-rules-copilot-gemini-md  /guides/ai-coding-agent-rules-files-matrix  301\n/guides/cursor-rules-copilot-gemini-md.md  /guides/ai-coding-agent-rules-files-matrix.md  301\n/guides/agents-md-templates  /guides/codex-agents-md-guide  301\n/guides/agents-md-templates.md  /guides/codex-agents-md-guide.md  301\n/guides/chatgpt-voice-mode-voices-personality  /guides/chatgpt-personality-settings  301\n/guides/chatgpt-voice-mode-voices-personality.md  /guides/chatgpt-personality-settings.md  301\n\n# Wildcard/dynamic redirects — MUST stay at bottom so static rules stay out of Cloudflare Pages' 100-dynamic-rule cap\n/pro/*  /  301\n/dev/*  /  301\n/me/*  /  301\n";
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
