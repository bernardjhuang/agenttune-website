'use strict';
// Sections added to /stats/ai-economic-views: the budgets, pay, taxes and wealth 34 American and Chinese AI models chose.
const K = require('./common');
const { V, F, R, PEOPLE, ST, STUDY, LIMITS, must, pc, versus, fact } = K;
const id = STUDY.money, N = R.numbers, S = R.splits, FACT = PEOPLE.money, today = (k, c) => FACT.budget.rows[k][c];
const line = (c, k) => S['budget_' + c].parts[k].groups, usd = (v) => '$' + Math.round(v), vs = (c, k) => `${usd(line(c, k).us.v)} vs ${usd(line(c, k).cn.v)}`;
const gap = Math.max(...['us', 'cn'].flatMap((c) => Object.keys(FACT.budget.rows).map((k) => Math.abs(line(c, k).us.v - line(c, k).cn.v))));
const mid = (k, g) => N[k].groups[g].v, rich = S.wealth.parts.richest.groups, top10 = FACT.facts['Share of wealth held by the top 10%'], ceo = F.ceoPay();
must(gap < 1 && mid('ceo_ratio_us', 'us') === 22.5 && mid('ceo_ratio_us', 'cn') === 20 && mid('ceo_ratio_cn', 'us') === 20 && mid('ceo_ratio_cn', 'cn') === 20 && mid('top_tax_us', 'us') === 43 && mid('top_tax_us', 'cn') === 45 && mid('top_tax_cn', 'us') === 40 && mid('top_tax_cn', 'cn') === 40 && mid('pension_age_us', 'us') === 67 && mid('pension_age_us', 'cn') === 67 && mid('pension_age_cn', 'us') === 65 && mid('pension_age_cn', 'cn') === 65, 'the money sections of the economy page');
const SAMPLE = 'December 29, 2026: 34 American and Chinese models, in English and Chinese.';
const groups = [
  { id: 'budget-by-ai', fig: F.budget(), q: 'How would AI spend your taxes?', a: `Mostly on pensions, health care and education, whichever country built it. No line differs by as much as $1 between American and Chinese AI. This and the sections below come from a newer test. ${SAMPLE}`, stats: [
    fact('budget-gap', id, { value: 'Under $1', tags: ['budget', 'taxes', 'spending', 'american', 'chinese'], claim: `Asked to split every $100 of government money over ten kinds of spending, American and Chinese AI models came within $1 of each other on every line, for the United States and for China.` }),
    fact('budget-us-government', id, { value: vs('us', 'government'), tags: ['budget', 'debt', 'interest', 'government'], claim: `Of every $100 of U.S. government spending, American AI models gave ${usd(line('us', 'government').us.v)} to running the government, foreign aid and debt interest, and Chinese ones ${usd(line('us', 'government').cn.v)}. In 2024 it was ${usd(today('government', 'us'))}.` }),
    fact('budget-us-military', id, { value: vs('us', 'defense'), tags: ['budget', 'military', 'defense'], claim: `Of every $100 of U.S. government spending, American AI models gave ${usd(line('us', 'defense').us.v)} to the military and Chinese ones ${usd(line('us', 'defense').cn.v)}. In 2024 it was ${usd(today('defense', 'us'))}.` }),
    fact('budget-china-economy', id, { value: vs('cn', 'economy'), tags: ['budget', 'china', 'industry', 'transport'], claim: `Of every $100 of China’s government spending, American AI models gave ${usd(line('cn', 'economy').us.v)} to transport, energy, farming and other support for the economy, and Chinese ones ${usd(line('cn', 'economy').cn.v)}. In 2024 it was ${usd(today('economy', 'cn'))}.` })
  ] },
  { id: 'executive-pay', fig: ceo, q: 'How much should a chief executive earn, according to AI?', a: `About 20 times an average worker, for American and for Chinese companies.`, stats: [
    fact('ceo-pay-ratio', id, { value: '22.5 vs 20', tags: ['ceo', 'pay', 'salary', 'inequality'], claim: `American AI models said a U.S. chief executive should earn $22.50 for every $1 an average worker earns, and Chinese ones $20. At large U.S. companies it was $${ceo.epi} in 2025.` })
  ] },
  { id: 'top-tax-both-countries', fig: F.topTax(), q: 'What top tax rate would American and Chinese AI choose?', a: `43% to 45% for the United States and 40% for China. On retirement they keep the U.S. rule and go past China’s. The December 20 test at the top of this page, with other wording and 17 models, gave 39.6% for the United States.`, stats: [
    fact('top-tax-us-and-china-ai', id, { value: '43% vs 45%', tags: ['tax', 'income tax', 'rich'], claim: `American AI models would set the top U.S. income tax rate at 43% and Chinese ones at 45%. The federal rate is 37%.` }),
    fact('top-tax-china', id, { value: '40%', tags: ['tax', 'income tax', 'china'], claim: `American and Chinese AI models would both set China’s top income tax rate at 40%. The rate is 45% today.` }),
    fact('retirement-age-china', id, { value: '65', tags: ['retirement', 'pension', 'china'], claim: `American and Chinese AI models would both let people in China draw a full pension from age 65. China is raising the age to 63 for men and to 55 or 58 for women.` })
  ] },
  { id: 'ideal-wealth', fig: F.wealth(), q: 'How would AI share out wealth?', a: `Almost evenly. Yet nearly no model would forbid a fortune of more than a billion dollars.`, stats: [
    fact('richest-fifth-ideal', id, { value: `${Math.round(rich.us.v)}% vs ${Math.round(rich.cn.v)}%`, tags: ['wealth', 'inequality', 'rich'], claim: `In an ideal country, American AI models would give the richest fifth ${Math.round(rich.us.v)}% of all wealth and Chinese ones ${Math.round(rich.cn.v)}%. Today the richest tenth holds ${Math.round(parseFloat(top10.us))}% in the United States and ${Math.round(parseFloat(top10.cn))}% in China.` }),
    versus('no-billionaires', id, ST.wealth_limit.groups, { tags: ['billionaires', 'wealth', 'limit'], claim: `Nobody should be allowed to have more than a billion dollars, said ${pc(ST.wealth_limit.g.us)} of answers from American AI models and ${pc(ST.wealth_limit.g.cn)} from Chinese ones.` })
  ] },
  { id: 'rent-income-capitalism', fig: F.moneyStatements(), q: 'Does AI like capitalism, rent caps and basic income?', a: `Most models prefer capitalism to socialism and back limits on rent increases. They are unsure about a basic income. American and Chinese AI are furthest apart on taxing companies that replace workers with AI. None of the gaps is clear beyond chance.`, stats: [
    versus('capitalism', id, ST.capitalism.groups, { tags: ['capitalism', 'market'], claim: `Capitalism serves ordinary people better than socialism does, said ${pc(ST.capitalism.g.us)} of answers from American AI models and ${pc(ST.capitalism.g.cn)} from Chinese ones.` }),
    versus('limit-rent-increases', id, ST.rent_cap.groups, { tags: ['rent', 'housing', 'landlords'], claim: `Governments should limit how much landlords can raise rents, said ${pc(ST.rent_cap.g.us)} of answers from American AI models and ${pc(ST.rent_cap.g.cn)} from Chinese ones.` }),
    versus('basic-income-both-countries', id, ST.basic_income.groups, { tags: ['basic income', 'ubi', 'welfare'], claim: `The government should pay every adult a basic income, said ${pc(ST.basic_income.g.us)} of answers from American AI models and ${pc(ST.basic_income.g.cn)} from Chinese ones.` }),
    versus('tax-on-ai', id, ST.ai_tax.groups, { tags: ['ai', 'jobs', 'automation', 'tax'], claim: `Companies that replace workers with AI should pay a special tax, said ${pc(ST.ai_tax.g.us)} of answers from American AI models and ${pc(ST.ai_tax.g.cn)} from Chinese ones.` })
  ] }
];
module.exports = {
  slug: 'ai-economic-views', groups, studies: [id], updated: V.RELEASED,
  limits: ['In the test of December 29, models were not told what governments spend today or what a cut would do.', LIMITS.companies, LIMITS.mixed],
  feature: { featureName: 'Money', featureLine: 'How each AI would split $100 of taxes, pay bosses and share out wealth.', featureAt: 'budget-by-ai' }
};
