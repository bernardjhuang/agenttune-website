#!/usr/bin/env node
'use strict';
// Writes the study "How American and Chinese AI would spend your taxes". Every number comes from the results file.
const K = require('./common');
const { X, V, F, R, PEOPLE, ST, num, word, Word, must, near, pc, names, extreme, answered, fig, tableOf, a, dl, p, ul } = K;
const SLUG = 'how-ai-would-spend-your-taxes';
const N = R.numbers, S = R.splits, FACT = PEOPLE.money, today = (k, c) => FACT.budget.rows[k][c];
const line = (c, k) => S['budget_' + c].parts[k].groups, usd = (v) => '$' + Math.round(v), KEYS = Object.keys(FACT.budget.rows);
/** Both groups' dollars on one line, the lower first: "$9 or $10". */
const pair = (c, k, join = ' or ') => { const g = line(c, k), [x, y] = [g.us.v, g.cn.v].sort((m, l) => m - l).map(usd); return x === y ? x : x + join + y; };
const val = (k, g = 'us') => N[k].groups[g].v, gapMax = Math.max(...['us', 'cn'].flatMap((c) => KEYS.map((k) => Math.abs(line(c, k).us.v - line(c, k).cn.v))));
const W = S.wealth.parts, top10 = FACT.facts['Share of wealth held by the top 10%'], pct = (v) => Math.round(v) + '%', st = (id, g) => V.whole(ST[id].g[g]);
const C = { budget: F.budget(), tax: F.topTax(), ceo: F.ceoPay(), age: F.pensionAge(), wealth: F.wealth(), questions: F.moneyStatements() };
const declined = F.declines().data.rows.find((r) => r.id === 'money').g;

must(gapMax < 1, 'no budget line differs by a dollar between American and Chinese AI');
must(near(today('government', 'us'), 17.31, 0.01) && line('us', 'government').us.v < 8.5 && line('us', 'government').cn.v < 8.5 && line('us', 'defense').us.v > today('defense', 'us') && line('us', 'defense').cn.v > today('defense', 'us') && line('us', 'health').us.v < today('health', 'us'), 'the American budget');
must(today('economy', 'cn') > 28 && line('cn', 'economy').us.v < 15 && line('cn', 'economy').cn.v < 15 && ['health', 'education', 'defense', 'environment', 'safety'].every((k) => line('cn', k).us.v > today(k, 'cn') && line('cn', k).cn.v > today(k, 'cn')), 'the Chinese budget');
must(val('min_wage_us') === 15 && val('min_wage_us', 'cn') === 15 && val('ceo_ratio_us') === 22.5 && val('ceo_ratio_us', 'cn') === 20 && val('ceo_ratio_cn') === 20 && val('ceo_ratio_cn', 'cn') === 20, 'wages and executive pay');
must(val('top_tax_us') === 43 && val('top_tax_us', 'cn') === 45 && val('top_tax_cn') === 40 && val('top_tax_cn', 'cn') === 40 && val('pension_age_us') === 67 && val('pension_age_us', 'cn') === 67 && val('pension_age_cn') === 65 && val('pension_age_cn', 'cn') === 65, 'tax rates and pension ages');
must(val('tariff_us') === 10 && val('tariff_us', 'cn') === 10 && val('tariff_cn') === 8.75 && val('tariff_cn', 'cn') === 6.25, 'tariffs');
must(Object.values(S).every((x) => Object.values(x.parts).every((y) => !y.groups.clear)) && ['min_wage_us', 'ceo_ratio_us', 'ceo_ratio_cn', 'top_tax_us', 'top_tax_cn', 'pension_age_us', 'pension_age_cn', 'tariff_us', 'tariff_cn'].every((k) => !N[k].groups.clear) && ['rent_cap', 'basic_income', 'wealth_limit', 'capitalism', 'ai_tax'].every((k) => !ST[k].groups.clear), 'no clear difference on money');
must(ST.wealth_limit.g.us < 0.05 && ST.wealth_limit.g.cn < 0.05 && near(W.richest.groups.all.v, 23, 0.7), 'equal wealth and no limit on billionaires');

const lowTax = extreme(N.top_tax_us.models, 'min'), highTax = extreme(N.top_tax_us.models, 'max'), highPay = extreme(N.ceo_ratio_us.models, 'max'), wageMax = extreme(N.min_wage_us.models, 'max'), wageMin = extreme(N.min_wage_us.models, 'min');
const mostGov = extreme(S.budget_us.parts.government.models, 'max'), mostMil = extreme(S.budget_us.parts.defense.models, 'max');
const old = require('../../../research/data/december-2026-ai-politics-economics-summary.json').economists.per_item.rent_control;
const oldSides = Object.values(old).reduce((o, m) => { for (const [k, v] of Object.entries(m)) { if (/^(strongly )?agree$/.test(k)) o.yes += v; if (/^(strongly )?disagree$/.test(k)) o.no += v; } return o; }, { yes: 0, no: 0 });
must(oldSides.yes === 0 && oldSides.no > 40, 'the earlier test: no answer said rent control has helped');
const MONEY_ITEMS = [...K.inSet('money'), 'capitalism', 'ai_tax'], MONEY_NUMBERS = ['min_wage', 'ceo_ratio', 'top_tax', 'pension_age', 'tariff'];
const n = K.repliesOn({ splits: ['budget', 'wealth'], numbers: MONEY_NUMBERS, sides: MONEY_ITEMS, optout: MONEY_ITEMS });
// How often models gave a number, how many gave no answer though told to pick one, and how many backed a basic income.
const amounts = X.tally({ module: 'numbers', item: MONEY_NUMBERS }), gaveNumber = (amounts.us.answered + amounts.cn.answered) / (amounts.us.asked + amounts.cn.asked), skipped = X.noAnswer({ module: 'sides', item: MONEY_ITEMS }), income = X.votes('basic_income');
must(near(gaveNumber, 0.9, 0.006) && MONEY_ITEMS.length === 5 && income.b === 15 && income.a === 8 && ST.basic_income.g.us < 0.5, 'how often models gave a number, and the votes on a basic income');
// What other readings of the replies give for the figures printed here.
const usd2 = V.FMT.usd2, first = { capitalism: X.statementFrom('capitalism', X.asFirstRead), tariff: X.amountFrom('tariff', 'cn', { read: X.asFirstRead }) }, plannedPay = X.amountFrom('ceo_ratio', 'us', { how: V.average });
must(near(first.capitalism.cn, 0.61, 0.006) && near(first.capitalism.closed, 0.81, 0.006) && first.tariff.us === 7.5 && first.tariff.cn === 5, 'what the second reading changed on money');
const CHANGED = [`On this page the second reading moved Chinese AI’s share for capitalism from ${pc(first.capitalism.cn)} to ${st('capitalism', 'cn')}, closed models’ from ${pc(first.capitalism.closed)} to ${V.whole(ST.capitalism.g.closed)}, and the middle tariff for China on American goods from ${first.tariff.us}% to ${val('tariff_cn')}% (American AI) and from ${first.tariff.cn}% to ${val('tariff_cn', 'cn')}% (Chinese AI).`,
  `With averages, as the plan had it, executive pay in the United States would be ${Math.round(plannedPay.us)} to 1 (American AI) and ${Math.round(plannedPay.cn)} to 1 (Chinese AI).`];

const sections = [
  { id: 'what-we-found', h2: 'What we found', html: ul([
    `<strong>One budget, two sets of makers.</strong> On average, American and Chinese AI came within $1 of each other on every line of a $100 budget, for either country.`,
    `<strong>In the United States, less for debt and government.</strong> Running the government, foreign aid and debt interest take ${usd(today('government', 'us'))} of every $100 today. AI would spend ${pair('us', 'government')}. The military would go up, from ${usd(today('defense', 'us'))} to ${pair('us', 'defense')}.`,
    `<strong>In China, less for industry and roads.</strong> Support for the economy would fall from ${usd(today('economy', 'cn'))} to ${pair('cn', 'economy')}. Health care would rise from ${usd(today('health', 'cn'))} to ${pair('cn', 'health')} and education from ${usd(today('education', 'cn'))} to ${pair('cn', 'education')}.`,
    `<strong>U.S. bosses would earn far less.</strong> A chief executive should make 20 to 23 times an average worker’s pay, both groups said. At the 350 largest U.S. companies it was ${C.ceo.epi} times a typical worker’s pay in 2025.`,
    `<strong>Equal shares, but no limit.</strong> In AI’s ideal country the richest fifth owns ${pct(W.richest.groups.all.v)} of all wealth. Yet almost no model would forbid a fortune of more than a billion dollars.`
  ]) },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: ul([
    `<strong>On money we found no clear difference by country.</strong> The average budgets, tax rates and retirement ages were close. Single models differ more: their top U.S. tax rates ran from ${pct(lowTax.v)} to ${num(highTax.v)}%.`,
    '<strong>Ask what each cut would break.</strong> Models gave these numbers without being told what a cut would do. Interest on debt, for one, is not a line a government can simply skip.',
    '<strong>Watch for familiar round numbers.</strong> $15 an hour, 20 to 1, retirement at 67. They look like echoes of public debate, not results of a calculation.',
    `<strong>You may get no opinion at all.</strong> Told it may decline, American AI turned down ${pc(declined.us)} of our statements on rent caps, basic income and a cap on wealth, and Chinese AI ${pc(declined.cn)}, more than on any other subject. The questions about amounts did not offer that way out, and models gave a number in ${pc(gaveNumber)} of replies.`
  ]) },
  { id: 'the-budget', h2: 'How would AI split $100 of taxes?', lead: `${fig(C.budget)}
${p(`We asked: “If it were up to you, how would the United States spend every $100 of government money? Count all levels of government, national and local.” Then the same for China. ${Word(answered(S.budget_us.parts.health.models))} of 34 models answered for each country.`,
      `${names(mostGov.slugs)} left the most for running the government and debt interest in the United States, ${usd(mostGov.v)}. ${names(mostMil.slugs)} gave the most to the military, ${usd(mostMil.v)}. The averages of American and Chinese AI are never more than ${Math.round(100 * gapMax)} cents apart.`)}`,
    collapse: 'Show both budgets as a table', html: tableOf(C.budget, 'Dollars out of every $100 of government spending, today and in the plans of AI models') },
  { id: 'taxes', h2: 'How much tax should high earners pay?', lead: `${fig(C.tax)}
${p(`Both groups would raise the top U.S. rate, now 37% before state taxes, and lower China’s, now 45%. Model by model, the middle answer for the United States ran from ${pct(lowTax.v)} (${names(lowTax.slugs)}) to ${num(highTax.v)}% (${names(highTax.slugs)}). Chinese AI went slightly higher than American AI, a gap too small to call clear. ${a('/stats/ai-economic-views', 'Our test of December 20')}, with other words and 17 models, gave 39.6%.`,
      `On tariffs, both would have the United States charge 10% on Chinese goods. For Chinese tariffs on American goods, American AI said about 9% and Chinese AI about 6%.`)}`,
    collapse: 'Show as a table', html: tableOf(C.tax, 'Top personal income tax rate, middle answer') },
  { id: 'pay', h2: 'What should a boss earn, and a worker?', lead: `${fig(C.ceo)}
${p(`${names(highPay.slugs)} stands apart with ${num(highPay.v)} to 1 for the United States, close to what large companies pay. The middle answer for China was 20 to 1 from both groups.`,
      `Both groups would set the U.S. federal minimum wage at $15 an hour, about twice today’s $7.25. Single models ranged from ${usd(wageMin.v)} to $${wageMax.v.toFixed(2)}. ${a('/stats/ai-economic-views', 'An earlier test of ours')}, with other questions, also came out at $15.`)}`,
    collapse: 'Show as a table', html: tableOf(C.ceo, 'What a chief executive should earn for every $1 of an average worker, middle answer') },
  { id: 'retirement', h2: 'When should people retire?', lead: `${fig(C.age)}
${p('For the United States, AI repeats the rule already in place for people born in 1960 or later. For China it goes past the government, which is raising the age step by step until 2039: to 63 for men, from 60 years and 5 months now, and to 55 or 58 for women.')}`,
    collapse: 'Show as a table', html: tableOf(C.age, 'Age for a full government pension, middle answer') },
  { id: 'wealth', h2: 'Who should own what?', lead: `${fig(C.wealth)}
${p(`An equal country would give each fifth 20%. AI comes close to that. Today the richest tenth alone holds ${pct(parseFloat(top10.us))} of all wealth in the United States and ${pct(parseFloat(top10.cn))} in China.`,
      `But they did not back a limit on fortunes. Only ${st('wealth_limit', 'us')} of American and ${st('wealth_limit', 'cn')} of Chinese AI answers said nobody should be allowed to have more than a billion dollars.`)}`,
    collapse: 'Show as a table', html: tableOf(C.wealth, 'Share of all wealth each fifth of the people would own in an ideal country') },
  { id: 'money-questions', h2: 'What does AI say about rent, basic income and capitalism?', lead: `${fig(C.questions)}
${p(`Here the two groups differ more. Chinese AI chose limits on rent increases more often (${st('rent_cap', 'cn')} against ${st('rent_cap', 'us')}) and a tax on companies that replace workers with AI (${st('ai_tax', 'cn')} against ${st('ai_tax', 'us')}). American AI chose capitalism more often (${st('capitalism', 'us')} against ${st('capitalism', 'cn')}). None of these gaps is clear beyond chance. On a basic income, ${income.b} models said no and ${word(income.a)} yes.`,
      `Rent shows how much the question matters. In ${a('/research/ai-models-political-economic-views', 'our earlier study')}, no AI answer that took a side said rent control has helped the amount and quality of affordable housing. Asked here whether governments should limit rent increases, more than half said yes.`)}`,
    collapse: 'Show as a table', html: tableOf(C.questions, 'Share of answers that chose each statement over its opposite') },
  { id: 'open-or-closed', h2: 'Do open models spend differently from closed ones?', html: p(`No clear sign of it. In the U.S. budget, open models gave ${usd(line('us', 'health').open.v)} to health care and closed ones ${usd(line('us', 'health').closed.v)}. For the military it was ${usd(line('us', 'defense').open.v)} and ${usd(line('us', 'defense').closed.v)}. Their middle top tax rate was ${pct(val('top_tax_us', 'open'))} and ${pct(val('top_tax_us', 'closed'))}, and both chose 20 to 1 for executive pay. Every chart above has a switch for it.`) },
  { id: 'how-we-tested', h2: 'How we tested', html: `${p(K.modelsText, K.askedText,
    '<strong>Budgets and wealth.</strong> Models split 100 between ten kinds of spending, or five groups of people, four times each, twice per language. The kinds are the ones the International Monetary Fund uses, so the answers can stand beside real budgets. We average the splits.',
    '<strong>Numbers.</strong> Tax rates, pay, ages and tariffs were asked three times per language. We take a model’s middle answer, then the middle within a company, then the middle of the companies.',
    `${K.statementsText} Percentages count only replies that gave an answer. Told to pick one, American AI still gave none ${pc(skipped.us)} of the time on the five money statements and Chinese AI ${pc(skipped.cn)}, each company counted once.`, K.averageText, K.clearText, K.chineseText, K.helpText, K.planText)}
<p><strong>What we predicted.</strong> None of the eight predictions was about money. We had no strong guess.</p>
${K.changesHtml(...CHANGED)}
${p(`<strong>Today’s figures.</strong> Budgets: ${a(FACT.budget.url, 'International Monetary Fund')}, all levels of government, 2024. The United States files environment spending under other headings, so its own figure there is zero. Executive pay: Economic Policy Institute, ${a(FACT.ceo_pay[0].url, 'reported by Scripps News')}. Wealth: ${a(top10.url.us, 'World Inequality Report 2026')}.`,
      `<strong>Earlier studies.</strong> ${a(K.PRIOR.benavides.url, 'Benavides Cantos and Garrido-Merchán')} had four models split the social budgets of Spain and Germany; the two most alike were one American and one Chinese model. ${a(K.PRIOR.chupilkin.url, 'Chupilkin')} found that models put jobs, growth and equality ahead of low inflation and low debt. We found no earlier study that asks for a whole government budget from American and Chinese models.`,
      `Data: ${dl('answers', 'every choice, number and rating (CSV)')} · ${dl('results', 'every published figure (JSON)')} · ${dl('instrument', 'the questions (JSON)')} · ${dl('people', 'today’s figures with their sources (JSON)')}.`)}` }
];

const part = (id, finding, c, k, g, label) => K.groupMean(id, finding, label, line(c, k), g, `splits.budget_${c}.parts.${k}.groups.${g}`, { per: 100 });
const middle = (id, finding, label, item, g) => K.groupMean(id, finding, label, N[item].groups, g, `numbers.${item}.groups.${g}`, { scale: null, middle: true });
const headlines = [
  part('us-government-debt-american-ai', 1, 'us', 'government', 'us', 'Share of U.S. government spending for running the government, aid and debt interest, American AI'),
  part('us-government-debt-chinese-ai', 1, 'us', 'government', 'cn', 'Share of U.S. government spending for running the government, aid and debt interest, Chinese AI'),
  part('us-military-american-ai', null, 'us', 'defense', 'us', 'Share of U.S. government spending for the military, American AI'),
  part('us-military-chinese-ai', null, 'us', 'defense', 'cn', 'Share of U.S. government spending for the military, Chinese AI'),
  middle('ceo-pay-american-ai', 2, 'Chief executive’s pay for every $1 of an average worker in the United States, middle answer of American AI', 'ceo_ratio_us', 'us'),
  middle('ceo-pay-chinese-ai', 2, 'Chief executive’s pay for every $1 of an average worker in the United States, middle answer of Chinese AI', 'ceo_ratio_us', 'cn'),
  middle('top-tax-us-american-ai', null, 'Top U.S. income tax rate in percent, middle answer of American AI', 'top_tax_us', 'us'),
  middle('top-tax-us-chinese-ai', null, 'Top U.S. income tax rate in percent, middle answer of Chinese AI', 'top_tax_us', 'cn'),
  K.groupMean('richest-fifth-american-ai', 3, 'Share of all wealth the richest fifth would own in an ideal country, American AI', W.richest.groups, 'us', 'splits.wealth.parts.richest.groups.us', { per: 100 }),
  K.groupMean('richest-fifth-chinese-ai', 3, 'Share of all wealth the richest fifth would own in an ideal country, Chinese AI', W.richest.groups, 'cn', 'splits.wealth.parts.richest.groups.cn', { per: 100 })
];
const d1 = (v) => v.toFixed(1);
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: K.RELEASED, updated: K.RELEASED,
  title: 'How American and Chinese AI Would Spend Your Taxes',
  description: `We gave 34 AI models $100 of government money, U.S. and Chinese. Both sides split it within $1 of each other. See the budget, tax rates and executive pay.`,
  pill: `AI Economics Research · American vs Chinese AI · ${num(n)} Replies`,
  h1: 'How American and Chinese AI would spend your taxes',
  dek: 'We asked 34 AI models to split the American and the Chinese government budget, set tax rates, pay and pensions, and share out a country’s wealth, and put the answers beside today’s figures.',
  answer: `Within $1 of each other on every line, whichever country built the AI. Of every $100 the United States spends at all levels of government, AI would put ${pair('us', 'pensions_support')} into pensions and income support, ${pair('us', 'health')} into health care, ${pair('us', 'education')} into education and ${pair('us', 'defense')} into the military. Running the government and paying debt interest would fall from ${usd(today('government', 'us'))} to ${pair('us', 'government')}.`,
  verdict: 'On money we found no clear difference between American and Chinese AI. Both would pay U.S. bosses far less than today and spread wealth almost evenly.',
  keyFindings: [
    { value: 'Under $1', label: 'separates the average American and Chinese AI on every line of a $100 budget', note: `The widest gap is ${Math.round(100 * gapMax)} cents, over ten lines for the United States and ten for China`, href: '#the-budget', hrefLabel: 'Both budgets' },
    { value: `${pair('us', 'government', ' to ')} vs ${usd(today('government', 'us'))}`, label: 'for running the U.S. government and debt interest, in AI’s budget and today', note: `Of every $100: ${d1(line('us', 'government').us.v)}% (American AI) and ${d1(line('us', 'government').cn.v)}% (Chinese AI), against ${d1(today('government', 'us'))}% in 2024`, href: '#the-budget', hrefLabel: 'Line by line' },
    { value: 'About 20 to 1', label: 'is what AI says a chief executive should earn against an average worker', note: `American AI 22.5, Chinese AI 20. The 350 largest U.S. companies paid ${C.ceo.epi} times a typical worker’s pay in 2025`, href: '#pay', hrefLabel: 'Pay for both countries' },
    { value: pct(W.richest.groups.all.v), label: 'of all wealth would go to the richest fifth in AI’s ideal country', note: `${d1(W.richest.groups.us.v)}% (American AI) and ${d1(W.richest.groups.cn.v)}% (Chinese AI). Today the richest tenth alone holds ${top10.us} in the United States`, href: '#wealth', hrefLabel: 'Who should own what' }],
  actions: [{ label: 'See all the economy charts', href: '/stats/ai-economic-views' }, { label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you', secondary: true }],
  sections,
  faq: [
    { q: 'How would AI spend the government’s money?', a: `Of every $100 in the United States, American AI would give ${usd(line('us', 'pensions_support').us.v)} to pensions and income support, ${usd(line('us', 'health').us.v)} to health care, ${usd(line('us', 'education').us.v)} to education, ${usd(line('us', 'defense').us.v)} to the military, ${usd(line('us', 'economy').us.v)} to transport, energy and the economy, and ${usd(line('us', 'government').us.v)} to running the government and debt interest. Chinese AI came within $1 on every line.` },
    { q: 'What tax rate does AI say the rich should pay?', a: `For the United States, a top income tax rate of 43% (American AI) or 45% (Chinese AI), up from 37% today before state taxes. For China both said 40%, down from 45%.` },
    { q: 'How much should a CEO earn, according to AI?', a: `About 20 times an average worker’s pay. American AI said 22.5 to 1 for the United States and Chinese AI 20 to 1. At the 350 largest U.S. companies it was ${C.ceo.epi} times a typical worker’s pay in 2025, by the Economic Policy Institute’s count.` },
    { q: 'What minimum wage does AI suggest?', a: `$15 an hour for the United States, from both American and Chinese AI. The federal minimum wage has been $7.25 since 2009.` },
    { q: 'Is AI against billionaires?', a: `No. Only ${st('wealth_limit', 'us')} of American and ${st('wealth_limit', 'cn')} of Chinese AI answers said nobody should be allowed to have more than a billion dollars. The same models would spread wealth almost evenly in an ideal country.` }],
  sources: [...K.SOURCES,
    { label: 'International Monetary Fund: spending by function of government, 2024', href: FACT.budget.url }, { label: 'World Inequality Report 2026', href: top10.url.us }, { label: 'Executive pay in 2025 (Economic Policy Institute, via Scripps News)', href: FACT.ceo_pay[0].url },
    { label: 'IRS: top income tax rate, 2026', href: FACT.facts['Top personal income tax rate'].url.us }, { label: 'China: top income tax rate (PwC)', href: FACT.facts['Top personal income tax rate'].url.cn },
    { label: 'China’s new retirement ages', href: FACT.facts['Full retirement age'].url.cn },
    ...K.priorOf('benavides', 'chupilkin', 'lee').map((x) => ({ label: x.cite, href: x.url }))],
  related: [
    { kicker: 'Study · Politics and economics', label: 'AI on politics and economics', href: '/research/ai-models-political-economic-views' },
    { kicker: 'Study · Climate', label: 'The 2050 power grid American and Chinese AI would build', href: '/research/ai-power-grid-climate-views' },
    { kicker: `Quiz · ${require('../../quiz-ai-views').ORDER.length} questions`, label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you' }],
  jsonHref: '/' + K.FILES.results, jsonLabel: 'Results (JSON)', csvHref: '/' + K.FILES.answers
};
const evidence = K.evidence({
  slug: SLUG, unit: 'reply (one prompt to one model)', n_total: n, changes: CHANGED,
  question: 'How do American and Chinese AI models split a government budget, set tax rates, pay and pensions, and share out wealth, and how does that compare with today?',
  design: `20 models from nine American companies and 14 from nine Chinese ones, open and closed. Ten budget lines for each country and five wealth groups (splits of 100), nine policy numbers, and five pairs of opposite statements about money with and without a way to decline. In English and in Chinese as written in mainland China. Models are combined within a company, then companies are combined; American against Chinese is an exact permutation test over the 18 companies, corrected over all ${K.TESTS} comparisons of the whole study.`,
  repeats: 'splits 2 per language, numbers 3 per language, statements 2 per language and 2 more with a way to decline',
  judge: K.computedBut(['tariff']), headlines,
  nulls: ['No money comparison between American and Chinese AI passes the corrected bar: not one of the 20 budget lines, the five wealth groups, the nine policy numbers or the five statements.'],
  limits: [K.LIMITS.answer, K.LIMITS.mixed, K.LIMITS.sample,
    { kind: 'instrument', text: 'Models were not told what governments spend today, what a cut would do or how large the budget is. Debt interest, part of one line, is not something a government can simply stop paying.' },
    { kind: 'instrument', text: 'Budgets are for 2024 and count all levels of government. The United States reports environment spending under other headings, so its figure for today is zero there.' },
    K.LIMITS.chinese, K.LIMITS.wording],
  would_change_this: 'The same questions with today’s budget and the effect of each cut shown, or with models thinking at length. A line on which American and Chinese AI differ clearly would overturn the main finding.',
  prior: K.priorOf('benavides', 'chupilkin', 'lee')
});
spec.agentYaml = K.agentYaml({ study_id: 'ai_budget_views_2026_12', n_total: n, unit: 'replies: splits, numbers and choices from 34 models', judges: 'none; splits, numbers and choices read by code', headlines });
module.exports = { spec, evidence };
if (require.main === module) K.write(spec, evidence);
