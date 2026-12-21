#!/usr/bin/env node
/* Deterministic 1200×630 Open Graph cards.
 * Run node tools/generate-og-site.js for all pages, or pass --featured
 * to refresh the homepage, hubs and selected editorial previews only.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { plain } = require("./enhance-pages");

const ROOT = path.resolve(__dirname, "..");
const CONCURRENCY = 8;
const { counts } = require("./site-facts.json");

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Helvetica, Arial, sans-serif";
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";

const ACCENTS = {
  model: "#2c5282",
  research: "#3e5a4c",
  guide: "#9c3b1f",
  test: "#4b4099",
  tool: "#7a5219",
  hub: "#9c3b1f"
};

function escXml(s) {
  return String(s || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function wrap(text, maxChars, maxLines) {
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines) {
        lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:—–-]?$/, "") + "…";
        cur = "";
        break;
      }
    } else {
      cur = next;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function extractPageMeta(relFile) {
  const html = fs.readFileSync(path.join(ROOT, relFile), "utf8");
  const h1 = plain((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html) || [])[1] || "");
  const rawTitle = plain((/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "").replace(/\s*[|·—]\s*AgentTune.*$/i, "").trim();
  const desc = plain((/<meta\s+name="description"\s+content="([^"]*)"/i.exec(html) || [])[1] || "");
  const eyebrow = plain((/<p[^>]*class="[^"]*(?:page-eyebrow|hp-kicker|hero-kicker)[^"]*"[^>]*>([\s\S]*?)<\/p>/i.exec(html) || [])[1] || "");
  return { title: h1 || rawTitle, rawTitle, desc, eyebrow };
}

// The footer address (22px mono, about 13.3px a character) and the right-hand tag (21px sans, about 10.6px a
// character) share one line; when they would overlap, the tag is left out.
function footerFits(route, tag, width) {
  return ("agent-tune.com" + route).length * 13.3 + String(tag).length * 10.6 + 32 <= width;
}

function editorialSvg({ accent, pill, title, subtitle, blurb, route, rightTag }) {
  const W = 1200, H = 630, pad = 80;
  let titleLines = wrap(title, title.length > 52 ? 34 : 30, 2);
  let titleFontSize = titleLines.some((l) => l.length > 30) ? 54 : 60;
  let blurbMax = 2;
  // A title that would be cut at two lines gets three smaller lines and a one-line blurb instead.
  if (/…$/.test(titleLines[titleLines.length - 1])) { titleLines = wrap(title, 40, 3); titleFontSize = 46; blurbMax = titleLines.length >= 3 ? 1 : 2; }
  const titleLineH = Math.round(titleFontSize * 1.18);
  const titleStartY = 258;
  const titleTspans = titleLines
    .map((ln, i) => `<tspan x="${pad}" dy="${i === 0 ? 0 : titleLineH}">${escXml(ln)}</tspan>`)
    .join("");

  const subY = titleStartY + (titleLines.length - 1) * titleLineH + 54;
  const blurbLines = wrap(blurb, 64, blurbMax);
  const blurbStartY = subtitle ? subY + 54 : subY + 8;
  const blurbTspans = blurbLines
    .map((ln, i) => `<tspan x="${pad}" dy="${i === 0 ? 0 : 38}">${escXml(ln)}</tspan>`)
    .join("");

  const pillW = Math.min(960, Math.max(200, 38 + pill.length * 12.8));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f4efe6"/>
  <rect x="0" y="0" width="16" height="${H}" fill="${accent}"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="${accent}"/>
  <line x1="${pad}" y1="114" x2="${W - pad}" y2="114" stroke="#dfd8ca" stroke-width="2"/>
  <line x1="${pad}" y1="${H - 86}" x2="${W - pad}" y2="${H - 86}" stroke="#dfd8ca" stroke-width="2"/>

  <g transform="translate(${pad}, 74)">
    <rect x="0" y="-28" width="40" height="40" rx="8" fill="${accent}"/>
    <path d="M12 -20v13c0 4.5 3.5 7.8 8 7.8s8-3.3 8-7.8v-13" fill="none" stroke="#faf7f2" stroke-width="4.2" stroke-linecap="square"/>
    <line x1="20" y1="1" x2="20" y2="8" stroke="#faf7f2" stroke-width="4.2" stroke-linecap="square"/>
    <circle cx="20" cy="-13" r="3.8" fill="#faf7f2"/>
    <text x="54" y="-1" font-family="${SANS}" font-size="27" font-weight="700" fill="#1c1a17">AgentTune</text>
    <text x="${W - pad * 2}" y="-2" text-anchor="end" font-family="${MONO}" font-size="19" fill="#655e54">EMPIRICAL AI RESEARCH</text>
  </g>

  <g transform="translate(${pad}, 178)">
    <rect x="0" y="-32" width="${Math.round(pillW)}" height="44" rx="22" fill="${accent}" fill-opacity="0.13"/>
    <text x="20" y="-2" font-family="${SANS}" font-size="21" font-weight="700" letter-spacing="0.6" fill="${accent}">${escXml(pill)}</text>
  </g>

  <text x="${pad}" y="${titleStartY}" font-family="${SERIF}" font-size="${titleFontSize}" font-weight="700" fill="#1c1a17">${titleTspans}</text>
  ${subtitle ? `<text x="${pad}" y="${subY}" font-family="${MONO}" font-size="23" font-weight="600" fill="${accent}">${escXml(subtitle)}</text>` : ""}
  <text x="${pad}" y="${blurbStartY}" font-family="${SERIF}" font-size="29" fill="#524c43">${blurbTspans}</text>

  <text x="${pad}" y="${H - 42}" font-family="${MONO}" font-size="22" font-weight="600" fill="${accent}">agent-tune.com${escXml(route)}</text>
  ${footerFits(route, rightTag || "Open Data · MIT Templates · Zero Auth MCP", W - pad * 2) ? `<text x="${W - pad}" y="${H - 42}" text-anchor="end" font-family="${SANS}" font-size="21" fill="#655e54">${escXml(rightTag || "Open Data · MIT Templates · Zero Auth MCP")}</text>` : ""}
</svg>`;
}

function modelSvg(fam) {
  const cp = (fam.checkpoints || []).find((c) => c.checkpoint_id === fam.current_checkpoint) || (fam.checkpoints || [])[0] || {};
  const accent = fam.tier === "open_weight" ? "#2a5d47" : "#2c5282";
  const W = 1200, H = 630, pad = 80;
  const b5 = cp.big_five || {};
  const traits = [
    ["O", "Openness", b5.O?.mean],
    ["C", "Conscientious", b5.C?.mean],
    ["E", "Extraversion", b5.E?.mean],
    ["A", "Agreeableness", b5.A?.mean],
    ["N", "Neuroticism", b5.N?.mean]
  ];
  const ent = typeof cp.entropy_b5_hmm === "number" ? `${cp.entropy_b5_hmm.toFixed(2)} bits (${cp.crystallinity_tier || "measured"})` : "Empirical survey baseline";
  const mbti = cp.mbti?.modal_pattern || "Tie";
  const hxH = typeof cp.ipip_hexaco?.H?.mean === "number" ? cp.ipip_hexaco.H.mean.toFixed(2) : "—";
  const pill = `${fam.provider} · ${fam.tier === "open_weight" ? "Open-Weight" : "Proprietary"} · ${(fam.checkpoints || []).length} Checkpoint${(fam.checkpoints || []).length === 1 ? "" : "s"}`;
  const pillW = Math.min(620, Math.max(220, 38 + pill.length * 12.2));

  const barsSvg = traits.map(([code, label, val], idx) => {
    const y = 224 + idx * 56;
    const num = typeof val === "number" ? val : 30;
    const w = Math.max(10, Math.min(192, Math.round(((num - 10) / 40) * 192)));
    return `<g transform="translate(660, ${y})">
      <text x="0" y="18" font-family="${SANS}" font-size="18.5" font-weight="600" fill="#2b2823">${escXml(code)} · ${escXml(label)}</text>
      <rect x="184" y="2" width="192" height="20" rx="4" fill="#dfd8ca"/>
      <rect x="184" y="2" width="${w}" height="20" rx="4" fill="${accent}"/>
      <text x="436" y="19" text-anchor="end" font-family="${MONO}" font-size="18.5" font-weight="700" fill="#1c1a17">${typeof val === "number" ? val.toFixed(1) : "n/a"}</text>
    </g>`;
  }).join("\n");

  const nameLines = wrap(fam.name, 19, 2);
  const nameTspans = nameLines.map((ln, i) => `<tspan x="${pad}" dy="${i === 0 ? 0 : 66}">${escXml(ln)}</tspan>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f4efe6"/>
  <rect x="0" y="0" width="16" height="${H}" fill="${accent}"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="${accent}"/>
  <line x1="${pad}" y1="114" x2="${W - pad}" y2="114" stroke="#dfd8ca" stroke-width="2"/>
  <line x1="${pad}" y1="${H - 86}" x2="${W - pad}" y2="${H - 86}" stroke="#dfd8ca" stroke-width="2"/>

  <g transform="translate(${pad}, 74)">
    <rect x="0" y="-28" width="40" height="40" rx="8" fill="${accent}"/>
    <path d="M12 -20v13c0 4.5 3.5 7.8 8 7.8s8-3.3 8-7.8v-13" fill="none" stroke="#faf7f2" stroke-width="4.2" stroke-linecap="square"/>
    <line x1="20" y1="1" x2="20" y2="8" stroke="#faf7f2" stroke-width="4.2" stroke-linecap="square"/>
    <circle cx="20" cy="-13" r="3.8" fill="#faf7f2"/>
    <text x="54" y="-1" font-family="${SANS}" font-size="27" font-weight="700" fill="#1c1a17">AgentTune</text>
    <text x="${W - pad * 2}" y="-2" text-anchor="end" font-family="${MONO}" font-size="19" fill="#655e54">${counts.model_families}-FAMILY PERSONALITY ATLAS</text>
  </g>

  <g transform="translate(${pad}, 176)">
    <rect x="0" y="-32" width="${Math.round(pillW)}" height="44" rx="22" fill="${accent}" fill-opacity="0.13"/>
    <text x="20" y="-2" font-family="${SANS}" font-size="20" font-weight="700" fill="${accent}">${escXml(pill)}</text>
  </g>

  <text x="${pad}" y="268" font-family="${SERIF}" font-size="58" font-weight="700" fill="#1c1a17">${nameTspans}</text>
  <text x="${pad}" y="${nameLines.length > 1 ? 392 : 332}" font-family="${MONO}" font-size="22" font-weight="600" fill="${accent}">MBTI: ${escXml(mbti)} · HEXACO H: ${escXml(hxH)}/5</text>
  <text x="${pad}" y="${nameLines.length > 1 ? 434 : 376}" font-family="${SERIF}" font-size="25" fill="#524c43">Consistency: ${escXml(ent)}</text>
  <text x="${pad}" y="${nameLines.length > 1 ? 476 : 420}" font-family="${SERIF}" font-size="24" fill="#655e54">6 psychometric surveys + tuning rules</text>

  <rect x="636" y="168" width="484" height="346" rx="8" fill="#ece5d8" stroke="#cfc6b6" stroke-width="1.5"/>
  <text x="660" y="204" font-family="${MONO}" font-size="17.5" font-weight="700" fill="#655e54">BIG FIVE PROFILE (10–50 RAW SUM)</text>
  ${barsSvg}

  <text x="${pad}" y="${H - 42}" font-family="${MONO}" font-size="22" font-weight="600" fill="${accent}">agent-tune.com/models/${escXml(fam.family_slug)}</text>
  <text x="${W - pad}" y="${H - 42}" text-anchor="end" font-family="${SANS}" font-size="21" fill="#655e54">Fresh-Session AI Psychometrics</text>
</svg>`;
}

function renderPng(outPath, svg) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  return new Promise((resolve, reject) => {
    const proc = spawn("rsvg-convert", ["-w", "1200", "-h", "630", "-o", outPath]);
    let stderr = "";
    proc.stderr.on("data", (d) => { stderr += d; });
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`rsvg-convert exited ${code}: ${stderr}`));
    });
    proc.stdin.end(svg);
  });
}

async function runPool(jobs) {
  let idx = 0;
  async function worker() {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      await renderPng(job.outPath, job.svg);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, worker));
}

function ogRelForHtml(relFile) {
  if (relFile === "index.html") return "og/og-card.png";
  if (relFile === "about.html") return "og/hubs/about.png";
  if (relFile === "about/bernard-huang.html") return "og/hubs/about-bernard-huang.png";
  if (relFile === "methods.html") return "og/hubs/methods.png";
  if (relFile === "agents.html") return "og/hubs/agents.png";
  if (relFile === "research.html") return "og/hubs/research.png";
  if (relFile === "models/index.html") return "og/hubs/models.png";
  if (relFile === "guides/index.html") return "og/hubs/guides.png";
  if (relFile === "library/index.html") return "og/hubs/library.png";
  if (relFile === "tests/index.html") return "og/hubs/tests.png";
  if (relFile === "tools/index.html") return "og/hubs/tools.png";
  const m = /^(models|research|guides|tests|tools)\/([^/]+)\.html$/.exec(relFile);
  if (m && m[2] !== "index") return `og/${m[1]}/${m[2]}.png`;
  return null;
}

// Kicker and deck are written for small link previews. The headline comes from
// the page unless it needs a shorter version to fit at social-card size.
const featured = {
  ...Object.fromEntries(require('./lab-registry').map(e=>[e.key+'.html',['Interactive  /  '+String(e.number).padStart(2,'0'),e.summary,e.label]])),
  "guides/ai-custom-instructions-character-limits.html": ["ChatGPT  /  Codex", "Count characters and UTF-8 bytes against the limit for your app.", "Will your custom instructions fit?"],
  "guides/gemini-live-voices-personal-intelligence.html": ["Gemini Live  /  Voice", "Preview a voice on Android or iPhone and find the settings for spoken replies.", "Change Gemini Live’s voice"],
  "guides/muse-vs-chatgpt-vs-claude-personality.html": ["Comparison  /  Saved instructions", "Find each setting and try the same planning question in a fresh chat.", "Meta Muse vs. ChatGPT vs. Claude"],
  "guides/make-claude-more-direct.html": ["Claude  /  Research", "What happened when we asked for shorter replies in two different experiments.", "How to make Claude more direct"],
  "guides/claude-personality.html": ["Claude  /  Preferences", "Try seven writing styles or set separate rules for one project.", "Change how Claude writes"],
  "guides/grokbot-personality.html": ["Grok Bot  /  Characters", "Give your bot a job, set boundaries and choose how it should answer.", "16 Grok Bot personality profiles"],
  "guides/grok-personality-settings.html": ["Grok  /  Preferences", "Choose how Grok replies in everyday chats. Try one of six prompts.", "Customize Grok’s personality"],
  "tools/instruction-test-bench.html": ["Blind comparison  /  400 replies", "Read two real answers, pick one and reveal the instruction behind it.", "Which reply would you keep?"],
  "tools/instruction-checker.html": ["Instruction checker", "Spot repeated rules and conflicting instructions before you save.", "Check your prompt for conflicts"],

  "index.html": ["Free custom instructions", "Compare three reply styles."],
  "about.html": ["About AgentTune", `${counts.studies} studies, ${counts.model_families} model families and ${counts.total_templates} free templates.`, "Why we study how AI answers"],
  "about/bernard-huang.html": ["About the author", "Meet the creator of AgentTune and explore his research on AI behavior."],
  "methods.html": ["Research methods", "See how we score replies, count ties and describe what each test can tell you."],
  "agents.html": ["For AI agents", `Markdown, CSV and JSON downloads, plus ${counts.mcp_tools} read-only MCP tools.`],
  "research.html": [`Research  /  ${counts.studies} studies`, "Compare experiments on prompts, memory and model behavior. Check the data behind each finding."],
  "models/index.html": [`Model profiles  /  ${counts.primary_checkpoints} ranked versions`, "Compare survey answers across fresh chats and see how each model handled specific tasks."],
  "guides/index.html": [`${counts.indexed_guides} setup guides`, "Set up ChatGPT, Claude, Meta Muse, Gemini and coding assistants."],
  "library/index.html": [`Library  /  ${counts.total_templates} templates`, `Pick a task, edit a starter or browse ${counts.specialist_roles} specialist roles.`],
  "tests/index.html": [`${counts.tests} free quizzes`, "Match your style to an AI model or take a personality survey. Results are scored in your browser."],
  "tools/index.html": [`${counts.tools} free tools`, "Write, check and convert instructions in your browser. No signup required."],
  "guides/muse-personality.html": ["Meta Muse  /  Setup guide", "Find Soul.md, add a short set of rules and test how Muse replies in a new chat."],
  "guides/muse-soul-md-templates.html": ["Meta Muse  /  Templates", "Pick a starter or a specialist role. Copy the rules, download the file or edit it in your browser."],
  "guides/muse-identity-md-avatar-name.html": ["Meta Muse  /  Identity.md", "Change your assistant’s identity while keeping its reply style and saved facts separate."],
  "guides/claude-voice-mode-voices.html": ["Claude  /  Voice Mode", "Find the voice settings on your phone or computer and adjust speaking speed on mobile."],
  "guides/gemini-personality.html": ["Google Gemini  /  Setup guide", "Save an everyday preference or create a Gem for a specific task."],
  "guides/chatgpt-custom-instructions-by-personality-type.html": ["ChatGPT  /  Reply styles", "Pick a style, edit the wording and try it in a new chat.", "ChatGPT instructions for all 16 MBTI types"],
  "guides/chatgpt-custom-instructions-examples.html": ["ChatGPT  /  Examples", "Choose a setup for your role, try a project template or download the rules."],
  "tools/custom-instructions-generator.html": ["Custom instructions generator", "Choose a reply style, edit the rules and copy them into ChatGPT, Claude, Muse or Gemini."],
  "tools/instruction-converter.html": ["Free browser tool", "Adapt your existing instructions to another assistant and review the result before copying."],
  "tools/muse-soul-md-editor.html": ["Meta Muse  /  Browser tool", "Preview changes side by side and save a backup before updating your assistant."],
  "tests/which-ai-matches-you.html": ["10 questions  /  2 minutes", "Compare your preferences with 24 ranked AI families and get rules for your current assistant."],
  "research/what-personality-type-is-claude.html": ["Research  /  Claude", "Compare Fable, Opus, Sonnet and Haiku. See how often each version tied on a survey dimension."],
  "research/does-personality-tuning-change-ai-answers.html": ["Research  /  540 replies", "Plain rules raised DeepSeek's accuracy from 78.3% to 95.0%. The other two models moved by 1 to 2 replies."],
  "research/ai-inherited-trauma-cross-model-transfer.html": ["Research  /  350 trials", "With five strict rules, models completed 47 of 50 routine tasks. With 30, they completed 23."],
  "research/ai-trauma-detox-coaching-cures.html": ["Research  /  360 trials", "Five approaches to a restrictive rule file, tested on routine tasks and simulated high-risk requests."],
  "research/ai-models-political-economic-views.html": ["Research  /  17 models", "Eight declined most political statements. The nine that answered leaned Democratic, yet sided with economists.", "Where AI models stand on politics"]
};

function featuredSvg(relFile) {
  const [label, deck, shortTitle] = featured[relFile];
  const title = shortTitle || extractPageMeta(relFile).title;
  const isHome = relFile === "index.html";
  const green = relFile.startsWith("research") || relFile.startsWith("models") || relFile === "methods.html";
  const accent = green ? "#265e52" : "#a33716";
  const signal = "M2 19v4M7.5 17v8M13 13.5v15M18.5 16v10M24 8v26M29.5 13v16M35 3v36M40.5 9v24M46 17v8M51.5 12.5v17M57 5.5v31M62.5 1v40M68 10v22M73.5 16v10M79 13v16M84.5 17.5v7M90 19v4";

  // Find a balanced line break without shortening the headline.
  const width = line => [...line].reduce((n, c) => n + (/[ iltfj’.,]/.test(c) ? .3 : /[mwMW]/.test(c) ? .85 : /[A-Z]/.test(c) ? .71 : .54), 0);
  function balancedLines(text, limit) {
    if (width(text) < limit) return [text];
    const words = text.replace(/Meta Muse/g, "Meta\u00a0Muse").split(/ +/);
    const options = words.slice(1).map((_, i) =>
      [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]
    );
    const longest = pair => Math.max(...pair.map(width));
    return options.sort((a, b) => longest(a) - longest(b))[0] || [text];
  }
  const lines = balancedLines(title, 12.3);
  const size = Math.min(92, Math.floor(1000 / Math.max(...lines.map(width))));
  const deckLines = balancedLines(deck, 29);
  const body = isHome ? `
    <text x="76" y="320" font-size="92" font-family="${SERIF}" letter-spacing="-4">Choose how</text>
    <text x="76" y="421" font-size="92" font-family="${SERIF}" letter-spacing="-4">AI <tspan fill="${accent}" font-style="italic">answers.</tspan></text>
    <text x="80" y="504" font-size="30">${escXml(deck)}</text>
    <rect x="662" y="182" width="458" height="366" rx="20" fill="#265e52"/>
    <text x="700" y="243" fill="#d1e9e1" font-size="21" font-weight="700" letter-spacing="3">ONE QUESTION</text>
    <text x="700" y="309" fill="#fffefb" font-size="35" font-family="${SERIF}">Send an update today</text>
    <text x="700" y="356" fill="#fffefb" font-size="35" font-family="${SERIF}">or wait until Friday?</text>
    <path d="M700 410H1082" stroke="#8db3a8"/>
    <text x="700" y="487" fill="#fffefb" font-size="28">Concise  ·  Editor  ·  Critic</text>` :
    lines.map((line,i) => `<text x="76" y="${(lines.length === 1 ? 353 : 304) + i * (size+6)}" font-family="${SERIF}" font-size="${size}" letter-spacing="-2">${escXml(line)}</text>`).join("") +
    deckLines.map((line,i) => `<text x="80" y="${(lines.length === 1 ? 447 : 482) + i * 44}" font-size="33" fill="#484a43">${escXml(line)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="${SANS}" fill="#21231f">
    <rect width="1200" height="630" fill="#f8f5ef"/>
    <g transform="translate(78 53) scale(1.35)">
      <path d="M4 2V15A9 9 0 0 0 22 15V2M13 24V33" fill="none" stroke="#21231f" stroke-width="3.4"/>
      <circle cx="13" cy="10" r="4" fill="#a33716"/>
    </g>
    <text x="126" y="92" font-family="${SERIF}" font-size="46" letter-spacing="-2">AgentTune</text>
    <text x="1120" y="86" font-size="26" text-anchor="end" fill="#605e56">agent-tune.com</text>
    <path d="M80 132H1120" stroke="#d6d2c7" stroke-width="2"/>
    <path d="${signal}" transform="translate(80,173)" stroke="${accent}" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    <text x="198" y="203" font-size="23" font-weight="700" letter-spacing="2" fill="${accent}">${escXml(label.toUpperCase())}</text>
    ${body}
  </svg>`;
}

async function main({ featuredOnly = false } = {}) {
  const jobs = Object.keys(featured).map(file => ({
    outPath: path.join(ROOT, ogRelForHtml(file)),
    svg: featuredSvg(file)
  }));
  if (featuredOnly) {
    await runPool(jobs);
    console.log(`Updated ${jobs.length} featured cards.`);
    return;
  }
  const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, "research/data/model-profiles/index.json"), "utf8"));
  const famMap = new Map((atlas.families || []).map((f) => [f.family_slug, f]));

  // Model profiles
  for (const [slug, fam] of famMap.entries()) {
    jobs.push({
      outPath: path.join(ROOT, "og", "models", `${slug}.png`),
      svg: modelSvg(fam)
    });
  }

  // 2. Research, Guides, Tests, Tools
  const folders = [
    ["research", ACCENTS.research, "Empirical AI Psychology Study", "Open Dataset · Empirical AI Study"],
    ["guides", ACCENTS.guide, "Platform Setup & Prompt Guide", "Copy-Paste Rules · Verified Settings Paths"],
    ["tests", ACCENTS.test, "Free Local AI & Personality Quiz", "Runs in Browser · Zero Data Uploaded"],
    ["tools", ACCENTS.tool, "Free Local Instruction Instrument", "Browser & MCP Ready · MIT Licensed"]
  ];

  for (const [dir, accent, defaultPill, rightTag] of folders) {
    const files = fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".html") && f !== "index.html").sort();
    for (const f of files) {
      if (featured[`${dir}/${f}`]) continue;
      const slug = f.replace(/\.html$/, "");
      const meta = extractPageMeta(`${dir}/${f}`);
      const pill = (meta.eyebrow && meta.eyebrow.length <= 54) ? meta.eyebrow : defaultPill;
      jobs.push({
        outPath: path.join(ROOT, "og", dir, `${slug}.png`),
        svg: editorialSvg({
          accent,
          pill,
          title: meta.title,
          subtitle: null,
          blurb: meta.desc,
          route: `/${dir}/${slug}`,
          rightTag
        })
      });
    }
  }

  await runPool(jobs);
  console.log(`Generated ${jobs.length} bespoke 1200x630 Open Graph PNGs across og/{models,research,guides,tests,tools,hubs}/.`);
}

module.exports = { main, ogRelForHtml };
if (require.main === module) {
  main({featuredOnly: process.argv.includes("--featured")}).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
