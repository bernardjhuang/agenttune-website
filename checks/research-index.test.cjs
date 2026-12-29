'use strict';
// Research index pages (/research/studies, /research/changelog), the hub's researcher strip and cards,
// and the rewritten methods page. Built by tools/build-research-index.js, tools/research-hub.js, methods.html.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const json = (rel) => JSON.parse(read(rel));
const facts = json('tools/site-facts.json');
const slugs = fs.readdirSync(path.join(ROOT, 'research/src')).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));
const ix = require('../tools/build-research-index.js');
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test('studies page has one readable row per study with the required columns', () => {
  const html = read('research/studies.html');
  assert.equal(slugs.length, facts.counts.studies);
  const body = html.slice(html.indexOf('<tbody>'), html.indexOf('</tbody>'));
  const rows = body.split('<tr ').slice(1);
  assert.equal(rows.length, slugs.length);
  for (const slug of slugs) assert.ok(body.includes(`href="/research/${slug}"`), slug);
  const heads = [...html.matchAll(/<th scope="col"[^>]*>([^<]*)<\/th>/g)].map((m) => m[1]);
  assert.deepEqual(heads, ['Study', 'Kind', 'Question', 'Headline number and 95% CI', 'n and unit', 'Models', 'Run date', 'Judge', 'Status', 'Flags', 'Data']);
  for (const row of rows) assert.equal((row.match(/<td[ >]/g) || []).length, heads.length - 1);
  assert.match(html, /<caption>/);
  // No-JS: the filter form is hidden until the script shows it, and the table is already in the page.
  assert.match(html, /<form class="rx-filters"[^>]*\bhidden\b/);
  assert.match(html, /id="f-hide-questionnaire"/);
  assert.match(html, /Hide questionnaire pages/);
  assert.doesNotMatch(html, /Show only experiments/);
  assert.match(html, /How to cite/);
  assert.match(html, /href="\/research\/data\/studies\.json"/);
});

test('studies page counts are derived from the rows, and the questionnaire filter covers every questionnaire page', () => {
  const rows = ix.loadStudies(ROOT);
  assert.equal(rows.length, slugs.length);
  const kinds = (k) => rows.filter((r) => r.kind === k).length;
  const atlas = rows.filter((r) => r.atlas);
  assert.equal(atlas.length, 12);
  for (const r of rows) {
    assert.ok(Object.keys(ix.KIND_LABEL).includes(r.kind), `${r.slug} kind ${r.kind}`);
    const tier = facts.study_methods[r.slug].judging_tier;
    assert.equal(r.judgeTier, { '3-family-orthogonal': 'jury', 'two-judges': 'two_judges', 'single-judge': 'single_judge', 'deterministic-self-report': 'computed' }[tier], r.slug);
  }
  const interventions = kinds('experiment') + kinds('audit');
  const questionnaires = kinds('survey') + kinds('profile_overview');
  assert.equal(interventions + questionnaires, rows.length);
  assert.deepEqual([interventions, questionnaires, kinds('survey'), kinds('profile_overview')], [20, 19, 14, 5]);
  const html = read('research/studies.html');
  assert.equal((html.match(/data-questionnaire="1"/g) || []).length, questionnaires);
  assert.equal((html.match(/data-questionnaire="0"/g) || []).length, interventions);
  assert.match(html, /20 are experiments or method audits/);
  assert.match(html, /19 are questionnaire pages \(14 surveys and 5 profile overviews\), 12 of which are Personality Atlas pages/);
  assert.doesNotMatch(html, /22 are experiments/);
  assert.match(read('research/studies.md'), /20 are experiments or method audits[^]*19 are questionnaire pages/);
});

test('studies table shows the primary headline, tier and status display text, and sorts honestly', () => {
  const rows = ix.loadStudies(ROOT);
  const html = read('research/studies.html');
  const body = html.slice(html.indexOf('<tbody>'), html.indexOf('</tbody>'));
  const trs = body.split('<tr ').slice(1);
  const cellsOf = (tr) => [...tr.matchAll(/<(?:td|th)\b([^>]*)>([^]*?)<\/(?:td|th)>/g)].map((m) => ({ attrs: m[1], html: m[2] }));
  const primary = json('research/evidence-primary.json');
  for (const r of rows) {
    const tr = trs.find((x) => x.includes(`href="/research/${r.slug}"`));
    const cells = cellsOf(tr);
    const ev = json(`research/evidence/${r.slug}.json`);
    const pid = primary[r.slug];
    if (pid) {
      const h = ev.headlines.find((x) => x.id === pid);
      assert.ok(h, `${r.slug} primary ${pid}`);
      assert.match(cells[3].html, new RegExp(esc(h.label.replace(/&/g, '&amp;').slice(0, 28))), r.slug);
      assert.match(cells[3].attrs, /^\s*$/, `${r.slug} headline has no sort key (percents, points, scores and bits do not compare)`);
      const first = (ev.headlines || [])[0];
      if (first && first.id !== pid) assert.ok(!cells[3].html.includes(esc(first.label)) || first.label === h.label, `${r.slug} shows its baseline cell instead of the primary headline`);
    } else {
      assert.match(cells[3].html, /rx-verdict/, `${r.slug} shows its verdict sentence`);
    }
    // Kind sorts as text, Question has no sort key, Judge shows the tier text.
    assert.match(cells[1].attrs, /data-sort="[a-z ]+"/, r.slug);
    assert.ok(!/data-sort/.test(cells[2].attrs), `${r.slug} question`);
    assert.ok(cells[7].html.includes(ix.TIER_LABEL[r.judgeTier]), r.slug);
  }
  assert.ok(html.includes('Pre-specified (timestamped commit)'));
  assert.doesNotMatch(body, />Preregistered</);
  // "not meaningful" instead of an interval over fewer than 5 units, percents for 0 to 1 scores.
  const hist = trs.find((x) => x.includes('href="/research/historical-evolution-of-ai-personalities-2023-2026"'));
  assert.match(hist, /interval not meaningful/);
  assert.doesNotMatch(hist, /20\.0 to 100\.0/);
  assert.equal(ix.formatHeadline({ id: 'x', label: 'm', metric: 'mean', scale: 'percent', value: 0.7045, n: 44, ci95: [0.58, 0.824] }).value, '70.4%');
  const few = ix.formatHeadline({ metric: 'rate', value: 0.75, k: 3, n: 4, ci95: [0.3, 0.95] });
  assert.equal(few.detail, '3 of 4; interval not meaningful with fewer than 5 units');
  assert.equal(few.ciText, null);
  // Sort script: numeric only when a cell has a numeric data-sort; no success message for a sort that changed nothing.
  assert.match(html, /rows\.some\(function\(r\)\{var v=r\.cells\[i\]\.getAttribute\('data-sort'\)/);
  assert.match(html, /Rows are already in this order/);
  assert.doesNotMatch(html, /numeric=rows\.every/);
  // Phone layout: Study column sticky on the left, no sticky-top rule, low-value columns hidden under 700px.
  assert.match(html, /\.rx-table thead th:first-child, \.rx-table tbody th \{ position: sticky; left: 0;/);
  assert.doesNotMatch(html, /position: sticky; top: 0/);
  assert.match(html, /@media \(max-width: 700px\)[^}]*\{[^]*\.rx-lo \{ display: none; \}/);
});

test('a study with an evidence file shows its intervals, and missing facts say "not recorded"', () => {
  const evidence = json('research/evidence/ai-sycophancy-vs-false-contrarianism-benchmark.json');
  const row = ix.loadStudies(ROOT).find((r) => r.slug === evidence.id);
  assert.equal(row.source, 'evidence');
  assert.equal(row.n, evidence.n_total);
  assert.equal(row.unit, evidence.unit);
  assert.equal(row.judgeType, 'single_llm_judge');
  assert.equal(row.judgeTier, 'single_judge');
  assert.equal(row.flags.length, evidence.flags.length);
  const h = evidence.headlines.find((x) => x.id === json('research/evidence-primary.json')[evidence.id]);
  assert.equal(h.metric, 'difference');
  assert.match(row.headline.detail, new RegExp(`${h.a.k} of ${h.a.n} vs ${h.b.k} of ${h.b.n}`));
  assert.match(row.headline.detail, /95% CI -31\.8 to -1\.8 points/);
  const html = read('research/studies.html');
  const mine = html.slice(html.indexOf(`href="/research/${evidence.id}"`)).split('</tr>')[0];
  assert.match(mine, /256 two-turn test/);
  assert.match(mine, /Nov 25, 2026/);
  assert.match(mine, /One LLM judge, re-graded by a second jury/);
  // Every study now has an evidence file: no row may fall back to "95% CI not recorded" when its evidence has an interval.
  for (const r of ix.loadStudies(ROOT)) {
    const ev = json(`research/evidence/${r.slug}.json`);
    const pid = json('research/evidence-primary.json')[r.slug];
    const first = pid && ev.headlines.find((x) => x.id === pid);
    if (first && Array.isArray(first.ci95)) assert.doesNotMatch(r.headline.detail, /95% CI not recorded/, r.slug);
  }
});

test('evidence rows accept the compact studies.json shape and format numbers as the style guide asks', () => {
  const compact = ix.evidenceToRow({
    slug: 'x', kind: 'survey', question: 'Q?', status: 'exploratory', n: 40, unit: 'runs', models: ['a/b', { id: 'c/d', label: 'D' }],
    judge_type: 'self_report', flags: ['one_run'], collected: { start: '2026-12-01', end: '2026-12-02' },
    headline: { label: 'Passed', metric: 'rate', value: 0.84375, k: 27, n: 32, ci95: [0.6825, 0.9314] }
  });
  assert.equal(compact.n, 40);
  assert.equal(compact.modelCount, 2);
  assert.equal(compact.judgeType, 'self_report');
  assert.deepEqual(compact.collected, { start: '2026-12-01', end: '2026-12-02' });
  assert.equal(compact.headline.value, '84%');
  assert.equal(compact.headline.detail, '27 of 32; 95% CI 68% to 93%');
  assert.equal(ix.formatHeadline({ metric: 'rate', value: 0, k: 0, n: 64, ci95: [0, 0.0566], small_n: false }).detail, '0 of 64; 95% CI 0% to 5.7%');
  assert.equal(ix.formatHeadline({ metric: 'difference', value: 0.1667, ci95: [0.01, 0.31] }).value, '+16.7 points');
  assert.equal(ix.formatHeadline({ metric: 'rate', value: 0.5, k: 4, n: 8, ci95: [0.2, 0.8], small_n: true }).small, true);
});

test('changelog merges hand entries with generated Published and Revised entries, newest first', () => {
  const log = json('research/changelog.json');
  assert.equal(log.schema, 'agenttune-changelog/1');
  const dates = log.entries.map((e) => e.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  const ids = log.entries.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const e of log.entries) {
    assert.ok(Object.keys(ix.CHANGE_TYPES).includes(e.type), e.type);
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/);
    for (const s of e.studies) assert.ok(slugs.includes(s), s);
  }
  const published = log.entries.filter((e) => e.type === 'new_study' && e.title.startsWith('Published: '));
  assert.equal(published.length, slugs.length);
  assert.ok(log.entries.some((e) => e.type === 'site' && e.date === '2026-12-21' && /95% intervals, a run card, limits and prior work/.test(e.title)));
  const revised = log.entries.filter((e) => e.type === 'revision' && /^Revised to version 1\.1/.test(e.title));
  assert.ok(revised.some((e) => e.studies[0] === 'ai-sycophancy-vs-false-contrarianism-benchmark' && e.date === '2026-12-21'));
  const src = json('research/changelog-src.json');
  for (const e of src.entries) assert.ok(log.entries.some((x) => x.title === e.title && x.date === e.date), e.title);
});

test('changelog page lists every entry, has type filters that need scripts, and links the feeds', () => {
  const log = json('research/changelog.json');
  const html = read('research/changelog.html');
  assert.equal((html.match(/<li class="cl-item"/g) || []).length, log.entries.length);
  assert.match(html, /<ul class="cl-types"[^>]*\bhidden\b/);
  assert.match(html, /href="\/research\/changelog\.xml"/);
  assert.match(html, /rel="alternate" type="application\/atom\+xml"/);
  const atom = read('research/changelog.xml');
  assert.match(atom, /^<\?xml version="1.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom">/);
  assert.equal((atom.match(/<entry>/g) || []).length, log.entries.length);
  assert.equal(new Set([...atom.matchAll(/<id>([^<]+)<\/id>/g)].map((m) => m[1])).size, log.entries.length + 1);
  assert.ok(atom.indexOf(`<updated>${log.entries[0].date}`) > 0);
});

test('hub has the researcher strip, dated New chips and an evidence line on study cards', () => {
  const html = read('research.html');
  const start = html.indexOf('<nav class="hub-researchers"');
  const strip = html.slice(start, html.indexOf('</nav>', start));
  for (const href of ['/research/studies', '/methods', '/research/data/MANIFEST.json', '/research/data/studies.json', '/research/changelog', '/research/studies#how-to-cite']) assert.ok(strip.includes(`href="${href}"`), href);
  assert.match(html, /<span class="hub-new">New · Dec 20<\/span>/);
  const grid = html.slice(html.indexOf('id="study-grid"'), html.indexOf('id="study-show-all"'));
  const cards = grid.split('<a class="hub-article-card"').slice(1);
  assert.equal(cards.length, slugs.length);
  assert.equal(cards.filter((c) => c.includes('hub-article-evidence')).length, cards.length);
  assert.match(grid, /256 two-turn tests · One LLM judge, re-graded by a second jury · run Nov 25, 2026/);
  // The filter and sort controls are still there.
  assert.match(html, /data-research-filter/);
  assert.match(html, /<select id="research-sort">/);
});

test('the hub still fails loudly when a study has no card copy', () => {
  const hub = require('../tools/research-hub.js');
  assert.deepEqual(Object.keys(hub.CARD_COPY).sort(), [...slugs].sort());
  const copy = hub.CARD_COPY['ai-hexaco-personalities'];
  delete hub.CARD_COPY['ai-hexaco-personalities'];
  try {
    assert.throws(() => hub.buildStudyIndex(ROOT), /no card copy for ai-hexaco-personalities/);
  } finally {
    hub.CARD_COPY['ai-hexaco-personalities'] = copy;
  }
});

test('methods page keeps its anchors, adds the researcher sections and matches the data it cites', () => {
  const html = read('methods.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const id of ['one-screen', 'sampling', 'judging', 'scales', 'provenance', 'what-we-measure', 'statistics', 'instruments', 'reproducibility', 'disclosures', 'references']) assert.ok(ids.has(id), `#${id}`);
  const start = html.indexOf('<nav class="methods-toc"');
  const toc = html.slice(start, html.indexOf('</nav>', start));
  const targets = [...toc.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(targets.length >= 8);
  for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(m[1]), `#${m[1]}`);
  // Sampling counts come from the model-profile index, not from memory.
  const idx = json('research/data/model-profiles/index.json');
  const all = idx.families.flatMap((f) => [...f.checkpoints, ...(f.quarantined_checkpoints || [])]);
  const temp = all.filter((c) => c.sampling_mode === 'temp=0.7').length;
  const dflt = all.length - temp;
  assert.equal(all.length, idx.total_tested_checkpoints);
  assert.match(html, new RegExp(`${temp} of the ${all.length} checkpoints were run at temperature 0\\.7`));
  assert.match(html, new RegExp(`The other ${dflt} do not accept`));
  const valid = idx.families.flatMap((f) => f.checkpoints).reduce((a, c) => a + c.n_valid, 0);
  assert.match(html, new RegExp(`${idx.primary_checkpoints} ranked checkpoints have ${valid.toLocaleString('en-US')} valid runs`));
  // Tier lists match site-facts exactly.
  const tierOf = { 'Studies with a three-family jury': '3-family-orthogonal', 'Studies with two LLM judges': 'two-judges', 'Studies with one LLM judge': 'single-judge', 'Studies computed directly': 'deterministic-self-report' };
  for (const [label, tier] of Object.entries(tierOf)) {
    const at = html.indexOf(`aria-label="${label}"`);
    const list = html.slice(at, html.indexOf('</ul>', at));
    const got = [...list.matchAll(/href="\/research\/([^"]+)"/g)].map((m) => m[1]).sort();
    const want = Object.entries(facts.study_methods).filter(([, v]) => v.judging_tier === tier).map(([k]) => k).sort();
    assert.deepEqual(got, want, label);
  }
  assert.match(html, /second jury has re-graded these 8 studies/);
  assert.match(html, /Wilson/);
  assert.match(html, /Newcombe/);
  assert.match(html, /No multiple-comparison correction/);
  assert.match(html, /rights-migration\.json/);
  assert.match(html, /hello@agent-tune\.com/);
  assert.match(html, /simulat/i);
  for (const id of ['2309.08163', '2311.05297', '2505.08245']) assert.ok(html.includes(`https://arxiv.org/abs/${id}`), id);
  const rights = json('research/data/rights-migration.json');
  for (const item of ['OEJTS-derived item 1', 'OEPS-derived items 15 and 32']) assert.ok(rights.adaptations.some((a) => a.includes(item)), item);
  assert.match(html, /OEJTS-derived item 1/);
  assert.match(html, /items 15 and 32/);
});

test('new pages are registered for the sitemap, the public bundle and the Functions route list', () => {
  const sitemap = read('sitemap.xml');
  const assets = new Set(json('public-assets.json').files);
  for (const p of ['research/studies.html', 'research/studies.md', 'research/changelog.html', 'research/changelog.md', 'research/changelog.json', 'research/changelog.xml']) {
    assert.ok(assets.has(p), p);
    assert.ok(fs.existsSync(path.join(ROOT, p)), p);
  }
  assert.ok(sitemap.includes('<loc>https://agent-tune.com/research/studies</loc>'));
  assert.ok(sitemap.includes('<loc>https://agent-tune.com/research/changelog</loc>'));
  const routes = json('_routes.json');
  assert.ok(routes.exclude.includes('/research/changelog.json') && routes.exclude.includes('/research/changelog.xml'));
  for (const f of ['studies', 'changelog']) {
    const md = read(`research/${f}.md`);
    assert.ok(md.startsWith('# '), f);
    assert.ok(md.includes(`Source: https://agent-tune.com/research/${f}`), f);
  }
});
