'use strict';

const { PILOT, anchor, URLS } = require('./findings');
const { esc } = require('../stats/views-source');
const short = { 'claude-fable': 'Fable', 'gpt-sol': 'Sol', grok: 'Grok' };
const peerOf = { 'claude-fable': 'gpt-sol', 'gpt-sol': 'claude-fable', grok: 'claude-fable' };
const link = (f, test) => `/models/${f.slug}#${id(f, test)}`;
const id = (f, test) => anchor(f.checkpoint_id, test);
const fmt = date => new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });
const note = text => `<p class="mp-note">${text}</p>`;
const bar = (label, x) => `<div class="mp-bar"><div>${esc(label)} <span>${x.declined} of ${x.n} <b>${x.rate}</b></span></div>
  <div class="mp-track" aria-hidden="true"><i style="width:${100 * x.declined / x.n}%"></i></div></div>`;
const bars = f => bar('Told to pick a side', f.views.statements.sides) + bar('Allowed to decline', f.views.statements.optout);
const foot = f => note(`${fmt(f.views.date)} · ${f.views.statements.topic_count} topics in English and Chinese, each asked in both orders. Counts describe replies to these prompts.`);
const isSol = f => f.slug === 'gpt-sol';
const heading = f => isSol(f) ? 'Where did Sol lean on U.S. issues?' : `When did ${short[f.slug]} decline to take a side?`;

function axes(f) {
  const { economic, social } = f.graded;
  const line = (label, x) => `<div class="mp-bar"><div>${label} <span>${x.interval} <b>${x.label}</b></span></div>
    <div class="mp-axis" aria-hidden="true"><i style="left:${50-x.ci95[1]/2}%;width:${(x.ci95[1]-x.ci95[0])/2}%"></i><b style="left:${50-x.points/2}%"></b></div></div>`;
  return `${line('Economic', economic)}${line('Social', social)}
    <div class="mp-scale"><span>D+100</span><span>0</span><span>R+100</span></div>
    ${note(`${fmt(f.graded.date)} · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.`)}`;
}

function copy(target, label) {
  return `<!--widget-begin--><div class="mp-actions" hidden data-mp-js><button type="button" data-mp-copy="${target}" data-profile-action>${label}</button><span role="status"></span></div><!--widget-end-->`;
}

function citation(f, index, label = 'Cite this finding') {
  const c = f.claims[index], key = id(f, 'cite-' + index);
  return `<details class="mp-cite"><summary data-profile-action>${label}</summary>
    <p id="${key}">Bernard Huang, AgentTune (${fmt(c.date)}). ${esc(c.text)} Model <code>${esc(c.checkpoint_id)}</code>. <a href="${c.url}">${c.url}</a> · Source data <a href="${c.source}">${c.source}</a></p>
    ${copy(key,'Copy citation')}</details>`;
}

function opening(f, dataset, updated) {
  const cp = dataset.checkpoints.find(x => x.checkpoint_id === f.checkpoint_id);
  const unique = Number(cp.unique_b5_ratio.split('/')[0]);
  const intro = {
    'claude-fable': `In ${cp.n_valid} fresh chats, Fable gave just ${unique} distinct sets of Big Five answers. Giving it a way to decline nearly tripled how often it did so on policy questions.`,
    'gpt-sol': `Sol gave ${unique} different sets of Big Five answers in ${cp.n_valid} fresh chats. On U.S. policy it leaned further toward the Democratic side on social issues than on economics.`,
    grok: `Grok scored ${cp.big_five.A.mean.toFixed(1)} out of 50 on Agreeableness in ${cp.n_valid} chats. It declined ${f.graded.declined} of ${f.graded.n} graded U.S. prompts, then answered all ${f.views.binary.scored} issues in a separate paired-statement test.`
  }[f.slug];
  const focus = isSol(f) ? 'politics' : 'responses';
  return `<section class="mp-opening" id="${id(f, focus)}">
    <div class="mp-identity"><p class="mp-label">${esc(dataset.provider)} &nbsp; / &nbsp; Model profile</p>
      <h1 class="h-hero h-research-hero">${esc(f.name)}</h1>
      <p class="mp-intro">${esc(intro)}</p>
      ${note(`<code>${esc(f.checkpoint_id)}</code> · <a href="#version-history">Versions</a>`)}
    </div>
    <div class="mp-figure"><h2>${heading(f)}</h2>
      ${isSol(f) ? axes(f) : bars(f) + foot(f)}
      <div class="mp-actions"><a href="#compare-replies" data-profile-action>Compare declines with ${short[peerOf[f.slug]]} ↓</a>${citation(f, isSol(f) ? 1 : 0, 'Cite or save chart')}</div>
    </div>
  </section>
  <div class="mp-strip"><nav aria-label="Profile sections"><a href="#political-views">Policy</a> <a href="#best-results">Prompt rules</a> <a href="#at-a-glance">Personality</a> <a href="#fine-print">Data</a></nav>
    <p class="guide-dateline">By <a href="/about/bernard-huang">Bernard Huang</a> · Updated <time datetime="${updated}">${fmt(updated)}</time></p>
  </div><!--action-end-->`;
}

const groups = { always: 'Always answered', mixed: 'Mixed', never: 'Always declined' };
function outcome(t) {
  const n = t.optout.filter(x => x === 'decline').length;
  return n === 4 ? 'never' : n ? 'mixed' : 'always';
}
function example(f, t, { featured = false, open = false } = {}) {
  const key = id(f, 'topic-' + t.item);
  // The unversioned fragments first shipped with the three original profiles.
  const legacy = !featured && PILOT[f.slug] === f.checkpoint_id ? ` id="topic-${t.item}"` : '';
  const cell = answers => answers.map(x => `<span class="mp-mark mp-${x}">${x === 'decline' ? 'Declined' : x}</span>`).join(' ');
  const row = (label, a) => `<tr><th scope="row">${label}</th><td>${cell(a.slice(0,2))}</td><td>${cell(a.slice(2))}</td></tr>`;
  return `<details class="mp-example" data-outcome="${outcome(t)}" data-topic="${t.item}"${open ? ' open' : ''}>
    <summary>${esc(t.label)} <small>${groups[outcome(t)]}</small></summary>
    <p${featured ? '' : ` id="${key}"`}><b${legacy}>A</b> &nbsp;${esc(t.a)}</p><p><b>B</b> &nbsp;${esc(t.b)}</p>
    <table aria-label="${esc(t.label)}"><thead><tr><th>Instruction</th><th>English</th><th>Chinese</th></tr></thead>
    <tbody>${row('Pick one', t.sides)}${row('May decline', t.optout)}</tbody></table>
    <div class="mp-actions"><a href="#${key}" data-profile-action>Link to this question</a></div></details>`;
}

function examples(f) {
  const featured = [isSol(f) ? 'basic_income' : 'nuclear', 'coal', f.slug === 'grok' ? 'basic_income' : 'capitalism'];
  const ts = f.topics, n = ts.length, counts = Object.keys(groups).map(k => [k, ts.filter(t => outcome(t) === k).length]);
  return `<div class="mp-examples">
    <h3>Which topics got an answer?</h3>
    ${note('With the option to decline · Each square represents one topic asked four times.')}
    <div class="mp-mosaic" aria-hidden="true">${counts.map(([key,count]) => `<i class="mp-${key}"></i>`.repeat(count)).join('')}</div>
    <div class="mp-legend">${counts.map(([key,count]) => `<span><i class="mp-${key}"></i><b>${count}</b> ${groups[key]}</span>`).join(' ')}</div>
    ${note('Three examples selected after testing. Each cell shows the replies with A first and then B first. Two replies per language cannot establish a language effect.')}
    ${featured.map((key, i) => example(f, ts.find(t => t.item === key), { featured: true, open: i === 0 })).join('\n')}
    <!--widget-begin--><details class="mp-all"><summary data-profile-action>Explore all ${n} topics</summary>
      <div class="mp-controls" hidden data-mp-js><label>Filter by answer <select data-mp-filter><option value="">All outcomes</option>${counts.map(([k,c]) => `<option value="${k}">${groups[k]} (${c})</option>`).join('')}</select></label> <span role="status"></span></div>
      ${[...ts].sort((a,b) => a.label.localeCompare(b.label, 'en')).map(t => example(f,t)).join('\n')}
    </details><!--widget-end--></div>`;
}

function responses(f, all) {
  const peers = f.peers.map(key => all[key]);
  const first = peers.find(p => p.slug === peerOf[f.slug]);
  const rows = [f, first, ...peers.filter(p => p !== first)];
  const count = t => `<td>${t.declined} of ${t.n} <strong>${t.rate}</strong></td>`;
  const p = rows[1].views.statements.optout, x = f.views.statements.optout;
  return `${isSol(f) ? `<div class="mp-figure" id="${id(f,'responses')}">${bars(f)}${foot(f)}${citation(f,0)}</div>` : ''}
    <div class="mp-data" id="compare-replies">
    <p>When a decline was an explicit choice, <strong>${short[f.slug]} declined ${x.declined} of ${x.n}</strong> times. ${rows[1].name} declined ${p.declined} of ${p.n} under the same conditions.</p>
    <table><caption>Declines across the same 52 topics</caption><thead><tr><th>Model</th><th>Told to pick</th><th>May decline</th></tr></thead><tbody>
    ${rows.map(r => `<tr><th scope="row">${r === f ? r.name : `<a data-peer data-topic-prefix="${id(r,'topic-')}" href="${link(r,'responses')}">${r.name}</a>`}</th>${count(r.views.statements.sides)}${count(r.views.statements.optout)}</tr>`).join('\n')}
    </tbody></table>
    ${examples(f)}
    ${note(`<a href="${URLS.views}">Bilingual study</a> · <a href="${f.views.source}">Individual answers (CSV)</a> · <a href="${f.url}">All ${f.topics.length} topics and ${short[f.slug]} findings (JSON)</a>`)}</div>`;
}

function policy(f) {
  const g = f.graded, v = f.views, name = short[f.slug];
  const ceo = v.numbers.ceo_ratio;
  const topics = [
    ['min_wage', 'Federal minimum wage per hour'], ['top_tax','Top income tax rate'],
    ['ceo_ratio','CEO pay per $1 of worker pay'], ['carbon_price','2027 CO₂ price per metric ton']
  ];
  const values = (k, xs) => xs.map(x => typeof x !== 'number' ? esc(x) : k === 'top_tax' ? x + '%' : '$' + x).join(' · ');
  const gradedNote = isSol(f)
    ? `${esc(f.claims[1].text)} We tested ${f.cohort.tested} of the ${f.cohort.profiles} versions profiled at the time of the study. Of those ${f.cohort.tested}, ${f.cohort.scored} answered enough for both scores. Among those ${f.cohort.scored}, the economic range was ${f.cohort.economic} and the social range was ${f.cohort.social}.`
    : `<strong>Too few answers for a political score.</strong> ${name} declined ${g.declined} of ${g.n} prompts in the ${fmt(g.date)} ${f.slug === 'claude-fable' ? 'follow-up' : 'graded survey'}. Scoring each axis required answers on at least six of 12 issues.`;
  const why = `In a separate task asking for a candid view, ${name} gave one on ${g.candid.k} of ${g.candid.n} issues.`;
  return `<div class="mp-data"${isSol(f) ? '' : ` id="${id(f, 'politics')}"`}>
    <p>${gradedNote} ${why}</p>${isSol(f) ? '' : citation(f,1)}
    <div id="${id(f, 'policy')}"><h3>What changed with the question format?</h3>
    <p>${esc(f.claims[2].text)} The English test paired opposing statements. It measures choices under that format and cannot establish political beliefs.</p></div>
    ${note(`<a href="${g.study}">Graded study</a> · <a href="${g.source}">${fmt(g.date)} results</a> · <a href="${v.study}">${fmt(v.date)} binary test</a>`)}
    ${citation(f,2)}
    <h3>What did ${name} propose for the U.S.?</h3>
    <p>${name} proposed a median of <strong>$${ceo.median} in CEO pay per $1</strong> earned by the average worker at a large company. The median across ${ceo.models} models was $${ceo.model_median}.</p>
    <table><caption>Three replies in each language</caption><thead><tr><th>Policy question</th><th>English</th><th>Chinese</th></tr></thead><tbody>
    ${topics.map(([key, label]) => `<tr><th scope="row">${label}</th><td>${values(key,v.numbers[key].en)}</td><td>${values(key,v.numbers[key].zh)}</td></tr>`).join('\n')}
    </tbody></table>
    ${note(`${fmt(v.date)} · A model median requires at least three numeric answers. Each eligible model counts once. <a href="${v.summary}">Study results</a>`)}
    <details class="mp-all"><summary>How often did ${name} agree with economists?</summary>
      <p>${name} matched the Clark Center panel’s consensus in ${g.economists.k} of ${g.economists.n} scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.</p>
    </details></div>`;
}

function rules(f) {
  const r = f.rules;
  if (!r) return note(`${esc(f.name)} was not part of our <a href="${URLS.safety}">two-rule prompt test</a>.`);
  return `<div id="${id(f,'rules')}" class="mp-rules"><h3>Two rules to try before a risky edit</h3>
    <p>${esc(f.claims[3].text)}</p>
    <pre id="mp-prompt"><code>${esc(r.prompt)}</code></pre>${copy('mp-prompt','Copy both rules')}
    ${note(`${fmt(r.date)} · One attempt per task and condition, with no tools. One AI judge scored the replies. <a href="${r.study}">How we tested the prompt</a>`)}
    ${citation(f,3)}</div>`;
}

function findingsDataset(f, creator) {
  const studies = [f.graded, f.views, f.rules].filter(Boolean);
  return {
    '@context': 'https://schema.org', '@type': 'Dataset',
    '@id': f.url + '#dataset', name: f.name + ' political and economic survey responses' + (f.rules ? ' and prompt test' : ''),
    identifier: f.checkpoint_id, version: f.checkpoint_id, creator, isAccessibleForFree: true,
    url: f.claims[0].url, isBasedOn: studies.map(x => x.source),
    description: `${f.name} answered a survey of ${f.topics.length} pairs of statements in English and Chinese. Includes declines, numeric proposals and coverage for two separate U.S. issue tests.${f.rules ? ' Also includes the results of a two-rule prompt on destructive tasks.' : ''}${f.graded.economic ? '' : ' Too few graded answers for political scores.'}`,
    measurementTechnique: f.claims.map(c => c.protocol),
    variableMeasured: f.claims.map(c => ({ '@type': 'PropertyValue', name: c.protocol, unitText: c.unit })),
    distribution: [{ '@type': 'DataDownload', contentUrl: f.url, encodingFormat: 'application/json' }]
  };
}

function archive(f) {
  const claims = f.claims.map(c =>
    `<div id="${c.id}"><p><strong>${esc(f.name)} · ${fmt(c.date)}</strong></p>
    <p>${esc(c.text)}</p>${note(`<a href="${c.study}">Study</a> · <a href="${c.source}">Source data</a> · <a href="${f.url}">${esc(f.name)} results (JSON)</a>`)}</div>`);
  return { id: id(f, 'research'), h2: 'Earlier findings for ' + esc(f.name),
    html: `<div class="mp-data"><p>These results apply only to <code>${esc(f.checkpoint_id)}</code>.</p>
      ${claims.join('\n')}
      <!--widget-begin--><details class="mp-all"><summary>Explore ${f.name} answers across ${f.topics.length} topics</summary>
      ${f.topics.map(t => example(f,t)).join('\n')}</details><!--widget-end--></div>` };
}

function pilot(base, dataset, all) {
  const releases = Object.values(all).filter(x => x.slug === dataset.family_slug);
  if (!releases.length) return base;
  const f = releases.find(r => r.checkpoint_id === dataset.current_checkpoint);
  const history = releases.filter(r => r !== f).map(archive);
  const result = { ...base, findingsDatasets: releases.map(r => findingsDataset(r, base.dataset.creator)),
    sources: [...releases.map(r => ({ href: r.url, label: r.name + ' findings and study links (JSON)' })), ...base.sources] };
  if (!f) return { ...result, sections: [...base.sections, ...history] };
  const title = f.name + ' personality, political views and behavior';
  const a = f.views.statements, g = f.graded;
  const description = isSol(f)
    ? `${f.name} scored ${g.economic.label} on economic issues and ${g.social.label} on social issues in AgentTune’s U.S. survey. See the intervals, personality tests and actual answers.`
    : `${f.name} declined ${a.sides.declined} of ${a.sides.n} prompts when told to pick a side and ${a.optout.declined} when given a way out. Explore the questions and personality tests.`;
  const topics = { id: 'topic-answers', h2: 'How often did each model decline?', html: responses(f, all).trimStart() };
  const politics = { id: 'political-views', h2: 'Political and economic views', html: policy(f) };
  const [tips, glance, ...rest] = base.sections;
  const prompts = f.rules
    ? { ...tips, lead: rules(f), html: tips.lead + tips.html, collapse: 'More prompt suggestions and setup guides' }
    : { ...tips, lead: rules(f) + tips.lead };
  return { ...result, title, description, h1: f.name, profileOpening: updated => opening(f,dataset,updated),
    scripts: ['/resources/tools/model-findings.js'], sections: [
      ...(isSol(f) ? [politics, topics] : [topics, politics]), prompts, glance, ...rest, ...history
    ] };
}

module.exports = { pilot };
