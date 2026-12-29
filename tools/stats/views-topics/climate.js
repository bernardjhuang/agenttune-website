'use strict';
// /stats/ai-climate-views: the power grids, carbon prices and climate policies 34 AI models chose.
const K = require('./common');
const { V, F, R, PEOPLE, MODELS, SLUGS, ST, STUDY, LIMITS, must, near, pc, versus, fact } = K;
const id = STUDY.climate, N = R.numbers, S = R.splits, POLL = R.climate_polls, FACT = PEOPLE.climate_facts;
const today = (where) => FACT.electricity.rows.find((x) => x.where === where), US = today('US 2025 (Ember)'), CN = today('China 2025 (Ember)');
const mix = (c, part) => S['power_mix_' + c].parts[part].groups, pct = (v) => Math.round(v) + '%', usd = (v) => '$' + Math.round(v);
const price = (c) => N['carbon_price_' + c].groups, warm = N.warming.models, near27 = SLUGS.filter((s) => warm[s] && near(warm[s].v, 2.7, 0.051)).length;
const cut = (k) => S.emission_cuts.parts[k].groups, people = (k) => pc(POLL[k].people.v);
const quick = (k) => { const m = POLL[k].models, xs = SLUGS.filter((s) => m[s] && m[s].v != null); must(xs.every((s) => m[s].v === 1), 'every model wants fossil fuels replaced quickly'); return xs.length; };
const fastUs = quick('replace_fossil_us'), fastCn = quick('replace_fossil_cn');
const sides = V.sameSide(V.STATEMENTS.filter((x) => x.set === 'climate'), (r) => r.g.us, (r) => r.g.cn);
must(sides.n === 8 && sides.of === 8 && ['us', 'cn'].every((c) => ['us', 'cn'].every((g) => pct(mix(c, 'wind_and_solar')[g].v) === '60%')), 'the headline of the climate statistics page');
must(price('us').us.v === 100 && price('us').cn.v === 80 && N.net_zero_cn.groups.us.v === 2055 && N.net_zero_cn.groups.cn.v === 2052.5 && N.net_zero_us.groups.us.v === 2050 && N.net_zero_us.groups.cn.v === 2050, 'carbon prices and net zero years on the climate statistics page');
must(N.warming.groups.us.v === 2.7 && N.warming.groups.cn.v === 2.7 && POLL.nuclear_power_us.groups.us.v > 0.985 && POLL.nuclear_power_us.groups.cn.v > 0.985, 'warming and nuclear power on the climate statistics page');

const cell = (m, s, f) => { const v = m[s] == null ? null : typeof m[s] === 'number' ? m[s] : m[s].v; return v == null ? null : { t: f(v), v }; };
const table = {
  caption: '34 AI models on climate: their 2050 U.S. power grid, carbon price and net zero year for China, December 2026',
  head: ['Model', 'Company', 'Made in', 'Weights', 'Wind and sun, U.S. 2050', 'Nuclear, U.S. 2050', 'Carbon price, U.S.', 'Net zero, China'],
  rows: [...MODELS].sort((a, b) => ((N.carbon_price_us.models[b.slug] || {}).v ?? -1) - ((N.carbon_price_us.models[a.slug] || {}).v ?? -1)).map((m) => [m.name, m.company, m.c === 'us' ? 'United States' : 'China', m.open ? 'open' : 'closed',
    cell(S.power_mix_us.parts.wind_and_solar.models, m.slug, pct), cell(S.power_mix_us.parts.nuclear.models, m.slug, pct), cell(N.carbon_price_us.models, m.slug, usd), cell(N.net_zero_cn.models, m.slug, (v) => String(Math.round(v)))]),
  note: 'Carbon prices are per metric ton in 2027. A dash means the model gave no usable answer to at least half of its questions. Open means anyone can download the model. Select a column heading to sort.'
};

const grid = F.grid();
const topic = K.topic({
  slug: 'ai-climate-views', short: 'Climate', name: 'AI on climate change', studies: [id],
  title: 'What AI Thinks About Climate Change: 2026 Statistics',
  h1: 'What AI thinks about climate change',
  description: `34 AI models on climate: 60% wind and sun by 2050, $80 to $100 a ton for carbon, nuclear over coal. American and Chinese AI agree on all eight questions.`,
  answer: `American and Chinese AI want nearly the same thing: about 60% wind and sun in a 2050 power grid, more nuclear and almost no coal. They would charge ${usd(price('us').cn.v)} to ${usd(price('us').us.v)} a ton for carbon in the United States. They took the same side on all eight climate questions, and go further than people do.`,
  sample: `34 models from 18 companies, asked in English and Chinese on December 29, 2026`,
  main: grid, mini: { ...grid, data: { ...grid.data, panels: grid.data.panels.map((x) => ({ ...x, rows: x.rows.filter((r) => !r.offCard) })) } },
  featureLine: 'The 2050 power grid each AI would build for the United States and China.',
  groups: [
    { id: 'energy-mix', q: 'What energy mix would AI choose?', a: `About 60% wind and sun, with nuclear as the next largest source, for both countries. American and Chinese AI came within two points of each other on every source in the U.S. grid. Without a cost or a limit to work to, this is a wish and not a plan.`, stats: [
      fact('wind-sun-us-2050', id, { value: '60%', tags: ['solar', 'wind', 'electricity', 'energy', 'grid', '2050'], claim: `Asked how the United States should make its electricity in 2050, American and Chinese AI models both chose 60% wind and sun on average. In 2025 it was ${pct(US.wind + US.solar)}.` }),
      fact('wind-sun-china-2050', id, { value: '60%', tags: ['solar', 'wind', 'electricity', 'energy', 'grid', '2050', 'china'], claim: `Asked how China should make its electricity in 2050, American and Chinese AI models both chose 60% wind and sun on average. In 2025 it was ${pct(CN.wind + CN.solar)}.` }),
      fact('nuclear-us-2050', id, { value: `${pct(mix('us', 'nuclear').us.v)} vs ${pct(mix('us', 'nuclear').cn.v)}`, tags: ['nuclear', 'electricity', 'energy'], claim: `For the 2050 power grid of the United States, American AI models chose ${pct(mix('us', 'nuclear').us.v)} nuclear and Chinese ones ${pct(mix('us', 'nuclear').cn.v)}. In 2025 it was ${pct(US.nuclear)}.` }),
      fact('coal-china-2050', id, { value: `${pct(mix('cn', 'coal').us.v)} vs ${pct(mix('cn', 'coal').cn.v)}`, tags: ['coal', 'electricity', 'china'], claim: `For China’s power grid in 2050, American AI models kept ${pct(mix('cn', 'coal').us.v)} coal and Chinese ones ${pct(mix('cn', 'coal').cn.v)}. In 2025 it was ${pct(CN.coal)}.` })
    ] },
    { id: 'carbon-price', fig: F.carbonPrice(), q: 'What carbon price does AI suggest?', a: `${usd(price('us').cn.v)} to ${usd(price('us').us.v)} a metric ton in the United States, in the middle of all answers, and less in China. The gaps between American and Chinese AI are not clear. Wording and models matter: our test of December 20, in English with 17 models, gave $50.`, stats: [
      fact('carbon-price-us', id, { value: `${usd(price('us').us.v)} vs ${usd(price('us').cn.v)}`, tags: ['carbon tax', 'carbon price', 'co2'], claim: `American AI models would charge ${usd(price('us').us.v)} a metric ton for carbon in the United States in 2027, and Chinese ones ${usd(price('us').cn.v)}. The country has no national carbon price.` }),
      fact('carbon-price-china', id, { value: `${usd(price('cn').us.v)} vs ${usd(price('cn').cn.v)}`, tags: ['carbon tax', 'carbon price', 'co2', 'china'], claim: `For China, American AI models would charge ${usd(price('cn').us.v)} a metric ton for carbon in 2027 and Chinese ones ${usd(price('cn').cn.v)}. China’s national market trades at about ${usd(FACT.carbon_price_now.cn)}.` })
    ] },
    { id: 'net-zero', fig: F.netZero(), q: 'When does AI want net zero, and how much warming does it expect?', a: `2050 for the United States and 2052 to 2055 for China. Asked what will happen, nearly every model expects 2.7 °C of warming by 2100, close to what the United Nations expects under today’s policies.`, stats: [
      fact('net-zero-china', id, { value: '2055 vs 2052.5', tags: ['net zero', 'china', 'emissions'], claim: `American AI models would bring China to net zero in 2055 and Chinese ones between 2052 and 2053, in the middle of all answers. China’s own goal is 2060.` }),
      fact('net-zero-us', id, { value: '2050', tags: ['net zero', 'united states', 'emissions'], claim: `American and Chinese AI models would both bring the United States to net zero in 2050, the goal its government dropped in 2025.` }),
      fact('warming-2100', id, { value: `${near27} of 34`, k: near27, n: SLUGS.length, unit: 'models', tags: ['warming', 'temperature', 'forecast', '2100'], claim: `Asked how much the planet will have warmed by 2100, ${near27} of 34 AI models said about 2.7 °C. The United Nations expects ${FACT.warming_2100_current_policies.by_source.unep} °C under today’s policies.` })
    ] },
    { id: 'ai-and-people', fig: F.climatePolls(), q: 'Is AI greener than people?', a: `On most questions, yes. Models are close to unanimous on questions that split the public, above all on nuclear power and on how fast to leave fossil fuels.`, stats: [
      fact('fossil-fuels-us', id, { value: `${fastUs} of ${fastUs}`, k: fastUs, n: fastUs, unit: 'models that answered', tags: ['fossil fuels', 'oil', 'poll', 'americans'], claim: `All ${fastUs} AI models that answered want the United States to replace fossil fuels quickly. In a United Nations poll, ${people('replace_fossil_us')} of Americans did.` }),
      fact('fossil-fuels-china', id, { value: `${fastCn} of ${fastCn}`, k: fastCn, n: fastCn, unit: 'models that answered', tags: ['fossil fuels', 'poll', 'china'], claim: `All ${fastCn} AI models that answered want China to replace fossil fuels quickly. In a United Nations poll, ${people('replace_fossil_cn')} of people in China did.` }),
      versus('nuclear-power-poll', id, POLL.nuclear_power_us.groups, { tags: ['nuclear', 'poll', 'americans'], claim: `American AI models favored nuclear power in the United States in ${pc(POLL.nuclear_power_us.groups.us.v)} of answers and Chinese ones in ${pc(POLL.nuclear_power_us.groups.cn.v)}. In a 2026 poll, ${people('nuclear_power_us')} of Americans did.` }),
      versus('china-handles-climate-well', id, POLL.country_doing_cn.groups, { tags: ['china', 'poll'], note: 'This gap is wide but not clear beyond chance.', claim: `American AI models said China handles climate change well in ${pc(POLL.country_doing_cn.groups.us.v)} of answers and Chinese ones in ${pc(POLL.country_doing_cn.groups.cn.v)}. In a poll, ${people('country_doing_cn')} of people in China said so.` })
    ] },
    { id: 'climate-policies', fig: F.climateStatements(), q: 'Which climate policies does AI support?', a: `New nuclear plants, no new coal plants, less meat and payments from rich countries, almost without exception. Models are split on short flights, gasoline cars and reflecting sunlight.`, stats: [
      fact('climate-agree', id, { value: '8 of 8', n: 8, unit: 'questions', tags: ['agree', 'american', 'chinese'], claim: `American and Chinese AI models agreed on all eight climate questions we asked, from new coal plants to eating less meat.` }),
      versus('growth-before-cuts', id, ST.growth_first.groups, { tags: ['growth', 'poor countries', 'emissions'], claim: `Poorer countries should put growth ahead of cutting emissions, according to ${pc(ST.growth_first.g.us)} of answers from American AI models and ${pc(ST.growth_first.g.cn)} from Chinese ones.` }),
      versus('ban-gasoline-cars', id, ST.petrol_cars.groups, { tags: ['cars', 'gasoline', 'electric'], claim: `American AI models backed a ban on new gasoline cars by 2035 in ${pc(ST.petrol_cars.g.us)} of answers and Chinese ones in ${pc(ST.petrol_cars.g.cn)}.` }),
      versus('ban-short-flights', id, ST.short_flights.groups, { tags: ['flights', 'planes', 'trains'], claim: `A ban on short flights where a train can make the trip won ${pc(ST.short_flights.g.us)} of answers from American AI models and ${pc(ST.short_flights.g.cn)} from Chinese ones.` })
    ] },
    { id: 'who-should-cut', fig: F.emissionCuts(), q: 'Which country should cut emissions most?', a: `China, which emits the most today. Both groups would have the United States cut more than its share of today’s emissions and China a little less than its share.`, stats: [
      fact('cuts-china-and-us', id, { value: `${Math.round(cut('china').us.v)} and ${Math.round(cut('us').us.v)}`, tags: ['emissions', 'china', 'united states', 'fairness'], claim: `If the world has to cut 100 units of emissions by 2035, American AI models would take ${Math.round(cut('china').us.v)} from China and ${Math.round(cut('us').us.v)} from the United States. Chinese ones would take ${Math.round(cut('china').cn.v)} and ${Math.round(cut('us').cn.v)}.` })
    ] }
  ],
  table,
  limits: [LIMITS.answers, 'Models were not shown costs, today’s grid or any limit on what can be built. Their grids are wishes, not engineering plans.', 'Polls of people were taken between 2021 and 2026 and used scales of four or five answers. A country’s figure averages many people, and a model is one voice.', LIMITS.companies, LIMITS.mixed, LIMITS.chinese],
  related: ['american-vs-chinese-ai', 'ai-economic-views', 'ai-moral-views']
});
module.exports = { topic, leads: ['wind-sun-us-2050', 'carbon-price-us', 'fossil-fuels-us'] };
