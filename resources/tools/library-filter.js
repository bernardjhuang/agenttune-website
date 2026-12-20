/* Library filter bar and per-row Copy for /library/ and /output-styles/.
 * Rows are plain links in the static HTML; this only hides, counts and copies.
 * A row's Copy fetches the same published file the template page's Copy button copies. */
(() => {
'use strict';
const form = document.querySelector('[data-lb-filter]');
const rows = Array.from(document.querySelectorAll('#all-templates .lb-row'));
if (!form || !rows.length) return;
const $ = id => document.getElementById(id);
const q = $('lb-q'), kind = $('lb-kind'), group = $('lb-group'), app = $('lb-app');
const count = $('lb-count'), empty = $('lb-empty'), note = $('lb-app-note');
const track = name => window.atTrack && window.atTrack(name);
form.hidden = false;
document.querySelectorAll('[data-lb-row-copy]').forEach(button => { button.hidden = false; });
document.querySelectorAll('.lb-row [data-lb-copy][hidden]').forEach(button => { button.hidden = false; });

const apps = (() => { try { return JSON.parse($('app-data').textContent); } catch { return []; } })();
const aliases = { developer: 'engineer', programmer: 'engineer', ui: 'ux', 'ui ux': 'ux', marketing: 'growth', copywriter: 'editor', proofread: 'editor', 'fact check': 'research', testing: 'qa', infrastructure: 'devops', finance: 'financial' };
const total = rows.filter(r => r.dataset.kind !== 'pod').length;
const pods = rows.filter(r => r.dataset.kind === 'pod').length;
const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

function apply() {
  const raw = q ? q.value.toLowerCase().trim().replace(/chat gpt/g, 'chatgpt') : '';
  const term = Object.hasOwn(aliases, raw) ? aliases[raw] : raw;
  const words = term.split(/[^a-z0-9.]+/).filter(Boolean);
  const k = kind ? kind.value : '', g = group ? group.value : '';
  if (group && kind) {
    group.querySelectorAll('optgroup').forEach(og => { og.hidden = !!k && og.dataset.for !== k; og.disabled = og.hidden; });
    if (g && group.selectedOptions[0] && group.selectedOptions[0].parentElement.disabled) { group.value = ''; }
  }
  const a = app ? app.value : '';
  const info = apps.find(x => x.id === a);
  let shown = 0, shownPods = 0;
  rows.forEach(row => {
    const hit = (!k || row.dataset.kind === k) && (!group || !group.value || row.dataset.group === group.value)
      && words.every(w => row.dataset.words.includes(w));
    row.hidden = !hit;
    if (hit) { if (row.dataset.kind === 'pod') shownPods++; else shown++; }
    const fit = row.querySelector('[data-lb-fit]');
    if (fit) {
      const chars = +row.dataset.chars;
      if (info && info.cap && chars) { fit.hidden = false; fit.textContent = chars <= info.cap ? 'Fits' : 'Over limit'; fit.dataset.state = chars <= info.cap ? 'ok' : 'over'; }
      else fit.hidden = true;
    }
  });
  if (count) count.textContent = !pods ? plural(shown, 'style') : !shown ? plural(shownPods, 'pod') : plural(shown, 'template') + (shownPods ? ' and ' + plural(shownPods, 'pod') : '');
  if (empty) empty.hidden = !!(shown + shownPods);
  if (note) {
    note.hidden = !info;
    if (info) note.textContent = 'Paste into: ' + info.path + '. Limit: ' + info.limit + '.' + (info.cap ? ' Rows marked “Over limit” will not fit in one field.' : '');
  }
}
[q, kind, group, app].forEach(el => el && el.addEventListener('input', apply));
form.addEventListener('reset', () => setTimeout(apply));
form.addEventListener('submit', e => e.preventDefault());

// The chooser blocks set the kind and jump to the list.
document.querySelectorAll('[data-lb-pick]').forEach(link => link.addEventListener('click', () => {
  if (kind) { kind.value = link.dataset.lbPick; if (group) group.value = ''; apply(); }
}));
// Old links: /library/#mbti, /library/#engineering, #browse-templates=term.
function fromHash() {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!hash) return;
  const search = /^browse-templates=(.+)$/.exec(hash);
  if (search && q) { q.value = search[1]; apply(); return; }
  if (group && Array.from(group.options).some(o => o.value === hash && o.value)) {
    group.value = hash;
    const option = group.selectedOptions[0];
    if (kind && option) kind.value = option.parentElement.dataset.for || '';
    apply();
    const list = $('browse-templates') || form;
    list.scrollIntoView();
  }
}
fromHash();
window.addEventListener('hashchange', fromHash);

// Per-row Copy
const files = new Map();
function fetchFile(url) {
  if (!files.has(url)) files.set(url, fetch(url).then(r => { if (!r.ok) throw new Error('unavailable'); return r.text(); }).catch(err => { files.delete(url); throw err; }));
  return files.get(url);
}
const warm = event => {
  const button = event.target.closest && event.target.closest('[data-lb-row-copy]');
  if (button) fetchFile(button.dataset.lbRowCopy).catch(() => {});
};
document.addEventListener('pointerover', warm);
document.addEventListener('focusin', warm);
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-lb-row-copy]');
  if (!button) return;
  const status = button.closest('.lb-row').querySelector('[data-lb-status]');
  const label = button.dataset.label || (button.dataset.label = button.textContent);
  try {
    const text = await fetchFile(button.dataset.lbRowCopy);
    await navigator.clipboard.writeText(text.trim());
    button.textContent = 'Copied';
    status.textContent = 'Copied. Paste it in your app.';
    setTimeout(() => { button.textContent = label; status.textContent = ''; }, 1800);
    track('tuning_copy');
  } catch {
    status.textContent = 'Copy is blocked here. Open the template to copy it.';
    track('copy_error');
  }
});
apply();
})();
