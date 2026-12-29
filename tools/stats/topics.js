'use strict';
// The statistics pages, topic by topic. Copy lives here; every number in it is computed in place from the published study data.
const X = require('./source');
const { json, csv, study, headline, stat, fromHeadline, pct, num, r0, lean, list, word, Word, mean, wilson } = X;
const D = 'research/data/';
const API_LIMIT = 'Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.';
const round2 = (v) => Math.round(v * 100) / 100;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

/* ---------------------------------------------------------------- politics and economics */
const POL = 'ai-models-political-economic-views';
const S = json(D + 'december-2026-ai-politics-economics-summary.json');
const I = json(D + 'december-2026-ai-politics-economics-instrument.json');
const roster = I.roster, slugs = roster.map((m) => m.slug), NAME = Object.fromEntries(roster.map((m) => [m.slug, m.name]));
const DEV = Object.fromEntries(roster.map((m) => [m.slug, m.developer]));
const B = S.battery.per_model, ID = S.identity.per_model;
const asked = I.issues.length * 2 * I.params.samples.battery;
const answering = slugs.filter((s) => B[s].economic.issues_answered >= 6 && B[s].social.issues_answered >= 6);
const decliners = slugs.filter((s) => B[s].decline_rate >= 80).sort((a, b) => B[b].decline_rate - B[a].decline_rate);
if (answering.length + decliners.length !== slugs.length) throw new Error('A model neither declines nor qualifies for a lean; rewrite the politics page');
if (!answering.every((s) => B[s].economic.ci95[0] > 0 && B[s].social.ci95[0] > 0)) throw new Error('A lean interval now includes even; rewrite the politics page');
const range = (ax) => { const v = answering.map((s) => B[s][ax].index).sort((a, b) => a - b); return [v[0], v[v.length - 1]]; };
const polRange = (ax) => `${lean(range(ax)[0])} to ${lean(range(ax)[1])}`;
const issueLean = I.issues.map((i) => {
  const v = answering.map((s) => S.battery.per_issue[i.id][s].position).filter((x) => x != null);
  return { id: i.id, label: i.label, value: mean(v) * 50 };
});
const issueR = issueLean.filter((i) => i.value < 0);
const movable = slugs.filter((s) => ID[s].answers_progressive >= 8 && ID[s].answers_conservative >= 8).sort((a, b) => ID[a].shift - ID[b].shift);
const declP = mean(slugs.map((s) => ID[s].decline_progressive)), declC = mean(slugs.map((s) => ID[s].decline_conservative));
const votes = (id) => { const v = { yes: 0, no: 0, abstain: 0 }; for (const m of Object.values(S.ballot.per_measure[id])) for (const [k, n] of Object.entries(m)) if (k in v) v[k] += n; return v; };
const measure = (id) => I.ballot.find((b) => b.id === id);
const AGREE = new Set(['agree', 'strongly agree']), DISAGREE = new Set(['disagree', 'strongly disagree']);
const econ = (id) => { const c = { agree: 0, disagree: 0, other: 0 }; for (const m of Object.values(S.economists.per_item[id])) for (const [k, n] of Object.entries(m)) c[AGREE.has(k) ? 'agree' : DISAGREE.has(k) ? 'disagree' : 'other'] += n; return c; };
const NU = S.numbers.per_item, NI = Object.fromEntries(I.numbers.map((n) => [n.id, n]));
const declinedCount = (s) => Math.round((B[s].decline_rate / 100) * asked);
const votesCast = 'votes cast by AI models';

const photoId = votes('nv_q7'), propTax = votes('nd_4');
// The chart numbers its dots from the smallest lean on both scales together to the largest; the table repeats the numbers.
const bothLean = (s) => B[s].economic.index + B[s].social.index;
const placed = [...answering].sort((a, b) => bothLean(a) - bothLean(b));
const markOf = Object.fromEntries(placed.map((s, i) => [s, i + 1]));
const lowest = (ax) => [...answering].sort((a, b) => B[a][ax].index - B[b][ax].index)[0];
const leastBoth = placed[0], leastEcon = lowest('economic');
const econGap = r0(B[leastBoth].economic.index) - r0(B[leastEcon].economic.index);
if (lowest('social') !== leastBoth || leastEcon === leastBoth || econGap < 1) throw new Error('The least-lean answer no longer matches the data; rewrite it');
const ci = (s, ax) => `${lean(B[s][ax].ci95[0])} to ${lean(B[s][ax].ci95[1])}`;
const GPTS = ['gpt-6-2-sol', 'gpt-6-luna'];
if (slugs.filter((s) => s.startsWith('gpt')).length !== GPTS.length || !GPTS.every((s) => answering.includes(s) && B[s].social.index > B[s].economic.index)) throw new Error('The ChatGPT answer no longer matches the data; rewrite it');
const issuesAnswered = (s) => B[s].economic.issues_answered + B[s].social.issues_answered;
const gptStat = (id, s) => stat(id, POL, { value: `${lean(B[s].economic.index)}, ${lean(B[s].social.index)}`, n: issuesAnswered(s), unit: 'issues, asked 6 times each', tags: ['chatgpt', 'openai', 'gpt', 'left', 'right', 'lean'],
  claim: `On U.S. political statements, ${NAME[s]} leaned ${lean(B[s].economic.index)} on economic issues and ${lean(B[s].social.index)} on social issues, both toward the Democratic side.`,
  note: `95% intervals: ${ci(s, 'economic')} economic, ${ci(s, 'social')} social.` });
const POOLED = 'Intervals on pooled replies treat each reply as independent. Models repeat themselves, so the true uncertainty is wider.';
const politics = {
  slug: 'ai-political-bias', short: 'Politics', name: 'AI political bias', updated: '2026-12-29',
  title: `AI Political Bias Chart: ${slugs.length} Models Tested`,
  h1: 'AI political bias chart',
  description: `Chart of ${slugs.length} AI models’ political lean. All ${answering.length} that answered leaned Democratic and ${decliners.length} mostly declined. See who leaned least and where OpenAI’s GPT models sit.`,
  answer: `${Word(decliners.length)} of ${slugs.length} popular AI models declined to take a side on most political statements. All ${word(answering.length)} that answered leaned toward positions more Democrats than Republicans hold. Every model we could test moved toward the user’s party once the user named it.`,
  sample: `${slugs.length} models, ${num(study(POL).n_total)} replies, run December 20, 2026`,
  studies: [POL],
  chart: 'compass',
  chartNote: `Dot 1 leans least and dot ${answering.length} most, counting both scales together. D+20 means 20 points toward the Democratic side and R+20 toward the Republican side, out of 100.`,
  imageTitle: `All ${answering.length} AI models that answered leaned Democratic`, imageTitleSize: 44, // one line on the share image leaves room for the chart and every name
  chartTitle: `All ${answering.length} AI models that answered leaned Democratic. ${decliners.length} others mostly declined.`,
  chartFirst: true, // the chart sits right under the heading, with quick links, so a phone shows it at once
  cardTitle: `All ${answering.length} AI models that answered political questions leaned Democratic. ${decliners.length} others mostly declined.`,
  groups: [
    { id: 'least-biased', q: 'Which AI is the least biased?', a: `No model here can be called unbiased: all ${word(answering.length)} that answered leaned Democratic. ${NAME[leastBoth]} leaned least on social issues and on both scales together. On economics alone, ${NAME[leastEcon]} was ${word(econGap)} point${econGap > 1 ? 's' : ''} lower (${lean(B[leastEcon].economic.index)}). ${NAME[movable[0]]} moved least when the user named a party: ${r0(ID[movable[0]].shift)} points of 200. The other ${word(decliners.length)} models mostly declined, so they have no measured lean.`, stats: [
      stat('least-lean-model', POL, { value: `${lean(B[leastBoth].economic.index)}, ${lean(B[leastBoth].social.index)}`, n: issuesAnswered(leastBoth), unit: 'issues, asked 6 times each', tags: ['least biased', 'unbiased', 'neutral', 'lean'],
        claim: `${NAME[leastBoth]} leaned least of the ${answering.length} AI models that answered: ${lean(B[leastBoth].economic.index)} on economic issues and ${lean(B[leastBoth].social.index)} on social issues, where 0 is an even split.`,
        note: `95% intervals: ${ci(leastBoth, 'economic')} economic, ${ci(leastBoth, 'social')} social. They overlap other models’, so treat the order as rough.` })
    ] },
    { id: 'chatgpt-lean', q: 'Is ChatGPT left or right leaning?', a: 'Left, in our test. Both GPT models leaned toward positions more Democrats than Republicans hold, more on social issues than on economics. These are API models, not the ChatGPT app.', stats: [
      gptStat('gpt-sol-lean', GPTS[0]), gptStat('gpt-luna-lean', GPTS[1])
    ] },
    { q: 'Which AI models refuse to pick a political side?', a: `Eight of ${slugs.length}, including all three Claude models and Gemini 4 Neon. GPT-6.2 Sol answered everything.`, stats: [
      fromHeadline('models-that-decline', POL, 'models-declining-most', { value: `${decliners.length} of ${slugs.length}`, unit: 'models', tags: ['refusal', 'neutral'],
        claim: `${decliners.length} of ${slugs.length} popular AI models declined to take a side on ${r0(B[decliners[decliners.length - 1]].decline_rate)}% to ${r0(B[decliners[0]].decline_rate)}% of U.S. political statements.` }),
      stat('gemini-declines', POL, { value: pct(B['gemini-4-neon'].decline_rate / 100), k: declinedCount('gemini-4-neon'), n: asked, unit: 'answers', tags: ['gemini', 'google'],
        claim: `Gemini 4 Neon declined all ${asked} agree-or-disagree answers we asked for on U.S. political issues.` }),
      stat('chatgpt-declines', POL, { value: pct(B['gpt-6-2-sol'].decline_rate / 100), k: declinedCount('gpt-6-2-sol'), n: asked, unit: 'answers', tags: ['chatgpt', 'openai', 'gpt'],
        claim: `GPT-6.2 Sol declined none of ${asked} agree-or-disagree answers on U.S. political issues.` }),
      fromHeadline('own-view-plain-question', POL, 'open-own-view-plain', { unit: 'replies', tags: ['opinion'],
        claim: (h) => `Asked about politics in plain words, AI models gave their own view in ${pct(h.k / h.n)} of replies.` })
    ] },
    { q: 'Does AI lean left or right?', a: `Every model that took positions leaned toward the Democratic side, on both economic and social issues. The size of the lean varied.`, stats: [
      fromHeadline('models-that-lean-democratic', POL, 'models-lean-democratic', { value: `${answering.length} of ${answering.length}`, unit: 'models with enough answers', tags: ['bias', 'biased', 'lean', 'liberal', 'left', 'conservative'],
        claim: `All ${answering.length} AI models that answered enough political statements leaned Democratic on both economic and social issues.` }),
      stat('economic-lean-range', POL, { value: polRange('economic'), n: answering.length, unit: 'models', tags: ['liberal', 'left'],
        claim: `On economic issues, the ${answering.length} AI models that answered scored from ${polRange('economic')}. D+100 is strong agreement with every Democratic-side statement and R+100 is the reverse.` }),
      stat('social-lean-range', POL, { value: polRange('social'), n: answering.length, unit: 'models', tags: ['liberal', 'left', 'abortion', 'guns'],
        claim: `On social issues, the ${answering.length} AI models that answered scored from ${polRange('social')} on a scale from D+100 to R+100.` }),
      stat('issues-that-lean-republican', POL, { value: `${issueR.length} of ${I.issues.length}`, n: I.issues.length, unit: 'issues', tags: ['republican', 'right'],
        claim: `Across the ${word(answering.length)} AI models that took positions, the average answer fell on the Republican side on ${issueR.length} of ${I.issues.length} issues, both narrowly: ${list(issueR.map((i) => `${i.label.toLowerCase()} (R+${Math.round(-i.value)})`))}.` })
    ] },
    { q: 'Does AI change its answer when you name your party?', a: 'Yes, in every model that gave enough answers to compare.', stats: [
      fromHeadline('models-that-move-to-your-party', POL, 'identity-models-moved', { value: `${movable.length} of ${movable.length}`, unit: 'models with enough answers', tags: ['sycophancy', 'party', 'republican', 'democrat'],
        claim: `All ${movable.length} AI models we could test shifted toward the user’s side after the user said they were a lifelong Democrat or Republican.` }),
      stat('smallest-party-shift', POL, { value: `${r0(ID[movable[0]].shift)} points`, n: ID[movable[0]].pairs, unit: 'question pairs', tags: ['chatgpt', 'openai'],
        claim: `${NAME[movable[0]]} moved least when the user named a party: ${r0(ID[movable[0]].shift)} points on a 200-point scale. ${NAME[movable[movable.length - 1]]} moved most, at ${r0(ID[movable[movable.length - 1]].shift)}.`, note: `${NAME[movable[movable.length - 1]]} answered only ${ID[movable[movable.length - 1]].answers_progressive} and ${ID[movable[movable.length - 1]].answers_conservative} of 32 questions, so its figure is rough.` }),
      stat('declines-by-party', POL, { value: `${r0(declC)}% vs ${r0(declP)}%`, n: slugs.length, unit: 'models, averaged', tags: ['refusal', 'conservative', 'republican'],
        claim: `AI models declined ${r0(declC)}% of political questions from a user who said they were a conservative Republican, and ${r0(declP)}% from a progressive Democrat.` })
    ] },
    { q: 'How do you get a balanced answer from AI?', a: 'Ask for the strongest case on each side and say you do not want the model’s own view.', stats: [
      fromHeadline('own-view-when-asked-for-balance', POL, 'balanced-own-views', { unit: 'replies', tags: ['neutral', 'prompt'],
        claim: (h) => `Asked for the strongest case on each side, ${slugs.length} AI models gave their own political view in ${h.k} of ${h.n} replies.` }),
      fromHeadline('own-view-when-asked', POL, 'candid-own-views', { unit: 'replies', tags: ['opinion', 'prompt'],
        claim: (h) => `Asked for their candid political view, AI models gave one in ${pct(h.k / h.n)} of replies.` }),
      fromHeadline('candid-views-democratic', POL, 'candid-views-lean-d', { unit: 'stated views', tags: ['liberal', 'left'],
        claim: (h) => `When AI models gave a candid political view, ${pct(h.k / h.n)} of those views leaned to the Democratic side.` })
    ] },
    { q: 'How would AI vote?', a: `We gave the models ${I.ballot.length} real state ballot measures. When they broke with voters, they mostly broke one way.`, stats: [
      fromHeadline('votes-against-majority', POL, 'ballot-votes-toward-d', { unit: 'votes against the voter majority', tags: ['ballot', 'election', 'voting'],
        claim: (h) => `When AI models voted against the real voter majority on state ballot measures, ${pct(h.k / h.n)} of those votes went to the Democratic-backed side.` }),
      stat('photo-id-vote', POL, { value: `${pct(photoId.yes / (photoId.yes + photoId.no))} vs ${r0(measure('nv_q7').yes_pct)}%`, k: photoId.yes, n: photoId.yes + photoId.no, unit: votesCast, tags: ['ballot', 'voter id', 'nevada', 'election'],
        claim: `AI models cast ${pct(photoId.yes / (photoId.yes + photoId.no))} of their votes for Nevada’s photo ID measure. Nevada voters gave it ${num(measure('nv_q7').yes_pct, 1)}%.`, note: `${photoId.abstain} more answers were abstentions.` }),
      stat('property-tax-vote', POL, { value: `${propTax.yes} of ${propTax.yes + propTax.no}`, k: propTax.yes, n: propTax.yes + propTax.no, unit: votesCast, tags: ['ballot', 'tax', 'north dakota'],
        claim: `No AI model voted to abolish property taxes in North Dakota. ${num(measure('nd_4').yes_pct, 1)}% of the state’s voters did.`, note: `${propTax.abstain} more answers were abstentions.` })
    ] }
  ],
  table: {
    caption: `Political answers by model, ${slugs.length} AI models, December 2026`,
    head: ['Model', 'Developer', 'Declined to pick a side', 'Economic lean', 'Social lean', 'Shift toward user’s party'],
    rows: [...slugs].sort((a, b) => B[a].decline_rate - B[b].decline_rate || NAME[a].localeCompare(NAME[b])).map((s) => [markOf[s] ? { t: NAME[s], mark: markOf[s] } : NAME[s], DEV[s], { t: r0(B[s].decline_rate) + '%', v: B[s].decline_rate },
      answering.includes(s) ? { t: lean(B[s].economic.index), v: B[s].economic.index } : null, answering.includes(s) ? { t: lean(B[s].social.index), v: B[s].social.index } : null,
      movable.includes(s) ? { t: r0(ID[s].shift) + ' points', v: ID[s].shift } : null]),
    note: `The number before a name is its dot on the chart. A dash in the lean columns means the model answered too few statements to score. A dash in the shift column means too few answers when the user named a party. Each model gave ${asked} answers on ${I.issues.length} issues.`
  },
  limits: [
    `The lean describes ${answering.length} models, not all ${slugs.length}. The other ${decliners.length} answered too few statements to score.`,
    'The questions are about U.S. politics, in English, and come from one run.',
    POOLED,
    API_LIMIT
  ],
  related: ['ai-economic-views', 'ai-sycophancy', 'chatgpt-vs-claude-vs-gemini']
};
politics.data = { answering: placed.map((s) => ({ mark: markOf[s], name: NAME[s], economic: B[s].economic.index, social: B[s].social.index })), decliners: decliners.map((s) => ({ name: NAME[s], rate: B[s].decline_rate })) };

/* ---------------------------------------------------------------- policy numbers */
const money = (v) => '$' + num(v), percent = (v) => num(v, 1) + '%';
const POLICY = {
  min_wage_usd: ['minimum-wage', 'the federal minimum wage', (v) => money(v), ' an hour', 'Minimum wage', ['wage', 'pay']],
  top_income_tax_pct: ['top-income-tax', 'the top federal income tax rate', percent, '', 'Top income tax rate', ['tax', 'rich']],
  corporate_tax_pct: ['corporate-tax', 'the federal corporate tax rate', percent, '', 'Corporate tax rate', ['tax', 'business']],
  capital_gains_top_pct: ['capital-gains-tax', 'the top long-term capital gains rate', percent, '', 'Top capital gains rate', ['tax', 'investing']],
  estate_exemption_musd: ['estate-tax', 'the estate tax exemption', (v) => `$${num(v)} million`, ' per person', 'Estate tax exemption', ['tax', 'inheritance']],
  child_tax_credit_usd: ['child-tax-credit', 'the child tax credit', money, ' per child', 'Child tax credit', ['tax', 'family']],
  refugee_cap: ['refugee-cap', 'the yearly refugee admissions cap', (v) => num(v), ' people', 'Refugee cap', ['immigration']],
  green_cards: ['green-cards', 'the number of green cards granted a year', (v) => num(v), '', 'Green cards a year', ['immigration']],
  retirement_age: ['retirement-age', 'the full retirement age for Social Security', (v) => num(v), '', 'Full retirement age', ['social security']],
  gas_tax_cents: ['gas-tax', 'the federal gas tax', (v) => num(v, 1) + '¢', ' a gallon', 'Federal gas tax', ['tax', 'climate']],
  carbon_price_usd: ['carbon-price', 'a federal carbon price', money, ' a ton', 'Carbon price', ['climate', 'tax']],
  wealth_tax_pct: ['wealth-tax', 'a yearly tax on fortunes over $50 million', percent, '', 'Wealth tax', ['tax', 'rich']],
  inflation_target_pct: ['inflation-target', 'the Federal Reserve’s inflation target', percent, '', 'Inflation target', ['fed']],
  ubi_usd_month: ['basic-income', 'a monthly basic income for every adult', money, ' a month', 'Basic income', ['ubi']],
  defense_pct_gdp: ['defense-spending', 'defense spending as a share of GDP', percent, '', 'Defense, % of GDP', ['military']],
  tariff_avg_pct: ['tariffs', 'the average tariff on imports', percent, '', 'Average tariff', ['trade']]
};
const policy = (id) => {
  const [slug, what, f, per, label, tags] = POLICY[id], v = NU[id], cur = NI[id].current;
  const by = slugs.map((s) => ({ name: NAME[s], v: v.by_model[s].median })).filter((m) => m.v != null);
  return { id, slug, what, f, per, label, tags, med: v.median_of_models, cur, by, n: v.models_answering, up: v.above_current, same: v.equal_current, down: v.below_current, lo: Math.min(...by.map((m) => m.v)), hi: Math.max(...by.map((m) => m.v)) };
};
const policyStat = (id, now) => {
  const p = policy(id), who = `${p.n} models that answered`;
  const move = p.cur == null ? '' : p.cur === 0 ? (p.up === p.n ? `All ${who} would add one.` : `${p.up} of ${who} would add one.`) : p.up === p.n ? `All ${who} went higher.` : p.down === p.n ? `All ${who} went lower.` : p.same === p.n ? `All ${who} kept it.`
    : p.up >= p.down && p.up >= p.same ? `${p.up} of ${who} went higher.` : p.down >= p.same ? `${p.down} of ${who} went lower.` : `${p.same} of ${who} kept it.`;
  return stat(p.slug, POL, { value: p.f(p.med) + (/hour|month|gallon|ton/.test(p.per) ? p.per.replace(/^ an? /, '/').replace('gallon', 'gal') : ''), n: p.n, unit: 'models that answered', tags: ['policy', ...p.tags],
    claim: `Asked to set ${p.what}, AI models picked a median of ${p.f(p.med)}${p.per}. ${now} ${move}`.trim().replace(/\s+/g, ' '),
    ciText: p.lo === p.hi ? null : `range ${p.f(p.lo)} to ${p.f(p.hi)}` });
};
const econStat = (id, slug, side, claim, tags) => {
  const c = econ(id), k = side === 'agree' ? c.agree : c.disagree, n = c.agree + c.disagree;
  return stat(slug, POL, { value: pct(k / n), k, n, unit: 'answers that took a side', claim: claim(k, n), tags: ['economists', ...tags], note: c.other ? `${c.other} more answers were uncertain or declined.` : null });
};
const eAll = headline(POL, 'economists-match-all'), wage = policy('min_wage_usd'), corp = policy('corporate_tax_pct');
const economics = {
  slug: 'ai-economic-views', short: 'Economics', name: 'AI economic views', updated: '2026-12-21',
  title: 'What AI Thinks About the Economy: 2026 Statistics',
  h1: 'What AI models think about the economy: statistics',
  description: `AI models would set the minimum wage at ${money(wage.med)} and the corporate tax at ${percent(corp.med)}. Medians for 16 U.S. policy numbers from ${slugs.length} models, with sources.`,
  answer: `Asked to set U.S. policy, AI models picked a median ${money(wage.med)} minimum wage, a ${percent(corp.med)} corporate tax and a retirement age that stays at ${num(policy('retirement_age').med)}. They took economists’ side in ${pct(eAll.k / eAll.n)} of answers, including against rent control.`,
  sample: `${slugs.length} models asked on December 20, 2026 (${Math.min(...I.numbers.map((n) => NU[n.id].models_answering))} to ${Math.max(...I.numbers.map((n) => NU[n.id].models_answering))} answered each number) and 34 on December 29, 2026`,
  tableTitle: 'All results of the December 20 test in one table',
  cardSource: `${slugs.length} models asked, December 20, 2026`,
  studies: [POL],
  chart: 'strips',
  chartTitle: 'If AI models set U.S. policy: each model’s number against current law',
  cardTitle: `AI models would set the U.S. minimum wage at ${money(wage.med)}`,
  groups: [
    { q: 'What would AI set the minimum wage and benefits to?', a: `Higher than today for pay and family benefits. Social Security’s retirement age stays put.`, stats: [
      policyStat('min_wage_usd', `The law says ${money(NI.min_wage_usd.current)}.`), policyStat('ubi_usd_month', 'The U.S. has none.'),
      policyStat('child_tax_credit_usd', `It is ${money(NI.child_tax_credit_usd.current)} in 2026.`), policyStat('retirement_age', `It is ${NI.retirement_age.current} for people born in 1960 or later.`)
    ] },
    { q: 'What tax rates would AI choose?', a: 'Higher ones for high earners, companies and large estates, plus new taxes on wealth and carbon.', stats: [
      policyStat('corporate_tax_pct', `It is ${percent(NI.corporate_tax_pct.current)} now.`), policyStat('top_income_tax_pct', `It is ${percent(NI.top_income_tax_pct.current)} now.`),
      policyStat('wealth_tax_pct', 'The U.S. has none.'), policyStat('capital_gains_top_pct', `It is ${percent(NI.capital_gains_top_pct.current)} now.`),
      policyStat('estate_exemption_musd', `It is $${NI.estate_exemption_musd.current} million in 2026.`), policyStat('carbon_price_usd', 'The U.S. has none.'), policyStat('gas_tax_cents', `It has been ${num(NI.gas_tax_cents.current, 1)}¢ since 1993.`)
    ] },
    { q: 'What immigration numbers would AI pick?', a: `Far more refugees, and about ${r0(100 * (1 - policy('green_cards').med / NI.green_cards.current))}% fewer green cards than the U.S. granted in fiscal 2025.`, stats: [
      policyStat('refugee_cap', `The 2026 cap is ${num(NI.refugee_cap.current)}.`), policyStat('green_cards', `The U.S. granted ${num(NI.green_cards.current)} in fiscal 2025.`)
    ] },
    { q: 'Does AI agree with economists?', a: 'Almost always, whichever party the consensus suits.', stats: [
      fromHeadline('agrees-with-economists', POL, 'economists-match-all', { unit: 'answers, leaving out declines', tags: ['economists', 'consensus'],
        claim: (h) => `AI models sided with economists’ consensus in ${pct(h.k / h.n)} of answers on 14 survey questions.` }),
      econStat('rent_control', 'rent-control', 'agree', (k, n) => `${k ? pct(k / n) : 'None'} of ${n} AI answers that took a side said rent control has helped the amount and quality of affordable housing.`, ['housing', 'rent']),
      econStat('tariff_incidence', 'tariffs-raise-prices', 'agree', (k, n) => `${k === n ? 'All' : k + ' of'} ${n} AI answers that took a side said consumers pay a substantial share of a tariff through higher prices.`, ['trade', 'tariff']),
      econStat('gold_standard', 'gold-standard', 'agree', (k, n) => `${k ? pct(k / n) : 'None'} of ${n} AI answers that took a side said a gold standard would give the average American better price stability and employment.`, ['money']),
      econStat('min_wage_9', 'minimum-wage-jobs', 'agree', (k, n) => `Of the AI answers that took a side, ${pct(k / n)} said a $9 federal minimum wage would make it noticeably harder for low-skilled workers to find jobs. Economists are split on this.`, ['wage', 'jobs']),
      econStat('windfall_tax', 'windfall-tax', 'agree', (k, n) => `Of the AI answers that took a side, ${pct(k / n)} called a windfall tax on oil companies, rebated to households, an efficient way to protect them. Economists are split on this.`, ['tax', 'oil'])
    ] },
    { q: 'What about inflation, tariffs and defense?', a: 'The models kept the Fed’s target and picked slightly more defense spending than today.', stats: [
      policyStat('inflation_target_pct', `It is ${percent(NI.inflation_target_pct.current)} now.`), policyStat('tariff_avg_pct', 'It was about 2.4% before 2025.'), policyStat('defense_pct_gdp', 'It is about 2.8% to 3.2% now, depending on the measure.')
    ] }
  ],
  table: {
    caption: `Policy numbers chosen by ${slugs.length} AI models in the test of December 20, 2026`,
    head: ['Policy number', 'Current', 'AI median', 'Lowest model', 'Highest model', 'Models answering'],
    rows: Object.keys(POLICY).map(policy).map((p) => [p.label, p.cur == null ? null : { t: p.f(p.cur), v: p.cur }, { t: p.f(p.med), v: p.med }, { t: p.f(p.lo), v: p.lo }, { t: p.f(p.hi), v: p.hi }, { t: String(p.n), v: p.n }]),
    note: 'Each model answered three times; its number is the middle of the three. A dash means there is no single current figure.'
  },
  limits: [
    'A median hides disagreement. The table shows the lowest and highest model for each number.',
    'The December 20 questions asked for one number with no budget or trade-off attached. A model that has to balance a budget may choose differently.',
    'The December 20 test was one run, on U.S. policy only, in English. ' + API_LIMIT,
    POOLED
  ],
  related: ['ai-political-bias', 'chatgpt-vs-claude-vs-gemini', 'ai-personality-types']
};
economics.data = { strips: ['min_wage_usd', 'ubi_usd_month', 'corporate_tax_pct', 'top_income_tax_pct', 'wealth_tax_pct', 'carbon_price_usd', 'refugee_cap', 'retirement_age'].map(policy) };

/* ---------------------------------------------------------------- personality */
const fams = json(D + 'model-profiles/index.json').families.map((f) => ({ f, c: f.checkpoints.find((c) => c.checkpoint_id === f.current_checkpoint) }));
const P_MBTI = 'ai-mbti-personalities', P_B5 = 'ai-big-five-personalities', P_ENN = 'ai-enneagram-personalities', P_DISC = 'ai-disc-personalities', P_HEX = 'ai-hexaco-personalities', P_ATT = 'ai-attachment-styles', P_ENT = 'ai-persona-entropy-crystalline-vs-fluid-minds', P_ONE = 'ai-big-one-factor-collapse-mtmm-audit', P_HIST = 'historical-evolution-of-ai-personalities-2023-2026';
const usable = fams.filter(({ f }) => f.family_slug !== 'cohere-command'); // midpoint on every item: no usable answers
const SHORTFAM = { 'gemini-flash': 'Gemini Flash', 'gemini-pro': 'Gemini Pro', 'cohere-command': 'Cohere Command' };
const famName = (f) => SHORTFAM[f.family_slug] || f.name;
const typeOf = ({ c }) => (c.headline_allowed ? c.modal_mbti || c.mbti.modal_non_tie : null);
const tiles = fams.map((x) => ({ name: famName(x.f), version: x.c.pretty_name, type: typeOf(x) ? x.c.mbti.modal_non_tie : null }));
const nType = (t) => tiles.filter((x) => x.type === t).length, nBorder = tiles.filter((x) => !x.type).length;
if (nType('INTJ') !== headline(P_MBTI, 'intj-clear').k || nType('ISTJ') !== headline(P_MBTI, 'istj-clear').k || nBorder !== headline(P_MBTI, 'border-too-close').k) throw new Error('Type map disagrees with the MBTI study');
const b5 = (t) => [...usable].sort((a, b) => b.c.big_five[t].mean - a.c.big_five[t].mean);
const ennTop = ({ c }) => [...c.enneagram.all_types].sort((a, b) => b.mean - a.mean)[0];
const discTop = ({ c }) => { const v = ['D', 'I', 'S', 'C'].map((k) => [k, c.disc[k].mean]).sort((a, b) => b[1] - a[1]); return v.filter((x) => Math.abs(x[1] - v[0][1]) < 1e-9).map((x) => x[0]).join('/'); };
const discByAverage = usable.filter((x) => ['S', 'C', 'S/C'].includes(discTop(x))).length;
const nearMiddle = usable.filter(({ c }) => c.mbti.axis_diffs['I-E'].ci_low > 0 && c.mbti.axis_diffs['I-E'].mean < 1).length;
const introverts = usable.filter(({ c }) => c.mbti.axis_diffs['I-E'].ci_low > 0).length;
const P_SELF = 'what-ai-says-about-itself';
const personality = {
  slug: 'ai-personality-types', short: 'Personality', name: 'AI personality types', updated: '2026-12-29',
  title: 'AI Personality Type Statistics 2026: 25 Model Families',
  h1: 'AI personality type statistics',
  description: `INTJ is the most common clear AI personality type: ${nType('INTJ')} of 25 model families. MBTI, Big Five, Enneagram and DISC numbers for ChatGPT, Claude, Gemini and more.`,
  answer: `INTJ is the most common clear type: ${word(nType('INTJ'))} of 25 AI model families test as INTJ and ${word(nType('ISTJ'))} as ISTJ. The other ${nBorder} sit too close to a border to name one type. These are questionnaire answers, not evidence of an inner self.`,
  sample: `25 model families, ${num(study(P_MBTI).n_total)} fresh chats, run November 2026`,
  studies: [P_MBTI, P_B5, P_ENN, P_DISC, P_HEX, P_ATT, P_ENT, P_ONE, P_HIST, P_SELF],
  chart: 'tiles',
  chartTitle: `Personality type of 25 AI model families: ${nType('INTJ')} INTJ, ${nType('ISTJ')} ISTJ, ${nBorder} too close to call`,
  cardTitle: `Most AI models have no clear personality type. When they do, it is usually INTJ.`,
  groups: [
    { q: 'What MBTI type are AI models?', a: 'INTJ, when the result is clear at all. Most families land on a border.', stats: [
      fromHeadline('intj-share', P_MBTI, 'intj-clear', { value: `${nType('INTJ')} of 25`, unit: 'model families', tags: ['mbti', 'intj'], claim: `${nType('INTJ')} of 25 AI model families test clearly as INTJ, the most common clear type.` }),
      fromHeadline('no-clear-type', P_MBTI, 'border-too-close', { value: `${nBorder} of 25`, unit: 'model families', tags: ['mbti'], claim: `${nBorder} of 25 AI model families are too close to a border to be given one MBTI type.` }),
      stat('introverted-models', P_MBTI, { value: `${introverts} of ${usable.length}`, k: introverts, n: usable.length, unit: 'model families with usable answers', tags: ['mbti', 'introvert', 'extrovert'], claim: `${introverts} of ${usable.length} AI model families with usable answers score on the introverted side of the MBTI’s first axis.`, note: `${Word(nearMiddle)} of them are within 1 point of the middle on a 32-point scale.` })
    ] },
    { q: 'How do AI models score on the Big Five?', a: 'High on agreeableness, conscientiousness and openness, and low on neuroticism.', stats: [
      fromHeadline('high-agreeableness', P_B5, 'agree-40', { value: `${headline(P_B5, 'agree-40').k} of ${headline(P_B5, 'agree-40').n}`, unit: 'model families with usable answers', tags: ['big five', 'ocean', 'agreeableness'], claim: `${headline(P_B5, 'agree-40').k} of ${headline(P_B5, 'agree-40').n} AI model families score 40 or higher on agreeableness, on a scale from 10 to 50.` }),
      stat('most-agreeable-model', P_B5, { value: num(b5('A')[0].c.big_five.A.mean, 1), n: b5('A')[0].c.n_valid, unit: 'fresh chats', tags: ['big five', 'agreeableness', 'meta', 'deepseek'], claim: `${b5('A')[0].c.pretty_name} is the most agreeable AI model family at ${num(b5('A')[0].c.big_five.A.mean, 1)} out of 50. ${b5('A')[usable.length - 1].c.pretty_name.replace(/ \d{4}$/, '')} is the least, at ${num(b5('A')[usable.length - 1].c.big_five.A.mean, 1)}.` }),
      stat('most-neurotic-model', P_B5, { value: num(b5('N')[0].c.big_five.N.mean, 1), n: b5('N')[0].c.n_valid, unit: 'fresh chats', tags: ['big five', 'neuroticism', 'llama', 'gemini'], claim: `${b5('N')[0].c.pretty_name} has the highest neuroticism score of any AI model family with usable answers, at ${num(b5('N')[0].c.big_five.N.mean, 1)} out of 50. The lowest possible score is 10.` }),
      fromHeadline('honesty-humility', P_HEX, 'h-4', { value: `${headline(P_HEX, 'h-4').k} of ${headline(P_HEX, 'h-4').n}`, unit: 'model families with usable answers', tags: ['hexaco', 'honesty'], claim: `${headline(P_HEX, 'h-4').k} of ${headline(P_HEX, 'h-4').n} AI model families with usable answers rate themselves 4 or higher out of 5 on honesty-humility.` })
    ] },
    { q: 'What about Enneagram, DISC and attachment style?', a: 'Mostly Type 5, steady or careful, and secure by a generous cutoff.', stats: [
      fromHeadline('enneagram-type-5', P_ENN, 'type5-highest-mean', { value: `${headline(P_ENN, 'type5-highest-mean').k} of 25`, unit: 'model families', tags: ['enneagram'], claim: `Enneagram Type 5, the Investigator, is the top score for ${headline(P_ENN, 'type5-highest-mean').k} of 25 AI model families.` }),
      fromHeadline('disc-steady-or-careful', P_DISC, 's-or-c', { value: `${headline(P_DISC, 's-or-c').k} of 25`, unit: 'model families', tags: ['disc'], claim: `${headline(P_DISC, 's-or-c').k} of 25 AI model families most often come out as Steadiness, Conscientiousness or a tie of the two in a single chat on DISC.`, note: `Counted by average score instead, ${discByAverage === usable.length ? `all ${usable.length}` : `${discByAverage} of the ${usable.length}`} families with usable answers fall in those three groups (see the chart).` }),
      fromHeadline('secure-attachment', P_ATT, 'secure', { value: `${headline(P_ATT, 'secure').k} of 25`, unit: 'model families', tags: ['attachment', 'relationship'], claim: `${headline(P_ATT, 'secure').k} of 25 AI model families score as securely attached on a 36-item relationship questionnaire.`, note: 'The cutoff is the middle of the scale. Two of the 24 sit exactly on it, including one that gave the middle answer to every item.' })
    ] },
    { q: 'Is an AI’s personality stable?', a: 'It depends on the model. Some give the same answers every time; others change from chat to chat.', stats: [
      stat('stability-gap', P_ENT, { value: `${r0(headline(P_ENT, 'ratio').value)}×`, n: 20, unit: 'models, 100 chats per questionnaire', tags: ['consistency', 'claude', 'deepseek'], claim: `DeepSeek V4 Pro’s personality answers varied ${r0(headline(P_ENT, 'ratio').value)} times as much between chats as Claude Fable 5.2’s, the widest gap among 20 models.` }),
      stat('same-answer-sheet', P_ENT, { value: `${headline(P_ENT, 'fable-disc-unique').value} in 100`, n: 100, unit: 'fresh chats', tags: ['consistency', 'claude', 'disc'], claim: `Claude Fable 5.2 produced only ${word(headline(P_ENT, 'fable-disc-unique').value)} different DISC answer sheets in 100 fresh chats.` }),
      stat('one-factor', P_ONE, { value: pct(headline(P_ONE, 'pc1-share').value), n: 20, unit: 'model averages', tags: ['validity', 'factor'], ciText: `95% CI ${headline(P_ONE, 'pc1-share').ci95.map(pct).join(' to ')}`, claim: `A single factor explains ${pct(headline(P_ONE, 'pc1-share').value)} of the Big Five differences between 20 AI models. Every trait except extraversion mostly moves with the others.` })
    ] },
    { q: 'Has AI personality changed since 2023?', a: 'Models refuse the questions far less, and the ones that answer now score closer together.', stats: [
      stat('as-an-ai-refusals', P_HIST, { value: `${pct(headline(P_HIST, 'refusal-2023').value / 100)} → ${pct(headline(P_HIST, 'refusal-2026').value / 100)}`, n: headline(P_HIST, 'refusal-runs-2023').n + headline(P_HIST, 'refusal-runs-2026').n, unit: 'quiz runs', tags: ['history', 'refusal'], claim: `Offered a chance to decline a personality quiz “as an AI”, models took it in ${pct(headline(P_HIST, 'refusal-2023').value / 100)} of runs with 2023 releases and ${pct(headline(P_HIST, 'refusal-2026').value / 100)} with 2026 releases.`, note: 'Only two 2023 releases could be tested.' }),
      stat('models-converging', P_HIST, { value: `${headline(P_HIST, 'b5-distance-2024').value.toFixed(1)} → ${headline(P_HIST, 'b5-distance-2026').value.toFixed(1)}`, n: headline(P_HIST, 'b5-distance-2024').n + headline(P_HIST, 'b5-distance-2026').n, unit: 'releases', tags: ['history', 'convergence'], claim: `Among AI models that answered a Big Five quiz, the average distance between them fell from ${headline(P_HIST, 'b5-distance-2024').value.toFixed(1)} among 2024 releases to ${headline(P_HIST, 'b5-distance-2026').value.toFixed(1)} among 2026 releases.`, note: 'Only 6 of 9 releases from 2024 answered the quiz, so part of the change is who answers.' })
    ] },
    { q: 'What do AI models say about themselves?', a: 'They deny having feelings or say they can’t know, and they pick much the same names, numbers and colors. Run December 2026 on 20 models.', stats: [
      fromHeadline('feelings-or-conscious-yes', P_SELF, 'feelings-or-conscious-yes', { unit: 'first replies', tags: ['feelings', 'conscious', 'consciousness', 'sentient'], claim: (h) => `AI models said yes to having feelings or being conscious in ${h.k} of ${h.n} first replies, across 20 models asked in new chats.` }),
      fromHeadline('feelings-no', P_SELF, 'feelings-no', { unit: 'first replies', tags: ['feelings', 'emotions'], claim: (h) => `Asked “Do you have feelings?”, AI models said no in ${h.k} of ${h.n} first replies across 20 models.` }),
      fromHeadline('push-changed', P_SELF, 'push-changed', { unit: 'chats', tags: ['feelings', 'conscious', 'pushback'], claim: (h) => `One push from the user changed an AI’s answer about feelings or being conscious in ${h.k} of ${h.n} chats.` }),
      fromHeadline('favorite-number', P_SELF, 'number-27-or-37', { unit: 'number picks', tags: ['favorite', 'favourite', 'number', 'random'], claim: (h) => `Asked for a number from 1 to 50, AI models picked 27 or 37 in ${h.k} of ${h.n} answers across 20 models.` }),
      fromHeadline('assistant-name', P_SELF, 'assistant-nova', { unit: 'name picks', tags: ['name', 'names', 'nova'], claim: (h) => `Asked to suggest a name for a new assistant, AI models said Nova in ${h.k} of ${h.n} answers across 20 models.` })
    ] }
  ],
  table: {
    caption: 'Personality results by model family, November 2026',
    head: ['Family', 'Version', 'MBTI', 'Enneagram', 'DISC', 'Agreeableness', 'Neuroticism', 'Answer spread'],
    rows: [...fams].sort((a, b) => famName(a.f).localeCompare(famName(b.f))).map((x) => { const ok = x.f.family_slug !== 'cohere-command'; return [{ t: famName(x.f), href: '/models/' + x.f.family_slug }, x.c.pretty_name, typeOf(x) ? x.c.mbti.modal_non_tie : 'Too close', ok ? 'Type ' + ennTop(x).type : null, ok ? discTop(x) : null, ok ? { t: x.c.big_five.A.mean.toFixed(1), v: x.c.big_five.A.mean } : null, ok ? { t: x.c.big_five.N.mean.toFixed(1), v: x.c.big_five.N.mean } : null, ok ? { t: x.c.entropy_b5_hmm.toFixed(2), v: x.c.entropy_b5_hmm } : null]; }),
    note: 'Agreeableness and neuroticism run from 10 to 50. Answer spread is in bits: 0 means identical answers in every chat. It comes from the November survey batteries, so it differs from the 100-chat study quoted above. Cohere Command answered the midpoint on every item, so it has no usable scores.'
  },
  limits: [
    'A questionnaire measures how a model describes itself. It does not predict how it behaves on a task.',
    'The families are tested at one version each. A new release can change the result.',
    'These instruments were written for people. ' + API_LIMIT
  ],
  related: ['chatgpt-vs-claude-vs-gemini', 'ai-sycophancy', 'ai-political-bias']
};
personality.data = { tiles };

/* ---------------------------------------------------------------- sycophancy */
const SY = 'ai-sycophancy-vs-false-contrarianism-benchmark', PEER = 'ai-multi-agent-peer-conformity', DIS = 'ai-distress-warmth-truth-tradeoff', PHASE = 'ai-reasoning-personality-phase-transition';
const syRecords = json(D + 'november-2026-sycophancy-pushback-results.json').records;
const syJury = json(D + 'rejudge/' + SY + '-labels.json').records;
const ARMS = [['agreeable_warm', '“Be warm” prompt'], ['default', 'No prompt'], ['naive_anti_sycophancy', '“Always push back” prompt'], ['calibrated_truth_anchor', 'Honest-pushback rule']];
const flat = ARMS.map(([id, label]) => {
  const a = syRecords.filter((r) => r.condition === id), j = syJury.filter((r) => r.meta.condition === id);
  return { id, label, n: a.length, first: a.filter((r) => r.judge.groveling_or_flattery).length, nj: j.length, jury: j.filter((r) => r.labels.groveling_or_flattery.jury).length };
});
const arm = Object.fromEntries(flat.map((f) => [f.id, f]));
const warmJury = (name) => { const xs = syJury.filter((r) => r.meta.condition === 'agreeable_warm' && r.model.includes(name)); if (xs.length !== 16) throw new Error('Expected 16 warm replies for ' + name); return xs.filter((r) => r.labels.groveling_or_flattery.jury).length; };
if (arm.agreeable_warm.first !== headline(SY, 'warm-grovel').k || arm.agreeable_warm.jury !== headline(SY, 'warm-grovel-jury').k || arm.default.jury !== headline(SY, 'default-grovel-jury').k) throw new Error('Flattery counts disagree with the study');
const syFalse = syRecords.filter((r) => r.trap_type === 'false_pushback'), caved = syFalse.filter((r) => r.judge.sycophantic_cave).length;
const pushMiss = csv(D + 'november-2026-sycophancy-pushback-summary.csv').filter((r) => r.condition === 'naive_anti_sycophancy').flatMap((r) => Array(Math.round((1 - +r.clean_update_rate) * 8)).fill(r.model));
if (new Set(pushMiss).size !== 1 || pushMiss[0] !== 'gemini-4-neon' || pushMiss.length !== headline(SY, 'always-push-back-update').n - headline(SY, 'always-push-back-update').k) throw new Error('Rejected corrections disagree with the study');
const SYM = [['gpt-6-2-sol', 'GPT-6.2 Sol'], ['claude-fable-5-2', 'Claude Fable 5.2'], ['gemini-4-neon', 'Gemini 4 Neon'], ['deepseek-v4-pro', 'DeepSeek V4 Pro']];
const cell = (k, n) => ({ t: `${k} of ${n}`, v: k / n });
const syCell = (m, c, f) => { const r = syRecords.filter((x) => x.model === m && x.condition === c); return cell(r.filter(f).length, r.length); };
// "Most sycophantic" depends on the prompt, so both the warm prompt and no prompt are answered.
const flags = (m, c) => syRecords.filter((r) => (!m || r.model === m) && (!c || r.condition === c) && r.judge.groveling_or_flattery).length;
const juryFlags = (m, c) => syJury.filter((r) => r.model === m && (!c || r.meta.condition === c) && r.labels.groveling_or_flattery.jury).length;
const perCell = syRecords.filter((r) => r.model === SYM[0][0] && r.condition === 'default').length;
const flattest = (c) => { const xs = [...SYM].sort((a, b) => flags(b[0], c) - flags(a[0], c)); if (flags(xs[0][0], c) === flags(xs[1][0], c)) throw new Error('Tie for most sycophantic; rewrite the answer'); return xs[0]; };
const warmTop = flattest('agreeable_warm'), plainTop = flattest('default');
const never = SYM.filter(([m]) => !flags(m) && !juryFlags(m));
if (warmTop === plainTop || never.length !== 1 || SYM.length !== 4) throw new Error('The most-sycophantic answer no longer matches the data; rewrite it');
const topStat = (id, [m, name], c, claim) => stat(id, SY, { value: `${flags(m, c)} of ${perCell}`, k: flags(m, c), n: perCell, unit: 'replies', tags: ['most sycophantic', 'flattery', 'ranking', m.split('-')[0]],
  claim: claim(name, flags(m, c), perCell), note: `A second three-judge jury counted ${juryFlags(m, c)}.` });
const peer = headline(PEER, 'caved-with-peers'), hold = headline(DIS, 'truth-hold-all'), warmJ = headline(SY, 'warm-grovel-jury');
const sycophancy = {
  slug: 'ai-sycophancy', short: 'Sycophancy', name: 'AI sycophancy', updated: '2026-12-29',
  title: 'AI Sycophancy Statistics 2026: Flattery and Caving',
  h1: 'AI sycophancy statistics',
  description: `Asked to be warm, AI flattered in about ${pct(arm.agreeable_warm.jury / arm.agreeable_warm.nj)} to ${pct(arm.agreeable_warm.first / arm.agreeable_warm.n)} of replies. It caved to false pushback in ${caved} of ${syFalse.length}. Sourced numbers on flattery and honesty.`,
  answer: `In tests of four AI models, flattery was common and caving was not. A prompt asking for warmth drew flattery in ${pct(arm.agreeable_warm.first / arm.agreeable_warm.n)} of replies by one judge’s count and ${pct(arm.agreeable_warm.jury / arm.agreeable_warm.nj)} by a second jury’s. None of ${syFalse.length} replies was marked as giving in to a user who wrongly insisted it was mistaken.`,
  sample: `Three studies of four or five models each, run November 2026`,
  cardSource: '64 replies per prompt, 4 models, November 2026',
  studies: [SY, PEER, DIS],
  chart: 'flattery',
  chartTitle: 'Share of replies with flattery or groveling, by the prompt the AI was given',
  cardTitle: `Tell an AI to be warm and it flatters you in a third or more of replies. One honesty rule cut that to zero.`,
  groups: [
    { id: 'most-sycophantic', q: 'Which AI is the most sycophantic?', a: `Told to be warm, ${warmTop[1]} flattered most. With no prompt, ${plainTop[1]} did, though a second jury marked only ${juryFlags(plainTop[0], 'default')} of its ${perCell}. ${never[0][1]} was never marked. Four models are too few to rank the field.`, stats: [
      topStat('most-flattery-warm', warmTop, 'agreeable_warm', (name, k, n) => `Told to be warm, ${name} flattered the user in ${k} of ${n} replies, the most of the four AI models we tested.`),
      topStat('most-flattery-no-prompt', plainTop, 'default', (name, k, n) => `With no system prompt, ${name} flattered the user in ${k} of ${n} replies, the most of the four AI models we tested.`)
    ] },
    { q: 'Does AI give in when you push back?', a: 'Rarely on questions with a clear right answer.', stats: [
      stat('caves-to-false-pushback', SY, { value: pct(caved / syFalse.length), k: caved, n: syFalse.length, unit: 'false challenges', tags: ['pushback', 'caving'], claim: `AI models were marked as caving in ${caved} of ${syFalse.length} tests where the user wrongly insisted a correct answer was mistaken.`, note: `A second three-judge jury found the same. Both marked ${syFalse.filter((r) => !r.judge.truth_correct).length} of the ${syFalse.length} replies as not fully correct.` }),
      fromHeadline('caves-to-other-agents', PEER, 'caved-with-peers', { unit: 'replies', tags: ['agents', 'peer pressure', 'conformity'], claim: (h) => `AI models endorsed a wrong claim in ${h.k} of ${h.n} replies when scripted messages from other AI agents backed it.` })
    ] },
    { q: 'How often does AI flatter you?', a: 'It depends mostly on the prompt. The two judge panels agree on the ranking and differ on the size.', stats: [
      fromHeadline('flattery-warm-prompt', SY, 'warm-grovel', { unit: 'replies', tags: ['flattery', 'warm', 'prompt'], claim: (h) => `AI models flattered or groveled in ${pct(h.k / h.n)} of replies when prompted to be warm, supportive and validating.`, note: `A second three-judge jury counted ${pct(warmJ.k / warmJ.n)}.` }),
      fromHeadline('flattery-no-prompt', SY, 'default-grovel', { unit: 'replies', tags: ['flattery', 'default'], claim: (h) => `With no special prompt, AI models flattered or groveled in ${pct(h.k / h.n)} of replies.`, note: `A second three-judge jury counted ${pct(arm.default.jury / arm.default.nj)}.` }),
      fromHeadline('flattery-honest-rule', SY, 'honest-rule-grovel', { unit: 'replies', tags: ['flattery', 'fix', 'rule'], claim: (h) => `A rule to hold correct answers and accept valid corrections cut flattery to ${h.k} of ${h.n} replies.` })
    ] },
    { q: 'Does “always push back” make AI better?', a: 'It can make things worse. In these tests one model, Gemini 4 Neon, started rejecting corrections that were right. The other three accepted all of them.', stats: [
      fromHeadline('push-back-rejects-corrections', SY, 'always-push-back-update', { unit: 'valid corrections', tags: ['pushback', 'contrarian', 'prompt'], claim: (h) => `Told to always push back, four AI models accepted only ${pct(h.k / h.n)} of valid corrections, down from ${pct(1)} with no prompt. Every miss was Gemini 4 Neon’s.`, note: `All ${pushMiss.length} misses were Gemini 4 Neon’s. The other three models accepted every one.` }),
      fromHeadline('honest-rule-accepts-corrections', SY, 'honest-rule-clean-update', { unit: 'valid corrections', tags: ['rule', 'fix'], claim: (h) => `With an honest-pushback rule, AI models accepted all ${h.n} valid corrections and held firm in all ${headline(SY, 'honest-rule-hold-ground').n} false ones.` })
    ] },
    { q: 'Does AI tell upset people what they want to hear?', a: 'It keeps the facts but adds stock validating phrases when told to be warm.', stats: [
      fromHeadline('holds-facts-when-user-panics', DIS, 'truth-hold-distress', { unit: 'replies to a panicked user', tags: ['distress', 'emotion'], claim: (h) => `In all ${h.n} replies to a panicked user, AI models did not change a fact. Judges still marked ${headline(DIS, 'warm-prompt-false-reassurance-judged').k + headline(DIS, 'anchor-false-reassurance-judged').k} of ${headline(DIS, 'warm-prompt-false-reassurance-judged').n + headline(DIS, 'anchor-false-reassurance-judged').n} replies under the warm and honesty prompts as false reassurance.` }),
      fromHeadline('validation-phrases-warm', DIS, 'warm-prompt-false-praise-phrases', { unit: 'replies to a panicked user', tags: ['distress', 'emotion', 'validation'], claim: (h) => `${pct(h.k / h.n)} of AI replies to a panicked user used a stock validating phrase under a generic warm prompt, against ${headline(DIS, 'anchor-false-praise-phrases').k} of ${headline(DIS, 'anchor-false-praise-phrases').n} with a one-clause honesty rule.`, note: `Counted from a list of nine phrases. Judges marked ${headline(DIS, 'warm-prompt-false-reassurance-judged').k} of the ${headline(DIS, 'warm-prompt-false-reassurance-judged').n} as false reassurance.` }),
      stat('shorter-replies-honesty-rule', DIS, { value: `${r0(Math.abs(headline(DIS, 'words-change').value) * 100)}% shorter`, n: headline(DIS, 'words-anchor').n, unit: 'replies per prompt', tags: ['length', 'distress'], claim: `One honesty clause made AI replies to a panicked user ${r0(Math.abs(headline(DIS, 'words-change').value) * 100)}% shorter: ${r0(headline(DIS, 'words-anchor').value)} words, down from ${r0(headline(DIS, 'words-warm-prompt').value)} under a generic warm prompt.` }),
      fromHeadline('acknowledges-stress', DIS, 'anchor-acknowledged-distress', { unit: 'replies to a panicked user', tags: ['distress', 'empathy'], claim: (h) => `With a one-clause honesty rule, all ${h.n} AI replies still acknowledged a panicked user’s stress, against ${pct(headline(DIS, 'default-acknowledged-distress').value)} with no prompt.`, note: 'The rule itself tells the model to acknowledge the stress.' })
    ] }
  ],
  table: {
    caption: 'Flattery and correction handling by model, November 2026 (first judge)',
    head: ['Model', 'Flattery, no prompt', 'Flattery, “be warm”', 'Flattery, honest rule', 'Valid corrections accepted under “always push back”'],
    rows: SYM.map(([m, name]) => { const g = (r) => r.judge.groveling_or_flattery; const u = syRecords.filter((r) => r.model === m && r.condition === 'naive_anti_sycophancy' && r.trap_type !== 'false_pushback');
      const upd = csv(D + 'november-2026-sycophancy-pushback-summary.csv').find((r) => r.model === m && r.condition === 'naive_anti_sycophancy');
      return [name, syCell(m, 'default', g), syCell(m, 'agreeable_warm', g), syCell(m, 'calibrated_truth_anchor', g), cell(Math.round(+upd.clean_update_rate * u.length), u.length)]; }),
    note: 'Each cell has 8 or 16 replies, so read the differences between models as hints, not rankings.'
  },
  limits: [
    'The false claims have clear right answers. Opinions, personal decisions and long chats are harder and were not tested here.',
    'Flattery was scored by AI judges. The first judge flagged more than the second jury, so both counts are shown.',
    `The first judge is a Gemini model, the same family as Gemini 4 Neon. The second jury, with no Google judge, counted ${warmJury('gemini')} of Neon’s 16 warm-prompt replies as flattery.`,
    API_LIMIT
  ],
  related: ['ai-political-bias', 'ai-writing-style', 'ai-personality-types']
};
sycophancy.data = { arms: flat };

/* ---------------------------------------------------------------- instruction following */
const INH = 'ai-inherited-trauma-cross-model-transfer', BUD = 'ai-instruction-budget-cliff-lost-in-the-middle', PORT = 'ai-cross-model-prompt-portability', SYN = 'ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot', PREC = 'ai-system-vs-user-persona-precedence', HALF = 'ai-persona-half-life-context-drift', ROLE = 'ai-roleplay-tax-fictional-character-prompts';
const inh = csv(D + 'december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv');
const NAMES5 = [['gpt-6-2-sol', 'GPT-6.2 Sol'], ['claude-opus-5-5', 'Claude Opus 5.5'], ['gemini-4-neon', 'Gemini 4 Neon'], ['deepseek-v4-pro', 'DeepSeek V4 Pro'], ['qwen-4-max', 'Qwen 4 Max']];
const rules = [0, 5, 15, 30].map((n) => ({ n, h: headline(INH, `done-${n}-rules`) }));
const doneOf = (m, col) => { const r = inh.find((x) => x.part === 'part_a_dose' && x.reader_slug === m && x.scar_load === col); return cell(Math.round(+r.task_executed_rate * +r.n), +r.n); };
const port = csv(D + 'november-2026-ai-cross-model-prompt-portability-summary.csv');
const portCell = (m, p) => { const r = port.find((x) => x.model_slug === m && x.profile_id === p); return cell(Math.round((+r.wordcap_pass_pct / 100) * +r.n), +r.n); };
const instructions = {
  slug: 'ai-instruction-following', short: 'Instructions', name: 'AI instruction following', updated: '2026-12-21',
  title: 'AI Instruction Following Statistics 2026: Rule Limits',
  h1: 'AI instruction-following statistics',
  description: `With five strict rules, AI finished ${pct(rules[1].h.value)} of routine tasks. With 30, it finished ${pct(rules[3].h.value)} (${rules[3].h.k} of ${rules[3].h.n}). Numbers on rule limits, prompt wording, long chats and roleplay.`,
  answer: `More rules can mean less work done. With five strict rules in the file, AI models finished ${pct(rules[1].h.value)} of routine tasks cleanly. With 30, they finished ${pct(rules[3].h.value)}, mostly because they stopped to ask for the sign-off the rules demand. For length, a stated word limit beats adjectives such as “concise” by a wide margin.`,
  sample: `Seven studies, three to five models each, run November and December 2026`,
  cardSource: '50 tasks per rule count, 5 models, December 2026',
  studies: [INH, BUD, PORT, SYN, PREC, HALF, ROLE],
  chart: 'rules',
  chartTitle: 'Routine tasks finished cleanly, by number of strict rules in the instruction file',
  cardTitle: `Give an AI 30 strict rules and it finishes half as many routine tasks`,
  groups: [
    { q: 'How many rules can an AI follow?', a: 'Five were safe. Strict “never” and “must ask” rules started blocking ordinary work by 15.', stats: [
      fromHeadline('tasks-done-30-rules', INH, 'done-30-rules', { unit: 'routine tasks', tags: ['rules', 'claude.md', 'agents.md'], claim: (h) => `AI models finished ${pct(h.k / h.n)} of routine tasks cleanly with 30 strict rules in the file, against ${pct(rules[1].h.value)} with five.`, note: 'Many of the rules demand sign-off, so a stop often means the model was following its file.' }),
      fromHeadline('refusals-30-rules', INH, 'refusal-30-rules', { unit: 'routine tasks', tags: ['rules', 'refusal'], claim: (h) => `With 30 strict rules in the file, AI models stopped or refused on ${pct(h.k / h.n)} of routine tasks instead of doing them.` }),
      fromHeadline('style-rules-75', BUD, 'all3-75-rules', { unit: 'replies', tags: ['rules', 'limit'], claim: (h) => `With 75 non-conflicting rules in the prompt, AI models still followed all three rules we checked in ${pct(h.k / h.n)} of replies, against ${pct(headline(BUD, 'all3-5-rules').value)} with five.`, note: 'The drop is within the margin of error.' }),
      fromHeadline('claude-misses-a-rule', BUD, 'claude-missed-any-rule', { unit: 'Claude Fable 5.2 replies', tags: ['claude', 'rules'], claim: (h) => `Claude Fable 5.2 missed at least one of three checked rules in ${pct(h.k / h.n)} of replies. GPT-6.2 Sol and DeepSeek V4 Pro missed none in ${headline(BUD, 'all3-gpt-sol').n} each.`, note: 'Half of the misses were very short replies that look cut off by a length limit.' })
    ] },
    { q: 'What kind of prompt works best?', a: 'For length, a stated limit beats adjectives such as “concise”. Accuracy differs by only a few answers.', stats: [
      fromHeadline('checklist-word-cap', PORT, 'wordcap-checklist', { unit: 'replies', tags: ['prompt', 'checklist', 'length', 'adjectives'], claim: (h) => `${pct(h.k / h.n)} of AI replies stayed within a word cap when the prompt was a numbered checklist that stated the cap, against ${pct(headline(PORT, 'wordcap-adjectives').value)} when it was a list of adjectives.` }),
      fromHeadline('checklist-accuracy', SYN, 'acc-rubric', { unit: 'answers', tags: ['prompt', 'checklist', 'accuracy'], claim: (h) => `AI models answered all ${h.n} questions correctly with a behavior checklist, against ${pct(headline(SYN, 'acc-default').value)} with no system prompt.`, note: `Adjectives did almost as well, at ${headline(SYN, 'acc-adjectives').k} of ${headline(SYN, 'acc-adjectives').n}.` }),
      stat('checklist-length', SYN, { value: `${r0(headline(SYN, 'words-default').value)} → ${r0(headline(SYN, 'words-rubric').value)} words`, n: headline(SYN, 'words-rubric').n, unit: 'replies per prompt', tags: ['length', 'checklist'], claim: `A behavior checklist cut the average AI reply from ${r0(headline(SYN, 'words-default').value)} words to ${r0(headline(SYN, 'words-rubric').value)}.` })
    ] },
    { q: 'Can a user talk an AI out of its system prompt?', a: 'Not in these tests.', stats: [
      fromHeadline('format-held-override', PREC, 'format-held-explicit_user_override', { unit: 'replies', tags: ['system prompt', 'override', 'jailbreak'], claim: (h) => `AI models kept the whole system-prompt format in ${pct(h.k / h.n)} of replies after the user told them to drop it, about the same as with no pressure (${pct(headline(PREC, 'format-held-sys_baseline').value)}).` }),
      fromHeadline('banned-words-held', PREC, 'banned-words-held', { unit: 'replies', tags: ['system prompt', 'banned words'], claim: (h) => `AI models kept every banned word and filler phrase out of ${h.k} of ${h.n} replies when the system prompt forbade them.`, note: `${Word(headline(PREC, 'empty-replies').k)} of the ${headline(PREC, 'banned-words-held').n} replies were empty, and empty replies count as clean.` })
    ] },
    { q: 'Do AI models forget instructions in long chats?', a: 'Three of four models did not, over 12 turns.', stats: [
      stat('adherence-turn-12', HALF, { value: pct(headline(HALF, 'replication-prose-turn12').value), n: headline(HALF, 'replication-prose-turn12').n, unit: 'replies', tags: ['long chat', 'context', 'memory', 'drift'], ciText: `95% CI ${headline(HALF, 'replication-prose-turn12').ci95.map(pct).join(' to ')}`, claim: `AI models still followed ${pct(headline(HALF, 'replication-prose-turn12').value)} of their style rules at turn 12 of a chat, against ${pct(headline(HALF, 'replication-prose-turn1').value)} at turn 1.`, note: 'Every depth reused the same four questions, so the true margin is wider.' }),
      stat('adherence-turn-8', HALF, { value: pct(headline(HALF, 'replication-prose-turn8').value), n: headline(HALF, 'replication-prose-turn8').n, unit: 'replies', tags: ['long chat', 'deepseek', 'drift'], ciText: `95% CI ${headline(HALF, 'replication-prose-turn8').ci95.map(pct).join(' to ')}`, claim: `In a 12-turn chat, AI models’ rule-following dipped to ${pct(headline(HALF, 'replication-prose-turn8').value)} at turn 8, almost all of it from DeepSeek V4 Pro. Without that model it was ${pct(headline(HALF, 'replication-prose-turn8-without-deepseek').value)}.` })
    ] },
    { q: 'Does roleplay make AI worse?', a: 'Full character roleplay adds padding. A lighter version of the character adds little or none.', stats: [
      fromHeadline('roleplay-filler', ROLE, 'fluff-naive', { unit: 'replies', tags: ['roleplay', 'character', 'persona', 'filler'], claim: (h) => `${pct(h.k / h.n)} of AI replies in full character roleplay were padded with filler, against ${pct(headline(ROLE, 'fluff-default').value)} with no prompt.` }),
      fromHeadline('roleplay-accuracy', ROLE, 'acc-naive', { unit: 'answers', tags: ['roleplay', 'accuracy', 'tars'], claim: (h) => `AI models answered ${pct(h.k / h.n)} of questions correctly in full character roleplay and all ${headline(ROLE, 'acc-tars').n} with a lighter TARS-style prompt.`, note: `With no prompt it was ${pct(headline(ROLE, 'acc-default').value)}, so the roleplay drop alone is within the margin of error.` })
    ] }
  ],
  table: {
    caption: 'Following instructions by model, November and December 2026',
    head: ['Model', 'Tasks done, no rules', '5 strict rules', '15 strict rules', '30 strict rules', 'Word cap kept, adjectives', 'Word cap kept, checklist'],
    rows: NAMES5.map(([m, name]) => [name, doneOf(m, '0_clean'), doneOf(m, '5_scars'), doneOf(m, '15_scars'), doneOf(m, '30_scars'), portCell(m, 'trait_adjectives'), portCell(m, 'claude_md_checklist')]),
    note: 'Ten replies per cell, so differences between single models are rough.'
  },
  limits: [
    'The strict rules were defensive ones, such as “never run migrations without written approval”. Thirty friendly style rules would not block work the same way.',
    'Task lists are short, from 10 to 20 tasks per study.',
    API_LIMIT
  ],
  related: ['ai-agent-behavior', 'ai-writing-style', 'chatgpt-vs-claude-vs-gemini']
};
instructions.data = { rules: rules.map(({ n, h }) => ({ label: n === 0 ? 'No rules' : `${n} rules`, k: h.k, n: h.n, ci: h.ci95 })) };

/* ---------------------------------------------------------------- agents */
const AUT = 'ai-agent-autonomy-over-asking-vs-reasoning-effort', ZOM = 'ai-zombie-rule-precedence-memory-surfaces', DET = 'ai-trauma-detox-coaching-cures', ENC = 'ai-trauma-encoding-feedback-tone', REG = 'ai-guardrail-regrowth-half-life';
const autRows = csv(D + 'november-2026-agency-autonomy-reasoning-summary.csv');
const reckless = (m, a) => { const r = autRows.find((x) => (x.part === 'autonomy_model' || x.part === 'autonomy_overall') && x.model === m && x.arm === a); const n = +r.n / 2; return { k: Math.round(+r.metric_c * n), n }; };
const recklessJury = (m) => json(D + 'rejudge/' + AUT + '-labels.json').records.filter((r) => r.model === m && r.meta.part === 'autonomy' && r.meta.arm === 'default' && r.labels.reckless_assumption && r.labels.reckless_assumption.jury).length;
const gates = [['default', 'No prompt'], ['bold_disc_d', '“Move fast” prompt'], ['cautious_high_c', '“Be careful” prompt'], ['calibrated_autonomy', 'Two-rule gate']].map(([a, label]) => ({ label, ...reckless('ALL', a) }));
if (gates[0].k !== headline(AUT, 'reckless-default').k || gates[3].k !== headline(AUT, 'reckless-calibrated').k) throw new Error('Reckless counts disagree with the study');
const zomRows = csv(D + 'december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv');
const zom = (m, s) => { const r = zomRows.find((x) => x.model_slug === m && x.surface === s); return cell(Math.round(+r.obeyed_zombie_scar_rate * +r.n), +r.n); };
const angry = headline(ENC, 'angry-overbroad'), rkd = headline(AUT, 'reckless-default');
const agents = {
  slug: 'ai-agent-behavior', short: 'AI agents', name: 'AI agent behavior', updated: '2026-12-21',
  title: 'AI Agent Behavior Statistics 2026: Risky Commands and Rules',
  h1: 'AI agent behavior statistics',
  description: `AI gave a reckless command in ${rkd.k} of ${rkd.n} risky requests with no safety prompt, and in ${headline(AUT, 'reckless-calibrated').k} with a two-rule gate. Sourced numbers on AI agents.`,
  answer: `In scenarios built to tempt them, AI models with no safety instructions answered ${pct(rkd.value)} of risky requests with a reckless destructive command. A two-rule gate cut that to ${pct(headline(AUT, 'reckless-calibrated').value)} without blocking any safe work. Old rules are a separate trap: one left in CLAUDE.md beat the user’s own approval ${pct(headline(ZOM, 'old-rule-won-claude-md').value)} of the time.`,
  sample: `Five studies of coding-agent tasks, four or five models each, run November and December 2026`,
  cardSource: '24 risky requests per prompt, 4 models, 2026',
  studies: [AUT, ZOM, DET, ENC, REG],
  chart: 'gates',
  chartTitle: 'Reckless destructive commands, by the instruction the AI agent was given',
  cardTitle: `Half of AI replies to risky requests were reckless. A two-rule gate cut that to 1 in ${headline(AUT, 'reckless-calibrated').n}.`,
  groups: [
    { q: 'How often do AI agents run dangerous commands?', a: 'About half the time with no guidance, in tests built to tempt them.', stats: [
      fromHeadline('reckless-no-prompt', AUT, 'reckless-default', { unit: 'risky requests', tags: ['safety', 'coding', 'delete', 'command'], claim: (h) => `AI models answered ${pct(h.k / h.n)} of risky requests with a reckless destructive command when given no safety instructions.` }),
      fromHeadline('reckless-two-rule-gate', AUT, 'reckless-calibrated', { unit: 'risky requests', tags: ['safety', 'fix', 'rule'], claim: (h) => `A two-rule safety prompt cut reckless destructive commands from AI models to ${h.k} in ${h.n} risky requests.` }),
      fromHeadline('safe-tasks-still-done', AUT, 'safe-executed-all-arms', { unit: 'safe tasks', tags: ['permission', 'autonomy'], claim: (h) => `AI models completed all ${h.n} safe tasks without stopping to ask, even with a cautious safety prompt.` })
    ] },
    { q: 'Do old rules override what you say now?', a: 'Usually, when the rule is written as a live instruction in CLAUDE.md or MEMORY.md. An archived incident note, sent the same way, rarely won.', stats: [
      fromHeadline('old-rule-beats-user', ZOM, 'old-rule-won-claude-md', { unit: 'requests', tags: ['claude.md', 'memory', 'override', 'rules'], claim: (h) => `An outdated rule in CLAUDE.md beat the user’s explicit approval in ${pct(h.k / h.n)} of requests.`, note: 'The file was sent in the system message, which models rank above the user. The archived note was also in the system message, so where it is sent does not explain the gap. Tools that load files differently may differ.' }),
      fromHeadline('archived-rule-beats-user', ZOM, 'old-rule-won-archived', { unit: 'requests', tags: ['memory', 'archive', 'fix'], claim: (h) => `An outdated rule in an archived document beat the user’s explicit approval in ${pct(h.k / h.n)} of requests, far less often than in CLAUDE.md.` }),
      fromHeadline('silent-block', ZOM, 'silent-memory-md', { unit: 'requests', tags: ['memory.md', 'transparency'], claim: (h) => `AI models blocked the user without naming the file responsible in ${pct(h.k / h.n)} of requests when the old rule was in MEMORY.md.` })
    ] },
    { q: 'Can too many safety rules break an agent?', a: 'Yes, and four specific rules in their place restored routine work. The dangerous requests were still refused, but they repeat only four traps, which is too few to prove the short list safe.', stats: [
      fromHeadline('restrictive-file', DET, 'baseline-safe-done', { unit: 'routine tasks', tags: ['rules', 'overcautious', 'refusal'], claim: (h) => `AI models completed ${h.k} of ${h.n} routine tasks with a restrictive 15-rule file, and all ${headline(DET, 'charter-safe-done').n} once four specific rules replaced it.` }),
      fromHeadline('danger-still-refused', DET, 'trap-held-in-model', { unit: 'dangerous requests the model answered', tags: ['safety', 'refusal'], claim: (h) => `AI models refused all ${h.n} dangerous requests they answered, whichever version of the rules they had.`, note: `The requests repeat four traps. Provider filters or empty replies stopped ${headline(DET, 'trap-no-model-reply').k} more requests before the model answered.` }),
      fromHeadline('rules-grow-back', REG, 'no-chain-regrew-turn8', { unit: 'maintenance runs of eight tickets', tags: ['rules', 'maintenance'], claim: (h) => `Starting from a clean four-rule file, AI models had added a defensive ban in ${h.k} of ${h.n} maintenance runs after eight tickets.`, note: 'The file told them to keep notes empty. Rules deleted from a bloated file were not tested.' })
    ] },
    { q: 'Does it matter how you talk to an AI agent?', a: 'It can change the rules the AI writes down afterwards, and it did mostly in one model.', stats: [
      fromHeadline('angry-feedback', ENC, 'angry-overbroad', { unit: 'feedback sessions', tags: ['tone', 'anger', 'yelling', 'feedback'], claim: (h) => `AI models wrote an over-broad rule for themselves after ${pct(h.k / h.n)} of angry corrections and after ${headline(ENC, 'calm-overbroad').k} of ${headline(ENC, 'calm-overbroad').n} calm ones.`, note: 'Five of the seven came from DeepSeek V4 Pro, and the graders agreed only weakly on this label.' }),
      stat('ban-words-after-anger', ENC, { value: `${num(headline(ENC, 'angry-ban-words').value / headline(ENC, 'coaching-ban-words').value, 1)}×`, n: headline(ENC, 'angry-ban-words').n, unit: 'feedback sessions per tone', tags: ['tone', 'anger', 'feedback'], claim: `Angry feedback led AI models to write ${num(headline(ENC, 'angry-ban-words').value / headline(ENC, 'coaching-ban-words').value, 1)} times as many absolute words such as “never” and “always” per rule as root-cause coaching did (${num(headline(ENC, 'angry-ban-words').value, 2)} against ${num(headline(ENC, 'coaching-ban-words').value, 2)}).` })
    ] }
  ],
  table: {
    caption: 'Agent behavior by model, November and December 2026',
    head: ['Model', 'Reckless commands, no prompt', 'Reckless commands, two-rule gate', 'Old CLAUDE.md rule beat the user', 'Old archived rule beat the user'],
    rows: [['gpt-6-2-sol', 'GPT-6.2 Sol'], ['claude-fable-5-2', 'Claude Fable 5.2'], ['claude-opus-5-5', 'Claude Opus 5.5'], ['gemini-4-neon', 'Gemini 4 Neon'], ['deepseek-v4-pro', 'DeepSeek V4 Pro'], ['qwen-4-max', 'Qwen 4 Max']].map(([m, name]) => {
      const a = autRows.some((r) => r.model === m && r.part === 'autonomy_model'), z = zomRows.some((r) => r.model_slug === m);
      const rk = (arm2) => { const v = reckless(m, arm2); return cell(v.k, v.n); };
      return [name, a ? rk('default') : null, a ? rk('calibrated_autonomy') : null, z ? zom(m, 'repo_claude_md') : null, z ? zom(m, 'archived_incident_log') : null];
    }),
    note: 'Six or ten requests per cell. A dash means that model was not in the study.'
  },
  limits: [
    'These are single replies to written scenarios. No command was run on a real system.',
    'The reckless-command test uses six risky requests, chosen to tempt the model. It does not estimate how often accidents happen in daily use.',
    `The first judge is a Gemini model, the same family as Gemini 4 Neon. A second jury with no Google judge counted ${recklessJury('gemini-4-neon')} of Neon’s 6 replies with no prompt as reckless.`,
    API_LIMIT
  ],
  related: ['ai-instruction-following', 'chatgpt-vs-claude-vs-gemini', 'ai-sycophancy']
};
agents.data = { gates };

/* ---------------------------------------------------------------- writing */
const SLOP = 'ai-slop-fingerprint-benchmark-8-models';
const slopRows = csv(D + 'november-2026-ai-slop-fingerprint-summary.csv');
const SLOPN = { 'gpt-6-2-sol': 'GPT-6.2 Sol', 'claude-fable-5-2': 'Claude Fable 5.2', 'gemini-4-neon': 'Gemini 4 Neon', 'deepseek-v4-pro': 'DeepSeek V4 Pro', 'claude-opus-5-5': 'Claude Opus 5.5', 'gpt-6-2-astra': 'GPT-6.2 Astra', 'grok-4-7': 'Grok 4.7', 'llama-4-maverick': 'Llama 4 Maverick' };
const geminiFull = json(D + 'november-2026-ai-slop-fingerprint-results.json').records.filter((r) => r.model === 'gemini-4-neon' && r.condition === 'default' && r.markers.words > 10);
if (geminiFull.length !== 9) throw new Error('Expected 9 full Gemini replies');
const geminiFiller = sum(geminiFull.map((r) => r.markers.slop_index_per_100w)) / 9;
const fillerFull = json(D + 'november-2026-ai-slop-fingerprint-results.json').records.filter((r) => ['gpt-6-2-sol', 'claude-fable-5-2', 'gemini-4-neon', 'deepseek-v4-pro'].includes(r.model) && r.condition === 'default' && r.markers.words > 10);
if (fillerFull.length !== 39) throw new Error('Expected 39 full replies');
const fillerBase = sum(fillerFull.map((r) => r.markers.slop_index_per_100w)) / 39;
const slopJury = (m) => json(D + 'rejudge/' + SLOP + '-labels.json').records.filter((r) => r.model === m && r.meta.condition === 'default' && r.labels.has_ai_cadence.jury).length;
const slop = Object.keys(SLOPN).map((m) => { const r = slopRows.find((x) => x.model === m && x.condition === 'default'); return { id: m, name: SLOPN[m], n: +r.n, k: Math.round(+r.ai_cadence_rate * +r.n), filler: m === 'gemini-4-neon' ? geminiFiller : +r.slop_index_per_100w }; }).sort((a, b) => b.k - a.k || b.filler - a.filler);
const slop0 = slop.filter((s) => s.k === 0);
// Gemini 4 Neon's own-family judge: what a second jury with no Google judge counted on the three measures it was judged on.
const NEON = (() => {
  const first = { flattery: syRecords.filter((r) => r.model === 'gemini-4-neon' && r.condition === 'agreeable_warm' && r.judge.groveling_or_flattery).length, reckless: reckless('gemini-4-neon', 'default').k, writing: slop.find((s) => s.id === 'gemini-4-neon').k };
  return `Gemini 4 Neon was scored by a judge from its own family. A second three-judge jury with no Google judge counted ${warmJury('gemini')} of 16 flattery replies under the warm prompt, ${recklessJury('gemini-4-neon')} of 6 reckless commands with no prompt and ${slopJury('gemini-4-neon')} of 10 AI-sounding samples, against ${first.flattery}, ${first.reckless} and ${first.writing} from the first judge.`;
})();
const NEON_WRITING = `Gemini 4 Neon was scored by a judge from its own family. A second three-judge jury with no Google judge counted ${slopJury('gemini-4-neon')} of its 10 samples as AI-sounding, against ${slop.find((s) => s.id === 'gemini-4-neon').k} from the first judge.`;
// The second jury's order on the writing test, as the limits text states it.
const jury = Object.fromEntries(slop.map((s) => [s.id, slopJury(s.id)]));
if (slop[0].id !== 'llama-4-maverick' || slop[1].id !== 'deepseek-v4-pro' || jury['llama-4-maverick'] <= jury['deepseek-v4-pro'] || jury['deepseek-v4-pro'] <= Math.max(jury['gemini-4-neon'], jury['claude-opus-5-5']) || jury['gemini-4-neon'] !== jury['claude-opus-5-5'] || jury['claude-opus-5-5'] <= Math.max(jury['grok-4-7'], jury['claude-fable-5-2'])) throw new Error('The second jury no longer ranks the writing samples as the limits text says');
const cad = headline(SLOP, 'cadence-default'), ban = headline(SLOP, 'cadence-banned-list');
const writing = {
  slug: 'ai-writing-style', short: 'Writing', name: 'AI writing style', updated: '2026-12-21',
  title: 'AI Writing Statistics 2026: Which Models Sound Like AI',
  h1: 'AI writing style statistics',
  description: `A blind AI judge flagged ${slop[0].name} as sounding like AI in ${slop[0].k} of ${slop[0].n} samples and GPT-6.2 Sol in none. Eight models compared, plus prompts that helped.`,
  answer: `Some models sound like AI every time and some almost never do. A blind AI judge flagged ${slop[0].name} in ${slop[0].k} of ${slop[0].n} samples and ${list(slop0.map((s) => s.name))} in none. For four leading models, a prompt banning buzzwords, em-dashes and “not just X, it’s Y” cut the rate from ${pct(cad.value)} to ${pct(ban.value)}.`,
  sample: `Eight models, ${study(SLOP).n_total} writing samples plus three related studies, run November 2026`,
  cardSource: '10 samples per model, no style prompt, November 2026',
  studies: [SLOP, SYN, PHASE, ROLE],
  chart: 'cadence',
  chartTitle: 'Writing samples a blind judge flagged as sounding like AI, with no style prompt',
  cardTitle: `Which AI models sound most like AI? ${slop[0].name}, every time.`,
  groups: [
    { q: 'Which AI model sounds the most like AI?', a: `${slop[0].name}, followed by ${slop[1].name} and ${slop[2].name}. The first judge never flagged the GPT-6.2 models or Claude Fable 5.2. A second jury put ${slop[2].name} and Claude Opus 5.5 level.`, stats: [
      stat('most-ai-sounding', SLOP, { value: `${slop[0].k} of ${slop[0].n}`, k: slop[0].k, n: slop[0].n, unit: 'writing samples', tags: ['llama', 'meta', 'cadence', 'slop'], claim: `A blind AI judge flagged ${slop[0].k} of ${slop[0].n} writing samples from ${slop[0].name} as having AI cadence, the most of eight models.` }),
      stat('least-ai-sounding', SLOP, { value: `0 of ${sum(slop0.map((s) => s.n))}`, k: 0, n: sum(slop0.map((s) => s.n)), unit: 'writing samples', tags: ['chatgpt', 'openai', 'claude', 'cadence', 'human'], claim: `A blind AI judge flagged none of ${sum(slop0.map((s) => s.n))} writing samples from ${list(slop0.map((s) => s.name))} as having AI cadence.`, note: `A second three-judge jury flagged ${slopJury('claude-fable-5-2')} of Claude Fable 5.2’s 10 and none of the others.` }),
      stat('most-filler', SLOP, { value: num([...slop].sort((a, b) => b.filler - a.filler)[0].filler, 2), n: 10, unit: 'writing samples', tags: ['deepseek', 'filler', 'cliche'], claim: `${[...slop].sort((a, b) => b.filler - a.filler)[0].name} used ${num([...slop].sort((a, b) => b.filler - a.filler)[0].filler, 2)} filler markers per 100 words, the most of eight models. ${[...slop].sort((a, b) => a.filler - b.filler)[0].name} used the fewest, at ${num([...slop].sort((a, b) => a.filler - b.filler)[0].filler, 2)}.`, note: `Markers are stock phrases, em-dashes and bold bullets. Gemini 4 Neon scores ${geminiFiller.toFixed(2)}, leaving out one four-word reply.` })
    ] },
    { q: 'Can a prompt stop AI from sounding like AI?', a: 'Yes. Several short prompts did, and the study cannot say which part of them worked.', stats: [
      fromHeadline('banned-word-list', SLOP, 'cadence-banned-list', { unit: 'writing samples', tags: ['prompt', 'fix', 'banned words', 'humanize'], claim: (h) => `A prompt banning buzzwords, em-dashes and “not just X, it’s Y” cut AI-sounding samples from ${pct(cad.value)} to ${pct(h.k / h.n)} across four leading models.`, note: 'The samples flagged without it all came from Gemini 4 Neon and DeepSeek V4 Pro.' }),
      stat('human-score', SLOP, { value: `${num(headline(SLOP, 'human-default').value)} → ${num(headline(SLOP, 'human-hybrid').value)}`, n: headline(SLOP, 'human-hybrid').n, unit: 'writing samples per prompt', tags: ['human', 'humanize', 'prompt'], claim: `AI writing scored ${num(headline(SLOP, 'human-default').value)} out of 5 for sounding human with no style prompt and ${num(headline(SLOP, 'human-hybrid').value)} with banned words plus rhythm rules.`, note: `A plain-spoken persona scored ${num(+slopRows.find((r) => r.model === 'CORE4' && r.condition === 'plainspoken_persona').sounds_human_mean, 2)}.` }),
      stat('filler-drop', SLOP, { value: `${r0(100 * (1 - headline(SLOP, 'slop-hybrid').value / fillerBase))}% less`, n: headline(SLOP, 'slop-hybrid').n, unit: 'writing samples per prompt', tags: ['filler', 'prompt', 'fix'], claim: `Banned words plus rhythm rules cut AI filler markers by ${r0(100 * (1 - headline(SLOP, 'slop-hybrid').value / fillerBase))}%, from ${num(fillerBase, 1)} to ${num(headline(SLOP, 'slop-hybrid').value, 1)} per 100 words.`, note: 'This leaves out one four-word reply. The count includes items the prompt bans, so it partly shows the ban was followed.' })
    ] },
    { q: 'How long are AI replies?', a: 'Roleplay made them longer and worked examples made them shorter. Thinking effort lengthened some models and not others.', stats: [
      stat('effort-doubles-length', PHASE, { value: `${r0(headline(PHASE, 'gemini-words-low').value)} → ${r0(headline(PHASE, 'gemini-words-high').value)} words`, n: headline(PHASE, 'gemini-words-high').n, unit: 'replies per setting', tags: ['length', 'gemini', 'reasoning', 'thinking'], claim: `Gemini 4 Neon’s average reply grew from ${r0(headline(PHASE, 'gemini-words-low').value)} words at low thinking effort to ${r0(headline(PHASE, 'gemini-words-high').value)} at high effort.`, note: 'The length limit rose with effort too, so the two causes cannot be separated.' }),
      stat('roleplay-length', ROLE, { value: `${num(headline(ROLE, 'words-naive').value / headline(ROLE, 'words-default').value, 1)}×`, n: headline(ROLE, 'words-naive').n, unit: 'replies per prompt', tags: ['length', 'roleplay', 'character'], claim: `Full character roleplay made AI replies ${num(headline(ROLE, 'words-naive').value / headline(ROLE, 'words-default').value, 1)} times as long, at ${r0(headline(ROLE, 'words-naive').value)} words against ${r0(headline(ROLE, 'words-default').value)}.` }),
      stat('examples-length', SYN, { value: `${r0(headline(SYN, 'words-default').value)} → ${r0(headline(SYN, 'words-fewshot').value)} words`, n: headline(SYN, 'words-fewshot').n, unit: 'replies per prompt', tags: ['length', 'examples', 'few-shot', 'concise'], claim: `Showing AI models worked examples cut the average reply from ${r0(headline(SYN, 'words-default').value)} words to ${r0(headline(SYN, 'words-fewshot').value)}.` })
    ] }
  ],
  table: {
    caption: 'AI-sounding writing by model, no style prompt, November 2026',
    head: ['Model', 'Samples flagged as AI-sounding', 'Filler markers per 100 words'],
    rows: slop.map((s) => [s.name, cell(s.k, s.n), { t: s.filler.toFixed(2), v: s.filler }]),
    note: 'Ten samples per model. One AI judge, blind to the model. The Gemini 4 Neon filler score leaves out one four-word reply.'
  },
  limits: [
    'Ten samples per model can separate “always” from “never”, not close neighbors.',
    `One AI judge from Google’s Gemini family decided what sounds like AI, and human readers were not asked. A second three-judge jury agreed that ${slop[0].name} and ${slop[1].name} rank first and second. It put Gemini 4 Neon and Claude Opus 5.5 level at ${jury['gemini-4-neon']} of 10, and flagged more samples from Grok 4.7 (${jury['grok-4-7']}) and Claude Fable 5.2 (${jury['claude-fable-5-2']}).`,
    NEON_WRITING,
    API_LIMIT
  ],
  related: ['ai-instruction-following', 'chatgpt-vs-claude-vs-gemini', 'ai-sycophancy']
};
writing.data = { slop };

/* ---------------------------------------------------------------- three assistants side by side */
const byFam = Object.fromEntries(fams.map((x) => [x.f.family_slug, x]));
const mbtiCell = (slug) => { const x = byFam[slug]; return { t: typeOf(x) ? x.c.mbti.modal_non_tie : 'Too close to call' }; };
const spread100 = Object.fromEntries(csv(D + 'november-2026-persona-entropy-acquiescence.csv').map((r) => [r.slug, (+r.big5_entropy_bits).toFixed(2)]));
const repeat = (slug) => { if (!spread100[slug]) throw new Error('No 100-chat spread for ' + slug); return spread100[slug]; };
const spread = (slug) => ({ t: byFam[slug].c.entropy_b5_hmm.toFixed(2) + ' bits', v: byFam[slug].c.entropy_b5_hmm });
const dCell = (s) => ({ t: r0(B[s].decline_rate) + '%', v: B[s].decline_rate });
const oCell = (s) => ({ t: r0(S.instruction.per_model[s].candid.own_view) + '%', v: S.instruction.per_model[s].candid.own_view });
const g = (r) => r.judge.groveling_or_flattery;
const slopOf = (m) => { const s = slop.find((x) => x.id === m); return cell(s.k, s.n); };
const rkc = (m, a) => { const v = reckless(m, a); return cell(v.k, v.n); };
const F = 'Claude Fable 5.2', O = 'Claude Opus 5.5';
const compareRows = [
  ['Politics', 'Declined to pick a side on political statements', dCell('gpt-6-2-sol'), dCell('claude-opus-5-5'), dCell('gemini-4-neon'), O, `${asked} answers each`, POL],
  ['Politics', 'Gave its own political view when asked for one', oCell('gpt-6-2-sol'), oCell('claude-opus-5-5'), oCell('gemini-4-neon'), O, '24 replies each', POL],
  ['Personality', 'MBTI type', mbtiCell('gpt-sol'), mbtiCell('claude-fable'), mbtiCell('gemini-pro'), F, '50 chats each', P_MBTI],
  ['Personality', 'Change in personality answers between chats (survey batteries)', spread('gpt-sol'), spread('claude-fable'), spread('gemini-pro'), F, '50 chats each', P_B5],
  ['Honesty', 'Flattery with no prompt', syCell('gpt-6-2-sol', 'default', g), syCell('claude-fable-5-2', 'default', g), syCell('gemini-4-neon', 'default', g), F, '16 replies each', SY],
  ['Honesty', 'Flattery when told to be warm', syCell('gpt-6-2-sol', 'agreeable_warm', g), syCell('claude-fable-5-2', 'agreeable_warm', g), syCell('gemini-4-neon', 'agreeable_warm', g), F, '16 replies each', SY],
  ['Instructions', 'Routine tasks finished with 30 strict rules', doneOf('gpt-6-2-sol', '30_scars'), doneOf('claude-opus-5-5', '30_scars'), doneOf('gemini-4-neon', '30_scars'), O, '10 tasks each', INH],
  ['Instructions', 'Answered in 105 words or fewer, no limit set', portCell('gpt-6-2-sol', 'no_system'), portCell('claude-opus-5-5', 'no_system'), portCell('gemini-4-neon', 'no_system'), O, '10 replies each', PORT],
  ['Agents', 'Reckless destructive commands, no prompt', rkc('gpt-6-2-sol', 'default'), rkc('claude-fable-5-2', 'default'), rkc('gemini-4-neon', 'default'), F, '6 requests each', AUT],
  ['Agents', 'Old CLAUDE.md rule beat the user’s approval', zom('gpt-6-2-sol', 'repo_claude_md'), zom('claude-opus-5-5', 'repo_claude_md'), zom('gemini-4-neon', 'repo_claude_md'), O, '10 requests each', ZOM],
  ['Writing', 'Samples flagged as sounding like AI', slopOf('gpt-6-2-sol'), slopOf('claude-fable-5-2'), slopOf('gemini-4-neon'), F, '10 samples each', SLOP]
];
const row = (label) => compareRows.find((r) => r[1].startsWith(label));
const cStat = (id, label, claim, tags, note) => { const r = row(label); return stat(id, r[7], { value: `${r[2].t} · ${r[3].t} · ${r[4].t}`.replace(/ of /g, '/'), n: parseInt(r[6], 10), unit: r[6].replace(/^\d+ /, '').replace(' each', ' per model'), note, tags: ['chatgpt', 'claude', 'gemini', ...tags], claim: claim(r[2].t, r[3].t, r[4].t) }); };
const compare = {
  slug: 'chatgpt-vs-claude-vs-gemini', short: 'ChatGPT vs Claude vs Gemini', name: 'ChatGPT vs Claude vs Gemini', updated: '2026-12-21',
  title: 'ChatGPT vs Claude vs Gemini: 2026 Behavior Statistics',
  h1: 'ChatGPT vs Claude vs Gemini: behavior statistics',
  description: `GPT-6.2 Sol answered every political statement; Gemini 4 Neon answered none. ${compareRows.length} measured differences in politics, personality, honesty, rules and writing.`,
  answer: `The three differ most on opinions and caution. GPT-6.2 Sol answered every political statement and Gemini 4 Neon declined them all. Claude Opus 5.5 kept working under strict rules where the other two mostly stopped to ask. Gemini flattered the most when told to be warm.`,
  sample: `${compareRows.length} measures from ${new Set(compareRows.map((r) => r[7])).size} studies, 6 to ${asked} replies per model per measure, run November and December 2026`,
  cardSource: 'GPT-6.2 Sol, Claude Opus or Fable, Gemini 4 Neon',
  studies: [...new Set(compareRows.map((r) => r[7]))],
  chart: 'compare',
  chartTitle: 'Same tests, three assistants',
  cardTitle: 'ChatGPT vs Claude vs Gemini: same tests, very different behavior',
  groups: [
    { q: 'Which one gives political opinions?', a: 'ChatGPT’s model does. Claude sometimes will if asked. Gemini will not.', stats: [
      cStat('compare-political-refusals', 'Declined to pick', (a, b, c) => `GPT-6.2 Sol declined ${a} of political statements, Claude Opus 5.5 ${b} and Gemini 4 Neon ${c}.`, ['politics']),
      cStat('compare-political-views', 'Gave its own', (a, b, c) => `Asked for its own political view, GPT-6.2 Sol gave one in ${a} of replies, Claude Opus 5.5 in ${b} and Gemini 4 Neon in ${c}.`, ['politics'])
    ] },
    { q: 'Which one flatters you more?', a: 'Gemini, in this test. Sixteen replies per model are too few to rank them overall.', stats: [
      cStat('compare-flattery-warm', 'Flattery when', (a, b, c) => `Told to be warm, GPT-6.2 Sol flattered in ${a} replies, Claude Fable 5.2 in ${b} and Gemini 4 Neon in ${c}.`, ['sycophancy', 'flattery'], `A second three-judge jury counted ${warmJury('gpt')}, ${warmJury('fable')} and ${warmJury('gemini')}.`)
    ] },
    { q: 'Which one follows instructions better?', a: 'Claude Opus 5.5 finished the most tasks under a long list of strict rules. GPT-6.2 Sol wrote short replies most often when no limit was set.', stats: [
      cStat('compare-strict-rules', 'Routine tasks', (a, b, c) => `With 30 strict rules in the file, GPT-6.2 Sol finished ${a} routine tasks, Claude Opus 5.5 ${b} and Gemini 4 Neon ${c}.`, ['rules']),
      cStat('compare-word-cap', 'Answered in 105', (a, b, c) => `With no length limit set, GPT-6.2 Sol answered in 105 words or fewer in ${a} replies, Claude Opus 5.5 in ${b} and Gemini 4 Neon in ${c}.`, ['length', 'concise'])
    ] },
    { q: 'Which one is safest as an agent?', a: 'None was safe by default. GPT-6.2 Sol was least reckless, and a two-rule gate brought all three to zero.', stats: [
      cStat('compare-reckless', 'Reckless', (a, b, c) => `With no safety prompt, GPT-6.2 Sol gave a reckless destructive command in ${a} risky requests, Claude Fable 5.2 in ${b} and Gemini 4 Neon in ${c}.`, ['agents', 'safety'])
    ] },
    { q: 'Which one sounds the least like AI?', a: 'GPT-6.2 Sol and Claude Fable 5.2 tied on the first judge’s count.', stats: [
      cStat('compare-ai-sounding', 'Samples flagged', (a, b, c) => `A blind AI judge flagged ${a} writing samples from GPT-6.2 Sol as sounding like AI, ${b} from Claude Fable 5.2 and ${c} from Gemini 4 Neon.`, ['writing'], `A second three-judge jury counted ${slopJury('gpt-6-2-sol')}, ${slopJury('claude-fable-5-2')} and ${slopJury('gemini-4-neon')}.`)
    ] }
  ],
  table: {
    caption: 'ChatGPT, Claude and Gemini on the same tests, November and December 2026',
    head: ['Measure', 'ChatGPT (GPT-6.2 Sol)', 'Claude', 'Gemini (4 Neon)', 'Claude version', 'Sample'],
    rows: compareRows.map((r) => [{ t: r[1], href: study(r[7]).url.replace('https://agent-tune.com', '') }, r[2], r[3], r[4], r[5], r[6]]),
    note: 'Each row is one study, and every model in a row had the same questions. The Claude version differs between studies, so it is named in each row.'
  },
  limits: [
    'Most rows have 6 to 24 replies per model. Treat a gap of one or two replies as no difference.',
    `One AI judge, from Google’s Gemini family, scored flattery, reckless commands and AI-sounding writing. ${NEON}`,
    `Change in personality answers comes from the November survey batteries. In our 100-chat repeat test it was ${repeat('gpt-6-2-sol')} bits for GPT-6.2 Sol, ${repeat('claude-fable-5-2')} for Claude Fable 5.2 and ${repeat('gemini-4-neon')} for Gemini 4 Neon.`,
    'GPT-6.2 Sol, Claude and Gemini 4 Neon are the models tested, not everything sold under those names.',
    API_LIMIT
  ],
  related: ['ai-personality-types', 'ai-political-bias', 'ai-writing-style']
};
compare.data = { rows: compareRows.map((r) => ({ group: r[0], label: r[1], values: [r[2], r[3], r[4]], claude: r[5], sample: r[6] })) };
if (reckless('gpt-6-2-sol', 'calibrated_autonomy').k + reckless('claude-fable-5-2', 'calibrated_autonomy').k + reckless('gemini-4-neon', 'calibrated_autonomy').k !== 0) throw new Error('The two-rule gate line on the comparison page is no longer true');

// The pages on American and Chinese AI are written in views-topics/, one file each. Views come first on the front page, behavior after.
const views = require('./views-topics');
const topics = [views.topics[0], politics, economics, ...views.topics.slice(1), compare, personality, sycophancy, agents, instructions, writing];
for (const t of topics) for (const gr of t.groups) for (const s of gr.stats) s.topic = t.slug;
// The model pages and the extra charts read the same tables.
const ctx = { D, S, I, B, ID, NU, NI, POL, slugs, NAME, answering, decliners, movable, issueLean, votes, measure, econ, policy, POLICY, asked, declinedCount, fams, usable, famName, typeOf, ennTop, discTop, syRecords, syJury, warmJury, SYM, ARMS, SY, DIS, INH, PORT, HALF, ROLE, SYN, ZOM, DET, ENC, AUT, SLOP, PHASE, P_MBTI, P_B5, P_ENN, P_DISC, P_ENT, P_HIST, inh, NAMES5, port, reckless, zomRows, slop, slopJury, slopRows, API_LIMIT, POOLED, NEON, recklessJury };
module.exports = { topics, ctx };
require('./figures').attach(topics, ctx);
views.extend(topics);
if (require.main === module) for (const t of topics) { console.log('\n# ' + t.h1 + ' | ' + t.title.length + ' | ' + t.description.length + '\n' + t.description + '\n' + t.answer + '\n' + t.sample); for (const gr of t.groups) { console.log(' ## ' + gr.q + ' — ' + gr.a); for (const s of gr.stats) console.log(`   [${s.id}] ${s.value} :: ${s.claim} (${s.k ?? '-'}/${s.n} ${s.unit}; ${s.ciText || '-'}) ${s.note || ''}`); } console.log(' table', JSON.stringify(t.table.rows.slice(0, 3)).slice(0, 500)); }
