'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {fixture, ROOT} = require('./browser-fixture.cjs');

function tool(name) {
  return fs.readFileSync(path.join(ROOT,'tools',name + '.html'),'utf8');
}

function listPrompts(html) {
  return [...html.matchAll(/<div class="guide-snippet"[^>]*\bid="prompt-([a-z]+)"[^>]*>([\s\S]*?)<\/div>/g)].map(m => [m[1],m[2]]);
}

function quickBuilder({records, handoff} = {}) {
  const html = tool('custom-instructions-generator');
  const f = fixture(html), $ = id => f.ids.get(id);
  const buttons = {};
  for (const m of html.matchAll(/<button [^>]*data-quick="(\w+)"[^>]*>/g)) {
    const btn = $('quick-' + (m[1] === 'imported' ? 'import' : m[1])) || f.document.createElement('button');
    btn.dataset.quick = m[1];
    buttons[m[1]] = btn;
  }
  f.document.querySelectorAll = query => query === '[data-quick]' ? Object.values(buttons) : [];
  $('quick-draft').defaultValue = html.match(/<textarea id="quick-draft"[^>]*>([\s\S]*?)<\/textarea>/)[1];
  for (const [id,text] of listPrompts(html)) $('prompt-' + id).textContent = text;
  $('quick-app').value = 'chatgpt';
  if (records) for (const [key,value] of records) f.storage.set(key,value);
  f.ctx.history = {replaceState() {}};
  if (handoff) {
    f.ctx.location.hash = '#from-home';
    f.ctx.sessionStorage = {
      getItem(key) { return key === 'at:from-home:v1' && JSON.stringify(handoff); },
      removeItem(key) { f.removed = key; }
    };
  }
  const code = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('at:quick-generator:v1'))[1];
  vm.runInContext(code,f.ctx);
  return {...f, $, buttons, edit(value) { $('quick-draft').value = value; $('quick-draft').fire('input'); }};
}

test('quick drafts survive style switches and reload, including intentionally empty text', () => {
  const first = quickBuilder();
  first.edit('My rules');
  first.buttons.editor.click();
  first.edit('');
  first.buttons.straight.click();
  assert.equal(first.$('quick-draft').value,'My rules');
  const next = quickBuilder({records:first.storage});
  assert.equal(next.$('quick-draft').value,'My rules');
  next.buttons.editor.click();
  assert.equal(next.$('quick-draft').value,'');
  assert.equal(next.$('quick-copy').disabled,true);
  next.buttons.blank.click();
  next.edit('Custom draft');
  next.buttons.straight.click();
  next.buttons.blank.click();
  assert.equal(next.$('quick-draft').value,'Custom draft');
});

test('the list on the page is the one source of the tool text: eight prompts of 40 to 90 words', () => {
  const html = tool('custom-instructions-generator');
  const prompts = new Map(listPrompts(html));
  assert.deepEqual([...prompts.keys()], ['straight','coach','skeptic','wit','concise','editor','tutor','reviewer']);
  for (const [id,text] of prompts) {
    const words = text.split(/\s+/).filter(word => word && word !== '-').length;
    assert.ok(words >= 40 && words <= 90, id + ' has ' + words + ' words');
    assert.doesNotMatch(text, /[<&]|act as|world-class/i, id);
  }
  // Shown before the script runs, so it must match the list.
  const f = quickBuilder();
  assert.equal(f.$('quick-draft').defaultValue, prompts.get('straight'));
  for (const id of ['straight','coach','skeptic','wit','concise','editor']) {
    f.buttons[id].click();
    assert.equal(f.$('quick-draft').value, prompts.get(id), id);
    assert.equal(f.$('quick-count').textContent, prompts.get(id).length + ' of 1,500 characters');
  }
});

test('role and avoid are added to whichever prompt shows, survive reload and leave drafts clean', () => {
  const first = quickBuilder();
  const straight = first.$('quick-draft').value;
  const type = (f,id,value) => { f.$(id).value = value; f.$(id).fire('input'); };
  type(first,'quick-role','Nurse');
  type(first,'quick-avoid','Sports metaphors');
  assert.equal(first.$('quick-draft').value, straight + '\n- About me: Nurse\n- Always avoid: Sports metaphors');
  assert.equal(first.$('quick-reset').disabled, true);
  first.buttons.coach.click();
  assert.match(first.$('quick-draft').value, /patient coach[\s\S]*About me: Nurse\n- Always avoid: Sports metaphors$/);
  const next = quickBuilder({records:first.storage});
  assert.equal(next.$('quick-role').value, 'Nurse');
  assert.match(next.$('quick-draft').value, /About me: Nurse/);
  type(next,'quick-role','');
  type(next,'quick-avoid','');
  next.buttons.straight.click();
  assert.equal(next.$('quick-draft').value, straight);
  assert.equal(next.storage.size, 0);
  next.edit('Mine\n- Always avoid: lists');
  assert.equal(next.$('quick-avoid').value, 'lists');
  type(next,'quick-avoid','');
  assert.equal(next.$('quick-draft').value, 'Mine');
});

test('imported text copies verbatim, stays out of local storage, and can be reset without touching existing work', async () => {
  const f = quickBuilder();
  f.edit('Existing');
  const handoff = {style:'Editor',text:'  First line\n- <quoted> & text\n'};
  const imported = quickBuilder({records:f.storage,handoff});
  assert.equal(imported.removed,'at:from-home:v1');
  assert.equal(imported.$('quick-draft').value,handoff.text);
  let copied;
  imported.ctx.navigator.clipboard.writeText = async text => {copied=text;};
  imported.$('quick-copy').click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(copied,handoff.text);
  imported.edit('Temporary');
  imported.ctx.confirm = () => false;
  imported.$('quick-reset').click();
  assert.equal(imported.$('quick-draft').value,'Temporary');
  imported.ctx.confirm = () => true;
  imported.$('quick-reset').click();
  assert.equal(imported.$('quick-draft').value,handoff.text);
  assert.deepEqual(imported.storage,f.storage);
  imported.buttons.straight.click();
  assert.equal(imported.$('quick-draft').value,'Existing');
});

test('draft expiry is based on the last edit, and ChatGPT plan limits do not truncate output', () => {
  const key = 'at:quick-generator:v1';
  const records = [[key,JSON.stringify({selected:'critic',drafts:[['critic',{updated:Date.now()-8*86400000,text:'Expired'}]]})]];
  const f = quickBuilder({records});
  assert.equal(f.storage.has(key), false);
  assert.notEqual(f.$('quick-draft').value,'Expired');
  f.edit('a'.repeat(1501));
  assert.match(f.$('quick-advice').textContent,/remove 1 /i);
  assert.equal(f.$('quick-draft').value.length,1501);
  f.$('quick-app').value='claude';
  f.$('quick-app').fire('change');
  assert.equal(f.$('quick-advice').textContent,'');
  f.edit('Keep replies short. Give detailed explanations.');
  assert.match(f.$('quick-advice').textContent,/When should each apply/);
});

test('Muse preview compares the changed block, invalidates stale exports and restores the original', () => {
  const f = fixture(tool('muse-soul-md-editor')), $ = id => f.ids.get(id);
  const root = f.document.createElement('div');
  root.dataset.freeTool = 'soul';
  f.document.querySelector = () => root;
  const text = '## New\n- Keep the wording.';
  f.ctx.location.hash = '#from-guide';
  f.ctx.history = {replaceState(){}};
  let removed;
  f.ctx.sessionStorage = {getItem:()=>JSON.stringify({text}),removeItem:key=>{removed=key;}};
  f.ctx.AgentTuneTools = require('../resources/tools/core');
  f.run('resources/tools/app.js');
  assert.equal(removed,'at:muse-guide:v1');
  assert.equal($('addition').value,text);
  const original = 'Before\n<!-- agenttune:preferences:start -->\nOld\n<!-- agenttune:preferences:end -->\nAfter';
  $('source').value = original;
  $('source').fire('input');
  $('soul-merge').click();
  assert.equal($('tool-output').value,original.replace('Old',text));
  assert.match($('soul-before').textContent,/Old/);
  assert.match($('soul-after').textContent,/New/);
  $('soul-undo').click();
  assert.equal($('tool-output').value,original);
  $('source').value = '<!-- agenttune:preferences:start -->';
  $('source').fire('input');
  $('soul-merge').click();
  assert.equal($('copy-output').disabled,true);
  assert.equal($('download-output').disabled,true);
  assert.match($('soul-action-status').textContent,/incomplete/);
});
