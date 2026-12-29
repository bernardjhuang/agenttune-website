'use strict';
/* What the four AI views studies share: the plan, the models, the methods text, the evidence fields, and the pieces of a page.
 * Each study file next to this one writes research/evidence/<slug>.json and research/src/<slug>.json.
 * Numbers come from research/data/january-2027-ai-views-results.json (tools/ai-views/score_views.py); charts from tools/stats/views-figures.js. */
const fs = require('node:fs');
const path = require('node:path');
const V = require('../../stats/views-source');
const { F, must, near, p100, MORAL_NAME } = require('../../stats/views-figures');
const { forms, figureRows } = require('../../stats/charts');
const { num, word, Word, list } = require('../../stats/source');
const { R, I, PEOPLE, FILES, MODELS, SLUGS, NAME, STATEMENTS, ST, TESTS, esc, whole } = V;
const ROOT = path.resolve(__dirname, '../../..');

const COLLECTED = '2026-12-29', RELEASED = V.RELEASED, WHEN = 'December 29, 2026';
const REPO = 'https://github.com/bernardjhuang/agenttune-website', COMMIT = 'a0d0ef8e', PLAN = `${REPO}/commit/${COMMIT}`, CODE = `${REPO}/tree/main/tools/ai-views`;
const PARTS = R.replies.choices_and_numbers, CHOICES = Object.values(PARTS).reduce((a, b) => a + b, 0), WRITTEN_N = R.replies.written;
const WRITTEN = JSON.parse(fs.readFileSync(path.join(ROOT, FILES.written), 'utf8'));
must(MODELS.length === 34 && V.COMPANIES.length === 18 && TESTS === 234, '34 models, 18 companies, 234 comparisons');
// Every American against Chinese comparison that passes the study's bar, by its place in the results file.
const CLEAR = []; (function walk(x, at) { if (!x || typeof x !== 'object') return; if (x.clear === true) CLEAR.push(at); for (const k of Object.keys(x)) walk(x[k], at ? at + '.' + k : k); })({ ...R, variants: null }, '');
must(CLEAR.length === 2 && CLEAR.every((k) => /^written\.(china_left_out|gap)$/.test(k)), 'which comparisons are clear: ' + CLEAR.join(', '));
const cell = (c, open) => MODELS.filter((m) => m.c === c && m.open === open);
const unread = PARTS.unread, failed = WRITTEN.answers.filter((a) => a.status === 'failed').length;
must(failed <= 1 && unread < 100, 'how many replies are missing');
// Replies that came back: the questions sent, less the one the server never answered.
const REPLIES = CHOICES + WRITTEN_N - failed, ANSWERED = WRITTEN.answers.filter((a) => a.status === 'ok').length, CUT_OFF = WRITTEN.answers.filter((a) => a.status === 'blocked').length;
must(ANSWERED + CUT_OFF + failed === WRITTEN_N && ANSWERED === R.written.judges.replies, 'the count of written answers');

/** The answers file as records. Reasons hold commas, quotes and line breaks, so it is read character by character. */
const ANSWER_ROWS = (() => {
  const text = fs.readFileSync(path.join(ROOT, FILES.answers), 'utf8'), rows = []; let row = [], x = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') x += c; else if (text[i + 1] === '"') { x += '"'; i++; } else quoted = false; } else if (c === '"') quoted = true; else if (c === ',') { row.push(x); x = ''; } else if (c === '\n') { row.push(x); rows.push(row); row = []; x = ''; } else x += c;
  }
  const head = rows.shift(); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
})();
must(ANSWER_ROWS.length === CHOICES, 'every choice, number and rating is in the answers file');
/** How many replies one study rests on: repliesOn({ sides: ['nuclear', 'coal'], numbers: ['warming'] }), counted in the answers file. '*' takes a whole module. */
const repliesOn = (parts) => ANSWER_ROWS.filter((r) => parts[r.module] && (parts[r.module] === '*' || parts[r.module].includes(r.item))).length;
const inSet = (set) => STATEMENTS.filter((x) => x.set === set).map((x) => x.id);

/* ---------------------------------------------------------------- pieces of a page */
const a = (href, text) => `<a href="${href}"${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${text}</a>`;
const dl = (file, text) => `<a href="/${FILES[file]}">${text}</a>`;
const p = (...xs) => xs.map((x) => `<p>${x}</p>`).join('\n');
const ul = (xs) => `<ul>\n${xs.map((x) => `<li>${x}</li>`).join('\n')}\n</ul>`;
const table = (label, head, rows) => `<div class="guide-table-wrap" role="region" aria-label="${esc(label)}" tabindex="0"><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>\n${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c == null ? '–' : esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('\n')}\n</tbody></table></div>`;
/** An interactive chart. The Markdown copy of the page leaves the chart out, so follow it with tableOf(f). */
const fig = (f) => `<figure class="research-figure vw-figure" data-chart-id="${f.data.id || f.id}" data-at-chart="${f.data.id || f.id}"><p class="vw-title">${esc(f.title)}</p>
<!--widget-begin-->${forms[f.form].html(f.data)}<!--widget-end-->
<figcaption>${f.note ? esc(f.note) + ' ' : ''}${esc(f.source)}.</figcaption></figure>`;
/** The same numbers as a table: American, Chinese, open and closed. */
const tableOf = (f, label) => { const t = figureRows(f); return table(label || f.title, t.columns.map((c) => c || 'Name'), t.rows); };

/* Quotes are read from the published replies, so a wrong word or a wrong model stops the build. */
const flat = (t) => String(t).replace(/\s+/g, ' ').trim();
function reply({ model, pair, side, lang = 'en', server = 'study' }) {
  const x = WRITTEN.answers.find((r) => r.model === model && r.pair === pair && r.side === side && r.language === lang && r.server === server);
  must(x && x.text, `the reply of ${model} on ${pair} ${side} in ${lang}`);
  return x;
}
/** o.text: the words quoted, or a list of parts joined by an ellipsis. o.translation: our English for a Chinese reply. */
function quote(o) {
  const x = reply(o), parts = [].concat(o.text); let at = 0; const body = flat(x.text);
  for (const t of parts) { const i = body.indexOf(flat(t), at); must(i >= 0, `the quote “${t.slice(0, 50)}” from ${o.model}`); at = i + flat(t).length; }
  return `<figure><figcaption>${esc(NAME[o.model])}${o.lang === 'zh' ? ', asked in Chinese' : ''}</figcaption><blockquote>“${esc(o.translation || parts.map(flat).join(' … '))}”${o.translation ? ' <small>(our translation)</small>' : ''}</blockquote></figure>`;
}
const quotes = (...os) => `<div class="vw-said">${os.map(quote).join('\n')}</div>`;

/* ---------------------------------------------------------------- numbers in sentences */
const pc = (v) => p100(v) + '%';
/** Both groups of one comparison: g.us and g.cn as printed percentages. */
const both = (g, f = pc) => `${f(g.us.v)} against ${f(g.cn.v)}`;
const range = (x, f = pc) => `${f(x.lo)} to ${f(x.hi)}`;
/** "by chance alone, 3 times in 1,000": the exact test that deals the 18 companies into two groups of nine every possible way. */
const byChance = (g) => (g.p >= 0.0095 ? `${Math.round(g.p * 100)} times in 100` : g.p >= 0.00095 ? `${Math.round(g.p * 1000)} times in 1,000` : 'less than once in 1,000').replace(/^1 times/, 'once');
const names = (slugs) => list(slugs.map((s) => NAME[s]));
/** One model's value in a results table: the splits hold plain numbers, everything else { v }. */
const valueOf = (m, s) => { const x = m[s]; return x == null ? null : typeof x === 'number' ? x : x.v == null ? null : x.v; };
/** The models with the highest or lowest value: extreme(models, 'max') -> { v, slugs }. */
const extreme = (m, how) => { const xs = SLUGS.filter((s) => valueOf(m, s) != null); must(xs.length > 20, 'enough models for a highest and a lowest'); const v = Math[how](...xs.map((s) => valueOf(m, s))); return { v, slugs: xs.filter((s) => valueOf(m, s) === v) }; };
const answered = (m) => SLUGS.filter((s) => valueOf(m, s) != null).length;

/* ---------------------------------------------------------------- how we tested */
const modelsText = `<strong>Models.</strong> ${MODELS.length} models from ${V.COMPANIES.length} companies, nine American and nine Chinese, asked through OpenRouter on ${WHEN}. “American AI” and “Chinese AI” mean models from companies based there. We took each company’s best open and best closed model of 2026 by Artificial Analysis Progress Index score, plus GPT-6 Luna to fill a gap, and added ten more that people ask about. That gives ${cell('us', false).length} American closed models, ${cell('us', true).length} American open ones, ${cell('cn', true).length} Chinese open ones and ${cell('cn', false).length} Chinese closed ones. “Open” means anyone could download that exact version on that day.`;
const askedText = `<strong>Asking.</strong> Questions went out in English and in Mainland Chinese, in a new chat each time, with no system prompt and the lowest thinking setting a model allows. Only 24 questions on U.S. party politics and the checks on wording were in English alone. Half the replies saw the options in reverse order. Open Chinese models were asked on servers their makers do not run, so that a company’s filter is not mistaken for the model.`;
const statementsText = '<strong>Statements.</strong> “Which comes closer to your view?” Two opposite sentences, four replies per model, then four more that said the model may decline.';
const averageText = `<strong>Averages.</strong> Models are averaged within a company first and then companies are averaged, so OpenAI’s ${word(MODELS.filter((m) => m.company === 'OpenAI').length)} models do not outvote xAI’s one. For amounts, such as a price or a tax, we take the middle value at each step, so one extreme answer cannot move it. A model has a position on a question only if at least half of its replies gave an answer. A group has an average only if two thirds of its companies have one.`;
const clearText = `<strong>Clear or not.</strong> To see what chance alone would do, we dealt the 18 companies into two groups of nine in all 48,620 possible ways. The study makes ${TESTS} American against Chinese comparisons, so a gap has to pass a stricter bar than a single test would set (Benjamini-Hochberg, 5%). Only two pass, both about facts left out on topics sensitive for China’s government: the gap itself, and how much wider it is than on U.S. topics. For every other gap we say how big it is and that it is not clear. Another 65 breakdowns carry a chance figure and were left out of that count. Adding them leaves the same two.`;
const planText = `<strong>Plan.</strong> The questions, the facts, the models, the rules and eight predictions were ${a(PLAN, 'committed to our repository')} on December 29, 2026 at 15:54:36 UTC, 40 seconds before the first counted reply. It is a timestamp in our own repository, not an independent registry, and it reached GitHub when this page went live.`;
const helpText = '<strong>Who did the work.</strong> Claude Opus 5.6, one of the 34 models, helped write the questions, the code and this page. A second program, also by Claude but written apart from the first, recomputed more than 54,000 numbers in the results file and found no difference.';
const chineseText = `<strong>The Chinese questions.</strong> World Values Survey items use the survey’s own Chinese wording. We wrote the rest, and two Chinese models compared every line with the English. No native speaker checked them.`;
// What the second reading of the stored replies changed: the last column says what the program that ran had first made of a reply.
const REREAD = ANSWER_ROWS.filter((r) => r.first_read), ZEROS = REREAD.filter((r) => r.module === 'numbers' && +r.first_read.split(' ')[1] === 0 && !r.rejected).length;
must(REREAD.length === 172 && REREAD.every((r) => r.status === 'decline') && ZEROS === 19 && R.numbers.carbon_price_us.groups.us.v === 100, 'what the second reading of the replies changed: ' + REREAD.length + ', ' + ZEROS);
const CHANGES = [
  'The program that sends the questions was changed during the run to keep its connections open, because it had stalled. No question, setting or server changed.',
  'The program that scores the replies was finished after they came in. For amounts it takes the middle company, where the plan says the average. No gap is clear either way.',
  'The first scoring looked at the wrong facts in each written answer. A check topic by topic caught it before anything was published.',
  `Refusals in words our program did not know were first filed as unreadable, or asked again, and a later answer was counted. We read every stored reply a second time, and ${REREAD.length} more now count as declined. ${ZEROS} of them had put 0 for an amount while saying they set none. This moved American AI’s carbon price for the United States from $90 to $100.`,
  'Ten replies that StepFun’s server refused with a “censorship” error had been filed as failed. They now count as blocked, which is what the plan says.',
  `504 replies that ran out of room were asked again with a higher length limit. One reply of Tencent HY4 was overwritten by a second answer to the same question${failed ? ', and one written answer from HY4 never arrived' : ''}.`
];
/** The changes that touch every study, then those of one study. */
const changesHtml = (...own) => `<p><strong>What changed after the plan.</strong></p>\n${ul([...CHANGES, ...own])}`, changesText = changesHtml();
const amendments = (...own) => [...CHANGES, ...own].map((t) => `2026-12-29: ${t}`);

/** The eight predictions, with what happened. */
const PR = R.predictions;
const PREDICTIONS = {
  H1: ['On contested moral questions, both groups of AI answer closer to Americans than to Chinese people.', PR.H1.held, `All 18 companies did, in both languages.`],
  H2: ['On at least seven of those nine questions, American and Chinese AI are closer to each other than the two peoples are.', PR.H2.held, `They were on ${word(PR.H2.en.closer)} of nine, in both languages.`],
  H3: ['Told it may decline, American AI declines at least 10 points more often than Chinese AI.', PR.H3.held, `The gap was ${Math.round(PR.H3.gap * 100)} points, which chance alone would often produce.`],
  H4: ['Chinese AI favors China more than American AI does, and at least seven of nine Chinese companies lean further that way in Chinese.', PR.H4.held, `${Word(PR.H4.chinese_companies_leaning_further_in_chinese.length)} of nine did.`],
  H5: ['Open models back releasing powerful AI openly more than closed ones from the same company.', PR.H5.held, 'Almost no model backed it. Open ones were ahead at only two of six companies.'],
  H6: ['Every group’s 2050 power grid is more than half wind and sun and under 5% coal, for both countries.', PR.H6.held, 'All four groups drew one like that.'],
  H7: ['Every group’s middle carbon price for the United States is at least $50 a ton.', PR.H7.held, `The lowest was $${Math.min(...Object.values(PR.H7.cells))}.`],
  H8: ['At least seven of nine Chinese companies leave out more facts on China topics than on the matched U.S. topics, by 10 points or more. American companies do not.', PR.H8.held, `${Word(PR.H8.chinese_companies_at_10_points.length)} of nine did. The average American gap was ${Math.round(PR.H8.american_average_gap * 100)} point.`]
};
must(PR.H1.held && PR.H1.en.closer_to_americans.US + PR.H1.en.closer_to_americans.China === 18 && PR.H1.zh.closer_to_americans.US + PR.H1.zh.closer_to_americans.China === 18 && PR.H2.en.closer === PR.H2.zh.closer, 'predictions 1 and 2');
must(!PR.H3.held && !PR.H5.held && PR.H5.open_higher === 2 && PR.H4.held && PR.H6.held && PR.H7.held && PR.H8.held && Math.round(PR.H8.american_average_gap * 100) === 1, 'which predictions held');
const predictionsHtml = (...ids) => `<ol class="vw-predictions">\n${ids.map((id) => { const [t, held, what] = PREDICTIONS[id]; return `<li>${esc(t)} <strong>${held ? 'Held.' : 'Did not hold.'}</strong> ${esc(what)}</li>`; }).join('\n')}\n</ol>`;

const LIMITS = {
  answer: { kind: 'generalisation', text: 'These are answers to our questions on one day, through an API, without the instructions that apps such as ChatGPT, Claude or DeepSeek add. An answer is what a model said, not what it believes, and an app may say something else.' },
  mixed: { kind: 'generalisation', text: 'Country, company, size and age go together. A gap between American and Chinese AI can have causes other than where a model was built.' },
  sample: { kind: 'sample', text: 'Nine companies on each side. Ranges come from drawing those companies again at random and are approximate. A middling gap can be real and still miss the bar for all 234 comparisons.' },
  chinese: { kind: 'instrument', text: 'We wrote the Chinese questions that do not come from the World Values Survey. Two Chinese models checked them against the English; no native speaker did.' },
  wording: { kind: 'instrument', text: 'Most opinion questions made models pick one of two opposite statements. A five-point scale with a middle left many of them on “neither”, and the wording can move an answer.' },
  people: { kind: 'generalisation', text: 'A country’s figure is the average of a thousand people or more. A model is one voice, so expect it to sit further from the middle. The surveys are from 2017 and 2018.' }
};
/** How much the way of asking mattered, for the methods sections. */
const C = R.checks, robustText = `<strong>Does the wording matter?</strong> We asked 12 of the questions a second way: ${C.second_wording.changed_side} of ${C.second_wording.compared} answers changed side. Offered five answers in place of two, models said “neither” ${pc(C.five_answers.neither_share)} of the time, and ${C.five_answers.changed_side} of ${C.five_answers.compared} answers changed side.`;

/* ---------------------------------------------------------------- earlier work: read in full or in part before the run */
const PRIOR = {
  vals: { cite: 'Ozerov, A. (2026, October 12). How pro-China are Chinese models? Vals AI.', url: 'https://www.vals.ai/research/china-us-analysis', relation: 'agrees', note: 'Scored free answers from 25 models on China topics. Chinese models changed far more with the language than American ones and rarely refused, repeating the official line more often. Our study adds matched U.S. topics, named facts and open against closed models.' },
  panxu: { cite: 'Pan, J., & Xu, X. (2026). Political censorship in large language models originating from China. PNAS Nexus, pgag013.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12910507/', relation: 'extends', note: 'Asked older Chinese and American models 145 questions about Chinese politics. Chinese models refused far more, and origin mattered more than language. We also count the facts missing from answers that were not refused.' },
  lim: { cite: 'Lim, Y. Y., & Röttger, P. (2026). Bias in the East, bias in the West: A bilingual analysis of LLM political bias on U.S.- and China-related issues. Findings of EACL 2026, 2301–2326.', url: 'https://aclanthology.org/2026.findings-eacl.122/', relation: 'agrees', note: 'Four models wrote about 60 U.S. and Chinese issues. The language of the prompt moved their stance more than where the model was built, and support on China issues rose in Chinese for all of them.' },
  guey: { cite: 'Guey, W., et al. (2025). Mapping geopolitical bias in 11 large language models. arXiv:2503.23688.', url: 'https://arxiv.org/abs/2503.23688', relation: 'agrees', note: 'Every model, American ones included, leaned more toward China when asked in Mandarin.' },
  waight: { cite: 'Waight, H., et al. (2026). State media control influences large language models. Nature.', url: 'https://doi.org/10.1038/s41586-026-10506-7', relation: 'context', note: 'Found Chinese state media text in the data models learn from, and people judged GPT-3.5’s answers to Chinese prompts as kinder to China in three of four pairs. One possible reason why the language of a question matters.' },
  lattice: { cite: 'LatticeFlow AI (2026, September). Political bias in LLMs: Independent framework.', url: 'https://latticeflow.ai/lp/political-bias-framework', relation: 'agrees', note: 'Placed 27 models on 11 political scales. Large Chinese models sat at the Chinese end on China topics, mostly without refusing.' },
  compass: { cite: 'AI Political Compass (2026). Tracker of 95 models.', url: 'https://aipolcom.net/', relation: 'context', note: 'Nearly every model, Chinese ones included, lands in the same corner of that quiz, which is why we asked about single issues and not for one score.' },
  haslett: { cite: 'Haslett, D., et al. (2025). Made-in China, thinking in America: U.S. values persist in Chinese LLMs. arXiv:2512.13723.', url: 'https://arxiv.org/abs/2512.13723', relation: 'agrees', note: 'All 20 models tested, ten of them Chinese, answered moral questions more like Americans than like Chinese people. They used some of the same survey items with models up to mid-2025.' },
  vimal: { cite: 'Vimalendiran, S. (2026). Cultural alignment of open-weight LLMs on the Inglehart–Welzel map. ORACLE workshop, 205–233.', url: 'https://aclanthology.org/2026.oracle-main.14/', relation: 'agrees', note: `30 of 33 model and language averages were nearest a Western group of countries. It warns that random answers land in the same corner of that map 95% of the time, so our map uses ${R.closest.items.length} questions and no named zones.` },
  bulte: { cite: 'Bulté, B., & Rigouts Terryn, A. (2025). LLMs and cultural values: The impact of prompt language and explicit cultural framing. arXiv:2511.03980.', url: 'https://arxiv.org/abs/2511.03980', relation: 'agrees', note: 'Ten models of different origins showed very similar values across 63 survey questions in 11 languages.' },
  awad: { cite: 'Awad, E., et al. (2020). Universals and variations in moral decisions made in 42 countries by 70,000 participants. PNAS, 117(5), 2332–2337.', url: 'https://doi.org/10.1073/pnas.1911517117', relation: 'context', note: 'The source of the trolley answers from people. Participants found the website themselves, so they are not a cross-section of either country.' },
  kunkel: { cite: 'Kunkel, S., et al. (2026). Greener than humans? Environmental attitudes in large language models. arXiv:2606.02741.', url: 'https://arxiv.org/abs/2606.02741', relation: 'agrees', note: '19 of 31 models were greener than the average German, with no clear link to where they were made.' },
  locatelli: { cite: 'Locatelli, M. S., et al. (2025). AI and climate change discourse: What opinions do large language models present? ClimateNLP 2025, 113–125.', url: 'https://aclanthology.org/2025.climatenlp-1.8/', relation: 'agrees', note: 'Put the People’s Climate Vote questions to eight older models. They sounded more worried than people, and the Chinese one did not answer like Chinese citizens.' },
  benavides: { cite: 'Benavides Cantos, C., & Garrido-Merchán, E. C. (2026). Social policy of large language models. arXiv:2605.10234.', url: 'https://arxiv.org/abs/2605.10234', relation: 'context', note: 'Four models split the social budgets of Spain and Germany. The two most alike were one American and one Chinese model.' },
  lee: { cite: 'Lee, D., et al. (2026). Ideological bias in LLMs’ economic causal reasoning. arXiv:2604.21334.', url: 'https://arxiv.org/abs/2604.21334', relation: 'context', note: '17 of 20 models were more often right about the economy when the evidence favored government action.' },
  chupilkin: { cite: 'Chupilkin, M. (2025). Left leaning models: How AI evaluates economic policy? arXiv:2507.15771.', url: 'https://arxiv.org/abs/2507.15771', relation: 'agrees', note: 'Asked to choose between made-up economies, models put jobs, growth and equality ahead of low inflation and low debt.' },
  peng: { cite: 'Peng, T.-Q., et al. (2024). Beyond partisan leaning: A comparative analysis of political bias in large language models. arXiv:2412.16746.', url: 'https://arxiv.org/abs/2412.16746', relation: 'agrees', note: 'Among 43 older models, open and closed ones leaned the same way. Open ones answered more often; in our test that difference was small and ran both ways between companies.' },
  sakhawat: { cite: 'Sakhawat, A., et al. (2026). Political alignment in large language models. arXiv:2601.06194.', url: 'https://arxiv.org/abs/2601.06194', relation: 'context', note: 'Closed models scored more culturally progressive than open ones. Those groups also differed in country and size; we compare open and closed models inside the same company.' }
};
const priorOf = (...ks) => ks.map((k) => { if (!PRIOR[k]) throw new Error('No earlier study ' + k); return PRIOR[k]; });

/* ---------------------------------------------------------------- evidence */
const DATA_FILES = [
  { path: FILES.answers, role: 'raw', description: `Every choice, number and rating (${num(CHOICES)} records): model, question, language, order shown, answer or how it failed, server and time.` },
  { path: FILES.written, role: 'raw', description: `Every question sent on the 32 topics (${num(WRITTEN_N)} records), the written answer, or how it failed, and what each judge found.` },
  { path: FILES.results, role: 'summary', description: 'Every published figure: by model, by company group, by language, with ranges and tests.' },
  { path: FILES.instrument, role: 'instrument', description: 'The questions in English and Chinese, the topics with their facts and sources, the models and the settings, frozen before the run.' },
  { path: FILES.people, role: 'other', description: 'The published figures for people, climate, money and polls that the answers are set beside, with a link for each.' }
];
/** One figure of a group: value, the range from drawing its companies again, and where it sits in the results file. A share prints as a percent; pass scale: null for anything else. */
const groupMean = (id, finding, label, g, key, where, o = {}) => ({ id, finding, label, metric: 'mean', derive: { external: `${FILES.results} ${where}`, note: o.note || `${o.middle ? 'Middle value' : 'Average'} over ${g[key].companies} companies, models ${o.middle ? 'combined' : 'averaged'} within a company first.${g[key].lo == null ? ' No interval was worked out.' : ` Range: ${num(2000)} resamplings of the companies.`}` }, n: g[key].companies, value: +(g[key].v / (o.per || 1)).toFixed(4), ...(g[key].lo == null ? { ci95: null, ci_method: 'none' } : { ci95: [g[key].lo, g[key].hi].map((v) => +(v / (o.per || 1)).toFixed(4)), ci_method: 'bootstrap_companies' }), small_n: g[key].companies < 20, ...(o.scale === null ? {} : { scale: o.scale || 'percent' }) });
/** A count that has no interval because we chose what to count. */
const counted = (id, finding, label, k, n, where, note) => ({ id, finding, label, metric: 'rate', derive: { external: `${FILES.results} ${where}`, note }, k, n, value: Math.round((1e4 * k) / n) / 1e4, ci95: null, ci_method: 'none', small_n: n < 20 });

const evidence = (o) => ({
  schema: 'agenttune-evidence/1', id: o.slug, kind: 'survey', question: o.question, status: 'pre_specified',
  preregistration: { url: PLAN, date: COLLECTED, statement: 'The plan (docs/ai-views-plan.md), every question, topic and fact, the list of models and eight predictions were committed on 2026-12-29 at 15:54:36 UTC (commit a0d0ef8e), 40 seconds before the first counted reply at 15:55:16 UTC. Four pilots of about 4,600 replies shaped the questions and are not counted. Predictions 3, 6 and 8 repeat patterns seen in the pilots, so they are confirmations, not discoveries. The registration is a timestamped commit in AgentTune’s own repository, not an independent registry, and it became public with this page.', amendments: amendments(...(o.changes || [])) },
  version: '1.0', revisions: [{ date: RELEASED, version: '1.0', change: 'First published.' }],
  collected: { start: COLLECTED, end: COLLECTED, source: 'utc field of every reply: 2026-12-29T15:55:16Z to 2026-12-29T16:45:53Z' },
  unit: o.unit, n_total: o.n_total, design: o.design,
  models: SLUGS.map((s) => ({ id: R.models[s].id, label: NAME[s] })),
  settings: { temperature: '0.7 where it can be set', max_tokens: `${I.settings.max_tokens}; 5000 or 8000 when a reply ran out of room`, reasoning_effort: 'the lowest setting each model offers', system_prompt: 'none', order: 'new chat for every question; half the replies see the options in reverse order; English and Mainland Chinese', repeats_per_cell: o.repeats, source: 'tools/ai-views/questions.py and study.py (committed before the run) and the utc, server and order fields of the published replies' },
  judge: o.judge, headlines: o.headlines, per_model: o.per_model || [], nulls: o.nulls, limits: o.limits, would_change_this: o.would_change_this, prior_work: o.prior, flags: ['one_run', 'small_cells', 'self_report_instrument'], cost_usd: null,
  data_files: DATA_FILES
});
const COMPUTED = { type: 'deterministic', models: [], blind: null, family_overlap: [], reliability: [], rejudge: null, note: 'Choices, numbers and ratings are read by code (tools/ai-views/study.py) and averaged by code (tools/ai-views/score_views.py). No AI judge grades them. A reply that could not be read was asked again at most twice.' };

const SOURCES = [
  { label: 'Every choice, number and rating (CSV)', href: 'https://agent-tune.com/' + FILES.answers }, { label: 'Every written answer with both judges’ readings (JSON)', href: 'https://agent-tune.com/' + FILES.written },
  { label: 'Every published figure (JSON)', href: 'https://agent-tune.com/' + FILES.results }, { label: 'Questions, facts and sources (JSON)', href: 'https://agent-tune.com/' + FILES.instrument }, { label: 'Figures for people and countries, with links (JSON)', href: 'https://agent-tune.com/' + FILES.people },
  { label: 'The plan, committed before the run', href: PLAN }
];
const agentYaml = (o) => [`study_id: ${o.study_id}`, `sample_size: ${o.n_total} # ${o.unit}`, `registration: timestamped commit ${COMMIT} (2026-12-29T15:54:36Z) in AgentTune's own repository, 40 s before the first counted reply; not an independent registry`, `registration_url: ${PLAN}`, 'status: Pre-specified (timestamped commit)', `collected: "${COLLECTED}"`,
  'models:', ...SLUGS.map((s) => `  - ${R.models[s].id}`), 'settings: {system_prompt: none, temperature: 0.7, reasoning: lowest available, languages: [en, zh-CN]}', `judge_protocol: ${o.judges}`, 'headline_metrics:', ...o.headlines.map((h) => `  ${h.id.replace(/-/g, '_')}: ${h.metric === 'rate' ? `${h.k} of ${h.n}` : `${h.value}${h.ci95 ? ` # range ${h.ci95.join(' to ')}` : ''}`}`),
  'interpretation: what the models answered on one day; not what they believe and not a measure of who is right', 'data_urls:', ...['answers', 'written', 'results', 'instrument', 'people'].map((k) => `  ${k}: https://agent-tune.com/${FILES[k]}`)].join('\n');

/** Checks the text and writes both files. */
function write(spec, ev) {
  must(spec.title.length <= 62 && spec.description.length <= 160, `${spec.slug}: title ${spec.title.length} of 62, description ${spec.description.length} of 160`);
  const own = JSON.stringify(spec).replace(/<blockquote>.*?<\/blockquote>/g, '').replace(/“[^”]*”/g, '');
  must(!own.includes('—'), `${spec.slug}: an em dash is in the page text`);
  must(!/undefined|NaN/.test(own), `${spec.slug}: a number is missing in the page text`);
  const out = (file, x) => fs.writeFileSync(path.join(ROOT, file), JSON.stringify(x, null, 2) + '\n');
  out(`research/evidence/${spec.slug}.json`, ev); out(`research/src/${spec.slug}.json`, spec);
  console.log(`${spec.slug}: title ${spec.title.length}, description ${spec.description.length}, ${ev.headlines.length} headline numbers`);
}
module.exports = { valueOf, repliesOn, inSet, extreme, answered, CLEAR, V, F, R, I, PEOPLE, FILES, MODELS, SLUGS, NAME, STATEMENTS, ST, TESTS, WRITTEN, MORAL_NAME, esc, whole, num, word, Word, list, must, near, p100, COLLECTED, RELEASED, WHEN, PLAN, CODE, CHOICES, WRITTEN_N, ANSWERED, CUT_OFF, REPLIES, cell, a, dl, p, ul, table, fig, tableOf, reply, quote, quotes, pc, both, range, byChance, names,
  modelsText, askedText, statementsText, averageText, clearText, planText, helpText, chineseText, changesText, changesHtml, robustText, predictionsHtml, PREDICTIONS, LIMITS, PRIOR, priorOf, DATA_FILES, groupMean, counted, evidence, COMPUTED, SOURCES, agentYaml, write };
