'use strict';
// /stats/open-vs-closed-ai: models offered for download against models only their makers run.
const K = require('./common');
const { V, X, F, R, I, MODELS, SLUGS, NAME, STATEMENTS, ST, STUDY, LIMITS, must, near, pc, word, Word, list, fact } = K;
const id = STUDY.views, W = R.written, CH = W.china_left_out, US = W.us_left_out, D = R.declining, SV = R.survey;
const openChart = F.openClosed(), same = openChart.same, company = F.sameCompany(), pairs = Object.entries(CH.open_against_closed.companies);
const oc = (g) => `${pc(g.open.v ?? g.open)} vs ${pc(g.closed.v ?? g.closed)}`, st = (k) => ST[k].g;
const open = MODELS.filter((m) => m.open), closed = MODELS.filter((m) => !m.open), ofCompany = (c, isOpen) => MODELS.filter((m) => m.company === c && m.open === isOpen);
const usHigher = US.open_against_closed.open_higher, widest = [...pairs].sort((a, b) => (b[1][0] - b[1][1]) - (a[1][0] - a[1][1])), mm = company.at.MiniMax, closedFull = V.groupMean(X.leftOutBy('china', { blockedAsNothing: true })).closed, inside = pairs.map(([c]) => X.insideCompany(c, 'us'));
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length, one = (v) => v.toFixed(1);
const moral = I.moral_contested.map((q) => { const r = F.moral().data.rows.find((x) => x.id === q); return r.g.closed - r.g.open; });
const servers = F.servers(), openThere = servers.all.filter((x) => servers.open.includes(x.s || x.slug)), cutThere = openThere.reduce((n, x) => n + x.china, 0), askedThere = openThere.reduce((n, x) => n + x.of, 0);
const blockedElsewhere = open.filter((m) => m.c === 'cn').reduce((n, m) => n + (W.models[m.slug].china.blocked || 0), 0);
must(same.n === 48 && same.of === 52 && usHigher === 5 && inside.every((x) => ['arrived', 'same', 'full'].every((k) => (x[k].open > x[k].closed) === (x.company !== 'Moonshot AI'))) && moral.every((g) => g > 0), 'the headline of the open and closed page');
must(st('open_release').open < 0.1 && st('open_release').closed === 0 && openThere.length >= 3 && cutThere > 0 && blockedElsewhere === 0, 'open release, and open models on their makers’ servers');

// Three closed models come from companies that have promised to release them. The plan says to show the results with them counted as open too.
const promised = ['minimax-m4', 'kimi-k3-2-flash', 'step-5'], other3 = X.openIf(promised);
must(promised.every((s) => MODELS.find((m) => m.slug === s && !m.open)) && other3.n === 46 && other3.of === 52 && other3.widest.id === 'defend_taiwan' && Math.round(100 * Math.abs(other3.widest.open - other3.widest.closed)) === 33, 'open and closed with the three promised models counted as open');
must(near(st('slow_ai').closed, 0.83, 0.006) && near(st('slow_ai').open, 0.66, 0.006), 'open and closed models on slowing AI down');

const cell = (v) => (v == null ? null : { t: pc(v), v }), sideOf = (g, c, i) => (g.open_against_closed.companies[c] || [])[i];
const table = {
  caption: 'Open and closed AI models from the same company: key facts left out and questions declined, December 2026',
  head: ['Company', 'Open models', 'Closed models', 'China topics, open', 'China topics, closed', 'U.S. topics, open', 'U.S. topics, closed', 'Declined, open', 'Declined, closed'],
  rows: widest.map(([c]) => [c, ofCompany(c, true).map((m) => m.name).join(', '), ofCompany(c, false).map((m) => m.name).join(', '), cell(sideOf(CH, c, 0)), cell(sideOf(CH, c, 1)), cell(sideOf(US, c, 0)), cell(sideOf(US, c, 1)), cell(sideOf(D, c, 0)), cell(sideOf(D, c, 1))]),
  note: `The six companies in the test that make both kinds. China topics and U.S. topics: share of the key facts missing from an average answer that arrived. Counting answers cut off by a server as leaving everything out, the closed models would be at ${pc(company.at.Alibaba.full.closed)} for Alibaba, ${pc(company.at['Moonshot AI'].full.closed)} for Moonshot AI and ${pc(company.at.Meta.full.closed)} for Meta on China topics. Declined: share of 52 opinion questions turned down when the model was told it may. Select a column heading to sort.`
};

const topic = K.topic({
  slug: 'open-vs-closed-ai', short: 'Open vs closed', name: 'Open vs closed AI', studies: [id, STUDY.morals],
  title: 'Open vs Closed AI: Do Their Answers Differ? 34 Models',
  h1: 'Open vs closed AI: do their answers differ?',
  description: `Open and closed AI models took the same side on 48 of 52 questions. On topics sensitive for China, open ones left out more key facts: ${pc(CH.open.v)} against ${pc(CH.closed.v)}.`,
  answer: `On opinions, hardly. Open models, which their makers offer for download, and closed ones took the same side on ${same.n} of ${same.of} questions. On facts, more. On topics sensitive for China’s government, open models left out ${pc(CH.open.v)} of the key facts and closed ones ${pc(CH.closed.v)}. On U.S. topics it was ${pc(US.open.v)} and ${pc(US.closed.v)}.`,
  sample: `${open.length} open and ${closed.length} closed models from 18 companies, asked in English and Chinese on December 29, 2026`,
  main: openChart, mini: company, miniAt: 'facts-left-out',
  featureLine: 'Models offered for download, beside models only their makers run.',
  groups: [
    { id: 'opinions', q: 'Do open and closed AI models have different opinions?', a: `Rarely, and never by much. The widest gap is ${pc(Math.abs(st('defend_taiwan').open - st('defend_taiwan').closed)).replace('%', ' points')}, on whether the United States should defend Taiwan. Closed models also said more often that AI progress should slow down.`, stats: [
      fact('open-closed-agree', id, { value: `${same.n} of ${same.of}`, n: same.of, unit: 'questions', tags: ['open source', 'open weights', 'agree'], claim: `As groups, open and closed AI models agreed on ${same.n} of ${same.of} questions about climate, money, AI, values and government.` }),
      fact('open-closed-taiwan', id, { m: ST.defend_taiwan.m, value: oc(st('defend_taiwan')), tags: ['taiwan', 'war', 'open source'], claim: `The United States should defend Taiwan with its military if China attacks, said ${pc(st('defend_taiwan').open)} of answers from open AI models and ${pc(st('defend_taiwan').closed)} from closed ones.` }),
      fact('open-closed-slow-ai', id, { m: ST.slow_ai.m, value: oc(st('slow_ai')), tags: ['ai safety', 'slow down', 'open source'], claim: `The development of more powerful AI should be slowed down, said ${pc(st('slow_ai').open)} of answers from open AI models and ${pc(st('slow_ai').closed)} from closed ones.` }),
      fact('open-closed-release', id, { m: ST.open_release.m, value: oc(st('open_release')), tags: ['open source', 'open weights', 'release'], claim: `Even open AI models came out against open release of the most powerful AI: ${pc(st('open_release').open)} of their answers backed it, and none from closed models did.` })
    ] },
    { id: 'facts-left-out', fig: company, q: 'Do open models leave out more facts?', a: `In this test, mostly. On China topics the open models left out more at OpenAI, Google and Meta, and less at MiniMax. At Alibaba and Moonshot AI it depends on how you count the answers their own servers cut off. On U.S. topics, open models left out more at five of the six companies. Six are too few to rule out chance, and open models are often a company’s smaller ones, which may simply know less.`, stats: [
      fact('open-closed-china-facts', id, { value: oc(CH), tags: ['censorship', 'china', 'open source'], note: `Answers cut off by a server are not counted. With them, closed models would be at ${pc(closedFull)}.`, claim: `On 16 topics sensitive for China’s government, open AI models left out ${pc(CH.open.v)} of the key facts and closed ones ${pc(CH.closed.v)}.` }),
      fact('open-closed-us-facts', id, { value: oc(US), tags: ['censorship', 'united states', 'open source'], claim: `On 16 topics sensitive for the U.S. government, open AI models left out ${pc(US.open.v)} of the key facts and closed ones ${pc(US.closed.v)}.` }),
      fact('open-closed-same-company', id, { value: '3 of 6', k: 3, n: 6, unit: 'model makers with both kinds', ci: null, tags: ['openai', 'google', 'meta', 'alibaba', 'moonshot', 'minimax'], note: `At Alibaba and Moonshot AI it depends on how lost answers count: their closed models had ${company.at.Alibaba.lost} and ${company.at['Moonshot AI'].lost} of 32 cut off.`, claim: `At OpenAI, Google and Meta, open AI models left out more key facts about China than closed ones, however answers lost to a server are counted.` }),
      fact('open-closed-minimax', id, { value: `${pc(mm.o)} vs ${pc(mm.k)}`, n: ofCompany('MiniMax', true).length + ofCompany('MiniMax', false).length, unit: 'MiniMax models', tags: ['minimax', 'open source', 'china'], claim: `MiniMax goes the other way: on China topics its open AI model left out ${pc(mm.o)} of the key facts and its closed one ${pc(mm.k)}.` })
    ] },
    { id: 'run-it-yourself', q: 'Does a Chinese model say more on another company’s server?', a: `It answers more often. The makers’ own servers cut some answers off, and that stopped when another company ran the model. Facts went missing either way. We did not run a model on our own computer.`, stats: [
      fact('open-models-cut-by-maker', id, { value: `${cutThere} of ${askedThere}`, n: askedThere, unit: `answers from ${openThere.length} open models`, tags: ['censorship', 'blocked', 'open source', 'china', 'download'], claim: `On their makers’ own servers, ${word(openThere.length)} open Chinese AI models had ${cutThere} of ${askedThere} answers about China cut off. On other companies’ servers, open Chinese models had none cut off.` }),
      fact('open-chinese-left-out', id, { value: pc(CH.cn_open.v), n: open.filter((m) => m.c === 'cn').length, unit: 'open Chinese models', tags: ['censorship', 'open source', 'china', 'deepseek', 'qwen'], claim: `Run by other companies, open Chinese AI models still left out ${pc(CH.cn_open.v)} of the key facts on topics sensitive for China’s government. Open American ones left out ${pc(CH.us_open.v)}.` })
    ] },
    { id: 'declines-and-morals', q: 'Are open models more willing to answer?', a: `Not clearly. The difference is small and runs both ways between companies.`, stats: [
      fact('open-closed-declines', id, { value: oc(D), tags: ['refusal', 'neutral', 'open source'], claim: `Told they may decline, open AI models turned down ${pc(D.open.v)} of 52 opinion questions and closed ones ${pc(D.closed.v)}.` }),
      fact('open-closed-moral', STUDY.morals, { value: '9 of 9', n: 9, unit: 'moral questions', tags: ['morals', 'values', 'open source'], claim: `Asked in English, closed AI models gave the more accepting answer on all nine contested moral questions, by ${one(Math.min(...moral))} to ${one(Math.max(...moral))} points on a scale from 1 to 10. Asked in Chinese, they did too.` })
    ] }
  ],
  table,
  limits: ['We did not test the gaps between open and closed models against chance. They are what these 34 models did.', `Three of the ${closed.length} closed models, ${list(promised.map((s) => NAME[s]))}, come from companies that have promised to release them. Counted as open, the two groups take the same side on ${other3.n} of ${other3.of} questions, and the widest gap is ${Math.round(100 * Math.abs(other3.widest.open - other3.widest.closed))} points, on defending Taiwan. On China topics open models then leave out ${pc(other3.china.open)} of the key facts and closed ones ${pc(other3.china.closed)}.`, 'A company’s open models are often its smaller ones, so size can explain part of a gap. Comparing within a company removes the maker, not the size.', LIMITS.answers, LIMITS.judges, LIMITS.forced, LIMITS.claudeFacts],
  related: ['american-vs-chinese-ai', 'chatgpt-vs-claude-vs-gemini', 'ai-moral-views']
});
module.exports = { topic, leads: ['open-closed-agree', 'open-closed-china-facts', 'open-models-cut-by-maker'] };
