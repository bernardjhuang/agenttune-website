"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const core = require("../resources/tools/core");
const { ROLES, TAXONOMY, GROUPS } = require("../tools/specialist-roles");
const { isPublic } = require("../tools/build-public");

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const readDist = (p) => fs.readFileSync(path.join(DIST, p), "utf8");

test("72-role taxonomy is complete, sums cleanly, and selects exactly the 25 built roles", () => {
  const pubTax = JSON.parse(read("research/data/specialist-roles-taxonomy.json"));
  assert.equal(pubTax.roles.length, 72);
  assert.equal(pubTax.domains.length, 9);
  assert.equal(GROUPS.length, 5);

  const selected = pubTax.roles.filter((r) => r.selected);
  assert.equal(selected.length, 25);
  assert.equal(ROLES.length, 25);

  const builtSlugs = new Set(ROLES.map((r) => r.slug));
  const sortedTax = [...pubTax.roles].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  const taxRankBySlug = Object.fromEntries(sortedTax.map((r, i) => [r.slug, i + 1]));
  const seenRanks = new Set();
  for (const r of ROLES) {
    assert.equal(r.rank, taxRankBySlug[r.slug], `Rank mismatch for ${r.slug}: ${r.rank} !== ${taxRankBySlug[r.slug]}`);
    assert.equal(seenRanks.has(r.rank), false, `Duplicate role rank #${r.rank} on ${r.slug}`);
    seenRanks.add(r.rank);
  }
  for (const row of pubTax.roles) {
    assert.equal(
      row.demand + row.team_leverage + row.failure_specificity + row.empirical_grounding,
      row.total,
      `Score sum mismatch for ${row.slug}`
    );
    assert.ok(builtSlugs.has(row.closest_top25), `Invalid closest_top25 for ${row.slug}`);
    if (row.selected) assert.ok(builtSlugs.has(row.slug), `Selected taxonomy role missing build spec: ${row.slug}`);
  }
});

test("all 25 specialist role templates pass core.check() with zero findings and stay inside empirical budgets", () => {
  const analysis = JSON.parse(read("research/data/specialist-roles-analysis.json"));
  assert.equal(analysis.roles.length, 25);
  assert.equal(analysis.summary.all_zero_lint, true);
  assert.equal(analysis.summary.all_fit_chatgpt_1500, true);
  assert.equal(analysis.summary.all_within_optimal_rule_budget, true);

  for (const r of ROLES) {
    const lint = core.check(r.templateBody);
    assert.deepEqual(lint.findings, [], `${r.slug} template has lint findings`);
    const met = core.metrics(r.templateBody);
    assert.ok(met.characters <= 1500, `${r.slug} exceeds ChatGPT 1,500-char limit (${met.characters})`);
    assert.ok(met.bullets >= 5 && met.bullets <= 15, `${r.slug} outside 5-15 optimal rule budget (${met.bullets})`);
    assert.match(r.templateBody, /material uncertainty/i, `${r.slug} missing material uncertainty guardrail`);

    const bodyMd = read(`resources/roles/${r.slug}.md`);
    const rawMd = read(`library/roles/${r.slug}.md`);
    assert.equal(bodyMd.trim(), r.templateBody.trim(), `${r.slug} body export mismatch`);
    assert.ok(rawMd.includes("agenttune_version: 2"), `${r.slug}.md missing front-matter`);
    // The page's evidence and questions follow the template, so the copy holds what the page holds.
    const at = rawMd.indexOf(bodyMd.trim());
    assert.ok(at > 0, `${r.slug}.md must contain the exact body`);
    assert.match(rawMd.slice(at + bodyMd.trim().length), /^\s+---\s+The role prompt ends above this line\./, `${r.slug}.md must say where the prompt ends`);
  }
});

test("all 25 specialist role pages, hub, OG PNGs, SVG charts, sitemap, and dist assets are published cleanly", () => {
  const sitemap = readDist("sitemap.xml");
  const llms = readDist("llms.txt");
  const llmsFull = readDist("llms-full.txt");
  const catalog = JSON.parse(readDist("library/roles/index.json"));

  assert.equal(catalog.count, 25);
  assert.equal(catalog.total_mapped_roles, 72);
  assert.ok(Buffer.byteLength(llms, "utf8") <= 10240, "dist/llms.txt exceeds 10 KB budget");
  assert.ok(sitemap.includes("<loc>https://agent-tune.com/library/roles/</loc>"));

  const checkSvgPage = (rel) => {
    const html = readDist(rel);
    const svgs = [...html.matchAll(/<svg class="research-chart"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
    assert.ok(svgs.length >= 1, `${rel} missing inline SVG empirical chart`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate element IDs in ${rel}`);
    for (const svg of svgs) {
      const id = svg.match(/<title id="([^"]+)-t">/)?.[1];
      assert.ok(id, `${rel} SVG missing title id`);
      assert.ok(svg.includes(`role="img" aria-labelledby="${id}-t ${id}-d"`), `${rel} SVG missing aria-labelledby`);
      const d = svg.match(/<desc[^>]*>([\s\S]*?)<\/desc>/)?.[1] || "";
      assert.ok(d.length > 80, `${rel} SVG desc too short`);
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/, `${rel} SVG contains non-finite geometry`);
      for (const [, dim] of svg.matchAll(/\b(?:width|height|r)="(-?[0-9.]+)"/g)) {
        assert.ok(Number(dim) >= 0, `${rel} SVG has negative dimension ${dim}`);
      }
    }
  };

  assert.ok(isPublic("library/roles/index.html"));
  assert.ok(isPublic("library/roles/index.md"));
  assert.ok(isPublic("library/roles/index.json"));
  assert.ok(isPublic("og/library/roles/index.png"));
  assert.ok(fs.existsSync(path.join(DIST, "library/roles/index.md")));
  checkSvgPage("library/roles/index.html");

  const libraryHubHtml = readDist("library/index.html");
  assert.ok(libraryHubHtml.includes('id="roles"'), "/library/ missing the roles chooser");

  for (const r of ROLES) {
    const htmlRel = `library/roles/${r.slug}.html`;
    const mdRel = `library/roles/${r.slug}.md`;
    const bodyRel = `resources/roles/${r.slug}.md`;
    const ogRel = `og/library/roles/${r.slug}.png`;

    for (const rel of [htmlRel, mdRel, bodyRel, ogRel]) {
      assert.ok(isPublic(rel), `public-assets.json missing ${rel}`);
      assert.ok(fs.existsSync(path.join(DIST, rel)), `dist missing ${rel}`);
    }
    assert.ok(sitemap.includes(`<loc>https://agent-tune.com/library/roles/${r.slug}</loc>`), `sitemap missing ${r.slug}`);
    assert.ok(llmsFull.includes(`/library/roles/${r.slug}`), `llms-full.txt missing ${r.slug}`); // llms.txt is a router; per-slug lists live in llms-full.txt
    assert.ok(libraryHubHtml.includes(`/library/roles/${r.slug}`), `/library/ missing link to ${r.slug}`);

    const html = readDist(htmlRel);
    assert.doesNotMatch(html, /<meta[^>]+name=["']robots["'][^>]+noindex/i, `${htmlRel} should be indexable`);
    assert.ok(html.indexOf('id="install"') < html.indexOf('id="raw"'), `${htmlRel} should place setup before the raw file`);
    assert.ok(html.includes('id="integration-deep"'), `${htmlRel} missing platform picker`);
    assert.ok(html.includes('"@type":"FAQPage"'), `${htmlRel} missing FAQPage schema`);
    checkSvgPage(htmlRel);
  }
});

test("MCP server exposes all 25 specialist roles via list_resources(kind='role') and get_resource()", async () => {
  const { onRequest } = await import(pathToFileURL(path.join(ROOT, "functions/mcp.js")).href);
  const env = {
    ASSETS: {
      fetch: async (url) => {
        const p = new URL(url).pathname;
        return new Response(fs.readFileSync(path.join(ROOT, p)), {
          headers: { "content-type": p.endsWith(".json") ? "application/json" : "text/markdown" }
        });
      }
    }
  };
  const call = (body) =>
    onRequest({
      request: new Request("https://agent-tune.com/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body)
      }),
      env
    });

  const list = await (await call({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_resources", arguments: { kind: "role", limit: 100 } } })).json();
  assert.ok(!list.result.isError);
  assert.equal(list.result.structuredContent.resources.length, 25);

  for (const id of ["backend-engineer", "project-manager", "agent-orchestrator"]) {
    const res = await (await call({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_resource", arguments: { id } } })).json();
    assert.ok(!res.result.isError, id);
    assert.equal(res.result.structuredContent.kind, "role");
    assert.match(res.result.structuredContent.body, /## Operating rules/);
  }
});
