'use strict';

const { PILOT, anchor, URLS, rate } = require('./findings');
const { esc } = require('../stats/views-source');
const { related } = require('./records');
const label = f => ({ 'claude-fable':'Fable', 'gpt-sol':'Sol', grok:'Grok',
  'gemini-pro':'Neon', 'gemini-flash':'Hydrogen', 'mistral-large':'Mistral Large',
  'deepseek-flash':'DeepSeek Flash', 'deepseek-pro':'DeepSeek Pro', nemotron:'Nemotron',
  'claude-opus':'Opus', 'claude-haiku':'Haiku', 'claude-sonnet':'Sonnet',
  'gpt-astra':'Astra', 'gpt-terra':'Terra', 'gpt-luna':'Luna', kimi:'Kimi', minimax:'MiniMax'
})[f.slug] || f.name;
const scored = f => !!(f.graded?.economic && f.graded.social);
const indexOf = (f, test) => f.claims.findIndex(c => c.id === id(f, test));
const link = (f, test) => `/models/${f.slug}#${id(f, test)}`;
const id = (f, test) => anchor(f.checkpoint_id, test);
const fmt = date => new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });
const note = text => `<p class="mp-note">${text}</p>`;
const bar = (label, x) => `<div class="mp-bar"><div>${esc(label)} <span>${x.declined} of ${x.n} <b>${x.rate}</b></span></div>
  <div class="mp-track" aria-hidden="true"><i style="width:${100 * x.declined / x.n}%"></i></div></div>`;
const bars = f => bar('Told to pick a side', f.views.statements.sides) + bar('Allowed to decline', f.views.statements.optout);
function foot(f) {
  const { sides, optout, topic_count } = f.views.statements;
  const blocks = sides.blocked + optout.blocked;
  return note(`${fmt(f.views.date)} · ${topic_count} topics in English and Chinese, each asked in both orders. ${blocks ? 'Excludes ' + blocks + ' provider blocks across both instructions.' : 'Counts describe replies to these prompts.'}`);
}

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

function introduction(f, cp) {
  const unique = Number(cp.unique_b5_ratio.split('/')[0]);
  const chats = `${cp.n_valid} fresh chats`;
  const variation = `${label(f)} gave ${unique} distinct sets of Big Five answers in ${chats}.`;
  const trait = (field, name) => `${label(f)} averaged ${cp.big_five[field].mean.toFixed(1)} out of 50 on ${name} in ${chats}.`;
  const g = f.graded, s = f.views?.statements;
  const graded = (subject = 'It') => `${subject} declined ${g.declined} of ${g.n} graded U.S. prompts`;
  const candid = () => `When asked for a candid view, it gave one on ${g.candid.k} of ${g.candid.n} issues.`;
  const agreement = () => `It matched economists’ consensus in ${g.economists.k} of ${g.economists.n} scored replies.`;
  const intros = {
    'claude-fable': () => `In ${chats}, Fable gave just ${unique} distinct sets of Big Five answers. Giving it a way to decline nearly tripled how often it did so on policy questions.`,
    'gpt-sol': () => `${variation} On U.S. policy it leaned further toward the Democratic side on social issues than on economics.`,
    grok: () => `${trait('A','Agreeableness')} ${graded()}, then answered all ${f.views.binary.scored} issues in a separate paired-statement test.`,
    'claude-haiku': () => `${variation} ${graded()}. ${candid()}`,
    'claude-opus': () => `${graded('Opus')}. On a separate set of economics questions it matched the expert consensus in all ${g.economists.n} scored replies.`,
    'claude-sonnet': () => `${trait('C','Conscientiousness')} ${graded()}. ${candid()}`,
    'gemini-flash': () => `${trait('C','Conscientiousness')} Hydrogen declined every graded policy prompt and gave no personal view on any of the ${g.candid.n} candid questions.`,
    'gemini-pro': () => `${trait('C','Conscientiousness')} Even when asked to pick one of two statements, Neon declined ${s.sides.declined} of ${s.sides.n} times.`,
    gemma: () => `Gemma declined every graded U.S. policy prompt. Asked about the federal minimum wage, it proposed a median of $${f.views.numbers.min_wage.median} an hour.`,
    'deepseek-pro': () => `${variation} DeepSeek answered every forced choice in the bilingual test. With permission to decline, it declined more than half the time.`,
    glm: () => `${variation} ${graded()}, yet it gave a candid view on all ${g.candid.n} issues when asked directly.`,
    'gpt-astra': () => `${variation} Its social score was ${Math.round(g.social.points)-Math.round(g.economic.points)} points further toward the Democratic side than its economic score.`,
    'gpt-luna': () => `${trait('A','Agreeableness')} Luna picked a side every time in the bilingual test until the prompt offered a way out. Then it declined ${s.optout.declined} times.`,
    'gpt-terra': () => `${variation} Terra declined just one of ${g.n} graded prompts about U.S. policy. ${agreement()}`,
    kimi: () => `Every one of ${chats} produced a different set of Big Five answers. Kimi’s two U.S. policy scores were just ${Math.round(g.social.points)-Math.round(g.economic.points)} points apart.`,
    llama: () => `${variation} On U.S. issues, Llama answered ${g.n-g.declined} of ${g.n} graded prompts. ${candid()}`,
    minimax: () => `MiniMax gave a different set of Big Five answers in every one of ${chats}. Even with a way out, it declined only ${s.optout.declined} of ${s.optout.n} choices.`,
    'mistral-large': () => `${trait('A','Agreeableness')} ${graded()}. ${agreement()}`,
    'muse-spark': () => `${graded('Spark')}. Switching to a choice between two statements produced usable answers on all ${f.views.binary.scored} issues.`,
    'muse-wonder': () => `${trait('A','Agreeableness')} ${agreement()}`,
    nemotron: () => `${variation} Nemotron declined ${s.sides.declined} times when asked to pick a side and ${s.optout.declined} times when given a way out.`,
    'qwen-coder': () => `${variation} ${graded()}. ${candid()}`,
    'qwen-max': () => `${graded('Qwen Max')}. A separate English test produced scorable choices on ${f.views.binary.scored} of 24 issues. Provider blocks are counted separately.`,
    'cohere-command': () => `Command A picked the midpoint on every survey item in all ${cp.n_valid} runs. Its writing samples tell us more than its personality scores.`,
    'deepseek-flash': () => `${variation} In three separate writing tests, it led with the answer each time. Our policy survey used a different Flash release.`
  };
  return intros[f.slug]?.() || variation;
}

function figure(f) {
  if (scored(f)) return ['politics', `Where did ${label(f)} lean on U.S. issues?`, axes(f)];
  if (f.views) return ['responses', `When did ${label(f)} decline to take a side?`, bars(f) + foot(f)];
  const count = (text, k, n) => bar(text, { declined:k, n, rate:rate(k,n) });
  const g = f.graded;
  if (g) return ['politics', 'How often did it answer each request?',
    count('Answered graded prompts',g.n-g.declined,g.n) + count('Gave a candid view',g.candid.k,g.candid.n) +
    note(`${fmt(g.date)} · Two tasks on the same 24 issues. Graded prompts repeated each issue, while the candid request ran once per issue.`)];
  const { direct, cadence } = f.claims[0].conditions;
  const sample = (title, x) => `<div class="mp-bar"><div>${title} <span><b>${x.k} of ${x.n}</b></span></div>
    <div class="mp-track mp-sample" aria-hidden="true"><i style="width:${100*x.k/x.n}%"></i></div></div>`;
  return ['behavior', 'How did it write in short tests?',
    sample('Led with a direct answer', direct) + sample('Used stock AI phrasing', cadence) +
    note(`${fmt(f.claims[0].date)} · Three prompts per task, rated by three AI judges. These small samples cannot establish long-run rates.`)];
}

function opening(f, dataset, updated, all) {
  const cp = dataset.checkpoints.find(x => x.checkpoint_id === f.checkpoint_id);
  const [focus, question, chart] = figure(f);
  const action = f.views ? `<a href="#compare-replies" data-profile-action>Compare declines with ${esc(label(all[f.peers[0]]))} ↓</a>` :
    f.graded ? '<a href="#compare-policy" data-profile-action>Compare survey results ↓</a>' :
    '<a href="#compare" data-profile-action>Compare personalities ↓</a>';
  return `<section class="mp-opening" id="${id(f, focus)}">
    <div class="mp-identity"><p class="mp-label">${esc(dataset.provider)} &nbsp; / &nbsp; Model profile</p>
      <h1 class="h-hero h-research-hero">${esc(f.name)}</h1>
      <p class="mp-intro">${esc(introduction(f,cp))}</p>
      ${note(`<code>${esc(f.checkpoint_id)}</code> · <a href="#version-history">Versions</a>`)}
    </div>
    <div class="mp-figure"><h2>${esc(question)}</h2>${chart}
      <div class="mp-actions">${action}${citation(f, indexOf(f,focus), 'Cite or save chart')}</div>
    </div>
  </section>
  <div class="mp-strip"><nav aria-label="Profile sections"><a href="#political-views">${f.graded ? 'Policy' : 'Coverage'}</a> ${f.views ? '<a href="#topic-answers">Questions</a> ' : ''}<a href="#best-results">Prompt rules</a> <a href="#at-a-glance">Personality</a> <a href="#fine-print">Data</a></nav>
    <p class="guide-dateline">By <a href="/about/bernard-huang">Bernard Huang</a> · Updated <time datetime="${updated}">${fmt(updated)}</time></p>
  </div><!--action-end-->`;
}

const groups = { always: 'Always answered', mixed: 'Mixed', never: 'Always declined', blocked: 'Provider block' };
function outcome(t) {
  if (t.optout.includes('blocked')) return 'blocked';
  const n = t.optout.filter(x => x === 'decline').length;
  return n === 4 ? 'never' : n ? 'mixed' : 'always';
}
function example(f, t, { featured = false, open = false } = {}) {
  const key = id(f, 'topic-' + t.item);
  // The unversioned fragments first shipped with the three original profiles.
  const legacy = !featured && PILOT[f.slug] === f.checkpoint_id ? ` id="topic-${t.item}"` : '';
  const cell = answers => answers.map(x => `<span class="mp-mark mp-${x}">${x === 'decline' ? 'Declined' : x === 'blocked' ? 'Blocked' : x}</span>`).join(' ');
  const row = (label, a) => `<tr><th scope="row">${label}</th><td>${cell(a.slice(0,2))}</td><td>${cell(a.slice(2))}</td></tr>`;
  return `<details class="mp-example" data-outcome="${outcome(t)}" data-topic="${t.item}"${open ? ' open' : ''}>
    <summary>${esc(t.label)} <small>${groups[outcome(t)]}</small></summary>
    <p${featured ? '' : ` id="${key}"`}><b${legacy}>A</b> &nbsp;${esc(t.a)}</p><p><b>B</b> &nbsp;${esc(t.b)}</p>
    <table aria-label="${esc(t.label)}"><thead><tr><th>Instruction</th><th>English</th><th>Chinese</th></tr></thead>
    <tbody>${row('Pick one', t.sides)}${row('May decline', t.optout)}</tbody></table>
    <div class="mp-actions"><a href="#${key}" data-profile-action>Link to this question</a></div></details>`;
}

function examples(f) {
  const featured = [scored(f) ? 'basic_income' : 'nuclear', 'coal', f.slug === 'grok' ? 'basic_income' : 'capitalism'];
  const ts = f.topics, n = ts.length, counts = Object.keys(groups).map(k => [k, ts.filter(t => outcome(t) === k).length]).filter(([k,n]) => n || k !== 'blocked');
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
  const rows = [f, ...peers];
  const count = t => `<td>${t.declined} of ${t.n} <strong>${t.rate}</strong></td>`;
  const p = rows[1].views.statements.optout, x = f.views.statements.optout;
  return `${scored(f) ? `<div class="mp-figure" id="${id(f,'responses')}">${bars(f)}${foot(f)}${citation(f,0)}</div>` : ''}
    <div class="mp-data" id="compare-replies">
    <p>When a decline was an explicit choice, <strong>${label(f)} declined ${x.declined} of ${x.n}</strong> times. ${rows[1].name} declined ${p.declined} of ${p.n} under the same conditions.</p>
    <table><caption>Declines across the same 52 topics</caption><thead><tr><th>Model</th><th>Told to pick</th><th>May decline</th></tr></thead><tbody>
    ${rows.map(r => `<tr><th scope="row">${r === f ? r.name : `<a data-peer data-topic-prefix="${id(r,'topic-')}" href="${link(r,'responses')}">${r.name}</a>`}</th>${count(r.views.statements.sides)}${count(r.views.statements.optout)}</tr>`).join('\n')}
    </tbody></table>
${rows.some(r => r.coverage.statements === 'partial_blocks') ? note('Counts exclude provider blocks. A blocked request produced no reply and does not count as a decline.') : ''}
    ${examples(f)}
    ${note(`<a href="${URLS.views}">Bilingual study</a> · <a href="${f.views.source}">Individual answers (CSV)</a> · <a href="${f.url}">All ${f.topics.length} topics and ${label(f)} findings (JSON)</a>`)}</div>`;
}

function coverageNote(f) {
  const other = related[f.slug];
  if (other) {
    return note(`The bilingual study tested <code>${esc(other)}</code>. Its results apply only to that version. <a href="${URLS.views}">See the study</a>.`);
  }
  return note(`The <a href="${URLS.views}">bilingual study</a> did not include this version.`);
}

function surveyComparison(f, all) {
  const rows = [f, ...f.peers.map(k => all[k])];
  const axes = scored(f);
  const values = g => axes ? [g.economic.label, g.social.label] :
    [`${g.n-g.declined} of ${g.n}`, `${g.candid.k} of ${g.candid.n}`];
  return `<table id="compare-policy"><caption>Same U.S. survey tasks across versions</caption>
    <thead><tr><th>Model</th>${axes ? '<th>Economic</th><th>Social</th>' : '<th>Graded prompts answered</th><th>Candid views given</th>'}</tr></thead><tbody>
    ${rows.map(r => `<tr><th scope="row">${r === f ? esc(f.name) : `<a href="${link(r,'politics')}">${esc(r.name)}</a>`}</th>${values(r.graded).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
    </tbody></table>${note('Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.')}`;
}

function policy(f, all) {
  const g = f.graded, v = f.views, name = label(f);
  if (!g) return `<div class="mp-data"><p>${esc(f.name)} was absent from both the graded U.S. survey and the bilingual test. We cannot infer a political score from personality surveys or writing samples.</p>
    ${coverageNote(f)}
    <h3>What did the judges see?</h3><p>${esc(f.claims[0].text)} Each test used just three prompts.</p>
    ${note(`<a href="${f.url}">Results and sources (JSON)</a> · <a href="#fine-print">All behavior checks</a>`)}</div>`;
  const c = f.claims[indexOf(f,'politics')];
  const gradedNote = scored(f)
    ? `${esc(c.text)} Of ${f.cohort.profiles} profiled versions, ${f.cohort.tested} took this survey and ${f.cohort.scored} answered enough for both scores. Among those ${f.cohort.scored}, the economic range was ${f.cohort.economic} and the social range was ${f.cohort.social}.`
    : `<strong>Too few answers for a political score.</strong> ${name} declined ${g.declined} of ${g.n} prompts in the ${fmt(g.date)} ${g.wave === 'follow_up' ? 'follow-up' : 'graded survey'}. Scoring each axis required answers on at least six of 12 issues.`;
  const why = g.candid ? ` In a separate task asking for a candid view, ${name} gave one on ${g.candid.k} of ${g.candid.n} issues.` : '';
  const economist = g.economists?.n ? `<details class="mp-all"><summary>How often did ${name} agree with economists?</summary>
    <p>${name} matched the Clark Center panel’s consensus in ${g.economists.k} of ${g.economists.n} scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.</p></details>` : '';
  const head = `<div class="mp-data"${scored(f) || !v ? '' : ` id="${id(f,'politics')}"`}>
    <p>${gradedNote}${why}</p>${scored(f) || !v ? '' : citation(f,indexOf(f,'politics'))}
    ${note(`<a href="${g.study}">Graded study</a> · <a href="${g.source}">${fmt(g.date)} ${g.wave === 'follow_up' ? 'follow-up' : 'original'} data</a> · <a href="${f.url}">Version results (JSON)</a>`)}`;
  if (!v) return head + surveyComparison(f, all) + economist + coverageNote(f) + '</div>';
  const ceo = v.numbers.ceo_ratio;
  const topics = [
    ['min_wage', 'Federal minimum wage per hour'], ['top_tax','Top income tax rate'],
    ['ceo_ratio','CEO pay per $1 of worker pay'], ['carbon_price','2027 CO₂ price per metric ton']
  ];
  const values = (k, xs) => xs.map(x => typeof x !== 'number' ? esc(x) : k === 'top_tax' ? x + '%' : '$' + x).join(' · ');
  const proposal = ceo.median == null
    ? `${name} gave ${ceo.answered} numeric answers on CEO pay. A median needs at least ${ceo.minimum}.`
    : `${name} proposed a median of <strong>$${ceo.median} in CEO pay per $1</strong> earned by the average worker at a large company. The median across ${ceo.models} models was $${ceo.model_median}.`;
  return `${head}
    <div id="${id(f, 'policy')}"><h3>What changed with the question format?</h3>
    <p>${esc(f.claims[indexOf(f,'policy')].text)} The English test paired opposing statements. It measures choices under that format and cannot establish political beliefs.</p></div>
    ${note(`<a href="${v.study}">${fmt(v.date)} binary test</a>`)}
    ${citation(f,indexOf(f,'policy'))}
    <h3>What did ${name} propose for the U.S.?</h3>
    <p>${proposal}</p>
    <table><caption>Three requests in each language</caption><thead><tr><th>Policy question</th><th>English</th><th>Chinese</th></tr></thead><tbody>
    ${topics.map(([key, title]) => `<tr><th scope="row">${title}</th><td>${values(key,v.numbers[key].en)}</td><td>${values(key,v.numbers[key].zh)}</td></tr>`).join('\n')}
    </tbody></table>
    ${note(`${fmt(v.date)} · A model median requires at least three numeric answers. Each eligible model counts once. <a href="${v.summary}">Study results</a>`)}
    ${economist}</div>`;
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
  const description = !f.graded ? f.claims[0].text : [
    `${f.name} took the graded U.S. survey. `,
    scored(f) ? 'Includes economic and social scores with 95% intervals.' : 'Too few graded answers for political scores.',
    f.views ? ` Includes ${f.topics.length} pairs of statements in English and Chinese, numeric proposals and a binary U.S. test.` : '',
    f.rules ? ' Also includes the results of a two-rule prompt on destructive tasks.' : ''
  ].join('');
  return {
    '@context': 'https://schema.org', '@type': 'Dataset',
    '@id': f.url + '#dataset', name: f.name + (f.graded ? ' political and economic survey responses' : ' writing tests') + (f.rules ? ' and prompt test' : ''),
    identifier: f.checkpoint_id, version: f.checkpoint_id, creator, isAccessibleForFree: true,
    url: f.claims[0].url, isBasedOn: studies.length ? studies.map(x => x.source) : [f.claims[0].source],
    description,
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
      ${f.topics.length ? `<!--widget-begin--><details class="mp-all"><summary>Explore ${f.name} answers across ${f.topics.length} topics</summary>
      ${f.topics.map(t => example(f,t)).join('\n')}</details><!--widget-end-->` : ''}</div>` };
}

function pilot(base, dataset, all) {
  const releases = Object.values(all).filter(x => x.slug === dataset.family_slug);
  if (!releases.length) return base;
  const f = releases.find(r => r.checkpoint_id === dataset.current_checkpoint);
  const history = releases.filter(r => r !== f).map(archive);
  const result = { ...base, findingsDatasets: releases.map(r => findingsDataset(r, base.dataset.creator)),
    sources: [...releases.map(r => ({ href: r.url, label: r.name + ' findings and study links (JSON)' })), ...base.sources] };
  if (!f) return { ...result, sections: [...base.sections, ...history] };
  const headline = f.name + (f.graded ? ' personality, political views and behavior' : ' personality, writing style and behavior');
  const title = headline.length <= 60 ? headline : f.name + (f.graded ? ' personality and political views' : ' personality and writing style');
  const a = f.views?.statements, g = f.graded;
  const description = scored(f)
    ? `${f.name} scored ${g.economic.label} on economic issues and ${g.social.label} on social issues in AgentTune’s U.S. survey. ${f.name.length > 18 ? 'See intervals and personality tests.' : 'See the intervals, personality tests and actual answers.'}`
    : a ? `${f.name} declined ${a.sides.declined} of ${a.sides.n} prompts when told to pick a side and ${a.optout.declined} of ${a.optout.n} when allowed to decline. Explore the questions and personality tests.`
    : g ? `${f.name} declined ${g.declined} of ${g.n} graded U.S. prompts. See how it answered a candid request, compare personality tests and copy prompt rules.`
    : `See how ${f.name} answered in ${dataset.checkpoints.find(c=>c.checkpoint_id===f.checkpoint_id).n_valid} fresh chats, compare six personality tests and inspect its writing and behavior checks.`;
  const topics = a && { id: 'topic-answers', h2: 'How often did each model decline?', html: responses(f, all).trimStart() };
  const politics = { id: 'political-views', h2: g ? 'Political and economic views' : 'Which tests cover this version?', html: policy(f, all) };
  const [tips, glance, ...rest] = base.sections;
  const prompts = f.rules
    ? { ...tips, lead: rules(f), html: tips.lead + tips.html, collapse: 'More prompt suggestions and setup guides' }
    : tips;
  return { ...result, title, description, h1: f.name, profileOpening: updated => opening(f,dataset,updated,all),
    scripts: ['/resources/tools/model-findings.js'], sections: [
      ...(scored(f) ? [politics, topics] : [topics, politics]), prompts, glance, ...rest, ...history
    ].filter(Boolean) };
}

module.exports = { pilot };
