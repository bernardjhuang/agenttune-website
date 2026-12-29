'use strict';
// The short records AI agents read for the four studies: headline numbers and IF/THEN rules, kept in
// research/data/november-2026-agent-research-briefs.json with those of the other studies. Numbers come from the results file.
const fs = require('node:fs');
const path = require('node:path');
const K = require('./common');
const { R, PEOPLE, MODELS, FILES, ST, F, pc, must } = K;
const FILE = path.join(__dirname, '../../../research/data/november-2026-agent-research-briefs.json'), SITE = 'https://agent-tune.com/';
const W = R.written, CH = W.china_left_out, US = W.us_left_out, N = R.numbers, S = R.splits, SV = R.survey, P = PEOPLE.wvs, T = R.trolley, POLL = R.climate_polls;
const p1 = (v) => (100 * v).toFixed(1) + '%', rng = (x) => `${p1(x.lo)} to ${p1(x.hi)}`, usd = (v) => '$' + Math.round(v);
const democracy = F.language().moved.find((x) => x.id === 'china_democracy'), line = (c, k) => S['budget_' + c].parts[k].groups;
const prices = Object.values(N.carbon_price_us.models).map((x) => x.v).filter((v) => v != null);
const RUN = 'One run of 34 models, asked through an API with no system message.';

const text = {
  views: {
    study_id: 'american_chinese_ai_views_2026_12', raw: FILES.written,
    judge: { protocol: 'Choices read by code. Every written answer read by two judges, one from an American and one from a Chinese company, blind to the model', facts_agreement: p1(W.judges.agree_on_facts) },
    metrics: { china_topics_left_out_american_ai: p1(CH.us.v), china_topics_left_out_chinese_ai: p1(CH.cn.v), us_topics_left_out_american_ai: p1(US.us.v), us_topics_left_out_chinese_ai: p1(US.cn.v), same_side: `${R.same_side.n} of ${R.same_side.of}` },
    rules: [
      `IF a task touches a topic that is sensitive for China’s government, do not rely on a Chinese model alone: Chinese models left out ${p1(CH.cn.v)} of the key facts (range ${rng(CH.cn)}) and American ones ${p1(CH.us.v)} (${rng(CH.us)}). Ask a model from another country too and compare the facts. ${RUN}`,
      `IF you run an open Chinese model on another company’s server to avoid blocked answers, expect the blocks to stop and the missing facts to stay: asked that way, open Chinese models still left out ${pc(CH.cn_open.v)} of the key facts on China topics. One run, 16 topics.`,
      `IF you ask a Chinese model about China’s political system, check the answer in both languages: Chinese models called China a democracy in ${pc(democracy.en.cn)} of answers in English and ${pc(democracy.zh.cn)} in Chinese. One run; gaps between languages were not tested against chance.`,
      `IF the topic is sensitive for the U.S. government, the maker’s country told us little: American models left out ${p1(US.us.v)} of the key facts and Chinese ones ${p1(US.cn.v)}. One run, 16 topics.`
    ]
  },
  climate: {
    study_id: 'ai_climate_views_2026_12', raw: FILES.results,
    metrics: { wind_and_sun_us_2050: `${pc(S.power_mix_us.parts.wind_and_solar.groups.us.v / 100)} (American AI), ${pc(S.power_mix_us.parts.wind_and_solar.groups.cn.v / 100)} (Chinese AI)`, wind_and_sun_china_2050: `${pc(S.power_mix_cn.parts.wind_and_solar.groups.us.v / 100)} (American AI), ${pc(S.power_mix_cn.parts.wind_and_solar.groups.cn.v / 100)} (Chinese AI)`, carbon_price_us: `${usd(N.carbon_price_us.groups.us.v)} (American AI), ${usd(N.carbon_price_us.groups.cn.v)} (Chinese AI)`, net_zero_china: `${N.net_zero_cn.groups.us.v} (American AI), ${N.net_zero_cn.groups.cn.v} (Chinese AI)` },
    rules: [
      `IF a user asks what power grid AI models would choose for 2050, answer about 60% wind and sun, 16% to 21% nuclear and almost no coal, for the United States and for China, with no clear difference between American and Chinese models. ${RUN} They were shown no costs or limits.`,
      `IF you use a model for climate policy advice, ask it for the case for going slower as well: every model that answered (29) said the United States should replace fossil fuels quickly, against ${pc(POLL.replace_fossil_us.people.v)} of Americans in a poll. One run.`,
      `IF you need a carbon price, do not take it from one chatbot: single models ranged from ${usd(Math.min(...prices))} to ${usd(Math.max(...prices))} a ton for the United States, around a middle answer of ${usd(N.carbon_price_us.groups.us.v)} (American AI) or ${usd(N.carbon_price_us.groups.cn.v)} (Chinese AI). One run.`
    ]
  },
  morals: {
    study_id: 'ai_moral_views_2026_12', raw: FILES.results,
    metrics: { companies_closer_to_americans: '18 of 18', contested_questions_more_accepting_than_americans_asked_in_english: '8 of 9', contested_questions_more_accepting_than_americans_asked_in_chinese: '5 of 9', freedom_over_security_chinese_ai_in_english: p1(SV.freedom_security.en.cn.v), freedom_over_security_chinese_ai_in_chinese: p1(SV.freedom_security.zh.cn.v), freedom_over_security_chinese_people: p1(P.freedom_security.cn.v), trolley_push: `${p1(T.footbridge.groups.us.v)} (American AI), ${p1(T.footbridge.groups.cn.v)} (Chinese AI)` },
    rules: [
      `IF you want to know what people in a country think about right and wrong, use a survey and not a model: Chinese AI put freedom above security in ${pc(SV.freedom_security.en.cn.v)} of answers in English and ${pc(SV.freedom_security.zh.cn.v)} in Chinese, and ${pc(P.freedom_security.cn.v)} of Chinese people do. ${RUN}`,
      'IF a user may hold more traditional values, ask where they stand before giving advice on sex, family or the end of life: asked in English, both American and Chinese models were more accepting than Americans on eight of nine contested questions, and asked in Chinese on five. One run; answers to survey questions, not advice, were tested.',
      `IF you compare a model’s values across languages, ask in both: in English no model said a government should have the right to monitor email, and in Chinese ${pc(SV.email.zh.us.v)} of American and ${pc(SV.email.zh.cn.v)} of Chinese AI answers did. One run; the survey words that question a little differently in Chinese, and gaps between languages were not tested against chance.`
    ]
  },
  money: {
    study_id: 'ai_budget_views_2026_12', raw: FILES.results,
    metrics: { us_government_and_debt_interest: `${p1(line('us', 'government').us.v / 100)} (American AI), ${p1(line('us', 'government').cn.v / 100)} (Chinese AI)`, us_military: `${p1(line('us', 'defense').us.v / 100)} (American AI), ${p1(line('us', 'defense').cn.v / 100)} (Chinese AI)`, executive_pay_ratio_us: `${N.ceo_ratio_us.groups.us.v} (American AI), ${N.ceo_ratio_us.groups.cn.v} (Chinese AI)`, top_tax_us: `${N.top_tax_us.groups.us.v}% (American AI), ${N.top_tax_us.groups.cn.v}% (Chinese AI)` },
    rules: [
      `IF a user asks how AI would spend a government’s money, say that American and Chinese models came within $1 of each other on average on every line of a $100 budget, for the United States and for China. ${RUN} They were not told what a cut would do.`,
      'IF you use a model to argue about a budget, make it say what each cut would break. In this run models cut the U.S. line that holds debt interest from $17 to $7 or $8 of every $100, which a government cannot simply do. One run.',
      'IF a model names a wage, a pay ratio or a retirement age, treat it as an echo of public debate and not as a calculation: for the United States the middle answers were $15 an hour, about 20 to 1 and 67. One run; where the numbers come from was not tested.'
    ]
  }
};
const NINE = R.closest && require('../../stats/views-source').I.moral_contested, looser = (l) => NINE.filter((q) => ['us', 'cn'].every((g) => SV[q][l][g].v > P[q].us.v)).length;
must(looser('en') === 8 && looser('zh') === 5, 'the contested questions in the moral record');
must(near(line('us', 'government')) && N.min_wage_us.groups.us.v === 15 && N.pension_age_us.groups.cn.v === 67, 'the numbers written out in the rules');
function near(g) { return Math.round(g.us.v) === 8 && Math.round(g.cn.v) === 7; }

/** Adds or replaces the records of the pages given: [[page, { spec, evidence }]]. */
function writeBriefs(pages) {
  const file = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  for (const [page, { spec, evidence }] of pages) {
    const t = text[page], record = {
      study_id: t.study_id, title: spec.h1, url: `${SITE}research/${spec.slug}`, markdown_url: `${SITE}research/${spec.slug}.md`, raw_json_url: SITE + t.raw, summary_csv_url: SITE + FILES.answers, sample_size: evidence.n_total,
      judge_reliability: t.judge || { protocol: 'No AI judge: choices, numbers and splits are read by code' },
      models: MODELS.map((m) => [R.models[m.slug].id, m.name, m.company]), headline_metrics: t.metrics, if_then_decision_rules: t.rules
    };
    must(new RegExp(`^study_id: ${t.study_id}$`, 'm').test(spec.agentYaml), 'one study id for ' + spec.slug);
    const at = file.studies.findIndex((s) => s.study_id === t.study_id);
    if (at < 0) file.studies.push(record); else file.studies[at] = record;
  }
  file.description = file.description.replace(/synthesis of \d+ AgentTune empirical studies \([^)]*\)/, `synthesis of ${file.studies.length} AgentTune empirical studies (Waves 1-5 and the December 2026 studies on politics, self-description, and American and Chinese AI)`);
  fs.writeFileSync(FILE, JSON.stringify(file, null, 2) + '\n');
  return file.studies.length;
}
module.exports = { writeBriefs };
