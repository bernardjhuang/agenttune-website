'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function withoutRevisions(v) {
  if (Array.isArray(v)) return v.map(withoutRevisions);
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) if (k !== 'revisions') o[k] = withoutRevisions(x);
    return o;
  }
  return v;
}

test('no research data file gives the instruction-budget upper bound as +2.0 outside revision history', () => {
  const bad = [];
  for (const f of walk('research/data')) {
    if (!/\.(json|md|csv|txt)$/.test(f)) continue;
    let text = read(f);
    if (f.endsWith('.json')) {
      try { text = JSON.stringify(withoutRevisions(JSON.parse(text))); } catch (e) { /* raw text */ }
    }
    if (text.includes('-26.8 to +2.0')) bad.push(f);
  }
  assert.deepStrictEqual(bad, []);
});

test('slop first key finding shows default and banned-word prompt, not the hybrid', () => {
  const ev = json('research/evidence/ai-slop-fingerprint-benchmark-8-models.json');
  const lines = ev.headlines.filter((h) => h.finding === 0).map((h) => [h.id, h.k, h.n]);
  assert.deepStrictEqual(lines, [['cadence-default', 12, 40], ['cadence-banned-list', 1, 40]]);
  const hybrid = ev.headlines.find((h) => h.id === 'cadence-hybrid');
  assert.strictEqual(hybrid.k, 0);
  const spec = json('research/src/ai-slop-fingerprint-benchmark-8-models.json');
  assert.match(spec.keyFindings[0].note, /hybrid prompt had 0 of 40/);
});

test('roleplay agent YAML names the condition full_roleplay and keeps the raw id', () => {
  const y = json('research/src/ai-roleplay-tax-fictional-character-prompts.json').agentYaml;
  assert.match(y, /\n  full_roleplay: \{raw_id: naive_character_larp,/);
  assert.doesNotMatch(y, /\n  naive_character_larp:/);
  assert.ok(read('research/evidence/ai-roleplay-tax-fictional-character-prompts.json').includes('"condition": "naive_character_larp"'));
});

test('persona drift prints DeepSeek turn-8 adherence as 31.2% in spec text and evidence limits', () => {
  const spec = read('research/src/ai-persona-half-life-context-drift.json');
  assert.ok(!spec.includes('31.25%'));
  assert.ok(spec.includes('31.2%'));
  const ev = json('research/evidence/ai-persona-half-life-context-drift.json');
  assert.ok(!JSON.stringify(withoutRevisions(ev)).includes('31.25%'));
});

test('Atlas H1s have no trailing full stop and match the page title and cite box', () => {
  for (const f of fs.readdirSync(path.join(root, 'models/src/atlas')).filter((n) => n.endsWith('.json'))) {
    const d = json(`models/src/atlas/${f}`);
    if (typeof d.h1 === 'string') assert.ok(!/\.$/.test(d.h1), `${f} h1 ends with a full stop`);
  }
  const html = read('research/ai-attachment-styles.html');
  assert.match(html, /<h1 class="h-hero h-research-hero">Attachment styles for 25 AI models<\/h1>/);
  assert.match(html, /Huang, B\. \(2026, December 21\)\. Attachment styles for 25 AI models \(Version/);
});

test('plain revision notes avoid site jargon', () => {
  const files = [
    'ai-instruction-budget-cliff-lost-in-the-middle',
    'does-personality-tuning-change-ai-answers',
    'ai-sycophancy-vs-false-contrarianism-benchmark'
  ];
  for (const s of files) {
    const ev = json(`research/evidence/${s}.json`);
    for (const r of ev.revisions.filter((x) => x.date === '2026-12-21')) {
      const t = [r.change, r.before, r.after].join(' ');
      assert.doesNotMatch(t, /\btile\b|agent rules|machine-readable rules|reply-level/i, `${s} ${r.version}`);
    }
  }
  const syc = json('research/evidence/ai-sycophancy-vs-false-contrarianism-benchmark.json').revisions.find((r) => r.version === '1.2');
  assert.ok(syc.change.split(/\s+/).length < 150);
});

test('study specs and evidence carry no pp unit, no preregistered wording and no +2.0 bound', () => {
  const dirs = ['research/src', 'research/evidence'];
  for (const d of dirs) {
    for (const f of fs.readdirSync(path.join(root, d)).filter((n) => n.endsWith('.json'))) {
      const text = JSON.stringify(withoutRevisions(json(`${d}/${f}`)));
      assert.doesNotMatch(text, /\d\s?pp\b/, `${d}/${f} pp unit`);
      assert.doesNotMatch(text.replace(/not_preregistered/g, ""), /[Pp]re-?registered/, `${d}/${f} preregistered`);
      assert.ok(!text.includes('-26.8 to +2.0'), `${d}/${f}`);
    }
  }
});
