(() => {
  'use strict';
  function score(picks) {
    const count = letter=>picks.filter(x=>x===letter).length;
    return {a:count('A'),b:count('B'),ties:count('Tie'),done:picks.filter(Boolean).length};
  }
  if(typeof module!=='undefined' && module.exports){module.exports={score};return;}
  const root=document.querySelector('.cv-test');
  if(!root)return;
  const $=id=>root.querySelector('#cv-'+id);
  const scenes=Array.from(root.querySelectorAll('button[data-scene]'));
  const passages=Array.from(root.querySelectorAll('[data-passage]'));
  const radios=Array.from(root.querySelectorAll('input[type="radio"]'));
  const results=scenes.map(()=>['','','']);
  const names=scenes.map(()=>({a:'',b:''}));
  let active=0;
  function display(){
    const {a,b,ties,done}=score(results[active]);
    const label=id=>$(id).value.trim()||'Voice '+id.toUpperCase();
    const aName=label('a'),bName=label('b');
    $('choice').textContent=done<3 ? done+' of 3 ratings' : a===b?'No clear winner':(a>b?aName:bName)+' leads';
    const tally=aName+' · '+a+'   /   '+bName+' · '+b+'   /   '+ties+(ties===1?' tie.':' ties.');
    $('detail').textContent=done<3 ? 'Rate each voice to see your pick for this situation.' : tally+(a===b?' Reverse the order and try another passage.':'');
  }
  function selectScene(i){
    active=i;
    for(const id of ['a','b'])$(id).value=names[i][id];
    scenes.forEach((button,k)=>{
      button.setAttribute('aria-pressed',String(k===i));
      passages[k].hidden=k!==i;
    });
    radios.forEach(r=>r.checked=results[i][Number(r.name.slice(-1))]===r.value);
    $('feedback').textContent='';
    $('fallback').hidden=true;
    display();
  }
  scenes.forEach((button,i)=>button.addEventListener('click',()=>selectScene(i)));
  radios.forEach(r=>r.addEventListener('change',()=>{
    results[active][Number(r.name.slice(-1))]=r.value;
    display();
  }));
  for(const id of ['a','b'])$(id).addEventListener('input',()=>{
    names[active][id]=$(id).value;
    display();
  });
  $('reset').addEventListener('click',()=>{
    results[active]=['','',''];
    selectScene(active);
  });
  $('copy').addEventListener('click',async()=>{
    const scene=active;
    const text='I am comparing how two voices sound. When I ask you to read the passage in Voice Mode, read only this text as closely as you can. For now, simply acknowledge it.\n\n'+passages[active].querySelector('p').textContent;
    try{
      await navigator.clipboard.writeText(text);
      if(scene!==active)return;
      $('fallback').hidden=true;
      $('feedback').textContent='Copied. Paste into a new Claude chat for each voice.';
    }catch{
      if(scene!==active)return;
      $('feedback').textContent='Copy the selected text, then paste it in Claude.';
      $('fallback').value=text;
      $('fallback').hidden=false;
      $('fallback').focus();$('fallback').select();
    }
  });
  selectScene(0);
})();
