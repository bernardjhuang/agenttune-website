(function(){
  'use strict';
  function shuffle(arr){
    const out=arr.slice();
    for(let i=out.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function trials(order){
    return order.flatMap(version=>Array.from({length:12},(_,i)=>({version,task:i%4,repeat:1+Math.floor(i/4)})));
  }
  function start(task){
    const order=shuffle([0,1,2,3,4]);
    return {version:'muse-trials-1',task,order,device:'',index:0,rows:trials(order).map(row=>({...row,notes:'',pass:null,date:''}))};
  }
  function decode(raw){
    const requireMatch=ok=>{if(!ok) throw new Error('Unexpected worksheet format');};
    requireMatch(raw?.version==='muse-trials-1'&&[0,1,2].includes(raw.task)&&Array.isArray(raw.order)&&raw.order.length===5);
    requireMatch(raw.order.every(x=>[0,1,2,3,4].includes(x))&&new Set(raw.order).size===5);
    requireMatch(Array.isArray(raw.rows)&&raw.rows.length===60&&typeof raw.device==='string'&&raw.device.length<=180);
    requireMatch(Number.isInteger(raw.index)&&raw.index>=0&&raw.index<60);
    const rows=trials(raw.order).map((base,i)=>{
      const r=raw.rows[i];
      requireMatch(r&&r.version===base.version&&r.task===base.task&&r.repeat===base.repeat);
      requireMatch(typeof r.notes==='string'&&r.notes.length<=10000&&[null,true,false].includes(r.pass));
      requireMatch(typeof r.date==='string'&&(r.pass===null?r.date==='':/^\d{4}-\d\d-\d\d$/.test(r.date)));
      return {...base,notes:r.notes,pass:r.pass,date:r.date};
    });
    return {version:raw.version,task:raw.task,order:raw.order,device:raw.device,index:raw.index,rows};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={trials,start,decode};return;}
  const $=id=>document.getElementById('mp-'+id);
  const {templates,tasks,audit}=JSON.parse($('data').textContent);
  let worksheet=null;
  async function copy(id,feedback){
    const node=$(id),text=node.textContent;
    try{
      await navigator.clipboard.writeText(text);
      if(node.textContent===text) $(feedback).textContent='Copied.';
    }catch{
      if(node.textContent!==text)return;
      const selection=window.getSelection(),range=document.createRange();
      range.selectNodeContents(node);
      selection.removeAllRanges(); selection.addRange(range);
      $(feedback).textContent='Text selected. Use your device’s Copy command.';
    }
  }
  const taskButtons=Array.from($('tasks').children);
  function chooseTask(n) {
    const item=tasks[n];
    $('q').textContent=item.question;
    $('cards').replaceChildren();$('reveal').hidden=true;
    $('feedback').textContent='';
    if(!worksheet)$('pick').value=n;
    taskButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
    const examples=shuffle(item.examples);
    examples.forEach(([version,reply],i)=>{
      const button=document.createElement('button'), label=document.createElement('span'), text=document.createElement('span'),cta=document.createElement('span');
      button.type='button';
      button.setAttribute('aria-pressed','false');
      label.textContent='Reply '+['A','B','C'][i];text.textContent=reply;cta.textContent='Choose this reply →';
      button.append(label,text,cta);
      button.onclick=()=>{
        Array.from($('cards').children).forEach((b,j)=>{
          b.setAttribute('aria-pressed',String(j===i));
          b.lastChild.textContent=(i===j?'✓ ':'')+templates[examples[j][0]].name;
        });
        const t=templates[version];
        $('name').textContent=t.name;
        $('rules').textContent=t.rules;
        $('caution').textContent=t.caution;
        $('file').href='/resources/muse/'+t.id+'.md';
        $('feedback').textContent='You picked '+t.name.toLowerCase()+'.';
        $('reveal').hidden=false;
        if($('reveal').getBoundingClientRect().top>innerHeight*.77)$('reveal').scrollIntoView({block:'center'});
      };
      $('cards').append(button);
    });
  }
  taskButtons.forEach((button,i)=>button.onclick=()=>chooseTask(i));
  $('copy').onclick=()=>copy('rules','feedback');
  $('block-copy').onclick=()=>copy('block','copied');
  $('ask').onclick=()=>copy('prompt','copied');
  document.getElementById('muse-pick').hidden=false;
  chooseTask(0);

  function draw() {
    const {index,rows,task}=worksheet;
    const trial=rows[index],template=templates[trial.version];
    $('start').hidden=true;$('run').hidden=false;
    $('device').value=worksheet.device;
    $('notes').value=trial.notes;
    $('step').replaceChildren(...rows.map((r,i)=>new Option((i+1)+'. '+templates[r.version].name+' · '+audit[r.task][0]+' '+r.repeat+(r.pass===null?'':r.pass?' · Pass':' · Miss'),i)));
    $('step').value=index;
    const count=rows.filter(r=>r.pass!==null).length;
    $('progress').textContent=count+' of 60 scored. '+(count===60?'Save your results and restore the starting file.':'Testing '+tasks[task].name.toLowerCase()+'.');
    $('instruction').textContent=trial.version?'Use the starting file plus only this block. Save before testing.':'Use your unchanged starting file for this block.';
    $('block').textContent=template.rules;
    $('block').hidden=$('block-copy').hidden=!trial.version;
    $('prompt').textContent=audit[trial.task][1]||tasks[task].question;
    $('check').textContent=audit[trial.task][2];
    $('copied').textContent='';
    Array.from($('grade').children).slice(0,2).forEach((button,i)=>button.setAttribute('aria-pressed',String(trial.pass===(i===0))));
    $('scores').replaceChildren();
    templates.forEach(({name},i)=>{
      const scored=rows.filter(r=>r.version===i&&r.pass!==null),passed=scored.filter(r=>r.pass).length;
      const line=document.createElement('tr');
      [name,passed+' / '+scored.length,12-scored.length].forEach((value,j)=>{
        const cell=document.createElement(j?'td':'th');
        if(!j)cell.scope='row';cell.textContent=value;line.append(cell);
      });
      $('scores').append(line);
    });
  }
  $('begin').onclick=()=>{worksheet=start(Number($('pick').value));draw();$('step').focus();};
  $('step').onchange=()=>{worksheet.index=Number($('step').value);draw();};
  $('notes').oninput=()=>{worksheet.rows[worksheet.index].notes=$('notes').value;};
  $('device').oninput=()=>{worksheet.device=$('device').value;};
  Array.from($('grade').children).forEach((button,i)=>button.onclick=()=>{
    const {index,rows}=worksheet;
    const row=rows[index];
    row.pass=[true,false,null][i];row.date=i===2?'':new Date().toISOString().slice(0,10);
    if(i!==2){
      const next=rows.findIndex((r,j)=>r.pass===null && j>index);
      const remaining=next===-1?rows.findIndex(r=>r.pass===null):next;
      if(remaining>=0)worksheet.index=remaining;
    }
    draw();
    if(index!==worksheet.index)$('step').focus();
  });
  $('save').onclick=()=>{
    const record={...worksheet,templates,selectedQuestion:tasks[worksheet.task].question,questions:audit.map(([label,q,check])=>({label,question:q||tasks[worksheet.task].question,check}))};
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));a.download='muse-trials.json';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    $('status').textContent='Download requested. Use Resume from file to continue later.';
  };
  $('reset').onclick=()=>{
    if(!confirm('Discard this worksheet? Save a copy first if you want to return.'))return;
    worksheet=null;$('device').value=$('notes').value=$('status').textContent='';
    $('start').hidden=false;$('run').hidden=true;$('pick').focus();
  };
  $('upload').onclick=()=>$('file-input').click();
  $('file-input').onchange=async()=>{
    const file=$('file-input').files[0]; if(!file)return;
    $('file-input').value='';
    try{
      if(file.size>4000000)throw new Error('Oversized file');
      const imported=decode(JSON.parse(await file.text()));
      if(worksheet&&!confirm('Replace this worksheet with the saved one?'))return;
      worksheet=imported;draw();$('status').textContent='Worksheet loaded.';$('step').focus();
    }catch{ $('status').textContent='Choose an unedited Muse trials JSON file saved by this page.'; }
  };
})();
