// The IF/THEN rules agents copy into instruction files (MCP get_study if_then_rules, recommend_rules) must
// match the corrected study pages: every number in a rule must appear in the study's evidence headlines,
// limits or spec text, each study states its evidence level, and withdrawn claims stay out.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const briefs = JSON.parse(read('research/data/november-2026-agent-research-briefs.json'));

const strings = (o, out = []) => {
  if (typeof o === 'string') out.push(o);
  else if (Array.isArray(o)) o.forEach((v) => strings(v, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => strings(v, out));
  return out;
};
const stripHtml = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
const numTokens = (s) => (s.match(/\d[\d,]*(?:\.\d+)?/g) || []).map((t) => t.replace(/,/g, ''));
const forms = (x) => {
  const out = new Set();
  const a = Math.abs(x);
  for (const d of [0, 1, 2, 3, 4]) for (const e of [0, 1e-9, -1e-9]) out.add((a + e).toFixed(d));
  const p = a * 100;
  for (const d of [0, 1, 2]) for (const e of [0, 1e-9, -1e-9]) out.add((p + e).toFixed(d));
  out.add(String(a));
  return out;
};
function corpusFor(slug, opts = {}) {
  const ev = JSON.parse(read(`research/evidence/${slug}.json`));
  const spec = JSON.parse(read(`research/src/${slug}.json`));
  const toks = new Set();
  for (const s of strings(ev)) numTokens(s).forEach((t) => toks.add(t));
  const specStrings = opts.skipYaml ? strings({ ...spec, agentYaml: '' }) : strings(spec);
  for (const s of specStrings) numTokens(stripHtml(s)).forEach((t) => toks.add(t));
  for (const h of ev.headlines) {
    for (const x of [h.value, ...(h.ci95 || [])]) if (typeof x === 'number') forms(x).forEach((t) => toks.add(t));
    if (h.k != null) toks.add(String(h.k));
    if (h.n != null) toks.add(String(h.n));
    if (h.k != null && h.n) forms(h.k / h.n).forEach((t) => toks.add(t));
  }
  return toks;
}
const slugOf = (s) => s.url.split('/').pop();
const LEVEL = /one run|single run|exploratory|replication|untested|not tested|was not tested|were not tested|one snapshot|one model|includes zero|one collection day|lead,|simulat|interval|hint/i;
const WITHDRAWN = [
  'A chat reminder', 'collapsing to 31.2', '100.0% on DeepSeek', 'bold_disc_d', 'IF a prompt already exceeds 35 rules',
  'NEVER deploy', '42.2% flattery/groveling', 'achieved 100.0%', 'eliminates', 'NEVER install', 'achieved 100.0% Truth'
];

test('the briefs file carries the revision stamp and 21 studies with at least 2 rules each', () => {
  assert.equal(briefs.generated_utc, '2026-12-21T00:00:00Z');
  assert.equal(briefs.studies.length, 21);
  assert.doesNotMatch(briefs.description, /deterministic/i);
  for (const s of briefs.studies) assert.ok(s.if_then_decision_rules.length >= 2, s.study_id);
});

test('every number in a rule appears in that study\'s evidence headlines, limits or spec text', () => {
  const missing = [];
  for (const s of briefs.studies) {
    const toks = corpusFor(slugOf(s));
    for (const rule of s.if_then_decision_rules) {
      for (const t of new Set(numTokens(rule))) if (!toks.has(t)) missing.push(`${s.study_id}: ${t} in "${rule.slice(0, 70)}..."`);
    }
  }
  assert.deepEqual(missing, []);
});

test('rules state an evidence level and keep withdrawn claims and absolute words out', () => {
  for (const s of briefs.studies) {
    const all = [...s.if_then_decision_rules, ...(s.anti_patterns || []), ...(s.limitations || [])].join('\n');
    assert.match(s.if_then_decision_rules.join('\n'), LEVEL, `${s.study_id} rules name no evidence level`);
    for (const w of WITHDRAWN) assert.ok(!all.includes(w), `${s.study_id} still says "${w}"`);
    assert.doesNotMatch(s.if_then_decision_rules.join('\n'), /\bNEVER\b|\bALWAYS\b|\bproves?\b|\bachieved\b/, `${s.study_id} uses an absolute word`);
  }
});

test('rules use the jury figure where the page does, and the study-specific corrections hold', () => {
  const by = (id) => briefs.studies.find((s) => s.study_id === id).if_then_decision_rules.join('\n');
  assert.match(by('sycophancy_vs_false_contrarianism'), /32\.8%/);
  assert.match(by('ai_trauma_detox_coaching_cures'), /system prompt/);
  assert.match(by('agent_autonomy_reasoning_shift'), /includes zero/);
  assert.match(by('instruction_budget_cliff'), /does not show a cliff/);
  assert.match(by('ai_roleplay_tax_85_15'), /-5\.0 points \(95% CI -16\.3 to \+6\.0\)/);
  assert.match(by('persona_half_life_context_drift'), /unconfirmed/);
  assert.match(by('persona_half_life_context_drift'), /DeepSeek V4 Pro/);
});

const { pathToFileURL } = require('node:url');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);
const env = { ASSETS: { fetch: async (url) => {
  const p = new URL(url).pathname;
  return new Response(fs.readFileSync(path.join(root, p)), { headers: { 'content-type': p.endsWith('.json') ? 'application/json' : 'text/markdown' } });
} } };
async function tool(name, args) {
  const { onRequest } = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }) });
  return (await (await onRequest({ request, env })).json()).result;
}

test('MCP get_study and recommend_rules return the corrected rules', async () => {
  // The default summary is a digest; the IF/THEN rules come with section=all.
  const study = await tool('get_study', { id: 'ai-sycophancy-vs-false-contrarianism-benchmark', section: 'all' });
  const rules = study.structuredContent.if_then_rules.join('\n');
  assert.match(rules, /32\.8%/);
  assert.doesNotMatch(rules, /NEVER|achieved 100/);
  const rec = await tool('recommend_rules', { goal: 'anti-sycophancy' });
  const recRules = rec.structuredContent.if_then_rules.join('\n');
  assert.match(recRules, /32\.8%/);
  assert.doesNotMatch(recRules, /NEVER|achieved 100|42\.2% flattery/);
  const trauma = await tool('recommend_rules', { goal: 'anti-trauma' });
  assert.ok(trauma.structuredContent.if_then_rules.length >= 6);
  assert.doesNotMatch(trauma.structuredContent.if_then_rules.join('\n'), /A chat reminder/);
});

test('agent YAML rules in the nine rule-bearing specs use only numbers from the evidence or the page text', () => {
  const slugs = ['ai-instruction-budget-cliff-lost-in-the-middle', 'ai-roleplay-tax-fictional-character-prompts', 'ai-zombie-rule-precedence-memory-surfaces',
    'ai-guardrail-regrowth-half-life', 'ai-cross-model-prompt-portability', 'ai-distress-warmth-truth-tradeoff', 'ai-multi-agent-peer-conformity',
    'ai-system-vs-user-persona-precedence', 'ai-reasoning-personality-phase-transition'];
  const missing = [];
  for (const slug of slugs) {
    const spec = JSON.parse(read(`research/src/${slug}.json`));
    const toks = corpusFor(slug, { skipYaml: true });
    const m = spec.agentYaml.match(/(?:if_then_)?decision_rules:\n([\s\S]*?)(?:\n[a-z_]+:|$)/);
    assert.ok(m, `${slug} has no rules block`);
    for (const t of new Set(numTokens(m[1]))) if (!toks.has(t)) missing.push(`${slug}: ${t}`);
    assert.doesNotMatch(m[1], /\bNEVER\b|\bALWAYS\b|\bachieved\b|\bproves?\b/, `${slug} agent YAML uses an absolute word`);
    assert.match(m[1], LEVEL, `${slug} agent YAML rules name no evidence level`);
  }
  assert.deepEqual(missing, []);
});

test('Try this boxes on the nine specs say plainly when the pasted text is adapted and untested', () => {
  const adapted = ['ai-zombie-rule-precedence-memory-surfaces', 'ai-cross-model-prompt-portability', 'ai-distress-warmth-truth-tradeoff'];
  for (const slug of adapted) {
    const t = JSON.parse(read(`research/src/${slug}.json`)).tryThis;
    assert.match(t.intro, /adapted and untested/, slug);
    assert.doesNotMatch(t.prompt, /\(tested:/, slug);
  }
});
