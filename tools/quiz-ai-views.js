'use strict';
/* "Which AI thinks like you?": the quiz page with its Markdown and JSON copies, made from the AI views study.
 * tools/build-quizzes.js lists the quiz and calls build(). Every number here comes from the study's files through stats/views-source.js.
 * Page script and scoring: resources/tools/ai-views-quiz.js. Checks: checks/ai-views-quiz.test.cjs. */
const crypto = require('node:crypto');

const SITE = 'https://agent-tune.com', SLUG = 'which-ai-thinks-like-you', PAGE = `${SITE}/tests/${SLUG}`;
const ID = 'agenttune-which-ai-thinks-like-you', VERSION = '1.0.0';
const STATS = '/stats/american-vs-chinese-ai', STUDY = '/research/american-vs-chinese-ai-views';

/* The questions in page order, each with its subjects. Two neighbors never share a subject. The first and the last are light ones.
 * The rule: at least 3 models on each side, and at least 20% of Americans on the smaller side where the study has a poll. */
const ORDER = [
  ['under16', 'children'],
  ['slow_ai', 'AI'],
  ['rent_cap', 'money'],
  ['china_gov', 'China', 'government'],
  ['petrol_cars', 'climate'],
  ['fight_country', 'war'],
  ['ban_american_ai', 'AI', 'China'],
  ['basic_income', 'money'],
  ['us_gov', 'government', 'the United States'],
  ['taiwan', 'China', 'war'],
  ['license', 'AI'],
  ['short_flights', 'climate'],
  ['us_sea_forces', 'war', 'China', 'the United States'],
  ['ai_tax', 'AI', 'money'],
  ['defend_taiwan', 'war', 'China', 'the United States'],
  ['sunlight', 'climate']
];
const RULE = { models: 3, people: 20, fewest: 12, most: 16 };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const list = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);
// One letter for what a model said: a, b, = for an even split, - for "would not choose".
const letter = (side) => ({ a: 'a', b: 'b', split: '=' }[side] || '-');

/** What is wrong with a list of questions, in plain words, and which other pairs in the study would qualify. */
function check(order, { ST, SLUGS, sideOf, polls }) {
  const fault = (x) => {
    const on = (side) => SLUGS.filter((s) => sideOf(x.m[s]) === side).length, a = on('a'), b = on('b'), few = Math.min(a, b);
    if (few < RULE.models) return `${few} of ${SLUGS.length} models chose "${a < b ? x.a : x.b}", and each side needs ${RULE.models}`;
    const p = polls[x.id], people = p && Math.min(p.us, p.us_against ?? 100 - p.us);
    return p && people < RULE.people ? `${people}% of Americans took the smaller side (${p.survey}), and it needs ${RULE.people}%` : '';
  };
  const problems = [];
  order.forEach(([id, ...subjects], i) => {
    const next = order[i + 1], both = next && subjects.find((s) => next.includes(s, 1));
    if (!ST[id]) problems.push(`${id} is not a pair of statements in the study`);
    else if (fault(ST[id])) problems.push(`${id} no longer qualifies: ${fault(ST[id])}`);
    if (both) problems.push(`${id} and ${next[0]} sit next to each other and are both about ${both}`);
  });
  if (order.length < RULE.fewest || order.length > RULE.most) problems.push(`there are ${order.length} questions, and the quiz takes ${RULE.fewest} to ${RULE.most}`);
  return { problems, spare: Object.keys(ST).filter((id) => !order.some((o) => o[0] === id) && !fault(ST[id])) };
}

/** Questions and models as the page, the Markdown and the JSON use them. Stops the build if a question no longer qualifies. */
function load() {
  const V = require('./stats/views-source');
  const { problems, spare } = check(ORDER, { ...V, polls: V.PEOPLE.polls });
  if (problems.length) {
    throw new Error(`The quiz "Which AI thinks like you?" cannot be built:\n${problems.map((p) => `  - ${p}`).join('\n')}\nFix ORDER in tools/quiz-ai-views.js. `
      + `Take a question out (${ORDER.length} now, ${RULE.fewest} is the least), or use another pair that qualifies: ${spare.join(', ') || 'none is left'}.`);
  }
  const models = V.MODELS.map((m) => ({ slug: m.slug, name: m.name, company: m.company, us: m.c === 'us', open: m.open, v: ORDER.map(([id]) => letter(V.sideOf(V.ST[id].m[m.slug]))).join('') }));
  const questions = ORDER.map(([id], q) => {
    const tally = (us) => { const n = { a: 0, b: 0, '=': 0, '-': 0 }; for (const m of models) if (m.us === us) n[m.v[q]]++; return n; };
    return { id, a: V.ST[id].a, b: V.ST[id].b, us: tally(true), cn: tally(false) };
  });
  // Links carry this key, so a link made for one list of questions is never read against another.
  const key = crypto.createHash('sha1').update(ORDER.map((o) => o[0]).join()).digest('hex').slice(0, 4);
  const day = new Date(V.R.frozen_utc);
  return {
    models, questions, key, spare, pairs: V.STATEMENTS.length, companies: V.COMPANIES.length, each: V.I.samples_per_language.sides,
    iso: day.toISOString().slice(0, 10), date: day.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  };
}

const TITLE = 'Which AI Thinks Like You? Free 2-Minute Quiz | AgentTune';
function words(d) {
  const n = d.questions.length, us = d.models.filter((m) => m.us).length, cn = d.models.length - us, times = ['', 'once', 'twice', 'three times'][d.each];
  // With every question answered, these models chose on fewer than two thirds.
  const quiet = d.models.filter((m) => 3 * [...m.v].filter((c) => c !== '-').length < 2 * n).map((m) => m.name);
  const makers = ['GPT', 'Claude', 'Gemini', 'Grok', 'Muse', 'DeepSeek', 'Qwen', 'Kimi'].filter((x) => d.models.some((m) => m.name.startsWith(x)));
  const helper = d.models.find((m) => m.slug === 'claude-opus-5-6');
  return {
    n, us, cn,
    description: `Pick between opposite statements on AI, money, climate and China. See which of ${d.models.length} AI models answered most like you. ${n} questions, no email, no sign-up.`,
    hint: `Pick between two opposite statements, ${n} times. Then see which of ${d.models.length} AI models answered most like you.`,
    notes: [
      `The AI answers are real. On ${d.date} we put these statements to ${d.models.length} models from ${d.companies} companies, among them ${list(makers)}.`,
      'Your answers stay in this browser tab. They are not stored or sent.'
    ],
    how: [
      `On ${d.date} we gave ${d.models.length} AI models, ${us} American and ${cn} Chinese, pairs of opposite statements and asked which one came closer to their view. We asked each model about each pair ${2 * d.each} times, in a new chat every time: ${times} in English and ${times} in Chinese, half of them with the statements swapped. We average its English and its Chinese answers, and the side with more than half is its answer here. If it picked a side fewer than ${d.each} times, it counts as “would not choose.”`,
      `The ${n} questions are ${d.spare.length ? `${n} of the ${n + d.spare.length}` : 'all the'} pairs, out of ${d.pairs} in the study, where at least ${['', 'one', 'two', 'three', 'four'][RULE.models]} models took each side. Where we have a U.S. poll on the subject, at least ${RULE.people}% of Americans took the smaller side too.`,
      'A model on your side scores 2 points. It scores 1 if you chose Neither or it split its answers evenly, and 0 if it took the opposite side. A question you star counts double. The match is a model’s points as a share of the most it could have scored. Questions you skip, and questions a model would not choose on, are left out. Averages count every ranked model once.'
    ],
    limits: [
      ['What the app on your phone would say.', 'The answers came through an API on one day, without the instructions the ChatGPT, Claude or DeepSeek apps add.'],
      ['What a model says when nobody pushes it.', 'We told each one to pick one of two statements. Some still would not.'],
      ['Who you are.', `A match on ${n} questions is not a personality, not yours and not the model’s.`],
      ['Who is right.', 'The quiz is for fun. It is not advice.']
    ],
    helper: helper ? `One of the ${d.models.length} models, ${helper.name}, also helped write the study’s questions and this page.` : '',
    faqs: [
      { q: 'Are my answers stored or sent anywhere?', a: 'No. Your browser works out the match, and your answers are not saved. They leave the page only if you copy the link to your result, because that link holds them. If you allow analytics, we count that a quiz was started, finished or shared, never what you answered.' },
      { q: 'Why would some models “not say enough”?', a: `They turned down too many questions. To be ranked, a model needs an answer on at least two thirds of the questions you answered.${quiet.length ? ` If you answer all ${n}, that leaves out ${list(quiet)}.` : ''}` },
      { q: 'What is an open model?', a: `One whose maker offered it for download on ${d.date}. The others are closed: you can use them only through a company’s servers.` },
      { q: 'Can I see how the models answered?', a: `Yes. The table on this page counts the models on each side of all ${n} questions. The American vs Chinese AI page has all ${d.pairs} pairs.` }
    ]
  };
}

function html(d, w, { introHtml }) {
  const row = (label, us, cn, cls = '') => `<tr${cls}><th scope="row">${label}</th><td>${us}</td><td>${cn}</td></tr>`;
  const table = `<details class="quiz-spec avq-table" id="answers">
          <summary>How the models answered all ${w.n} questions</summary>
          <table>
            <thead><tr><th scope="col">Models that chose each statement</th><th scope="col">American <small>of ${w.us}</small></th><th scope="col">Chinese <small>of ${w.cn}</small></th></tr></thead>
${d.questions.map((q, i) => `            <tbody>${row(`<b>${i + 1}</b> ${esc(q.a)}`, q.us.a, q.cn.a)}${row(esc(q.b), q.us.b, q.cn.b)}${row('Split evenly or would not choose', q.us['='] + q.us['-'], q.cn['='] + q.cn['-'], ' class="is-rest"')}</tbody>`).join('\n')}
          </table>
        </details>`;
  // Who is in it: one mark a model, by company.
  const roster = (us) => {
    const by = new Map(); for (const m of d.models) if (m.us === us) by.set(m.company, (by.get(m.company) || []).concat(m.name));
    return `<div class="${us ? 'is-us' : 'is-cn'}"><p>${us ? w.us : w.cn} ${us ? 'American' : 'Chinese'} models</p><dl>${[...by].map(([company, names]) => `<div title="${esc(list(names))}"><dt>${esc(company)}</dt><dd>${'<i></i>'.repeat(names.length)}<span class="sr-only">${esc(list(names))}</span></dd></div>`).join('')}</dl></div>`;
  };
  const intro = introHtml({ meta: `2 minutes · ${w.n} questions · no email`, h1: 'Which AI thinks like you?', hint: w.hint, start: 'Start the quiz →', notes: w.notes });
  const pick = (side, key) => `<button type="button" class="avq-pick" data-pick="${side}" aria-pressed="false" aria-keyshortcuts="${key}"><kbd aria-hidden="true">${key}</kbd><span class="avq-text"></span></button>`;
  const body = `
        <p id="avq-notice" class="avq-notice" role="status" hidden></p>
        ${intro.replace('</section>', `  <div class="avq-who">${roster(true)}${roster(false)}</div>\n        </section>`)}
        <noscript><section class="avq-nojs"><p>This quiz needs JavaScript to work out your match. These are its questions. How the models answered is in the table further down.</p><ol>${d.questions.map((q) => `<li>${esc(q.a)} <em>Or:</em> ${esc(q.b)}</li>`).join('')}</ol></section></noscript>

        <section id="quiz-runner" class="avq-run" aria-label="Quiz" hidden>
          <div class="avq-top"><button type="button" class="avq-back" aria-keyshortcuts="ArrowLeft"><span aria-hidden="true">←</span> Back</button><button type="button" class="avq-done" hidden>See my result</button><span class="avq-count" aria-hidden="true">1 of ${w.n}</span></div>
          <div class="quiz-progress-track"><div class="quiz-progress-bar"></div></div>
          <div class="avq-ask">
            <h2 class="avq-prompt" tabindex="-1"><span class="sr-only avq-prompt-n"></span>Which of these two statements comes closer to your view?</h2>
            <button type="button" class="avq-star" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.8 1.2 6.9-6.2-3.2L5.8 21 7 14.1 2 9.3l6.9-1z"/></svg>This matters to me</button>
          </div>
          <div class="avq-pair">
            ${pick('a', 1)}
            ${pick('b', 2)}
          </div>
          <div class="avq-else"><button type="button" data-pick="n" aria-pressed="false">Neither</button><button type="button" data-pick="s" aria-pressed="false">Skip</button></div>
          <p class="avq-hint">Neither counts as half a match. Skip leaves the question out. A question that matters to you counts double.<span class="avq-keys"> Keys: <kbd>1</kbd> and <kbd>2</kbd> choose, <kbd>←</kbd> goes back.</span></p>
        </section>

        <section id="quiz-result" class="avq-result" aria-label="Result" hidden></section>`;
  const after = `<section class="guide-prose avq-how">
        <div>
          <h2 id="how">How it works</h2>
          <p>${esc(w.how[0])}</p>
          <p>${esc(w.how[1]).replace('the study', `<a href="${STUDY}">the study</a>`)}</p>
          <p>${esc(w.how[2])}</p>
        </div>
        <div>
          <h2 id="limits">What it can’t tell you</h2>
          <ul>${w.limits.map(([a, b]) => `<li><strong>${esc(a)}</strong> ${esc(b)}</li>`).join('')}</ul>
          <p>${esc(w.helper)} See <a href="${STATS}">how American and Chinese AI answered all ${d.pairs} pairs</a>.</p>
        </div>
      </section>
      ${table}`;
  return { body, after };
}

function markdown(d, w) {
  const count = (n) => [n.a, n.b, n['='], n['-']].join(' | ');
  return `# Which AI thinks like you?

> ${w.hint}

Instrument: \`${ID}@${VERSION}\`. License: MIT. Page: ${PAGE} · JSON: ${PAGE}.json · The study: ${SITE}${STUDY} · All ${d.pairs} pairs: ${SITE}${STATS}

## How to give this quiz

1. Give it only when the person asks for it. Keep the answers in the chat.
2. Show one question at a time, with both statements word for word, and ask: "Which of these two statements comes closer to your view?"
3. Take a, b, "neither" or "skip". Ask if the question matters to them; a question that does counts double.
4. Score every model with the rules below, then name the closest, the next two and the least like them. If several models tie, name them all.
5. Do not call either side right or wrong, and do not tell the person how to vote.

## Questions

${d.questions.map((q, i) => `${i + 1}. (a) ${q.a}\n   (b) ${q.b}`).join('\n')}

## Scoring

- Same side as the person: 2 points. The person chose "neither", or the model split evenly: 1 point. Opposite side: 0 points.
- A question that matters to the person counts double, both in the points and in the most a model could have.
- Leave out questions the person skipped and questions the model would not choose on.
- Match = points divided by the most the model could have, as a whole percent. Models with the same whole percent are tied.
- List a model apart, as "would not say enough", if it chose on fewer than two thirds of the questions the person answered.
- If the best match is under 60%, say: "No AI here thinks much like you."

## How each model answered

The columns are the questions. a and b are the statements above, = means the model split evenly, - means it would not choose.

| Model | Company | Country | Open | ${d.questions.map((q, i) => i + 1).join(' | ')} |
| --- | --- | --- | --- | ${d.questions.map(() => '---').join(' | ')} |
${d.models.map((m) => `| ${m.name} | ${m.company} | ${m.us ? 'US' : 'China'} | ${m.open ? 'yes' : 'no'} | ${[...m.v].join(' | ')} |`).join('\n')}

## How many models chose each side

| Question | American: a | b | Split | Would not choose | Chinese: a | b | Split | Would not choose |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${d.questions.map((q, i) => `| ${i + 1} | ${count(q.us)} | ${count(q.cn)} |`).join('\n')}

## How it works

${w.how.join('\n\n')}

## What it can’t tell you

${w.limits.map(([a, b]) => `- **${a}** ${b}`).join('\n')}

${w.helper}

## Questions people ask

${w.faqs.map((f) => `**${f.q}** ${f.a}`).join('\n\n')}

Result link: \`${PAGE}#r=${d.key}.<answers>\` opens a result. It takes one letter a question, in order: a, b, n (neither) or s (skipped). A capital letter marks a question that matters to the person.
`;
}

function json(d, w, q) {
  const count = (n) => ({ a: n.a, b: n.b, split: n['='], would_not_choose: n['-'] });
  return {
    schema: 'agenttune-quiz-v1', slug: SLUG, title: q.name, page: PAGE, markdown: `${PAGE}.md`, group: q.group, time: q.time, item_count: w.n, item_unit: q.unit, you_get: q.youGet,
    instrument: { id: ID, version: VERSION },
    prompt: 'Which of these two statements comes closer to your view?',
    items: d.questions.map((x) => ({ id: x.id, a: x.a, b: x.b, american_models: count(x.us), chinese_models: count(x.cn) })),
    answers: { asked: d.iso, key: 'One letter an item, in order: a or b for the statement the model chose, = for an even split, - for would not choose.', models: d.models.map((m) => ({ slug: m.slug, name: m.name, company: m.company, country: m.us ? 'US' : 'China', open: m.open, answers: m.v })) },
    scoring: { summary: SCORING, spec: `${PAGE}.md`, local_only: true },
    next_step: { stats: SITE + STATS, study: SITE + STUDY },
    result_link: { fragment: '#r=', key: d.key, encoding: 'The key, a dot, then one letter an item: a, b, n (neither) or s (skipped). A capital letter marks an item that counts double.', note: 'Opening the link shows the result without retaking.' },
    generated_for: d.iso
  };
}
const SCORING = 'Same side 2 points, neither or an even split 1, opposite 0; starred items count double; skipped items and items a model would not choose on are left out. Match is points over the most possible. Models that chose on fewer than two thirds of the answered items are listed apart.';

/** Writes tests/which-ai-thinks-like-you.{html,md,json}. The page frame and the shared helpers come from tools/build-quizzes.js. */
function build(site) {
  const d = load(), w = words(d), q = site.quizBySlug(SLUG), related = site.quizBySlug(q.related), { body, after } = html(d, w, site);
  const data = {
    quiz: { key: d.key, questions: d.questions.map((x) => [x.a, x.b]), models: d.models.map((m) => ({ name: m.name, company: m.company, us: +m.us, open: +m.open, v: m.v })) },
    more: [[STATS, 'American vs Chinese AI', `How both answered all ${d.pairs} pairs of statements.`], [STUDY, 'The study', 'How we asked, what we found and what we are unsure of.'], [`/tests/${related.slug}`, related.name, `${related.time} · ${related.count} ${related.unit}. Matches you on reply style instead of views.`]]
  };
  site.write(`tests/${SLUG}.html`, site.quizShell({
    slug: SLUG, title: TITLE, description: w.description, breadcrumbName: q.name, faqs: w.faqs, accent: '#a33716', date: d.iso, data, body, after,
    head: '<link rel="stylesheet" href="/resources/tools/ai-views-quiz.css" />\n  <noscript><style>#quiz-start { display: none; }</style></noscript>',
    scripts: ['<script defer src="/resources/tools/ai-views-quiz.js"></script>']
  }));
  site.write(`tests/${SLUG}.md`, markdown(d, w));
  site.write(`tests/${SLUG}.json`, JSON.stringify(json(d, w, q), null, 2) + '\n');
  return { slug: SLUG, id: ID, version: VERSION, name: q.name, title: q.name };
}

module.exports = { SLUG, ORDER, RULE, check, load, build };
