// Six study pages (autonomy, instruction budget, persona drift, slop, prompt syntax, roleplay):
// one number, one name, one interval per fact, and caveats on the Try this boxes.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const json = (f) => JSON.parse(read(f));
const BUDGET = 'ai-instruction-budget-cliff-lost-in-the-middle';

test('the budget-cliff interval upper bound is +1.9 on the page, in the summary and in the source', () => {
  // exact Newcombe bound for 38/48 vs 44/48 is +0.019484, which rounds to +1.9
  const ev = json(`research/evidence/${BUDGET}.json`);
  const h = ev.headlines.find((x) => x.id === 'all3-75-minus-5');
  assert.ok(h.ci95[1] > 0.0194 && h.ci95[1] < 0.0196);
  const src = read(`research/src/${BUDGET}.json`);
  assert.ok(!src.includes('26.8 to +2.0'));
  assert.ok(src.includes('26.8 to +1.9'));
  assert.ok(!read(`research/${BUDGET}.md`).replace(/was printed as -26\.8 to \+2\.0/, '').includes('26.8 to +2.0'));
});

test('autonomy: the x20 chart scale uses unrounded means (77.5, 47.5), not 77.6 and 47.6', () => {
  const src = read('research/src/ai-agent-autonomy-over-asking-vs-reasoning-effort.json');
  for (const bad of ['77.6', '47.6', '92.4', '27.6']) assert.ok(!new RegExp(`[^0-9.]${bad.replace('.', '\\.')}[^0-9]`).test(src), bad);
  assert.ok(src.includes('wit rose (55 → 77.5) and pedantry fell (47.5 → 30)'));
});

test('roleplay: the arm has a plain name, not "LARP", on the page', () => {
  const src = read('research/src/ai-roleplay-tax-fictional-character-prompts.json').replace(/naive_character_larp/g, '');
  assert.ok(!/LARP|Naive/.test(src));
  assert.ok(src.includes('Full roleplay'));
});

test('persona drift: summary.csv adherence intervals equal the evidence headlines', () => {
  const ev = json('research/evidence/ai-persona-half-life-context-drift.json');
  const csv = read('research/data/persona-drift-replication/summary.csv').trim().split('\n');
  const cols = csv[0].split(',');
  const rows = csv.slice(1).map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v])));
  for (const t of [1, 4, 8, 12]) {
    const h = ev.headlines.find((x) => x.id === `replication-prose-turn${t}`);
    const r = rows.find((x) => x.set === 'replication' && x.condition === 'system_prose' && x.depth === `turn_${t}` && x.model === 'ALL');
    assert.deepStrictEqual([Number(r.adherence_ci_lo), Number(r.adherence_ci_hi)], h.ci95, `turn ${t}`);
  }
});

test('persona drift: summary no longer says "is real"; tile names its units; replication headline is flagged', () => {
  const src = json('research/src/ai-persona-half-life-context-drift.json');
  assert.ok(!/failure is real/.test(src.verdict));
  assert.ok(/appeared in both runs on the same four questions/.test(src.verdict));
  assert.ok(!/^\d+(\.\d+)?% → \d+(\.\d+)?%$/.test(src.keyFindings[0].value));
  assert.ok(/5 of 16/.test(src.keyFindings[0].value) && /1 of 48/.test(src.keyFindings[0].value));
  const ev = json('research/evidence/ai-persona-half-life-context-drift.json');
  const h = ev.headlines.find((x) => x.id === 'replication-deepseek-turn8-minus-turn1-all-rules');
  assert.ok(/12 replies/.test(h.label) && /4 reused probes/.test(h.label) && h.label.length < 140);
});

test('slop: tile and summary lead with the same prompt; per-model rates carry 10 replies and the judge-family note', () => {
  const src = json('research/src/ai-slop-fingerprint-benchmark-8-models.json');
  assert.ok(/banned-word/.test(src.keyFindings[0].label) && /12 of 40 vs 1 of 40/.test(src.keyFindings[0].note));
  assert.ok(/10 replies/.test(src.keyFindings[2].note) && /shares a family with Gemini 4 Neon/.test(src.keyFindings[2].note));
});

test('autonomy, slop and syntax Try this boxes say it is one run, one judge, exploratory and untested if changed', () => {
  for (const s of ['ai-agent-autonomy-over-asking-vs-reasoning-effort', 'ai-slop-fingerprint-benchmark-8-models', 'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot']) {
    assert.ok(/One run, one judge, exploratory.*anything you change is untested/.test(json(`research/src/${s}.json`).tryThis.intro), s);
  }
});

test('revision notes of the six studies use no field names or tool jargon', () => {
  const slugs = ['ai-agent-autonomy-over-asking-vs-reasoning-effort', BUDGET, 'ai-persona-half-life-context-drift', 'ai-slop-fingerprint-benchmark-8-models', 'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot', 'ai-roleplay-tax-fictional-character-prompts'];
  for (const s of slugs) {
    for (const r of json(`research/evidence/${s}.json`).revisions) {
      const text = [r.change, r.before, r.after, r.title].filter(Boolean).join(' ');
      assert.ok(!/evidence file|agent YAML|per_model|Welch|half to even|\bYAML\b/i.test(text), `${s} ${r.version}`);
    }
  }
});
