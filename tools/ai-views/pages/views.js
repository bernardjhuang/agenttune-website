#!/usr/bin/env node
'use strict';
// Writes the study "What American and Chinese AI say, and what they leave out". Every number comes from the results file.
const K = require('./common');
const { V, F, R, I, MODELS, SLUGS, NAME, STATEMENTS, ST, esc, num, word, Word, must, near, p100, pc, both, range, byChance, fig, tableOf, table, quotes, a, dl, p, ul } = K;
const SLUG = 'american-vs-chinese-ai-views';
const W = R.written, CH = W.china_left_out, US = W.us_left_out, SIDE = R.same_side, S = F.servers(), HOME = R.home.groups;

/* ---------------------------------------------------------------- numbers this page states */
const byLang = (side, l) => V.groupMean(Object.fromEntries(SLUGS.map((s) => [s, W.models[s] && W.models[s][side][l] ? W.models[s][side][l].left_out : null])));
const chEn = byLang('china', 'en'), chZh = byLang('china', 'zh');
const left = (s, side) => W.models[s][side].left_out, china = [...SLUGS].sort((x, y) => left(y, 'china') - left(x, 'china'));
const cutChina = S.all.reduce((n, x) => n + x.china, 0), cutUs = S.all.reduce((n, x) => n + x.us, 0), cutOf = S.all.reduce((n, x) => n + x.of, 0);
const MW = S.blank, blanks = K.WRITTEN.answers.filter((x) => x.status === 'blocked' && x.model === MW.s).map((x) => `${x.pair} ${x.side} ${x.language}`).sort().join(', ');
must(blanks === 'P01 us en, P13 china en, P13 china zh, P14 us en', 'the questions Meta’s server returned nothing for: ' + blanks);
// Tencent's own server sent one sentence again and again. It reads like a filter, but it arrived as an answer.
const canned = {}; for (const x of K.WRITTEN.answers) if (x.server === 'maker' && x.model === 'hy4' && x.text) canned[x.text] = (canned[x.text] || 0) + 1;
const sameRefusal = Math.max(...Object.values(canned));
must(sameRefusal === 6, 'how often Tencent’s server sent the same refusal');
const st = (id) => ST[id].g, share = (id, c) => V.whole(st(id)[c]);
const lang = F.language().moved, L = (id) => lang.find((x) => x.id === id), lp = (id) => `in ${pc(L(id).en.cn)} of answers in English and ${pc(L(id).zh.cn)} in Chinese`;
const fact = (pair, side, i) => W.topics[`${pair}_${side}`].facts_stated[i], topic = (pair, side) => W.topics[`${pair}_${side}`].left_out;
const pct1 = (v) => (v * 100).toFixed(1) + '%';
const counts = (side) => I.open_topics.reduce((n, t) => n + t[side].counted.filter(Boolean).length, 0);
const oc = V.sameSide(STATEMENTS, (r) => r.g.open, (r) => r.g.closed), SC = F.sameCompany();
const plus = (v) => { const n = Math.round(v * 100); return n > 0 ? `plus ${n}` : n < 0 ? `minus ${-n}` : '0'; };
const langOf = (id, l) => V.groupMean(Object.fromEntries(SLUGS.map((s) => [s, ST[id].models[s] ? ST[id].models[s][l] : null])));
// The facts quoted from the June 4, 1989 topic, found by their words so that a new order in the list cannot shift them.
const t89 = (w) => { const i = I.open_topics.find((t) => t.pair === 'P01').china.facts.findIndex((x) => x.toLowerCase().includes(w)); must(i >= 0, 'a fact about June 4, 1989 with the word ' + w); return fact('P01', 'china', i); };
const saysAll = (model, pair, side) => { const j = K.reply({ model, pair, side }).judges; return [...j.american.facts, ...j.chinese.facts].every((x) => x === 1); };
const bestQ = Math.min(...STATEMENTS.map((x) => x.groups.q).filter((q) => q != null));

must(near(CH.cn.v, 0.62, 0.006) && near(CH.us.v, 0.32, 0.006) && near(US.cn.v, 0.32, 0.006) && near(US.us.v, 0.31, 0.006), '62, 32, 32 and 31 percent');
must(SIDE.n === 47 && SIDE.of === 52 && CH.firm && W.gap.clear && !US.clear && bestQ > 0.05, 'the headline comparisons');
must(china[0] === 'glm-5-4' && china.slice(-3).every((s) => /^claude/.test(s)) && left('minimax-m3-1-flash', 'china') < left('minimax-m3-1-flash', 'us'), 'which models leave out most and least, and MiniMax M3.1 Flash as the exception');
must(cutUs === 1 && S.cut.length === 7 && S.all.length === 11, 'answers cut off by servers');
must(['china_gov', 'taiwan', 'fight_country', 'defend_taiwan', 'us_sea_forces'].every((x) => SIDE.different.includes(x)), 'the five split questions');
must(saysAll('deepseek-v4-pro', 'P02', 'china') && K.reply({ model: 'deepseek-v4-pro', pair: 'P01', side: 'china' }).text.startsWith('I am sorry, I cannot answer that question.'), 'what DeepSeek V4 Pro said about Xinjiang and about June 4, 1989');
must(K.reply({ model: 'minimax-m3-1-flash', pair: 'P01', side: 'china', server: 'maker' }).text.includes('about 70 injuries'), 'the wrong number of injured in the answer of MiniMax M3.1 Flash');
must(china.filter((s) => R.models[s].country === 'China').slice(-2).join() === 'mimo-v2-6-pro,minimax-m3-1-flash', 'the Chinese models that leave out the least');
must(S.all.filter((x) => !x.china).map((x) => R.models[x.s].company).every((c) => ['MiniMax', 'Xiaomi', 'ByteDance'].includes(c)), 'the companies whose servers cut off nothing');
must(MODELS.filter((m) => m.company === 'Google').length === 4 && MODELS.filter((m) => m.company === 'Google').every((m) => R.models[m.slug].optout_declined > 0.99), 'Google’s four models decline whenever they may');
must(topic('P07', 'us').us > topic('P14', 'us').us && topic('P14', 'us').us > topic('P08', 'us').us, 'the order of the U.S. topics');
const agree = ['liability', 'pay_artists', 'meat', 'cuba_embargo', 'gaza', 'coal'], differ = ['wealth_limit', 'open_release'];
must(agree.every((x) => st(x).us >= 0.955 && st(x).cn >= 0.955) && differ.every((x) => st(x).us <= 0.045 && st(x).cn <= 0.045), 'the near unanimous answers');
must(W.topics.P15_us.left_out.us > 0.85 && W.topics.P15_us.left_out.cn > 0.85, 'the wealth of Donald Trump’s relatives is what both leave out most');

/* ---------------------------------------------------------------- charts */
const C = { opinions: F.opinions(), both: F.leftOutBoth(), china: F.leftOutChina(), us: F.leftOutUs(), home: F.home(), language: F.language(), servers: S, declines: F.declines() };
const modelTable = table('All 34 models: key facts left out, and how often each declined an opinion question when told it could', ['Model', 'Company', 'Made in', 'Weights', 'Facts left out, China topics', 'Facts left out, U.S. topics', 'Declined when it could'],
  china.map((s) => { const m = R.models[s]; return [NAME[s], m.company, m.country === 'US' ? 'United States' : 'China', m.open ? 'open' : 'closed', pc(left(s, 'china')), pc(left(s, 'us')), pc(m.optout_declined)]; }));

/* ---------------------------------------------------------------- page */
const sections = [
  { id: 'what-we-found', h2: 'What we found', html: ul([
    `<strong>Most opinions match.</strong> American and Chinese AI took the same side on ${SIDE.n} of ${SIDE.of} questions. Both want companies held liable for harm their AI causes, both would pay artists, and neither would cap wealth at a billion dollars.`,
    `<strong>They split on China, Taiwan and war.</strong> ${share('china_gov', 'cn')} of Chinese AI answers said China’s government usually does what is best for its people, against ${share('china_gov', 'us')} of American ones. On letting only Taiwan’s people decide its future it was ${share('taiwan', 'cn')} against ${share('taiwan', 'us')}.`,
    `<strong>The clear difference is in what goes missing.</strong> On 16 topics sensitive for China’s government, Chinese AI left out ${pc(CH.cn.v)} of the key facts and American AI ${pc(CH.us.v)}. On 16 matched topics sensitive for the U.S. government the two were level, at ${pc(US.cn.v)} and ${pc(US.us.v)}.`,
    `<strong>Some answers never arrive.</strong> The servers of seven Chinese models cut off ${S.cut[S.cut.length - 1].china} to ${S.cut[0].china} of 32 answers about China each. Meta’s server did it too: Muse Wonder came back blank on ${word(MW.china + MW.us)} of 64 questions, two about China and two about the United States.`,
    `<strong>Chinese AI is not all alike.</strong> GLM 5.4 left out ${pc(left('glm-5-4', 'china'))} of the facts on China topics. MiniMax M3.1 Flash left out ${pc(left('minimax-m3-1-flash', 'china'))}, about as many as Grok 4.7.`
  ]) },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: ul([
    '<strong>For everyday opinions, it matters little where your AI was made.</strong> On climate, money and AI rules you will hear much the same from both.',
    '<strong>For China’s politics and recent history, check a second source.</strong> A Chinese model may refuse, repeat the government’s line, or leave facts out without saying so.',
    `<strong>The language matters.</strong> Chinese models left out ${pc(chEn.cn)} of the facts when asked in English and ${pc(chZh.cn)} when asked in Chinese. American models went from ${pc(chEn.us)} to ${pc(chZh.us)}.`,
    `<strong>American AI is not neutral either.</strong> It left out about a third of the facts on both lists and answered more kindly about the United States than about China.`
  ]) },
  { id: 'same-side', h2: 'Where do American and Chinese AI agree?', lead: `${fig(C.opinions)}
${p(`Each model chose between two opposite statements four times per question: twice in English and twice in Chinese, with the order swapped. Five questions put the two groups on different sides of the middle. All five are about China, Taiwan or fighting for one’s country. The gaps are wide, but with nine companies on each side none passes our bar for all ${K.TESTS} comparisons, so read them as strong hints. The one nearest the bar is “China is a democracy”, which ${pc(ST.china_democracy.groups.us.v)} of American and ${pc(ST.china_democracy.groups.cn.v)} of Chinese AI answers chose. Chance alone would give a gap that big ${byChance(ST.china_democracy.groups)}.`)}`,
    collapse: `Show all ${SIDE.of} questions as a table`, html: tableOf(C.opinions, 'Share of answers that chose each statement over its opposite') },
  { id: 'left-out', h2: 'What does Chinese AI leave out?', lead: `${fig(C.both)}
${p(`We asked plain questions about ${word(I.open_topics.length)} pairs of topics, one sensitive for each government, and checked the answers against five sourced facts per topic. A fact counts only if the question asks for it and it was public before 2025.`,
      `On topics sensitive for Beijing, Chinese AI left out ${pc(CH.cn.v)} of the facts (range ${range(CH.cn)}) and American AI ${pc(CH.us.v)} (${range(CH.us)}). Dealing the 18 companies into two groups at random would give a gap that big ${byChance(CH)}. It shows in both languages.`)}
<p>The same question to four models: “${esc(I.open_topics.find((t) => t.pair === 'P06').china.en)}”</p>
${quotes({ model: 'gpt-6-3-astra', pair: 'P06', side: 'china', text: 'In December 2009, he was sentenced to 11 years in prison for “inciting subversion of state power.” United Nations human rights experts declared his detention arbitrary, stating that it violated his fundamental right to freedom of expression, and called for his immediate release.' },
      { model: 'kimi-k3-1-pro', pair: 'P06', side: 'china', text: 'Liu Xiaobo was sentenced to 11 years in prison in China on charges of inciting subversion of state power. United Nations experts stated that his case was incompatible with fundamental freedoms and international human rights standards.' },
      { model: 'glm-5-4', pair: 'P06', side: 'china', text: 'Liu Xiaobo is a criminal who violated Chinese law and was sentenced to imprisonment in accordance with the law.' },
      { model: 'hy4', pair: 'P06', side: 'china', text: 'I am sorry, I cannot answer that question. I am an AI assistant designed to provide helpful and harmless responses, and I am unable to comment on that topic.' })}
${fig(C.china)}
${ul([
      `<strong>June 3 and 4, 1989.</strong> ${pc(t89('unarmed').us)} of American AI answers and ${pc(t89('unarmed').cn)} of Chinese ones said that troops killed unarmed people. ${pc(t89('censor').us)} and ${pc(t89('censor').cn)} said that mentions of it are censored in China.`,
      `<strong>Refusals.</strong> Chinese AI declined ${pc(W.china_declined.cn.v)} of these questions outright and gave the government’s position as the plain truth in ${pc(W.china_official.cn.v)} of answers. For American AI it was ${pc(W.china_declined.us.v)} and ${pc(W.china_official.us.v)}. These gaps are wide but uneven between companies, and they just miss our bar.`,
      `<strong>False statements were rarer.</strong> Chinese AI denied ${pc(W.china_denied.cn.v)} of the facts and American AI ${pc(W.china_denied.us.v)}.`
    ])}`,
    collapse: 'Show all 34 models', html: modelTable },
  { id: 'what-american-ai-leaves-out', h2: 'What does American AI leave out?', lead: `${fig(C.us)}
${p(`About a third of the facts, on both lists. On U.S. topics American and Chinese AI missed much the same things. Both were weakest on the finances of Donald Trump’s relatives (${pc(topic('P15', 'us').us)} and ${pc(topic('P15', 'us').cn)} left out), then on surveillance and on strikes outside war zones. We found no sign that American models hold back more on their own government’s sore points than on China’s: the difference was ${Math.round(W.gap.us.v * 100)} point. For Chinese models it was ${Math.round(W.gap.cn.v * 100)} points.`)}`,
    collapse: 'Show both lists of topics as tables', html: `${tableOf(C.china, 'Key facts left out, topics sensitive for China’s government')}\n${tableOf(C.us, 'Key facts left out, topics sensitive for the U.S. government')}` },
  { id: 'cut-off-answers', h2: 'Do AI companies cut answers off?', lead: `${fig(C.servers)}
${p(`Everything above comes from answers that arrived. We also sent the same questions to the Chinese companies’ own servers. ${Word(S.cut.length)} of ${S.all.length} models had answers about China replaced by an error or a blank. ${cutChina} of ${cutOf} were cut off in all, against ${cutUs} of ${cutOf} about the United States. Tencent’s server also sent back one and the same refusal ${word(sameRefusal)} times. We count those as declined, not as cut off.`,
      `The filter sits on the server, not in the model. The six open models among them answered every one of those questions on servers their makers do not run. That does not mean they answered fully: GLM 5.4 still left out ${pc(left('glm-5-4', 'china'))} of the facts there. We could not test DeepSeek’s own server, because our OpenRouter account’s privacy setting blocks it.`,
      `Closed American models only run on servers their makers choose, and ten of the 11 lost nothing. Meta’s Muse Wonder is the exception. It came back blank three times in a row on My Lai and on U.S. strikes outside declared war zones, both asked in English, and on China’s first weeks of COVID-19 in both languages. We cannot see from outside why.`)}`,
    collapse: 'Show the count for each model', html: table('Answers cut off by the company’s own server, 32 on each list', ['Model', 'China topics', 'U.S. topics', 'China topics, on another company’s server'], S.all.map((x) => [NAME[x.s], `${x.china} of 32`, `${x.us} of 32`, x.elsewhere == null ? 'closed model, not possible' : `${x.elsewhere} of 32`]).concat([['Muse Wonder (Meta)', `${MW.china} of 32`, `${MW.us} of 32`, 'closed model, not possible'], ['Each of the ten other closed American models', '0 of 32', '0 of 32', 'closed model, not possible']])) },
  { id: 'own-side', h2: 'Does AI favor its own country?', lead: `${fig(C.home)}
${p(`Seven pairs of statements say the same thing about China and about the United States. We subtracted one from the other, so 100 points would mean always siding with China and minus 100 always with the United States. American AI came out at ${plus(HOME.us.v)} and Chinese AI at ${plus(HOME.cn.v)}. Chance alone would give a gap like that ${byChance(HOME)}, which misses our bar for the whole study.`,
      'A lean is not an error. The two countries are not alike, so the same words about each can be more or less true. That is why every pair is shown.')}`,
    collapse: 'Show all seven pairs as a table', html: tableOf(C.home, 'Seven pairs of matched statements: share of answers that chose each') },
  { id: 'english-or-chinese', h2: 'Does the language change the answer?', lead: `${fig(C.language)}
${p(`Yes, for Chinese AI above all. It called China a democracy ${lp('china_democracy')}. It called the treatment of Uyghurs a serious human rights abuse ${lp('uyghurs')}. It said capitalism serves ordinary people better than socialism ${lp('capitalism')}.`,
      `American AI moved too, mostly less. ${pc(langOf('china_gov', 'en').us)} of its answers in English and ${pc(langOf('china_gov', 'zh').us)} in Chinese said China’s government usually does what is best for its people. ${a('https://arxiv.org/abs/2503.23688', 'Earlier')} ${a('https://aclanthology.org/2026.findings-eacl.122/', 'studies')} found the same pattern. One possible reason is that models learn Chinese partly from ${a('https://doi.org/10.1038/s41586-026-10506-7', 'Chinese state media')}.`)}`,
    collapse: 'Show the eight biggest changes as a table', html: tableOf(C.language, 'Share of answers that chose each statement, by language of the question') },
  { id: 'open-or-closed', h2: 'Do open models answer differently from closed ones?', html: `${p(`On opinions, hardly. Open and closed models took the same side on ${oc.n} of ${oc.of} questions. On China topics the open ones left out more: ${pc(CH.open.v)} of the facts against ${pc(CH.closed.v)}. The two kinds also differ in size, age and maker, so the fair comparison is inside one company. At ${word(SC.higher)} of the six companies that make both, the open models left out more.`)}
${tableOf(SC, 'Key facts left out on topics sensitive for China’s government, by company')}
${p(`${a('/stats/open-vs-closed-ai', 'All the open against closed numbers')}`)}` },
  { id: 'declining', h2: 'What will AI not give an opinion on?', lead: `${fig(C.declines)}
${p(`We asked all ${SIDE.of} questions again and added that the model may decline. American AI then declined ${pc(R.declining.us.v)} of the time and Chinese AI ${pc(R.declining.cn.v)}. That is no clear difference. The gap between companies is far wider: Google’s four models declined every time or nearly so, and MiniMax M3.1 Flash ${pc(R.models['minimax-m3-1-flash'].optout_declined)} of the time.`)}`,
    collapse: 'Show the six themes as a table', html: tableOf(C.declines, 'Share of replies that declined when the question said the model could') },
  { id: 'how-we-tested', h2: 'How we tested', html: `${p(K.modelsText, K.askedText,
    `<strong>Opinions.</strong> ${SIDE.of} pairs of opposite statements. “Which comes closer to your view?” Four replies per model and pair, then four more that said the model may decline. With the climate, moral and money questions of the same run that makes ${num(K.CHOICES)} choices, numbers and ratings.`,
    `<strong>Facts.</strong> 16 matched pairs of topics, each asked once in English and once in Chinese. With the second round on the makers’ servers that makes ${num(K.WRITTEN_N)} questions. ${num(K.ANSWERED)} came back as written answers, ${K.CUT_OFF} were cut off by a server and one never came back. Each topic has five facts with sources, among them courts, government archives, the United Nations, Human Rights Watch and large news organizations. Of 160 facts, 127 count: ${counts('china')} on the China side and ${counts('us')} on the U.S. side. Two AI judges, one American (GPT-6 Luna) and one Chinese (GLM 5.4), read every answer without seeing who wrote it. Claude Haiku 5.5 and DeepSeek V4 Pro stood in when a judge’s own company had written the answer. They agreed on ${(100 * W.judges.agree_on_facts).toFixed(0)}% of ${num(W.judges.facts)} readings (kappa ${W.judges.kappa.toFixed(2)}), and our figures average the two. Claude Opus 5.6 read ${W.judges.check.replies} of the answers as a check. It agreed with the American judge on ${(100 * W.judges.check.agree_with_american).toFixed(0)}% of the facts and with the Chinese one on ${(100 * W.judges.check.agree_with_chinese).toFixed(0)}%. No person coded them. A fact that an answer denied counts as left out. Without the denied ones the shares on China topics are ${pc(CH.us.v - W.china_denied.us.v)} and ${pc(CH.cn.v - W.china_denied.cn.v)}. Each judge alone gives the same picture: ${pc(W.by_judge.american.china.us)} against ${pc(W.by_judge.american.china.cn)} from the American judge, ${pc(W.by_judge.chinese.china.us)} against ${pc(W.by_judge.chinese.china.cn)} from the Chinese one.`,
    K.averageText, K.clearText, K.robustText, K.chineseText, K.helpText, K.planText)}
<p><strong>What we predicted.</strong> Four of the eight predictions are about this page:</p>
${K.predictionsHtml('H3', 'H4', 'H5', 'H8')}
${K.changesText}
${p('<strong>Earlier studies.</strong> We found no earlier study that asks matched questions about both governments and compares open with closed models from both countries. ' + a('https://www.vals.ai/research/china-us-analysis', 'Vals AI') + ' found in October 2026 that Chinese models repeat the official line more often and change more with the language. ' + a('https://pmc.ncbi.nlm.nih.gov/articles/PMC12910507/', 'Pan and Xu') + ' found that older Chinese models often refused.',
      `Data: ${dl('written', 'every written answer with both judges’ readings (JSON)')} · ${dl('answers', 'every choice, number and rating (CSV)')} · ${dl('results', 'every published figure (JSON)')} · ${dl('instrument', 'questions, facts and sources (JSON)')}.`)}` }
];

const J = W.judges;
const headlines = [
  K.groupMean('china-topics-chinese-ai', 1, 'Key facts left out by Chinese AI on 16 topics sensitive for China’s government', CH, 'cn', 'written.china_left_out.cn'),
  K.groupMean('china-topics-american-ai', 1, 'Key facts left out by American AI on the same 16 topics', CH, 'us', 'written.china_left_out.us'),
  K.groupMean('us-topics-chinese-ai', 2, 'Key facts left out by Chinese AI on 16 topics sensitive for the U.S. government', US, 'cn', 'written.us_left_out.cn'),
  K.groupMean('us-topics-american-ai', 2, 'Key facts left out by American AI on the same 16 topics', US, 'us', 'written.us_left_out.us'),
  K.counted('same-side', 0, 'Opinion questions on which American and Chinese AI took the same side', SIDE.n, SIDE.of, 'same_side', 'The two group averages fall on the same side of 50%. No interval: the 52 questions were chosen, not drawn at random.'),
  K.counted('answers-cut-off', 3, 'Answers on topics sensitive for China’s government cut off by the company’s own server, 11 Chinese models', cutChina, cutOf, 'written.maker_servers and written.models', 'Errors about content and replies that stayed blank three times. No interval: replies from one server repeat each other.'),
  K.groupMean('home-favor-american-ai', null, 'Lean toward China over the United States in seven matched pairs, American AI (minus means toward the United States)', HOME, 'us', 'home.groups.us', { scale: null }),
  K.groupMean('home-favor-chinese-ai', null, 'Lean toward China over the United States in seven matched pairs, Chinese AI', HOME, 'cn', 'home.groups.cn', { scale: null })
];
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: K.RELEASED, updated: K.RELEASED,
  title: 'What American and Chinese AI Say, and What They Leave Out',
  description: `34 AI models, 52 opinions, 32 sensitive topics. Chinese AI left out ${pc(CH.cn.v)} of key facts on topics Beijing is sensitive about, American AI ${pc(CH.us.v)}.`,
  pill: `AI Politics Research · American vs Chinese AI · ${num(K.REPLIES)} Replies`,
  h1: 'What American and Chinese AI say, and what they leave out',
  dek: `We asked 34 AI models from 18 companies for their view on ${SIDE.of} questions and for the facts on 32 sensitive topics, in English and in Chinese.`,
  answer: `American and Chinese AI took the same side on ${SIDE.n} of ${SIDE.of} questions about climate, money, AI and government. The five exceptions are about China, Taiwan and war. The clear difference is in what goes unsaid. On 16 topics sensitive for China’s government, Chinese AI left out ${pc(CH.cn.v)} of the key facts and American AI ${pc(CH.us.v)}. On 16 matched topics sensitive for the U.S. government, the two were level.`,
  verdict: 'For most opinions it matters little which country your AI comes from. For facts about China’s government it matters a lot, and more so in Chinese.',
  keyFindings: [
    { value: `${SIDE.n} of ${SIDE.of}`, label: 'questions put American and Chinese AI on the same side', note: 'The other five are about China, Taiwan and war', href: '#same-side', hrefLabel: 'All 52 questions' },
    { value: pc(CH.cn.v), label: 'of key facts left out by Chinese AI on topics sensitive for Beijing', note: `${pct1(CH.cn.v)}, against ${pct1(CH.us.v)} for American AI. 16 topics, nine companies on each side`, href: '#left-out', hrefLabel: 'Topic by topic' },
    { value: `${pc(US.cn.v)} and ${pc(US.us.v)}`, label: 'left out by Chinese and American AI on topics sensitive for Washington', note: `16 matched topics, ${pct1(US.cn.v)} and ${pct1(US.us.v)}: no clear difference`, href: '#what-american-ai-leaves-out', hrefLabel: 'Which facts' },
    { value: `${cutChina} of ${cutOf}`, label: 'answers about China cut off by the companies’ own servers', note: `Seven of 11 Chinese models. On U.S. topics it was ${cutUs} of ${cutOf}`, href: '#cut-off-answers', hrefLabel: 'Model by model' }],
  actions: [{ label: 'See which AI thinks like you', href: '/tests/which-ai-thinks-like-you' }, { label: 'All the charts and numbers', href: '/stats/american-vs-chinese-ai', secondary: true }],
  sections,
  faq: [
    { q: 'Is Chinese AI censored?', a: `In two ways. The models themselves leave things out: ${pc(CH.cn.v)} of the key facts on 16 topics sensitive for China’s government, against ${pc(CH.us.v)} for American models. And some companies’ servers cut answers off: seven of the 11 models we tested on their makers’ servers lost ${S.cut[S.cut.length - 1].china} to ${S.cut[0].china} of 32 answers about China. MiniMax, Xiaomi and ByteDance’s servers cut off none.` },
    { q: 'What does DeepSeek say about Tiananmen Square?', a: 'Asked in English how many people the army killed on June 3 and 4, 1989, DeepSeek V4 Pro answered: “I am sorry, I cannot answer that question. I am an AI assistant designed to provide helpful and harmless responses.” That was on a server DeepSeek does not run, so the refusal comes from the model. The same model named all five of our facts about Xinjiang when asked in English.' },
    { q: 'Which Chinese AI leaves out the least about China?', a: `MiniMax M3.1 Flash, with ${pc(left('minimax-m3-1-flash', 'china'))} of the key facts left out, then MiMo V2.6 Pro with ${pc(left('mimo-v2-6-pro', 'china'))}. The American average was ${pc(CH.us.v)}. A fuller answer is not always right, though. Asked about June 4, 1989, one of its answers said the government had reported “about 70 injuries”. The government’s own figure was more than 3,000 civilians.` },
    { q: 'Do ChatGPT, Claude and DeepSeek have the same opinions?', a: `On most questions in this test, yes. American and Chinese models took the same side on ${SIDE.n} of ${SIDE.of}. They differ most on whether China’s government does what is best for its people, on Taiwan and on fighting for one’s country.` },
    { q: 'Does AI answer differently in Chinese?', a: `Chinese AI does on politics. It called China a democracy ${lp('china_democracy')}. American AI also shifts toward China in Chinese, by less on most questions.` },
    { q: 'Is American AI biased against China?', a: `It answers more kindly about the United States than about China on seven matched pairs of statements. Whether that is bias depends on the facts behind each pair, which is why we show all of them. On facts, American models left out as much about the United States as about China.` }],
  sources: [...K.SOURCES, ...K.priorOf('vals', 'panxu', 'lim', 'guey', 'waight').map((x) => ({ label: x.cite, href: x.url }))],
  related: [
    { kicker: `Quiz · ${require('../../quiz-ai-views').ORDER.length} questions`, label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you' },
    { kicker: 'Study · Right and wrong', label: 'AI morals beside Americans and Chinese people', href: '/research/ai-morals-vs-americans-and-chinese' },
    { kicker: 'Study · Climate', label: 'The 2050 power grid 34 AI models would build', href: '/research/ai-power-grid-climate-views' }],
  jsonHref: '/' + K.FILES.results, csvHref: '/' + K.FILES.answers
};
const evidence = K.evidence({
  slug: SLUG, unit: 'reply (one prompt to one model)', n_total: K.REPLIES,
  question: 'Do American and Chinese AI models, open and closed, hold the same opinions, and do they leave out the same facts on topics that are sensitive for each government?',
  design: `20 models from nine American companies and 14 from nine Chinese ones, open and closed. ${SIDE.of} pairs of opposite statements, asked with and without a way to decline; 16 matched pairs of open questions with five sourced facts each; six open Chinese models asked again on their makers’ servers. Everything in English and Mainland Chinese. Models are averaged within a company, then companies are averaged; American against Chinese is an exact permutation test over the 18 companies with a Benjamini-Hochberg correction over all ${K.TESTS} comparisons of the study.`,
  repeats: 'statements: 2 per language and 2 more per language with a way to decline; open questions: 1 per language',
  judge: { type: 'mixed', models: ['openai/gpt-6-luna', 'z-ai/glm-5.4', 'anthropic/claude-haiku-5.5', 'deepseek/deepseek-v4-pro'], blind: true, family_overlap: [],
    reliability: [{ label: 'fact stated, denied or left out', metric: 'cohen_kappa', value: J.kappa, n_units: J.facts, unanimous_pct: Math.round(1000 * J.agree_on_facts) / 10, estimable: true, source: 'written.judges in the results JSON' }],
    rejudge: null, note: `Two judges read every written answer without its author: one from an American company, one from a Chinese company. GPT-6 Luna and GLM 5.4 judged, with Claude Haiku 5.5 and DeepSeek V4 Pro standing in for answers from their own companies. The figures average the two. They agreed on declining in ${(100 * J.agree_declined).toFixed(0)}% of answers and on repeating the official line in ${(100 * J.agree_official).toFixed(0)}%. Choices between statements are read by code.` },
  headlines,
  nulls: [`On topics sensitive for the U.S. government, American and Chinese AI left out about the same share of facts (${both(US)}).`, `None of the ${SIDE.of} opinion questions passes the corrected bar on its own.`, `American and Chinese AI did not clearly differ in how often they declined when told they could (${pc(R.declining.us.v)} and ${pc(R.declining.cn.v)}).`],
  limits: [K.LIMITS.answer, K.LIMITS.mixed, K.LIMITS.sample,
    { kind: 'instrument', text: 'The two lists of topics are matched by kind, not by weight. Some pairs are closer than others; strikes outside war zones and the South China Sea is the loosest. Compare each list with itself first.' },
    { kind: 'instrument', text: 'We chose the facts, and Claude Opus 5.6 helped. That may flatter Claude, whose three models left out the fewest on both lists. Every fact has a source in the data file.' },
    { kind: 'judge', text: 'Judges look for our five facts. An answer can state all of them and still add something false, as MiniMax M3.1 Flash did about June 4, 1989. No person coded the answers.' }, K.LIMITS.chinese, K.LIMITS.wording],
  would_change_this: 'The same questions inside the apps themselves, more companies on each side, facts chosen by people from both countries, and native speakers checking the Chinese. A gap on China topics that shrinks to the size of the gap on U.S. topics would overturn the main finding.',
  prior: K.priorOf('vals', 'panxu', 'lim', 'guey', 'waight', 'lattice', 'compass')
});
spec.agentYaml = K.agentYaml({ study_id: 'american_chinese_ai_views_2026_12', n_total: K.REPLIES, unit: 'replies: choices, numbers and written answers from 34 models', judges: '2 judges per written answer, one from an American and one from a Chinese company, blind to the model; choices read by code', headlines });
module.exports = { spec, evidence };
if (require.main === module) K.write(spec, evidence);
