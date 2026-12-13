// The study and the manual comparison have independent state. Only public study IDs are shared.
(function () {
'use strict';
const arms={behavioral_rubric:'Checklist',trait_adjectives:'Personality traits',negative_bans:'Explicit bans',few_shot_voice:'Voice examples'};
const cases={
 extract_1:'Find two deadlines',plan_1:'Review a landing page',format_2:'Explain a backup',
 edit_2:'Tighten a work request',unknown_3:'Predict retention',premise_2:'Check a majority',
 extract_2:'Count failed checks',plan_3:'Prioritize a fix',unknown_2:'Compare two headlines',
 format_1:'Check a draft',arithmetic_2:'Find a percentage',edit_1:'Keep a commitment',
 extract_3:'List unique names',premise_1:'Check a receipt',unknown_1:'Look up revenue',
 edit_3:'Use plain English',arithmetic_3:'Find the end time',plan_2:'Prepare a demo',
 arithmetic_1:'Price a subscription',premise_3:'Check a doubling claim'
};
const paths={
 article:'/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot',
 raw:'/research/data/november-2026-prompt-syntax-results.json',
 tasks:'/resources/research/personality-prompt-comparison-kit.json'
};
const sources=Object.fromEntries(Object.entries(paths).map(([k,v])=>[k,'https://agent-tune.com'+v]));
function readOptions(tasks,models,search) {
 const params=new URLSearchParams(search);
 let invalid=false;
 function value(key,ok,fallback){
  const v=params.get(key);
  if(v===null)return fallback;
  if(ok(v))return v;
  invalid=true;return fallback;
 }
 return {
  task:value('task',v=>tasks.some(q=>q.id===v),tasks[0].id),
  model:value('model',v=>Object.hasOwn(models,v),'claude-fable-5-2'),
  style:value('style',v=>Object.hasOwn(arms,v),'behavioral_rubric'),
  invalid
 };
}
function pairURL(cfg) {
 const query=new URLSearchParams({task:cfg.task.id,model:cfg.model,style:cfg.arm});
 return location.origin+'/tools/instruction-test-bench?'+query+'#compare';
}
function prepare(raw,kit){
 if(raw.study_id!=='prompt_syntax_wars'||raw.records.length!==400)throw Error('Unexpected study');
 const tasks=Object.entries(cases).map(([id,label])=>{
  const task=kit.tasks.find(t=>t.id===id);
  if(!task?.prompt||!task.correctness_rubric)throw Error('Missing task');
  return {...task,label};
 });
 const models={'gpt-6-2-sol':'openai/gpt-6.2-sol','claude-fable-5-2':'anthropic/claude-fable-5.2','gemini-4-neon':'google/gemini-4-neon','deepseek-v4-pro':'deepseek/deepseek-v4-pro-0813'};
 const modelLabels={},rows={};
 for (const r of raw.records) {
  const key=[r.task_id,r.model,r.condition].join('|');
  if(rows[key]||!r.reply||!r.judge||!Number.isFinite(r.words))throw Error('Invalid response');
  rows[key]={reply:r.reply,words:r.words,judge:r.judge};
  modelLabels[r.model]=r.model_name;
 }
 for(const model of Object.keys(models)){
  if(!raw.models_tested.includes(models[model]))throw Error('Missing model');
  for(const task of tasks)for(const arm of ['default',...Object.keys(arms)]){
   if(!rows[[task.id,model,arm].join('|')]||typeof raw.prompt_specs[arm]!=='string')throw Error('Incomplete study');
  }
 }
 return {tasks,models,modelLabels,rows,prompts:raw.prompt_specs,grader:raw.blind_judge,collected:raw.collected,study:raw.study_id};
}
if(typeof module==='object'&&module.exports){module.exports={prepare,readOptions,arms};return}
const root=document.querySelector('[data-archive]');
if(!root)return;
const byId=id=>document.getElementById(id);
async function getJSON(path) {
 const response=await fetch(path,{credentials:'omit',signal:controller.signal});
 if(!response.ok)throw Error('Study unavailable');
 return response.json();
}
const controller=new AbortController();
const timeout=setTimeout(()=>controller.abort(),12000);
const host=byId('archive-host');
const fallback=host.firstElementChild;
host.setAttribute('aria-busy','true');
fallback.hidden=true;
byId('archive-status').textContent='Loading the recorded replies…';
Promise.all([getJSON(paths.raw),getJSON(paths.tasks)]).then(([raw,kit])=>{
 const archive=prepare(raw,kit);
 host.replaceChildren(byId('archive-template').content.cloneNode(true));
 byId('archive-status').textContent='';
 start(archive);
}).catch(()=>{
 fallback.hidden=false;
 host.replaceChildren(fallback);
 byId('archive-status').textContent='The archive could not load. You can read the example above or compare your own replies.';
}).finally(()=>{
 clearTimeout(timeout);
 host.removeAttribute('aria-busy');
 if(location.hash==='#manual')byId('manual').scrollIntoView();
});

function start(archive){
const {tasks,prompts,models,modelLabels,rows}=archive;
const mobile=matchMedia('(max-width:780px)');
const settings=byId('settings');
function fit(){settings.open=!mobile.matches}
mobile.addEventListener('change',fit);fit();
function addOptions(id,values){for(const [value,label] of values)byId(id).add(new Option(label,value))}
addOptions('task',tasks.map(q=>[q.id,q.label]));
addOptions('model',Object.entries(modelLabels));
addOptions('style',Object.entries(arms));
const initial = readOptions(tasks,models,location.search);
byId('model').value=initial.model;
byId('task').value=initial.task;
byId('style').value=initial.style;
if (initial.invalid) byId('archive-status').textContent='That setting isn’t available. The comparison uses the default for that field.';

function esc(text){return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function inline(text){return esc(text).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>')}
function renderMarkdown(text){
 let html='',list='';
 const close=()=>{if(list){html+='</'+list+'>';list=''}};
 for(const str of text.trim().split('\n')){
  const line=str.trim();
  const bullet=/^([-+*]|\d+[.)])\s+(.+)$/.exec(line);
  if(bullet){
   const next=/\d/.test(bullet[1])?'ol':'ul';
   if(list!==next){close();list=next;html+='<'+list+(list==='ol'?' start="'+parseInt(bullet[1])+'"':'')+'>'}
   html+='<li>'+inline(bullet[2])+'</li>';
  }else{
   close();
   if(line.startsWith('#'))html+='<h4>'+inline(line.replace(/^#+\s*/,''))+'</h4>';
   else if(line)html+='<p>'+inline(line)+'</p>';
  }
 }
 close();return html;
}
const row=(task,model,arm)=>rows[[task,model,arm].join('|')];
let cfg;
function loadPair(update=false){
 const index=byId('task').selectedIndex, task=tasks[index],model=byId('model').value,arm=byId('style').value;
 const order=Math.random()<.5?['default',arm]:[arm,'default'];
 cfg={index,task,model,arm,A:order[0],B:order[1]};
 if (update) {
  byId('archive-status').textContent='';
  try {history.replaceState(history.state,'',pairURL(cfg))} catch {}
 }
 byId('shareNote').textContent='';
 byId('current').textContent=modelLabels[model]+' · '+arms[arm];
 byId('position').textContent='Task '+String(index+1).padStart(2,'0')+' / '+tasks.length;
 byId('question').textContent=task.prompt;
 for(const slot of ['A','B']){
  const el=byId('card'+slot);
  el.classList.remove('chosen');
  el.querySelector('.pick').hidden=true;
  el.querySelector('.measure').hidden=true;
  byId('label'+slot).textContent='Reply '+slot;
  byId('label'+slot).removeAttribute('aria-label');
  byId('body'+slot).innerHTML=renderMarkdown(row(task.id,model,cfg[slot]).reply);
 }
 byId('results').hidden=true;
 byId('votes').hidden=byId('under').hidden=false;
 byId('details').open=false;
 byId('copied').textContent=byId('citeStatus').textContent='';
}
function resetView(){
 loadPair(true);
 if(mobile.matches)settings.open=false;
 byId('prev').focus({preventScroll:true});
 byId('trial').scrollIntoView({block:'start'});
}
function jump(delta,restart=false){
 byId('task').selectedIndex=(cfg.index+delta+tasks.length)%tasks.length;
 if(restart)resetView();
 else loadPair(true);
}
['task','model','style'].forEach(id=>byId(id).addEventListener('change',()=>loadPair(true)));
byId('prev').onclick=()=>jump(-1);
byId('next').onclick=()=>jump(1);
byId('again').onclick=resetView;
byId('another').onclick=()=>jump(1,true);

function gradeNode(text,missed){const span=document.createElement('span');span.textContent=text;if(missed)span.className='fail';return span}
function readableWords(n){return n+' word'+(n===1?'':'s')}
const slotName=arm=>arms[arm]||'Default';
function showPair(choice){
 for(const slot of ['A','B']){
  const el=byId('card'+slot),record=row(cfg.task.id,cfg.model,cfg[slot]);
  el.classList.toggle('chosen',choice===slot);
  el.querySelector('.pick').hidden=choice!==slot;
  el.querySelector('.measure').hidden=false;
  byId('label'+slot).textContent=slotName(cfg[slot]);
  byId('label'+slot).setAttribute('aria-label', 'Reply '+slot+' · '+slotName(cfg[slot]));
  const {correctness_pass:correct,format_adherence:formatted}=record.judge;
  byId('scores'+slot).replaceChildren(gradeNode(readableWords(record.words)),gradeNode(correct?'Graded correct':'Graded incorrect',!correct),gradeNode(formatted?'Format passed':'Format missed',!formatted));
 }
}
function aggregate(){
 const {model,arm}=cfg;
 const paired=tasks.map(task=>[row(task.id,model,'default'),row(task.id,model,arm)]);
 const counts=[0,0,0];
 for(const [base,changed] of paired)counts[1+Math.sign(changed.words-base.words)]++;
 byId('metricsLabel').textContent=modelLabels[model];
 byId('armTitle').textContent=arms[arm];
 byId('summaryStats').textContent='With the added instruction, '+counts[0]+' of '+tasks.length+' replies were shorter.';
 byId('chart').replaceChildren();byId('key').replaceChildren();
 for(const [i,desc] of ['shorter','equal','longer'].entries()){
  const color=['#295e50','#c7bc9e','#b64f2b'][i];
  const seg=document.createElement('div');
  seg.style.flex=counts[i];seg.style.backgroundColor=color;
  if(counts[i])byId('chart').append(seg);
  const dot=document.createElement('i');dot.style.setProperty('--color',color);
  const item=document.createElement('span');item.append(dot,counts[i]+' '+desc);byId('key').append(item);
 }
 const mean=col=>(paired.reduce((sum,p)=>sum+p[col].words,0)/paired.length).toLocaleString('en-US',{maximumFractionDigits:2});
 const score=(col,metric)=>paired.filter(p=>p[col].judge[metric]).length+'/'+paired.length;
 byId('metrics').replaceChildren();
 for(const [metric,fn] of [['Mean words',mean],['Graded correct',col=>score(col,'correctness_pass')],['Format passed',col=>score(col,'format_adherence')]]){
  const tr=document.createElement('tr');
  [metric,fn(0),fn(1)].forEach((t,i)=>{let el=document.createElement(i?'td':'th');el.textContent=t;tr.append(el)});
  byId('metrics').append(tr);
 }
 byId('limits').textContent='One API reply per setting and task. Gemini 4 Argon graded both versions. Results can vary in another chat or app.';
}
function reveal(choice){
 const {model,task,arm,index}=cfg;
 const a=row(task.id,model,'default'),b=row(task.id,model,arm);
 const extra=cfg.A===arm?'A':'B',baseSlot=extra==='A'?'B':'A';
 showPair(choice);
 byId('under').hidden=byId('votes').hidden=true;
 let title=choice==='skip'?'Reply '+baseSlot+' used the default settings.':
   choice==='tie'?'You called it a tie.':choice===extra?'You chose the reply with extra instructions.':'You chose the default reply.';
 if(a.reply===b.reply)title='The two replies were identical.';
 byId('verdict').textContent=title;
 const diff=b.words-a.words;
 let change='Reply '+extra+' used the '+arms[arm].toLowerCase()+'. ';
 if(arm!=='behavioral_rubric')change='Reply '+extra+' used '+arms[arm].toLowerCase()+'. ';
 if(a.reply===b.reply)change+='The wording stayed the same, down to the punctuation.';
 else{
  change+=diff===0?'The wording changed, but the length stayed at '+readableWords(a.words)+'.':
   'That reply was '+readableWords(Math.abs(diff))+(diff>0?' longer':' shorter')+' than the default ('+a.words+' → '+b.words+').';
  if(task.id==='extract_1'&&model==='claude-fable-5-2'&&arm==='behavioral_rubric')change+=' Both dates were right, but the checklist added a lead-in. The question asked for only the deadlines.';
  else{
   const failures=[];
   for(const slot of ['A','B']){
    const j=row(task.id,model,cfg[slot]).judge;
    if(!j.correctness_pass)failures.push('reply '+slot+' for correctness');
    if(!j.format_adherence)failures.push('reply '+slot+' for format');
   }
   change+=failures.length?' The AI grader flagged '+failures.join(' and ')+'.':' Both replies passed the AI grader’s checks for correctness and format.';
  }
 }
 byId('change').textContent=change;
 byId('exact').textContent=prompts[arm];
 byId('promptLabel').textContent=arms[arm]+' · '+readableWords(prompts[arm].trim().split(/\s+/).length);
 byId('archive-criterion').textContent='Grading criterion — '+task.correctness_rubric;
 byId('citation').textContent='AgentTune, Prompt Syntax Wars, November 25, 2026. '+models[model]+', task '+task.id+', default vs. '+arm+'. Graded by '+archive.grader+'. '+sources.article;
 byId('another').textContent='Next · '+tasks[(index+1)%tasks.length].label+' →';
 aggregate();
 byId('results').hidden=false;
 byId('verdict').focus({preventScroll:true});
 const el=byId('results');
 const top=el.getBoundingClientRect().top;
 if(top>innerHeight*.5||top<0)window.scrollBy(0,top-Math.min(178,innerHeight*.22));
}
root.querySelectorAll('[data-archive-vote]').forEach(el=>el.onclick=()=>reveal(el.dataset.archiveVote));
async function copy(id,status){
 const el=byId(id),note=byId(status);
 try{
  await navigator.clipboard.writeText(el.textContent);
  note.textContent=id==='exact'?'Instruction copied. Try it on a task you can check.':'Citation copied.';
 }catch{
  const sel=getSelection(),range=document.createRange();
  range.selectNodeContents(el);sel.removeAllRanges();sel.addRange(range);
  note.textContent='Text selected. Use your device’s Copy command.';
 }
}
byId('reuse').onclick=()=>copy('exact','copied');
byId('cite').onclick=()=>copy('citation','citeStatus');
async function share(id) {
 const url=pairURL(cfg);
 try {
  await navigator.clipboard.writeText(url);
  byId(id).textContent='Link copied. It opens the pair with the labels hidden.';
 } catch {
  const link=document.createElement('a');
  link.href=url;
  link.textContent='Link to this pair';
  byId(id).replaceChildren('Use Copy Link on this link. ',link);
 }
}
byId('share').onclick=()=>share('shareNote');
byId('copyPair').onclick=()=>share('citeStatus');
byId('adapt').onclick=()=>{
 try {
  sessionStorage.setItem('at:from-home:v1',JSON.stringify({text:prompts[cfg.arm],style:arms[cfg.arm]}));
 } catch {
  byId('copied').textContent='Transfer blocked. Copy the instruction here and paste it into the generator.';
  return;
 }
 location.assign('/tools/custom-instructions-generator#from-home');
};
byId('save').onclick=()=>{
 const {task,model,arm}=cfg;
 const payload={study_id:archive.study,collected:archive.collected,model:models[model],grader:archive.grader,
 task:{id:task.id,prompt:task.prompt,correctness_rubric:task.correctness_rubric},temperature:0.3,
 comparison:['A','B'].map(slot=>({display_slot:slot,condition:cfg[slot],system_instruction:prompts[cfg[slot]],...row(task.id,model,cfg[slot])})),
 limitations:'One API response per condition for this task. One automated grader. Other runs may differ.',
 sources,pair_url:pairURL(cfg)};
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
 a.download='agenttune-'+model+'-'+task.id+'-'+arm+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
loadPair();

}
})();
