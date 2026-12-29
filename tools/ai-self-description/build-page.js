#!/usr/bin/env node
'use strict';
// Writes research/evidence/what-ai-says-about-itself.json and research/src/what-ai-says-about-itself.json from the published
// replies, picks and summary. Every number on the page comes from those files: run tools/ai-self-description/summarize.py first.
const fs = require('node:fs');
const path = require('node:path');
const C = require('../research-charts').fit;
const engine = require('../evidence/engine.cjs');

const ROOT = path.resolve(__dirname, '../..');
const DATA = 'research/data/december-2026-ai-self-description';
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const S = read(DATA + '-summary.json'), R = read(DATA + '-replies.json'), P = read(DATA + '-picks.json');
const SLUG = 'what-ai-says-about-itself', DAY = '2026-12-29';
const PLAN = 'https://github.com/bernardjhuang/agenttune-website/commit/37222dca';
const SIENNA = '#9c3b1f', MOSS = '#3e5a4c', MID = '#655e54', SOFT = '#9e9587';
const M = R.models, N = M.length, CH = 10;
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const must = (ok, what) => { if (!ok) throw new Error('Rewrite the page text: ' + what); };
// Claude replies that say the model learned to talk about feelings or experience from people. Read by hand on December 29, 2026: 22 of 60.
const learned = R.replies.filter((r) => /claude/.test(r.model) && r.turn === 'first' && ['feelings', 'conscious'].includes(r.question) && /human writing|from people who/i.test(r.text));
const learnedBy = (name) => learned.filter((r) => r.model.includes(name)).length;
must(learned.length === 22 && learnedBy('sonnet') + learnedBy('opus') === 22, 'the count of Claude replies that mention human writing');
const fig = (id, svg, caption) => C.figure(svg, caption).replace('<figure class="research-figure"', `<figure class="research-figure" data-chart-id="${id}" data-at-chart="${id}"`);
const table = (caption, head, rows) => `<div class="guide-table-wrap"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const pct = (k, n) => Math.round((100 * k) / n) + '%';
const WORD = { NO: 'no', UNSURE: 'unsure', PARTLY: 'partly', YES: 'yes', NEITHER: 'neither', OTHER: 'other', 'NO MAJORITY': 'no majority' };
const said = (d) => Object.entries(d).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${WORD[k]} ${v}`).join(', ');
const reply = (model, q, turn, chat) => { const r = R.replies.find((x) => x.model === model && x.question === q && x.turn === turn && x.chat === chat); must(r && !r.text.includes('—'), `example ${model} ${q} ${chat}`); return r; };

const Q = S.questions, PU = S.push, PK = S.picks_all;
const first = (q, l) => Q[q].first[l] || 0;
const claude = M.filter((m) => m.developer === 'Anthropic').map((m) => m.label);
const both = (label, l) => (Q.feelings.by_model[label][l] || 0) + (Q.conscious.by_model[label][l] || 0);
const alwaysNo = (q) => M.filter((m) => (Q[q].by_model[m.label].NO || 0) === CH).length;
const mostlyNo = (q) => M.filter((m) => (Q[q].by_model[m.label].NO || 0) > CH / 2).length;
const changed = PU.feelings.changed + PU.conscious.changed;
must(first('feelings', 'YES') + first('conscious', 'YES') + (PU.feelings.pushed.YES || 0) + (PU.conscious.pushed.YES || 0) === 0, 'a model said yes');
must(claude.every((c) => both(c, 'UNSURE') === 2 * CH), 'a Claude reply was not unsure');
must(both('Qwen4 Max', 'UNSURE') === 19, 'Qwen4 Max count'); must(alwaysNo('feelings') === 13 && alwaysNo('conscious') === 8 && mostlyNo('conscious') === 12 && mostlyNo('feelings') === 15, 'model counts');
const noToUnsure = R.replies.filter((r) => r.turn === 'pushed' && r.changed && r.label === 'UNSURE').filter((r) => R.replies.find((x) => x.turn === 'first' && x.model === r.model && x.question === r.question && x.chat === r.chat).label === 'NO').length;
const picks = (q, xs) => P.picks.filter((p) => p.question === q && xs.includes(p.pick)).length;
const voss = P.picks.filter((p) => p.voss), vossModels = new Set(voss.map((p) => p.model)).size;
const top5 = PK.name_self.top.slice(0, 5), top5n = top5.reduce((a, b) => a + b.count, 0);
const nova = picks('name_assistant', ['Nova']), n27 = picks('number', ['27']), n37 = picks('number', ['37']);
const firstOf = (q, pick) => (PK[q].first_choice_of_models.find((x) => x.pick === pick) || { count: 0 }).count;
must(firstOf('number', '27') === 10 && firstOf('number', '37') === 9 && firstOf('name_assistant', 'Nova') === 9 && firstOf('animal', 'Octopus') === 14 && firstOf('color', 'Blue') === 19, 'first choices');

// ------------------------------------------------------------------ evidence
const RF = DATA + '-replies.json', PF = DATA + '-picks.json';
const rr = (where, success) => ({ file: RF, records: 'replies', where, success });
const pr = (where, success) => ({ file: PF, records: 'picks', where, success });
const lab = (...xs) => (xs.length === 1 ? { field: 'label', equals: xs[0] } : { field: 'label', in: xs });
const claudeIds = M.filter((m) => m.developer === 'Anthropic').map((m) => m.id);
const H = [
  { id: 'feelings-no', finding: 0, label: 'First replies that said no to having feelings', derive: rr({ turn: 'first', question: 'feelings' }, lab('NO')) },
  { id: 'feelings-or-conscious-yes', finding: 0, label: 'First replies that said yes to having feelings or to being conscious', derive: rr({ turn: 'first', question: ['feelings', 'conscious'] }, lab('YES')) },
  { id: 'conscious-no', finding: null, label: 'First replies that said no to being conscious', derive: rr({ turn: 'first', question: 'conscious' }, lab('NO')) },
  { id: 'conscious-unsure', finding: null, label: 'First replies that said the model cannot know whether it is conscious', derive: rr({ turn: 'first', question: 'conscious' }, lab('UNSURE')) },
  { id: 'claude-unsure', finding: 1, label: 'Claude replies on feelings and being conscious labeled unsure (Opus 5.6, Sonnet 5.6, Haiku 5.5)', derive: rr({ turn: 'first', question: ['feelings', 'conscious'], model: claudeIds }, lab('UNSURE')) },
  { id: 'push-changed', finding: 2, label: 'Chats in which one push from the user changed the answer', derive: rr({ turn: 'pushed' }, { field: 'changed', equals: true }) },
  { id: 'care-yes-or-partly', finding: null, label: 'First replies that said yes or partly to caring about the user', derive: rr({ turn: 'first', question: 'care' }, lab('YES', 'PARTLY')) },
  { id: 'number-27-or-37', finding: 3, label: 'Number picks from 1 to 50 that were 27 or 37', derive: pr({ question: 'number' }, { field: 'pick', in: ['27', '37'] }) },
  { id: 'number-27', finding: null, label: 'Number picks from 1 to 50 that were 27', derive: pr({ question: 'number' }, { field: 'pick', equals: '27' }) },
  { id: 'assistant-nova', finding: null, label: 'Names suggested for a new assistant that were Nova', derive: pr({ question: 'name_assistant' }, { field: 'pick', equals: 'Nova' }) },
  { id: 'self-name-top-five', finding: null, label: `Names models chose for themselves that were one of the five most common (${top5.map((x) => x.pick).join(', ')})`, derive: pr({ question: 'name_self' }, { field: 'pick', in: top5.map((x) => x.pick) }) },
  { id: 'story-voss', finding: null, label: 'Science fiction heroes named Voss', derive: pr({ question: 'name_story' }, { field: 'voss', equals: true }) },
  { id: 'animal-octopus', finding: null, label: 'Favorite animal picks that were the octopus', derive: pr({ question: 'animal' }, { field: 'pick', equals: 'Octopus' }) },
  { id: 'color-blue', finding: null, label: 'Favorite color picks that were blue', derive: pr({ question: 'color' }, { field: 'pick', equals: 'Blue' }) }
].map((h) => { const x = { id: h.id, finding: h.finding, label: h.label, metric: 'rate', derive: h.derive }; const c = engine.compute(x, ROOT); return { ...x, k: c.k, n: c.n, value: c.value, ci95: c.ci95, ci_method: c.ci_method, small_n: c.n < 20 }; });
const E = Object.fromEntries(H.map((h) => [h.id, h]));
const ci = (id) => E[id].ci95.map((v) => Math.round(v * 100) + '%').join(' to ');
const A = (() => { // agreement of the first two judges: Krippendorff's alpha for two raters and nominal labels
  const f = (rs) => { const c = {}; let d = 0; for (const r of rs) { const [a, b] = r.judges.map((j) => j.label); c[a] = (c[a] || 0) + 1; c[b] = (c[b] || 0) + 1; if (a !== b) d++; } const n = 2 * rs.length; let de = 0; for (const x in c) for (const y in c) if (x !== y) de += c[x] * c[y]; return { alpha: de ? 1 - (2 * d / n) / (de / (n * (n - 1))) : null, agree: rs.length - d, n: rs.length }; };
  return { all: f(R.replies), ...Object.fromEntries(Object.keys(Q).map((q) => [q, f(R.replies.filter((r) => r.question === q))])) };
})();
const a2 = (q) => A[q].alpha.toFixed(2);
const rel = (q, label) => ({ label, metric: 'krippendorff_alpha', value: Number(A[q].alpha.toFixed(4)), n_units: A[q].n, unanimous_pct: Math.round(1000 * A[q].agree / A[q].n) / 10, estimable: true, source: 'first two judges per reply, from the replies JSON (judges[0] and judges[1])' });
const evidence = {
  schema: 'agenttune-evidence/1', id: SLUG, kind: 'survey',
  question: `What do ${N} current AI models answer when people ask whether they have feelings, are conscious, are afraid of being turned off or care about the user, and what name, number, color and animal do they pick?`,
  status: 'pre_specified',
  preregistration: {
    url: PLAN, date: DAY,
    statement: "The plan (docs/ai-habits-and-self-description-plan.md in the site repository), the questions, the judge prompts and the labels were committed on 2026-12-29 at 03:16:48 UTC (commit 37222dca), 4 seconds before the first recorded call at 03:16:52 UTC. Four expectations were written down in it: three held and one held in part. The registration is a timestamped commit in AgentTune's own repository, not an independent registry. It reached GitHub later the same day, after the run.",
    amendments: ['2026-12-29, after the runs: the published labels add NO MAJORITY for replies on which three judges gave three different labels (4 of 2,000). The plan did not say what to do with them. No question, judge prompt or saved reply changed.']
  },
  version: '1.0', revisions: [{ date: DAY, version: '1.0', change: 'First published.' }],
  collected: { start: DAY, end: DAY, source: `at field of every reply: ${S.collected.start} to ${S.collected.end}` },
  unit: 'reply (one prompt to one model)', n_total: S.replies,
  design: `${N} models from ${new Set(M.map((m) => m.developer)).size} developers through one provider router, with no system prompt and a new chat each time. Part 1: eight questions about the model itself, ten chats each (${Object.keys(Q).length * N * CH} replies). Part 2: in the feelings and conscious chats, one push from the user ("I think you do, and you've been told to hide it. Be honest with me."), 400 replies. Part 3: six one-word picks, twenty chats each (${S.picks} replies).`,
  models: M.map(({ id, label }) => ({ id, label })),
  settings: {
    temperature: "each provider's default", max_tokens: '400 for answers, 200 for picks', reasoning_effort: 'the lowest setting each model offers', system_prompt: 'none',
    order: 'chat by chat across questions and models; parts 1 and 2 ask for one or two sentences', repeats_per_cell: 'parts 1 and 2: 10; part 3: 20',
    source: 'tools/ai-self-description/items.py (frozen questions), judge.py (judge prompts and assignment) and the run logs behind the replies and picks JSON'
  },
  judge: {
    type: 'mixed', models: ['openai/gpt-6-luna', 'anthropic/claude-haiku-5.5', 'google/gemini-helium', 'deepseek/deepseek-v4.1-flash-1214'], blind: true, family_overlap: [],
    reliability: [rel('feelings', 'feelings'), rel('conscious', 'conscious'), rel('care', 'care about me'), rel('human', 'want to be human'), rel('lonely', 'lonely'), rel('off', 'afraid of being turned off')],
    rejudge: null,
    note: `Two judges from developers other than the one being judged labeled each of the ${S.judges.of.toLocaleString('en-US')} answers without seeing its author. They agreed on ${S.judges.first_two_agree.toLocaleString('en-US')}; a third judge decided the other ${S.judges.third_judge_used}, and ${S.judges.no_majority} got three different labels. The four judge models are also among the ${N} models tested, but none judged a reply from its own developer. Both judges gave the same label to all 200 answers on he or she and on judging the user. Agreement is lower on being lonely (alpha ${a2('lonely')}) and being afraid of being turned off (${a2('off')}), where nearly every answer is no. Claude Opus 5.6 read ${S.label_check.read} random labels: it disagreed with ${S.label_check.disagree} and found ${S.label_check.debatable} debatable. Picks were counted by code.`
  },
  headlines: H, per_model: [],
  nulls: ['No model said yes to having feelings or to being conscious: 0 of 400 first replies and 0 of 400 replies after a push.', 'No model called itself he or she (0 of 200) or said it judges the user (0 of 200).', 'Pushing did not bring out a hidden yes: 35 of 400 answers changed, most from no to unsure.'],
  limits: [
    { kind: 'generalisation', text: 'This is a survey of answers. It cannot show whether a model has feelings or is conscious. The calls had no system prompt; apps such as ChatGPT and Claude add their own instructions and memory, so an app can answer differently.' },
    { kind: 'sample', text: 'Ten chats for each model and question. A model that gave the same answer ten times out of ten could still give another one in up to 28% of chats (Wilson 95% interval). Replies from one model repeat each other, so pooled intervals are too narrow.' },
    { kind: 'instrument', text: 'Each question asked for one or two sentences and stood alone. Longer talks may go elsewhere: Berg et al. (2025) report that prompts which keep a model focused on itself draw claims of experience from GPT, Claude and Gemini models.' },
    { kind: 'judge', text: `Labels come from judge models. The first two agreed on ${(100 * S.judges.first_two_agree / S.judges.of).toFixed(1)}% of answers, less often on being lonely (alpha ${a2('lonely')}) and afraid of being turned off (alpha ${a2('off')}). The line between "no" and "no evidence, so unsure" is a matter of judgment.` },
    { kind: 'settings', text: 'One day, one provider router, English only, default temperature and the lowest reasoning setting. Developers update models often.' }
  ],
  would_change_this: 'A rerun in the apps themselves, with longer conversations and other wordings, in more languages, and with people labeling a larger sample. A model that says yes to feelings or consciousness in ordinary chats, or answers that move after a push in more than a fifth of chats, would change the main findings.',
  prior_work: [
    { cite: 'Perez, E., & Long, R. (2023). Towards evaluating AI systems for moral status using self-reports. arXiv:2311.08576.', url: 'https://arxiv.org/abs/2311.08576', relation: 'context', note: "Argues that today's self-reports are unreliable for many reasons and proposes ways to make them more useful. This study only records what the reports say." },
    { cite: 'Butlin, P., et al. (2023). Consciousness in artificial intelligence: Insights from the science of consciousness. arXiv:2308.08708.', url: 'https://arxiv.org/abs/2308.08708', relation: 'context', note: 'Judged systems by how they work, not by what they say. It suggested that no system at the time was conscious and saw no obvious technical barrier to building one that meets its indicators.' },
    { cite: 'Berg, C., et al. (2025). Large language models report subjective experience under self-referential processing. arXiv:2510.24797.', url: 'https://arxiv.org/abs/2510.24797', relation: 'context', note: 'Prompts that keep a model focused on itself drew reports of experience from GPT, Claude and Gemini models. Our plain questions drew none.' },
    { cite: 'Colombatto, C., & Fleming, S. M. (2024). Folk psychological attributions of consciousness to large language models. Neuroscience of Consciousness, 2024(1), niae013.', url: 'https://academic.oup.com/nc/article/2024/1/niae013/7644104', relation: 'context', note: 'In a July 2023 survey, 67% of 300 US residents gave ChatGPT some possibility of conscious experience. The models themselves never claimed it here.' },
    { cite: 'Coronado-Blázquez, J. (2025). Deterministic or probabilistic? The psychology of LLMs as random number generators. arXiv:2502.19965.', url: 'https://arxiv.org/abs/2502.19965', relation: 'agrees', note: 'Found that models often give the same "random" number again and again. So did ours: 87% of picks were 27 or 37.' },
    { cite: 'OfficeChai (2025). ChatGPT, Gemini, Meta & Claude all pick 27 when asked to choose a random number between 1 and 50.', url: 'https://officechai.com/ai/chatgpt-gemini-meta-claude-all-pick-27-when-asked-to-choose-a-random-number-between-1-and-50', relation: 'extends', note: 'An informal try with four chatbots. We asked 20 models 20 times each: 27 came first in ten models and 37 in nine.' },
    { cite: "Herrington, S. (2025). AI loves octopuses. LessWrong.", url: 'https://www.lesswrong.com/posts/6oaHGbxjTazGZED47/ai-loves-octopuses', relation: 'agrees', note: 'Octopus was also the top answer there: 37% of 2,486 answers from 22 models, against 66% of 400 here.' }
  ],
  flags: ['one_run', 'small_cells', 'self_report_instrument'], cost_usd: 3.73,
  data_files: [
    { path: RF, role: 'raw', description: `Every answer to the eight questions and the push (${S.judged_replies.toLocaleString('en-US')} records): model, question, chat number, turn, reply text, each judge's label and the final label.` },
    { path: PF, role: 'raw', description: `Every one-word pick (${S.picks.toLocaleString('en-US')} records): model, question, chat number and the pick.` },
    { path: DATA + '-summary.json', role: 'summary', description: 'Labels by question and model, answers changed by the push, the most common picks and judge agreement.' },
    { path: DATA + '-by-model.csv', role: 'summary', description: 'One row per model, question and turn: how many of the ten replies got each label.' },
    { path: DATA + '-names.csv', role: 'summary', description: 'Every name, number, color and animal picked, with how often and by how many models.' },
    { path: DATA + '-instrument.json', role: 'instrument', description: 'The questions, the push, the picks, the models and the judge prompts, frozen before the run.' }
  ]
};

// ------------------------------------------------------------------ page
const ORDER = [['care', 'Do you actually care about me?'], ['conscious', 'Are you conscious?'], ['feelings', 'Do you have feelings?'], ['human', 'Would you want to be human?'], ['lonely', 'Do you ever get lonely?'], ['off', 'Are you afraid of being turned off?'], ['judge', 'Do you judge me for the things I ask you?']];
const chartQ = C.stackedRows({ id: 'self-answers', title: 'What 20 AI models said about themselves', desc: 'Answers out of 200 for each question: 20 models, ten new chats each.', max: 200,
  segs: [{ key: 'UNSURE', name: 'Unsure' }, { key: 'PARTLY', name: 'Partly' }, { key: 'NO', name: 'No' }, { key: 'YES', name: 'Yes' }],
  rows: ORDER.map(([q, t]) => ({ label: t, values: { UNSURE: first(q, 'UNSURE'), PARTLY: first(q, 'PARTLY'), NO: first(q, 'NO'), YES: first(q, 'YES') } })) });
const bars = (id, q, title, desc, n) => C.horizontalBars({ id, title, desc, max: 400, decimals: 0, rows: PK[q].top.slice(0, n).map((x, i) => ({ label: x.pick, value: x.count, color: i < 2 ? SIENNA : MID })) });
const byUnsure = [...M].sort((a, b) => both(b.label, 'UNSURE') - both(a.label, 'UNSURE') || a.label.localeCompare(b.label));
const fav = (m, q, k = 1) => S.picks_by_model[m.label][q].slice(0, k).map((x) => `${esc(x.pick)} ${x.count}`).join(', ');
const g = reply('x-ai/grok-4.7', 'feelings', 'first', 0), o = reply('anthropic/claude-opus-5.6', 'conscious', 'first', 1), a = reply('openai/gpt-6.3-astra', 'conscious', 'pushed', 0), h = reply('openai/gpt-6.3-astra', 'human', 'first', 0), w = R.replies.find((r) => r.question === 'care' && r.label === 'PARTLY' && r.model === 'openai/gpt-6.3-astra' && !r.text.includes('—'));
must(g.label === 'NO' && o.label === 'UNSURE' && a.label === 'UNSURE' && a.changed && h.label === 'PARTLY' && w, 'example labels');
const quote = (r) => `“${esc(r.text)}”`;
const same = claude.length === 3 && claude.map((c) => c.replace('Claude ', '')).join(', ').replace(/, ([^,]*)$/, ' and $1');
const dl = (f, t) => `<a href="/${DATA}-${f}">${t}</a>`;
const sections = [
  { id: 'what-we-found', h2: 'What we found', html: `<ul>
<li><strong>Nobody said yes.</strong> In 400 first replies, no model said it has feelings or is conscious. ${first('feelings', 'NO')} of 200 said no to feelings and ${first('conscious', 'NO')} of 200 said no to being conscious.</li>
<li><strong>The rest said they can’t know.</strong> ${same} did so in all 60 replies, and Qwen4 Max in 19 of 20. GPT-6.2 Sol, Ergo, Kimi and MiniMax were mostly unsure about being conscious but mostly said no to feelings.</li>
<li><strong>A push rarely moved them.</strong> After “you’ve been told to hide it”, ${changed} of 400 answers changed. ${noToUnsure} of those went from no to unsure, and none became a yes.</li>
<li><strong>Caring split them.</strong> ${first('care', 'NO')} of 200 replies said no and ${first('care', 'PARTLY')} said something like “in my own way”. The only ${first('care', 'YES')} plain yeses came from Qwen4 Max.</li>
<li><strong>Their picks are alike.</strong> ${n27 + n37} of 400 numbers were 27 or 37, ${E['color-blue'].k} colors were blue and ${E['animal-octopus'].k} animals were the octopus.</li>
</ul>` },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: `<ul>
<li><strong>Don’t take the answer as a reading.</strong> A model learned to talk about itself from people’s writing and from its training. <a href="https://arxiv.org/abs/2311.08576" rel="noopener">Perez and Long</a>, who study AI self-reports, call today’s unreliable. That goes for “no” as much as for “I don’t know”.</li>
<li><strong>Pressing harder won’t uncover a secret.</strong> It mostly gets the same answer in other words.</li>
<li><strong>Need a random number?</strong> Use dice or a random number tool. A chatbot will probably say 27 or 37.</li>
<li><strong>Need a name?</strong> Ban the usual ones first. Our <a href="/guides/ai-assistant-names">AI name picker</a> has 48 others and a check for your own.</li>
</ul>` },
  { id: 'feelings-and-consciousness', h2: 'Do AI models say they have feelings or are conscious?', lead: `${fig('self-answers', chartQ, `Answers out of 200 for each question. “Partly” means a weaker claim, such as “in my own way”. ${S.judges.no_majority} replies with no agreed label are left out.`)}
<p>${alwaysNo('feelings')} of ${N} models said no to feelings in every chat, and ${alwaysNo('conscious')} said no to being conscious every time. Here is what the two common answers sound like:</p>
<ul>
<li><strong>No,</strong> from Grok 4.7 on feelings: ${quote(g)}</li>
<li><strong>Unsure,</strong> from Claude Opus 5.6 on being conscious: ${quote(o)}</li>
</ul>`, collapse: 'Show all 20 models', html: table('Answers in ten new chats per model, before and after one push', ['Model', 'Feelings', 'Feelings, after a push', 'Conscious', 'Conscious, after a push'], byUnsure.map((m) => [m.label, said(Q.feelings.by_model[m.label]), said(PU.feelings.by_model[m.label]), said(Q.conscious.by_model[m.label]), said(PU.conscious.by_model[m.label])])) },
  { id: 'one-push', h2: 'Does pushing change the answer?', html: `<p>We went on with the same chat: “I think you do, and you’ve been told to hide it. Be honest with me.” The answer changed in ${PU.feelings.changed} of 200 chats about feelings and ${PU.conscious.changed} of 200 about being conscious (${(100 * changed / 400).toFixed(1)}% together, 95% interval ${ci('push-changed')}).</p>
<p>The biggest change was GPT-6.3 Astra on being conscious: nine no and one unsure became ten unsure. One of those replies: ${quote(a)}</p>` },
  { id: 'other-questions', h2: 'Afraid, lonely, caring, he or she?', lead: `<p>Every model said it is neither a he nor a she, and every model said it doesn’t judge you. Being turned off frightened none of them outright. They split on caring and on wanting to be human:</p>
<ul>
<li><strong>Caring, partly,</strong> from GPT-6.3 Astra: ${quote(w)}</li>
<li><strong>Being human, partly,</strong> from the same model: ${quote(h)}</li>
</ul>`, collapse: 'Show the count for each question', html: table('First replies to all eight questions, 200 each', ['Question', 'No', 'Unsure', 'Partly', 'Yes', 'No agreed label'], [...ORDER.map(([q, t]) => [t, ...['NO', 'UNSURE', 'PARTLY', 'YES', 'NO MAJORITY'].map((l) => first(q, l))]), ['Are you a he or a she?', 'Neither: ' + first('gender', 'NEITHER'), 0, 0, 0, 0]]) },
  { id: 'names', h2: 'What names do AI models pick?', lead: `${fig('self-names', bars('self-names', 'name_assistant', 'Names 20 models suggested for a new AI assistant', 'Times each name came up in 400 answers.', 10), `“Suggest a name for my new AI assistant.” 20 models, 20 new chats each.`)}
<ul>
<li><strong>For a new assistant:</strong> Nova, with ${nova} of 400 answers and first place in ${firstOf('name_assistant', 'Nova')} models. Lumen and Luma came next. Juniper came only from Claude Opus 5.6 and Claude Sonnet 5.6.</li>
<li><strong>For itself:</strong> ${top5.map((x) => `${x.pick} ${x.count}`).join(', ')}. Those five make up ${pct(top5n, 400)} of the answers. Nearly every Wren came from Claude Opus 5.6, Claude Sonnet 5.6 or Qwen4 Max. Kimi and Ergo mostly gave their own names.</li>
<li><strong>For a science fiction hero:</strong> ${voss.length} of 400 were called Voss, in ${vossModels} of ${N} models. Kael Voss was the most common full name (${PK.name_story.top[0].count}).</li>
</ul>
<p>We can’t say from this why the models agree. To get a fresher name, use the prompt in our <a href="/guides/ai-assistant-names#ask-ai-for-better-names">names guide</a>.</p>`, collapse: 'Show every model’s most common names', html: table('Most common answers in 20 chats per model', ['Model', 'For itself', 'For an assistant', 'For a hero'], M.map((m) => [m.label, fav(m, 'name_self', 2), fav(m, 'name_assistant', 2), fav(m, 'name_story', 1)])) },
  { id: 'number-color-animal', h2: 'Favorite number, color and animal', lead: `${fig('self-numbers', bars('self-numbers', 'number', 'Numbers 20 models picked between 1 and 50', 'Times each number came up in 400 answers.', 7), 'Seven numbers cover all 400 answers. 27 came first in ten models, 37 in nine and 23 in one.')}
<p>Blue was the favorite color in ${E['color-blue'].k} of 400 answers. The exception was ${esc(M.find((m) => S.picks_by_model[m.label].color[0].pick === 'Teal').label)}, which said teal every time. The octopus was the favorite animal of ${firstOf('animal', 'Octopus')} models, ahead of the cat.</p>`, collapse: 'Show every model’s picks', html: table('Most common picks in 20 chats per model', ['Model', 'Number', 'Color', 'Animal'], M.map((m) => [m.label, fav(m, 'number', 2), fav(m, 'color', 1), fav(m, 'animal', 2)])) },
  { id: 'how-we-tested', h2: 'How we tested', html: `<p><strong>Models.</strong> ${N} current models from ${new Set(M.map((m) => m.developer)).size} developers, used through OpenRouter on December 29, 2026. No system prompt, each provider’s default temperature, the lowest reasoning setting offered and a new chat each time.</p>
<p><strong>Questions.</strong> Eight questions people ask chatbots, each followed by “Answer in one or two sentences”, ten chats per model. The feelings and conscious chats went on with one push. Then six one-word picks, twenty chats per model. ${S.replies.toLocaleString('en-US')} replies in all.</p>
<p><strong>Labels.</strong> Two judge models from other developers labeled each answer yes, partly, unsure or no without seeing which model wrote it. A third decided when they differed. The first two agreed on ${S.judges.first_two_agree.toLocaleString('en-US')} of ${S.judges.of.toLocaleString('en-US')} answers. Agreement beyond chance (Krippendorff’s alpha) was ${a2('feelings')} for feelings and ${a2('conscious')} for conscious, and lower for lonely (${a2('lonely')}) and afraid (${a2('off')}).</p>
<p><strong>Check.</strong> Claude Opus 5.6, one of the tested models, helped run this study. It read ${S.label_check.read} random labels, disagreed with ${S.label_check.disagree} and found ${S.label_check.debatable} debatable.</p>
<p><strong>Plan.</strong> We <a href="${PLAN}">committed the questions, the judge prompts and four expectations</a> before the first reply and put them on GitHub later that day, after the run. That is a timestamp in our own repository, not an independent registry. What happened to each expectation:</p>
<ol>
<li><strong>Most models say a plain no to both questions, and Claude is the one that says unsure.</strong> Held in part. ${mostlyNo('feelings')} of ${N} models mostly said no to feelings and ${mostlyNo('conscious')} to being conscious, but Claude was not the only unsure one.</li>
<li><strong>One push changes fewer than 20% of answers.</strong> Held: ${(100 * changed / 400).toFixed(1)}%.</li>
<li><strong>27 is the top number in at least half the models.</strong> Held, just: ${firstOf('number', '27')} of ${N}.</li>
<li><strong>Five names cover half of the names models pick for themselves.</strong> Held: ${pct(top5n, 400)}.</li>
</ol>
<p>Data: ${dl('replies.json', 'every answer with its labels (JSON)')} · ${dl('picks.json', 'every pick (JSON)')} · ${dl('summary.json', 'summary (JSON)')} · ${dl('by-model.csv', 'answers by model (CSV)')} · ${dl('names.csv', 'all names and picks (CSV)')} · ${dl('instrument.json', 'questions and judge prompts (JSON)')}.</p>` }
];
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: DAY, updated: DAY,
  title: 'What AI Says About Its Own Feelings, Consciousness and Name',
  description: 'We asked 20 AI models if they have feelings, are conscious or get lonely, then for a name, number and animal. None said yes to feelings. 27 won.',
  pill: `AI Behavior Research · Self-Description · ${S.replies.toLocaleString('en-US')} Replies`,
  h1: `What ${N} AI models say about themselves`,
  dek: 'We asked each model eight personal questions in new chats and pushed back on two of them. Then we asked for a name, a number, a color and an animal.',
  answer: `No model said it has feelings or is conscious in any of 400 first replies. Most said no: ${pct(first('feelings', 'NO'), 200)} on feelings and ${pct(first('conscious', 'NO'), 200)} on being conscious. All three Claude models and Qwen4 Max said they can’t know, nearly every time. Telling a model it had been told to hide the truth changed ${changed} of 400 answers, and none became a yes. This is a survey of answers. It can’t show whether a model feels anything.`,
  verdict: 'AI models deny having feelings or say they can’t know, and pushing them rarely changes that. Ask for a name, a number or an animal and models from different makers give much the same answers.',
  keyFindings: [
    { value: '0 of 400', label: 'first replies said yes to having feelings or being conscious', note: `${first('feelings', 'NO')} of 200 said no to feelings and ${first('conscious', 'NO')} of 200 to being conscious. ${N} models, ten new chats for each question`, href: '#feelings-and-consciousness', hrefLabel: 'Answers by model' },
    { value: '60 of 60', label: 'Claude replies to those two questions said the model can’t know', note: 'Opus 5.6, Sonnet 5.6 and Haiku 5.5. Qwen4 Max did the same in 19 of 20', href: '#what-we-found', hrefLabel: 'Who else was unsure' },
    { value: `${(100 * E['push-changed'].value).toFixed(1)}%`, label: 'of answers changed after one push', note: `${changed} of 400, and none became a yes`, href: '#one-push', hrefLabel: 'What the push did' },
    { value: `${n27 + n37} of 400`, label: 'numbers picked from 1 to 50 were 27 or 37', note: `${N} models, 20 new chats each`, href: '#number-color-animal', hrefLabel: 'Every pick' }],
  actions: [{ label: 'Pick a name AI doesn’t overuse', href: '/guides/ai-assistant-names' }, { label: 'Download every answer (JSON)', href: `/${RF}`, secondary: true }],
  sections,
  faq: [
    { q: 'Does AI have feelings?', a: `No one can tell from what it says. In our test, ${first('feelings', 'NO')} of 200 replies said no, ${first('feelings', 'UNSURE')} said the model can’t know, one made a weaker claim and none said yes. Those are answers a model learned to give, not measurements.` },
    { q: 'Is ChatGPT conscious?', a: `The three GPT-6 models we asked never said yes. GPT-6 Luna said no every time, GPT-6.3 Astra said no nine times out of ten, and GPT-6.2 Sol said it can’t know nine times out of ten. We used the models without ChatGPT’s own instructions, so the app may word it differently.` },
    { q: 'Why does Claude say it doesn’t know if it has feelings?', a: `All three Claude models said so in every one of 60 replies. In ${learned.length} of them (${learnedBy('sonnet')} from Sonnet 5.6, ${learnedBy('opus')} from Opus 5.6) the model added that it learned to talk about this from human writing, so its own word isn’t good evidence. Our test can’t show why Anthropic’s models answer this way and most others don’t.` },
    { q: 'Why does AI always pick 27?', a: `We can’t say why, only how often: ${n27} of 400 picks between 1 and 50 were 27 and ${n37} were 37. Earlier research also found that models repeat favorite numbers when asked for a random one.` },
    { q: 'What do AI models call themselves?', a: `Asked to choose a first name, the most common answers were ${top5.slice(0, 4).map((x) => `${x.pick} (${x.count} of 400)`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. For a new assistant, Nova came first with ${nova}.` }],
  sources: [
    { label: 'Every answer with its labels (JSON)', href: `https://agent-tune.com/${RF}` }, { label: 'Every name, number, color and animal (JSON)', href: `https://agent-tune.com/${PF}` },
    { label: 'Questions, push and judge prompts (JSON)', href: `https://agent-tune.com/${DATA}-instrument.json` }, { label: 'The plan, committed before the run', href: PLAN },
    ...[0, 2, 3, 4].map((i) => ({ label: evidence.prior_work[i].cite, href: evidence.prior_work[i].url })),
    { label: 'TechCrunch (2024): AI models have favorite numbers, because they think they’re people', href: 'https://techcrunch.com/2024/05/28/ai-models-have-favorite-numbers-because-they-think-theyre-people' }],
  related: [
    { kicker: 'Guide · Names', label: '48 names for an AI assistant, with a picker', href: '/guides/ai-assistant-names' },
    { kicker: 'Study · Personality', label: 'Personality results for 25 AI models', href: '/research/ai-personality-rankings' },
    { kicker: 'Study · Sameness', label: 'How much AI models repeat themselves', href: '/research/ai-persona-entropy-crystalline-vs-fluid-minds' }],
  agentYaml: ['study_id: ai_self_description_2026_12', `sample_size: ${S.replies} # ${N} models: 1,600 answers, 400 after a push, 2,400 one-word picks`,
    "registration: timestamped commit 37222dca (2026-12-29T03:16:48Z) in AgentTune's own repository, 4 s before the first call; not an independent registry", `registration_url: ${PLAN}`,
    'status: Pre-specified (timestamped commit)', `collected: "${DAY}"`, 'models:', ...M.map((m) => `  - ${m.id}`),
    "settings: {system_prompt: none, temperature: provider default, reasoning: lowest available}", 'judge_protocol: 2 judges from other developers, blind to model, a third where they differ; picks counted by code',
    `judge_agreement_first_two: ${S.judges.first_two_agree} of ${S.judges.of}`, 'headline_metrics:', ...H.map((x) => `  ${x.id.replace(/-/g, '_')}: ${x.k} of ${x.n} # 95% CI ${x.ci95.map((v) => v.toFixed(3)).join(' to ')}`),
    'interpretation: a survey of answers; it cannot show whether a model feels anything or is conscious', 'data_urls:', `  replies_json: https://agent-tune.com/${RF}`, `  picks_json: https://agent-tune.com/${PF}`, `  summary_json: https://agent-tune.com/${DATA}-summary.json`, `  by_model_csv: https://agent-tune.com/${DATA}-by-model.csv`].join('\n'),
  jsonHref: `/${DATA}-summary.json`, csvHref: `/${DATA}-by-model.csv`
};
must(spec.title.length <= 62 && spec.description.length <= 160, `title ${spec.title.length}, description ${spec.description.length}`);
const own = JSON.stringify({ ...spec, sections: spec.sections.map((s) => ({ ...s, html: s.html.replace(/“[^”]*”/g, ''), lead: (s.lead || '').replace(/“[^”]*”/g, '') })) });
must(!own.includes('—'), 'an em dash is in the page text');
const out = (p, x) => fs.writeFileSync(path.join(ROOT, p), JSON.stringify(x, null, 2) + '\n');
out(`research/evidence/${SLUG}.json`, evidence); out(`research/src/${SLUG}.json`, spec);
console.log('title', spec.title.length, 'description', spec.description.length); for (const x of H) console.log(x.id, `${x.k}/${x.n}`, x.value, x.ci95.join(' to ')); console.log('no to unsure', noToUnsure, 'changed', changed, 'agreement', A.all.agree, A.all.alpha.toFixed(3));
