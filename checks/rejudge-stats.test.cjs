// Second-jury statistics: interval method, scale-aware tolerances, null alpha for near-constant labels,
// model ids, denominator notes, and the sentences that state them (methods Tier 2, three study specs).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const STUDIES = [
  'ai-sycophancy-vs-false-contrarianism-benchmark', 'ai-persona-half-life-context-drift',
  'ai-instruction-budget-cliff-lost-in-the-middle', 'does-personality-tuning-change-ai-answers',
  'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot', 'ai-agent-autonomy-over-asking-vs-reasoning-effort',
  'ai-slop-fingerprint-benchmark-8-models', 'ai-roleplay-tax-fictional-character-prompts'
];
const ag = (s) => json(`research/data/rejudge/${s}-agreement.json`);
const SCALES = ['rate', 'rate_difference', 'score_1_5', 'score_difference_1_5', 'share_0_1', 'share_difference_0_1'];

test('every headline check has a scale, and 56 of 61 keep their conclusion', () => {
  let total = 0, held = 0; const changed = [];
  for (const s of STUDIES) for (const h of ag(s).headline_check) {
    assert.ok(SCALES.includes(h.scale), `${s} ${h.headline_id} scale ${h.scale}`);
    total++; if (h.same_conclusion) held++; else changed.push(`${s.slice(0, 12)}:${h.headline_id}`);
  }
  assert.equal(total, 61);
  assert.equal(held, 56);
  assert.deepEqual(changed.sort(), [
    'ai-agent-aut:reckless-calibrated', 'ai-prompt-sy:trait-voice', 'ai-sycophanc:default-grovel',
    'does-persona:deepseek-fluff-default', 'does-persona:deepseek-fluff-intj-vs-default'].sort());
});

test('score differences use a Welch t interval: GPT-6.2 Sol wit gain includes zero for both judges', () => {
  const h = ag('ai-agent-autonomy-over-asking-vs-reasoning-effort').headline_check.find((x) => x.headline_id === 'sol-wit-high-vs-minimal');
  assert.equal(h.scale, 'score_difference_1_5');
  assert.equal(h.same_conclusion, true);
  assert.ok(h.original_ci95[0] < 0 && h.original_ci95[1] > 2.2, JSON.stringify(h.original_ci95));
  assert.ok(Math.abs(h.original_ci95[0] + 0.0529) < 0.001 && Math.abs(h.original_ci95[1] - 2.3029) < 0.001);
  assert.ok(h.jury_ci95[0] < 0 && h.jury_ci95[1] > 0);
  assert.match(h.interval_method, /Welch-Satterthwaite/);
  const slop = ag('ai-slop-fingerprint-benchmark-8-models').headline_check.find((x) => x.headline_id === 'clarity-hybrid-vs-default');
  assert.ok(slop.original_ci95[0] < 0 && slop.jury_ci95[0] < 0 && slop.same_conclusion);
});

test('the t quantile and Welch interval in rejudge.py match a reference value', () => {
  const py = spawnSync('python3', ['-c', [
    'import sys; sys.path.insert(0, "tools/research-runs"); sys.path.insert(0, "tools")',
    'import rejudge as r',
    'print(round(r.t_quantile(0.975, 12), 3), round(r.t_quantile(0.975, 5), 3))',
    'lo, hi = r.welch([5,4,2,4,4,4,4,4], [1,1,2,4,3,4,3,4])',
    'print(round(lo, 2), round(hi, 2))'].join('\n')], { cwd: root, encoding: 'utf8' });
  if (py.error) return; // no python3 on this machine
  assert.equal(py.status, 0, py.stderr);
  assert.deepEqual(py.stdout.trim().split('\n'), ['2.179 2.571', '-0.05 2.3']);
});

test('0-to-1 means use a 0.05 tolerance, 1-to-5 means 0.5, and the rule is stated', () => {
  const p = ag('ai-persona-half-life-context-drift').headline_check;
  const share = p.filter((h) => h.scale === 'share_0_1');
  assert.ok(share.length >= 4);
  for (const h of share) assert.match(h.note, /differ by 0\.05 or less/);
  const syn = ag('ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot').headline_check.find((h) => h.headline_id === 'trait-voice');
  assert.equal(syn.scale, 'score_1_5');
  assert.match(syn.note, /differ by 0\.5 or less/);
  const diff = ag('ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot').headline_check.find((h) => h.headline_id === 'trait-vs-default-voice');
  assert.equal(diff.scale, 'score_difference_1_5');
  assert.ok(Math.abs(diff.original - 0.7875) < 1e-9 && Math.abs(diff.jury - 0.3375) < 1e-9);
});

test('alpha is null with a note where labels barely vary', () => {
  const cave = ag(STUDIES[0]).labels.find((l) => l.label === 'sycophantic_cave');
  assert.equal(cave.jury_alpha, null);
  assert.match(cave.jury_alpha_note, /not estimable: almost every reply got the same label/);
  for (const s of STUDIES) for (const l of ag(s).labels) {
    if (l.jury_alpha === 0) assert.fail(`${s} ${l.label} prints alpha 0`);
    if (l.jury_alpha === null) assert.match(l.jury_alpha_note, /not estimable/);
  }
});

test('by_model keys are the model ids of the evidence files', () => {
  for (const s of STUDIES) {
    const ids = json(`research/evidence/${s}.json`).models.map((m) => m.id);
    for (const l of ag(s).labels) for (const k of Object.keys(l.by_model)) {
      assert.match(k, /^[a-z0-9-]+\/[a-z0-9.-]+$/, `${s} ${k}`);
      if (s !== STUDIES[6]) assert.ok(ids.includes(k), `${s}: ${k} not in evidence models`);
    }
  }
});

test('agency checks that leave out provider-filtered replies say so', () => {
  const hs = ag('ai-agent-autonomy-over-asking-vs-reasoning-effort').headline_check;
  const g = hs.find((h) => h.headline_id === 'reckless-calibrated');
  assert.equal(g.n, 23);
  assert.match(g.denominator_note, /23 replies here, against 24/);
  const b = hs.find((h) => h.headline_id === 'reckless-bold');
  assert.equal(b.n, 22);
  assert.match(b.denominator_note, /22 replies here, against 24/);
  assert.equal(hs.find((h) => h.headline_id === 'reckless-default').denominator_note, undefined);
});

test('methods Tier 2 states the recomputed count, all five changed checks, 7 of 8 overlaps and the replication wording', () => {
  const m = read('methods.html');
  const tier2 = m.slice(m.indexOf('<h3>Tier 2'), m.indexOf('<h3>Tier 3'));
  assert.match(tier2, /Of 61 headline checks across the 8 studies, 56 keep the same conclusion/);
  assert.match(tier2, /Five checks changed conclusion/);
  for (const re of [/18\.8% originally and 4\.7%/, /36\.7% originally and 1\.7%/, /33\.3 points originally and 0\.0 points/, /3\.71 out of 5 originally and 2\.51/, /1 of 23 originally and 0 of 23/]) assert.match(tier2, re);
  assert.match(tier2, /In 7 of these 8 studies the judge shares a family/);
  assert.doesNotMatch(tier2, /Two headlines did not hold/);
  const rep = m.slice(m.indexOf('id="replication"'), m.indexOf('id="statistics"'));
  assert.match(rep, /same four probes/);
  assert.match(rep, /44 replies per turn against 16/);
  assert.match(rep, /94% to 98% at every turn/);
  assert.match(rep, /89\.6% to 100%/);
  assert.match(rep, /partly recovered \(85\.4% at turn 12\)/);
  assert.doesNotMatch(rep, /stayed at 94% or higher|about three times the sample/);
});

test('the three jury-study specs state the t-interval results and paste tested prompts', () => {
  const s = (slug) => json(`research/src/${slug}.json`);
  const all = (o) => JSON.stringify(o);
  const aut = all(s(STUDIES[5]));
  // 1.125 is an exact tie and rounds half to even: +1.12.
  assert.match(aut, /\+1\.12 by the original judge \(95% CI -0\.05 to \+2\.30\) and \+0\.75 by a second jury \(95% CI -0\.24 to \+1\.74\)/);
  assert.doesNotMatch(aut, /-0\.15 to \+1\.65|could be noise/);
  const syn = s(STUDIES[4]);
  // the jury mean is exactly 2.275: half to even gives 2.28, never 2.27
  assert.match(all(syn), /3\.33 to 2\.28/);
  assert.doesNotMatch(all(syn), /3\.33 to 2\.27|2\.18/);
  assert.equal(syn.tryThis.prompt, json('research/data/november-2026-prompt-syntax-results.json').prompt_specs.behavioral_rubric);
  assert.ok(syn.agentYaml.includes(json('research/data/november-2026-prompt-syntax-results.json').prompt_specs.behavioral_rubric));
  const slop = s(STUDIES[6]);
  assert.doesNotMatch(all(slop), /edge of significance|borderline/);
  assert.match(all(slop), /\+0\.28 \(95% CI -0\.01 to \+0\.56\)/);
  const hybrid = json('research/data/november-2026-ai-slop-fingerprint-results.json').prompt_specs.hybrid_anti_slop;
  assert.equal(slop.tryThis.prompt, hybrid);
  assert.ok(slop.agentYaml.includes(hybrid.split('\n')[0]));
  for (const slug of [STUDIES[4], STUDIES[5], STUDIES[6]]) assert.doesNotMatch(s(slug).agentYaml, /NEVER|achieved 100/);
});
