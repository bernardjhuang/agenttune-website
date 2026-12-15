(() => {
 const root=document.querySelector('.tone-lab');
 const $=id=>root.querySelector('#tone-'+id);
 const tasks=JSON.parse($('cases').textContent);
 const controls=[...root.querySelectorAll('[data-setting]')];
 const ruleButton=root.querySelector('[data-tone-copy="tone-rule"]');
 const directions=[
   'Set Warmth to Less. Keep Enthusiasm at Default and leave the written rule out.',
   'Set Enthusiasm to Less. Keep Warmth at Default and leave the written rule out.',
   'Keep both controls at Default and add this rule.',
   'Set both controls to Less and add this rule.'
 ];
 let selected=1;
 function draw() {
  const t=tasks[Number($('task').value)];
  const [start,end,note]=t.variants[selected];
  $('first').textContent=t.first;
  const mark=document.createElement('mark');
  mark.textContent=start;
  $('after').replaceChildren(mark,end);
  $('title').textContent=controls[selected].textContent;
  $('question').textContent=t.prompt;
  $('explain').textContent=note;
  $('direction').textContent=directions[selected];
  $('rule').textContent=t.rule;
  $('rule').hidden=ruleButton.hidden=selected<2;
  $('status').textContent='';
  controls.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===selected)));
 }
 controls.forEach((btn,i)=>btn.addEventListener('click',()=>{selected=i;draw();}));
 $('task').addEventListener('change',draw);
 for(const button of root.querySelectorAll('[data-tone-copy]')){
  button.addEventListener('click',async()=>{
    const el=document.getElementById(button.dataset.toneCopy);
    try{await navigator.clipboard.writeText(el.textContent);$('status').textContent=el===$('rule')?'Rule copied.':'Request copied.';}
    catch{const range=document.createRange();range.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(range);$('status').textContent='Text selected. Use Copy on your device.';}
  });
 }
 $('sheet').addEventListener('click',()=>{
   const t=tasks[Number($('task').value)];
   const rows=[['Date','Model','Personality','Memory','Request','Warmth','Enthusiasm','Added rule','Repeat','Reply','Facts correct','Extra promises','Tone notes']];
   for(let round=1;round<=3;round++){
     for(let i=0;i<5;i++){
       const condition=(i+2*(round-1))%5;
       rows.push(['','','','',t.prompt,[1,4].includes(condition)?'Less':'Default',[2,4].includes(condition)?'Less':'Default',condition>2?t.rule:'',round,'','','','']);
     }
   }
   const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
   const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
   const a=document.createElement('a');
   a.href=url;a.download='chatgpt-tone-test.csv';document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),1500);
   $('status').textContent='Test sheet prepared for 15 replies.';
 });
 draw();
})();
