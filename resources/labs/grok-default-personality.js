(() => {
  'use strict';
  const root=document.querySelector('.gk-samples');
  if(!root)return;
  const $=name=>root.querySelector('#gk-'+name);
  const tasks=$('task');
  const prompts=Array.from(root.querySelectorAll('[data-gk-prompt]'));
  const replies=Array.from(root.querySelectorAll('[data-gk-reply]'));
  function display(){
    const i=tasks.selectedIndex;
    prompts.forEach((item,k)=>{item.hidden=i!==k;replies[k].hidden=i!==k;});
    $('status').textContent='Grok 4.7 · '+(i+1)+' / '+replies.length+' · '+replies[i].dataset.words+' words';
    $('message').textContent='';
    $('fallback').hidden=true;
  }
  tasks.addEventListener('change',display);
  $('next').addEventListener('click',()=>{
    tasks.selectedIndex=(tasks.selectedIndex+1)%replies.length;
    display();
  });
  $('copy').addEventListener('click',async()=>{
    const index=tasks.selectedIndex;
    const text=prompts[index].querySelector('.gk-prompt').textContent;
    try{
      await navigator.clipboard.writeText(text);
      if(index!==tasks.selectedIndex)return;
      $('message').textContent='Copied. Try it in a fresh chat.';
      $('fallback').hidden=true;
    }catch{
      if(index!==tasks.selectedIndex)return;
      $('message').textContent='Copy the selected request below.';
      $('fallback').value=text;
      $('fallback').hidden=false;
      $('fallback').focus();
      $('fallback').select();
    }
  });
  display();
})();
