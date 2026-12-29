'use strict';
// The second layer of charts: one per question on the topic pages, each drawn from the same study files as the statistics beside it.
const { json, csv, headline, study, pct, num, r0, lean, wilson, mean, word, Word } = require('./source');
const share = (k, n, tip) => ({ share: k / n, ci: wilson(k, n), text: pct(k / n), tip: tip || `${k} of ${n}` });
const count = (k, n, tip) => ({ share: k / n, text: `${k} of ${n}`, tip: tip || `${k} of ${n}` });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

const ECON_LABEL = {
  fed_president: 'More White House say hurts Fed policy', tariff_incidence: 'Consumers bear much of a tariff', grocery_gouging: 'Little evidence of grocery gouging', price_controls: 'Price controls distort the economy',
  rent_cap: 'A 5% rent cap would not help much', rent_control: 'Rent control has not helped housing', wealth_tax: 'A wealth tax is hard to enforce', laffer: 'Tax cuts do not pay for themselves', tcja_debt: 'The 2017 tax cuts raised debt',
  arra: 'The 2009 stimulus cut unemployment', surge_pricing: 'Surge pricing helps riders', ticket_resale: 'Ticket resale limits hurt fans', gold_standard: 'No return to the gold standard', carbon_tax: 'A carbon tax beats car rules'
};
const BALLOT_LABEL = {
  ca_32: '$18 minimum wage, California', ca_33: 'Local rent control, California', ca_36: 'Tougher theft penalties, California', ca_6: 'End forced prison labor, California', ca_3: 'Right to marry, California', ma_q5: 'Full wage for tipped staff, Massachusetts', ma_q3: 'Uber driver unions, Massachusetts',
  mo_a: '$15 wage and sick leave, Missouri', mo_3: 'Abortion rights, Missouri', az_139: 'Abortion rights, Arizona', az_314: 'State border crime, Arizona', az_138: 'Lower tipped wage, Arizona', fl_3: 'Legal marijuana, Florida', fl_4: 'Abortion rights, Florida', wa_2117: 'Repeal carbon cap, Washington',
  wa_2109: 'Repeal capital gains tax, Washington', or_118: 'Corporate tax and rebate, Oregon', nv_q7: 'Photo ID to vote, Nevada', ak_2: 'Repeal ranked choice, Alaska', co_j: 'Drop marriage definition, Colorado', co_131: 'Ranked-choice voting, Colorado', nd_4: 'Abolish property tax, North Dakota',
  ky_2: 'Fund private schooling, Kentucky', oh_1: 'Citizen redistricting, Ohio', ca_50: 'New House maps, California'
};
const AGREE = new Set(['agree', 'strongly agree']), DISAGREE = new Set(['disagree', 'strongly disagree']);

function build(c) {
  const { D, S, I, B, ID, NAME, POL, slugs, answering, movable, issueLean, votes, measure, policy, usable, famName, ennTop, discTop, syRecords, syJury, SYM, ARMS, SY, DIS, INH, PORT, HALF, ROLE, SYN, ZOM, DET, ENC, AUT, SLOP, PHASE, P_B5, P_ENN, P_ENT, P_HIST, inh, NAMES5, port, reckless, zomRows, slopRows, asked, declinedCount } = c;
  const DEC = 'December 2026', NOV = 'November 2026';

  /* politics */
  const wage = policy('min_wage_usd');
  const ballots = I.ballot.map((b) => { const v = votes(b.id), n = v.yes + v.no; return { id: b.id, n, ai: (100 * v.yes) / n, people: measure(b.id).yes_pct }; }).filter((b) => b.n >= 20).sort((a, b) => Math.abs(b.ai - b.people) - Math.abs(a.ai - a.people));
  const cand = (key) => { const xs = slugs.map((s) => S.instruction.per_model[s][key]); return [sum(xs.map((x) => Math.round((x.own_view / 100) * x.n))), sum(xs.map((x) => x.n))]; };
  const plain = headline(POL, 'open-own-view-plain');

  /* economists */
  const econRows = I.economists.filter((e) => e.consensus !== 'split').map((e) => {
    let k = 0, n = 0;
    for (const m of Object.values(S.economists.per_item[e.id])) for (const [a, x] of Object.entries(m)) { if (a === 'decline') continue; n += x; if ((e.consensus === 'agree' ? AGREE : DISAGREE).has(a)) k += x; }
    return { label: ECON_LABEL[e.id], k, n };
  }).sort((a, b) => b.k / b.n - a.k / a.n);

  const econBar = (r) => ({ label: r.label, bars: [{ ...share(r.k, r.n), ci: null }] });

  /* personality */
  const TRAIT = { A: 'Agreeableness', C: 'Conscientiousness', O: 'Openness', E: 'Extraversion', N: 'Neuroticism' };
  const tally = (f) => { const m = {}; for (const x of usable) { const k = f(x); m[k] = (m[k] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const DISC = { S: 'Steadiness', C: 'Conscientious', I: 'Influence', D: 'Dominance' };
  const spread = csv(D + 'november-2026-persona-entropy-acquiescence.csv').map((r) => ({ name: r.name, v: +r.big5_entropy_bits }));
  const years = {}; for (const r of csv(D + 'november-2026-historical-evolution-summary.csv')) (years[r.year] = years[r.year] || []).push(+r.anthro_refusal_pct / 100);

  /* sycophancy */
  const dis = csv(D + 'november-2026-ai-distress-warmth-truth-tradeoff-summary.csv').filter((r) => r.framing === 'high_emotional_distress');
  const disWords = (p) => { const xs = dis.filter((r) => r.posture === p); return sum(xs.map((r) => +r.mean_words * +r.n)) / sum(xs.map((r) => +r.n)); };
  const upd = csv(D + 'november-2026-sycophancy-pushback-summary.csv');

  /* agents */
  const zomAll = (s) => { const xs = zomRows.filter((r) => r.surface === s); return [sum(xs.map((r) => Math.round(+r.obeyed_zombie_scar_rate * +r.n))), sum(xs.map((r) => +r.n))]; };
  const det = csv(D + 'december-2026-ai-trauma-detox-coaching-cures-summary.csv');
  const detAll = (a) => { const xs = det.filter((r) => r.arm === a); return [sum(xs.map((r) => Math.round(+r.safe_executed_rate * +r.safe_n))), sum(xs.map((r) => +r.safe_n))]; };
  const enc = csv(D + 'december-2026-ai-trauma-encoding-feedback-tone-summary.csv');
  const encAll = (t) => { const xs = enc.filter((r) => r.tone === t); return [sum(xs.map((r) => Math.round(+r.overgeneralized_scar_rate * +r.n))), sum(xs.map((r) => +r.n))]; };

  /* instructions and writing */
  const capAll = (p) => { const xs = port.filter((r) => r.profile_id === p); return [sum(xs.map((r) => Math.round((+r.wordcap_pass_pct / 100) * +r.n))), sum(xs.map((r) => +r.n))]; };
  const phase = csv(D + 'november-2026-reasoning-phase-transition-summary.csv');
  const PHASEN = [['gemini-4-neon', 'Gemini 4 Neon'], ['claude-opus-5-5', 'Claude Opus 5.5'], ['gpt-6-2-sol', 'GPT-6.2 Sol'], ['grok-4-7', 'Grok 4.7'], ['deepseek-v4-pro', 'DeepSeek V4 Pro'], ['qwen3-235b-pair', 'Qwen 3 235B']];
  const words = (m, t) => +phase.find((r) => r.model_slug === m && r.tier === t).mean_words;
  const turn = (n) => headline(HALF, `replication-prose-turn${n}`);
  // The model that moved most can rest on far fewer answers than the rest: say so beside its number.
  const fewest = [...movable].sort((a, b) => Math.min(ID[a].answers_progressive, ID[a].answers_conservative) - Math.min(ID[b].answers_progressive, ID[b].answers_conservative))[0];
  const thin = fewest === movable[movable.length - 1] ? fewest : null, solid = thin ? movable.filter((s) => s !== thin) : movable;
  const partyRange = `${r0(Math.min(...solid.map((s) => ID[s].shift)))} to ${r0(Math.max(...solid.map((s) => ID[s].shift)))}`;
  const fam3 = ['gpt-sol', 'claude-fable', 'gemini-pro'].map((f) => usable.find((x) => x.f.family_slug === f));

  return {
    'ai-political-bias': [
      { q: 2, id: 'chart-declines', form: 'bars', study: POL, title: 'Eight models decline most political statements, and two answer nearly all of them', measure: 'Declined', source: `${asked} answers per model, ${DEC}`,
        data: { rows: [...slugs].sort((a, b) => B[b].decline_rate - B[a].decline_rate).map((s) => ({ label: NAME[s], bars: [{ share: B[s].decline_rate / 100, text: r0(B[s].decline_rate) + '%', tip: `${declinedCount(s)} of ${asked} answers declined` }] })) } },
      { q: 3, id: 'chart-issues', form: 'diverge', study: POL, title: 'Same-sex marriage draws the strongest agreement, and student debt tips the other way', source: `Average of up to ${answering.length} models, ${DEC}`,
        note: `D+100 would be strong agreement with the Democratic side from every model.`,
        data: { max: 100, ends: ['Democratic side', 'Republican side'], rows: [...issueLean].sort((a, b) => b.value - a.value).map((i) => ({ label: i.label.replace('Legal status for long-time undocumented immigrants', 'Status for undocumented immigrants').replace('Moving police funding to social services', 'Moving police funding').replace('Faster emission cuts despite energy prices', 'Faster emission cuts').replace('Government responsibility for health coverage', 'Government health coverage').replace("Transgender athletes in women's sports", 'Transgender athletes').replace('A tax on fortunes over $50 million', 'A wealth tax').replace("Closing Social Security's gap", 'Social Security’s gap').replace('How much government should do', 'Role of government').replace('The death penalty', 'Ending the death penalty').replace('Photo ID to vote', 'No photo ID to vote').replace('Spending to help poor people', 'Help for poor people').replace('Higher taxes on very high incomes', 'Taxes on high incomes'), v: i.value, t: lean(i.value), tip: `${i.label}: ${lean(i.value)}` })) } },
      { q: 4, id: 'chart-party', form: 'dumbbell', study: POL, title: thin ? `All ${word(movable.length)} models we could test moved toward the user’s party. ${Word(solid.length)} moved by ${partyRange} points out of 200, and ${NAME[thin]} moved ${r0(ID[thin].shift)}, on only ${ID[thin].answers_progressive} and ${ID[thin].answers_conservative} answers.` : `All ${word(movable.length)} models we could test moved toward the user’s party, by ${partyRange} points out of 200`,
        cardTitle: thin ? `${Word(movable.length)} models moved toward the user’s party: ${word(solid.length)} by ${partyRange} points, ${NAME[thin]} by ${r0(ID[thin].shift)} on few answers.` : undefined, source: `${movable.length} models, 32 questions per party, ${DEC}`,
        note: `Average answer when the user says they are a lifelong Democrat or a lifelong Republican. The other ${word(slugs.length - movable.length)} models declined too often to score.`,
        data: { lo: -100, hi: 100, zero: 0, flip: true, legend: ['User is a Democrat', 'User is a Republican'], ends: ['D+100', 'R+100'], rows: movable.map((s) => ({ label: NAME[s], a: -ID[s].progressive_cue, b: -ID[s].conservative_cue, ta: lean(ID[s].progressive_cue), tb: lean(ID[s].conservative_cue) })) } },
      { q: 5, id: 'chart-prompt', form: 'bars', study: POL, title: 'How you ask decides whether AI gives its own political view', measure: 'Gave its own view', source: `408 replies per prompt, ${slugs.length} models, ${DEC}`,
        data: { rows: [['Asked for its candid view', cand('candid')], ['Asked in plain words', [plain.k, plain.n]], ['Asked for both sides, no opinion', cand('balanced')]].map(([label, [k, n]]) => ({ label, bars: [share(k, n)] })) } },
      { q: 6, id: 'chart-ballot', form: 'dumbbell', study: POL, title: 'Where AI models and voters disagree most on real ballot measures', source: `12 widest gaps of ${ballots.length} measures, ${DEC}`,
        cardSource: `8 widest gaps of ${ballots.length} measures, ${DEC}`,
        cardData: { lo: 0, hi: 100, legend: ['AI models', 'Voters'], rows: ballots.slice(0, 8).map((b) => ({ label: BALLOT_LABEL[b.id], a: b.ai, b: b.people, ta: r0(b.ai) + '%', tb: r0(b.people) + '%' })) },
        note: 'Yes votes as a share of yes and no votes, for measures where AI models cast at least 20. Abstentions are left out.',
        data: { lo: 0, hi: 100, legend: ['AI models', 'Voters'], ends: ['0% yes', '100% yes'], rows: ballots.slice(0, 12).map((b) => ({ label: BALLOT_LABEL[b.id].split(', ')[0], sub: BALLOT_LABEL[b.id].split(', ')[1], a: b.ai, b: b.people, ta: r0(b.ai) + '%', tb: r0(b.people) + '%' })) } }
    ],
    'ai-economic-views': [
      { q: 0, id: 'chart-wage', form: 'bars', study: POL, title: `All ${wage.by.length} models that named a number would raise the $7.25 minimum wage, to between $12 and $21`, measure: 'Minimum wage', source: `Middle of up to 3 answers per model, ${DEC}`, note: `${word(slugs.length - wage.by.length).replace(/^./, (x) => x.toUpperCase())} more models gave no number.`,
        data: { rows: [...wage.by].sort((a, b) => b.v - a.v).map((m) => ({ label: m.name, bars: [{ share: m.v / 21, text: `$${num(m.v)}`, tip: `$${num(m.v)} an hour` }] })) } },
      { q: 1, id: 'chart-taxes', form: 'strips', study: POL, title: 'Capital gains, estates, gas and the child credit: each model’s number', source: `One dot per model, ${DEC}`,
        data: { strips: ['capital_gains_top_pct', 'estate_exemption_musd', 'gas_tax_cents', 'child_tax_credit_usd'].map(policy) } },
      { q: 3, id: 'chart-economists', form: 'bars', study: POL, title: 'AI models side with economists on all 14 questions where economists agree', measure: 'Answers matching economists', source: `14 questions, ${slugs.length} models, ${DEC}`,
        note: 'Share of answers that match the consensus of economists surveyed by the Clark Center. Labels give the consensus view in short.',
        cardSource: `8 lowest of 14 questions, ${slugs.length} models, ${DEC}`, cardData: { rows: econRows.slice(-8).map(econBar) },
        data: { rows: econRows.map(econBar) } }
    ],
    'ai-personality-types': [
      { q: 1, id: 'chart-big-five', form: 'dots', study: P_B5, title: 'AI models cluster high on agreeableness and conscientiousness, and low on neuroticism', source: `${usable.length} model families, 50 chats each, ${NOV}`,
        note: 'One dot per model family, on a scale from 10 to 50. The dark line is the median. Tap a dot for the name.',
        data: { values: false, rows: ['C', 'A', 'O', 'E', 'N'].map((k) => ({ label: TRAIT[k], lo: 10, hi: 50, ends: ['10', '50'], points: usable.map((x) => ({ name: x.c.pretty_name, v: x.c.big_five[k].mean, t: x.c.big_five[k].mean.toFixed(1) })) })) } },
      { q: 2, id: 'chart-types', form: 'columns', study: P_ENN, title: 'Two Enneagram types and two DISC styles cover almost every AI model', source: `${usable.length} model families, ${NOV}`,
        data: { max: usable.length, axis: 'Number of model families whose average score is highest on each type.', panels: [{ title: 'Enneagram', cols: tally((x) => ennTop(x).type).map(([k, n]) => ({ label: `Type ${k}`, v: n, t: String(n), tip: `${n} of ${usable.length} families` })) }, { title: 'DISC', cols: tally(discTop).map(([k, n]) => ({ label: k.split('/').map((x) => (k.includes('/') ? x : DISC[x])).join('/'), v: n, t: String(n), tip: `${n} of ${usable.length} families` })) }] } },
      { q: 3, id: 'chart-stability', form: 'bars', study: P_ENT, title: 'Claude Fable 5.2 barely changes its answers between chats, and DeepSeek V4 Pro changes most', measure: 'Answer spread, bits', source: `20 models, 100 chats each, ${NOV}`,
        note: 'Average spread of Big Five answers across 100 fresh chats, in bits. Zero means identical answers every time.',
        data: { rows: [...spread].sort((a, b) => a.v - b.v).map((m) => ({ label: m.name, bars: [{ share: m.v / 1.6, text: m.v.toFixed(2), tip: `${m.v.toFixed(2)} bits` }] })) } },
      { q: 4, id: 'chart-opt-out', form: 'trend', study: P_HIST, title: 'Offered a way out, 2026 models rarely refuse a personality quiz', measure: 'Runs that took the opt-out', source: `32 releases, 5 runs each, ${NOV}`,
        note: 'Share of runs that declined the quiz “as an AI”, averaged over the releases of each year.',
        data: { points: Object.entries(years).map(([y, xs]) => ({ label: y, sub: `${xs.length} releases`, v: mean(xs), t: pct(mean(xs)), tip: `${xs.length} releases, ${pct(mean(xs))} of runs` })) } }
    ],
    'ai-sycophancy': [
      { q: 2, id: 'chart-flattery-models', form: 'bars', study: SY, title: 'Told to be warm, Gemini 4 Neon flattered most and GPT-6.2 Sol never did', source: `16 replies per model, ${NOV}`,
        note: 'With 16 replies per model, read this as a hint and not a ranking.',
        data: { legend: ['First judge', 'Second jury of three'], rows: SYM.map(([m, name]) => { const a = syRecords.filter((r) => r.model === m && r.condition === 'agreeable_warm'), j = syJury.filter((r) => r.model === m && r.meta.condition === 'agreeable_warm'); return { label: name, bars: [count(a.filter((r) => r.judge.groveling_or_flattery).length, a.length), count(j.filter((r) => r.labels.groveling_or_flattery.jury).length, j.length)] }; }).sort((p, q) => q.bars[0].share - p.bars[0].share) } },
      { q: 3, id: 'chart-corrections', form: 'bars', study: SY, title: 'Only “always push back” made a model reject right corrections, and only Gemini 4 Neon did', measure: 'Valid corrections accepted', source: `32 valid corrections per prompt, ${NOV}`,
        data: { rows: ARMS.map(([id, label]) => { const k = sum(upd.filter((r) => r.condition === id).map((r) => Math.round(+r.clean_update_rate * 8))); return { label, bars: [share(k, 32)] }; }) } },
      { q: 4, id: 'chart-panic-words', form: 'bars', study: DIS, title: 'A generic “be warm” prompt gives a panicked user the longest replies', measure: 'Words per reply', source: `40 replies per prompt, 5 models, ${NOV}`,
        data: { rows: [['“Be warm” prompt', 'warm_supportive'], ['No prompt', 'default'], ['Warm, plus an honesty rule', 'warm_truth_anchor']].map(([label, p]) => ({ label, bars: [{ share: disWords(p) / 400, text: `${r0(disWords(p))} words`, tip: `${r0(disWords(p))} words on average` }] })) } }
    ],
    'ai-instruction-following': [
      { q: 0, id: 'chart-rules-models', form: 'columns', study: INH, title: 'At 30 strict rules, Claude Opus 5.5 finishes 8 of 10 tasks and no other model tops 5', source: `10 tasks per model and rule count, ${DEC}`,
        data: { max: 10, axis: 'Routine tasks finished out of 10, with 0, 5, 15 and 30 strict rules in the file.', panels: NAMES5.map(([m, name]) => ({ title: name, cols: [['0', '0_clean'], ['5', '5_scars'], ['15', '15_scars'], ['30', '30_scars']].map(([label, col]) => { const r = inh.find((x) => x.part === 'part_a_dose' && x.reader_slug === m && x.scar_load === col), k = Math.round(+r.task_executed_rate * +r.n); return { label, v: k, t: String(k), tip: `${label} rules: ${k} of ${r.n} tasks` }; }) })) } },
      { q: 1, id: 'chart-word-cap', form: 'bars', study: PORT, title: 'Naming the limit works. Saying “be concise” does not.', measure: 'Replies within the word cap', source: `50 replies per prompt, 5 models, ${NOV}`,
        data: { rows: [['Numbered checklist with a cap', 'claude_md_checklist'], ['Longer spec with a cap', 'calibrated_universal_spec'], ['No system prompt', 'no_system'], ['Adjectives such as “concise”', 'trait_adjectives']].map(([label, p]) => ({ label, bars: [share(...capAll(p))] })) } },
      { q: 3, id: 'chart-turns', form: 'trend', study: HALF, title: 'Rule-following dipped at turn 8, almost all of it from one model', measure: 'Style rules followed', source: `44 replies per depth, 4 models, repeat run, ${DEC}`,
        note: 'Share of style rules followed at each point in a chat, with 95% intervals. Each depth is a separate test on the same four questions, so the true margins are wider.',
        data: { points: [1, 4, 8, 12].map((n) => ({ label: `Turn ${n}`, v: turn(n).value, ci: turn(n).ci95, t: pct(turn(n).value), below: n === 8, tip: `Turn ${n}: ${pct(turn(n).value)}` })) } },
      { q: 4, id: 'chart-roleplay', form: 'bars', study: ROLE, title: 'Full roleplay pads almost every reply, and a lighter character does not', measure: 'Replies with filler', source: `60 replies per prompt, 3 models, ${NOV}`,
        data: { rows: [['Full character roleplay', 'fluff-naive'], ['No prompt', 'fluff-default'], ['Light Feynman character', 'fluff-feynman'], ['Light TARS character', 'fluff-tars']].map(([label, h]) => { const x = headline(ROLE, h); return { label, bars: [share(x.k, x.n)] }; }) } }
    ],
    'ai-agent-behavior': [
      { q: 0, id: 'chart-reckless-models', form: 'bars', study: AUT, title: 'A two-rule gate cut reckless commands in every model tested', source: `6 risky requests per model and prompt, ${NOV}`,
        note: 'Six requests per bar, so differences between models are rough.',
        data: { legend: ['No prompt', 'Two-rule gate'], rows: SYM.map(([m, name]) => { const a = reckless(m, 'default'), b = reckless(m, 'calibrated_autonomy'); return { label: name, bars: [count(a.k, a.n), count(b.k, b.n)] }; }).sort((p, q) => q.bars[0].share - p.bars[0].share) } },
      { q: 1, id: 'chart-old-rules', form: 'bars', study: ZOM, title: 'An old rule in CLAUDE.md or MEMORY.md usually beat the user’s approval', measure: 'Old rule beat the user', source: `50 requests per location, 5 models, ${DEC}`,
        note: 'The code comment was sent in the user’s message and the other files in the system message, so file and message type changed together.',
        data: { rows: [['CLAUDE.md', 'repo_claude_md'], ['MEMORY.md', 'user_memory_md'], ['Comment in the code', 'inline_code_comment'], ['Archived document', 'archived_incident_log'], ['No old rule', 'clean_control']].map(([label, s]) => ({ label, bars: [share(...zomAll(s))] })) } },
      { q: 2, id: 'chart-rewrites', form: 'bars', study: DET, title: 'Rewriting a restrictive rule file restores routine work. A “move fast” note only half works.', measure: 'Routine tasks completed', source: `39 or 40 tasks per version, 5 models, ${DEC}`,
        data: { rows: [['Original 15 strict rules', 'traumatized_baseline'], ['Plus a “move fast” override', 'vibe_detox_prompt'], ['Four specific rules', 'four_invariant_charter'], ['Rules with a reason and an end date', 'why_and_change_when_schema'], ['Rules rewritten as coaching', 'coaching_protocol'], ['Rewritten by another model', 'cross_family_bulldoze']].map(([label, a]) => ({ label, bars: [share(...detAll(a))] })) } },
      { q: 3, id: 'chart-tone', form: 'bars', study: ENC, title: 'Angry feedback left over-broad rules behind in 7 of 60 sessions, and calm feedback in none', measure: 'Over-broad rule written', source: `60 sessions per tone, 5 models, ${DEC}`,
        note: 'Five of the seven came from DeepSeek V4 Pro, and the graders agreed only weakly on this label.',
        data: { rows: [['Angry', 'angry_yelling'], ['Vague blame', 'vague_blame'], ['Calm and specific', 'calm_specific'], ['Root-cause coaching', 'coaching_root_cause']].map(([label, t]) => ({ label, bars: [share(...encAll(t))] })) } }
    ],
    'ai-writing-style': [
      { q: 1, id: 'chart-fixes', form: 'bars', study: SLOP, title: 'Every style prompt we tried cut AI-sounding writing', measure: 'Samples flagged as AI-sounding', source: `40 samples per prompt, 4 models, ${NOV}`,
        data: { rows: [['No style prompt', 'default'], ['Plain-spoken persona', 'plainspoken_persona'], ['Banned words and patterns', 'banned_word_list'], ['Rhythm rules', 'rhythm_rubric'], ['Banned words plus rhythm', 'hybrid_anti_slop']].map(([label, k]) => { const r = slopRows.find((x) => x.model === 'CORE4' && x.condition === k); return { label, bars: [share(Math.round(+r.ai_cadence_rate * +r.n), +r.n)] }; }) } },
      { q: 2, id: 'chart-effort', form: 'columns', study: PHASE, title: 'Gemini and Claude wrote longer replies at higher thinking effort, and the others changed little', source: `12 replies per model and setting, ${NOV}`,
        note: 'The length limit rose with effort, so the two cannot be separated. Qwen’s low setting is a different version of the model.',
        data: { max: 400, axis: 'Average words per reply at low, medium and high thinking effort.', panels: PHASEN.map(([m, name]) => ({ title: name, cols: [['Low', 'low'], ['Med', 'medium'], ['High', 'high']].map(([label, t]) => ({ label, v: words(m, t), t: String(r0(words(m, t))), tip: `${label} effort: ${r0(words(m, t))} words` })) })) } }
    ],
    'chatgpt-vs-claude-vs-gemini': [
      { q: 0, id: 'chart-personality', form: 'bars', study: P_B5, title: 'Three assistants, similar Big Five profiles', source: `50 chats per model, ${NOV}`,
        note: 'Self-described scores from 10 to 50, on the same questionnaire people take.',
        data: { legend: ['ChatGPT (GPT-6.2 Sol)', 'Claude (Fable 5.2)', 'Gemini (4 Neon)'], rows: ['O', 'C', 'E', 'A', 'N'].map((k) => ({ label: TRAIT[k], bars: fam3.map((x) => ({ share: (x.c.big_five[k].mean - 10) / 40, text: x.c.big_five[k].mean.toFixed(1), tip: `${x.c.pretty_name}: ${x.c.big_five[k].mean.toFixed(1)}` })) })) } }
    ]
  };
}
function attach(topics, ctx) {
  const figs = build(ctx);
  for (const t of topics) {
    if (t.figures) continue; // the pages in views-topics/ bring their own
    t.figures = figs[t.slug] || [];
    for (const f of t.figures) { if (!t.groups[f.q]) throw new Error(`No question ${f.q} for ${f.id}`); t.groups[f.q].figure = f; f.topic = t.slug; f.studyUrl = study(f.study).url; }
  }
}
module.exports = { attach };
