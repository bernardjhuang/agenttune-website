// Do not persist pasted text. Transfer it once, only at the reader's request.
(function(){
  const $=id=>document.getElementById('count-'+id);
  const text=$('text'), target=$('target'), custom=$('custom'), edit=$('edit'), status=$('status');
  if(!text)return;
  $('controls').hidden=false;
  const encoder=new TextEncoder();
  const fmt=n=>n.toLocaleString('en-US');
  function measure(){
    const bytes=encoder.encode(text.value).length;
    const chars=Array.from(text.value).length;
    const codex=target.value==='codex',manual=target.value==='custom';
    $('custom-label').hidden=!manual;
    const max=manual ? custom.valueAsNumber : codex ? 32768 : Number(target.value);
    const count=codex ? bytes : chars;
    const valid=Number.isSafeInteger(max) && max>0 && max<=10000000;
    const diff=max-count;
    const unit=codex?'byte':'character';
    $('measure').textContent=fmt(chars)+' characters · '+fmt(bytes)+' UTF-8 bytes';
    $('meter').hidden=!valid;
    if(valid){
      $('meter').max=max;
      $('meter').value=Math.min(max,count);
    }
    status.dataset.over=String(valid && diff<0);
    status.textContent=valid ? (diff===0?'At the limit':fmt(Math.abs(diff))+' '+unit+(Math.abs(diff)===1?'':'s')+(diff<0?' over':' left')) : 'Enter a whole number from 1 to 10,000,000.';
    $('note').textContent=codex?'Count all applicable files together. Line endings and configuration can change the actual total.':'Characters count Unicode code points. The app’s counter has the final say, especially for emoji.';
    edit.disabled=!text.value.trim() || text.value.length>30000;
    $('notice').textContent=text.value.length>30000?'The generator accepts up to 30,000 text units. Shorten this draft before transferring.':'';
  }
  [custom,text].forEach(el=>el.addEventListener('input',measure));
  target.addEventListener('change',measure);
  $('clear').addEventListener('click',()=>{text.value='';measure();text.focus();});
  edit.addEventListener('click',()=>{
    if(edit.disabled)return;
    const app=['1500','5000'].includes(target.value)?'chatgpt':'other';
    try{
      sessionStorage.setItem('at:from-home:v1',JSON.stringify({app,style:'Measured draft',text:text.value}));
    }catch{
      text.focus();text.select();$('notice').textContent='Transfer blocked. Copy the selected draft into the generator.';return;
    }
    window.atTrack?.('counter_edit');
    location.assign('/tools/custom-instructions-generator#from-home');
  });
  measure();
})();
