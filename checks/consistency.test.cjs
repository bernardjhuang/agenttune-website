"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const readDist = (p) => fs.readFileSync(path.join(DIST, p), "utf8");
const facts = JSON.parse(read("tools/site-facts.json"));

function walkExt(dir, ext, base = "") {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${ent.name}` : ent.name;
    if (ent.isDirectory()) out.push(...walkExt(path.join(dir, ent.name), ext, rel));
    else if (ent.name.endsWith(ext)) out.push(rel);
  }
  return out;
}

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

test("machine surfaces and hub pages agree with tools/site-facts.json and have zero stale guide counts", () => {
  const c = facts.counts;
  const surfaces = [
    "llms.txt",
    "SKILL.md",
    ".well-known/mcp/server-card.json",
    ".well-known/agent-card.json",
    "functions/mcp.js",
    "index.html",
    "about.html"
  ];
  for (const rel of surfaces) {
    const txt = read(rel);
    assert.doesNotMatch(txt, /\b43\s+(?:setup\s+)?guides\b/i, `${rel} still mentions 43 guides`);
    assert.doesNotMatch(txt, /All 43 Guides/i, `${rel} still mentions All 43 Guides`);
  }
  const llms = readDist("llms.txt");
  assert.ok(llms.includes(`${c.indexed_guides} setup guides`), "llms.txt must cite indexed_guides");
  assert.ok(llms.includes(`${c.studies} empirical`), "llms.txt must cite studies count");
  assert.ok(llms.includes(`v${c.mcp_version}`), "llms.txt must cite mcp_version");
  assert.ok(llms.includes(`${c.mcp_tools} tools`), "llms.txt must cite mcp_tools");

  const serverCard = JSON.parse(readDist(".well-known/mcp/server-card.json"));
  assert.equal(serverCard.version, c.mcp_version);
  assert.ok(serverCard.description.includes(`${c.indexed_guides} setup guides`));
  assert.ok(serverCard.description.includes(`${c.mcp_tools} read-only MCP tools`));

  const agentCard = JSON.parse(readDist(".well-known/agent-card.json"));
  assert.equal(agentCard.version, c.mcp_version);
  assert.ok(agentCard.description.includes(`${c.indexed_guides} setup guides`));
});

test("zero fake-journal framing (AI Psychology Press / Monographs) or Free HEXACO-60 titles remain in dist/", () => {
  for (const rel of [...walkExt(DIST, ".html"), ...walkExt(DIST, ".md"), "llms.txt", "llms-full.txt", "SKILL.md"]) {
    const txt = readDist(rel);
    assert.doesNotMatch(txt, /AI Psychology Press|Empirical AI Psychology Monographs/i, `dist/${rel} still mentions fake-journal press/monographs`);
  }
  for (const rel of walkExt(DIST, ".html")) {
    const html = readDist(rel);
    const title = (/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "";
    const h1 = (/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html) || [])[1] || "";
    assert.doesNotMatch(title, /Free HEXACO-60/i, `dist/${rel} <title> still says Free HEXACO-60`);
    assert.doesNotMatch(h1, /Free HEXACO-60/i, `dist/${rel} <h1> still says Free HEXACO-60`);
  }
});

test("every study Dataset JSON-LD matches tools/site-facts.json judging tier and variables", () => {
  const labs = new Set(require('../tools/lab-registry').filter(e => e.section === 'research').map(e => e.slug + '.html'));
  // studies.html and changelog.html are index pages built by tools/build-research-index.js, not studies.
  const indexPages = new Set(["studies.html", "changelog.html"]);
  const studyFiles = fs.readdirSync(path.join(DIST, "research")).filter((f) => f.endsWith(".html") && f !== "index.html" && !labs.has(f) && !indexPages.has(f));
  assert.equal(studyFiles.length, facts.counts.studies);

  for (const f of studyFiles) {
    const slug = f.replace(/\.html$/, "");
    const method = facts.study_methods[slug];
    assert.ok(method, `Missing study_methods entry in site-facts.json for ${slug}`);

    const html = readDist(path.join("research", f));
    const datasets = [];
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      const obj = JSON.parse(m[1]);
      if (obj["@type"] === "Dataset") datasets.push(obj);
    }
    assert.ok(datasets.length >= 1, `dist/research/${f} missing Dataset JSON-LD`);
    const ds = datasets[0];
    assert.ok(ds.measurementTechnique, `dist/research/${f} missing measurementTechnique`);
    if (method.judging_tier === "single-judge") {
      assert.doesNotMatch(ds.measurementTechnique, /orthogonal multi-family/i, `Single-judge study ${slug} claims orthogonal multi-family in JSON-LD`);
      const vars = (ds.variableMeasured || []).map((v) => v.name);
      assert.ok(!vars.includes("Big Five (IPIP-50)") && !vars.includes("MBTI (OEJTS)"), `Behavioral study ${slug} erroneously lists Big Five/MBTI in variableMeasured`);
    }
  }
});

test("every sitemap URL in dist/ has dateModified, decoded title <= 60 chars, and a lastmod taken from the content-hash manifest", () => {
  const sitemap = readDist("sitemap.xml");
  // A lastmod must come from tools/lastmod-manifest.json, which only moves a date when the page's main content hash
  // changes. (A site-wide redesign can legitimately move every page to one date, so date variety is not required.)
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/lastmod-manifest.json"), "utf8"));
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  for (const [, route, lastmod] of sitemap.matchAll(/<loc>https:\/\/agent-tune\.com([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)) {
    assert.ok(manifest[route], `${route} has no lastmod-manifest entry`);
    assert.equal(lastmod, manifest[route].lastmod, `${route} lastmod differs from the manifest`);
    assert.ok(lastmod <= tomorrow, `${route} lastmod ${lastmod} is in the future`);
  }

  const locs = [...sitemap.matchAll(/<loc>https:\/\/agent-tune\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 147);
  for (const route of locs) {
    const rel = route === "/" ? "index.html" : route.endsWith("/") ? `${route.slice(1)}index.html` : `${route.slice(1)}.html`;
    assert.ok(fs.existsSync(path.join(DIST, rel)), `Missing dist/${rel} for sitemap route ${route}`);
    const html = readDist(rel);
    assert.match(html, /"dateModified"\s*:\s*"\d{4}-\d{2}-\d{2}"/, `dist/${rel} missing dateModified in JSON-LD`);
    const rawTitle = (/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "";
    const decodedTitle = decodeEntities(rawTitle).trim();
    assert.ok(decodedTitle.length <= 60, `dist/${rel} decoded <title> (${decodedTitle.length} chars) exceeds 60: ${decodedTitle}`);
  }
});

test("dist/tests/*.html wraps all agenttune-*@version tokens inside email_off", () => {
  for (const f of fs.readdirSync(path.join(DIST, "tests")).filter((x) => x.endsWith(".html"))) {
    const html = readDist(path.join("tests", f));
    const stripped = html.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, "");
    assert.doesNotMatch(stripped, /agenttune-[a-z0-9-]+@\d+\.\d+\.\d+/i, `dist/tests/${f} has unguarded agenttune-*@version outside <!--email_off-->`);
  }
});

test("links to our own pages are fetched early, and only stylesheets linked with a hash are kept for good", () => {
  const headers = readDist("_headers");
  const site = headers.split(/\n(?=\/)/).find((b) => b.startsWith("/*"));
  assert.match(site, /^ {2}Speculation-Rules: "\/resources\/speculation-rules\.json"$/m);
  assert.match(headers, /^\/resources\/speculation-rules\.json\n {2}Content-Type: application\/speculationrules\+json$/m);
  const rules = JSON.parse(readDist("resources/speculation-rules.json"));
  // Prefetch only: a prerendered page would run its scripts before anyone opened it.
  assert.deepEqual(Object.keys(rules), ["prefetch"]);
  assert.equal(rules.prefetch.length, 1);
  assert.equal(rules.prefetch[0].eagerness, "moderate");
  assert.deepEqual(rules.prefetch[0].where.and[0], { href_matches: "/*" });

  const kept = /(?:href|src)="(\/(?:tools\/[^"?/]+\.css|resources\/css\/[^"?]+|resources\/labs\/[^"?]+\.css|resources\/tools\/(?:discovery\.css|stats\.js)))("|\?v=[0-9a-f]{10}")/g;
  let links = 0;
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.name.endsWith(".html")) for (const [, url, tail] of fs.readFileSync(file, "utf8").matchAll(kept)) {
        links++;
        assert.ok(tail.startsWith("?v="), `${path.relative(DIST, file)} links ${url} without a hash`);
      }
    }
  })(DIST);
  assert.ok(links > 100, `expected hashed stylesheet links, found ${links}`);
});

test("dist _headers prevents duplicate CORS/noindex headers, dist CSS is minified, and unused prompt scripts are omitted/deferred", () => {
  const headers = readDist("_headers");
  assert.match(headers, /^\/about\/\*\.md$/m);
  assert.match(headers, /^\/\.well-known\/\*$/m);
  assert.match(headers, /^\/styles\.css\r?\n\s+Cache-Control: public, max-age=31536000, immutable$/m);
  assert.doesNotMatch(headers, /^\/library\/roles\/\*\.md$/m, "_headers must not duplicate /library/*.md");
  const blocks = headers.split(/\n(?=\/)/).map((b) => b.trim()).filter((b) => b.startsWith("/"));
  assert.ok(blocks.length < 100, `Expected < 100 header blocks, got ${blocks.length}`);
  for (const block of blocks) {
    const headerPath = block.split(/\r?\n/)[0];
    if (/^\/(?:resources|\.well-known)\/(?!\*$).+/.test(headerPath)) {
      assert.doesNotMatch(block, /Access-Control-Allow-Origin|X-Robots-Tag/, `${headerPath} must not duplicate wildcard parent headers`);
    }
  }

  const distStyles = readDist("styles.css");
  const distStylesSize = Buffer.byteLength(distStyles, "utf8");
  const srcStylesSize = fs.statSync(path.join(ROOT, "styles.css")).size;
  assert.ok(distStylesSize < srcStylesSize && distStylesSize > srcStylesSize * 0.6, `dist/styles.css unexpected size ${distStylesSize} vs src ${srcStylesSize}`);
  for (const sel of [".hp2", ".press-spread", ".guide-prose", ".research-figure", ".ab-choice-grid"]) {
    assert.ok(distStyles.includes(sel), `dist/styles.css missing selector ${sel}`);
  }

  for (const rel of ["models/claude-opus.html", "research/ai-multi-agent-peer-conformity.html"]) {
    const html = readDist(rel);
    assert.doesNotMatch(html, /\/guide-prompts\.js|\/compact-tunings\.js/, `dist/${rel} should not load unused prompt scripts`);
  }
  const focused = readDist("guides/claude-personality.html");
  assert.match(focused, /<script\s+defer\s+src="\/guide-prompts\.js\?v=/);
  assert.doesNotMatch(focused, /\/(?:compact-tunings|integrations|platforms)\.js/);
  const guideHtml = readDist("guides/deepseek-system-prompt-custom-instructions.html");
  for (const script of ["compact-tunings.js", "platforms.js", "integrations.js", "guide-prompts.js"]) {
    assert.match(guideHtml, new RegExp(`<script\\s+defer\\s+src="/${script.replace(".", "\\.")}\\?v=`));
  }
});
