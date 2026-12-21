'use strict';
// Wave 7 hub checks: cite date, card titles, second-jury wording, Big Five counts, rounding.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const hub = read('research.html');
const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'");
const flat = (s) => unesc(s.replace(/<[^>]*>/g, '')).replace(/\.$/, '').replace(/\s+/g, ' ').trim();

test('hub cite box date equals JSON-LD dateModified', () => {
  const dm = [...hub.matchAll(/"dateModified":"(\d{4})-(\d{2})-(\d{2})"/g)];
  assert.ok(dm.length > 0);
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const abbr = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  for (const [, y, m, d] of dm) {
    assert.ok(hub.includes(`Huang, B. (${y}, ${MON[+m - 1]} ${+d}). AgentTune AI Psychology Research Hub (34 Studies across 25 Model Families) [Technical report]. AgentTune. https://agent-tune.com/research`));
    assert.match(hub, new RegExp(`year\\s*=\\s*\\{${y}\\},\\s*month\\s*=\\s*\\{${abbr[+m - 1]}\\},\\s*day\\s*=\\s*\\{${+d}\\}`));
  }
  assert.ok(!/date\s*=\s*\{2026-12-09\}/.test(hub));
});

test('every hub card title is its study H1', () => {
  const cards = [...hub.matchAll(/<a class="hub-article-card"[^>]*data-title="([^"]*)"[^>]*href="\/research\/([^"#?]+)"/g)];
  assert.ok(cards.length >= 34, 'cards found: ' + cards.length);
  for (const [, title, slug] of cards) {
    const f = path.join(ROOT, 'research/src', slug + '.json');
    if (!fs.existsSync(f)) continue;
    assert.equal(flat(title), flat(JSON.parse(fs.readFileSync(f, 'utf8')).h1), slug);
  }
});

test('hub behavioral chart names the original grader and the second jury, in points', () => {
  const i = hub.indexOf('data-at-chart="nov-hub-behavioral"');
  const fig = hub.slice(i, hub.indexOf('</figure>', i));
  assert.match(fig, /the original grader/);
  assert.match(fig, /\+16\.7 points/);
  assert.match(fig, /\+11\.7 points \(83\.3% to 95\.0%\) by a second jury/);
  assert.ok(!/percentage points/.test(fig));
  const a = JSON.parse(read('research/data/rejudge/does-personality-tuning-change-ai-answers-agreement.json')).headline_check;
  const get = (id) => a.find((h) => h.headline_id === id);
  assert.equal((get('deepseek-default-correct').jury * 100).toFixed(1), '83.3');
  assert.equal((get('deepseek-plain-correct').jury * 100).toFixed(1), '95.0');
  assert.equal(((get('deepseek-plain-vs-default').jury) * 100).toFixed(1), '11.7');
});

test('hub says which run gives DeepSeek V4 Pro 32.4', () => {
  const prose = hub.replace(/<svg[^]*?<\/svg>/g, '');
  assert.ok(/IPIP-50 Agreeableness mean[^<]*November 20-model baseline run, 100 sheets per model/.test(hub));
  for (const m of prose.matchAll(/32\.4/g)) {
    const ctx = prose.slice(Math.max(0, m.index - 160), m.index + 160);
    assert.match(ctx, /baseline|November/i);
  }
  assert.match(hub, /32\.4 in this November baseline run; 35\.3 in the 25-family Big Five study/);
});

test('Big Five hub cards use the 24 families with usable answers; counts match the data file', () => {
  const rows = read('research/data/model-profiles/atlas-big-five.csv').trim().split('\n');
  const head = rows[0].split(',');
  const aIdx = head.indexOf('A_mean');
  const a = rows.slice(1).map((r) => Number(r.split(',')[aIdx])).filter((v) => v !== 30);
  assert.equal(a.length, 24);
  const high = a.filter((v) => v >= 40).length;
  const card = (slug) => hub.match(new RegExp(`href="/research/${slug}"[^]*?</a>`))[0];
  const bf = card('ai-big-five-personalities');
  assert.ok(bf.includes(`${high} of those 24 score 40 or higher`), bf);
  assert.ok(!/19 of 25/.test(bf));
  assert.ok(card('ai-personality-rankings').includes('Across the 24 families with usable answers'));
  assert.ok(card('what-personality-type-are-open-source-models').includes('11 open-weight families with usable answers'));
});

test('turn-8 adherence prints 31.2% on the hub and the DeepSeek model page', () => {
  assert.ok(!/31\.25%/.test(hub));
  assert.ok(!/31\.25%/.test(read('models/src/deepseek-pro.json')));
  assert.ok(!/31\.25%/.test(read('models/deepseek-pro.html')));
  assert.ok(hub.includes('31.2%, 5 of 16'));
});

test('slop hub card gives the second jury figure', () => {
  const c = hub.match(/href="\/research\/ai-slop-fingerprint-benchmark-8-models"[^]*?<\/a>/)[0];
  assert.match(c, /second jury counted 14 of 40 for default and 6 of 40 for the banned list \(-20\.0 points\)/);
});
