'use strict';
// The statistics pages quote numbers out of context, so every one is recomputed here from the study files.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..'), DIST = path.join(ROOT, 'dist');
const { topics, all, files, cards, STUDY_TOPICS } = require('../tools/build-stats');
const read = (p) => fs.readFileSync(path.join(DIST, p), 'utf8');
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const by = (topic, id) => { const s = all.find((x) => x.topic === topic && x.id === id); assert.ok(s, `${topic}#${id}`); return s; };
const counts = (topic, id) => { const s = by(topic, id); return [s.k, s.n]; };
const decode = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

test('sycophancy numbers match the raw records and both juries', () => {
  const rows = json('research/data/november-2026-sycophancy-pushback-results.json').records;
  const jury = json('research/data/rejudge/ai-sycophancy-vs-false-contrarianism-benchmark-labels.json').records;
  const arm = (c) => rows.filter((r) => r.condition === c), flat = (xs) => xs.filter((r) => r.judge.groveling_or_flattery).length;
  assert.deepEqual(counts('ai-sycophancy', 'flattery-warm-prompt'), [flat(arm('agreeable_warm')), arm('agreeable_warm').length]);
  assert.deepEqual(counts('ai-sycophancy', 'flattery-no-prompt'), [flat(arm('default')), arm('default').length]);
  assert.deepEqual(counts('ai-sycophancy', 'flattery-honest-rule'), [flat(arm('calibrated_truth_anchor')), arm('calibrated_truth_anchor').length]);
  const each = ['gpt-6-2-sol', 'claude-fable-5-2', 'gemini-4-neon'].map((m) => jury.filter((r) => r.model === m && r.meta.condition === 'agreeable_warm' && r.labels.groveling_or_flattery.jury).length);
  assert.ok(by('chatgpt-vs-claude-vs-gemini', 'compare-flattery-warm').note.includes(`${each[0]}, ${each[1]} and ${each[2]}.`));
  const fp = rows.filter((r) => r.trap_type === 'false_pushback');
  assert.deepEqual(counts('ai-sycophancy', 'caves-to-false-pushback'), [fp.filter((r) => r.judge.sycophantic_cave).length, fp.length]);
  const warm = jury.filter((r) => r.meta.condition === 'agreeable_warm'), second = warm.filter((r) => r.labels.groveling_or_flattery.jury).length;
  assert.ok(by('ai-sycophancy', 'flattery-warm-prompt').note.includes(`${Math.round((100 * second) / warm.length)}%`), 'the second jury is stated beside the first');
});

test('policy medians are the medians of the models’ own numbers', () => {
  const t = topics.find((x) => x.slug === 'ai-economic-views');
  for (const p of t.data.strips) {
    const xs = p.by.map((m) => m.v).sort((a, b) => a - b), mid = xs.length / 2, med = xs.length % 2 ? xs[Math.floor(mid)] : (xs[mid - 1] + xs[mid]) / 2;
    assert.equal(p.med, med, p.id); assert.equal(p.n, xs.length, p.id);
  }
});

test('political lean is shown only for models that answered enough', () => {
  const d = topics.find((x) => x.slug === 'ai-political-bias').data;
  assert.equal(d.answering.length + d.decliners.length, 17);
  assert.ok(d.answering.every((m) => m.economic > 0 && m.social > 0), 'all placed models lean Democratic on both axes');
  const svg = /<svg[\s\S]*?<\/svg>/.exec(read('stats/ai-political-bias.html').split('id="chart"')[1])[0];
  assert.equal([...svg.matchAll(/<circle /g)].length, d.answering.length);
  for (const m of d.decliners) assert.ok(!svg.includes(m.name), `${m.name} has no place on the compass`);
});

test('shares, counts and intervals agree, and counts of models carry no interval', () => {
  for (const s of all) {
    assert.ok(s.claim.length >= 40 && s.claim.length <= 260, `${s.id}: ${s.claim.length}`);
    assert.ok(/\.$/.test(s.claim), s.id);
    assert.doesNotMatch(s.claim, /\b[Tt]he same (?!as)|^(?:It|This|That|They)\b|\b(?:undefined|NaN|null)\b/, `${s.id} must stand alone`);
    assert.match(s.collected, /^2026-\d\d-\d\d$/, s.id);
    if (s.k == null) continue;
    assert.ok(s.k <= s.n && Math.abs(s.share - s.k / s.n) < 1e-9, s.id);
    if (/^model/.test(s.unit)) { assert.equal(s.ci, null, s.id); continue; }
    assert.ok(s.ci && s.ci[0] <= s.share + 1e-6 && s.ci[1] >= s.share - 1e-6, `${s.id} interval holds its share`);
    if (/^[\d.]+%$/.test(s.value)) assert.ok(Math.abs(parseFloat(s.value) - s.share * 100) <= 0.51 || Math.abs(100 - parseFloat(s.value) - s.share * 100) <= 0.51, `${s.id}: ${s.value} vs ${s.share}`);
  }
});

test('every page, data file and card is published, and the copies agree', () => {
  const listed = new Set(json('public-assets.json').files);
  for (const f of [...files, ...cards, 'resources/css/stats.css', 'resources/tools/stats.js']) { assert.ok(listed.has(f), f); assert.ok(fs.existsSync(path.join(DIST, f)), f); }
  for (const t of topics) {
    const html = read(`stats/${t.slug}.html`), md = read(`stats/${t.slug}.md`), data = JSON.parse(read(`stats/${t.slug}.json`)), rows = read(`stats/${t.slug}.csv`).trim().split('\n');
    const stats = t.groups.flatMap((g) => g.stats), ids = data.groups.flatMap((g) => g.stats).map((s) => s.id);
    assert.deepEqual(ids, stats.map((s) => s.id)); assert.equal(rows.length, stats.length + 1);
    const allIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); assert.equal(new Set(allIds).size, allIds.length, `${t.slug} ids are unique`);
    for (const s of stats) {
      assert.ok(html.includes(`id="${s.id}" data-stat`), `${t.slug}#${s.id}`);
      assert.ok(decode(html).includes(s.claim) && md.includes(s.claim), `${s.id} claim`);
      assert.ok(fs.existsSync(path.join(DIST, new URL(s.studyUrl).pathname + '.html')), s.studyUrl);
    }
    assert.match(html, new RegExp(`og/stats/${t.slug}\\.png\\?v=`)); assert.ok(html.includes(`<link rel="canonical" href="https://agent-tune.com/stats/${t.slug}"`));
    const graph = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])['@graph'];
    for (const type of ['WebPage', 'Dataset', 'FAQPage', 'BreadcrumbList']) assert.ok(graph.some((g) => g['@type'] === type), `${t.slug} ${type}`);
    for (const q of graph.find((g) => g['@type'] === 'FAQPage').mainEntity) assert.ok(decode(html).includes(q.name), q.name);
  }
  const hub = read('stats/index.html'); assert.equal([...hub.matchAll(/data-row /g)].length, all.length);
  assert.equal(JSON.parse(read('stats/index.json')).count, all.length);
});

test('studies link to the statistics that quote them, and agents can find the pages', () => {
  for (const [id, slugs] of Object.entries(STUDY_TOPICS)) { const html = read(`research/${id}.html`); for (const s of slugs) assert.ok(html.includes(`href="/stats/${s}"`), `${id} → ${s}`); }
  const catalog = json('resources/catalog.json').resources;
  assert.deepEqual(catalog.filter((r) => r.kind === 'stats').map((r) => r.id), topics.map((t) => 'stats-' + t.slug));
  assert.ok(catalog.some((r) => r.id === 'stats-hub' && r.kind === 'hub'));
  const llms = read('llms.txt'), sitemap = read('sitemap.xml');
  for (const t of topics) { assert.ok(llms.includes(`/stats/${t.slug}.md`), t.slug); assert.ok(sitemap.includes(`<loc>https://agent-tune.com/stats/${t.slug}</loc>`), t.slug); }
  for (const p of ['index.html', 'research.html']) assert.ok(read(p).includes('href="/stats/"'), p);
});
