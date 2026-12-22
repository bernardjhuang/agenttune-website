/* The one look every 1200x630 share card uses: wordmark, address, kicker, headline, one sentence. */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const CONCURRENCY = 8;
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Helvetica, Arial, sans-serif";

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

// Rough width of a serif line in em, close enough to pick a font size.
const width = line => [...line].reduce((n, c) => n + (/[ iltfj’.,]/.test(c) ? .3 : /[mwMW]/.test(c) ? .85 : /[A-Z]/.test(c) ? .71 : .54), 0);

// One frame for every card: wordmark, address, kicker, then whatever the card is about.
function frame(label, accent, body) {
  const signal = "M2 19v4M7.5 17v8M13 13.5v15M18.5 16v10M24 8v26M29.5 13v16M35 3v36M40.5 9v24M46 17v8M51.5 12.5v17M57 5.5v31M62.5 1v40M68 10v22M73.5 16v10M79 13v16M84.5 17.5v7M90 19v4";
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

// One line, or the two-line break whose halves are closest in length. Never shortens the text.
function balancedLines(text, limit) {
  if (width(text) < limit) return [text];
  const words = text.replace(/Meta Muse/g, "Meta\u00a0Muse").split(/ +/);
  const options = words.slice(1).map((_, i) =>
    [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]
  );
  const longest = pair => Math.max(...pair.map(width));
  return options.sort((a, b) => longest(a) - longest(b))[0] || [text];
}

// A headline and one sentence. Both must fit: nothing here cuts text off.
function textCard(label, accent, title, deck) {
  const lines = balancedLines(title, 12.3);
  const size = Math.min(92, Math.floor(1000 / Math.max(...lines.map(width))));
  const deckLines = balancedLines(deck, 29);
  const single = lines.length === 1;
  return frame(label, accent,
    lines.map((line, i) => `<text x="76" y="${(single ? 353 : 304) + i * (size + 6)}" font-family="${SERIF}" font-size="${size}" letter-spacing="-2">${escXml(line)}</text>`).join("") +
    deckLines.map((line, i) => `<text x="80" y="${(single ? 447 : 482) + i * 44}" font-size="33" fill="#484a43">${escXml(line)}</text>`).join(""));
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

// Needs `rsvg-convert` (librsvg) on PATH.
async function renderAll(jobs) {
  let idx = 0;
  async function worker() {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      await renderPng(job.outPath, job.svg);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, worker));
}

module.exports = { SERIF, SANS, escXml, wrap, width, balancedLines, frame, textCard, renderAll };
