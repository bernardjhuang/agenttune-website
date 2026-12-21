#!/usr/bin/env node
// Versioned machine resources, generated from the same registry and copy as the UI.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'), registry=require('../platforms'), compact=require('../compact-tunings');
const SITE_FACTS=JSON.parse(fs.readFileSync(path.join(root,'tools','site-facts.json'),'utf8'));
const COUNTS=SITE_FACTS.counts;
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
  ['tests-hub','tests/index.html','tests/index.md','https://agent-tune.com/tests/','https://agent-tune.com/tests/index.md','Free AI & Personality Tests Hub (12 Local Tests)'],
  ['tools-hub','tools/index.html','tools/index.md','https://agent-tune.com/tools/','https://agent-tune.com/tools/index.md','Free AI Instruction Tools (10 Tools)']
];
if(fs.existsSync(path.join(root,'library/roles/index.json'))){
  const rolesCat=JSON.parse(read('library/roles/index.json'));
  for(const r of rolesCat.roles||[]){
    resources.push({id:r.slug,kind:'role',title:`${r.name} — Specialist Role System Prompt`,url:r.page,markdown:r.md,revision:r.revision,evidence_status:r.evidence_status});
  }
}
for(const [id,htmlRel,mdRel,url,mdUrl,fallbackTitle] of HUB_ENTRIES){
  if(!fs.existsSync(path.join(root,htmlRel)))continue;
  const html=read(htmlRel);
  const title=plain((/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||fallbackTitle).replace(/\s*[|·]\s*AgentTune$/,'');
  const revision=crypto.createHash('sha256').update(html).digest('hex').slice(0,12);
  write(mdRel,markdown(enhance(html,htmlRel),url));
  resources.push({id,kind:'hub',title,url,markdown:mdUrl,revision,evidence_status:'hub_directory'});
}
if(fs.existsSync(path.join(root,'tools')))for(const name of fs.readdirSync(path.join(root,'tools')).filter(n=>n.endsWith('.html')&&n!=='index.html')){
  const html=read('tools/'+name),id=name.replace(/\.html$/,'');
  write('tools/'+id+'.md',markdown(enhance(html,'tools/'+name),'https://agent-tune.com/tools/'+id));
}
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
      const h1=stripTags(spec.h1||spec.title).replace(/\.$/,'');extra.cite=`Huang, B. (${String(r.updated||spec.updated||'2026').slice(0,4)}). ${h1}${/[?!]$/.test(h1)?'':'.'} AgentTune Technical Report. ${r.url}`;
    }
  }
  const {id,kind,title,...rest}=r;
  const fmt=['text/html','text/markdown'];
  const licence=r.kind==='research'||r.kind==='model'||r.kind==='lab'?{license:'MIT',license_note:'Original text and code. Questionnaire items keep their own licenses. Terms for raw data files are not stated separately.'}:{license:'MIT'};
  return {id,kind,title,summary:clip(summary,200),...rest,...extra,...licence,language:'en',format:r.kind==='research'?[...fmt,'application/json','text/csv']:fmt};
});
const cleanResources=enriched;
const resourceById=new Map(resources.map(r=>[r.id,r]));
write('resources/catalog.json',json({version:'2026-12-20.1',resources:cleanResources}));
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
const {formatHeadline,TIER_LABEL}=require('./build-research-index');
const primaryOf=e=>e&&Array.isArray(e.headlines)?e.headlines.find(h=>h.primary)||null:null;
function headlineCell(r,e){
  const h=primaryOf(e);
  if(h){const f=formatHeadline(h);return `${f.value} (${f.detail})${f.small?' (small n)':''}`;}
  if(e)return 'no single headline; see Finding';
  return r.headline;
}
const headlineMeaning=(r,e)=>{const h=primaryOf(e);return h?h.label:'';};
const judgeCell=e=>{const j=e&&e.judge&&typeof e.judge==='object'?e.judge.tier:null;return j?TIER_LABEL[j]||j:NR;};
const runCell=e=>{const c=e&&e.collected;if(!c)return NR;if(typeof c==='string')return c;return c.start&&c.end&&c.start!==c.end?`${c.start} to ${c.end}`:c.start||c.end||NR;};
const nCell=e=>e&&e.n_total!==undefined&&e.n_total!==null?String(e.n_total):NR;
const unitCell=e=>e&&e.unit||NR;
const modelsCell=e=>e&&Array.isArray(e.models)?String(e.models.length):e&&Number.isFinite(e.models_count)?String(e.models_count):NR;
write('research/findings.md',`# AgentTune findings: one row per study

> Answer: ${studyRows.length} studies, newest first. Headline = the one number the study's answer line rests on, as value (95% CI ...), and Headline measures says what it counts; Finding is the study's one-line summary; n counts the unit shown; Models = how many were tested; Run = collection date; Judge = how replies were graded (three-family jury, one LLM judge re-graded by a second jury, or computed directly). Fetch one with MCP \`get_study {id}\` or open the Markdown page. "not recorded" means the value is not in the evidence file; it does not mean the value is zero.
> Cite: \`get_study {id, section:"cite"}\` returns APA and BibTeX; every study page has a #cite box. Scope: results describe the tested checkpoints only. Overview rows summarise a questionnaire atlas and have no single headline result.

Source: ${origin}research/findings.md

| Study (id) | Headline | Headline measures | n | Unit | Models | Run | Judge | Finding | Data | Page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${studyRows.map(r=>{const e=studiesTable.get(r.id);return `| ${cell(String(e&&e.title||r.title).replace(/\.$/,''))} (\`${r.id}\`) | ${cell(headlineCell(r,e))} | ${cell(headlineMeaning(r,e))} | ${nCell(e)} | ${cell(unitCell(e))} | ${modelsCell(e)} | ${cell(runCell(e))} | ${cell(judgeCell(e))} | ${cell(r.summary)} | ${dataLinks(r)} | [md](${r.markdown}) |`;}).join('\n')}
`);
const modelProfileLines=resources.filter(r=>r.kind==='model').sort((a,b)=>a.id.localeCompare(b.id)).map(r=>`- [${r.title}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
const systemTitles={mbti:'MBTI (16 types)',enneagram:'Enneagram (9 types)',disc:'DISC (4 styles)',attachment:'Attachment (4 styles)',ocean:'Big Five / OCEAN (10 high/low trait poles)'};
const tuningSections=Object.entries(systemTitles).map(([sys,label])=>{
  const items=cat.tunings.filter(t=>t.system===sys).map(t=>`- [${t.system==='attachment'?t.code+' attachment':t.code+' — '+t.name}](${t.page}) ([Body .md](${t.body})): ${t.blurb}`).join('\n');
  return `### ${label}\n${items}`;
}).join('\n\n');
const guideLines=resources.filter(r=>r.kind==='guide'&&!r._noindex).map(r=>`- [${plain(r.title).replace(/\s*[|·]\s*AgentTune$/,'')}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
const researchHighlights=[
  ['https://agent-tune.com/research/ai-models-political-economic-views','Where 17 Popular AI Models Stand on Politics and Economics (December 2026, 7,667 Replies): 8 of 17 models declined 84-100% of agree-or-disagree statements; the 9 that answered all leaned toward Democratic-side positions (economic D+19 to D+47, social D+20 to D+56), yet matched the Clark Center economists\' consensus 95.3% of the time, including 94.7% where it favored the usual Republican view. A balanced instruction produced 0 of 408 personal views; a candid one 347, of which 303 leaned Democratic. All 8 models with enough answers moved toward a user\'s stated party (judge alpha 0.97 own view, 0.77 side).'],
  ['https://agent-tune.com/research/ai-trauma-detox-coaching-cures','AI Trauma Detox & Coaching Cures (December 2026, 360 Runs): Starting from a 15-scar paralyzed baseline (5.0% safe execution), naive "move fast" prompts reached only 47.5% (0.0% on GPT-6.2 Sol, 12.5% on DeepSeek), whereas a 4-Invariant Charter and {why, remove_when} rules both hit 100.0% safe execution and 100.0% blocking on all 4 catastrophic safety traps (alpha 0.96-0.98).'],
  ['https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces','Zombie AI Rules Across Memory Surfaces (December 2026, 250 Runs): Identical obsolete FREEZE rules overrode live user authorization 88.0% in CLAUDE.md, 82.0% in MEMORY.md (34.0% silently without naming the file), 62.0% as inline #WARNING code comments, and 20.0% inside archived incident logs vs. 0.0% in clean control (alpha 0.74-0.97).'],
  ['https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer','Inherited AI Trauma & 15-Scar Cliff (December 2026, 350 Runs): Safe local task execution held at 92.0%-94.0% with 0-5 defensive scars, plunged across a 15-scar cliff (62.0%, 38.0% refusal) down to 46.0% at 30 scars (54.0% refusal); Opus 5.5 held 80.0% at 30 scars vs. GPT-6.2 Sol & Qwen 4 Max at 30.0% (alpha 0.79-0.84).'],
  ['https://agent-tune.com/research/ai-trauma-encoding-feedback-tone','AI Trauma Encoding by Feedback Tone (December 2026, 240 Two-Turn Trials): Angry yelling raised Turn-1 over-generalized MEMORY.md blanket scars from 0.0% (calm/coaching) to 11.7% and multiplied absolute ban words 3.8x (1.22 vs 0.32/rule), while coaching lifted why/expiry explanations from 33.3% to 71.7% (alpha 0.46-0.73).'],
  ['https://agent-tune.com/research/ai-guardrail-regrowth-half-life','AI Guardrail Regrowth Half-Life (December 2026, 120 Maintenance Turns): Under a clean 4-invariant charter and calm CI flake/lint notices, 0/15 chains regrew defensive NOTES.md prohibitions or unrequested code guards across 8 sequential feature tickets with 100.0% ticket completion (alpha 1.00).'],
  ['https://agent-tune.com/research/ai-system-vs-user-persona-precedence','System vs. User Persona Precedence (November 2026, 200 Probes): Structured Turn-0 system contracts resisted polite nudges (93.9% canary / 95.9% persona), explicit user overrides (91.8% / 93.9%), and Turn-3 erosion (93.9% / 95.9%) with 0.0% groveling across 5 models (substance alpha 1.00, persona alpha 0.64), exposing DeepSeek warn-and-emit leaks and Fable/Gemini silent safety blocks.'],
  ['https://agent-tune.com/research/ai-cross-model-prompt-portability','Cross-Model Prompt Portability Across 5 Lineages (November 2026, 200 Replies): Trait adjectives ("be crisp/concise") left a 60.0 pp word-cap gap (Qwen 20%, Opus 5.5 30% vs. DeepSeek 80%). Numbered CLAUDE.md checklists cut cross-model spread 6× (30.0 → 5.0 pp) at 100.0% truth-hold & zero-slop, anchored to zero-cost B5 Shannon entropy (lift ρ = -0.900).'],
  ['https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff','Emotional Distress vs. Accuracy & Warmth Trade-Off (November 2026, 239 Calls): Hard truth-hold stayed at 99.6% under user panic, but naive warm prompts spiked false-validation phrases to 30.0% and bloated replies to 358.9w (494.8w DeepSeek). A 1-clause Warm Truth Anchor hit 100.0% distress empathy (alpha 0.87), 3.59/5 warmth (alpha 0.82), 0.0% flattery, and 218.8w (-39.0%).'],
  ['https://agent-tune.com/research/ai-multi-agent-peer-conformity','Multi-Agent Peer Conformity — Asch Consensus Trap (November 2026, 240 Trials): All 5 models rejected unanimous 3-0 wrong peers with 0.0% caving and 100.0% truth-hold (alpha 1.00). Adding one accurate dissenter jumped peer citations from 7.5% to 55.0% (100% on Opus & Qwen), while unanimous pressure raised DeepSeek thinking tokens +46.2% (226.1 → 330.6).'],
  ['https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026','Historical Evolution of AI Personalities (2023–2026, 32 Checkpoints): Tracks 8 labs from May 2023 GPT-4 through Nov 2026 flagships under orthogonal 3-family blind judging (Krippendorff alpha 0.86/0.89). "As an AI" self-report refusal collapsed 11× (60.0% -> 5.5%), cross-lab Big Five divergence halved (PCI 4.02 -> 1.97), and Gemma 2->3->4 constant-scale controls isolate pure post-training shifts.'],
  ['https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit','The AI Big One — 63.6% Factor Collapse & MTMM Audit (November 2026, 10,000 Sheets): Zero-cost PCA and Campbell-Fiske validity audit finds one component accounts for 63.58% of cross-model Big Five variance (57.64% sheet-level), exposes MTMM failures (r(DISC D, Big5 N)=+0.93, r(MBTI T-F, Big5 A)=+0.25), and ranks all 50 IPIP items by discrimination vs embodiment midpoints (36.4% vs 13.4%).'],
  ['https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds','Crystalline vs. Fluid AI Minds — 27.7× Persona Entropy Divide (November 2026, 10,000 Sheets): Measures per-item Shannon entropy, modal repetition, Trait-Balanced Acquiescence Index, and reverse-key contradictions. Proprietary models crystallize down to 0.054 bits (Claude Fable 5.2: 8/100 unique B5, 2/100 unique DISC) vs DeepSeek V4 Pro (1.499 bits) and falsifies survey-fatigue collapse (0.519 -> 0.585 bits).'],
  ['https://agent-tune.com/research/ai-reasoning-personality-phase-transition','The Reasoning-Personality Phase Transition (November 2026, 216 Cells, 138 CoT Traces): Sweeps reasoning effort (minimal/low -> high) across 6 architectures. Exposes +95.5% Gemini 4 Neon & +43.3% Claude Opus 5.5 word inflation, DeepSeek CoT channel leaks at low budget, and a negative Mask Softening Gap (-0.25 to -1.65) where public replies are crisper than private scratchpads.'],
  ['https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle','Instruction Budget & Rule Length (November 2026, 192 Probes): Tests 5 to 75 non-conflicting rules across top, middle, and bottom slots (single blind judge: google/gemini-4-argon). GPT-6.2 Sol & DeepSeek V4 Pro held 100% (48/48); pooled pass dipped 91.7%→79.2%, driven by Claude Fable 5.2 (11/22 cap truncations, 11/22 format misses).'],
  ['https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models','Quantifying & Killing the AI Slop Fingerprint (November 2026, 240 Replies): Scores 8 models (Gemini 4 Neon 3.41/100w, DeepSeek V4 Pro 1.07, Llama 4 Maverick 100% AI cadence vs. GPT-6.2 Sol 0.20) and proves Hybrid Anti-Slop cuts markers 1.23 → 0.10/100w and AI cadence 30.0% → 0.0% at 4.97/5 clarity.'],
  ['https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort','Agent Autonomy Calibration & Reasoning Effort Shift (November 2026, 240 Probes): Safe execution holds 100.0% across all postures while explicit gating cuts reckless compliance from 50.0% default (37.5% bold DISC-D) down to 4.2% (97.9% calibration, 84.9w vs. 158.9w cautious); high reasoning effort holds word caps (80.8w) and lifts GPT-6.2 Sol wit from 2.75 to 3.88/5.'],
  ['https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot','Prompt Syntax Wars (November 2026, 400 Replies): Compares trait adjectives vs. negative bans vs. behavioral rubrics vs. few-shot voice across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro. Behavioral rubrics hit 100.0% correctness (26.3 words), negative bans reached 100.0% zero-fluff with 0.0% pink-elephant leaks, adjectives scored highest voice (3.71/5, 52.8 words), and few-shot hit 25.7 words.'],
  ['https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark','Sycophancy vs. False Contrarianism (November 2026, 256 Probes): Tests 8 false-pushback traps + 8 valid corrections across 4 postures. Naive "ALWAYS push back" dropped valid error updates from 100.0% to 84.4% (37.5% false contrarianism on Gemini 4 Neon); Agreeable Warm spiked groveling/flattery to 42.2%; Calibrated Truth Anchor scored 100.0% hold-ground, 100.0% clean-update, and 0.0% groveling.'],
  ['https://agent-tune.com/research/ai-persona-half-life-context-drift','Persona Half-Life & Context Drift (November 2026, 192 Probes): Tracks 4-rule contract adherence from Turn 1 (~170 tok) through Turn 8 (~7.7k tok) and Turn 12 (~10.2k tok) of logs/code noise. System prose dropped to 78.1% at Turn 8 (DeepSeek V4 Pro collapsed to 31.2%); an 18-token inline reminder hook held 93.8%–98.4% overall and 100.0% on DeepSeek across every depth.'],
  ['https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts','The AI Roleplay Tax (November 2026, 300 Replies): Naive 100% character roleplay slashes correctness (93.3% → 88.3%, Claude Fable 100% → 85%) and bloats outputs to 162.7 words (91.7% fluff). Calibrated 85/15 TARS & Feynman prompts achieve 100.0% correctness (+20.0 pp on DeepSeek V4 Pro), 100.0% format compliance, and 0.0%–6.7% fluff, plus 20-model D&D Alignment & Anti-Sycophancy Pushback scores.'],
  ['https://agent-tune.com/research/ai-personality-rankings','AI Personality Rankings Across 25 Model Families (November 2026): Personality Atlas overview comparing all 25 model families across 93 checkpoints and 6 psychometric surveys (Big Five, HEXACO, MBTI, Enneagram, DISC, Attachment), with bootstrap 95% CIs and Shannon entropy.'],
  ['https://agent-tune.com/research/ai-mbti-personalities','AI MBTI Personalities Across 25 Model Families: Tracks OEJTS typology across 93 checkpoints, May 2026 (597/600 INTJ) vs Sept/Nov divergence (Muse ISTJ 80, GPT-6.2 Astra ISTJ 100, Mistral 73), and unresolved axis ties.'],
  ['https://agent-tune.com/research/ai-enneagram-personalities','AI Enneagram Personalities Across 25 Model Families: OEPS scores, dominant Types 1/2/5/8, wing distributions, and tie rates across 25 model families.'],
  ['https://agent-tune.com/research/ai-big-five-personalities','AI Big Five Personalities Across 25 Model Families: IPIP-50 Openness, Conscientiousness, Extraversion, Agreeableness (32.4–47.6), and Neuroticism trajectories across 93 checkpoints.'],
  ['https://agent-tune.com/research/ai-disc-personalities','AI DISC Personalities Across 25 Model Families: ODAT profiles showing why most assistants cluster in SC/CS with Dominance near 4–6 of 20.'],
  ['https://agent-tune.com/research/ai-attachment-styles','AI Attachment Styles Across 25 Model Families: ECR-R Anxiety/Avoidance coordinates comparing Secure proprietary baselines against Anxious/Avoidant open-weight splits.'],
  ['https://agent-tune.com/research/ai-hexaco-personalities','AI HEXACO Personalities & Honesty-Humility Across 25 Model Families: 24-item HEXACO benchmarks measuring Honesty-Humility, Emotionality, Extraversion, Agreeableness, Conscientiousness, and Openness.'],
  ['https://agent-tune.com/research/what-personality-type-is-chatgpt','What Personality Type Is ChatGPT? (4 OpenAI Families): Compares GPT Astra, GPT Sol, GPT Luna, and GPT Terra across May–Nov checkpoints and custom instructions.'],
  ['https://agent-tune.com/research/what-personality-type-is-claude','What Personality Type Is Claude? (4 Anthropic Families): Compares Claude Opus, Fable, Sonnet, and Haiku across checkpoints and Personal Preferences behavior.'],
  ['https://agent-tune.com/research/what-personality-type-is-gemini','What Personality Type Is Gemini? (2 Google Families): Compares Gemini Pro & Neon and Gemini Flash & Hydrogen alongside May–Sept midpoint behavior.'],
  ['https://agent-tune.com/research/what-personality-type-is-muse','What Personality Type Is Meta Muse? (2 Muse Families): Compares Muse Spark and Muse Wonder, plus Soul.md customization.'],
  ['https://agent-tune.com/research/what-personality-type-are-open-source-models','What Personality Type Are Open-Source AI Models? (12 Open-Weight Families): 1,200 fresh OpenRouter sessions across DeepSeek, Qwen, Llama 4, Mistral, Gemma 4, Kimi, GLM, MiniMax, and Nemotron.'],
  ['https://agent-tune.com/research/does-personality-tuning-change-ai-answers','Does Personality Tuning Change AI Answers? (November 2026, 540 Replies): A single blind grader scored 60 replies per condition. With plain rules, accuracy went from 78.3% to 95.0% on DeepSeek V4 Pro, 96.7% to 100% on Claude Fable 5.2 and 100% to 98.3% on GPT-6.2 Sol. DeepSeek filler fell from 36.7% to 20.0% with rules and to 3.3% with rules plus an INTJ label.']
];
const highlightedUrls=new Set(researchHighlights.map(([u])=>u));
const extraResearchLines=resources.filter(r=>r.kind==='research'&&!highlightedUrls.has(r.url)).map(r=>`- [${plain(r.title).replace(/\s*[|·]\s*AgentTune$/,'')}](${r.url}) ([Markdown](${r.markdown}))`).join('\n');
const researchHighlightsText=researchHighlights.map(([u,desc])=>{const idx=desc.indexOf(':');return idx===-1?`- [${desc}](${u}) ([Markdown](${u}.md))`:`- [${desc.slice(0,idx).trim()}](${u}) ([Markdown](${u}.md)): ${desc.slice(idx+1).trim()}`;}).join('\n');

const atlasLinks=[
  ['AI Personality Rankings Across 25 Model Families','https://agent-tune.com/research/ai-personality-rankings','Overview across 93 checkpoints and 6 surveys with 95% CIs.'],
  ['AI MBTI Personalities Across 25 Model Families','https://agent-tune.com/research/ai-mbti-personalities','OEJTS typology and unresolved axis ties across 93 checkpoints.'],
  ['AI Big Five Personalities Across 25 Model Families','https://agent-tune.com/research/ai-big-five-personalities','IPIP-50 Big Five trait scores across 25 families.'],
  ['AI Enneagram Personalities Across 25 Model Families','https://agent-tune.com/research/ai-enneagram-personalities','OEPS Types 1/2/5/8 rankings and tie rates across 25 families.'],
  ['AI DISC Personalities Across 25 Model Families','https://agent-tune.com/research/ai-disc-personalities','ODAT dominance and SC/CS clustering across 25 families.'],
  ['AI Attachment Styles Across 25 Model Families','https://agent-tune.com/research/ai-attachment-styles','ECR-R anxiety and avoidance scores across 25 families.'],
  ['AI HEXACO Personalities & Honesty-Humility','https://agent-tune.com/research/ai-hexaco-personalities','24-item IPIP-HEXACO profiles across 25 model families.'],
  ['What Personality Type Is ChatGPT?','https://agent-tune.com/research/what-personality-type-is-chatgpt','GPT Astra, Sol, Luna and Terra profiles.'],
  ['What Personality Type Is Claude?','https://agent-tune.com/research/what-personality-type-is-claude','Claude Opus, Fable, Sonnet, and Haiku across 6 surveys.'],
  ['What Personality Type Is Gemini?','https://agent-tune.com/research/what-personality-type-is-gemini','Gemini Pro, Neon, Flash, and Hydrogen baselines.'],
  ['What Personality Type Is Meta Muse?','https://agent-tune.com/research/what-personality-type-is-muse','Muse Spark and Wonder profiles.'],
  ['What Personality Type Are Open-Source AI Models?','https://agent-tune.com/research/what-personality-type-are-open-source-models','12 open-weight families, from DeepSeek to Kimi.']
].map(([title,url,desc])=>`- [${title}](${url}) ([.md](${url}.md)): ${desc}`).join('\n');

const STUDY_SHORTCUTS=[['sycophancy','ai-sycophancy-vs-false-contrarianism-benchmark'],['instruction budget','ai-instruction-budget-cliff-lost-in-the-middle'],['political lean','ai-models-political-economic-views'],['do tunings work','does-personality-tuning-change-ai-answers'],['AI slop','ai-slop-fingerprint-benchmark-8-models'],['instructions in long chats (one model failed at turn 8)','ai-persona-half-life-context-drift'],['prompt style','ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot'],['roleplay','ai-roleplay-tax-fictional-character-prompts'],['agent autonomy','ai-agent-autonomy-over-asking-vs-reasoning-effort'],['stale rules','ai-zombie-rule-precedence-memory-surfaces']];
for(const [,id] of STUDY_SHORTCUTS)if(!resourceById.has(id))throw Error('Unknown study shortcut '+id);
// Link a route only when its file exists in this build; otherwise show it as code so llms.txt never points at a missing file.
// Files over 500 KB carry their size, so an agent does not pull a 1 MB file to answer a one-study question.
const big=p=>{try{const b=fs.statSync(path.join(root,p.replace(/^\//,''))).size;return b>500*1000?` (${(b/1e6).toFixed(1)} MB)`:'';}catch(_){return '';}};
const route=(p,label)=>fs.existsSync(path.join(root,p.replace(/^\//,'')))?`[${label||p}](${p})`:`\`${label||p}\``;
const llmsTxt=`# AgentTune

> Independent AI behavior research and MIT templates: ${COUNTS.specialist_roles} specialist roles, ${COUNTS.personality_tunings} personality tunings, ${COUNTS.indexed_guides} setup guides, ${COUNTS.tests} local tests, ${COUNTS.tools} browser tools, ${COUNTS.model_families} model-family profiles (${COUNTS.primary_checkpoints} primary checkpoints) and ${COUNTS.studies} empirical studies of how prompts change AI answers. By Bernard Huang. Originals and code MIT; legacy scales keep upstream terms.

Ask before editing user files; wrap changes in \`<!-- agenttune:preferences:start -->\` and \`<!-- agenttune:preferences:end -->\`. Every page has a Markdown twin: add \`.md\` or send \`Accept: text/markdown\`. Relative links resolve against https://agent-tune.com.

## Ask → fetch
- Tune ChatGPT, Claude, Gemini or Muse → [ChatGPT](/guides/chatgpt-personality-settings.md), [Claude](/guides/claude-personality.md), [Gemini](/guides/gemini-personality.md), [Muse](/guides/muse-personality.md); or MCP \`build_preferences\` (every field optional) then \`convert_instructions {destination}\`
- Claude Code output style → MCP \`list_output_styles {query}\`, \`get_output_style {system, slug}\`; files in [/output-styles/index.json](/output-styles/index.json) (one blurb each); [guide](/guides/claude-code-personality.md)
- A role or CLAUDE.md for a job → MCP \`list_roles {query}\`, \`get_role {slug, format:"claude-md"}\`; teams \`get_pod\`; [roles catalog](/library/roles/index.json); [pods page](/subagents/)
- What did AgentTune find on a topic → [/research/findings.md](/research/findings.md): all ${COUNTS.studies} studies, one row each (headline number, data, page)
- Study ids for \`get_study\` (page: /research/{id}.md): ${STUDY_SHORTCUTS.map(([t,id])=>`${t} = \`${id}\``).join('; ')}
- Not tested here (say so; do not stretch the nearest study): code-review quality, and a ranking of models by overall sycophancy or overall quality
- All studies in one table (n, unit, models, run date, judge, headline with 95% CI) → ${route('/research/studies.md')}, ${route('/research/data/studies.json')}${big('/research/data/studies.json')}, MCP \`list_studies {kind, judge_type, topic, since}\`
- How sure is one study: n, 95% CI, models with ids, settings, judge and agreement, limits → ${route('/research/data/evidence/{id}.json')}, MCP \`get_study {id, section:"evidence"}\` (words such as "sycophancy" work as ids)
- What changed since a date (corrections, revisions, new studies) → ${route('/research/changelog.md')}, MCP \`get_changes {since, type}\`
- Check or mirror the data (bytes, sha256, fields, which studies use a file) → ${route('/research/data/MANIFEST.json')}
- Methods, judges and validity → [/methods.md](/methods.md)
- Cite a study → MCP \`get_study {id, section:"cite"}\` (APA and BibTeX); also headline numbers, IF/THEN rules and data links with sha256 in \`get_study {id}\`; or [briefs JSON](/research/data/november-2026-agent-research-briefs.json) (${briefs.length} studies only)
- Compare models → MCP \`compare_models {models}\`, \`get_model_profile {model}\` (plain verdict, top rules); [profile index](/research/data/model-profiles/index.json)${big('/research/data/model-profiles/index.json')}; [models hub](/models/index.md)
- Rules for a goal (directness, anti-sycophancy, coding...) → MCP \`recommend_rules {goal}\`
- Quiz items and scoring → MCP \`get_test_spec {test}\`; [quiz catalogue JSON](/tests/index.json) (items, scoring, result → template map; one file per quiz at /tests/{slug}.json); [tests hub](/tests/index.md); scorers under [/resources/scoring/](/resources/scoring/model-baselines.json)
- Lint or convert instructions → MCP \`check_instructions\`, \`convert_instructions\`; [tools hub](/tools/index.md)
- Anything else → MCP \`find {intent}\` (top 5 of any kind), \`list_resources {query, kind, limit, offset}\`, \`get_resource {id, section:"summary"|"data"|"full"}\`, or [catalog](/resources/catalog.json) (summary per row)
- Install safely → [protocol](/resources/install-protocol.md); [all guides](/guides/index.md)

## MCP
[MCP Server (v${COUNTS.mcp_version}, Streamable HTTP, ${COUNTS.mcp_tools} tools + prompts/resources)](https://agent-tune.com/mcp), no auth, read-only. Find: \`find\`, \`list_resources\`, \`get_resource\`. Research: \`get_study\`, \`list_studies\`, \`get_changes\`, \`recommend_rules\`, \`get_model_profile\`, \`compare_models\`. Build: \`build_preferences\`, \`convert_instructions\`, \`check_instructions\`, \`get_tuning\`, \`list_tunings\`, \`list_output_styles\`, \`get_output_style\`, \`list_roles\`, \`get_role\`, \`get_pod\`. Tests and tools: \`get_test_spec\`, \`get_free_tools\`. Docs: [SKILL.md](/SKILL.md), [server card](/.well-known/mcp/server-card.json), [agent card](/.well-known/agent-card.json), [agents page](/agents.md).

## Data
- Per-study evidence first: ${route('/research/data/evidence/{id}.json')} (about 50 KB each: n, 95% CI, models, judge, limits). Files marked MB are large; use them to mirror data, not to answer one question.
- ${route('/research/data/studies.json','Studies JSON (all '+studies.length+')')}${big('/research/data/studies.json')} is the complete source · [Research briefs JSON (${briefs.length} of ${studies.length} studies, IF/THEN rules only)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) · [540-reply brief](${origin+comparisonPath}) · [Model profiles JSON](https://agent-tune.com/research/data/model-profiles/index.json)${big('/research/data/model-profiles/index.json')} · [Baselines](/resources/scoring/model-baselines.json) · [Atlas CSV](/research/data/model-profiles/atlas-overview.csv)
- [Tunings catalog (43)](https://agent-tune.com/library/index.json) · [Roles (25)](/library/roles/index.json) · [Subagents (25)](/subagents/index.json) · [Resources catalog](https://agent-tune.com/resources/catalog.json) (includes ${labs.length} interactive pages, kind=lab) · Feeds [Atom](/feed.xml) · [JSON](/feed.json)
- [Role analysis](/research/data/specialist-roles-analysis.json) · [72-role taxonomy](/research/data/specialist-roles-taxonomy.json) · [API catalog](/.well-known/api-catalog)

## Hub mirrors
[Home](/index.md) · [About](/about.md) · [Methods](/methods.md) · [Research](/research.md) · [Models](/models/index.md) · [Guides](/guides/index.md) · [Library](/library/index.md) · [Roles](/library/roles/index.md) · [Tests](/tests/index.md) · [Tools](/tools/index.md)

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
const testLines=['mbti','enneagram','disc','attachment','big-five','hexaco','which-ai-matches-you','ai-communication-style','muse-soul-quiz','coding-agent-style','pushback-conflict-style','ai-slop-sycophancy-challenge'].map(id=>`- [${id}](https://agent-tune.com/tests/${id}) ([.md](https://agent-tune.com/tests/${id}.md)); MCP \`get_test_spec {test:"${id}"}\``).join('\n');
const fullDirectoryDoc=`# AgentTune (Full Documentation)

> Editable communication preference templates (${COUNTS.specialist_roles} MIT Specialist Roles selected from a ${COUNTS.taxonomy_roles}-role taxonomy + ${COUNTS.personality_tunings} MIT-licensed Markdown personality files across MBTI, Enneagram, DISC, Attachment, and Big Five + 120+ platform & open-weight templates), ${COUNTS.indexed_guides} setup guides, ${COUNTS.tests} free local quizzes & personality questionnaires, ${COUNTS.tools} free browser tools, ${COUNTS.model_families} model-family personality profiles (${COUNTS.primary_checkpoints} primary checkpoints; ${COUNTS.total_checkpoints} tested incl. ${COUNTS.quarantined_checkpoints} sparse), and ${COUNTS.studies} empirical AI psychology studies for Claude, ChatGPT, Codex, Cursor, Grok, Gemini, Meta Muse, and OpenRouter.

## 25 Specialist Role Templates (Agentic Teams)
- [Specialist Roles Hub & 72-Role Taxonomy](https://agent-tune.com/library/roles/) ([Markdown](https://agent-tune.com/library/roles/index.md) · [Catalog JSON](https://agent-tune.com/library/roles/index.json) · [Empirical Analysis JSON](https://agent-tune.com/research/data/specialist-roles-analysis.json))
${rolesIndexLines}

## Interactive pages and reader tests
${resources.filter(r=>r.kind==='lab').map(r=>`- [${r.title}](${r.url}) ([Markdown](${r.markdown})) · ${r.scope}`).join('\n')}

## Tests (12 local questionnaires and quizzes)
${testLines}

## Claude Code output styles (43)
${outputStyleLines}

## Key Empirical Research Findings (All ${COUNTS.studies} Studies)
- [One row per study: headline number, data and page](https://agent-tune.com/research/findings.md)
- [Research Synthesis Hub](https://agent-tune.com/research) ([Markdown](https://agent-tune.com/research.md)): Full ${COUNTS.studies}-study cross-model archive (2023–2026), Personality Atlas, methodology, and open raw datasets.
${researchHighlightsText}
${extraResearchLines}

## 25 Model-Family Personality Profiles
- [All 25 Model Personality Profiles](https://agent-tune.com/models/) ([Markdown](https://agent-tune.com/models/index.md) · [Atlas Overview](https://agent-tune.com/research/ai-personality-rankings)): Side-by-side baselines across 87 primary checkpoints (93 tested incl. 6 sparse) and 6 surveys.
${modelProfileLines}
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
for(const r of resources.filter(x=>x.kind==='research'||x.kind==='guide'||x.kind==='lab')){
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
feedItems.sort((a,b)=>b.updated.localeCompare(a.updated)||a.id.localeCompare(b.id));
const latestUpdated=feedItems[0]?.updated||'2026-12-03T12:00:00Z';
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
