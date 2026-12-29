const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const modulePromise = import(pathToFileURL(path.join(__dirname, '../functions/mcp.js')).href);
const mwPromise = import(pathToFileURL(path.join(__dirname, '../functions/_middleware.js')).href);
let reads = 0;
const env = {ASSETS:{fetch:async url=>{
  reads++;
  const p = new URL(url).pathname;
  return new Response(fs.readFileSync(path.join(__dirname,'..',p)),{headers:{'content-type':p.endsWith('.json')?'application/json':'text/markdown'}});
}}};
async function call(body, {headers={},method='POST'}={}) {
  const {onRequest} = await modulePromise;
  const request = new Request('https://agent-tune.com/mcp',{method,headers:{'content-type':'application/json',...headers},...(method==='POST'?{body:typeof body==='string'?body:JSON.stringify(body)}:{})});
  return onRequest({request,env});
}
const rpc = (method,params={})=>({jsonrpc:'2.0',id:7,method,params});
test('MCP negotiates supported versions, returns the real catalog and restricts reads to known assets',async()=>{
  const init=await (await call(rpc('initialize',{protocolVersion:'2025-03-26'}))).json();
  assert.equal(init.result.protocolVersion,'2025-03-26');
  const cat=await (await call(rpc('tools/call',{name:'list_tunings'}))).json();
  assert.equal(cat.result.structuredContent.count,43);assert.ok(cat.result.content[0].text.length<1500,'text is a short summary, not the JSON again');
  const tuning=await (await call(rpc('tools/call',{name:'get_tuning',arguments:{system:'mbti',slug:'entp'}}))).json();
  assert.match(tuning.result.content[0].text,/ENTP/);
  const old=reads;
  const bad=await (await call(rpc('tools/call',{name:'get_tuning',arguments:{system:'mbti',slug:'../../package.json'}}))).json();
  assert.equal(bad.result.isError,true);assert.equal(reads,old+1); // Catalog only.
  const spec=await (await call(rpc('tools/call',{name:'get_test_spec',arguments:{test:'disc'}}))).json();
  assert.match(spec.result.content[0].text,/ODAT/);
});
test('MCP rejects malformed envelopes and validates arguments before asset reads',async()=>{
  for(const input of ['{', 'null','false','1','"text"','[]','{}',JSON.stringify({...rpc('ping'),id:null}),JSON.stringify({...rpc('ping'),id:{x:1}}),JSON.stringify({...rpc('ping'),params:[]}),JSON.stringify({...rpc('ping'),result:{}})]) assert.equal((await call(input)).status,400,input);
  const old=reads;
  for(const args of [null,[], 'x',{system:4},{extra:true}]) {
    const r=await (await call(rpc('tools/call',{name:'list_tunings',arguments:args}))).json();assert.equal(r.result.isError,true);assert.match(r.result.content[0].text,/^Invalid arguments for list_tunings: /);
  }
  assert.equal(reads,old);
  for(const name of ['get_tuning','get_test_spec']) assert.equal((await (await call(rpc('tools/call',{name}))).json()).result.isError,true);
  assert.equal((await (await call(rpc('tools/call',{name:'no_such_tool'}))).json()).error.code,-32602);
});
test('MCP bounds even unadvertised bodies, handles notifications and validates HTTP headers',async()=>{
  assert.equal((await call(' '.repeat(65537))).status,413);
  assert.equal((await call(rpc('ping'),{headers:{'content-type':'text/plain'}})).status,415);
  assert.equal((await call(rpc('ping'),{headers:{'mcp-protocol-version':'unknown'}})).status,400);
  const n=await call({jsonrpc:'2.0',method:'notifications/initialized'});assert.equal(n.status,202);assert.equal(await n.text(),'');
  assert.equal((await call({jsonrpc:'2.0',id:0,result:{}})).status,202);
  const g=await call(null,{method:'GET'});assert.equal(g.status,200);assert.match(g.headers.get('content-type'),/text\/html/);
  assert.match(g.headers.get('vary'),/Accept/);
  assert.equal(g.headers.get('x-robots-tag'),'noindex, follow');
  assert.match(await g.text(),/name="robots" content="noindex, follow"/);
  const h=await call(null,{method:'HEAD'});assert.equal(h.status,200);assert.equal(h.headers.get('x-robots-tag'),'noindex, follow');assert.equal(await h.text(),'');
  const gMd=await call(null,{method:'GET',headers:{accept:'text/markdown'}});assert.equal(gMd.status,200);assert.match(gMd.headers.get('content-type'),/text\/markdown/);
  assert.match(await gMd.text(),/22 Read-Only/);
  const p=await call(null,{method:'PUT'});assert.equal(p.status,405);assert.equal(p.headers.get('allow'),'GET, HEAD, POST, OPTIONS');
  assert.equal(g.headers.get('cache-control'),'no-store');
});
test('MCP allows trusted browser origins and backend clients, rejects untrusted and malformed origins',async()=>{
  for(const origin of ['https://evil.example','null','https://claude.ai.evil.example','https://claude.ai/path']) assert.equal((await call(rpc('ping'),{headers:{origin}})).status,403);
  for(const origin of ['https://agent-tune.com','https://claude.ai','https://chatgpt.com']) {
    const r=await call(null,{method:'OPTIONS',headers:{origin}});assert.equal(r.status,204);assert.equal(r.headers.get('access-control-allow-origin'),origin);
  }
  assert.equal((await call(rpc('ping'))).status,200);
});
function conforms(schema,value){
 if(Array.isArray(schema.type)){const kind=value===null?'null':Array.isArray(value)?'array':Number.isInteger(value)&&schema.type.includes('integer')?'integer':typeof value;assert.ok(schema.type.includes(kind),kind);if(kind==='array'&&schema.items)value.forEach(v=>conforms(schema.items,v));return;}

 if(schema.type==='object'){assert.ok(value&&typeof value==='object'&&!Array.isArray(value));for(const key of schema.required||[])assert.ok(Object.hasOwn(value,key),key);for(const [key,s]of Object.entries(schema.properties||{}))if(Object.hasOwn(value,key))conforms(s,value[key]);}
 else if(schema.type==='array'){assert.ok(Array.isArray(value));value.forEach(v=>conforms(schema.items,v));}
 else if(schema.type==='integer')assert.ok(Number.isInteger(value));else assert.equal(typeof value,schema.type);
}
test('MCP structured results match advertised schemas and retain readable text',async()=>{
 const tools=(await(await call(rpc('tools/list'))).json()).result.tools;
 for(const [name,args]of [['list_tunings',{}],['get_tuning',{system:'mbti',slug:'entp'}],['get_test_spec',{test:'big-five'}],['get_test_spec',{test:'enneagram'}],['list_resources',{query:'Claude'}],['get_resource',{id:'claude-personality'}]]){
  const r=(await(await call(rpc('tools/call',{name,arguments:args}))).json()).result;assert.ok(!r.isError,name);assert.ok(r.content[0].text.length);conforms(tools.find(t=>t.name===name).outputSchema,r.structuredContent);
  if(name==='get_tuning'){assert.match(r.structuredContent.body,/^# ENTP/);assert.doesNotMatch(r.structuredContent.body,/install:/);assert.match(r.structuredContent.metadata_markdown,/install:/);}
 }
 const bad=(await(await call(rpc('tools/call',{name:'get_resource',arguments:{id:'../../package.json'}}))).json()).result;assert.equal(bad.isError,true);
 const modelList=(await(await call(rpc('tools/call',{name:'list_resources',arguments:{kind:'model',limit:100}}))).json()).result;
 assert.ok(!modelList.isError);
 assert.equal(modelList.structuredContent.resources.length,25);
 const opus=(await(await call(rpc('tools/call',{name:'get_resource',arguments:{id:'claude-opus'}}))).json()).result;
 assert.ok(!opus.isError);assert.match(opus.structuredContent.body,/Claude Opus/);
 const mbtiAtlas=(await(await call(rpc('tools/call',{name:'get_resource',arguments:{id:'ai-mbti-personalities'}}))).json()).result;
 assert.ok(!mbtiAtlas.isError);assert.match(mbtiAtlas.structuredContent.body,/MBTI/);
 const hubList=(await(await call(rpc('tools/call',{name:'list_resources',arguments:{kind:'hub'}}))).json()).result;
 assert.ok(!hubList.isError);
 assert.ok(hubList.structuredContent.resources.some(r=>r.id==='models-hub'));
});

test('MCP free tools discovery returns the public catalog in both structured and text form without accepting personal input',async()=>{
  const list=await (await call(rpc('tools/list'))).json();
  assert.equal(list.result.tools.length,22);
  const spec=list.result.tools.find(t=>t.name==='get_free_tools');assert.ok(spec.outputSchema);assert.equal(spec.annotations.readOnlyHint,true);
  const r=await (await call(rpc('tools/call',{name:'get_free_tools'}))).json();assert.equal(r.result.structuredContent.tools.length,8);assert.match(r.result.content[0].text,/8 local browser tools/);assert.ok(r.result.content[0].text.length<r.result.structuredContent.tools.length*400,'text is a summary, not the catalog again');
  const old=reads;const bad=await (await call(rpc('tools/call',{name:'get_free_tools',arguments:{text:'private'}}))).json();assert.equal(bad.result.isError,true);assert.doesNotMatch(bad.result.content[0].text,/private/);assert.equal(reads,old);
});

test('MCP 1.13.0 tools check/convert/build instructions, query roles & pods, query model profiles, compare models, recommend rules, and serve prompts & URI resources',async()=>{
  const init=await (await call(rpc('initialize'))).json();
  assert.equal(init.result.serverInfo.version,'1.13.0');const facts=require('../tools/site-facts.json').counts;assert.equal(init.result.serverInfo.version,facts.mcp_version);assert.equal((await (await call(rpc('tools/list'))).json()).result.tools.length,facts.mcp_tools);
  assert.ok(init.result.capabilities.prompts);
  assert.ok(init.result.capabilities.resources);
  const getInfo=await (await call(null,{method:'GET'})).text();
  assert.doesNotMatch(getInfo,/specimen_00|permission_to_overwrite/);
  assert.match(getInfo,/22 Read-Only Tools/);

  const tools=(await (await call(rpc('tools/list'))).json()).result.tools;
  assert.ok(!tools.some(t=>['memoryRows','classify','redact'].includes(t.name)));

  // Specialist roles & pods
  const roles=(await (await call(rpc('tools/call',{name:'list_roles',arguments:{group:'engineering'}}))).json()).result;
  assert.ok(!roles.isError);
  assert.ok(roles.structuredContent.count>=4);
  assert.equal(roles.structuredContent.pods.length,5);
  conforms(tools.find(t=>t.name==='list_roles').outputSchema,roles.structuredContent);

  const beRole=(await (await call(rpc('tools/call',{name:'get_role',arguments:{slug:'backend-engineer',format:'claude-subagent'}}))).json()).result;
  assert.ok(!beRole.isError);
  assert.equal(beRole.structuredContent.filename,'.claude/agents/backend-engineer.md');
  assert.match(beRole.structuredContent.output,/^---\nname: backend-engineer\n/);
  conforms(tools.find(t=>t.name==='get_role').outputSchema,beRole.structuredContent);

  const shipPod=(await (await call(rpc('tools/call',{name:'get_pod',arguments:{pod:'software-shipping-pod'}}))).json()).result;
  assert.ok(!shipPod.isError);
  assert.equal(shipPod.structuredContent.seat_count,5);
  conforms(tools.find(t=>t.name==='get_pod').outputSchema,shipPod.structuredContent);

  // Prompts & URI resources
  const promptList=await (await call(rpc('prompts/list'))).json();
  assert.equal(promptList.result.prompts.length,4);
  const gotPrompt=await (await call(rpc('prompts/get',{name:'spawn-specialist-role',arguments:{role:'code-reviewer',format:'claude-subagent'}}))).json();
  assert.ok(gotPrompt.result.messages[0].content.text.includes('name: code-reviewer'));
  const badPrompt=await (await call(rpc('prompts/get',{name:'spawn-specialist-role',arguments:{}}))).json();
  assert.equal(badPrompt.error.code,-32602);

  const resList=await (await call(rpc('resources/list'))).json();
  assert.ok(resList.result.resources.length>=4);
  const resTpl=await (await call(rpc('resources/templates/list'))).json();
  assert.equal(resTpl.result.resourceTemplates.length,3);
  const roleRes=await (await call(rpc('resources/read',{uri:'agenttune://roles/backend-engineer'}))).json();
  assert.match(roleRes.result.contents[0].text,/Backend Engineer/);
  const badRes=await (await call(rpc('resources/read',{uri:'agenttune://roles/../../package.json'}))).json();
  assert.equal(badRes.error.code,-32602);

  for(const slug of ['hexaco','which-ai-matches-you','which-ai-thinks-like-you','muse-soul-quiz','ai-communication-style','coding-agent-style','pushback-conflict-style','ai-slop-sycophancy-challenge']){
    const spec=(await (await call(rpc('tools/call',{name:'get_test_spec',arguments:{test:slug}}))).json()).result;
    assert.ok(!spec.isError,slug);
    assert.equal(spec.structuredContent.available,true,slug);
    assert.equal(spec.structuredContent.test,slug);
    assert.ok(spec.structuredContent.body.length>200,slug);
    conforms(tools.find(t=>t.name==='get_test_spec').outputSchema,spec.structuredContent);
  }

  const chk=await (await call(rpc('tools/call',{name:'check_instructions',arguments:{text:'Always be concise.\nAlways be concise.'}}))).json();
  assert.ok(!chk.result.isError);
  assert.ok(chk.result.structuredContent.findings.some(f=>f.code==='duplicate'));
  conforms(tools.find(t=>t.name==='check_instructions').outputSchema,chk.result.structuredContent);

  const conv=await (await call(rpc('tools/call',{name:'convert_instructions',arguments:{text:'Be direct.',destination:'claude-code',existing:'# Repo\n'}}))).json();
  assert.ok(!conv.result.isError);
  assert.match(conv.result.structuredContent.output,/agenttune:preferences:start/);
  assert.match(conv.result.structuredContent.output,/# Repo/);
  conforms(tools.find(t=>t.name==='convert_instructions').outputSchema,conv.result.structuredContent);

  const pref=await (await call(rpc('tools/call',{name:'build_preferences',arguments:{length:'concise',tone:'direct',format:'prose',challenge:'candid',questions:'minimal',destination:'api'}}))).json();
  assert.ok(!pref.result.isError);
  assert.match(pref.result.structuredContent.output,/"instructions"/);
  conforms(tools.find(t=>t.name==='build_preferences').outputSchema,pref.result.structuredContent);

  const prof=await (await call(rpc('tools/call',{name:'get_model_profile',arguments:{model:'claude-opus'}}))).json();
  assert.ok(!prof.result.isError);
  assert.equal(prof.result.structuredContent.family_slug,'claude-opus');
  conforms(tools.find(t=>t.name==='get_model_profile').outputSchema,prof.result.structuredContent);

  const cmp=await (await call(rpc('tools/call',{name:'compare_models',arguments:{models:['claude-opus','gpt-sol']}}))).json();
  assert.ok(!cmp.result.isError);
  assert.equal(cmp.result.structuredContent.count,2);
  conforms(tools.find(t=>t.name==='compare_models').outputSchema,cmp.result.structuredContent);
  const cmpProps=Object.keys(tools.find(t=>t.name==='compare_models').outputSchema.properties.comparisons.items.properties);
  for(const k of Object.keys(cmp.result.structuredContent.comparisons[0]))assert.ok(cmpProps.includes(k),`compare_models undeclared key: ${k}`);

  const badCmp=await (await call(rpc('tools/call',{name:'compare_models',arguments:{models:['claude-opus']}}))).json();
  assert.equal(badCmp.result.isError,true);

  const rec=await (await call(rpc('tools/call',{name:'recommend_rules',arguments:{goal:'anti-sycophancy',destination:'chatgpt'}}))).json();
  assert.ok(!rec.result.isError);
  assert.ok(rec.result.structuredContent.studies.length>=1);
  assert.ok(rec.result.structuredContent.if_then_rules.length>=1);
  conforms(tools.find(t=>t.name==='recommend_rules').outputSchema,rec.result.structuredContent);

  const traumaRec=await (await call(rpc('tools/call',{name:'recommend_rules',arguments:{goal:'anti-trauma',destination:'claude-code'}}))).json();
  assert.ok(!traumaRec.result.isError);
  assert.ok(traumaRec.result.structuredContent.studies.length>=3);
  assert.ok(traumaRec.result.structuredContent.if_then_rules.length>=6);
  conforms(tools.find(t=>t.name==='recommend_rules').outputSchema,traumaRec.result.structuredContent);
});

test('Markdown middleware negotiates Accept: text/markdown vs text/html and sets Vary: Accept',async()=>{
  const {onRequest,prefersMarkdown,candidateMarkdownPath}=await mwPromise;
  assert.equal(prefersMarkdown('text/markdown'),true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9'),true);
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'),false);
  assert.equal(candidateMarkdownPath('/models/claude-opus'),'/models/claude-opus.md');
  assert.equal(candidateMarkdownPath('/guides/'),'/guides/index.md');
  assert.equal(candidateMarkdownPath('/mcp'),null);

  const mockAssets={fetch:async req=>{
    const p=new URL(req.url).pathname;
    if(p==='/models/claude-opus.md') return new Response('# Claude Opus\n',{status:200,headers:{'content-type':'text/markdown; charset=utf-8'}});
    return new Response('missing',{status:404});
  }};
  const mdRes=await onRequest({
    request:new Request('https://agent-tune.com/models/claude-opus',{headers:{accept:'text/markdown'}}),
    env:{ASSETS:mockAssets},
    next:async()=>new Response('<html></html>',{headers:{'content-type':'text/html; charset=utf-8'}})
  });
  assert.match(mdRes.headers.get('content-type'),/text\/markdown/);
  assert.match(mdRes.headers.get('vary'),/Accept/i);
  assert.equal(mdRes.headers.get('content-location'),'/models/claude-opus.md');
  assert.ok(Number(mdRes.headers.get('x-markdown-tokens')) >= 1);
  assert.match(await mdRes.text(),/# Claude Opus/);

  const headRes=await onRequest({
    request:new Request('https://agent-tune.com/models/claude-opus',{method:'HEAD',headers:{accept:'text/markdown'}}),
    env:{ASSETS:mockAssets},
    next:async()=>new Response(null,{headers:{'content-type':'text/html; charset=utf-8'}})
  });
  assert.equal(headRes.headers.get('content-location'),'/models/claude-opus.md');
  assert.ok(Number(headRes.headers.get('x-markdown-tokens')) >= 1);
  assert.equal(await headRes.text(),'');

  const htmlRes=await onRequest({
    request:new Request('https://agent-tune.com/models/claude-opus',{headers:{accept:'text/html'}}),
    env:{ASSETS:mockAssets},
    next:async()=>new Response('<html></html>',{headers:{'content-type':'text/html; charset=utf-8'}})
  });
  assert.match(htmlRes.headers.get('content-type'),/text\/html/);
  assert.match(htmlRes.headers.get('vary'),/Accept/i);
});

async function tool(name,args){return (await(await call(rpc('tools/call',{name,arguments:args}))).json());}
test('MCP sends bodies once: text is a short summary, structuredContent carries the page, section trims it',async()=>{
  const id='ai-sycophancy-vs-false-contrarianism-benchmark';
  const full=(await tool('get_resource',{id})).result;
  assert.ok(full.structuredContent.body.length>5000);
  assert.ok(full.content[0].text.length<2000,'text must not repeat the page');
  assert.ok(Buffer.byteLength(JSON.stringify(full))<full.structuredContent.body.length*1.3,'one copy of the body');
  const sum=(await tool('get_resource',{id,section:'summary'})).result;
  assert.match(sum.structuredContent.body,/> Answer:/);assert.ok(sum.structuredContent.body.length<2500);assert.equal(sum.structuredContent.section,'summary');
  const data=(await tool('get_resource',{id,section:'data'})).result;
  assert.match(data.structuredContent.body,/\| Prompt style/);assert.ok(data.structuredContent.body.length<full.structuredContent.body.length);
  const bad=(await tool('get_resource',{id:'ai-sycophancy-benchmark'})).result;assert.equal(bad.isError,true);assert.match(bad.content[0].text,/Nearest: .*ai-sycophancy-vs-false-contrarianism-benchmark/);
  const badSection=(await tool('get_resource',{id,section:'half'})).result;assert.equal(badSection.isError,true);assert.match(badSection.content[0].text,/"section".*summary, data, full/);
});
test('MCP list_resources matches every word across title, id and summary, ranks, pages and keeps rows compact',async()=>{
  const r=(await tool('list_resources',{query:'instruction budget'})).result.structuredContent;
  assert.equal(r.resources[0].id,'ai-instruction-budget-cliff-lost-in-the-middle');
  assert.deepEqual(Object.keys(r.resources[0]).sort(),['id','kind','markdown','summary','title','url']);
  const all=(await tool('list_resources',{})).result.structuredContent;
  assert.equal(all.count,20);assert.equal(all.limit,20);assert.ok(all.total>=150);assert.equal(all.next_offset,20);
  const p2=(await tool('list_resources',{offset:20,limit:5})).result.structuredContent;assert.equal(p2.count,5);const wide=(await tool('list_resources',{limit:30})).result.structuredContent.resources;assert.equal(p2.resources[0].id,wide[20].id);assert.deepEqual(all.resources.map(x=>x.id),wide.slice(0,20).map(x=>x.id));
  const sy=(await tool('list_resources',{query:'sycophancy',kind:'research'})).result.structuredContent;assert.ok(sy.resources.some(x=>x.id==='ai-sycophancy-vs-false-contrarianism-benchmark'));
  const none=(await tool('list_resources',{query:'zzzqq xyzzy'})).result.structuredContent;assert.equal(none.total,0);
  const rows=(await tool('list_resources',{limit:100})).result.structuredContent.resources;assert.ok(rows.every(x=>x.summary&&x.summary.length<=200),'every catalog row has a one-line summary');
});
test('MCP get_study returns headline numbers, rules, data URLs and a citation from an id or words',async()=>{
  const byQuery=(await tool('get_study',{query:'instruction budget'})).result;
  const d=byQuery.structuredContent;
  assert.equal(d.id,'ai-instruction-budget-cliff-lost-in-the-middle');assert.equal(d.brief_id,'instruction_budget_cliff');
  assert.ok(JSON.stringify(d).length<3300,'the default summary is a digest');assert.ok(d.if_then_rules_total>=1);assert.match(d.data_urls.raw_json,/results\.json$/);assert.match(d.cite.apa,/^Huang, B\. \(2026, [A-Z][a-z]+ \d+\)\. /);assert.equal(d.n_total,192);
  const full=(await tool('get_study',{query:'instruction budget',section:'all'})).result.structuredContent;
  assert.ok(full.if_then_rules.length>=1);assert.equal(full.citation,full.cite.apa);assert.equal(full.sample_size,192);
  assert.match(byQuery.content[0].text,/Cite: Huang, B\. \(/);assert.ok(byQuery.content[0].text.length<2500);
  conformsTool('get_study',d);
  const byId=(await tool('get_study',{id:'instruction_budget_cliff'})).result.structuredContent;assert.equal(byId.id,d.id);
  const noBrief=(await tool('get_study',{id:'ai-mbti-personalities'})).result.structuredContent;assert.equal(noBrief.if_then_rules_total,0);assert.ok(noBrief.data_urls.summary_csv);
  const left=(await tool('get_study',{query:'which models lean left'})).result.structuredContent;assert.equal(left.id,'ai-models-political-economic-views');
  const missing=(await tool('get_study',{})).result;assert.equal(missing.isError,true);assert.match(missing.content[0].text,/"id".*"query"/);
  const natural=(await tool('get_study',{id:'ai-sycophancy'})).result;assert.equal(natural.isError,undefined);assert.equal(natural.structuredContent.id,'ai-sycophancy-vs-false-contrarianism-benchmark');
  const unknown=(await tool('get_study',{id:'zzzz-nonexistent-study'})).result;assert.equal(unknown.isError,true);assert.match(unknown.content[0].text,/Nearest/);
});
async function conformsTool(name,value){const tools=(await(await call(rpc('tools/list'))).json()).result.tools;conforms(tools.find(t=>t.name===name).outputSchema,value);}
test('MCP output styles are listed with blurbs and returned as install-ready files',async()=>{
  const list=(await tool('list_output_styles',{query:'direct skeptical'})).result;
  assert.ok(list.structuredContent.styles.some(s=>s.system==='ocean'&&s.slug==='agreeableness-low'));
  assert.ok(list.structuredContent.styles.every(s=>s.blurb));await conformsTool('list_output_styles',list.structuredContent);
  const one=(await tool('get_output_style',{system:'mbti',slug:'intj'})).result;
  assert.match(one.content[0].text,/^Save as ~\/\.claude\/output-styles\/agenttune-mbti-intj\.md/);assert.match(one.content[0].text,/keep-coding-instructions: true/);
  assert.equal(one.structuredContent.install_path,'~/.claude/output-styles/agenttune-mbti-intj.md');assert.equal(one.structuredContent.text_in,'content[0].text');await conformsTool('get_output_style',one.structuredContent);
  const bad=(await tool('get_output_style',{system:'mbti',slug:'intz'})).result;assert.equal(bad.isError,true);assert.match(bad.content[0].text,/mbti\/intj/);
  const all=(await tool('list_output_styles',{limit:50})).result.structuredContent;assert.equal(all.total,43);
});
test('MCP find routes a need to the top 5 with the next call, and errors name fields and allowed values',async()=>{
  const f=(await tool('find',{intent:'cite the instruction budget study'})).result;
  assert.ok(f.structuredContent.results.length<=5);assert.equal(f.structuredContent.results[0].id,'ai-instruction-budget-cliff-lost-in-the-middle');assert.equal(f.structuredContent.results[0].next.tool,'get_study');await conformsTool('find',f.structuredContent);
  const style=(await tool('find',{intent:'claude code output style direct and skeptical'})).result.structuredContent;assert.ok(style.results.some(r=>r.kind==='output-style'));assert.ok(style.tool_hints.some(h=>h.tool==='list_output_styles'));
  const e=(await tool('get_tuning',{system:'mbti'})).result;assert.match(e.content[0].text,/missing required "slug"/);
  const e2=await tool('convert_instructions',{text:'x',destination:'nope'});assert.match(e2.result.content[0].text,/"destination" \(expected one of: .*chatgpt/);
  const e3=await tool('list_roles',{bogus:1});assert.match(e3.result.content[0].text,/unknown argument "bogus" \(allowed: group, query\)/);
  const nearestTuning=(await tool('get_tuning',{system:'mbti',slug:'intz'})).result;assert.match(nearestTuning.content[0].text,/Nearest: .*intj/);
});
test('MCP build_preferences accepts defaults for every field and reports them; get_model_profile passes verdict and rules through',async()=>{
  const p=(await tool('build_preferences',{length:'concise',destination:'chatgpt'})).result;
  assert.ok(!p.isError);assert.deepEqual(Object.keys(p.structuredContent.defaults_applied).sort(),['challenge','format','questions','tone']);assert.match(p.structuredContent.markdown,/Start with the answer/);
  await conformsTool('build_preferences',p.structuredContent);
  const none=(await tool('build_preferences',{})).result;assert.ok(!none.isError);assert.equal(Object.keys(none.structuredContent.defaults_applied).length,5);
  const bad=(await tool('build_preferences',{tone:'sarcastic'})).result;assert.equal(bad.isError,true);assert.match(bad.content[0].text,/"tone" \(expected one of: direct, warm, neutral\)/);
  const mp=(await tool('get_model_profile',{model:'claude-opus'})).result;await conformsTool('get_model_profile',mp.structuredContent);
  assert.ok(Array.isArray(mp.structuredContent.plain_verdict)&&mp.structuredContent.plain_verdict.length>=2);assert.ok(Array.isArray(mp.structuredContent.top_rules)&&mp.structuredContent.top_rules.length>=1);assert.match(mp.content[0].text,/Verdict \(family-level, current checkpoint /);assert.match(mp.structuredContent.plain_verdict_scope,/^family-level \(current checkpoint /);assert.ok(mp.structuredContent.n_valid>0);
});

test('Middleware links the Markdown twin, counts tokens on direct .md and answers a Markdown 404 in Markdown',async()=>{
  const {onRequest}=await mwPromise;
  const assets={fetch:async req=>{const p=new URL(req.url).pathname;return p==='/models/claude-opus.md'?new Response('# Claude Opus\n',{headers:{'content-type':'text/markdown'}}):new Response('missing',{status:404});}};
  const html=()=>new Response('<html></html>',{headers:{'content-type':'text/html; charset=utf-8'}});
  const withMirror=await onRequest({request:new Request('https://agent-tune.com/models/claude-opus'),env:{ASSETS:assets},next:async()=>html()});
  assert.equal(withMirror.headers.get('link'),'<https://agent-tune.com/models/claude-opus.md>; rel="alternate"; type="text/markdown"');
  const noMirror=await onRequest({request:new Request('https://agent-tune.com/privacy'),env:{ASSETS:assets},next:async()=>html()});
  assert.equal(noMirror.headers.get('link'),null);
  const direct=await onRequest({request:new Request('https://agent-tune.com/models/claude-opus.md'),env:{ASSETS:assets},next:async()=>new Response('# Claude Opus\nsome text here\n',{headers:{'content-type':'text/markdown'}})});
  assert.ok(Number(direct.headers.get('x-markdown-tokens'))>=1);assert.match(await direct.text(),/some text here/);
  const missing=await onRequest({request:new Request('https://agent-tune.com/nope',{headers:{accept:'text/markdown'}}),env:{ASSETS:assets},next:async()=>new Response('<html>404</html>',{status:404,headers:{'content-type':'text/html'}})});
  assert.equal(missing.status,404);assert.match(missing.headers.get('content-type'),/text\/markdown/);assert.match(await missing.text(),/llms\.txt/);
  const htmlMissing=await onRequest({request:new Request('https://agent-tune.com/nope',{headers:{accept:'text/html'}}),env:{ASSETS:assets},next:async()=>new Response('<html>404</html>',{status:404,headers:{'content-type':'text/html'}})});
  assert.match(htmlMissing.headers.get('content-type'),/text\/html/);
});
test('MCP get_resource cuts a page over 90,000 characters, says so and links the full file',async()=>{
  const {onRequest}=await modulePromise;
  const ask=async(e,name,args)=>(await(await onRequest({request:new Request('https://agent-tune.com/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rpc('tools/call',{name,arguments:args}))}),env:e})).json()).result;
  const long='# Long page\n\n'+'word '.repeat(30000);
  const big={ASSETS:{fetch:async url=>new URL(url).pathname.endsWith('.md')?new Response(long):env.ASSETS.fetch(url)}};
  const id=(await ask(env,'list_resources',{kind:'guide',limit:1})).structuredContent.resources[0].id;
  const out=(await ask(big,'get_resource',{id})).structuredContent;
  assert.equal(out.body.indexOf('\n\n[Cut at 90,000 of '+long.length+' characters. Full page: '+out.markdown+']'),90000);
  assert.ok(out.body.length<90200);assert.equal(out.total_chars,long.length);
});
