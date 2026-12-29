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

/* Cold-start audit of the MCP server, 2026-12-29. */
const core = require('../resources/tools/core.js');
const clashes = (text) => core.check(text).findings.filter((f) => f.code === 'possible-conflict');

test('the rule checker finds brevity against full detail and a format one rule bans and another asks for', async () => {
  const rules = ['Be brief.', 'Never use bullet points.', 'Always explain every step in full detail.', 'Always use numbered lists.'];
  for (const text of [rules.join(' '), rules.join('\n')]) {
    const found = (await tool('check_instructions', { text })).structuredContent.findings.filter((f) => f.code === 'possible-conflict');
    assert.equal(found.length, 2, text);
    assert.deepEqual(Object.keys(found[0]), ['line', 'code', 'message']);
    assert.match(found[0].message, /Be brief\..*Always explain every step in full detail\..*Keep answers short\. Give full detail only when I ask\./);
    assert.match(found[1].message, /Never use bullet points\..*Always use numbered lists\..*Use numbered steps for procedures and paragraphs for everything else\./);
  }
  for (const text of ['Keep replies short. Be thorough.', 'Be concise. Answer in depth.', 'Never use emojis. Add emojis to every heading.', 'No tables. Use tables for comparisons.', 'Do not use headers. Format answers with headings.', 'Do not end with a question. Always end with a follow-up question.', 'Never ask questions. Ask clarifying questions first.', 'No lists. Use bullet points for steps.']) assert.equal(clashes(text).length, 1, text);
  for (const text of ['Keep answers short. Give full detail only when I ask.', 'Never use emojis. Use tables for comparisons.', 'Do not use bullet points unless I ask for a list.', 'Use numbered steps, not bullet points.', 'Do not be brief. Explain every step.', 'Be brief. Never give exhaustive detail.', 'Use short paragraphs. Be comprehensive.', 'Do not ask follow-up questions. Ask a clarifying question when the request is ambiguous.']) assert.deepEqual(clashes(text), [], text);
  // Nothing the site hands out clashes with itself: the 43 tunings and every set of built preferences.
  for (const t of JSON.parse(read('library/index.json')).tunings) assert.deepEqual(clashes(read(`resources/tunings/${t.system}/${t.slug}.md`)), [], t.slug);
  const sets = Object.keys(core.choices).reduce((all, key) => all.flatMap((x) => Object.keys(core.choices[key]).map((v) => ({ ...x, [key]: v }))), [{}]);
  for (const s of sets) assert.deepEqual(clashes(core.preferences({ ...s, no_follow_ups: true })), [], JSON.stringify(s));
});

test('the rule checker leaves alone rules that name their own place, and words that are not about replies', async () => {
  for (const text of ['Never use bullet points in emails. Use bullet points in slide decks.', "Don't use headers in chat replies. Use headings in long documents.", 'Be concise. When reviewing code, be thorough.', 'Keep answers brief. In the README, cover every step of the install.', 'Be concise in chat. Write comprehensive tests for every new function.', 'Use short functions. Prefer comprehensive error handling.', 'Keep replies short. Read files in full detail before editing them.', 'Do not give long, exhaustive answers. Be concise.', 'Use numbered steps for procedures and paragraphs for everything else. Do not use bullet points.', 'Use bold sparingly. Never bold whole sentences.', 'Avoid bullet-point overload. Use bullets for lists of three or more items.']) assert.deepEqual(clashes(text), [], text);
  for (const text of ['Please keep your answers short. Please be as detailed as possible.', 'Reply in short answers. I like long, detailed explanations.', 'In your replies, never use emojis. Add emojis to every heading.']) assert.equal(clashes(text).length, 1, text);
  for (const query of ['constructor', 'safe', 'econ']) assert.equal((await tool('find_statistics', { query })).isError, undefined, query);
});

test('find_statistics matches inflected words and whole questions, not parts of unrelated words', async () => {
  const stats = async (args) => (await tool('find_statistics', args)).structuredContent.statistics;
  for (const query of ['caves', 'cave', 'caved', 'caving']) assert.ok((await stats({ query })).some((s) => /caving/.test(s.claim)), query);
  for (const query of ['which AI is most politically biased', 'biased', 'politically', 'least biased']) {
    const rows = await stats({ query });
    assert.ok(rows.length && rows[0].topic === 'ai-political-bias', query);
  }
  for (const query of ['cat', 'pol', 'ring', 'bed', 'blorp']) assert.deepEqual(await stats({ query }), [], query);
  const syc = await stats({ topic: 'sycophancy', limit: 50 });
  assert.ok(syc.length > 5 && syc.every((s) => s.topic === 'ai-sycophancy'));
  assert.equal((await tool('find_statistics', { topic: 'nonsense' })).isError, true);
  for (const query of ['are AI models conscious', 'do AI models have feelings', 'favourite number']) assert.ok((await stats({ query })).some((s) => s.study === 'what-ai-says-about-itself'), query);
});

test('find sends habit and political-lean questions to the page that answers them', async () => {
  const first = async (intent) => (await tool('find', { intent })).structuredContent.results[0].id;
  for (const q of ['stop ChatGPT ending want me to and using em dashes', 'stop follow up questions']) assert.equal(await first(q), 'stop-chatgpt-em-dashes-questions-emojis', q);
  for (const q of ['which ai is most politically biased', 'is chatgpt left leaning', 'which models lean left']) assert.match(await first(q), /^(stats-ai-political-bias|ai-models-political-economic-views)$/, q);
});

test('compare_models shows the sample behind the writing figure', async () => {
  const r = await tool('compare_models', { models: ['claude-opus', 'gpt-sol'] });
  for (const c of r.structuredContent.comparisons) assert.ok(c.slop_replies > 0 && c.slop_replies < c.n_valid);
  assert.match(r.content[0].text, /not from the n_valid survey runs/);
  assert.match(r.content[0].text, /\| [\d.]+ \(\d+ writing replies\) \|/);
});

test('convert_instructions has Grok and Gemini, and keeps what to know outside the text to paste', async () => {
  const convert = (destination, text = 'Be direct.', extra = {}) => tool('convert_instructions', { text, destination, ...extra });
  for (const [id, where] of [['grok', /Settings → Customize\. Stay on Custom/], ['gemini', /Settings → Personal Intelligence → Instructions for Gemini/], ['muse', /Identity → Soul.*To undo/]]) {
    const r = await convert(id);
    assert.equal(r.content[0].text, 'Be direct.\n', id); assert.equal(r.structuredContent.output, 'Be direct.\n', id);
    assert.match(r.content[1].text, where, id); assert.equal(r.structuredContent.note, r.content[1].text, id);
  }
  assert.equal((await convert('chatgpt', 'x'.repeat(1500))).content.length, 1);
  assert.match((await convert('chatgpt', 'x'.repeat(1501))).content[1].text, /1,501 characters.*over the 1,500-character limit on ChatGPT Free and Go\. Paid plans allow 5,000\./);
  assert.match((await convert('chatgpt', 'x'.repeat(5001))).content[1].text, /over ChatGPT’s 5,000-character limit on paid plans/);
  assert.equal((await convert('plain')).content.length, 1);
});

test('build_preferences can stop closing offers, and leaves the default as it was', async () => {
  const guide = read('guides/stop-chatgpt-em-dashes-questions-emojis.md');
  const plain = (await tool('build_preferences', {})).structuredContent.markdown;
  const stopped = (await tool('build_preferences', { no_follow_ups: true })).structuredContent.markdown;
  const added = stopped.split('\n').filter((l) => !plain.split('\n').includes(l));
  assert.equal(added.length, 1);
  assert.ok(guide.includes(added[0].slice(2)), 'the wording the guide tested');
  assert.equal((await tool('build_preferences', { no_follow_ups: false })).structuredContent.markdown, plain);
});

test('both feeds list the newest publication first', () => {
  const dates = JSON.parse(read('feed.json')).items.map((i) => i.date_published);
  assert.deepEqual(dates, [...dates].sort().reverse());
  const atom = [...read('feed.xml').matchAll(/<published>([^<]+)/g)].map((m) => m[1]);
  assert.deepEqual(atom, dates);
  const newest = JSON.parse(read('feed.json')).items.map((i) => i.date_modified).sort().pop();
  assert.ok(read('feed.xml').includes(`<updated>${newest}</updated>\n  <author>`));
});

test('the two guide counts say the same thing: 45 setup guides and 4 reference pages kept out of search', async () => {
  const guides = JSON.parse(read('resources/catalog.json')).resources.filter((r) => r.kind === 'guide');
  const hidden = guides.filter((g) => /<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(root, 'guides', g.id + '.html'), 'utf8')));
  const described = (await rpc('tools/list', {})).result.tools.find((t) => t.name === 'list_resources').description;
  assert.ok(described.includes(`${guides.length} guide pages (${guides.length - hidden.length} setup guides and ${hidden.length} reference pages)`));
});
