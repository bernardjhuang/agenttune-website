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
  assert.equal(EV.checkValue({ scale: 'score_1_5' }, 2.275), '2.27');
  assert.equal(EV.checkValue({ scale: 'rate' }, 0.0625), '6.2%');
  assert.equal(EV.checkNote({ scale: 'score_difference_1_5', note: 'Difference original +0.788 (95% CI +0.520 to +1.055), jury +0.338 (95% CI +0.040 to +0.635). Rule: same if the direction matches.' }), '95% CI: original +0.52 to +1.05; jury +0.04 to +0.64 points');
});

test('settings notes link repository scripts that exist, and escape the rest', () => {
  const html = EV.linkScripts('tools/run-agent-personality-studies.py run_sycophancy_study (temperature <0.3>); tools/no-such-file.py');
  assert.match(html, /<a href="https:\/\/github\.com\/bernardjhuang\/agenttune-website\/blob\/main\/tools\/run-agent-personality-studies\.py">tools\/run-agent-personality-studies\.py<\/a>/);
  assert.match(html, /tools\/no-such-file\.py$/);
  assert.match(html, /&lt;0\.3&gt;/);
});

test('a plan committed to the repo is not called a registry preregistration', () => {
  assert.equal(EV.STATUS.preregistered, 'Pre-specified (timestamped commit)');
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
