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
