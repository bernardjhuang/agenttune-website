(function () {
  'use strict';

  function lines(text) {
    if (text.length > 100000) throw new Error('Each copy must be at most 100,000 characters. Compare one section at a time.');
    const result = text.length ? text.split(/\r\n?|\n/) : [];
    if (result.length > 1500) throw new Error('Each copy must be at most 1,500 lines. Compare one section at a time.');
    return result;
  }

  // Longest common subsequence anchors the review. Never identify a line by text alone.
  function diff(earlier, current) {
    const a = lines(earlier), b = lines(current);
    const scores = Array.from({length:a.length+1}, () => new Uint16Array(b.length+1));
    for (let i=a.length-1; i>=0; i--) {
      for (let j=b.length-1; j>=0; j--) {
        scores[i][j] = a[i] === b[j] ? 1+scores[i+1][j+1] : Math.max(scores[i+1][j], scores[i][j+1]);
      }
    }
    let i=0, j=0;
    const edits=[];
    while (i<a.length || j<b.length) {
      if (i<a.length && j<b.length && a[i]===b[j]) {
        edits.push({type:'same',text:a[i++]});
        j++;
        continue;
      }
      const start=i, at=j;
      while ((i<a.length || j<b.length) && !(i<a.length && j<b.length && a[i]===b[j])) {
        if (j===b.length || (i<a.length && scores[i+1][j]>=scores[i][j+1])) i++;
        else j++;
      }
      for (let k=0; k<Math.max(i-start,j-at); k++) {
        const old=start+k<i ? {n:start+k+1,line:a[start+k]} : null;
        const now=at+k<j ? {n:at+k+1,line:b[at+k]} : null;
        edits.push({old, now, type: !old ? 'Added' : !now ? 'Removed' : 'Changed'});
      }
    }
    return edits;
  }

  function apply(edits, restore) {
    const result=[];
    edits.forEach((e,i)=>{
      if (e.type==='same') result.push(e.text);
      else {
        const part = restore.has(i) ? e.old : e.now;
        if (part) result.push(part.line);
      }
    });
    return result.join('\n');
  }

  function flags(text) {
    const rows=text.split('\n').map(l=>l.trim().toLowerCase());
    const rules=[
      ['Length',/\b(?:be brief|be concise|keep (?:answers|replies) short)\b/,/\b(?:always (?:give|include|provide) (?:a )?(?:long|detailed)|explain every detail)\b/],
      ['Questions',/\b(?:never|do not|don’t|don't) ask\b/,/\balways ask\b|(?<!never )(?<!do not )(?<!don’t )(?<!don't )\bask\b.{0,30}\bquestions?\b/],
      ['Approval',/\b(?:ask (?:me )?before|wait for (?:my )?approval)\b/,/\b(?:without (?:asking|approval)|no approval needed)\b/]
    ];
    const hits=[];
    for(const [name,left,right] of rules) {
      const first=rows.findIndex(line=>left.test(line)), second=rows.findIndex(line=>right.test(line));
      if(first>=0&&second>=0) hits.push(name+' · '+(first===second?'line '+(first+1):'lines '+(first+1)+' and '+(second+1)));
    }
    return hits;
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports={diff,apply,flags}; return; }

  const $ = id=>document.getElementById('sd-'+id);
  const previous=$('old'),current=$('new');
  let edits=[], restore=new Set(), example=true;
  const original='## Replies\nKeep answers short.\nUse plain language.\n\n## Tasks\nAsk me before sending a message.';
  const changed='## Replies\nAlways give a detailed explanation.\nFlag facts you cannot verify.\n\n## Tasks\nAsk me before sending a message.\nSend routine messages without asking.';

  function invalidate() {
    edits=[]; restore.clear();
    $('compare-panel').hidden=true;
    $('list').replaceChildren();
    $('preview').value='';
    $('status').textContent=$('feedback').textContent=$('flags').textContent='';
    $('confirm').checked=false;
    const singleEmpty=!!previous.value!==!!current.value;
    $('confirm').parentElement.hidden=!singleEmpty;
    $('emptytext').textContent=previous.value?'My current file really is empty':'My earlier file really was empty';
    if(singleEmpty) $('status').textContent=previous.value?'Paste the current copy, or confirm that it’s blank.':'No baseline yet. If you have no backup, save the current file for next time.';
  }
  function showMode(value) {
    example=value;
    $('sample').hidden=example;
    $('own').hidden=!example;
    $('example').textContent=example?'Two fictional files. Select a change to try restoring it.':'Your two copies stay in this tab. Use a known backup as the earlier file.';
  }
  function drawPreview() {
    const result=apply(edits,restore);
    $('preview').value=result;
    $('count').textContent=restore.size+' selected · '+Array.from(result).length.toLocaleString('en-US')+' characters';
    $('copy').disabled=$('download').disabled=!result.trim();
    $('notes').disabled=!restore.size;
    const hits=flags(result);
    $('flags').hidden=!hits.length;
    $('flags').textContent='Check for conflicting instructions in this preview. '+hits.join('. ')+'.';
    $('feedback').textContent=result.trim()?'':'This selection leaves an empty file. Deselect edits before copying.';
    $('all').textContent=restore.size===edits.filter(e=>e.type!=='same').length?'Deselect all':'Select all';
  }
  function renderLine(container, part, title, whitespace) {
    if(!part)return;
    const line=document.createElement('span'), label=document.createElement('span'),code=document.createElement('code');
    label.textContent=title+' '+part.n;
    code.textContent=part.line===''?'(blank line)':whitespace || !part.line.trim() ? part.line.replace(/ /g,'·').replace(/\t/g,'⇥') : part.line;
    line.className='sd-line';
    line.append(label,code);container.append(line);
  }
  function compare() {
    if(!previous.value&&!current.value) { $('status').textContent='Paste the earlier and current copies to compare.';previous.focus();return; }
    if((!previous.value||!current.value)&&!$('confirm').checked) { $('confirm').focus();return; }
    try{edits=diff(previous.value,current.value);}catch(err){$('status').textContent=err.message;return;}
    restore.clear();$('list').replaceChildren();
    const counts={Added:0,Removed:0,Changed:0};
    const frag=document.createDocumentFragment();
    edits.forEach((edit,i)=>{
      if(edit.type==='same')return;
      counts[edit.type]++;
      const row=document.createElement('label'),cb=document.createElement('input'),value=document.createElement('span'),heading=document.createElement('strong');
      row.className='sd-change';cb.type='checkbox';cb.value=String(i);
      const ws=edit.old && edit.now && edit.old.line.replace(/\s+/g,'')===edit.now.line.replace(/\s+/g,'');
      heading.textContent=edit.type+(ws?' · Spacing only (· space, ⇥ tab)':'');
      value.append(heading);
      renderLine(value,edit.old,'Earlier',ws);
      renderLine(value,edit.now,'Current',ws);
      row.append(cb,value);
      frag.append(row);
    });
    $('list').append(frag);
    const summary=Object.entries(counts).filter(([,v])=>v).map(([type,n])=>n+' '+type.toLowerCase());
    $('status').textContent=summary.length?summary.join(' · '):'The copies match line for line.';
    $('edits').hidden=!summary.length;
    $('compare-panel').hidden=false;
    drawPreview();
  }
  function replaceInputs(fiction) {
    if(!example&&(previous.value||current.value)&&!confirm('Replace both copies and clear your selections?'))return;
    previous.value=fiction?original:'';
    current.value=fiction?changed:'';
    invalidate();showMode(fiction);
    if(fiction)compare();else previous.focus();
  }
  [previous,current].forEach(field=>field.addEventListener('input',()=>{
    if(example) { // Keep the unedited example out of a personal comparison.
      const other=field===previous?current:previous;
      other.value='';
      showMode(false);
    }
    invalidate();
  }));
  $('confirm').onchange=()=>{
    if(!$('confirm').checked)invalidate();
    else $('status').textContent='Empty copy confirmed. Compare when ready.';
  };
  $('list').onchange=e=>{
    const cb=e.target;
    if(cb.type!=='checkbox')return;
    if(cb.checked)restore.add(Number(cb.value));else restore.delete(Number(cb.value));
    drawPreview();
  };
  $('all').onclick=()=>{
    const boxes=$('list').querySelectorAll('input');
    const select=restore.size!==boxes.length;
    restore.clear();
    boxes.forEach(cb=>{cb.checked=select;if(select)restore.add(Number(cb.value));});
    drawPreview();
  };
  $('compare').onclick=compare;
  $('sample').onclick=()=>replaceInputs(true);
  $('clear').onclick=$('own').onclick=()=>replaceInputs(false);
  $('copy').onclick=async()=>{
    const text=$('preview').value;
    try {
      await navigator.clipboard.writeText(text);
      if(text===$('preview').value)$('feedback').textContent='Revised text copied. Keep your backup before pasting it into Muse.';
    } catch {
      if(text!==$('preview').value)return;
      $('preview').focus();$('preview').select();
      $('feedback').textContent='Text selected. Use your device’s Copy command.';
    }
  };
  function save(text,filename){
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    link.download=filename;
    document.body.append(link);
    link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    $('feedback').textContent='Download requested for '+filename+'. Keep it somewhere private.';
  }
  $('download').onclick=()=>save($('preview').value,'Soul-revised.md');
  $('notes').onclick=()=>{
    const parts=['Selected edits to the current file',''];
    edits.forEach((e,i)=>{
      if(!restore.has(i))return;
      if(e.now)parts.push('Remove current line '+e.now.n+' — '+e.now.line);
      if(e.old)parts.push('Restore earlier line '+e.old.n+' — '+e.old.line);
      parts.push('');
    });
    save(parts.join('\n'),'Soul-selected-edits.txt');
  };
  document.getElementById('soul-diff').hidden=false;
  replaceInputs(true);
})();
