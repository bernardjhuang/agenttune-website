'use strict';
// Ranked Atlas charts leave out a family that answered the midpoint on every item (Cohere Command A), and the figure
// caption says so. The DISC tile says what "23 of 25" counts. The model profile interval table explains zero-width intervals.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (rel) => fs.readFileSync(path.resolve(__dirname, '..', rel), 'utf8');
const figures = (html) => html.split('<figure class="research-figure"').slice(1).map((f) => f.slice(0, f.indexOf('</figure>')));

test('ranked Atlas charts do not list Cohere Command as a bar or a score', () => {
  for (const slug of ['ai-big-five-personalities', 'ai-mbti-personalities', 'ai-disc-personalities', 'ai-personality-rankings', 'ai-hexaco-personalities']) {
    const html = read(`research/${slug}.html`);
    const ranked = figures(html).filter((f) => /data-chart-id="atlas-(b5-|mbti-stacked|disc-d-bars|overview-|hexaco-h)/.test(f));
    assert.ok(ranked.length, slug);
    for (const f of ranked) assert.doesNotMatch(f, /Cohere Cmd|Cohere Command: 30|Cohere Command: 12/, `${slug}: Cohere is in a ranked chart`);
    assert.match(ranked.join(' '), /answered the midpoint on every item \(no usable answers\) and is not ranked here/, slug);
  }
});

test('the DISC tile says 23 of 25 counts the most common single-run pattern and how ties are treated', () => {
  const html = read('research/ai-disc-personalities.html');
  assert.match(html, /most common single-run pattern/);
  assert.match(html, /not counted\. By family average, S or C is highest \(or tied for highest\) in 25 of 25/);
  const ev = JSON.parse(read('research/evidence/ai-disc-personalities.json'));
  assert.match(ev.headlines.find((h) => h.id === 's-or-c').label, /most common single-run pattern/);
});

test('the Opus version table explains zero-width intervals and shows the midpoint share', () => {
  const html = read('models/claude-opus.html');
  assert.match(html, /An interval of zero width means every run gave the same answer on that trait\. It is not evidence that the model is stable across versions/);
  assert.match(html, /Items answered at the midpoint/);
});
