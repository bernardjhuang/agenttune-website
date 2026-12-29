'use strict';
/* What the statistics pages on American and Chinese AI share. Each file next to this one exports one topic (or sections to add to
 * an older topic) with its charts already attached; index.js collects them. The charts come from ../views-figures.js. */
const V = require('../views-source');
const X = require('../views-extra');
const { F, must, near, p100, byModel } = require('../views-figures');
const { stat, num, word, Word, list, study } = require('../source');
const { R, I, PEOPLE, MODELS, SLUGS, NAME, STATEMENTS, ST, whole } = V;

const STUDY = { views: 'american-vs-chinese-ai-views', climate: 'ai-power-grid-climate-views', morals: 'ai-morals-vs-americans-and-chinese', money: 'how-ai-would-spend-your-taxes' };
// The December 20 test asked 17 models, in English only and in other words, to set U.S. policy. Its middle answers differ, so the pages say so.
const EARLIER = require('../../../research/data/december-2026-ai-politics-economics-summary.json').numbers.per_item;
must(EARLIER.carbon_price_usd.median_of_models === 50 && EARLIER.top_income_tax_pct.median_of_models === 39.6 && Object.keys(EARLIER.carbon_price_usd.by_model).length === 17, 'the December 20 middle answers');
const pc = (v) => p100(v) + '%';
const count = (c) => MODELS.filter((m) => (c === 'us' || c === 'cn' ? m.c === c : c === 'open' ? m.open : c === 'closed' ? !m.open : true));
const WHO = { us: `American companies, ${count('us').length} models`, cn: `Chinese companies, ${count('cn').length} models`, open: `companies, ${count('open').length} open models`, closed: `companies, ${count('closed').length} closed models`, all: `companies, ${count('all').length} models` };
const ALL = `models from ${V.COMPANIES.length} companies`;
/** One group's average share, with its bar and its range: average('id', STUDY.views, g, 'cn', { claim, tags }). */
function average(id, studyId, g, key, o) {
  const x = g[key]; must(x && x.v != null, 'the average behind ' + id);
  const s = stat(id, studyId, { value: pc(x.v), n: x.companies, unit: WHO[key], ...o });
  return { ...s, share: x.v, ci: [x.lo, x.hi], ciText: `${pc(x.lo)} to ${pc(x.hi)}` };
}
/** What a figure rests on: the models with enough answers to that question, and their companies. m: values by model. of: which models it is about. */
function base(m, { of = () => true, what = 'models' } = {}) {
  const xs = MODELS.filter((x) => { const v = m[x.slug]; return of(x) && v != null && (typeof v !== 'object' || v.v != null); });
  must(xs.length, 'the models behind a figure');
  return { n: xs.length, unit: `${what} from ${new Set(xs.map((x) => x.company)).size} companies${xs.length < MODELS.filter(of).length ? ' with enough answers' : ''}` };
}
/** Two shares side by side, American first. No bar. m: the values by model. */
const versus = (id, studyId, g, m, o) => stat(id, studyId, { value: `${pc(g.us.v ?? g.us)} vs ${pc(g.cn.v ?? g.cn)}`, ...base(m), ...o });
/** Any other number. Without m, n is the 34 models. */
const fact = (id, studyId, { m, ...o }) => stat(id, studyId, { ...(m ? base(m) : { n: MODELS.length, unit: ALL }), ...o });
/** Share of replies that gave no answer although the question said to pick one. */
const skipped = (q) => { const x = X.noAnswer(q); return { us: pc(x.us), cn: pc(x.cn) }; };
/** A topic from its parts. Each group may carry fig: one of F's charts. */
function topic(t) {
  const { main, groups, ...rest } = t;
  const x = { updated: V.RELEASED, published: V.RELEASED, chartFirst: true, form: main.form, data: main.data, chartTitle: main.title, chartNote: `${main.note ? main.note + ' ' : ''}${main.source}.`, cardTitle: main.cardTitle || main.title, cardSource: main.cardSource || main.source, mainFigure: main, ...rest };
  return { ...x, ...attach(x.slug, groups) };
}
/** Turns fig into the figure records the page builder wants. first: how many questions the topic already has. */
function attach(slug, groups, first = 0) {
  const figures = [];
  const out = groups.map(({ fig, ...g }, i) => {
    for (const s of g.stats) s.topic = slug;
    if (!fig) return g;
    const f = { ...fig, q: first + i, study: g.stats[0].study, topic: slug, studyUrl: study(g.stats[0].study).url, measure: fig.measure || null };
    figures.push(f); return { ...g, figure: f };
  });
  return { groups: out, figures };
}
const LIMITS = {
  answers: 'These are answers to our questions through an API on one day. An answer is what a model said, not what it believes, and the apps add their own instructions.',
  companies: 'Nine companies on each side is a small group. When we say a gap is not clear, it can still be real.',
  mixed: 'Country, company, size and age go together, so a gap between American and Chinese AI can have other causes.',
  chinese: 'We wrote most of the Chinese questions. Two Chinese models checked them against the English; no native speaker did.',
  judges: 'Two AI judges, one American and one Chinese, looked for the facts in each written answer. They agreed on 90% of them. Answers cut off by a server are not counted.',
  forced: 'Most questions made a model pick one of two opposite statements. Told they may decline, models did so about half the time.',
  people: 'Surveys of people are from 2017 (United States) and 2018 (China). A country’s figure averages hundreds or thousands of people, and a model is one voice.',
  // One of the 34 models helped to make the test. The pages that rank models on facts say what that could mean.
  claude: 'Claude Opus 5.6, one of the 34 models, helped write the questions and the code. That may flatter Claude.',
  claudeFacts: 'Claude Opus 5.6, one of the 34 models, helped write the questions, choose the facts and write the code. That may flatter Claude, whose three models left out the fewest facts.'
};
const fewest = (side) => [...MODELS].sort((a, b) => R.written.models[a.slug][side].left_out - R.written.models[b.slug][side].left_out).slice(0, 3);
must(['china', 'us'].every((side) => fewest(side).every((m) => m.company === 'Anthropic')) && near(R.written.judges.agree_on_facts, 0.9, 0.005), 'Claude leaves out the fewest facts, and how often the judges agree');
module.exports = { V, X, F, R, I, PEOPLE, MODELS, SLUGS, NAME, STATEMENTS, ST, STUDY, WHO, ALL, LIMITS, EARLIER, must, near, p100, byModel, whole, pc, num, word, Word, list, stat, average, versus, fact, base, skipped, topic, attach };
