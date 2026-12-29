'use strict';
// Formatting of second-jury values, script links, the status label and the run-card glossary.
const test = require('node:test');
const assert = require('node:assert/strict');
const EV = require('../tools/evidence-render.js');

test('second-jury values follow the check scale, not a guess from the wording', () => {
  // A 1-to-5 score difference is in score points, never multiplied by 100.
  assert.equal(EV.checkValue({ scale: 'score_difference_1_5' }, 0.7875), '+0.79 points');
  assert.equal(EV.checkValue({ description: 'Voice score, trait adjectives minus default', note: 'Difference original +0.788 (95% CI +0.520 to +1.055), jury +0.338' }, 0.3375), '+0.34 points');
  assert.equal(EV.checkValue({ scale: 'rate_difference' }, -0.4565), '-45.6 points');
  assert.equal(EV.checkValue({ scale: 'share_0_1' }, 0.9688), '96.9%');
  // An exact decimal tie goes half to even, decided on the stored digits: 2.275 -> 2.28, 1.125 -> 1.12, -0.456522 is no tie.
  assert.equal(EV.checkValue({ scale: 'score_1_5' }, 2.275), '2.28');
  assert.equal(EV.checkValue({ scale: 'score_difference_1_5' }, 1.125), '+1.12 points');
  assert.equal(EV.checkValue({ scale: 'rate_difference' }, -0.456522), '-45.7 points');
  assert.equal(EV.checkValue({ scale: 'rate' }, 0.0625), '6.2%');
  assert.equal(EV.checkNote({ scale: 'score_difference_1_5', note: 'Difference original +0.788 (95% CI +0.520 to +1.055), jury +0.338 (95% CI +0.040 to +0.635). Rule: same if the direction matches.' }), '95% CI: original +0.52 to +1.06; jury +0.04 to +0.64 points');
});

test('settings notes link repository scripts that exist, and escape the rest', () => {
  const html = EV.linkScripts('tools/run-agent-personality-studies.py run_sycophancy_study (temperature <0.3>); tools/no-such-file.py');
  assert.match(html, /<a href="https:\/\/github\.com\/bernardjhuang\/agenttune-website\/blob\/main\/tools\/run-agent-personality-studies\.py">tools\/run-agent-personality-studies\.py<\/a>/);
  assert.match(html, /tools\/no-such-file\.py$/);
  assert.match(html, /&lt;0\.3&gt;/);
});

test('a plan committed to the repo is not called a registry preregistration', () => {
  assert.equal(EV.STATUS.pre_specified, 'Pre-specified (timestamped commit)');
});

test('every run card explains its statistics terms in plain words', () => {
  for (const term of ['95% interval', 'Wilson interval', 'Newcombe interval', 'Bootstrap interval', 'Task-clustered', 'Points', "Krippendorff's alpha", "Cohen's kappa", 'Not estimable']) {
    assert.ok(EV.GLOSSARY.includes(term) || EV.GLOSSARY.includes(term.replace('Not estimable', '"Not estimable"')), term);
  }
  const ev = EV.loadEvidence('ai-sycophancy-vs-false-contrarianism-benchmark');
  const rc = EV.runCardSection(ev);
  assert.ok(rc.html.includes('id="how-to-read"'));
  assert.match(rc.html, /<a href="#how-to-read">how to read these numbers<\/a>/);
});

test('the cite box names every raw data file, or the evidence file when there are many', () => {
  const drift = EV.dataCitation(EV.loadEvidence('ai-persona-half-life-context-drift'));
  assert.match(drift, /november-2026-persona-halflife-results\.json \(sha256 [0-9a-f]{12}\); https:\/\/agent-tune\.com\/research\/data\/persona-drift-replication\/results\.json \(sha256 [0-9a-f]{12}\)/);
  const atlas = EV.dataCitation(EV.loadEvidence('ai-big-five-personalities'));
  assert.match(atlas, /^Data: \d+ files, each with its sha256, listed in https:\/\/agent-tune\.com\/research\/data\/evidence\/ai-big-five-personalities\.json$/);
});

test('chips and run cards show the judge tier from /methods', () => {
  const ev = EV.loadEvidence('ai-sycophancy-vs-false-contrarianism-benchmark');
  assert.equal(EV.tierOf(ev), 'single_judge');
  assert.match(EV.chipsHtml(ev), /Judge:<\/span> One LLM judge, re-graded by a second jury/);
  assert.match(EV.runCardSection(ev).html, /<th scope="row">Tier<\/th><td>One LLM judge, re-graded by a second jury \(<a href="\/methods#judging">how studies are judged<\/a>\)/);
  assert.equal(EV.tierOf(EV.loadEvidence('ai-trauma-detox-coaching-cures')), 'jury');
  assert.equal(EV.tierOf(EV.loadEvidence('ai-big-five-personalities')), 'computed');
});

test('a number from fewer than 5 units is shown without an interval', () => {
  assert.equal(EV.headlineText({ metric: 'mean', value: 60, ci95: [20, 100], n: 2 }), '60.0 · interval not meaningful with fewer than 5 units · n = 2');
  assert.match(EV.headlineText({ metric: 'rate', k: 3, n: 8, value: 0.375, ci95: [0.137, 0.694] }), /95% CI/);
});

test('second-jury rows say when a denominator differs from the page', () => {
  const all = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'research', 'ai-agent-autonomy-over-asking-vs-reasoning-effort.html'), 'utf8');
  assert.match(all, /Denominator: 22 replies here, against 24 on the page tiles/);
  assert.doesNotMatch(all, /How "same conclusion" was decided:[^<]*Denominator/);
});
