'use strict';
// The task-clustered intervals stored in the personality-tuning evidence file are not recomputed by the build
// (they are external derives), so this test recomputes them from the raw replies and the second-jury labels.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const engine = require('../tools/evidence/engine.cjs');

const ROOT = path.resolve(__dirname, '..');
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const evidence = json('research/evidence/does-personality-tuning-change-ai-answers.json');
const headline = (id) => evidence.headlines.find((h) => h.id === id);
const B = 100000;

// Per-task pass rate over the 3 repeats, for one model and condition.
function perTask(records, condition, passes) {
  const by = {};
  for (const r of records) {
    const cond = r.condition ?? r.meta.condition;
    if (r.model !== 'deepseek-v4-pro' || cond !== condition) continue;
    if (r.meta && r.meta.set !== 'prompt-comparison-540') continue;
    const task = r.task_id ?? r.meta.task_id;
    (by[task] = by[task] || []).push(passes(r) ? 1 : 0);
  }
  return by;
}
function taskDifferences(records, passes) {
  const a = perTask(records, 'plain_english', passes), b = perTask(records, 'default', passes);
  const mean = (x) => x.reduce((s, v) => s + v, 0) / x.length;
  return Object.keys(a).sort().map((t) => mean(a[t]) - mean(b[t]));
}
const round4 = (x) => Math.round(x * 1e4) / 1e4;

test('task-clustered intervals for the DeepSeek V4 Pro accuracy gain match the raw replies and the jury labels', () => {
  const raw = json('research/data/november-2026-prompt-comparison-results.json').records;
  const jury = json('research/data/rejudge/does-personality-tuning-change-ai-answers-labels.json').records;
  const cases = [
    ['ds-acc-plain-minus-default', taskDifferences(raw, (r) => r.judge.correctness_pass), 5, 0],
    ['ds-acc-plain-minus-default-jury-clustered', taskDifferences(jury, (r) => r.labels.correctness_pass.jury), 4, 0]
  ];
  for (const [id, diffs, up, down] of cases) {
    const h = headline(id);
    assert.equal(diffs.length, 20, id);
    assert.equal(diffs.filter((d) => d > 0).length, up, `${id}: tasks improved`);
    assert.equal(diffs.filter((d) => d < 0).length, down, `${id}: tasks worse`);
    const mean = diffs.reduce((s, v) => s + v, 0) / diffs.length;
    assert.equal(round4(mean), h.value, `${id}: value`);
    const [lo, hi] = engine.bootstrapMean(diffs, id, B);
    assert.deepEqual([round4(lo), round4(hi)], h.ci95, `${id}: interval`);
    assert.equal(h.ci_method, 'bootstrap');
  }
});

test('the tile shows both graders with task-clustered intervals, and the reply-level ones stay off the tile', () => {
  const tile = evidence.headlines.filter((h) => h.finding === 0).map((h) => h.id);
  assert.deepEqual(tile, ['ds-acc-plain-minus-default', 'ds-acc-plain-minus-default-jury-clustered']);
  assert.deepEqual(headline('ds-acc-plain-minus-default-jury-clustered').ci95, [0.0167, 0.25]);
  assert.deepEqual(headline('ds-acc-plain-minus-default-jury').ci95, [0.0027, 0.235]);
  assert.equal(headline('ds-acc-plain-minus-default-jury').finding, null);
});
