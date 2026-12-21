// MCP numbers and citations match the pages; the agent files say how a missing file answers (re-check wave 6).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const modulePromise = import(pathToFileURL(path.join(root, 'functions/mcp.js')).href);
const render = require('../tools/evidence-render.js');
const headlineLib = require('../resources/tools/headline-text.js');

// functions/ cannot import tools/, so mcp.js carries its own copy of the rounding helpers; run that copy as it is written.
const mcpSrc = read('functions/mcp.js');
const copy = mcpSrc.slice(mcpSrc.indexOf('function fixedHalfEven'), mcpSrc.indexOf('const pctFixed') + mcpSrc.slice(mcpSrc.indexOf('const pctFixed')).indexOf(';') + 1);
const mcp = new Function(`${copy}; return { fixedHalfEven, pctFixed };`)();

const TIES = [0.0625, 0.8125, 1.125, 2.275, 4.975, 0.225, -0.456522, 0.019483, 0.165, 0.625, -45.65, 0.5, 0, -0.00001];
test('MCP rounding is the same function as the pages on exact ties and random values', () => {
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const values = [...TIES, ...Array.from({ length: 4000 }, () => (rnd() - 0.5) * 10 ** Math.floor(rnd() * 5)), ...Array.from({ length: 2000 }, () => Math.round(rnd() * 10000) / 10000)];
  for (const v of values) {
    for (const dp of [0, 1, 2, 3]) {
      assert.equal(mcp.fixedHalfEven(v, dp), render.fixedHalfEven(v, dp), `fixedHalfEven(${v}, ${dp})`);
      assert.equal(mcp.pctFixed(v, dp), render.pctFixed(v, dp), `pctFixed(${v}, ${dp})`);
      assert.equal(headlineLib.fixedHalfEven(v, dp), render.fixedHalfEven(v, dp), `headline-text fixedHalfEven(${v}, ${dp})`);
    }
  }
  assert.equal(mcp.pctFixed(0.0625, 1), '6.2'); assert.equal(mcp.pctFixed(0.8125, 1), '81.2');
  assert.equal(mcp.fixedHalfEven(1.125, 2), '1.12'); assert.equal(mcp.fixedHalfEven(-45.65, 1), '-45.6');
  assert.equal(mcp.pctFixed(0.02275, 1), '2.3'); // 2.275 -> 2.3 at one place is not a tie: the next digit is 5 after 2.27
  assert.equal(mcp.pctFixed(0.00019483, 2), '0.02');
});

const base = fs.existsSync(path.join(root, 'dist/research/data/studies.json')) ? path.join(root, 'dist') : root;
const env = { ASSETS: { fetch: async (url) => {
  const file = path.join(base, new URL(url).pathname);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return new Response('missing', { status: 404 });
  return new Response(fs.readFileSync(file));
} } };
async function tool(name, args) {
  const { onRequest } = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }) });
  return (await (await onRequest({ request, env })).json()).result;
}
const studies = JSON.parse(fs.readFileSync(path.join(base, 'research/data/studies.json'), 'utf8')).studies;

test('get_study and list_studies show second_jury on the four headlines that have one', async () => {
  const withSj = studies.filter((s) => s.headlines.some((h) => h.second_jury));
  assert.equal(withSj.length, 4);
  for (const s of withSj) {
    const prim = s.headlines.find((h) => h.second_jury);
    const r = await tool('get_study', { id: s.id });
    const d = r.structuredContent;
    assert.deepEqual(d.headlines.find((h) => h.id === prim.id).second_jury, prim.second_jury, s.id);
    assert.match(r.content[0].text, /Headlines?[^\n]*:\n(?:- [^\n]*\n)*- [^\n]*second jury(?:, [^:\n]*)?: (?:original \S+( points)?, jury \S+( points)?, same conclusion|not needed, this headline is graded by code)/, s.id);
    const list = (await tool('list_studies', { topic: s.id.replace(/-/g, ' ') })).structuredContent.studies.find((x) => x.id === s.id);
    assert.match(list.headline, /second jury(?:, [^:]*)?: (?:original|not needed)/, s.id);
    assert.deepEqual(list.headline_ci.second_jury, prim.second_jury, s.id);
  }
  // Ties are decided on the exact value: -0.456522 is -45.7, +0.166667 is +16.7, 0.116667 is +11.7.
  const auto = await tool('get_study', { id: 'ai-agent-autonomy-over-asking-vs-reasoning-effort' });
  assert.match(auto.content[0].text, /second jury, on the 23 replies both graded: original -45\.7 points, jury -50\.0 points, same conclusion/);
});

test('the politics study leads with the lean (9 of 9) and carries n_note everywhere a headline is printed', async () => {
  const id = 'ai-models-political-economic-views';
  const r = await tool('get_study', { id });
  assert.match(r.content[0].text, /Evidence: n = 7667[^\n]*\nHeadlines \(\d\):\n- [^\n]*: 9 of 9 \(100%, 95% CI 70\.1% to 100%\)[^\n]*17 models \(9 with a lean\)/);
  assert.equal(r.structuredContent.headlines[0].id, 'models-lean-democratic');
  assert.equal(r.structuredContent.headlines[0].n_note, '17 models (9 with a lean)');
  const all = await tool('get_study', { id, section: 'all' });
  assert.equal(all.structuredContent.headlines[0].id, 'models-lean-democratic');
  assert.match(all.content[0].text, /Headlines \(\d+, all\):\n- Models with a lean[^\n]*17 models \(9 with a lean\)/);
  const row = (await tool('list_studies', { topic: 'political economic views' })).structuredContent.studies.find((x) => x.id === id);
  assert.match(row.headline, /17 models \(9 with a lean\)$/);
  assert.equal(row.headline_ci.n_note, '17 models (9 with a lean)');
});

test('one APA 7 citation with the full date and version on the page, in the evidence file, the catalog and the MCP server', async () => {
  const cat = JSON.parse(fs.readFileSync(path.join(base, 'resources/catalog.json'), 'utf8')).resources;
  for (const s of studies) {
    const ev = JSON.parse(fs.readFileSync(path.join(base, `research/data/evidence/${s.id}.json`), 'utf8'));
    const rev = ev.revisions.find((x) => x.version === ev.version);
    const [y, m, d] = rev.date.split('-').map(Number);
    const month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1];
    const head = `Huang, B. (${y}, ${month} ${d}). `;
    const tail = ` (Version ${ev.version}) [Technical report]. AgentTune. https://agent-tune.com/research/${s.id}`;
    const apa = ev.cite.apa;
    assert.ok(apa.startsWith(head) && apa.endsWith(tail), `${s.id}: ${apa}`);
    assert.doesNotMatch(apa, /[?!]\.|\.\.|\. \(Version/, s.id);
    const mcp = (await tool('get_study', { id: s.id, section: 'cite' })).structuredContent;
    assert.equal(mcp.cite.apa, apa, s.id);
    assert.match(mcp.cite.bibtex, new RegExp(`year\\s+= \\{${y}\\},\\s+month\\s+= \\{${month.slice(0, 3).toLowerCase()}\\},\\s+day\\s+= \\{${d}\\},\\s+version\\s+= \\{${ev.version.replace('.', '\\.')}\\}`), s.id);
    assert.match(ev.cite.bibtex, new RegExp(`year = \\{${y}\\},\\s+month = \\{${month.slice(0, 3).toLowerCase()}\\},\\s+day = \\{${d}\\}`), s.id);
    assert.deepEqual(ev.cite.csl_json.issued['date-parts'], [[y, m, d]], s.id);
    const page = fs.readFileSync(path.join(base, `research/${s.id}.md`), 'utf8');
    assert.ok(page.includes(apa), `${s.id}: the page cite box prints the same APA text`);
    const row = cat.find((r) => r.id === s.id);
    assert.equal(row.cite, apa, `${s.id}: the catalog cite`);
    assert.equal((await tool('get_resource', { id: s.id })).structuredContent.cite, apa, s.id);
  }
});

test('the agent files say a missing .md or .json file returns 404, a short plain body or the HTML not-found page, and to check the status', () => {
  for (const f of ['SKILL.md', 'agents.md', 'llms.txt', 'llms-full.txt']) {
    assert.match(read(f), /missing \.md or \.json file returns HTTP status 404, so check the status code, not the body\./i, f);
    assert.match(read(f), /exceptions return the site(?:'|’)s HTML not-found page, also with status 404/i, f);
    assert.match(read(f), /\/research\/data\/studies\.json/, f);
  }
  assert.match(read('SKILL.md'), /`list_studies`/);
});

test('the autonomy highlight in the agent files uses the tie-correct wit gain', () => {
  for (const f of ['llms.txt', 'llms-full.txt']) assert.doesNotMatch(read(f), /wit gain \(\+1\.13\)/, f);
  assert.match(read('llms-full.txt'), /wit gain \(\+1\.12\)/);
});
