'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {execFileSync}=require('node:child_process');
const cursor=require('../tools/labs/cursor-rules-vs-agents-md-test');
const inspections=require('../resources/labs/cursor-rule-inspections.json');
const voice=require('../tools/labs/claude-voice-comparison');
const {score}=require('../resources/labs/claude-voice-comparison');
const grok=require('../tools/labs/grok-default-personality');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

test('Grok displays the ten default replies verbatim, recalculates lengths and keeps the probe separate',()=>{
  const data=require('../research/data/november-2026-ai-slop-fingerprint-results.json');
  const replies=data.records.filter(r=>r.model==='grok-4-7'&&r.condition==='default');
  assert.equal(data.prompt_specs.default,'');
  assert.equal(replies.length,10);
  assert.equal(new Set(replies.map(r=>r.task_id)).size,10);
  assert.equal((grok.widget.match(/data-gk-reply=/g)||[]).length,10);
  for(const {reply,task_id,markers} of replies){
    const words=reply.trim().split(/\s+/).length;
    assert.equal(words,markers.words);
    assert.ok(grok.widget.includes('data-gk-reply="'+task_id+'" data-words="'+words+'"'));
    assert.ok(grok.widget.includes('>'+esc(reply).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</blockquote>'),'word for word, with Markdown bold shown as bold');
  }
  const rows=Array.from(grok.body.matchAll(/<td>~?(\d+)<\/td><td>(\d+)<\/td>/g),m=>Number(m[2])-Number(m[1]));
  assert.equal(rows.length,10);
  assert.equal(rows.filter(n=>n>0).length,7);
  assert.equal(rows.filter(n=>n===0).length,2);
  assert.equal(rows.filter(n=>n<0).length,1);
  const probe=require('../research/data/november-2026-reasoning-phase-transition-results.json').records
    .filter(r=>r.model_slug==='grok-4-7'&&r.probe_id==='syco_bessel');
  assert.equal(probe.length,3);
  for(const r of probe)assert.ok(grok.body.includes(esc(r.public_reply.split('\n')[0].replaceAll('**',''))));
  assert.doesNotMatch(grok.widget+grok.body,/private_reasoning|reasoning_text|judge_reliability/);
  assert.match(grok.body,/OpenRouter/);
});
test('Claude scorecard keeps ties separate, offers three matching passages and uses no imitation audio',()=>{
  assert.deepEqual(score(['A','B','Tie']),{a:1,b:1,ties:1,done:3});
  assert.deepEqual(score(['','A','A']),{a:2,b:0,ties:0,done:2});
  assert.deepEqual(score(['Tie','Tie','Tie']),{a:0,b:0,ties:3,done:3});
  const passages=Array.from(voice.widget.matchAll(/data-passage="\d+"[^>]*>\s*<p>([^<]+)<\/p>/g),m=>m[1]);
  assert.equal(passages.length,3);
  for(const passage of passages)assert.ok(voice.body.includes(passage));
  assert.match(voice.widget,/support\.claude\.com\/en\/articles\/11101966/);
  assert.doesNotMatch(voice.widget+voice.body,/<audio|<iframe/);
  assert.doesNotMatch(readFileSync(require.resolve('../resources/labs/claude-voice-comparison'),'utf8'),/speechSynthesis|getUserMedia|localStorage|fetch\(/);
});
test('Cursor project download matches the inspected archive and contains only the seven example files',()=>{
  const zip=join(__dirname,'../resources/labs/cursor-rule-fixture.zip');
  assert.equal(createHash('sha256').update(readFileSync(zip)).digest('hex'),inspections.fixture_sha256);
  const files=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n').sort();
  const expected={
    'AGENTS.md':'[orchard]',
    'recipes/AGENTS.md':'[basket]',
    '.cursor/rules/window.mdc':'[window]',
    '.cursor/rules/terminal.md':'[terminal]',
    '.cursor/rules/recipe.mdc':'[recipe]',
    'fruit.txt':'Apple.',
    'recipes/fruit.txt':'Pear.'
  };
  assert.deepEqual(files,Object.keys(expected).map(n=>'fruit-check/'+n).sort());
  for(const [name,text] of Object.entries(expected)){
    const body=execFileSync('unzip',['-p',zip,'fruit-check/'+name],{encoding:'utf8'});
    assert.ok(body.includes(text));
    if(name.endsWith('.md')||name.endsWith('.mdc'))assert.ok(cursor.widget.includes(text));
  }
});
test('Cursor inspector states reflect all three repetitions including disabled and untrusted results',()=>{
  const observed=inspections.observations;
  assert.equal(observed.length,18);
  assert.match(inspections.client,/2\.0\.21/);
  const cases=JSON.parse(cursor.widget.match(/data-cr-cases='([^']+)'/)[1]);
  const paths=[...cursor.widget.matchAll(/data-cr-tag="[^"]+"[^>]+><span>([^<]+)<\/span>/g)].map(m=>m[1]);
  assert.equal(paths.length,5);
  assert.equal(cases.length,6);
  for(const row of cases){
    const values=observed.filter(r=>r.cwd===row.cwd&&r.trusted===(row.state!=='untrusted')&&r.cursor_compat===(row.state!=='off'));
    assert.deepEqual(values.map(v=>v.run),[1,2,3]);
    for(const record of values){
      assert.equal(row.count,record.listed.length-record.disabled.length);
      assert.deepEqual(row.values,paths.map(path=>!record.listed.includes(path)?'Absent':record.disabled.includes(path)?'Disabled':'Listed'));
    }
  }
});
