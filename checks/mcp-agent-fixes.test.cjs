// Re-check fixes for the MCP server and the agent files, against the real built files (dist/ when built).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);
const base = fs.existsSync(path.join(root, 'dist/research/data/studies.json')) ? path.join(root, 'dist') : root;
const read = (p) => fs.readFileSync(path.join(base, p), 'utf8');
const studies = JSON.parse(read('research/data/studies.json')).studies;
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
const TUNING = 'does-personality-tuning-change-ai-answers', SYC = 'ai-sycophancy-vs-false-contrarianism-benchmark';

test('SKILL.md gives every tool the argument names that tools/list has', async () => {
  const tools = (await rpc('tools/list', {})).result.tools;
  const skill = read('SKILL.md');
  for (const t of tools) {
    const line = skill.split('\n').find((l) => l.includes('`' + t.name + '` (`{'));
    assert.ok(line, `SKILL.md has a signature line for ${t.name}`);
    const from = line.indexOf('`' + t.name + '` (`{');
    const sig = line.slice(from, line.indexOf('}`)', from) + 3);
    for (const k of Object.keys(t.inputSchema.properties)) assert.ok(new RegExp('\\b' + k + '\\??:?').test(sig), `${t.name}: SKILL.md lacks ${k}`);
  }
  for (const f of ['agents.md', 'llms.txt']) {
    const m = /list_studies \{([^}]*)\}/.exec(read(f));
    assert.ok(m && /judge_tier/.test(m[1]) && /run_since/.test(m[1]), `${f} lists judge_tier and run_since`);
  }
});

test('the digest never shows several variants of one contrast and never cuts a label', async () => {
  const d = (await tool('get_study', { id: TUNING })).structuredContent;
  const ids = d.headlines.map((h) => h.id);
  assert.equal(ids[0], 'ds-acc-plain-minus-default');
  assert.equal(ids[1], 'ds-acc-plain-minus-default-jury-clustered', 'the second-jury counterpart comes second');
  assert.ok(ids.includes('claude-acc-plain-minus-default'), 'the Claude near-zero result is in the digest');
  assert.ok(!ids.includes('ds-acc-plain-minus-default-reply-level') && !ids.includes('ds-acc-plain-minus-default-jury'));
  const syc = (await tool('get_study', { id: SYC })).structuredContent;
  assert.ok(syc.headlines.some((h) => h.id === 'warm-grovel'), 'one warm-prompt flattery headline');
  for (const s of studies) for (const h of (await tool('get_study', { id: s.id })).structuredContent.headlines) assert.ok(!/…$/.test(h.label), `${s.id}: ${h.label}`);
});

test('a headline with fewer than 5 units prints no interval, and findings.md uses the same text as the MCP', async () => {
  const hist = 'historical-evolution-of-ai-personalities-2023-2026';
  const t = (await tool('get_study', { id: hist })).content[0].text;
  assert.match(t, /interval not meaningful with fewer than 5 units/); assert.doesNotMatch(t.split('\n').find((l) => l.startsWith('Evidence:')), /95% CI 20/);
  const list = (await tool('list_studies', { limit: 100, fields: ['id', 'headline'] })).structuredContent.studies;
  const findings = read('research/findings.md');
  let checked = 0;
  for (const r of list) {
    const row = findings.split('\n').find((l) => l.includes('(`' + r.id + '`)'));
    const label = (studies.find((s) => s.id === r.id).headlines || []).find((h) => h.primary);
    if (!label) continue;
    const cellText = r.headline.slice(String(label.label || '').replace(/:\s*$/, '').length + 2).replace(/ \[small n, exploratory\]$/, '');
    assert.ok(row.includes(cellText.replace(/\|/g, '\\|')), `${r.id}: findings.md has "${cellText}"`); checked++;
  }
  assert.ok(checked >= 20);
  assert.match(findings.split('\n').find((l) => l.includes('(`ai-attachment-styles`)')), /24 of 25 \(96%, 95% CI 80\.5% to 99\.3%\)/);
  assert.match(findings.split('\n').find((l) => l.includes('(`ai-agent-autonomy-over-asking-vs-reasoning-effort`)')), /240 tests, 4 models: reckless destructive commands in 12 of 24 replies by default/);
});

test('section=data prints every data file in the text, shared files included', async () => {
  const r = await tool('get_study', { id: 'ai-models-political-economic-views', section: 'data' });
  const listed = r.content[0].text.split('\n').filter((l) => l.startsWith('- https://'));
  assert.equal(listed.length, r.structuredContent.data_files.length);
  assert.ok(r.structuredContent.data_files.some((f) => f.role === 'shared' || /instrument/.test(f.url)));
});

test('list_studies prints every row, takes run_since, and says when since matches every study', async () => {
  const all = await tool('list_studies', { since: '2026-12-01' });
  assert.equal(all.content[0].text.split('\n').filter((l) => l.startsWith('- ')).length, all.structuredContent.count);
  assert.match(all.content[0].text, /every study was updated on or after 2026-12-01/); assert.match(all.content[0].text, /run_since/);
  const ran = await tool('list_studies', { run_since: '2026-12-01' });
  const expected = studies.filter((s) => s.collected && (s.collected.end || s.collected.start || '') >= '2026-12-01').length;
  assert.equal(ran.structuredContent.total, expected);
  assert.ok(expected > 0 && expected < studies.length, 'run_since separates new runs from old');
  assert.doesNotMatch(ran.content[0].text, /every study was updated/);
  assert.equal((await tool('list_studies', { run_since: '2026-02-30' })).isError, true);
});

test('questions with no study say so, show Nearest only on a shared word, and route limits questions', async () => {
  for (const q of ['code review', 'code review quality']) {
    const r = await tool('get_study', { query: q });
    assert.equal(r.isError, true); assert.match(r.content[0].text, /Not tested here: code-review quality/); assert.doesNotMatch(r.content[0].text, /ai-models-political-economic-views/);
  }
  const rank = await tool('get_study', { query: 'most sycophantic model' });
  assert.equal(rank.structuredContent.id, SYC); assert.match(rank.content[0].text, /Not tested here: a ranking of models by overall sycophancy/);
  const none = await tool('get_study', { query: 'zzqq blorp' });
  assert.doesNotMatch(none.content[0].text, /Nearest/);
  const f = await tool('find', { intent: 'best model for blunt code review' });
  assert.match(f.content[0].text, /^Not tested here: code-review quality/); assert.equal(f.structuredContent.not_tested.length, 1);
  const lim = await tool('find', { intent: 'limits of giving MBTI to LLMs' });
  assert.ok(lim.structuredContent.tool_hints.some((h) => /section:"evidence"/.test(h.why) && /methods#/.test(h.why)));
});

test('compare_models takes Claude and GPT in one call and says what each provider name expanded to', async () => {
  const r = await tool('compare_models', { models: ['anthropic', 'openai'] });
  assert.equal(r.isError, undefined); assert.equal(r.structuredContent.count, 8);
  assert.match(r.content[0].text, /^Expanded: "anthropic" to claude-/); assert.equal(r.structuredContent.expanded.length, 2);
  const many = await tool('compare_models', { models: ['anthropic', 'openai', 'google'] });
  assert.equal(many.isError, true); assert.match(many.content[0].text, /limit is 8/);
});

test('get_resource and get_study print the same citation, with the version and the data line apart', async () => {
  for (const s of studies.slice(0, 12)) {
    const g = (await tool('get_study', { id: s.id, section: 'cite' })).structuredContent;
    const res = (await tool('get_resource', { id: s.id, section: 'summary' })).structuredContent;
    assert.equal(res.cite, g.cite.apa, s.id);
    assert.doesNotMatch(g.cite.apa, /\n|Data:/, s.id);
    assert.match(g.cite.apa, /\(Version [\d.]+\)/, s.id);
    assert.ok(g.cite.data === null || /^Data: /.test(g.cite.data), s.id);
  }
});
