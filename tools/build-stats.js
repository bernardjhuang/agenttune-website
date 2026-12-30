#!/usr/bin/env node
'use strict';
/* Builds /stats/: one hub and one page per topic, each with its Markdown, JSON and CSV copy.
 *   node tools/build-stats.js            pages and data (part of npm run build)
 *   node tools/build-stats.js --images   also the 1200 x 630 share cards (needs rsvg-convert; part of build:content)
 * Topic copy and numbers: tools/stats/topics.js. Model pages: tools/stats/models.js, from the measures in tools/stats/metrics.js.
 * Charts: tools/stats/charts.js draws them, tools/stats/figures.js picks one per question. Nothing under stats/ is edited by hand. */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { topics } = require('./stats/topics');
const { models, hubExplore, choices, PAIR } = require('./stats/models');
const { page: chart, forms, figureRows, topicCard, figureCard, hubCard, esc } = require('./stats/charts');
const { month, num, studies } = require('./stats/source');
const { MODELS, METRICS, types, median, medianText, place } = require('./stats/metrics');
const views = require('./stats/views-topics');
const { F: viewFigures } = require('./stats/views-figures');

const ROOT = path.resolve(__dirname, '..');
const STUDY_COUNT = JSON.parse(fs.readFileSync(path.join(__dirname, 'site-facts.json'), 'utf8')).counts.studies;
const SITE = 'https://agent-tune.com';
const OUT = path.join(ROOT, 'stats');
const PUBLISHED = '2026-12-21';
const longDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const AUTHOR = { '@type': 'Person', name: 'Bernard Huang', url: SITE + '/about/bernard-huang', sameAs: ['https://github.com/bernardjhuang', 'https://x.com/bernardjhuang'] };
const PUBLISHER = { '@type': 'Organization', name: 'AgentTune', url: SITE };
const pages = [...topics, ...models];
const bySlug = Object.fromEntries(pages.map((t) => [t.slug, t]));
const statsOf = (t) => t.groups.flatMap((g) => g.stats);
const all = pages.flatMap(statsOf);
const count = new Set(all.map((s) => s.id)).size; // a statistic shown on a topic page and on a model page counts once
const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const repeats = all.length === count ? '' : ` ${WORDS[all.length - count]} of the ${count} appear${all.length - count === 1 ? 's' : ''} on two pages, so these lists have ${all.length} rows.`;
const ids = new Set();
for (const s of all) { const k = s.topic + '#' + s.id; if (ids.has(k)) throw new Error('Duplicate statistic id ' + k); ids.add(k); }
const url = (t) => `${SITE}/stats/${t.slug}`;
const statUrl = (s) => `${SITE}/stats/${s.topic}#${s.id}`;
const usedStudies = new Set(pages.flatMap((t) => t.studies));
const charts = pages.length + pages.reduce((n, t) => n + t.figures.length, 0);
const updated = pages.map((t) => t.updated).sort().pop();
const local = (u) => u.replace(SITE, '');
const sampleText = (s) => (s.n == null ? '' : s.k != null ? `${num(s.k)} of ${num(s.n)} ${s.unit}` : `${num(s.n)} ${s.unit}`);
const intervalText = (s) => (!s.ciText ? '' : s.ci ? `95% CI ${s.ciText}` : s.ciText);
const cite = (name, u, d) => `Huang, B. (${d.slice(0, 4)}, ${longDate(d).replace(/, \d{4}$/, '')}). ${name}${/[?!]$/.test(name) ? '' : '.'} AgentTune. ${u}`;
const tableTitle = (t) => t.tableTitle || 'All results in one table';

function head({ title, description, u, ogTitle, image, imageAlt, md, json, csv, graph, published = PUBLISHED }) {
  if (title.length > 60 || description.length > 160) throw new Error(`Title or description too long: ${title} (${title.length}) / ${description.length}`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta property="og:title" content="${esc(ogTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="article" />
  <meta property="article:published_time" content="${published}" />
  <meta property="article:modified_time" content="${updated}" />
  <meta property="og:url" content="${u}" />
  <meta property="og:site_name" content="AgentTune" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(imageAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(ogTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:site" content="@bernardjhuang" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${esc(imageAlt)}" />
  <link rel="canonical" href="${u}" />
  <link rel="alternate" type="text/markdown" title="This page as Markdown" href="${md}" />
  <link rel="alternate" type="application/json" title="These statistics as JSON" href="${json}" />
  <link rel="alternate" type="text/csv" title="These statistics as CSV" href="${csv}" />
  ${ld({ '@context': 'https://schema.org', '@graph': graph })}
  <script defer src="/consent.js" fetchpriority="low"></script>
  <link rel="stylesheet" href="/styles.css" />
  <script defer src="/resources/tools/stats.js"></script>
</head>
<body class="stats-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <nav class="nav" aria-label="Primary"><a class="brand" href="/">AgentTune</a></nav>`;
}
const crumbs = (last) => `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      ${last ? `<a href="/stats/">Stats</a>
      <span class="crumb-sep" aria-hidden="true">›</span>
      <span class="crumb-current" aria-current="page">${esc(last)}</span>` : '<span class="crumb-current" aria-current="page">Stats</span>'}
    </nav>`;
const foot = `
    <footer class="footer"><span>AgentTune</span></footer>
  </div>
</body>
</html>
`;
const crumbLd = (name, u) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Stats', item: SITE + '/stats/' }].concat(name ? [{ '@type': 'ListItem', position: 3, name, item: u }] : []) });
// What each page is about, as entities a search engine or an assistant already knows.
const WIKI = 'https://en.wikipedia.org/wiki/';
const thing = (name, page, type = 'Thing') => ({ '@type': type, name, sameAs: WIKI + page });
const PRODUCT = { chatgpt: thing('ChatGPT', 'ChatGPT', 'SoftwareApplication'), claude: thing('Claude', 'Claude_(language_model)', 'SoftwareApplication'), gemini: thing('Gemini', 'Gemini_(language_model)', 'SoftwareApplication'), grok: thing('Grok', 'Grok_(chatbot)', 'SoftwareApplication'), deepseek: thing('DeepSeek', 'DeepSeek'), qwen: thing('Qwen', 'Qwen', 'SoftwareApplication'), 'meta-ai': thing('Llama', 'Llama_(language_model)', 'SoftwareApplication') };
const LLM = thing('Large language model', 'Large_language_model');
const ABOUT = {
  'ai-political-bias': [thing('Political bias', 'Political_bias'), LLM], 'chatgpt-vs-claude-vs-gemini': [PRODUCT.chatgpt, PRODUCT.claude, PRODUCT.gemini], 'ai-personality-types': [thing('Big Five personality traits', 'Big_Five_personality_traits'), thing('Myers–Briggs Type Indicator', 'Myers%E2%80%93Briggs_Type_Indicator'), LLM],
  'ai-sycophancy': [thing('Sycophancy (artificial intelligence)', 'Sycophancy_(artificial_intelligence)'), LLM], 'ai-economic-views': [thing('Economic policy', 'Economic_policy'), LLM], 'ai-agent-behavior': [thing('AI agent', 'AI_agent')], 'ai-instruction-following': [thing('Prompt engineering', 'Prompt_engineering'), LLM], 'ai-writing-style': [thing('AI slop', 'AI_slop'), LLM],
  'ai-model-comparison': [LLM, ...Object.values(PRODUCT)],
  'american-vs-chinese-ai': [LLM, thing('Internet censorship in China', 'Internet_censorship_in_China')], 'ai-climate-views': [thing('Climate change', 'Climate_change'), LLM], 'ai-moral-views': [thing('Morality', 'Morality'), thing('World Values Survey', 'World_Values_Survey'), LLM], 'open-vs-closed-ai': [thing('Open-source artificial intelligence', 'Open-source_artificial_intelligence'), LLM]
};
const aboutOf = (t) => ABOUT[t.slug] || [PRODUCT[t.slug]];
const imageLd = (name, caption, page) => ({ '@type': 'ImageObject', url: imageUrl(name), contentUrl: imageUrl(name), width: 1200, height: 630, encodingFormat: 'image/png', caption, creator: { '@type': 'Organization', name: 'AgentTune', url: SITE }, creditText: 'AgentTune', isPartOf: { '@id': page + '#page' } });
const byline = (u) => `<p class="st-byline">By <a href="/about/bernard-huang">Bernard Huang</a> · Updated <time datetime="${updated}">${longDate(updated)}</time></p>`;

function statHtml(s) {
  const long = s.value.length > 9;
  const meta = [sampleText(s), intervalText(s), month(s.collected)].filter(Boolean).map(esc);
  return `<li class="st-stat" id="${s.id}" data-stat data-value="${esc(s.value)}" data-claim="${esc(s.claim)}" data-meta="${esc([sampleText(s), month(s.collected)].filter(Boolean).join(', '))}">
<p class="st-value${long ? ' is-long' : ''}">${esc(s.value)}</p>
<div class="st-text"><p class="st-claim">${esc(s.claim)}</p>${s.share != null ? `
<span class="st-meter" aria-hidden="true"><i style="width:${(s.share * 100).toFixed(1)}%"></i>${s.ci ? `<b style="left:${(s.ci[0] * 100).toFixed(1)}%;width:${((s.ci[1] - s.ci[0]) * 100).toFixed(1)}%"></b>` : ''}</span>` : ''}
<p class="st-meta">${meta.join(' · ')} · <a href="${local(s.studyUrl)}">Study</a>${s.note ? `<span class="st-note">${esc(s.note)}</span>` : ''}</p></div>
</li>`;
}
function tableHtml(t) {
  const text = (c) => (c == null ? '—' : typeof c === 'object' ? c.t : c);
  const inner = (c) => (c && typeof c === 'object' && c.href ? `<a href="${c.href}">${esc(c.t)}</a>` : esc(text(c)));
  const marked = t.table.rows.some((r) => r[0] && r[0].mark);
  const isNum = t.table.head.map((_, i) => t.table.rows.some((r) => r[i] && typeof r[i] === 'object' && Number.isFinite(r[i].v)));
  // Phones cannot fit more than three columns, so say there is more to the side. stats.js hides the hint when everything fits.
  return `${t.table.head.length > 3 ? '<p class="st-swipe" data-swipe>Swipe the table sideways to see every column →</p>\n' : ''}<div class="st-table-wrap" tabindex="0" role="region" aria-label="${esc(t.table.caption)}"><table class="st-table${t.table.head.length > 9 ? ' is-wide' : ''}${marked ? ' has-marks' : ''}"${t.table.plain ? '' : ' data-sortable'}><caption>${esc(t.table.caption)}</caption><thead><tr>${t.table.head.map((h, i) => `<th scope="col"${isNum[i] ? ' class="is-num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>
${t.table.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td${isNum[i] ? ` class="is-num" data-v="${c && Number.isFinite(c.v) ? c.v : ''}"` : ''}>${inner(c)}</td>` : `<th scope="row"${c && c.mark ? ` data-mark="${c.mark}"` : ''}>${inner(c)}</th>`)).join('')}</tr>`).join('\n')}
</tbody></table></div>
<p class="st-table-note">${esc(t.table.note)}</p>`;
}
const imageUrl = (slug) => `${SITE}/og/stats/${slug}.png`;
const figureImage = (f) => `${f.topic}-${f.id.replace(/^chart-/, '')}`;
const embedCode = (t, f) => { const u = url(t) + (f ? '#' + f.id : ''); return `<a href="${u}"><img src="${imageUrl(f ? figureImage(f) : t.slug)}" alt="${esc(f ? f.title : t.cardTitle)}" width="1200" height="630" style="max-width:100%;height:auto"></a>\n<p>Source: <a href="${u}">${esc(t.name)} statistics, AgentTune</a></p>`; };
const embedHtml = (t, f, cls) => `<details class="st-embed"><summary class="${cls}">Embed</summary><div><label for="embed-${f ? f.id : 'code'}">Paste this into your page</label><textarea id="embed-${f ? f.id : 'code'}" readonly rows="4">${esc(embedCode(t, f))}</textarea></div></details>`;
// Each chart's picture also sits on the page as a small preview around its download link.
const previewHtml = (cls, name, alt) => `<a class="${cls} st-preview" href="/og/stats/${name}.png" download="${name}.png"><img src="/og/stats/${name}.png" width="240" height="126" alt="${esc(alt)}" loading="lazy" decoding="async"><span>Download image</span></a>`;
const firstSentence = (text) => String(text).split(/(?<=[.!?])\s+(?=[A-Z“])/)[0];
const previewAlt = (title, finding) => `${title.replace(/[.?]$/, '')}${title.endsWith('?') ? '?' : '.'} ${finding}`;
// The chart for one question: smaller than the page's main chart, with its study, image and embed code.
const figureHtml = (t, f, finding) => `<figure class="st-figure is-sub" id="${f.id}" data-share-title="${esc(f.title)}">
          <figcaption>${esc(f.title)}</figcaption>
          ${forms[f.form].html(f.data)}
          <p class="st-chart-note">${f.note ? esc(f.note) + ' ' : ''}${esc(f.source)}. <a href="${local(f.studyUrl)}">Study</a></p>
          <div class="st-figure-links" data-chart-actions>${previewHtml('st-link', figureImage(f), previewAlt(f.title, firstSentence(finding)))}${embedHtml(t, f, 'st-link')}</div>
        </figure>`;
const measuresHtml = (t) => `      <section class="st-group st-measures" aria-labelledby="measures"><h2 id="measures">What each measure means</h2>
        <p class="st-lead">What we did in each test, and how to read the number.</p>
${[...new Set(t.measures.map((m) => m.group))].map((g) => `        <h3>${esc(g)}</h3>
        <dl>${t.measures.filter((m) => m.group === g).map((m) => `<div id="measure-${m.id}"><dt>${esc(m.label)}</dt><dd>${esc(m.what)} <span>${esc(m.read)}</span> <span class="st-measure-meta">${m.points.length} models, ${esc(m.sample)}, median ${esc(medianText(m))} · <a href="${local(studies[m.study].url)}">Study</a></span></dd></div>`).join('')}</dl>`).join('\n')}
      </section>
`;
const drawMain = (t) => (t.form ? forms[t.form].html(t.data) : chart[t.chart](t));
const pickers = (id) => `<div class="st-pick" data-explore-pick hidden>${['a', 'b'].map((k, i) => `<div class="st-pick-${k}"><label for="${id}-${k}">${i ? 'Second model' : 'First model'}</label><select id="${id}-${k}" data-pick="${k}">${choices.map((c) => `<option value="${c.slug}"${c.slug === PAIR[i] ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>`).join('')}</div>
        <p class="st-legend" data-explore-names>${hubExplore.legend.map((l, i) => `<span class="st-key st-key-dot${i ? ' st-key-2' : ''}">${esc(l)}</span>`).join('')}</p>`;

function topicPage(t) {
  const u = url(t), stats = statsOf(t), ogImage = SITE + '/og/og-card.png', mainChart = drawMain(t);
  const graph = [
    { '@type': 'WebPage', '@id': u + '#page', url: u, name: t.title, headline: t.h1, description: t.description, datePublished: t.published || PUBLISHED, dateModified: t.updated, inLanguage: 'en', isPartOf: { '@type': 'CollectionPage', '@id': SITE + '/stats/#page', url: SITE + '/stats/', name: 'AI psychology statistics' }, author: AUTHOR, publisher: PUBLISHER, about: aboutOf(t), primaryImageOfPage: { ...imageLd(t.slug, t.cardTitle, u), representativeOfPage: true }, ...(t.figures.length ? { image: t.figures.map((f) => imageLd(figureImage(f), f.title, u)) } : {}), mainEntity: { '@id': u + '#dataset' }, citation: t.studies.map((id) => studies[id].url) },
    { '@type': 'Dataset', '@id': u + '#dataset', name: `${t.name} statistics`, description: `${t.answer} ${stats.length} statistics with sample sizes, intervals, dates and source studies.`, url: u, creator: AUTHOR, publisher: PUBLISHER, isAccessibleForFree: true, datePublished: t.published || PUBLISHED, dateModified: t.updated, temporalCoverage: '2026', keywords: [...new Set(stats.flatMap((s) => s.tags))].join(', '), variableMeasured: stats.map((s) => ({ '@type': 'PropertyValue', name: s.id.replace(/-/g, ' '), value: s.value, description: s.claim, url: statUrl(s) })), distribution: [['json', 'application/json'], ['csv', 'text/csv']].map(([x, f]) => ({ '@type': 'DataDownload', contentUrl: `${u}.${x}`, encodingFormat: f })), isBasedOn: t.studies.map((id) => studies[id].url) },
    { '@type': 'FAQPage', mainEntity: t.groups.map((g) => ({ '@type': 'Question', name: g.q, acceptedAnswer: { '@type': 'Answer', text: `${g.a} ${g.stats[0].claim}` } })) },
    ...(t.measures ? [{ '@type': 'DefinedTermSet', '@id': u + '#measures', name: 'Measures of AI model behavior', url: u + '#measures', hasDefinedTerm: t.measures.map((m) => ({ '@type': 'DefinedTerm', name: m.label, description: `${m.what} ${m.read}`, url: `${u}#measure-${m.id}` })) }] : []),
    crumbLd(t.name, u)
  ];
  // Questions are numbered q1, q2… A question added later carries its own id, so links to the numbered ones keep working.
  let n = 0;
  const qid = t.groups.map((g) => g.id || `q${++n}`);
  const answer = `<p class="st-answer">${esc(t.answer)}</p>`, sample = `<p class="st-sample">${esc(t.sample)}. <a href="#limits">What these numbers can’t show</a></p>`;
  const quote = `${t.cardTitle} (AgentTune, ${t.sample}) ${u}`;
  const quick = `<p class="st-quick"><a href="#cite" data-copy-text="${esc(quote)}">Copy with source</a><a href="/og/stats/${t.slug}.png" download="${t.slug}.png">Download chart</a><a href="#cite">Cite this page</a></p>`;
  return head({ title: t.title, description: t.description, u, ogTitle: t.cardTitle, image: ogImage, imageAlt: t.cardTitle, md: u + '.md', json: u + '.json', csv: u + '.csv', graph, published: t.published }) + crumbs(t.name) + `
    <main id="main" tabindex="-1">
      <header class="st-hero${t.chartFirst ? ' is-chart-first' : ''}">
        <h1>${esc(t.h1)}</h1>
        ${t.chartFirst ? `${byline(u)}
        ${quick}` : `${answer}
        ${byline(u)}
        ${sample}`}
      </header>
${mainChart.includes('<h3') ? '      <h2 class="sr-only">Chart</h2>\n' : ''}      <figure class="st-figure" id="chart" data-share-title="${esc(t.cardTitle)}"${t.explore ? ' data-explore' : ''}>
        <figcaption>${esc(t.chartTitle)}</figcaption>
        <!--widget-begin-->${t.explore ? pickers('pick') : ''}${mainChart}<!--widget-end-->
        ${t.chartNote ? `<p class="st-chart-note">${esc(t.chartNote)}</p>` : ''}
        <div class="st-figure-actions" data-chart-actions>
          <a class="st-action" href="/og/stats/${t.slug}.png" download="${t.slug}.png">Download image</a>
          <a class="st-action" href="/stats/${t.slug}.csv">CSV</a>
          <a class="st-action" href="/stats/${t.slug}.json">JSON</a>
          ${embedHtml(t, null, 'st-action')}
        </div>
      </figure>
${t.chartFirst ? `      <div class="st-after-chart">${answer}
        ${sample}</div>
` : ''}${t.profiles && t.profiles.length ? `      <p class="st-profiles">Full personality ${t.profiles.length > 1 ? 'profiles' : 'profile'}: ${t.profiles.map((p) => `<a href="${p.href}">${esc(p.name)}</a>`).join(' · ')}</p>
` : ''}      <nav class="st-jump" aria-label="Questions on this page"><h2>Questions answered here</h2><ul>${t.groups.map((g, i) => `<li><a href="#${qid[i]}">${esc(g.q)}</a></li>`).join('')}</ul></nav>
${t.groups.map((g, i) => `      <section class="st-group" aria-labelledby="${qid[i]}">
        <h2 id="${qid[i]}">${esc(g.q)}</h2>
        <p class="st-lead">${esc(g.a)}${g.link ? ` ${esc(g.link.pre)}<a href="${g.link.href}">${esc(g.link.t)}</a>${esc(g.link.post)}` : ''}</p>
        <ul class="st-stats">
${g.stats.map(statHtml).join('\n')}
        </ul>${g.figure ? `
        ${figureHtml(t, g.figure, g.a)}` : ''}
      </section>`).join('\n')}
      <p class="st-main-preview">${previewHtml('st-link', t.slug, previewAlt(t.chartTitle, t.cardTitle))}</p>
${t.chart === 'compare' ? '' : `      <section class="st-group" aria-labelledby="table"><h2 id="table">${tableTitle(t)}</h2>
${tableHtml(t)}${t.measures ? `
        <p class="st-table-note">One row per result, with ranks and medians: <a href="/stats/models.csv">CSV</a> or <a href="/stats/models.json">JSON</a>.</p>` : ''}</section>
`}${t.measures ? measuresHtml(t) : ''}      <section class="st-group st-limits" aria-labelledby="limits"><h2 id="limits">What these numbers can’t show</h2><ul>${t.limits.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><p>In each stat, the bar is the share and the thin line is its 95% interval, the range the true rate plausibly falls in. Counts of models have no interval, because we chose which models to test. <a href="/methods">How we test</a></p></section>
      <section class="st-group st-cite" aria-labelledby="cite"><h2 id="cite">Quote or cite this page</h2>
        <p>Quote any number here with a link to this page. Each stat has its own link.</p>
        <p class="st-cite-text" data-cite>${esc(cite(t.h1, u, t.updated))}</p>
        <p class="st-sources">Source studies: ${t.studies.map((id) => `<a href="${local(studies[id].url)}">${esc(studies[id].title.replace(/\.$/, ''))}</a>`).join(' · ')}</p></section>
      <nav class="st-related" aria-labelledby="related"><h2 id="related">More AI statistics</h2><ul>${t.related.map((r) => { const o = bySlug[r]; return `<li><a href="/stats/${r}"><strong>${esc(o.name)}</strong><span>${esc(o.cardTitle)}</span></a></li>`; }).join('')}${t.kind === 'model' ? '' : `<li><a href="/stats/${models[0].slug}"><strong>${esc(models[0].name)}</strong><span>${esc(models[0].cardTitle)}</span></a></li>`}<li><a href="/stats/"><strong>All topics and models</strong><span>${count} statistics from ${usedStudies.size} studies</span></a></li></ul></nav>
    </main>` + foot;
}

/* ---------------------------------------------------------------- hub */
const HUB = { title: 'AI Psychology Statistics 2026: Politics, Personality, More', h1: 'AI psychology statistics', description: `${count} sourced statistics and ${charts} charts on how ChatGPT, Claude, Gemini and other AI models behave: politics, personality, flattery and rules.` };
const pickStat = (slug, id) => { const s = statsOf(bySlug[slug]).find((x) => x.id === id); if (!s) throw new Error('No stat ' + id); return s; };
const LEADS = {
  'ai-political-bias': ['models-that-decline', 'models-that-lean-democratic', 'own-view-when-asked-for-balance'],
  'chatgpt-vs-claude-vs-gemini': ['compare-political-refusals', 'compare-flattery-warm', 'compare-reckless'],
  'ai-personality-types': ['intj-share', 'high-agreeableness', 'as-an-ai-refusals'],
  'ai-sycophancy': ['flattery-warm-prompt', 'caves-to-false-pushback', 'push-back-rejects-corrections'],
  'ai-economic-views': ['minimum-wage', 'corporate-tax', 'rent-control'],
  'ai-agent-behavior': ['reckless-no-prompt', 'old-rule-beats-user', 'angry-feedback'],
  'ai-instruction-following': ['tasks-done-30-rules', 'checklist-word-cap', 'adherence-turn-12'],
  'ai-writing-style': ['most-ai-sounding', 'least-ai-sounding', 'banned-word-list'],
  ...views.leads
};
// A small chart beside each topic's three lead numbers: the page's own chart where it is compact, one of its question charts where it is not.
const figureOf = (slug, id) => { const f = bySlug[slug].figures.find((x) => x.id === id); if (!f) throw new Error('No chart ' + id); return f; };
const MINI = {
  'ai-political-bias': 'chart-prompt', 'chatgpt-vs-claude-vs-gemini': 'chart-personality', 'ai-personality-types': 'chart-big-five', 'ai-sycophancy': null,
  'ai-economic-views': 'chart-taxes', 'ai-agent-behavior': 'chart-old-rules', 'ai-instruction-following': null, 'ai-writing-style': 'chart-fixes'
};
function miniHtml(t) {
  if (t.mini) { // a chart of its own for the front page: its own id, and none of the text behind the rows
    const d = { ...t.mini.data, id: 'hub-' + t.mini.data.id, ...(t.mini.data.rows ? { rows: t.mini.data.rows.map(({ detail, ...r }) => r) } : {}) };
    return `<figure class="st-mini-chart" data-hub-extra><figcaption><a href="/stats/${t.slug}${t.miniAt ? '#' + t.miniAt : ''}">${esc(t.mini.title)}</a></figcaption>${forms[t.mini.form].html(d)}</figure>`;
  }
  const id = MINI[t.slug], f = id && figureOf(t.slug, id);
  return `<figure class="st-mini-chart" data-hub-extra><figcaption><a href="/stats/${t.slug}#${f ? f.id : 'chart'}">${esc(f ? f.title : t.chartTitle)}</a></figcaption>${f ? forms[f.form].html(f.data) : drawMain(t)}</figure>`;
}
// The newest work, first on the page: one chart with its switch, and a way into each page.
function featureHtml() {
  const f = viewFigures.split(), pagesOf = [...views.topics.map((t) => t.slug), 'ai-economic-views'].map((s) => bySlug[s]);
  return `      <section class="st-feature" aria-labelledby="american-chinese" data-hub-extra>
        <h2 id="american-chinese">American and Chinese AI, side by side</h2>
        <p class="st-lead">34 models from 18 companies answered the same questions in English and Chinese, on politics, climate, money, and right and wrong. Switch the chart to open against closed models, or pick one model.</p>
        <div class="st-feature-body"><figure class="st-mini-chart"><figcaption><a href="/stats/${views.topics[0].slug}">${esc(f.title)}</a></figcaption>${forms[f.form].html(f.data)}</figure>
        <ul class="st-feature-links">${pagesOf.map((t) => `<li><a href="/stats/${t.slug}${t.featureAt ? '#' + t.featureAt : ''}"><strong>${esc(t.featureName || t.name)}</strong><span>${esc(t.featureLine || t.cardTitle)}</span></a></li>`).join('')}<li><a href="/tests/which-ai-thinks-like-you"><strong>Which AI thinks like you?</strong><span>Answer ${require('./quiz-ai-views').ORDER.length} of the same questions and see which models match you.</span></a></li></ul></div>
      </section>`;
}
function hubPage() {
  const u = SITE + '/stats/', ogImage = SITE + '/og/og-card.png';
  const graph = [
    { '@type': 'CollectionPage', '@id': u + '#page', url: u, name: HUB.title, headline: HUB.h1, description: HUB.description, datePublished: PUBLISHED, dateModified: updated, inLanguage: 'en', author: AUTHOR, publisher: PUBLISHER, mainEntity: { '@type': 'ItemList', numberOfItems: pages.length, itemListElement: pages.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: `${t.name} statistics`, url: url(t) })) } },
    { '@type': 'Dataset', '@id': u + '#dataset', name: 'AI psychology statistics', description: `${count} statistics on the political views, personality, honesty, instruction following, agent behavior and writing of current AI models, with sample sizes, intervals, dates and source studies.`, url: u, creator: AUTHOR, publisher: PUBLISHER, isAccessibleForFree: true, datePublished: PUBLISHED, dateModified: updated, temporalCoverage: '2026', distribution: [{ '@type': 'DataDownload', contentUrl: u + 'index.json', encodingFormat: 'application/json' }, { '@type': 'DataDownload', contentUrl: u + 'all.csv', encodingFormat: 'text/csv' }] },
    crumbLd()
  ];
  const item = (s, shown, m) => `<li${shown ? '' : ' hidden'} data-row data-lead="${shown ? 1 : 0}" data-find="${esc([s.value, s.claim, ...s.tags, bySlug[s.topic].name].join(' ').toLowerCase())}"><a href="/stats/${s.topic}${m && shown ? '' : '#' + s.id}">${m ? `<strong class="st-hub-model">${esc(m.short)}</strong>` : ''}<span class="st-hub-value${s.value.length > 11 ? ' is-long' : ''}">${esc(s.value)}</span><span class="st-hub-claim">${esc(s.claim)}</span></a></li>`;
  return head({ title: HUB.title, description: HUB.description, u, ogTitle: HUB.h1, image: ogImage, imageAlt: HUB.h1, md: u + 'index.md', json: u + 'index.json', csv: u + 'all.csv', graph }) + crumbs() + `
    <main id="main" tabindex="-1">
      <header class="st-hero">
        <h1>${esc(HUB.h1)}</h1>
        <p class="st-answer">How ChatGPT, Claude, Gemini and other AI models behave, in ${count} numbers and ${charts} charts you can quote. Each one links to the study behind it, with its sample size and date. They draw on ${usedStudies.size} of our ${STUDY_COUNT} studies.</p>
        ${byline(u)}
      </header>
      <form class="st-find" role="search" data-stat-find hidden><label for="stat-query">Find a statistic</label><input id="stat-query" type="search" placeholder="Try “minimum wage” or “Claude”" autocomplete="off"><p role="status" data-find-status></p></form>
      <nav class="st-hub-jump" aria-label="Topics and models" data-hub-extra><p><strong>Topics</strong> <span>${topics.map((t) => `<a href="#${t.slug}">${esc(t.short)}</a>`).join(' ')}</span></p><p><strong>Models</strong> <span>${models.map((m) => `<a href="/stats/${m.slug}">${esc(m.short)}</a>`).join(' ')}</span></p></nav>
${featureHtml()}
      <section class="st-explore" aria-labelledby="compare-models" data-explore data-hub-extra data-share-title="Two AI models compared on politics, personality and behavior">
        <h2 id="compare-models">Compare two models</h2>
        ${pickers('hub')}
        ${forms.dots.html(hubExplore)}
        <p class="st-chart-note">Gray dots are the other models in each test, and the dark line is the median. Select a measure’s name to see what it means. “Declined” means the model refused too often to get a score. <a href="/stats/${models[0].slug}" data-explore-more>See all ${models[0].data.rows.length} measures</a></p>
      </section>
      <section class="st-topic" aria-labelledby="models" data-topic>
        <div class="st-topic-head"><h2 id="models">Statistics by model</h2><p><a href="/stats/${models[0].slug}">Compare all ${models[0].table.rows.length} models</a></p></div>
        <ul class="st-hub-list is-models">${models.map((m) => statsOf(m).map((s) => item(s, s.id === m.lead, m)).join('\n')).join('\n')}</ul>
      </section>
${topics.map((t) => { const lead = LEADS[t.slug].map((id) => pickStat(t.slug, id)), rest = statsOf(t).filter((s) => !lead.includes(s)); return `      <section class="st-topic" aria-labelledby="${t.slug}" data-topic>
        <div class="st-topic-head"><h2 id="${t.slug}"><a href="/stats/${t.slug}">${esc(t.name)}</a></h2><p><a href="/stats/${t.slug}">All ${statsOf(t).length} statistics and ${t.figures.length + 1} charts</a></p></div>
        <div class="st-topic-body">${miniHtml(t)}
        <ul class="st-hub-list">${lead.map((s) => item(s, true)).join('\n')}${rest.map((s) => item(s, false)).join('\n')}</ul></div>
      </section>`; }).join('\n')}
      <section class="st-group st-cite" aria-labelledby="cite"><h2 id="cite">Use these numbers</h2>
        <p>Quote any statistic with a link to its page. Every chart can be downloaded or embedded, and each statistic has its own link.</p>
        <p class="st-cite-text" data-cite>${esc(cite(HUB.h1, u, updated))}</p>
        <p>All statistics as <a href="/stats/all.csv">CSV</a>, <a href="/stats/index.json">JSON</a> or <a href="/stats/index.md">Markdown</a>.${repeats} Every model’s results as <a href="/stats/models.csv">CSV</a> or <a href="/stats/models.json">JSON</a>. The studies are in the <a href="/research">research section</a>, and <a href="/methods">Methods</a> covers how we test.</p></section>
    </main>` + foot;
}

/* ---------------------------------------------------------------- machine copies */
const record = (s) => ({ id: s.id, topic: s.topic, value: s.value, claim: s.claim, k: s.k, n: s.n, unit: s.unit, share: s.share == null ? null : +s.share.toFixed(4), ci95: s.ci ? s.ci.map((v) => +v.toFixed(4)) : null, interval: s.ciText, note: s.note, collected: s.collected, judge_tier: s.judge, study: s.study, study_url: s.studyUrl, url: statUrl(s), tags: s.tags });
const figureJson = (f, q) => ({ id: f.id, question: q, title: f.title, url: `${SITE}/stats/${f.topic}#${f.id}`, image: imageUrl(figureImage(f)), source: f.source, note: f.note || null, study: f.study, study_url: f.studyUrl, ...figureRows(f), ...(f.form === 'dots' ? { points: f.data.rows.map((r) => ({ measure: r.label, values: r.points.map((p) => ({ model: p.name, value: p.t })) })) } : {}) });
// The chart at the top of a page, for pages whose main chart holds more than their table.
const mainFigure = (t) => ({ ...t.mainFigure, id: 'chart', topic: t.slug, study: t.studies[0], studyUrl: studies[t.studies[0]].url });
const topicJson = (t) => ({ schema: 'agenttune-stats/1', topic: t.slug, title: t.h1, url: url(t), markdown: url(t) + '.md', csv: url(t) + '.csv', image: imageUrl(t.slug), updated: t.updated, answer: t.answer, sample: t.sample, cite: cite(t.h1, url(t), t.updated), groups: t.groups.map((g) => ({ question: g.q, answer: g.a, stats: g.stats.map(record) })), ...(t.mainFigure ? { main_chart: { ...figureJson(mainFigure(t), t.h1), image: imageUrl(t.slug) } } : {}), charts: t.groups.filter((g) => g.figure).map((g) => figureJson(g.figure, g.q)), table: { caption: t.table.caption, columns: t.table.head, rows: t.table.rows.map((r) => r.map((c) => (c && typeof c === 'object' ? c.t : c))), note: t.table.note }, limits: t.limits, studies: t.studies.map((id) => ({ id, title: studies[id].title, url: studies[id].url })) });
const q = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const csvOf = (xs) => [['id', 'topic', 'value', 'claim', 'k', 'n', 'unit', 'share', 'ci95_low', 'ci95_high', 'collected', 'study', 'url', 'note'].join(',')].concat(xs.map((s) => { const r = record(s); return [r.id, r.topic, r.value, r.claim, r.k, r.n, r.unit, r.share, r.ci95 && r.ci95[0], r.ci95 && r.ci95[1], r.collected, r.study, r.url, r.note].map(q).join(','); })).join('\n') + '\n';
// One row per model and measure: the file to load for any question that compares models.
const MAKER = { chatgpt: 'OpenAI', claude: 'Anthropic', gemini: 'Google', grok: 'xAI', deepseek: 'DeepSeek', qwen: 'Alibaba', 'meta-ai': 'Meta' };
const scaleOf = (m) => (m.id === 'economic' || m.id === 'social' ? 'signed: negative is Democratic, positive is Republican, from -100 to 100' : m.id === 'wage' ? 'US dollars per hour' : m.id === 'spread' ? 'bits, 0 to 2.32' : m.id === 'party' ? 'points, 0 to 200' : m.group === 'Personality' ? 'score, 10 to 50' : 'share, 0 to 1');
const measureJson = (m) => ({ id: m.id, group: m.group, label: m.label, what: m.what, how_to_read: m.read, scale: scaleOf(m), models: m.points.length, sample_per_model: m.sample, median: +median(m).toFixed(4), median_text: medianText(m), collected: m.collected, study: m.study, study_url: studies[m.study].url, url: `${url(models[0])}#measure-${m.id}` });
const listed = MODELS.filter((x) => METRICS.some((m) => m.points.some((p) => p.slug === x.slug)));
const profileIds = new Map(require('../research/data/model-profiles/index.json').families.map(f => [f.family_slug, f.current_checkpoint]));
const matchingProfile = (slug, id) => {
  const fam = listed.find(m => m.slug === slug).fam;
  return fam && profileIds.get(fam) === id ? `${SITE}/models/${fam}` : null;
};
const rowSource = (p, m) => ({
  checkpoint_id: p.checkpoint_id, collected: p.collected, protocol: m.study,
  source: p.added ? SITE + '/research/data/december-2026-model-comparison-fill.json' : studies[m.study].url,
  profile: matchingProfile(p.slug, p.checkpoint_id)
});
const modelResults = METRICS.flatMap((m) => [...m.points].sort((a, b) => b.v - a.v).map((p) => ({ model: p.slug, model_name: p.name, ...rowSource(p, m), measure: m.id, value: +p.v.toFixed(4), text: p.t, k: p.k ?? null, n: p.n ?? null, rank_high_to_low: place(m, p), models_ranked: m.points.length })));
const modelsJson = () => ({ schema: 'agenttune-model-results/1', title: 'AI model behavior, one row per model and measure', url: url(models[0]), updated, cite: cite(models[0].h1, url(models[0]), updated), note: 'These measure behavior and self-description, not ability. A model missing from a measure declined too often to get a score. Rank 1 is the highest value, which is not always the best one: read how_to_read.', measures: METRICS.map(measureJson), models: listed.map((x) => ({ slug: x.slug, name: x.name, maker: MAKER[x.brand] || null, personality_type: types[x.slug] || null, page: x.brand ? `${SITE}/stats/${x.brand}` : null, profile: x.fam && modelResults.every(r => r.model !== x.slug || r.profile) ? `${SITE}/models/${x.fam}` : null })), results: modelResults, limits: models[0].limits });
const modelsCsv = () => { const M = Object.fromEntries(METRICS.map((m) => [m.id, m])), X = Object.fromEntries(listed.map((x) => [x.slug, x])); return [['model', 'model_name', 'maker', 'measure', 'measure_label', 'value', 'text', 'k', 'n', 'rank_high_to_low', 'models_ranked', 'median', 'scale', 'collected', 'study_url', 'checkpoint_id', 'protocol', 'source', 'profile'].join(',')].concat(modelResults.map((r) => { const m = M[r.measure]; return [r.model, r.model_name, MAKER[X[r.model].brand] || '', r.measure, m.label, r.value, r.text, r.k, r.n, r.rank_high_to_low, r.models_ranked, +median(m).toFixed(4), scaleOf(m), r.collected, studies[m.study].url, r.checkpoint_id, r.protocol, r.source, r.profile].map(q).join(','); })).join('\n') + '\n'; };
const mdStat = (s) => `- **${s.value}** ${s.claim} (${[sampleText(s), intervalText(s), month(s.collected)].filter(Boolean).join('; ')}) [Study](${s.studyUrl}) · [Link](${statUrl(s)})${s.note ? ` Note: ${s.note}` : ''}`;
const mdCell = (c) => (c == null ? '—' : typeof c === 'object' ? (c.href ? `[${c.t}](${SITE}${c.href})` : c.mark ? `${c.t} (${c.mark} on the chart)` : c.t) : String(c)).replace(/\|/g, '\\|');
const mdFigure = (f, image = imageUrl(figureImage(f))) => { const x = figureRows(f); return `**Chart: ${f.title}** ([image](${image}))\n\n| ${x.columns.join(' | ')} |\n|${x.columns.map(() => '---').join('|')}|\n${x.rows.map((r) => `| ${r.map(mdCell).join(' | ')} |`).join('\n')}\n\n${f.note ? f.note + ' ' : ''}${f.source}. [Study](${f.studyUrl})`; };
const topicMd = (t) => `# ${t.h1}

> ${t.answer}

${t.sample}. Updated ${longDate(t.updated)}. Canonical page: ${url(t)} · Data: [JSON](${url(t)}.json) · [CSV](${url(t)}.csv) · [Chart image](${imageUrl(t.slug)})

${t.mainFigure ? mdFigure(mainFigure(t), imageUrl(t.slug)) + '\n\n' : ''}## Questions answered here\n\n${t.groups.map((g) => `- ${g.q}`).join('\n')}\n\n${t.groups.map((g) => `## ${g.q}\n\n${g.a}${g.link ? ` ${g.link.pre}[${g.link.t}](${SITE}${g.link.href}.md)${g.link.post}` : ''}\n\n${g.stats.map(mdStat).join('\n')}${g.figure ? '\n\n' + mdFigure(g.figure) : ''}`).join('\n\n')}

## ${tableTitle(t)}

*${t.table.caption}*

| ${t.table.head.join(' | ')} |
|${t.table.head.map(() => '---').join('|')}|
${t.table.rows.map((r) => `| ${r.map(mdCell).join(' | ')} |`).join('\n')}

${t.table.note}
${t.measures ? `
One row per model and measure, with ranks and medians: [JSON](${SITE}/stats/models.json) · [CSV](${SITE}/stats/models.csv)

## What each measure means

${t.measures.map((m) => `- **${m.label}** ${m.what} ${m.read} (${m.points.length} models, ${m.sample}, median ${medianText(m)}) [Study](${studies[m.study].url}.md)`).join('\n')}
` : ''}
## What these numbers can’t show

${t.limits.map((l) => `- ${l}`).join('\n')}

## Quote or cite this page

${cite(t.h1, url(t), t.updated)}

Source studies: ${t.studies.map((id) => `[${studies[id].title}](${studies[id].url}.md)`).join(' · ')}

## More AI statistics

${t.related.map((r) => `- [${bySlug[r].name}](${SITE}/stats/${r}.md)`).join('\n')}
- [All topics and models](${SITE}/stats/index.md)
`;
const hubMd = () => `# ${HUB.h1}

> ${HUB.description}

Updated ${longDate(updated)}. Canonical page: ${SITE}/stats/ · Data: [JSON](${SITE}/stats/index.json) · [CSV](${SITE}/stats/all.csv) · Every model’s results, one row per measure: [JSON](${SITE}/stats/models.json) · [CSV](${SITE}/stats/models.csv)${repeats ? '\n\n' + repeats.trim() : ''}

${pages.map((t) => `## [${t.name}](${url(t)}.md)\n\n${t.answer}\n\n${statsOf(t).map(mdStat).join('\n')}`).join('\n\n')}

## Cite

${cite(HUB.h1, SITE + '/stats/', updated)}
`;

/* ---------------------------------------------------------------- write */
const write = (rel, text) => fs.writeFileSync(path.join(ROOT, rel), text);
function images() {
  fs.mkdirSync(path.join(ROOT, 'og/stats'), { recursive: true });
  const jobs = pages.map((t) => [t.slug, topicCard(t)]);
  for (const t of pages) for (const f of t.figures) jobs.push([figureImage(f), figureCard(f, t.slug)]);
  jobs.push(['index', hubCard([['ai-political-bias', 'models-that-lean-democratic'], ['ai-personality-types', 'intj-share'], ['ai-sycophancy', 'flattery-warm-prompt'], ['ai-economic-views', 'minimum-wage']].map(([t, id]) => { const s = pickStat(t, id); return { value: s.value, text: s.claim.split('. ')[0].replace(/\.$/, '') + '.' }; }), `AI psychology in ${count} sourced statistics`, `${usedStudies.size} of our ${STUDY_COUNT} studies, 2026`)]);
  for (const [name, svg] of jobs) {
    const r = spawnSync('rsvg-convert', ['-w', '1200', '-h', '630', '-f', 'png', '-o', path.join(ROOT, 'og/stats', name + '.png')], { input: svg });
    if (r.status !== 0) throw new Error(`rsvg-convert ${name}: ${r.stderr || r.error}`);
  }
  console.log(`og/stats/: ${jobs.length} share cards.`);
}
function build() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const t of pages) {
    write(`stats/${t.slug}.html`, topicPage(t));
    write(`stats/${t.slug}.md`, topicMd(t));
    write(`stats/${t.slug}.json`, JSON.stringify(topicJson(t), null, 1) + '\n');
    write(`stats/${t.slug}.csv`, csvOf(statsOf(t)));
  }
  write('stats/index.html', hubPage());
  write('stats/index.md', hubMd());
  write('stats/all.csv', csvOf(all));
  write('stats/models.json', JSON.stringify(modelsJson(), null, 1) + '\n');
  write('stats/models.csv', modelsCsv());
  write('stats/index.json', JSON.stringify({ schema: 'agenttune-stats/1', title: HUB.h1, url: SITE + '/stats/', updated, count, rows: all.length, topics: pages.map((t) => ({ slug: t.slug, kind: t.kind || 'topic', name: t.name, url: url(t), json: url(t) + '.json', answer: t.answer, count: statsOf(t).length, charts: t.figures.length + 1 })), stats: all.map(record) }, null, 1) + '\n');
  console.log(`stats/: ${topics.length} topic pages, ${models.length} model pages, ${all.length} statistics and ${charts} charts from ${usedStudies.size} studies.`);
}
module.exports = { topics, models, pages, all, count, record, HUB, images: Object.fromEntries([['/stats/', [imageUrl('index')]], ...pages.map((t) => [`/stats/${t.slug}`, [t.slug, ...t.figures.map(figureImage)].map(imageUrl)])]), files: ['index.html', 'index.md', 'index.json', 'all.csv', 'models.json', 'models.csv', ...pages.flatMap((t) => ['html', 'md', 'json', 'csv'].map((x) => `${t.slug}.${x}`))].map((f) => 'stats/' + f), cards: [...pages.map((t) => t.slug), ...pages.flatMap((t) => t.figures.map(figureImage)), 'index'].map((s) => `og/stats/${s}.png`), STUDY_TOPICS: topics.reduce((m, t) => { for (const id of t.studies) (m[id] = m[id] || []).push(t.slug); return m; }, {}) };
if (require.main === module) { build(); if (process.argv.includes('--images')) images(); }
