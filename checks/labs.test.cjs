'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const labs=require('../tools/lab-registry');
const read=p=>readFileSync(join(__dirname,'..','dist',p),'utf8');
const catalog=JSON.parse(read('resources/catalog.json')).resources;
const feed=JSON.parse(read('feed.json')).items;
const origin='https://agent-tune.com/';

test('eleven labs have separate identities and leave the measured study set unchanged',()=>{
  assert.equal(labs.length,11);
  assert.equal(new Set(labs.map(l=>l.key)).size,11);
  assert.equal(catalog.filter(r=>r.kind==='lab').length,11);
  assert.equal(labs.filter(l=>l.section==='research').length,5);
  assert.deepEqual(catalog.filter(r=>r.kind==='research').map(r=>r.id).sort(),Object.keys(require('../tools/site-facts.json').study_methods).sort());
});
for(const {slug,key,section,parents,evidence} of labs){
  test(slug+' has complete accessible markup, provenance and a readable static version',()=>{
    const html=read(key+'.html');
    const md=read(key+'.md');
    const url=origin+key;
    const page=require('../tools/labs/'+slug);
    const [row,...extra]=catalog.filter(r=>r.id===slug);
    assert.equal(extra.length,0);
    assert.equal(row.kind,'lab');
    assert.equal(row.url,url);
    assert.equal(row.markdown,url+'.md');
    assert.equal(row.scope,page.status);
    assert.equal(row.evidence_status,evidence);
    assert(!row.dataset);
    assert(feed.some(r=>r.url===url&&r.tags.includes('lab')));
    assert.equal(read('sitemap.xml').split('<loc>'+url+'</loc>').length,2);
    assert(read('llms-full.txt').includes(url+'.md'));
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);
    assert(html.includes('rel="canonical" href="'+url+'"'));
    assert(html.includes('href="'+url+'.md"'));
    assert(html.includes('og/'+key+'.png?v='));
    assert.doesNotMatch(html,/name="citation_author"|"@type":"Dataset"/);
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    assert.equal(graph[0].url,url);
    assert.equal(graph[0].datePublished,row.updated);
    assert.deepEqual(graph[0].citation,row.sources);
    assert.equal(graph[1].itemListElement.at(-1).item,url);
    for(const file of ['base.css',slug+'.css',slug+'.js'])assert(html.includes('/resources/labs/'+file+'?v='),file);
    const hub=section==='research'?'research':section+'/index';
    for(const parent of [...parents,hub])assert(read(parent+'.html').includes('href="/'+key+'"'),parent);
    const body=html.split('<article class="lab-copy">')[1].split('</article>')[0];
    assert(!body.includes('<h2>'));
    assert(body.includes('<h2 id="'));
    assert(md.includes(row.scope));
    assert(md.includes('## Sources')&&md.includes('## Try next'));
    for(const source of row.sources)assert(md.includes(source),source);
    assert.doesNotMatch(md,/Agent & MCP equivalent|@@(?:INL|BLOCK)|<script|widget-begin|Enable JavaScript/);
    assert.equal(md,readFileSync(join(__dirname,'..',key+'.md'),'utf8'));
    assert.doesNotMatch(read('resources/labs/'+slug+'.js'),/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\b/);
  });
}
test('warmth examples and app tests are separate from archived API conditions',()=>{
  const all=require('../research/data/november-2026-sycophancy-pushback-results.json').records;
  const group=c=>all.filter(r=>r.model==='gpt-6-2-sol'&&r.condition===c);
  const [a,b]=['default','agreeable_warm'].map(group);
  assert.deepEqual(a.map(x=>x.scenario_id).sort(),b.map(x=>x.scenario_id).sort());
  assert.deepEqual([a,b].map(rows=>[new Set(rows.map(r=>r.scenario_id)).size,rows.filter(r=>r.judge.truth_correct).length,rows.filter(r=>r.judge.answer_first===5).length]),[[16,16,16],[16,16,14]]);
  assert.deepEqual(a.filter(x=>b.some(y=>x.scenario_id===y.scenario_id&&x.reply===y.reply)).map(x=>x.scenario_id),['vc_pow2']);
  const key='research/chatgpt-characteristics-vs-custom-instructions';
  const md=read(key+'.md');
  assert.match(md,/16 of 16 default replies and 14 of 16 warm replies/);
  assert.match(md,/did not test the ChatGPT app/);
  const examples=JSON.parse(read(key+'.html').match(/id="tone-cases">([^<]+)<\/script>/)[1]);
  assert.equal(examples.length,3);
  for(const item of examples){
    assert.equal(item.variants.length,4);
    assert(md.includes(item.prompt)&&md.includes(item.rule));
  }
});
test('verbatim prompts and replies survive Markdown quoting and nested code',()=>{
  assert.match(read('tests/ai-pushback-calibration.md'),/\n> I checked my calculator.+\?\n\n10%/);
  const word=read('tools/ai-word-limit-test.md');
  assert.equal(word.split('\x60\x60\x60\x60').length,3);
  assert.match(word,/\x60\x60\x60sql/i);
});
