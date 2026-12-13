/* Task starters are independent of catalog filters. Edits remain in this document only. */
(() => {
'use strict';

const $=id=>document.getElementById(id),cards=JSON.parse($('task-data').textContent);
const tasks=[
['Get shorter answers','Shorter answers','shorter direct brevity brief terse no fluff concise ramble long verbose simple clear summary quick cut skip shorter speak talking reduce','Look for a decision first and one reason next.','M4 6h16M4 12h11M4 18h6'],
['Challenge my assumptions','A second opinion','challenge decision second opinion critic pushback push back disagree honest skeptical sycophancy truth plan assumptions','Look for one assumption and a way to test it.','M12 3v18M6 21h12M4 7h16M5 7l-3 8h6L5 7m14 0-3 8h6L19 7'],
['Edit without losing my voice','A lighter edit','edit editor write writing rewrite polish tone voice style copy tighten email revise grammar draft feedback','Look for a tighter draft that flags the unsupported claim.','M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4M12 20h9'],
['Plan the next step','A clear plan','planning next step action project planner work tasks schedule list track','Check that the reply separates completed work from open decisions.','M3 6l2 2 4-5M12 6h9M3 13l2 2 4-5M12 13h9M3 20h5M12 20h9'],
['Review a code change','Code review','code reviewer code review coding pull request pr engineer diff issue bug developer','Add your diff to the question. Look for a verdict, location and fix.','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'],
['Check a news claim','Check the facts','news fact facts fact-check check verify sources evidence rumors research claim','Attach the story. Check that each claim has a source and date.','M3 12l5 5L21 4M19 11v9H3V4h10']
];
const apps=[
['Meta Muse','Assistant icon → Identity → Soul','Back up Soul.md. Append one block and save. To undo, remove just that block.','muse-personality','muse meta soul soulmd md'],
['ChatGPT','Settings → Personalization → Custom instructions','On mobile, open Settings → Customize ChatGPT. Save and start a new chat.','chatgpt-personality-settings','chatgpt gpt openai'],
['Claude','Settings → Profile → Personal preferences','Open your initials first. Save the rules and start a new chat.','claude-personality','claude anthropic'],
['Gemini','Settings → Personal Intelligence → Instructions for Gemini','On the web, choose Add, paste the rules and submit.','gemini-personality','gemini google'],
['Grok','Settings → Customize Grok','Open Grok on X or grok.com. Save the rules and start a new chat.','grok-personality-settings','grok xai']
];
const ids=['concise','critic','editor','planner','code','sources'];
let current=0,active=tasks.map((_,i)=>i),drafts=cards.map(c=>c.rules);
const routes=['1-concise-assistant','2-thinking-partner','3-writing-editor','4-task-coordinator'].map(id=>'/guides/muse-soul-md-templates#'+id).concat('/library/roles/code-reviewer','/guides/grok-personality-settings');
apps.forEach(([name],i)=>$('task-app').add(new Option(name,i)));
function install(){const [name,path,note,slug]=apps[+$('task-app').value];$('path').href='/guides/'+slug;$('path').textContent=path+' ↗';$('note').textContent=note}
$('task-app').onchange=install;install();
function signal(el,variant){
 el.setAttribute('viewBox','0 0 120 40');
 el.innerHTML=Array.from({length:23},(_,i)=>{const h=3+Math.sin((i+1)*Math.PI/24)*16*(.55+.45*Math.cos(i*(2.2+variant*.39)));return '<path d="M'+(5+i*5)+' '+(20-h)+'V'+(20+h)+'" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'}).join('')
}
signal($('mark'),0);
const area=$('task-rules');
function resize(){area.style.height='0px';area.style.height=area.scrollHeight+'px'}
function clearStatus(){$('status').textContent='';$('testStatus').textContent='';$('copy').querySelector('span').textContent='Copy rules'}
function mark(){
 $('copy').disabled=!area.value.trim();$('reset').hidden=area.value===cards[current].rules;
 $('edit').textContent=area.readOnly?'Edit rules':'Done';resize();clearStatus()
}
function choose(i){
 current=i;$('pick').value=i;
 Array.from($('tasks').children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
 $('task-title').textContent=tasks[i][1];$('kind').textContent=i===4?'Role excerpt · 05':'Starter · 0'+(i+1);
 $('question').textContent=cards[i].example;$('expect').textContent=tasks[i][3];
 $('source').href=routes[i];$('source').textContent=(i<4?'See all 20 Muse templates':i===4?'See the full Code Reviewer role':'See the Grok templates')+' ↗';
 signal($('wave'),i+1);area.readOnly=true;area.value=drafts[i];mark()
}
tasks.forEach(([name,t,k,e,d],i)=>{
 const button=document.createElement('button');button.className='task';
 button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'+name;
 button.onclick=()=>choose(i);$('tasks').append(button)
})
$('pick').onchange=()=>choose(+$('pick').value)
$('edit').onclick=()=>{area.readOnly=!area.readOnly;mark();if(!area.readOnly)area.focus()}
area.oninput=()=>{drafts[current]=area.value;mark()}
$('reset').onclick=()=>{if(confirm('Replace this draft with the original rules?')){drafts[current]=cards[current].rules;choose(current)}}
const starter = area.closest('aside');
const preview = document.createElement('aside');
preview.hidden = true;
preview.setAttribute('aria-label', 'Matching template');
preview.innerHTML = '<div class="panel"><small></small><h2 aria-live="polite"></h2><p></p><a class="preview-link">Open template →</a></div>';
starter.before(preview);
const catalog = [...document.querySelectorAll('#all-types-strips a.type-card')].map(link => {
  const title = link.querySelector('.type-card-name').textContent;
  const pill = link.querySelector('.type-card-pill').textContent;
  const code = pill.split(' · ')[0];
  const words = (title + ' ' + code + ' ' + link.getAttribute('href').replace(/[-/]/g,' ')).toLowerCase();
  return { link, title, pill, words, code:code.toLowerCase() };
});
function showTemplate(match) {
  starter.hidden = !!match;
  preview.hidden = !match;
  $('source').hidden = !!match;
  if (!match) return;
  preview.querySelector('small').textContent = match.pill;
  preview.querySelector('h2').textContent = match.title;
  preview.querySelector('p').textContent = match.link.querySelector('.type-card-blurb').textContent;
  preview.querySelector('a').href = match.link.href;
}
const aliases = {
  'developer':'engineer', 'programmer':'engineer', 'backend developer':'backend engineer',
  'frontend developer':'frontend engineer', 'fullstack':'full stack', 'user experience':'ux',
  'user interface':'ux', 'interface designer':'ux', 'ui':'ux', 'ui designer':'ux', 'ui ux':'ux',
  'search engine optimization':'seo', 'marketing':'growth', 'writing':'writer', 'copywriter':'editor',
  'proofread':'editor', 'proofreading':'editor', 'fact check':'research analyst', 'fact checking':'research analyst',
  'project planning':'project manager', 'management':'manager', 'product management':'product manager',
  'testing':'qa', 'code review':'code reviewer', 'pull request':'code reviewer', 'machine learning':'ml',
  'infrastructure':'devops', 'orchestration':'orchestrator', 'data analysis':'data analyst', 'finance':'financial'
};
function filter(){
 const q=$('task-query').value.toLowerCase().trim().replace(/chat gpt/g,'chatgpt').replace('soul.md','soulmd');
 const words=q.split(/[^a-z0-9]+/).filter(Boolean);
 const app=apps.findIndex(a=>words.some(w=>a[4].split(' ').includes(w)));
 if(app>=0){$('task-app').value=app;install()}
 let guide=null;
 if(/claude/.test(q)&&/voice|speak|sound/.test(q))guide=['Change Claude’s speaking voice','claude-voice-mode-voices']
 else if(app<=0&&/avatar|identity|name/.test(q))guide=['Change your Muse avatar or name','muse-identity-md-avatar-name']
 else if(app<=0&&/memory/.test(q))guide=['Review Muse memory settings','muse-memory-md-privacy-reset']
 else if(app===0)guide=['Browse 20 Muse templates','muse-soul-md-templates']
 else if(app>=0)guide=['Set up '+apps[app][0],apps[app][3]]
 $('alt').hidden=!guide;
 if(guide){$('alt').textContent=guide[0]+' ↗';$('alt').href='/guides/'+guide[1]}
 const ignore='a i ai can for get my keep in the to want me how do change custom instructions settings what more less make it and reply replies answer answers prompt prompts template templates assistant should be personality please you is'.split(' ').concat(app>=0?apps[app][4].split(' '):[]);
 const keys=words.filter(w=>!ignore.includes(w));
 active=tasks.map((_,i)=>i).filter(i=>keys.every(w=>tasks[i].slice(0,3).join(' ').toLowerCase().split(/[^a-z0-9]+/).some(word=>word.startsWith(w))));
 const matchRoot=$('catalog-matches');
 matchRoot.replaceChildren();
 const phrase = keys.join(' ');
 const search = Object.hasOwn(aliases, phrase) ? aliases[phrase] : phrase;
 const terms = search.split(' ');
 const matches = !search ? [] : catalog.filter(({words})=>terms.every(word=>words.includes(word)));
 const exact = matches.findIndex(({code})=>code===search);
 if (exact > 0) matches.unshift(...matches.splice(exact,1));
 showTemplate(!active.length && matches[0]);
 if(matches.length){
   const caption=document.createElement('p');
   caption.textContent=matches.length===1?'Matching template':'Matching templates';
   matchRoot.append(caption);
   for(const {link,title} of matches.slice(0,3)){
     const item=document.createElement('a');
     item.href=link.href;
     item.textContent=title+' →';
     matchRoot.append(item);
   }
   const browse=document.createElement('a');
   browse.href='#browse-templates='+encodeURIComponent(search);
   browse.textContent='Search the full library ↓';
   matchRoot.append(browse);
 }
 $('empty').hidden=!!active.length||!!guide||matches.length>0;
 if(!active.length&&!matches.length)active=tasks.map((_,i)=>i);
 Array.from($('tasks').children).forEach((el,i)=>el.hidden=!active.includes(i));
 $('pick').replaceChildren(...active.map(i=>new Option(tasks[i][0],i)));
 $('pick').hidden=!active.length;
 $('clear').hidden=!q;
 if(active.length)choose(active.includes(current)?current:active[0])
}
$('task-query').oninput=filter;
$('task-query').onchange=()=>{
 if(!$('task-query').value.trim())return;
 window.atTrack?.('task_search');
 if(!$('empty').hidden)window.atTrack?.('task_empty');
};
$('clear').onclick=()=>{$('task-query').value='';filter();$('task-query').focus()}
$('task-query').onkeydown=e=>{if(e.key==='Escape')$('clear').click();if(e.key==='Enter'){if(active.length){choose(active[0]);$('copy').focus()}else preview.querySelector('a').focus()}}
// Global / opens the site search.
async function copy(rules){
 const target=rules?area:$('question'),status=rules?$('status'):$('testStatus'),text=rules?target.value:target.textContent;
 try{await navigator.clipboard.writeText(text);window.atTrack?.(rules?'integration_copy':'test_question_copy');status.textContent=rules?'Rules copied. Paste them in '+apps[+$('task-app').value][0]+'.':'Question copied.'}
 catch{window.atTrack?.('copy_error');if(rules){target.focus();target.select()}else{const r=document.createRange();r.selectNodeContents(target);getSelection().removeAllRanges();getSelection().addRange(r)}status.textContent='Text selected. Use your device’s Copy command.'}
}
$('copy').onclick=()=>copy(true);$('test').onclick=()=>copy(false)
document.querySelectorAll('#find-task [data-finder]').forEach(el=>el.hidden=false)
function navigate(){
 if(!location.hash.startsWith('#find-task='))return;
 const index=ids.indexOf(location.hash.slice('#find-task='.length));
 if(index<0)return;
 $('task-query').value=''; filter();choose(index);
 $('find-task').scrollIntoView({block:'start'});
}
filter();navigate();
window.addEventListener('hashchange',navigate);
window.addEventListener('resize',resize);
document.fonts?.ready.then(resize);

})();
