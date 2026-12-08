const test = require('node:test');
const assert = require('node:assert/strict');
const { versionAssets, minifyCss, ASSETS } = require('../tools/build-public');

test('published HTML references shared assets by content hash, in both path forms, and nothing else changes', () => {
  const hashes = Object.fromEntries(ASSETS.map(a => [a, 'abc123def0']));
  const html = '<link rel="stylesheet" href="styles.css" /><link rel="stylesheet" href="/styles.css" /><script src="/data.js"></script><script defer src="consent.js"></script><script src="/guide-prompts.js"></script><link href="/styles.css?v=20260526i" />' +
    '<a href="/research/data/september-2026-summary.csv">csv</a><a href="/tunings/mbti/INTJ.md">md</a><script src="/functions/other.js"></script>';
  const out = versionAssets(html, hashes);
  assert.match(out, /href="styles\.css\?v=abc123def0"/);
  assert.match(out, /href="\/styles\.css\?v=abc123def0"/);
  assert.match(out, /src="\/data\.js\?v=abc123def0"/);
  assert.match(out, /src="consent\.js\?v=abc123def0"/);
  assert.match(out, /href="\/research\/data\/september-2026-summary\.csv"/);
  assert.match(out, /src="\/functions\/other\.js"/);
  assert.match(out, /src="\/guide-prompts\.js\?v=abc123def0"/);
  assert.doesNotMatch(out, /20260526i/);
  assert.equal(versionAssets(out, hashes), out);
  assert.equal(versionAssets(html, {}), html);
});

test('minifyCss strips comments and whitespace safely without breaking calc(), pseudo-selectors, apostrophes in comments, or strings', () => {
  const input = '/* User\'s header */\n.a :hover {\n  width: calc(100% - 16px);\n  content: "a: b /* keep */;" ;\n}\n/* second comment */\n.b { color: red; }\n';
  const out = minifyCss(input);
  assert.equal(out, '.a :hover{width:calc(100% - 16px);content:"a: b /* keep */"}'.replace('/* keep */"', '/* keep */;"') + '.b{color:red}');
  assert.ok(out.includes('.a :hover{'));
  assert.ok(out.includes('calc(100% - 16px)'));
  assert.ok(out.includes('"a: b /* keep */;"'));
});
