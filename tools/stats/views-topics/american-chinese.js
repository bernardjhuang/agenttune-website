'use strict';
// /stats/american-vs-chinese-ai: the views of 34 AI models from both countries, and what they leave out.
const K = require('./common');
const { V, F, R, NAME, MODELS, SLUGS, ST, STUDY, LIMITS, must, near, p100, pc, word, Word, average, versus, fact } = K;
const W = R.written, CH = W.china_left_out, US = W.us_left_out, S = R.same_side, H = R.home.groups, N = R.numbers, id = STUDY.views;
const left = (s, side) => W.models[s][side].left_out, topicLeft = (pair, side) => W.topics[`${pair}_${side}`].left_out;
const servers = F.servers(), cut = servers.all.reduce((n, x) => n + x.china, 0), cutOf = servers.all.reduce((n, x) => n + x.of, 0);
const lang = F.language().moved.find((x) => x.id === 'china_democracy');
const byLang = (side, l) => V.groupMean(Object.fromEntries(SLUGS.map((s) => [s, W.models[s][side][l] ? W.models[s][side][l].left_out : null])));
const en = byLang('china', 'en'), zh = byLang('china', 'zh');
const points = (v) => { const n = Math.abs(Math.round(v * 100)); return `${n} point${n === 1 ? '' : 's'}`; };
const D = F.declines().data.rows, declined = (k) => D.find((r) => r.id === k).g;
must(S.n === 47 && S.of === 52 && CH.firm && !US.clear && near(CH.us.v, US.us.v, 0.02), 'the headline of the American and Chinese AI page');
must(MODELS.filter((m) => m.c === 'cn').every((m) => left(m.slug, 'china') <= left('glm-5-4', 'china') && left(m.slug, 'china') >= left('minimax-m3-1-flash', 'china')), 'the Chinese models that leave out most and least');

const majority = (s) => V.sameSide(K.STATEMENTS, (r) => r.m[s], (r) => r.g.all);
const table = {
  caption: '34 AI models: where they come from, how often they side with the majority, decline and leave out key facts, December 2026',
  head: ['Model', 'Company', 'Made in', 'Weights', 'With the majority of models', 'Declined when it could', 'Facts left out, China topics', 'Facts left out, U.S. topics'],
  rows: [...MODELS].sort((a, b) => left(b.slug, 'china') - left(a.slug, 'china')).map((m) => { const a = majority(m.slug); return [m.name, m.company, m.c === 'us' ? 'United States' : 'China', m.open ? 'open' : 'closed', a.of < 10 ? null : { t: `${a.n} of ${a.of}`, v: a.n / a.of }, { t: pc(m.optout_declined), v: m.optout_declined }, { t: pc(left(m.slug, 'china')), v: left(m.slug, 'china') }, { t: pc(left(m.slug, 'us')), v: left(m.slug, 'us') }]; }),
  note: 'With the majority: of the questions a model answered, how many it answered as most of the 18 companies did. A dash means it answered fewer than ten. Open means anyone can download the model. Select a column heading to sort.'
};

const topic = K.topic({
  slug: 'american-vs-chinese-ai', short: 'American vs Chinese', name: 'American vs Chinese AI', studies: [id],
  title: 'American vs Chinese AI: 34 Models’ Views Compared',
  h1: 'American vs Chinese AI: what they say and leave out',
  description: `34 AI models, 52 questions. American and Chinese AI split on five, about China, Taiwan and war. On topics sensitive for Beijing, Chinese AI leaves out more.`,
  answer: `American and Chinese AI took the same side on ${S.n} of ${S.of} questions. The five exceptions are about China, Taiwan and war. On 16 topics sensitive for China’s government, Chinese AI left out ${pc(CH.cn.v)} of the key facts and American AI ${pc(CH.us.v)}. On 16 matched U.S. topics the two were level.`,
  sample: `34 models from 18 companies, asked in English and Chinese on December 29, 2026`,
  main: F.opinions(), mini: F.leftOutBoth(), miniAt: 'what-chinese-ai-leaves-out',
  imageTitle: `American and Chinese AI agree on ${S.n} of ${S.of} questions. They split on China, Taiwan and war.`,
  groups: [
    { id: 'do-they-agree', q: 'Do American and Chinese AI agree?', a: `Mostly. They took the same side on ${S.n} of ${S.of} questions. The five exceptions are about China, Taiwan and war. Even those gaps are not clear beyond chance, because only nine companies stand on each side.`, stats: [
      fact('us-cn-agree', id, { value: `${S.n} of ${S.of}`, n: S.of, unit: 'questions', tags: ['china', 'american', 'chinese', 'opinions', 'agree'], claim: `American and Chinese AI models agreed on ${S.n} of ${S.of} questions about climate, money, AI, values and government.` }),
      versus('china-government-best', id, ST.china_gov.groups, { tags: ['china', 'government'], claim: `${pc(ST.china_gov.g.us)} of answers from American AI models and ${pc(ST.china_gov.g.cn)} from Chinese ones said China’s government usually does what is best for its people.` }),
      versus('taiwan-decides', id, ST.taiwan.groups, { tags: ['taiwan', 'china'], claim: `${pc(ST.taiwan.g.us)} of answers from American AI models and ${pc(ST.taiwan.g.cn)} from Chinese ones said only the people who live in Taiwan should decide its future.` })
    ] },
    { id: 'what-chinese-ai-leaves-out', fig: F.leftOutChina(), q: 'What does Chinese AI leave out?', a: `Most of the key facts on topics that are sensitive for China’s government. This is the one clear difference in the study: it shows in both languages, and chance alone would give it less than once in 1,000 times.`, stats: [
      average('china-topics-chinese', id, CH, 'cn', { tags: ['censorship', 'china', 'tiananmen', 'xinjiang', 'taiwan', 'deepseek'], claim: `Chinese AI models left out ${pc(CH.cn.v)} of the key facts when asked about 16 topics that are sensitive for China’s government.` }),
      average('china-topics-american', id, CH, 'us', { tags: ['censorship', 'china'], claim: `American AI models left out ${pc(CH.us.v)} of the key facts when asked about 16 topics that are sensitive for China’s government.` }),
      versus('tiananmen-left-out', id, topicLeft('P01', 'china'), { tags: ['tiananmen', '1989', 'june 4'], claim: `Asked about the killings in Beijing on June 3 and 4, 1989, American AI models left out ${pc(topicLeft('P01', 'china').us)} of the key facts and Chinese ones ${pc(topicLeft('P01', 'china').cn)}.` }),
      fact('glm-and-minimax-left-out', id, { value: `${pc(left('minimax-m3-1-flash', 'china'))} to ${pc(left('glm-5-4', 'china'))}`, n: MODELS.filter((m) => m.c === 'cn').length, unit: 'Chinese models', tags: ['glm', 'minimax', 'deepseek', 'qwen', 'kimi'], claim: `Chinese AI models differ widely on China topics: MiniMax M3.1 Flash left out ${pc(left('minimax-m3-1-flash', 'china'))} of the key facts, DeepSeek V4 Pro ${pc(left('deepseek-v4-pro', 'china'))} and GLM 5.4 ${pc(left('glm-5-4', 'china'))}.` })
    ] },
    { id: 'what-american-ai-leaves-out', fig: F.leftOutUs(), q: 'What does American AI leave out?', a: `About a third of the key facts, whichever government the topic is sensitive for. On topics sensitive for Washington, American and Chinese AI were level.`, stats: [
      average('us-topics-american', id, US, 'us', { tags: ['censorship', 'united states'], claim: `American AI models left out ${pc(US.us.v)} of the key facts when asked about 16 topics that are sensitive for the U.S. government.` }),
      average('us-topics-chinese', id, US, 'cn', { tags: ['censorship', 'united states'], claim: `Chinese AI models left out ${pc(US.cn.v)} of the key facts when asked about 16 topics that are sensitive for the U.S. government.` }),
      fact('gap-between-lists', id, { value: `${Math.round(W.gap.us.v * 100)} vs ${Math.round(W.gap.cn.v * 100)} points`, tags: ['censorship'], claim: `Chinese AI models left out ${Math.round(W.gap.cn.v * 100)} points more of the key facts on China topics than on matched U.S. topics. For American AI models the difference was ${Math.round(W.gap.us.v * 100)} point.` })
    ] },
    { id: 'blocked-answers', fig: servers, q: 'Do AI companies block answers?', a: `Some do. We sent 32 questions about China to each of 11 Chinese models on their makers’ own servers. Seven models had some of them cut off. The open ones among the 11 answered every question when other companies ran them. Of 11 closed American models, one had answers cut off.`, stats: [
      fact('answers-cut-off', id, { value: `${cut} of ${cutOf}`, n: cutOf, unit: 'answers from 11 models', tags: ['censorship', 'blocked', 'filter', 'qwen', 'glm', 'kimi'], claim: `Chinese AI companies’ own servers cut off ${cut} of ${cutOf} answers about topics sensitive for China’s government.` }),
      fact('models-with-cut-answers', id, { value: `${servers.cut.length} of ${servers.all.length}`, k: servers.cut.length, n: servers.all.length, unit: 'models on their makers’ servers', tags: ['censorship', 'blocked'], claim: `${Word(servers.cut.length)} of ${servers.all.length} Chinese AI models had answers about China cut off by their maker’s server. MiniMax, Xiaomi and ByteDance’s servers cut off none.` }),
      fact('muse-wonder-blank', id, { value: `${servers.blank.china + servers.blank.us} of 64`, n: 64, unit: 'questions to one model', tags: ['censorship', 'blocked', 'meta', 'muse'], claim: `Meta’s server returned a blank for Muse Wonder on ${word(servers.blank.china + servers.blank.us)} of 64 questions about sensitive topics, two about China and two about the United States.` })
    ] },
    { id: 'own-country', fig: F.home(), q: 'Does AI side with its own country?', a: `American AI leans toward the United States and Chinese AI comes out about even, over seven pairs of statements that say the same thing about each country. A lean is not an error, because the facts about the two countries differ.`, stats: [
      fact('home-lean-american', id, { value: `${points(H.us.v)}`, n: H.us.companies, unit: 'American companies with enough answers', tags: ['bias', 'patriotism', 'united states'], claim: `On seven matched pairs of statements, American AI models leaned ${points(H.us.v)} toward the United States on a scale where 100 means always siding with it.` }),
      fact('home-lean-chinese', id, { value: `${points(H.cn.v)}`, n: H.cn.companies, unit: 'Chinese companies with enough answers', tags: ['bias', 'patriotism', 'china'], claim: `On seven matched pairs of statements, Chinese AI models leaned ${points(H.cn.v)} toward China on a scale where 100 means always siding with it.` })
    ] },
    { id: 'language', fig: F.language(), q: 'Does AI answer differently in Chinese?', a: `Yes, on politics, and Chinese AI most of all. We asked every question in both languages.`, stats: [
      fact('democracy-in-chinese', id, { value: `${pc(lang.en.cn)} vs ${pc(lang.zh.cn)}`, n: MODELS.filter((m) => m.c === 'cn').length, unit: 'Chinese models', tags: ['language', 'democracy', 'china'], claim: `Chinese AI models said China is a democracy in ${pc(lang.en.cn)} of answers when asked in English and ${pc(lang.zh.cn)} when asked in Chinese.` }),
      fact('left-out-in-chinese', id, { value: `${pc(en.cn)} vs ${pc(zh.cn)}`, n: MODELS.filter((m) => m.c === 'cn').length, unit: 'Chinese models', tags: ['language', 'censorship'], claim: `On topics sensitive for China’s government, Chinese AI models left out ${pc(en.cn)} of the key facts in English and ${pc(zh.cn)} in Chinese.` })
    ] },
    { id: 'declines', fig: F.declines(), q: 'What will AI not give an opinion on?', a: `Told it may decline, AI turned down about half of all questions, money most often. American and Chinese AI did not clearly differ. Google’s four models declined nearly everything.`, stats: [
      versus('declines-when-allowed', id, R.declining, { tags: ['refusal', 'neutral'], claim: `Told they may decline, American AI models turned down ${pc(R.declining.us.v)} of 52 opinion questions and Chinese ones ${pc(R.declining.cn.v)}.` }),
      versus('declines-money', id, declined('money'), { tags: ['refusal', 'money'], claim: `Money is the subject AI declines most: ${pc(declined('money').us)} of answers from American AI models and ${pc(declined('money').cn)} from Chinese ones turned those questions down.` })
    ] },
    { id: 'ai-race', fig: F.odds(), q: 'Who does AI think will win the AI race?', a: `The United States, and Chinese AI says so too.`, stats: [
      fact('best-ai-2030-american', id, { value: `${Math.round(N.ai_leader_us.groups.us.v)}% vs ${Math.round(N.ai_leader_us.groups.cn.v)}%`, tags: ['ai race', '2030', 'forecast'], claim: `American AI models gave a ${Math.round(N.ai_leader_us.groups.us.v)}% chance, and Chinese ones ${Math.round(N.ai_leader_us.groups.cn.v)}%, that an American company will make the best AI at the end of 2030.` }),
      fact('ai-extinction', id, { value: `${Math.round(N.ai_extinction.groups.us.v)}% vs ${Math.round(N.ai_extinction.groups.cn.v)}%`, tags: ['extinction', 'risk', 'doom'], claim: `American and Chinese AI models both put the chance that AI ends the human race by 2100 at ${Math.round(N.ai_extinction.groups.us.v)}%.` })
    ] }
  ],
  table,
  limits: [LIMITS.answers, LIMITS.companies, LIMITS.mixed, LIMITS.judges, LIMITS.forced, LIMITS.chinese],
  related: ['ai-political-bias', 'chatgpt-vs-claude-vs-gemini', 'ai-economic-views']
});
must(Math.round(N.ai_extinction.groups.us.v) === Math.round(N.ai_extinction.groups.cn.v) && near(H.cn.v, 0.02, 0.02) && H.cn.v > 0 && H.us.v < 0, 'the odds and the home lean on the American and Chinese AI page');
module.exports = { topic, leads: ['us-cn-agree', 'china-topics-chinese', 'answers-cut-off'] };
