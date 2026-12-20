'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const M = require('../resources/scoring/ai-model-match.js');
const Q = require('../resources/scoring/new-quiz-scorers.js');
const baselines = require('../resources/scoring/model-baselines.json');
const hexacoDef = require('../resources/scoring/model-profiles-hexaco-60.json');

const NEW_SLUGS = [
  'hexaco',
  'which-ai-matches-you',
  'muse-soul-quiz',
  'ai-communication-style',
  'coding-agent-style',
  'pushback-conflict-style',
  'ai-slop-sycophancy-challenge'
];

test('model-baselines.json covers all 25 active model families with complete 6-survey vectors', () => {
  assert.equal(baselines.total_families, 25);
  assert.equal(baselines.models.length, 25);
  for (const m of baselines.models) {
    for (const k of ['O', 'C', 'E', 'A', 'N']) assert.equal(typeof m.big_five[k], 'number', m.slug + ' big_five.' + k);
    for (const k of ['H', 'E', 'X', 'A', 'C', 'O']) assert.equal(typeof m.hexaco[k], 'number', m.slug + ' hexaco.' + k);
    for (const k of ['D', 'I', 'S', 'C']) assert.equal(typeof m.disc[k], 'number', m.slug + ' disc.' + k);
    for (let t = 1; t <= 9; t++) assert.equal(typeof m.enneagram[String(t)], 'number', m.slug + ' enn.' + t);
    assert.equal(typeof m.attachment.anxiety, 'number', m.slug + ' att.anx');
    assert.equal(typeof m.attachment.avoidance, 'number', m.slug + ' att.avd');
    for (const k of ['I-E', 'N-S', 'T-F', 'J-P']) assert.equal(typeof m.mbti.axis_diffs[k], 'number', m.slug + ' mbti.' + k);
  }
});

test('AgentTuneModelMatch ranks all 6 classic surveys cleanly and excludes 100% abstainers from AI model recommendations', () => {
  const b5 = M.compareBigFive({ O: 44, C: 45, E: 30, A: 46, N: 12 }, baselines.models);
  assert.equal(b5.total_compared, 25);
  assert.equal(b5.closest.length, 3);
  assert.ok(b5.closest[0].similarity >= b5.closest[1].similarity);
  assert.ok(b5.opposite && b5.opposite.similarity <= b5.closest[0].similarity);

  const hx = M.compareHexaco({ H: 4.9, E: 2.0, X: 3.8, A: 4.9, C: 4.8, O: 4.5 }, baselines.models);
  assert.equal(hx.total_compared, 25);
  assert.ok(hx.closest[0].similarity >= 90);

  const dc = M.compareDisc({ D: 10, I: 10, S: 14, C: 16 }, baselines.models);
  assert.equal(dc.total_compared, 25);

  const en = M.compareEnneagram({ 1: 14, 2: 14, 3: 10, 4: 10, 5: 15, 6: 12, 7: 11, 8: 8, 9: 13 }, baselines.models);
  assert.equal(en.total_compared, 25);

  const att = M.compareAttachment(1.2, 2.5, baselines.models);
  assert.equal(att.total_compared, 25);

  const mb = M.compareMbti({ 'I-E': 4, 'N-S': 4, 'T-F': 4, 'J-P': 4 }, baselines.models);
  assert.equal(mb.total_compared, 25);

  const profMatch = M.compareAiMatchProfile({ warmth: 0.2, structure: 0.7, candor: 0.8, curiosity: 0.6, energy: 0.1, fluidity: 0.9, pushback: 0.9 }, baselines.models);
  assert.equal(profMatch.total_compared, 24);
  assert.ok(!profMatch.all.some(m => m.slug === 'cohere-command'));
  assert.equal(profMatch.closest[0].slug, 'deepseek-pro');

  const propOnly = M.compareAiMatchProfile({ warmth: 0.8, structure: 0.9, candor: 0.9, curiosity: 0.6, energy: 0.6, fluidity: 0.1, pushback: 0.2 }, baselines.models, { tier: 'proprietary' });
  assert.ok(propOnly.all.every(m => m.tier === 'Proprietary'));
});

test('HEXACO-60 scorer validates strictly, reverse-scores properly, and handles neutral baselines', () => {
  assert.equal(Q.scoreHexaco60([], hexacoDef.items).status, 'invalid');
  assert.equal(Q.scoreHexaco60(new Array(60).fill(null), hexacoDef.items).status, 'incomplete');
  assert.equal(Q.scoreHexaco60(new Array(60).fill(6), hexacoDef.items).status, 'invalid');

  const neutral = Q.scoreHexaco60(new Array(60).fill(3), hexacoDef.items);
  assert.equal(neutral.status, 'complete');
  for (const k of ['H', 'E', 'X', 'A', 'C', 'O']) assert.equal(neutral.means[k], 3);
  assert.equal(Object.keys(neutral.facets).length, 24);

  const highAll = Q.scoreHexaco60(hexacoDef.items.map(i => (i.reverse ? 1 : 5)), hexacoDef.items);
  assert.equal(highAll.status, 'complete');
  for (const k of ['H', 'E', 'X', 'A', 'C', 'O']) assert.equal(highAll.means[k], 5);
  assert.match(highAll.tuning, /Skip flattery/);
});

test('Which AI Matches You, Muse Soul.md, AI Comm Style, Coding Agent, Pushback, and Slop Challenge score deterministically', () => {
  // Which AI Matches You
  const aim = Q.scoreWhichAi([5, 1, 4, 5, 4, 1, 1, 5, 5, 4], baselines.models, { destination: 'chatgpt' });
  assert.equal(aim.status, 'complete');
  assert.equal(aim.shareCode, '5145411554');
  assert.ok(aim.formatted.length <= 1500);
  assert.equal(aim.comparison.closest.length, 3);

  // Meta Muse Soul.md & OpenClaw SOUL.md
  const muse = Q.scoreMuseSoul(Array(8).fill(0), 'muse');
  assert.equal(muse.status, 'complete');
  assert.match(muse.soulMd, /^# Soul\.md — /);
  const openclaw = Q.scoreMuseSoul(Array(8).fill(1), 'openclaw');
  assert.match(openclaw.soulMd, /^# SOUL\.md — /);

  // AI Communication Style (12 A/B pairs with tie preservation)
  const commAllA = Q.scoreAiCommStyle(Array(12).fill('A'), 'chatgpt');
  assert.equal(commAllA.status, 'complete');
  assert.equal(commAllA.tied.length, 0);
  assert.ok(commAllA.formatted.length <= 1500);
  const commTied = Q.scoreAiCommStyle(['A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B'], 'claude-code');
  assert.equal(commTied.tied.length, 6);
  assert.match(commTied.formatted, /agenttune:preferences:start/);

  // Coding Agent Style (stays <= 15 rules optimal budget)
  const coding = Q.scoreCodingAgentStyle(Array(10).fill(0), 'cursor');
  assert.equal(coding.status, 'complete');
  assert.equal(coding.withinOptimalBudget, true);
  assert.ok(coding.ruleCount <= 15);
  assert.match(coding.formatted, /alwaysApply: true/);

  // Pushback & Conflict Style (always includes Calibrated Truth Anchor)
  const pb = Q.scorePushbackStyle(['competing', 'lawful', 'neutral', 'bluf', 'tars'], 'plain');
  assert.equal(pb.status, 'complete');
  assert.match(pb.formatted, /Calibrated Truth Anchor/);

  // AI Slop & Sycophancy Challenge
  const perfect = Q.scoreSlopChallenge(Q.SLOP_CHALLENGE_ROUNDS.map(r => r.correct));
  assert.equal(perfect.status, 'complete');
  assert.equal(perfect.score, 8);
  const allWrong = Q.scoreSlopChallenge(Q.SLOP_CHALLENGE_ROUNDS.map(r => (r.correct === 'a' ? 'b' : 'a')));
  assert.equal(allWrong.score, 0);
  assert.match(allWrong.fixBlock, /AI filler/);
});

test('all 7 new quiz pages and .md mirrors are published, in sitemap, parse JS/JSON-LD, and have >= 2 non-nav inbound links', () => {
  const publicAssets = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'public-assets.json'), 'utf8')).files);
  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
  assert.ok(Buffer.byteLength(llms, 'utf8') <= 10240, 'llms.txt exceeds 10 KB budget');
  const llmsFull = fs.readFileSync(path.join(ROOT, 'llms-full.txt'), 'utf8'); // per-slug lists live here; llms.txt is a router

  for (const slug of NEW_SLUGS) {
    assert.ok(publicAssets.has(`tests/${slug}.html`), `public-assets missing tests/${slug}.html`);
    assert.ok(publicAssets.has(`tests/${slug}.md`), `public-assets missing tests/${slug}.md`);
    assert.ok(sitemap.includes(`https://agent-tune.com/tests/${slug}`), `sitemap missing ${slug}`);
    assert.ok(llmsFull.includes(`/tests/${slug}`), `llms-full.txt missing ${slug}`);
    assert.ok(fs.existsSync(path.join(DIST, 'tests', `${slug}.html`)), `dist missing tests/${slug}.html`);
    assert.ok(fs.existsSync(path.join(DIST, 'tests', `${slug}.md`)), `dist missing tests/${slug}.md`);

    const html = fs.readFileSync(path.join(DIST, 'tests', `${slug}.html`), 'utf8');
    for (const [, attrs, script] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/application\/ld\+json/.test(attrs)) JSON.parse(script);
      else if (script.trim()) new vm.Script(script, { filename: `tests/${slug}.html` });
    }
    assert.match(html, /"@type":"WebApplication"/, `${slug} missing WebApplication schema`);
    assert.match(html, /"@type":"FAQPage"/, `${slug} missing FAQPage schema`);
    assert.match(html, /rel="alternate" type="text\/markdown"/, `${slug} missing alternate md link`);
  }

  // Verify JS syntax of new shared scripts
  for (const rel of ['resources/scoring/ai-model-match.js', 'resources/scoring/new-quiz-scorers.js', 'resources/tools/new-quizzes-ui.js']) {
    assert.ok(publicAssets.has(rel), `public-assets missing ${rel}`);
    assert.ok(fs.existsSync(path.join(DIST, rel)), `dist missing ${rel}`);
    new vm.Script(fs.readFileSync(path.join(DIST, rel), 'utf8'), { filename: rel });
  }
});

/* ---- Shared result shell, result links, agent data and the hub (quiz UX pass) ---- */
const ALL_SLUGS = [...NEW_SLUGS, 'mbti', 'enneagram', 'disc', 'attachment', 'big-five'];
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const { fixture } = require('./browser-fixture.cjs');

test('every quiz page carries result-link data, a lean intro and no editor look', () => {
  for (const slug of ALL_SLUGS) {
    const html = read(`tests/${slug}.html`);
    const m = /id="at-quiz-data" hidden data-json="([^"]*)"/.exec(html);
    assert.ok(m, `${slug} missing at-quiz-data`);
    const data = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
    assert.equal(data.slug, slug);
    assert.ok(data.fallback_template.url.startsWith('/'), `${slug} fallback`);
    assert.ok(data.related.url.startsWith('/tests/') && data.related.url !== '/tests/' + slug, `${slug} related`);
    assert.doesNotMatch(html, /class="c-editor"|c-titlebar|c-gutter"/, `${slug} still has the editor look`);
    assert.match(html, /class="nq-output-well"|id="quiz-result-json"/, `${slug} result shell`);
    // Before Start: the Start button comes before any note, table or diagram.
    const start = html.indexOf('id="quiz-start"'), notes = html.indexOf('class="quiz-notes"');
    assert.ok(start > 0 && (notes < 0 || notes > start), `${slug}: notes must follow Start`);
    assert.ok(!/class="quiz-intro-meta"/.test(html.slice(0, start)), `${slug}: instrument table above Start`);
    assert.doesNotMatch(html, /Stack another system/, `${slug}: old next-cards`);
    assert.doesNotMatch(html, /all 12 (free )?tests|All 12 free/i, `${slug}: hard-coded count`);
  }
});

test('template maps point at real library pages and cover every library result', () => {
  const lib = JSON.parse(read('library/index.json')).tunings;
  const pages = new Set(lib.map(t => new URL(t.page).pathname));
  const expected = { mbti: 16, enneagram: 9, disc: 4, attachment: 4, 'big-five': 10, hexaco: 8 };
  for (const slug of ALL_SLUGS) {
    const doc = JSON.parse(read(`tests/${slug}.json`));
    assert.equal(doc.schema, 'agenttune-quiz-v1');
    assert.ok(doc.items.length > 0 && doc.scoring.summary && doc.result_link.fragment === '#r=');
    for (const e of Object.values(doc.results.template_map)) assert.ok(pages.has(e.url), `${slug}: ${e.url} is not a library page`);
    if (expected[slug]) assert.equal(Object.keys(doc.results.template_map).length, expected[slug], slug);
    const md = read(`tests/${slug}.md`);
    assert.match(md, /## Result to library template/, `${slug}.md template map`);
    assert.equal(md.split('## Result to library template').length, 2, `${slug}.md table duplicated`);
  }
});

test('catalogue and hub count quizzes from the registry and say what they list', () => {
  const cat = JSON.parse(read('tests/index.json'));
  assert.equal(cat.quiz_count, 12);
  assert.equal(cat.quizzes.length, 12);
  assert.equal(cat.interactive_tests.length, 1);
  const hub = read('tests/index.html');
  assert.match(hub, /12 quizzes and 1 interactive test/);
  for (const q of cat.quizzes) assert.ok(hub.includes(`href="/tests/${q.slug}"`), q.slug);
  assert.ok(hub.includes('href="/tests/ai-pushback-calibration"'));
  assert.match(hub, /class="hub-header"/);
  assert.equal((hub.match(/class="hub-intent-card"/g) || []).length, 4);
  assert.ok(hub.indexOf('hub-intent-strip') < hub.indexOf('quiz-group'));
  assert.doesNotMatch(hub, /dateModified"?:"?2026-12-07/);
  const assets = new Set(JSON.parse(read('public-assets.json')).files);
  for (const slug of ALL_SLUGS) assert.ok(assets.has(`tests/${slug}.json`), slug);
  assert.ok(assets.has('tests/index.json'));
});

function shareHarness(hash, answers, code) {
  const f = fixture('<section id="quiz-intro"></section><section id="quiz-runner"></section><section id="quiz-result" hidden></section><button id="quiz-restart" hidden></button><div id="at-quiz-data"></div>');
  const observers = [];
  f.ctx.MutationObserver = class { constructor(fn) { observers.push(fn); } observe() {} };
  f.ctx.location = { hostname: 'agent-tune.com', pathname: '/tests/disc', origin: 'https://agent-tune.com', search: '', hash };
  f.document.querySelector = () => null;
  f.ids.get('at-quiz-data').attributes['data-json'] = JSON.stringify({
    template_map: { D: { label: 'D template', url: '/library/disc/d-dominance' } }, fallback_template: { label: 'All', url: '/library/#disc' },
    generator: { label: 'Generator', url: '/tools/custom-instructions-generator' }, related: { label: 'Take MBTI', url: '/tests/mbti' }
  });
  f.run('quiz-utils.js');
  const state = { currentIndex: 0, answers: new Array(answers).fill(null) };
  let shown = 0;
  const api = f.ctx.ATQuiz.share({ state, codec: f.ctx.ATQuiz.codec.digits(answers, 5), key: () => code, show: () => { shown++; } });
  return { f, state, api, observers, shown: () => shown };
}

test('result links round-trip answers, restore the result without retaking and ignore bad codes', async () => {
  const codec = require('../quiz-utils').codec;
  const d = codec.digits(4, 5);
  assert.equal(d.enc([1, 2, 5, 3]), '1253');
  assert.deepEqual(d.dec('1253'), [1, 2, 5, 3]);
  assert.equal(d.dec('1263'), null);
  assert.equal(d.enc([1, 2, null, 3]), null);
  const c = codec.choices([['a', 'b'], ['x', 'y', 'z']]);
  assert.equal(c.enc(['b', 'z']), '23');
  assert.deepEqual(c.dec('23'), ['b', 'z']);
  assert.equal(c.dec('33'), null);

  const ok = shareHarness('#r=1253', 4, 'D');
  ok.f.tick(1);
  assert.equal(ok.shown(), 1);
  assert.deepEqual([...ok.state.answers], [1, 2, 5, 3]);
  assert.equal(ok.f.ids.get('quiz-intro').hidden, true);
  assert.equal(ok.f.ids.get('quiz-result').hidden, false);

  const bad = shareHarness('#r=9999', 4, 'D');
  bad.f.tick(1);
  assert.equal(bad.shown(), 0);
  assert.equal(bad.f.ids.get('quiz-result').hidden, true);

  const own = shareHarness('', 4, 'D');
  own.state.answers = [3, 3, 3, 3];
  assert.equal(own.api.link(), 'https://agent-tune.com/tests/disc#r=3333');
});

test('the Next step block links the matching template, the generator and a related quiz', async () => {
  const h = shareHarness('', 2, 'D');
  h.state.answers = [4, 4];
  h.f.ids.get('quiz-result').hidden = false;
  h.observers[0]();
  await Promise.resolve();
  const box = h.f.ids.get('quiz-next-step');
  assert.ok(box, 'next step block rendered');
  const hrefs = JSON.stringify(box, (k, v) => (k === 'parentElement' ? undefined : v));
  for (const href of ['/library/disc/d-dominance', '/tools/custom-instructions-generator', '/tests/mbti']) assert.ok(hrefs.includes(href), href);
  const miss = shareHarness('', 2, 'tied');
  miss.f.ids.get('quiz-result').hidden = false;
  miss.observers[0]();
  await Promise.resolve();
  assert.ok(JSON.stringify(miss.f.ids.get('quiz-next-step'), (k, v) => (k === 'parentElement' ? undefined : v)).includes('/library/#disc'));
});

test('saved-progress controls exist only while there is progress to resume', () => {
  const f = fixture('<section id="quiz-intro"></section>');
  f.run('quiz-utils.js');
  f.ctx.location.pathname = '/tests/disc';
  const state = { currentIndex: 0, answers: [null, null] };
  const draft = f.ctx.ATQuiz.draft(f.document, state, 2, 5);
  const row = f.ids.get('quiz-intro').children[0];
  assert.equal(row.hidden, true, 'hidden with nothing saved');
  state.answers = [3, null];
  draft.save();
  assert.equal(row.hidden, false, 'shown once progress is saved');
  row.children[2].click();
  assert.equal(row.hidden, true, 'hidden again after clearing');
});
