'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {fixture,ROOT} = require('./browser-fixture.cjs');
const read = file => fs.readFileSync(path.join(ROOT,'dist',file),'utf8');
const json = file => JSON.parse(read(file));
const archive = name => json('research/data/november-2026-'+name+'-results.json');

test('local counter separates code points, bytes and custom limits without persisting the draft',()=>{
  const f = fixture(read('guides/ai-custom-instructions-character-limits.html'));
  const $ = id=>f.ids.get('count-'+id);
  f.ctx.TextEncoder=TextEncoder;
  $('target').value='1500';
  f.run('resources/tools/length-check.js');
  $('text').value='a'.repeat(1499)+'🌲';
  $('text').fire('input');
  assert.equal($('status').textContent,'At the limit');
  $('target').value='5000';$('target').fire('change');
  assert.equal($('status').textContent,'3,500 characters left');
  $('target').value='codex';$('target').fire('change');
  assert.equal($('status').textContent,'31,265 bytes left');
  $('target').value='custom';$('custom').valueAsNumber=1499;$('target').fire('change');
  assert.equal($('status').textContent,'1 character over');
  $('custom').valueAsNumber=0;$('custom').fire('input');
  assert.match($('status').textContent,/whole number/);
  $('edit').click();
  assert.match($('notice').textContent,/blocked/);
  assert.equal(f.storage.size,0);
  let handoff,dest;
  f.ctx.sessionStorage={setItem(key,raw){assert.equal(key,'at:from-home:v1');handoff=JSON.parse(raw);}};
  f.ctx.location.assign=value=>dest=value;
  $('edit').click();
  assert.equal(dest,'/tools/custom-instructions-generator#from-home');
  assert.equal(handoff.text,$('text').value);
  assert.equal(handoff.app,'other');
  $('clear').click();
  assert.equal($('text').value,'');
  assert.equal($('edit').disabled,true);
});

test('model task comparisons use matching checkpoints and both means from the 20 recorded pairs',()=>{
  const html=read('models/index.html');
  const all=JSON.parse(html.match(/id="models-compare-data">(.+?)<\/script>/)[1]);
  const raw=archive('prompt-syntax');
  assert.deepEqual(all.filter(x=>x.sample).map(x=>x.current_checkpoint).sort(),raw.models_tested.sort());
  for(const {sample} of all.filter(x=>x.sample)){
    for(const [key,condition] of [['baseline','default'],['checklist','behavioral_rubric']]){
      const rows=raw.records.filter(x=>x.model===sample.slug && x.condition===condition);
      assert.equal(rows.length,20);
      assert.equal(sample[key],(rows.reduce((n,x)=>n+x.words,0)/20).toFixed(1));
    }
  }
  assert.match(html,/data-jump-compare/);
  assert.match(html,/data-compare-copy/);
});

test('all studies link their own data and retain separate survey and task evidence',()=>{
  const studies=json('resources/catalog.json').resources.filter(r=>r.kind==='research');
  assert.equal(studies.length,33);
  for(const {dataset:d} of studies){
    const raw=d.raw_json_url||d.model_index_url;
    assert.ok(json(new URL(raw).pathname.slice(1)));
    if(d.type==='recorded_study')assert.ok(d.models.length && d.sample_size>0);
    else assert.ok(d.type==='survey_profile' && d.model_index_url && d.summary_csv_url);
    if(d.summary_csv_url)assert.ok(read(new URL(d.summary_csv_url).pathname.slice(1)).length>25);
  }
});

test('the generator keeps the study prompts intact and exports an actionable Markdown starter',()=>{
  const html=read('tools/custom-instructions-generator.html');
  for(const rules of [archive('prompt-syntax').prompt_specs.behavioral_rubric,archive('prompt-comparison').conditions.plain_english]){
    assert.ok(html.includes(JSON.stringify(rules)));
  }
  const md=read('tools/custom-instructions-generator.md');
  assert.ok(md.includes(html.match(/id="quick-draft"[^>]*>([^<]+)<\/textarea>/)[1].trim()));
  assert.doesNotMatch(md,/aria-pressed|advanced-output|data-quick/);
  const checker=read('tools/instruction-checker.md');
  const rows=archive('instruction-budget-cliff').records;
  for(const budget of [5,75]){
    const group=rows.filter(r=>r.budget===budget);
    assert.ok(checker.includes(group.filter(r=>r.all_three_pass).length+' of '+group.length));
  }
});

test('each Muse template has a closed illustrative example and a test',()=>{
  const html=read('guides/muse-soul-md-templates.html');
  const examples=[...html.matchAll(/<details class="guide-example">([\s\S]*?)<\/details>/g)];
  assert.equal(examples.length,20);
  for(const [,example] of examples){
    assert.match(example,/<summary>/);
    assert.match(example,/Example reply/);
    assert.match(example,/Watch for/);
  }
});
