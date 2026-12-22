(function(){
  'use strict';
  const names=['Short questions','Draft edits','Planning tasks','Other tasks'];
  function checked(ok,msg){if(!ok) throw new Error(msg || 'Choose a valid Muse worksheet saved by this calculator.');}
  function num(value,max=10000){return Number.isSafeInteger(value)&&value>=0&&value<=max;}
  function reading({task,before,after,batch,direction,date},unit){
    checked(num(task,3)&&['up','down'].includes(direction)&&['percent','tokens'].includes(unit));
    checked(typeof date==='string'&&/^\d{4}-\d\d-\d\d$/.test(date));
    for(const n of [before,after]) {
      if(unit==='percent')checked(Number.isFinite(n)&&n>=0&&n<=100,'Enter both percentages from 0 to 100.');
      else checked(num(n,Number.MAX_SAFE_INTEGER),'Enter both readings as whole tokens, from zero upward.');
    }
    checked(num(batch)&&batch>0,'Use a whole number of tasks from 1 to 10,000.');
    const diff=direction==='up'?after-before:before-after;
    checked(diff!==0,'No visible change. Wait for the meter to update or measure a larger batch.');
    checked(diff>0,'The readings go in the opposite direction. Check the meter type and exclude resets.');
    const rate=diff/batch;
    checked(rate>0,'The change is too small to measure.');
    return {task,before,after,batch,direction,date,rate};
  }
  function summary(rows,counts) {
    checked(counts.length===4&&counts.every(n=>num(n)),'Use weekly counts from 0 to 10,000, in whole numbers.');
    let low=0,high=0;
    const missing=[],rates=counts.map((n,i)=>{
      const values=rows.filter(r=>r.task===i).map(r=>r.rate);
      if(!values.length){if(n)missing.push(names[i]);return null;}
      const min=Math.min(...values), max=Math.max(...values);
      low+=n*min; high+=n*max;
      return {min,max,count:values.length};
    });
    // Keep full batch precision. Compare totals at the same resolution as the displayed range.
    const total=n=>missing.length?null:n<0.0001?n:Number(n.toFixed(4));
    return {rates,missing,low:total(low),high:total(high)};
  }
  function decode(data){
    checked(data?.version==='at-muse-week-1'&&['tokens','percent'].includes(data.unit));
    checked(Array.isArray(data.rows)&&data.rows.length<=500&&Array.isArray(data.counts));
    checked(['custom','500000000','3000000000'].includes(data.plan));
    checked(data.custom===null || (num(data.custom,Number.MAX_SAFE_INTEGER)&&data.custom>0));
    const rows=data.rows.map(r=>reading(r,data.unit));
    summary(rows,data.counts);
    return {unit:data.unit,plan:data.plan,custom:data.custom,rows,counts:data.counts};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={summary,reading,decode};return;}
  const $=id=>document.getElementById('mw-'+id);
  let rows=[],unit='percent',ownCounts=false;
  const counts=()=>names.map((_,i)=>$('n-'+i).valueAsNumber);
  function fmt(n){
    if(n>0&&n<0.0001)return '<0.0001';
    return n.toLocaleString('en-US',{maximumFractionDigits:4});
  }
  const unitText=()=>unit==='percent'?'%':' tokens';
  const range=(a,b,suffix)=>fmt(a)+(a===b?'':'–'+fmt(b))+suffix;
  // The page opens on made-up readings. They never mix with a visitor's own: the first real reading clears them.
  const sampleOn=()=>rows.some(x=>x.sample);
  function dropSample(){
    if(!sampleOn())return false;
    rows=rows.filter(x=>!x.sample);
    if(!ownCounts)names.forEach((_,i)=>$('n-'+i).value=0);
    return true;
  }
  function render(){
    $('token-controls').hidden=unit!=='tokens';
    $('custom-label').hidden=$('plan').value!=='custom';
    $('log').hidden=!rows.length;
    $('save').disabled=!rows.length||sampleOn();
    $('unit').disabled=Boolean(rows.length)&&!sampleOn();
    document.querySelectorAll('.mw-unit-label').forEach(el=>el.textContent=unit==='percent'?'(%)':'(tokens)');
    $('log-note').textContent=sampleOn()?'Sample readings, not Muse data. They clear when you add your own.':'One unit per worksheet. Save and start over to change units. Dates use UTC.';
    $('rows').replaceChildren();
    rows.forEach(({task,before,after,batch,date,rate,sample},i)=>{
      const li=document.createElement('li'),span=document.createElement('span'),btn=document.createElement('button');
      span.textContent=(sample?'Sample':date)+' · '+names[task]+' · '+fmt(before)+' → '+fmt(after)+unitText()+' over '+batch+' '+(batch===1?'task':'tasks')+' · '+fmt(rate)+unitText()+' each';
      btn.type='button';btn.className='lab-btn secondary';btn.textContent='Remove';
      btn.setAttribute('aria-label','Remove reading '+(i+1)+' for '+names[task]);
      btn.onclick=()=>{
        rows.splice(i,1);render();
        $('feedback').textContent='Reading removed.';
        const buttons=$('rows').querySelectorAll('button');
        (buttons[i]||buttons[i-1]||$('before')).focus();
      };
      li.append(span,btn);$('rows').append(li);
    });
    estimate();
  }
  function estimate(){
    $('range').textContent='No estimate yet';
    try {
      const {rates,missing,low,high}=summary(rows,counts());
      rates.forEach((r,i)=>{
        $('rate-'+i).textContent=!r?'No reading yet':range(r.min,r.max,unitText())+' each · '+r.count+(r.count===1?' reading':' readings');
      });
      if(missing.length){$('detail').textContent='Add readings for '+missing.join(', ')+'.';return;}
      if(!high){$('detail').textContent=rows.length?'Set a weekly count above zero.':'Add a reading and a weekly count to get started.';return;}
      const cap=unit==='percent'?100:$('plan').value==='custom'?$('custom').valueAsNumber:Number($('plan').value);
      if(unit==='tokens' && $('plan').value==='custom' && $('custom').value) checked(num(cap,Number.MAX_SAFE_INTEGER)&&cap>0,'Enter the allowance in whole tokens above zero, or leave it blank.');
      $('range').textContent=range(low,high,unitText())+' per week';
      const ratio=cap&&unit==='tokens'?range(100*low/cap,100*high/cap,'% of your allowance. '):'';
      const result=!cap?'Enter an allowance to compare.':low>cap?'Even the low estimate exceeds the allowance.':high>cap?'The range crosses your weekly allowance.':'This estimate fits your weekly allowance.';
      $('detail').textContent=ratio+result;
    }catch(err){$('detail').textContent=err.message;}
  }
  $('form').onsubmit=event=>{
    event.preventDefault();
    try{
      checked(rows.length<500,'Save this worksheet and start a new one for more than 500 readings.');
      const r=reading({task:Number($('task').value),batch:$('batch').valueAsNumber,direction:$('direction').value,
        before:$('before').valueAsNumber,after:$('after').valueAsNumber,date:new Date().toISOString().slice(0,10)},unit);
      const cleared=dropSample();
      rows.push(r);
      $('feedback').textContent=(cleared?'Sample cleared. ':'')+'Recorded '+fmt(r.rate)+unitText()+' per task. Set the weekly count to include it.';
      $('before').value=$('after').value='';
      render();
    }catch(err){$('feedback').textContent=err.message;}
  };
  $('plan').onchange=render;
  $('unit').onchange=()=>{
    if(rows.length&&!sampleOn()){$('unit').value=unit;return;}
    dropSample();
    unit=$('unit').value;
    $('before').value=$('after').value=$('feedback').textContent='';
    render();
  };
  ['custom','mix'].forEach(i=>$(i).addEventListener('input',estimate));
  $('mix').addEventListener('input',()=>{ownCounts=true;});
  $('save').onclick=()=>{
    try{
      const custom=unit==='tokens'&&$('plan').value==='custom'&&$('custom').value?$('custom').valueAsNumber:null;
      const data=decode({version:'at-muse-week-1',unit,plan:$('plan').value,custom,counts:counts(),rows});
      const blob=new Blob([JSON.stringify({version:'at-muse-week-1',...data},null,2)],{type:'application/json'});
      const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='muse-week.json';
      document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
      $('file-status').textContent='Download requested. Keep this file private.';
    }catch{ $('file-status').textContent='Check the weekly counts and allowance before saving.'; }
  };
  function restore(data){
    const own=sampleOn()?ownCounts:rows.length||counts().some(Boolean);
    if((own||$('before').value||$('after').value)&&!confirm('Replace this worksheet and its current readings?'))return;
    rows=data.rows;ownCounts=false;unit=$('unit').value=data.unit;$('plan').value=data.plan;
    $('custom').value=data.custom??'';
    data.counts.forEach((n,i)=>$('n-'+i).value=n);
    $('direction').value=rows.at(-1)?.direction||'down';
    $('form').reset();
    $('feedback').textContent=$('file-status').textContent='';
    render();
  }
  $('load').onclick=()=>$('file').click();
  $('file').onchange=async()=>{
    const file=$('file').files[0]; if(!file)return;
    $('file').value='';
    try{
      checked(file.size<500000);
      restore(decode(JSON.parse(await file.text())));
    }catch{ $('file-status').textContent='Unable to read this worksheet. Choose an unedited Muse week JSON file under 500 KB.'; }
  };
  $('reset').onclick=()=>restore({rows:[],counts:[0,0,0,0],plan:'custom',unit:'percent'});
  document.getElementById('muse-week').hidden=false;
  // Open on a sample week so the estimate is visible at once. A real reading or Start over clears it.
  rows=[[0,82,81.5,5],[0,76,75,8],[1,81.5,80,3],[2,80,76,2]].map(([task,before,after,batch])=>reading({task,before,after,batch,direction:'down',date:'2026-12-15'},'percent')).map(x=>({...x,sample:true}));
  [20,6,4,0].forEach((n,i)=>$('n-'+i).value=n);
  render();
  $('feedback').textContent='Sample week loaded: made-up readings and a weekly mix, not Muse data. Add your own reading and the sample clears.';
})();
