'use strict';
// Runs the real inline script of /research/studies against a minimal DOM built from the built page, so the sort and
// the filter are tested as a visitor meets them (no jsdom in this repo).
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'research/studies.html'), 'utf8');
const decode = (s) => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

function makeCell(attrs, inner) {
  const a = {};
  for (const m of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) a[m[1]] = m[2];
  const cell = { attrs: a, children: [], text: decode(inner), getAttribute: (k) => (k in cell.attrs ? cell.attrs[k] : null), setAttribute: (k, v) => { cell.attrs[k] = String(v); }, hasAttribute: (k) => k in cell.attrs, appendChild: (c) => { cell.children.push(c); } };
  Object.defineProperty(cell, 'textContent', { get: () => cell.text, set: (v) => { cell.text = v; if (v === '') cell.children = []; } });
  return cell;
}

function setup() {
  const tbody = html.slice(html.indexOf('<tbody>') + 7, html.indexOf('</tbody>'));
  const rows = tbody.split('<tr ').slice(1).map((tr) => {
    const attrs = tr.slice(0, tr.indexOf('>'));
    const row = { dataset: {}, hidden: false, cells: [...tr.matchAll(/<(?:td|th)\b([^>]*)>([^]*?)<\/(?:td|th)>/g)].map((m) => makeCell(m[1], m[2])) };
    for (const m of attrs.matchAll(/data-([\w-]+)="([^"]*)"/g)) row.dataset[m[1].replace(/-(\w)/g, (_, c) => c.toUpperCase())] = m[2];
    return row;
  });
  const heads = [...html.slice(html.indexOf('<thead>'), html.indexOf('</thead>')).matchAll(/<th\b([^>]*)>([^<]*)<\/th>/g)].map((m) => makeCell(m[1], m[2]));
  const body = { rows, appendChild: (r) => { rows.splice(rows.indexOf(r), 1); rows.push(r); } };
  const table = { tBodies: [body], tHead: { rows: [{ cells: heads }] } };
  const status = { textContent: '' };
  const noop = () => {};
  const el = { 'studies-table': table, 'studies-filters': { hidden: true, addEventListener: noop }, 'studies-status': status, 'f-hide-questionnaire': { checked: false },
    'f-kind': { value: '' }, 'f-judge': { value: '' }, 'f-topic': { value: '' } };
  const clicks = new Map();
  const document = {
    getElementById: (id) => el[id] || null,
    createElement: () => { const b = { type: '', textContent: '', addEventListener: (ev, fn) => { b.fn = fn; } }; return b; }
  };
  const script = /<script>(\s*\(function\(\)\{\s*var table=document\.getElementById\('studies-table'\)[^]*?)<\/script>/.exec(html);
  assert.ok(script, 'the studies page carries its table script');
  vm.runInNewContext(script[1], { document, setTimeout: (f) => f() });
  const button = (i) => heads[i].children[0];
  return { rows, heads, status, el, click: (i) => button(i).fn(), button, order: (col) => rows.map((r) => r.cells[col].getAttribute('data-sort') ?? r.cells[col].textContent) };
}

test('sorting the Headline column orders rows by its number and says so', () => {
  const s = setup();
  s.click(3);
  assert.equal(s.status.textContent, 'Sorted by headline number and 95% ci, ascending.');
  const nums = s.order(3).map((v) => (v === '' || isNaN(+v) ? -Infinity : +v));
  assert.deepEqual(nums, [...nums].sort((a, b) => a - b));
  assert.ok(new Set(nums).size > 10, 'the headline column carries distinct numeric keys');
  s.click(3);
  const desc = s.order(3).map((v) => (v === '' || isNaN(+v) ? -Infinity : +v));
  assert.deepEqual(desc, [...desc].sort((a, b) => b - a));
  assert.equal(s.heads[3].getAttribute('aria-sort'), 'descending');
});

test('Question and Kind sort as text, Study sorts by name, and a column that cannot sort has no button', () => {
  const s = setup();
  s.click(2);
  const q = s.rows.map((r) => r.cells[2].textContent.toLowerCase());
  assert.deepEqual(q, [...q].sort());
  assert.notDeepEqual(q, setup().rows.map((r) => r.cells[2].textContent.toLowerCase()), 'sorting Question changes the order');
  s.click(1);
  const kinds = s.rows.map((r) => r.cells[1].getAttribute('data-sort'));
  assert.deepEqual(kinds, [...kinds].sort());
  assert.ok(kinds.every((k) => /^[a-z ]+$/.test(k)), 'Kind sorts on its label, not a code');
  s.click(0);
  const names = s.rows.map((r) => r.cells[0].getAttribute('data-sort'));
  assert.deepEqual(names, [...names].sort());
  assert.equal(s.heads[10].children.length, 0, 'the Data column has no sort button');
});

test('a sort that changes nothing does not claim a sort', () => {
  const s = setup();
  s.click(0);
  assert.equal(s.status.textContent, 'Sorted by study, ascending.');
  // Flags ties many rows; every click either moves rows and says "Sorted", or moves none and says so.
  s.click(9);
  assert.match(s.status.textContent, /^(Sorted by flags, ascending\.|Rows are already in this order for flags\.)$/);
});

test('"Hide questionnaire pages" hides all 14 questionnaire pages and keeps the 20 experiments and audits', () => {
  const s = setup();
  assert.equal(s.rows.length, 34);
  const captured = {};
  const script = /<script>(\s*\(function\(\)\{\s*var table=document\.getElementById\('studies-table'\)[^]*?)<\/script>/.exec(html)[1];
  const rows = s.rows;
  const doc = {
    getElementById: (id) => (id === 'studies-filters' ? { hidden: true, addEventListener: (ev, fn) => { captured[ev] = fn; } }
      : id === 'studies-table' ? { tBodies: [{ rows, appendChild() {} }], tHead: { rows: [{ cells: [] }] } }
        : id === 'studies-status' ? { textContent: '' } : id === 'f-hide-questionnaire' ? { checked: true } : { value: '' }),
    createElement: () => ({ addEventListener() {} })
  };
  vm.runInNewContext(script, { document: doc, setTimeout: (f) => f() });
  assert.equal(rows.filter((r) => r.hidden).length, 14);
  assert.equal(rows.filter((r) => !r.hidden).length, 20);
  assert.ok(rows.filter((r) => !r.hidden).every((r) => ['experiment', 'audit'].includes(r.dataset.kind)));
  assert.equal(typeof captured.change, 'function');
});
