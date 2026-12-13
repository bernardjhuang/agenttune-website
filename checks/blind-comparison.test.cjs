const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { prepare,readOptions,arms } = require('../resources/tools/blind-comparison.js');
const raw = require('../research/data/november-2026-prompt-syntax-results.json');
const kit = require('../resources/research/personality-prompt-comparison-kit.json');
const archive = prepare(raw,kit);
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('tools/instruction-test-bench.html');

test('each of the 320 pairings maps to the exact model, task, prompt, grades and replies',()=>{
  let n=0;
  for (const task of archive.tasks) {
    assert.equal(task.prompt,kit.tasks.find(q=>q.id===task.id).prompt);
    for (const model of Object.keys(archive.models)) {
      assert.ok(raw.models_tested.includes(archive.models[model]));
      for (const arm of Object.keys(arms)) {
        n++;
        for (const condition of ['default',arm]) {
          const record=raw.records.find(r=>r.task_id===task.id&&r.model===model&&r.condition===condition);
          assert.equal(archive.prompts[condition],raw.prompt_specs[condition]);
          const actual=archive.rows[[task.id,model,condition].join('|')];
          assert.equal(actual.reply,record.reply);
          assert.deepEqual(actual.judge,record.judge);
          assert.equal(actual.words,record.words);
        }
      }
    }
  }
  assert.equal(n,320);
  assert.throws(()=>prepare({...raw,records:[raw.records[1],...raw.records.slice(1)]},kit));
  assert.throws(()=>prepare(raw,{tasks:[]}));
});

test('supported links work, unknown settings fall back, and private text is never taken from a URL',()=>{
  const get = search=>readOptions(archive.tasks,archive.models,search);
  const defaults={task:'extract_1',model:'claude-fable-5-2',style:'behavioral_rubric',invalid:false};
  assert.deepEqual(get(''),defaults);
  assert.deepEqual(get('?task=plan_1&model=gemini-4-neon&style=few_shot_voice'),{task:'plan_1',model:'gemini-4-neon',style:'few_shot_voice',invalid:false});
  assert.deepEqual(get('?task=wrong&style=__proto__&model=toString&baseline=private'),{...defaults,invalid:true});
});

test('the static fallback and independent manual workflow retain unique targets',()=>{
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for (const id of ['compare','manual','archive-criterion','criterion','baseline','modified','start-blind','export-trials']) assert.ok(ids.includes(id));
  assert.ok(html.includes(archive.tasks[0].prompt));
  for (const key of ['default','behavioral_rubric']) assert.ok(html.includes(archive.rows['extract_1|claude-fable-5-2|'+key].reply));
  assert.ok(html.includes(archive.prompts.behavioral_rubric));
  assert.ok(html.includes('/research/data/november-2026-prompt-syntax-results.json'));
  const component=read('resources/tools/blind-comparison.js');
  assert.match(component,/at:from-home:v1/);
  assert.match(component,/custom-instructions-generator#from-home/);
  assert.doesNotMatch(component,/localStorage|atTrack|\bgtag\b/);
});
