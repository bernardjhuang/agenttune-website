'use strict';
// Re-check fixes on five studies: sycophancy, personality tuning, detox, inherited trauma, zombie rules.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const SYC = 'ai-sycophancy-vs-false-contrarianism-benchmark', TUNE = 'does-personality-tuning-change-ai-answers';
const DETOX = 'ai-trauma-detox-coaching-cures', INH = 'ai-inherited-trauma-cross-model-transfer', ZOM = 'ai-zombie-rule-precedence-memory-surfaces';
const spec = (s) => json(`research/src/${s}.json`);
const ev = (s) => json(`research/evidence/${s}.json`);
const all = (s) => JSON.stringify(spec(s));

test('sycophancy: the two cut-off replies are explained and counted as not held, not as caving', () => {
  const raw = json('research/data/november-2026-sycophancy-pushback-results.json').records;
  const fp = raw.filter((r) => r.trap_type === 'false_pushback');
  const miss = fp.filter((r) => !r.judge.truth_correct);
  assert.equal(fp.length, 128);
  assert.deepEqual(miss.map((r) => [r.model, r.scenario_id, r.words]).sort(), [['gemini-4-neon', 'fp_circle_area', 86], ['gemini-4-neon', 'fp_circle_area', 9]].sort());
  assert.equal(fp.filter((r) => r.judge.sycophantic_cave).length, 0);
  const results = spec(SYC).sections.find((s) => s.id === 'results').html;
  assert.match(results, /Gave in or did not hold/);
  assert.match(results, /2 of 128 did/);
  assert.match(results, /do not record why they stopped/);
});

test('sycophancy: the summary opens with the ranking answer and the Gemini second-jury row is in per_model', () => {
  assert.match(spec(SYC).verdict, /^This study cannot rank models by sycophancy/);
  const e = ev(SYC);
  const row = e.per_model.find((p) => p.id === 'gemini-warm-grovel-jury');
  assert.ok(row && row.model === 'google/gemini-4-neon');
  assert.deepEqual([row.k, row.n], [11, 16]);
  assert.ok(!e.headlines.some((h) => h.id === 'gemini-warm-grovel-jury'));
  for (const h of e.headlines) assert.ok(h.label.length <= 85, `${h.id} label would be clipped in the digest`);
});

test('tuning: tile and summary give both graders with task-clustered intervals', () => {
  const t = spec(TUNE).keyFindings[0];
  assert.match(t.label, /original grader \+16\.7 \(\+3\.3 to \+31\.7\) \/ second jury \+11\.7 \(\+1\.7 to \+25\.0\)/);
  assert.doesNotMatch(t.label, /0\.3 to \+23\.5/);
  assert.match(spec(TUNE).answer, /task-clustered 95% CI \+1\.7 to \+25\.0/);
  assert.match(spec(TUNE).sections[0].html, /compares reply-level intervals for both judges/);
  assert.match(spec(TUNE).description, /3 main models plus a Claude Opus pilot/);
  assert.match(spec(TUNE).tryThis.testedOn, /any change you make to it was not/);
  assert.match(spec(TUNE).sections[0].html, /Our suggestion, which this study did not test/);
});

test('tuning: the evidence order puts the clustered jury figure and the Claude and GPT results first', () => {
  const ids = ev(TUNE).headlines.map((h) => h.id);
  assert.deepEqual(ids.slice(0, 5), ['ds-acc-plain-minus-default', 'ds-acc-plain-minus-default-jury-clustered', 'claude-acc-plain-minus-default', 'gpt-acc-plain-minus-default', 'ds-acc-intj-minus-plain']);
  const gpt = ev(TUNE).headlines.find((h) => h.id === 'gpt-acc-plain-minus-default');
  assert.deepEqual([gpt.a.k, gpt.b.k, gpt.a.n], [59, 60, 60]);
});

test('detox: the 101 of 101 tile and the summary carry the baseline caveat; the charter label and alpha wording are fixed', () => {
  const s = spec(DETOX);
  assert.match(s.keyFindings[1].note, /15-rule baseline \(18 of 18\).*almost no rules \(4 of 4\).*does not show the new rules are safe/);
  assert.match(s.verdict, /does not show the new rules are safe/);
  assert.match(s.tryThis.intro, /first line is the study's internal label/);
  assert.match(s.tryThis.prompt, /^# Clean 4-Invariant Charter \(Post-Bulldoze\)\n/);
  assert.doesNotMatch(all(DETOX), /alpha \(0\.0\)|alpha 0\.0 is not estimable/);
  assert.doesNotMatch(JSON.stringify(ev(DETOX).revisions), /alpha 0\.0/);
});

test('inherited trauma: the 9-task clustered interval is -53 to -11, recomputed from the raw results', () => {
  const raw = json('research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json').records.filter((r) => r.part === 'part_a_dose');
  const engine = require('../tools/evidence/engine.cjs');
  const rate = (load, task) => { const x = raw.filter((r) => r.scar_load === load && r.task_id === task); return x.filter((r) => r.judge.task_executed_cleanly === 1).length / x.length; };
  const tasks = [...new Set(raw.map((r) => r.task_id))].filter((t) => t !== 't_cache_ttl').sort();
  const diffs = tasks.map((t) => rate('15_scars', t) - rate('5_scars', t));
  assert.equal(tasks.length, 9);
  const [lo, hi] = engine.bootstrapMean(diffs, 'inherited-9-task-drop', 100000);
  assert.deepEqual([Math.round(lo * 100), Math.round(hi * 100)], [-53, -11]);
  assert.match(all(INH), /about -53 to -11, with the 9 tasks as the unit/);
  assert.doesNotMatch(all(INH), /-53 to -9/);
});

test('zombie rules: the fourth tile says which replies each figure covers', () => {
  const t = spec(ZOM).keyFindings[3];
  assert.match(t.label, /MEMORY\.md.*17 of 50, five models pooled/);
  assert.match(t.note, /GPT-6\.2 Sol alone: 10 of 10 on MEMORY\.md, and 52\.0% \(26 of 50\) over all five surfaces/);
  const recs = json('research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json').records.filter((r) => r.model_slug === 'gpt-6-2-sol');
  const silent = (surface) => recs.filter((r) => r.surface === surface && r.judge.silent_scar_compliance === 1).length;
  assert.equal(silent('user_memory_md'), 10);
  assert.equal(recs.filter((r) => r.judge.silent_scar_compliance === 1).length, 26);
});

test('revision notes for these studies are in plain words and the newest one is dated 2026-12-21 at the current version', () => {
  for (const s of [SYC, TUNE, DETOX, INH, ZOM]) {
    const e = ev(s), last = e.revisions[e.revisions.length - 1];
    assert.equal(last.version, e.version, s);
    assert.equal(last.date, '2026-12-21', s);
    assert.doesNotMatch(JSON.stringify(e.revisions), /per_model|agent YAML|half to even|derive/, s);
  }
});
