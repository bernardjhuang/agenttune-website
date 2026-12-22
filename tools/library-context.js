/* Per-type context sections for the library pages.
 *
 * Two sections that only this type's page can have:
 *   defaultGap()  — how this type sits against the personality the models ship
 *                   with. Every number is read from AT_RESEARCH in data.js, so
 *                   the copy stays in sync with /research.
 *   neighbors()   — the closest tunings and what their first rule changes.
 *
 * Both return { h2, lede, html } with h2/html already safe to inline.
 * Hand-written lines live in the tables below; edit them here, then run
 *   node tools/generate-library.js
 */
"use strict";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const range = (nums, digits = 0) => {
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const f = (n) => n.toFixed(digits).replace(/\.0+$/, "");
  return lo === hi ? f(lo) : `${f(lo)}–${f(hi)}`;
};
const listAnd = (arr) => (arr.length <= 1 ? arr.join("") : arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1]);
const NUM = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

// Model questionnaires supply exploratory context, not a validated baseline.
const ATLAS_FOR = {
  mbti: { href: "/research/ai-mbti-personalities", label: "MBTI results across 25 AI families" },
  enneagram: { href: "/research/ai-enneagram-personalities", label: "Enneagram results across 25 AI families" },
  disc: { href: "/research/ai-disc-personalities", label: "DISC results across 25 AI families" },
  attachment: { href: "/research/ai-attachment-styles", label: "Attachment styles across 25 AI families" },
  ocean: { href: "/research/ai-big-five-personalities", label: "Big Five scores across 25 AI families" }
};
// The 25-family atlas tables back the per-type sentences below.
const fs = require("fs");
const path = require("path");
function atlasRows(name) {
  const lines = fs.readFileSync(path.join(__dirname, "..", "research", "data", "model-profiles", name), "utf8").trim().split(/\r?\n/);
  const head = lines[0].split(",");
  return lines.slice(1).map((l) => { const v = l.split(","); const o = {}; head.forEach((h, i) => { o[h] = v[i]; }); return o; });
}
const TRAIT_NAME = { O: "Openness", C: "Conscientiousness", E: "Extraversion", A: "Agreeableness", N: "Neuroticism" };
function traitNote(letter) {
  const vals = atlasRows("atlas-big-five.csv").map((r) => Number(r[letter + "_mean"])).sort((a, b) => a - b);
  const above = vals.filter((v) => v > 30).length;
  const median = vals[Math.floor(vals.length / 2)];
  const f = (n) => n.toFixed(1).replace(/\.0$/, "");
  return `Across ${vals.length} tested AI families, average ${TRAIT_NAME[letter]} scores run from ${f(vals[0])} to ${f(vals[vals.length - 1])} out of 50 (30 is the middle of the scale; the middle family scores ${f(median)}). ${above} of ${vals.length} families average above 30. Explicit rules let you dial any single trait up or down.`;
}
function mbtiNote(code) {
  const all = atlasRows("atlas-mbti.csv");
  const clear = all.filter((r) => r.headline_allowed === "1").map((r) =>
    (Number(r.axis_I_minus_E) > 0 ? "I" : "E") + (Number(r.axis_N_minus_S) > 0 ? "N" : "S") + (Number(r.axis_T_minus_F) > 0 ? "T" : "F") + (Number(r.axis_J_minus_P) > 0 ? "J" : "P"));
  const n = (t) => clear.filter((x) => x === t).length;
  const own = n(code);
  const others = ["INTJ", "ISTJ"].filter((t) => t !== code && n(t)).map((t, i) => `${n(t)} ${i ? "" : "test clearly "}as ${t}`);
  return `Across ${all.length} AI families today, ${own ? own + " test" : "none test"} clearly as ${code}.${others.length ? ` For comparison, ${others.join(" and ")}.` : ""} The other ${all.length - clear.length} families stay split or tied on at least one axis. In our earlier May archive, 597 of 600 scoring records were labeled INTJ (including repeated scoring of single answer sets).`;
}
function defaultGap(c, research) {
  const notes = {
    mbti: mbtiNote(c.code),
    enneagram: 'On the 36-item Enneagram test, AI models often tie at the top (up to 90% in some families). Model scores reflect survey wording, not human motives.',
    disc: 'Every tested AI model scores high on Steadiness and Conscientiousness and low on Dominance (4.0 to 12.0 out of 20). If you want fast, direct answers, you have to ask for them explicitly.',
    attachment: 'Almost every tested AI family (24 of 25) lands in the Secure quadrant, with three families clamping near the 4.00 midpoint on romantic items. Those scores reflect how models answer relationship questions, not emotional attachment.',
    ocean: traitNote(c.code.split("-")[0])
  };
  if (!notes[c.system]) return null;
  const atlas = ATLAS_FOR[c.system];
  const extraLink = c.system === "ocean"
    ? ' · <a href="/research/ai-hexaco-personalities">IPIP-HEXACO scores (25 families)</a>'
    : "";
  return {
    lede: notes[c.system],
    html: '<p class="lib-ctx-source">Treat this ' + esc(c.code) + ' template as a practical starting draft—test the same task before and after pasting it. Compare <a href="' + atlas.href + '">' + esc(atlas.label) + '</a>, browse all <a href="/models/">25 AI model profiles</a>' + extraLink + ', or <a href="/research#methodology">see research methods &amp; limits</a>.</p>'
  };
}

// ---------- Neighbors ----------
function styleSentences(tuningBody) {
  const m = tuningBody.match(/^## Communication style\s*\n+([^\n]+)/m);
  if (!m) return [];
  return m[1].trim().split(/(?<=\.)\s+/).map((s) => s.trim().replace(/\.$/, "")).filter(Boolean);
}

function firstRule(tuningBody) {
  return styleSentences(tuningBody)[0] || "";
}

function secondRule(tuningBody) {
  return styleSentences(tuningBody)[1] || "";
}

function mbtiNeighbors(c, contacts) {
  const flip = { E: "I", I: "E", S: "N", N: "S", T: "F", F: "T", J: "P", P: "J" };
  return c.code.split("").map((ch, i) => {
    const code = c.code.slice(0, i) + flip[ch] + c.code.slice(i + 1);
    const n = contacts.find((x) => x.system === "mbti" && x.code === code);
    return n ? { c: n, why: `${flip[ch]} instead of ${ch}` } : null;
  }).filter(Boolean);
}

function neighbors(c, contacts, related, helpers) {
  let list;
  if (c.system === "mbti") {
    list = mbtiNeighbors(c, contacts);
  } else if (c.system === "enneagram") {
    list = related.slice(0, 2).map((n) => ({ c: n, why: "a wing" }));
  } else if (c.system === "ocean") {
    const letter = c.code.split("-")[0];
    list = related.slice(0, 3).map((n) => ({ c: n, why: n.code.startsWith(letter) ? "the opposite pole" : "" }));
  } else {
    list = related.slice(0, 3).map((n) => ({ c: n, why: "" }));
  }
  if (!list.length) return null;
  const own = firstRule(helpers.bodyOf(c));
  const items = list.map(({ c: n, why }) => {
    const extra = secondRule(helpers.bodyOf(n));
    const label = helpers.labelOf(n);
    return `        <li><a href="${helpers.routeOf(n)}"><strong>${esc(label)}</strong></a>${why ? ` <span class="lib-ctx-why">${esc(why)}</span>` : "."} ${esc(n.blurb)}${extra ? ` Also: <em>${esc(extra)}</em>.` : ""}</li>`;
  }).join("\n");
  return {
    lede: `A type is a starting hypothesis. This file opens with <em>${esc(own)}</em>. If that is close but not right, these are the next ones to try.`,
    html: `<ul class="lib-ctx-list lib-ctx-neighbors">\n${items}\n      </ul>`
  };
}

// ---------- Where to go next (per framework) ----------
const TEST_FOR = {
  mbti: { href: "/tests/mbti", label: "free MBTI test" },
  enneagram: { href: "/tests/enneagram", label: "free Enneagram test" },
  disc: { href: "/tests/disc", label: "free DISC test" },
  attachment: { href: "/tests/attachment", label: "free attachment-style test" },
  ocean: { href: "/tests/big-five", label: "free Big Five test" }
};
const FRAMEWORK_GUIDE = {
  mbti: { href: "/guides/chatgpt-custom-instructions-by-personality-type", label: "ChatGPT custom instructions for all 16 MBTI types" },
  enneagram: { href: "/guides/enneagram-ai-prompts", label: "Enneagram AI prompts for all nine types" },
  ocean: { href: "/guides/how-to-give-your-ai-a-personality", label: "MBTI vs Big Five: which works better for AI" },
  disc: { href: "/tests/disc", label: "DISC AI prompts for all four workplace styles" },
  attachment: { href: "/guides/how-to-give-your-ai-a-personality", label: "How to give your AI a personality" }
};



// ---------- Shared library components (tuning pages, role pages, pods) ----------
// One place for the counts, the install tabs and the pod data, so the hub, the
// 43 tuning pages, the 25 role pages and the new /subagents/ and /output-styles/
// pages say the same thing.
const registry = require("../platforms");
const SPECIALIST = require("./specialist-roles");

const SITE = "https://agent-tune.com";
const COUNTS = {
  roles: SPECIALIST.ROLES.length,
  tunings: 43,
  get templates() { return this.roles + this.tunings; },
  taxonomy: SPECIALIST.TAXONOMY.roles.length,
  pods: SPECIALIST.BLUEPRINTS.length,
  seats: new Set(SPECIALIST.BLUEPRINTS.flatMap((bp) => bp.seats)).size,
  outputStyles: 43
};
// The one sentence every page uses for the totals.
const COUNT_SENTENCE = `${COUNTS.templates} templates: ${COUNTS.roles} roles and ${COUNTS.tunings} reply styles.`;
const TAXONOMY_SENTENCE = `The ${COUNTS.roles} roles were chosen from a ${COUNTS.taxonomy}-role map; the map is not a set of templates.`;

const dest = (id) => registry.destinations.find((d) => d.id === id);
const rawText = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

const podName = (bp) => bp.name.replace(/\s*\(\d+ seats\)$/, "");
function podsForRole(slug) {
  return SPECIALIST.BLUEPRINTS.filter((bp) => bp.seats.includes(slug)).map((bp) => ({ id: bp.id, name: podName(bp), href: `/subagents/#${bp.id}` }));
}

// Install tabs. Every tab except the Claude Code one copies the same page text.
// o: { kind: "tuning"|"role", filename, text, rawUrl, ccFile: { name, path, url, cmd } }
function installTabs(o) {
  const n = o.text.length;
  const cc = o.ccFile;
  const ccSteps = o.kind === "role"
    ? `Save this file as <code>${cc.path}</code> in your project (or <code>~/.claude/agents/${o.slug}.md</code> for every project). Claude Code reads the folder at the start of a session; run <code>/agents</code> to confirm it is listed. <a href="/subagents/">All pods and subagents →</a>`
    : `Save this file as <code>${cc.path}</code> (or <code>.claude/output-styles/</code> in one project), then choose it with <code>/output-style</code>. The header keeps Claude Code’s coding instructions on. <a href="/output-styles/">All ${COUNTS.outputStyles} output styles →</a>`;
  return [
    { id: "chatgpt", label: "ChatGPT", reg: dest("chatgpt-custom"), path: "Settings → Personalization → Custom Instructions", limit: "1,500 characters on Free and Go; 5,000 on paid plans", cap: 1500,
      steps: `Paste it, save, then start a new chat. On mobile, open Settings → Customize ChatGPT. For one project only, use that project’s instructions instead. <a href="/guides/chatgpt-personality-settings">ChatGPT guide →</a>` },
    { id: "claude", label: "Claude", reg: dest("claude-personal"), path: "Settings → Your Claude → Instructions", limit: "No character limit published",
      steps: dest("claude-personal").steps },
    { id: "gemini", label: "Gemini", reg: dest("gemini-gems"), path: "Customize → Skills → Create → Create manually", limit: "No character limit published",
      steps: dest("gemini-gems").steps },
    { id: "muse", label: "Muse", reg: dest("muse"), path: "Assistant icon → Identity → Soul.md", limit: "No character limit published",
      steps: `Back up Soul.md first. Append this block under “How to work with me” and save. To undo, remove just that block. <a href="/guides/muse-personality">Muse guide →</a>` },
    { id: "claude-code", label: "Claude Code", reg: dest(o.kind === "role" ? "claude-subagent" : "claude-code"), path: cc.path, limit: "No character limit published", file: cc,
      steps: ccSteps },
    { id: "codex", label: "Codex", reg: dest("codex-cli"), path: "~/.codex/AGENTS.md or a project’s AGENTS.md", limit: "32,768 bytes combined across active AGENTS.md files (default)", cap: 32768,
      steps: dest("codex-cli").steps },
    { id: "cursor", label: "Cursor", reg: dest("cursor"), path: ".cursor/rules/agenttune.mdc", limit: "No character limit published",
      steps: dest("cursor").steps }
  ].map((t) => ({ ...t, chars: n }));
}

function installSection(o) {
  const tabs = installTabs(o);
  const n = o.text.length;
  const tablist = tabs.map((t, i) =>
    `<button type="button" role="tab" class="lb-tab" id="lb-tab-${t.id}" aria-controls="lb-panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-lb-tab="${t.id}">${esc(t.label)}</button>`).join("");
  const panels = tabs.map((t, i) => {
    const meter = t.file ? "" : `<p class="lb-meter" data-lb-meter${t.cap ? ` data-cap="${t.cap}"` : ""}>${n.toLocaleString("en-US")} characters${t.cap ? ` · ${n <= t.cap ? "fits" : "over"} the ${t.cap.toLocaleString("en-US")}-character limit` : ""}</p>`;
    const action = t.file
      ? `<button type="button" class="btn btn-primary lb-copy" data-lb-copy data-lb-src="${esc(t.file.url)}">Copy the ${o.kind === "role" ? "subagent" : "output style"} file</button><a class="btn btn-secondary" href="${esc(t.file.url)}" download>Download ${esc(t.file.name)}</a>`
      : `<button type="button" class="btn btn-primary lb-copy" data-lb-copy>Copy for ${esc(t.label)}</button><a class="btn btn-secondary" href="${esc(o.rawUrl)}" download="${esc(o.filename)}" data-lb-download>Download ${esc(o.filename)}</a>`;
    const cmd = t.file ? `<p class="lb-cmd"><span class="lb-label">Or in a terminal</span><code>${esc(t.file.cmd)}</code></p>` : "";
    return `<div role="tabpanel" class="lb-panel" id="lb-panel-${t.id}" aria-labelledby="lb-tab-${t.id}" data-lb-panel="${t.id}"${i ? " data-lb-later" : ""}>
        <h3 class="lb-panel-h">${esc(t.reg ? rawText(t.reg.name) : t.label)}</h3>
        <dl class="lb-facts"><div><dt>Paste into</dt><dd>${t.path.startsWith(".") || t.path.startsWith("~") ? `<code>${esc(t.path)}</code>` : esc(t.path)}</dd></div><div><dt>Limit</dt><dd>${esc(t.limit)}</dd></div></dl>
        <div class="lb-actions">${action}</div>
        ${meter}
        <p class="lb-status" role="status" aria-live="polite" data-lb-status></p>
        <p class="lb-steps">${t.steps}</p>
        ${cmd}
      </div>`;
  }).join("\n      ");
  return `<section class="lb-install" id="install" data-lb-install aria-labelledby="install-h">
      <p class="lb-kicker">Install</p>
      <h2 id="install-h" class="lb-h2">Put it in your app</h2>
      <div class="lb-tabs" role="tablist" aria-label="Choose your app" hidden data-lb-tabs>${tablist}</div>
      ${panels}
      <noscript><p class="lb-note">Copy needs JavaScript. Download the file instead: <a href="${esc(o.rawUrl)}">${esc(o.filename)}</a>.</p></noscript>
    </section>`;
}

// Matching client script: the template text rides along as JSON.
function installData(text) {
  return `<script type="application/json" id="lb-copy-text">${JSON.stringify(text).replace(/</g, "\\u003c")}</script>`;
}

module.exports = { defaultGap, neighbors, TEST_FOR, FRAMEWORK_GUIDE, COUNTS, COUNT_SENTENCE, TAXONOMY_SENTENCE, SITE, podName, podsForRole, installTabs, installSection, installData };
