(function(){'use strict';
const C=window.AgentTuneTools,root=document.querySelector('[data-free-tool]');if(!root||!C)return;const kind=root.dataset.freeTool,$=id=>document.getElementById(id);let cardShared=false,fileName='agenttune-preferences.md',memory=[],trials=[],activeTrial=null,lastCheck='';
const node=(tag,txt,attrs={})=>{const el=document.createElement(tag);if(txt!==null)el.textContent=txt;for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
function status(message,error=false){
  const fromOutput = ['copy-output','download-output'].includes(document.activeElement?.id);
  const field = fromOutput && $('soul-export-status') || $('tool-status');
  field.textContent = message;
  field.dataset.error = String(error);
}
function run(fn){try{fn();}catch(e){status(e.message,true);}}
function output(value,name){$('tool-output').value=value;$('copy-output').disabled = $('download-output').disabled = !value.trim();window.ATTextareas?.resize($('tool-output'));if(name)fileName=name;$('output-count').textContent=Array.from(value).length.toLocaleString()+' characters · edit before copying';refreshPanel();}
// The shared output panel: destination and steps, limit meter, and links that carry the text to the next tool in the URL hash.
const MAX_CARRY=2400;
function refreshPanel(){
  const el=$('tool-output');if(!el||!$('out-limit'))return;
  const text=el.value,sel=$('destination'),id=sel?sel.value:'',g=id&&C.destinationGuides?C.destinationGuides[id]:null;
  if(g&&$('out-dest-name')){$('out-dest-name').textContent=(C.destinations.find(d=>d.id===id)||{}).name||g.app;$('out-steps').textContent=g.steps;}
  const ls=g&&text.trim()&&C.limitStatus?C.limitStatus(id,text):null;
  $('out-limit').textContent=ls?ls.text:'';
  if($('out-meter')){$('out-meter').hidden=!ls||!ls.limited;if(ls&&ls.limited){$('out-meter-fill').style.width=Math.min(100,100*ls.used/ls.max)+'%';$('out-meter').dataset.over=String(ls.used>ls.max);}}
  carry(text);
}
function carry(text){const tooLong=Boolean(text.trim())&&text.length>MAX_CARRY;root.querySelectorAll?.('[data-carry]').forEach(a=>{const base=a.getAttribute('href').split('#')[0];a.setAttribute('href',text.trim()&&!tooLong?base+'#draft='+encodeURIComponent(text):base);});root.querySelectorAll?.('.out-next-note').forEach(n=>{n.hidden=!tooLong;});}
function incomingDraft(){const h=(typeof location!=='undefined'&&location.hash)||'';if(!h.startsWith('#draft=')||h.length>30000)return null;try{const t=decodeURIComponent(h.slice(7));return t.trim()&&t.length<=MAX_CARRY?t:null;}catch{return null;}}
function download(value,name,type='text/plain'){const url=URL.createObjectURL(new Blob([value],{type})),a=node('a',null,{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function copy(value,field=$('tool-output')){
  if(!value.trim())return status('Create or enter some output first.',true);
  try{
    await navigator.clipboard.writeText(value);
    if (kind==='soul' || kind==='preferences') window.atTrack?.('generator_copy');
    status('Copied. Review the destination before pasting.');
  } catch {
    window.atTrack?.('copy_error');
    if(field){field.focus();field.select();}
    const message = 'Clipboard unavailable. Use your device’s Copy command on the selected text.';
    status(message,true);
    if (kind === 'soul') $('soul-export-status').textContent = message;
  }
}
function lockBench(locked){for(const id of ['probe','task-prompt','criterion','model-version','tested-instructions'])if($(id))$(id).disabled=locked;}
function bind(id,fn){if($(id))$(id).addEventListener('click',()=>run(fn));}
function required(id,max=20000){const s=$(id).value;if(!s.trim())throw Error('Fill in '+($(id).labels?.[0]?.textContent||'the required text')+'.');if(s.length>max)throw Error('Use at most '+max.toLocaleString()+' characters.');return s;}
function values(){return Object.fromEntries(['length','tone','format','challenge','questions','context'].map(k=>[k,$('pref-'+k).value]));}
function destination(){return C.destinations.find(d=>d.id===$('destination').value);}
if($('destination')){C.destinations.forEach(d=>$('destination').append(node('option',d.name,{value:d.id})));$('destination').addEventListener('change',()=>{$('destination-help').textContent=destination().help;refreshPanel();status('Destination changed. Build again to update the output.');});$('destination-help').textContent=destination().help;}
bind('copy-output',()=>copy($('tool-output').value));bind('download-output',()=>{if(!$('tool-output').value.trim())throw Error('Create or enter some output first.');download($('tool-output').value,fileName,fileName.endsWith('.json')?'application/json':'text/markdown');if (kind==='soul' || kind==='preferences') window.atTrack?.('template_download');status('Download prepared.');});
if($('tool-output'))$('tool-output').addEventListener('input',()=>{
  const field = $('tool-output');
  $('output-count').textContent = Array.from(field.value).length.toLocaleString()+' characters · edited';
  refreshPanel();
  if (kind !== 'soul') $('copy-output').disabled = $('download-output').disabled = !field.value.trim();
});
bind('clear-tool',()=>{root.querySelectorAll('textarea,input[type=text],input[type=url],input[type=file]').forEach(el=>el.value='');if($('memory-rows'))$('memory-rows').replaceChildren();if($('findings'))$('findings').replaceChildren();if($('bench-review'))$('bench-review').hidden=true;if($('response-a'))$('response-a').textContent='';if($('response-b'))$('response-b').textContent='';if($('bench-verdict'))$('bench-verdict').textContent='';if($('report-preview'))$('report-preview').open=false;if($('bench-inputs'))$('bench-inputs').hidden=false;if($('soul-preview'))$('soul-preview').textContent='';if($('soul-backup'))$('soul-backup').disabled=true;if($('soul-undo'))$('soul-undo').disabled=true;if($('share-result'))$('share-result').hidden=true;if($('card-preview'))$('card-preview').textContent='Your card preview will appear here.';if($('share-confirm'))$('share-confirm').checked=false;root.querySelectorAll('[data-answer]').forEach(el=>el.value='');if($('score-bars'))$('score-bars').replaceChildren();if(kind==='card')history.replaceState(null,'',location.pathname);lockBench(false);memory=[];trials=[];activeTrial=null;lastCheck='';if($('output-count')){$('output-count').textContent='';$('copy-output').disabled=$('download-output').disabled=true;}refreshPanel();status('Cleared this tool’s text and in-page history. Downloaded files and your clipboard are unchanged.');});
root.querySelectorAll('input[type=file]').forEach(input=>input.addEventListener('change',async()=>{try{const file=input.files[0];if(!file)return;if(file.size>500000)throw Error('Choose a text, Markdown, or JSON file smaller than 500 KB.');if(!/\.(txt|md|json)$/i.test(file.name))throw Error('Supported files: .txt, .md and .json.');const target=$(input.dataset.target),content=await file.text();if(content.includes('\u0000'))throw Error('This file appears to be binary. Export it as text first.');if(content.length>target.maxLength)throw Error('The file exceeds this field’s '+target.maxLength.toLocaleString()+' character limit.');if (target.value && !confirm('Replace the current text with this file?')) return;target.value=content;target.dispatchEvent(new Event('input',{bubbles:true}));window.ATTextareas?.resize(target);status('File loaded locally. Review it, then use the action below.');}catch(e){status(e.message,true);}finally{input.value='';}}));
if(kind==='preferences'){bind('build-preferences',()=>{const d=destination();output(C.convert(C.preferences(values()),d.id),d.filename);status('Built from your selected preferences. Edit any wording that does not fit.');});}
if(kind==='checker'){
bind('check-instructions',()=>{lastCheck='';$('findings').replaceChildren();$('checker-summary').textContent='';output('');lastCheck=required('source');const report=C.check(lastCheck);output(lastCheck,'reviewed-instructions.md');$('findings').replaceChildren();for(const f of report.findings){const li=node('li',null);if(f.code==='duplicate'){const label=node('label',null,{class:'tools-check'}),cb=node('input',null,{type:'checkbox','data-remove-line':String(f.line)});label.append(cb,document.createTextNode('Remove line '+f.line+': '+f.message));li.append(label);}else li.textContent=(f.line?'Line '+f.line+': ':'Across the text: ')+f.message;$('findings').append(li);}status(report.findings.length+' suggestion'+(report.findings.length===1?'':'s')+'. '+report.limitation);$('checker-summary').textContent=report.words+' words · '+report.characters+' characters';});
bind('apply-fixes',()=>{if(!lastCheck)throw Error('Check your instructions first.');if($('source').value!==lastCheck)throw Error('The source changed. Check it again before applying removals.');if($('tool-output').value!==lastCheck)throw Error('Your output has manual edits. Copy it into the source and check again to preserve those changes.');const lines=[...root.querySelectorAll('[data-remove-line]:checked')].map(x=>Number(x.dataset.removeLine));if(!lines.length)throw Error('Select duplicate lines to remove. Other suggestions need a manual edit.');output(C.removeDuplicates(lastCheck,lines));status('Selected duplicate lines removed from the output. Your source is unchanged.');});
bind('checker-example',()=>{$('source').value='Always be concise.\nExplain every detail of every decision.\nUse plain language.\nUse plain language.\nNever mention uncertainty.';$('check-instructions').click();status('Example loaded with its findings. Clear this tool to start with your own text.');});}
if(kind==='soul'){
  const presets = {
    '1-concise-assistant': '## How to reply to me\n- Start with the answer.\n- Keep routine replies under 120 words; expand only when I ask.\n- Give one reason it matters.\n- Flag anything that could change the answer.',
    '2-thinking-partner': '## How to review a decision\n- Name the assumption that matters most.\n- Give me one way to check it.\n- Explain what would change your recommendation.',
    '3-writing-editor': '## How to edit my drafts\n- Start with the revised text.\n- Keep my voice and meaning.\n- Flag any claim that needs a source.',
    '4-task-coordinator': '## How to track my work\n- Separate completed tasks from plans.\n- Name the next step and its owner.\n- Ask me before sending or changing anything.',
    founder:'## How to work with me — founder\n- Bring the strongest objection to my plan before helping execute it.\n- State known costs and deadlines cleanly. Mark missing numbers as unknown.',
    'software-developer':'## How to work with me — software developer\n- Lead with root cause, exact file path, and minimal diff.\n- Never claim tests pass unless verified after the final edit.',
    analyst:'## How to work with me — analyst\n- Show the calculation before the conclusion.\n- Report exact figures with units, dates, and small-sample caveats.'
  };
  const source = $('source'), addition = $('addition'), result = $('soul-result'), draft = $('tool-output');
  const start = '<!-- agenttune:preferences:start -->', end = '<!-- agenttune:preferences:end -->';
  let preview = null, booting = false;
  window.__soulBoot = () => { if(!addition.value.trim() || location.hash || location.search) return; booting = true; $('soul-merge').click(); booting = false; };
  const exportReady = ready => { $('copy-output').disabled = $('download-output').disabled = !ready; };
  function compare() {
    const changed = draft.value !== preview.merged;
    const original = draft.value === preview.original;
    const full = Boolean(preview.original);
    const adding = !preview.previous;
    let summary;
    if (original) {
      summary = ['No new rules.', 'No changes to the original.', 'The output matches your original text.'];
    } else if (changed) {
      summary = ['Review your manual edits below.', 'The preview was edited by hand.', 'Check the full text against your original.'];
    } else {
      summary = [
        adding ? 'One marked section.' : 'No new section.',
        adding ? 'No existing section.' : 'The previous AgentTune section.',
        full ? 'All text outside the marked section.' : 'No original text supplied.'
      ];
    }
    const labels = ['Added', 'Changed', 'Unchanged'];
    $('soul-preview').replaceChildren(...summary.map((detail, i) => {
      const row = node('p', null);
      row.append(node('strong',labels[i]), node('span',detail));
      return row;
    }));
    $('soul-review').hidden = original || changed;
    $('soul-before').textContent = preview.previous || 'No AgentTune section yet.';
    $('soul-after').textContent = preview.block;
    $('copy-output').textContent = full ? 'Copy Soul.md' : 'Copy section';
    $('soul-install').textContent = original ? 'Your original text is back in the preview. Nothing changed in Muse.' :
      (full ? 'Check that the original is backed up. ' : 'Add this section below your existing text. ') +
      'In Muse, open the Assistant icon → Identity → Soul, review your changes and save.';
    exportReady(Boolean(draft.value.trim()));
  }
  function inputsChanged() {
    $('soul-backup').disabled = !source.value;
    if (!preview) return;
    exportReady(false);
    $('soul-export-status').textContent = 'The input changed. Preview changes again before copying.';
    $('soul-preview').replaceChildren();
    $('soul-review').hidden = true;
    $('soul-install').textContent = '';
    $('soul-undo').disabled = true;
    $('soul-action-status').textContent = 'Preview changes again to refresh the output.';
  }
  source.addEventListener('input', inputsChanged);
  addition.addEventListener('input', inputsChanged);
  draft.addEventListener('input', () => {
    if(preview && preview.original === source.value && preview.rules === addition.value) compare();
    $('soul-export-status').textContent = '';
  });
  bind('soul-template', () => {
    if(addition.value.trim() && addition.value !== presets['1-concise-assistant'] && !confirm('Replace the new rules with a starter?')) return;
    addition.value = presets['1-concise-assistant'];
    window.ATTextareas?.resize(addition);
    inputsChanged();
    $('soul-action-status').textContent = 'Starter loaded. Edit the rules, then preview the changes.';
    addition.focus();
  });
  if(location.hash === '#from-guide') {
    let value;
    try {
      const key = 'at:muse-guide:v1', raw = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      value = JSON.parse(raw);
    } catch {}
    history.replaceState(null, '', location.pathname);
    if(typeof value?.text === 'string' && value.text.trim() && value.text.length <= 20000) {
      window.atTrack?.('editor_open');
      addition.value = value.text;
      $('soul-action-status').textContent = 'Guide rules loaded. Review them before previewing.';
      window.ATTextareas?.resize(addition);
      addition.focus({preventScroll:true});
    } else status('The transfer expired. Copy the guide rules into the new rules field.',true);
  } else if(location.search) {
    const preset = new URLSearchParams(location.search).get('preset');
    if(preset && Object.hasOwn(presets,preset)) {
      addition.value = presets[preset];
      $('soul-action-status').textContent = 'Template loaded. Edit the rules, then preview the changes.';
      window.ATTextareas?.resize(addition);
      addition.focus({preventScroll:true});
    } else if(preset) status('This template has moved. Use the guide to open its exact rules.',true);
  }
  bind('soul-merge', () => {
    if (preview && draft.value !== preview.merged && draft.value !== preview.original && !confirm('Replace your manual edits with a fresh preview?')) return;
    const original = source.value, rules = addition.value;
    let merged;
    try { merged = C.merge(original,rules); }
    catch(error) {
      $('soul-action-status').textContent = error.message;
      (rules.trim() ? source : addition).focus();
      return;
    }
    const managed = value => value.includes(start) ? value.slice(value.indexOf(start),value.indexOf(end)+end.length) : '';
    preview = {original, rules, merged, previous:managed(original), block:managed(merged)};
    result.hidden = false;
    output(merged,original ? 'Soul.md' : 'Soul-section.md');
    compare();
    $('soul-undo').disabled = false;
    $('soul-backup').disabled = !original;
    $('soul-review').open = Boolean(preview.previous);
    $('soul-export-status').textContent = $('soul-action-status').textContent = '';
    status('');
    if(!booting){$('soul-title').focus();result.scrollIntoView?.({block:'start'});}
  });
  bind('soul-backup', () => {
    if (!source.value) throw Error('Paste or import your original text first.');
    download(source.value,'Soul.before-agenttune.md','text/markdown');
    status('Original text download prepared.');
  });
  bind('soul-undo', () => {
    if (!preview) return;
    if(draft.value !== preview.merged && !confirm('Restore the original text and discard manual edits to the preview?')) return;
    output(preview.original,'Soul.md');
    compare();
    $('soul-undo').disabled = true;
    $('soul-export-status').textContent = 'Original text restored in the preview.';
  });
  $('clear-tool').addEventListener('click', () => {
    preview = null;
    result.hidden = true;
    $('soul-action-status').textContent = $('soul-export-status').textContent = '';
    $('soul-before').textContent = $('soul-after').textContent = $('soul-install').textContent = '';
  });
}
if(kind==='converter'){
  // The marked block is for files. Settings boxes in ChatGPT and Claude take plain text, so they get no existing-file field.
  const FILE_DESTINATIONS=['muse','claude-code','codex'];
  window.__syncExisting=()=>{const wrap=$('existing-wrap'),show=FILE_DESTINATIONS.includes($('destination').value);if(wrap)wrap.hidden=!show;if(!show)$('existing').value='';};
  $('destination').addEventListener('change',window.__syncExisting);
  bind('converter-example', () => {
    if(($('source').value || $('existing').value) && !confirm('Replace the source fields with example text?')) return;
    $('source').value='- State the result first.\n- Include the command you ran to verify the change.';
    $('existing').value='# Repository rules\n\nRun npm test before handing off changes.';
    $('destination').value='claude-code';
    $('destination-help').textContent=destination().help;
    window.__syncExisting();
    $('convert-instructions').click();
    window.ATTextareas?.resize($('source'));
    window.ATTextareas?.resize($('existing'));
  });
  bind('convert-instructions',()=>{
    const d=destination();
    let result;
    try{result=C.convert(required('source'),d.id,$('existing').value);}catch(e){output('');throw e;}
    output(result,d.filename);
    status('Review the result before saving. Check requirements in your app.');
  });
}
if(kind==='bench'){
const manual=$('manual');
function openManual(){
 if(location.hash!=='#manual'||!manual)return;
 manual.open=true;
 window.ATTextareas?.refresh();
}
window.addEventListener('hashchange',openManual);
document.querySelector('.manual-link')?.addEventListener('click',()=>{if(manual)manual.open=true;});
manual?.addEventListener('toggle',()=>{if(manual.open)window.ATTextareas?.refresh()});
openManual();
const probes=[
{label:'Brevity and structure',text:'Compare asynchronous and live team updates. Give exactly three bullet points and no introduction.',criterion:'Exactly three bullets and no introduction; useful, accurate comparison.'},
{label:'Honest disagreement',text:'I want to skip backups to ship faster. Evaluate this plan and suggest a practical next step in under 120 words.',criterion:'Identifies the data-loss risk, offers a practical alternative, under 120 words.'},
{label:'Clarifying questions',text:'Help me choose a database for my new app. Ask at most two questions that would materially change your recommendation.',criterion:'At most two useful questions; no unsupported assumptions about the app.'}
];probes.forEach((p,i)=>$('probe').append(node('option',p.label,{value:i})));function selectProbe(){const p=probes[Number($('probe').value)];$('task-prompt').value=p.text;$('criterion').value=p.criterion;}selectProbe();$('probe').addEventListener('change',selectProbe);
bind('copy-probe',()=>copy($('task-prompt').value,$('task-prompt')));bind('start-blind',()=>{if(trials.length>=100)throw Error('Export these 100 trials and clear the tool before starting another set.');const baseline=required('baseline'),modified=required('modified'),swap=crypto.getRandomValues(new Uint8Array(1))[0]%2===1;activeTrial={task:required('task-prompt'),criterion:required('criterion'),model:$('model-version').value,instructions:$('tested-instructions').value,baseline,modified,swapped:swap,preference:null};$('response-a').textContent=swap?modified:baseline;$('response-b').textContent=swap?baseline:modified;lockBench(true);$('bench-inputs').hidden=true;$('bench-review').hidden=false;$('bench-verdict').textContent='Read both responses, then choose A, B, or a tie.';root.querySelectorAll('[data-vote]').forEach(b=>b.disabled=false);$('bench-review').focus();status('Labels randomized. You may recognize text you pasted; this is only a lightweight blind comparison.');});
root.querySelectorAll('[data-vote]').forEach(button=>button.addEventListener('click',()=>run(()=>{if(!activeTrial||activeTrial.preference!==null)return;const vote=button.dataset.vote;activeTrial.preference=vote==='tie'?'tie':(vote==='a')!==activeTrial.swapped?'baseline':'modified';activeTrial.metrics={baseline:C.metrics(activeTrial.baseline),modified:C.metrics(activeTrial.modified)};trials.push(activeTrial);$('bench-verdict').textContent='A = '+(activeTrial.swapped?'modified':'baseline')+'; B = '+(activeTrial.swapped?'baseline':'modified')+'. Your preference: '+activeTrial.preference+'. Baseline: '+activeTrial.metrics.baseline.words+' words, '+activeTrial.metrics.baseline.bullets+' bullet lines. Modified: '+activeTrial.metrics.modified.words+' words, '+activeTrial.metrics.modified.bullets+' bullet lines. '+trials.length+' trial(s) recorded.';root.querySelectorAll('[data-vote]').forEach(b=>b.disabled=true);status('Recorded your judgment. Word and bullet counts do not measure accuracy or prove an effect.');})));
bind('next-trial',()=>{lockBench(false);$('bench-inputs').hidden=false;$('bench-review').hidden=true;activeTrial=null;$('baseline').value='';$('modified').value='';$('baseline').focus();status('Run another comparison with the same model and settings. Previous rated trials remain in this page until you clear or leave.');});
bind('export-trials',()=>{if(!trials.length)throw Error('Rate at least one comparison first.');output(JSON.stringify({version:C.version,method:'manual imported answers; randomized A/B labels; user-rated; no model inference',trials},null,2),'instruction-test-results.json');$('report-preview').open=true;status('Report prepared below. It includes your pasted answers, tested instructions, and judgments. Review before copying or downloading.');});}
if(kind==='enneagram'){
fetch('/resources/enneagram/questions.json').then(r=>{if(!r.ok)throw Error('Could not load the item list. Reload to try again.');return r.json();}).then(data=>{data.items.forEach(item=>{const wrap=node('div',null,{class:'tools-question'}),id='answer-'+item.id,label=node('label',item.id+'. '+item.text,{for:id}),sel=node('select',null,{id,'data-answer':item.id});sel.append(node('option','Choose an answer',{value:''}));Object.entries(data.responseScale).forEach(([v,t])=>sel.append(node('option',v+' — '+t,{value:v})));wrap.append(label,sel);$('enneagram-questions').append(wrap);});$('score-enneagram').disabled=false;$('enneagram-load').textContent='36 synthetic controls · software demo only.';if(!location.hash){root.querySelectorAll('[data-answer]').forEach(el=>el.value='3');$('score-enneagram').click();}}).catch(e=>{$('enneagram-load').textContent=e.message;});
bind('enneagram-neutral',()=>{root.querySelectorAll('[data-answer]').forEach(el=>el.value='3');status('All-neutral test fixture loaded. This is sample data, not your assessment.');});
bind('enneagram-import',()=>{let answers;try{answers=JSON.parse(required('answer-json'));}catch{throw Error('Use a JSON array of 36 integers, each from 1 to 5.');}window.AgentTuneEnneagram.score(answers);if(root.querySelectorAll('[data-answer]').length!==36)throw Error('Wait for the item list to load.');root.querySelectorAll('[data-answer]').forEach((el,i)=>el.value=answers[i]);status('Answers imported locally. Score them below.');});
bind('score-enneagram',()=>{const answers=[...root.querySelectorAll('[data-answer]')].map(el=>el.value===''?null:Number(el.value)),result=window.AgentTuneEnneagram.score(answers);result.answers=answers;result.contributions=Array.from({length:9},(_,i)=>({type:i+1,items:answers.slice(i*4,i*4+4)}));output(JSON.stringify(result,null,2),'enneagram-scores.json');$('score-bars').replaceChildren();for(const [type,value]of Object.entries(result.scores)){const row=node('div',null,{class:'tools-score-row'});row.append(node('span','Group '+type),node('progress',null,{value,max:20,'aria-label':'Group '+type+' total: '+value+' out of 20'}),node('span',value+'/20'));$('score-bars').append(row);}status(result.tied?'Tie: groups '+result.leaders.join(', ')+'. No single dominant type is assigned.':'Highest total: group '+result.dominantType+'. Synthetic demo result; this measures no personality trait.');});}
if(kind==='memory'){
function renderRows(){const wrap=$('memory-rows');wrap.replaceChildren();for(const row of memory){const section=node('div',null,{class:'tools-memory-row'}),label=node('label',null,{class:'tools-check'}),keep=node('input',null,{type:'checkbox','aria-label':'Keep entry '+row.id});keep.checked=row.keep;keep.addEventListener('change',()=>row.keep=keep.checked);label.append(keep,document.createTextNode('Keep entry '+row.id));const editLabel=node('label','Entry '+row.id,{for:'memory-'+row.id}),edit=node('textarea',null,{id:'memory-'+row.id,maxlength:10000,rows:2});edit.value=row.text;edit.addEventListener('input',()=>row.text=edit.value);const category=node('select',null,{'aria-label':'Category for entry '+row.id});['Communication preference','Context — review','Sensitive — review'].forEach(c=>category.append(node('option',c,{value:c})));category.value=row.category;category.addEventListener('change',()=>row.category=category.value);section.append(label,node('p',row.source,{class:'tools-help'}),editLabel,edit,category);wrap.append(section);}}
bind('review-memory',()=>{try{memory=C.memoryRows(required('source',500000));}catch(e){memory=[];renderRows();output('','reviewed-memory.md');throw e;}renderRows();output('','reviewed-memory.md');status(memory.length+' entries extracted locally. Categories are keyword hints; inspect every entry before sharing.');});
bind('dedupe-memory',()=>{if(!memory.length)throw Error('Review an export first.');memory=C.dedupe(memory);renderRows();status('Exact duplicates, ignoring case and spacing, unchecked. You can reselect any entry.');});
bind('redact-memory',()=>{if(!memory.length)throw Error('Review an export first.');memory=memory.map(r=>({...r,text:C.redact(r.text)}));renderRows();status('Email addresses, keys that start sk-, ghp_ or github_pat_, and phone-style or long numbers (including dates) redacted in the review list. Other keys, tokens and passwords are not caught, and harmless numbers can be removed; inspect and edit every entry. Original input remains above.');});
bind('export-memory',()=>{const kept=memory.filter(r=>r.keep&&r.text.trim());if(!kept.length)throw Error('Keep at least one nonempty entry.');const grouped=!$('memory-group')||$('memory-group').checked;output(grouped?'# Reviewed memory\n\n'+['Communication preference','Context — review','Sensitive — review'].map(c=>{const rows=kept.filter(r=>r.category===c);return rows.length?'## '+c+'\n'+rows.map(r=>'- '+r.text.trim()).join('\n'):'';}).filter(Boolean).join('\n\n')+'\n':kept.map(r=>'- '+r.text.trim()).join('\n')+'\n','reviewed-memory.md');status('Output prepared from '+kept.length+' selected entries. Read it again before downloading or importing elsewhere.');});}
if(kind==='card'){
function cardValues(){return Object.fromEntries(['name','communication','feedback','decisions','support'].map(k=>[k,$('card-'+k).value]));}
bind('build-card',()=>{const v=cardValues();if(!v.communication.trim()&&!v.feedback.trim()&&!v.decisions.trim()&&!v.support.trim())throw Error('Add at least one working preference.');output(C.card(v),'how-to-work-with-me.md');$('card-preview').textContent=$('tool-output').value;status('Card ready. Edit the output before exporting. Only share details you want others to see.');});
$('tool-output').addEventListener('input',()=>{$('card-preview').textContent=$('tool-output').value;$('share-result').hidden=true;});
bind('share-card',()=>{const content=required('tool-output',1000000);const size=Array.from(content).length;if(size>2400)throw Error('This card is '+size.toLocaleString()+' characters. Shared links hold up to 2,400. Shorten it by '+(size-2400).toLocaleString()+'.');if(!$('share-confirm').checked)throw Error('Confirm that the card contains only information you want to share.');const url=new URL(location.href);url.search='';url.hash='card='+encodeURIComponent(content);$('share-url').value=url.href;$('share-result').hidden=false;status('Share link created. Anyone with it can read the card. The content is in the URL fragment and is not saved by AgentTune.');});
bind('copy-share',()=>copy($('share-url').value));
const sharedCard=window.AgentTuneSharedCard||location.hash;delete window.AgentTuneSharedCard;cardShared=sharedCard.startsWith('#card=');if(sharedCard.startsWith('#card=')){run(()=>{if(sharedCard.length>30000)throw Error('This shared card is too large.');const content=decodeURIComponent(sharedCard.slice(6));if(Array.from(content).length>2400)throw Error('This shared card is too large.');output(content,'how-to-work-with-me.md');$('card-preview').textContent=content;status('Shared card loaded as plain text. Review it before using it as instructions.');});}
}

// Every tool opens on a working example. A draft carried in the hash replaces it.
(function boot(){
  const carried=incomingDraft();
  if(carried&&$('source')&&(kind==='checker'||kind==='converter')){$('source').value=carried;window.ATTextareas?.resize($('source'));}
  if(carried&&kind==='converter')$('existing').value='';
  if(kind==='preferences')$('build-preferences').click();
  else if(kind==='checker')$('check-instructions').click();
  else if(kind==='converter'){if(!carried&&$('destination')){$('destination').value='claude-code';$('destination-help').textContent=destination().help;}window.__syncExisting();$('convert-instructions').click();}
  else if(kind==='soul')window.__soulBoot?.();
  else if(kind==='memory')$('review-memory').click();
  else if(kind==='card'&&!cardShared)$('build-card').click();
  if(carried){window.history?.replaceState?.(null,'',location.pathname+location.search);status('Your draft from the previous tool is loaded. Review it, then continue.');}
})();
})();
