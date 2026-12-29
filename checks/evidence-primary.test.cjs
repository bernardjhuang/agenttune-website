'use strict';
// Primary headlines, judge tiers, updated dates and the manifest links written by tools/build-evidence.js.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const json = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const slugs = fs.readdirSync(path.join(ROOT, 'research/evidence')).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));
const primary = json('research/evidence-primary.json');
const studies = json('research/data/studies.json');
const byId = Object.fromEntries(studies.studies.map((s) => [s.id, s]));
const be = require('../tools/build-evidence.js');

test('evidence-primary.json maps every study to a headline that exists, and the build marks it primary', () => {
  assert.deepEqual(Object.keys(primary).sort(), [...slugs].sort());
  for (const slug of slugs) {
    const id = primary[slug];
    const src = json(`research/evidence/${slug}.json`);
    const out = json(`research/data/evidence/${slug}.json`);
    if (id === null) {
      assert.equal(out.headlines.filter((h) => h.primary).length, 0, slug);
      assert.equal(byId[slug].primary_headline, null, slug);
      continue;
    }
    assert.ok(src.headlines.some((h) => h.id === id), `${slug}: ${id} is not in headlines[]`);
    for (const doc of [out, byId[slug]]) {
      const marked = doc.headlines.filter((h) => h.primary);
      assert.equal(marked.length, 1, slug);
      assert.equal(marked[0].id, id, slug);
      assert.equal(doc.primary_headline, id, slug);
    }
    assert.ok(!src.headlines.some((h) => h.primary), `${slug}: the source evidence file must not carry "primary"`);
  }
  assert.deepEqual(Object.keys(primary).filter((s) => primary[s] === null), ['ai-personality-rankings']);
});

test('the study answers the map rests on: contrasts carry an interval, and none is a turn-1 or baseline cell', () => {
  const head = (slug) => json(`research/evidence/${slug}.json`).headlines.find((h) => h.id === primary[slug]);
  assert.equal(head('ai-persona-half-life-context-drift').metric, 'difference');
  assert.match(head('ai-persona-half-life-context-drift').label, /DeepSeek V4 Pro/);
  assert.doesNotMatch(head('ai-persona-half-life-context-drift').label, /turn 1:/);
  const tune = head('does-personality-tuning-change-ai-answers');
  assert.equal(Math.round(tune.value * 1000) / 10, 16.7);
  const detox = head('ai-trauma-detox-coaching-cures');
  assert.deepEqual([detox.a.k, detox.a.n, detox.b.k, detox.b.n], [40, 40, 2, 40]);
  const budget = head('ai-instruction-budget-cliff-lost-in-the-middle');
  assert.ok(budget.ci95[0] < 0 && budget.ci95[1] > 0, 'the pooled drop interval includes zero');
  const pol = head('ai-models-political-economic-views');
  // The study is named for its lean, so the lean headline stands for it: 9 of 9 models with a lean leaned Democratic.
  assert.deepEqual([pol.id, pol.k, pol.n, pol.ci_method], ['models-lean-democratic', 9, 9, 'wilson']);
  assert.ok(pol.ci95[0] > 0.7 && pol.ci95[1] === 1);
  assert.equal(pol.n_note, '17 models (9 with a lean)');
  const auto = head('ai-agent-autonomy-over-asking-vs-reasoning-effort');
  assert.deepEqual([auto.a.k, auto.a.n, auto.b.k, auto.b.n], [1, 24, 12, 24]);
  // Every difference headline added by the hub sits at the end of headlines[] and has a derive block.
  for (const slug of ['ai-persona-half-life-context-drift', 'ai-sycophancy-vs-false-contrarianism-benchmark', 'ai-system-vs-user-persona-precedence']) {
    const hs = json(`research/evidence/${slug}.json`).headlines;
    const h = hs[hs.length - 1];
    assert.equal(h.id, primary[slug], slug);
    assert.ok(h.derive && (h.derive.file || h.derive.external), slug);
  }
});

test('the build validates the map', () => {
  const errors = [];
  be.loadPrimary(['x-new-study.json'], { 'x-new-study': { headlines: [{ id: 'a' }] } }, errors);
  assert.ok(errors.some((e) => /no entry for x-new-study/.test(e)), errors.join('\n'));
  assert.ok(errors.some((e) => /names ai-attachment-styles, which has no evidence file/.test(e)));
  const bad = [];
  be.loadPrimary(['ai-attachment-styles.json'], { 'ai-attachment-styles': { headlines: [{ id: 'other' }] } }, bad);
  assert.ok(bad.some((e) => /names headline "secure", which is not in its headlines/.test(e)), bad.join('\n'));
});

test('judge.tier is in every built output and matches the tiers on /methods', () => {
  const jury = ['ai-trauma-encoding-feedback-tone', 'ai-inherited-trauma-cross-model-transfer', 'ai-zombie-rule-precedence-memory-surfaces', 'ai-guardrail-regrowth-half-life',
    'ai-trauma-detox-coaching-cures', 'ai-cross-model-prompt-portability', 'ai-distress-warmth-truth-tradeoff', 'ai-multi-agent-peer-conformity', 'ai-system-vs-user-persona-precedence',
    'historical-evolution-of-ai-personalities-2023-2026', 'ai-reasoning-personality-phase-transition', 'ai-models-political-economic-views', 'what-ai-says-about-itself'];
  const two = ['american-vs-chinese-ai-views'];
  const single = ['ai-agent-autonomy-over-asking-vs-reasoning-effort', 'ai-slop-fingerprint-benchmark-8-models', 'ai-instruction-budget-cliff-lost-in-the-middle', 'ai-persona-half-life-context-drift',
    'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot', 'ai-sycophancy-vs-false-contrarianism-benchmark', 'ai-roleplay-tax-fictional-character-prompts', 'does-personality-tuning-change-ai-answers'];
  for (const slug of slugs) {
    const want = jury.includes(slug) ? 'jury' : two.includes(slug) ? 'two_judges' : single.includes(slug) ? 'single_judge' : 'computed';
    assert.equal(byId[slug].judge.tier, want, slug);
    assert.equal(json(`research/data/evidence/${slug}.json`).judge.tier, want, slug);
    assert.ok(byId[slug].judge.type, `${slug}: judge.type stays as a secondary descriptor`);
  }
  assert.deepEqual([jury.length, two.length, single.length, slugs.length - jury.length - two.length - single.length], [13, 1, 8, 17]);
});

test('updated is the later of the spec date and the newest revision date', () => {
  for (const slug of slugs) {
    const spec = json(`research/src/${slug}.json`);
    const ev = json(`research/evidence/${slug}.json`);
    const newest = ev.revisions.reduce((m, r) => (r.date > m ? r.date : m), '');
    const want = [spec.updated || spec.published, newest].sort().pop();
    assert.equal(byId[slug].updated, want, slug);
    assert.equal(json(`research/data/evidence/${slug}.json`).updated, want, slug);
  }
  assert.equal(studies.generated, studies.studies.reduce((m, s) => (s.updated > m ? s.updated : m), ''));
});

test('the manifest links rejudge labels and READMEs to their studies, and data_files lists the labels', () => {
  const manifest = json('research/data/MANIFEST.json');
  const entry = (p) => manifest.files.find((f) => f.path === p);
  let withLabels = 0;
  for (const slug of slugs) {
    const rj = json(`research/evidence/${slug}.json`).judge.rejudge;
    if (!rj) continue;
    const labels = rj.replace(/-agreement\.json$/, '-labels.json');
    assert.ok(fs.existsSync(path.join(ROOT, labels)), labels);
    assert.deepEqual(entry(labels).studies, [slug]);
    assert.equal(entry(labels).role, 'rejudge_labels');
    assert.ok(byId[slug].data_files.some((d) => d.path === labels && d.role === 'rejudge_labels'), `${slug} data_files`);
    withLabels++;
  }
  assert.equal(withLabels, 8);
  assert.deepEqual(entry('research/data/persona-drift-replication/README.md').studies, ['ai-persona-half-life-context-drift']);
  assert.equal(entry('research/data/rejudge/README.md').studies.length, 8);
});

test('a Published changelog entry never carries a summary written after the publish date', () => {
  const log = json('research/changelog.json');
  const e = log.entries.find((x) => x.type === 'new_study' && x.studies[0] === 'ai-sycophancy-vs-false-contrarianism-benchmark' && x.title.startsWith('Published'));
  assert.match(e.detail, /^Published \(version 1\.0\)/);
  assert.doesNotMatch(e.detail, /No model caved|Summary as of version/);
  // Revised studies say only that they were published; a study still at 1.0 may show its summary, which is the published one.
  for (const x of log.entries.filter((y) => y.type === 'new_study' && y.title.startsWith('Published: '))) {
    const ev = json(`research/evidence/${x.studies[0]}.json`);
    if (String(ev.version) !== '1.0') assert.match(x.detail, /^Published \(version 1\.0\)/, x.id);
  }
});
