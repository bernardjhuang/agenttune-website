'use strict';
// Pages that restate study findings (home, hub cards, methods, quizzes) must match the built evidence.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const ev = (slug) => JSON.parse(read(`research/evidence/${slug}.json`));

test('home page quotes the task-clustered second-jury interval for the tuning gain', () => {
  const e = ev('does-personality-tuning-change-ai-answers');
  const h = e.headlines.find((x) => x.id === 'ds-acc-plain-minus-default-jury-clustered');
  assert.deepEqual(h.ci95.map((v) => Math.round(v * 1000) / 10), [1.7, 25]);
  const home = read('index.html');
  assert.match(home, /\+11\.7 points by a second jury \(95% CI \+1\.7 to \+25\.0, task-clustered\)/);
  assert.ok(!home.includes('+0.3 to +23.5'));
  assert.ok(home.includes('/research/ai-sycophancy-vs-false-contrarianism-benchmark'));
});

test('hub cards leave Cohere Command A out of the Agreeableness ranges, as the study pages do', () => {
  const html = read('research.html');
  for (const slug of ['ai-big-five-personalities', 'ai-personality-rankings', 'what-personality-type-are-open-source-models']) {
    const card = html.split('<a class="hub-article-card"').find((c) => c.includes(`href="/research/${slug}"`));
    assert.ok(card, slug);
    assert.ok(/35\.3/.test(card), `${slug} card starts the range at 35.3`);
    assert.ok(!/from 30\.0|ranges from 30\.0/.test(card), `${slug} card must not start the range at 30.0`);
  }
});

test('methods page: judge pool, clustered intervals and the headline-check count', () => {
  const m = read('methods.html');
  assert.ok(m.includes('task-clustered interval'));
  assert.ok(m.includes('The politics study drew from GPT-6 Luna'));
  assert.ok(m.includes('56 of 61 headline checks'));
});

test('hub dataset description counts 12 jury studies', () => {
  assert.ok(read('research.html').includes('Krippendorff alpha (12 studies)'));
});

test('tuning quiz note does not claim a persona label was tested alone', () => {
  assert.ok(!read('tools/build-quizzes.js').includes('rules outperform bare persona labels'));
});
