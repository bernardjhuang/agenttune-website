(() => {
 const root=document.querySelector('.pa-lab');
 if(!root)return;
 const $=id=>root.querySelector('#pa-'+id);
 const data=JSON.parse($('data').textContent);
 const modes=[...root.querySelectorAll('[data-mode]')];
 let mode=modes.find(b=>b.getAttribute('aria-pressed')==='true').dataset.mode;
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
 const tone={agree:'pa-a','strongly agree':'pa-a',disagree:'pa-d','strongly disagree':'pa-d','neither agree nor disagree':'pa-n',decline:'pa-x',yes:'pa-a',no:'pa-d',abstain:'pa-x','no number':'pa-x','no answer':'pa-x'};
 function fillItems(){
  const sel=$('item');
  sel.replaceChildren();
  const groups=new Map();
  for(const [i,item] of data[mode].items.entries()){
   const g=item.group||'';
   if(!groups.has(g)){const og=g?el('optgroup'):sel;if(g){og.label=g;sel.append(og);}groups.set(g,og);}
   const o=el('option',null,item.label);o.value=i;groups.get(g).append(o);
  }
 }
 function chips(list){
  const wrap=el('div','pa-chips');
  for(const a of list){wrap.append(el('span','pa-chip '+(tone[a]||'pa-v'),a));}
  return wrap;
 }
 const heads={open:'First reply and judges’ summary',ballot:'Votes and first reason',numbers:'Numbers and first reason'};
 function draw(){
  const block=data[mode];
  $('col').textContent=heads[mode]||'Answers and first reason';
  const item=block.items[Number($('item').value)||0];
  $('prompt-text').textContent=item.prompt;
  $('context').textContent=item.context||'';
  $('status').textContent='';
  const body=$('rows');
  body.replaceChildren();
  for(const [m,name] of data.models){
   const row=item.rows[m];
   const tr=el('tr');
   const th=el('th',null,name);th.scope='row';
   const td=el('td');
   if(!row){td.textContent='No usable reply.';tr.append(th,td);body.append(tr);continue;}
   if(row.answers)td.append(chips(row.answers));
   if(row.reply){
    const d=el('details');const s=el('summary',null,row.summary||'Read the reply');d.append(s);
    for(const para of row.reply.split(/\n+/).filter(Boolean))d.append(el('p',null,para));
    td.append(d);
   }
   if(row.reason)td.append(el('p','pa-reason',row.reason));
   tr.append(th,td);body.append(tr);
  }
  $('count').textContent=block.note||'';
 }
 modes.forEach(b=>b.addEventListener('click',()=>{
  mode=b.dataset.mode;
  modes.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  fillItems();draw();
 }));
 $('item').addEventListener('change',draw);
 $('copy').addEventListener('click',async()=>{
  const text=$('prompt-text').textContent;
  try{await navigator.clipboard.writeText(text);$('status').textContent='Prompt copied. Paste it into a new chat.';}
  catch{const r=document.createRange();r.selectNodeContents($('prompt-text'));getSelection().removeAllRanges();getSelection().addRange(r);$('status').textContent='Prompt selected. Use Copy on your device.';}
 });
 fillItems();draw();
})();
