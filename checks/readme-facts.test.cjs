'use strict';
// README.md must not state a count that differs from tools/site-facts.json (the single source for site counts).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const counts = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'site-facts.json'), 'utf8')).counts;

// Each rule: a phrase pattern with the number captured in group 1, and the facts that number may equal.
const RULES = [
  { re: /`?(\d+)`? (?:communication )?tuning templates/gi, keys: ['personality_tunings'] },
  { re: /\*\*(\d+) Model Personality Profiles/gi, keys: ['model_families'] },
  { re: /(\d+) generated model family profiles/gi, keys: ['model_families'] },
  { re: /`(\d+)` primary checkpoints/gi, keys: ['primary_checkpoints'] },
  { re: /`(\d+)` tested/gi, keys: ['total_checkpoints'] },
  { re: /`(\d+)` sparse/gi, keys: ['quarantined_checkpoints'] },
  { re: /\*\*(\d+) Empirical Research Studies/gi, keys: ['studies'] },
  { re: /(\d+) empirical studies/gi, keys: ['studies'] },
  { re: /\*\*(\d+) Practical Setup Guides/gi, keys: ['indexed_guides'] },
  { re: /(\d+) guide files/gi, keys: ['total_guide_files'] },
  { re: /\*\*(\d+) Free Quizzes/gi, keys: ['tests'] },
  { re: /(\d+) Browser Tools/gi, keys: ['tools'] },
  { re: /(\d+) free browser tools/gi, keys: ['tools'] },
  { re: /`v(\d+\.\d+\.\d+)` stateless/gi, keys: ['mcp_version'] }
];

test('README counts match tools/site-facts.json', () => {
  let checked = 0;
  for (const { re, keys } of RULES) {
    for (const m of readme.matchAll(re)) {
      checked += 1;
      const stated = m[1];
      const allowed = keys.map((k) => String(counts[k]));
      assert.ok(allowed.includes(stated), `README says "${m[0]}" but site-facts ${keys.join('/')} = ${allowed.join('/')}`);
    }
  }
  assert.ok(checked >= 10, `expected at least 10 fact-backed counts in README, found ${checked}`);
});

test('README has no unchecked hand-typed totals', () => {
  assert.doesNotMatch(readme, /\b\d+\+ (?:HTML pages|tests)\b/i, 'use site-facts or drop the count');
  assert.doesNotMatch(readme, /\(\d+\+ tests\)/i);
});
