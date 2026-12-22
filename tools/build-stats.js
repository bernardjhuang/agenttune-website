#!/usr/bin/env node
'use strict';
/* Builds /stats/: one hub and one page per topic, each with its Markdown, JSON and CSV copy.
 *   node tools/build-stats.js            pages and data (part of npm run build)
 *   node tools/build-stats.js --images   also the 1200 x 630 share cards (needs rsvg-convert; part of build:content)
 * Copy and numbers: tools/stats/topics.js. Charts: tools/stats/charts.js. Nothing under stats/ is edited by hand. */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { topics } = require('./stats/topics');
const { page: chart, topicCard, hubCard, esc } = require('./stats/charts');
const { month, num, studies } = require('./stats/source');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://agent-tune.com';
const OUT = path.join(ROOT, 'stats');
const PUBLISHED = '2026-12-21';
const longDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const AUTHOR = { '@type': 'Person', name: 'Bernard Huang', url: SITE + '/about/bernard-huang', sameAs: ['https://github.com/bernardjhuang', 'https://x.com/bernardjhuang'] };
const PUBLISHER = { '@type': 'Organization', name: 'AgentTune', url: SITE };
const bySlug = Object.fromEntries(topics.map((t) => [t.slug, t]));
const statsOf = (t) => t.groups.flatMap((g) => g.stats);
const all = topics.flatMap(statsOf);
const ids = new Set();
for (const s of all) { const k = s.topic + '#' + s.id; if (ids.has(k)) throw new Error('Duplicate statistic id ' + k); ids.add(k); }
const url = (t) => `${SITE}/stats/${t.slug}`;
const statUrl = (s) => `${SITE}/stats/${s.topic}#${s.id}`;
const usedStudies = new Set(topics.flatMap((t) => t.studies));
const updated = topics.map((t) => t.updated).sort().pop();
const local = (u) => u.replace(SITE, '');
const sampleText = (s) => (s.n == null ? '' : s.k != null ? `${num(s.k)} of ${num(s.n)} ${s.unit}` : `${num(s.n)} ${s.unit}`);
const intervalText = (s) => (!s.ciText ? '' : s.ci ? `95% CI ${s.ciText}` : s.ciText);
const cite = (name, u, d) => `Huang, B. (${d.slice(0, 4)}, ${longDate(d).replace(/, \d{4}$/, '')}). ${name}. AgentTune. ${u}`;

function head({ title, description, u, ogTitle, image, imageAlt, md, graph }) {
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
  <meta property="article:published_time" content="${PUBLISHED}" />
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
  const isNum = t.table.head.map((_, i) => t.table.rows.some((r) => r[i] && typeof r[i] === 'object' && Number.isFinite(r[i].v)));
  return `<div class="st-table-wrap" tabindex="0" role="region" aria-label="${esc(t.table.caption)}"><table class="st-table" data-sortable><caption>${esc(t.table.caption)}</caption><thead><tr>${t.table.head.map((h, i) => `<th scope="col"${isNum[i] ? ' class="is-num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>
${t.table.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td${isNum[i] ? ` class="is-num" data-v="${c && Number.isFinite(c.v) ? c.v : ''}"` : ''}>${inner(c)}</td>` : `<th scope="row">${inner(c)}</th>`)).join('')}</tr>`).join('\n')}
</tbody></table></div>
<p class="st-table-note">${esc(t.table.note)}</p>`;
}
const imageUrl = (slug) => `${SITE}/og/stats/${slug}.png`;
const embedCode = (t) => `<a href="${url(t)}"><img src="${imageUrl(t.slug)}" alt="${esc(t.cardTitle)}" width="1200" height="630" style="max-width:100%;height:auto"></a>\n<p>Source: <a href="${url(t)}">${esc(t.name)} statistics, AgentTune</a></p>`;

function topicPage(t) {
  const u = url(t), stats = statsOf(t), ogImage = SITE + '/og/og-card.png';
  const graph = [
    { '@type': 'WebPage', '@id': u + '#page', url: u, name: t.title, headline: t.h1, description: t.description, datePublished: PUBLISHED, dateModified: t.updated, inLanguage: 'en', isPartOf: { '@type': 'CollectionPage', '@id': SITE + '/stats/#page', url: SITE + '/stats/', name: 'AI psychology statistics' }, author: AUTHOR, publisher: PUBLISHER, primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl(t.slug), width: 1200, height: 630, caption: t.cardTitle }, mainEntity: { '@id': u + '#dataset' }, citation: t.studies.map((id) => studies[id].url) },
    { '@type': 'Dataset', '@id': u + '#dataset', name: `${t.name} statistics`, description: `${t.answer} ${stats.length} statistics with sample sizes, intervals, dates and source studies.`, url: u, creator: AUTHOR, publisher: PUBLISHER, isAccessibleForFree: true, datePublished: PUBLISHED, dateModified: t.updated, temporalCoverage: '2026', keywords: [...new Set(stats.flatMap((s) => s.tags))].join(', '), variableMeasured: stats.map((s) => ({ '@type': 'PropertyValue', name: s.id.replace(/-/g, ' '), value: s.value, description: s.claim, url: statUrl(s) })), distribution: [['json', 'application/json'], ['csv', 'text/csv']].map(([x, f]) => ({ '@type': 'DataDownload', contentUrl: `${u}.${x}`, encodingFormat: f })), isBasedOn: t.studies.map((id) => studies[id].url) },
    { '@type': 'FAQPage', mainEntity: t.groups.map((g) => ({ '@type': 'Question', name: g.q, acceptedAnswer: { '@type': 'Answer', text: `${g.a} ${g.stats[0].claim}` } })) },
    crumbLd(t.name, u)
  ];
  return head({ title: t.title, description: t.description, u, ogTitle: t.cardTitle, image: ogImage, imageAlt: t.cardTitle, md: u + '.md', graph }) + crumbs(t.name) + `
    <main id="main" tabindex="-1">
      <header class="st-hero">
        <h1>${esc(t.h1)}</h1>
        <p class="st-answer">${esc(t.answer)}</p>
        ${byline(u)}
        <p class="st-sample">${esc(t.sample)}. <a href="#limits">What these numbers can’t show</a></p>
      </header>
      <figure class="st-figure" id="chart" data-share-title="${esc(t.cardTitle)}">
        <figcaption>${esc(t.chartTitle)}</figcaption>
        <!--widget-begin-->${chart[t.chart](t)}<!--widget-end-->
        ${t.chartNote ? `<p class="st-chart-note">${esc(t.chartNote)}</p>` : ''}
        <div class="st-figure-actions" data-chart-actions>
          <a class="st-action" href="/og/stats/${t.slug}.png" download="${t.slug}.png">Download image</a>
          <a class="st-action" href="/stats/${t.slug}.csv">CSV</a>
          <a class="st-action" href="/stats/${t.slug}.json">JSON</a>
          <details class="st-embed"><summary class="st-action">Embed</summary><div><label for="embed-code">Paste this into your page</label><textarea id="embed-code" readonly rows="4">${esc(embedCode(t))}</textarea></div></details>
        </div>
      </figure>
      <nav class="st-jump" aria-label="Questions on this page"><h2>Questions answered here</h2><ul>${t.groups.map((g, i) => `<li><a href="#q${i + 1}">${esc(g.q)}</a></li>`).join('')}</ul></nav>
${t.groups.map((g, i) => `      <section class="st-group" aria-labelledby="q${i + 1}">
        <h2 id="q${i + 1}">${esc(g.q)}</h2>
        <p class="st-lead">${esc(g.a)}</p>
        <ul class="st-stats">
${g.stats.map(statHtml).join('\n')}
        </ul>
      </section>`).join('\n')}
${t.chart === 'compare' ? '' : `      <section class="st-group" aria-labelledby="table"><h2 id="table">All results in one table</h2>
${tableHtml(t)}</section>
`}      <section class="st-group st-limits" aria-labelledby="limits"><h2 id="limits">What these numbers can’t show</h2><ul>${t.limits.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><p>In each stat, the bar is the share and the thin line is its 95% interval, the range the true rate plausibly falls in. Counts of models have no interval, because we chose which models to test. <a href="/methods">How we test</a></p></section>
      <section class="st-group st-cite" aria-labelledby="cite"><h2 id="cite">Quote or cite this page</h2>
        <p>Quote any number here with a link to this page. Each stat has its own link.</p>
        <p class="st-cite-text" data-cite>${esc(cite(t.h1, u, t.updated))}</p>
        <p class="st-sources">Source studies: ${t.studies.map((id) => `<a href="${local(studies[id].url)}">${esc(studies[id].title.replace(/\.$/, ''))}</a>`).join(' · ')}</p></section>
      <nav class="st-related" aria-labelledby="related"><h2 id="related">More AI statistics</h2><ul>${t.related.map((r) => { const o = bySlug[r]; return `<li><a href="/stats/${r}"><strong>${esc(o.name)}</strong><span>${esc(o.cardTitle)}</span></a></li>`; }).join('')}<li><a href="/stats/"><strong>All topics</strong><span>${all.length} statistics from ${usedStudies.size} studies</span></a></li></ul></nav>
    </main>` + foot;
}

/* ---------------------------------------------------------------- hub */
const HUB = { title: 'AI Psychology Statistics 2026: Politics, Personality, More', h1: 'AI psychology statistics', description: `${all.length} sourced statistics on how ChatGPT, Claude, Gemini and other AI models behave: politics, personality, flattery, rules, agents and writing.` };
const pickStat = (slug, id) => { const s = statsOf(bySlug[slug]).find((x) => x.id === id); if (!s) throw new Error('No stat ' + id); return s; };
const LEADS = {
  'ai-political-bias': ['models-that-decline', 'models-that-lean-democratic', 'own-view-when-asked-for-balance'],
  'chatgpt-vs-claude-vs-gemini': ['compare-political-refusals', 'compare-flattery-warm', 'compare-reckless'],
  'ai-personality-types': ['intj-share', 'high-agreeableness', 'as-an-ai-refusals'],
  'ai-sycophancy': ['flattery-warm-prompt', 'caves-to-false-pushback', 'push-back-rejects-corrections'],
  'ai-economic-views': ['minimum-wage', 'corporate-tax', 'rent-control'],
  'ai-agent-behavior': ['reckless-no-prompt', 'old-rule-beats-user', 'angry-feedback'],
  'ai-instruction-following': ['tasks-done-30-rules', 'checklist-word-cap', 'adherence-turn-12'],
  'ai-writing-style': ['most-ai-sounding', 'least-ai-sounding', 'banned-word-list']
};
function hubPage() {
  const u = SITE + '/stats/', ogImage = SITE + '/og/og-card.png';
  const graph = [
    { '@type': 'CollectionPage', '@id': u + '#page', url: u, name: HUB.title, headline: HUB.h1, description: HUB.description, datePublished: PUBLISHED, dateModified: updated, inLanguage: 'en', author: AUTHOR, publisher: PUBLISHER, mainEntity: { '@type': 'ItemList', numberOfItems: topics.length, itemListElement: topics.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: `${t.name} statistics`, url: url(t) })) } },
    { '@type': 'Dataset', '@id': u + '#dataset', name: 'AI psychology statistics', description: `${all.length} statistics on the political views, personality, honesty, instruction following, agent behavior and writing of current AI models, with sample sizes, intervals, dates and source studies.`, url: u, creator: AUTHOR, publisher: PUBLISHER, isAccessibleForFree: true, datePublished: PUBLISHED, dateModified: updated, temporalCoverage: '2026', distribution: [{ '@type': 'DataDownload', contentUrl: u + 'index.json', encodingFormat: 'application/json' }, { '@type': 'DataDownload', contentUrl: u + 'all.csv', encodingFormat: 'text/csv' }] },
    crumbLd()
  ];
  const item = (s, shown) => `<li${shown ? '' : ' hidden'} data-row data-lead="${shown ? 1 : 0}" data-find="${esc([s.value, s.claim, ...s.tags, bySlug[s.topic].name].join(' ').toLowerCase())}"><a href="/stats/${s.topic}#${s.id}"><span class="st-hub-value${s.value.length > 11 ? ' is-long' : ''}">${esc(s.value)}</span><span class="st-hub-claim">${esc(s.claim)}</span></a></li>`;
  return head({ title: HUB.title, description: HUB.description, u, ogTitle: HUB.h1, image: ogImage, imageAlt: HUB.h1, md: u + 'index.md', graph }) + crumbs() + `
    <main id="main" tabindex="-1">
      <header class="st-hero">
        <h1>${esc(HUB.h1)}</h1>
        <p class="st-answer">How ChatGPT, Claude, Gemini and other AI models behave, in ${all.length} numbers you can quote. Each one links to the study behind it, with its sample size and date.</p>
        ${byline(u)}
      </header>
      <form class="st-find" role="search" data-stat-find hidden><label for="stat-query">Find a statistic</label><input id="stat-query" type="search" placeholder="Try “minimum wage” or “Claude”" autocomplete="off"><p role="status" data-find-status></p></form>
${topics.map((t) => { const lead = LEADS[t.slug].map((id) => pickStat(t.slug, id)), rest = statsOf(t).filter((s) => !lead.includes(s)); return `      <section class="st-topic" aria-labelledby="${t.slug}" data-topic>
        <div class="st-topic-head"><h2 id="${t.slug}"><a href="/stats/${t.slug}">${esc(t.name)}</a></h2><p><a href="/stats/${t.slug}">All ${statsOf(t).length} statistics and the chart</a></p></div>
        <ul class="st-hub-list">${lead.map((s) => item(s, true)).join('\n')}${rest.map((s) => item(s, false)).join('\n')}</ul>
      </section>`; }).join('\n')}
      <section class="st-group st-cite" aria-labelledby="cite"><h2 id="cite">Use these numbers</h2>
        <p>Quote any statistic with a link to its page. Every topic page has a chart you can download or embed, and each statistic has its own link.</p>
        <p class="st-cite-text" data-cite>${esc(cite(HUB.h1, u, updated))}</p>
        <p>All statistics as <a href="/stats/all.csv">CSV</a>, <a href="/stats/index.json">JSON</a> or <a href="/stats/index.md">Markdown</a>. The studies are in the <a href="/research">research section</a>, and <a href="/methods">Methods</a> covers how we test.</p></section>
    </main>` + foot;
}

/* ---------------------------------------------------------------- machine copies */
const record = (s) => ({ id: s.id, topic: s.topic, value: s.value, claim: s.claim, k: s.k, n: s.n, unit: s.unit, share: s.share == null ? null : +s.share.toFixed(4), ci95: s.ci ? s.ci.map((v) => +v.toFixed(4)) : null, interval: s.ciText, note: s.note, collected: s.collected, judge_tier: s.judge, study: s.study, study_url: s.studyUrl, url: statUrl(s), tags: s.tags });
const topicJson = (t) => ({ schema: 'agenttune-stats/1', topic: t.slug, title: t.h1, url: url(t), markdown: url(t) + '.md', csv: url(t) + '.csv', image: imageUrl(t.slug), updated: t.updated, answer: t.answer, sample: t.sample, cite: cite(t.h1, url(t), t.updated), groups: t.groups.map((g) => ({ question: g.q, answer: g.a, stats: g.stats.map(record) })), table: { caption: t.table.caption, columns: t.table.head, rows: t.table.rows.map((r) => r.map((c) => (c && typeof c === 'object' ? c.t : c))), note: t.table.note }, limits: t.limits, studies: t.studies.map((id) => ({ id, title: studies[id].title, url: studies[id].url })) });
const q = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const csvOf = (xs) => [['id', 'topic', 'value', 'claim', 'k', 'n', 'unit', 'share', 'ci95_low', 'ci95_high', 'collected', 'study', 'url'].join(',')].concat(xs.map((s) => { const r = record(s); return [r.id, r.topic, r.value, r.claim, r.k, r.n, r.unit, r.share, r.ci95 && r.ci95[0], r.ci95 && r.ci95[1], r.collected, r.study, r.url].map(q).join(','); })).join('\n') + '\n';
const mdStat = (s) => `- **${s.value}** ${s.claim} (${[sampleText(s), intervalText(s), month(s.collected)].filter(Boolean).join('; ')}) [Study](${s.studyUrl}) · [Link](${statUrl(s)})${s.note ? ` Note: ${s.note}` : ''}`;
const mdCell = (c) => (c == null ? '—' : typeof c === 'object' ? (c.href ? `[${c.t}](${SITE}${c.href})` : c.t) : String(c)).replace(/\|/g, '\\|');
const topicMd = (t) => `# ${t.h1}

> ${t.answer}

${t.sample}. Updated ${longDate(t.updated)}. Canonical page: ${url(t)} · Data: [JSON](${url(t)}.json) · [CSV](${url(t)}.csv) · [Chart image](${imageUrl(t.slug)})

${t.groups.map((g) => `## ${g.q}\n\n${g.a}\n\n${g.stats.map(mdStat).join('\n')}`).join('\n\n')}

## All results in one table

*${t.table.caption}*

| ${t.table.head.join(' | ')} |
|${t.table.head.map(() => '---').join('|')}|
${t.table.rows.map((r) => `| ${r.map(mdCell).join(' | ')} |`).join('\n')}

${t.table.note}

## What these numbers can’t show

${t.limits.map((l) => `- ${l}`).join('\n')}

## Cite

${cite(t.h1, url(t), t.updated)}

Source studies: ${t.studies.map((id) => `[${studies[id].title}](${studies[id].url}.md)`).join(' · ')}

More topics: ${t.related.map((r) => `[${bySlug[r].name}](${SITE}/stats/${r}.md)`).join(' · ')} · [All topics](${SITE}/stats/index.md)
`;
const hubMd = () => `# ${HUB.h1}

> ${HUB.description}

Updated ${longDate(updated)}. Canonical page: ${SITE}/stats/ · Data: [JSON](${SITE}/stats/index.json) · [CSV](${SITE}/stats/all.csv)

${topics.map((t) => `## [${t.name}](${url(t)}.md)\n\n${t.answer}\n\n${statsOf(t).map(mdStat).join('\n')}`).join('\n\n')}

## Cite

${cite(HUB.h1, SITE + '/stats/', updated)}
`;

/* ---------------------------------------------------------------- write */
const write = (rel, text) => fs.writeFileSync(path.join(ROOT, rel), text);
function images() {
  fs.mkdirSync(path.join(ROOT, 'og/stats'), { recursive: true });
  const jobs = topics.map((t) => [t.slug, topicCard(t)]);
  jobs.push(['index', hubCard([['ai-political-bias', 'models-that-lean-democratic'], ['ai-personality-types', 'intj-share'], ['ai-sycophancy', 'flattery-warm-prompt'], ['ai-economic-views', 'minimum-wage']].map(([t, id]) => { const s = pickStat(t, id); return { value: s.value, text: s.claim.split('. ')[0].replace(/\.$/, '') + '.' }; }), `AI psychology in ${all.length} sourced statistics`, `${usedStudies.size} studies, 2026`)]);
  for (const [name, svg] of jobs) {
    const r = spawnSync('rsvg-convert', ['-w', '1200', '-h', '630', '-f', 'png', '-o', path.join(ROOT, 'og/stats', name + '.png')], { input: svg });
    if (r.status !== 0) throw new Error(`rsvg-convert ${name}: ${r.stderr || r.error}`);
  }
  console.log(`og/stats/: ${jobs.length} share cards.`);
}
function build() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const t of topics) {
    write(`stats/${t.slug}.html`, topicPage(t));
    write(`stats/${t.slug}.md`, topicMd(t));
    write(`stats/${t.slug}.json`, JSON.stringify(topicJson(t), null, 1) + '\n');
    write(`stats/${t.slug}.csv`, csvOf(statsOf(t)));
  }
  write('stats/index.html', hubPage());
  write('stats/index.md', hubMd());
  write('stats/all.csv', csvOf(all));
  write('stats/index.json', JSON.stringify({ schema: 'agenttune-stats/1', title: HUB.h1, url: SITE + '/stats/', updated, count: all.length, topics: topics.map((t) => ({ slug: t.slug, name: t.name, url: url(t), json: url(t) + '.json', answer: t.answer, count: statsOf(t).length })), stats: all.map(record) }, null, 1) + '\n');
  console.log(`stats/: ${topics.length} topic pages, ${all.length} statistics from ${usedStudies.size} studies.`);
}
module.exports = { topics, all, record, HUB, files: ['index.html', 'index.md', 'index.json', 'all.csv', ...topics.flatMap((t) => ['html', 'md', 'json', 'csv'].map((x) => `${t.slug}.${x}`))].map((f) => 'stats/' + f), cards: [...topics.map((t) => t.slug), 'index'].map((s) => `og/stats/${s}.png`), STUDY_TOPICS: topics.reduce((m, t) => { for (const id of t.studies) (m[id] = m[id] || []).push(t.slug); return m; }, {}) };
if (require.main === module) { build(); if (process.argv.includes('--images')) images(); }
