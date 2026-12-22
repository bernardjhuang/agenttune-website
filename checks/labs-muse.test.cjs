'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const files=require('../resources/labs/muse-soul-md-diff');
const weekly=require('../resources/labs/meta-muse-usage-by-task');
const trial=require('../resources/labs/meta-muse-soul-md-comparison');

test('Soul.md line comparisons preserve whitespace, moved blocks, repeated headings and empty versions',()=>{
  const variations=['',' \t','\n','\r\n','A\nB\nC','B\nA\nC\n','A\nB\nA\nB','## A\na\n## A\nb','## A\nb\n## A\na','😀\n<b>sample</b>','\n\n\n','A\nB\nC   '];
  for(const first of variations)for(const second of variations) {
    const edits=files.diff(first,second);
    const all=new Set(edits.map((_,i)=>i));
    assert.equal(files.apply(edits,new Set()),second.replace(/\r\n/g,'\n'));
    assert.equal(files.apply(edits,all),first.replace(/\r\n/g,'\n'));
  }
  assert.throws(()=>files.diff('a'.repeat(100001),''),/100,000/);
  assert.throws(()=>files.diff('','\n'.repeat(1500)),/1,500/);
});

test('selective restores leave unrelated edits in place and flag conflicting wording',()=>{
  const edits=files.diff('## Reply\nBe concise.\nUse prose.','## Reply\nExplain every detail.\nState uncertainties.\nUse prose.');
  assert.equal(files.apply(edits,new Set([1])),'## Reply\nBe concise.\nState uncertainties.\nUse prose.');
  assert.equal(files.apply(edits,new Set([2])),'## Reply\nExplain every detail.\nUse prose.');
  assert.deepEqual(files.flags('Be concise.\nExplain every detail.'),['Length · lines 1 and 2']);
  assert.equal(files.flags('Ask me before sending.\nSend it without asking.').length,1);
  assert.deepEqual(files.flags('Send it without asking.\nAsk me before sending.'),['Approval · lines 2 and 1']);
  assert.deepEqual(files.flags('Ask two questions first.\nNever ask what I meant.'),['Questions · lines 2 and 1']);
  assert.equal(files.flags('Keep answers short.\nFlag uncertainty.').length,0);
});

test('usage estimates use only observed batch averages and exclude resets or missing data',()=>{
  const entry={task:0,before:55,after:54.5,direction:'down',date:'2026-12-15',batch:2};
  const first=weekly.reading(entry,'percent');
  const next=weekly.reading({...entry,after:53.5},'percent');
  const up=weekly.reading({...entry,task:1,direction:'up',after:57},'percent');
  assert.equal(first.rate,0.25);
  const {low,high}=weekly.summary([first,next,up],[4,3,0,0]);
  assert.equal(low,4);assert.equal(high,6);
  assert.equal(weekly.summary([first],[2,0,4,0]).high,null);
  for(const change of [{before:50},{before:54.5},{before:101},{after:-1},{after:NaN},{batch:1.5},{batch:0}]){
    assert.throws(()=>weekly.reading({...entry,...change},'percent'));
  }
  assert.throws(()=>weekly.reading(entry,'tokens'));
  assert.equal(weekly.reading({...entry,before:1000000,after:999816},'tokens').rate,92);
  assert.throws(()=>weekly.summary([],[0,0,0,-1]));
});

test('weekly estimates preserve repeating rates without drifting over the displayed limit',()=>{
  const entry={task:0,before:90,after:80,direction:'down',date:'2026-12-15',batch:6};
  const r=weekly.reading(entry,'percent');
  assert.equal(r.rate,10/6);
  const {low,high}=weekly.summary([r],[60,0,0,0]);
  assert.equal(low,100);assert.equal(high,100);
  assert.ok(weekly.summary([r],[61,0,0,0]).low>100);
  assert.ok(weekly.summary([r],[59,0,0,0]).high<100);
  const fractional=weekly.reading({...entry,before:99.9,after:99.8,batch:1},'percent');
  assert.equal(weekly.summary([fractional],[1000,0,0,0]).high,100);
});

test('a saved usage worksheet recalculates rates from original readings and rejects malformed imports',()=>{
  const data={version:'at-muse-week-1',unit:'tokens',plan:'custom',custom:null,counts:[4,0,0,0],rows:[
    {task:0,before:21,after:25,direction:'up',date:'2026-12-15',batch:2,rate:999}
  ]};
  const restored=weekly.decode(data);
  assert.equal(restored.rows[0].rate,2);
  assert.throws(()=>weekly.decode({...data,unit:'dollars'}));
  assert.throws(()=>weekly.decode({...data,counts:[-1,0,0,0]}));
  assert.throws(()=>weekly.decode({...data,rows:[{...data.rows[0],date:'<img>'}]}));
});

test('blind examples reveal the four exact templates and keep real app observations separate',()=>{
  const spec=require('../tools/labs/meta-muse-soul-md-comparison');
  const data=JSON.parse(spec.widget.match(/id="mp-data">([^<]+)<\/script>/)[1]);
  assert.equal(data.templates.length,5);
  assert.equal(data.templates[0].rules,'');
  for(const t of data.templates.slice(1)){
    assert.equal(t.rules,fs.readFileSync(path.join(__dirname,'../resources/muse',t.id+'.md'),'utf8').trim());
  }
  for(const t of data.tasks){
    assert.equal(t.examples.length,3);
    assert.equal(new Set(t.examples.map(([i])=>i)).size,3);
  }
  assert.match(spec.body,/have not measured/i);
  assert.match(spec.body,/same starter.*Repeat the same task.*same scoring criterion/);
  assert.match(spec.body,/persistence kit<\/a> is a separate experiment/);
  assert.equal(new Set(data.tasks.flatMap(t=>t.examples.map(([i])=>i))).size,4);
});

test('each worksheet covers four questions and three repeats per version, with no prefilled scores',()=>{
  const data=trial.start(1);
  assert.equal(data.rows.length,60);
  assert.equal(new Set(data.rows.map(r=>[r.version,r.task,r.repeat].join('/'))).size,60);
  assert.ok(data.rows.every(r=>r.pass===null));
  data.rows[4].pass=false; data.rows[4].date='2026-12-15';data.rows[4].notes='A saved note';
  assert.deepEqual(trial.decode(JSON.parse(JSON.stringify(data))),data);
  assert.throws(()=>trial.decode({...data,order:[0,0,0,0,0]}));
  assert.throws(()=>trial.decode({...data,index:60}));
  assert.throws(()=>trial.decode({...data,rows:[]}));
  data.rows[4].pass='yes';
  assert.throws(()=>trial.decode(data));
});

test('the usage worksheet never mixes its made-up sample week with a visitor\'s own readings',()=>{
  const {fixture}=require('./browser-fixture.cjs');
  const page=fs.readFileSync(path.join(__dirname,'../research/meta-muse-usage-by-task.html'),'utf8');
  const f=fixture(page),$=id=>f.ctx.document.getElementById('mw-'+id);
  for(const id of ['n-0','n-1','n-2','n-3','before','after','batch','custom'])Object.defineProperty($(id),'valueAsNumber',{get(){return this.value===''?NaN:Number(this.value);}});
  Object.assign($('direction'),{value:'down'});Object.assign($('task'),{value:'0'});Object.assign($('batch'),{value:'1'});$('unit').value='percent';$('plan').value='custom';
  f.ctx.confirm=()=>{throw Error('asked before clearing a sample');};
  f.run('resources/labs/meta-muse-usage-by-task.js');
  assert.equal($('rows').children.length,4);assert.equal($('save').disabled,true);assert.match($('log-note').textContent,/^Sample readings/);
  $('before').value='60';$('after').value='58';$('form').onsubmit({preventDefault(){}});
  assert.equal($('rows').children.length,1);assert.equal($('save').disabled,false);assert.equal(+$('n-0').value,0);
  assert.match($('feedback').textContent,/^Sample cleared\. Recorded 2% per task/);assert.doesNotMatch($('log-note').textContent,/Sample/);
});

test('private Muse tools keep entered text away from persistent browser storage, URLs and network requests',()=>{
  for(const slug of ['muse-soul-md-diff','meta-muse-usage-by-task','meta-muse-soul-md-comparison']){
    const source=fs.readFileSync(path.join(__dirname,'../resources/labs',slug+'.js'),'utf8');
    assert.doesNotMatch(source,/\b(?:fetch|localStorage|sessionStorage|XMLHttpRequest|location|sendBeacon|innerHTML|atTrack)\b/);
    const spec=require('../tools/labs/'+slug);
    assert.ok(spec.title.length<=60&&spec.description.length<=160);
  }
});
