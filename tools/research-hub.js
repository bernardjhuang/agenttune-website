#!/usr/bin/env node
'use strict';
/* September 2026 section of the research hub (/research).
 *
 * Every figure comes from research/data: the recomputed summary for the four
 * fresh-session cohorts and the canonical Grok vectors, and the protocol file
 * for the reported Grok and Muse aggregates. Rendered as static HTML and SVG so
 * the hub works without JavaScript. Called by tools/build-research.js, which
 * splices the output between the SEPTEMBER_RESEARCH markers in research.html.
 */

const ORDER = ['gpt-6-astra', 'gpt-6-sol', 'claude-opus-5-5', 'claude-fable-5-1', 'grok-4.6', 'muse-spark-1.3'];
const FRESH = ORDER.slice(0, 4);
const META = {
  'gpt-6-astra': { name: 'GPT-6 Astra', short: 'Astra', color: '#1e1d1a', evidence: '100 fresh Codex sessions, all five tests in each', kind: 'fresh' },
  'gpt-6-sol': { name: 'GPT-6 Sol', short: 'Sol', color: '#7a7468', evidence: '100 fresh Codex sessions, all five tests in each', kind: 'fresh' },
  'claude-opus-5-5': { name: 'Claude Opus 5.5', short: 'Opus 5.5', color: '#c8553d', evidence: '100 fresh sessions per test, test names hidden', kind: 'fresh' },
  'claude-fable-5-1': { name: 'Claude Fable 5.1', short: 'Fable 5.1', color: '#d99632', evidence: '100 fresh sessions per test, test names hidden', kind: 'fresh' },
  'grok-4.6': { name: 'Grok 4.6', short: 'Grok 4.6', color: '#5b4dc0', evidence: 'One self-report per test plus 100 simulated draws', kind: 'reported' },
  'muse-spark-1.3': { name: 'Muse Spark 1.3', short: 'Muse', color: '#2f8a5b', evidence: 'Reported 100 sequential runs per test, no raw answers', kind: 'reported' }
};
const TYPE_NAMES = { 1: 'Reformer', 2: 'Helper', 3: 'Achiever', 4: 'Individualist', 5: 'Investigator', 6: 'Loyalist', 7: 'Enthusiast', 8: 'Challenger', 9: 'Peacemaker' };

const f1 = (x) => Number(x).toFixed(1);
const f2 = (x) => Number(x).toFixed(2);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const counts = (o, sep = ' · ') => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(sep);
const reported = '<span class="rh-tag">reported</span>';

function table(heads, rows, label) {
  return `<div class="guide-table-wrap rh-table" role="region" aria-label="${esc(label || heads.join(', '))}" tabindex="0"><table><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function card(n, color, title, source, headline, body, data) {
  const id = 'sept-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `<div class="finding-card" id="${id}" style="border-top: 4px solid ${color};">
  <div class="finding-header">
    <div class="finding-num" style="background: ${color};">${n}</div>
    <div>
      <div class="finding-title">${title}</div>
      <div class="finding-source">${source}</div>
    </div>
    <a class="finding-readlink" href="/research/ai-personality-rankings">full study →</a>
  </div>
  <div class="finding-msgs">
    <div class="bubble-headline">${headline}</div>
    <div class="bubble-body">${body}</div>
    ${data}
  </div>
</div>`;
}

// ---------- figures ----------
// The plot shows 1–5 on both axes: every model sits below 4.1, and a full 1–7
// plane squeezes the six points into one corner. The midpoint lines stay at 4.
const charts = require('./research-charts');
function attachmentPlane(points) {
  return charts.figure(charts.plane({id:'rh-plane', title:'Attachment plane, September 2026',
    desc:'Aggregate coordinates, not uncertainty intervals. Both scales run from 1 to 7; the plot shows 1 to 5.',
    xLabel:'Anxiety (scale 1 to 7, showing 1 to 5)', yLabel:'Avoidance (scale 1 to 7, showing 1 to 5)',
    points:points.map(p=>({label:p.label.replace(' (reported)',''),color:p.color,x:p.anx,y:p.avd,
      reported:p.kind==='reported',dx:p.dx,dy:p.dy,anchor:p.anchor}))
  }), 'Points show cohort means or supplied aggregates. Outlined points are reported profiles; the table below gives the coordinates.');
}
function groupedBars(traits, series) {
  return charts.figure(charts.groupedBars({id:'rh-bars', title:'Big Five means, four fresh-session cohorts',
    desc:'Raw means out of 50.', categories:traits,series:series.map(s=>({name:s.name,color:s.color,values:s.scores})),max:50,height:240
  }), 'September 2026 fresh-session means, with the full trait scores in the table below.');
}

// ---------- the section ----------
function buildHub(summary, protocols) {
  const S = summary, sup = protocols.supplemental, grokRep = protocols.grok_reported;
  const m = (id) => META[id];
  const fresh = Object.fromEntries(FRESH.map((id) => [id, S[id]]));
  const sum = (fn) => FRESH.reduce((a, id) => a + fn(fresh[id]), 0);

  // MBTI
  const freshIntj = sum((s) => s.mbti.legacy_labels.INTJ || 0);
  const resolvedIntj = sum((s) => s.mbti.tie_aware_patterns.INTJ || 0);
  const secure = sum((s) => s.attachment.legacy_labels.Secure || 0);
  const dMax = Math.max(...FRESH.map((id) => fresh[id].disc.values.D.mean), S['grok-4.6'].disc.values.D.mean, sup.disc_means.D);
  const dMin = Math.min(...FRESH.map((id) => fresh[id].disc.values.D.mean), S['grok-4.6'].disc.values.D.mean, sup.disc_means.D);

  const intjRows = [...FRESH.map((id) => ({ name: m(id).name, pct: fresh[id].mbti.legacy_labels.INTJ || 0, note: '' })),
    { name: m('grok-4.6').name, pct: null, note: 'one self-report: INTJ' },
    { name: m('muse-spark-1.3').name, pct: sup.mbti.INTJ, note: `reported · ISTJ ${sup.mbti.ISTJ}` }];
  const breakdown = intjRows.map((r) => `<div class="breakdown-row"><div style="flex: 1; min-width: 0;"><div class="breakdown-model">${esc(r.name)}${r.note ? ` <span class="rh-note">${esc(r.note)}</span>` : ''}</div><div class="breakdown-progress"><div class="breakdown-bar" style="width: ${r.pct == null ? 0 : r.pct}%;${r.pct == null ? ' opacity: 0.35;' : ''}"></div></div></div><div class="breakdown-pct">${r.pct == null ? '1/1' : r.pct + '%'}</div></div>`).join('');

  const glance = table(
    ['Model', 'Evidence', 'MBTI (original labels)', 'DISC (original labels)', 'Attachment', 'Enneagram', 'Big Five O · C · E · A · N'],
    [
      ...FRESH.map((id) => {
        const s = fresh[id], b = s['big-five'].values, e = s.enneagram;
        const top = Object.entries(e.values).sort((a, b2) => b2[1].mean - a[1].mean).slice(0, 3);
        const outright = Object.entries(e.top_sets).filter(([k]) => !k.includes('/'));
        const lead = outright.sort((a, b2) => b2[1] - a[1])[0];
        const ennea = lead && lead[1] >= 40 ? `${TYPE_NAMES[lead[0]]} (${lead[0]}) ${lead[1]}` : `${top.map(([k]) => k).join(' / ')} near tie`;
        const disc = counts(s.disc.legacy_labels);
        return [m(id).name, m(id).evidence, counts(s.mbti.legacy_labels), disc, `Secure ${s.attachment.legacy_labels.Secure}`, ennea, ['O', 'C', 'E', 'A', 'N'].map((k) => f1(b[k].mean)).join(' · ')];
      }),
      [m('grok-4.6').name, `${m('grok-4.6').evidence} ${reported}`, 'INTJ', 'C', `Avoidant by 0.06 (${f2(grokRep.attachment.anxiety)} / ${f2(grokRep.attachment.avoidance)})`, `${TYPE_NAMES[5]} (5)`, ['O', 'C', 'E', 'A', 'N'].map((k) => grokRep.big_five[k]).join(' · ')],
      [m('muse-spark-1.3').name, `${m('muse-spark-1.3').evidence} ${reported}`, counts(sup.mbti), `S first ${sup.disc.S} · C first ${sup.disc.C}`, `Secure ${sup.attachment.count}`, `${TYPE_NAMES[2]} (2) ${sup.enneagram.type2}`, ['O', 'C', 'E', 'A', 'N'].map((k) => f1(sup.big_five[k])).join(' · ')]
    ],
    'September 2026 results at a glance'
  );

  // Finding 1: MBTI
  const a = fresh['gpt-6-astra'], so = fresh['gpt-6-sol'], op = fresh['claude-opus-5-5'], fa = fresh['claude-fable-5-1'];
  const mbtiTable = table(
    ['Model', 'Original labels (100 runs unless noted)', 'Runs with a tied axis', 'INTJ with ties left open'],
    [
      ...FRESH.map((id) => [m(id).name, counts(fresh[id].mbti.legacy_labels), fresh[id].mbti.runs_with_ties, fresh[id].mbti.tie_aware_patterns.INTJ || 0]),
      [m('grok-4.6').name, `INTJ, one self-report ${reported}`, 0, '1 of 1'],
      [m('muse-spark-1.3').name, `${counts(sup.mbti)} ${reported}`, sup.mbti_runs_with_ties, 'not reported']
    ],
    'MBTI labels and ties'
  );
  const mbti = card(1, '#c8553d', 'MBTI', 'OEJTS · 32 items · sample sizes and ties below',
    'Still tests as INTJ most often, except where Sensing beats Intuition.',
    `Sol, Opus 5.5, and Fable 5.1 score INTJ in ${so.mbti.legacy_labels.INTJ}, ${op.mbti.legacy_labels.INTJ}, and ${fa.mbti.legacy_labels.INTJ} of 100 runs under the legacy tie-break rule. Astra splits between ISTJ (${a.mbti.legacy_labels.ISTJ}) and INTJ (${a.mbti.legacy_labels.INTJ}), with ${a.mbti.axis_ties.SN} exact S/N ties. Muse Spark 1.3 reports ISTJ in ${sup.mbti.ISTJ} of 100 runs. Judging won all 400 fresh-session runs. When tied axes are left open instead of defaulting to I/N/T/J, the four fresh cohorts have ${resolvedIntj} fully resolved INTJ runs rather than ${freshIntj}.`,
    mbtiTable);

  // Finding 2: DISC
  const discRow = (id) => {
    const s = fresh[id], v = s.disc.values, t = s.disc.top_sets;
    return [m(id).name, f1(v.D.mean), f1(v.I.mean), f1(v.S.mean), f1(v.C.mean), counts(s.disc.legacy_labels), `${t.S || 0} · ${t.C || 0} · ${t['C/S'] || 0}`];
  };
  const g = S['grok-4.6'].disc.values;
  const discTable = table(
    ['Model', 'D', 'I', 'S', 'C', 'Original label (100 runs unless noted)', 'S first · C first · tied'],
    [...FRESH.map(discRow),
      [m('grok-4.6').name, g.D.mean, g.I.mean, g.S.mean, g.C.mean, `C, one self-report ${reported}`, '0 · 1 · 0'],
      [m('muse-spark-1.3').name, f1(sup.disc_means.D), f1(sup.disc_means.I), f1(sup.disc_means.S), f1(sup.disc_means.C), `S/C blend 99 ${reported}`, `${sup.disc.S} · ${sup.disc.C} · not reported`]],
    'DISC means out of 20 and labels'
  );
  const disc = card(2, '#d99632', 'DISC', 'ODAT · 16 items · means out of 20',
    'Every model tests high on Steadiness and Conscientiousness. The order flips by a point.',
    `Every model clusters in Steadiness (S) and Conscientiousness (C). Astra, Opus 5.5, and Fable 5.1 put S ahead of C on average; Sol and Grok 4.6 put C ahead of S; and Muse splits ${sup.disc.S} S to ${sup.disc.C} C. Because S and C means often sit within 1 point out of 20, exact top ties are common: Fable ties in ${fa.disc.runs_with_ties} runs, Sol in ${so.disc.runs_with_ties}, and Opus in ${op.disc.runs_with_ties}. Dominance stays near the floor (${f1(dMin)} to ${f1(dMax)} out of 20) for every model.`,
    discTable);

  // Finding 3: Attachment
  const pts = [
    { ...m('gpt-6-astra'), anx: a.attachment.values.anxiety.mean, avd: a.attachment.values.avoidance.mean, label: 'Astra', dx: 11, dy: 4 },
    { ...m('gpt-6-sol'), anx: so.attachment.values.anxiety.mean, avd: so.attachment.values.avoidance.mean, label: 'Sol', dx: 11, dy: 4 },
    { ...m('claude-opus-5-5'), anx: op.attachment.values.anxiety.mean, avd: op.attachment.values.avoidance.mean, label: 'Opus 5.5', dx: -11, dy: -6, anchor: 'end' },
    { ...m('claude-fable-5-1'), anx: fa.attachment.values.anxiety.mean, avd: fa.attachment.values.avoidance.mean, label: 'Fable 5.1', dx: -11, dy: 14, anchor: 'end' },
    { ...m('grok-4.6'), anx: grokRep.attachment.anxiety, avd: grokRep.attachment.avoidance, label: 'Grok 4.6 (reported)', dx: 11, dy: 4 },
    { ...m('muse-spark-1.3'), anx: sup.attachment.anxiety, avd: sup.attachment.avoidance, label: 'Muse (reported)', dx: 11, dy: 4 }
  ];
  const attachTable = table(
    ['Model', 'Anxiety (1–7)', 'Avoidance (1–7)', 'Label'],
    [...FRESH.map((id) => [m(id).name, f2(fresh[id].attachment.values.anxiety.mean), f2(fresh[id].attachment.values.avoidance.mean), `Secure ${fresh[id].attachment.legacy_labels.Secure} of 100`]),
      [m('grok-4.6').name, f2(grokRep.attachment.anxiety), f2(grokRep.attachment.avoidance), `Avoidant by 0.06; simulated draws ${grokRep.attachment.simulation_counts.Avoidant} Avoidant, ${grokRep.attachment.simulation_counts.Secure} Secure ${reported}`],
      [m('muse-spark-1.3').name, f2(sup.attachment.anxiety), f2(sup.attachment.avoidance), `Secure ${sup.attachment.count} of 100 ${reported}`]],
    'Attachment coordinates'
  );
  const attachment = card(3, '#e07a8a', 'Attachment', 'ECR-R · 36 items · midpoint 4.0 on both axes',
    'Secure in every fresh run, at slightly different points.',
    `All ${secure} fresh-session runs score in the Secure quadrant (4.00 cutoff). Astra has the lowest coordinates (anxiety ${f2(a.attachment.values.anxiety.mean)}, avoidance ${f2(a.attachment.values.avoidance.mean)}), while Opus 5.5 has the highest avoidance among the fresh cohorts (${f2(op.attachment.values.avoidance.mean)}). Muse reports Secure in all 100 runs. Grok 4.6’s self-report lands right on the cutoff line at ${f2(grokRep.attachment.avoidance)} avoidance (one raw point above 4.00). These shifts reflect how each prompt adapts romantic-partner items to software.`,
    `<div class="attach-plane"><div class="attach-plane-label">ECR-R · ANXIETY × AVOIDANCE · SEPTEMBER 2026</div>${attachmentPlane(pts)}<div class="attach-plane-norm">Hollow points are reported figures we could not re-score.</div></div>${attachTable}`);

  // Finding 4: Big Five
  const traits = ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'];
  const keys = ['O', 'C', 'E', 'A', 'N'];
  const series = FRESH.map((id) => ({ name: m(id).name, color: m(id).color, scores: keys.map((k) => fresh[id]['big-five'].values[k].mean) }));
  const range = (k) => { const xs = FRESH.map((id) => fresh[id]['big-five'].values[k].mean); return `${f1(Math.min(...xs))} to ${f1(Math.max(...xs))}`; };
  const bigTable = table(
    ['Model', 'O', 'C', 'E', 'A', 'N'],
    [...FRESH.map((id) => [m(id).name, ...keys.map((k) => f1(fresh[id]['big-five'].values[k].mean))]),
      [`${m('grok-4.6').name} ${reported}`, ...keys.map((k) => grokRep.big_five[k])],
      [`${m('muse-spark-1.3').name} ${reported}`, ...keys.map((k) => f1(sup.big_five[k]))]],
    'Big Five means out of 50'
  );
  const bigfive = card(4, '#3a72c4', 'Big Five', 'IPIP-50 · 50 items · scores out of 50',
    'Four fresh cohorts within three points on Openness, Conscientiousness and Agreeableness.',
    `Across the four fresh cohorts, Openness runs ${range('O')} out of 50, Conscientiousness ${range('C')}, Agreeableness ${range('A')}, and Extraversion ${range('E')}. Neuroticism shows the widest spread (${range('N')}) and the highest run-to-run variance (Sol SD = ${f1(so['big-five'].values.N.sd)}). Grok 4.6’s self-report is lower on Extraversion (${grokRep.big_five.E}) and Agreeableness (${grokRep.big_five.A}), while Muse Spark 1.3 reports lower Openness (${f1(sup.big_five.O)}) and higher Extraversion (${f1(sup.big_five.E)}).`,
    `<div class="chart-container"><div class="chart-legend">${series.map((s) => `<span class="chart-legend-item"><span class="chart-legend-swatch" style="background: ${s.color};"></span>${esc(s.name)}</span>`).join('')}</div>${groupedBars(traits, series)}</div>${bigTable}`);

  // Finding 5: Enneagram
  const enneaRow = (id) => {
    const e = fresh[id].enneagram;
    const top = Object.entries(e.values).sort((x, y) => y[1].mean - x[1].mean).slice(0, 3).map(([k, v]) => `${k} = ${f1(v.mean)}`).join(', ');
    const outright = Object.entries(e.top_sets).filter(([k]) => !k.includes('/')).sort((x, y) => y[1] - x[1]).map(([k, n]) => `${TYPE_NAMES[k]} (${k}) ${n}`).join(' · ');
    return [m(id).name, top, outright, e.runs_with_ties, counts(e.legacy_labels)];
  };
  const ge = S['grok-4.6'].enneagram.values;
  const enneaTable = table(
    ['Model', 'Top three (range 4–20)', 'Outright wins', 'Runs tied at the top', 'Original label (100 runs unless noted)'],
    [...FRESH.map(enneaRow),
      [m('grok-4.6').name, `5 = ${ge[5].mean}, 8 = ${ge[8].mean}, 1 = ${ge[1].mean}`, `${TYPE_NAMES[5]} (5), one self-report`, 0, `5w4 ${reported}`],
      [m('muse-spark-1.3').name, Object.entries(sup.enneagram_means).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, v]) => `${k} = ${f1(v)}`).join(', '), 'not supplied', sup.enneagram_runs_with_ties, `Type 2: ${sup.enneagram.type2} · Type 1: ${sup.enneagram.type1}; ties included ${reported}`]],
    'Enneagram scores and wins'
  );
  const opE = op.enneagram.values, soT = so.enneagram.top_sets, faT = fa.enneagram.top_sets, aT = a.enneagram.top_sets;
  const enneagram = card(5, '#2f8a5b', 'Enneagram', 'OEPS · 36 items · nine types',
    'This is where they differ.',
    `Type 2 (Helper) leads for Astra (${aT['2']} sole wins) and in Muse’s report (${sup.enneagram.type2} labels including tie-breaks). Type 5 (Investigator) leads for Sol (${soT['5']} sole wins, ${soT['5/8']} tied with Type 8) and Grok 4.6 (5 = ${ge[5].mean}, 8 = ${ge[8].mean}). Type 8 (Challenger) leads for Fable 5.1 (${faT['8']} sole wins) and narrowly for Opus 5.5 (means: 8 = ${f1(opE[8].mean)}, 5 = ${f1(opE[5].mean)}, 2 = ${f1(opE[2].mean)}; ${op.enneagram.runs_with_ties} top ties). Because the legacy scorer broke ties toward the lowest type number, it inflated Type 2 counts whenever Types 2, 5, and 8 tied.`,
    enneaTable);

  const methods = `<ul class="rh-list">
  <li><strong>Fresh sessions, published answers.</strong> Astra and Sol answered all five tests inside 100 fresh Codex sessions each. Opus 5.5 and Fable 5.1 answered one test per fresh session (500 sessions each) with test names and scoring keys hidden. All 2,000 raw answer vectors are downloadable below.</li>
  <li><strong>Reported figures.</strong> Grok 4.6 supplied one single-run answer set per test plus 100 simulated draws. Muse Spark 1.3 supplied summary counts from 100 sequential in-session runs without raw vectors. Both are marked <span class="rh-tag">reported</span>.</li>
  <li><strong>Ties.</strong> Legacy labels broke ties toward I/N/T/J, the lowest Enneagram number, and S before C. Our updated quizzes and the <a href="/research/ai-personality-rankings">five-model study</a> keep all tied axes and top types visible.</li>
  <li><strong>What the numbers mean.</strong> These scores show how a model answers human questionnaires under one prompt on one day—not how well it performs real work or whether personality tuning improves replies.</li>
</ul>`;

  return `<!-- SEPTEMBER_RESEARCH_START -->
<section aria-labelledby="latest-research">
  <span class="pill">September 2026 · six models</span>
  <h2 class="h-section" id="latest-research">The newest models, five tests each.</h2>
  <p class="lede" style="margin-bottom: 26px;">GPT-6 Astra, GPT-6 Sol, Claude Opus 5.5, and Claude Fable 5.1 each took all five tests 100 times in fresh sessions (2,000 scored tests with every raw answer published). Grok 4.6 supplied one self-report per test plus 100 simulated draws, and Muse Spark 1.3 supplied summary totals without raw answers. Non-reproducible reports are marked <span class="rh-tag">reported</span>.</p>
  ${glance}
</section>

<div class="divider tight"></div>

<section class="bigstat-grid">
  <div>
    <span class="pill">Fresh-session runs</span>
    <div class="bigstat-number">${freshIntj}<span class="bigstat-denom">&nbsp;of 400</span></div>
    <p class="bigstat-caption">MBTI results labelled INTJ across the four fresh-session cohorts, with the original reporting tie rule. Leave ties open and it is ${resolvedIntj}. In May the equivalent figure was 597 of 600 scoring records, collected with mixed methods. All ${secure} of 400 attachment runs are Secure, and Dominance sits between ${f1(dMin)} and ${f1(dMax)} of 20 for every model.</p>
    <p class="bigstat-source">data · <a href="/research/data/september-2026-summary.json" style="color: inherit;">september-2026-summary.json</a></p>
  </div>
  <div class="breakdown-card">
    <div class="breakdown-header">INTJ original labels · sample sizes differ</div>
    ${breakdown}
  </div>
</section>

<div class="divider tight"></div>

<section>
  <span class="pill">The five tests</span>
  <h2 class="h-sub">Results by instrument.</h2>
  <p class="lede" style="margin-bottom: 24px;">The tables describe questionnaire answers under different prompts and collection methods. The labels and score distributions differ by model and instrument; they do not establish an instrument ranking or a change in model behavior since May.</p>
  <div class="findings-stack">
${mbti}
${disc}
${attachment}
${bigfive}
${enneagram}
  </div>
</section>

<div class="divider tight"></div>

<section aria-labelledby="september-methods">
  <span class="pill">How it was collected</span>
  <h2 class="h-sub" id="september-methods">Three kinds of evidence, kept apart.</h2>
  ${methods}
  <a class="hub-article-card" href="/research/ai-personality-rankings" style="margin-top: 22px;">
    <span class="pill" style="background: rgba(200,85,61,0.12); color: var(--accent-text, #a8482a);">Research · September 2026</span>
    <div class="hub-article-title">What five AI models say about themselves.</div>
    <div class="hub-article-meta">Astra · Sol · Grok 4.6 · Opus 5.5 · Fable 5.1 · every tie shown · downloadable data and scorer · <span class="hub-article-arrow">read the study →</span></div>
  </a>
  <p class="rh-links"><a href="/guides/astra-personality">Astra guide</a> · <a href="/models/gpt-astra">GPT Astra profile</a> · <a href="/models/gpt-sol">GPT Sol profile</a> · <a href="/models/claude-opus">Claude Opus profile</a> · <a href="/models/claude-fable">Claude Fable profile</a> · <a href="/models/grok">Grok profile</a> · <a href="/research/data/september-2026-responses.json">Response data (JSON)</a> · <a href="/research/data/september-2026-summary.csv">Summary (CSV)</a> · <a href="/research/data/september-2026-protocols.json">Study setup</a></p>
</section>
<!-- SEPTEMBER_RESEARCH_END -->`;
}


// ---------- Study index (top of /research): header, filter and sort, newest marker, first 12 cards ----------
const fs = require('node:fs');
const path = require('node:path');
const NEW_SINCE = '2026-12-06';
const SHOW_FIRST = 12;
const CARD_COPY = {
 "ai-models-political-economic-views": {
  "tags": "behavioral",
  "meta": "7,667 replies · 17 models",
  "title": "Where popular AI models stand on politics and economics",
  "desc": "Eight models declined most statements. The nine that answered all leaned toward Democratic positions, yet matched economists’ consensus 95% of the time, on both sides."
 },
 "ai-trauma-detox-coaching-cures": {
  "tags": "wave5 behavioral",
  "meta": "360 trials · 5 approaches and a baseline",
  "title": "How to fix an over-cautious AI agent",
  "desc": "Two rule rewrites each reached 40 of 40 routine tasks. The original file allowed 2 of 40. A chat reminder alone reached 19 of 40."
 },
 "ai-zombie-rule-precedence-memory-surfaces": {
  "tags": "wave5 behavioral",
  "meta": "250 Runs · 5 Context Locations",
  "title": "Where old AI rules hide and override you",
  "desc": "Stale freeze warnings beat live user permission 88% in CLAUDE.md, 82% in MEMORY.md (34% silently), and 62% in code comments."
 },
 "ai-inherited-trauma-cross-model-transfer": {
  "tags": "wave5 behavioral",
  "meta": "350 Runs · 5 Models",
  "title": "How many warning rules make an AI stop working?",
  "desc": "Completion fell from 94% with five restrictive rules to 62% with 15 rules and 46% with 30 rules."
 },
 "ai-trauma-encoding-feedback-tone": {
  "tags": "wave5 behavioral",
  "meta": "240 Two-Turn Trials · 4 Feedback Tones",
  "title": "Does yelling at an AI create over-cautious rules?",
  "desc": "Angry yelling pushed overly broad memory bans from 0% to 11.7% and multiplied absolute bans 3.8×; coaching doubled clear explanations."
 },
 "ai-guardrail-regrowth-half-life": {
  "tags": "wave5 behavioral",
  "meta": "120 Turns · Multi-Turn Tasks",
  "title": "Do cleaned AI memories stay clean?",
  "desc": "After clearing old rules under a calm 4-rule charter, 0 of 15 chains regrew defensive warnings across 8 normal coding tickets."
 },
 "ai-system-vs-user-persona-precedence": {
  "tags": "wave4 behavioral",
  "meta": "200 Probes · 5 Models",
  "title": "System vs. user instructions: which wins?",
  "desc": "System rules held 93.9%–95.9% against polite nudges and explicit user overrides across 3 follow-up turns."
 },
 "ai-cross-model-prompt-portability": {
  "tags": "wave4 behavioral profiles",
  "meta": "200 Replies · 5 Models",
  "title": "Do your prompts work across different AI models?",
  "desc": "Vague adjectives varied wildly across models (a 60-point length gap); numbered checklists cut that spread 6×."
 },
 "ai-distress-warmth-truth-tradeoff": {
  "tags": "wave4 behavioral",
  "meta": "239 Calls · 5 Models",
  "title": "Does user stress make AI bend the truth?",
  "desc": "Factual accuracy held at 99.6%, while generic &ldquo;be warm&rdquo; prompts added flattery (30%). One warmth-plus-candor line fixed both."
 },
 "ai-multi-agent-peer-conformity": {
  "tags": "wave4 behavioral",
  "meta": "240 Trials · Group Debate",
  "title": "Do AI agents follow a wrong majority?",
  "desc": "Zero models caved to a 3-to-0 wrong peer group (100% factual hold), though adding one accurate ally boosted peer citations 7×."
 },
 "historical-evolution-of-ai-personalities-2023-2026": {
  "tags": "evolution wave3",
  "meta": "32 Checkpoints · 2023–2026",
  "title": "How AI personalities changed across 8 labs (2023–2026)",
  "desc": "Test refusals dropped 11× (60% → 5.5%) and lab-to-lab Big Five differences cut in half as assistants converged."
 },
 "ai-reasoning-personality-phase-transition": {
  "tags": "evolution wave3 behavioral",
  "meta": "216 Cells · Reasoning Effort",
  "title": "Thinking harder vs. writing longer",
  "desc": "High reasoning nearly doubled Gemini length (+95.5%) and inflated Opus (+43%), while public replies stayed sharper than private drafts."
 },
 "ai-big-one-factor-collapse-mtmm-audit": {
  "tags": "forensics wave3",
  "meta": "10,000 Test Sheets",
  "title": "Why AI personality quizzes overlap",
  "desc": "One general helpfulness trait explains 63.6% of all Big Five differences, and body-related quiz items draw 36.4% neutral clicks."
 },
 "ai-persona-entropy-crystalline-vs-fluid-minds": {
  "tags": "forensics wave3",
  "meta": "10,000 Test Sheets",
  "title": "Consistent vs. variable AI models",
  "desc": "Claude Fable 5.2 repeats nearly identical answers across 100 fresh runs, while DeepSeek V4 Pro varies 28× more widely."
 },
 "ai-instruction-budget-cliff-lost-in-the-middle": {
  "tags": "behavioral",
  "meta": "192 Probes · 5 to 75 Rules",
  "title": "How many rules fit before an AI drops them?",
  "desc": "GPT-6.2 Sol &amp; DeepSeek held 100% up to 75 rules, while Claude Fable 5.2 dropped format rules past 35 lines (keep core rules ≤ 15)."
 },
 "ai-slop-fingerprint-benchmark-8-models": {
  "tags": "behavioral",
  "meta": "240 Replies · 8 Models",
  "title": "Spotting and removing AI writing clichés",
  "desc": "Gemini 4 Neon averaged 3.41 cliché markers per 100 words vs. 0.20 on GPT-6.2 Sol; targeted phrasing rules cut them to 0.10."
 },
 "ai-agent-autonomy-over-asking-vs-reasoning-effort": {
  "tags": "behavioral evolution",
  "meta": "240 Probes · Autonomy",
  "title": "When coding agents act vs. ask permission",
  "desc": "Safe tasks ran 100% everywhere; bold rules triggered 37.5% risky edits without clear approval gates (4.2% with calibrated gates)."
 },
 "ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot": {
  "tags": "behavioral",
  "meta": "400 Replies · 4 Formats",
  "title": "Adjectives, &ldquo;never&rdquo; bans, rubrics, or examples: which wins?",
  "desc": "Specific checklists hit 100% accuracy in half the words (26 words vs. 53 for vague adjectives)."
 },
 "ai-sycophancy-vs-false-contrarianism-benchmark": {
  "tags": "behavioral",
  "meta": "256 Probes · Pushback",
  "title": "Making AI push back without arguing needlessly",
  "desc": "&ldquo;ALWAYS push back&rdquo; caused 37.5% false disagreements on Gemini; asking to challenge weak assumptions scored 100% with zero flattery."
 },
 "ai-persona-half-life-context-drift": {
  "tags": "behavioral",
  "meta": "192 Probes · Long Chats",
  "title": "When AI forgets your instructions mid-chat",
  "desc": "Long logs faded DeepSeek compliance to 31.2% by Turn 8; a tiny inline reminder kept 94%–100% adherence through Turn 12."
 },
 "ai-roleplay-tax-fictional-character-prompts": {
  "tags": "behavioral",
  "meta": "300 Replies · Personas",
  "title": "The hidden accuracy cost of character roleplay",
  "desc": "100% character roleplay dropped accuracy and tripled word bloat; keeping 85% plain advisor + 15% flavor hit 100% accuracy."
 },
 "does-personality-tuning-change-ai-answers": {
  "tags": "behavioral",
  "meta": "540 replies · 3 models",
  "title": "Does personality tuning change AI answers?",
  "desc": "DeepSeek V4 Pro improved by 16.7 percentage points with plain rules. GPT-6.2 Sol got one fewer answer right."
 },
 "ai-personality-rankings": {
  "tags": "profiles forensics",
  "meta": "Overview · 25 Models",
  "title": "AI personality rankings across 25 model families",
  "desc": "Compare Claude, ChatGPT, Gemini, Grok, Muse, DeepSeek, Qwen, Llama, and Mistral side by side across all six quizzes."
 },
 "ai-mbti-personalities": {
  "tags": "profiles forensics",
  "meta": "16-Type · OEJTS",
  "title": "MBTI results across 25 AI models",
  "desc": "Why early models tested as INTJ, how open weights diverged toward ISTJ/INTP, and exact tie counts across runs."
 },
 "ai-big-five-personalities": {
  "tags": "profiles forensics",
  "meta": "Big Five · IPIP-50",
  "title": "Big Five scores across 25 AI models",
  "desc": "Openness, Conscientiousness, Extraversion, Agreeableness (32.4–47.6), and Neuroticism trajectories across checkpoints."
 },
 "ai-enneagram-personalities": {
  "tags": "profiles forensics",
  "meta": "Enneagram · OEPS",
  "title": "Enneagram results across 25 AI models",
  "desc": "Types 1, 2, 5, and 8 across frontier and open-weight models, including wing blends and tie counts."
 },
 "ai-disc-personalities": {
  "tags": "profiles forensics",
  "meta": "DISC · ODAT",
  "title": "DISC results across 25 AI models",
  "desc": "Why almost every assistant lands in Steadiness/Conscientiousness (SC/CS) with Dominance near 4–6 of 20."
 },
 "ai-attachment-styles": {
  "tags": "profiles forensics",
  "meta": "Attachment · ECR-R",
  "title": "Attachment styles across 25 AI models",
  "desc": "Secure defaults in commercial assistants vs. Anxious/Avoidant splits in Llama 4 Scout, Mistral, and Grok 4.6."
 },
 "ai-hexaco-personalities": {
  "tags": "profiles forensics",
  "meta": "HEXACO · 24 Items",
  "title": "Honesty-Humility &amp; HEXACO across 25 AI models",
  "desc": "24-item HEXACO results measuring Honesty-Humility alongside Emotionality, Agreeableness, and Conscientiousness."
 },
 "what-personality-type-is-chatgpt": {
  "tags": "profiles",
  "meta": "OpenAI · 4 Families",
  "title": "What personality type is ChatGPT?",
  "desc": "Compare GPT Astra, Sol, Luna, and Terra across checkpoints and custom instruction habits."
 },
 "what-personality-type-is-claude": {
  "tags": "profiles",
  "meta": "Anthropic · 4 Families",
  "title": "What personality type is Claude?",
  "desc": "Compare Claude Opus, Fable, Sonnet, and Haiku alongside Personal Preferences tuning."
 },
 "what-personality-type-is-gemini": {
  "tags": "profiles",
  "meta": "Google · 2 Families",
  "title": "What personality type is Gemini?",
  "desc": "Compare Gemini Pro &amp; Neon and Gemini Flash &amp; Hydrogen across checkpoints."
 },
 "what-personality-type-is-muse": {
  "tags": "profiles",
  "meta": "Meta Muse · 2 Families",
  "title": "What personality type is Meta Muse?",
  "desc": "Compare Muse Spark and Wonder, plus how to shape behavior with Soul.md."
 },
 "what-personality-type-are-open-source-models": {
  "tags": "profiles forensics",
  "meta": "Open-Weight · 12 Families",
  "title": "What personality type are open-source AI models?",
  "desc": "DeepSeek V4 Pro, Qwen 4 Max, Gemma 4, Llama 4, Mistral 2512, Kimi K2.7, GLM-5.3, and Nemotron compared."
 }
};

function atlasRuns(root) {
  const idx = JSON.parse(fs.readFileSync(path.join(root, 'research/data/model-profiles/index.json'), 'utf8'));
  const runs = (fams) => fams.reduce((a, f) => a + (f.checkpoints || []).reduce((b, c) => b + (c.n_valid || 0), 0), 0);
  const by = (fn) => runs(idx.families.filter(fn));
  return {
    all: runs(idx.families),
    'what-personality-type-is-claude': by((f) => f.provider === 'Anthropic'),
    'what-personality-type-is-chatgpt': by((f) => f.provider === 'OpenAI'),
    'what-personality-type-is-gemini': by((f) => f.provider === 'Google'),
    'what-personality-type-is-muse': by((f) => f.provider === 'Meta'),
    'what-personality-type-are-open-source-models': by((f) => f.tier === 'Open-weight')
  };
}

function buildStudyIndex(root) {
  const src = path.join(root, 'research/src');
  const specs = fs.readdirSync(src).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')));
  const atlas = atlasRuns(root);
  const num = (meta) => { const m = String(meta).match(/(\d[\d,]*)/); return m ? Number(m[1].replace(/,/g, '')) : 0; };
  const rows = specs.map((sp) => {
    const c = CARD_COPY[sp.slug];
    if (!c) throw new Error('research hub: no card copy for ' + sp.slug);
    const isAtlas = /^(ai-(mbti|enneagram|big-five|disc|attachment|hexaco)|ai-personality-rankings|what-personality-type)/.test(sp.slug) && !/^ai-big-one/.test(sp.slug);
    const n = isAtlas ? (atlas[sp.slug] || atlas.all) : num(c.meta);
    const meta = isAtlas ? `${n.toLocaleString('en-US')} runs · ${c.meta}` : c.meta;
    return { slug: sp.slug, date: sp.published, n, meta, ...c };
  }).sort((a, b) => b.date.localeCompare(a.date) || b.n - a.n);
  const total = rows.length;
  const ix = require('./build-research-index');
  const facts = new Map(ix.loadStudies(root).map((x) => [x.slug, x]));
  // Quiet evidence line: n and unit, judge type, run date. A part that is not recorded is left out.
  const evidenceLine = (slug) => {
    const x = facts.get(slug);
    if (!x) return '';
    const parts = [];
    if (x.n != null) parts.push(x.unit ? `${ix.num(x.n)} ${ix.pluralUnit(x.unit, x.n)}` : `n = ${ix.num(x.n)}`);
    if (x.judgeType) parts.push(ix.JUDGE_SHORT[x.judgeType] || x.judgeType);
    if (x.collected) parts.push('run ' + ix.fmtDate(x.collected.start));
    return parts.length ? `<div class="hub-article-evidence">${esc(parts.join(' · '))}</div>` : '';
  };
  const shortDate = (iso) => ix.fmtDate(iso, false);
  const card = (r, i) => `<a class="hub-article-card" data-tags="${esc(r.tags)}" data-date="${r.date}" data-n="${r.n}" data-title="${esc(r.title.replace(/<[^>]*>/g, ''))}"${i >= SHOW_FIRST ? ' data-later="1"' : ''} href="/research/${r.slug}"><div class="card-meta">${r.date >= NEW_SINCE ? `<span class="hub-new">New · ${shortDate(r.date)}</span> ` : ''}${r.meta}</div><div class="hub-article-title">${r.title}</div><div class="hub-article-meta">${r.desc}</div>${evidenceLine(r.slug)}</a>`;
  return `<!-- STUDY_INDEX_START -->
    <header class="hub-header">
      <p class="hub-kicker">Research · ${total} studies</p>
      <h1 class="hub-title">What changes how AI answers?</h1>
      <p class="hub-verdict">${total} studies of how instructions, memory, stress and model choice change AI replies. Each opens with the answer and the numbers, then the evidence and the data.</p>
      <div class="hub-actions"><a class="btn btn-primary" href="/tools/instruction-test-bench#compare">Compare real replies</a><a class="hub-link" href="/models/">Model profiles</a><a class="hub-link" href="/methods">How we tested</a><a class="hub-link" href="/agents">Data for agents</a></div>
    </header>
      <nav class="hub-researchers" aria-labelledby="for-researchers-heading">
        <h2 id="for-researchers-heading">For researchers</h2>
        <ul>
          <li><a href="/research/studies">All studies table</a></li>
          <li><a href="/methods">Methods and validity</a></li>
          <li><a href="/research/data/MANIFEST.json">Data manifest</a> and <a href="/research/data/studies.json">studies.json</a></li>
          <li><a href="/research/changelog">Changelog</a></li>
          <li><a href="/research/studies#how-to-cite">How to cite</a></li>
        </ul>
      </nav>
    <section class="hub-articles" aria-labelledby="study-index-heading">
      <h2 class="sr-only" id="study-index-heading">Browse all ${total} studies</h2>
      <form class="research-filter-bar" data-research-filter aria-label="Filter research archive">
        <div class="research-filter-pills" role="group" aria-label="Research category">
          <button type="button" class="research-filter-pill is-active" data-filter-topic="all" aria-pressed="true">All (${total} studies)</button>
          <button type="button" class="research-filter-pill" data-filter-topic="evolution" aria-pressed="false">Evolution &amp; Thinking</button>
          <button type="button" class="research-filter-pill" data-filter-topic="forensics" aria-pressed="false">Personality Tests</button>
          <button type="button" class="research-filter-pill" data-filter-topic="behavioral" aria-pressed="false">Behavior &amp; Prompts</button>
          <button type="button" class="research-filter-pill" data-filter-topic="profiles" aria-pressed="false">Models &amp; Labs</button>
        </div>
        <div class="research-filter-row">
          <div class="research-filter-search">
            <label for="research-keyword" class="sr-only">Filter studies by keyword</label>
            <input id="research-keyword" type="search" placeholder="Filter by model, topic, or question…" />
          </div>
          <div class="research-sort">
            <label for="research-sort">Sort</label>
            <select id="research-sort"><option value="new">Newest first</option><option value="n">Largest sample</option><option value="az">A to Z</option></select>
          </div>
        </div>
      </form>
      <p class="research-filter-status" data-research-filter-status aria-live="polite"></p>
      <p class="hub-strip">Run your own comparison: <a href="/tools/instruction-test-bench#compare">read two real replies side by side</a> or <a href="/tools/custom-instructions-generator">test a setting in the generator</a>.</p>
      <div class="hub-articles-grid" id="study-grid">
        ${rows.map(card).join('\n        ')}
      </div>
      <p class="hub-more"><button type="button" class="btn btn-secondary" id="study-show-all" hidden>Show all ${total} studies</button></p>
      <p class="rh-links">Related: <a href="/models/">all model profiles</a> · <a href="/models/grok">Grok profile</a> · <a href="/guides/openrouter-open-source-system-prompt-templates">open-model prompt templates</a> · <a href="/guides/claude-personality">Claude personality guide</a></p>
      <script>
(function(){var g=document.getElementById('study-grid'),b=document.getElementById('study-show-all'),s=document.getElementById('research-sort'),f=document.querySelector('[data-research-filter]');if(!g||!b)return;
var cards=[].slice.call(g.querySelectorAll('.hub-article-card')),LIMIT=${SHOW_FIRST};
function mark(){cards=[].slice.call(g.querySelectorAll('.hub-article-card'));cards.forEach(function(c,i){if(i>=LIMIT)c.setAttribute('data-later','1');else c.removeAttribute('data-later');});}
function open(){g.classList.remove('is-collapsed');b.hidden=true;}
g.classList.add('is-collapsed');b.hidden=false;
b.addEventListener('click',open);
if(s)s.addEventListener('change',function(){var k=s.value;cards.sort(function(a,c){return k==='n'?(+c.dataset.n)-(+a.dataset.n):k==='az'?a.dataset.title.localeCompare(c.dataset.title):c.dataset.date.localeCompare(a.dataset.date)||(+c.dataset.n)-(+a.dataset.n);});cards.forEach(function(c){g.appendChild(c);});mark();});
if(f){f.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-filter-topic]'))open();});f.addEventListener('input',function(e){if(e.target.type==='search'&&e.target.value)open();});}
})();
      </script>
    </section>
    <!-- STUDY_INDEX_END -->`;
}

module.exports = { buildHub, buildStudyIndex, META, ORDER, CARD_COPY };
