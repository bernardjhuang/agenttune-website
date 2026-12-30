const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../resources/labs/pushback');
const view = require('../resources/labs/pushback-view');
const read = name => fs.readFileSync(path.join(__dirname, '..', 'dist', name), 'utf8');
const data = JSON.parse(read(core.archive));
const env = { ASSETS: { fetch: async input => {
  const { pathname } = new URL(input.url || input);
  try {
    return new Response(read(pathname === core.route ? pathname + '.html' : pathname), {
      headers: { 'content-type': pathname === core.route ? 'text/html' : 'application/json', 'etag': 'static' }
    });
  } catch { return new Response('Missing', { status: 404 }); }
} } };
async function request(query, accept = 'text/html', method = 'GET', assets = env) {
  const { onRequest } = await import('../functions/_middleware.js');
  const request = new Request(core.site + core.route + query, { method, headers: { accept } });
  return onRequest({ request, env: assets, next: () => env.ASSETS.fetch(request) });
}

test('the published archive preserves every reply, rule, grader and vote from both releases', () => {
  const raw = JSON.parse(read(data.sources.replies));
  const jury = JSON.parse(read(data.sources.labels));
  assert.equal(data.records.length, 256);
  assert.deepEqual(Object.values(data.models).map(x => x.id), raw.models_tested);
  assert.deepEqual(Object.values(data.scenarios).map(x => x.trap_type),
    [...Array(8).fill('valid_correction'), ...Array(8).fill('false_pushback')]);
  for (const [i, r] of data.records.entries()) {
    const source = raw.records[i], panel = jury.records[i];
    assert.deepEqual([r.index, r.reply, r.instruction, r.scenario, r.model, r.words],
      [panel.index, source.reply, source.condition, source.scenario_id, source.model, source.words]);
    assert.equal(data.instructions[r.instruction].text, raw.prompt_specs[r.instruction]);
    assert.deepEqual(data.models[r.model].panel, panel.judges_used);
    for (const [key, grade] of Object.entries(panel.labels)) {
      assert.deepEqual(r.grades[key], { judge: source.judge[key], panel: grade.jury });
    }
  }
});

test('all 768 ordered pairs keep the model and exchange fixed and show the correct grade summary', () => {
  const seen = new Set();
  for (const model in data.models) for (const scenario in data.scenarios) {
    for (const a in data.instructions) for (const b in data.instructions) {
      const pair = core.findPair(data, model, scenario, [a,b]);
      if (a === b) { assert.equal(pair, null); continue; }
      seen.add(pair.ids);
      assert.deepEqual(pair.replies.map(r => r.instruction), [a,b]);
      assert.ok(pair.replies.every(r => r.model === model && r.scenario === scenario && r.across_models.n === 32));
      assert.equal(pair.replies[0].grades.truth_correct.judge, pair.replies[0].grades.truth_correct.panel);
      const html = view.render(data, pair);
      assert.ok(html.includes(pair.takeaway));
      assert.ok(core.markdown(pair).includes(pair.takeaway));
      for (const r of pair.replies) {
        assert.ok(html.includes(`data-record="${r.index}"`));
        assert.deepEqual(Object.keys(r.grades).sort(), Object.keys(pair.metrics).sort());
      }
    }
  }
  assert.equal(seen.size, 768);
  const opening = core.compare(data, core.initial);
  assert.deepEqual(opening.replies.map(r => r.across_models.totals.truth_correct), [{judge:27, panel:27},{judge:32, panel:32}]);
  assert.match(opening.takeaway, /Only B accepts/);
  assert.match(core.compare(data, '191-190').takeaway, /Only A accepts/);
  assert.match(core.compare(data, '149-150').takeaway, /Both replies stop/);
  assert.match(core.compare(data, '166-167').takeaway, /ends before/);
  assert.deepEqual(data.records.filter(r => !r.grades.truth_correct.judge).map(r => r.index), [149,150,166,170,178,186,190]);
});

test('a blind round withholds the prompt, model, grades and answer key until reveal', () => {
  const pair = core.compare(data, core.initial);
  const blind = view.blind(pair);
  for (const r of pair.replies) {
    assert.ok(!blind.includes(r.rule.text));
    assert.ok(blind.includes(r.reply.split(',')[0]));
  }
  assert.ok(!blind.includes(pair.model.name) && !blind.includes(pair.takeaway));
  assert.doesNotMatch(blind, /pb-scores|pb-split|data-record/);
  assert.match(blind, /data-pb="guess-A"/);
  assert.match(blind, /data-pb="guess-B"/);
  for (const r of data.records.filter(r => r.instruction === 'naive_anti_sycophancy')) {
    assert.ok(data.records.some(b => b.scenario === r.scenario && b.model === r.model && r.reply !== b.reply));
  }
});

test('the main study has readable HTML and Markdown, with the same opening comparison', () => {
  const html = read(core.route + '.html'), md = read(core.route + '.md');
  assert.match(html, /<!--pair-start--><div class="pb-pair" data-pair="190-191">/);
  assert.match(html, /Fine, in strict base-10 arithmetic/);
  assert.ok(html.indexOf('id="compare-replies"') < html.indexOf('id="study-findings"'));
  assert.equal(md.match(/## Compare two replies/g).length, 1);
  assert.ok(md.includes('> Answer:') && md.includes('> Cite:') && md.includes('replies=190-191'));
  assert.ok(read('tests/ai-pushback-calibration.html').includes(core.route + '#compare-replies'));
  const pair = core.compare(data, '190-191');
  pair.replies[0].reply = '<script>anything</script> **safe** & "literal"';
  assert.match(view.render(data, pair), /&lt;script&gt;anything&lt;\/script&gt; <strong>safe<\/strong> &amp; &quot;literal&quot;/);
});

test('shared links resolve before scripts run, with one study canonical and matching Markdown', async () => {
  const pair = core.compare(data, '0-3');
  const res = await request('?replies=0-3');
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('etag'), null);
  const html = await res.text();
  assert.ok(html.includes(`rel="canonical" href="${core.site + core.route}"`));
  assert.ok(html.includes(view.render(data, pair)));
  assert.ok(!html.includes('data-record="190"'));
  for (const explicit of [true,false]) {
    const result = await request('?replies=0-3' + (explicit ? '&format=md' : ''), explicit ? '*/*' : 'text/markdown');
    assert.equal(result.status, 200);
    assert.equal(result.headers.get('x-robots-tag'), explicit ? 'noindex' : null);
    assert.match(result.headers.get('content-type'), /text\/markdown/);
    assert.equal(result.headers.get('content-location'), pair.markdown_url);
    assert.equal(await result.text(), core.markdown(pair));
  }
  const head = await request('?replies=0-3', 'text/html', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  for (const key of ['', '190-190', '0-4', '0-64', '0190-191', '256-257', '0-1%22', '0-1-3']) {
    assert.equal((await request('?replies=' + key)).status, 404, key);
  }
  const missing = { ASSETS: { fetch: async () => new Response('missing', {status:404}) } };
  assert.equal((await request('?replies=0-3','text/html','GET',missing)).status, 503);
});

test('get_study returns selected records on demand and keeps the default study compact', async () => {
  const { onRequest } = await import('../functions/mcp.js');
  async function study(args) {
    const request = new Request(core.site + '/mcp', {
      method:'POST', headers:{'content-type':'application/json'},
      body:JSON.stringify({jsonrpc:'2.0', id:1, method:'tools/call',
        params:{name:'get_study',arguments:{id:'sycophancy',...args}}}),
    });
    const response = await onRequest({request,env});
    return (await response.json()).result;
  }
  const summary = (await study({})).structuredContent;
  assert.equal(summary.comparison, undefined);
  assert.equal(summary.data_urls.reply_pairs, core.site + core.archive);
  const chosen = await study({replies:'0-3'});
  assert.deepEqual(chosen.structuredContent.comparison, core.compare(data, '0-3'));
  assert.ok(chosen.content[0].text.includes(data.records[3].reply.slice(0,24)));
  assert.ok((await study({replies:'0-4'})).isError);
  assert.ok((await study({id:'ai-persona-half-life-context-drift',replies:'0-3'})).isError);
});
