#!/usr/bin/env node
/* One 1200x630 share card per personality type: og/library/<system>/<slug>.png, the og:image URLs generate-library.js
 * writes. Text comes from data.js, the look from og-frame.js.
 * Run: node tools/generate-og.js (needs `rsvg-convert` from librsvg)
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { textCard, renderAll } = require("./og-frame");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "og", "library");

function loadContacts() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"), sandbox);
  return sandbox.window.AT_CONTACTS || [];
}

const OCEAN_DIM_NAMES = { O: "openness", C: "conscientiousness", E: "extraversion", A: "agreeableness", N: "neuroticism" };
// Dark enough to read as small text on the paper background.
const SYSTEM_ACCENTS = { mbti: "#5b4dc0", enneagram: "#265e52", disc: "#8a5a10", attachment: "#a33716", ocean: "#2f5fa8" };
const SYSTEM_LABELS = { mbti: "MBTI", enneagram: "Enneagram", disc: "DISC", attachment: "Attachment style", ocean: "Big Five" };

function slugFor(c) {
  if (c.system === "mbti") return c.code.toLowerCase();
  const filePart = (c.path || "").split("/").pop().replace(/\.md$/, "");
  if (c.system === "ocean") {
    const [letter, pole] = filePart.split("-");
    return `${OCEAN_DIM_NAMES[letter]}-${pole}`.toLowerCase();
  }
  return filePart.toLowerCase();
}

function headline(c) {
  if (c.system === "mbti" || c.system === "enneagram") return `${c.code}, the ${c.name}`;
  if (c.system === "disc") return `${c.name} (${c.code})`;
  if (c.system === "attachment") return `${c.name} attachment`;
  return c.name;
}

const cardFor = (c) => ({ label: `${SYSTEM_LABELS[c.system]}  /  System prompt`, accent: SYSTEM_ACCENTS[c.system], title: headline(c), deck: c.blurb });

async function main() {
  const jobs = loadContacts().map((c) => {
    const { label, accent, title, deck } = cardFor(c);
    return { outPath: path.join(OUT_DIR, c.system, `${slugFor(c)}.png`), svg: textCard(label, accent, title, deck) };
  });
  await renderAll(jobs);
  console.log(`Wrote ${jobs.length} type cards to ${path.relative(ROOT, OUT_DIR)}/<system>/<slug>.png`);
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });

module.exports = { loadContacts, cardFor, slugFor };
