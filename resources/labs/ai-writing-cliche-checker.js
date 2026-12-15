'use strict';
(() => {
  // English wording and structure rules adapted from score_slop_markers.
  const rules = [
    {key:'filler_open', label:'Opening', pattern:/^\s*(?:great question|certainly|absolutely|sure[,!]|here(?:'|’)s\b|below is|let(?:'|’)s dive|in today(?:'|’)s)/i,
      tip:'Read the second sentence first. If it answers the question, try starting there.',
      rule:'Open with the news or the decision.'},
    {key:'lex_hits', label:'Stock wording', pattern:/\b(?:delve|tapestry|crucial|pivotal|landscape|testament|underscore|vibrant|foster|realm|navigate|seamlessly|leverage|robust|elevate|empower|holistic|streamline|paradigm|game-changer|synergy|unlock)(?:s|d|ed|ing)?\b/gi,
      tip:'Name the action or result. Keep literal uses, such as an instruction to unlock a door.',
      rule:'Use a concrete verb and name what changes for the reader.'},
    {key:'antithesis_hits', label:'Familiar contrast', pattern:/\b(?:is|are|was|were|isn't|aren't|it's|they're|not)\s+just\b[^.\n]{1,60}(?:,|—|--|;)\s*(?:it's|they're|but)\b|\bit(?:'s| is)\s+not\b[^.\n]{1,50}(?:—|--)\s*it(?:'s| is)\b/gi,
      tip:'Try the stronger half on its own. Does it still give the reader enough context?',
      rule:'State the useful point directly when the contrast adds nothing.'},
    {key:'bold_bullet_hits', label:'Bold list labels', pattern:/^[ \t]*(?:[-*•]|\d+\.)[ \t]+\*\*[^*\n]{2,50}\*\*[ \t]*[:—-]/gm,
      tip:'A label helps when people scan several distinct options. Remove it if it just repeats the first words.',
      rule:'Use headings in lists only when they help readers choose.'},
    {key:'emdash_hits', label:'Dash', pattern:/—| -- /g,
      tip:'A pause can help. If every line has one, read the text aloud and split the longest sentence.',
      rule:'Vary sentence length and punctuation to match the meaning.'},
    {key:'syco_close', label:'Offer or sign-off', pattern:/hope this helps|let me know if|feel free to|happy to help|don(?:'|’)t hesitate|looking forward to hearing from you/gi,
      tip:'Keep an offer if someone can act on it. Otherwise finish with the next step or stop a sentence earlier.',
      rule:'Close with a specific next step only if the reader needs one.'},
    {key:'excessive_bangs', label:'Multiple exclamations', pattern:/!/g,
      tip:'Choose the moment that deserves excitement. Keep punctuation inside direct quotations.',
      rule:'Save exclamation points for genuine emphasis.'}
  ];
  function scan(text) {
    const hits=[];
    for(const {key,pattern} of rules){
      if (key==='excessive_bangs' && text.indexOf('!')===text.lastIndexOf('!')) continue;
      for(const hit of text.matchAll(new RegExp(pattern,pattern.global?pattern.flags:pattern.flags+'g'))){
        const start=hit.index+hit[0].length-hit[0].trimStart().length;
        hits.push({start,end:hit.index+hit[0].trimEnd().length,key});
      }
    }
    return hits.sort((a,b)=>a.start-b.start||b.end-a.end);
  }
  if(typeof module==='object' && module.exports){ module.exports={scan,rules};return; }
  const $=id=>document.getElementById('style-'+id);
  const draft=$('text'), preview=$('preview'), notes=$('notes');
  const example=draft.defaultValue;
  const edit=$('revision').textContent;
  let saved='', mode='example';
  function render(){
    const text=draft.value;
    const matches=scan(text);
    const groups=rules.filter(rule=>matches.some(m=>m.key===rule.key));
    preview.replaceChildren();
    notes.replaceChildren();
    let cursor=0;
    for(const hit of matches.slice(0,400)){
      if(hit.end<=cursor)continue;
      if(hit.start>cursor)preview.append(text.slice(cursor,hit.start));
      const tag=document.createElement('mark');
      tag.textContent=text.slice(Math.max(cursor,hit.start),hit.end);
      preview.append(tag);
      cursor=hit.end;
    }
    preview.append(text.slice(cursor));
    if(!text.trim())preview.textContent='A marked copy of your draft appears here.';
    $('found').textContent=!text.trim()?'Waiting for text':!groups.length?'No listed patterns found':groups.length+(groups.length===1?' pattern to review':' patterns to review');
    $('more').hidden=matches.length<=400;
    for(const rule of groups){
      const row=document.createElement('p'), lead=document.createElement('strong');
      const hit=matches.find(m=>m.key===rule.key);
      lead.textContent=rule.label+' · “'+text.slice(hit.start,hit.end)+'”';
      row.append(lead,document.createTextNode(rule.tip));
      notes.append(row);
    }
    if(!groups.length)notes.textContent=text.trim()?'Read the draft aloud. Are the names, numbers and next steps specific enough?':'Try the sample email or paste an English passage.';
    $('preference').textContent=['Preserve all facts, dates and commitments.',...groups.map(r=>r.rule)].join(' ');
    $('copied').textContent='';
    $('pick').textContent=mode==='draft'?'Try the example':'Use my text';
    $('switch').textContent=mode==='draft'?'Clear':mode==='example'?'See the edit':'See the original';
  }
  draft.addEventListener('input',()=>{
    mode='draft';saved=draft.value;render();
  });
  $('pick').addEventListener('click',()=>{
    if(mode==='draft'){saved=draft.value;mode='example';draft.value=example;}
    else{mode='draft';draft.value=saved;}
    render();draft.focus();
  });
  $('switch').addEventListener('click',()=>{
    if(mode==='draft'){draft.value='';saved='';draft.focus();}
    else{mode=mode==='example'?'edit':'example';draft.value=mode==='edit'?edit:example;}
    render();
  });
  $('copy').addEventListener('click',async()=>{
    const block=$('preference');
    try{
      await navigator.clipboard.writeText(block.textContent);
      $('copied').textContent='Preference copied. Your draft was left out.';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(block);
      const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      $('copied').textContent='Preference selected. Use your device’s Copy command.';
    }
  });
  render();
})();
