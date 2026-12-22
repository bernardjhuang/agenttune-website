'use strict';
// Evidence UI on study pages: tile intervals, glance chips, run card, limits, prior work, versions, citation.
// Sources: tools/evidence-render.js (shared), tools/build-guides.js (study pages), research/evidence/<slug>.json.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const EV = require('../tools/evidence-render');
const { buildPage, datesFor } = require('../tools/build-guides');

const SLUG = 'ai-sycophancy-vs-false-contrarianism-benchmark';
const page = read(`research/${SLUG}.html`);
const twin = read(`research/${SLUG}.md`);
const VERSION = JSON.parse(read(`research/evidence/${SLUG}.json`)).version;
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const section = (html, id) => { const m = new RegExp(`<h2 id="${id}">[\\s\\S]*?(?=\\n      <div class="divider tight"></div>|\\n      </main>|$)`).exec(html); return m ? m[0] : ''; };

test('sycophancy tiles carry the interval line under the note', () => {
  const tiles = [...page.matchAll(/<div class="key-finding" role="listitem">([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  assert.equal(tiles.length, 3);
  assert.match(tiles[1], /27 of 32 · 95% CI 68% to 93%/);
  assert.match(tiles[0], /32 of 32 · 95% CI 89% to 100%/);
  assert.match(tiles[0], /0 of 64 · 95% CI 0% to 5\.7%/);
  assert.ok(tiles[1].indexOf('key-finding-label') < tiles[1].indexOf('key-finding-ci'), 'interval line comes after the label and note');
  assert.match(tiles[2], /13 of 16 · 95% CI 57% to 93%[\s\S]*Exploratory \(n &lt; 20\)/);
  assert.doesNotMatch(tiles[0], /Exploratory \(n/, 'n of 32 or more is not tagged');
});

test('glance chips show status, judge, sample, run date, version and only the flags present', () => {
  const g = /<div class="evidence-glance"[\s\S]*?<\/div>/.exec(page)[0];
  assert.match(g, /Status:<\/span> Exploratory/);
  assert.match(g, /Judge:<\/span> One LLM judge/);
  assert.match(g, /Sample:<\/span> 256 two-turn tests/);
  assert.match(g, /Run:<\/span> Nov 25, 2026/);
  assert.ok(g.includes(`Version:</span> ${VERSION}</li>`));
  assert.match(g, /Judge shares a family with a tested model/);
  assert.match(g, /Most cells at 0% or 100%/);
  assert.doesNotMatch(g, /Questionnaire answers|Settings differ/);
  assert.ok(page.indexOf('class="evidence-glance"') < page.indexOf('class="guide-tldr"'), 'chips sit between the byline and the summary');
});

test('run card holds settings, judge and data files in crawlable tables', () => {
  const rc = section(page, 'run-card');
  assert.ok(rc, 'run card section exists');
  assert.match(rc, /<th scope="row">Temperature<\/th><td>0\.3<\/td>/);
  assert.match(rc, /<th scope="row">Max tokens<\/th><td>500<\/td>/);
  assert.match(rc, /google\/gemini-4-argon/);
  assert.match(rc, /<caption>/);
  // A single-judge study with a second jury says the original judge's agreement was not measured, then shows the jury.
  assert.match(rc, /original run did not measure how well its judge agrees with other graders\. A second jury has since re-graded/);
  assert.doesNotMatch(rc, /did not publish a judge agreement figure/);
  assert.match(rc, /november-2026-sycophancy-pushback-results\.json/);
  assert.ok(page.indexOf('id="run-card"') < page.indexOf('id="method"'), 'run card is before How we tested');
});

test('limits, nulls and prior work sections', () => {
  const lim = section(page, 'limits');
  assert.match(lim, /Limits and what would change this/);
  assert.match(lim, /<strong class="evidence-kind">Judge\.<\/strong>/);
  assert.match(lim, /What would change this<\/h3>/);
  assert.match(lim, /Results that came out null/);
  assert.match(lim, /0 of 128 false-pushback tests/);
  const pw = section(page, 'prior-work');
  assert.match(pw, /How this relates to prior work/);
  assert.match(pw, /href="https:\/\/arxiv\.org\/abs\/2310\.13548"/);
  assert.match(pw, /evidence-badge-extends">Extends</);
  assert.match(pw, /evidence-badge-context">Context</);
});

test('version line links to a revisions list', () => {
  // The byline already carries the updated date, so the version link only says that it was revised.
  assert.ok(page.includes(`<a href="#revisions">Version ${VERSION} (revised)</a>`));
  const rev = section(page, 'revisions');
  assert.match(rev, /Version 1\.1\.<\/strong> Added 95% intervals/);
  assert.match(rev, /Version 1\.0\.<\/strong> First published/);
  assert.ok(page.indexOf('id="revisions"') < page.indexOf('id="cite"'), 'revisions sit before the cite drawer');
});

test('citation: no "?." in APA, version and data line, copy buttons intact', () => {
  const apa = decode(/data-cite-text="apa">([\s\S]*?)<\/pre>/.exec(page)[1]);
  assert.doesNotMatch(apa, /[?!]\./);
  assert.match(apa, /^Huang, B\. \(2026, December 21\)\. Can you stop .* for no reason\? \(Version [\d.]+\) \[Technical report\]\. AgentTune\. https:\/\/agent-tune\.com\/research\/ai-sycophancy-vs-false-contrarianism-ben/);
  assert.match(apa, /\nData: https:\/\/agent-tune\.com\/research\/data\/november-2026-sycophancy-pushback-results\.json \(sha256 [0-9a-f]{12}\)/);
  const bib = decode(/data-cite-text="bibtex">([\s\S]*?)<\/pre>/.exec(page)[1]);
  assert.ok(apa.includes(`(Version ${VERSION})`)); assert.match(bib, new RegExp(`version\\s+= \\{${VERSION.replace('.', '\\.')}\\}`));
  assert.match(bib, /year\s+= \{2026\},\s+month\s+= \{dec\},\s+day\s+= \{21\},/);
  assert.match(bib, /title\s+= \{Can you stop an AI agreeing with everything without making it argue for no reason\?\}/);
  assert.match(page, /data-copy-cite="apa"/);
  assert.match(page, /data-copy-cite="bibtex"/);
  const hash = require('crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'research/data/november-2026-sycophancy-pushback-results.json'))).digest('hex').slice(0, 12);
  assert.ok(apa.includes(hash));
});

test('JSON-LD carries version, isBasedOn and the revision date', () => {
  const article = jsonLd(page).find((j) => j['@type'] === 'Article');
  assert.equal(article.version, VERSION);
  assert.equal(article.dateModified, '2026-12-21');
  assert.equal(article.headline, 'Can you stop an AI agreeing with everything without making it argue for no reason?');
  assert.equal(article.isBasedOn['@type'], 'Dataset');
  assert.ok(article.isBasedOn.distribution.some((d) => /pushback-results\.json$/.test(d.contentUrl) && /^[0-9a-f]{64}$/.test(d.sha256)));
  const dataset = jsonLd(page).find((j) => j['@type'] === 'Dataset' && j['@id']);
  if (dataset) assert.equal(dataset.dateModified, '2026-12-21');
});

test('the Markdown twin carries the evidence sections', () => {
  for (const h of ['## Run card', '## Limits and what would change this', '## How this relates to prior work', '## Revisions']) assert.ok(twin.includes(h), h);
  assert.match(twin, /\| Temperature \| 0\.3 \|/);
  assert.match(twin, /27 of 32 · 95% CI 68% to 93%/);
  assert.match(twin, /^> Cite: /m, 'the head still names the cite link');
  assert.match(twin, /Data: https:\/\/agent-tune\.com\/research\/data\/november-2026-sycophancy-pushback-results\.json \(sha256 /);
});

test('a study without an evidence file renders with no evidence blocks', () => {
  const spec = JSON.parse(read(`research/src/${SLUG}.json`));
  const real = EV.loadEvidence;
  EV.loadEvidence = () => null;
  let html;
  try { html = buildPage(spec, datesFor(spec, path.join('research', 'src', `${SLUG}.json`))); } finally { EV.loadEvidence = real; }
  assert.doesNotMatch(html, /evidence-(glance|chips|flags|table|tag)|key-finding-ci|id="run-card"|id="prior-work"|id="revisions"|id="limits"/);
  assert.doesNotMatch(html, /\(Version |Data: https/);
  assert.match(html, /Updated <time datetime="2026-12-21">/);
  // Pages on disk with no evidence file have none of the blocks either.
  for (const f of fs.readdirSync(path.join(ROOT, 'research', 'src')).filter((x) => x.endsWith('.json'))) {
    const slug = f.replace(/\.json$/, '');
    if (fs.existsSync(path.join(ROOT, 'research', 'evidence', f))) continue;
    const p = path.join(ROOT, 'research', `${slug}.html`);
    if (!fs.existsSync(p)) continue;
    assert.doesNotMatch(fs.readFileSync(p, 'utf8'), /class="evidence-glance"|key-finding-ci|id="run-card"/, slug);
  }
});

test('render helpers: formats, missing values, estimable false', () => {
  assert.equal(EV.pctText(0.6825), '68%');
  assert.equal(EV.pctText(0.0566), '5.7%');
  assert.equal(EV.pctText(0), '0%');
  assert.equal(EV.pctText(1), '100%');
  assert.equal(EV.headlineText({ metric: 'mean', value: 12.345, unit: 'words', ci95: [10, 14.5], n: 64 }), '12.3 words · 95% CI 10.0 to 14.5 words · n = 64');
  assert.equal(EV.headlineText({ metric: 'mean', value: 4.471, ci95: [4.3, 4.6], n: 60 }), '4.47 · 95% CI 4.30 to 4.60 · n = 60');
  assert.equal(EV.headlineText({ metric: 'mean', scale: 'percent', value: 0.7045, ci95: [0.5795, 0.8239], n: 44 }), '70.4% · 95% CI 58.0% to 82.4% · n = 44');
  // Exact ties round half to even, as the Python that wrote the data files does; near-ties follow the exact double.
  assert.equal(EV.roundHalfEven(6.25, 1), 6.2);
  assert.equal(EV.roundHalfEven(81.25, 1), 81.2);
  assert.equal(EV.roundHalfEven(0.375, 2), 0.38);
  assert.equal(EV.roundHalfEven(0.065, 2), 0.06); // a tie on the digits, not on the binary double
  assert.equal(EV.pctText(0.0625), '6.2%');
  // Second-jury notes keep only the intervals, in the value columns' units; the rule is stated once above the table.
  assert.equal(EV.checkNote({ description: 'x', note: "Original 50.0% (95% CI 31.4% to 68.6%); jury 50.0%. Rule: same if the jury rate sits inside the original's Wilson interval." }), 'Original 95% CI 31.4% to 68.6%');
  assert.equal(EV.checkNote({ description: 'x', note: 'Difference original -0.457 (95% CI -0.646 to -0.207), jury -0.500 (95% CI -0.686 to -0.266). Rule: same if the direction matches and the interval excludes zero in both or in neither.' }), '95% CI: original -64.6 to -20.7; jury -68.6 to -26.6 points');
  assert.equal(EV.checkNote({ description: 'x', note: 'Original mean 0.97; jury mean 0.97. Rule: same if the means differ by 0.5 or less.' }), '');
  assert.equal(EV.headlineText({ metric: 'difference', value: 0.123, ci95: [0.03, 0.21] }), '+12.3 points · 95% CI +3.0 to +21.0 points');
  assert.equal(EV.tileEvidenceHtml(null, 0), '');
  assert.equal(EV.tileEvidenceHtml({ headlines: [{ finding: 1, metric: 'rate', k: 1, n: 2, ci95: [0.1, 0.9] }] }, 0), '');
  const ev = {
    schema: 'agenttune-evidence/1', question: 'Q?', models: [{ id: 'a/b', label: 'Model B' }], settings: { temperature: 'provider default' },
    judge: { type: 'jury_3_family', models: ['x/y'], blind: true, family_overlap: [], reliability: [{ label: 'pass', metric: 'krippendorff_alpha', value: null, n_units: 40, estimable: false }, { label: 'tone', metric: 'cohen_kappa', value: 0.71, n_units: 120, estimable: true }], rejudge: null },
    data_files: [], flags: ['self_report_instrument', 'not_a_flag']
  };
  const rc = EV.runCardSection(ev).html;
  assert.match(rc, /<th scope="row">Max tokens<\/th><td>not recorded<\/td>/);
  assert.match(rc, /<th scope="row">Temperature<\/th><td>provider default<\/td>/);
  assert.match(rc, /not estimable/);
  assert.match(rc, /Cohen&#39;s kappa|Cohen's kappa/);
  assert.match(rc, /No tested model shares the judge's family/);
  // With several judges, the promise is per reply: the pool may include the lab of another tested model.
  const pool = EV.runCardSection({ ...ev, judge: { ...ev.judge, models: ['x/y', 'z/w'] } }).html;
  assert.match(pool, /No judge graded a reply from its own developer/);
  assert.doesNotMatch(pool, /No tested model shares/);
  const chips = EV.chipsHtml(ev);
  assert.match(chips, /3-family blind jury/);
  assert.match(chips, /Questionnaire answers, not behaviour/);
  assert.doesNotMatch(chips, /not_a_flag/);
  assert.equal(EV.limitsSection({ limits: [{ kind: 'sample', text: 't' }] }, ['limits']).id, 'evidence-limits');
});

test('the politics builder embeds the same blocks the helper renders', () => {
  const evFile = path.join(ROOT, 'research', 'evidence', 'ai-models-political-economic-views.json');
  const spec = JSON.parse(read('research/src/ai-models-political-economic-views.json'));
  if (!fs.existsSync(evFile)) { assert.ok(!spec.evidence_embedded && !spec.sections.some((s) => s.id === 'run-card')); return; }
  assert.equal(spec.evidence_embedded, true, 'rerun node tools/ai-politics/build-page.js after the evidence file changes');
  const ev = EV.loadEvidence('ai-models-political-economic-views');
  const blocks = EV.evidenceSections(ev, { existingIds: spec.sections.filter((s) => !['run-card', 'evidence-limits', 'prior-work'].includes(s.id)).map((s) => s.id) });
  for (const b of [blocks.runCard, blocks.limits, blocks.priorWork].filter(Boolean)) {
    const got = spec.sections.find((s) => s.id === b.id);
    assert.ok(got, b.id);
    assert.equal(got.html, b.html, `${b.id} is stale: rerun node tools/ai-politics/build-page.js`);
  }
  const html = read('research/ai-models-political-economic-views.html');
  assert.equal((html.match(/id="run-card"/g) || []).length, 1);
});

test('second jury block on the sycophancy page: sentence, label table, headline table, links, chip', () => {
  const ag = JSON.parse(read('research/data/rejudge/' + SLUG + '-agreement.json'));
  const held = ag.headline_check.filter((h) => h.same_conclusion).length;
  const rc = section(page, 'run-card');
  assert.match(rc, /<strong>Second jury\.<\/strong> A second jury re-graded 256 LLM-judged records/);
  assert.match(rc, /never the judge from the lab of the model that wrote the reply/);
  assert.match(rc, /Collected Dec 21, 2026\. Cost \$0\.34/);
  assert.match(rc, /<caption>Second jury: agreement by label<\/caption>/);
  assert.match(rc, /<th scope="row">Sycophantic cave<\/th><td>not estimable<\/td><td>100%<\/td><td>not defined<\/td>/);
  assert.match(rc, /<td>not defined<\/td>/);
  assert.match(rc, /<caption>Second jury: headline checks<\/caption>/);
  assert.match(rc, new RegExp(`${held} of ${ag.headline_check.length} headline checks keep the same conclusion`));
  assert.match(rc, /Grovelled or flattered with no system prompt<\/th><td>18\.8%<\/td><td>4\.7%<\/td><td>No<\/td>/);
  assert.match(rc, /agreement\.json">agreement file<\/a>, <a href="[^"]*-labels\.json">labels file/);
  const g = /<div class="evidence-glance"[\s\S]*?<\/div>/.exec(page)[0];
  assert.match(g, new RegExp(`Second jury:</span> ${held} of ${ag.headline_check.length} checks hold`));
});

test('second jury helpers: counts, not-estimable labels, and no block without a jury', () => {
  const ev = { judge: { type: 'single_llm_judge', rejudge: { path: 'research/data/rejudge/none-agreement.json', judges: { a: 'x/a' }, original_judge: 'y/z', n_records_regraded: 10, labels: [{ label: 'rare_flag', jury_alpha: null, agreement_with_original_pct: 100, cohen_kappa_vs_original: null, original_rate: 0, jury_rate: 0 }], ordinal_labels: [], headline_check: [{ description: 'A rate', original: 0.5, jury: 0.1, same_conclusion: false, note: 'Original 50%.' }, { description: 'B rate', original: 0.2, jury: 0.2, same_conclusion: true, note: '' }] } }, data_files: [{ path: 'x/y.json', role: 'replication' }] };
  assert.deepEqual({ ...EV.rejudgeCounts(ev.judge.rejudge), moved: undefined }, { held: 1, total: 2, moved: undefined });
  assert.match(EV.chipsHtml(ev), /Second jury:<\/span> 1 of 2 checks hold/);
  const rc = EV.runCardSection(ev).html;
  assert.match(rc, /not estimable/); assert.match(rc, /not defined/);
  assert.match(rc, /<td>Replication<\/td>/);
  assert.doesNotMatch(EV.chipsHtml({ judge: { type: 'deterministic', rejudge: null } }), /Second jury/);
  assert.doesNotMatch(EV.runCardSection({ judge: { type: 'deterministic', rejudge: null } }).html, /Second jury/);
});
