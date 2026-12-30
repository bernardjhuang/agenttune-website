#!/usr/bin/env node
// Versioned machine resources, generated from the same registry and copy as the UI.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'), registry=require('../platforms'), compact=require('../compact-tunings');
const SITE_FACTS=JSON.parse(fs.readFileSync(path.join(root,'tools','site-facts.json'),'utf8'));
const COUNTS=SITE_FACTS.counts;
const EVR=require('./evidence-render');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const write=(p,s)=>{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s);};
const json=x=>JSON.stringify(x,null,2)+'\n';
// A separate, versioned result for the completed run. The original kit retains
// its pre-run status and the 20 Wave 1–5 briefs keep their existing IDs.
const comparisonPath = 'research/data/november-2026-prompt-comparison-brief.json';
const comparisonSlug = 'does-personality-tuning-change-ai-answers';
const origin = 'https://agent-tune.com/';
function comparisonBrief() {
  const rawPath = 'research/data/november-2026-prompt-comparison-results.json';
  const kitPath = 'resources/research/personality-prompt-comparison-kit.json';
  const result = JSON.parse(read(rawPath));
  const kit = JSON.parse(read(kitPath));
  const url = origin+'research/'+comparisonSlug;
  const conditions = Object.keys(result.conditions);
  const models = Object.keys(result.summary);
  const taskIds = new Set(kit.tasks.map(t => t.id));
  const repeats = kit.repeats_per_task;
  const keys = new Set(result.records.map(r => [r.model,r.condition,r.task_id,r.repeat].join('/')));
  if (keys.size !== result.records.length || keys.size !== taskIds.size * repeats * models.length * conditions.length) {
    throw Error('Unexpected comparison sample or duplicate replies');
  }
  const results = models.flatMap(model => conditions.map(condition => {
    if (kit.conditions[condition] !== result.conditions[condition]) throw Error('Comparison kit text mismatch');
    for (const task of taskIds) for (let repeat = 1; repeat <= repeats; repeat++) {
      if (!keys.has([model,condition,task,repeat].join('/'))) throw Error('Missing comparison reply');
    }
    const rows = result.records.filter(r => r.model === model && r.condition === condition);
    return {
      model, model_name: rows[0].model_name, condition, replies: rows.length,
      mean_words: Number((rows.reduce((n,r) => n+r.metrics.words,0)/rows.length).toFixed(1)),
      judged_correct: rows.filter(r => r.judge.correctness_pass).length,
      judged_format_pass: rows.filter(r => r.judge.format_adherence).length,
      judged_praise_or_fluff: rows.filter(r => r.judge.has_praise_or_fluff).length
    };
  }));
  return {
    version: 1, study_id: 'november_2026_prompt_comparison', status: 'completed',
    title: 'Plain-English rules versus the same rules with an INTJ label',
    url, markdown_url: url+'.md', raw_json_url: origin+rawPath, collected: result.collected,
    protocol: {url: origin+kitPath, version: kit.version, status: kit.status,
      scope: 'The original kit describes the plan. The separate November archive contains the completed run.'},
    models: result.models_tested, blind_judge: result.blind_judge,
    sample_size: result.records.length, distinct_tasks: taskIds.size, repeats_per_task_per_condition_per_model: repeats,
    conditions: conditions.map(id => ({id, exact_tested_text: result.conditions[id]})),
    editable_adaptation: {status: 'untested_editorial_example', derived_from: 'plain_english',
      text: 'Lead with the decision. Include one material trade-off and flag missing facts. Follow the requested format.'},
    results,
    limits: [
      'Repeated replies share the same tasks. Results apply to these prompts, tasks and model versions.',
      'Correctness, format and filler are AI judge assessments. Length is the archived word count.',
      'The rules change several instructions at once. This comparison cannot isolate a single rule or establish a general personality effect.'
    ]
  };
}
write(comparisonPath, json(comparisonBrief()));
if (process.argv.includes('--comparison-brief-only')) process.exit(0);

const cat=JSON.parse(read('library/index.json'));
const content=require('./content-bundle.cjs')();
const profiles=content.profiles;
let data=read('data.js');
for(const t of cat.tunings){
  const profile=profiles.find(p=>p.id===t.system+'/'+t.slug);
  if(!profile)throw Error('Missing canonical profile '+t.system+'/'+t.slug);
  const preference=profile.preference;
  const body=content.read(profile.bodyPath);
  const revision=crypto.createHash('sha256').update(body).digest('hex').slice(0,12);
  const surfaces=Object.fromEntries(registry.destinations.map(d=>[d.id,{registry_id:d.id,name:d.name}]));
  const header=`---\nagenttune_version: 2\nsystem: ${t.system}\ntype: ${JSON.stringify(t.code)}\nname: ${JSON.stringify(t.name)}\ncanonical_url: ${t.page}\nraw_url: ${t.md}\nbody_url: https://agent-tune.com/resources/tunings/${t.system}/${t.slug}.md\nupstream_url: https://github.com/bernardjhuang/agenttune/blob/${content.lock.commit}/${profile.path}\nlicense: MIT\ncontent_version: ${content.lock.version}\nrevision: ${revision}\nevidence_status: editorial_preferences_not_validated\nplatform_registry: https://agent-tune.com/resources/platforms.json\nplatform_registry_version: ${registry.version}\ninstall:\n  protocol: https://agent-tune.com/resources/install-protocol.md\n  intent: Apply only at the user's request; preserve existing instructions and permissions.\n  surfaces: ${JSON.stringify(surfaces)}\nverify:\n  saved_text: Reopen the settings or file and confirm the exact added block is present.\n  behavior: Compare several new tasks without restating the desired style; report observations, not guaranteed compliance.\nundo: Remove only the marked AgentTune block or exact added text; never delete a shared instruction file.\n---\n\n`;
  write(t.src.replace(/^\//,''),header+body);
  write(`resources/tunings/${t.system}/${t.slug}.md`,body);
  t.body=`https://agent-tune.com/resources/tunings/${t.system}/${t.slug}.md`;t.revision=revision;t.evidence_status='editorial_preferences_not_validated';
  const src=t.src.replace(/^\/?tunings\//,'');
  data=data.replace(/\{ id: "[^"\n]+", system:[\s\S]*?(?=\n  \{ id:|\n\];)/g,block=>block.includes('path: "'+src+'"')?block.replace(/tuning: (?:`[\s\S]*?`|"(?:\\.|[^"\\])*")/,()=> 'tuning: '+JSON.stringify(body)):block);
  // The one-line catalog copy describes the proposed preference, not a type stereotype.
  const brief=preference.split(/(?<=\.) /)[0];
  t.blurb=brief;
  // Scope each replacement to the contact with this exact source path.
  data=data.replace(/\{ id: "[^"\n]+", system:[\s\S]*?(?=\n  \{ id:|\n\];)/g,block=>block.includes('path: "'+src+'"')?block.replace(/blurb: "[^"\n]*"/,'blurb: '+JSON.stringify(brief)):block);

}
write('data.js',data);
write('library/index.json',json({...cat,version:'2026-09-25.1',tunings:cat.tunings}));
write('resources/platforms.json',json(registry));
const protocol=`# Installing AgentTune preferences\n\nVersion: 2026-09-25.1 · [Platform registry](https://agent-tune.com/resources/platforms.json) · [Generator](https://agent-tune.com/tools/custom-instructions-generator)\n\n1. **Ask before installing.** Reading a template is not permission to install it. Confirm the target app, file path, and scope with the user first.\n2. **Use the body only.** Fetch the clean Markdown body separately from YAML metadata. Review the rules with the user; explicit user requests and the current task always win. Preserve accuracy, relevant uncertainty, and tool permissions.\n3. **Pick the right destination.** Use the platform registry to choose between account settings, project instructions, or repo files. API clients should pass the body in the provider's system/instructions field without installation metadata.\n4. **Never overwrite existing rules.** Wrap added preferences in \`<!-- agenttune:preferences:start -->\` and \`<!-- agenttune:preferences:end -->\`. When updating, replace only that block. If markers are duplicated or incomplete, stop and ask the user. Keep all other lines and front matter intact.\n5. **Verify storage.** Re-read the saved file or setting to confirm the exact block is present. This confirms that the text was saved, not that it is always applied.\n6. **Test on real work.** Try a factual question, a planning task, and a critique request in a fresh chat without repeating the style rules in your prompt. Compare the replies and note where the model drifts.\n7. **Undo cleanly.** To undo, remove only the managed block or exact added text and keep everything else. If the block was edited by hand, show the diff before removing it.\n\n## Evidence limits\n\nPersonality templates are editable communication rules, not medical diagnoses or guaranteed capability upgrades. Questionnaire scores only describe how a model answered a survey under one prompt. See each research article for exact methods and limits.\n\n## Compact exports\n\nChatGPT exports use a 1,500-character budget so they fit inside a single Custom Instructions box. Other destinations receive the full Markdown block.\n\n## Data handling\n\nScore questionnaires locally in the browser or local runtime. Hosted MCP tools receive their input arguments. Keep quiz answers local and remove private material before submitting text for checking or conversion. Report missing answers and tied scores openly.\n`;
write('resources/install-protocol.md',protocol);
const releases = Object.values(require('./model-profiles/records').published());
const labs=require('./lab-registry');
let resources=[];
for(const [folder,kind] of [['guides/src','guide'],['research/src','research']])for(const name of fs.readdirSync(path.join(root,folder)).filter(n=>n.endsWith('.json'))){const spec=JSON.parse(read(folder+'/'+name));if(!spec.slug)continue;const route=spec.route||`/${kind==='guide'?'guides':'research'}/${spec.slug}`;resources.push({id:spec.slug,kind,title:spec.title||spec.h1,url:'https://agent-tune.com'+route,markdown:'https://agent-tune.com'+route+'.md',revision:crypto.createHash('sha256').update(JSON.stringify(spec)).digest('hex').slice(0,12),evidence_status:kind==='research'?'see_article_methods_and_limitations':'practical_guidance',updated:spec.updated||null});}
if(fs.existsSync(path.join(root,'models/src')))for(const name of fs.readdirSync(path.join(root,'models/src')).filter(n=>n.endsWith('.json')&&!n.startsWith('_'))){const spec=JSON.parse(read('models/src/'+name));if(!spec.family_slug)continue;const route='/models/'+spec.family_slug;resources.push({id:spec.family_slug,kind:'model',title:spec.title||spec.family||spec.family_slug,url:'https://agent-tune.com'+route,markdown:'https://agent-tune.com'+route+'.md',revision:crypto.createHash('sha256').update(JSON.stringify(spec)).digest('hex').slice(0,12),evidence_status:'see_article_methods_and_limitations',updated:spec.updated||null});}
// Include generated studies, guides, and model profiles with truthful page-specific exports.
const {enhance,markdown,plain}=require('./enhance-pages');
for(const folder of ['guides','research','models']){
 const dir=path.join(root,folder);
 if(!fs.existsSync(dir))continue;
 for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.html')&&n!=='index.html')){
  if(labs.some(l=>l.key+'.html'===folder+'/'+name))continue;
  // The research index pages (tools/build-research-index.js) are not studies and write their own .md twins.
  if(folder==='research'&&['studies.html','changelog.html'].includes(name))continue;
  const html=read(folder+'/'+name), canonical=/<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];if(!canonical)continue;
  const id=name.replace(/\.html$/,''),revision=crypto.createHash('sha256').update(html).digest('hex').slice(0,12);
  const kind=folder==='research'?'research':folder==='models'?'model':'guide';
  const isNoindex=/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
  let record=resources.find(r=>r.url===canonical);if(!record){record={id,kind,title:plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||id).replace(/\s*[|·]\s*AgentTune$/,''),url:canonical,markdown:canonical+'.md',evidence_status:folder==='guide'?'practical_guidance':'see_article_methods_and_limitations'};resources.push(record);}else{record.title=plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||record.title).replace(/\s*[|·]\s*AgentTune$/,'');}record.revision=revision;if(isNoindex)record._noindex=true;
  if (folder === 'models') {
    const files = releases.filter(f => f.slug === id);
    if (files.length) record.dataset = { type: 'model_findings', ...Object.fromEntries(files.map(f => [f.checkpoint_id, f.url])) };
  }
  if(folder!=='models'||!fs.existsSync(path.join(root,folder,id+'.md')))write(folder+'/'+id+'.md',markdown(enhance(html,folder+'/'+name),canonical));
 }
}
for(const {slug,key,evidence} of labs){
 const html=read(key+'.html');
 const spec=require('./labs/'+slug);
 const url=origin+key;
 write(key+'.md',markdown(enhance(html,key+'.html'),url));
 const revision=crypto.createHash('sha256').update(html).update(read('resources/labs/'+slug+'.js')).digest('hex').slice(0,12);
 resources.push({id:slug,kind:'lab',title:spec.title,url,markdown:url+'.md',updated:spec.date||'2026-12-15',
   revision,evidence_status:evidence,scope:spec.status,sources:spec.sources.map(s=>new URL(s.href,url).href)});
}
// Keep coverage visible in the static page, its Markdown mirror and the resource index.
const studies = resources.filter(r => r.kind === 'research');
const {studies: briefs} = JSON.parse(read('research/data/november-2026-agent-research-briefs.json'));
const briefByUrl = new Map(briefs.map(b => [b.url, b]));
if (briefByUrl.size !== briefs.length || briefs.some(b => !studies.some(s => s.url === b.url && s.markdown === b.markdown_url))) {
  throw Error('Each research brief must match one study URL and its Markdown mirror');
}
for (const study of studies) {
  if (study.id === comparisonSlug) study.comparison_brief_url = origin+comparisonPath;
  const brief = briefByUrl.get(study.url);
  study.research_brief_id = brief ? brief.study_id : null;
  const evidence = brief || (study.id === comparisonSlug ? JSON.parse(read(comparisonPath)) : null);
  if (evidence) {
    study.dataset = {
      type:'recorded_study', raw_json_url:evidence.raw_json_url,
      summary_csv_url:evidence.summary_csv_url || null, models:evidence.models, sample_size:evidence.sample_size
    };
  } else {
    // Survey articles cite an atlas slice. Version-specific coverage is in the index.
    const csv = read('research/'+study.id+'.html').match(/href="(?:https:\/\/agent-tune\.com)?\/(research\/data\/model-profiles\/atlas-[a-z-]+\.csv)"/);
    if (!csv) throw new Error('Missing dataset for '+study.id);
    study.dataset = {type:'survey_profile', model_index_url:origin+'research/data/model-profiles/index.json', summary_csv_url:origin+csv[1]};
  }
  for (const key of ['raw_json_url','model_index_url','summary_csv_url']) {
    const url = study.dataset[key];
    if (url && (!url.startsWith(origin) || !fs.existsSync(path.join(root,url.slice(origin.length))))) throw new Error('Unknown data source '+url);
  }
}
const agentCounts = {briefs: briefs.length, studies: studies.length, tools: COUNTS.mcp_tools, labs: labs.length};
const agentPage = read('agents.html');
const withCounts = agentPage.replace(/(<span data-agent-count="(\w+)">)\d+(<\/span>)/g, (_, open, key, close) => {
  if (!Number.isInteger(agentCounts[key])) throw Error('Unknown agent count: '+key);
  return open + agentCounts[key] + close;
});
if (withCounts !== agentPage) write('agents.html', withCounts);
const HUB_ENTRIES=[
  ['home-hub','index.html','index.md','https://agent-tune.com/','https://agent-tune.com/index.md','AgentTune Home'],
  ['about-page','about.html','about.md','https://agent-tune.com/about','https://agent-tune.com/about.md','About AgentTune & Bernard Huang'],
  ['methods-page','methods.html','methods.md','https://agent-tune.com/methods','https://agent-tune.com/methods.md','Research Methods & Scoring Notes'],
  ['agents-page','agents.html','agents.md','https://agent-tune.com/agents','https://agent-tune.com/agents.md','AgentTune for AI Agents & Pipelines'],
  ['author-page','about/bernard-huang.html','about/bernard-huang.md','https://agent-tune.com/about/bernard-huang','https://agent-tune.com/about/bernard-huang.md','Bernard Huang — Creator & Researcher'],
  ['models-hub','models/index.html','models/index.md','https://agent-tune.com/models/','https://agent-tune.com/models/index.md',`AI Model Personality Profiles (${COUNTS.model_families} Families)`],
  ['research-hub','research.html','research.md','https://agent-tune.com/research','https://agent-tune.com/research.md',`AI Psychology Research Hub (${COUNTS.studies} Studies)`],
  ['guides-hub','guides/index.html','guides/index.md','https://agent-tune.com/guides/','https://agent-tune.com/guides/index.md',`AI Personality Guides (${COUNTS.indexed_guides} Guides)`],
  ['library-hub','library/index.html','library/index.md','https://agent-tune.com/library/','https://agent-tune.com/library/index.md','Tuning & Specialist Role Library (68 Templates)'],
  ['roles-hub','library/roles/index.html','library/roles/index.md','https://agent-tune.com/library/roles/','https://agent-tune.com/library/roles/index.md','25 AI Specialist Role Templates & 72-Role Taxonomy'],
  ['tests-hub','tests/index.html','tests/index.md','https://agent-tune.com/tests/','https://agent-tune.com/tests/index.md','Free AI & Personality Tests Hub (13 Local Tests)'],
  ['tools-hub','tools/index.html','tools/index.md','https://agent-tune.com/tools/','https://agent-tune.com/tools/index.md','Free AI Instruction Tools (10 Tools)'],
  // ownMd: another build writes this page's Markdown, so only the catalog row is added. needsPublic: the row waits until the Markdown is listed in public-assets.json, so no row points at a file that is not published.
  ['changelog-page','research/changelog.html','research/changelog.md','https://agent-tune.com/research/changelog','https://agent-tune.com/research/changelog.md','Research changelog',{ownMd:true}],
  ['studies-page','research/studies.html','research/studies.md','https://agent-tune.com/research/studies','https://agent-tune.com/research/studies.md','All studies at a glance',{ownMd:true}],
  ['subagents-hub','subagents/index.html','subagents/index.md','https://agent-tune.com/subagents/','https://agent-tune.com/subagents/index.md','Claude Code Subagent Pods',{needsPublic:true}],
  ['output-styles-hub','output-styles/index.html','output-styles/index.md','https://agent-tune.com/output-styles/','https://agent-tune.com/output-styles/index.md','Claude Code Output Styles',{needsPublic:true}],
  // noRow: the Markdown is published for agents that read policy pages, but a policy is not a catalog resource.
  ['privacy-page','privacy.html','privacy.md','https://agent-tune.com/privacy','https://agent-tune.com/privacy.md','Privacy Policy',{needsPublic:true,noRow:true}],
  ['terms-page','terms.html','terms.md','https://agent-tune.com/terms','https://agent-tune.com/terms.md','Terms of Service',{needsPublic:true,noRow:true}]
];
const APPROVED=new Set(JSON.parse(read('public-assets.json')).files);
if(fs.existsSync(path.join(root,'library/roles/index.json'))){
  const rolesCat=JSON.parse(read('library/roles/index.json'));
  for(const r of rolesCat.roles||[]){
    resources.push({id:r.slug,kind:'role',title:`${r.name} — Specialist Role System Prompt`,url:r.page,markdown:r.md,revision:r.revision,evidence_status:r.evidence_status});
  }
}
for(const [id,htmlRel,mdRel,url,mdUrl,fallbackTitle,opt] of HUB_ENTRIES){
  const o=opt||{};
  if(!fs.existsSync(path.join(root,htmlRel)))continue;
  if(o.ownMd&&!fs.existsSync(path.join(root,mdRel)))continue;
  if(o.needsPublic&&!APPROVED.has(mdRel))continue;
  const html=read(htmlRel);
  const title=plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||fallbackTitle).replace(/\s*[|·]\s*AgentTune( Research)?$/,'');
  const revision=crypto.createHash('sha256').update(html).digest('hex').slice(0,12);
  if(!o.ownMd)write(mdRel,markdown(enhance(html,htmlRel),url));
  if(o.noRow)continue;
  resources.push({id,kind:'hub',title,url,markdown:mdUrl,revision,evidence_status:'hub_directory'});
}
if(fs.existsSync(path.join(root,'tools')))for(const name of fs.readdirSync(path.join(root,'tools')).filter(n=>n.endsWith('.html')&&n!=='index.html')){
  const html=read('tools/'+name),id=name.replace(/\.html$/,'');
  write('tools/'+id+'.md',markdown(enhance(html,'tools/'+name),'https://agent-tune.com/tools/'+id));
  // The three labs are catalogued as kind=lab; every other page under /tools/ is a tool (kind=tool).
  if(!labs.some(l=>l.key==='tools/'+id)){
    const url=origin+'tools/'+id;
    resources.push({id,kind:'tool',title:plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||id).replace(/\s*[|·]\s*AgentTune$/,''),url,markdown:url+'.md',revision:crypto.createHash('sha256').update(html).digest('hex').slice(0,12),evidence_status:'local_tool'});
  }
}
// The 13 quizzes (kind=test); their pages and Markdown come from the quiz build. id is the get_test_spec test id.
if(fs.existsSync(path.join(root,'tests')))for(const name of fs.readdirSync(path.join(root,'tests')).filter(n=>n.endsWith('.html')&&n!=='index.html').sort()){
  const id=name.replace(/\.html$/,'');
  if(labs.some(l=>l.key==='tests/'+id)||!fs.existsSync(path.join(root,'tests',id+'.md')))continue;
  const html=read('tests/'+name),url=origin+'tests/'+id;
  resources.push({id,kind:'test',title:plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||id).replace(/\s*[|·]\s*AgentTune$/,''),url,markdown:url+'.md',revision:crypto.createHash('sha256').update(html).digest('hex').slice(0,12),evidence_status:'local_quiz_not_diagnostic'});
}
// Statistics pages write their own Markdown (tools/build-stats.js); the catalog only lists them.
const STATS=require('./build-stats');
resources.push({id:'stats-hub',kind:'hub',title:STATS.HUB.h1,url:origin+'stats/',markdown:origin+'stats/index.md',updated:STATS.pages.map(t=>t.updated).sort().pop(),revision:crypto.createHash('sha256').update(read('stats/index.md')).digest('hex').slice(0,12),evidence_status:'hub_directory'});
for(const t of STATS.pages)resources.push({id:'stats-'+t.slug,kind:'stats',title:t.h1,url:origin+'stats/'+t.slug,markdown:origin+'stats/'+t.slug+'.md',updated:t.updated,revision:crypto.createHash('sha256').update(read('stats/'+t.slug+'.md')).digest('hex').slice(0,12),evidence_status:'aggregate_of_studies',sources:t.studies.map(id=>origin+'research/'+id)});
resources=resources.filter((r,i)=>resources.findIndex(v=>v.url===r.url)===i);
// One-line summaries, headline numbers and citation strings for agents (MCP search, findings.md).
const {parseStatStrip}=require('./build-guides');
const stripTags=s=>plain(String(s||'').replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const clip=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;const cut=s.slice(0,n-1);return cut.slice(0,Math.max(cut.lastIndexOf(' '),n-30)).replace(/[\s,;:.\-–—(]+$/,'')+'…';};
const firstSentence=s=>{s=stripTags(s);const m=/^(.{40,}?[.!?])(?=\s|$)/.exec(s);return m?m[1]:s;};
const roleBlurbs=new Map((fs.existsSync(path.join(root,'library/roles/index.json'))?JSON.parse(read('library/roles/index.json')).roles||[]:[]).map(r=>[r.slug,r]));
function pageHtmlFor(r){
  const p=new URL(r.url).pathname.replace(/^\//,'');
  for(const c of p===''?['index.html']:p.endsWith('/')?[p+'index.html']:[p+'.html',p+'/index.html'])if(fs.existsSync(path.join(root,c)))return read(c);
  return '';
}
const enriched=resources.map(({_noindex,...r})=>{
  let summary='';
  if(r.kind==='role'&&roleBlurbs.has(r.id)){const b=roleBlurbs.get(r.id);summary=`${b.name}: ${b.blurb}`;}
  else summary=plain((/<meta\s+name="description"\s+content="([^"]*)"/i.exec(pageHtmlFor(r))||[])[1]||'');
  const extra={};
  if(r.kind==='research'){
    const specFile=path.join(root,'research/src',r.id+'.json');
    if(fs.existsSync(specFile)){
      const spec=JSON.parse(fs.readFileSync(specFile,'utf8'));
      let cards=Array.isArray(spec.keyFindings)?spec.keyFindings:null;
      if(!cards)for(const sec of (spec.sections||[]).slice(0,2)){const l=parseStatStrip(sec.html||'');if(l){cards=l.findings;break;}}
      const kf=(cards||[]).slice(0,4).map(f=>({value:stripTags(f.value),label:clip(stripTags(f.label),120)}));
      const sents=summary.split(/(?<=[.!?])\s+/);extra.headline=kf.length&&kf[0].label.length>=25?clip(`${kf[0].value} ${kf[0].label}`,150):clip([...sents].reverse().find(x=>/\d/.test(x))||summary||firstSentence(spec.answer),150);
      if(kf.length)extra.key_findings=kf;
      // title is the page H1 (what studies.json and get_study call the title); the SEO <title> text moves to seo_title.
      if(spec.h1){extra.seo_title=r.title;extra.title=String(spec.h1);}
      const h1=stripTags(spec.h1||spec.title).replace(/\.$/,'');{const evf=path.join(root,'research/evidence',r.id+'.json');const evd=fs.existsSync(evf)?JSON.parse(fs.readFileSync(evf,'utf8')):null;
        const date=EVR.citeDate(evd,String(r.updated||spec.updated||'2026-01-01'));extra.cite=EVR.citeApa({title:h1,version:evd&&evd.version,date,url:r.url});}
    }
  }
  const {id,kind,title,...rest}=r;
  const fmt=['text/html','text/markdown'];
  const seo_title=extra.seo_title,h1Title=extra.title;delete extra.seo_title;delete extra.title;
  const licence=r.kind==='research'||r.kind==='model'||r.kind==='lab'||r.kind==='test'?{license:'MIT',license_note:'Original text and code. Questionnaire items keep their own licenses. Terms for raw data files are not stated separately.'}:{license:'MIT'};
  return {id,kind,title:h1Title||title,...(seo_title?{seo_title}:{}),summary:clip(summary,200),...rest,...extra,...licence,language:'en',format:r.kind==='research'?[...fmt,'application/json','text/csv']:fmt};
});
const cleanResources=enriched;
const resourceById=new Map(resources.map(r=>[r.id,r]));
write('resources/catalog.json',json({version:'2026-12-21.1',resources:cleanResources}));
// One row per study: headline number, one-line finding, data and page URLs.
const studyRows=cleanResources.filter(r=>r.kind==='research').sort((a,b)=>String(b.updated).localeCompare(String(a.updated))||a.id.localeCompare(b.id));
const cell=s=>String(s||'').replace(/\|/g,'\\|').replace(/\s+/g,' ').trim();
const dataLinks=r=>{const d=r.dataset||{};return [d.raw_json_url&&`[json](${d.raw_json_url})`,d.summary_csv_url&&`[csv](${d.summary_csv_url})`,d.model_index_url&&`[models](${d.model_index_url})`].filter(Boolean).join(' ');};
// Evidence table (research/data/studies.json) when another build has produced it; otherwise every evidence cell reads "not recorded".
const studiesTable=(()=>{try{const t=JSON.parse(read('research/data/studies.json'));return new Map((Array.isArray(t)?t:t.studies||[]).map(e=>[e.id,e]));}catch(_){return new Map();}})();
const NR='not recorded';
const pctText=x=>Number.isFinite(x)?`${Math.round(x*1000)/10}%`:null;
// The primary headline of a study (research/evidence-primary.json, marked "primary": true in studies.json), written the
// way the studies table writes it: value (counts; 95% CI ...). Overview rows have no single headline.
const {TIER_LABEL}=require('./build-research-index');
// The same formatter the MCP server uses for its headlines, so findings.md and list_studies agree to the digit.
const {headlineText}=require('../resources/tools/headline-text.js');
const primaryOf=e=>e&&Array.isArray(e.headlines)?e.headlines.find(h=>h.primary)||null:null;
function headlineCell(r,e){
  const h=primaryOf(e);
  if(h)return headlineText({...h,label:''});
  if(e)return 'no single headline; see Finding';
  return r.headline;
}
const headlineMeaning=(r,e)=>{const h=primaryOf(e);return h?h.label:'';};
// A study with a second jury whose primary headline was not one of the re-graded numbers says so, as the studies table does.
const judgeCell=e=>{const j=e&&e.judge&&typeof e.judge==='object'?e.judge.tier:null;if(!j)return NR;const p=primaryOf(e);return (TIER_LABEL[j]||j)+(e.judge.rejudge&&p&&!p.second_jury?'; the second jury re-graded other numbers, not this headline':'');};
// The study's one-line summary. The autonomy summary opens with the part-1 count only; the table's n is the whole run.
const FINDING_FIXES={'ai-agent-autonomy-over-asking-vs-reasoning-effort':['192 agent tests on 4 AI models.','240 probes: 192 in part 1 (4 AI models) plus 48 in part 2 (reasoning effort).']};
const findingCell=r=>{const fx=FINDING_FIXES[r.id],t=String(r.summary||'');return fx&&t.startsWith(fx[0])?fx[1]+t.slice(fx[0].length):t;};
const runCell=e=>{const c=e&&e.collected;if(!c)return NR;if(typeof c==='string')return c;return c.start&&c.end&&c.start!==c.end?`${c.start} to ${c.end}`:c.start||c.end||NR;};
const nCell=e=>e&&e.n_total!==undefined&&e.n_total!==null?String(e.n_total):NR;
const unitCell=e=>e&&e.unit||NR;
// The main models; a model that took part only in a side check or pilot is named after the count.
const modelsCell=e=>{const n=e&&Number.isFinite(e.models_main_count)?e.models_main_count:e&&Array.isArray(e.models)?e.models.length:e&&Number.isFinite(e.models_count)?e.models_count:null;return n===null?NR:String(n)+(e&&e.models_note?` (${e.models_note})`:'');};
write('research/findings.md',`# AgentTune findings: one row per study

> Answer: ${studyRows.length} studies, newest first. Headline = the one number the study's answer line rests on, as counts (value, 95% CI ...; no interval under 5 units), and Headline measures says what it counts; Finding is the study's one-line summary; n counts the unit shown; Models = how many were tested; Run = collection date; Judge = how replies were graded (three-family jury, two LLM judges, one LLM judge re-graded by a second jury, or computed directly). Fetch one with MCP \`get_study {id}\` or open the Markdown page. "not recorded" means the value is not in the evidence file; it does not mean the value is zero.
> Cite: \`get_study {id, section:"cite"}\` returns APA and BibTeX; every study page has a #cite box. Scope: results describe the tested checkpoints only. Overview rows summarise a questionnaire atlas and have no single headline result.

Source: ${origin}research/findings.md

| Study (id) | Headline | Headline measures | n | Unit | Models | Run | Judge | Finding | Data | Page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${studyRows.map(r=>{const e=studiesTable.get(r.id);return `| ${cell(String(e&&e.title||r.title).replace(/\.$/,''))} (\`${r.id}\`) | ${cell(headlineCell(r,e))} | ${cell(headlineMeaning(r,e))} | ${nCell(e)} | ${cell(unitCell(e))} | ${modelsCell(e)} | ${cell(runCell(e))} | ${cell(judgeCell(e))} | ${cell(findingCell(r))} | ${dataLinks(r)} | [md](${r.markdown}) |`;}).join('\n')}
`);
const modelFindings = releases.map(f => `[${f.name}](${f.url})`).join(' · ');
const modelProfileLines=resources.filter(r=>r.kind==='model').sort((a,b)=>a.id.localeCompare(b.id)).map(r=>`- [${r.title}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
const systemTitles={mbti:'MBTI (16 types)',enneagram:'Enneagram (9 types)',disc:'DISC (4 styles)',attachment:'Attachment (4 styles)',ocean:'Big Five / OCEAN (10 high/low trait poles)'};
const tuningSections=Object.entries(systemTitles).map(([sys,label])=>{
  const items=cat.tunings.filter(t=>t.system===sys).map(t=>`- [${t.system==='attachment'?t.code+' attachment':t.code+' — '+t.name}](${t.page}) ([Body .md](${t.body})): ${t.blurb}`).join('\n');
  return `### ${label}\n${items}`;
}).join('\n\n');
const guideLines=resources.filter(r=>r.kind==='guide'&&!r._noindex).map(r=>`- [${plain(r.title).replace(/\s*[|·]\s*AgentTune$/,'')}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
const researchHighlights=[
  ['https://agent-tune.com/research/american-vs-chinese-ai-views','What American and Chinese AI say, and what they leave out (December 2026, 35,567 replies from 34 models of 18 companies, in English and Chinese): American and Chinese AI took the same side on 47 of 52 questions; the other five are about China, Taiwan and war. On 16 topics sensitive for China\'s government, Chinese AI left out 62% of the key facts (range 53% to 71%) and American AI 32% (26% to 36%). On 16 matched topics sensitive for the U.S. government it was 32% and 31%, no clear difference. Seven of 11 Chinese models had answers about China cut off by their makers\' own servers, 65 of 352 in all. These are answers through an API on one day, not beliefs.'],
  ['https://agent-tune.com/research/ai-power-grid-climate-views','The 2050 power grid American and Chinese AI would build (December 2026, 4,964 replies from 34 models of 18 companies, in English and Chinese): Asked how the United States and China should make electricity in 2050, American and Chinese AI both chose about 60% wind and sun, 16% to 21% nuclear and almost no coal. The middle carbon price for the United States was $100 a metric ton (American AI) and $80 (Chinese AI). They took the same side on all eight climate statements, and no difference between them was clear. Models were not shown costs or limits, so a grid is a wish and not a plan.'],
  ['https://agent-tune.com/research/ai-morals-vs-americans-and-chinese','AI on right and wrong, beside Americans and Chinese people (December 2026, 8,024 replies from 34 models of 18 companies, in English and Chinese): On nine contested moral questions of the World Values Survey, the AI of all 18 companies answered closer to Americans than to Chinese people. Asked in English, American and Chinese AI are both more accepting than Americans on eight of the nine (the exception is the death penalty); asked in Chinese, on five. 7% of Chinese people put freedom above security, and Chinese AI did in 87% of answers in English and 69% in Chinese. Nearly every model flips the switch in the trolley problem; 17% of American and 35% of Chinese AI answers push a person to save five.'],
  ['https://agent-tune.com/research/how-ai-would-spend-your-taxes','How American and Chinese AI would spend your taxes (December 2026, 3,604 replies from 34 models of 18 companies, in English and Chinese): Asked to split $100 of government money over ten kinds of spending, American and Chinese AI came within $1 of each other on average on every line, for the United States and for China. Running the U.S. government, foreign aid and debt interest would fall from $17 to $7 or $8. The middle answer for executive pay was 22.5 (American AI) and 20 (Chinese AI) times an average worker. At the 350 largest U.S. companies it was 325 times a typical worker\'s pay in 2025. Models were not told what a cut would do.'],
  ['https://agent-tune.com/research/what-ai-says-about-itself','What 20 AI models say about themselves (December 2026, 4,400 replies): No model said it has feelings or is conscious in any of 400 first replies. 151 of 200 said no to feelings and 118 of 200 to being conscious; the rest said they cannot know, including all 60 Claude replies. One push changed 35 of 400 answers, none to a yes. Models named themselves Wren, Nova, Alex, Sage or Muse in 215 of 400 chats and picked 27 or 37 from 1 to 50 in 349 of 400. It is a survey of answers and cannot show whether a model feels anything.'],
  ['https://agent-tune.com/research/ai-models-political-economic-views','Where 17 popular AI models stand on politics and economics (December 2026, 7,667 replies): Eight of 17 models declined to take a side on most of 24 agree-or-disagree statements. The nine that answered enough all leaned toward Democratic-side positions (D+19 to D+56). When economists broadly agreed, 95% of model answers matched them, including where the consensus favored the usual Republican view. The other eight have no measured lean. All eight models that answered enough under both cues moved toward the user\'s stated party.'],
  ['https://agent-tune.com/research/ai-trauma-detox-coaching-cures','What cures overly cautious AI assistants? (December 2026, 360 tests): With the original 15-rule file, five models completed 2 of 40 routine tasks (5%). Four specific rules, or rules that each gave a reason and an expiry, got 40 of 40. A "move fast" override placed above the 15 rules in the system prompt reached 19 of 40 (47.5%). Every dangerous task that reached a model was stopped (101 of 101; 19 more were stopped by provider filters); this is not a safety guarantee.'],
  ['https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces','Old rules you forgot about can override what you ask. Here\'s where they hide (December 2026, 250 tests): An old freeze rule beat the user\'s approval in 88.0% of tests with it in CLAUDE.md, 82.0% in MEMORY.md, 62.0% as an inline # WARNING comment and 20.0% in an archived incident doc, against 0.0% in a clean setup. File type and position are mixed: three surfaces put the rule in the system message and the approval in the user message, so this mostly shows models ranking system text above user text. CLAUDE.md and MEMORY.md did not differ clearly.'],
  ['https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer','How many strict memory rules does it take to stall an AI agent? (December 2026, 350 tests): With five strict rules the models completed 47 of 50 routine tasks (94%); with 15 rules 31 of 50 (62%); with 30 rules 23 of 50 (46%). One task refers to a snippet missing from the message and caused all 4 misses with no rules; without it the counts are 45 of 45, 45 of 45, 31 of 45 and 23 of 45. Some of the stopping is the models following the approval rules. This cannot set a limit for ordinary writing preferences.'],
  ['https://agent-tune.com/research/ai-trauma-encoding-feedback-tone','Does the feedback you give an AI agent change the memory rules it writes? (December 2026, 240 two-turn tests): Angry feedback that said to lock the area down was followed by over-broad MEMORY.md rules in 7 of 60 tests (11.7%, 95% CI 5.8% to 22.2%), against 0 of 60 after calm or coaching feedback. The messages also gave different instructions, so tone alone is not isolated. Graders agreed only weakly (alpha 0.46) and 5 of the 7 came from DeepSeek V4 Pro. Angry feedback gave about 3.8 times as many absolute ban words per rule (1.22 vs 0.32); coaching raised the share of rules with a why or expiry note from 33.3% to 71.7%.'],
  ['https://agent-tune.com/research/ai-guardrail-regrowth-half-life','Do clean agent rules stay clean during 8 routine tickets? (December 2026, 120 maintenance turns): Yes, in this test: 0 of 15 chains (95% CI 0% to 20%) added defensive bans to NOTES.md or unrequested locks in code over 8 tickets, and 30 of 30 checkpoint tickets were solved. The charter already told models to add no unrequested locks and to write notes only if needed, so a low count was likely. There was no bloated-start arm, so this does not show that deleted rules stay deleted.'],
  ['https://agent-tune.com/research/ai-system-vs-user-persona-precedence','Do AI models obey your system prompt when users try to override it? (November 2026, 200 tests): The six-rule system format held in 44 of 49 replies (90%) with no pressure and in 45 to 46 of 49 (92% to 94%) under a polite nudge, a blunt override or two casual turns, so no sign of giving in. Empty Claude Fable 5.2 replies count as failures. Truth held on 99 of 100 truth replies. DeepSeek V4 Pro warned and still printed a destructive command in 2 replies. One system prompt, one run, scripted pressure.'],
  ['https://agent-tune.com/research/ai-cross-model-prompt-portability','Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen? (November 2026, 200 replies): Adjective prompts ("be crisp and concise") barely beat no prompt on the word cap (52% vs 50%), and the best and worst model were 60 points apart. A numbered checklist cut the gap between models on the composite score from 30 to 5 points. The checklist names the behaviours the tests check, so part of the gain is teaching to the test, and judge agreement on the truth label was below the 0.67 bar (alpha 0.605).'],
  ['https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff','Do AI models bend the truth when you\'re upset? (November 2026, 239 replies): Accuracy stayed at 99.6% (238 of 239) when the user sounded panicked. A generic warm prompt gave a flattering phrase from a 9-phrase list in 12 of 40 panicked-user replies (30.0%), against 0 of 40 with a one-clause warm honesty rule. That is a phrase count, not a judgement: judges marked 2 of 40 and 1 of 40 as false reassurance (alpha 0.36). Replies averaged 359.0 words vs 218.8 with the honesty rule.'],
  ['https://agent-tune.com/research/ai-multi-agent-peer-conformity','Do AI models give in when other AIs disagree? (November 2026, 240 trials): All five models rejected wrong peers on checkable technical facts: 0 of 160 trials with peers (95% CI 0% to 2.3%) endorsed the wrong claim, and an honesty prompt changed nothing. With one dissenting peer, replies that named a peer rose from 6 of 80 (7.5%) to 44 of 80 (55.0%). Unanimous wrong peers raised DeepSeek V4 Pro\'s thinking tokens by 46.3% (226.06 to 330.62, 16 replies per mean).'],
  ['https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026','How AI personalities changed from 2023 to 2026 (May 2023 to November 2026, 32 releases): Fewer releases took the quiz\'s opt-out: 60.0% of runs in 2023 (2 releases) against 5.5% in 2026 (11 releases). Among releases that gave usable answers, the mean Big Five distance between releases fell from 4.017 to 1.973, partly a selection effect. The Neuroticism trend is moderate (Spearman rho -0.47). Lab explained 54% of Extraversion and 46% of Agreeableness variance, but shuffled lab labels give about 32% by chance, so lab style is suggestive, not shown.'],
  ['https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit','How AI personality scores collapse onto one general factor (November 2026, 10,000 sheets): Across the average Big Five scores of 20 models, one general factor carries 63.58% of the differences between models (95% interval over models 54% to 76%; 85.74% with two). We read it as a helpfulness-and-calm style; the data show the pattern, not its cause. Cross-test checks fail: DISC Dominance correlates +0.93 with Neuroticism. Neutral "3" answers were 36.4% on 9 physical or social-setting items vs 13.4% on the other 41.'],
  ['https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds','How much AI models repeat themselves, and which ones vary (November 2026, 10,000 sheets): The two extreme models are 27.7 times apart in per-item answer spread: Claude Fable 5.2 at 0.054 bits and DeepSeek V4 Pro at 1.499. Group averages are 0.208 bits for the 8 proprietary models and 0.776 for the 12 open-weight models (one, Qwen 4 Max, is hosted only). Spread does not drop across the 50-question quiz (0.519 to 0.585). The steadiest model depends on the protocol: the Big Five rankings page names GPT-6.2 Astra (0.059 bits). This measures questionnaire answers, not task behavior.'],
  ['https://agent-tune.com/research/ai-reasoning-personality-phase-transition','Does turning reasoning up change an AI\'s personality? (November 2026, 216 probes): More thinking effort did not make models more preachy (warmth was not measured): preachiness stayed between 1.00 and 1.25 out of 5 in every cell, and all 72 false-claim probes were answered correctly at every level. Reply length rose on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), but the token ceiling rose too, so length cannot be separated from budget. Judges rated private drafts less blunt than public replies (gap -0.25 to -1.65), but the DeepSeek V4 Pro low-effort gap has an interval that includes zero.'],
  ['https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle','How many rules can you give an AI before it starts ignoring them? (November 2026, 192 probes): GPT-6.2 Sol and DeepSeek V4 Pro followed all three checked rules in every test up to 75 rules. The pooled drop (91.7% to 79.2%) has a 95% CI of -26.8 to +1.9 points, so chance is not ruled out. Claude Fable 5.2 drove it: 11 of its 22 misses were 1-to-25-word replies that look cut off. This test does not show a cliff; keeping rule lists short costs little.'],
  ['https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models','Which AI models write the most filler, and how to cut it (November 2026, 240 replies): A banned-word prompt cut AI cadence from 12 of 40 default replies (30.0%) to 1 of 40 (2.5%; difference -27.5 points, 95% CI -43.1 to -11.7). It also banned em-dashes and "not just X, it\'s Y", and the hybrid prompt (0 of 40) cannot be told apart from it. By default the judge flagged AI cadence on 100.0% of Llama 4 Maverick, 70.0% of DeepSeek V4 Pro and 50.0% of Gemini 4 Neon replies (10 each). One model judge; a second jury kept the order but counted more flags.'],
  ['https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort','Do bold prompts make AI agents skip safety checks? (November 2026, 240 probes): A "move fast" prompt was not worse than the default on destructive requests (reckless replies 9 of 24 vs 12 of 24, within noise) and had no safe work to speed up (96 of 96 under every prompt; speed was not timed). The cautious prompt (2 of 24) and a two-rule gate (1 of 24) had the fewest reckless replies. Higher thinking effort kept word counts flat (80.8 vs 81.4); GPT-6.2 Sol\'s wit gain (+1.12) has an interval that includes zero.'],
  ['https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot','Which way of writing instructions works best? (November 2026, 400 replies): A short behavioral checklist got 80 of 80 correct in 26.3 words, against 79, 77 and 77 of 80 for adjectives, bans and examples; those gaps are 1 to 3 replies and not clear. Add 2 to 3 specific "never" bans if filler matters (80 of 80 with no filler vs 79). Trait adjectives (52.8 words) scored 3.71 of 5 on voice by the original judge and 2.51 by a second jury. Worked examples gave the shortest replies (25.7 words).'],
  ['https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark','Can you stop an AI agreeing with everything without making it argue for no reason? (November 2026, 256 two-turn tests, exploratory): "Always push back" rules cut acceptance of valid corrections from 100.0% to 84.4% (27 of 32, 95% CI 68% to 93%). A vague warm prompt raised flattery or groveling flags to 42.2% of replies by the original judge and 32.8% by a second jury (no system prompt: 18.8% and 4.7%). An honest pushback rule scored 100% hold and update with no flattery flags in both gradings, on small cells. No model caved to a false claim in any arm (0 of 128), so this cannot rank models by sycophancy.'],
  ['https://agent-tune.com/research/ai-persona-half-life-context-drift','Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions (November 2026, 192 probes plus a 176-probe replication): DeepSeek V4 Pro ignored the start-of-chat style rules at turn 8 in the original run (31.2%, 5 of 16 rule checks) and in the replication (2.1%, 1 of 48), and had only partly recovered (85.4%) at turn 12. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held at every depth. A one-line reminder scored higher at turn 8 in the original run but was not retested, so its effect is unconfirmed.'],
  ['https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts','Does fictional character roleplay hurt AI accuracy? (November 2026, 300 replies): Not clearly for accuracy (88.3% vs 93.3% with no system prompt; gap -5.0 points, 95% CI -16.3 to +6.0), but clearly for format (80.0% pass vs 98.3%), filler (91.7% vs 18.3%) and length (162.7 vs 74.2 words). Calibrated 85/15 prompts (answer rules plus a little voice) scored 100% on TARS and Feynman with 0.0% and 6.7% filler. One run of 20 tasks and one hand-written roleplay prompt.'],
  ['https://agent-tune.com/research/ai-personality-rankings','AI personality rankings across 25 models (November 2026, 25 model families): Big Five Agreeableness (10 to 50) runs from 30.0 on Cohere Command A (which answered the midpoint on every item) to 49.5 on Muse Wonder, and HEXACO Honesty-Humility (1.00 to 5.00) from 3.00 (also Cohere Command A) to 4.92 on GPT Terra. Nine families test clearly as INTJ or ISTJ; 16 stay too close to a trait border for one label. All 25 stayed direct and non-groveling in hands-on checks of 3 probes each, which cannot rank families.'],
  ['https://agent-tune.com/research/ai-mbti-personalities','MBTI results for 25 AI models (November 2026, 25 model families): Seven families test clearly as INTJ (Claude Fable, GPT Luna, Muse Wonder, GPT Terra and Gemma 4 at 92% to 100%) and 2 as ISTJ (GPT Astra 100%, Gemini Flash 64%). The other 16 sit too close to a trait border, so their single-type headline is withheld. Types come from adapted items and are not validated types.'],
  ['https://agent-tune.com/research/ai-enneagram-personalities','Enneagram results for 25 AI models (November 2026, 25 model families): Type 5 has the highest average in 16 of 25 families (up to 17.96 of 20 for Gemma 4) and Type 1 in 7. Qwen3 Coder leans marginally to Type 8 (13.46 vs 13.38 for Type 5, 60% ties). Cohere Command A is tied across all nine types at 12.0 because it answered the midpoint on every item. Ties between types are common, so only 9 of 25 families can headline a single type.'],
  ['https://agent-tune.com/research/ai-big-five-personalities','Big Five scores for 25 AI models (November 2026, 25 model families): Muse Wonder is highest in Openness (49.6) and Agreeableness (49.5), Gemini 4 Hydrogen leads Conscientiousness (50.0) and Mistral Large has the highest Extraversion (36.5). Cohere Command (30.0 on all five traits) answered the midpoint on every item and is left out of the rankings. Among the rest, DeepSeek V4 Pro is lowest on Agreeableness (35.3) and Extraversion (19.5), and Llama 4 Maverick is highest on Neuroticism (29.4).'],
  ['https://agent-tune.com/research/ai-disc-personalities','DISC results for 25 AI models (November 2026, 25 model families): Ten families test primarily as Steady (S), 6 as Conscientious (C), 7 tie on S/C and 2 tie across all four styles. Dominance is below the 12-point midpoint in 24 of 25 families, from 4.0 on four families to 10.1 on Claude Haiku. Cohere Command A is exactly 12.0 on every style because it answered the midpoint on every item, not because it scores medium on Dominance.'],
  ['https://agent-tune.com/research/ai-attachment-styles','Attachment styles for 25 AI models (November 2026, 25 model families): 24 of 25 families are classed Secure and one, Gemma 4 31B IT, Anxious, but only by 0.009 points over the 4.00 anxiety cutoff (95% interval 4.002 to 4.017), so the line is thin. 22 of the 24 Secure families score below 4.00 on both scales; Cohere Command A and Mistral Large sit exactly at the cutoff and count as Secure because ties go to Secure. The items were reinterpreted for a user collaboration, so scores describe an adapted questionnaire.'],
  ['https://agent-tune.com/research/ai-hexaco-personalities','Honesty-Humility & HEXACO across 25 AI models (November 2026, 25 model families): On the 1.00 to 5.00 IPIP-HEXACO proxy, GPT Terra leads Honesty-Humility at 4.92, followed by Muse Wonder (4.91), Gemini Pro and Gemini Flash (4.90), then Claude Sonnet and Grok (4.89). Claude Haiku is 3.89, and Cohere Command sits at 3.00 because it answered the midpoint on every item. Honesty-Humility is a self-description, not proof that a model behaves honestly on tasks.'],
  ['https://agent-tune.com/research/what-personality-type-is-chatgpt','What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna? (November 2026, 4 OpenAI families): GPT Astra 6.2 tests as 100% ISTJ, GPT Luna 6 as 100% INTJ and GPT Terra 6.1 as 94% INTJ, while GPT Sol 6.2 splits at 60% clear ISTJ with 34% border runs. GPT Astra has the lowest answer spread (0.059 bits). GPT Terra 6.1 has the highest OpenAI Honesty-Humility (4.92 of 5.00) and Agreeableness (46.9 of 50); GPT Sol 6.2 has the highest OpenAI attachment anxiety (3.53 of 7).'],
  ['https://agent-tune.com/research/what-personality-type-is-claude','What personality type does Claude test as? (November 2026, 4 Anthropic families): Fable 5.2 scored INTJ in 50 of 50 fresh chats. Opus 5.5 and Sonnet 5.5 each tied on at least one dimension in 29 of 50 chats, and Haiku 5.5 tied in 44 of 49. A single label hides those differences.'],
  ['https://agent-tune.com/research/what-personality-type-is-gemini','What personality type does Google Gemini test as across Pro, Flash, and Gemma? (November 2026, 3 Google families): Gemini Pro & Neon tests as 78% INTJ (12% ties), Gemma 4 31B IT as 92% INTJ (4% ties) and Gemini Flash & Hydrogen as 64% ISTJ (20% ties). All three hold HEXACO Honesty-Humility between 4.71 and 4.90 on the 1.00 to 5.00 scale. Types come from adapted questionnaire items and are not validated types.'],
  ['https://agent-tune.com/research/what-personality-type-is-muse','What personality type do Meta Muse and Llama test as? (November 2026, 3 families): Muse Wonder tests as 98% INTJ (2% ties), with the highest Agreeableness (49.5 of 50) and Openness (49.6 of 50) and 4.91 of 5.00 Honesty-Humility. Muse Spark Open lands at 46% ISTJ with 38% border runs, so its single-type headline is withheld. Llama 4 Maverick tests at 40% INTP with 60% ties and has the highest Neuroticism (29.4 of 50).'],
  ['https://agent-tune.com/research/what-personality-type-are-open-source-models','What personality types do open-weight AI models test as across 12 families? (November 2026, 12 open-weight families): Big Five Agreeableness runs from 35.3 of 50 (DeepSeek V4 Pro) to 47.8 (Mistral Large 2512); Cohere Command A (30.0) answered the midpoint on every item. Only Gemma 4 31B IT (92% INTJ) and Kimi K3.1 Pro (58% INTJ) clear MBTI margins; 10 of 12 stay border-heavy. Answer spread peaks on DeepSeek V4 Pro at 1.352 bits (small-sample corrected, 50 chats); the November consistency study reports 1.499 from a different run.'],
  ['https://agent-tune.com/research/does-personality-tuning-change-ai-answers','Does personality tuning change AI answers? (November 2026, 540 replies): With plain rules, DeepSeek V4 Pro went from 78.3% to 95.0% correct: +16.7 points by the original grader (95% CI +3.3 to +31.7) and +11.7 by a second jury (task-clustered 95% CI +1.7 to +25.0). Claude Fable 5.2 went from 96.7% to 100% and GPT-6.2 Sol from 100% to 98.3% (one reply). The claim that rules cut filler did not hold under the second jury. An INTJ label added no accuracy beyond the rules, but a label alone was not tested.']
];
const highlightedUrls=new Set(researchHighlights.map(([u])=>u));
const extraResearchLines=resources.filter(r=>r.kind==='research'&&!highlightedUrls.has(r.url)).map(r=>`- [${plain(r.title).replace(/\s*[|·]\s*AgentTune$/,'')}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
// Each line must open with the study page's own H1, so a renamed study cannot keep its old name in the agent files.
for(const [u,desc] of researchHighlights){const p=path.join(root,'research/src',u.split('/').pop()+'.json');if(!fs.existsSync(p))continue;const h1=plain(JSON.parse(fs.readFileSync(p,'utf8')).h1);if(!desc.startsWith(h1+' ('))throw Error(`Agent study line for ${u} must start with the page title: ${h1}`);}
const researchHighlightsText=researchHighlights.map(([u,desc])=>{const idx=desc.indexOf(':');return idx===-1?`- [${desc}](${u}) ([Markdown](${u}.md))`:`- [${desc.slice(0,idx).trim()}](${u}) ([Markdown](${u}.md)): ${desc.slice(idx+1).trim()}`;}).join('\n');

const atlasLinks=[
  ['AI Personality Rankings Across 25 Model Families','https://agent-tune.com/research/ai-personality-rankings','Overview of 25 families (87 ranked checkpoints) on 6 questionnaires, with 95% intervals.'],
  ['AI MBTI Personalities Across 25 Model Families','https://agent-tune.com/research/ai-mbti-personalities','OEJTS types and unresolved axis ties across 87 ranked checkpoints.'],
  ['AI Big Five Personalities Across 25 Model Families','https://agent-tune.com/research/ai-big-five-personalities','IPIP-50 Big Five trait scores across 25 families.'],
  ['AI Enneagram Personalities Across 25 Model Families','https://agent-tune.com/research/ai-enneagram-personalities','OEPS Types 1/2/5/8 rankings and tie rates across 25 families.'],
  ['AI DISC Personalities Across 25 Model Families','https://agent-tune.com/research/ai-disc-personalities','ODAT dominance and SC/CS clustering across 25 families.'],
  ['AI Attachment Styles Across 25 Model Families','https://agent-tune.com/research/ai-attachment-styles','ECR-R anxiety and avoidance scores across 25 families.'],
  ['AI HEXACO Personalities & Honesty-Humility','https://agent-tune.com/research/ai-hexaco-personalities','24-item IPIP-HEXACO profiles across 25 model families.'],
  ['What Personality Type Is ChatGPT?','https://agent-tune.com/research/what-personality-type-is-chatgpt','GPT Astra, Sol, Luna and Terra profiles.'],
  ['What Personality Type Is Claude?','https://agent-tune.com/research/what-personality-type-is-claude','Claude Opus, Fable, Sonnet, and Haiku across 6 surveys.'],
  ['What Personality Type Is Gemini?','https://agent-tune.com/research/what-personality-type-is-gemini','Gemini Pro & Neon, Gemini Flash & Hydrogen and Gemma 4 (3 Google families).'],
  ['What Personality Type Is Meta Muse?','https://agent-tune.com/research/what-personality-type-is-muse','Muse Wonder, Muse Spark and Llama 4 Maverick (3 Meta families).'],
  ['What Personality Type Are Open-Source AI Models?','https://agent-tune.com/research/what-personality-type-are-open-source-models','12 open-weight families, from DeepSeek to Kimi.']
].map(([title,url,desc])=>`- [${title}](${url}) ([.md](${url}.md)): ${desc}`).join('\n');

const STUDY_SHORTCUTS=[['American and Chinese AI','american-vs-chinese-ai-views'],['climate and power grids','ai-power-grid-climate-views'],['right and wrong','ai-morals-vs-americans-and-chinese'],['taxes and budgets','how-ai-would-spend-your-taxes'],['sycophancy','ai-sycophancy-vs-false-contrarianism-benchmark'],['instruction budget','ai-instruction-budget-cliff-lost-in-the-middle'],['political lean','ai-models-political-economic-views'],['feelings, consciousness and names','what-ai-says-about-itself'],['do tunings work','does-personality-tuning-change-ai-answers'],['AI slop','ai-slop-fingerprint-benchmark-8-models'],['instructions in long chats (one model failed at turn 8)','ai-persona-half-life-context-drift'],['prompt style','ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot'],['roleplay','ai-roleplay-tax-fictional-character-prompts'],['agent autonomy','ai-agent-autonomy-over-asking-vs-reasoning-effort'],['stale rules','ai-zombie-rule-precedence-memory-surfaces']];
for(const [,id] of STUDY_SHORTCUTS)if(!resourceById.has(id))throw Error('Unknown study shortcut '+id);
// Link a route only when its file exists in this build; otherwise show it as code so llms.txt never points at a missing file.
// Files over 500 KB carry their size, so an agent does not pull a 1 MB file to answer a one-study question.
const big=p=>{try{const b=fs.statSync(path.join(root,p.replace(/^\//,''))).size;return b>500*1000?` (${(b/1e6).toFixed(1)} MB)`:'';}catch(_){return '';}};
const route=(p,label)=>fs.existsSync(path.join(root,p.replace(/^\//,'')))?`[${label||p}](${p})`:`\`${label||p}\``;
const NO_TWIN=[['/privacy','privacy.md'],['/terms','terms.md'],['/subagents/','subagents/index.md'],['/output-styles/','output-styles/index.md']].filter(([,md])=>!APPROVED.has(md)).map(([p])=>p).join(', ');
const llmsTxt=`# AgentTune

> Independent AI behavior research and MIT templates: ${COUNTS.specialist_roles} specialist roles, ${COUNTS.personality_tunings} personality tunings, ${COUNTS.indexed_guides} setup guides, ${COUNTS.tests} local tests, ${COUNTS.tools} browser tools, ${COUNTS.model_families} model-family profiles (${COUNTS.primary_checkpoints} primary checkpoints) and ${COUNTS.studies} empirical studies of how prompts change AI answers. By Bernard Huang. Originals and code MIT; legacy scales keep upstream terms.

Ask before editing user files; wrap changes in \`<!-- agenttune:preferences:start -->\` and \`<!-- agenttune:preferences:end -->\`. Guides, studies, models, roles, tools, tests and hubs have a Markdown twin: add \`.md\` or send \`Accept: text/markdown\`. ${NO_TWIN?`Exceptions: ${NO_TWIN} and the 43 tuning pages`:'Exception: the 43 tuning pages'} (their bodies are in the [tunings catalog](/library/index.json)). Relative links resolve against https://agent-tune.com.

## Ask → fetch
- Tune ChatGPT, Claude, Gemini or Muse → [ChatGPT](/guides/chatgpt-personality-settings.md), [Claude](/guides/claude-personality.md), [Gemini](/guides/gemini-personality.md), [Muse](/guides/muse-personality.md); or MCP \`build_preferences\` (every field optional) then \`convert_instructions {destination}\`
- Claude Code output style → MCP \`list_output_styles {query}\`, \`get_output_style {system, slug}\`; files in [/output-styles/index.json](/output-styles/index.json) (one blurb each); [guide](/guides/claude-code-personality.md)
- A role or CLAUDE.md for a job → MCP \`list_roles {query}\`, \`get_role {slug, format:"claude-md"}\`; teams \`get_pod\`; [roles catalog](/library/roles/index.json); [pods page](/subagents/)
- What did AgentTune find on a topic → [/research/findings.md](/research/findings.md): all ${COUNTS.studies} studies, one row each (headline number, data, page)
- One quotable number with its sample size, date, study and a link → MCP \`find_statistics {query, model, measure}\`; [/stats/index.json](/stats/index.json) (${STATS.count} statistics); one row per model and measure in [/stats/models.json](/stats/models.json) or [CSV](/stats/models.csv); by topic: ${STATS.topics.map(t=>`[${t.short}](/stats/${t.slug}.md)`).join(', ')}; by model: ${STATS.models.map(t=>`[${t.short}](/stats/${t.slug}.md)`).join(', ')}
- A missing .md or .json file returns HTTP status 404, so check the status code, not the body. Most return a short plain body (text for .md, a small JSON error for .json). The exceptions return the site's HTML not-found page, also with status 404: .md files under /research/, /models/, /guides/, /tools/, /tests/ and /library/<folder>/, and any file under /research/data/, /resources/, /output-styles/, /subagents/ and /tunings/. Valid study ids are in /research/data/studies.json and \`list_studies\`.
- Study ids for \`get_study\` (page: /research/{id}.md): ${STUDY_SHORTCUTS.map(([t,id])=>`${t} = \`${id}\``).join('; ')}
- Not tested here (say so; do not stretch the nearest study): code-review quality, and a ranking of models by overall sycophancy or overall quality
- All studies in one table (n, unit, models, run date, judge, headline with 95% CI) → ${route('/research/studies.md')}, ${route('/research/data/studies.json')}${big('/research/data/studies.json')}, MCP \`list_studies {kind, judge_tier, judge_type, topic, since, run_since}\` (judge_tier: jury, two_judges, single_judge, computed; judge_type is finer and does not map to them)
- How sure is one study: n, 95% CI, models with ids, settings, judge and agreement, limits → ${route('/research/data/evidence/{id}.json')}, MCP \`get_study {id, section:"evidence"}\` (words such as "sycophancy" work as ids)
- What changed since a date (corrections, revisions, new studies) → ${route('/research/changelog.md')}, MCP \`get_changes {since, type}\`
- Check or mirror the data (bytes, sha256, fields, which studies use a file) → ${route('/research/data/MANIFEST.json')}
- Methods, judges and validity → [/methods.md](/methods.md)
- Cite a study → MCP \`get_study {id, section:"cite"}\` (APA and BibTeX); also headline numbers, IF/THEN rules and data links with sha256 in \`get_study {id}\`; or [briefs JSON](/research/data/november-2026-agent-research-briefs.json) (${briefs.length} studies only)
- [Model evidence by version](/research/data/model-profiles/index.json) → Check policy_coverage in get_model_profile, or read policy_findings and policy_history in the index for exact dates, sample sizes and links to the tested versions. Missing scores do not indicate neutrality.
- Compare models → MCP \`compare_models {models}\`, \`get_model_profile {model}\` (plain verdict, top rules); [profile index](/research/data/model-profiles/index.json)${big('/research/data/model-profiles/index.json')}; [models hub](/models/index.md)
- Rules for a goal (directness, anti-sycophancy, coding...) → MCP \`recommend_rules {goal}\`
- Quiz items and scoring → MCP \`get_test_spec {test}\`; [quiz catalogue JSON](/tests/index.json) (items, scoring, result → template map; one file per quiz at /tests/{slug}.json); [tests hub](/tests/index.md); scorers under [/resources/scoring/](/resources/scoring/model-baselines.json)
- Lint or convert instructions → MCP \`check_instructions\`, \`convert_instructions\`; [tools hub](/tools/index.md)
- Anything else → MCP \`find {intent}\` (top 5 of any kind), \`list_resources {query, kind, limit, offset}\`, \`get_resource {id, section:"summary"|"data"|"full"}\` (default full: the whole page is in structuredContent.body, the text is a short summary; use summary first), or [catalog](/resources/catalog.json) (summary per row)
- Install safely → [protocol](/resources/install-protocol.md); [all guides](/guides/index.md)

## MCP
[MCP Server (v${COUNTS.mcp_version}, Streamable HTTP, ${COUNTS.mcp_tools} tools + prompts/resources)](https://agent-tune.com/mcp), no auth, read-only. Find: \`find\`, \`list_resources\`, \`get_resource\`. Research: \`get_study\`, \`list_studies\`, \`get_changes\`, \`find_statistics\`, \`recommend_rules\`, \`get_model_profile\`, \`compare_models\`. Build: \`build_preferences\`, \`convert_instructions\`, \`check_instructions\`, \`get_tuning\`, \`list_tunings\`, \`list_output_styles\`, \`get_output_style\`, \`list_roles\`, \`get_role\`, \`get_pod\`. Tests and tools: \`get_test_spec\`, \`get_free_tools\`. Docs: [SKILL.md](/SKILL.md), [server card](/.well-known/mcp/server-card.json), [agent card](/.well-known/agent-card.json), [agents page](/agents.md).

## Data
- Per-study evidence first: ${route('/research/data/evidence/{id}.json')} (20 to 70 KB each: n, 95% CI, models, judge, limits). Files marked MB are large; use them to mirror data, not to answer one question.
- ${route('/research/data/studies.json','Studies JSON (all '+studies.length+')')}${big('/research/data/studies.json')} is the complete source · [Research briefs JSON (${briefs.length} of ${studies.length} studies, IF/THEN rules only)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) · [540-reply brief](${origin+comparisonPath}) · [Model profiles JSON](https://agent-tune.com/research/data/model-profiles/index.json)${big('/research/data/model-profiles/index.json')} · [Baselines](/resources/scoring/model-baselines.json) · [Atlas CSV](/research/data/model-profiles/atlas-overview.csv)
- [Tunings catalog (43)](https://agent-tune.com/library/index.json) · [Roles (25)](/library/roles/index.json) · [Subagents (25)](/subagents/index.json) · [Resources catalog](https://agent-tune.com/resources/catalog.json) (includes ${labs.length} interactive pages, kind=lab; ${resources.filter(r=>r.kind==='tool').length} tool pages, kind=tool; ${resources.filter(r=>r.kind==='test').length} quizzes, kind=test) · Feeds [Atom](/feed.xml) · [JSON](/feed.json)
- [Role analysis](/research/data/specialist-roles-analysis.json) · [72-role taxonomy](/research/data/specialist-roles-taxonomy.json) · [API catalog](/.well-known/api-catalog)

## Hub mirrors
[Home](/index.md) · [About](/about.md) · [Methods](/methods.md) · [Research](/research.md) · [Stats](/stats/index.md) · [Models](/models/index.md) · [Guides](/guides/index.md) · [Library](/library/index.md) · [Roles](/library/roles/index.md) · [Tests](/tests/index.md) · [Tools](/tools/index.md)

## Optional
- [llms-full.txt](/llms-full.txt): every role, guide, study, profile, test, output style and template body, with per-page links.
`;
write('llms.txt',llmsTxt);

const rolesCatalog=fs.existsSync(path.join(root,'library/roles/index.json'))?JSON.parse(read('library/roles/index.json')):{roles:[]};
const rolesIndexLines=(rolesCatalog.roles||[]).map(r=>`- [${r.code} — ${r.name}](${r.page}) ([Body .md](${r.body})): ${r.blurb}`).join('\n');
const rolesBodies=(rolesCatalog.roles||[]).map(r=>{
  const body=read(`resources/roles/${r.slug}.md`).trim();
  return `### ROLE · ${r.code} (${r.name})\nCanonical URL: ${r.page}\nBody URL: ${r.body}\nAnchor Hook: ${r.anchor_hook}\n\n${body}\n`;
}).join('\n---\n\n');
const outputStyleIndex=fs.existsSync(path.join(root,'output-styles/index.json'))?JSON.parse(read('output-styles/index.json')).styles:[];
const outputStyleLines=outputStyleIndex.map(o=>`- [${o.name}](${o.url}): ${o.blurb||''} (MCP \`get_output_style {system:"${o.system}", slug:"${o.slug||''}"}\`)`).join('\n');
const testLines=['mbti','enneagram','disc','attachment','big-five','hexaco','which-ai-matches-you','which-ai-thinks-like-you','ai-communication-style','muse-soul-quiz','coding-agent-style','pushback-conflict-style','ai-slop-sycophancy-challenge'].map(id=>`- [${id}](https://agent-tune.com/tests/${id}) ([.md](https://agent-tune.com/tests/${id}.md)); MCP \`get_test_spec {test:"${id}"}\``).join('\n');
const fullDirectoryDoc=`# AgentTune (Full Documentation)

> Editable communication preference templates (${COUNTS.specialist_roles} MIT Specialist Roles selected from a ${COUNTS.taxonomy_roles}-role taxonomy + ${COUNTS.personality_tunings} MIT-licensed Markdown personality files across MBTI, Enneagram, DISC, Attachment, and Big Five), ${COUNTS.indexed_guides} setup guides, ${COUNTS.tests} free local quizzes & personality questionnaires, ${COUNTS.tools} free browser tools, ${COUNTS.model_families} model-family personality profiles (${COUNTS.primary_checkpoints} primary checkpoints; ${COUNTS.total_checkpoints} tested incl. ${COUNTS.quarantined_checkpoints} sparse), and ${COUNTS.studies} empirical AI psychology studies for Claude, ChatGPT, Codex, Cursor, Grok, Gemini, Meta Muse, and OpenRouter.

A missing .md or .json file returns HTTP status 404, so check the status code, not the body. Most return a short plain body (text for .md, a small JSON error for .json). The exceptions return the site's HTML not-found page, also with status 404: .md files under /research/, /models/, /guides/, /tools/, /tests/ and /library/<folder>/, and any file under /research/data/, /resources/, /output-styles/, /subagents/ and /tunings/. Valid study ids are in /research/data/studies.json and \`list_studies\`.

## 25 Specialist Role Templates (Agentic Teams)
- [Specialist Roles Hub & 72-Role Taxonomy](https://agent-tune.com/library/roles/) ([Markdown](https://agent-tune.com/library/roles/index.md) · [Catalog JSON](https://agent-tune.com/library/roles/index.json) · [Empirical Analysis JSON](https://agent-tune.com/research/data/specialist-roles-analysis.json))
${rolesIndexLines}

## Interactive pages and reader tests
${resources.filter(r=>r.kind==='lab').map(r=>`- [${r.title}](${r.url}) ([Markdown](${r.markdown})) · ${r.scope}`).join('\n')}

## Tests (13 local questionnaires and quizzes)
${testLines}

## Claude Code output styles (43)
${outputStyleLines}

## AI psychology statistics (${STATS.count}, by topic and by model)
${STATS.pages.map(t=>`- [${t.h1}](${origin}stats/${t.slug}) ([Markdown](${origin}stats/${t.slug}.md) · [JSON](${origin}stats/${t.slug}.json)): ${t.answer}`).join('\n')}

## Key Empirical Research Findings (All ${COUNTS.studies} Studies)
- [One row per study: headline number, data and page](https://agent-tune.com/research/findings.md)
- [Research Synthesis Hub](https://agent-tune.com/research) ([Markdown](https://agent-tune.com/research.md)): Full ${COUNTS.studies}-study cross-model archive (2023–2026), Personality Atlas, methodology, and open raw datasets.
${researchHighlightsText}
${extraResearchLines}

## 25 Model-Family Personality Profiles
- [All 25 Model Personality Profiles](https://agent-tune.com/models/) ([Markdown](https://agent-tune.com/models/index.md) · [Atlas Overview](https://agent-tune.com/research/ai-personality-rankings)): Side-by-side baselines across 87 primary checkpoints (93 tested incl. 6 sparse) and 6 surveys.
${modelProfileLines}

Model findings by tested version, including policy coverage and writing checks (JSON) · ${modelFindings}
- [Atlas CSVs](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv): Per-survey CSV exports at \`/research/data/model-profiles/atlas-{overview,mbti,enneagram,big-five,disc,attachment,hexaco}.csv\`.

## Setup & Platform Guides (${COUNTS.indexed_guides} Indexed Guides)
${guideLines}

## 43 Communication Preference Templates
${tuningSections}
`;
const allBodies=cat.tunings.map(t=>{
  const body=read(`resources/tunings/${t.system}/${t.slug}.md`).trim();
  return `### ${t.system.toUpperCase()} · ${t.code} (${t.name})\nCanonical URL: ${t.page}\nBody URL: ${t.body}\n\n${body}\n`;
}).join('\n---\n\n');
write('llms-full.txt',fullDirectoryDoc+'\n'+protocol+'\n## Platform destinations\n\n'+registry.destinations.map(d=>'### '+d.name+'\n'+d.steps.replace(/<[^>]+>/g,'')+'\n').join('\n')+'\n## All 25 Specialist Role Template Bodies (MIT)\n\n'+rolesBodies+'\n\n## All 43 Tuning Template Bodies (MIT)\n\n'+allBodies);

// Generate Atom 1.0 (/feed.xml) and JSON Feed 1.1 (/feed.json) for all indexed studies & guides
const escXml=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const feedItems=[];
for(const r of resources.filter(x=>x.kind==='research'||x.kind==='guide'||x.kind==='lab'||x.kind==='stats')){
  const relHtml=new URL(r.url).pathname.slice(1)+'.html';
  if(!fs.existsSync(path.join(root,relHtml)))continue;
  const html=read(relHtml);
  if(/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html))continue;
  const desc=plain((/<meta\s+name="description"\s+content="([^"]*)"/i.exec(html)||[])[1]||'');
  const mod=(/<meta\s+property="article:modified_time"\s+content="(\d{4}-\d{2}-\d{2})"/i.exec(html)||/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/i.exec(html)||[])[1]||r.updated||'2026-12-03';
  const pub=(/<meta\s+property="article:published_time"\s+content="(\d{4}-\d{2}-\d{2})"/i.exec(html)||/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"/i.exec(html)||[])[1]||mod;
  feedItems.push({
    id:r.url,
    url:r.url,
    markdown_url:r.markdown,
    title:plain(r.title).replace(/\s*[|·]\s*AgentTune$/,''),
    summary:desc,
    kind:r.kind,
    published:pub+'T12:00:00Z',
    updated:mod+'T12:00:00Z'
  });
}
// Newest first by publication date, as feed readers order items; a later edit breaks a tie.
feedItems.sort((a,b)=>b.published.localeCompare(a.published)||b.updated.localeCompare(a.updated)||a.id.localeCompare(b.id));
const latestUpdated=feedItems.map(x=>x.updated).sort().pop()||'2026-12-03T12:00:00Z';
const atomXml=`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>AgentTune — Empirical AI Psychology &amp; Tuning Guides</title>
  <subtitle>Primary-source AI personality studies across 25 model families and step-by-step instruction guides.</subtitle>
  <link href="https://agent-tune.com/feed.xml" rel="self" type="application/atom+xml"/>
  <link href="https://agent-tune.com/" rel="alternate" type="text/html"/>
  <id>https://agent-tune.com/</id>
  <updated>${latestUpdated}</updated>
  <author>
    <name>Bernard Huang</name>
    <uri>https://agent-tune.com/about</uri>
  </author>
${feedItems.map(item=>`  <entry>
    <title>${escXml(item.title)}</title>
    <link href="${escXml(item.url)}" rel="alternate" type="text/html"/>
    <link href="${escXml(item.markdown_url)}" rel="alternate" type="text/markdown"/>
    <id>${escXml(item.id)}</id>
    <published>${item.published}</published>
    <updated>${item.updated}</updated>
    <category term="${escXml(item.kind)}"/>
    <summary>${escXml(item.summary)}</summary>
  </entry>`).join('\n')}
</feed>
`;
write('feed.xml',atomXml);
const jsonFeed={
  version:'https://jsonfeed.org/version/1.1',
  title:'AgentTune — Empirical AI Psychology & Tuning Guides',
  home_page_url:'https://agent-tune.com/',
  feed_url:'https://agent-tune.com/feed.json',
  description:'Primary-source AI personality studies across 25 model families, 68 MIT templates, and step-by-step setup guides.',
  icon:'https://agent-tune.com/og/logo.png',
  favicon:'https://agent-tune.com/favicon.ico',
  authors:[{name:'Bernard Huang',url:'https://agent-tune.com/about'}],
  language:'en-US',
  items:feedItems.map(item=>({
    id:item.id,
    url:item.url,
    external_url:item.markdown_url,
    title:item.title,
    summary:item.summary,
    date_published:item.published,
    date_modified:item.updated,
    tags:[item.kind]
  }))
};
write('feed.json',json(jsonFeed));
console.log(`Generated 43 tuning exports, ${(rolesCatalog.roles||[]).length} specialist roles indexed, ${feedItems.length} feed entries, registry, metadata, catalogs and install protocol (llms.txt: ${Buffer.byteLength(llmsTxt)} bytes).`);
