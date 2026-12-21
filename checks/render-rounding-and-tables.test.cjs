'use strict';
// One rounding rule on every surface, the studies table and its second-jury figures, the weak-agreement caveat,
// the manifest, the status value and table captions. Reads built output, so run after `npm run build:content`.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const EV = require('../tools/evidence-render.js');
const ix = require('../tools/build-research-index.js');
const { nameTables } = require('../tools/build-research-articles.js');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const json = (rel) => JSON.parse(read(rel));
const BUDGET = 'ai-instruction-budget-cliff-lost-in-the-middle';
const DRIFT = 'ai-persona-half-life-context-drift';
const TUNING = 'does-personality-tuning-change-ai-answers';
const POLITICS = 'ai-models-political-economic-views';
const rowOf = (html, slug) => html.slice(html.indexOf('<tbody>')).split('<tr ').slice(1).find((x) => x.includes(`href="/research/${slug}"`));

test('exact decimal ties round half to even, decided on the digits and not on float noise', () => {
  const f = EV.fixedHalfEven;
  assert.equal(f(6.25, 1), '6.2');
  assert.equal(f(81.25, 1), '81.2');
  assert.equal(f(1.125, 2), '1.12');
  assert.equal(f(-45.65, 1), '-45.6');
  assert.equal(f(4.975, 2), '4.98');
  assert.equal(f(0.225, 2), '0.22');
  assert.equal(f(2.275, 2), '2.28');
  assert.equal(f(-0.456522, 3), '-0.457');
  assert.equal(f(-0.0004, 2), '0.00', 'a result of zero has no sign');
  // 0.0565 * 100 is 5.6499999999999995 in a double, but the stored digits are a tie: 5.65 -> 5.6.
  assert.equal(EV.pctFixed(0.0565, 1), '5.6');
  assert.equal(EV.pctFixed(13 / 16, 1), '81.2');
  assert.equal(EV.pctFixed(2 / 32, 1), '6.2');
  assert.equal(EV.pctFixed(0.5, 0), '50');
  // The python writer of the second-jury notes applies the same rule.
  const py = spawnSync('python3', ['-c', 'import sys; sys.path.insert(0, "tools"); sys.path.insert(0, "tools/research-runs"); import importlib.util as u; s = u.spec_from_file_location("rj", "tools/research-runs/rejudge.py"); m = u.module_from_spec(s); s.loader.exec_module(m); print(m.fx(0.8125, 1, 2), m.fx(1.125, 2), m.fx(-0.4565, 1, 2), m.fx(0.225, 2, sign=True), m.fx(-0.0001, 3, sign=True))'], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(py.stdout.trim(), '81.2 1.12 -45.6 +0.22 0.000', py.stderr);
});

test('values and intervals go out at full precision, so no 4-decimal bound is rounded twice', () => {
  // Read through the loader (the build output folder is rebuilt by other tests while this one runs).
  const built = EV.loadEvidence(BUDGET).headlines.find((h) => h.id === 'all3-75-minus-5');
  assert.equal(built.ci95[1], 0.019483, 'exact Newcombe bound for 38/48 against 44/48');
  assert.equal(json('research/data/studies.json').studies.find((s) => s.id === BUDGET).headlines.find((h) => h.id === 'all3-75-minus-5').ci95[1], 0.019483);
  assert.equal(EV.pctFixed(built.ci95[1], 1), '1.9');
  // The source file keeps its 4 decimals; the renderer recomputes from the stored counts and ignores a number that does not fit them.
  const src = json(`research/evidence/${BUDGET}.json`).headlines.find((h) => h.id === 'all3-75-minus-5');
  assert.equal(src.ci95[1], 0.0195);
  assert.deepEqual(EV.exactHeadline({ ...src, a: undefined, b: undefined }).ci95, [-0.2684, 0.0195]);
  assert.equal(EV.exactHeadline({ ...src, a: { k: 10, n: 48 } }).ci95[1], 0.0195, 'a stale count changes nothing');
  assert.equal(EV.headlineText({ metric: 'difference', value: -0.125, ci95: [-0.268422, 0.019483] }), '-12.5 points · 95% CI -26.8 to +1.9 points');
  // Every channel agrees: table, studies.md, findings.md and the data file.
  // findings.md prints the MCP's headline text, which says pts.
  for (const rel of ['research/studies.html', 'research/studies.md', 'research/findings.md']) assert.match(read(rel), /95% CI -26\.8 to \+1\.9 (points|pts)\b/, rel);
});

test('the studies table: headline has no sort key, and re-graded studies show the second jury', () => {
  const html = read('research/studies.html');
  assert.match(html, /<th scope="col" data-nosort="1">Headline number and 95% CI<\/th>/);
  for (const r of ix.loadStudies(ROOT)) {
    const tr = rowOf(html, r.slug);
    const cells = [...tr.matchAll(/<(?:td|th)\b([^>]*)>/g)].map((m) => m[1]);
    assert.ok(!/data-sort/.test(cells[3]), `${r.slug} headline cell has no sort key`);
    const sj = json(`research/data/studies.json`).studies.find((s) => s.id === r.slug).judge.rejudge;
    if (sj) assert.match(tr, new RegExp(`Second jury: ${sj.headline_check.filter((h) => h.same_conclusion).length} of ${sj.headline_check.length} checks hold`), r.slug);
    else assert.doesNotMatch(tr, /Second jury:/, r.slug);
  }
  const tuning = rowOf(html, TUNING);
  assert.match(tuning, /\+16\.7 points/);
  assert.match(tuning, /Second jury: \+11\.7 points, same conclusion/);
  const built = json('research/data/studies.json').studies.find((s) => s.id === TUNING).headlines.find((h) => h.primary);
  assert.equal(built.second_jury.check_id, 'deepseek-plain-vs-default');
  assert.ok(built.second_jury.jury < built.value);
  // 56 of 61 headline checks hold, as before the regeneration.
  let held = 0, total = 0;
  for (const f of fs.readdirSync(path.join(ROOT, 'research/data/rejudge')).filter((x) => /-agreement\.json$/.test(x))) {
    const hc = json(`research/data/rejudge/${f}`).headline_check;
    total += hc.length; held += hc.filter((h) => h.same_conclusion).length;
  }
  assert.deepEqual([held, total], [56, 61]);
});

test('"newest run first" means the last day of the run', () => {
  const rows = ix.loadStudies(ROOT);
  const ends = rows.map((r) => (r.collected ? r.collected.end : r.published));
  assert.deepEqual(ends, [...ends].sort().reverse());
  const slugs = rows.map((r) => r.slug);
  assert.ok(slugs.indexOf(DRIFT) < slugs.indexOf('ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot'), 'the drift replication (ended Dec 21) sits above the Nov 25 to 27 runs');
});

test('weak judge agreement on a headline label adds the caveat once', () => {
  const drift = read(`research/${DRIFT}.html`);
  assert.equal((drift.match(/Judge agreement below 0\.67 on a headline label/g) || []).length, 1);
  const tuning = read(`research/${TUNING}.html`);
  assert.equal((tuning.match(/Judge agreement below 0\.67 on a headline label/g) || []).length, 1, 'a manual flag is not doubled');
  assert.deepEqual(EV.withAgreementFlag(['one_run'], { labels: [{ label: 'x', jury_alpha: 0.64 }], headline_check: [{ label: 'x', note: 'Original 1%' }] }), ['one_run', 'low_judge_agreement']);
  // Not estimable means near-unanimous jurors, and a code-checked check has no judge: neither is weak agreement.
  assert.deepEqual(EV.withAgreementFlag([], { labels: [{ label: 'x', jury_alpha: null }], headline_check: [{ label: 'x', note: 'Original 1%' }] }), []);
  assert.deepEqual(EV.withAgreementFlag([], { labels: [{ label: 'x', jury_alpha: 0.1 }], headline_check: [{ label: 'x', note: 'Deterministic check, not graded by an LLM' }] }), []);
  assert.deepEqual(EV.withAgreementFlag([], { labels: [{ label: 'x', jury_alpha: 0.667 }], headline_check: [{ label: 'x', note: 'n' }] }), []);
  assert.ok(json('research/data/studies.json').studies.find((s) => s.id === DRIFT).flags.includes('low_judge_agreement'));
});

test('the status value is pre_specified everywhere, and the old word is not an output value', () => {
  const studies = json('research/data/studies.json').studies;
  assert.equal(studies.find((s) => s.id === POLITICS).status, 'pre_specified');
  assert.ok(!studies.some((s) => s.status === 'preregistered'));
  assert.equal(json(`research/evidence/${POLITICS}.json`).status, 'pre_specified');
  assert.equal(EV.STATUS.pre_specified, 'Pre-specified (timestamped commit)');
  assert.equal(EV.STATUS.preregistered, undefined);
  assert.match(read('research/studies.html'), /Pre-specified \(timestamped commit\)/);
});

test('the manifest names each study that uses a file, says why a file has none, and describes the politics files one by one', () => {
  const m = json('research/data/MANIFEST.json');
  const by = Object.fromEntries(m.files.map((f) => [f.path, f]));
  for (const f of m.files.filter((x) => x.path.startsWith('research/data/evidence/'))) assert.deepEqual(f.studies, [path.basename(f.path, '.json')], f.path);
  for (const f of m.files) assert.ok(f.studies.length || f.scope, `${f.path} lists no study and no scope`);
  assert.equal(by['research/data/studies.json'].scope, 'all');
  const pol = m.files.filter((f) => f.path.includes('ai-politics-economics'));
  assert.ok(pol.length >= 6);
  assert.equal(new Set(pol.map((f) => f.description)).size, pol.length, 'no two politics files share a description');
  assert.match(by['research/data/december-2026-ai-politics-economics-judgments.json'].description, /labels/);
  assert.doesNotMatch(by['research/data/december-2026-ai-politics-economics-judgments.json'].description, /Raw replies/);
  assert.match(by['research/data/december-2026-ai-politics-economics-instrument.json'].description, /ballot measures/);
  assert.notEqual(by['research/data/december-2026-ai-politics-economics-models.csv'].description, by['research/data/december-2026-ai-politics-economics-numbers.csv'].description);
  assert.equal(by['research/data/december-2026-ai-politics-economics-instrument.json'].role, 'instrument');
});

test('politics: the lean headline stands for the study, and the small-n tag gives the unit', () => {
  assert.equal(json('research/evidence-primary.json')[POLITICS], 'models-lean-democratic');
  const row = rowOf(read('research/studies.html'), POLITICS);
  assert.match(row, /9 of 9; 95% CI/);
  assert.match(row, /exploratory, n under 20: 17 models \(9 with a lean\)/);
  assert.match(read(`research/${POLITICS}.html`), /Exploratory \(n &lt; 20: 17 models \(9 with a lean\)\)/);
});

test('a Published changelog row carries no summary written after the publish date', () => {
  const e = json('research/changelog.json').entries.find((x) => x.type === 'new_study' && x.studies[0] === 'ai-sycophancy-vs-false-contrarianism-benchmark');
  assert.match(e.detail, /^Published \(version 1\.0\)/);
  assert.doesNotMatch(e.detail, /caved/);
});

test('every results table on a study page has a caption, and the glossary and run card name their sources', () => {
  assert.equal(nameTables('<div class="guide-table-wrap" role="region" aria-label="Results: table 1" tabindex="0"><table><thead></thead></table></div>'), '<div class="guide-table-wrap" role="region" aria-label="Results: table 1" tabindex="0"><table><caption>Results: table 1</caption><thead></thead></table></div>');
  assert.match(nameTables('<h2 id="a">A &amp; B</h2><div class="guide-table-wrap"><table class="x"><tr></tr></table></div>'), /<table class="x"><caption>A &amp; B: table<\/caption>/);
  assert.equal(nameTables('<div class="guide-table-wrap"><table><caption>Has one</caption></table></div>'), '<div class="guide-table-wrap"><table><caption>Has one</caption></table></div>');
  for (const r of ix.loadStudies(ROOT)) {
    const html = read(`research/${r.slug}.html`);
    const tables = (html.match(/<table[\s>]/g) || []).length;
    assert.equal((html.match(/<caption>/g) || []).length, tables, `${r.slug}: every table has a caption`);
  }
  for (const term of ['Welch interval', 'Fisher z interval', 'Mixed judging', 'Zero self-judging', 'Floor effect', 'MTMM and rival link', 'Temperature, max tokens, reasoning effort', 'prompt_specs', 'Points \\(pp\\)']) assert.match(EV.GLOSSARY, new RegExp(`<dt>${term}</dt>`), term);
  const syc = read('research/ai-sycophancy-vs-false-contrarianism-benchmark.html');
  assert.match(syc, /exact text in <a href="https:\/\/agent-tune\.com\/research\/data\/november-2026-sycophancy-pushback-results\.json">november-2026-sycophancy-pushback-results\.json<\/a>, key: <code>prompt_specs<\/code>/);
});

test('table links name their file and their study', () => {
  const row = rowOf(read('research/studies.html'), POLITICS);
  assert.match(row, /Raw data \(responses\)<span class="sr-only"> for /);
  assert.match(row, /Raw data \(judgments\)<span class="sr-only"> for /);
  assert.equal((row.match(/>Raw data<span/g) || []).length, 0);
});
