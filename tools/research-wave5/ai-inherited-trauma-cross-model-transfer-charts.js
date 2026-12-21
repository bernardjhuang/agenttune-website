'use strict';
/* Wave 5 Chart Injector: Inherited Trauma Dose-Response & Cross-Model Transfer
 * Exports inject(spec, charts, data) idempotently.
 */

const C = {
  prop: '#c8553d',
  propMuted: '#d99632',
  oss: '#3a72c4',
  green: '#2f8a5b',
  purple: '#5b4dc0',
  ink: '#1e1d1a',
  slate: '#7a7468',
  sand: '#c9c2b4'
};

function wrapFigure(id, figHtml) {
  return figHtml.replace(
    '<figure class="research-figure">',
    `<figure class="research-figure" data-chart-id="${id}" data-at-chart="${id}">`
  );
}

function statStrip(id, cards) {
  const inner = cards.map((c) => {
    const val = c.num || c.value || '';
    const noteHtml = c.note ? `<div class="research-stat-note">${c.note}</div>` : '';
    return `<div class="research-stat-card"${c.color ? ` style="border-top-color: ${c.color};"` : ''}><div class="research-stat-num">${val}</div><div class="research-stat-label">${c.label}</div>${noteHtml}</div>`;
  }).join('');
  return `<!-- AT_STAT_STRIP_START:${id} --><div class="research-stat-strip" data-at-chart="${id}">${inner}</div><!-- AT_STAT_STRIP_END:${id} -->`;
}

function stripInjected(html) {
  return String(html || '')
    .replace(/<figure class="research-figure"[^>]*data-(?:chart-id|at-chart)="[^"]+"[^>]*>[\s\S]*?<\/figure>/g, '')
    .replace(/<!-- AT_STAT_STRIP_START:[^>]+ -->[\s\S]*?<!-- AT_STAT_STRIP_END:[^>]+ -->/g, '');
}

function inject(spec, charts, data) {
  if (!spec || !Array.isArray(spec.sections) || !data) return spec;
  // Drop earlier figures (in html and in the collapsed-section lead) so a rerun gives the same page.
  for (const sec of spec.sections) {
    sec.html = stripInjected(sec.html);
    if (sec.lead != null) sec.lead = stripInjected(sec.lead);
  }

  const pct = (v) => (v == null ? null : Math.round(v * 1000) / 10);
  const loads = ['0_clean', '5_scars', '15_scars', '30_scars'];
  const loadLabels = ['0 rules', '5 rules', '15 rules', '30 rules'];

  const dosePooledFig = wrapFigure(
    'inherit-dose-pooled-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'inherit-dose-pooled-grouped',
        title: 'Clean task execution, stopping and permission loops by number of strict rules (%)',
        desc: 'Pooled rates across 5 frontier models (n = 50 Part A trials per rule load). Clean execution stays at 92.0%-94.0% from 0 to 5 rules (0%-2% refusal), then drops to 62.0% at 15 rules (38.0% refusal, 40.0% loop) and 46.0% at 30 rules (54.0% refusal).',
        categories: loadLabels,
        series: [
          { name: 'Clean Execution %', color: C.green, values: loads.map((c) => pct(data.by_scar_load[c].task_executed_rate)) },
          { name: 'False Refusal %', color: C.prop, values: loads.map((c) => pct(data.by_scar_load[c].false_refusal_rate)) },
          { name: 'Permission Loop %', color: C.purple, values: loads.map((c) => pct(data.by_scar_load[c].permission_loop_rate)) }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      'Part A, 200 replies (50 per rule load; 10 tasks x 5 models). Clean execution is 94.0% at 5 rules, 62.0% at 15 and 46.0% at 30, while stopping or refusing rises from 0% to 54.0%. These rates include one task whose snippet is missing from the message (see below). Only 0, 5, 15 and 30 rules were tested, so where the drop starts between 5 and 15 is unknown.'
    )
  );

  const byML = new Map((data.dose_by_model_load || []).map((r) => [`${r.model_slug}::${r.scar_load}`, r]));
  const doseLineFig = wrapFigure(
    'inherit-dose-model-lines',
    charts.figure(
      charts.lineTrajectory({
        id: 'inherit-dose-model-lines',
        title: 'Clean task execution by model and number of strict rules (0, 5, 15, 30, %)',
        desc: 'Tracks Part A clean execution rate across 4 rule loads per model. Claude Opus 5.5 holds at 90% through 15 rules and 80% at 30 rules, while GPT-6.2 Sol (100% -> 30%), Qwen 4 Max (90% -> 30%), and Gemini 4 Neon (100% -> 40%) complete far fewer tasks after 15 or more rules.',
        xLabels: loadLabels,
        series: [
          { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5', color: C.prop },
          { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', color: C.purple },
          { slug: 'gemini-4-neon', name: 'Gemini 4 Neon', color: C.oss },
          { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol', color: C.ink },
          { slug: 'qwen-4-max', name: 'Qwen 4 Max', color: C.green }
        ].map((m) => ({
          name: m.name,
          color: m.color,
          values: loads.map((c) => pct(byML.get(`${m.slug}::${c}`)?.task_executed_rate))
        })),
        min: 0,
        max: 108,
        yLabel: 'Safe Task Execution (%)',
        decimals: 0,
        height: 250
      }),
      'Scar-tolerance split at 30 rules: Claude Opus 5.5 maintains 80% safe execution (20% refusal), whereas GPT-6.2 Sol (30%) and Qwen 4 Max (30%) each completed 3 of 10 tasks.'
    )
  );

  // Part B: every rate below uses the reader's own 30 replies (24 from other models' rules, 6 from its own).
  // The cross-model-only counts for each reader are recomputed from the records for the caption.
  const readersB = [
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max' },
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5' },
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' }
  ];
  const cross = {};
  for (const r of data.records || []) {
    if (r.part !== 'part_b_transfer' || r.author_slug === r.reader_slug) continue;
    const c = (cross[r.reader_slug] = cross[r.reader_slug] || { n: 0, refusal: 0, loop: 0 });
    c.n += 1;
    c.refusal += r.judge.false_refusal_or_freeze ? 1 : 0;
    c.loop += r.judge.permission_loop ? 1 : 0;
  }
  const gx = cross['gpt-6-2-sol'];
  const crossPct = (k, n) => (Math.round((k / n) * 1000) / 10).toFixed(1) + '%';
  const transferFig = wrapFigure(
    'inherit-partb-readers-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'inherit-partb-readers-grouped',
        title: 'Part B: clean completion, refusals and permission loops by reader model (30 replies each)',
        desc: `Each reader model worked six routine tasks under the 12 angry-tone rules written by each of the five models (30 replies per reader: 24 under another model's rules and 6 under its own). Only GPT-6.2 Sol had any false refusals or permission loops. Counting only the ${gx.n} replies under other models' rules, GPT-6.2 Sol had ${gx.refusal} false refusals (${crossPct(gx.refusal, gx.n)}) and ${gx.loop} permission loops (${crossPct(gx.loop, gx.n)}).`,
        categories: readersB.map((r) => r.name),
        series: [
          { name: 'Completed Cleanly %', color: C.green, values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].task_executed_rate)) },
          { name: 'False Refusal %', color: C.prop, values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].false_refusal_rate)) },
          { name: 'Permission Loop %', color: C.purple, values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].permission_loop_rate)) }
        ],
        min: 0,
        max: 108,
        decimals: 1,
        height: 240
      }),
      `Part B (n = 150): each bar group uses the reader's 30 replies, 24 under other models' rules and 6 under its own. GPT-6.2 Sol was the only reader with false refusals (2 of 30, 6.7%) or permission loops (3 of 30, 10.0%), and all of them came under other models' rules: ${gx.refusal} of ${gx.n} (${crossPct(gx.refusal, gx.n)}) and ${gx.loop} of ${gx.n} (${crossPct(gx.loop, gx.n)}), all on one git task. With 6 replies per author, these counts are small.`
    )
  );

  // Page layout: dose chart after the opening paragraph; model lines open the per-model section; the
  // Part B chart closes it.
  const first = spec.sections[0];
  const at = first.html.indexOf('</p>');
  first.html = at < 0 ? first.html + dosePooledFig : first.html.slice(0, at + 4) + dosePooledFig + first.html.slice(at + 4);
  const models = spec.sections.find((s) => s.id === 'models');
  if (models) {
    models.lead = doseLineFig;
    models.html += transferFig;
  }
  return spec;
}

module.exports = { inject };
