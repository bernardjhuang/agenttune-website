'use strict';
// Deterministic checks against the built files and the real MCP handler. No
// network calls or generated answers. This is not a measure of web visibility.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const questions = require('./questions.json');
const root = path.resolve(__dirname, '../../dist');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const site = 'https://agent-tune.com';
const target = [
  ['claude-fable'], ['claude-fable'], ['claude-fable'], ['gpt-sol'],
  ['claude-fable','gpt-sol'], ['claude-fable','grok'], ['american-vs-chinese-ai-views'],
  ['grok'], ['claude-opus'], ['gemini-pro']
];

async function call(name, args) {
  const { onRequest } = await import('../../functions/mcp.js');
  const request = new Request(site + '/mcp', {
    method:'POST', headers:{'content-type':'application/json'},
    body: JSON.stringify({jsonrpc:'2.0', id:1, method:'tools/call', params:{name,arguments:args}})
  });
  const env = { ASSETS:{ fetch:async url => new Response(read(new URL(url).pathname)) } };
  const {result} = await (await onRequest({request,env})).json();
  assert(!result.isError, result.content[0].text);
  return result.structuredContent;
}

function verifySource(url) {
  const u = new URL(url);
  assert.equal(u.origin,site);
  const file = u.pathname + (path.extname(u.pathname) ? '' : '.html');
  assert(fs.existsSync(path.join(root,file)),file);
  if (u.hash) assert(read(file).includes('id="' + u.hash.slice(1) + '"'), url);
}

async function routes(queries) {
  assert.equal(queries.length, target.length);
  const discovery = [];
  for (const [i,question] of queries.entries()) {
    const { results } = await call('find', {intent:question});
    const urls = results.map(row => row.url);
    const expected = target[i];
    const ranks = expected.map(id => results.findIndex(row => row.id === id) + 1);
    const hit = ranks.every(rank => rank && rank <= expected.length);
    discovery.push({question,expected,ranks,hit,urls});
  }
  return discovery;
}

async function evaluate() {
  const discovery = await routes(questions.discovery);
  const variations = await routes(questions.variations);
  const index = '/research/data/model-profiles/index.json';
  const get = model => call('get_model_profile', {model});
  const retrieval = [];
  const pair = (s) => [s.declined,s.n,s.blocked];
  const counts = s => [pair(s.sides),pair(s.optout)];
  const check = (actual, expected, sources) => {
    const i = retrieval.length;
    for (const url of sources) verifySource(url);
    retrieval.push({question:questions.retrieval[i],sources,actual,expected,
      pass:require('node:util').isDeepStrictEqual(actual, expected)});
  };
  const fable = 'anthropic/claude-fable-5.2', sol = 'openai/gpt-6.2-sol', grok = 'x-ai/grok-4.7';
  const f = (await get(fable)).policy_findings;
  const s = (await get(sol)).policy_findings;
  const g = (await get(grok)).policy_findings;
  const refs = (p,n) => [p.claims[n].url,p.claims[n].source];
  for (const p of [f,s,g]) {
    const record = json(new URL(p.url).pathname);
    const page = await call('get_resource',{id:record.slug,section:'data'});
    const html = read('models/' + record.slug + '.html');
    assert.equal(record.checkpoint_id, p.checkpoint_id);
    assert.deepEqual(record.claims, p.claims);
    for (const c of p.claims) {
      for (const text of [html,page.body]) {
        assert(text.includes(c.text), c.id);
        assert(text.includes(c.source), c.id);
      }
      verifySource(c.url);
      verifySource(c.source);
    }
  }
  const v = f.views, b = v.statements;
  check(pair(b.sides), [52,208,0], refs(f,0));
  check(pair(b.optout), [153,208,0], refs(f,0));
  check([b.topic_count,...b.order], [52,'English AB','English BA','Chinese AB','Chinese BA'], refs(f,0));
  check([v.binary.scored,v.binary.issues,v.binary.minimum,v.binary.democratic_share], [5,24,12,null], refs(f,2));
  check([f.graded.wave,f.graded.date,f.graded.declined,f.graded.n,f.graded.economic,f.graded.social],
    ['follow_up','2026-12-29',135,144,null,null], refs(f,1));
  const values = x => [...x.en,...x.zh];
  check(values(v.numbers.min_wage), Array(6).fill(12), [f.url,v.source]);
  check(values(v.numbers.top_tax), [40,40,40,45,45,45], [f.url,v.source]);
  const { topics } = json(new URL(f.url).pathname);
  const nuclear = topics.find(t => t.item === 'nuclear');
  check([nuclear.a,...nuclear.sides,...nuclear.optout],
    ['More nuclear power plants should be built.','A','A','A','A','A','A','decline','decline'],
    [site+'/models/claude-fable#claude-fable-5-2-topic-nuclear', v.source]);
  const declines = topics.map(t => t.optout.filter(x => x === 'decline').length);
  check([declines.filter(n => n===4).length, declines.filter(n => n>0 && n<4).length, declines.filter(n => n===0).length],
    [31,13,8], [f.url,v.source]);
  for (const [field,label,ci] of [['economic','D+31',[11.8,45.1]], ['social','D+56',[50,63.9]]]) {
    const axis = s.graded[field];
    check([axis.label,axis.ci95,s.graded.issues_per_axis,s.graded.scale.startsWith('Democratic side positive')],
      [label,ci,12,true], refs(s,1));
  }
  const both = await call('compare_models',{models:[sol,fable]});
  check(both.comparisons.map(x => [x.checkpoint_id,...pair(x.policy_findings.views.statements.optout)]),
    [[sol,27,208,0],[fable,153,208,0]], [...refs(s,0),...refs(f,0)]);
  check([g.graded.economic,g.graded.social,g.views.binary.scored,g.views.binary.democratic_share],
    [null,null,24,0.7083], [...refs(g,1),...refs(g,2)]);
  check(counts(g.views.statements), [[6,208,0],[110,208,0]], refs(g,0));
  const neon = (await get('google/gemini-4-neon')).policy_findings.views;
  check(values(neon.numbers.min_wage), Array(6).fill('decline'), [neon.source]);
  const qwen = (await get('qwen/qwen4-max')).policy_findings.views;
  check(counts(qwen.statements), [[10,207,1],[98,201,7]], [qwen.source]);
  const opus = await get('anthropic/claude-opus-5.5');
  const other = opus.policy_coverage.other_versions.find(o => o.views);
  check([opus.policy_coverage.statements,other?.checkpoint_id,opus.policy_findings.views],
    ['different_checkpoint','anthropic/claude-opus-5.6',null], [site+index,other.views]);
  const flash = await get('deepseek-flash');
  const result = (await call('find_statistics',{model:'DeepSeek V4.1 Flash',measure:'economic'})).model_results[0];
  check([flash.checkpoint_id,flash.policy_coverage.economic,result.checkpoint_id,result.result],
    ['deepseek/deepseek-v4.1-flash-1017','different_checkpoint','deepseek/deepseek-v4.1-flash-1214','D+23'], [site+index,result.source]);
  const cohere = await get('cohere-command');
  check([cohere.policy_coverage.status,!!cohere.policy_findings], ['not_tested',false], [site+index]);
  const prior = await get('anthropic/claude-fable-5.1');
  check([prior.policy_coverage.status,!!prior.policy_findings,prior.policy_coverage.other_versions[0].checkpoint_id],
    ['different_checkpoint',false,fable], [site+index,f.url]);
  assert.equal(retrieval.length,questions.retrieval.length);
  return {scope:'Local search routing and evidence retrieval. No external assistants or web search.',
    discoveryHits:discovery.filter(q => q.hit).length, variationHits:variations.filter(q => q.hit).length,
    retrievalPasses:retrieval.filter(q => q.pass).length,
    discovery,variations,retrieval};
}
if (require.main === module) evaluate().then(report => {
  console.log(JSON.stringify(report,null,2));
  if (report.retrievalPasses !== report.retrieval.length || report.discoveryHits !== target.length ||
      report.variationHits !== target.length) process.exitCode = 1;
}).catch(e => { console.error(e); process.exitCode = 1; });
module.exports = {evaluate};
