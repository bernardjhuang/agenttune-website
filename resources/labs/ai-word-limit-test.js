'use strict';
(() => {
  // Match Python's Unicode \w in the original scorer. Only straight apostrophes join parts.
  const words = text => (text.match(/[\p{L}\p{N}_]+(?:'[\p{L}\p{N}_]+)?/gu) || []).length;
  function containsPhrase(text, phrase) {
    const fold = s => s.trim().replace(/\s+/gu,' ').toLowerCase();
    const needle=fold(phrase);
    if (!needle) return false;
    const escaped=needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    return new RegExp('(?:^|[^\\p{L}\\p{N}_])'+escaped+'(?=$|[^\\p{L}\\p{N}_])','u').test(fold(text));
  }
  const groups = ['no_system','trait_adjectives','claude_md_checklist','calibrated_universal_spec'];
  function score(rows, model, max) {
    const sample = rows.filter(row => model === 'all' || row[0] === model);
    return groups.map(style => {
      const group = sample.filter(row => row[1] === style);
      const fits = group.filter(row => row[2] <= max);
      return {n:group.length, fits:fits.length, both:fits.filter(row=>row[3]===1).length};
    });
  }
  if (typeof module === 'object' && module.exports) { module.exports = {words, groups, score, containsPhrase}; return; }
  const $ = id => document.getElementById('word-'+id);
  const raw = JSON.parse($('archive').textContent);
  const editor = $('text');
  const model = $('model');
  const limit = $('target');
  const tolerance = $('tolerance');
  const sample = $('example').textContent;
  const phrase = $('phrase');
  let draft = '';
  let showingExample = false;
  function measure() {
    const n = words(editor.value);
    $('count').textContent = n.toLocaleString('en-US') + (n===1 ? ' word' : ' words');
    const target = limit.valueAsNumber;
    const valid = Number.isInteger(target) && target>=1 && target<=50000;
    limit.setAttribute('aria-invalid', String(!valid));
    const diff = n-target;
    $('left').textContent = !valid ? 'Enter a whole number from 1 to 50,000.'
      : !n ? 'Paste a reply or try the archived example.'
      : !diff ? 'Exactly at your limit.'
      : (diff>0 ? 'Cut ' : '') + Math.abs(diff).toLocaleString('en-US') +
        (Math.abs(diff)===1?' word':' words') + (diff>0 ? ' to fit.' : ' left.');
    $('answer').hidden = !editor.value.trim();
    $('answer').textContent = phrase.value.trim() ?
      (containsPhrase(editor.value,phrase.value) ? 'Phrase found. Check its meaning in context.' : 'Exact phrase missing. Check for a paraphrase or omission.') :
      editor.value === sample ?
      'The index explanation passed the study’s task check. Count and accuracy are separate.' :
      'Check one essential fact against your source before trimming.';
    $('left').dataset.over = String(valid && diff>0);
  }
  function compare() {
    const cap = tolerance.checked ? 105 : 100;
    const summary = score(raw,model.value,cap);
    $('scope').textContent = 'Up to '+cap+' words · '+summary[0].n+' replies per row';
    [...$('bars').children].forEach((item,i) => {
      const row=summary[i];
      const share=Math.round(100*row.fits/row.n);
      item.querySelector('strong').textContent = row.fits+' / '+row.n+' · '+share+'%';
      item.querySelector('i').style.width = share+'%';
    });
    const count = summary.reduce((v,r)=>v+r.fits-r.both,0);
    $('caveat').textContent = count ?
      count + (count===1?' reply fit':' replies fit')+' the cutoff but failed the task check.' :
      'Every reply within this cutoff also passed the task check in this sample.';
  }
  editor.addEventListener('input',measure);
  limit.addEventListener('input',measure);
  phrase.addEventListener('input',measure);
  model.addEventListener('change',compare);
  tolerance.addEventListener('change',compare);
  $('sample').addEventListener('click',()=>{
    if (!showingExample) { draft = editor.value; editor.value=sample; }
    else { editor.value=draft; draft=''; }
    showingExample = !showingExample;
    $('sample').textContent=showingExample?'Back to my draft':'Try a real reply';
    measure();
    editor.focus();
  });
  $('clear').addEventListener('click',()=>{editor.value='';measure();editor.focus();});
  $('copy').addEventListener('click',async()=>{
    const value=$('rule');
    try {
      await navigator.clipboard.writeText(value.textContent);
      $('copied').textContent='Rule copied.';
    } catch {
      const selection=window.getSelection();
      const range=document.createRange();
      range.selectNodeContents(value);
      selection.removeAllRanges();selection.addRange(range);
      $('copied').textContent='Rule selected. Use your device’s Copy command.';
    }
  });
  // Open on the archived example so the count and the benchmark are visible at once.
  editor.value=sample;showingExample=true;$('sample').textContent='Back to my draft';
  measure();compare();
})();
