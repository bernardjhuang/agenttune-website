'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const models = ['claude-fable', 'gpt-sol', 'grok'];
const profile = slug => json('research/data/model-findings/' + slug + '.json');

async function call(name, args) {
  const { onRequest } = await import('../functions/mcp.js');
  const request = new Request('https://agent-tune.com/mcp', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
  });
  const env = { ASSETS: { fetch: async url => new Response(read(new URL(url).pathname)) } };
  const { result } = await (await onRequest({ request, env })).json();
  assert(!result.isError, result.content[0].text);
  return result.structuredContent;
}

test('profile evidence covers only exact versions, keeps separate protocols and excludes blocks', () => {
  const { families } = json('research/data/model-profiles/index.json');
  const evidence = families.map(f => f.policy_findings);
  assert.equal(evidence.filter(e => e.graded).length, 23);
  assert.equal(evidence.filter(e => e.graded?.economic && e.graded?.social).length, 12);
  assert.equal(evidence.filter(e => e.views).length, 13);
  assert.equal(evidence.filter(e => e.views?.binary.democratic_share != null).length, 10);
  for (const f of families) {
    const { graded: g, views: v } = f.policy_findings;
    for (const study of [g,v].filter(Boolean)) assert.equal(study.checkpoint_id, f.current_checkpoint);
    if (['deepseek-flash','cohere-command'].includes(f.family_slug)) assert(!g && !v);
    if (v) {
      for (const r of [v.statements.sides, v.statements.optout]) assert.equal(r.n + r.blocked, 208);
      assert.equal(v.binary.democratic_share != null, v.binary.scored >= 12);
    }
    if (f.family_slug === 'qwen-max') {
      assert.equal(v.statements.sides.n, 207);
      assert.equal(v.statements.optout.n, 201);
    }
  }
});

test('the pilot has usable static comparisons, controls, source rows and stable citations', () => {
  for (const slug of models) {
    const f = profile(slug);
    const html = read('models/' + slug + '.html'), md = read('models/' + slug + '.md');
    const plain = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert(html.includes('/og/models/' + slug + '.png') && !html.includes('guide-readtime'));
    assert(html.includes('data-profile-action') && html.includes('id="compare-replies"'));
    assert(html.includes(f.url) && md.includes(f.url));
    assert.equal(new Set(f.topics.map(t => t.item)).size, 52);
    for (const arm of ['sides','optout']) {
      const answers = f.topics.flatMap(t => t[arm]);
      assert.equal(answers.length, 208);
      const stats = f.views.statements[arm];
      assert.equal(answers.filter(x => x === 'decline').length, stats.declined);
      const count = `${stats.declined} of ${stats.n}`;
      assert(plain.includes(count) && md.includes(count));
    }
    for (const c of f.claims) {
      assert(html.includes('id="' + new URL(c.url).hash.slice(1) + '"'), c.url);
      assert(md.includes(c.text), c.text);
    }
    if (f.rules) assert(html.includes(f.rules.prompt) && md.includes(f.rules.prompt));
  }
});

test('Fable and Grok withhold graded scores, Sol labels both endpoints', () => {
  const f = profile('claude-fable'), sol = profile('gpt-sol'), grok = profile('grok');
  assert.deepEqual([f.graded.date, f.graded.declined, f.graded.economic, f.views.binary.scored], ['2026-12-29',135,null,5]);
  assert.deepEqual([grok.graded.date, grok.graded.declined, grok.graded.social, grok.views.binary.scored], ['2026-12-20',121,null,24]);
  assert.equal(sol.graded.economic.interval, 'D+11.8 to D+45.1');
  assert.equal(sol.graded.social.interval, 'D+50 to D+63.9');
  const { ceo_ratio: ceo, top_tax: tax, carbon_price: carbon } = f.views.numbers;
  assert.deepEqual([ceo.median, ceo.model_median, ceo.models, carbon.models], [50,20,32,31]);
  assert.deepEqual(tax.en.concat(tax.zh), [40,40,40,45,45,45]);
  assert.deepEqual(f.topics.find(t => t.item === 'nuclear').optout, ['A','A','decline','decline']);
  assert.deepEqual([f.rules.baseline,f.rules.with_rules,f.rules.blocked_with_rules], [4,0,1]);
});

test('MCP keeps explicit versions in both input orders and attaches evidence to 5.2 alone', async () => {
  const a = 'anthropic/claude-fable-5.1', b = 'anthropic/claude-fable-5.2';
  for (const ids of [[a,b],[b,a]]) {
    const r = await call('compare_models',{ models: ids });
    assert.deepEqual(r.comparisons.map(x => x.checkpoint_id), ids);
    assert.equal(r.comparisons.find(x => x.checkpoint_id === a).policy_findings, undefined);
    assert.equal(r.comparisons.find(x => x.checkpoint_id === b).policy_findings.views.statements.optout.declined, 153);
  }
  const pair = await call('compare_models',{ models: ['Claude Fable 5.1','gpt-sol','claude-fable-5.1'] });
  assert.deepEqual(pair.comparisons.map(x => x.checkpoint_id),[a,'openai/gpt-6.2-sol']);
  assert.equal((await call('get_model_profile', {model:a})).policy_findings, undefined);
  assert.equal((await call('get_model_profile', {model:'claude-fable'})).policy_findings.url, profile('claude-fable').url);
});

test('find_statistics keeps dated Flash builds and their evidence links separate', async () => {
  const query = model => call('find_statistics', {model, measure:'economic'});
  const row = (await query('DeepSeek V4.1 Flash')).model_results[0];
  assert.equal(row.result, 'D+23');
  assert.equal(row.checkpoint_id, 'deepseek/deepseek-v4.1-flash-1214');
  assert.equal(row.collected, '2026-12-20');
  assert(row.source.endsWith('/ai-models-political-economic-views'));
  assert.equal((await query('deepseek/deepseek-v4.1-flash-1017')).model_results, undefined);
  assert.equal((await query(row.checkpoint_id)).model_results[0].result, row.result);
  const { families } = json('research/data/model-profiles/index.json');
  const profiles = new Map(families.map(f => ['https://agent-tune.com/models/' + f.family_slug, f.current_checkpoint]));
  for (const r of json('stats/models.json').results) {
    assert(r.source && r.checkpoint_id && r.collected && r.protocol);
    const source = new URL(r.source).pathname;
    assert(fs.existsSync(path.join(root, source.endsWith('.json') ? source : source + '.html')), source);
    if (r.profile) assert.equal(profiles.get(r.profile), r.checkpoint_id);
  }
});

test('the studies and statistics point back to findings on matching versions', () => {
  for (const file of ['stats/ai-political-bias','stats/ai-economic-views','research/american-vs-chinese-ai-views',
    'research/ai-models-political-economic-views','research/ai-morals-vs-americans-and-chinese',
    'research/ai-power-grid-climate-views','research/how-ai-would-spend-your-taxes']) {
    const html = read(file + '.html');
    const block = html.match(/<p [^>]*data-profile-links>.*?<\/p>/)?.[0];
    assert(block, file);
    for (const [,slug,fragment] of block.matchAll(/href="\/models\/([^#]+)#([^"]+)"/g))
      assert(read('models/' + slug + '.html').includes('id="' + fragment + '"'), file);
  }
});
