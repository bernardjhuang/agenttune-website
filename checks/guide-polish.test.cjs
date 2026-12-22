const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { fixture, ROOT } = require('./browser-fixture.cjs');
const { enhance, markdown, decodeEntities } = require('../tools/enhance-pages');
const { buildPage } = require('../tools/build-guides');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

const historicalIds = {
  "muse-soul-md-templates": [
    "add-the-template-to-your-existing-soul-md",
    "compare-behavior-and-persistence-kit",
    "change-or-remove-a-template",
    "compare-behavior-on-the-same-tasks",
    "add-a-preference-with-a-clear-exception",
    "check-five-phases",
    "save-a-baseline-before-editing",
    "separate-the-product-promise-from-an-observation",
    "test-adherence-and-flexibility-together"
  ],
  "claude-personality": [
    "what-personality-type-does-claude-test-as-nov-2026-sept-2026-benchmarks"
  ],
  "how-to-give-your-ai-a-personality": [
    "what-the-research-can-and-cannot-establish"
  ],
  "muse-identity-md-avatar-name": [
    "avatar-picker-vs-identity-md-text-editor-ios-android-muse-ai",
    "what-belongs-in-each-of-the-three-muse-files",
    "pairing-identity-md-with-soul-md",
    "clean-identity-md-templates-you-can-copy-or-build-interactively"
  ],
  "what-is-meta-muse": [
    "the-three-files-soul-md-identity-md-and-memory-md",
    "memory-what-it-collects-and-how-to-control-it",
    "muse-s-questionnaire-results-as-reported-the-fine-print",
    "the-three-files"
  ],
  "chatgpt-personality-settings": [
    "desktop-web-mobile-sync"
  ],
  "grok-personality-settings": [
    "6-copy-paste-grok-custom-personality-prompts-no-snark-warm-skeptic"
  ],
  "ai-instruction-precedence-overrides": [
    "1-chatgpt-project-instructions-override-global-custom-instructions",
    "precedence-hierarchy-across-major-ai-platforms"
  ],
  "astra-personality": [
    "astra-s-questionnaire-results",
    "skills-memory-and-the-api"
  ],
  "chatgpt-custom-instructions-by-personality-type": [
    "jump-to-your-mbti-type"
  ]
};

test('published guide fragments still have exactly one destination', () => {
  for (const [slug, ids] of Object.entries(historicalIds)) {
    const rel = 'guides/' + slug + '.html';
    const html = enhance(read(rel), rel);
    const found = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(found.length, new Set(found).size, slug);
    for (const id of ids) assert.ok(found.includes(id), slug + '#' + id);
  }
});

test('focused guides put an actionable answer ahead of the contents and export it to Markdown', () => {
  for (const slug of ['muse-personality','muse-soul-md-templates','muse-identity-md-avatar-name','claude-voice-mode-voices','gemini-personality',
    'claude-personality','grokbot-personality','grok-personality-settings','gemini-live-voices-personal-intelligence',
    'muse-vs-chatgpt-vs-claude-personality','ai-custom-instructions-character-limits','ai-personality-templates',
    'how-to-give-your-ai-a-personality','codex-agents-md-guide']) {
    const spec = JSON.parse(read('guides/src/' + slug + '.json'));
    const rel = 'guides/' + slug + '.html';
    assert.equal(read(rel), buildPage(spec, spec), slug);
    const html = enhance(read(rel), rel);
    const md = markdown(html, 'https://agent-tune.com/guides/' + slug);
    const first = html.indexOf('id="' + spec.sections[0].id + '"');
    const toc = html.indexOf('class="article-toc"');
    assert.ok(first > 0 && (toc < 0 || toc > first), slug);
    assert.ok(md.includes(spec.h1) && md.includes(spec.sections[0].h2), slug);
    assert.doesNotMatch(html, /data-guide-model=/);
    // Anthropic names no Claude voices. Only the voice guide may list them, dated and credited to the press reports that do.
    if (slug === 'claude-voice-mode-voices') {
      assert.match(html, /does not name its voices\..{0,300}Engadget.{0,80}August 9, 2026.{0,80}Buttery, Airy, Mellow, Glassy and Rounded/s);
      assert.match(html, /trust your app/);
    } else assert.doesNotMatch(html, /Buttery|Glassy|Mellow|Rounded/);
    assert.ok(spec.title.length <= 60 && spec.description.length <= 160);
  }
});

test('Muse has 20 templates, four separate test questions and a distinct recovery example', () => {
  const html = read('guides/muse-soul-md-templates.html');
  const blocks = [...html.matchAll(/<div class="guide-snippet" data-guide-kind="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)];
  for (const [kind, count] of [['rules',20],['question',4],['restore',1]]) {
    assert.equal(blocks.filter(b => b[1] === kind).length, count);
  }
  const downloads = [...html.matchAll(/<a class="guide-file" href="\/([^"]+)" download/g)];
  assert.equal(downloads.length, 4);
  downloads.forEach((m,i) => {
    const text = decodeEntities(blocks[2*i][2]);
    assert.equal(text, read(m[1]).trim());
    assert.ok(read('guides/muse-soul-md-templates.md').includes(text));
  });
});

test('guide copies exclude controls, measure test questions separately and pass the exact rules to the editor', async () => {
  const {ctx, document, run, tick} = fixture();
  const events = [], copied = [], sent = [];
  const blocks = ['rules','question'].map(kind => {
    const block = document.createElement('div');
    block.dataset.guideKind = kind;
    block.dataset.editor = 'muse';
    block.textContent = kind === 'rules' ? '## Rules\n- Give a reason.' : 'Which option?';
    block.closest = () => null;
    block.hasAttribute = () => false;
    return block;
  });
  document.querySelector = () => null;
  document.querySelectorAll = sel => sel === '.guide-snippet' ? blocks : [];
  ctx.navigator.clipboard.writeText = async text => copied.push(text);
  ctx.atTrack = event => events.push(event);
  ctx.sessionStorage = {setItem:(key,value) => sent.push([key,JSON.parse(value)])};
  ctx.location.assign = url => sent.push(url);
  run('guide-prompts.js');
  const [rules,question] = blocks.map(b => b.children[1].children);
  assert.equal(question.length, 1);
  assert.equal(question[0].textContent, 'Copy question');
  rules[0].click();
  question[0].click();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(copied,['## Rules\n- Give a reason.', 'Which option?']);
  assert.deepEqual(events,['guide_copy','test_question_copy']);
  assert.equal(rules[0].textContent, 'Copied ✓');
  assert.ok(rules[0].getAttribute('aria-label').startsWith(rules[0].textContent));
  tick(2500);
  assert.equal(rules[0].textContent, 'Copy rules');
  assert.ok(rules[0].getAttribute('aria-label').startsWith(rules[0].textContent));
  rules[1].click();
  assert.deepEqual(sent,[['at:muse-guide:v1',{text:copied[0]}],'/tools/muse-soul-md-editor#from-guide']);
});

test('Claude settings cites the OpenRouter sample and preserves the tied dimensions', () => {
  const results = JSON.parse(read('research/data/november-2026-openrouter-summary.json'));
  const html = read('guides/claude-personality.html');
  assert.ok(html.includes('/research/data/november-2026-openrouter-summary.json'));
  assert.ok(html.includes('separate sample of 50'));
  for (const [model,axis,label] of [['opus','SN','S/N'],['sonnet','TF','T/F']]) {
    const stats = results['claude-' + model + '-5-5'].mbti;
    assert.equal(stats.n,100);
    assert.ok(html.includes(label + ' in ' + stats.axis_ties[axis]));
  }
});
