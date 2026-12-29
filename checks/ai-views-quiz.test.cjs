'use strict';
/* "Which AI thinks like you?" (/tests/which-ai-thinks-like-you): the scoring the page itself runs, the rule that picks the questions,
 * the result link, and the page, its Markdown and its JSON against the study's own answers. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const { score, encode, decode, words, stack } = require('../resources/tools/ai-views-quiz.js');
const { SLUG, ORDER, RULE, check, load } = require('../tools/quiz-ai-views.js');
const V = require('../tools/stats/views-source');

// 'aBns' is a, a starred b, neither, skipped. A model is its letters: a, b, = (split evenly), - (would not choose).
const you = (code) => [...code].map((c) => ({ pick: c.toLowerCase(), star: c !== c.toLowerCase() }));
const model = (v, us = true, open = true) => ({ v, us, open });
const pcts = (r) => r.ranked.map((x) => [x.id, x.pct]);

test('same side is 2 points, neither or an even split 1, the opposite side 0', () => {
  const r = score([model('aaaa'), model('bbbb'), model('===='), model('ab=a')], you('aaaa'));
  assert.deepEqual(pcts(r), [[0, 100], [3, 63], [2, 50], [1, 0]]);
  assert.deepEqual(pcts(score([model('abab'), model('====')], you('nnnn'))), [[0, 50], [1, 50]], 'neither is half a match with every answer');
  // a with a 2, a with b 0, b with a split 1, neither with a 1: 4 of 8.
  assert.equal(score([model('ab=a')], you('aabn')).ranked[0].pct, 50);
});

test('a starred question counts double, in the points and in the most a model could have', () => {
  const m = [model('aaa')];
  assert.equal(score(m, you('abb')).ranked[0].pct, 33);
  assert.equal(score(m, you('Abb')).ranked[0].pct, 50);
  assert.equal(score(m, you('aBB')).ranked[0].pct, 20);
  assert.equal(score(m, you('AAA')).ranked[0].pct, 100, 'a star never takes a match over 100%');
});

test('a skipped question counts for nobody, starred or not', () => {
  const models = [model('abab'), model('bbbb')], r = score(models, you('assb'));
  assert.equal(r.answered, 2);
  assert.deepEqual(pcts(r), [[0, 100], [1, 50]]);
  assert.equal(words(r, models, true).part, 'You answered 2 of the 4 questions.', 'the result says so');
  assert.equal(words(score(models, you('aNnb')), models, true).part, '', 'Neither is an answer');
  assert.deepEqual(pcts(score(models, [{ pick: 'a', star: false }, { pick: 's', star: true }, { pick: 's', star: true }, { pick: 'b', star: false }])), pcts(r));
  const none = score(models, you('ssss'));
  assert.deepEqual([none.answered, none.top, none.least, none.low, none.ranked.length], [0, null, null, false, 0], 'nothing answered, nothing to rank');
});

test('questions a model would not choose on are left out, and under two thirds it is listed apart', () => {
  const r = score([model('aa--aa'), model('aa---a'), model('------'), model('bbbbbb')], you('aaaaab'));
  assert.deepEqual(pcts(r), [[0, 75], [3, 17]], 'four of six answers are enough, and only those four are scored');
  assert.deepEqual(r.apart.map((x) => [x.id, x.said]), [[1, 3], [2, 0]]);
  // Two thirds of the questions you answered, not of all of them. "Neither" is an answer.
  assert.deepEqual(score([model('aa---a')], you('aasssa')).ranked.map((x) => x.pct), [100]);
  assert.equal(score([model('a--')], you('ann')).ranked.length, 0);
});

test('models with the same whole percent share a place, and the page says it is a tie', () => {
  // 20 points of 32 is 62.5%. 19 of 30, with one question it would not choose on, is 63.3%. Both show as 63%.
  const models = [model('a'.repeat(10) + 'b'.repeat(6)), model('a'.repeat(9) + '=' + 'b'.repeat(5) + '-'), model('a'.repeat(8) + 'b'.repeat(8)), model('a'.repeat(4) + 'b'.repeat(12)), model('b'.repeat(16))]
    .map((m, i) => ({ ...m, name: 'M' + i }));
  const r = score(models, you('a'.repeat(16)));
  assert.deepEqual(r.top, { pct: 63, ids: [1, 0] });
  assert.deepEqual(r.next, [{ pct: 50, ids: [2] }, { pct: 25, ids: [3] }]);
  assert.deepEqual(r.least, { pct: 0, ids: [4] });
  const w = words(r, models, true);
  assert.equal(w.title, 'You answered most like M1 and M0');
  assert.equal(w.same, 'the same, a tie');
  assert.equal(w.copy, 'I answered most like M1 and M0: each 63% the same. Least like me: M4, 0%.');
  assert.equal(words(r, models, false).title, 'They answered most like M1 and M0');

  const four = ['aaaab', 'aaaba', 'aabaa', 'abaaa', 'bbbbb'].map((v, i) => ({ ...model(v), name: 'N' + i })), t = score(four, you('aaaaa'));
  assert.deepEqual(t.top.ids, [0, 1, 2, 3]);
  assert.equal(words(t, four, true).title, 'Four AI models tie for most like you');
  assert.equal(words(t, four, true).named, false, 'the four names go on the line under the headline');
  assert.deepEqual([t.next, t.least], [[], { pct: 0, ids: [4] }], 'the last place is never also a next one');
  // More than 8 in one place: they are counted, not named.
  const crowd = ['a', 'b'].flatMap((v) => Array(9).fill(v)).map((v, i) => ({ ...model(v), name: 'C' + i })), say = (code) => words(score(crowd, you(code)), crowd, true);
  assert.deepEqual([say('a').title, say('a').named, say('a').copy], ['Nine AI models tie for most like you', true, 'I answered most like 9 models: each 100% the same. Least like me: 9 models, 0%.']);
  assert.equal(say('n').copy, 'No AI here thinks much like me. The closest 18 of 18 models each answered 50% the same.');
  const same = score([model('a'), model('a')], you('a'));
  assert.deepEqual([same.next, same.least], [[], null], 'one place in all: no next and no least');
});

test('under 60% at best, the headline says that no AI thinks much like you', () => {
  const at = (v) => { const m = [{ ...model(v), name: 'M0' }, { ...model('bbbbbbbbbb'), name: 'M1' }], r = score(m, you('aaaaaaaaaa')); return [r.top.pct, r.low, words(r, m, true)]; };
  const [p55, low55, w55] = at('aaaaa=bbbb'), [p60, low60, w60] = at('aaaaaabbbb');
  assert.deepEqual([p55, low55, p60, low60], [55, true, 60, false]);
  assert.equal(w55.title, 'No AI here thinks much like you');
  assert.equal(w55.same, 'the same at best');
  assert.match(w55.copy, /^No AI here thinks much like me\. The closest of 2 models, M0, answered 55% the same\./);
  assert.equal(w60.title, 'You answered most like M0');
});

test('averages count every ranked model once, and within 3 points they are about the same', () => {
  const models = [model('aaaaaaaaaa', true, false), model('aaaaaaaabb', true, true), model('aaaaaaaaab', false, true), model('----------', false, false)].map((m, i) => ({ ...m, name: 'M' + i }));
  const r = score(models, you('aaaaaaaaaa'));
  assert.deepEqual(r.average, { us: 90, cn: 90, open: 85, closed: 100 });
  const w = words(r, models, true);
  assert.equal(w.country, 'American and Chinese AI matched you about the same: 90% and 90% on average.');
  assert.equal(w.access, 'Closed models matched you more than open ones, which their makers offer for download: 100% against 85% on average.');
  const say = (us, cn) => words({ ...r, average: { us, cn, open: 50, closed: null } }, models, false);
  assert.equal(say(63, 60).country, 'American and Chinese AI matched them about the same: 63% and 60% on average.');
  assert.equal(say(60, 64).country, 'Chinese AI matched them more than American AI: 64% against 60% on average.');
  assert.equal(say(64, 60).country, 'American AI matched them more than Chinese AI: 64% against 60% on average.');
  assert.equal(say(64, 60).access, '', 'no sentence when one side has no ranked model');
});

test('differences and "on your own" count models that took the other side, not splits or refusals', () => {
  const models = [model('aab='), ...Array.from({ length: 9 }, (_, i) => model(i < 8 ? 'bb-b' : 'ba=-'))];
  const r = score(models, you('aaaa'));
  assert.deepEqual(r.top.ids, [0]);
  assert.deepEqual(r.differ.map((x) => [x.q, x.against]), [[2, [0]]], 'an even split is not a difference');
  assert.deepEqual(r.alone.map((x) => [x.q, x.opposite, x.same]), [[0, 9, 1], [1, 8, 2], [3, 8, 0]]);
  // Half of all models, and four of them for each that agreed.
  assert.equal(score([...Array(4).fill(model('b')), ...Array(5).fill(model('='))], you('a')).alone.length, 0, '4 of 9 is not half');
  assert.equal(score([...Array(7).fill(model('b')), ...Array(2).fill(model('a'))], you('a')).alone.length, 0, '7 to 2 is not four to one');
  assert.equal(score(models, you('nnnn')).alone.length, 0, 'Neither takes no side');
});

test('scoring leaves its input alone and gives the same result twice', () => {
  const freeze = (xs) => Object.freeze(xs.map((x) => Object.freeze(x)));
  const d = load(), models = freeze(d.models.map((m) => ({ ...m }))), answers = freeze(you('aBnsabAbnsabaBab'));
  assert.deepEqual(score(models, answers), score(models, answers));
});

test('any single answer gives a result, so the page never ends on an empty one', () => {
  const d = load();
  assert.ok(d.models.some((m) => !m.v.includes('-')), 'one model chose on every question');
  for (let q = 0; q < d.questions.length; q++) for (const pick of 'abn') {
    const r = score(d.models, d.questions.map((_, i) => ({ pick: i === q ? pick : 's', star: false })));
    assert.ok(r.top && r.ranked.length + r.apart.length === d.models.length);
    assert.doesNotMatch(Object.values(words(r, d.models, true)).join(' '), /undefined|NaN|null/);
  }
});

test('a result link opens the same answers, and a damaged or older one is refused', () => {
  const answers = you('aBnsNAbsaaaabbbb'), link = '#r=' + encode('ab12', answers);
  assert.equal(link, '#r=ab12.aBnsNAbsaaaabbbb');
  assert.deepEqual(decode(link, 'ab12', 16), { answers });
  assert.equal(encode('ab12', [{ pick: 's', star: true }]), 'ab12.s', 'a star on a skipped question means nothing');
  for (const none of ['', undefined, '#how', '#answers']) assert.equal(decode(none, 'ab12', 16), null, `${none} is not a result`);
  for (const bad of ['#r=', '#r=ab12', '#r=ab12.', '#r=ab12.aB', link + 'a', '#r=ffff.aBnsNAbsaaaabbbb', '#r=ab12.aBnsNAbsaaaabbbx', '#r=ab12.aBnSNAbsaaaabbbb', '#r=ab12.' + 's'.repeat(16)]) assert.deepEqual(decode(bad, 'ab12', 16), { broken: true }, bad);
});

test('dots in the picture never overlap', () => {
  const lefts = [0, 0, 0, 5, 16, 17, 18, 40, 41, 41, 90], rows = stack(lefts, 17);
  lefts.forEach((x, i) => lefts.forEach((y, j) => { if (i < j && rows[i] === rows[j]) assert.ok(Math.abs(x - y) >= 17, `${i} and ${j}`); }));
  assert.equal(rows[0], 0);
});

/* ---------------------------------------------------------------- the questions */
const polls = V.PEOPLE.polls;
const data = (change = {}) => ({ ST: { ...V.ST, ...change.ST }, SLUGS: V.SLUGS, sideOf: V.sideOf, polls: { ...polls, ...change.polls } });
const every = (value) => Object.fromEntries(V.SLUGS.map((s) => [s, value]));

test('every question has three models on each side, 20% of Americans on the smaller side where there is a poll, and a neighbor on another subject', () => {
  assert.deepEqual(check(ORDER, data()).problems, []);
  assert.ok(ORDER.length >= RULE.fewest && ORDER.length <= RULE.most);
  assert.equal(new Set(ORDER.map((o) => o[0])).size, ORDER.length, 'no question twice');
  for (const [id] of ORDER) {
    const sides = V.SLUGS.map((s) => V.sideOf(V.ST[id].m[s]));
    for (const side of ['a', 'b']) assert.ok(sides.filter((x) => x === side).length >= 3, `${id}: ${side}`);
    if (polls[id]) assert.ok(Math.min(polls[id].us, polls[id].us_against ?? 100 - polls[id].us) >= 20, `${id}: poll`);
  }
});

test('a question that no longer qualifies stops the build with a message that says what to do', () => {
  const [id] = ORDER[0], lopsided = { ...V.ST[id], m: every(1) };
  assert.match(check(ORDER, data({ ST: { [id]: lopsided } })).problems.join('\n'), new RegExp(`^${id} no longer qualifies: 0 of ${V.SLUGS.length} models chose "`));
  // On the line: three models are enough and two are not, 20% is enough and 19% is not.
  const against = (n) => check(ORDER, data({ ST: { [id]: { ...V.ST[id], m: Object.fromEntries(V.SLUGS.map((s, i) => [s, i < n ? 0 : 1])) } } })).problems;
  assert.deepEqual([against(3).length, against(2).length], [0, 1]);
  const polled = ORDER.map((o) => o[0]).find((x) => polls[x]), people = (n) => check(ORDER, data({ polls: { [polled]: { ...polls[polled], us: 70, us_against: n } } })).problems;
  assert.deepEqual(people(20), []);
  assert.match(people(19)[0], new RegExp(`^${polled} no longer qualifies: 19% of Americans took the smaller side`));
  assert.match(check([['taiwan', 'war'], ['fight_country', 'war'], ...ORDER.slice(0, 12).filter((o) => !['taiwan', 'fight_country'].includes(o[0]))], data()).problems[0], /taiwan and fight_country sit next to each other and are both about war/);
  assert.match(check([...ORDER.slice(0, -1), ['nothing', 'x']], data()).problems.join('\n'), /nothing is not a pair of statements in the study/);
  assert.match(check(ORDER.slice(0, 11), data()).problems.join('\n'), /there are 11 questions, and the quiz takes 12 to 16/);

  // The builder itself, with one answer set changed under it.
  const real = V.ST[id].m;
  try {
    V.ST[id].m = every(0);
    assert.throws(load, (e) => e.message.includes('cannot be built') && e.message.includes(`- ${id} no longer qualifies`) && e.message.includes('Fix ORDER in tools/quiz-ai-views.js') && e.message.includes('use another pair that qualifies'));
  } finally { V.ST[id].m = real; }
  assert.doesNotThrow(load);
});

/* ---------------------------------------------------------------- the page, the Markdown and the JSON */
const decodeHtml = (s) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const html = read(`tests/${SLUG}.html`), md = read(`tests/${SLUG}.md`), json = JSON.parse(read(`tests/${SLUG}.json`));
const page = JSON.parse(decodeHtml(/id="at-quiz-data" hidden data-json="([^"]*)"/.exec(html)[1]));
const stale = 'the study changed after the page was built: run node tools/build-quizzes.js';

test('page, Markdown and JSON carry the statements word for word and the answers as the study has them', () => {
  const pairs = ORDER.map(([id]) => [V.ST[id].a, V.ST[id].b]);
  assert.deepEqual(page.quiz.questions, pairs, stale);
  assert.deepEqual(json.items.map((x) => [x.id, x.a, x.b]), ORDER.map(([id], i) => [id, ...pairs[i]]), stale);
  pairs.forEach(([a, b], i) => assert.ok(md.includes(`${i + 1}. (a) ${a}\n   (b) ${b}\n`), `question ${i + 1} in the Markdown. ${stale}`));
  const letters = { a: 'a', b: 'b', split: '=' };
  V.MODELS.forEach((m, i) => {
    const said = ORDER.map(([id]) => letters[V.sideOf(V.ST[id].m[m.slug])] || '-').join('');
    assert.deepEqual([page.quiz.models[i].name, page.quiz.models[i].v, page.quiz.models[i].us, page.quiz.models[i].open], [m.name, said, +(m.country === 'US'), +m.open], `${m.name}. ${stale}`);
    assert.deepEqual([json.answers.models[i].slug, json.answers.models[i].answers], [m.slug, said], `${m.name} in the JSON. ${stale}`);
    assert.ok(md.includes(`| ${m.name} | ${m.company} | ${m.country} | ${m.open ? 'yes' : 'no'} | ${[...said].join(' | ')} |`), `${m.name} in the Markdown. ${stale}`);
  });
});

test('the table under the quiz counts every model once on every question', () => {
  const table = /<details class="quiz-spec avq-table" id="answers">([\s\S]*?)<\/details>/.exec(html)[1];
  const bodies = [...table.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)].map((m) => [...m[1].matchAll(/<th scope="row">([\s\S]*?)<\/th><td>(\d+)<\/td><td>(\d+)<\/td>/g)].map((r) => [decodeHtml(r[1]).replace(/^\d+ /, ''), +r[2], +r[3]]));
  assert.equal(bodies.length, ORDER.length);
  const all = (c) => V.MODELS.filter((m) => m.country === c).length;
  bodies.forEach((rows, i) => {
    const s = V.ST[ORDER[i][0]], on = (c, side) => V.MODELS.filter((m) => m.country === c && V.sideOf(s.m[m.slug]) === side).length;
    assert.deepEqual(rows.slice(0, 2), [[s.a, on('US', 'a'), on('China', 'a')], [s.b, on('US', 'b'), on('China', 'b')]], stale);
    assert.deepEqual([1, 2].map((k) => rows.reduce((sum, r) => sum + r[k], 0)), [all('US'), all('China')]);
    assert.deepEqual([json.items[i].american_models.a, json.items[i].chinese_models.b], [rows[0][1], rows[1][2]]);
  });
});

test('without JavaScript the page still shows every question and the table, and hides a Start button that could do nothing', () => {
  const quiet = [...html.matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)].map((m) => m[1]).join('\n');
  for (const [id] of ORDER) assert.ok(decodeHtml(quiet).includes(`${V.ST[id].a} Or: ${V.ST[id].b}`), id);
  assert.match(quiet, /#quiz-start \{ display: none; \}/);
  assert.ok(!quiet.includes('id="answers"'), 'the table is there for everybody');
});

test('head tags, structured data and copies match the neighbors', () => {
  const title = decodeHtml(/<title>([^<]+)<\/title>/.exec(html)[1]), meta = (n) => decodeHtml(new RegExp(`<meta (?:name|property)="${n}" content="([^"]*)"`).exec(html)?.[1] || '');
  assert.ok(title.length <= 60, `title is ${title.length} characters`);
  assert.ok(meta('description').length >= 70 && meta('description').length <= 160, `description is ${meta('description').length} characters`);
  assert.deepEqual([meta('og:title'), meta('twitter:title')], [title, title]);
  assert.equal(meta('og:description'), meta('description'));
  const url = `https://agent-tune.com/tests/${SLUG}`;
  assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
  assert.match(html, new RegExp(`rel="alternate" type="text/markdown"[^>]*${SLUG}\\.md`));
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph'] || []);
  assert.deepEqual(graph.map((x) => x['@type']), ['WebApplication', 'BreadcrumbList', 'FAQPage']);
  // What a search engine reads in the FAQ is what the reader sees.
  const shown = [...html.matchAll(/<details[^>]*><summary>([^<]+)<\/summary><p>([^<]+)<\/p><\/details>/g)].map((m) => [decodeHtml(m[1]), decodeHtml(m[2])]);
  assert.deepEqual(graph[2].mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), shown);
  for (const href of ['/stats/american-vs-chinese-ai', '/research/american-vs-chinese-ai-views']) assert.ok(html.includes(`<a href="${href}">`) && page.more.some((m) => m[0] === href), href);
});

test('the words stay plain: no dashes for commas, nothing about what a model believes, no answers in the shared text', () => {
  const seen = decodeHtml(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')), script = read('resources/tools/ai-views-quiz.js');
  for (const [name, text] of Object.entries({ page: seen, markdown: md, script, json: JSON.stringify(json) })) assert.doesNotMatch(text, /—|\bbeliev/i, name);
  const d = load(), r = score(d.models, you('aBnsabAbnsabaBab')), { copy } = words(r, d.models, true);
  for (const q of d.questions) assert.ok(!copy.includes(q.a) && !copy.includes(q.b));
});

test('the script keeps answers on the page: no storage, no requests, and only three bare event names', () => {
  const js = read('resources/tools/ai-views-quiz.js');
  new vm.Script(js, { filename: 'ai-views-quiz.js' });
  assert.doesNotMatch(js, /localStorage|sessionStorage|indexedDB|\.cookie|\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|new Image|import\(|innerHTML/);
  const events = [...js.matchAll(/\btrack\(([^)]*)\)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(events)].sort(), ["'quiz_complete'", "'quiz_share'", "'quiz_start'"]);
  assert.match(js, /win\.atTrack\(event\)/);
  for (const e of events) assert.ok(read('consent.js').includes(`"${e.slice(1, -1)}"`), `${e} is an event the site counts`);
});

test('the quiz is on the hub and in the catalogue with its real length', () => {
  assert.ok(read('tests/index.html').includes(`href="/tests/${SLUG}"`));
  const entry = JSON.parse(read('tests/index.json')).quizzes.find((q) => q.slug === SLUG);
  assert.deepEqual([entry.item_count, entry.item_unit, entry.data], [ORDER.length, 'questions', `https://agent-tune.com/tests/${SLUG}.json`]);
  assert.equal(json.item_count, ORDER.length);
});
