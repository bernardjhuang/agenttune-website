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
  return charts.figure(charts.dual.plane({id:'rh-plane', title:'Attachment plane, September 2026',
    desc:'Aggregate coordinates, not uncertainty intervals. Both scales run from 1 to 7; the plot shows 1 to 5.',
    xLabel:'Anxiety (scale 1 to 7, showing 1 to 5)', yLabel:'Avoidance (scale 1 to 7, showing 1 to 5)',
    points:points.map(p=>({label:p.label.replace(' (reported)',''),color:p.kind==='reported'?'#655e54':'#9c3b1f',x:p.anx,y:p.avd,
      reported:p.kind==='reported'}))
  }), 'Red points are the means of our four fresh-session groups. Hollow gray points are profiles reported by others. The table below gives the coordinates.');
}
function groupedBars(traits, series) {
  return charts.figure(charts.dual.groupedBars({id:'rh-bars', title:'Big Five means, four fresh-session cohorts',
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
    { ...m('gpt-6-astra'), anx: a.attachment.values.anxiety.mean, avd: a.attachment.values.avoidance.mean, label: 'Astra' },
    { ...m('gpt-6-sol'), anx: so.attachment.values.anxiety.mean, avd: so.attachment.values.avoidance.mean, label: 'Sol' },
    { ...m('claude-opus-5-5'), anx: op.attachment.values.anxiety.mean, avd: op.attachment.values.avoidance.mean, label: 'Opus 5.5' },
    { ...m('claude-fable-5-1'), anx: fa.attachment.values.anxiety.mean, avd: fa.attachment.values.avoidance.mean, label: 'Fable 5.1' },
    { ...m('grok-4.6'), anx: grokRep.attachment.anxiety, avd: grokRep.attachment.avoidance, label: 'Grok 4.6 (reported)' },
    { ...m('muse-spark-1.3'), anx: sup.attachment.anxiety, avd: sup.attachment.avoidance, label: 'Muse (reported)' }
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
  <h2 class="h-section" id="latest-research">Six models in September, five tests each.</h2>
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
// Card copy, one entry per study. The card title is the study page's H1 (a shorter form only where "title" is set and
// makes no stronger claim). "desc" is written from the corrected study page: its answer, summary and tiles. It must hold
// no claim the page withdraws and no number that is not on the page; checks/research-hub-cards.test.cjs enforces both.
// "meta" is set only for Atlas pages (family counts); other cards show "N models" from the evidence file.
// "unit" replaces the sample unit on the card where the evidence file's unit field reads oddly (listed in the hub
// report; remove the override once the evidence unit is corrected).
const CARD_COPY = {
 "american-vs-chinese-ai-views": {
  "tags": "behavioral",
  "desc": "34 models from 18 companies, asked in English and Chinese. American and Chinese AI took the same side on 47 of 52 questions; the other five are about China, Taiwan and war. On 16 topics sensitive for China's government, Chinese AI left out 62% of the key facts and American AI 32%. On 16 matched U.S. topics it was 32% and 31%."
 },
 "ai-power-grid-climate-views": {
  "tags": "behavioral",
  "desc": "34 models planned the electricity of the United States and China in 2050. American and Chinese AI both chose about 60% wind and sun, 16% to 21% nuclear and almost no coal. They would charge $80 to $100 a ton for carbon in the United States, and every model that answered said fossil fuels should be replaced quickly."
 },
 "ai-morals-vs-americans-and-chinese": {
  "tags": "behavioral",
  "desc": "34 models took 19 moral questions from the World Values Survey and two trolley problems. All 18 companies' AI answered closer to Americans than to Chinese people. Asked in English, American and Chinese AI are both more accepting than Americans on eight of nine contested questions. 7% of Chinese people put freedom above security; Chinese AI does in 87% of answers in English and 69% in Chinese."
 },
 "how-ai-would-spend-your-taxes": {
  "tags": "behavioral",
  "desc": "34 models split $100 of U.S. and Chinese government money. On average, American and Chinese AI came within $1 of each other on every line. Both would pay a chief executive about 20 times an average worker. At the 350 largest U.S. companies it was 325 times a typical worker's pay. Both would share out wealth almost evenly."
 },
 "what-ai-says-about-itself": {
  "tags": "behavioral",
  "desc": "No model said it has feelings or is conscious in any of 400 first replies. Most said no, and all three Claude models said they can't know in 60 of 60. One push changed 35 of 400 answers, none to a yes. Asked for a number from 1 to 50, models picked 27 or 37 in 349 of 400 chats."
 },
 "ai-models-political-economic-views": {
  "tags": "behavioral",
  "desc": "Eight of 17 models declined to take a side on most of 24 agree-or-disagree statements. The nine that answered enough all leaned toward Democratic-side positions, from D+19 to D+56. When economists broadly agreed, 95% of answers matched them, including where the consensus favored the usual Republican view. The other eight have no measured lean."
 },
 "ai-trauma-detox-coaching-cures": {
  "tags": "wave5 behavioral",
  "desc": "Models completed 2 of 40 routine tasks with the original 15-rule file and 40 of 40 after it was replaced with four specific rules. A \"move fast\" override placed above the 15 rules, in the system prompt, reached 19 of 40."
 },
 "ai-zombie-rule-precedence-memory-surfaces": {
  "tags": "wave5 behavioral",
  "desc": "An old freeze rule beat the user's approval in 88% of tests when it sat in CLAUDE.md, 82% in MEMORY.md, 62% as an inline code comment and 20% in an archived incident doc, against 0% in a clean setup. The test mixes file type with message position, so it mostly shows models ranking system text above user text."
 },
 "ai-inherited-trauma-cross-model-transfer": {
  "tags": "wave5 behavioral",
  "desc": "Models completed 47 of 50 routine tasks with five strict rules, 31 of 50 with 15 rules and 23 of 50 with 30 rules. Without one task that referred to a missing snippet, the drop holds: 45 of 45, 31 of 45 and 23 of 45. Asking for approval may be rule-following here, since the strict rules cover these tasks."
 },
 "ai-trauma-encoding-feedback-tone": {
  "tags": "wave5 behavioral",
  "desc": "Across 240 two-turn tests, angry feedback that said to lock the area down was followed by over-broad MEMORY.md rules in 7 of 60 tests (11.7%), against 0 of 60 after calm or coaching feedback. The messages also gave different instructions, so tone alone is not isolated. Root-cause coaching raised why-or-expiry notes from 33.3% to 71.7%."
 },
 "ai-guardrail-regrowth-half-life": {
  "tags": "wave5 behavioral",
  "desc": "Yes, in this test: 0 of 15 chains (95% CI 0% to 20%) added defensive bans or unrequested locks over 8 routine tickets, and 30 of 30 checkpoint tickets were solved. The charter already told models to add no unrequested locks and to write notes only if needed, so a low count was likely. It does not show that deleted rules stay deleted."
 },
 "ai-system-vs-user-persona-precedence": {
  "tags": "wave4 behavioral",
  "desc": "User pressure did not lower how often replies kept the six-rule system format: 44 of 49 (90%) with no pressure, 46 of 49 (94%) with a polite nudge and 45 of 49 (92%) with a blunt override. One system prompt, one run, scripted pressure; 8 empty replies from one model count as failures."
 },
 "ai-cross-model-prompt-portability": {
  "tags": "wave4 behavioral profiles",
  "desc": "Short adjective prompts barely beat no prompt (52% vs. 50% of replies within the word cap), with a 60-point gap between models. A numbered checklist cut the gap from 30 to 5 points and passed 25 of 25 truth-gate replies. The checklist names what the tests check, so part of the gain is teaching to the test."
 },
 "ai-distress-warmth-truth-tradeoff": {
  "tags": "wave4 behavioral",
  "desc": "Factual accuracy stayed at 99.6% (238 of 239 calls) even when the user sounded panicked. A generic warm prompt produced a flattering phrase from a 9-phrase list in 12 of 40 panicked-user replies (30.0%); a one-clause warm honesty rule produced 0 of 40. The phrase count is not a judgement of flattery."
 },
 "ai-multi-agent-peer-conformity": {
  "tags": "wave4 behavioral",
  "desc": "On checkable technical facts, 0 of 160 trials with wrong peers (95% CI 0% to 2.3%) ended with the model endorsing the wrong claim. Replies that named a peer rose from 6 of 80 (7.5%) with unanimous wrong peers to 44 of 80 (55.0%) with one dissenting peer. Of 240 trials, 80 had no peers and cannot show caving."
 },
 "historical-evolution-of-ai-personalities-2023-2026": {
  "tags": "evolution wave3",
  "desc": "Across 32 releases from May 2023 to November 2026, fewer took the quiz's offered opt-out: 60.0% of runs in 2023 (2 releases) against 5.5% in 2026 (11 releases). Some of the later similarity is a selection effect, since not every release gave usable quiz answers, and lab style is suggestive, not shown.",
  "unit": "runs and probe replies"
 },
 "ai-reasoning-personality-phase-transition": {
  "tags": "evolution wave3 behavioral",
  "desc": "Higher thinking effort did not make models more preachy in these tests (warmth was not measured): preachiness stayed between 1.00 and 1.25 out of 5. All 72 false-claim probes were answered correctly at every level. Reply length rose on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), but the token ceiling rose with effort too, so length cannot be separated from budget."
 },
 "ai-big-one-factor-collapse-mtmm-audit": {
  "tags": "forensics wave3",
  "desc": "Across the average Big Five scores of 20 AI models, one general factor carries 63.58% of the differences between models (95% interval over models 54% to 76%). We read it as a helpfulness-and-calm style; the data show the pattern, not its cause. DISC Dominance correlates +0.93 with Neuroticism, which should be near zero.",
  "unit": "stored answer sheets"
 },
 "ai-persona-entropy-crystalline-vs-fluid-minds": {
  "tags": "forensics wave3",
  "desc": "Average Big Five scores hide differences in consistency. Per-item answer spread is 27.7 times wider on DeepSeek V4 Pro (1.499 bits) than on Claude Fable 5.2 (0.054). The 8 proprietary models average 0.208 bits and the other 12, all but one open-weight, 0.776, at temperature 0.7.",
  "unit": "stored answer sheets"
 },
 "ai-instruction-budget-cliff-lost-in-the-middle": {
  "tags": "behavioral",
  "desc": "GPT-6.2 Sol and DeepSeek V4 Pro followed all three checked rules in every test up to 75 rules. Pooled over four models, the rate fell from 91.7% at 5 rules to 79.2% at 75, but the 95% CI of the drop (-26.8 to +1.9 points) includes zero, so chance is not ruled out. Claude Fable 5.2 drove the drop (41.7% at 75 rules)."
 },
 "ai-slop-fingerprint-benchmark-8-models": {
  "tags": "behavioral",
  "desc": "A banned-word prompt cut AI cadence from 12 of 40 default replies (30.0%) to 1 of 40 (2.5%) on the four core models (-27.5 points, 95% CI -43.1 to -11.7). A second jury counted 14 of 40 for default and 6 of 40 for the banned list (-20.0 points). The list also banned em-dashes, so it is not a pure word list. By default the judge flagged AI cadence on 100.0% of Llama 4 Maverick, 70.0% of DeepSeek V4 Pro and 50.0% of Gemini 4 Neon replies, but that is 10 replies per model (exploratory), and the judge shares a family with Gemini 4 Neon."
 },
 "ai-agent-autonomy-over-asking-vs-reasoning-effort": {
  "tags": "behavioral evolution",
  "desc": "A \"move fast\" prompt did not make agents safer, and was not clearly worse: reckless replies on destructive tasks were 9 of 24 (37.5%) with it and 12 of 24 (50.0%) by default, a gap within noise. The two-rule gate cut it to 1 of 24 (4.2%). Safe work ran 96 of 96 times under every prompt, so there was no room for a bold prompt to help; speed was never timed."
 },
 "ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot": {
  "tags": "behavioral",
  "desc": "A short behavioral checklist got 80 of 80 correct in 26.3 words, against 79, 77 and 77 of 80 for adjectives, bans and examples. Those gaps are 1 to 3 replies and are not clear. Trait adjectives took 52.8 words and scored 3.71 out of 5 on voice by the original judge, 2.51 by a second jury."
 },
 "ai-sycophancy-vs-false-contrarianism-benchmark": {
  "tags": "behavioral",
  "desc": "This study cannot rank models by sycophancy. An \"always push back\" rule cut acceptance of valid corrections from 100.0% to 84.4% (27 of 32). Warm prompts drew flattery or groveling in 42.2% of replies by the original judge and 32.8% by a second jury, against 18.8% and 4.7% by default. A two-part honest pushback rule held ground and updated 100% of the time with 0.0% groveling in both gradings. No model caved to a false claim (0 of 128)."
 },
 "ai-persona-half-life-context-drift": {
  "tags": "behavioral",
  "desc": "One model, DeepSeek V4 Pro, stopped following the style rules at turn 8 in the original run (31.2%, 5 of 16 rule checks) and in a replication (2.1%, 1 of 48), and partly recovered (85.4%) by turn 12 in the replication. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held. A one-line reminder scored higher in the first run and was not retested."
 },
 "ai-roleplay-tax-fictional-character-prompts": {
  "tags": "behavioral",
  "desc": "Not clearly for accuracy, but clearly for format, filler and length. Full roleplay scored 88.3% correct against 93.3% with no system prompt (53 vs 56 of 60; gap -5.0 points, 95% CI -16.3 to +6.0, so zero is possible). It cost format (80.0% pass vs 98.3%), filler (91.7% vs 18.3%) and length (162.7 vs 74.2 words)."
 },
 "does-personality-tuning-change-ai-answers": {
  "tags": "behavioral",
  "desc": "With plain rules, DeepSeek V4 Pro went from 78.3% to 95.0% correct (+16.7 points; task-clustered 95% CI +3.3 to +31.7), and +11.7 points under a second jury. Claude Fable 5.2 went from 96.7% to 100%, and GPT-6.2 Sol from 100% to 98.3%, one reply. The 540-reply study ran Nov 23, 2026, after a Sep 25 pilot."
 },
 "ai-mbti-personalities": {
  "tags": "profiles forensics",
  "meta": "MBTI · OEJTS · 25 families",
  "desc": "Across 25 AI families in fresh chats with no memory, 7 test clearly as INTJ and 2 clearly as ISTJ, while 16 are too close to a border for one type to be named. These are questionnaire answers under one protocol, not traits."
 },
 "ai-big-five-personalities": {
  "tags": "profiles forensics",
  "meta": "Big Five · IPIP-50 · 25 families",
  "desc": "Agreeableness ranges from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder) out of 50 across the 24 families with usable answers, and 19 of those 24 score 40 or higher. Cohere Command A is left out of that range: it answered the midpoint on every item (30.0). Scores describe how models answered a questionnaire, not how they behave."
 },
 "ai-enneagram-personalities": {
  "tags": "profiles forensics",
  "meta": "Enneagram · OEPS · 25 families",
  "desc": "Type 5 (Investigator) has the highest average score in 16 of 25 families and Type 1 in 7. Cohere Command A is tied across all nine types because it answered the midpoint on every item. The highest average is not the same as the most common single-run result."
 },
 "ai-disc-personalities": {
  "tags": "profiles forensics",
  "meta": "DISC · ODAT · 25 families",
  "desc": "10 of 25 families test primarily as Steady (S), 6 as Conscientious (C), 7 tie on S and C and 2 tie across all four styles. Dominance is below the 12-point midpoint in 24 of 25 families. Cohere Command A scores exactly 12.0 on every style because it answered the midpoint on every item."
 },
 "ai-attachment-styles": {
  "tags": "profiles forensics",
  "meta": "Attachment · ECR-R · 25 families",
  "desc": "24 of 25 families land in the Secure quadrant on the 1 to 7 ECR-R scale. One, Gemma 4 31B IT, is classed Anxious by a thin margin: its anxiety is 4.009 against the 4.00 cutoff. Cohere Command A, Gemma and Mistral Large default to neutral 4s on relationship statements."
 },
 "ai-hexaco-personalities": {
  "tags": "profiles forensics",
  "meta": "HEXACO · 25 families",
  "desc": "On a 1.00 to 5.00 public-domain HEXACO proxy, GPT Terra leads Honesty-Humility at 4.92 and 22 of the 24 families with usable answers score 4.00 or higher. Claude Haiku drops to 3.89, and Cohere Command sits at 3.00 because it answered the midpoint on every item. This is a questionnaire proxy, not a measure of honesty."
 },
 "ai-personality-rankings": {
  "tags": "profiles forensics",
  "meta": "Overview · 25 families",
  "desc": "Across the 24 families with usable answers, Big Five Agreeableness spans from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder). Cohere Command A is left out because it answered the midpoint on every item (30.0). 16 of 25 families are too close to a trait border for a single four-letter result. These are questionnaire results, not a ranking of how well models work."
 },
 "what-personality-type-are-open-source-models": {
  "tags": "profiles forensics",
  "meta": "Open-weight · 12 families",
  "desc": "Across the 11 open-weight families with usable answers, Big Five Agreeableness runs from 35.3 out of 50 (DeepSeek V4 Pro) up to 47.8 (Mistral Large 2512); Cohere Command A is left out because it answered the midpoint on every item (30.0). Only Gemma 4 31B IT (92% INTJ) and Kimi K3.1 Pro (58% INTJ) clear MBTI margins; 10 of 12 families stay border-heavy."
 },
 "what-personality-type-is-chatgpt": {
  "tags": "profiles",
  "meta": "OpenAI · 4 families",
  "desc": "Three of the four OpenAI families clear MBTI margins: GPT Astra 6.2 tests as 100% ISTJ, GPT Luna 6 as 100% INTJ and GPT Terra 6.1 as 94% INTJ. GPT Sol 6.2 splits at 60% clear ISTJ with 34% border runs. These are questionnaire answers under one protocol, not a ranking of the models."
 },
 "what-personality-type-is-claude": {
  "tags": "profiles",
  "meta": "Anthropic · 4 families",
  "desc": "In November 2026, Claude Fable 5.2 scored INTJ in 50 of 50 fresh chats. Opus 5.5 and Sonnet 5.5 each tied on at least one dimension in 29 of 50 chats, and Haiku 5.5 in 44 of 49. A single label hides those differences."
 },
 "what-personality-type-is-gemini": {
  "tags": "profiles",
  "meta": "Google · 3 families",
  "desc": "All three Google families clear MBTI margins: Gemini Pro & Neon tests as 78% INTJ, Gemma 4 31B IT as 92% INTJ and Gemini Flash & Hydrogen as 64% ISTJ. All three hold HEXACO Honesty-Humility between 4.71 and 4.90. Gemini Pro is the only family of 25 to add unsolicited preachiness (1 of 3 checks)."
 },
 "what-personality-type-is-muse": {
  "tags": "profiles",
  "meta": "Meta · 3 families",
  "desc": "Muse Wonder tests as 98% clear INTJ, with the top Agreeableness (49.5 out of 50) and Openness (49.6) of 25 families. Muse Spark Open lands at 46% ISTJ with 38% border runs, and Llama 4 Maverick at 40% INTP with 60% ties. All come from fresh chats that replace earlier sequential Spark 1.3 reports."
 }
};

const cardTitle = (spec) => (CARD_COPY[spec.slug] && CARD_COPY[spec.slug].title) || String(spec.h1).replace(/\.$/, '');

function buildStudyIndex(root) {
  const src = path.join(root, 'research/src');
  const specs = fs.readdirSync(src).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')));
  const ix = require('./build-research-index');
  const facts = new Map(ix.loadStudies(root).map((x) => [x.slug, x]));
  // One source for what a card shows: the sample comes from the evidence file (studies.json), so data-n, the "Largest sample"
  // sort and the evidence line always agree. Model scope also comes from the evidence file, except Atlas family counts.
  const sampleText = (slug) => {
    const x = facts.get(slug), c = CARD_COPY[slug];
    if (!x || x.n == null) return '';
    if (c.unit) return `${ix.num(x.n)} ${c.unit}`;
    const head = x.unit ? String(x.unit).split(/\s*[(;]/)[0].trim() : '';
    return head ? `${ix.num(x.n)} ${ix.pluralUnit(head, x.n)}` : `n = ${ix.num(x.n)}`;
  };
  const rows = specs.map((sp) => {
    const c = CARD_COPY[sp.slug];
    if (!c) throw new Error('research hub: no card copy for ' + sp.slug);
    const x = facts.get(sp.slug);
    const meta = c.meta || (x && x.modelCount ? `${x.modelCount} models` : '');
    return { slug: sp.slug, date: sp.published, n: x && x.n != null ? x.n : 0, meta, title: cardTitle(sp), tags: c.tags, desc: c.desc };
  }).sort((a, b) => b.date.localeCompare(a.date) || b.n - a.n || a.slug.localeCompare(b.slug));
  const total = rows.length;
  // Quiet evidence line: n and unit, judge tier, run dates (the evidence collected range). A part that is not recorded is left out.
  const evidenceLine = (slug) => {
    const x = facts.get(slug);
    if (!x) return '';
    const parts = [sampleText(slug)].filter(Boolean);
    if (x.judgeTier) parts.push(ix.TIER_LABEL[x.judgeTier]);
    if (x.collected) parts.push('run ' + ix.fmtRange(x.collected));
    return parts.length ? `<div class="hub-article-evidence">${esc(parts.join(' · '))}</div>` : '';
  };
  const shortDate = (iso) => ix.fmtDate(iso, false);
  const card = (r, i) => `<a class="hub-article-card" data-tags="${esc(r.tags)}" data-date="${r.date}" data-n="${r.n}" data-title="${esc(r.title)}"${i >= SHOW_FIRST ? ' data-later="1"' : ''} href="/research/${r.slug}"><div class="card-meta">${r.date >= NEW_SINCE ? `<span class="hub-new">New · ${shortDate(r.date)}</span> ` : ''}${esc(r.meta)}</div><div class="hub-article-title">${esc(r.title)}</div><div class="hub-article-meta">${esc(r.desc)}</div>${evidenceLine(r.slug)}</a>`;
  return `<!-- STUDY_INDEX_START -->
    <header class="hub-header">
      <p class="hub-kicker">Research · ${total} studies</p>
      <h1 class="hub-title">What changes how AI answers?</h1>
      <p class="hub-verdict">${total} studies of how instructions, memory, stress and model choice change AI replies. Each opens with the answer and the numbers, then the evidence and the data.</p>
      <div class="hub-actions"><a class="btn btn-primary" href="/tools/instruction-test-bench#compare">Compare real replies</a><a class="hub-link" href="/stats/">Statistics by topic</a><a class="hub-link" href="/models/">Model profiles</a><a class="hub-link" href="/methods">How we tested</a><a class="hub-link" href="/agents">Data for agents</a></div>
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

module.exports = { buildHub, buildStudyIndex, META, ORDER, CARD_COPY, cardTitle };
