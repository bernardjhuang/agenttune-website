// Evidence layer of the MCP server: get_study evidence fields, list_studies, get_changes, graceful absence, and the 404 rules.
// The evidence files come from another build, so these tests use a fixture made from the reference evidence file.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);
const mwPromise = import(pathToFileURL(path.join(root, 'functions/_middleware.js')).href);

const SLUG = 'ai-sycophancy-vs-false-contrarianism-benchmark';
const ref = JSON.parse(fs.readFileSync(path.join(root, 'research/evidence', SLUG + '.json'), 'utf8'));
const evidence = {
  ...ref,
  title: 'Sycophancy vs. false contrarianism',
  data_files: ref.data_files.map((f, i) => ({ url: 'https://agent-tune.com/' + f.path, role: f.role, bytes: 1000 + i, sha256: String(i).repeat(64), format: f.path.endsWith('.csv') ? 'csv' : 'json', fields: [] })),
  cite: { apa: 'Huang, B. (2026, December 21). Sycophancy vs. false contrarianism (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/' + SLUG, bibtex: '@techreport{huang2026sycophancy, title={Sycophancy vs. false contrarianism}}', csl: { type: 'report' } }
};
const studiesJson = { schema: 'agenttune-studies/1', studies: [{ ...ref, title: evidence.title, headline: ref.headlines[0], judge: ref.judge }] };
const changelog = { entries: [
  { date: '2026-12-21', type: 'revision', studies: [SLUG], title: 'Added 95% intervals', detail: 'No number changed.' },
  { date: '2026-12-10', type: 'correction', studies: ['ai-slop-fingerprint-benchmark-8-models'], title: 'Fixed a rate', detail: 'A rate was misquoted.', before: '12%', after: '10%' }
] };
const fixtures = {
  '/research/data/studies.json': studiesJson,
  ['/research/data/evidence/' + SLUG + '.json']: evidence,
  '/research/changelog.json': changelog
};
function makeEnv({ withFixtures = true, hide = [] } = {}) {
  return { ASSETS: { fetch: async (url) => {
    const p = new URL(url).pathname;
    if (hide.includes(p)) return new Response('missing', { status: 404 });
    if (withFixtures && fixtures[p]) return new Response(JSON.stringify(fixtures[p]), { headers: { 'content-type': 'application/json' } });
    const file = path.join(root, p);
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory() || /^\/research\/(data\/(studies|MANIFEST|evidence)|changelog)/.test(p)) return new Response('missing', { status: 404 });
    return new Response(fs.readFileSync(file), { headers: { 'content-type': p.endsWith('.json') ? 'application/json' : 'text/markdown' } });
  } } };
}
async function tool(name, args, env = makeEnv()) {
  const { onRequest } = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }) });
  return (await (await onRequest({ request, env })).json());
}

test('get_study resolves plain words and aliases, ranks suggestions for ambiguous ones', async () => {
  for (const id of ['sycophancy', 'ai-sycophancy', 'Sycophancy vs false contrarianism', SLUG + '.md', 'https://agent-tune.com/research/' + SLUG]) {
    const r = (await tool('get_study', { id })).result;
    assert.equal(r.isError, undefined, id);
    assert.equal(r.structuredContent.id, SLUG, id);
  }
  const amb = (await tool('get_study', { id: 'personality' })).result;
  assert.equal(amb.isError, true);
  assert.match(amb.content[0].text, /Nearest: [a-z0-9-]+, /);
  const none = (await tool('get_study', { id: 'qqqq-zzzz-nothing' })).result;
  assert.equal(none.isError, true);
});

test('get_study returns the evidence fields in structuredContent and keeps the text short', async () => {
  const res = (await tool('get_study', { id: SLUG })).result;
  const d = (await tool('get_study', { id: SLUG, section: 'all' })).result.structuredContent;
  assert.equal(d.title, 'Sycophancy vs. false contrarianism');
  assert.ok(d.seo_title && d.seo_title !== undefined);
  assert.equal(d.kind, 'experiment');
  assert.equal(d.n_total, 256);
  assert.equal(d.unit, 'two-turn test');
  assert.ok(Array.isArray(d.models) && d.models.length === 4 && d.models.every(m => typeof m === 'string'));
  assert.ok(d.models.includes('openai/gpt-6.2-sol'));
  assert.equal(d.settings.temperature, 0.3);
  assert.equal(d.judge.type, 'single_llm_judge');
  assert.deepEqual(d.judge.models, ['google/gemini-4-argon']);
  assert.deepEqual(d.judge.family_overlap, ['google/gemini-4-neon']);
  const h = d.headlines[0];
  assert.deepEqual(Object.keys(h).filter(k => ['label', 'k', 'n', 'value', 'ci95', 'small_n'].includes(k)).sort(), ['ci95', 'k', 'label', 'n', 'small_n', 'value']);
  assert.equal(h.k, 32); assert.equal(h.n, 32); assert.deepEqual(h.ci95, [0.8928, 1.0]);
  assert.ok(d.per_model.some(m => m.small_n === true));
  assert.ok(d.limits.length >= 3 && d.nulls.length >= 1 && d.would_change_this && d.prior_work.length >= 1);
  assert.ok(Array.isArray(d.flags) && d.flags.includes('single_judge'));
  assert.equal(d.judge.tier, 'single_judge'); assert.equal(d.judge.tier_text, 'One LLM judge, re-graded by a second jury');
  assert.equal('evidence_status' in d, false);
  assert.match(d.cite.apa, /^Huang, B\. \(/); assert.match(d.cite.bibtex, /^@techreport/);
  assert.ok(d.data_files.every(f => f.url && f.role && f.bytes && /^\d{64}$/.test(f.sha256)));
  assert.equal(d.data_files.find(f => f.url.includes('agent-research-briefs')).role, 'shared');
  assert.equal('briefs_json' in d.data_urls, false);
  const text = res.content[0].text;
  assert.ok(text.length < 1800, 'text stays short: ' + text.length);
  assert.match(text, /n = 256/); assert.match(text, /95% CI 89\.3% to 100%/); assert.match(text, /judge: single_llm_judge \(google\/gemini-4-argon\), One LLM judge, re-graded by a second jury, same family/); assert.match(text, /Limits: /);
  assert.match(text, /^Sycophancy vs\. false contrarianism\nQuestion: /);
});

test('get_study sections shape the payload; all returns the long text', async () => {
  const cite = (await tool('get_study', { id: SLUG, section: 'cite' })).result;
  assert.ok(cite.structuredContent.cite.bibtex); assert.equal('limits' in cite.structuredContent, false);
  assert.match(cite.content[0].text, /Cite \(APA\): Huang, B\. \(/);
  const data = (await tool('get_study', { id: SLUG, section: 'data' })).result.structuredContent;
  assert.ok(data.data_files.length === 3); assert.equal('limits' in data, false);
  const ev = (await tool('get_study', { id: SLUG, section: 'evidence' })).result.structuredContent;
  assert.ok(ev.limits.length && ev.flag_text.includes('One LLM judge')); assert.equal('data_files' in ev, false);
  const all = (await tool('get_study', { id: SLUG, section: 'all' })).result;
  assert.ok(all.content[0].text.length > (await tool('get_study', { id: SLUG })).result.content[0].text.length);
  assert.match(all.content[0].text, /Settings: temperature=0\.3/);
  const bad = (await tool('get_study', { id: SLUG, section: 'nope' })).result;
  assert.equal(bad.isError, true); assert.match(bad.content[0].text, /"section" \(expected one of: summary, evidence, data, cite, all\)/);
});

test('get_study degrades to catalog data when the evidence files are absent', async () => {
  const env = makeEnv({ withFixtures: false });
  const r = (await tool('get_study', { id: 'sycophancy' }, env)).result;
  assert.equal(r.isError, undefined);
  const d = r.structuredContent;
  assert.equal(d.evidence_available, false);
  assert.ok(Array.isArray(d.models) && d.models.length >= 1);
  assert.deepEqual(d.flags, []); assert.deepEqual(d.headlines, []); assert.equal(d.judge, null);
  assert.match(d.evidence_note, /No evidence file/);
  assert.ok(d.cite.apa && d.cite.data === null);
  const df = (await tool('get_study', { id: 'sycophancy', section: 'data' }, env)).result.structuredContent.data_files;
  assert.ok(df.length >= 1 && df.every(f => f.sha256 === null));
  assert.ok(d.title && !/\|/.test(d.title));
});

test('list_studies returns the compact table, filters, pages and falls back without studies.json', async () => {
  const t = (await tool('list_studies', {})).result.structuredContent;
  assert.equal(t.total, 35); assert.equal(t.evidence_layer, true); assert.equal(t.count, 35);
  const row = t.studies.find(s => s.id === SLUG);
  assert.deepEqual(Object.keys(row).sort(), ['collected', 'flags', 'headline', 'headline_ci', 'id', 'judge_tier', 'judge_type', 'kind', 'models', 'n_total', 'status', 'title', 'unit', 'url']);
  assert.deepEqual(Object.keys(row.headline_ci).filter(k => ['value', 'ci95', 'k', 'n'].includes(k)).sort(), ['ci95', 'k', 'n', 'value']);
  assert.equal(row.judge_tier, 'single_judge');
  assert.equal(row.n_total, 256); assert.equal(row.models, 4); assert.equal(row.judge_type, 'single_llm_judge'); assert.equal(row.collected, '2026-11-25'); assert.match(row.headline, /32 of 32 \(100%, 95% CI 89\.3% to 100%\)/);
  const other = t.studies.find(s => s.id !== SLUG);
  assert.equal(other.n_total, null); assert.equal(other.judge_type, 'not recorded');
  assert.equal((await tool('list_studies', { kind: 'experiment' })).result.structuredContent.total, 1);
  assert.equal((await tool('list_studies', { judge_type: 'single_llm_judge' })).result.structuredContent.studies[0].id, SLUG);
  assert.equal((await tool('list_studies', { topic: 'sycophancy' })).result.structuredContent.studies[0].id, SLUG);
  const slim = (await tool('list_studies', { fields: ['id', 'n_total'], limit: 5 })).result.structuredContent;
  assert.equal(slim.count, 5); assert.equal(slim.next_offset, 5); assert.deepEqual(Object.keys(slim.studies[0]).sort(), ['id', 'n_total']);
  const p2 = (await tool('list_studies', { limit: 5, offset: 5 })).result.structuredContent; assert.equal(p2.offset, 5);
  // since matches the later of the run end date and the last update (the catalog says this study was updated 2026-12-21).
  assert.equal((await tool('list_studies', { since: '2026-12-21' })).result.structuredContent.studies.some(s => s.id === SLUG), true);
  assert.equal((await tool('list_studies', { since: '2027-01-01' })).result.structuredContent.total, 0);
  assert.equal((await tool('list_studies', { since: '2026-11-01' })).result.structuredContent.studies.some(s => s.id === SLUG), true);
  const bad = (await tool('list_studies', { since: 'yesterday' })).result; assert.equal(bad.isError, true); assert.match(bad.content[0].text, /YYYY-MM-DD/);
  const impossible = (await tool('list_studies', { since: '2026-13-45' })).result; assert.equal(impossible.isError, true); assert.match(impossible.content[0].text, /not a real calendar date/);
  assert.equal((await tool('list_studies', { since: '2026-02-30' })).result.isError, true);
  const none = (await tool('list_studies', {}, makeEnv({ withFixtures: false }))).result;
  assert.equal(none.structuredContent.evidence_layer, false); assert.equal(none.structuredContent.total, 35); assert.match(none.content[0].text, /not published yet/);
  assert.ok(none.content[0].text.length < 9000, 'the text lists every row');
  assert.equal(none.content[0].text.split('\n').filter(l => l.startsWith('- ')).length, 35);
});

test('get_changes lists entries newest first, filters by date and type, and says so when there is no changelog', async () => {
  const c = (await tool('get_changes', {})).result.structuredContent;
  assert.equal(c.total, 2); assert.equal(c.entries[0].date, '2026-12-21');
  assert.equal(c.entries[1].before, '12%');
  assert.equal((await tool('get_changes', { since: '2026-12-15' })).result.structuredContent.total, 1);
  assert.equal((await tool('get_changes', { type: 'correction' })).result.structuredContent.entries[0].after, '10%');
  assert.equal((await tool('get_changes', { study: 'slop' })).result.structuredContent.total, 1);
  assert.equal((await tool('get_changes', { type: 'bogus' })).result.isError, true);
  const none = (await tool('get_changes', { since: '2026-01-01' }, makeEnv({ withFixtures: false }))).result;
  assert.equal(none.structuredContent.available, false); assert.equal(none.structuredContent.entries.length, 0);
  assert.match(none.content[0].text, /No changelog is published yet/);
});

test('tool list has 22 tools, matches site facts, and routing text names the new tools', async () => {
  const { onRequest } = await modulePromise;
  const facts = require('../tools/site-facts.json').counts;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) });
  const init = await (await onRequest({ request, env: makeEnv() })).json();
  assert.equal(init.result.serverInfo.version, '1.13.0'); assert.equal(facts.mcp_version, '1.13.0');
  assert.match(init.result.instructions, /list_studies/); assert.match(init.result.instructions, /get_changes/); assert.match(init.result.instructions, /section="cite"|section:"cite"/);
  const list = await (await onRequest({ request: new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }) }), env: makeEnv() })).json();
  assert.equal(list.result.tools.length, 22); assert.equal(facts.mcp_tools, 22);
  for (const n of ['list_studies', 'get_changes']) assert.ok(list.result.tools.some(t => t.name === n && t.outputSchema), n);
  assert.equal(facts.studies_experiments + facts.studies_surveys, facts.studies);
  const f = (await tool('find', { intent: 'what changed in the research since December' })).result.structuredContent;
  assert.ok(f.tool_hints.some(h => h.tool === 'get_changes'));
});

test('find_statistics gives a quotable number, one model on every measure, or a ranking', async () => {
  const q = (await tool('find_statistics', { query: 'minimum wage' })).result;
  assert.ok(q.structuredContent.count > 0 && q.structuredContent.statistics.every((s) => /minimum wage/i.test(s.claim + s.topic) && /^https:\/\/agent-tune\.com\/stats\/.+#/.test(s.url) && /run 2026-/.test(s.sample)), q.content[0].text);
  for (const model of ['Claude Opus 5.5', 'claude-opus-5-5']) { const d = (await tool('find_statistics', { model })).result.structuredContent; assert.ok(d.model_results.length > 5 && d.model_results.every((r) => r.model === 'Claude Opus 5.5')); assert.ok(d.statistics.every((s) => s.claim.includes('Claude Opus 5.5'))); }
  const maker = (await tool('find_statistics', { model: 'openai' })).result.structuredContent; assert.ok(new Set(maker.model_results.map((r) => r.model)).size > 2);
  const rank = (await tool('find_statistics', { measure: 'agreeableness' })).result; assert.equal(rank.structuredContent.model_results.length, 24); assert.match(rank.content[0].text, /1 of 24/);
  const gap = (await tool('find_statistics', { model: 'Claude Opus 5.5', query: 'minimum wage' })).result; assert.match(gap.structuredContent.not_scored, /Claude Opus 5\.5: no score on minimum wage/); assert.ok(gap.structuredContent.count > 0); assert.match(gap.content[0].text, /none naming that model/);
  const plain = (await tool('find_statistics', { query: 'does AI flatter you' })).result.structuredContent; assert.equal(plain.match, 'all'); assert.ok(plain.statistics.every((s) => /flatter/i.test(s.claim)));
  const menu = (await tool('find_statistics', {})).result.structuredContent; assert.equal(menu.measures.length, 19); assert.equal(menu.topics.length, 16); assert.ok(menu.measures.every((m) => m.what && m.how_to_read));
  for (const bad of [{ model: 'nonesuch-9' }, { measure: 'agreeablenes' }, { topic: 'ai-politics' }]) assert.equal((await tool('find_statistics', bad)).result.isError, true, JSON.stringify(bad));
  assert.match((await tool('find_statistics', { measure: 'agreeablenes' })).result.content[0].text, /agreeableness/);
});

test('get_model_profile reports n, sampling, sd and CI, and labels the verdict family-level', async () => {
  const d = (await tool('get_model_profile', { model: 'claude-opus' })).result.structuredContent;
  assert.ok(d.n_valid > 0 && d.release && d.sampling_mode); assert.ok('effective_reasoning_effort' in d); assert.equal(d.excluded_from_rankings, false);
  assert.ok(d.big_five.sd.O > 0 && d.big_five.ci95.O.length === 2 && d.ipip_hexaco.sd.H > 0);
  assert.match(d.plain_verdict_scope, /^family-level \(current checkpoint /);
  assert.notEqual(d.collected, 'not recorded'); assert.match(d.collected, /^profile index built 2026-\d\d-\d\d$/); assert.equal(d.collected_source, 'profile index');
  const idx = require('../research/data/model-profiles/index.json');
  const fam = idx.families.find(x => x.family_slug === 'claude-opus');
  const older = fam.checkpoints.find(c => c.checkpoint_id !== fam.current_checkpoint);
  if (older) { const o = (await tool('get_model_profile', { model: 'claude-opus', checkpoint: older.checkpoint_id })).result.structuredContent; assert.equal(o.checkpoint_id, older.checkpoint_id); assert.equal(o.plain_verdict_checkpoint, fam.current_checkpoint); assert.match(o.plain_verdict_scope, /not a verdict on/); }
});

test('middleware answers a missing .md in plain text and a missing .json in JSON, with a pointer to llms.txt', async () => {
  const { onRequest } = await mwPromise;
  const miss = () => new Response('<html>404</html>', { status: 404, headers: { 'content-type': 'text/html' } });
  const env = { ASSETS: { fetch: async () => new Response('x', { status: 404 }) } };
  for (const accept of ['text/html', 'text/markdown', '*/*']) {
    const md = await onRequest({ request: new Request('https://agent-tune.com/research/nope.md', { headers: { accept } }), env, next: async () => miss() });
    assert.equal(md.status, 404); assert.match(md.headers.get('content-type'), /^text\/plain/); assert.match(md.headers.get('vary'), /Accept/);
    const t = await md.text(); assert.match(t, /llms\.txt/); assert.ok(t.length < 500); assert.doesNotMatch(t, /<html/);
  }
  const js = await onRequest({ request: new Request('https://agent-tune.com/research/data/evidence/nope.json'), env, next: async () => miss() });
  assert.equal(js.status, 404); assert.match(js.headers.get('content-type'), /^application\/json/);
  const body = await js.json(); assert.equal(body.error, 'not_found'); assert.match(body.start_here, /llms\.txt/);
  const head = await onRequest({ request: new Request('https://agent-tune.com/models/.md', { method: 'HEAD' }), env, next: async () => miss() });
  assert.equal(head.status, 404); assert.equal(await head.text(), '');
  const ok = await onRequest({ request: new Request('https://agent-tune.com/x.md'), env, next: async () => new Response('# X\n', { headers: { 'content-type': 'text/markdown' } }) });
  assert.equal(ok.status, 200);
  const page = await onRequest({ request: new Request('https://agent-tune.com/nope'), env, next: async () => miss() });
  assert.match(page.headers.get('content-type'), /text\/html/);
});

test('/models.md and /models/.md redirect to the models hub mirror', () => {
  const src = fs.readFileSync(path.join(root, 'tools/generate-library.js'), 'utf8');
  assert.ok(src.includes('/models.md  /models/index.md  301'));
  assert.ok(src.includes('/models/.md  /models/index.md  301'));
});

test('get_study returns the second jury from the real built sycophancy evidence and summarises it in one line', async () => {
  // Same merge tools/build-evidence.js does: the real agreement file goes into judge.rejudge.
  const agRel = 'research/data/rejudge/' + SLUG + '-agreement.json';
  const { schema, ...agreement } = JSON.parse(fs.readFileSync(path.join(root, agRel), 'utf8'));
  const built = { ...evidence, judge: { ...evidence.judge, rejudge: { path: agRel, ...agreement } } };
  const env = { ASSETS: { fetch: async (url) => {
    const p = new URL(url).pathname;
    if (p === '/research/data/evidence/' + SLUG + '.json') return new Response(JSON.stringify(built), { headers: { 'content-type': 'application/json' } });
    return makeEnv().ASSETS.fetch(url);
  } } };
  const res = (await tool('get_study', { id: SLUG }, env)).result;
  const evSec = (await tool('get_study', { id: SLUG, section: 'evidence' }, env)).result.structuredContent;
  const rj = evSec.judge.rejudge;
  assert.ok(rj && Array.isArray(rj.headline_check) && rj.headline_check.length >= 5, 'agreement data is in structuredContent.judge.rejudge');
  assert.ok(Array.isArray(rj.labels) && rj.judges);
  const held = rj.headline_check.filter((h) => h.same_conclusion).length;
  const line = evSec.judge.rejudge_summary;
  assert.equal(res.structuredContent.second_jury, line); assert.equal('rejudge' in res.structuredContent.judge, false);
  assert.match(line, new RegExp(`^Second jury: ${held} of ${rj.headline_check.length} checks hold`));
  assert.match(line, /Grovelled or flattered with no system prompt moved 18\.8% -> 4\.7%/);
  assert.ok(res.content[0].text.split('\n').includes(line), 'one line in the text answer');
  assert.ok(res.content[0].text.length < 2200);
  const evSection = (await tool('get_study', { id: SLUG, section: 'evidence' }, env)).result;
  assert.ok(evSection.structuredContent.judge.rejudge.headline_check.length);
});
