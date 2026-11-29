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

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inline = x => JSON.stringify(x).replace(/</g, '\\u003c');
const r2 = n => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) / 100 : null);

function write(rel, content) {
  const dest = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content);
}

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
function quizShell({ slug, title, description, breadcrumbName, numQuestions, timeRequired, faqs, extraScripts = [], body, accent = '#9c3b1f' }) {
  const route = '/tests/' + slug;
  const canonical = SITE + route;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Quiz',
        name: title.replace(/\s*\|\s*AgentTune$/, ''),
        url: canonical,
        description,
        inLanguage: 'en',
        numberOfQuestions: numQuestions,
        timeRequired,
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
  const scripts = [
    '<script src="/quiz-utils.js" fetchpriority="low"></script>',
    ...extraScripts,
    '<script src="/resources/scoring/new-quiz-scorers.js" fetchpriority="low"></script>',
    '<script src="/resources/tools/new-quizzes-ui.js" fetchpriority="low"></script>'
  ].join('\n  ');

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
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}/og/og-card.png" />
  <link rel="alternate" type="text/markdown" title="Questionnaire specification as Markdown" href="${canonical}.md" />
  <link rel="help" type="text/markdown" title="Agent resource index" href="${SITE}/llms.txt" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
  <style>:root { --lib-accent: ${accent}; }</style>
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
      <div id="nq-app" data-quiz-kind="${esc(slug)}">
${body}
      </div>
      ${faqHtml}
    </main>
    <footer class="footer">
      <span>Code &amp; original templates: MIT · <a href="/resources/content/THIRD_PARTY_NOTICES.md">Notices</a> · <a href="/about">About</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
      <a href="/tests/">← All 12 free tests</a>
    </footer>
  </div>
  ${scripts}
</body>
</html>
`;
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
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">Six Factors · 60 Items · ~7 Min · No Email</p>
          <h1 class="h-hero">Free HEXACO-60 personality test.</h1>
          <p class="lede">Measure Honesty-Humility, Emotionality, Extraversion, Agreeableness, Conscientiousness, and Openness with 60 public-domain IPIP items — scored locally in your browser and compared live against <a href="/research/ai-hexaco-personalities">25 tested AI model families</a>.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 60 public-domain IPIP-HEXACO statements scored on a 1.00–5.00 scale locally in your tab. Returns all 6 domain means, 24 facet averages, closest matching AI models, and copy-paste communication rules.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Start HEXACO-60 test →</button></div>
          <p class="quiz-intro-hint">Tip: use keys <kbd>1</kbd>–<kbd>5</kbd> to answer fast and <kbd>Backspace</kbd> to go back. Compare AI baselines in the <a href="/research/ai-hexaco-personalities">AI HEXACO Atlas</a> (GPT Terra leads Honesty-Humility at 4.92/5.00 vs. Claude Haiku at 3.89/5.00) or take our shorter <a href="/tests/which-ai-matches-you">2-minute AI Model Match quiz</a>.</p>
        </section>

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
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Personal Preferences'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-hexaco-preferences.md')}
          <details class="lib-disclosure"><summary>View all 24 facet averages &amp; JSON export</summary>
            <ul id="quiz-facet-scores" class="nq-facet-grid"></ul>
            <pre id="quiz-result-json" class="questionnaire-json"></pre>
            <div class="questionnaire-actions">
              <button id="quiz-copy-json" type="button" class="btn btn-secondary">Copy result JSON</button>
              <button id="quiz-download-json" type="button" class="btn btn-secondary">Download JSON</button>
            </div>
          </details>
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake HEXACO-60 test</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: IPIP-HEXACO-60 specification, 60 items &amp; scoring rules</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <code>agenttune-ipip-hexaco60@1.0.0</code> · Public-domain IPIP proxy · Definition SHA-256: <code>${hash.slice(0, 16)}…</code> · <a href="/tests/hexaco.md">Clean Markdown spec</a> · <a href="/research/ai-hexaco-personalities">25-Family AI HEXACO Atlas</a>.</p>
            <p>Reverse items use <code>6 - response</code>. Domain scores are the unweighted arithmetic mean of their 10 items (1.00–5.00). Missing or out-of-range answers return incomplete/invalid with zero imputation.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="IPIP-HEXACO-60 items" tabindex="0">
              <table class="items-table"><thead><tr><th>ID</th><th>Statement</th><th>Domain (Facet)</th><th>Reverse</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  const html = quizShell({
    slug: 'hexaco',
    title: 'Free HEXACO-60 Personality Test: No Email | AgentTune',
    description: 'Free 60-item IPIP-HEXACO personality test (~7 min, no email). Scores Honesty-Humility + 5 traits locally and compares against 25 AI model families.',
    breadcrumbName: 'HEXACO-60',
    numQuestions: 60,
    timeRequired: 'PT7M',
    faqs,
    accent: '#9c3b1f',
    extraScripts: [
      '<script src="/resources/scoring/ai-model-match.js" fetchpriority="low"></script>',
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
  NEW_QUIZ_REGISTRY.push({ slug: 'hexaco', id: 'agenttune-ipip-hexaco60', version: '1.0.0', name: 'HEXACO-60 (IPIP)', title: 'Free HEXACO-60 Personality Test' });
}

function buildWhichAi() {
  const anchors = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];
  const rows = Q.WHICH_AI_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.text)}</td><td>${esc(Object.keys(item.axes).join(', '))}</td></tr>`).join('\n');
  const faqs = [
    { q: 'How does this quiz match me to an AI model?', a: 'Your 10 answers compute a 7-axis target profile (pushback, warmth, structure, candor, curiosity, energy, fluidity) and rank all 24 non-abstaining AI model families from our 25-family Personality Atlas by normalized Euclidean distance. Everything runs locally in your browser.' },
    { q: 'Why is Cohere Command A excluded from top recommendations?', a: 'In our 25-family Atlas, Cohere Command A chose the exact neutral midpoint on 100% of 230 survey items (30.0 across all Big Five domains, 3.00 across HEXACO), so it sits artificially near balanced vectors. We disclose and exclude 100% midpoint abstainers here.' },
    { q: 'Do I have to switch AI subscriptions if another model matches me best?', a: 'No. Alongside your top 3 model matches, the quiz generates a copy-paste custom instructions block you can paste into ChatGPT, Claude, Gemini, Meta Muse, or coding agents to shift your current model toward that style.' }
  ];
  const body = `
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">25-Family Atlas Matcher · 10 Items · ~2 Min · No Email</p>
          <h1 class="h-hero">Which AI model matches your style?</h1>
          <p class="lede">Answer 10 quick preference questions to see which of <a href="/models/">25 tested AI model families</a> (Claude, GPT, Gemini, Grok, Meta Muse, DeepSeek, Qwen, Llama 4, Mistral, and more) naturally align with how you work — plus copy-paste rules to tune any assistant.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 10 questions scored locally against our live 87-checkpoint Personality Atlas. Ranks proprietary and open-weight models by real survey &amp; entropy vectors and builds a ready-to-paste instruction block.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Find my AI model match →</button></div>
          <p class="quiz-intro-hint">Runs 100% locally in your browser (keys <kbd>1</kbd>–<kbd>5</kbd>). Want deeper trait scores first? Try <a href="/tests/hexaco">HEXACO-60</a> or <a href="/tests/big-five">Big Five (IPIP-50)</a>.</p>
        </section>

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
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Personal Preferences'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-ai-match-rules.md', '<button id="quiz-copy-share" type="button" class="btn btn-secondary">Copy share link</button>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake AI match quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 10-item matcher methodology, items &amp; model dataset</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <code>agenttune-ai-match@1.0.0</code> (MIT) · Dataset: <a href="/resources/scoring/model-baselines.json"><code>model-baselines.json</code></a> (25 families, 87 primary checkpoints) · <a href="/tests/which-ai-matches-you.md">Markdown spec</a>.</p>
            <p>Each model's 7 coordinates are normalized across the observed empirical spread in our <a href="/research/ai-personality-rankings">25-Family Atlas</a> (Big Five A/C/O/E, IPIP-HEXACO Honesty-Humility, DISC Dominance, and Big Five Shannon entropy). Share links encode only your 10 digits (<code>#m=...</code>) in the URL fragment, stripped before analytics.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="AI model match items" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Statement</th><th>Mapped axes</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/which-ai-matches-you.html', quizShell({
    slug: 'which-ai-matches-you',
    title: 'Which AI Model Matches Your Style? 2-Min Quiz | AgentTune',
    description: 'Free 2-minute, 10-question quiz matching your communication style against 25 tested AI model families with copy-paste custom instructions.',
    breadcrumbName: 'Which AI Matches You',
    numQuestions: 10,
    timeRequired: 'PT2M',
    faqs,
    accent: '#9c3b1f',
    extraScripts: ['<script src="/resources/scoring/ai-model-match.js" fetchpriority="low"></script>'],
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
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">Meta Muse &amp; OpenClaw · 8 Questions · 90 Seconds · No Email</p>
          <h1 class="h-hero">Meta Muse Soul.md persona quiz.</h1>
          <p class="lede">Pick 8 concrete behavior choices — openings, pushback, autonomy before asking, dry wit, and privacy boundaries — to generate a clean, paste-ready <code>Soul.md</code> file tailored to how you actually use <a href="/guides/muse-personality">Meta Muse</a> or <a href="/guides/openclaw-soul-md-user-md-identity-md">OpenClaw</a>.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 8 scenario choices scored locally in your browser (~90 seconds). Exports a clean <code>Soul.md</code> (or OpenClaw <code>SOUL.md</code>) with explicit guest boundaries and zero personal data uploaded.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Build my Soul.md →</button></div>
          <p class="quiz-intro-hint">Already have a <code>Soul.md</code>? Edit safely with diff preview in the <a href="/tools/muse-soul-md-editor">Muse Soul.md Editor</a>, browse <a href="/guides/muse-soul-md-templates">Muse Soul.md templates</a>, or inspect <a href="/research/what-personality-type-is-muse">Meta Muse's empirical personality profile</a>.</p>
        </section>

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
            <p><strong>Instrument:</strong> <code>agenttune-muse-soul@1.0.0</code> (MIT) · <a href="/tests/muse-soul-quiz.md">Markdown specification for agents</a> · <a href="/guides/muse-personality">Meta Muse personality guide</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Muse Soul.md quiz items" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Prompt</th><th>Choices</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/muse-soul-quiz.html', quizShell({
    slug: 'muse-soul-quiz',
    title: 'Meta Muse Soul.md Quiz: Build Your Persona | AgentTune',
    description: 'Build a custom Meta Muse Soul.md or OpenClaw SOUL.md in 90 seconds (8 questions, no signup). Copy or download a clean persona file matched to how you work.',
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
    { q: 'Why use side-by-side AI reply pairs instead of a human personality quiz?', a: 'Your own personality often differs from the assistant style you want, and our 10,000-sheet MTMM audit showed human personality labels collapse in LLMs. Choosing between real AI replies elicits concrete, testable rules directly.' },
    { q: 'What happens if I pick one A and one B on an axis?', a: 'Exact 1–1 ties are preserved and reported as Balanced rather than forcing an arbitrary pole. Your exported rules use a balanced context-dependent rule for any tied axis.' },
    { q: 'Will the ChatGPT export fit inside the 1,500-character Custom Instructions limit?', a: 'Yes. Selecting the ChatGPT export format keeps the compiled rules strictly at or under 1,500 characters so they paste cleanly without truncation.' }
  ];
  const body = `
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">AI-Native Diagnostic · 12 A/B Reply Pairs · ~3 Min · MIT</p>
          <h1 class="h-hero">AI communication style quiz.</h1>
          <p class="lede">Skip abstract personality labels. Pick which real AI reply you prefer across 12 side-by-side pairs to map 6 concrete habits — answer order, pushback, autonomy, density, register, and framing — and export paste-ready custom instructions.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 12 side-by-side A/B reply comparisons scored locally with zero email. Preserves exact 1–1 ties and compiles tested rules for ChatGPT (≤1,500 chars), Claude, Meta Muse, or coding agents.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Start 12 A/B reply pairs →</button></div>
          <p class="quiz-intro-hint">Keys <kbd>A</kbd>/<kbd>1</kbd> or <kbd>B</kbd>/<kbd>2</kbd> advance cleanly. Grounded in our <a href="/research/does-personality-tuning-change-ai-answers">540-reply behavioral study</a> showing concrete rules outperform bare persona labels.</p>
        </section>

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
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Personal Preferences'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-communication-style.md', '<a class="btn btn-secondary" href="/tools/instruction-checker">Lint in Instruction Checker →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake communication quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 12-pair A/B diagnostic specification &amp; tie rules</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <code>agenttune-comm-style@1.0.0</code> (100% MIT original) · <a href="/tests/ai-communication-style.md">Clean Markdown specification</a>.</p>
            <p>Six orthogonal axes × 2 pairs each. A 2–0 result selects Pole A; 0–2 selects Pole B; 1–1 is reported transparently as Balanced (tied) rather than silently broken.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="AI Communication Style pairs" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Axis</th><th>Prompt scenario</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/ai-communication-style.html', quizShell({
    slug: 'ai-communication-style',
    title: 'AI Communication Style Quiz (12 A/B Pairs) | AgentTune',
    description: 'Pick between 12 real AI reply pairs (~3 min, no email) to map your 6 communication preferences with tie preservation and export ChatGPT or Claude rules.',
    breadcrumbName: 'AI Communication Style',
    numQuestions: 12,
    timeRequired: 'PT3M',
    faqs,
    accent: '#2c5282',
    body
  }));

  const md = [
    '# AI Communication Style Diagnostic (12 A/B Reply Pairs)',
    '',
    'Instrument: `agenttune-comm-style@1.0.0`. Scorer: `1.0.0`. License: MIT.',
    '',
    'Present the 12 side-by-side AI reply pairs and ask the user to choose `A` or `B` for each. Keep answers local. Two items map to each of 6 axes (`structure`, `pushback`, `initiative`, `density`, `register`, `framing`). Preserve `1–1` ties explicitly as Balanced.',
    '',
    '## Pairs',
    '',
    ...Q.COMM_STYLE_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${Q.COMM_AXES[item.axis].name} (\`${item.id}\`, axis \`${item.axis}\`)`,
      `Prompt: ${item.prompt}`,
      `- **Reply A:** ${item.A.replace(/\n/g, ' ')}`,
      `- **Reply B:** ${item.B.replace(/\n/g, ' ')}`,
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
    { q: 'Why does this quiz cap output near 10–12 rules?', a: 'Our 192-probe Instruction Budget Cliff study showed compliance drops from 91.7% (5 rules) to 79.2% (75 rules), with middle rules dropping to 68.8%. Staying concise keeps adherence high.' },
    { q: 'Can Claude Code, Codex, or Cursor run this quiz directly in my terminal?', a: 'Yes. Connect https://agent-tune.com/mcp and call get_test_spec(test="coding-agent-style"), or fetch /tests/coding-agent-style.md directly.' },
    { q: 'Will pasting the output overwrite my existing CLAUDE.md or AGENTS.md?', a: 'The exported snippet is wrapped in bounded agenttune:preferences markers so you or your agent can merge or remove only the communication section without touching build or repository rules.' }
  ];
  const body = `
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">Coding Agents · 10 Scenarios · ~2 Min · MIT</p>
          <h1 class="h-hero">Coding agent style quiz.</h1>
          <p class="lede">Answer 10 real engineering scenarios — action gating, diff minimality, test verification, reasoning verbosity caps, and long-thread drift guards — to compile a compact, budget-safe <code>CLAUDE.md</code>, <code>AGENTS.md</code>, or Cursor rules block.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 10 engineering workflow scenarios grounded in our Wave 1–4 agent studies (Autonomy Calibration, Instruction Budget Cliff, Cross-Model Portability, and Context Drift). Outputs ≤12 bounded rules locally with zero signup.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Start coding agent quiz →</button></div>
          <p class="quiz-intro-hint">See the <a href="/guides/ai-coding-agent-rules-files-matrix">Coding Agent Rules Matrix</a>, <a href="/guides/claude-code-personality">Claude Code personality guide</a>, <a href="/guides/codex-agents-md-guide">Codex AGENTS.md guide</a>, or open the <a href="/tools/claude-md-generator">CLAUDE.md Generator</a>.</p>
        </section>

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
            <p><strong>Instrument:</strong> <code>agenttune-coding-style@1.0.0</code> (MIT) · <a href="/tests/coding-agent-style.md">Markdown spec for terminal agents</a>.</p>
            <p>Research basis: <a href="/research/ai-agent-autonomy-over-asking-vs-reasoning-effort">Autonomy Calibration (240 probes)</a> · <a href="/research/ai-instruction-budget-cliff-lost-in-the-middle">Instruction Budget Cliff (192 probes)</a> · <a href="/research/ai-cross-model-prompt-portability">Cross-Model Portability (200 replies)</a> · <a href="/research/ai-persona-half-life-context-drift">Persona Half-Life (192 probes)</a>.</p>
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
    'Always append task precedence ("Explicit instructions in the active prompt override these defaults") and keep total rules <=15 to stay inside the empirical high-compliance window (https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle). Follow https://agent-tune.com/resources/install-protocol.md.'
  ].join('\n') + '\n';
  write('tests/coding-agent-style.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'coding-agent-style', id: 'agenttune-coding-style', version: '1.0.0', name: 'Coding Agent Style Quiz', title: 'Coding Agent Style Quiz (CLAUDE.md)' });
}

function buildPushbackStyle() {
  const rows = Q.PUSHBACK_ITEMS.map((item, i) => `<tr><td>${i + 1}</td><td>${esc(item.prompt)}</td><td>${esc(item.options.map(o => o.id).join(' / '))}</td></tr>`).join('\n');
  const faqs = [
    { q: 'Why not just tell my AI to "always disagree" with me?', a: 'In our 256-probe pushback benchmark, unconditional "always disagree" prompts caused Gemini 4 Neon to reject valid user corrections 37.5% of the time. Every output from this quiz includes a conditional Calibrated Truth Anchor.' },
    { q: 'What is the 85/15 bounded voice option?', a: 'Our 300-reply Roleplay Tax study found full character roleplay drops factual correctness (93.3% to 88.3%) and bloats fluff to 91.7%. Keeping 85% explicit analytical rules and at most 15% dry voice preserves 100% correctness.' },
    { q: 'How do default AI models behave without pushback rules?', a: 'Untuned frontier models cluster near the top of Big Five Agreeableness (43.7–47.6/50) and the bottom of DISC Dominance (4–5/20), causing them to praise weak premises unless given explicit challenge rules.' }
  ];
  const body = `
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">Anti-Sycophancy · 5 Questions · ~1 Min · MIT</p>
          <h1 class="h-hero">AI pushback &amp; conflict style quiz.</h1>
          <p class="lede">Dial exactly how directly your AI should challenge weak premises, handle disagreement, coach through bugs, and optionally carry an 85/15 bounded voice — without falling into the false-contrarianism trap.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 5 rapid choices (~60 seconds, local scoring, no email) grounded in our 256-probe <a href="/research/ai-sycophancy-vs-false-contrarianism-benchmark">Sycophancy vs. False Contrarianism</a> and 300-reply <a href="/research/ai-roleplay-tax-fictional-character-prompts">Roleplay Tax</a> benchmarks.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Calibrate pushback style →</button></div>
          <p class="quiz-intro-hint">Read the full <a href="/guides/stop-ai-sycophancy-make-ai-push-back">Anti-Sycophancy Guide</a>, explore <a href="/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman">85/15 character voice combos</a>, or compare models in the <a href="/research/ai-big-five-personalities">AI Big Five Atlas</a>.</p>
        </section>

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
          <p>Every block below includes the empirically tested <strong>Calibrated Truth Anchor</strong> (100.0% hold-ground, 100.0% clean-update, 0.0% groveling across 256 probes).</p>
          ${destinationSelectHtml([['plain', 'Plain Markdown'], ['chatgpt', 'ChatGPT Custom Instructions (≤1,500 chars)'], ['claude', 'Claude Personal Preferences'], ['muse', 'Meta Muse Soul.md (bounded)'], ['claude-code', 'CLAUDE.md / AGENTS.md (bounded)'], ['cursor', 'Cursor .mdc rule']])}
          ${outputWellHtml('agenttune-pushback-rules.md', '<a class="btn btn-secondary" href="/tools/instruction-test-bench">A/B test in Test Bench →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Retake pushback quiz</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 5-question pushback specification &amp; benchmark guardrails</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <code>agenttune-pushback-style@1.0.0</code> (MIT) · <a href="/tests/pushback-conflict-style.md">Markdown spec for agents</a>.</p>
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
    'Present all 5 choices and compile the selected rules plus the mandatory Calibrated Truth Anchor guard ("Never argue against valid corrections just to seem tough; hold ground if right, update cleanly in one sentence if wrong").',
    '',
    '## Questions',
    '',
    ...Q.PUSHBACK_ITEMS.flatMap((item, i) => [
      `### ${i + 1}. ${item.prompt} (\`${item.id}\`)`,
      ...item.options.map((o, j) => `${j + 1}. **${o.id}** — ${o.label}\n   - Rule: ${o.rule.replace(/^- /, '')}`),
      ''
    ]),
    'Follow https://agent-tune.com/resources/install-protocol.md before installing.'
  ].join('\n') + '\n';
  write('tests/pushback-conflict-style.md', md);
  NEW_QUIZ_REGISTRY.push({ slug: 'pushback-conflict-style', id: 'agenttune-pushback-style', version: '1.0.0', name: 'Pushback & Conflict Style Quiz', title: 'AI Pushback & Conflict Style Quiz' });
}

function buildSlopChallenge() {
  const rows = Q.SLOP_CHALLENGE_ROUNDS.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.topic)}</td><td><a href="${esc(r.studyUrl)}">${esc(r.studyLabel)}</a></td></tr>`).join('\n');
  const faqs = [
    { q: 'Where do the benchmark numbers in this quiz come from?', a: 'Every round cites an open empirical study from AgentTune\'s Wave 1–4 archive (200 to 400+ probes per study with orthogonal 3-family blind judging and downloadable raw JSON/CSV datasets).' },
    { q: 'What do I get at the end of the 8 rounds?', a: 'You get your score out of 8, a study-by-study breakdown with direct citations, and a personalized copy-paste prompt fix block addressing the exact failure modes from any rounds you missed.' },
    { q: 'Are my quiz answers recorded anywhere?', a: 'No. Every round runs strictly inside your browser tab with zero email gate or answer submission.' }
  ];
  const body = `
        <section id="quiz-intro" class="questionnaire-copy">
          <p class="page-eyebrow">Scored Benchmark Challenge · 8 Rounds · ~3 Min · No Email</p>
          <h1 class="h-hero">Can you beat our AI slop &amp; sycophancy benchmark?</h1>
          <p class="lede">Eight rapid empirical rounds covering anti-sycophancy, AI slop fingerprints, instruction budget cliffs, negative-ban myths, roleplay tax, distress trade-offs, context drift, and cross-model portability — with instant study reveals and tailored fix rules.</p>
          <div class="guide-tldr" role="note" aria-label="Quick answer"><strong>Quick answer:</strong> 8 scored rounds backed by AgentTune's published Wave 1–4 open benchmarks. Get instant empirical explanations after each pick, then copy a fix block for any traps you missed.</div>
          <div class="cta-row"><button class="btn btn-primary" id="quiz-start" type="button">Start 8-round challenge →</button></div>
          <p class="quiz-intro-hint">Explore all 36 underlying papers in the <a href="/research">Empirical Research Hub</a> or lint your current prompts in the <a href="/tools/instruction-checker">Instruction Checker</a>.</p>
        </section>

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
          ${outputWellHtml('agenttune-anti-slop-rules.md', '<a class="btn btn-secondary" href="/research">Browse all 36 studies →</a>')}
          <div class="questionnaire-actions"><button id="quiz-restart" class="btn btn-secondary" type="button" hidden>Play challenge again</button></div>
        </section>

        <details class="quiz-spec">
          <summary>The fine print: 8 challenge topics &amp; backing empirical studies</summary>
          <div class="quiz-spec-body">
            <p><strong>Instrument:</strong> <code>agenttune-slop-challenge@1.0.0</code> (MIT) · <a href="/tests/ai-slop-sycophancy-challenge.md">Markdown spec &amp; answer key</a>.</p>
            <div class="quiz-spec-table-scroll" role="region" aria-label="Challenge rounds and studies" tabindex="0">
              <table class="items-table"><thead><tr><th>#</th><th>Topic</th><th>Backing AgentTune study</th></tr></thead><tbody>${rows}</tbody></table>
            </div>
          </div>
        </details>`;

  write('tests/ai-slop-sycophancy-challenge.html', quizShell({
    slug: 'ai-slop-sycophancy-challenge',
    title: 'AI Slop & Sycophancy Quiz: 8-Round Benchmark | AgentTune',
    description: 'Test your prompt instincts across 8 empirical benchmark rounds covering AI slop, sycophancy, roleplay tax, and context drift, then copy matching fix rules.',
    breadcrumbName: 'AI Slop & Sycophancy Challenge',
    numQuestions: 8,
    timeRequired: 'PT3M',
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

function buildAll() {
  const baselines = buildModelBaselines();
  buildHexaco();
  buildWhichAi();
  buildMuseSoul();
  buildCommStyle();
  buildCodingAgent();
  buildPushbackStyle();
  buildSlopChallenge();
  console.log(`Built model-baselines.json (${baselines.total_families} families) and ${NEW_QUIZ_REGISTRY.length} expanded quiz pages + Markdown specs.`);
  return NEW_QUIZ_REGISTRY;
}

module.exports = { buildAll, buildModelBaselines, NEW_QUIZ_REGISTRY };
if (require.main === module) buildAll();
