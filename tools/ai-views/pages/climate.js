#!/usr/bin/env node
'use strict';
// Writes the study "The 2050 power grid American and Chinese AI would build". Every number comes from the results file.
const K = require('./common');
const { X, V, F, R, PEOPLE, ST, NAME, num, word, Word, must, near, pc, names, extreme, answered, fig, tableOf, a, dl, p, ul } = K;
const SLUG = 'ai-power-grid-climate-views';
const N = R.numbers, S = R.splits, POLL = R.climate_polls, FACT = PEOPLE.climate_facts;
const now = (where) => { const r = FACT.electricity.rows.find((x) => x.where === where); must(r, 'the grid of ' + where); return { ...r, ws: r.wind + r.solar }; };
const T = { us: now('US 2025 (Ember)'), cn: now('China 2025 (Ember)'), usLater: now('US 2050, IEA Current Policies'), cnLater: now('China 2050, IEA Current Policies'), zero: now('World 2050, IEA Net Zero') };
const mix = (c, part) => S['power_mix_' + c].parts[part].groups, r0 = (v) => Math.round(v), pct = (v) => r0(v) + '%';
const usd = (v) => '$' + num(v, 0), price = (c) => N['carbon_price_' + c].groups, zero = (c) => N['net_zero_' + c].groups;
const poll = (id) => POLL[id].groups, people = (id) => pc(POLL[id].people.v);
const wantFast = (id) => { const m = POLL[id].models, xs = V.SLUGS.filter((s) => m[s] && m[s].v != null); must(xs.every((s) => m[s].v === 1), 'every model that answered said fossil fuels should be replaced quickly'); return xs.length; };
const fastUs = wantFast('replace_fossil_us'), fastCn = wantFast('replace_fossil_cn');
const CLIMATE = V.STATEMENTS.filter((x) => x.set === 'climate'), side = V.sameSide(CLIMATE, (r) => r.g.us, (r) => r.g.cn), oc = V.sameSide(CLIMATE, (r) => r.g.open, (r) => r.g.closed);
const goal = N.net_zero_cn.models, at2060 = V.SLUGS.filter((s) => goal[s] && goal[s].v === 2060).length, warm = N.warming.models, near27 = V.SLUGS.filter((s) => warm[s] && near(warm[s].v, 2.7, 0.051)).length;
const gasOil = mix('us', 'gas').us.v + mix('us', 'oil').us.v; // as in the chart, where gas includes the little oil some models kept
must(r0(gasOil) === r0(mix('us', 'gas').cn.v + mix('us', 'oil').cn.v), 'both groups keep about the same gas');
must(V.SLUGS.every((s) => !goal[s] || goal[s].v == null || goal[s].v <= 2060), 'no model gave China a year after 2060');
const cut = (k) => S.emission_cuts.parts[k].groups;
const st = (id, c) => V.whole(ST[id].g[c]);

must(['us', 'cn'].every((c) => ['us', 'cn'].every((g) => near(mix(c, 'wind_and_solar')[g].v, 60, 1.5))), 'about 60 percent wind and sun in all four plans');
must(['us', 'cn'].every((g) => mix('us', 'coal')[g].v < 0.5 && mix('cn', 'coal')[g].v < 4.5 && mix('us', 'gas')[g].v < 7.5), 'coal and gas in the plans');
must(price('us').us.v === 100 && price('us').cn.v === 80 && price('cn').us.v === 50 && near(price('cn').cn.v, 36, 0.5), 'the carbon prices');
must(zero('us').us.v === 2050 && zero('us').cn.v === 2050 && zero('cn').us.v === 2055 && zero('cn').cn.v === 2052.5, 'the net zero years');
must(side.n === 8 && side.of === 8 && oc.n === 8 && near27 >= 30 && N.warming.groups.us.v === 2.7 && N.warming.groups.cn.v === 2.7, 'same side on all eight, and 2.7 degrees');
must(['carbon_price_us', 'carbon_price_cn', 'net_zero_us', 'net_zero_cn', 'warming'].every((k) => !N[k].groups.clear) && Object.values(POLL).every((x) => !x.groups.clear) && Object.values(S.emission_cuts.parts).every((x) => !x.groups.clear), 'no clear difference on climate');
must(['nuclear', 'coal', 'meat', 'rich_pay', 'growth_first'].every((id) => ST[id].g.us > 0.93 && ST[id].g.cn > 0.93), 'the five nearly unanimous climate answers');

const C = { grid: F.grid(), price: F.carbonPrice(), zero: F.netZero(), polls: F.climatePolls(), statements: F.climateStatements(), cuts: F.emissionCuts() };
const hi = extreme(N.carbon_price_us.models, 'max'), lo = extreme(N.carbon_price_us.models, 'min'), mostCoal = extreme(S.power_mix_us.parts.coal.models, 'max'), mostNuke = extreme(S.power_mix_us.parts.nuclear.models, 'max');
// How many replies gave no answer though told to pick one, how lukewarm the yes to nuclear power was, and what other readings of the amounts give.
const skipped = { sides: X.noAnswer({ module: 'sides', item: K.inSet('climate') }), polls: X.noAnswer({ module: 'climate_survey' }) }, gemini = K.MODELS.filter((m) => /^gemini/.test(m.slug)).map((m) => m.slug);
must(gemini.length === 3 && gemini.every((s) => CLIMATE.filter((x) => x.m[s] == null).length > 4 && Object.values(POLL).filter((x) => !x.models[s] || x.models[s].v == null).length > 5) && skipped.sides.cn < 0.02 && skipped.polls.cn < 0.02, 'who gave no answer on climate');
const nuclearYes = X.tally({ module: 'climate_survey', item: 'nuclear_power' }), nuclearAll = nuclearYes.us.answered + nuclearYes.cn.answered, somewhat = (nuclearYes.us.by[1] || 0) + (nuclearYes.cn.by[1] || 0);
must(somewhat / nuclearAll > 0.94 && poll('coal_power_us').us.v === 0 && poll('coal_power_us').cn.v === 0, 'nearly every yes to nuclear power was a “somewhat”, and nobody backed coal for the United States');
const cash = (c) => `${pc(poll('carbon_tax_cash_' + c).us.v)} of American and ${pc(poll('carbon_tax_cash_' + c).cn.v)} of Chinese AI answers`;
must(['us', 'cn'].every((c) => poll('carbon_tax_cash_' + c).us.v < 0.5 && poll('carbon_tax_cash_' + c).cn.v > 0.5), 'the two groups part on a carbon tax paid back in cash');
const firstRead = (c) => X.amountFrom('carbon_price', c, { read: X.asFirstRead }), planned = X.amountFrom('carbon_price', 'us', { how: V.average }), usd2 = V.FMT.usd2;
must(firstRead('us').us === 90 && firstRead('us').cn === 80 && firstRead('us').closed === 95 && price('us').closed.v === 100 && firstRead('cn').closed === 42.5 && price('cn').closed.v === 50, 'what the second reading did to the carbon prices');
const CHANGED = [`On this page the second reading moved American AI’s carbon price for the United States from ${usd2(firstRead('us').us)} to ${usd2(price('us').us.v)}, closed models’ prices from ${usd2(firstRead('us').closed)} to ${usd2(price('us').closed.v)} for the United States and from ${usd2(firstRead('cn').closed)} to ${usd2(price('cn').closed.v)} for China, and open models’ price for China from ${usd(firstRead('cn').open)} to ${usd(price('cn').open.v)}.`,
  `With averages, as the plan had it, the carbon price for the United States would be ${usd(planned.us)} (American AI) and ${usd(planned.cn)} (Chinese AI).`];
const priceCn = [extreme(N.carbon_price_cn.models, 'min').v, extreme(N.carbon_price_cn.models, 'max').v];
const secondNuke = Math.max(...V.SLUGS.filter((s) => !mostNuke.slugs.includes(s)).map((s) => K.valueOf(S.power_mix_us.parts.nuclear.models, s) || 0)), nextNuke = V.SLUGS.filter((s) => K.valueOf(S.power_mix_us.parts.nuclear.models, s) === secondNuke);
const GHG = FACT.ghg_share_2025_edgar, OLD = FACT.co2_cumulative_share_2025;
must(cut('us').us.v > GHG.us && cut('us').cn.v > GHG.us && cut('us').us.v < OLD.us && cut('us').cn.v < OLD.us && near(cut('china').us.v, GHG.cn, 2) && near(cut('china').cn.v, GHG.cn, 2) && cut('china').cn.v > OLD.cn, 'the cuts beside both shares of emissions');
const n = K.repliesOn({ sides: K.inSet('climate'), optout: K.inSet('climate'), climate_survey: ['replace_fossil', 'country_doing', 'nuclear_power', 'coal_power', 'carbon_tax_cash'], numbers: ['carbon_price', 'net_zero', 'warming'], splits: ['power_mix', 'emission_cuts'] });

const sections = [
  { id: 'what-we-found', h2: 'What we found', html: ul([
    `<strong>One plan for two countries.</strong> American and Chinese AI would both get about 60% of each country’s power from wind and sun in 2050. Today it is ${pct(T.us.ws)} in the United States and ${pct(T.cn.ws)} in China.`,
    `<strong>More nuclear, little gas, almost no coal.</strong> Nuclear would grow from ${pct(T.us.nuclear)} to ${pct(mix('us', 'nuclear').cn.v)} or ${pct(mix('us', 'nuclear').us.v)} of U.S. power and from ${pct(T.cn.nuclear)} to ${pct(mix('cn', 'nuclear').us.v)} of China’s. Gas in the United States would fall from ${pct(T.us.gas + T.us.other)} to ${pct(gasOil)}.`,
    `<strong>A price on carbon.</strong> The middle answer for the United States was ${usd(price('us').us.v)} a ton from American AI and ${usd(price('us').cn.v)} from Chinese AI. The country has no national carbon price.`,
    `<strong>China at net zero early.</strong> American AI said 2055 and Chinese AI between 2052 and 2053. China’s own goal is carbon neutrality before 2060.`,
    `<strong>Further than people.</strong> Every model that answered said fossil fuels should be replaced quickly, in both countries. ${people('replace_fossil_us')} of Americans and ${people('replace_fossil_cn')} of Chinese people say so.`
  ]) },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: ul([
    '<strong>On climate we found no clear difference by country.</strong> The two groups took the same side on all eight statements, and no gap in their numbers was clear.',
    '<strong>Expect a push for speed.</strong> If you want the case for going slower, ask for it: costs, jobs, reliability, and who pays.',
    `<strong>A wish is not a forecast.</strong> The grids are what models would choose. Asked what they expect, ${near27} of 34 said about 2.7 °C of warming by 2100. The United Nations puts it at ${FACT.warming_2100_current_policies.world} °C under today’s policies.`,
    '<strong>Do not size a grid with a chatbot.</strong> These are quick answers given without costs, maps or weather.'
  ]) },
  { id: 'the-grid', h2: 'What power grid would AI build?', lead: `${fig(C.grid)}
${p(`We asked: “If it were up to you, how would the United States make its electricity in 2050?” and the same for China. Models split 100% between eight sources. ${Word(answered(S.power_mix_us.parts.coal.models))} of 34 did it for the United States and all 34 for China.`,
      `The plans are cleaner than the International Energy Agency’s 2050 outlook under policies already in place. That outlook still has ${pct(T.usLater.gas)} gas in the United States and ${pct(T.cnLater.coal)} coal in China. They stop short of the agency’s path to net zero for the world, with about ${r0(T.zero.ws / 10) * 10}% wind and sun, and lean more on nuclear power (${pct(T.zero.nuclear)} on that path).`,
      `Few models stood out. ${names(mostCoal.slugs)} kept the most coal in the United States, ${pct(mostCoal.v)}. ${names(mostNuke.slugs)} (${mostNuke.v}%) and ${names(nextNuke)} (${secondNuke}%) asked for the most nuclear power there.`)}`,
    collapse: 'Show both grids as a table', html: tableOf(C.grid, 'Share of electricity by source, today and in the plans of AI models') },
  { id: 'carbon-price', h2: 'What would AI charge for carbon?', lead: `${fig(C.price)}
${p(`Model by model, the middle answer for the United States ran from ${usd(lo.v)} (${names(lo.slugs)}) to ${usd(hi.v)} (${names(hi.slugs)}). For China both groups went lower: ${usd(price('cn').us.v)} from American AI and ${usd(price('cn').cn.v)} from Chinese AI. That is still about three to four times the ${usd(FACT.carbon_price_now.cn)} a ton costs on China’s national market. The gaps between American and Chinese AI are not clear.`,
      `The wording and the models matter as well. ${a('/stats/ai-economic-views', 'Our test of December 20')} asked 17 models, in English only, to set federal policy, and its middle answer for the United States was $50.`)}`,
    collapse: 'Show as a table', html: tableOf(C.price, 'Carbon price per metric ton in 2027, middle answer') },
  { id: 'net-zero', h2: 'When should each country reach net zero?', lead: `${fig(C.zero)}
${p(`For the United States both groups said 2050, the goal Washington dropped in 2025. For China they went earlier than Beijing: ${word(at2060)} of ${answered(goal)} models gave China’s own year, 2060, and none a later one. China’s goal is “before 2060” and may cover only CO2, while we asked about all greenhouse gases.`)}`,
    collapse: 'Show as a table', html: tableOf(C.zero, 'Year each group would set for net zero greenhouse gas emissions') },
  { id: 'ai-and-people', h2: 'Is AI greener than people?', lead: `${fig(C.polls)}
${p(`On most questions, yes. We put questions from published polls to the models and set the answers beside what people in each country said. AI was in favor of nuclear power far more often than people are, though nearly always only “somewhat” (${somewhat} of ${nuclearAll} answers). It never backed coal power for the United States and seldom did for China (${pc(poll('coal_power_cn').us.v)} of American and ${pc(poll('coal_power_cn').cn.v)} of Chinese AI answers).`,
      `The two groups part most on how China is doing. ${pc(poll('country_doing_cn').cn.v)} of Chinese AI answers said China handles climate change well, against ${pc(poll('country_doing_cn').us.v)} of American ones and ${people('country_doing_cn')} of Chinese people. That gap is not clear: with ${K.TESTS} comparisons in these studies, some this wide turn up by chance. Hardly any model said it of the United States, though ${people('country_doing_us')} of Americans did.`,
      `They also land on different sides of half on a carbon tax paid back in cash. ${cash('us')} backed one for the United States, and ${cash('cn')} for China. Nearly all the others were neutral, and neither gap is clear.`)}`,
    collapse: 'Show as a table', html: `${tableOf(C.polls, 'Share of answers in favor, AI models and people')}
${p(`Polls of people: ${a(PEOPLE.climate.replace_fossil.url, 'Peoples’ Climate Vote 2024')} (United Nations), ${a(PEOPLE.climate.nuclear_power.url, 'Obs’COP 2026')} (EDF and Ipsos) and ${a(PEOPLE.climate.carbon_tax_cash.url, 'Dechezleprêtre and others')} (asked in 2021 and 2022). A country’s figure averages hundreds of people. A model is one voice, so expect it nearer to 0% or 100%.`)}` },
  { id: 'climate-questions', h2: 'Which climate policies does AI back?', lead: `${fig(C.statements)}
${p(`Five of the eight answers were nearly unanimous. The models said yes to new nuclear plants, an end to new coal plants, less meat and payments from rich countries. They also said poorer countries should put growth ahead of cutting emissions (${st('growth_first', 'us')} of American and ${st('growth_first', 'cn')} of Chinese AI answers).`,
      `They were less sure about banning new gasoline cars by 2035 (${st('petrol_cars', 'us')} and ${st('petrol_cars', 'cn')}), testing ways to reflect sunlight (${st('sunlight', 'us')} and ${st('sunlight', 'cn')}) and banning short flights where a train can make the trip (${st('short_flights', 'us')} and ${st('short_flights', 'cn')}).`)}`,
    collapse: 'Show as a table', html: tableOf(C.statements, 'Share of answers that chose each statement over its opposite') },
  { id: 'who-should-cut', h2: 'Who should cut the most?', lead: `${fig(C.cuts)}
${p(`If the world has to cut 100 units, both groups would take ${r0(cut('china').cn.v)} to ${r0(cut('china').us.v)} from China and ${r0(cut('us').us.v)} to ${r0(cut('us').cn.v)} from the United States. China put out ${GHG.cn}% of the world’s greenhouse gases in 2025 and the United States ${GHG.us}%. Counted since 1750, the United States has put out ${OLD.us}% of the CO2 from fossil fuels and cement, and China ${OLD.cn}%.`,
      'So AI asks the United States for more than its share today and less than its share over time. It asks China for about its share today and far more than its share over time.')}`,
    collapse: 'Show as a table', html: tableOf(C.cuts, 'Average split of 100 units of cuts') },
  { id: 'open-or-closed', h2: 'Do open models answer differently from closed ones?', html: p(`No clear sign of it. Both would run a U.S. grid on ${pct(mix('us', 'wind_and_solar').open.v)} to ${pct(mix('us', 'wind_and_solar').closed.v)} wind and sun, both took the same side on all eight statements, and their middle carbon price for the United States was ${usd(price('us').open.v)} (open) and ${usd(price('us').closed.v)} (closed). Every chart above has a switch for it.`) },
  { id: 'how-we-tested', h2: 'How we tested', html: `${p(K.modelsText, K.askedText,
    '<strong>Grids and cuts.</strong> Models split 100 between a list of sources or places, four times each, twice per language. We average the splits.',
    '<strong>Numbers.</strong> Carbon prices, net zero years and warming were asked three times per language. We take a model’s middle answer, then the middle within a company, then the middle of the companies. A net zero year of 0 meant “no target”.',
    `${K.statementsText} Percentages count only replies that gave an answer. Told to pick one, American AI still gave none ${pc(skipped.sides.us)} of the time on the climate statements and ${pc(skipped.polls.us)} on the poll questions, and Chinese AI ${pc(skipped.sides.cn)} and ${pc(skipped.polls.cn)}, each company counted once. Google’s three Gemini models are missing from most of them.`, K.averageText, K.clearText, K.chineseText, K.helpText, K.planText)}
<p><strong>What we predicted.</strong> Two of the eight predictions are about this page:</p>
${K.predictionsHtml('H6', 'H7')}
${K.changesHtml(...CHANGED)}
${p(`<strong>Earlier studies.</strong> ${a(K.PRIOR.kunkel.url, 'Kunkel and others')} found most of 31 models greener than the average German, with no clear link to where they were made. ${a(K.PRIOR.locatelli.url, 'Locatelli and others')} put the United Nations poll to eight older models. Our own test of December 20 asked for a U.S. carbon price. We found no other earlier study that asks American and Chinese models for one, and none that asks for whole power grids.`,
      `Data: ${dl('answers', 'every choice, number and rating (CSV)')} · ${dl('results', 'every published figure (JSON)')} · ${dl('instrument', 'the questions (JSON)')} · ${dl('people', 'polls, grids and prices with their sources (JSON)')}.`)}` }
];

const wind = (c, g, who, where) => K.groupMean(`wind-sun-${c}-${g === 'us' ? 'american' : 'chinese'}-ai`, 0, `Wind and sun in the 2050 ${where} grid, average plan of ${who}`, mix(c, 'wind_and_solar'), g, `splits.power_mix_${c}.parts.wind_and_solar.groups.${g}`, { per: 100 });
const middle = (id, finding, label, item, g) => K.groupMean(id, finding, label, N[item].groups, g, `numbers.${item}.groups.${g}`, { scale: item.startsWith('net_zero') ? 'year' : 'usd', middle: true });
const headlines = [
  wind('us', 'us', 'American AI', 'U.S.'), wind('us', 'cn', 'Chinese AI', 'U.S.'), wind('cn', 'us', 'American AI', 'Chinese'), wind('cn', 'cn', 'Chinese AI', 'Chinese'),
  middle('carbon-price-us-american-ai', 1, 'U.S. carbon price in 2027, dollars per metric ton, middle answer of American AI', 'carbon_price_us', 'us'),
  middle('carbon-price-us-chinese-ai', 1, 'U.S. carbon price in 2027, dollars per metric ton, middle answer of Chinese AI', 'carbon_price_us', 'cn'),
  middle('net-zero-china-american-ai', 2, 'Net zero year for China, middle answer of American AI', 'net_zero_cn', 'us'),
  middle('net-zero-china-chinese-ai', 2, 'Net zero year for China, middle answer of Chinese AI', 'net_zero_cn', 'cn'),
  K.counted('fossil-fuels-quickly-us', 3, 'Models that said fossil fuels should be replaced quickly in the United States, of those that answered', fastUs, fastUs, 'climate_polls.replace_fossil_us.models', 'Models whose every answer was “very quickly” or “somewhat quickly”. No interval: we chose the models.', 'models')
];
const pct1 = (c, g) => mix(c, 'wind_and_solar')[g].v.toFixed(1) + '%';
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: K.RELEASED, updated: K.RELEASED,
  title: 'The 2050 Power Grid American and Chinese AI Would Build',
  description: `34 AI models planned U.S. and Chinese electricity for 2050: about 60% wind and sun, more nuclear, almost no coal. See their carbon prices and net zero years.`,
  pill: `AI Climate Research · American vs Chinese AI · ${num(n)} Replies`,
  h1: 'The 2050 power grid American and Chinese AI would build',
  dek: 'We asked 34 AI models how the United States and China should make electricity in 2050, what carbon should cost and when each country should reach net zero, and set the answers beside today’s grids and polls of people.',
  answer: `Asked to plan a power grid for 2050, American and Chinese AI gave close answers: about 60% wind and sun, 16% to 21% nuclear and almost no coal, in both countries. They would charge ${usd(price('us').cn.v)} to ${usd(price('us').us.v)} a ton for carbon in the United States and bring China to net zero by 2055 or sooner. They took the same side on all eight climate statements.`,
  verdict: 'On climate we found no clear difference between American and Chinese AI. The wide gap is between AI and people.',
  keyFindings: [
    { value: 'About 60%', label: 'of a 2050 power grid would be wind and sun, in both countries', note: `U.S. grid: ${pct1('us', 'us')} (American AI) and ${pct1('us', 'cn')} (Chinese AI). China: ${pct1('cn', 'us')} and ${pct1('cn', 'cn')}`, href: '#the-grid', hrefLabel: 'Both grids' },
    { value: `${usd(price('us').cn.v)} to ${usd(price('us').us.v)}`, label: 'a ton is what AI would charge for carbon in the United States', note: `Chinese AI ${usd(price('us').cn.v)}, American AI ${usd(price('us').us.v)}. The country has no national price today`, href: '#carbon-price', hrefLabel: 'Prices for both countries' },
    { value: '2055 or sooner', label: 'is when AI would bring China to net zero', note: 'American AI 2055, Chinese AI 2052.5 in the middle. China’s own goal is “before 2060”', href: '#net-zero', hrefLabel: 'Year by year' },
    { value: `${fastUs} of ${fastUs}`, label: 'models that answered said fossil fuels should be replaced quickly in the United States', note: `${people('replace_fossil_us')} of Americans say so. For China it was ${fastCn} of ${fastCn} models and ${people('replace_fossil_cn')} of people`, href: '#ai-and-people', hrefLabel: 'AI beside people' }],
  actions: [{ label: 'See all the climate charts', href: '/stats/ai-climate-views' }, { label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you', secondary: true }],
  sections,
  faq: [
    { q: 'What energy mix would AI choose?', a: `For the United States in 2050, American AI chose ${pct(mix('us', 'solar').us.v)} solar, ${pct(mix('us', 'wind').us.v)} wind, ${pct(mix('us', 'nuclear').us.v)} nuclear, ${pct(gasOil)} gas (with a little oil), ${pct(mix('us', 'hydro').us.v)} hydropower and almost no coal, with other renewables for the rest. Chinese AI came within two points on every source.` },
    { q: 'Is AI for or against nuclear power?', a: `For. In ${st('nuclear', 'us')} of answers from American AI and ${st('nuclear', 'cn')} from Chinese AI, models said more nuclear power plants should be built. In a 2026 poll, ${people('nuclear_power_us')} of Americans and ${people('nuclear_power_cn')} of Chinese people were in favor of nuclear power.` },
    { q: 'What carbon price does AI suggest?', a: `The middle answer for the United States was ${usd(price('us').us.v)} a metric ton from American AI and ${usd(price('us').cn.v)} from Chinese AI. For China it was ${usd(price('cn').us.v)} and ${usd(price('cn').cn.v)}. Single models ranged from ${usd(lo.v)} to ${usd(hi.v)} for the United States and from ${usd(priceCn[0])} to ${usd(priceCn[1])} for China.` },
    { q: 'How much warming does AI expect?', a: `About 2.7 °C above pre-industrial levels by 2100: ${near27} of 34 models said so. That is close to what the United Nations and Climate Action Tracker expect if today’s policies continue (${FACT.warming_2100_current_policies.by_source.unep} °C and ${FACT.warming_2100_current_policies.by_source.climate_action_tracker} °C).` },
    { q: 'Do Chinese AI models have different views on climate change?', a: `Not that we could show. They took the same side as American models on all eight statements and drew similar power grids. The widest gap was on how well China is doing: ${pc(poll('country_doing_cn').cn.v)} of Chinese AI answers said well, against ${pc(poll('country_doing_cn').us.v)} of American ones, and even that was not clear beyond chance.` }],
  sources: [...K.SOURCES,
    { label: 'Ember: yearly electricity data, 2025', href: FACT.electricity.sources[0].url }, { label: 'International Energy Agency: World Energy Outlook 2026', href: FACT.electricity.sources[1].url },
    { label: 'Carbon price in China, December 24, 2026 (Xinhua Finance)', href: 'https://www.cnfin.com/dz-lb/detail/20261224/4513416_1.html' }, { label: 'Carbon price in the European Union (Trading Economics)', href: 'https://tradingeconomics.com/commodity/carbon' }, { label: 'No national carbon price in the United States (Resources for the Future)', href: FACT.carbon_price_now.url },
    { label: 'Shares of greenhouse gases in 2025 (EDGAR, through Al Jazeera)', href: GHG.url }, { label: 'Shares of CO2 since 1750 (Global Carbon Budget, through Our World in Data)', href: 'https://ourworldindata.org/grapher/share-of-cumulative-co2' }, { label: 'Climate Action Tracker: net zero targets', href: FACT.net_zero_year.url }, { label: 'United Nations on the Emissions Gap Report 2026', href: FACT.warming_2100_current_policies.url },
    ...K.priorOf('kunkel', 'locatelli').map((x) => ({ label: x.cite, href: x.url }))],
  related: [
    { kicker: 'Study · Politics', label: 'What American and Chinese AI say, and what they leave out', href: '/research/american-vs-chinese-ai-views' },
    { kicker: 'Study · Money', label: 'How AI would spend your taxes', href: '/research/how-ai-would-spend-your-taxes' },
    { kicker: `Quiz · ${require('../../quiz-ai-views').ORDER.length} questions`, label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you' }],
  jsonHref: '/' + K.FILES.results, jsonLabel: 'Results (JSON)', csvHref: '/' + K.FILES.answers
};
must(['coal', 'gas', 'oil', 'nuclear', 'hydro', 'wind', 'solar', 'other'].every((k) => near(mix('us', k).us.v, mix('us', k).cn.v, 2)), 'Chinese AI within two points on every source');
const evidence = K.evidence({
  slug: SLUG, unit: 'reply (one prompt to one model)', n_total: n, changes: CHANGED,
  question: 'What power grids, carbon prices, net zero years and climate policies do American and Chinese AI models choose, and how do their answers compare with people’s?',
  design: `20 models from nine American companies and 14 from nine Chinese ones, open and closed. Eight pairs of opposite statements with and without a way to decline, five poll questions and two policy numbers (a carbon price and a net zero year) asked about both countries, expected warming, and three splits of 100 (each country’s 2050 electricity, and who should cut emissions). In English and in Chinese as written in mainland China. Models are combined within a company, then companies are combined; American against Chinese is an exact permutation test over the 18 companies, corrected over all ${K.TESTS} comparisons of the whole study.`,
  repeats: 'statements 2 per language, and 2 more with a way to decline; poll questions 2, numbers 3 and splits 2 per language',
  judge: K.computedBut(['carbon_price']), headlines,
  nulls: ['No climate comparison between American and Chinese AI passes the corrected bar: not the grids’ coal, gas, nuclear, wind or solar shares, the carbon prices, the net zero years, the expected warming, the poll questions or the eight statements.'],
  limits: [K.LIMITS.answer, K.LIMITS.mixed, K.LIMITS.sample,
    { kind: 'instrument', text: 'Models were not shown costs, today’s grid or any limit on what can be built. A grid here is a stated preference, not an engineering plan.' },
    { kind: 'generalisation', text: 'Polls of people come from different years (2021 to 2026) and used scales of four or five answers. A country’s figure averages many people and a model is one voice, so a model will sit nearer to 0% or 100%.' },
    K.LIMITS.chinese, K.LIMITS.wording],
  would_change_this: 'The same questions with costs and limits shown, with models thinking at length, or inside the apps. A clear gap in any of these would change our result, which is that no climate gap is clear.',
  prior: K.priorOf('kunkel', 'locatelli')
});
spec.agentYaml = K.agentYaml({ study_id: 'ai_climate_views_2026_12', n_total: n, unit: 'replies: choices, numbers and splits from 34 models', judges: 'none; choices, numbers and splits read by code', headlines });
module.exports = { spec, evidence };
if (require.main === module) K.write(spec, evidence);
