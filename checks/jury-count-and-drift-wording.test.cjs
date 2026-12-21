// The second-jury total is quoted in prose on several pages; every quote must equal the agreement files.
// The persona-drift study found one model failing at one depth, so the retired "rules fade" and
// "Persona Half-Life" framing must not come back on model or study pages.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('every "N of <total> headline checks" figure matches the second-jury agreement files', () => {
  const dir = path.join(root, 'research/data/rejudge');
  let total = 0;
  let same = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('-agreement.json'))) {
    for (const h of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).headline_check || []) {
      total += 1;
      if (h.same_conclusion) same += 1;
    }
  }
  assert.ok(total > 0);
  const re = new RegExp(`(\\d+) of ${total} (headline checks|keep the same conclusion)`, 'g');
  const re2 = new RegExp(`\\((\\d+) of ${total} keep the same conclusion\\)`, 'g');
  for (const f of ['methods.html', 'research/changelog-src.json', 'research/data/rejudge/README.md', 'research.html']) {
    const s = read(f);
    for (const m of [...s.matchAll(re), ...s.matchAll(re2)]) {
      assert.equal(Number(m[1]), same, `${f}: "${m[0]}" should say ${same} of ${total}`);
    }
  }
});

test('model and study sources do not use the retired drift framing', () => {
  const files = [
    ...fs.readdirSync(path.join(root, 'models/src')).filter((f) => f.endsWith('.json')).map((f) => `models/src/${f}`),
    ...fs.readdirSync(path.join(root, 'research/src')).filter((f) => f.endsWith('.json')).map((f) => `research/src/${f}`),
    'research.html',
    'methods.html',
  ];
  for (const f of files) {
    const s = read(f);
    assert.ok(!/rules fade/i.test(s), `${f}: says rules fade; the drift study found one model failing at turn 8`);
    assert.ok(!/Persona Half-Life rules/i.test(s), `${f}: points to "Persona Half-Life rules"`);
  }
});
