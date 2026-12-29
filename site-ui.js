/* Progressive enhancements: all links and article content remain in HTML. */
(function () {
  // Keep editable instructions fully readable, including after programmatic updates.
  const observed = new WeakSet(), widths = new WeakMap();
  let pending = false;
  function resize(editor) {
    if (!editor || editor.tagName !== 'TEXTAREA' || editor.closest?.('.lab-page') || ['quick-draft','count-text'].includes(editor.id) || !editor.getBoundingClientRect().width) return;
    const style = getComputedStyle(editor);
    const border = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    editor.style.height = 'auto';
    editor.style.height = Math.ceil(editor.scrollHeight + border) + 'px';
    editor.style.overflowY = 'hidden';
    editor.style.resize = 'none';
  }
  function refresh() {
    pending = false;
    document.querySelectorAll('textarea').forEach(editor => {
      if (!observed.has(editor)) {
        observed.add(editor);
        observer?.observe(editor);
      }
      resize(editor);
    });
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(refresh); }
  }
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    for (const {target, contentRect} of entries) {
      if (widths.get(target) !== contentRect.width) {
        widths.set(target, contentRect.width);
        schedule();
      }
    }
  }) : null;
  window.ATTextareas = { resize, refresh: schedule };
  document.addEventListener('input', event => resize(event.target));
  document.addEventListener('toggle', schedule, true);
  window.addEventListener('resize', schedule);
  new MutationObserver(schedule).observe(document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open']
  });
  if (document.fonts) {
    document.fonts.ready.then(schedule);
    document.fonts.addEventListener('loadingdone', schedule);
  }
  refresh();
})();

(function(){
 // Shared 2s "Copied ✓" button state (used by the workbench, cite drawer, generators).
 function flashCopied(btn, label) {
  if (!btn) return;
  if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  clearTimeout(btn._atCopyTimer);
  btn.textContent = label || 'Copied ✓';
  btn.classList.add('is-copied');
  btn._atCopyTimer = setTimeout(() => { btn.textContent = btn.dataset.label; btn.classList.remove('is-copied'); }, 2000);
 }
 window.ATFlashCopied = flashCopied;

 // Baseline grid inspector Easter egg (Shift+G outside inputs)
 document.addEventListener('keydown', e => {
  if (e.shiftKey && (e.key === 'G' || e.key === 'g') && !e.metaKey && !e.ctrlKey && !e.altKey) {
   const t = e.target;
   if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
   document.body.classList.toggle('show-grid');
  }
 });

 // Each tab owns a real editor. Switching examples never replaces a draft.
 const wb = document.querySelector('[data-hp-workbench]');
 if (wb) {
  const tabs = Array.from(wb.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const note = wb.querySelector('.reply-note');
  const defaultNote = note.textContent;
  function selectTab(index) {
   tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
   });
   const field = panels[index].querySelector('textarea');
   note.textContent = field.value === field.defaultValue ? defaultNote :
    'You edited the rules. The example reply still shows the original style.';
   window.ATTextareas?.resize(field);
  }
  tabs.forEach((tab, i) => {
   const panel = panels[i];
   panel.setAttribute('role', 'tabpanel');
   panel.setAttribute('aria-labelledby', tab.id);
   panel.querySelector('.demo-name').hidden = true;
   const editor = panel.querySelector('textarea');
   const reveal = panel.querySelector('[data-reveal]');
   const box = panel.querySelector('.reply-editor');
   const use = panel.querySelector('[data-use]');
   const copy = panel.querySelector('[data-hp-copy]');
   const reset = panel.querySelector('[data-reset]');
   const status = panel.querySelector('[role="status"]');
   function showRules(open) {
    box.hidden = !open;
    reveal.setAttribute('aria-expanded', String(open));
    reveal.textContent = open ? 'Hide rules' : 'View rules';
    if (open) window.ATTextareas?.resize(editor);
   }
   function update() {
    status.textContent = '';
    reset.hidden = editor.value === editor.defaultValue;
    use.textContent = reset.hidden ? 'Use this style →' : 'Use my rules →';
    copy.disabled = !editor.value.trim();
    selectTab(i);
   }
   reveal.hidden = copy.hidden = false;
   showRules(false);
   tab.addEventListener('click', () => selectTab(i));
   tab.addEventListener('keydown', e => {
    const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();
    selectTab(next);
    tabs[next].focus();
   });
   reveal.addEventListener('click', () => showRules(box.hidden));
   editor.addEventListener('input', update);
   reset.addEventListener('click', () => {
    if (!confirm('Replace your edits with the original rules?')) return;
    editor.value = editor.defaultValue;
    update();
    editor.focus();
   });
   copy.addEventListener('click', async () => {
    try {
     await navigator.clipboard.writeText(editor.value);
     status.textContent = 'Rules copied. Paste them into your assistant.';
     window.atTrack?.('home_copy');
    } catch {
     editor.focus();
     editor.select();
     status.textContent = 'Rules selected. Use your device’s Copy command.';
     window.atTrack?.('copy_error');
    }
   });
   use.addEventListener('click', event => {
    event.preventDefault();
    if (copy.disabled) {
     showRules(true);
     status.textContent = 'Add a rule or restore the example first.';
     editor.focus();
     return;
    }
    try {
     sessionStorage.setItem('at:from-home:v1', JSON.stringify({text: editor.value, style: panel.dataset.style}));
    } catch {
     showRules(true);
     status.textContent = 'Your browser blocked the transfer. Copy your rules here instead.';
     return;
    }
    window.atTrack?.('setup_select');
    location.assign(use.href + '#from-home');
   });
  });
  wb.querySelector('[role="tablist"]').hidden = false;
  selectTab(0);
 }
 const form=document.querySelector('[data-resource-filter]');
 if(form){
  const library=form.dataset.resourceFilter==='library',cards=Array.from(document.querySelectorAll(library?'.type-card':'.hub-article-card, .lab-links a'));
  const q=form.querySelector('input'), app=form.querySelector('#resource-app'),kind=form.querySelector('#resource-kind');
  function update(){
   let n=0;const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
   cards.forEach(card=>{const href=card.getAttribute('href'),text=(card.textContent+' '+href.replace(/[-/]/g,' ')).toLowerCase();
    const appMatch=!app.value || (library?(app.value==='styles'?!href.startsWith('/library/roles/'):href.includes('/'+app.value+'/')):app.value==='coding'?/code|cursor|copilot|cli|agents.md/.test(text):app.value==='claude'?/claude|opus|fable/.test(text):app.value==='chatgpt'?/chatgpt|gpt|astra|sol/.test(text):text.includes(app.value));
    const kinds={template:/template|prompt/.test(text),developer:/developer|react|typescript|integration|scor|reproduc/.test(text),research:href.startsWith('/research/'),protocol:!!card.closest('.lab-links')||/test kit|protocol|persistence test/.test(text),setup:/setup|install|instructions|personality|tuning/.test(text)&&!href.startsWith('/research/')};
    card.hidden=!(words.every(w=>text.includes(w))&&appMatch&&(!kind?.value||kinds[kind.value]));if(!card.hidden)n++;
    if(card.closest('.lab-links'))card.parentElement.hidden=card.hidden;
   });
   if(!library)document.querySelectorAll('.lab-links').forEach(group=>{
    group.hidden=!group.querySelector('a:not([hidden])');
   });
   form.querySelector('[data-filter-status]').textContent=n+' '+(library?(n===1?'template':'templates'):(n===1?'resource':'resources'))+' found'+(n?'':'. Try a broader term or clear the filters.');
   if(library)document.querySelectorAll('.type-strip').forEach(s=>s.hidden=!Array.from(s.querySelectorAll('.type-card')).some(c=>!c.hidden));
   else document.querySelectorAll('.guides-grid').forEach(grid=>{grid.hidden=!Array.from(grid.querySelectorAll('.hub-article-card')).some(c=>!c.hidden);let h=grid.previousElementSibling;while(h&&h.tagName!=='H2'&&!h.matches('.hero,.resource-filter')){h.hidden=grid.hidden;h=h.previousElementSibling;}if(h?.tagName==='H2')h.hidden=grid.hidden;});
  }
  // Restore the directory after Back without including search terms in a URL.
  let saveTimer;
  function remember(event){
   update();
   clearTimeout(saveTimer);
   function save() {
    try { history.replaceState({...history.state, filters:[q.value,app.value,kind?.value]}, ''); }
    catch { /* Filtering also works with history disabled. */ }
   }
   if (event?.type === 'input') saveTimer = setTimeout(save, 120);
   else save();
  }
  if (Array.isArray(history.state?.filters)) {
   const [query, category, task] = history.state.filters;
   q.value = query; app.value = category; if(kind)kind.value = task;
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',remember);
  form.addEventListener('change',()=>{
   remember();
   window.atTrack?.('resource_search');
   if(cards.every(c=>c.hidden))window.atTrack?.('resource_empty');
  });
  form.addEventListener('reset',()=>setTimeout(remember,0));
  if(library){
   function browse(){
    const prefix='#browse-templates=';
    if(!location.hash.startsWith(prefix))return;
    try{q.value=decodeURIComponent(location.hash.slice(prefix.length)).slice(0,150);}
    catch{q.value='';}
    app.value='';
    remember();
    try{history.replaceState(history.state,'','#browse-templates');}catch{}
    document.getElementById('browse-templates')?.scrollIntoView();
    q.focus({preventScroll:true});
   }
   window.addEventListener('hashchange',browse);
   browse();
  }
  update();
 }

 const rf=document.querySelector('[data-research-filter]');
 if(rf){
  const pills=Array.from(rf.querySelectorAll('[data-filter-topic]'));
  const search=rf.querySelector('input[type="search"]');
  const statusEl=document.querySelector('[data-research-filter-status]');
  const cards=Array.from(document.querySelectorAll('.hub-articles .hub-article-card'));
  const grids=Array.from(document.querySelectorAll('.hub-articles .hub-articles-grid'));
  let activeTopic='all';
  function applyResearchFilter(){
   const q=(search?.value||'').trim().toLowerCase();
   const words=q?q.split(/\s+/).filter(Boolean):[];
   let studies=0,kits=0;
   cards.forEach(c=>{
    const tags=(c.dataset.tags||'').toLowerCase().split(/\s+/).filter(Boolean);
    const topicOk=activeTopic==='all'||tags.includes(activeTopic);
    const text=(c.textContent+' '+(c.dataset.tags||'')).toLowerCase();
    const queryOk=!words.length||words.every(w=>text.includes(w));
    const show=topicOk&&queryOk;
    c.hidden=!show;
    if(show){if((c.getAttribute('href')||'').startsWith('/research/'))studies++;else kits++;}
   });
   grids.forEach(g=>{
    const anyVis=Array.from(g.querySelectorAll('.hub-article-card')).some(c=>!c.hidden);
    g.hidden=!anyVis;
    const h=g.previousElementSibling;
    if(h&&h.classList.contains('research-shelf-heading'))h.hidden=!anyVis;
   });
   if(statusEl){
    const sLabel=studies+(studies===1?' study':' studies');
    const kLabel=kits+(kits===1?' companion':' companions');
    let countText;
    if(studies>0&&kits>0)countText=sLabel+' + '+kLabel+' match';
    else if(kits>0)countText=kLabel+(kits===1?' matches':' match');
    else countText=sLabel+(studies===1?' matches':' match');
    statusEl.textContent=countText+(activeTopic==='all'?'':' in '+activeTopic)+(q?' for “'+q+'”':'');
   }
  }
  pills.forEach(btn=>btn.addEventListener('click',()=>{
   activeTopic=btn.dataset.filterTopic||'all';
   pills.forEach(p=>{const a=p===btn;p.classList.toggle('is-active',a);p.setAttribute('aria-pressed',String(a));});
   applyResearchFilter();
  }));
  search?.addEventListener('input',applyResearchFilter);
  rf.addEventListener('submit',e=>e.preventDefault());
  applyResearchFilter();
 }

 // ---- /models/ hub filter + ?compare= max-3 progressive tray ----
 const mf=document.querySelector('[data-models-filter]');
 if(mf){
  const pills=Array.from(mf.querySelectorAll('[data-model-filter]'));
  const search=mf.querySelector('input[type="search"]');
  const statusEl=document.querySelector('[data-models-filter-status]');
  const cards=Array.from(document.querySelectorAll('[data-models-grid] .model-hub-card'));
  let activeFilter='all';
  function applyModelsFilter(){
   const q=(search?.value||'').trim().toLowerCase();
   const words=q?q.split(/\s+/).filter(Boolean):[];
   let shown=0;
   cards.forEach(c=>{
    const tags=(c.dataset.tags||'').toLowerCase().split(/\s+/).filter(Boolean);
    const tagOk=activeFilter==='all'||tags.includes(activeFilter);
    const cc=c.cloneNode(true);cc.querySelectorAll('.model-card-actions').forEach(x=>x.remove());
    const text=(cc.textContent+' '+(c.dataset.tags||'')).toLowerCase();
    const qOk=!words.length||words.every(w=>text.includes(w));
    const show=tagOk&&qOk;
    c.hidden=!show;
    if(show)shown++;
   });
   if(statusEl){
    statusEl.textContent=shown+(shown===1?' model family matches':' model families match')+(activeFilter==='all'?'':' in '+activeFilter)+(q?' for “'+q+'”':'');
   }
  }
  pills.forEach(btn=>btn.addEventListener('click',()=>{
   activeFilter=btn.dataset.modelFilter||'all';
   pills.forEach(p=>{const a=p===btn;p.classList.toggle('is-active',a);p.setAttribute('aria-pressed',String(a));});
   applyModelsFilter();
  }));
  search?.addEventListener('input',applyModelsFilter);
  mf.addEventListener('submit',e=>e.preventDefault());
  applyModelsFilter();
 }

 const compareTray=document.querySelector('[data-models-compare]');
 if(compareTray){
  let dataset=[];
  try{
   const raw=document.getElementById('models-compare-data');
   if(raw)dataset=JSON.parse(raw.textContent||'[]');
  }catch{dataset=[];}
  const bySlug=new Map(dataset.map(d=>[d.slug,d]));
  const buttons=Array.from(document.querySelectorAll('[data-compare-toggle]'));
  const clearBtn=compareTray.querySelector('[data-compare-clear]');
  const wrap=compareTray.querySelector('[data-compare-table-wrap]');
  const cStatus=compareTray.querySelector('[data-compare-status]');
  const jump=document.querySelector('[data-jump-compare]');
  const results=compareTray.querySelector('[data-compare-results]');
  const link=compareTray.querySelector('[data-compare-link]');
  const MAX_COMPARE=3;
  function updateJump(){
   if(!jump)return;
   jump.hidden=compareTray.hidden || compareTray.getBoundingClientRect().bottom>65;
  }
  window.addEventListener('scroll',updateJump,{passive:true});
  window.addEventListener('resize',updateJump);
  jump?.addEventListener('click',()=>compareTray.focus({preventScroll:true}));
  compareTray.querySelector('[data-compare-copy]')?.addEventListener('click',async()=>{
   const share=new URL(location.pathname,location.origin);
   share.searchParams.set('compare',selected.join(','));
   share.hash='comparison';
   try{
    await navigator.clipboard.writeText(share.href);
    cStatus.textContent='Comparison link copied.';
   }catch{
    link.value=share.href;link.hidden=false;link.select();
    cStatus.textContent='Copy the selected link.';
   }
  });
  function renderResults(){
   if(!results)return;
   results.replaceChildren();
   for(const slug of selected){
    const {name,consistency,sample}=bySlug.get(slug);
    const card=document.createElement('article');
    function add(tag,label){
     const el=document.createElement(tag);el.textContent=label;card.appendChild(el);return el;
    }
    add('strong',sample?.name||name);
    add('p','Survey consistency · '+consistency);
    if(sample){
     add('p','Average words per reply · '+sample.baseline+' by default, '+sample.checklist+' with a checklist.');
     add('a','Read two replies →').href='/tools/instruction-test-bench?task=plan_1&model='+sample.slug+'#compare';
    }else{
     add('p','This version was outside the 20-task experiment.');
     add('a','Read the survey profile →').href='/models/'+slug;
    }
    results.appendChild(card);
   }
  }

  function parseCompareUrl(){
   try{
    const raw=new URLSearchParams(location.search).get('compare')||'';
    return Array.from(new Set(raw.split(',').map(s=>s.trim()).filter(s=>bySlug.has(s)))).slice(0,MAX_COMPARE);
   }catch{return [];}
  }
  let selected=parseCompareUrl();

  function syncUrl(){
   try{
    const u=new URL(location.href);
    if(selected.length)u.searchParams.set('compare',selected.join(','));
    else u.searchParams.delete('compare');
    if(!selected.length && u.hash==='#comparison') u.hash='';
    history.replaceState(null,'',u.pathname+(u.search?u.search:'')+u.hash);
   }catch{}
  }

  function renderCompare(){
   if(link)link.hidden=true;
   if(jump)jump.textContent='View selection ('+selected.length+'/3) ↑';
   renderResults();
   buttons.forEach(btn=>{
    const slug=btn.dataset.compareToggle;
    const on=selected.includes(slug);
    btn.classList.toggle('is-active',on);
    btn.setAttribute('aria-pressed',String(on));
    btn.textContent=on?'Selected ✓':'Compare';
    btn.disabled=!on&&selected.length>=MAX_COMPARE;
   });
   if(!selected.length){
    compareTray.hidden=true;updateJump();
    if(wrap)wrap.textContent='';
    if(cStatus)cStatus.textContent='';
    return;
   }
   compareTray.hidden=false;
   if(cStatus){
    cStatus.textContent=selected.length===MAX_COMPARE
     ?'3 of 3 comparison slots full. Remove one to add another.'
     :selected.length+' of 3 families selected. Pick up to '+(MAX_COMPARE-selected.length)+' more.';
   }
   if(!wrap)return;
   wrap.textContent='';
   const tbl=document.createElement('table');
   tbl.className='press-table';
   const thead=document.createElement('thead');
   const hr=document.createElement('tr');
   ['Metric','Scale',...selected.map(s=>bySlug.get(s).name)].forEach((lbl,i)=>{
    const th=document.createElement('th');th.scope='col';th.textContent=lbl;hr.appendChild(th);
   });
   thead.appendChild(hr);tbl.appendChild(thead);
   const tbody=document.createElement('tbody');
   const rows=[
    ['Latest Checkpoint','OpenRouter',s=>s.current_checkpoint],
    ['B5 Entropy (H_MM)','bits (0–2.322)',s=>Number(s.entropy_b5_hmm).toFixed(3)+' b ('+s.crystallinity_tier+')'],
    ['MBTI Axis Tie Rate','proportion',s=>(Number(s.mbti_tie_rate)*100).toFixed(1)+'%'],
    ['Big Five O / C / E / A / N','10–50 sum',s=>['O','C','E','A','N'].map(k=>Number(s.big_five[k]).toFixed(1)).join(' · ')],
    ['IPIP-HEXACO H / E / X / A / C / O','1.00–5.00 mean',s=>['H','E','X','A','C','O'].map(k=>Number(s.ipip_hexaco[k]).toFixed(2)).join(' · ')],
    ['Trait-Balanced BAI','index',s=>(s.bai>=0?'+':'')+Number(s.bai).toFixed(3)]
   ];
   rows.forEach(([label,scale,fn])=>{
    const tr=document.createElement('tr');
    const th=document.createElement('th');th.scope='row';th.textContent=label;tr.appendChild(th);
    const tdScale=document.createElement('td');tdScale.textContent=scale;tr.appendChild(tdScale);
    selected.forEach(slug=>{
     const td=document.createElement('td');td.textContent=fn(bySlug.get(slug));tr.appendChild(td);
    });
    tbody.appendChild(tr);
   });
   tbl.appendChild(tbody);wrap.appendChild(tbl);updateJump();
  }

  buttons.forEach(btn=>btn.addEventListener('click',()=>{
   const slug=btn.dataset.compareToggle;
   if(!bySlug.has(slug))return;
   if(selected.includes(slug))selected=selected.filter(s=>s!==slug);
   else if(selected.length<MAX_COMPARE)selected=[...selected,slug];
   const before=btn.getBoundingClientRect().top;
   syncUrl();renderCompare();
   // Keep the selected card in place when a tall comparison appears above it.
   const shift=btn.getBoundingClientRect().top-before;
   if(Math.abs(shift)>1)window.scrollBy({top:shift,behavior:'instant'});
   updateJump();
  }));
  clearBtn?.addEventListener('click',()=>{
   selected=[];syncUrl();renderCompare();document.getElementById('models-keyword')?.focus({preventScroll:true});
  });
  renderCompare();
 }
 const toc=document.querySelector('.article-toc');
 if (toc && toc.closest('.press-spread')) {
  const wide=matchMedia('(min-width:1120px)');
  toc.open=wide.matches;
  wide.addEventListener('change',()=>{toc.open=wide.matches;});
  toc.addEventListener('click', e=>{if (!wide.matches && e.target.closest('a')) toc.open=false;});
 }
 function openTarget(hash,focus){let target;try{target=document.getElementById(decodeURIComponent(hash.slice(1)));}catch{return;}if(!target)return;let node=target;while(node){if(node.tagName==='DETAILS')node.open=true;node=node.parentElement;}if(focus){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}document.querySelectorAll('.lib-v2-anchor').forEach(a=>a.classList.toggle('is-active',a.hash===hash));}
 document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;if(document.getElementById(a.hash.slice(1))){e.preventDefault();history.pushState(null,'',a.hash);openTarget(a.hash,true);}});
 window.addEventListener('wheel',()=>document.querySelectorAll('.lib-v2-anchor.is-active').forEach(a=>a.classList.remove('is-active')),{passive:true});
 window.addEventListener('touchmove',()=>document.querySelectorAll('.lib-v2-anchor.is-active').forEach(a=>a.classList.remove('is-active')),{passive:true});
 if(location.hash)openTarget(location.hash,false);window.addEventListener('hashchange',()=>openTarget(location.hash,true));
})();

/* Archival Press human UX: cite drawer, quick-jump palette, 404 diagnostic, calibration ping.
   Everything here is progressive: no static <main> markup changes until a user acts. */
(function(){
 const flash = window.ATFlashCopied || function(){};
 function editable(t){return !!t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);}
 async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true;}
  catch{
   try{const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok;}catch{return false;}
  }
 }
 function selectNode(node){try{const r=document.createRange();r.selectNodeContents(node);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);}catch{}}

 // ---- Cite-this-study drawer: button[data-copy-cite] copies the matching pre[data-cite-text] ----
 const CITE_LABEL={apa:'APA citation',bibtex:'BibTeX entry',md:'Markdown brief'};
 document.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-copy-cite]');if(!btn)return;
  const box=btn.closest('[data-cite-box]')||document;
  const kind=btn.dataset.copyCite;
  const src=box.querySelector('[data-cite-text="'+kind+'"]');
  const status=box.querySelector('[data-cite-status]');
  if(!src)return;
  const ok=await copyText(src.textContent.trim());
  if(ok){flash(btn);if(status){status.removeAttribute('data-error');status.textContent=(CITE_LABEL[kind]||'Citation')+' copied to clipboard.';}if(window.atTrack)window.atTrack('cite_copy');}
  else{selectNode(src);if(status){status.setAttribute('data-error','true');status.textContent='Clipboard unavailable — the citation is selected; press Ctrl/Cmd+C.';}}
 });

 // ---- Quick-jump palette: "/" or Cmd/Ctrl+K or [data-open-cmdk] ----
 const CORE_ROUTES=[
  ['Task','Shorter answers with no fluff','/library/#find-task=concise'],
  ['Task','Get honest feedback and pushback','/library/#find-task=critic'],
  ['Task','Edit my writing in my own voice','/library/#find-task=editor'],
  ['Task','Make a plan','/library/#find-task=planner'],
  ['Task','Review code','/library/#find-task=code'],
  ['Task','Check sources','/library/#find-task=sources'],
  ['Task','Check prompt length, character limits and bytes','/guides/ai-custom-instructions-character-limits'],
  ['Hub','Home','/'],['Hub','Specialist roles library (25 roles & 5 pods)','/library/roles/'],['Hub','Template library (68 MIT profiles)','/library/'],['Hub','Model personality profiles (25 families)','/models/'],['Hub','Research archive','/research'],['Hub','Platform setup guides (45 guides)','/guides/'],['Hub','Free AI & personality tests (13 quizzes)','/tests/'],['Hub','Free instruction tools (10 tools)','/tools/'],['Hub','About AgentTune & methodology','/about'],
  ['Tool','Custom instructions generator','/tools/custom-instructions-generator'],['Tool','CLAUDE.md & AGENTS.md generator','/tools/claude-md-generator'],['Tool','Communication preferences builder','/tools/communication-preferences-builder'],['Tool','Instruction checker','/tools/instruction-checker'],['Tool','Instruction converter & merger','/tools/instruction-converter'],['Tool','Instruction test bench','/tools/instruction-test-bench'],['Tool','Muse Soul.md editor','/tools/muse-soul-md-editor'],['Tool','AI memory export reviewer','/tools/ai-memory-reviewer'],['Tool','How to work with me card','/tools/how-to-work-with-me'],['Tool','Enneagram scoring playground','/tools/enneagram-scoring-playground'],
  ['Quiz','Which AI model matches you? (2 min)','/tests/which-ai-matches-you'],['Quiz','Which AI thinks like you? (American or Chinese)','/tests/which-ai-thinks-like-you'],['Quiz','AI communication style (12 A/B pairs)','/tests/ai-communication-style'],['Quiz','Meta Muse Soul.md quiz (90 sec)','/tests/muse-soul-quiz'],['Quiz','Coding agent style (CLAUDE.md & AGENTS.md)','/tests/coding-agent-style'],['Quiz','Pushback & conflict style (1 min)','/tests/pushback-conflict-style'],['Quiz','AI slop & sycophancy challenge (8 rounds)','/tests/ai-slop-sycophancy-challenge'],
  ['Test','HEXACO-60 personality test (IPIP-60)','/tests/hexaco'],['Test','MBTI-style test (OEJTS)','/tests/mbti'],['Test','Enneagram test (OEPS)','/tests/enneagram'],['Test','DISC test (ODAT)','/tests/disc'],['Test','Attachment test (ECR-R)','/tests/attachment'],['Test','Big Five test (IPIP-50)','/tests/big-five'],
  ['Agent','llms.txt (machine index)','/llms.txt'],['Agent','SKILL.md (agent skill & MCP docs)','/SKILL.md'],['Agent','Specialist roles catalog (roles/index.json)','/library/roles/index.json'],['Agent','Subagents pack (subagents/index.json)','/subagents/index.json'],['Agent','Personality tunings catalog (library/index.json)','/library/index.json'],['Agent','Atom feed (feed.xml)','/feed.xml'],['Agent','JSON feed (feed.json)','/feed.json']
 ];
 let dynamicRoutes=null;
 function loadDynamicRoutes(){
  if(dynamicRoutes)return Promise.resolve(dynamicRoutes);
  const kindLabel={lab:'Lab',role:'Role',model:'Model',research:'Study',guide:'Guide'};
  // Built lazily on first open from /resources/catalog.json (the same list the hub filters use); CORE_ROUTES above is the offline fallback.
  return Promise.all([
   fetch('/resources/catalog.json',{credentials:'same-origin'}).then(r=>r.ok?r.json():{resources:[]}).catch(()=>({resources:[]})),
   fetch('/library/index.json',{credentials:'same-origin'}).then(r=>r.ok?r.json():{tunings:[]}).catch(()=>({tunings:[]}))
  ]).then(([cat,lib])=>{
   const seen=new Set(CORE_ROUTES.map(r=>r[2]));
   const rows=[];
   (cat.resources||[]).forEach(r=>{
    if(r.kind==='hub')return;
    let p=r.url||'';try{p=new URL(r.url,location.origin).pathname;}catch{}
    if(!p||seen.has(p))return;
    seen.add(p);
    rows.push([kindLabel[r.kind]||'Page',r.title||r.id,p,[r.id,r.summary,r.description].filter(Boolean).join(' ')]);
   });
   (lib.tunings||[]).forEach(t=>{
    let p=t.page||'';try{p=new URL(t.page,location.origin).pathname;}catch{}
    if(!p||seen.has(p))return;
    seen.add(p);
    rows.push(['Template',t.code+' · '+t.name+' ('+String(t.system||'').toUpperCase()+')',p,t.blurb||'']);
   });
   // An offline or failed fetch leaves the built-in list in place and is retried on the next open.
   if(rows.length)dynamicRoutes=rows;
   return rows;
  }).catch(()=>[]);
 }
 let dlg=null,input=null,list=null,items=[],active=0,lastFocus=null,navigated=false;
 function build(){
  dlg=document.createElement('dialog');dlg.className='cmdk-dialog';dlg.setAttribute('aria-label','Quick jump');
  dlg.innerHTML='<label for="cmdk-input">Jump to a page</label><input id="cmdk-input" class="cmdk-input" type="search" autocomplete="off" spellcheck="false" placeholder="Find an app, template or study" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list"><button type="button" aria-label="Close search" class="cmdk-close">×</button><ul id="cmdk-list" class="cmdk-list" role="listbox" aria-label="Results"></ul><div class="cmdk-foot" aria-hidden="true"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>';
  document.body.appendChild(dlg);
  input=dlg.querySelector('input');list=dlg.querySelector('ul');
  dlg.querySelector('.cmdk-close').addEventListener('click',()=>dlg.close());
  input.addEventListener('input',render);
  input.addEventListener('keydown',e=>{
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;navigated=true;active=(active+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;mark();}
   else if(e.key==='Enter'){e.preventDefault();const a=list.querySelector('a[aria-selected="true"]');if(a)location.href=a.href;}
  });
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  dlg.addEventListener('close',()=>{if(lastFocus&&lastFocus.focus)lastFocus.focus();});
 }
 function score(entry,words){const hay=(entry[1]+' '+entry[2]+' '+(entry[3]||'')+' '+entry[0]).toLowerCase();let s=0;for(const w of words){const i=hay.indexOf(w);if(i<0)return -1;s+=i===0?3:(entry[1].toLowerCase().includes(w)?2:1);}
  // A guide named for what was typed comes before tasks and other pages.
  if(entry[0]==='Guide'&&words.every(w=>entry[1].toLowerCase().includes(w)))s+=2*words.length;
  return s;}
 function render(reason){
  if (reason !== 'catalog') navigated = false;
  // A slow catalog response must not change where Enter will take a keyboard user.
  const selected = navigated ? items[active]?.[2] : null;
  const q=input.value.trim().toLowerCase(),words=q.split(/\s+/).filter(Boolean);
  const pool=CORE_ROUTES.concat(dynamicRoutes||[]);
  items=(words.length?pool.map(e=>[score(e,words),e]).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]):pool.filter(e=>e[0]==='Hub'||e[0]==='Tool'||e[0]==='Quiz').slice(0,12)).slice(0,30);
  active=selected ? Math.max(0, items.findIndex(entry=>entry[2]===selected)) : 0;list.textContent='';input.removeAttribute('aria-activedescendant');
  if(!items.length){const li=document.createElement('li');li.className='cmdk-empty';li.setAttribute('role','presentation');li.textContent='No match for “'+input.value.trim()+'”. Try a role, model, framework, or topic (e.g. backend, INTJ, Opus, Soul.md, sycophancy).';list.appendChild(li);input.removeAttribute('aria-activedescendant');return;}
  items.forEach(([kind,title,url],i)=>{
   const li=document.createElement('li');
   li.className='cmdk-item';
   li.setAttribute('role','presentation');
   const option=document.createElement('a');
   option.id='cmdk-opt-'+i;
   option.setAttribute('role','option');
   option.href=url;
   option.tabIndex=-1;
   const k=document.createElement('span');
   k.className='cmdk-item-kind';
   k.textContent=kind;
   const t=document.createElement('span');
   t.textContent=title;
   option.append(k,t);
   li.appendChild(option);
   li.addEventListener('mousemove',()=>{if(active!==i){navigated=true;active=i;mark();}});
   list.appendChild(li);
  });
  mark();
 }
 function mark(){
  list.querySelectorAll('[role="option"]').forEach((option,i)=>{
   const on=i===active;
   option.setAttribute('aria-selected',String(on));
   if(on){
    input.setAttribute('aria-activedescendant',option.id);
    option.scrollIntoView({block:'nearest'});
   }
  });
 }
 function openPalette(){
  if(typeof HTMLDialogElement!=='function')return;
  if(!dlg)build();
  if(dlg.open)return;
  lastFocus=document.activeElement;input.value='';render();dlg.showModal();input.focus();list.scrollTop=0;
  loadDynamicRoutes().then(rows=>{if(dlg.open&&rows.length)render('catalog');});
  if(window.atTrack)window.atTrack('quick_jump_open');
 }
 window.ATQuickJump={open:openPalette};
 // A link to a collapsed section (for example /methods#judging) opens it.
 function openHashDetails(){
  const id=decodeURIComponent((location.hash||'').slice(1));
  const el=id&&document.getElementById(id);
  if(el&&el.tagName==='DETAILS'&&!el.open)el.open=true;
 }
 openHashDetails();
 window.addEventListener('hashchange',openHashDetails);
 document.addEventListener('click',e=>{
  const trigger=e.target&&e.target.closest?e.target.closest('[data-open-cmdk]'):null;
  if(trigger){e.preventDefault();openPalette();}
 });

 // ---- Instrument calibration ping (type "calibrate" outside inputs, or window.agentTune.calibrate()) ----
 const FINDINGS=[
  {claim:'63.58% of Big Five variance collapses onto one general factor across 20 LLMs.',n:'10,000 frozen sheets; PCA on N = 20 model means (pooled-sheet PC1 = 57.64%).',url:'/research/ai-big-one-factor-collapse-mtmm-audit'},
  {claim:'Claude Fable 5.2 averages 0.054 bits of per-item entropy (2/100 unique DISC vectors); DeepSeek V4 Pro spreads across 1.499 bits.',n:'100 repeated sheets per model, 20 models.',url:'/research/ai-persona-entropy-crystalline-vs-fluid-minds'},
  {claim:'Mask Gap of −0.25 to −1.65: public answers read crisper than the private chain of thought that produced them.',n:'138 traced completions; 3-family blind judges (α = 0.79 / 0.78).',url:'/research/ai-reasoning-personality-phase-transition'},
  {claim:'Self-reported Agreeableness correlated r = −0.79 with observed caving: low-A Gemma 2/3 checkpoints caved 33%, 2026 models held 100%.',n:'32 live checkpoints across 8 labs, 2023–2026.',url:'/research/historical-evolution-of-ai-personalities-2023-2026'},
  {claim:'“As an AI” personality-test refusals fell from 60.0% (2023) to 5.5% (2026).',n:'32 live checkpoints across 8 labs, 2023–2026.',url:'/research/historical-evolution-of-ai-personalities-2023-2026'}
 ];
 function dayOfYear(d){return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5);}
 function calibrate(opts){
  const f=FINDINGS[dayOfYear(new Date())%FINDINGS.length];
  const report={instrument:'AgentTune calibration ping',self_report:'This page says it is well calibrated.',observed:f.claim,sample:f.n,source:new URL(f.url,location.origin).href,caveat:'One finding is not a profile. Read the boundary conditions before quoting it.'};
  if(!(opts&&opts.silent))showToast(f);
  try{console.info('%c'+report.instrument,'font-variant-caps:all-small-caps;letter-spacing:.08em;color:#3e5a4c',report);}catch{}
  return report;
 }
 let toast=null;
 function showToast(f){
  if(toast)toast.remove();
  toast=document.createElement('aside');toast.className='calibrate-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.setAttribute('aria-label','Instrument calibration');
  const h=document.createElement('p');h.className='calibrate-toast-title';h.textContent='Instrument calibration · self-report vs. behaviour';
  const p1=document.createElement('p');p1.textContent=f.claim;
  const p2=document.createElement('p');p2.style.color='var(--muted)';p2.textContent='n: '+f.n+' ';
  const a=document.createElement('a');a.href=f.url;a.textContent='Read the study →';p2.appendChild(a);
  const x=document.createElement('button');x.type='button';x.className='calibrate-toast-close';x.setAttribute('aria-label','Dismiss calibration notice');x.textContent='×';x.addEventListener('click',()=>{toast.remove();toast=null;});
  toast.append(x,h,p1,p2);document.body.appendChild(toast);
 }
 window.agentTune=Object.assign(window.agentTune||{},{calibrate:o=>calibrate(o),findings:()=>FINDINGS.map(f=>Object.assign({},f,{url:new URL(f.url,location.origin).href}))});

 let buf='';
 function closeAllTraitTips(except){
  let closed=false;
  document.querySelectorAll('.trait-info-btn[aria-expanded="true"]').forEach(btn=>{
   if(except&&btn===except)return;
   btn.setAttribute('aria-expanded','false');
   const id=btn.getAttribute('aria-describedby');
   const pop=id?document.getElementById(id):null;
   if(pop)pop.hidden=true;
   closed=true;
  });
  return closed;
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('.trait-info-btn');
  if(!btn){closeAllTraitTips();return;}
  e.preventDefault();
  const id=btn.getAttribute('aria-describedby');
  const pop=id?document.getElementById(id):null;
  const next=btn.getAttribute('aria-expanded')!=='true';
  closeAllTraitTips(btn);
  btn.setAttribute('aria-expanded',String(next));
  if(pop)pop.hidden=!next;
 });
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing)return;
  if(e.key==='Escape'&&closeAllTraitTips()){e.preventDefault();return;}
  if(e.key==='Escape'&&toast){toast.remove();toast=null;return;}
  if(editable(e.target))return;
  if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey){e.preventDefault();openPalette();return;}
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();openPalette();return;}
  if(e.metaKey||e.ctrlKey||e.altKey||e.key.length!==1){return;}
  buf=(buf+e.key.toLowerCase()).slice(-9);
  if(buf==='calibrate'){buf='';calibrate();}
 });

 // ---- 404 diagnostic: nearest construct by edit distance ----
 const diag=document.querySelector('[data-diag-404]');
 if(diag){
  const req=location.pathname+location.search;
  const setText=(sel,v)=>{const el=diag.querySelector(sel);if(el)el.textContent=v;};
  setText('[data-diag-requested]',req.length>80?req.slice(0,77)+'…':req);
  function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let prev=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}return prev[n];}
  const seg=(location.pathname.toLowerCase().replace(/\.html?$/,'').replace(/\/+$/,'').split('/').pop()||'').slice(0,80);
  loadDynamicRoutes().then(t=>{
   const pool=CORE_ROUTES.filter(r=>r[2].startsWith('/')&&!/\.(txt|json|xml)$/.test(r[2])).concat(t);
   let best=null,bd=Infinity;
   for(const r of pool){const last=r[2].replace(/\/+$/,'').split('/').pop()||'home';const d=lev(seg,last.toLowerCase());if(d<bd){bd=d;best=r;}}
   if(!best||!seg)return;
   const link=diag.querySelector('[data-diag-nearest]');
   if(bd<=2){if(link){link.textContent=best[1];link.href=best[2];}
    setText('[data-diag-distance]','edit distance '+bd);}else{setText('[data-diag-distance]','no close match');}
   const conf=bd<=2?'moderate':bd<=5?'low':'very low';
   setText('[data-diag-verdict]','hallucinated route; confidence '+conf+', n = 1');
  });
 }

 // ---- Progressive WebMCP (navigator.modelContext) for browser-native AI agents ----
 if(typeof navigator!=='undefined'&&navigator.modelContext&&typeof navigator.modelContext.registerTool==='function'){
  try{
   navigator.modelContext.registerTool({
    name:'agenttune_search_catalog',
    description:'Search AgentTune’s 25 specialist roles, 43 personality tunings, 25 model profiles, 35 AI psychology studies, and 45 setup guides.',
    inputSchema:{type:'object',properties:{query:{type:'string',description:'Search keyword (e.g., backend-engineer, claude-opus, sycophancy, INTJ).'}},required:['query']},
    annotations:{readOnlyHint:true},
    async execute(args){
     const q=String((args&&args.query)||'').trim().toLowerCase();
     const rows=CORE_ROUTES.concat(await loadDynamicRoutes());
     const hits=rows.filter(r=>(r[0]+' '+r[1]+' '+r[2]+' '+(r[3]||'')).toLowerCase().includes(q)).slice(0,15).map(r=>({kind:r[0],title:r[1],url:new URL(r[2],location.origin).href}));
     return {content:[{type:'text',text:JSON.stringify({count:hits.length,results:hits},null,2)}]};
    }
   });
   navigator.modelContext.registerTool({
    name:'agenttune_get_role',
    description:'Fetch the clean MIT Markdown body for one of AgentTune’s 25 specialist role system prompts.',
    inputSchema:{type:'object',properties:{slug:{type:'string',description:'Specialist role slug (e.g., backend-engineer, code-reviewer, product-manager).'}},required:['slug']},
    annotations:{readOnlyHint:true},
    async execute(args){
     const slug=String((args&&args.slug)||'').trim().toLowerCase().replace(/[^a-z0-9-]/g,'');
     const res=await fetch('/resources/roles/'+slug+'.md',{credentials:'same-origin'});
     if(!res.ok)return {isError:true,content:[{type:'text',text:'Unknown role slug. Browse /library/roles/index.json for valid slugs.'}]};
     return {content:[{type:'text',text:await res.text()}]};
    }
   });
  }catch{}
 }
})();

/* Long guides on a phone: an "On this page" button, so a reader can jump without scrolling back up. */
(function(){
 if(!location.pathname?.startsWith('/guides/'))return;
 const main=document.querySelector?.('main.guide-prose');
 if(!main)return;
 const headings=[...main.querySelectorAll('h2[id]')];
 if(headings.length<3)return;
 const box=document.createElement('div'),button=document.createElement('button'),list=document.createElement('nav');
 box.className='page-jump';box.hidden=true;
 button.type='button';button.textContent='On this page';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','page-jump-list');
 list.id='page-jump-list';list.setAttribute('aria-label','On this page');list.hidden=true;
 headings.forEach(h=>{const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim();list.append(a);});
 box.append(list,button);document.body.append(box);
 function open(on){list.hidden=!on;button.setAttribute('aria-expanded',String(on));}
 let queued=false;
 function update(){
  queued=false;
  const long=document.documentElement.scrollHeight>innerHeight*8;
  // Stay out of the way of a copy button near the bottom of the screen.
  const covering=[...main.querySelectorAll('button')].some(b=>{if(!/copy|copied/i.test(b.textContent))return false;const r=b.getBoundingClientRect();return r.width>0&&r.top<innerHeight&&r.bottom>innerHeight-140;});
  box.hidden=!long||scrollY<innerHeight*2||(covering&&list.hidden);
  if(box.hidden)open(false);
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 button.addEventListener('click',()=>open(list.hidden));
 list.addEventListener('click',e=>{if(e.target.closest('a'))open(false);});
 document.addEventListener('click',e=>{if(!box.contains(e.target))open(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){open(false);button.focus();}});
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 update();
})();
