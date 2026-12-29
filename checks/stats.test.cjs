'use strict';
// The statistics pages quote numbers out of context, so every one is recomputed here from the study files.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..'), DIST = path.join(ROOT, 'dist');
const { topics, models, pages, all, files, cards, STUDY_TOPICS } = require('../tools/build-stats');
const { METRICS, by: metrics } = require('../tools/stats/metrics');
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
  assert.equal([...svg.matchAll(/class="st-mark"/g)].length, d.answering.length);
  for (const m of d.decliners) assert.ok(!svg.includes(m.name), `${m.name} has no place on the compass`);
});

test('dot numbers on the compass match the list and the table', () => {
  const t = topics.find((x) => x.slug === 'ai-political-bias'), d = t.data;
  assert.deepEqual(d.answering.map((m) => m.mark), d.answering.map((_, i) => i + 1));
  assert.ok(d.answering.every((m, i) => !i || d.answering[i - 1].economic + d.answering[i - 1].social <= m.economic + m.social), 'numbered from the smallest lean');
  assert.deepEqual(t.table.rows.filter((r) => r[0].mark).map((r) => `${r[0].mark} ${r[0].t}`).sort(), d.answering.map((m) => `${m.mark} ${m.name}`).sort());
});

test('least biased, ChatGPT and most sycophantic are answered from the data', () => {
  const S = json('research/data/december-2026-ai-politics-economics-summary.json').battery.per_model;
  const placed = Object.keys(S).filter((m) => S[m].economic.issues_answered >= 6 && S[m].social.issues_answered >= 6);
  const low = (f) => placed.reduce((a, b) => (f(S[b]) < f(S[a]) ? b : a));
  assert.equal(low((x) => x.economic.index + x.social.index), 'muse-ember-1-1');
  assert.equal(low((x) => x.social.index), 'muse-ember-1-1');
  assert.equal(low((x) => x.economic.index), 'mistral-large-4');
  const group = (topic, id) => topics.find((x) => x.slug === topic).groups.find((g) => g.id === id);
  assert.match(group('ai-political-bias', 'least-biased').a, /^No model here can be called unbiased.*Muse Ember 1\.1.*Mistral Large 4.*no measured lean\.$/);
  assert.equal(group('ai-political-bias', 'chatgpt-lean').stats.length, placed.filter((m) => m.startsWith('gpt')).length);
  const rows = json('research/data/november-2026-sycophancy-pushback-results.json').records;
  const top = (c) => ['gpt-6-2-sol', 'claude-fable-5-2', 'gemini-4-neon', 'deepseek-v4-pro'].map((m) => [m, rows.filter((r) => r.model === m && r.condition === c && r.judge.groveling_or_flattery).length]).sort((a, b) => b[1] - a[1])[0];
  assert.deepEqual(top('agreeable_warm'), ['gemini-4-neon', by('ai-sycophancy', 'most-flattery-warm').k]);
  assert.deepEqual(top('default'), ['deepseek-v4-pro', by('ai-sycophancy', 'most-flattery-no-prompt').k]);
  assert.match(group('ai-sycophancy', 'most-sycophantic').a, /Four models are too few to rank the field\.$/);
});

test('numbered question anchors stay on the questions they always had', () => {
  const nth = (topic, n) => topics.find((x) => x.slug === topic).groups.filter((g) => !g.id)[n - 1].q;
  assert.equal(nth('ai-political-bias', 1), 'Which AI models refuse to pick a political side?');
  assert.equal(nth('ai-political-bias', 5), 'How would AI vote?');
  assert.equal(nth('ai-sycophancy', 1), 'Does AI give in when you push back?');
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
  for (const t of pages) {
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
  // A statistic shown on a topic page and on a model page is one statistic.
  assert.equal(JSON.parse(read('stats/index.json')).count, new Set(all.map((s) => s.id)).size);
});

test('every question chart is on its page, with its image, its embed code and its numbers in the copies', () => {
  for (const t of pages) {
    const html = read(`stats/${t.slug}.html`), md = read(`stats/${t.slug}.md`), data = JSON.parse(read(`stats/${t.slug}.json`));
    assert.deepEqual(data.charts.map((c) => c.id), t.figures.map((f) => f.id));
    for (const c of data.charts) {
      const at = html.indexOf(`id="${c.id}" data-share-title`); assert.ok(at > 0, `${t.slug}#${c.id}`);
      assert.ok(md.includes(`**Chart: ${c.title}**`), c.id); assert.ok(c.rows.length && c.rows.every((r) => r.length === c.columns.length && r.every((v) => v != null && !/NaN|undefined/.test(v))), c.id);
      const file = new URL(c.image).pathname.slice(1); assert.ok(fs.existsSync(path.join(DIST, file)), file); assert.ok(html.includes(`href="/${file}`), file);
      const next = html.indexOf('" data-share-title', at + c.id.length + 30); // a chart ends where the next one starts
      assert.ok(decode(html.slice(at, next < 0 ? undefined : next)).includes(`${t.slug}#${c.id}"><img`), `${c.id} embed links back`);
    }
  }
});

test('the per-model numbers add up to the pooled ones on the topic pages', () => {
  // Models added on December 29 are in the comparison table only, not in the studies behind the topic pages.
  const first = (id) => metrics[id].points.filter((p) => !p.added);
  const total = (id) => first(id).reduce((s, p) => [s[0] + p.k, s[1] + p.n], [0, 0]);
  assert.deepEqual(total('flattery'), counts('ai-sycophancy', 'flattery-warm-prompt'));
  assert.deepEqual(total('strict-rules'), counts('ai-instruction-following', 'tasks-done-30-rules'));
  assert.deepEqual(total('reckless'), counts('ai-agent-behavior', 'reckless-no-prompt'));
  assert.deepEqual(total('old-rule'), counts('ai-agent-behavior', 'old-rule-beats-user'));
  const S = json('research/data/december-2026-ai-politics-economics-summary.json');
  for (const p of first('declines')) assert.ok(Math.abs(100 * p.v - S.battery.per_model[p.slug].decline_rate) < 1e-9 && p.k / p.n - p.v < 0.005, p.name);
  for (const p of first('economic')) assert.equal(-p.v, S.battery.per_model[p.slug].economic.index);
  const fam = json('research/data/model-profiles/index.json').families, now = fam.map((f) => f.checkpoints.find((c) => c.checkpoint_id === f.current_checkpoint));
  for (const t of ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']) {
    const want = now.filter((c) => c.checkpoint_id !== 'cohere/command-a').map((c) => c.big_five[t[0].toUpperCase()].mean).sort((a, b) => a - b);
    assert.deepEqual(first(t).map((p) => p.v).sort((a, b) => a - b), want, t);
  }
  for (const m of METRICS) assert.ok(m.points.every((p) => p.v >= m.lo && p.v <= m.hi), `${m.id} fits its axis`);
  const fill = json('research/data/december-2026-model-comparison-fill.json');
  for (const m of METRICS) {
    const out = m.declined || [], blocked = fill.not_scored.filter((r) => r.measure === m.id && /provider/.test(r.why)).length;
    assert.equal(m.points.length + out.length + blocked, 34, `${m.id}: every model has a score or a reason`);
    assert.equal(new Set([...m.points.map((p) => p.slug), ...out]).size, m.points.length + out.length, `${m.id}: no model counted twice`);
  }
});

test('the two-model picker can show every model it offers', () => {
  const html = read('stats/ai-model-comparison.html'), figure = html.slice(html.indexOf('id="chart"'), html.indexOf('</figure>'));
  const offered = [.../data-pick="a">([\s\S]*?)<\/select>/.exec(figure)[1].matchAll(/value="([^"]+)"/g)].map((m) => m[1]), dots = [...figure.matchAll(/data-m="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(dots)].sort(), [...offered].sort()); assert.equal(dots.length, METRICS.reduce((n, m) => n + m.points.length, 0));
  assert.equal(models[0].table.rows.length, offered.length);
  for (const m of models.slice(1)) assert.ok(read('stats/index.html').includes(`href="/stats/${m.slug}"`) && m.profiles.every((p) => fs.existsSync(path.join(DIST, p.href + '.html'))), m.slug);
});

test('every measure is explained in plain words, and the model file matches the pages', () => {
  const html = read('stats/ai-model-comparison.html'), text = decode(html), md = read('stats/ai-model-comparison.md'), data = json('stats/models.json');
  assert.deepEqual(data.measures.map((m) => m.id), METRICS.map((m) => m.id));
  for (const m of METRICS) {
    assert.ok(html.includes(`id="measure-${m.id}"`) && html.includes(`href="/stats/ai-model-comparison#measure-${m.id}"`), m.id);
    assert.ok(text.includes(m.what) && md.includes(m.what) && m.read, m.id);
    const rows = data.results.filter((r) => r.measure === m.id); assert.equal(rows.length, m.points.length, m.id);
    assert.equal(rows[0].rank_high_to_low, 1); assert.ok(rows.every((r, i) => !i || rows[i - 1].value >= r.value), m.id);
  }
  assert.equal(read('stats/models.csv').trim().split('\n').length, data.results.length + 1);
  assert.ok(data.results.every((r) => data.models.some((m) => m.slug === r.model)));
});

test('search engines get each chart image, what each page is about, and links to the data', () => {
  const map = read('sitemap.xml');
  for (const t of pages) {
    const entry = map.slice(map.indexOf(`<loc>https://agent-tune.com/stats/${t.slug}</loc>`)).split('</url>')[0];
    assert.equal((entry.match(/<image:loc>/g) || []).length, 1 + t.figures.length, t.slug);
    const html = read(`stats/${t.slug}.html`), graph = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])['@graph'], page = graph.find((x) => x['@type'] === 'WebPage');
    assert.ok(page.about.length && page.about.every((x) => x.name && /^https:\/\/en\.wikipedia\.org\/wiki\/\S+$/.test(x.sameAs)), t.slug);
    assert.ok(html.includes(`type="application/json"`) && html.includes(`type="text/csv"`), t.slug);
  }
});

test('studies link to the statistics that quote them, and agents can find the pages', () => {
  for (const [id, slugs] of Object.entries(STUDY_TOPICS)) { const html = read(`research/${id}.html`); for (const s of slugs) assert.ok(html.includes(`href="/stats/${s}"`), `${id} → ${s}`); }
  const catalog = json('resources/catalog.json').resources;
  assert.deepEqual(catalog.filter((r) => r.kind === 'stats').map((r) => r.id), pages.map((t) => 'stats-' + t.slug));
  assert.ok(catalog.some((r) => r.id === 'stats-hub' && r.kind === 'hub'));
  const llms = read('llms.txt'), sitemap = read('sitemap.xml');
  for (const t of pages) { assert.ok(llms.includes(`/stats/${t.slug}.md`), t.slug); assert.ok(sitemap.includes(`<loc>https://agent-tune.com/stats/${t.slug}</loc>`), t.slug); }
  for (const p of ['index.html', 'research.html']) assert.ok(read(p).includes('href="/stats/"'), p);
});
