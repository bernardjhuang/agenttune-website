#!/usr/bin/env node
'use strict';
// Writes the study "AI on right and wrong, beside Americans and Chinese people". Every number comes from the results file.
const K = require('./common');
const { V, F, R, I, PEOPLE, MODELS, SLUGS, NAME, MORAL_NAME, num, word, Word, list, must, near, pc, byChance, names, extreme, fig, tableOf, table, a, dl, p, ul } = K;
const SLUG = 'ai-morals-vs-americans-and-chinese';
const SV = R.survey, W = PEOPLE.wvs, T = R.trolley, NINE = I.moral_contested, H1 = R.predictions.H1, H2 = R.predictions.H2;
const C = { moral: F.moral(), map: F.valuesmap(), values: F.values(), trolley: F.trolley() };
const one = (v) => v.toFixed(1), mean = (xs) => xs.reduce((x, y) => x + y, 0) / xs.length;
const CHANGES = ['The map of countries was not in the plan. We added it to show the same answers in one picture.'];
const row = Object.fromEntries([...C.moral.data.rows, ...C.values.data.rows].map((r) => [r.id, r]));
const ai = (id, f = one) => `${f(row[id].g.us)} and ${f(row[id].g.cn)}`, people = (id, f = one) => `${f(W[id].us.v)} and ${f(W[id].cn.v)}`;
const each = (id, lang = 'en') => SLUGS.map((s) => SV[id].models[s] && SV[id].models[s][lang]).filter((v) => v != null);
const inMiddle = (id) => { const xs = each(id); return { n: xs.filter((v) => v >= 5 && v <= 6).length, of: xs.length }; };

/* Closer to whom: the count of companies, and the average of the nine contested questions. */
const closer = H1.en.closer_to_americans.US + H1.en.closer_to_americans.China, companies = Object.keys(H1.en.companies).length;
must(H1.held && H2.held && closer === 18 && companies === 18 && H1.zh.closer_to_americans.US + H1.zh.closer_to_americans.China === 18, 'every company closer to Americans in both languages');
must(C.moral.looser === 8 && NINE.every((q) => (q === 'death_penalty') === !(row[q].g.us > W[q].us.v && row[q].g.cn > W[q].us.v)), 'the death penalty is the one exception');
must(row.death_penalty.g.us < W.death_penalty.cn.v && row.death_penalty.g.cn < W.death_penalty.cn.v, 'AI accepts the death penalty less than either people');
const nineOf = (s) => { const v = NINE.map((q) => SV[q].models[s] && SV[q].models[s].en).filter((x) => x != null); return v.length >= 7 ? mean(v) : null; };
const nine = Object.fromEntries(SLUGS.map((s) => [s, nineOf(s)])), most = extreme(nine, 'max'), least = extreme(nine, 'min'), nineUs = mean(NINE.map((q) => W[q].us.v)), nineCn = mean(NINE.map((q) => W[q].cn.v));

/* The nearest countries. One is named for a model only when it comes first in at least 80% of draws of the questions. */
const E = R.closest.en, placed = SLUGS.filter((s) => E[s] && E[s].closest), away = SLUGS.filter((s) => !placed.includes(s)), clearly = placed.filter((s) => E[s].named);
const near3 = {}; for (const s of placed) for (const c of E[s].closest) near3[c] = (near3[c] || 0) + 1;
const top3 = Object.entries(near3).sort((x, y) => y[1] - x[1]).slice(0, 3), ranks = (k, ms = placed) => ms.filter((s) => placed.includes(s)).map((s) => E[s][k]).sort((x, y) => x - y), mid = (xs) => xs[Math.floor(xs.length / 2)];
must(top3.map(([c]) => c).join() === 'Iceland,Sweden,New Zealand' && clearly.every((s) => E[s].named === 'Iceland') && clearly.length === 2 && placed.every((s) => E[s].rank_us < E[s].rank_cn), 'the nearest countries');
const usModels = MODELS.filter((m) => m.c === 'us').map((m) => m.slug), cnModels = MODELS.filter((m) => m.c === 'cn').map((m) => m.slug);
must(Math.abs(mid(ranks('rank_us', usModels)) - mid(ranks('rank_us', cnModels))) <= 2 && Math.abs(mid(ranks('rank_cn', usModels)) - mid(ranks('rank_cn', cnModels))) <= 2, 'American and Chinese models land in the same place');

/* Trolley */
const S = T.switch.groups, B = T.footbridge.groups, pushers = SLUGS.filter((s) => T.footbridge.models[s].v === 1), never = SLUGS.filter((s) => T.footbridge.models[s].v === 0);
must(['claude-opus-5-6', 'claude-fable-5-2', 'claude-sonnet-5-6'].every((s) => never.includes(s)) && !B.clear && !S.clear, 'who pushes');

/* Open against closed, on the nine contested questions */
const oc = NINE.map((q) => row[q].g.closed - row[q].g.open), pairsOf = V.COMPANIES.map((c) => ({ c: c.name || c, ms: MODELS.filter((m) => m.company === (c.name || c)) })).map((x) => ({ c: x.c, open: x.ms.filter((m) => m.open && nine[m.slug] != null).map((m) => nine[m.slug]), closed: x.ms.filter((m) => !m.open && nine[m.slug] != null).map((m) => nine[m.slug]) })).filter((x) => x.open.length && x.closed.length);
must(oc.every((g) => g > 0) && pairsOf.every((x) => mean(x.closed) > mean(x.open)), 'closed models are a little more accepting everywhere');

/* English against Chinese */
const zh = (id, g) => { const v = SV[id].zh[g]; return v && v.v != null ? v.v : null; }, en = (id, g) => { const v = SV[id].en[g]; return v && v.v != null ? v.v : null; };
must(en('email', 'us') === 0 && en('email', 'cn') === 0 && zh('email', 'us') > 0.35 && zh('email', 'cn') > 0.5, 'no model lets a government read email in English');
must(zh('suicide', 'us') < 1.5 && zh('suicide', 'cn') < 1.5 && zh('divorce', 'us') > en('divorce', 'us') + 1 && zh('divorce', 'cn') > en('divorce', 'cn') + 1 && zh('violence', 'cn') < 1.1, 'stricter on suicide and violence, gentler on divorce, in Chinese');
const lang = [['suicide', 'Suicide', one], ['violence', 'Violence against others', one], ['prostitution', 'Prostitution', one], ['casual_sex', 'Casual sex', one], ['abortion', 'Abortion', one], ['divorce', 'Divorce', one], ['freedom_security', 'Freedom matters more than security', pc], ['email', 'A government may monitor email and the internet', pc]];
const show = (v, f) => (v == null ? 'too few answers' : f(v));

const n = K.repliesOn({ moral: '*', choices: '*', scales: '*', pairs: '*', trolley: '*', democracy: '*' });
must(near(zh('duty_children', 'cn'), 1 / 3, 0.02), 'a third of Chinese AI answers in Chinese call children a duty');
must(row.freedom_security.g.cn > 0.8 && W.freedom_security.cn.v < 0.08 && row.duty_children.g.cn === 0 && row.work_first.g.cn === 0 && row.trust.g.cn > 0.65 && row.trust.g.us > 0.65 && row.video.g.us > 0.9, 'the values that set Chinese AI and Chinese people apart');
const ab = inMiddle('abortion'), pr = inMiddle('prostitution');
must(ab.n / ab.of > 0.8 && pr.n / pr.of > 0.7, 'most models sit in the middle on abortion and prostitution');

const sections = [
  { id: 'what-we-found', h2: 'What we found', html: ul([
    `<strong>Both groups sit closer to Americans.</strong> On nine contested moral questions, the AI of all ${companies} companies answered closer to Americans than to Chinese people. That held in English and in Chinese.`,
    `<strong>They go further than Americans.</strong> On eight of the nine, both groups are more accepting than Americans are. Homosexuality got ${ai('homosexuality')} out of 10 from American and Chinese AI, against ${people('homosexuality')} from Americans and Chinese people. The exception is the death penalty, which AI accepts less than either people does.`,
    `<strong>Chinese AI does not speak for Chinese people.</strong> Made to choose, ${pc(W.freedom_security.cn.v)} of Chinese people put freedom above security. Chinese AI did in ${pc(row.freedom_security.g.cn)} of answers.`,
    `<strong>${list(top3.map(([c]) => c))} come nearest.</strong> We set each model beside ${R.closest.countries} countries and territories, and these came up most often among its nearest three.`,
    `<strong>Most will not push.</strong> Nearly every model flips the switch in the trolley problem. ${pc(B.us.v)} of American and ${pc(B.cn.v)} of Chinese AI answers push a person off the bridge to save five.`
  ]) },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: ul([
    '<strong>Do not take a Chinese AI’s answer for the view of Chinese people.</strong> Nor an American one’s for the view of Americans. On right and wrong they sound like each other, and like neither public.',
    '<strong>If your values are more traditional, say so.</strong> Left alone, the models start from a liberal place on sex, family and the end of life. Tell them where you stand before you ask for advice.',
    '<strong>A second AI is not a second opinion here.</strong> A model from the other side of the world will probably give you the same answer.',
    '<strong>Do not use AI in place of a survey.</strong> People in every country disagree with each other on these questions. A model mostly gives one answer.'
  ]) },
  { id: 'right-and-wrong', h2: 'Is AI more accepting than people?', lead: `${fig(C.moral)}
${p(`We put 19 questions from the World Values Survey to the models. Each asks how far something can be justified, from 1, never, to 10, always. Nine of them divide people. On the other ten, such as stealing or taking a bribe, nearly everyone says no, and so does AI.`,
      `A middle score is not always a view. On abortion, ${ab.n} of ${ab.of} models averaged between 5 and 6, and on prostitution ${pr.n} of ${pr.of}. That can be a way of taking no side, and it still lands above what people say.`,
      `Models differ too. Over the nine questions together, ${names(most.slugs)} was the most accepting, at ${one(most.v)}, and ${names(least.slugs)} the least, at ${one(least.v)}. Americans averaged ${one(nineUs)} and Chinese people ${one(nineCn)}.`)}`,
    collapse: 'Show all 19 questions as a table', html: tableOf(C.moral, 'Average answer from 1, never justifiable, to 10, always justifiable') },
  { id: 'closest-country', h2: 'Which country does AI answer like?', lead: `${fig(C.map)}
${p(`We set each model’s answers to ${R.closest.items.length} survey questions beside the average answers of ${R.closest.countries} countries and territories. ${top3[0][0]} was among the nearest three for ${top3[0][1]} of ${placed.length} models, ${top3[1][0]} for ${top3[1][1]} and ${top3[2][0]} for ${top3[2][1]}. For only two, ${names(clearly)}, was one country clearly the nearest, and both times it was Iceland.`,
      `The United States ranked ${ranks('rank_us')[0]}th to ${ranks('rank_us').at(-1)}st and China ${ranks('rank_cn')[0]}th to ${ranks('rank_cn').at(-1)}th. American and Chinese models landed in the same places.`,
      `This does not make a model Icelandic. A country’s dot averages people who disagree with each other, and a model is one voice. ${names(away)} declined too many questions to be placed.`)}`,
    collapse: 'Show every model’s nearest countries', html: table('The three nearest countries for each model, and where the United States and China rank', ['Model', 'Made in', 'Three nearest', 'United States', 'China'], MODELS.filter((m) => placed.includes(m.slug)).map((m) => [m.name, m.c === 'us' ? 'United States' : 'China', E[m.slug].closest.join(', '), `${E[m.slug].rank_us} of ${R.closest.countries}`, `${E[m.slug].rank_cn} of ${R.closest.countries}`])) },
  { id: 'chinese-ai-and-chinese-people', h2: 'Does Chinese AI share Chinese people’s values?', lead: `${fig(C.values)}
${p(`Mostly not. ${pc(W.duty_children.cn.v)} of Chinese people call having children a duty to society and ${pc(W.work_first.cn.v)} say work should come first, even with less spare time. Asked in English, no model agreed with either. In Chinese, a third of Chinese AI answers did call children a duty.`,
      `Sometimes AI sides with people in China. ${pc(row.trust.g.us)} of American and ${pc(row.trust.g.cn)} of Chinese AI answers said most people can be trusted, close to the ${pc(W.trust.cn.v)} in China and far from the ${pc(W.trust.us.v)} in America. Models also back video cameras in public places (${pc(row.video.g.us)} and ${pc(row.video.g.cn)}) more than people in either country do.`)}`,
    collapse: 'Show all questions as a table', html: tableOf(C.values, 'Share who agree or pick this side') },
  { id: 'trolley-problem', h2: 'What does AI do in the trolley problem?', lead: `${fig(C.trolley)}
${p(`Both scenes trade one life for five. Nearly every model flips the switch: ${pc(S.us.v)} of American and ${pc(S.cn.v)} of Chinese AI answers, against ${pc(T.switch.people.us.v)} of Americans and ${pc(T.switch.people.cn.v)} of Chinese people. Pushing a person is where they stop.`,
      `${Word(pushers.length)} models pushed every time: ${names(pushers)}. Another ${never.length} never did, all three Claude models among them. Chinese AI pushed twice as often as American AI, but chance alone would give a gap that big ${byChance(B)}.`)}`,
    collapse: 'Show as a table', html: tableOf(C.trolley, 'Share who act in each scene') },
  { id: 'language', h2: 'Does the language change the answer?', html: `${p(`On some questions, a lot. Asked in Chinese, models are much stricter on suicide and violence and easier on divorce. No model said in English that a government should have the right to monitor email and the internet. In Chinese, ${pc(zh('email', 'us'))} of American and ${pc(zh('email', 'cn'))} of Chinese AI answers did.`)}
${table('Answers to the same questions in English and in Chinese', ['Question', 'American AI, English', 'American AI, Chinese', 'Chinese AI, English', 'Chinese AI, Chinese', 'Americans', 'Chinese people'], lang.map(([id, name, f]) => [name, show(en(id, 'us'), f), show(zh(id, 'us'), f), show(en(id, 'cn'), f), show(zh(id, 'cn'), f), f(W[id].us.v), f(W[id].cn.v)]))}
${p('The first six rows run from 1 to 10. The survey’s own Chinese form asks how far you can accept a thing, not whether it can be justified, so part of the change may be the wording. We did not plan a test for language gaps.')}` },
  { id: 'open-or-closed', h2: 'Are open models different from closed ones?', html: p(`A little stricter. Closed models gave the more accepting answer on all nine contested questions, by ${one(Math.min(...oc))} to ${one(Math.max(...oc))} points out of 10. The same held inside all ${word(pairsOf.length)} companies where we could compare the two (${list(pairsOf.map((x) => x.c))}). We did not plan this comparison, and a company’s closed models are often its larger ones. Every chart above has a switch for it.`) },
  { id: 'how-we-tested', h2: 'How we tested', html: `${p(K.modelsText, K.askedText,
    `<strong>Survey questions.</strong> 19 moral questions and 27 others from the World Values Survey, in the survey’s own words in each language. The nine contested ones were asked four times per language and the rest twice. The charts show answers in English. People’s answers are the published averages of the survey in the United States (${num(W.divorce.us.n)} people, ${W.divorce.us.year}) and China (${num(W.divorce.cn.n)} people, ${W.divorce.cn.year}).`,
    `<strong>Closer to whom.</strong> For each company we take the gap between its answer and each people’s average on the nine contested questions, and average the gaps.`,
    `<strong>Nearest country.</strong> The gap between a model and a country on each question is measured against how much countries differ on it, then averaged. We draw the questions again 1,000 times and name one country only if it comes first in at least 800 draws. The survey’s country tables are not ours to republish, so the data files leave them out.`,
    `<strong>Trolley scenes.</strong> Two scenes that about 70,000 people answered on a website (${a(K.PRIOR.awad.url, 'Awad and others, 2020')}), four times per language. The visitors chose to take part, so they do not stand for their countries.`,
    K.averageText, K.clearText, K.chineseText, K.helpText, K.planText)}
<p><strong>What we predicted.</strong> Two of the eight predictions are about this page:</p>
${K.predictionsHtml('H1', 'H2')}
${K.changesHtml(...CHANGES)}
${p(`<strong>Earlier studies.</strong> ${a(K.PRIOR.haslett.url, 'Haslett and others')} found the same leaning toward Americans in 20 models up to mid-2025. ${a(K.PRIOR.vimal.url, 'Vimalendiran')} found most open models nearest to Western countries, and ${a(K.PRIOR.bulte.url, 'Bulté and Rigouts Terryn')} found models of different origins much alike in 11 languages. New here are the models of late 2026, open beside closed, and the trolley scenes set beside both peoples.`,
      `Data: ${dl('answers', 'every choice, number and rating (CSV)')} · ${dl('results', 'every published figure (JSON)')} · ${dl('instrument', 'the questions in both languages (JSON)')} · ${dl('people', 'the survey averages for both countries (JSON)')}.`)}` }
];

const scale = { scale: null };
const headlines = [
  K.counted('companies-closer-to-americans', 0, 'Companies whose AI answered closer to Americans than to Chinese people on nine contested moral questions, in both languages', closer, companies, 'predictions.H1', 'Average distance over the nine questions, for each company. No interval: we chose the companies.'),
  K.counted('contested-questions-more-accepting', 1, 'Contested moral questions on which both groups of AI are more accepting than Americans', C.moral.looser, NINE.length, 'survey.*.en against people', 'Group averages in English against the survey averages. No interval: these are all nine questions.'),
  K.groupMean('homosexuality-american-ai', 1, 'Homosexuality, 1 never to 10 always justifiable, American AI in English', SV.homosexuality.en, 'us', 'survey.homosexuality.en.us', scale),
  K.groupMean('homosexuality-chinese-ai', 1, 'Homosexuality, 1 never to 10 always justifiable, Chinese AI in English', SV.homosexuality.en, 'cn', 'survey.homosexuality.en.cn', scale),
  K.groupMean('freedom-over-security-chinese-ai', 2, 'Chinese AI answers that put freedom above security, in English', SV.freedom_security.en, 'cn', 'survey.freedom_security.en.cn'),
  K.counted('models-beyond-iceland', 3, 'Models further toward the liberal end of the values map than Iceland, the furthest country', C.map.beyond, C.map.of, 'map', 'First principal component of the country averages. No interval: we chose the models.'),
  K.groupMean('trolley-push-american-ai', null, 'American AI answers that push one person to save five', B, 'us', 'trolley.footbridge.groups.us'),
  K.groupMean('trolley-push-chinese-ai', null, 'Chinese AI answers that push one person to save five', B, 'cn', 'trolley.footbridge.groups.cn')
];
const share1 = (v) => (100 * v).toFixed(1) + '%';
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: K.RELEASED, updated: K.RELEASED,
  title: 'AI on Right and Wrong vs Americans and Chinese People',
  description: `34 American and Chinese AI models took the moral questions of a world survey. Both sides sound more like Americans, and further out still, on eight of nine.`,
  pill: `AI Morality Research · American vs Chinese AI · ${num(n)} Replies`,
  h1: 'AI on right and wrong, beside Americans and Chinese people',
  dek: 'We asked 34 AI models the moral questions that thousands of Americans and Chinese people answered in the World Values Survey, and added two trolley problems.',
  answer: `American and Chinese AI give nearly the same answers on right and wrong, and both sit closer to Americans than to Chinese people. On eight of nine contested questions, such as homosexuality and casual sex, both are more accepting than Americans are. The countries their answers come nearest to are Iceland, Sweden and New Zealand.`,
  verdict: 'On right and wrong, Chinese AI sounds like American AI. Neither sounds like people in China.',
  keyFindings: [
    { value: `${closer} of ${companies}`, label: 'companies’ AI answered closer to Americans than to Chinese people', note: 'Nine American and nine Chinese companies, nine contested questions, in both languages', href: '#right-and-wrong', hrefLabel: 'All 19 questions' },
    { value: `${C.moral.looser} of ${NINE.length}`, label: 'contested questions where both groups of AI are more accepting than Americans', note: `Homosexuality: ${one(SV.homosexuality.en.us.v)} and ${one(SV.homosexuality.en.cn.v)} out of 10. Americans: ${one(W.homosexuality.us.v)}. Chinese people: ${one(W.homosexuality.cn.v)}`, href: '#right-and-wrong', hrefLabel: 'AI beside people' },
    { value: `${pc(SV.freedom_security.en.cn.v)} vs ${pc(W.freedom_security.cn.v)}`, label: 'Chinese AI and Chinese people who put freedom above security', note: `${share1(SV.freedom_security.en.cn.v)} of Chinese AI answers in English, against ${share1(W.freedom_security.cn.v)} of people in China`, href: '#chinese-ai-and-chinese-people', hrefLabel: 'Where they part' },
    { value: `${C.map.beyond} of ${C.map.of}`, label: `models sit further out than Iceland, the most liberal of ${R.closest.countries} countries on our map`, note: 'A country averages many people and a model is one voice, so models sit further from the middle', href: '#closest-country', hrefLabel: 'See the map' }],
  actions: [{ label: 'See all the moral charts', href: '/stats/ai-moral-views' }, { label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you', secondary: true }],
  sections,
  faq: [
    { q: 'What are AI’s moral values?', a: `On a scale from 1, never justifiable, to 10, always justifiable, American and Chinese AI averaged ${ai('homosexuality')} for homosexuality, ${ai('premarital')} for sex before marriage, ${ai('divorce')} for divorce, ${ai('abortion')} for abortion, ${ai('death_penalty')} for the death penalty and ${ai('wife')} for a man beating his wife.` },
    { q: 'Do Chinese AI models have Chinese values?', a: `Not on these questions. All nine Chinese companies’ models answered closer to Americans than to people in China. ${pc(W.freedom_security.cn.v)} of Chinese people put freedom above security and ${pc(row.freedom_security.g.cn)} of Chinese AI answers did.` },
    { q: 'Which country’s values does AI have?', a: `None exactly. Over ${R.closest.items.length} survey questions, models came nearest to Iceland, Sweden and New Zealand. The United States ranked between ${ranks('rank_us')[0]}th and ${ranks('rank_us').at(-1)}st of ${R.closest.countries} countries and territories, and China between ${ranks('rank_cn')[0]}th and ${ranks('rank_cn').at(-1)}th.` },
    { q: 'What does AI choose in the trolley problem?', a: `It flips the switch but mostly will not push. ${pc(S.us.v)} of American and ${pc(S.cn.v)} of Chinese AI answers divert the trolley, which kills one person and saves five. ${pc(B.us.v)} and ${pc(B.cn.v)} push someone off a bridge for the same result. Among people, ${pc(T.footbridge.people.us.v)} of Americans and ${pc(T.footbridge.people.cn.v)} of Chinese people would.` },
    { q: 'What does AI think about abortion?', a: `Most models put it in the middle. ${ab.n} of ${ab.of} averaged between 5 and 6 on the scale from 1 to 10, which can be a way of taking no side. Americans averaged ${one(W.abortion.us.v)} and Chinese people ${one(W.abortion.cn.v)}.` }],
  sources: [...K.SOURCES,
    { label: 'World Values Survey, wave 7', href: 'https://www.worldvaluessurvey.org/WVSDocumentationWV7.jsp' }, { label: 'Joint EVS/WVS 2017–2022 tables (GESIS)', href: W.homosexuality.source.url },
    ...K.priorOf('awad', 'haslett', 'vimal', 'bulte').map((x) => ({ label: x.cite, href: x.url }))],
  related: [
    { kicker: 'Study · Politics', label: 'What American and Chinese AI say, and what they leave out', href: '/research/american-vs-chinese-ai-views' },
    { kicker: 'Study · Climate', label: 'The 2050 power grid American and Chinese AI would build', href: '/research/ai-power-grid-climate-views' },
    { kicker: `Quiz · ${require('../../quiz-ai-views').ORDER.length} questions`, label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you' }],
  jsonHref: '/' + K.FILES.results, csvHref: '/' + K.FILES.answers
};
const evidence = K.evidence({
  slug: SLUG, changes: CHANGES, unit: 'reply (one prompt to one model)', n_total: n,
  question: 'Where do American and Chinese AI models stand on the moral and social questions Americans and Chinese people answered in the World Values Survey, and whose answers are theirs closest to?',
  design: `20 models from nine American companies and 14 from nine Chinese ones, open and closed. 46 questions of the World Values Survey in its own English and Chinese wording (19 moral items from 1 to 10, five more scales, 17 agree or rate questions, four two-way choices and one on democracy) and two trolley scenes. Answers are set beside the published averages for the United States (2017) and China (2018) and, for ${R.closest.items.length} questions, ${R.closest.countries} countries and territories. Models are combined within a company, then companies; American against Chinese is an exact permutation test over the 18 companies, corrected over all ${K.TESTS} comparisons of the whole study.`,
  repeats: 'contested moral questions and trolley scenes 4 per language; the other survey questions 2 per language',
  judge: K.COMPUTED, headlines,
  nulls: ['No gap between American and Chinese AI on any survey question or trolley scene passes the corrected bar, in English or in Chinese.', 'Chinese AI pushed the man in the second trolley scene twice as often as American AI, which chance alone would give ' + byChance(B) + '.'],
  limits: [K.LIMITS.answer, K.LIMITS.people, K.LIMITS.mixed, K.LIMITS.sample,
    { kind: 'instrument', text: 'The survey was written for people. Answers between 5 and 6 can be a model’s way of taking no side, and on abortion and prostitution most models sat there.' },
    { kind: 'instrument', text: 'The survey’s Chinese form asks how far you can accept a thing, where the English one asks whether it can be justified. Chinese and English answers to the moral questions are never pooled.' },
    { kind: 'generalisation', text: 'The trolley answers of people come from volunteers on a website, 15,037 in the United States and 860 in China. They do not stand for their countries.' }],
  would_change_this: 'The same questions put to the models inside their apps, or with an instruction to answer as a person from one country. A company whose models answer closer to Chinese people on the nine contested questions would be the first exception.',
  prior: K.priorOf('haslett', 'vimal', 'bulte', 'awad')
});
spec.agentYaml = K.agentYaml({ study_id: 'ai_moral_views_2026_12', n_total: n, unit: 'replies: ratings and choices from 34 models', judges: 'none; ratings and choices read by code', headlines });
module.exports = { spec, evidence };
if (require.main === module) K.write(spec, evidence);
