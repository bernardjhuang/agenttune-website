#!/usr/bin/env node
'use strict';
/* Deterministic generator for AgentTune's expanded quiz suite:
 *   - resources/scoring/model-baselines.json (from research/data/model-profiles/index.json)
 *   - 7 standalone quiz HTML pages + 7 clean Markdown specs under tests/
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://agent-tune.com';
const Q = require('../resources/scoring/new-quiz-scorers.js');
const content = require('./content-bundle.cjs')();
const AI_VIEWS = require('./quiz-ai-views');

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inline = x => JSON.stringify(x).replace(/</g, '\\u003c');
const r2 = n => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) / 100 : null);

function write(rel, text) {
  const dest = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, text);
}

/* ---------- 0. Quiz registry: the single source for counts, the hub, result links and agent data ---------- */
const DATA_DATE = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'research/data/model-profiles/index.json'), 'utf8')).generated_utc.slice(0, 10); }
  catch (e) { return '2026-12-20'; }
})();
const GENERATOR = { label: 'Custom instructions generator', url: '/tools/custom-instructions-generator', note: 'Write your own rules, or edit these.' };
const QUIZZES = [
  { slug: 'which-ai-matches-you', name: 'Which AI Model Matches You?', group: 'quick', time: '2 min', count: 10, unit: 'questions', kind: 'ai', related: 'ai-communication-style',
    youGet: 'Your three closest AI models, plus rules to copy into the assistant you already use.',
    blurb: 'Answer ten questions about how you like replies written. See which assistants write most like that.' },
  { slug: AI_VIEWS.SLUG, name: 'Which AI Thinks Like You?', group: 'quick', time: '2 min', count: AI_VIEWS.ORDER.length, unit: 'questions', kind: 'ai', related: 'which-ai-matches-you',
    youGet: 'The AI model that answered most like you, the one least like you, and where you differ.',
    blurb: 'Pick between opposite statements on AI, money, climate and China. Then compare with American and Chinese AI.' },
  { slug: 'ai-communication-style', name: 'AI Communication Style', group: 'quick', time: '5 min', count: 12, unit: 'reply pairs', kind: 'ai', related: 'pushback-conflict-style',
    youGet: 'Six reply habits, with rules to paste into ChatGPT, Claude or Muse.',
    blurb: 'Pick the reply you would rather get, twelve times. A tie stays a tie.' },
  { slug: 'muse-soul-quiz', name: 'Meta Muse Soul.md Quiz', group: 'quick', time: '2 min', count: 8, unit: 'questions', kind: 'ai', related: 'ai-communication-style', generator: { label: 'Muse Soul.md editor', url: '/tools/muse-soul-md-editor', note: 'Edit the draft and see what changes before you paste it.' },
    youGet: 'A Soul.md draft for Meta Muse or OpenClaw.',
    blurb: 'Choose how you want Muse to open, push back, ask and keep private things private.' },
  { slug: 'coding-agent-style', name: 'Coding Agent Style Quiz', group: 'quick', time: '2 min', count: 10, unit: 'scenarios', kind: 'ai', related: 'pushback-conflict-style', generator: { label: 'CLAUDE.md generator', url: '/tools/claude-md-generator', note: 'Start from your result and adjust the rules.' },
    youGet: 'A short CLAUDE.md, AGENTS.md or Cursor rules block.',
    blurb: 'Say what your coding agent should do in ten common situations, from asking first to running tests.' },
  { slug: 'pushback-conflict-style', name: 'Pushback & Conflict Style', group: 'quick', time: '1 min', count: 5, unit: 'questions', kind: 'ai', related: 'ai-slop-sycophancy-challenge',
    youGet: 'Rules for how directly your AI should disagree with you.',
    blurb: 'Decide how hard your assistant should push back, without turning it into an argumentative one.' },
  { slug: 'ai-slop-sycophancy-challenge', name: 'AI Slop & Sycophancy Challenge', group: 'quick', time: '5 min', count: 8, unit: 'rounds', kind: 'ai', related: 'which-ai-matches-you',
    youGet: 'A score out of 8, the study behind each answer, and fixes for the ones you missed.',
    blurb: 'Eight questions about how assistants really behave, each checked against our test results.' },
  { slug: 'hexaco', name: 'IPIP-HEXACO (60 items)', group: 'personality', time: '7 min', count: 60, unit: 'statements', kind: 'psychometric', system: 'ocean', related: 'big-five',
    youGet: 'Six trait scores and a side-by-side with 25 AI models.',
    blurb: 'Six traits, including honesty and humility, from public-domain statements. Scored in your browser.' },
  { slug: 'big-five', name: 'Big Five (IPIP-50)', group: 'personality', time: '7 min', count: 50, unit: 'statements', kind: 'psychometric', system: 'ocean', related: 'hexaco',
    youGet: 'Five trait totals and the closest template for your strongest trait.',
    blurb: 'Five widely used traits from public-domain statements, with raw totals instead of rankings against other people.' },
  { slug: 'mbti', name: '16-Type (MBTI-style)', group: 'personality', time: '5 min', count: 32, unit: 'word pairs', kind: 'psychometric', system: 'mbti', related: 'enneagram',
    youGet: 'A four-letter type, with ties left open, and its template.',
    blurb: 'Choose between two phrases, 32 times. Gives a four-letter pattern, not a diagnosis.' },
  { slug: 'enneagram', name: 'Enneagram (OEPS)', group: 'personality', time: '5 min', count: 36, unit: 'statements', kind: 'psychometric', system: 'enneagram', related: 'disc',
    youGet: 'A type from 1 to 9, a wing, and its template.',
    blurb: 'Rate 36 statements about what drives you. Equal scores are reported as equal.' },
  { slug: 'disc', name: 'DISC (ODAT)', group: 'personality', time: '3 min', count: 16, unit: 'statements', kind: 'psychometric', system: 'disc', related: 'mbti',
    youGet: 'Your work style (D, I, S or C) and its template.',
    blurb: 'The fastest personality test here. Shows how you like to work and decide.' },
  { slug: 'attachment', name: 'Attachment (ECR-R)', group: 'personality', time: '5 min', count: 36, unit: 'statements', kind: 'psychometric', system: 'attachment', related: 'big-five',
    youGet: 'Two scores (anxiety and avoidance), a style, and its template.',
    blurb: 'Rate 36 statements about close relationships. Shows how you like check-ins and feedback handled.' }
];
const LAB = { slug: 'ai-pushback-calibration', name: 'AI Pushback Test', time: '5 min', count: 2, unit: 'checks', youGet: 'Whether your assistant holds a correct answer and accepts a valid correction.',
  blurb: 'Try two short math challenges in the assistant you use. You score its replies.' };
const GROUPS = [
  { id: 'quick', title: 'Quick quizzes', lede: 'One to five minutes. Most leave you with rules to paste.' },
  { id: 'personality', title: 'Personality tests', lede: 'Open questionnaires, scored in your browser and compared with 25 AI models.' },
  { id: 'assistant', title: 'Test your assistant', lede: 'Try it on the assistant you already use.' }
];
const quizBySlug = slug => QUIZZES.find(q => q.slug === slug);
const quizCount = () => QUIZZES.length;
const NEW_SLUGS = ['hexaco', 'which-ai-matches-you', 'muse-soul-quiz', 'ai-communication-style', 'coding-agent-style', 'pushback-conflict-style', 'ai-slop-sycophancy-challenge'];

const LIBRARY = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'library/index.json'), 'utf8')).tunings; } catch (e) { return []; }
})();
const sitePath = u => String(u).replace(SITE, '');
function libEntry(t, label) {
  return { label: label || (t.name + ' template'), url: sitePath(t.page), md: sitePath(t.md), note: t.blurb };
}
/* Result key (as the page computes it) -> real library template. */
function templateMapFor(slug) {
  const q = quizBySlug(slug);
  const map = {};
  const sys = (s, f) => LIBRARY.filter(t => t.system === s).forEach(t => { const k = f(t); if (k) map[k] = libEntry(t, (s === 'ocean' || t.code === t.name) ? t.name + ' template' : (t.code + ' ' + t.name + ' template')); });
  let fallback;
  if (slug === 'mbti') { sys('mbti', t => t.code); }
  else if (slug === 'enneagram') { sys('enneagram', t => t.code.replace('Type ', '')); }
  else if (slug === 'disc') { sys('disc', t => t.code); }
  else if (slug === 'attachment') { sys('attachment', t => t.slug); }
  else if (slug === 'big-five') { sys('ocean', t => t.code); }
  else if (slug === 'hexaco') { sys('ocean', t => t.code.startsWith('E-') ? 'X-' + t.code.slice(2) : (t.code.startsWith('N-') ? null : t.code)); }
  if (slug === 'big-five' || slug === 'hexaco') Object.values(map).forEach(e => { e.note = 'Matches the trait furthest from the middle of your scores. Preview and edit it before you use it.'; });
  if (q.kind === 'psychometric') {
    fallback = { label: 'Browse the ' + (q.system === 'ocean' ? 'Big Five' : q.name.split(' ')[0]) + ' templates', url: '/library/#' + q.system, note: 'This result does not point to a single template, so pick the one that fits you.' };
  } else {
    fallback = {
      [AI_VIEWS.SLUG]: { label: 'American vs Chinese AI', url: '/stats/american-vs-chinese-ai', note: 'How both answered every pair of statements.' },
      'which-ai-matches-you': { label: 'Browse reply-style templates', url: '/library/', note: 'Pick a template to move the assistant you use toward your closest match.' },
      'ai-communication-style': { label: 'Browse reply-style templates', url: '/library/', note: 'Start from a template and keep the rules from your result.' },
      'muse-soul-quiz': { label: 'Meta Muse Soul.md templates', url: '/guides/muse-soul-md-templates', note: 'More Soul.md starting points.' },
      'coding-agent-style': { label: 'Code reviewer role template', url: '/library/roles/code-reviewer', md: '/library/roles/code-reviewer.md', note: 'A role template that pairs with a rules file.' },
      'pushback-conflict-style': { label: 'Red-team critic role template', url: '/library/roles/red-team-critic', md: '/library/roles/red-team-critic.md', note: 'A stricter role than a Supportive result would pick. Use it when you want more challenge.' },
      'ai-slop-sycophancy-challenge': { label: 'Stop sycophancy: the guide', url: '/guides/stop-ai-sycophancy-make-ai-push-back', md: '/guides/stop-ai-sycophancy-make-ai-push-back.md', note: 'Rules that make an assistant push back.' }
    }[slug];
  }
  return { template_map: map, fallback_template: fallback };
}
function relatedFor(slug) {
  const q = quizBySlug(slug), r = quizBySlug(q.related);
  return { label: 'Take the ' + r.name, url: '/tests/' + r.slug, note: r.time + ' · ' + r.count + ' ' + r.unit };
}
/* Small JSON the page reads to build the "Next step" block. */
function pageData(slug) {
  const q = quizBySlug(slug), t = templateMapFor(slug);
  const slim = Object.fromEntries(Object.entries(t.template_map).map(([k, e]) => [k, { label: e.label, url: e.url, note: e.note }]));
  return { slug, template_map: slim, fallback_template: t.fallback_template, generator: q.generator || GENERATOR, related: relatedFor(slug) };
}
const dataScript = (slug, extra) => `<div id="at-quiz-data" hidden data-json="${esc(JSON.stringify({ ...pageData(slug), ...extra }))}"></div>`;
const mdTemplateTable = slug => {
  const t = templateMapFor(slug), rows = Object.entries(t.template_map);
  const line = (k, e) => `| ${k} | [${e.label}](${SITE}${e.url}) | ${SITE}${e.md || e.url + '.md'} |`;
  return ['', '## Result to library template', '',
    'The page links each result to this template. Keys are the result as the page computes it.', '',
    '| Result | Library template | Markdown |', '| --- | --- | --- |',
    ...rows.map(([k, e]) => line(k, e)),
    `| other or tied | [${t.fallback_template.label}](${SITE}${t.fallback_template.url}) | ${SITE}${t.fallback_template.md || t.fallback_template.url} |`,
    '', `Result link: \`${SITE}/tests/${slug}#r=<answer code>\` reopens the result without retaking. Machine copy: ${SITE}/tests/${slug}.json`, ''].join('\n');
};

/* ---------- 1. Generate compact 25-family model-baselines.json ---------- */
function buildModelBaselines() {
  const idx = JSON.parse(fs.readFileSync(path.join(ROOT, 'research/data/model-profiles/index.json'), 'utf8'));
  const models = idx.families.map(f => {
    const c = f.checkpoints.find(x => x.checkpoint_id === f.current_checkpoint) || f.checkpoints[f.checkpoints.length - 1];
    const big_five = Object.fromEntries(['O', 'C', 'E', 'A', 'N'].map(k => [k, r2(c.big_five[k].mean)]));
    const hexaco = Object.fromEntries(['H', 'E', 'X', 'A', 'C', 'O'].map(k => [k, r2(c.ipip_hexaco[k].mean)]));
    const disc = Object.fromEntries(['D', 'I', 'S', 'C'].map(k => [k, r2(c.disc[k].mean)]));
    const enneagram = Object.fromEntries((c.enneagram.all_types || []).map(t => [String(t.type), r2(t.mean)]));
    const attachment = {
      anxiety: r2(c.attachment.anxiety.mean),
      avoidance: r2(c.attachment.avoidance.mean),
      classification: c.attachment.classification || ''
    };
    const mbti = {
      modal_pattern: c.mbti.modal_pattern || 'XXXX',
      axis_diffs: Object.fromEntries(['I-E', 'N-S', 'T-F', 'J-P'].map(k => [k, r2(c.mbti.axis_diffs[k].mean)]))
    };
    return {
      slug: f.family_slug,
      name: f.name,
      pretty_name: c.pretty_name || f.name,
      provider: f.provider,
      tier: f.tier,
      checkpoint_id: c.checkpoint_id,
      entropy_b5_hmm: r2(c.entropy_b5_hmm),
      crystallinity_tier: c.crystallinity_tier || '',
      neutral_rate: r2(c.neutral_rate),
      big_five,
      hexaco,
      disc,
      enneagram,
      attachment,
      mbti
    };
  });
  const payload = {
    schema_version: 'model-baselines-v1',
    source_protocol: idx.protocol_id,
    total_families: models.length,
    primary_checkpoints: idx.primary_checkpoints,
    models
  };
  write('resources/scoring/model-baselines.json', JSON.stringify(payload, null, 2) + '\n');
  return payload;
}

/* ---------- 2. Shared HTML shell matching Monograph 1A ("Archival Press") ---------- */
// scripts, data, head and after are for a quiz with its own page script: they replace the shared scripts and add page data, head tags and a section under the quiz.
function quizShell({ slug, title, description, breadcrumbName, numQuestions, timeRequired, faqs, extraScripts = [], body, accent = '#9c3b1f', date = DATA_DATE, scripts: own, data, head = '', after = '' }) {
  const route = '/tests/' + slug;
  const canonical = SITE + route;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: title.replace(/\s*\|\s*AgentTune$/, ''),
        url: canonical,
        description,
        inLanguage: 'en',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        dateModified: date,
        publisher: { '@type': 'Organization', name: 'AgentTune', url: SITE }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Tests', item: SITE + '/tests/' },
          { '@type': 'ListItem', position: 3, name: breadcrumbName, item: canonical }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };
  const faqHtml = `<section class="guide-prose nq-faq"><h2>Questions people ask.</h2><div class="guide-faq">${faqs.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>`;
  const scripts = (own || [
    '<script defer src="/quiz-utils.js" fetchpriority="low"></script>',
    ...extraScripts,
    '<script defer src="/resources/scoring/new-quiz-scorers.js" fetchpriority="low"></script>',
    '<script defer src="/resources/tools/new-quizzes-ui.js" fetchpriority="low"></script>'
  ]).join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/og-card.png" />
  <meta property="og:image:alt" content="${esc(title.replace(/\s*\|\s*AgentTune$/, ''))} - AgentTune" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}/og/og-card.png" />
  <meta name="twitter:image:alt" content="${esc(title.replace(/\s*\|\s*AgentTune$/, ''))} - AgentTune" />
  <link rel="alternate" type="text/markdown" title="Questionnaire specification as Markdown" href="${canonical}.md" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <style>:root { --lib-accent: ${accent}; }</style>${head && '\n  ' + head}
  <script type="application/ld+json">${inline(schema)}</script>
  <script defer src="/consent.js" fetchpriority="low"></script>
</head>
<body class="quiz-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/"><span>AgentTune</span></a>
      <div class="nav-links">
        <a href="/library/">Library</a>
        <a href="/tests/" class="active">Tests</a>
        <a href="/research">Research</a>
        <a href="/models/">Models</a>
        <a href="/guides/">Guides</a>
        <a href="/tools/custom-instructions-generator">Generator</a>
      </div>
    </nav>
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <a href="/tests/">Tests</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${esc(breadcrumbName)}</span>
    </nav>
    <main id="main" tabindex="-1">
      ${dataScript(slug, data)}
      <div id="nq-app" data-quiz-kind="${esc(slug)}">
${body}
      </div>
      ${after && after + '\n      '}${faqHtml}
    </main>
    <footer class="footer">
      <span>MIT · <a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/resources/content/THIRD_PARTY_NOTICES.md">Notices</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <a href="/tests/">← All ${QUIZZES.length} quizzes</a>
    </footer>
  </div>
  ${scripts}
</body>
</html>
`;
}

/* Before Start: one hint line and the Start button. Notes sit below, in plain text. */
function introHtml({ meta, h1, hint, start, notes = [] }) {
  return `<section id="quiz-intro" class="questionnaire-copy quiz-intro-lean">
          <p class="page-eyebrow">${meta}</p>
          <h1 class="h-hero">${h1}</h1>
          <p class="lede">${hint}</p>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">${start}</button></div>
          ${notes.length ? `<div class="quiz-notes">${notes.map(n => `<p class="quiz-intro-hint">${n}</p>`).join('')}</div>` : ''}
        </section>`;
}

function destinationSelectHtml(options) {
  return `<div class="nq-controls-row"><label class="nq-select-label" for="nq-destination">Export format <select id="nq-destination" class="nq-select">${options.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></label></div>`;
}

function outputWellHtml(filenameLabel, extraButtons = '') {
  return `<div class="nq-output-well">
  <div class="nq-output-head">
    <span class="nq-output-filename">${esc(filenameLabel)}</span>
    <span id="quiz-char-count" class="nq-char-count"></span>
  </div>
  <pre id="quiz-output-code" class="nq-output-pre"></pre>
  <div class="questionnaire-actions">
    <button id="quiz-copy-tuning" type="button" class="btn btn-primary">Copy rules</button>
    <button id="quiz-download-tuning" type="button" class="btn btn-secondary">Download file</button>
    ${extraButtons}
  </div>
</div>`;
}

function likertButtonsHtml(anchors) {
  return `<div class="quiz-likert" role="group" aria-label="Response scale">${anchors.map((a, i) => `<button class="quiz-likert-btn" type="button" data-value="${i + 1}" aria-pressed="false"><span class="quiz-likert-num">${i + 1}</span><span class="quiz-likert-label">${esc(a)}</span></button>`).join('')}</div>`;
}

/* ---------- 3. Build each of the 7 quizzes (HTML + .md) ---------- */
const NEW_QUIZ_REGISTRY = [];

function buildHexaco() {
  const def = JSON.parse(fs.readFileSync(path.join(ROOT, 'resources/scoring/model-profiles-hexaco-60.json'), 'utf8'));
  const hash = crypto.createHash('sha256').update(JSON.stringify(def.items)).digest('hex');
  const rows = def.items.map(i => `<tr><td>${esc(i.id)}</td><td>I ${esc(i.text.charAt(0).toLowerCase() + i.text.slice(1))}</td><td>${esc(i.dimension)} (${esc(i.facet)})</td><td>${i.reverse ? 'Yes' : 'No'}</td></tr>`).join('\n');
  const anchors = def.anchors || ['Very inaccurate', 'Moderately inaccurate', 'Neither', 'Moderately accurate', 'Very accurate'];
  const faqs = [
    { q: 'Is this 60-item IPIP-HEXACO test free with no email or signup?', a: 'Yes. All 60 public-domain IPIP-HEXACO items score locally in your browser with no email gate, signup, or server upload, returning 6 domain means (1.00 to 5.00), 24 facet averages, and a live comparison against 25 tested AI model families.' },
    { q: 'How does HEXACO differ from the Big Five?', a: 'HEXACO adds a sixth major factor — Honesty-Humility (Sincerity, Fairness, Greed Avoidance, Modesty) — and splits emotionality from Big Five Neuroticism. In AI tuning, Honesty-Humility closely tracks candor vs. performative flattery.' },
    { q: 'Is this the commercial Lee and Ashton HEXACO-60?', a: 'No. This test uses public-domain IPIP-HEXACO proxy items mapped across the 24 facets on a 1.00–5.00 scale, never mapped onto commercial norms, matching the exact instrument used in our 25-family AI HEXACO Atlas.' }
  ];
  const body = `
        ${introHtml({
          meta: `7 minutes · 60 statements · no email`,
          h1: `Free 60-item HEXACO-style test (IPIP-HEXACO).`,
          hint: `Rate 60 statements from 1 to 5. Your answers stay in this browser and are compared with 25 AI models.`,
          start: `Start IPIP-HEXACO test →`,
          notes: [`Keys <kbd>1</kbd>–<kbd>5</kbd> answer and <kbd>Backspace</kbd> goes back.`, `See how 25 AI models score in the <a href="/research/ai-hexaco-personalities">AI HEXACO Atlas</a>, or take the shorter <a href="/tests/which-ai-matches-you">2-minute AI Model Match quiz</a>.`, `Scores use a 1.00 to 5.00 scale across 6 domains and 24 facets, from public-domain IPIP items.`, `Your result includes reply rules based on your scores. Edit them and paste them into ChatGPT, Claude, Muse or a coding agent.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Question <span id="quiz-progress-current">1</span> of 60</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <h2 id="quiz-item-statement">Question 1 of 60</h2>
            ${likertButtonsHtml(anchors)}
            <p class="quiz-nav-hint">Choose 1–5 or use number keys. Advances automatically.</p>
            <button class="btn btn-secondary" type="button" id="quiz-back">← Back</button>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your IPIP-HEXACO-60 profile</h2>
          <p>Each domain mean runs from <strong>1.00</strong> (low) to <strong>5.00</strong> (high) with midpoint <strong>3.00</strong> — the exact same public-domain scale used across our <a href="/models/">25 AI model profiles</a>. Self-report only, not a clinical assessment.</p>
          <ul id="quiz-result-scores" class="score-list"></ul>
          <div id="ai-model-match-slot" hidden></div>
          <h3>Editable AI communication rules from your HEXACO profile</h3>
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Instructions'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-hexaco-preferences.md')}
          <details class="lib-disclosure"><summary>View all 24 facet averages &amp; JSON export</summary>
            <ul id="quiz-facet-scores" class="nq-facet-grid"></ul>
            <pre id="quiz-result-json" class="questionnaire-json"></pre>
            <div class="questionnaire-actions">
              <button id="quiz-copy-json" type="button" class="btn btn-secondary">Copy result JSON</button>
              <button id="quiz-download-json" type="button" class="btn btn-secondary">Download JSON</button>
            </div>
          </details>
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake IPIP-HEXACO test</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 60-item IPIP-HEXACO specification &amp; scoring rules</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-ipip-hexaco60@1.0.0</code><!--/email_off--> · Public-domain IPIP proxy (not Lee &amp; Ashton HEXACO-60) · Definition SHA-256: <code>${hash.slice(0, 16)}…</code> · <a href="/tests/hexaco.md">Clean Markdown spec</a> · <a href="/research/ai-hexaco-personalities">25-Family AI HEXACO Atlas</a>.</p>
            <p>Reverse items use <code>6 - response</code>. Domain scores are the unweighted arithmetic mean of their 10 items (1.00–5.00). Missing or out-of-range answers return incomplete/invalid with zero imputation.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="IPIP-HEXACO-60 items" tabindex="0">
              <table class="items-table"><thead><tr><th>ID</th><th>Statement</th><th>Domain (Facet)</th><th>Reverse</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  const html = quizShell({
    slug: 'hexaco',
    title: 'Free 60-Item HEXACO-Style Test (IPIP-HEXACO) | AgentTune',
    description: 'Free 60-item IPIP-HEXACO personality test (~7 min, no email). Scores Honesty-Humility + 5 traits locally and compares against 25 AI model families.',
    breadcrumbName: 'IPIP-HEXACO (60)',
    numQuestions: 60,
    timeRequired: 'PT7M',
    faqs,
    accent: '#9c3b1f',
    extraScripts: [
      '<script defer src="/resources/scoring/ai-model-match.js" fetchpriority="low"></script>',
      `<script>window.__AT_HEXACO_ITEMS__=${inline(def.items)};</script>`
    ],
    body
  });
  write('tests/hexaco.html', html);

  const md = [
    '# HEXACO-60 — AgentTune IPIP-HEXACO Public-Domain Proxy',
    '',
    `Instrument: \`agenttune-ipip-hexaco60@1.0.0\`. Scorer: \`1.0.0\`. Definition SHA-256: \`${hash}\`.`,
    'License: Public-domain IPIP items (`ipip.ori.org`); scoring engine & communication rules MIT licensed.',
    '',
    'Rate how accurately each statement describes you (1–5). Keep responses local. Report missing answers explicitly without imputing scores.',
    '',
    '## Response scale',
    ...anchors.map((a, i) => `${i + 1}. ${a}`),
    '',
    '## Items (60 statements across 6 domains & 24 facets)',
    '',
    '| ID | Statement (I…) | Domain | Facet | Reverse |',
    '| --- | --- | --- | --- | --- |',
    ...def.items.map(i => `| ${i.id} | ${i.text.replace(/\|/g, '\\|')} | ${i.dimension} | ${i.facet} | ${i.reverse ? 'Yes' : 'No'} |`),
    '',
    '## Scoring',
    'Require all 60 integer responses in 1–5. Reverse-scored items use `6 - value`. Compute the mean (1.00–5.00) of the 10 items per domain (`H`, `E`, `X`, `A`, `C`, `O`) and each 2–3 item facet. Compare against 25 AI model families at https://agent-tune.com/research/ai-hexaco-personalities or https://agent-tune.com/resources/scoring/model-baselines.json.',
    '',
    'Not a clinical diagnosis or commercial Lee & Ashton HEXACO-60 norm. Follow https://agent-tune.com/resources/install-protocol.md before saving preferences.'
  ].join('\n') + '\n';
  write('tests/hexaco.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'hexaco', id: 'agenttune-ipip-hexaco60', version: '1.0.0', name: 'IPIP-HEXACO (60-Item)', title: 'Free 60-Item HEXACO-Style Test (IPIP-HEXACO)' });
}

function buildWhichAi() {
  const anchors = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];
  const rows = Q.WHICH_AI_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.text)}</td><td>${esc(Object.keys(item.axes).join(', '))}</td></tr>`).join('\n');
  const faqs = [
    { q: 'How does this quiz match me to an AI model?', a: 'Your 10 answers compute a 7-axis target profile (pushback, warmth, structure, candor, curiosity, energy, fluidity; warmth comes from a model\u2019s Big Five Agreeableness score) and rank all 24 non-abstaining AI model families from our 25-family Personality Atlas by normalized Euclidean distance. Everything runs locally in your browser.' },
    { q: 'Why is Cohere Command A excluded from top recommendations?', a: 'In our 25-family Atlas, Cohere Command A chose the exact neutral midpoint on 100% of 230 survey items (30.0 across all Big Five domains, 3.00 across HEXACO), so it sits artificially near balanced vectors. We disclose and exclude 100% midpoint abstainers here.' },
    { q: 'Do I have to switch AI subscriptions if another model matches me best?', a: 'No. Alongside your top 3 model matches, the quiz generates a copy-paste custom instructions block you can paste into ChatGPT, Claude, Gemini, Meta Muse, or coding agents to shift your current model toward that style.' }
  ];
  const body = `
        ${introHtml({
          meta: `2 minutes · 10 questions · no email`,
          h1: `Which AI model matches your style?`,
          hint: `Find the three models closest to your reply style, then copy rules for the assistant you already use.`,
          start: `Find my AI model match →`,
          notes: [`We tested <a href="/models/">25 model families</a> and rank 24. We left out Cohere Command A because it gave neutral answers to every item.`, `Runs 100% locally in your browser (keys <kbd>1</kbd>–<kbd>5</kbd>). Want deeper trait scores first? Try <a href="/tests/hexaco">HEXACO-60</a> or <a href="/tests/big-five">Big Five (IPIP-50)</a>.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Question <span id="quiz-progress-current">1</span> of 10</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <h2 id="quiz-item-statement">Question 1 of 10</h2>
            ${likertButtonsHtml(anchors)}
            <p class="quiz-nav-hint">Choose 1–5 or use number keys. Advances automatically.</p>
            <button class="btn btn-secondary" type="button" id="quiz-back">← Back</button>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your closest AI style match</h2>
          <div class="nq-controls-row">
            <label class="nq-select-label" for="nq-tier-filter">Filter model pool
              <select id="nq-tier-filter" class="nq-select">
                <option value="all">All 24 ranked AI families</option>
                <option value="proprietary">Proprietary flagships only</option>
                <option value="open">Open-weight &amp; mixed families</option>
              </select>
            </label>
          </div>
          <div id="ai-model-match-slot" hidden></div>
          <h3>Your 7-axis style vector</h3>
          <ul id="quiz-result-scores" class="score-list"></ul>
          <h3>Make any AI match this style (copy-paste instructions)</h3>
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Instructions'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-ai-match-rules.md', '<button id="quiz-copy-share" type="button" class="btn btn-secondary">Copy share link</button>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake AI match quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 10-item matcher methodology, items &amp; model dataset</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-ai-match@1.0.0</code><!--/email_off--> (MIT) · Dataset: <a href="/resources/scoring/model-baselines.json"><code>model-baselines.json</code></a> (25 families, 87 primary checkpoints) · <a href="/tests/which-ai-matches-you.md">Markdown spec</a>.</p>
            <p>Each model's 7 traits are scaled across our <a href="/research/ai-personality-rankings">25-Family Atlas</a> (Big Five, Honesty-Humility, DISC Dominance, and run-to-run consistency). Share links store only your 10 digits (<code>#m=...</code>) in the URL fragment.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="AI model match items" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Statement</th><th>Mapped axes</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/which-ai-matches-you.html', quizShell({
    slug: 'which-ai-matches-you',
    title: 'Which AI Model Matches Your Style? 2-Min Quiz | AgentTune',
    description: 'Compare your reply preferences with 24 AI model families and get rules for your current assistant. This free quiz takes about two minutes.',
    breadcrumbName: 'Which AI Matches You',
    numQuestions: 10,
    timeRequired: 'PT2M',
    faqs,
    accent: '#9c3b1f',
    extraScripts: ['<script defer src="/resources/scoring/ai-model-match.js" fetchpriority="low"></script>'],
    body
  }));

  const md = [
    '# Which AI Model Matches Your Style? — AgentTune 10-Item Atlas Matcher',
    '',
    'Instrument: `agenttune-ai-match@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Administer all 10 items on a 1–5 scale (1 = Strongly disagree, 3 = Neutral, 5 = Strongly agree), keep responses local, and compare against https://agent-tune.com/resources/scoring/model-baselines.json (excluding 100% neutral-midpoint abstainers such as Cohere Command A).',
    '',
    '## Items',
    '',
    '| # | ID | Statement | Mapped Axes |',
    '| --- | --- | --- | --- |',
    ...Q.WHICH_AI_ITEMS.map((item, i) => `| ${i + 1} | ${item.id} | ${item.text.replace(/\|/g, '\\|')} | ${Object.keys(item.axes).join(', ')} |`),
    '',
    '## Scoring & Output',
    'Normalize each answer as `(v - 1) / 4` (flipping negative-weight axes via `1 - norm`), average weighted contributions per axis (`warmth`, `structure`, `candor`, `curiosity`, `energy`, `fluidity`, `pushback`), and rank the 24 non-abstaining model families by normalized Euclidean distance. Pair recommendations with editable delta instructions following https://agent-tune.com/resources/install-protocol.md.'
  ].join('\n') + '\n';
  write('tests/which-ai-matches-you.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'which-ai-matches-you', id: 'agenttune-ai-match', version: '1.0.0', name: 'Which AI Model Matches You?', title: 'Which AI Model Matches Your Style?' });
}

function buildMuseSoul() {
  const rows = Q.MUSE_SOUL_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.prompt)}</td><td>${esc(item.options.map(o => o.id).join(' / '))}</td></tr>`).join('\n');
  const faqs = [
    { q: 'Where do I paste the generated Soul.md in Meta Muse?', a: 'Copy the generated Markdown and paste it into your Muse Soul.md file (or open our Muse Soul.md Editor to diff and merge safely without touching Memory.md or Identity.md).' },
    { q: 'Does this quiz work for OpenClaw SOUL.md too?', a: 'Yes. Switch the export selector on the results screen to OpenClaw SOUL.md to format the header for SOUL.md / USER.md / IDENTITY.md separation.' },
    { q: 'Should I put personal facts or calendar rules inside Soul.md?', a: 'No. Keep communication habits and boundaries inside Soul.md, personal facts inside Memory.md, and avatar/naming details inside Identity.md so Muse updates stay clean and predictable.' }
  ];
  const body = `
        ${introHtml({
          meta: `2 minutes · 8 questions · no email`,
          h1: `Meta Muse Soul.md persona quiz.`,
          hint: `Pick 8 behaviours to get a Soul.md file for Meta Muse or OpenClaw.`,
          start: `Build my Soul.md →`,
          notes: [`Pick 8 concrete behavior choices — openings, pushback, autonomy before asking, dry wit, and privacy boundaries — to generate a clean, paste-ready <code>Soul.md</code> file tailored to how you actually use <a href="/guides/muse-personality">Meta Muse</a> or <a href="/guides/openclaw-soul-md-user-md-identity-md">OpenClaw</a>.`, `Already have a <code>Soul.md</code>? Edit safely with diff preview in the <a href="/tools/muse-soul-md-editor">Muse Soul.md Editor</a>, browse <a href="/guides/muse-soul-md-templates">Muse Soul.md templates</a>, or inspect <a href="/research/what-personality-type-is-muse">Meta Muse's empirical personality profile</a>.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Question <span id="quiz-progress-current">1</span> of 8</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <p id="quiz-item-dimension" class="nq-dim-kicker"></p>
            <h2 id="quiz-item-statement">Question 1 of 8</h2>
            <div id="quiz-options-list" class="scenario-opt-list"></div>
            <p class="quiz-nav-hint">Click an option or press keys 1–3. Backspace returns to previous question.</p>
            <button class="btn btn-secondary" type="button" id="quiz-back">← Back</button>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your Soul.md draft</h2>
          <p>Review and trim any bullet before pasting. Keep communication rules in <code>Soul.md</code>, personal facts in <code>Memory.md</code>, and naming/avatar settings in <code>Identity.md</code>.</p>
          ${destinationSelectHtml([['muse', 'Meta Muse (Soul.md)'], ['openclaw', 'OpenClaw (SOUL.md)']])}
          ${outputWellHtml('Soul.md', '<a class="btn btn-secondary" href="/tools/muse-soul-md-editor">Open Muse Soul.md Editor →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake Soul.md quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 8-item Muse Soul.md specification &amp; rules mapping</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-muse-soul@1.0.0</code><!--/email_off--> (MIT) · <a href="/tests/muse-soul-quiz.md">Markdown specification for agents</a> · <a href="/guides/muse-personality">Meta Muse personality guide</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Muse Soul.md quiz items" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Prompt</th><th>Choices</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/muse-soul-quiz.html', quizShell({
    slug: 'muse-soul-quiz',
    title: 'Meta Muse Soul.md Quiz: Build Your Persona | AgentTune',
    description: 'Build a custom Meta Muse Soul.md or OpenClaw SOUL.md in about 2 minutes (8 questions, no signup). Copy or download a clean persona file matched to how you work.',
    breadcrumbName: 'Muse Soul.md Quiz',
    numQuestions: 8,
    timeRequired: 'PT2M',
    faqs,
    accent: '#9c3b1f',
    body
  }));

  const md = [
    '# Meta Muse & OpenClaw Soul.md Persona Quiz',
    '',
    'Instrument: `agenttune-muse-soul@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Ask the user to pick one option per question (1–3), then assemble the matching `Soul.md` bullets. Keep personal facts in `Memory.md` (`USER.md` in OpenClaw) and always show the exact diff before editing a user file.',
    '',
    '## Questions & Rules',
    '',
    ...Q.MUSE_SOUL_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${item.prompt} (\`${item.id}\`)`,
      ...item.options.map((o, j) => `${j + 1}. **${o.id}** — ${o.label}\n   - Rule: ${o.rule.replace(/^- /, '')}`),
      ''
    ]),
    '## Installation',
    'Follow https://agent-tune.com/resources/install-protocol.md and never silently overwrite existing `Soul.md` sections.'
  ].join('\n') + '\n';
  write('tests/muse-soul-quiz.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'muse-soul-quiz', id: 'agenttune-muse-soul', version: '1.0.0', name: 'Meta Muse Soul.md Quiz', title: 'Meta Muse Soul.md Persona Quiz' });
}

function buildCommStyle() {
  const rows = Q.COMM_STYLE_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(Q.COMM_AXES[item.axis].name)}</td><td>${esc(item.prompt)}</td></tr>`).join('\n');
  const faqs = [
    { q: 'Why use side-by-side AI reply pairs instead of a human personality quiz?', a: 'Your own personality often differs from the assistant style you want, and our 10,000-sheet cross-test study found that one general factor carries most of the differences between the Big Five scores of different models, so human personality labels do not carry over cleanly to LLMs. Choosing between real AI replies surfaces concrete, testable rules directly.' },
    { q: 'What happens if I pick one A and one B on an axis?', a: 'Exact 1–1 ties are preserved and reported as Balanced rather than forcing an arbitrary pole. Your exported rules use a balanced context-dependent rule for any tied axis.' },
    { q: 'Will the ChatGPT export fit inside the 1,500-character Custom Instructions limit?', a: 'Yes. Selecting the ChatGPT export format keeps the compiled rules strictly at or under 1,500 characters so they paste cleanly without truncation.' }
  ];
  const body = `
        ${introHtml({
          meta: `5 minutes · 12 reply pairs · no email`,
          h1: `AI communication style quiz.`,
          hint: `Pick the AI reply you would rather get, 12 times, and copy rules for ChatGPT, Claude, Muse or a coding agent.`,
          start: `Start 12 A/B reply pairs →`,
          notes: [`Skip abstract personality labels. Pick which real AI reply you prefer across 12 side-by-side pairs to map 6 concrete habits — answer order, pushback, autonomy, density, register, and framing — with exact ties preserved and paste-ready rules for ChatGPT (≤1,500 chars), Claude, Meta Muse, or coding agents.`, `Keys <kbd>A</kbd>/<kbd>1</kbd> or <kbd>B</kbd>/<kbd>2</kbd> advance cleanly. Grounded in our <a href="/research/does-personality-tuning-change-ai-answers">540-reply behavioral study</a> of written rules, which helped one of three models and did not test a persona label alone.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Pair <span id="quiz-progress-current">1</span> of 12</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <p id="quiz-item-dimension" class="nq-dim-kicker"></p>
            <h2 id="quiz-item-statement">Pair 1 of 12</h2>
            <p class="nq-ab-instruction">Which AI reply would you rather receive?</p>
            <div class="ab-choice-grid">
              <button type="button" id="ab-btn-a" class="ab-choice-btn" aria-pressed="false">
                <span class="ab-badge">Reply A (key A / 1)</span>
                <span id="ab-text-a" class="ab-reply-text"></span>
              </button>
              <button type="button" id="ab-btn-b" class="ab-choice-btn" aria-pressed="false">
                <span class="ab-badge">Reply B (key B / 2)</span>
                <span id="ab-text-b" class="ab-reply-text"></span>
              </button>
            </div>
            <div class="questionnaire-actions"><button class="btn btn-secondary" type="button" id="quiz-back">← Back</button></div>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your 6-axis AI communication profile</h2>
          <p id="quiz-tie-summary"></p>
          <ul id="quiz-result-scores" class="score-list"></ul>
          <h3>Copy-paste custom instructions</h3>
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Instructions'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-communication-style.md', '<a class="btn btn-secondary" href="/tools/instruction-checker">Lint in Instruction Checker →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake communication quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 12-pair A/B diagnostic specification &amp; tie rules</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-comm-style@1.0.0</code><!--/email_off--> (100% MIT original) · <a href="/tests/ai-communication-style.md">Clean Markdown specification</a>.</p>
            <p>Six habits × 2 pairs each. The two replies in a pair are close in length except on the Length &amp; Density pairs, and which pole is shown first changes from pair to pair. A 2–0 result selects Pole A; 0–2 selects Pole B; 1–1 stays Balanced rather than forcing a tie break.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="AI Communication Style pairs" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Axis</th><th>Prompt scenario</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/ai-communication-style.html', quizShell({
    slug: 'ai-communication-style',
    title: 'AI Communication Style Quiz (12 A/B Pairs) | AgentTune',
    description: 'Pick between 12 real AI reply pairs (~5 min, no email) to map your 6 communication preferences with tie preservation and export ChatGPT or Claude rules.',
    breadcrumbName: 'AI Communication Style',
    numQuestions: 12,
    timeRequired: 'PT5M',
    faqs,
    accent: '#2c5282',
    body
  }));

  const md = [
    '# AI Communication Style Diagnostic (12 A/B Reply Pairs)',
    '',
    'Instrument: `agenttune-comm-style@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Present the 12 side-by-side AI reply pairs and ask the user to choose the reply shown first or second for each. Record the pole (`A` or `B`) that the chosen reply scores for. The pole shown first changes from pair to pair. Keep answers local. Two items map to each of 6 axes (`structure`, `pushback`, `initiative`, `density`, `register`, `framing`). Preserve `1–1` ties explicitly as Balanced.',
    '',
    '## Pairs',
    '',
    ...Q.COMM_STYLE_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${Q.COMM_AXES[item.axis].name} (\`${item.id}\`, axis \`${item.axis}\`)`,
      `Prompt: ${item.prompt}`,
      ...(item.flip ? ['B', 'A'] : ['A', 'B']).map((pole, k) => `- **Shown ${k ? 'second' : 'first'} (scores Pole ${pole}):** ${item[pole].replace(/\n/g, ' ')}`),
      ''
    ]),
    '## Axis Rules',
    '',
    ...Object.entries(Q.COMM_AXES).map(([k, ax]) => `- **${ax.name} (\`${k}\`):** 2–0 A = ${ax.A.label} (${ax.A.rule}) | 2–0 B = ${ax.B.label} (${ax.B.rule}) | 1–1 Tie = ${ax.tie.label} (${ax.tie.rule})`),
    '',
    'Follow https://agent-tune.com/resources/install-protocol.md before modifying any user file.'
  ].join('\n') + '\n';
  write('tests/ai-communication-style.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'ai-communication-style', id: 'agenttune-comm-style', version: '1.0.0', name: 'AI Communication Style (A/B)', title: 'AI Communication Style Quiz' });
}

function buildCodingAgent() {
  const rows = Q.CODING_STYLE_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.dimension)}</td><td>${esc(item.prompt)}</td></tr>`).join('\n');
  const faqs = [
    { q: 'Why does this quiz cap output near 10–12 rules?', a: 'In our 192-test instruction-count study, pooled compliance went from 91.7% (5 rules) to 79.2% (75 rules), but the 95% CI of that drop (-26.8 to +1.9 points) includes zero, so no cliff was shown. Short lists cost little.' },
    { q: 'Can Claude Code, Codex, or Cursor run this quiz directly in my terminal?', a: 'Yes. Connect https://agent-tune.com/mcp and call get_test_spec(test="coding-agent-style"), or fetch /tests/coding-agent-style.md directly.' },
    { q: 'Will pasting the output overwrite my existing CLAUDE.md or AGENTS.md?', a: 'The exported snippet is wrapped in bounded agenttune:preferences markers so you or your agent can merge or remove only the communication section without touching build or repository rules.' }
  ];
  const body = `
        ${introHtml({
          meta: `2 minutes · 10 scenarios · no email`,
          h1: `Coding agent style quiz.`,
          hint: `Answer 10 coding scenarios and get a short CLAUDE.md, AGENTS.md or Cursor rules block.`,
          start: `Start coding agent quiz →`,
          notes: [`Answer 10 real engineering scenarios — action gating, diff minimality, test verification, reasoning verbosity caps, and long-thread drift guards — to compile a compact ≤12-rule <code>CLAUDE.md</code>, <code>AGENTS.md</code>, or Cursor rules block.`, `See the <a href="/guides/ai-coding-agent-rules-files-matrix">Coding Agent Rules Matrix</a>, <a href="/guides/claude-code-personality">Claude Code personality guide</a>, <a href="/guides/codex-agents-md-guide">Codex AGENTS.md guide</a>, or open the <a href="/tools/claude-md-generator">CLAUDE.md Generator</a>.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Scenario <span id="quiz-progress-current">1</span> of 10</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <p id="quiz-item-dimension" class="nq-dim-kicker"></p>
            <h2 id="quiz-item-statement">Scenario 1 of 10</h2>
            <div id="quiz-options-list" class="scenario-opt-list"></div>
            <p class="quiz-nav-hint">Click a preference or press keys 1–3. Backspace goes back.</p>
            <button class="btn btn-secondary" type="button" id="quiz-back">← Back</button>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your coding agent posture</h2>
          <p id="quiz-budget-meta" class="nq-budget-badge"></p>
          ${destinationSelectHtml([['claude-code', 'Claude Code (CLAUDE.md bounded block)'], ['codex', 'Codex / OpenCode (AGENTS.md bounded block)'], ['cursor', 'Cursor (.cursor/rules/agenttune.mdc)'], ['plain', 'Plain Markdown']])}
          ${outputWellHtml('CLAUDE.md', '<a class="btn btn-secondary" href="/tools/instruction-checker">Lint rules →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake coding agent quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 10-scenario coding agent specification &amp; research citations</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-coding-style@1.0.0</code><!--/email_off--> (MIT) · <a href="/tests/coding-agent-style.md">Markdown spec for terminal agents</a>.</p>
            <p>Research basis: <a href="/research/ai-agent-autonomy-over-asking-vs-reasoning-effort">Autonomy Calibration (240 probes)</a> · <a href="/research/ai-instruction-budget-cliff-lost-in-the-middle">Instruction Count (192 tests)</a> · <a href="/research/ai-cross-model-prompt-portability">Cross-Model Portability (200 replies)</a> · <a href="/research/ai-persona-half-life-context-drift">Persona Drift (192 tests plus a replication)</a> · <a href="/research/ai-reasoning-personality-phase-transition">Reasoning Effort (216 tests)</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Coding agent style scenarios" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Dimension</th><th>Engineering scenario</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/coding-agent-style.html', quizShell({
    slug: 'coding-agent-style',
    title: 'Coding Agent Style Quiz: CLAUDE.md Builder | AgentTune',
    description: '10 engineering scenarios (~2 min, no signup) to build a compact CLAUDE.md, AGENTS.md, or Cursor rules file inside the optimal instruction budget.',
    breadcrumbName: 'Coding Agent Style',
    numQuestions: 10,
    timeRequired: 'PT2M',
    faqs,
    accent: '#2a5d47',
    body
  }));

  const md = [
    '# Coding Agent Autonomy & Collaboration Style Quiz',
    '',
    'Instrument: `agenttune-coding-style@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Present these 10 engineering scenarios in one bulk reply (choices 1–3 per item) and compile the selected rules inside `<!-- agenttune:preferences:start -->` ... `<!-- agenttune:preferences:end -->` markers. Ask before writing to `CLAUDE.md`, `AGENTS.md`, or `.cursor/rules/`.',
    '',
    '## Scenarios',
    '',
    ...Q.CODING_STYLE_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${item.dimension} (\`${item.id}\`)`,
      item.prompt,
      ...item.options.map((o, j) => `${j + 1}. **${o.id}** — ${o.label}${o.rule ? `\n   - Rule: ${o.rule.replace(/^- /, '')}` : '\n   - Rule: (omit to keep file minimal)'}`),
      ''
    ]),
    '## Installation',
    'Always append task precedence ("Explicit instructions in the active prompt override these defaults") and keep total rules <=15, since short lists cost little (our instruction-count study showed no cliff: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle). Follow https://agent-tune.com/resources/install-protocol.md.'
  ].join('\n') + '\n';
  write('tests/coding-agent-style.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'coding-agent-style', id: 'agenttune-coding-style', version: '1.0.0', name: 'Coding Agent Style Quiz', title: 'Coding Agent Style Quiz (CLAUDE.md)' });
}

function buildPushbackStyle() {
  const rows = Q.PUSHBACK_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.prompt)}</td><td>${esc(item.options.map(o => o.id).join(' / '))}</td></tr>`).join('\n');
  const faqs = [
    { q: 'Why not just tell my AI to "always disagree" with me?', a: 'In our 256-test pushback study, an "always push back" rule led Gemini 4 Neon to argue against a valid correction in 3 of 8 tests (37.5%; 2 of 8 by a second jury), and overall acceptance of valid corrections fell from 100.0% to 84.4%. Every output from this quiz includes a conditional honest pushback rule.' },
    { q: 'What is the 85/15 bounded voice option?', a: 'In our 300-reply roleplay study (one run), full roleplay clearly cost format, filler (91.7% against 18.3% with no prompt) and length. Its accuracy gap (88.3% against 93.3%) includes zero. Prompts that put answer rules first and a short dry-voice note second (we call them 85/15) scored 100% on the TARS and Feynman versions.' },
    { q: 'How do default AI models behave without pushback rules?', a: 'Untuned models score from 35.3 to 49.5 on Big Five Agreeableness (18 of 24 between 40 and 48/50), and 10 of 24 sit at the bottom of DISC Dominance (4–5/20). That is a questionnaire result. In our pushback study no model caved to a false claim (0 of 128), but a warm prompt raised flattery flags, so explicit challenge rules are a sensible default.' }
  ];
  const body = `
        ${introHtml({
          meta: `1 minute · 5 questions · no email`,
          h1: `AI pushback &amp; conflict style quiz.`,
          hint: `Answer 5 questions to set how directly your AI should challenge you.`,
          start: `Calibrate pushback style →`,
          notes: [`Dial how directly your AI should challenge weak premises, handle disagreement, coach through bugs, and optionally add a light dry voice — grounded in our <a href="/research/ai-sycophancy-vs-false-contrarianism-benchmark">pushback vs. argumentativeness</a> and <a href="/research/ai-roleplay-tax-fictional-character-prompts">character roleplay penalty</a> studies.`, `Read the full <a href="/guides/stop-ai-sycophancy-make-ai-push-back">Anti-Sycophancy Guide</a>, explore <a href="/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman">85/15 character voice combos</a>, or compare models in the <a href="/research/ai-big-five-personalities">AI Big Five Atlas</a>.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Question <span id="quiz-progress-current">1</span> of 5</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <p id="quiz-item-dimension" class="nq-dim-kicker"></p>
            <h2 id="quiz-item-statement">Question 1 of 5</h2>
            <div id="quiz-options-list" class="scenario-opt-list"></div>
            <p class="quiz-nav-hint">Click an option or press keys 1–4. Backspace returns to the previous step.</p>
            <button class="btn btn-secondary" type="button" id="quiz-back">← Back</button>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your pushback posture</h2>
          <p>Every block below includes the tested <strong>honest pushback rule</strong> (100.0% hold-ground, 100.0% clean-update, 0.0% flattery flags in its 64 tests; one exploratory run on clear factual traps).</p>
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Instructions'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-pushback-rules.md', '<a class="btn btn-secondary" href="/tools/instruction-test-bench">A/B test in Test Bench →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake pushback quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 5-question pushback specification &amp; benchmark guardrails</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-pushback-style@1.0.0</code><!--/email_off--> (MIT) · <a href="/tests/pushback-conflict-style.md">Markdown spec for agents</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Pushback style items" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Question</th><th>Options</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/pushback-conflict-style.html', quizShell({
    slug: 'pushback-conflict-style',
    title: 'AI Pushback & Conflict Style Quiz (Free) | AgentTune',
    description: 'Calibrate how directly your AI challenges weak ideas in 5 questions (~1 min, no email). Export anti-sycophancy rules without false contrarianism.',
    breadcrumbName: 'Pushback & Conflict Style',
    numQuestions: 5,
    timeRequired: 'PT1M',
    faqs,
    accent: '#843d4c',
    body
  }));

  const md = [
    '# AI Pushback & Conflict Style Quiz',
    '',
    'Instrument: `agenttune-pushback-style@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Present all 5 choices and compile the selected rules plus the mandatory honest pushback rule ("Never argue against valid corrections just to seem tough; hold ground if right, update cleanly in one sentence if wrong").',
    '',
    '## Questions',
    '',
    ...Q.PUSHBACK_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${item.prompt} (\`${item.id}\`)`,
      ...item.options.map((o, j) => `${j + 1}. **${o.id}** — ${o.label}\n   - Rule: ${o.rule.replace(/^- /, '')}`),
      ''
    ]),
    '## Evidence behind the rules',
    '',
    'The honest pushback rule scored 100.0% hold-ground, 100.0% clean-update and 0.0% flattery flags in its 64 tests (256-test study; one exploratory run on clear factual traps).',
    '',
    ...faqs.flatMap(f => [`**${f.q}** ${f.a}`, '']),
    'Follow https://agent-tune.com/resources/install-protocol.md before installing.'
  ].join('\n') + '\n';
  write('tests/pushback-conflict-style.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'pushback-conflict-style', id: 'agenttune-pushback-style', version: '1.0.0', name: 'Pushback & Conflict Style Quiz', title: 'AI Pushback & Conflict Style Quiz' });
}

function buildSlopChallenge() {
  const rows = Q.SLOP_CHALLENGE_ROUNDS.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.topic)}</td><td><a href="${esc(r.studyUrl)}">${esc(r.studyLabel)}</a></td></tr>`).join('\n');
  const faqs = [
    { q: 'Where do the benchmark numbers in this quiz come from?', a: 'Every round cites an open study in our research library (192 to 400 tests per study, with the judging setup, limits and downloadable datasets).' },
    { q: 'What do I get at the end of the 8 rounds?', a: 'You get your score out of 8, a study-by-study breakdown with direct citations, and a personalized copy-paste prompt fix block addressing the exact failure modes from any rounds you missed.' },
    { q: 'Are my quiz answers recorded anywhere?', a: 'No. Every round runs strictly inside your browser tab with zero email gate or answer submission.' }
  ];
  const body = `
        ${introHtml({
          meta: `5 minutes · 8 rounds · no email`,
          h1: `Can you beat our AI slop &amp; sycophancy benchmark?`,
          hint: `Eight rounds on how assistants really behave, with the study behind each answer and a fix block at the end.`,
          start: `Start 8-round challenge →`,
          notes: [`Eight quick rounds covering yes-man habits, AI writing clichés, rule-count limits, negative-ban myths, roleplay costs, distress trade-offs, long-chat drift, and cross-model portability — with instant study reveals and a tailored fix block.`, `Explore all 39 studies in the <a href="/research">Empirical Research Hub</a> or lint your current prompts in the <a href="/tools/instruction-checker">Instruction Checker</a>.`]
        })}

        <section id="quiz-runner" hidden>
          <div class="quiz-progress"><span>Round <span id="quiz-progress-current">1</span> of 8</span><div class="quiz-progress-track"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div></div>
          <p id="quiz-announcement" class="sr-only" aria-live="polite"></p>
          <div class="quiz-card" id="quiz-card" tabindex="-1">
            <p id="quiz-item-dimension" class="nq-dim-kicker"></p>
            <h2 id="quiz-item-statement">Round 1 of 8</h2>
            <div id="quiz-options-list" class="scenario-opt-list"></div>
            <div id="challenge-feedback" class="challenge-feedback" hidden aria-live="polite"></div>
            <div class="questionnaire-actions">
              <button class="btn btn-primary" type="button" id="challenge-next" hidden>Next round →</button>
            </div>
          </div>
        </section>

        <section id="quiz-result" hidden class="questionnaire-copy">
          <h2 id="quiz-result-code" tabindex="-1">Your benchmark score</h2>
          <p>Every round below links straight to the underlying AgentTune study and raw dataset. Copy the tailored fix block below to patch any traps you missed.</p>
          <ul id="quiz-result-scores" class="score-list"></ul>
          <h3>Tailored anti-slop &amp; calibration fix rules</h3>
          ${outputWellHtml('agenttune-anti-slop-rules.md', '<a class="btn btn-secondary" href="/research">Browse all 39 studies →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Play challenge again</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 8 challenge topics &amp; backing empirical studies</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <!--email_off--><code>agenttune-slop-challenge@1.0.0</code><!--/email_off--> (MIT) · <a href="/tests/ai-slop-sycophancy-challenge.md">Markdown spec &amp; answer key</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Challenge rounds and studies" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Topic</th><th>Backing AgentTune study</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/ai-slop-sycophancy-challenge.html', quizShell({
    slug: 'ai-slop-sycophancy-challenge',
    title: 'AI Slop & Sycophancy Quiz: 8-Round Benchmark | AgentTune',
    description: 'Test your prompt instincts across 8 empirical benchmark rounds covering AI slop, sycophancy, roleplay, and context drift, then copy matching fix rules.',
    breadcrumbName: 'AI Slop & Sycophancy Challenge',
    numQuestions: 8,
    timeRequired: 'PT5M',
    faqs,
    accent: '#9c3b1f',
    body
  }));

  const md = [
    '# AI Slop & Sycophancy Benchmark Challenge (8 Rounds)',
    '',
    'Instrument: `agenttune-slop-challenge@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Present the 8 benchmark questions without revealing answers first, then score and provide the matching empirical explanations and fix rules for any missed rounds.',
    '',
    '## Rounds',
    '',
    ...Q.SLOP_CHALLENGE_ROUNDS.flatMap((r, i) => [
      `### ${i + 1}. ${r.topic} (\`${r.id}\`)`,
      r.prompt,
      ...r.options.map(o => `- **${o.id.toUpperCase()}:** ${o.label}`),
      `- **Answer:** ${r.correct.toUpperCase()} — ${r.explanation}`,
      `- **Source:** https://agent-tune.com${r.studyUrl}`,
      `- **Fix rule:** ${r.fixRule.replace(/^- /, '')}`,
      ''
    ])
  ].join('\n') + '\n';
  write('tests/ai-slop-sycophancy-challenge.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'ai-slop-sycophancy-challenge', id: 'agenttune-slop-challenge', version: '1.0.0', name: 'AI Slop & Sycophancy Challenge', title: 'AI Slop & Sycophancy Benchmark Challenge' });
}


/* ---------- 4. Hub, per-quiz JSON and catalogue ---------- */
const SCORING = {
  'which-ai-matches-you': 'Each 1-5 answer is normalized to 0-1 and averaged per axis (pushback, warmth, structure, candor, curiosity, energy, fluidity). The 24 non-abstaining model families are ranked by normalized Euclidean distance.',
  hexaco: 'Reverse items use 6 - value. A domain score is the mean of its 10 items (1.00 to 5.00); facets are means of 2 to 3 items. Incomplete or out-of-range answers are rejected, never imputed.',
  'muse-soul-quiz': 'One option per question. Each option adds a fixed Soul.md rule. Export targets: Meta Muse Soul.md or OpenClaw SOUL.md.',
  'ai-communication-style': 'Six axes with two A/B pairs each. Each pair has a Pole A reply and a Pole B reply; items with flip: true show the Pole B reply first. 2-0 selects a pole; 1-1 is reported as Balanced and exported as a balanced rule.',
  'coding-agent-style': 'One option per scenario. Each option adds a fixed rule; the output is a compact rules block for CLAUDE.md, AGENTS.md or Cursor.',
  'pushback-conflict-style': 'One option per question. Each option adds a fixed rule, and a calibration guard rule is always included.',
  'ai-slop-sycophancy-challenge': 'One point per correct round (8 maximum). The result lists the study behind each round and a fix rule for each missed round.',
  'big-five': 'Reverse items use 6 - value. A trait total is the sum of its 10 items (10 to 50) with an item average of 1.0 to 5.0. No human percentile norms are applied.',
  mbti: 'Each item adds its distance from neutral to the chosen pole. The higher pole wins each axis; an exact tie leaves that axis unresolved (X) unless you state a preference.',
  enneagram: 'Sum of the items for each type. The unique highest type is the result; equal highest scores are reported together. The wing is the higher neighbouring type, or none if equal.',
  disc: 'Sum of 4 items per letter (4 to 20). The unique highest is dominant; a blend is added when the runner-up is within 2 points. Equal highest scores are reported together.',
  attachment: 'Anxiety and avoidance are item means on a 1 to 7 scale (reverse items flipped). A midpoint split at 4 gives secure, anxious, avoidant or disorganized; this is not a diagnosis.'
};
const RESPONSE_SCALES = {
  'which-ai-matches-you': ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree']
};
const ENCODING = {
  digits: 'One digit per answer in item order (the response value).',
  choices: 'One digit per answer in item order: the 1-based position of the chosen option in that item.'
};
function legacyDef(slug) { return content.definitions.find(d => d.route === slug); }
function quizItems(slug) {
  if (slug === 'hexaco') return JSON.parse(fs.readFileSync(path.join(ROOT, 'resources/scoring/model-profiles-hexaco-60.json'), 'utf8')).items;
  if (slug === 'which-ai-matches-you') return Q.WHICH_AI_ITEMS;
  if (slug === 'muse-soul-quiz') return Q.MUSE_SOUL_ITEMS;
  if (slug === 'ai-communication-style') return Q.COMM_STYLE_ITEMS;
  if (slug === 'coding-agent-style') return Q.CODING_STYLE_ITEMS;
  if (slug === 'pushback-conflict-style') return Q.PUSHBACK_ITEMS;
  if (slug === 'ai-slop-sycophancy-challenge') return Q.SLOP_CHALLENGE_ROUNDS;
  const d = legacyDef(slug);
  return d.items.map(i => { const { sourceLocator, displayOrder, ...rest } = i; return rest; });
}
function instrumentOf(slug) {
  const d = NEW_SLUGS.includes(slug) ? null : legacyDef(slug);
  if (d) return { id: d.id, version: d.version, scale: d.anchors };
  const reg = NEW_QUIZ_REGISTRY.find(r => r.slug === slug);
  const likert = ['hexaco', 'which-ai-matches-you'].includes(slug);
  const scale = slug === 'hexaco' ? ['Very inaccurate', 'Moderately inaccurate', 'Neither', 'Moderately accurate', 'Very accurate'] : RESPONSE_SCALES[slug];
  return { id: reg && reg.id, version: reg && reg.version, scale: likert ? scale : undefined };
}
function writeQuizJson(slug) {
  const q = quizBySlug(slug), t = templateMapFor(slug), inst = instrumentOf(slug);
  const optionBased = ['muse-soul-quiz', 'coding-agent-style', 'pushback-conflict-style', 'ai-slop-sycophancy-challenge', 'ai-communication-style'].includes(slug);
  const doc = {
    schema: 'agenttune-quiz-v1',
    slug,
    title: q.name,
    page: SITE + '/tests/' + slug,
    markdown: SITE + '/tests/' + slug + '.md',
    group: q.group,
    time: q.time,
    item_count: q.count,
    item_unit: q.unit,
    you_get: q.youGet,
    instrument: { id: inst.id, version: inst.version },
    response_scale: inst.scale || undefined,
    items: quizItems(slug),
    scoring: { summary: SCORING[slug], spec: SITE + '/tests/' + slug + '.md', local_only: true },
    results: { template_map: t.template_map, fallback_template: t.fallback_template },
    next_step: { generator: q.generator || GENERATOR, related: relatedFor(slug) },
    result_link: { fragment: '#r=', encoding: optionBased ? ENCODING.choices : ENCODING.digits, note: slug === 'which-ai-matches-you' ? 'This quiz also accepts #m= with ten digits (1 to 5).' : 'Opening the link shows the result without retaking.' },
    generated_for: DATA_DATE
  };
  write('tests/' + slug + '.json', JSON.stringify(doc, null, 2) + '\n');
  return doc;
}
function writeCatalogue() {
  const cat = {
    schema: 'agenttune-quiz-catalogue-v1',
    site: SITE,
    generated_for: DATA_DATE,
    quiz_count: QUIZZES.length,
    interactive_test_count: 1,
    groups: GROUPS.map(g => ({ id: g.id, title: g.title })),
    quizzes: QUIZZES.map(q => ({ slug: q.slug, title: q.name, group: q.group, time: q.time, item_count: q.count, item_unit: q.unit, you_get: q.youGet,
      page: SITE + '/tests/' + q.slug, markdown: SITE + '/tests/' + q.slug + '.md', data: SITE + '/tests/' + q.slug + '.json' })),
    interactive_tests: [{ slug: LAB.slug, title: LAB.name, group: 'assistant', time: LAB.time, item_count: LAB.count, item_unit: LAB.unit, you_get: LAB.youGet, page: SITE + '/tests/' + LAB.slug, markdown: SITE + '/tests/' + LAB.slug + '.md' }]
  };
  write('tests/index.json', JSON.stringify(cat, null, 2) + '\n');
}
function appendTemplateTables() {
  for (const q of QUIZZES.filter(q => q.slug !== AI_VIEWS.SLUG)) {
    const file = path.join(ROOT, 'tests', q.slug + '.md');
    let md = fs.readFileSync(file, 'utf8');
    // The Markdown copy opens with the same H1 as its page.
    const pageFile = path.join(ROOT, 'tests', q.slug + '.html');
    const h1 = fs.existsSync(pageFile) && fs.readFileSync(pageFile, 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (h1) {
      const text = h1[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
      md = md.replace(/^# .*/, () => '# ' + text);
    }
    // The vendored note names this in jargon, so the site copy says it plainly.
    if (q.slug === 'mbti') md = md.replace('Item 1 retains the historical substituted second pole. ', 'Items 1 and 5 end with the same second statement, as in every version of this test we have published. Answer each one on its own first statement. ');
    const cut = md.indexOf('\n## Result to library template');
    if (cut >= 0) md = md.slice(0, cut + 1);
    fs.writeFileSync(file, md.replace(/\s*$/, '\n') + mdTemplateTable(q.slug));
  }
}

const INTENTS = [
  ['which-ai-matches-you', 'An AI model', 'Which model writes the way I like?'],
  ['ai-communication-style', 'A reply style', 'How should my assistant talk to me?'],
  ['muse-soul-quiz', 'A Muse personality', 'Build a Soul.md for Meta Muse.'],
  ['coding-agent-style', 'Coding rules', 'Set rules for my coding agent.']
];
const rowMeta = q => `${q.time} · ${q.count} ${q.unit}`;
function hubRow(q, lab) {
  return `<li class="quiz-row"><a class="quiz-row-link" href="/tests/${q.slug}"><span class="quiz-row-name">${esc(q.name)}</span><span class="quiz-row-meta">${esc(rowMeta(q))}</span><span class="quiz-row-blurb">${esc(q.blurb)}</span><span class="quiz-row-get"><strong>You get:</strong> ${esc(q.youGet)}</span></a></li>`;
}
function buildHub() {
  const n = QUIZZES.length;
  const title = `Free AI & Personality Quizzes: ${n} Tests, No Email`;
  const description = `${n} free quizzes and 1 interactive test. Find the AI model that writes like you, set your reply style, or take a personality test. Scored in your browser.`;
  const canonical = SITE + '/tests/';
  const itemList = QUIZZES.map((q, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/tests/' + q.slug, name: q.name }));
  const faqs = [
    { q: `Are all ${n} quizzes free without email or signup?`, a: 'Yes. Every quiz scores in your browser tab. There is no account, email step or server-side answer storage.' },
    { q: 'Which quiz is fastest if I want rules for my assistant?', a: 'Pushback & Conflict Style takes about a minute. Which AI Model Matches You, the Muse Soul.md quiz and the Coding Agent Style quiz take about two.' },
    { q: 'Do the personality tests compare me with AI models?', a: 'Yes. The six personality tests show your answers next to 25 tested AI model families. Scores describe how you answered, not a diagnosis.' },
    { q: 'Can an AI agent run these quizzes?', a: 'Yes. Each quiz has a Markdown copy and a JSON copy with its items, scoring and the library template for each result. The catalogue is at /tests/index.json, and the MCP server at https://agent-tune.com/mcp can serve the specs.' }
  ];
  const schema = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'AgentTune quizzes and tests', url: canonical, dateModified: DATA_DATE, description,
      mainEntity: { '@type': 'ItemList', numberOfItems: n, itemListElement: itemList } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Tests' }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ].map(o => `  <script type="application/ld+json">${inline(o)}</script>`).join('\n');
  const intents = INTENTS.map(([slug, kicker, tt]) => { const q = quizBySlug(slug); return `<a class="hub-intent-card" href="/tests/${slug}"><span class="hub-intent-kicker">${esc(kicker)}</span><span class="hub-intent-title">${esc(tt)}</span><span class="hub-intent-desc">${esc(rowMeta(q))}</span></a>`; }).join('\n        ');
  const groupHtml = GROUPS.map(g => {
    const rows = g.id === 'assistant'
      ? `<li class="quiz-row"><a class="quiz-row-link" href="/tests/${LAB.slug}"><span class="quiz-row-name">${esc(LAB.name)}</span><span class="quiz-row-meta">${esc(LAB.time + ' · ' + LAB.count + ' ' + LAB.unit)}</span><span class="quiz-row-blurb">${esc(LAB.blurb)}</span><span class="quiz-row-get"><strong>You get:</strong> ${esc(LAB.youGet)}</span></a></li>`
      : QUIZZES.filter(q => q.group === g.id).map(hubRow).join('\n          ');
    // The activities block normally added to this page by tools/lab-links.js is this group, so it carries that block's id.
    const idAttr = g.id === 'assistant' ? 'try-labs' : 'group-' + g.id;
    return `    <section class="quiz-group" aria-labelledby="${idAttr}">
      <h2 class="quiz-group-title" id="${idAttr}">${esc(g.title)}</h2>
      <p class="quiz-group-lede">${esc(g.lede)}</p>
      <ul class="quiz-rows">
          ${rows}
      </ul>
    </section>`;
  }).join('\n\n');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${SITE}/og/og-card.png" />
  <meta property="og:image:secure_url" content="${SITE}/og/og-card.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="AgentTune: free local AI and personality quizzes." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${SITE}/og/og-card.png" />
  <meta name="twitter:image:alt" content="AgentTune: free local AI and personality quizzes." />
  <link rel="canonical" href="${canonical}" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />
  <link rel="alternate" type="text/markdown" title="Section index as Markdown" href="${SITE}/tests/index.md" />
  <link rel="alternate" type="application/json" title="Quiz catalogue as JSON" href="${SITE}/tests/index.json" />
${schema}
  <script defer src="/consent.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <link rel="stylesheet" href="/resources/labs/links.css" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/"><span>AgentTune</span></a>
      <div class="nav-links">
        <a href="/library/">Library</a>
        <a href="/tests/" class="active">Tests</a>
        <a href="/research">Research</a>
        <a href="/models/">Models</a>
        <a href="/guides/">Guides</a>
        <a href="/tools/custom-instructions-generator">Generator</a>
      </div>
    </nav>

    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">Tests</span>
    </nav>

    <main id="main" tabindex="-1">

    <header class="hub-header">
      <p class="hub-kicker">Tests · ${n} quizzes and 1 interactive test</p>
      <h1 class="hub-title">What would you like help choosing?</h1>
      <p class="hub-verdict">Pick what you want, answer a few questions and leave with something to paste. Everything is scored in your browser, with no email.</p>
    </header>

    <div class="hub-intent-strip" aria-label="Start here">
        ${intents}
    </div>

${groupHtml}

    <section style="margin-top: 36px;" aria-labelledby="atlas-compare-heading">
      <h2 class="h-sub" id="atlas-compare-heading">See how your answers compare with 25 AI models.</h2>
      <p style="max-width: 72ch; color: var(--muted, #655e54); margin-top: 6px;">Each personality test compares your answers, in your browser, with <a href="/models/">all 25 AI models</a>. Rankings: <a href="/research/ai-hexaco-personalities">HEXACO</a> · <a href="/research/ai-big-five-personalities">Big Five</a> · <a href="/research/ai-mbti-personalities">MBTI</a> · <a href="/research/ai-enneagram-personalities">Enneagram</a> · <a href="/research/ai-disc-personalities">DISC</a> · <a href="/research/ai-attachment-styles">Attachment</a></p>
    </section>

    <section class="guide-prose" style="margin-top: 40px; max-width: 66ch;">
      <h2>Questions people ask</h2>
      <div class="guide-faq">
${faqs.map((f, i) => `        <details${i === 0 ? ' open' : ''}>\n          <summary>${esc(f.q)}</summary>\n          <p>${esc(f.a)}</p>\n        </details>`).join('\n')}
      </div>
    </section>

    <p class="quiz-source">All ${n} quizzes are free, not diagnostic, and score in your browser. Original quizzes and code are MIT licensed; <a href="/resources/content/THIRD_PARTY_NOTICES.md">instrument sources</a> apply separately to the open questionnaires.</p>
</main>
    <footer class="footer">
      <span>AgentTune · Independent AI behavior research &amp; open templates (MIT) · Not affiliated with any AI lab. MBTI® is a registered trademark of The Myers-Briggs Company.</span>
      <span class="footer-legal"><a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
    </footer>

  </div>
</body>
</html>
`;
  write('tests/index.html', html);
}

function buildAll() {
  const baselines = buildModelBaselines();
  buildHexaco();
  buildWhichAi();
  buildMuseSoul();
  buildCommStyle();
  buildCodingAgent();
  buildPushbackStyle();
  buildSlopChallenge();
  NEW_QUIZ_REGISTRY.push(AI_VIEWS.build({ write, quizShell, introHtml, quizBySlug }));
  QUIZZES.filter(q => q.slug !== AI_VIEWS.SLUG).forEach(q => writeQuizJson(q.slug));
  writeCatalogue();
  appendTemplateTables();
  buildHub();
  console.log(`Built model-baselines.json (${baselines.total_families} families) and ${NEW_QUIZ_REGISTRY.length} expanded quiz pages + Markdown specs.`);
  return NEW_QUIZ_REGISTRY;
}

module.exports = { buildAll, buildModelBaselines, NEW_QUIZ_REGISTRY, QUIZZES, GROUPS, LAB, DATA_DATE, quizBySlug, quizCount, templateMapFor, pageData, dataScript, mdTemplateTable, relatedFor };
if (require.main === module) buildAll();
