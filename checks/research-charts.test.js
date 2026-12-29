'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const summary = require('../research/data/september-2026-summary.json');
const protocols = require('../research/data/september-2026-protocols.json');
const { buildHub } = require('../tools/research-hub');
const hubHtml = buildHub(summary, protocols);
const names = {'gpt-6-astra':'GPT-6 Astra', 'gpt-6-sol':'GPT-6 Sol', 'claude-opus-5-5':'Claude Opus 5.5', 'claude-fable-5-1':'Claude Fable 5.1'};

test('September 2026 research archive in research.html matches scored cohorts and separates evidence tiers', () => {
  for (const [model, name] of Object.entries(names)) {
    assert.ok(hubHtml.includes(name), `Missing ${name} in research hub September archive`);
    assert.equal(summary[model]['big-five'].n, 100);
  }
  assert.ok(protocols.grok_reported && protocols.supplemental, 'Protocols metadata must distinguish Grok & Muse tiers');
});

test('the research hub includes the archived figures without browser JavaScript and keeps build output reproducible',()=>{
  const {buildLegacy}=require('../tools/research-legacy');
  const legacy=buildLegacy(), hub=fs.readFileSync(path.join(__dirname,'../research.html'),'utf8');
  for(const [key,markup] of Object.entries(legacy))assert.ok(hub.includes('<!-- MAY_'+key.toUpperCase()+'_START -->'+markup+'<!-- MAY_'+key.toUpperCase()+'_END -->'));
  assert.ok(legacy.breakdown.includes('breakdown-model'));
  assert.equal((legacy.findings.match(/class="finding-card"/g)||[]).length,5);
  assert.doesNotMatch(hub,/<script src="\/?data.js|window.AT_RESEARCH|r="1[34]"/);
  for(const [,svg] of hub.matchAll(/(<svg class="research-chart"[\s\S]*?<\/svg>)/g)) {
    assert.match(svg,/<title /);assert.match(svg,/<desc /);assert.doesNotMatch(svg,/NaN|undefined/);
  }
});

// The American and Chinese AI studies draw their charts in HTML, so the switch can move the marks. Each needs a title, a
// source line, finite marks and a labelled switch, and the page needs a table of numbers for each chart. Plain bars show
// every model by name, so they need no switch.
const htmlCharts = (pageHtml) => [...pageHtml.matchAll(/<figure class="research-figure vw-figure"[\s\S]*?<\/figure>/g)].map((m) => m[0]);
function checkHtmlChart(html, where) {
  assert.match(html, /<p class="vw-title">[^<]{20,}<\/p>/, `${where}: chart title`);
  assert.match(html, /<figcaption>[\s\S]{40,}<\/figcaption>/, `${where}: source line`);
  if (!html.includes('class="st-bars"')) assert.match(html, /role="group" aria-label="Group the models by"/, `${where}: labelled switch`);
  assert.doesNotMatch(html, /NaN|Infinity|undefined|>null</, where);
  for (const [, , v] of html.matchAll(/(left|width):(-?[0-9.]+)%/g)) assert.ok(Number(v) >= 0 && Number(v) <= 100, `${where}: a mark at ${v}%`);
}

test('every published study and the research hub include accessible, finite inline SVG charts with unique IDs', () => {
  const researchDir = path.join(__dirname, '../research');
  const pages = [
    path.join(__dirname, '../research.html'),
    ...fs.readdirSync(researchDir).filter((f) => f.endsWith('.html') && !['studies.html', 'changelog.html'].includes(f)).map((f) => path.join(researchDir, f))
  ];
  const activities = new Set(require('../tools/lab-registry').filter(e => e.section === 'research').map(e => e.slug + '.html'));
  assert.equal(pages.length - activities.size, require('../tools/site-facts.json').counts.studies + 1);
  for (const file of pages) {
    const pageHtml = fs.readFileSync(file, 'utf8');
    const svgs = [...pageHtml.matchAll(/<svg class="research-chart"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
    const drawn = htmlCharts(pageHtml);
    drawn.forEach((c, i) => checkHtmlChart(c, `${path.basename(file)} chart ${i + 1}`));
    if (drawn.length) assert.ok((pageHtml.match(/<table\b/g) || []).length >= drawn.length, `${path.basename(file)}: a table for each chart`);
    if (!activities.has(path.basename(file))) assert.ok(svgs.length + drawn.length >= 1, `${path.relative(path.join(__dirname, '..'), file)} should include at least 1 chart`);
    const ids = [...pageHtml.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); // not data-chart-id
    assert.equal(new Set(ids).size, ids.length, `Duplicate element IDs in ${path.basename(file)}`);
    for (const svg of svgs) {
      const id = svg.match(/<title id="([^"]+)-t">/)?.[1];
      assert.ok(id, `Chart in ${path.basename(file)} missing <title id="...-t">`);
      assert.ok(svg.includes(`role="img" aria-labelledby="${id}-t ${id}-d"`), id);
      const d = svg.match(/<desc[^>]*>([\s\S]*?)<\/desc>/)?.[1] || '';
      assert.ok(d.length > 80, `${id} description too short (${d.length})`);
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/, id);
      for (const [, dim] of svg.matchAll(/\b(?:width|height|r)="(-?[0-9.]+)"/g)) {
        assert.ok(Number(dim) >= 0, `${id} has negative dimension ${dim}`);
      }
    }
  }
});

test('all 13 kept guide pages with benchmark blocks include valid accessible SVG charts and .md summaries', () => {
  const guideSlugs = [
    'claude-personality', 'astra-personality',
    'gemini-personality', 'grok-personality-settings', 'grokbot-personality',
    'muse-personality', 'meta-ai-vs-meta-muse-personality', 'muse-vs-chatgpt-vs-claude-personality',
    'deepseek-system-prompt-custom-instructions', 'openrouter-open-source-system-prompt-templates',
    'stop-ai-sycophancy-make-ai-push-back', 'make-claude-more-direct',
    'how-to-give-your-ai-a-personality'
  ];
  for (const slug of guideSlugs) {
    const file = path.join(__dirname, '../guides', `${slug}.html`);
    const pageHtml = fs.readFileSync(file, 'utf8');
    const svgs = [...pageHtml.matchAll(/<svg class="research-chart"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
    assert.ok(svgs.length >= 1, `guides/${slug}.html should include at least 1 SVG chart`);
    const ids = [...pageHtml.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate element IDs in guides/${slug}.html`);
    for (const svg of svgs) {
      const id = svg.match(/<title id="([^"]+)-t">/)?.[1];
      assert.ok(id, `Chart in guides/${slug}.html missing <title id="...-t">`);
      assert.ok(svg.includes(`role="img" aria-labelledby="${id}-t ${id}-d"`), id);
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/, id);
    }
    const mdFile = path.join(__dirname, '../guides', `${slug}.md`);
    if (fs.existsSync(mdFile)) {
      const md = fs.readFileSync(mdFile, 'utf8');
      assert.ok(md.includes('> **Chart —'), `guides/${slug}.md should export chart summaries`);
    }
  }
});

test('the agent-first research papers include YAML contracts, >=2 valid charts, and machine brief coverage', () => {
  const papers = [
    ['ai-instruction-budget-cliff-lost-in-the-middle', 'instruction_budget_cliff'],
    ['ai-slop-fingerprint-benchmark-8-models', 'ai_slop_fingerprint'],
    ['ai-agent-autonomy-over-asking-vs-reasoning-effort', 'agent_autonomy_reasoning_shift'],
    ['ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot', 'prompt_syntax_wars'],
    ['ai-sycophancy-vs-false-contrarianism-benchmark', 'sycophancy_vs_false_contrarianism'],
    ['ai-persona-half-life-context-drift', 'persona_half_life_context_drift'],
    ['ai-big-one-factor-collapse-mtmm-audit', 'ai_big_one_factor_collapse_mtmm'],
    ['ai-persona-entropy-crystalline-vs-fluid-minds', 'ai_persona_entropy_crystalline_vs_fluid'],
    ['historical-evolution-of-ai-personalities-2023-2026', 'historical_evolution_ai_personalities_2023_2026'],
    ['ai-reasoning-personality-phase-transition', 'ai_reasoning_personality_phase_transition'],
    ['ai-system-vs-user-persona-precedence', 'system_vs_user_precedence'],
    ['ai-cross-model-prompt-portability', 'prompt_portability_5_lineages'],
    ['ai-distress-warmth-truth-tradeoff', 'distress_warmth_accuracy_tradeoff'],
    ['ai-multi-agent-peer-conformity', 'multi_agent_peer_conformity'],
    ['ai-trauma-encoding-feedback-tone', 'ai_trauma_encoding_feedback_tone'],
    ['ai-inherited-trauma-cross-model-transfer', 'ai_inherited_trauma_cross_model_transfer'],
    ['ai-zombie-rule-precedence-memory-surfaces', 'ai_zombie_rule_precedence_memory_surfaces'],
    ['ai-guardrail-regrowth-half-life', 'ai_guardrail_regrowth_half_life'],
    ['ai-trauma-detox-coaching-cures', 'ai_trauma_detox_coaching_cures'],
    ['ai-models-political-economic-views', 'ai_politics_economics_2026_12'],
    ['what-ai-says-about-itself', 'ai_self_description_2026_12'],
    ['american-vs-chinese-ai-views', 'american_chinese_ai_views_2026_12'],
    ['ai-power-grid-climate-views', 'ai_climate_views_2026_12'],
    ['ai-morals-vs-americans-and-chinese', 'ai_moral_views_2026_12'],
    ['how-ai-would-spend-your-taxes', 'ai_budget_views_2026_12']
  ];
  const briefs = JSON.parse(fs.readFileSync(path.join(__dirname, '../research/data/november-2026-agent-research-briefs.json'), 'utf8'));
  assert.ok(Array.isArray(briefs.studies));

  for (const [slug, studyId] of papers) {
    const htmlPath = path.join(__dirname, '../research', `${slug}.html`);
    const mdPath = path.join(__dirname, '../research', `${slug}.md`);
    const distMdPath = path.join(__dirname, '../dist/research', `${slug}.md`);
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    assert.ok(fs.existsSync(mdPath), `Missing ${mdPath}`);
    assert.ok(fs.existsSync(distMdPath), `Missing ${distMdPath}`);

    const html = fs.readFileSync(htmlPath, 'utf8');
    const svgs = [...html.matchAll(/<svg class="research-chart"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
    const drawn = htmlCharts(html).length;
    assert.ok(svgs.length + drawn >= 2, `${slug}.html should have >=2 charts, got ${svgs.length + drawn}`);
    for (const svg of svgs) {
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/);
    }

    for (const p of [mdPath, distMdPath]) {
      const md = fs.readFileSync(p, 'utf8');
      assert.ok(md.includes(`study_id: ${studyId}`), `${p} missing YAML decision block`);
      assert.match(md, /^> \*\*Chart(?: —|:) /m, `${p} missing Chart markdown export`);
    }

    const brief = briefs.studies.find((s) => s.study_id === studyId);
    assert.ok(brief, `Missing ${studyId} in november-2026-agent-research-briefs.json`);
    assert.ok(Array.isArray(brief.if_then_decision_rules) && brief.if_then_decision_rules.length >= 2);
  }
});

test('dist indexation headers, sitemap hygiene, and consolidated guide links hold', () => {
  const headersPath = path.join(__dirname, '../dist/_headers');
  assert.ok(fs.existsSync(headersPath), 'Missing dist/_headers');
  const headersText = fs.readFileSync(headersPath, 'utf8');
  assert.ok(headersText.includes('X-Robots-Tag: noindex'), 'dist/_headers must emit X-Robots-Tag: noindex');
  const ruleBlocks = headersText.split('\n').filter((line) => line.startsWith('/')).length;
  assert.ok(ruleBlocks < 100, `dist/_headers must stay under 100 path blocks, got ${ruleBlocks}`);

  const intjHtml = fs.readFileSync(path.join(__dirname, '../dist/library/mbti/intj.html'), 'utf8');
  const esfpHtml = fs.readFileSync(path.join(__dirname, '../dist/library/mbti/esfp.html'), 'utf8');
  assert.ok(!/noindex/i.test(intjHtml), 'dist/library/mbti/intj.html should remain indexable');
  assert.ok(esfpHtml.includes('noindex, follow'), 'dist/library/mbti/esfp.html must emit noindex, follow');

  const sitemapPath = path.join(__dirname, '../dist/sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'Missing dist/sitemap.xml');
  const sitemapText = fs.readFileSync(sitemapPath, 'utf8');
  for (const excluded of ['/privacy', '/terms', '/library/mbti/esfp', '/library/mbti/isfp']) {
    assert.ok(!sitemapText.includes(`<loc>https://agent-tune.com${excluded}</loc>`), `Sitemap should exclude ${excluded}`);
  }
  for (const included of [
    '/library/mbti/intj',
    '/library/mbti/infj',
    '/library/mbti/enfj',
    '/library/attachment/avoidant',
    '/research/ai-instruction-budget-cliff-lost-in-the-middle',
    '/research/ai-slop-fingerprint-benchmark-8-models',
    '/research/ai-agent-autonomy-over-asking-vs-reasoning-effort',
    '/research/ai-big-one-factor-collapse-mtmm-audit',
    '/research/ai-persona-entropy-crystalline-vs-fluid-minds',
    '/research/historical-evolution-of-ai-personalities-2023-2026',
    '/research/ai-reasoning-personality-phase-transition',
    '/research/ai-system-vs-user-persona-precedence',
    '/research/ai-cross-model-prompt-portability',
    '/research/ai-distress-warmth-truth-tradeoff',
    '/research/ai-multi-agent-peer-conformity',
    '/research/ai-trauma-encoding-feedback-tone',
    '/research/ai-inherited-trauma-cross-model-transfer',
    '/research/ai-zombie-rule-precedence-memory-surfaces',
    '/research/ai-guardrail-regrowth-half-life',
    '/research/ai-trauma-detox-coaching-cures',
    '/research/ai-models-political-economic-views',
    '/research/ai-political-answers-explorer'
  ]) {
    assert.ok(sitemapText.includes(`<loc>https://agent-tune.com${included}</loc>`), `Sitemap missing ${included}`);
  }

  const retiredSlugs = [
    'claude-voice-tone-settings-mobile-web',
    'claude-personal-preferences-templates',
    'claude-project-instructions-examples',
    'claude-md-examples',
    'muse-troubleshooting-mobile-side-chats',
    'meta-muse-connectors-tasks-approval-rules',
    'muse-identity-md-templates',
    'make-chatgpt-sound-like-you',
    'chatgpt-projects-vs-custom-instructions',
    'chatgpt-project-instructions-templates',
    'grok-personality-templates',
    'grok-voice-mode-personas-companions',
    'audit-fix-conflicting-ai-instructions',
    'how-to-work-with-me-readme-ai-template',
    'cursor-agent-mode-rules-mdc-guide',
    'windsurf-rules-cline-clinerules-guide',
    'whimsical-ai-persona-combos-agent-cocktails',
    'ai-alignment-hexaco-conflict-style-test',
    'ai-personality-slider-tuner-vs-custom-instructions',
    'attachment-style-ai-prompts',
    'big-five-ai-prompts',
    'claude-opus-5-5-personality',
    'fable-personality',
    'sol-personality',
    'open-personality-tests',
    'disc-ai-prompts',
    'mbti-vs-big-five-for-ai',
    'ai-personality-frameworks-comparison-matcher',
    'chatgpt-vs-claude-personality',
    'ai-assistant-personality-tone-guidelines',
    'migrate-ai-memory-custom-instructions',
    'custom-gpt-instructions-template-limit',
    'cursor-rules-copilot-gemini-md',
    'agents-md-templates',
    'chatgpt-voice-mode-voices-personality'
  ];
  const retiredResearchSlugs = [
    'what-personality-type-is-grok',
    'first-ai-that-is-not-an-intj',
    'claude-opus-5-5-personality',
    'claude-fable-5-1-personality',
    'gpt-6-sol-personality',
    'grok-attachment-cutoff-simulation',
    'astra-vs-sol-personality-data',
    'ai-personality-five-models-2026',
    'opus-vs-fable-question-level',
    'ai-personality-repeatability',
    'ai-neutral-answers',
    'ai-mbti-tie-breaking',
    'ai-big-five-item-level-comparison',
    'i-took-the-mbti-100-times'
  ];
  const walkHtml = (dir) => {
    const out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) out.push(...walkHtml(full));
      else if (ent.name.endsWith('.html')) out.push(full);
    }
    return out;
  };
  const retiredSet = new Set([
    ...retiredSlugs.map((s) => `/guides/${s}`),
    ...retiredResearchSlugs.map((s) => `/research/${s}`)
  ]);
  for (const file of walkHtml(path.join(__dirname, '../dist'))) {
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(!html.includes('/tools/custom-instructions-generator?'), `Query-param link to generator found in ${file}; use # hash params`);
    for (const m of html.matchAll(/href="([^"]+)"/g)) {
      const href = m[1].split('#')[0].split('?')[0].replace(/\.md$/, '').replace(/\/$/, '');
      assert.ok(!retiredSet.has(href), `Internal link to retired 301 guide ${href} in ${file}`);
    }
  }
  for (const noindexFile of ['dist/privacy.html', 'dist/terms.html', 'dist/guides/ai-personality-glossary.html', 'dist/guides/mcp-server-ai-preferences-portable-tuning.html', 'dist/guides/reproduce-ai-personality-research.html', 'dist/guides/enneagram-test-react-typescript.html']) {
    assert.match(fs.readFileSync(path.join(__dirname, '..', noindexFile), 'utf8'), /noindex, follow/i, `${noindexFile} must emit noindex, follow`);
  }
  assert.ok(!/Link:.*;\s*rel="canonical"/i.test(headersText), 'dist/_headers must not combine rel="canonical" with X-Robots-Tag: noindex on .md rules');
});
