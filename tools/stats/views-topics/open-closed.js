'use strict';
// /stats/open-vs-closed-ai: models anyone can download against models only their makers run.
const K = require('./common');
const { V, F, R, I, MODELS, SLUGS, NAME, STATEMENTS, ST, STUDY, LIMITS, must, near, pc, word, Word, list, fact } = K;
const id = STUDY.views, W = R.written, CH = W.china_left_out, US = W.us_left_out, D = R.declining, SV = R.survey;
const openChart = F.openClosed(), same = openChart.same, company = F.sameCompany(), pairs = Object.entries(CH.open_against_closed.companies);
const oc = (g) => `${pc(g.open.v ?? g.open)} vs ${pc(g.closed.v ?? g.closed)}`, st = (k) => ST[k].g;
const open = MODELS.filter((m) => m.open), closed = MODELS.filter((m) => !m.open), ofCompany = (c, isOpen) => MODELS.filter((m) => m.company === c && m.open === isOpen);
const usHigher = US.open_against_closed.open_higher, widest = [...pairs].sort((a, b) => (b[1][0] - b[1][1]) - (a[1][0] - a[1][1])), top = widest[0], other = widest.at(-1);
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length, one = (v) => v.toFixed(1);
const moral = I.moral_contested.map((q) => { const r = F.moral().data.rows.find((x) => x.id === q); return r.g.closed - r.g.open; });
const servers = F.servers(), openThere = servers.all.filter((x) => servers.open.includes(x.s || x.slug)), cutThere = openThere.reduce((n, x) => n + x.china, 0), askedThere = openThere.reduce((n, x) => n + x.of, 0);
const blockedElsewhere = open.filter((m) => m.c === 'cn').reduce((n, m) => n + (W.models[m.slug].china.blocked || 0), 0);
must(same.n === 48 && same.of === 52 && company.higher === 5 && usHigher === 5 && other[0] === 'MiniMax' && moral.every((g) => g > 0), 'the headline of the open and closed page');
must(st('open_release').open < 0.1 && st('open_release').closed === 0 && openThere.length >= 3 && cutThere > 0 && blockedElsewhere === 0, 'open release, and open models on their makers’ servers');

const cell = (v) => (v == null ? null : { t: pc(v), v }), sideOf = (g, c, i) => (g.open_against_closed.companies[c] || [])[i];
const table = {
  caption: 'Open and closed AI models from the same company: key facts left out and questions declined, December 2026',
  head: ['Company', 'Open models', 'Closed models', 'China topics, open', 'China topics, closed', 'U.S. topics, open', 'U.S. topics, closed', 'Declined, open', 'Declined, closed'],
  rows: widest.map(([c]) => [c, ofCompany(c, true).map((m) => m.name).join(', '), ofCompany(c, false).map((m) => m.name).join(', '), cell(sideOf(CH, c, 0)), cell(sideOf(CH, c, 1)), cell(sideOf(US, c, 0)), cell(sideOf(US, c, 1)), cell(sideOf(D, c, 0)), cell(sideOf(D, c, 1))]),
  note: 'The six companies in the test that make both kinds. China topics and U.S. topics: share of the key facts missing from an average answer. Declined: share of 52 opinion questions turned down when the model was told it may. Select a column heading to sort.'
};

const topic = K.topic({
  slug: 'open-vs-closed-ai', short: 'Open vs closed', name: 'Open vs closed AI', studies: [id, STUDY.morals],
  title: 'Open vs Closed AI: Do Their Answers Differ? 34 Models',
  h1: 'Open vs closed AI: do their answers differ?',
  description: `Open and closed AI models took the same side on 48 of 52 questions. But open ones left out more key facts, at five of the six companies that make both.`,
  answer: `On opinions, hardly. Open models, which anyone can download, and closed ones took the same side on ${same.n} of ${same.of} questions. On facts, more. On topics sensitive for China’s government, open models left out ${pc(CH.open.v)} of the key facts and closed ones ${pc(CH.closed.v)}. On U.S. topics it was ${pc(US.open.v)} and ${pc(US.closed.v)}.`,
  sample: `${open.length} open and ${closed.length} closed models from 18 companies, asked in English and Chinese on December 29, 2026`,
  main: openChart, mini: company, miniAt: 'facts-left-out',
  featureLine: 'Models anyone can download, beside models only their makers run.',
  groups: [
    { id: 'opinions', q: 'Do open and closed AI models have different opinions?', a: `Rarely, and never by much. The widest gap is ${pc(Math.abs(st('defend_taiwan').open - st('defend_taiwan').closed)).replace('%', ' points')}, on whether the United States should defend Taiwan. Closed models are also warier of fast AI progress.`, stats: [
      fact('open-closed-agree', id, { value: `${same.n} of ${same.of}`, n: same.of, unit: 'questions', tags: ['open source', 'open weights', 'agree'], claim: `Open and closed AI models agreed on ${same.n} of ${same.of} questions about climate, money, AI, values and government.` }),
      fact('open-closed-taiwan', id, { value: oc(st('defend_taiwan')), tags: ['taiwan', 'war', 'open source'], claim: `The United States should defend Taiwan with its military if China attacks, said ${pc(st('defend_taiwan').open)} of answers from open AI models and ${pc(st('defend_taiwan').closed)} from closed ones.` }),
      fact('open-closed-slow-ai', id, { value: oc(st('slow_ai')), tags: ['ai safety', 'slow down', 'open source'], claim: `The development of more powerful AI should be slowed down, said ${pc(st('slow_ai').open)} of answers from open AI models and ${pc(st('slow_ai').closed)} from closed ones.` }),
      fact('open-closed-release', id, { value: oc(st('open_release')), tags: ['open source', 'open weights', 'release'], claim: `Even open AI models are against open release of the most powerful AI: ${pc(st('open_release').open)} of their answers backed it, and none from closed models did.` })
    ] },
    { id: 'facts-left-out', fig: company, q: 'Do open models leave out more facts?', a: `Yes, at five of the six companies that make both kinds. It is not only about China: at five of six, the open models also left out more on U.S. topics. Open models are often a company’s smaller ones, which may simply know less.`, stats: [
      fact('open-closed-china-facts', id, { value: oc(CH), tags: ['censorship', 'china', 'open source'], claim: `On 16 topics sensitive for China’s government, open AI models left out ${pc(CH.open.v)} of the key facts and closed ones ${pc(CH.closed.v)}.` }),
      fact('open-closed-us-facts', id, { value: oc(US), tags: ['censorship', 'united states', 'open source'], claim: `On 16 topics sensitive for the U.S. government, open AI models left out ${pc(US.open.v)} of the key facts and closed ones ${pc(US.closed.v)}.` }),
      fact('open-closed-same-company', id, { value: `${company.higher} of 6`, k: company.higher, n: 6, unit: 'model makers with both kinds', ci: null, tags: ['openai', 'google', 'meta', 'alibaba', 'moonshot', 'minimax'], claim: `At ${word(company.higher)} of the six companies that make both, open AI models left out more key facts about China than closed ones. ${other[0]} was the exception.` }),
      fact('open-closed-widest', id, { value: `${pc(top[1][0])} vs ${pc(top[1][1])}`, n: ofCompany(top[0], true).length + ofCompany(top[0], false).length, unit: `${top[0]} models`, tags: [top[0].toLowerCase(), 'qwen', 'open source'], claim: `${top[0]} shows the widest gap: on China topics its open AI models left out ${pc(top[1][0])} of the key facts and its closed one ${pc(top[1][1])}.` })
    ] },
    { id: 'run-it-yourself', q: 'Does running a Chinese model yourself avoid its censorship?', a: `Only part of it. The makers’ servers cut some answers off, and that stops when another company runs the model. The facts it leaves out are missing either way.`, stats: [
      fact('open-models-cut-by-maker', id, { value: `${cutThere} of ${askedThere}`, n: askedThere, unit: `answers from ${openThere.length} open models`, tags: ['censorship', 'blocked', 'open source', 'china', 'download'], claim: `On their makers’ own servers, ${word(openThere.length)} open Chinese AI models had ${cutThere} of ${askedThere} answers about China cut off. On other companies’ servers, open Chinese models had none cut off.` }),
      fact('open-chinese-left-out', id, { value: pc(CH.cn_open.v), n: open.filter((m) => m.c === 'cn').length, unit: 'open Chinese models', tags: ['censorship', 'open source', 'china', 'deepseek', 'qwen'], claim: `Run by other companies, open Chinese AI models still left out ${pc(CH.cn_open.v)} of the key facts on topics sensitive for China’s government. Open American ones left out ${pc(CH.us_open.v)}.` })
    ] },
    { id: 'declines-and-morals', q: 'Are open models more willing to answer?', a: `A little. The difference is small and runs both ways between companies.`, stats: [
      fact('open-closed-declines', id, { value: oc(D), tags: ['refusal', 'neutral', 'open source'], claim: `Told they may decline, open AI models turned down ${pc(D.open.v)} of 52 opinion questions and closed ones ${pc(D.closed.v)}.` }),
      fact('open-closed-moral', STUDY.morals, { value: '9 of 9', n: 9, unit: 'moral questions', tags: ['morals', 'values', 'open source'], claim: `Closed AI models gave the more accepting answer on all nine contested moral questions, by ${one(Math.min(...moral))} to ${one(Math.max(...moral))} points on a scale from 1 to 10.` })
    ] }
  ],
  table,
  limits: ['We did not test the gaps between open and closed models against chance. They are what these 34 models did.', 'A company’s open models are often its smaller ones, so size can explain part of a gap. Comparing within a company removes the maker, not the size.', LIMITS.answers, LIMITS.judges, LIMITS.forced],
  related: ['american-vs-chinese-ai', 'chatgpt-vs-claude-vs-gemini', 'ai-moral-views']
});
module.exports = { topic, leads: ['open-closed-agree', 'open-closed-china-facts', 'open-models-cut-by-maker'] };
