#!/usr/bin/env node
/* Sitewide deterministic 1200x630 Open Graph PNG generator (Archival Press theme).
 *
 * Generates bespoke OG cards via rsvg-convert for:
 *   - 25 Model Profiles   -> og/models/<slug>.png (with empirical Big Five bars & entropy)
 *   - 28 Research Studies -> og/research/<slug>.png
 *   - 43 Setup Guides     -> og/guides/<slug>.png
 *   - 12 Quizzes & Tests  -> og/tests/<slug>.png
 *   - 10 Free Tools       -> og/tools/<slug>.png
 *   - 7 Core Hubs/Pages   -> og/hubs/<name>.png
 *
 * Run: node tools/generate-og-site.js
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { plain } = require("./enhance-pages");

const ROOT = path.resolve(__dirname, "..");
const CONCURRENCY = 8;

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

function editorialSvg({ accent, pill, title, subtitle, blurb, route, rightTag }) {
  const W = 1200, H = 630, pad = 80;
  const titleLines = wrap(title, title.length > 52 ? 34 : 30, 2);
  const titleFontSize = titleLines.some((l) => l.length > 30) ? 54 : 60;
  const titleLineH = Math.round(titleFontSize * 1.18);
  const titleStartY = 258;
  const titleTspans = titleLines
    .map((ln, i) => `<tspan x="${pad}" dy="${i === 0 ? 0 : titleLineH}">${escXml(ln)}</tspan>`)
    .join("");

  const subY = titleStartY + (titleLines.length - 1) * titleLineH + 54;
  const blurbLines = wrap(blurb, 64, 2);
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
  <text x="${W - pad}" y="${H - 42}" text-anchor="end" font-family="${SANS}" font-size="21" fill="#655e54">${escXml(rightTag || "Open Data · MIT Templates · Zero Auth MCP")}</text>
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
    <text x="${W - pad * 2}" y="-2" text-anchor="end" font-family="${MONO}" font-size="19" fill="#655e54">25-FAMILY PERSONALITY ATLAS</text>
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

async function main() {
  const jobs = [];
  const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, "research/data/model-profiles/index.json"), "utf8"));
  const famMap = new Map((atlas.families || []).map((f) => [f.family_slug, f]));

  // 1. 25 Model profiles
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

  // 3. Core Hubs & About
  const hubs = [
    ["about.html", "og/hubs/about.png", ACCENTS.hub, "About AgentTune & Methodology", "/about", "28 Studies · 25 Models · 68 MIT Templates"],
    ["about/bernard-huang.html", "og/hubs/about-bernard-huang.png", ACCENTS.hub, "Bernard Huang — Creator & Researcher", "/about/bernard-huang", "Independent AI behavioral research, open MIT prompt libraries, and reproducible datasets at AgentTune."],
    ["methods.html", "og/hubs/methods.png", ACCENTS.research, "Research Methods & Scoring Notes", "/methods", "Fresh Chats · Blind Judging · Open Raw Datasets"],
    ["agents.html", "og/hubs/agents.png", ACCENTS.tool, "AgentTune for AI Agents", "/agents", "Stateless MCP · SKILL.md · Markdown & JSON"],
    ["research.html", "og/hubs/research.png", ACCENTS.research, "Empirical AI Psychology Archive · 28 Studies", "/research", "10,000+ Psychometric Sheets · Raw Data"],
    ["models/index.html", "og/hubs/models.png", ACCENTS.model, "25-Family AI Personality Atlas · 93 Checkpoints", "/models/", "Big Five · HEXACO · MBTI · Entropy"],
    ["guides/index.html", "og/hubs/guides.png", ACCENTS.guide, "39 Step-by-Step AI Tuning & Setup Guides", "/guides/", "ChatGPT · Claude · Muse · Coding Agents"],
    ["library/index.html", "og/hubs/library.png", ACCENTS.hub, "68 MIT Specialist Role & Personality Templates", "/library/", "25 Specialist Roles + 43 Personality Tunings"],
    ["tests/index.html", "og/hubs/tests.png", ACCENTS.test, "12 Free Local AI & Personality Quizzes", "/tests/", "6 AI-Native Diagnostics + 6 Open Surveys"],
    ["tools/index.html", "og/hubs/tools.png", ACCENTS.tool, "10 Free Local AI Instruction & Linting Tools", "/tools/", "Zero Signup · Browser & MCP Compatible"]
  ];

  for (const [relFile, outRel, accent, pill, route, sub] of hubs) {
    const meta = extractPageMeta(relFile);
    jobs.push({
      outPath: path.join(ROOT, outRel),
      svg: editorialSvg({
        accent,
        pill,
        title: meta.title,
        subtitle: sub,
        blurb: meta.desc,
        route,
        rightTag: "Open Data · MIT Templates · Zero Auth MCP"
      })
    });
  }

  await runPool(jobs);
  console.log(`Generated ${jobs.length} bespoke 1200x630 Open Graph PNGs across og/{models,research,guides,tests,tools,hubs}/.`);
}

module.exports = { main, ogRelForHtml };
if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
