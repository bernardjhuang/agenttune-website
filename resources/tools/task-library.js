/* Task starters on /library/. Each task opens a real template from the library; the text is the
 * same text that template's page copies. Edits stay in this document only. */
(() => {
'use strict';

const $ = id => document.getElementById(id);
const tasks = JSON.parse($('task-data').textContent);
const apps = JSON.parse($('app-data').textContent);
let current = 0;
const drafts = tasks.map(t => t.text);
const area = $('task-rules');

apps.forEach((app, i) => $('task-app').add(new Option(app.label, i)));

function install() {
  const app = apps[+$('task-app').value], task = tasks[current];
  if (app.id === 'claude-code') {
    $('path').textContent = task.cc;
    $('note').textContent = task.ccKind === 'subagent'
      ? 'Save it in your project, then run /agents to see it. Copy the file from the template page.'
      : 'Save it, then choose it with /output-style. Copy the file from the template page.';
  } else {
    $('path').textContent = app.path;
    $('note').textContent = app.note;
  }
}

function resize() { area.style.height = '0px'; area.style.height = Math.min(area.scrollHeight, 260) + 'px'; }
function clearStatus() { $('status').textContent = ''; $('testStatus').textContent = ''; $('copy').querySelector('span').textContent = 'Copy template'; }
function mark() {
  $('copy').disabled = !area.value.trim();
  $('reset').hidden = area.value === tasks[current].text;
  $('edit').textContent = area.readOnly ? 'Edit text' : 'Done';
  resize(); clearStatus();
}

function choose(i) {
  current = i; $('pick').value = i;
  Array.from($('tasks').children).forEach((el, j) => el.setAttribute('aria-pressed', String(j === i)));
  const t = tasks[i];
  $('task-title').textContent = t.title;
  $('kind').textContent = (t.kind === 'role' ? 'Role · ' : 'Reply style · ') + t.name;
  $('question').textContent = t.example;
  $('expect').textContent = t.expect;
  $('source').href = t.href;
  $('source').textContent = 'Open ' + t.name + ' ↗';
  area.readOnly = true; area.value = drafts[i];
  install(); mark();
}

tasks.forEach((t, i) => {
  const button = document.createElement('button');
  button.className = 'task'; button.type = 'button';
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + t.icon + '"/></svg>' + t.chip;
  button.onclick = () => choose(i);
  $('tasks').append(button);
  $('pick').add(new Option(t.chip, i));
});
$('pick').onchange = () => choose(+$('pick').value);
$('task-app').onchange = install;
$('edit').onclick = () => { area.readOnly = !area.readOnly; mark(); if (!area.readOnly) area.focus(); };
area.oninput = () => { drafts[current] = area.value; mark(); };
$('reset').onclick = () => { if (confirm('Replace this draft with the original template?')) { drafts[current] = tasks[current].text; choose(current); } };

async function copy(template) {
  const target = template ? area : $('question');
  const status = template ? $('status') : $('testStatus');
  const text = template ? target.value : target.textContent;
  try {
    await navigator.clipboard.writeText(text);
    window.atTrack?.(template ? 'integration_copy' : 'test_question_copy');
    status.textContent = template ? 'Copied. Paste it in ' + apps[+$('task-app').value].label + '.' : 'Question copied.';
  } catch {
    window.atTrack?.('copy_error');
    if (template) { target.focus(); target.select(); } else { const r = document.createRange(); r.selectNodeContents(target); getSelection().removeAllRanges(); getSelection().addRange(r); }
    status.textContent = 'Text selected. Use your device’s Copy command.';
  }
}
$('copy').onclick = () => copy(true);
$('test').onclick = () => copy(false);
document.querySelectorAll('#find-task [data-finder]').forEach(el => { el.hidden = false; });

function navigate() {
  if (!location.hash.startsWith('#find-task=')) return;
  const index = tasks.findIndex(t => t.id === location.hash.slice('#find-task='.length));
  if (index < 0) return;
  choose(index);
  $('find-task').scrollIntoView({ block: 'start' });
}
choose(0); navigate();
window.addEventListener('hashchange', navigate);
window.addEventListener('resize', resize);
document.fonts?.ready.then(resize);
})();
