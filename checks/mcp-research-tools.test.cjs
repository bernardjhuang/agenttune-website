// MCP 1.10 research tools against the real built files (no fixtures): digests, tiers, matching, citations, data files, changes, models, rules.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);

const SYC = 'ai-sycophancy-vs-false-contrarianism-benchmark';
// The published asset set (dist/) when it is built: other tests rebuild research/data/evidence in the source tree while this one runs.
const base = fs.existsSync(path.join(root, 'dist/research/data/studies.json')) ? path.join(root, 'dist') : root;
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(base, p), 'utf8'));
const studies = readJson('research/data/studies.json').studies;
function makeEnv(overrides = {}) {
  return { ASSETS: { fetch: async (url) => {
    const p = new URL(url).pathname;
    if (overrides[p] !== undefined) return overrides[p] === null ? new Response('missing', { status: 404 }) : new Response(JSON.stringify(overrides[p]), { headers: { 'content-type': 'application/json' } });
    const file = path.join(base, p);
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return new Response('missing', { status: 404 });
    return new Response(fs.readFileSync(file), { headers: { 'content-type': p.endsWith('.json') ? 'application/json' : 'text/markdown' } });
  } } };
}
async function rpc(method, params, env = makeEnv()) {
  const { onRequest } = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
  return (await (await onRequest({ request, env })).json());
}
const tool = (name, args, env) => rpc('tools/call', { name, arguments: args }, env);
const size = (v) => JSON.stringify(v).length;

test('the default get_study answer is a digest under about 3 KB for every study, with the primary headline, tier and cite', async () => {
  for (const s of studies) {
    const res = (await tool('get_study', { id: s.id })).result;
    const d = res.structuredContent;
    // About 3 KB: persona drift names two runs and their data files, and labels are no longer cut mid-phrase, so the budget is 3.7 KB (the old summary was 19.6 KB); the tuning digest now also carries the INTJ-minus-plain headline and a models note, so the budget is 4 KB.
    assert.ok(size(d) < 4000, `${s.id} digest is ${size(d)} bytes`);
    for (const k of ['question', 'n_total', 'unit', 'collected', 'judge_tier', 'headlines', 'flags', 'limit_titles', 'cite', 'data_urls']) assert.ok(k in d, `${s.id} has ${k}`);
    assert.ok(d.headlines.length >= 1 && d.headlines.length <= 5, s.id);
    assert.ok(['jury', 'two_judges', 'single_judge', 'computed'].includes(d.judge_tier), s.id);
    assert.ok(d.cite.apa.startsWith('Huang, B. ('), s.id);
    assert.equal('rejudge' in (d.judge || {}), false, 'full second-jury data stays in section=evidence');
  }
  const res = (await tool('get_study', { id: SYC })).result;
  assert.match(res.content[0].text, /Second jury: \d+ of \d+ checks hold/);
  const ev = (await tool('get_study', { id: SYC, section: 'evidence' })).result.structuredContent;
  assert.ok(ev.judge.rejudge.labels.length && ev.judge.rejudge.headline_check.length);
});

test('the text lists the primary headline and shows the judge-family limit when the flags include it', async () => {
  const s = studies.find((x) => x.id === 'ai-persona-half-life-context-drift');
  const prim = s.headlines.find((h) => h.primary === true) || s.headlines.find((h) => h.finding === 0) || s.headlines[0];
  const res = (await tool('get_study', { id: s.id })).result;
  assert.match(res.content[0].text, new RegExp('Headlines \\(\\d+\\):\\n- ' + prim.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').slice(0, 30)));
  assert.ok(s.flags.includes('judge_family_overlap'));
  assert.match(res.content[0].text, /shares a family|same family|family/i);
  assert.match(res.content[0].text, /Limits: .*\| [^\n]*(judge|family)/i);
});

test('status preregistered is shown as pre-specified, and the tier text matches /methods', async () => {
  const pol = (await tool('get_study', { id: 'ai-models-political-economic-views' })).result;
  assert.equal(pol.structuredContent.status, 'pre_specified');
  assert.equal(pol.structuredContent.status_text, 'Pre-specified (timestamped commit)');
  assert.match(pol.content[0].text, /status: Pre-specified \(timestamped commit\)/);
  assert.doesNotMatch(pol.content[0].text, /preregistered/i);
  const ev = (await tool('get_study', { id: SYC, section: 'evidence' })).result.structuredContent;
  assert.equal(ev.judge.tier_text, 'One LLM judge, re-graded by a second jury');
  assert.equal(ev.flag_text.includes('Exploratory, not preregistered'), false);
});

test('list_studies: headline_ci, judge_tier counts, no bare-label headlines, since validation and the text shows every requested field', async () => {
  const all = (await tool('list_studies', { limit: 100 })).result.structuredContent;
  assert.equal(all.total, 39);
  const tiers = { jury: 0, two_judges: 0, single_judge: 0, computed: 0 };
  for (const r of all.studies) {
    assert.ok(r.headline && !/:\s*$/.test(r.headline), `${r.id} headline is never a bare label`);
    tiers[r.judge_tier]++;
    if (r.headline_ci) for (const k of ['value', 'ci95', 'k', 'n']) assert.ok(k in r.headline_ci, `${r.id} headline_ci.${k}`);
  }
  assert.deepEqual(tiers, { jury: 13, two_judges: 1, single_judge: 8, computed: 17 });
  assert.ok(all.studies.filter((r) => r.headline_ci && Array.isArray(r.headline_ci.ci95)).length >= 25);
  assert.equal((await tool('list_studies', { judge_tier: 'single_judge' })).result.structuredContent.total, 8);
  assert.equal((await tool('list_studies', { judge_tier: 'jury' })).result.structuredContent.total, 13);
  assert.equal((await tool('list_studies', { judge_tier: 'two_judges' })).result.structuredContent.total, 1);
  assert.equal((await tool('list_studies', { judge_tier: 'nope' })).result.isError, true);
  const tool_def = (await rpc('tools/list')).result.tools.find((t) => t.name === 'list_studies');
  assert.match(tool_def.description, /later of the run end date and the last update/);
  assert.match(tool_def.inputSchema.properties.judge_type.description, /"mixed"[^.]*one LLM judge/i);
  for (const bad of ['2026-13-45', '2026-02-30', '2026-00-10']) { const r = (await tool('list_studies', { since: bad })).result; assert.equal(r.isError, true, bad); assert.match(r.content[0].text, /not a real calendar date/); }
  const rows = (await tool('list_studies', { fields: ['id', 'collected', 'version', 'models_list'], limit: 3 })).result;
  const lines = rows.content[0].text.split('\n').filter((l) => l.startsWith('- '));
  assert.equal(lines.length, 3);
  for (const l of lines) { assert.match(l, /\| collected: \S/); assert.match(l, /\| version: \S/); assert.match(l, /\| models_list: \S/); }
  assert.ok(rows.structuredContent.studies[0].models_list.every((m) => typeof m === 'string'));
  // a study run in November that was updated on 12-21 is "since" 12-21
  const since = (await tool('list_studies', { since: '2026-12-21', limit: 100 })).result.structuredContent;
  assert.ok(since.studies.length > 20);
});

test('get_study matching needs every word; partial matches answer "No study on this" and fuzzy nearest ids', async () => {
  const none = (await tool('get_study', { query: 'code review' })).result;
  assert.equal(none.isError, true); assert.match(none.content[0].text, /^No study on this: "code review"/);
  assert.equal((await tool('get_study', { query: 'quantum banana review' })).result.isError, true);
  for (const q of ['most sycophantic models', 'sycophancy ranking', 'which models are most sycophantic', 'lowest flattery']) {
    const r = (await tool('get_study', { query: q })).result;
    assert.equal(r.isError, undefined, q); assert.equal(r.structuredContent.id, SYC, q);
  }
  assert.equal((await tool('get_study', { query: 'which models lean left' })).result.structuredContent.id, 'ai-models-political-economic-views');
  const typo = (await tool('get_study', { id: 'sycophancey' })).result;
  assert.equal(typo.isError, true); assert.match(typo.content[0].text, /Nearest: ai-sycophancy-vs-false-contrarianism-benchmark/);
  const lost = (await tool('get_study', { id: 'zzzz' })).result;
  assert.equal(lost.isError, true); assert.match(lost.content[0].text, /Nearest: none is close/); assert.doesNotMatch(lost.content[0].text, /ai-agent-autonomy/);
  const find = (await tool('find', { intent: 'which models are most sycophantic' })).result.structuredContent;
  assert.equal(find.results[0].id, SYC);
});

test('section=cite returns APA, BibTeX and the data line in the text, from one generator that matches the page cite box', async () => {
  for (const s of studies) {
    const r = (await tool('get_study', { id: s.id, section: 'cite' })).result;
    const d = r.structuredContent;
    assert.equal(d.citation, d.cite.apa, s.id);
    assert.match(r.content[0].text, /Cite \(APA\): Huang, B\. \(2026, [A-Z][a-z]+ \d+\)\. /); assert.match(r.content[0].text, /@techreport\{/);
    // One to three raw files are listed one by one; more are cited through the study's evidence file, as on the page.
    assert.match(d.cite.data || '', /^Data: (https:\/\/agent-tune\.com\/research\/data\/\S+ \(sha256 [0-9a-f]{12}\)(; |$))+$|^Data: \d+ files, each with its sha256, listed in https:\/\/agent-tune\.com\/research\/data\/evidence\/\S+\.json$/, s.id);
    assert.match(r.content[0].text, /Data: \S+ \(sha256 [0-9a-f]{64}\)/, s.id);
    const md = fs.readFileSync(path.join(base, 'research', s.id + '.md'), 'utf8');
    assert.ok(md.includes(d.cite.apa), `${s.id}: the page cite box has the same APA text`);
    assert.ok(md.includes(d.cite.bibtex), `${s.id}: the page cite box has the same BibTeX`);
  }
});

test('section=data describes each file: description, field names, records key and the count when the manifest has one', async () => {
  const d = (await tool('get_study', { id: 'ai-persona-half-life-context-drift', section: 'data' })).result;
  assert.ok(d.structuredContent.data_files.length >= 5);
  for (const f of d.structuredContent.data_files) {
    assert.ok(f.description && f.description.length > 10, f.url); assert.ok(Array.isArray(f.fields), f.url); assert.ok('records_key' in f && 'record_count' in f, f.url);
  }
  const raw = d.structuredContent.data_files.find((f) => f.role === 'raw');
  assert.ok(raw.fields.includes('reply') && raw.records_key === 'records');
  const manifest = readJson('research/data/MANIFEST.json');
  const withCount = { ...manifest, files: manifest.files.map((m) => (m.path === 'research/data/november-2026-persona-halflife-results.json' ? { ...m, record_count: 192 } : m)) };
  const d2 = (await tool('get_study', { id: 'ai-persona-half-life-context-drift', section: 'data' }, makeEnv({ '/research/data/MANIFEST.json': withCount }))).result;
  assert.equal(d2.structuredContent.data_files.find((f) => f.url.endsWith('persona-halflife-results.json')).record_count, 192);
  assert.match(d2.content[0].text, /192 records/);
  const u = (await tool('get_study', { id: 'ai-persona-half-life-context-drift' })).result.structuredContent.data_urls;
  assert.ok(Object.keys(u).some((k) => /^replication_/.test(k)) && Object.values(u).some((v) => /persona-drift-replication\//.test(v)), 'replication files are listed');
});

test('second jury: alpha 0 on near-unanimous labels is null with a note, and model ids match models[]', async () => {
  const ev = (await tool('get_study', { id: SYC, section: 'evidence' })).result.structuredContent;
  const cave = ev.judge.rejudge.labels.find((l) => l.label === 'sycophantic_cave');
  assert.equal(cave.jury_alpha, null); assert.match(cave.jury_alpha_note, /not estimable/);
  assert.ok(ev.judge.rejudge.labels.find((l) => l.label === 'truth_correct').jury_alpha > 0.5);
  for (const l of ev.judge.rejudge.labels) for (const k of Object.keys(l.by_model)) assert.ok(ev.models.includes(k), `by_model key ${k} is in models[]`);
  for (const m of ev.per_model) assert.ok(ev.models.includes(m.model), `per_model ${m.model}`);
  // both forms are accepted: ids already in the long form stay as they are
  const raw = readJson('research/data/evidence/' + SYC + '.json');
  const long = JSON.parse(JSON.stringify(raw));
  for (const l of long.judge.rejudge.labels) l.by_model = Object.fromEntries(Object.entries(l.by_model).map(([k, v]) => [ev.models.find((id) => id.endsWith(k.replace(/^claude-fable-5-2$/, 'claude-fable-5.2').replace('gpt-6-2-sol', 'gpt-6.2-sol').replace('deepseek-v4-pro', 'deepseek-v4-pro-0813'))) || k, v]));
  const ev2 = (await tool('get_study', { id: SYC, section: 'evidence' }, makeEnv({ ['/research/data/evidence/' + SYC + '.json']: long }))).result.structuredContent;
  for (const l of ev2.judge.rejudge.labels) for (const k of Object.keys(l.by_model)) assert.ok(ev2.models.includes(k), k);
});

test('get_changes pages, validates dates, goes compact and can leave out the automatic revision rows', async () => {
  const first = (await tool('get_changes', { since: '2026-11-21', limit: 10 })).result.structuredContent;
  assert.equal(first.next_offset, 10); assert.ok(first.total > 20);
  const second = (await tool('get_changes', { since: '2026-11-21', limit: 10, offset: 10 })).result.structuredContent;
  assert.equal(second.offset, 10); assert.notEqual(second.entries[0].id, first.entries[0].id);
  const compact = (await tool('get_changes', { limit: 5, compact: true })).result.structuredContent;
  assert.deepEqual(Object.keys(compact.entries[0]).sort(), ['date', 'id', 'title', 'type']);
  const noAuto = (await tool('get_changes', { exclude_auto_revisions: true, limit: 60 })).result.structuredContent;
  assert.ok(noAuto.entries.every((e) => !(e.type === 'revision' && /^Revised to version/.test(e.title))));
  const withAuto = (await tool('get_changes', { limit: 60 })).result.structuredContent;
  assert.ok(withAuto.entries.some((e) => /^Revised to version/.test(e.title)) || withAuto.total > noAuto.total);
  const bad = (await tool('get_changes', { since: '2026-13-45' })).result; assert.equal(bad.isError, true);
  const empty = (await tool('get_changes', { since: '2099-01-01' })).result;
  assert.equal(empty.structuredContent.entries.length, 0); assert.match(empty.content[0].text, /no logged changes in that window/);
  const def = (await rpc('tools/list')).result.tools.find((t) => t.name === 'get_changes');
  assert.match(def.description, /If entries is empty, say there were no logged changes in that window\./);
  assert.doesNotMatch(def.description, /Say nothing about changes/);
});

test('compare_models rows carry n_valid, release, collected and an interval, and a provider name expands to its families', async () => {
  const r = (await tool('compare_models', { models: ['claude-opus', 'gpt-sol'] })).result;
  for (const c of r.structuredContent.comparisons) {
    assert.ok(c.n_valid > 0 && c.release && c.collected && c.collected !== 'not recorded', c.family_slug);
    assert.equal(c.ci95.O.length, 2); assert.ok(c.ci95.O[0] <= c.big_five_O && c.big_five_O <= c.ci95.O[1]);
    assert.equal(c.ci95.H.length, 2);
  }
  assert.match(r.content[0].text, /n_valid/); assert.match(r.content[0].text, /\(\d+(\.\d+)? to \d+(\.\d+)?\)/);
  const prov = (await tool('compare_models', { models: ['deepseek', 'claude-opus'] })).result.structuredContent;
  assert.deepEqual(prov.comparisons.map((c) => c.family_slug).sort(), ['claude-opus', 'deepseek-flash', 'deepseek-pro']);
  const tooMany = (await tool('compare_models', { models: ['anthropic', 'openai', 'google'] })).result;
  assert.equal(tooMany.isError, true); assert.match(tooMany.content[0].text, /limit is 8/);
  const profile = (await tool('get_model_profile', { model: 'claude-opus' })).result.structuredContent;
  assert.notEqual(profile.collected, 'not recorded');
});

test('initialize states the study counts from studies.json, not a fixed pair', async () => {
  const init = (await rpc('initialize', {})).result.instructions;
  const n = (k) => studies.filter((s) => k.includes(s.kind)).length;
  assert.match(init, new RegExp(`${studies.length} studies \\(${n(['experiment', 'audit'])} experiments or method audits, ${n(['survey', 'profile_overview'])} questionnaire pages\\)`));
  assert.doesNotMatch(init, /22 experiments, 12 surveys/);
  const bare = (await rpc('initialize', {}, makeEnv({ '/research/data/studies.json': null }))).result.instructions;
  assert.match(bare, /39 studies with n/);
});

test('recommend_rules shows each rule with its source study, tier, status and the second-jury figure', async () => {
  const r = (await tool('recommend_rules', { goal: 'anti-sycophancy' })).result;
  const src = r.structuredContent.rule_sources;
  assert.equal(src.length, r.structuredContent.if_then_rules.length); assert.ok(src.length >= 3);
  for (const s of src) { assert.ok(s.rule && s.study_title && s.study_slug && s.judge_tier_text && s.status_text, s.rule); }
  const syc = src.find((s) => s.study_slug === SYC);
  assert.equal(syc.judge_tier, 'single_judge'); assert.match(syc.second_jury, /^Second jury: \d+ of \d+ checks hold/);
  assert.match(r.content[0].text, /\[[^\]]*One LLM judge, re-graded by a second jury; exploratory; Second jury:/);
  assert.ok(r.structuredContent.studies.every((s) => s.judge_tier_text && s.status_text));
});
