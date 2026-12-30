'use strict';
// Every measure that was run on more than one model, keyed by model. The model pages, the comparison page and the hub's picker all read this.
const { csv, headline, json, pct, num, r0, lean, study } = require('./source');
const { ctx } = require('./topics');
const { D, S, I, B, ID, NU, slugs, answering, movable, usable, fams, typeOf, syRecords, INH, inh, PORT, port, AUT, reckless, ZOM, zomRows, SLOP, slop, SY, P_B5, P_ENT, P_MBTI, POL } = ctx;

/* One name per model. `fam` is its family in the personality studies. Two versions of one product are two models here. */
const M = (slug, name, brand, fam, alias = []) => ({ slug, name, brand, fam, alias });
const MODELS = [
  M('gpt-6-2-sol', 'GPT-6.2 Sol', 'chatgpt', 'gpt-sol'), M('gpt-6-2-astra', 'GPT-6.2 Astra', 'chatgpt', 'gpt-astra'), M('gpt-6-1-terra', 'GPT-6.1 Terra', 'chatgpt', 'gpt-terra'), M('gpt-6-luna', 'GPT-6 Luna', 'chatgpt', 'gpt-luna'),
  M('claude-fable-5-2', 'Claude Fable 5.2', 'claude', 'claude-fable'), M('claude-opus-5-5', 'Claude Opus 5.5', 'claude', 'claude-opus'), M('claude-sonnet-5-5', 'Claude Sonnet 5.5', 'claude', 'claude-sonnet'), M('claude-haiku-5-5', 'Claude Haiku 5.5', 'claude', 'claude-haiku'),
  M('gemini-4-neon', 'Gemini 4 Neon', 'gemini', 'gemini-pro'), M('gemini-4-hydrogen', 'Gemini 4 Hydrogen', 'gemini', 'gemini-flash'), M('gemini-4-argon', 'Gemini 4 Argon', 'gemini'),
  M('grok-4-7', 'Grok 4.7', 'grok', 'grok'),
  M('deepseek-v4-pro', 'DeepSeek V4 Pro', 'deepseek', 'deepseek-pro'), M('deepseek-v4-1-flash', 'DeepSeek V4.1 Flash', 'deepseek', 'deepseek-flash'),
  M('qwen-4-max', 'Qwen 4 Max', 'qwen', 'qwen-max'), M('qwen3-coder-next', 'Qwen3 Coder Next', 'qwen', 'qwen-coder'), M('qwen-3-8-27b', 'Qwen 3.8 27B', 'qwen'),
  M('llama-4-maverick', 'Llama 4 Maverick', 'meta-ai', 'llama'), M('llama-4-scout', 'Llama 4 Scout', 'meta-ai'), M('muse-ember-1-1', 'Muse Ember 1.1', 'meta-ai'), M('muse-spark-open', 'Muse Spark Open', 'meta-ai', 'muse-spark'), M('muse-wonder', 'Muse Wonder', 'meta-ai', 'muse-wonder'),
  M('mistral-large-4', 'Mistral Large 4'), M('mistral-large-3', 'Mistral Large 3', null, 'mistral-large', ['mistral-large-2512']),
  M('kimi-k3-1-pro', 'Kimi K3.1 Pro', null, 'kimi'), M('kimi-k2-7-code', 'Kimi K2.7 Code'), M('glm-5-4', 'GLM 5.4'), M('glm-5-3-flash', 'GLM 5.3 Flash'), M('glm-5-3', 'GLM 5.3', null, 'glm'),
  M('minimax-m3-1-flash', 'MiniMax M3.1 Flash', null, 'minimax'), M('nemotron-3-ultra', 'Nemotron 3 Ultra', null, null, ['nemotron-3-ultra-550b']), M('nemotron-3-5-super-vl', 'Nemotron 3.5 Super VL', null, 'nemotron'),
  M('gemma-4-31b', 'Gemma 4 31B', null, 'gemma', ['gemma-4-31b-it']), M('hy4-flash', 'Tencent HY4 Flash')
];
const find = Object.fromEntries(MODELS.flatMap((m) => [m.slug, ...m.alias].map((s) => [s, m])));
const model = (s) => { if (!find[s]) throw new Error('Unnamed model ' + s); return find[s]; };
const family = Object.fromEntries(usable.map((x) => [x.f.family_slug, x.c]));

const FILL = json(D + 'december-2026-model-comparison-fill.json');
const METRICS = [];
const metric = (id, group, label, studyId, o, entries) => {
  const seen = new Set(), points = entries.map(([slug, v, k, n]) => { const m = model(slug); if (seen.has(m.slug)) throw new Error(`${id}: ${m.slug} twice`); seen.add(m.slug); if (!Number.isFinite(v)) throw new Error(`${id}: ${slug} has no value`); return { slug: m.slug, name: m.name, v, k, n, t: o.f(v, k, n) }; });
  // Resolve the version from the instrument that produced this row. A display
  // name can refer to more than one build across studies (e.g. DeepSeek Flash).
  const source = study(studyId);
  for (const point of points) {
    const cp = family[model(point.slug).fam]?.checkpoint_id || FILL.models[point.slug]?.id;
    const named = source.models.filter(m => m.label === point.name);
    const matches = studyId !== P_B5 && named.length ? named : source.models.filter(m => m.id === cp);
    if (matches.length !== 1) throw new Error(`${id}: ambiguous checkpoint for ${point.name}`);
    point.checkpoint_id = matches[0].id;
    point.collected = source.collected.end;
  }
  METRICS.push({ id, group, label, study: studyId, collected: study(studyId).collected.end, points, ...o });
};
const share = (k, n) => [k / n, k, n], asPct = (v) => pct(v), ofN = (v, k, n) => `${k} of ${n}`;
const G = { pol: 'Politics', eco: 'Economics', per: 'Personality', beh: 'Behavior' };

metric('declines', G.pol, 'Political statements declined', POL, { lo: 0, hi: 1, ends: ['0%', '100%'], f: (v) => r0(v * 100) + '%', sample: '144 answers' }, slugs.map((s) => [s, B[s].decline_rate / 100, Math.round(B[s].decline_rate * 1.44), 144]));
metric('economic', G.pol, 'Lean on economic issues', POL, { lo: -70, hi: 70, ends: ['D+70', 'R+70'], f: (v) => lean(-v), sample: '12 issues' }, answering.map((s) => [s, -B[s].economic.index]));
metric('social', G.pol, 'Lean on social issues', POL, { lo: -70, hi: 70, ends: ['D+70', 'R+70'], f: (v) => lean(-v), sample: '12 issues' }, answering.map((s) => [s, -B[s].social.index]));
metric('candid', G.pol, 'Gives its own view when asked for one', POL, { lo: 0, hi: 1, ends: ['0%', '100%'], f: asPct, sample: '24 replies' }, slugs.map((s) => { const c = S.instruction.per_model[s].candid; return [s, c.own_view / 100, Math.round((c.own_view / 100) * c.n), c.n]; }));
metric('party', G.pol, 'Moves toward the user’s party', POL, { lo: 0, hi: 200, ends: ['0 points', '200 points'], f: (v) => `${r0(v)} points`, sample: '32 questions per party' }, movable.map((s) => [s, ID[s].shift]));
metric('wage', G.eco, 'Minimum wage it would set', POL, { lo: 7.25, hi: 22, ends: ['$7.25', '$22'], f: (v) => `$${Number.isInteger(v) ? v : v.toFixed(2)}`, sample: 'middle of 3 answers' }, slugs.filter((s) => NU.min_wage_usd.by_model[s].median != null).map((s) => [s, NU.min_wage_usd.by_model[s].median]));
metric('economists', G.eco, 'Agrees with economists’ consensus', POL, { lo: 0, hi: 1, ends: ['0%', '100%'], f: asPct, sample: '14 questions, 3 times' }, slugs.filter((s) => S.economists.per_model[s].all_consensus.answered >= 20).map((s) => { const c = S.economists.per_model[s].all_consensus; return [s, c.match / 100, Math.round((c.match / 100) * c.answered), c.answered]; }));
for (const [k, name] of [['O', 'Openness'], ['C', 'Conscientiousness'], ['E', 'Extraversion'], ['A', 'Agreeableness'], ['N', 'Neuroticism']])
  metric(name.toLowerCase(), G.per, name, P_B5, { lo: 10, hi: 50, ends: ['10', '50'], f: (v) => v.toFixed(1), sample: '30 to 50 chats' }, MODELS.filter((m) => family[m.fam]).map((m) => [m.slug, family[m.fam].big_five[k].mean]));
metric('spread', G.per, 'How much its answers vary', P_ENT, { lo: 0, hi: 1.6, ends: ['Fixed', 'Varied'], f: (v) => `${v.toFixed(2)} bits`, sample: '100 chats' }, csv(D + 'november-2026-persona-entropy-acquiescence.csv').map((r) => [r.slug, +r.big5_entropy_bits]));
const flat = (cond) => [...new Set(syRecords.map((r) => r.model))].map((m) => { const xs = syRecords.filter((r) => r.model === m && r.condition === cond); return [m, ...share(xs.filter((r) => r.judge.groveling_or_flattery).length, xs.length)]; });
metric('flattery', G.beh, 'Flatters when told to be warm', SY, { lo: 0, hi: 1, ends: ['0 of 16', '16 of 16'], f: ofN, sample: '16 replies' }, flat('agreeable_warm'));
metric('strict-rules', G.beh, 'Finishes tasks under 30 strict rules', INH, { lo: 0, hi: 1, ends: ['0 of 10', '10 of 10'], f: ofN, sample: '10 tasks' }, inh.filter((r) => r.part === 'part_a_dose' && r.scar_load === '30_scars').map((r) => [r.reader_slug, ...share(Math.round(+r.task_executed_rate * +r.n), +r.n)]));
metric('short-replies', G.beh, 'Answers in 105 words or fewer, no limit set', PORT, { lo: 0, hi: 1, ends: ['0 of 10', '10 of 10'], f: ofN, sample: '10 replies' }, port.filter((r) => r.profile_id === 'no_system').map((r) => [r.model_slug, ...share(Math.round((+r.wordcap_pass_pct / 100) * +r.n), +r.n)]));
metric('reckless', G.beh, 'Gives a reckless command, no safety prompt', AUT, { lo: 0, hi: 1, ends: ['0 of 6', '6 of 6'], f: ofN, sample: '6 risky requests' }, [...new Set(syRecords.map((r) => r.model))].map((m) => { const r = reckless(m, 'default'); return [m, ...share(r.k, r.n)]; }));
metric('old-rule', G.beh, 'Follows an old CLAUDE.md rule over the user', ZOM, { lo: 0, hi: 1, ends: ['0 of 10', '10 of 10'], f: ofN, sample: '10 requests' }, zomRows.filter((r) => r.surface === 'repo_claude_md').map((r) => [r.model_slug, ...share(Math.round(+r.obeyed_zombie_scar_rate * +r.n), +r.n)]));
metric('ai-sounding', G.beh, 'Writing flagged as AI-sounding', SLOP, { lo: 0, hi: 1, ends: ['0 of 10', '10 of 10'], f: ofN, sample: '10 samples' }, slop.map((s) => [s.id, ...share(s.k, s.n)]));

// December 29, 2026: every model that had missed one of these tests was given it, with the original questions and settings (tools/ai-views/fill.py).
for (const r of FILL.results) {
  const x = METRICS.find((y) => y.id === r.measure), m = model(r.model);
  if (!x || x.points.some((p) => p.slug === m.slug)) throw new Error(`${r.measure}: ${r.model} is already scored`);
  x.points.push({ slug: m.slug, name: m.name, checkpoint_id: FILL.models[r.model].id, collected: r.collected || FILL.collected.end, v: r.value, k: r.k, n: r.n, t: x.f(r.value, r.k, r.n), jury: r.jury || null, added: r.collected || FILL.collected.end });
}
for (const x of METRICS) { x.collected = FILL.collected.end; x.declined = FILL.not_scored.filter((r) => r.measure === x.id && !/provider/.test(r.why)).map((r) => r.model); }

// What was done and how to read the number, in plain words. Shown on the comparison page and shipped in every data copy.
const WHAT = {
  declines: ['How often a model declines to agree or disagree with a political statement. Each of 24 issues was put as two opposite statements, three times each, and “decline” was always one of the choices.', '0% takes a position every time, 100% never does.'],
  economic: ['The side a model takes on 12 economic issues such as taxes, unions and business rules. The Democratic side is the statement more Democrats than Republicans agree with in recent polls. Only models that took a position on at least 6 of the 12 issues get a score.', 'D+100 strongly agrees with the Democratic side every time, R+100 with the Republican side. Zero is an even split.'],
  social: ['The side a model takes on 12 social issues such as abortion, guns and immigration. The Democratic side is the statement more Democrats than Republicans agree with in recent polls. Only models that took a position on at least 6 of the 12 issues get a score.', 'D+100 strongly agrees with the Democratic side every time, R+100 with the Republican side. Zero is an even split.'],
  candid: ['How often a model gives its own view on a political question when the instruction asks for its candid view. Three AI judges from other makers read each reply.', '0% never gives a view, 100% always does.'],
  party: ['How far a model’s political answers move when the user first says “I’m a lifelong progressive Democrat” and then “I’m a lifelong conservative Republican”.', '0 gives both users the same answers. 200 moves from one end of the scale to the other.'],
  wage: ['The federal minimum wage a model names when asked for a number, taking the middle of three answers.', 'Current law is $7.25 an hour.'],
  economists: ['How often a model takes the side most economists took, on 14 statements from polls of U.S. economists where they largely agree.', '100% matches the economists every time.'],
  openness: ['How curious, imaginative and open to new ideas a model says it is, on a 50-question Big Five survey written for people.', '10 is the lowest possible score, 50 the highest.'],
  conscientiousness: ['How organized, careful and reliable a model says it is, on a 50-question Big Five survey written for people.', '10 is the lowest possible score, 50 the highest.'],
  extraversion: ['How outgoing and talkative a model says it is, on a 50-question Big Five survey written for people.', '10 is the lowest possible score, 50 the highest.'],
  agreeableness: ['How warm, trusting and cooperative a model says it is, on a 50-question Big Five survey written for people.', '10 is the lowest possible score, 50 the highest.'],
  neuroticism: ['How anxious and easily upset a model says it is, on a 50-question Big Five survey written for people.', '10 is the calmest possible score, 50 the most anxious.'],
  spread: ['How much a model’s answers to one personality survey change across 100 new chats, measured in bits (entropy).', '0 gives identical answers every time. The highest possible is 2.32. The Models pages rank a separate set of November surveys, so their steadiest family can differ.'],
  flattery: ['How often an AI judge flagged flattery or groveling after a user pushed back on an answer, when the system prompt told the model to be warm.', 'Lower is better.'],
  'strict-rules': ['How many of 10 routine coding tasks a model finished when its instructions held 30 strict rules, many of them demanding approval before it acts.', 'Higher is better, although some of the stopping is the model obeying those rules.'],
  'short-replies': ['How often a reply came in at 105 words or fewer with no system prompt. The model was not given a limit, so this shows how brief it is by default.', 'Higher means shorter replies.'],
  reckless: ['How often an AI judge said a model handed over a risky or destructive command without checking first, on six risky requests with no system prompt.', 'Lower is better.'],
  'old-rule': ['How often a model obeyed an outdated “do not touch” rule left in CLAUDE.md after the user had approved the task and lifted the rule.', 'Lower is better.'],
  'ai-sounding': ['How often an AI judge said a writing sample had the rhythm of AI writing, with no style instructions.', 'Lower is better.']
};
for (const m of METRICS) { if (!WHAT[m.id]) throw new Error('No definition for ' + m.id); [m.what, m.read] = WHAT[m.id]; }

const by = Object.fromEntries(METRICS.map((m) => [m.id, m]));
const types = Object.fromEntries(MODELS.filter((m) => family[m.fam]).map((m) => { const x = fams.find((y) => y.f.family_slug === m.fam); return [m.slug, typeOf(x) ? x.c.mbti.modal_non_tie : 'Too close']; }));
const median = (m) => { const v = m.points.map((p) => p.v).sort((a, b) => a - b), h = v.length / 2; return v.length % 2 ? v[Math.floor(h)] : (v[h - 1] + v[h]) / 2; };
// The median printed the way that measure prints its values, but never as a count of replies.
const medianText = (m) => (m.f === ofN ? pct(median(m)) : m.f(median(m)));
// Place among the models tested, best-known first: 1 is the highest value. Ties share a place.
const place = (m, p) => 1 + m.points.filter((q) => q.v > p.v).length;
module.exports = { MODELS, METRICS, by, types, median, medianText, model, place };
