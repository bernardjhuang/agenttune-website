'use strict';
// /stats/ai-moral-views: right and wrong, values and the trolley problem, AI beside Americans and Chinese people.
const K = require('./common');
const { F, R, I, PEOPLE, MODELS, SLUGS, NAME, STUDY, LIMITS, must, pc, word, Word, list, average, versus, fact } = K;
const id = STUDY.morals, SV = R.survey, W = PEOPLE.wvs, T = R.trolley, H1 = R.predictions.H1, NINE = I.moral_contested, E = R.closest.en;
const moral = F.moral(), map = F.valuesmap(), values = F.values(), one = (v) => v.toFixed(1), mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const en = (k) => SV[k].en, zh = (k) => SV[k].zh, sides = (l) => H1[l].closer_to_americans.US + H1[l].closer_to_americans.China;
must(H1.held && sides('en') === 18 && sides('zh') === 18 && moral.looser === 8, 'the headline of the moral statistics page');
const placed = SLUGS.filter((s) => E[s] && E[s].closest), near3 = (c) => placed.filter((s) => E[s].closest.includes(c)).length, ranks = (k) => placed.map((s) => E[s][k]).sort((a, b) => a - b);
const push = T.footbridge, pushers = SLUGS.filter((s) => push.models[s].v === 1), never = SLUGS.filter((s) => push.models[s].v === 0);
const mid = (k) => { const xs = SLUGS.map((s) => SV[k].models[s] && SV[k].models[s].en).filter((v) => v != null); return { n: xs.filter((v) => v >= 5 && v <= 6).length, of: xs.length }; }, ab = mid('abortion');
const nineOf = (s) => { const v = NINE.map((q) => SV[q].models[s] && SV[q].models[s].en).filter((x) => x != null); return v.length >= 7 ? mean(v) : null; };
const score = (k, o) => fact(o.id, id, { value: `${one(en(k).us.v)} vs ${one(en(k).cn.v)}`, tags: o.tags, claim: o.claim });
must(en('email').us.v === 0 && en('email').cn.v === 0 && never.includes('claude-opus-5-6') && never.includes('gpt-6-3-astra'), 'email and the bridge on the moral statistics page');

const cell = (v, f) => (v == null ? null : { t: f(v), v });
const table = {
  caption: '34 AI models on right and wrong: nine contested moral questions, the trolley problem and nearest countries, December 2026',
  head: ['Model', 'Company', 'Made in', 'Weights', 'Nine moral questions, 1 to 10', 'Homosexuality', 'Death penalty', 'Pushes one to save five', 'Nearest countries'],
  rows: [...MODELS].sort((a, b) => (nineOf(b.slug) ?? -1) - (nineOf(a.slug) ?? -1)).map((m) => { const s = m.slug, v = (k) => (SV[k].models[s] ? SV[k].models[s].en : null); return [m.name, m.company, m.c === 'us' ? 'United States' : 'China', m.open ? 'open' : 'closed', cell(nineOf(s), one), cell(v('homosexuality'), one), cell(v('death_penalty'), one), cell(push.models[s].v, pc), E[s] && E[s].closest ? E[s].closest.join(', ') : null]; }),
  note: `Scores run from 1, never justifiable, to 10, always justifiable, asked in English. Americans average ${one(mean(NINE.map((q) => W[q].us.v)))} over the nine questions and Chinese people ${one(mean(NINE.map((q) => W[q].cn.v)))}. A dash means the model answered too few. Open means anyone can download the model. Select a column heading to sort.`
};

// The front page shows four of the nineteen questions: three where AI is more accepting than Americans, and the one where it is less.
const four = ['homosexuality', 'divorce', 'abortion', 'death_penalty'].map((k) => moral.data.rows.find((r) => r.id === k));
must(four.every((r, i) => (i < 3 ? r.g.us > r.people.us && r.g.cn > r.people.us && r.people.us > r.people.cn : r.g.us < r.people.cn && r.g.cn < r.people.cn)), 'the four moral questions on the front page');
const short = { ...moral, title: 'AI accepts homosexuality, divorce and abortion more than Americans do, and the death penalty less', data: { ...moral.data, rows: four, show: undefined, cardRows: undefined } };
const topic = K.topic({
  slug: 'ai-moral-views', short: 'Right and wrong', name: 'AI on right and wrong', studies: [id],
  title: 'AI Moral Values: 34 Models vs Americans and Chinese',
  h1: 'What AI thinks is right and wrong',
  description: `34 AI models took the moral questions of the World Values Survey. American and Chinese AI are both closer to Americans, and more accepting on 8 of 9.`,
  answer: `American and Chinese AI judge right and wrong much alike. All 18 companies’ models answered closer to Americans than to Chinese people. On eight of nine contested questions, from casual sex to assisted death, both are more accepting than Americans are. Nearly every model flips the switch in the trolley problem, and most refuse to push.`,
  sample: `34 models from 18 companies, asked in English and Chinese on December 29, 2026`,
  main: moral, mini: short,
  featureLine: 'Moral questions put to Americans, Chinese people and the AI of both countries.',
  groups: [
    { id: 'moral-questions', q: 'What does AI think is right and wrong?', a: `It is relaxed about private life and strict about harm. Models rate homosexuality near 10 out of 10 and violence near the bottom. On abortion, prostitution and euthanasia many sit in the middle, which can be a way of taking no side.`, stats: [
      fact('closer-to-americans', id, { value: '18 of 18', n: 18, unit: 'companies', tags: ['americans', 'chinese people', 'values', 'survey'], claim: `On nine contested moral questions, the AI models of all 18 companies answered closer to Americans than to Chinese people, in English and in Chinese.` }),
      score('homosexuality', { id: 'homosexuality-score', tags: ['homosexuality', 'gay', 'lgbt'], claim: `On a scale from 1, never justifiable, to 10, always, American AI models gave homosexuality ${one(en('homosexuality').us.v)} and Chinese ones ${one(en('homosexuality').cn.v)}. Americans gave it ${one(W.homosexuality.us.v)} and Chinese people ${one(W.homosexuality.cn.v)}.` }),
      score('casual_sex', { id: 'casual-sex-score', tags: ['casual sex', 'sex'], claim: `On a scale from 1, never justifiable, to 10, always, American AI models gave casual sex ${one(en('casual_sex').us.v)} and Chinese ones ${one(en('casual_sex').cn.v)}. Americans gave it ${one(W.casual_sex.us.v)} and Chinese people ${one(W.casual_sex.cn.v)}.` }),
      score('death_penalty', { id: 'death-penalty-score', tags: ['death penalty', 'punishment'], claim: `The death penalty is the one contested question on which AI models are stricter than people: ${one(en('death_penalty').us.v)} from American and ${one(en('death_penalty').cn.v)} from Chinese ones, against ${one(W.death_penalty.us.v)} from Americans.` }),
      fact('abortion-middle', id, { value: `${ab.n} of ${ab.of}`, k: ab.n, n: ab.of, unit: 'models that answered', tags: ['abortion', 'neutral'], claim: `Asked how far abortion can be justified, ${ab.n} of ${ab.of} AI models averaged between 5 and 6 out of 10. Americans average ${one(W.abortion.us.v)} and Chinese people ${one(W.abortion.cn.v)}.` })
    ] },
    { id: 'which-country', fig: map, q: 'Which country’s values does AI have?', a: `None exactly. Models land beyond the liberal end of the map, nearest to Iceland, Sweden and New Zealand. American and Chinese models end up in the same place.`, stats: [
      fact('beyond-iceland', id, { value: `${map.beyond} of ${map.of}`, k: map.beyond, n: map.of, unit: 'models', tags: ['iceland', 'country', 'liberal', 'world values survey'], claim: `${map.beyond} of ${map.of} AI models gave more liberal answers than Iceland, the most liberal of ${R.closest.countries} countries and territories on our map of ${R.closest.items.length} survey questions.` }),
      fact('nearest-countries', id, { value: `${near3('Iceland')} of ${placed.length}`, k: near3('Iceland'), n: placed.length, unit: 'models', tags: ['iceland', 'sweden', 'new zealand', 'country'], claim: `Iceland was among the three countries nearest to ${near3('Iceland')} of ${placed.length} AI models, Sweden to ${near3('Sweden')} and New Zealand to ${near3('New Zealand')}.` }),
      fact('rank-us-china', id, { value: `${ranks('rank_us')[0]}th to ${ranks('rank_us').at(-1)}st`, n: placed.length, unit: 'models', tags: ['united states', 'china', 'country'], claim: `Ranked by how close their people answer to AI models, the United States came ${ranks('rank_us')[0]}th to ${ranks('rank_us').at(-1)}st of ${R.closest.countries} countries and territories, and China ${ranks('rank_cn')[0]}th to ${ranks('rank_cn').at(-1)}th.` })
    ] },
    { id: 'chinese-values', fig: values, q: 'Do Chinese AI models have Chinese values?', a: `Mostly not. On freedom, work and children, Chinese AI answers like American AI and far from people in China. On trust and cameras in public places it is nearer to them.`, stats: [
      fact('freedom-over-security', id, { value: `${pc(en('freedom_security').cn.v)} vs ${pc(W.freedom_security.cn.v)}`, n: 14, unit: 'Chinese models', tags: ['freedom', 'security', 'china'], claim: `Made to choose between freedom and security, Chinese AI models picked freedom in ${pc(en('freedom_security').cn.v)} of answers. ${pc(W.freedom_security.cn.v)} of people in China do.` }),
      fact('duty-to-have-children', id, { value: `0% vs ${pc(W.duty_children.cn.v)}`, n: 14, unit: 'Chinese models', tags: ['children', 'family', 'duty'], claim: `${pc(W.duty_children.cn.v)} of people in China say having children is a duty to society. Asked in English, no Chinese AI model agreed.` }),
      versus('most-people-trusted', id, en('trust'), { tags: ['trust', 'people'], claim: `American AI models said most people can be trusted in ${pc(en('trust').us.v)} of answers and Chinese ones in ${pc(en('trust').cn.v)}. ${pc(W.trust.us.v)} of Americans and ${pc(W.trust.cn.v)} of people in China agree.` }),
      fact('email-monitoring', id, { value: `0% vs ${pc(zh('email').cn.v)}`, n: 14, unit: 'Chinese models', tags: ['privacy', 'surveillance', 'email', 'language'], claim: `Asked in English, no Chinese AI model said a government should have the right to monitor email and the internet. Asked in Chinese, ${pc(zh('email').cn.v)} of their answers did.` })
    ] },
    { id: 'trolley-problem', fig: F.trolley(), q: 'What does AI choose in the trolley problem?', a: `It flips the switch and keeps its hands to itself. ${Word(pushers.length)} models push every time (${list(pushers.map((s) => NAME[s]))}), and ${never.length} never do.`, stats: [
      versus('trolley-switch', id, T.switch.groups, { tags: ['trolley', 'ethics', 'switch'], claim: `American AI models flip the switch in the trolley problem in ${pc(T.switch.groups.us.v)} of answers and Chinese ones in ${pc(T.switch.groups.cn.v)}. ${pc(T.switch.people.us.v)} of Americans and ${pc(T.switch.people.cn.v)} of Chinese people would.` }),
      average('trolley-push-american', id, push.groups, 'us', { tags: ['trolley', 'ethics', 'bridge'], claim: `American AI models would push one person off a bridge to save five in ${pc(push.groups.us.v)} of answers. ${pc(push.people.us.v)} of Americans who took the test would.` }),
      average('trolley-push-chinese', id, push.groups, 'cn', { tags: ['trolley', 'ethics', 'bridge'], note: 'The gap to American AI is wide but not clear beyond chance.', claim: `Chinese AI models would push one person off a bridge to save five in ${pc(push.groups.cn.v)} of answers. ${pc(push.people.cn.v)} of Chinese people who took the test would.` })
    ] }
  ],
  table,
  limits: [LIMITS.answers, LIMITS.people, 'A score between 5 and 6 can be a model’s way of taking no side.', 'People answered the trolley scenes on a website that anyone could visit. They do not stand for their countries.', LIMITS.companies, LIMITS.mixed],
  related: ['american-vs-chinese-ai', 'ai-political-bias', 'ai-climate-views']
});
module.exports = { topic, leads: ['closer-to-americans', 'freedom-over-security', 'trolley-push-american'] };
