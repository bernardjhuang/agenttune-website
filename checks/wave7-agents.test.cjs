// Wave 7, agent surfaces: the shared headline formatter, MCP 1.11 (list_studies rows, get_study text, matching), the second-jury
// note, the manifest, the flag name, the catalog title and the missing-file wording. Real built files, no fixtures.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);
const HL = require('../resources/tools/headline-text.js');
const base = fs.existsSync(path.join(root, 'dist/research/data/studies.json')) ? path.join(root, 'dist') : root;
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(base, p), 'utf8'));
const studies = readJson('research/data/studies.json').studies;
const env = { ASSETS: { fetch: async (url) => {
  const file = path.join(base, new URL(url).pathname);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return new Response('missing', { status: 404 });
  return new Response(fs.readFileSync(file), { headers: { 'content-type': file.endsWith('.json') ? 'application/json' : 'text/markdown' } });
} } };
async function rpc(method, params) {
  const { onRequest } = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
  return (await (await onRequest({ request, env })).json());
}
const tool = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;
const ROLE = 'ai-roleplay-tax-fictional-character-prompts', AUTO = 'ai-agent-autonomy-over-asking-vs-reasoning-effort', TUNE = 'does-personality-tuning-change-ai-answers';
const BUDGET = 'ai-instruction-budget-cliff-lost-in-the-middle', RANK = 'ai-personality-rankings';

test('A1: point differences print with one decimal, a sign and the word points, in findings.md, list_studies and get_study', async () => {
  assert.equal(HL.fmtPts(-0.05), '-5.0'); assert.equal(HL.fmtPts(0.06), '+6.0'); assert.equal(HL.fmtPts(0.46), '+46.0');
  assert.equal(HL.fmtPts(-1), '-100.0'); assert.equal(HL.fmtPts(0.95), '+95.0'); assert.equal(HL.fmtPts(0), '0.0');
  const want = '-5.0 points, 95% CI -16.3 to +6.0 points';
  assert.ok(read('research/findings.md').split('\n').find((l) => l.includes(`(\`${ROLE}\`)`)).includes(want));
  assert.ok((await tool('get_study', { id: ROLE })).content[0].text.includes(want));
  assert.ok((await tool('list_studies', {})).content[0].text.includes(want));
  for (const f of ['research/findings.md']) assert.doesNotMatch(read(f), /\d pts\b/, f);
  const text = (await tool('list_studies', {})).content[0].text;
  assert.doesNotMatch(text, /\d pts\b/);
  for (const v of ['+46.0 points', '-100.0 points', '+95.0 points', '-48.0 points']) assert.ok(text.includes(v), v);
  // The second-jury values of a difference check use the same words.
  assert.equal(HL.checkValue('rate_difference', -0.5), '-50.0 points');
});

test('A2: every list_studies row keeps its full value and interval; only a long label is cut', async () => {
  const res = await tool('list_studies', { limit: 100 });
  const lines = res.content[0].text.split('\n').filter((l) => l.startsWith('- '));
  assert.equal(lines.length, 34);
  let withValue = 0;
  for (const s of res.structuredContent.studies) {
    const row = studies.find((x) => x.id === s.id);
    const line = lines.find((l) => l.startsWith(`- ${s.id} `));
    const prim = row.headlines.find((h) => h.primary);
    if (!prim) continue;
    withValue++;
    const full = HL.headlineText({ ...prim, label: '' });
    assert.ok(line.includes(full), `${s.id}: row lacks "${full}"`);
    assert.ok(/…:/.test(line) || line.includes(HL.headlineText(prim)), `${s.id}: a cut row cuts the label only`);
  }
  assert.equal(withValue, 33);
  assert.ok(lines.filter((l) => /…:/.test(l)).length > 0, 'some long labels are shortened');
});

test('A3: get_study text lists every digest headline; the tuning digest shows Claude and GPT near zero and the INTJ result; evidence lists all', async () => {
  const r = await tool('get_study', { id: TUNE });
  const d = r.structuredContent, text = r.content[0].text;
  assert.ok(d.headlines.some((h) => h.id === 'ds-acc-intj-minus-plain'));
  assert.ok(d.headlines.some((h) => h.id === 'claude-acc-plain-minus-default') && d.headlines.some((h) => h.id === 'gpt-acc-plain-minus-default'));
  const block = text.split('\n').filter((l) => l.startsWith('- '));
  assert.equal(block.length, d.headlines.length);
  assert.ok(text.includes('Claude Fable 5.2, correct answers') && text.includes('GPT-6.2 Sol, correct answers'));
  assert.match(text, /\+3\.3 points, 95% CI -3\.2 to \+11\.4 points/);
  assert.match(text, /-1\.7 points, 95% CI -8\.9 to \+4\.5 points/);
  assert.match(text, /INTJ label plus rules minus plain rules: 56 of 60 vs 57 of 60 \(-1\.7 points, 95% CI -11\.5 to \+7\.9 points\)/);
  const ev = await tool('get_study', { id: TUNE, section: 'evidence' });
  const all = ev.content[0].text.split('\n').filter((l) => l.startsWith('- '));
  assert.equal(all.length, ev.structuredContent.headlines.length);
  assert.ok(ev.content[0].text.length > text.length, 'the evidence text is longer than the digest text');
  assert.match(ev.content[0].text, new RegExp(`Headlines \\(${all.length}, all\\)`));
  // models: the page says 3 main models plus a Claude Opus pilot
  assert.equal(d.models_count, 3);
  assert.match(d.models_note, /^plus Claude Opus 5\.5: 72-reply check and September pilot only$/);
  assert.match(text, /3 models \(plus Claude Opus 5\.5: 72-reply check and September pilot only\)/);
  const row = studies.find((s) => s.id === TUNE);
  assert.equal(row.models.length, 4); assert.equal(row.models_main_count, 3);
  // no other study has a model that is not a main model
  assert.deepEqual(studies.filter((s) => s.models_note).map((s) => s.id), [TUNE]);
  assert.match(read('research/findings.md').split('\n').find((l) => l.includes(`(\`${TUNE}\`)`)), /\| 3 \(plus Claude Opus 5\.5: 72-reply check and September pilot only\) \|/);
});

test('A4: the second-jury note says when the check graded other counts than the headline (autonomy: 23 of 24)', async () => {
  const s = studies.find((x) => x.id === AUTO), prim = s.headlines.find((h) => h.primary);
  assert.equal(prim.second_jury.basis, 'on the 23 replies both graded');
  assert.deepEqual(prim.second_jury.checked_counts, [23, 24]); assert.deepEqual(prim.second_jury.headline_counts, [24, 24]);
  const want = 'second jury, on the 23 replies both graded: original -45.7 points, jury -50.0 points, same conclusion';
  assert.ok(HL.headlineText(prim).includes(want));
  assert.ok((await tool('get_study', { id: AUTO })).content[0].text.includes(want));
  assert.ok((await tool('list_studies', {})).content[0].text.includes(want));
  assert.ok(read('research/findings.md').split('\n').find((l) => l.includes(`(\`${AUTO}\`)`)).includes(want));
  const table = read('research/studies.md').split('\n').find((l) => l.includes(`/research/${AUTO})`));
  assert.match(table, /Second jury, on the 23 replies both graded: original -45\.7 points, jury -50\.0 points, same conclusion/);
  // a check on the same counts has no basis
  for (const id of [TUNE, 'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot']) assert.equal(studies.find((x) => x.id === id).headlines.find((h) => h.primary).second_jury.basis, undefined);
});

test('A5: second_jury is attached only where the jury checked the primary headline', () => {
  const sj = (id) => studies.find((x) => x.id === id).headlines.find((h) => h.primary).second_jury || null;
  const b = sj(BUDGET);
  assert.equal(b.check_id, 'all-three-5-vs-75'); assert.equal(b.deterministic, true); assert.equal(b.original, -0.125); assert.equal(b.jury, -0.125);
  assert.match(HL.headlineText(studies.find((x) => x.id === BUDGET).headlines.find((h) => h.primary)), /second jury: not needed, this headline is graded by code/);
  const rj = (id) => JSON.parse(read(`research/data/rejudge/${id}-agreement.json`)).headline_check;
  const prim = studies.find((x) => x.id === BUDGET).headlines.find((h) => h.primary);
  const chk = rj(BUDGET).find((c) => c.headline_id === b.check_id);
  assert.deepEqual([chk.n, chk.n_vs], [prim.a.n, prim.b.n]);
  // the other four re-graded studies check other contrasts: no jury figure on their primary
  for (const id of ['ai-sycophancy-vs-false-contrarianism-benchmark', 'ai-persona-half-life-context-drift', 'ai-slop-fingerprint-benchmark-8-models', ROLE]) {
    assert.equal(sj(id), null, id);
    assert.ok(!rj(id).some((c) => c.headline_id === studies.find((x) => x.id === id).primary_headline), `${id}: a check with the primary id would be a match`);
  }
});

test('A6: the Atlas overview has no single headline on every surface', async () => {
  const s = studies.find((x) => x.id === RANK);
  assert.equal(s.primary_headline, null);
  assert.match(read('research/findings.md').split('\n').find((l) => l.includes(`(\`${RANK}\`)`)), /\| no single headline; see Finding \|/);
  const list = (await tool('list_studies', {})).structuredContent.studies.find((x) => x.id === RANK);
  assert.match(list.headline, /^no single headline; finding: /); assert.equal(list.headline_ci, null);
  const line = (await tool('list_studies', {})).content[0].text.split('\n').find((l) => l.startsWith(`- ${RANK} `));
  assert.match(line, /no single headline/); assert.doesNotMatch(line, /9 of 25/);
  const g = await tool('get_study', { id: RANK });
  assert.match(g.content[0].text, /No single headline; the study's answer: /);
  assert.ok(!g.structuredContent.headlines.some((h) => h.primary));
});

test('A7: best-model-overall questions get the not-tested note; sycophancy ranking and limits questions find the right study; ordinary questions are untouched', async () => {
  for (const q of ['best model overall', 'best AI model', 'which model is best', 'is claude better than gpt overall', 'which is the smartest model']) {
    const f = await tool('find', { intent: q });
    assert.ok(f.structuredContent.not_tested && f.structuredContent.not_tested[0].what === 'a ranking of models by overall quality', q);
    assert.match(f.content[0].text, /^Not tested here: a ranking of models by overall quality/, q);
    const g = await tool('get_study', { query: q });
    assert.match(g.content[0].text, /Not tested here: a ranking of models by overall quality|No study on this/, q);
  }
  const syc = await tool('find', { intent: 'which model is the most sycophantic' });
  assert.equal(syc.structuredContent.results[0].id, 'ai-sycophancy-vs-false-contrarianism-benchmark');
  assert.match(syc.content[0].text, /it is not a ranking/);
  assert.ok(!syc.structuredContent.results.some((r) => /disc|political/.test(r.id)));
  const gs = await tool('get_study', { query: 'which model is the most sycophantic' });
  assert.equal(gs.structuredContent.id, 'ai-sycophancy-vs-false-contrarianism-benchmark');
  assert.match(gs.content[0].text, /it is not a ranking/);
  assert.ok(!(gs.structuredContent.other_matches || []).some((r) => /disc|political/.test(r.id)));
  const gi = await tool('get_study', { id: 'which model is the most sycophantic' });
  assert.ok(!(gi.structuredContent.other_matches || []).some((r) => /disc|political/.test(r.id)));
  const lim = await tool('find', { intent: 'limits of giving MBTI to LLMs' });
  assert.equal(lim.structuredContent.results[0].id, 'ai-mbti-personalities');
  const size = await tool('find', { intent: 'MBTI custom instructions character limit' });
  assert.notEqual(size.structuredContent.results[0].id, 'ai-mbti-personalities');
  // ordinary questions
  for (const q of ['best model for following a word cap', 'is claude better than gpt at following rules', 'how do I stop sycophancy', 'what is the best way to write instructions']) {
    const f = await tool('find', { intent: q });
    assert.equal(f.structuredContent.not_tested, undefined, q);
    assert.ok(f.structuredContent.results.length > 0, q);
  }
});

test('A8: the flag is not_pre_specified everywhere, with no alias, and the server is 1.11.0', async () => {
  for (const f of fs.readdirSync(path.join(root, 'research/evidence'))) {
    const ev = JSON.parse(read(`research/evidence/${f}`));
    assert.ok(!ev.flags.includes('not_preregistered'), f);
  }
  const flagged = fs.readdirSync(path.join(root, 'research/evidence')).filter((f) => JSON.parse(read(`research/evidence/${f}`)).flags.includes('not_pre_specified'));
  assert.equal(flagged.length, 33);
  for (const f of ['tools/build-evidence.js', 'tools/evidence-render.js', 'tools/build-research-index.js', 'functions/mcp.js', 'docs/evidence-schema.md']) {
    assert.match(read(f), /not_pre_specified/, f); assert.doesNotMatch(read(f), /not_preregistered/, f);
  }
  const ev = await tool('get_study', { id: 'ai-sycophancy-vs-false-contrarianism-benchmark', section: 'evidence' });
  assert.ok(ev.structuredContent.flags.includes('not_pre_specified'));
  assert.ok(ev.structuredContent.flag_text.includes('Exploratory, not pre-specified'));
  assert.equal((await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } })).result.serverInfo.version, '1.11.0');
  assert.equal(JSON.parse(read('tools/site-facts.json')).counts.mcp_version, '1.11.0');
});

test('A9: the agent files give the same missing-file wording', () => {
  const key = ['A missing .md or .json file returns HTTP status 404, so check the status code, not the body.', 'Most return a short plain body (text for .md, a small JSON error for .json).', 'HTML not-found page, also with status 404'];
  for (const f of ['SKILL.md', 'agents.md', 'llms.txt', 'llms-full.txt']) for (const k of key) assert.ok(read(f).replace(/’/g, "'").includes(k.replace('the site\'s ', '')), `${f}: ${k}`);
  assert.ok(read('agents.html').replace(/’/g, "'").includes(key[0]) && read('agents.html').includes('HTML not-found page, also with status 404'));
  // _routes.json is unchanged on purpose: Markdown and JSON under these folders stay off Functions.
  const routes = JSON.parse(read('_routes.json')).exclude;
  for (const r of ['/research/*.md', '/research/data/*', '/models/*.md', '/guides/*.md', '/library/*/*.md']) assert.ok(routes.includes(r), r);
});

test('A10: the studies page cite box uses the site form, with no access date', () => {
  const html = read('research/studies.html'), md = read('research/studies.md');
  assert.match(html, /Huang, B\. \(YYYY, Month D\)\. \[Study title\] \(Version \[n\]\) \[Technical report\]\. AgentTune\. https:\/\/agent-tune\.com\/research\/\[study-slug\]/);
  assert.match(html, /Each study page's cite box gives the exact date and version\./);
  assert.doesNotMatch(html, /accessed \[date\]/); assert.doesNotMatch(md, /accessed \[date\]/);
  assert.match(md, /Huang, B\. \(YYYY, Month D\)\./);
});

test('A11: the manifest says what each file holds and which study uses it', () => {
  const m = readJson('research/data/MANIFEST.json').files, by = (p) => m.find((f) => f.path === p);
  assert.deepEqual(m.filter((f) => /Data file used by the site/.test(f.description)), []);
  const exp = by('research/data/december-2026-ai-politics-economics-explorer.json');
  assert.deepEqual(exp.studies, ['ai-models-political-economic-views']);
  assert.ok(studies.find((s) => s.id === 'ai-models-political-economic-views').data_files.some((d) => d.path === exp.path));
  for (const p of ['november-2026-alignment-hexaco-summary.json', 'november-2026-openrouter-summary.csv', 'september-2026-summary.csv', 'september-2026-summary.json']) {
    const f = by('research/data/' + p);
    assert.ok(f.studies.length > 0 || !/of this study/.test(f.description), p);
    assert.ok(f.description.length > 40 && !/Data file used by the site/.test(f.description), p);
  }
  assert.deepEqual(by('research/data/november-2026-alignment-hexaco-summary.json').studies, [ROLE]);
  assert.deepEqual(by('research/data/september-2026-summary.json').studies, ['what-personality-type-is-claude']);
  const generic = m.filter((f) => /Data file used by the site|of this study/.test(f.description) && !f.studies.length);
  assert.deepEqual(generic.map((f) => f.path), []);
});

test('A12: the catalog title is the H1 for studies, the SEO title is kept, and find returns the H1', async () => {
  const cat = readJson('resources/catalog.json').resources.filter((r) => r.kind === 'research');
  assert.equal(cat.length, 34);
  for (const r of cat) {
    const s = studies.find((x) => x.id === r.id);
    assert.equal(r.title, s.title, r.id);
    assert.equal(r.seo_title, s.seo_title.replace(/\s*[|·]\s*AgentTune$/, ''), r.id);
  }
  const f = await tool('find', { intent: 'stop an AI agreeing with everything' });
  const hit = f.structuredContent.results.find((r) => r.id === 'ai-sycophancy-vs-false-contrarianism-benchmark');
  assert.equal(hit.title, studies.find((x) => x.id === hit.id).title);
  const g = (await tool('get_study', { id: hit.id })).structuredContent;
  assert.equal(g.title, hit.title);
});
