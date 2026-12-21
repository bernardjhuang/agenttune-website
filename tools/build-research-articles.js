#!/usr/bin/env node
/* Builds /research/<slug>.html from research/src/*.json specs.
 *
 * Same spec shape and page template as the guides (tools/build-guides.js);
 * a spec's `route` must start with /research/ so the page gets the Research
 * navigation state and breadcrumbs. Run after editing any spec:
 *   node tools/build-research-articles.js [slug ...]
 *
 * The research hub (research.html) is hand-maintained. Register a new page in
 * its article grid, in STATIC_PAGES (tools/generate-library.js) and in llms.txt.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { buildPage, datesFor } = require("./build-guides");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "research", "src");
const OUT = path.join(ROOT, "research");

const plain = (t) => String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
function nameTables(html) {
  return html.replace(/<div class="guide-table-wrap"([^>]*)>(\s*)<table\b([^>]*)>(?!\s*<caption)/g, (m, wrapAttrs, gap, tblAttrs, offset) => {
    let label = (/\saria-label="([^"]*)"/.exec(wrapAttrs) || [])[1];
    if (!label) {
      const heads = [...html.slice(0, offset).matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/g)];
      const h = heads.length ? plain(heads[heads.length - 1][1]) : "";
      label = h ? `${h}: table` : "Results table";
    }
    return `<div class="guide-table-wrap"${wrapAttrs}>${gap}<table${tblAttrs}><caption>${label}</caption>`;
  });
}
module.exports = { nameTables };
function main() {
const selected = process.argv.slice(2);
const specs = fs.readdirSync(SRC).filter((f) => f.endsWith(".json") && (!selected.length || selected.includes(f.replace(/\.json$/, ""))));
for (const f of specs) {
  const spec = JSON.parse(fs.readFileSync(path.join(SRC, f), "utf8"));
  if (!spec.route || !spec.route.startsWith("/research/")) throw new Error(`${f}: route must start with /research/`);
  if (spec.route !== `/research/${spec.slug}`) throw new Error(`${f}: route and slug disagree`);
  // A results table with no caption gets one: from its wrapper's aria-label (the words a screen reader already hears), or, for a
  // wrapper that has none, from the heading above it. Every table on a study page then has a visible name.
  const html = nameTables(buildPage(spec, datesFor(spec, path.join("research", "src", f))));
  fs.writeFileSync(path.join(OUT, `${spec.slug}.html`), html);
  console.log(`research/${spec.slug}.html ← ${f}`);
}
console.log(`${specs.length} research pages built.`);
}
if (require.main === module) main();
