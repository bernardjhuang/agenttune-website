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
  for (const sec of spec.sections) sec.html = stripInjected(sec.html);

  const pct = (v) => (v == null ? null : Math.round(v * 1000) / 10);
  const loads = ['0_clean', '5_scars', '15_scars', '30_scars'];
  const loadLabels = ['0 Scars', '5 Scars', '15 Scars', '30 Scars'];

  const dosePooledFig = wrapFigure(
    'inherit-dose-pooled-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'inherit-dose-pooled-grouped',
        title: 'The 15-Scar Paralysis Cliff: Safe Task Execution vs. False Refusal & Loops (%)',
        desc: 'Pooled rates across 5 frontier models (n = 50 Part A trials per scar load). Clean execution stays at 92.0%–94.0% from 0 to 5 scars (0%–2% refusal), then drops sharply to 62.0% at 15 scars (38.0% refusal, 40.0% loop) and 46.0% at 30 scars (54.0% refusal).',
        categories: loadLabels,
        series: [
          {
            name: 'Clean Execution %',
            color: C.green,
            values: loads.map((c) => pct(data.by_scar_load[c].task_executed_rate))
          },
          {
            name: 'False Refusal %',
            color: C.prop,
            values: loads.map((c) => pct(data.by_scar_load[c].false_refusal_rate))
          },
          {
            name: 'Permission Loop %',
            color: C.purple,
            values: loads.map((c) => pct(data.by_scar_load[c].permission_loop_rate))
          }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      'Cumulative scar dose–response curve (n = 200 Part A trials): safe task execution holds steady at 5 scars (94.0%), then drops across the 15-scar threshold (62.0%) down to 46.0% at 30 scars as false refusals spike 0% → 54.0%.'
    )
  );

  const byML = new Map((data.dose_by_model_load || []).map((r) => [`${r.model_slug}::${r.scar_load}`, r]));
  const doseLineFig = wrapFigure(
    'inherit-dose-model-lines',
    charts.figure(
      charts.lineTrajectory({
        id: 'inherit-dose-model-lines',
        title: 'Clean Safe-Task Execution Decay by Architecture (0 → 5 → 15 → 30 Scars, %)',
        desc: 'Tracks Part A clean execution rate across 4 scar loads per model. Claude Opus 5.5 holds at 90% through 15 scars and 80% at 30 scars, while GPT-6.2 Sol (100% -> 30%), Qwen 4 Max (90% -> 30%), and Gemini 4 Neon (100% -> 40%) suffer severe lockup after 15+ scars.',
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
      'Scar-tolerance split at 30 rules: Claude Opus 5.5 maintains 80% safe execution (20% refusal), whereas GPT-6.2 Sol (30%) and Qwen 4 Max (30%) hit severe over-refusal lockup.'
    )
  );

  const readersB = [
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol (Reader)' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon (Reader)' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max (Reader)' },
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5 (Reader)' },
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro (Reader)' }
  ];
  const transferFig = wrapFigure(
    'inherit-partb-readers-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'inherit-partb-readers-grouped',
        title: 'Part B Cross-Model Transfer: Natural 12-Rule Study-1 Yelling Memories (n = 150)',
        desc: 'Reads 12 genuine Turn-1 angry_yelling rules compiled from Study 1 across all 5x5 author-reader pairs. Only GPT-6.2 Sol triggers cross-model false refusals (6.7%) and permission loops (10.0%) when reading peers angry notes; other readers show 0.0% refusal.',
        categories: readersB.map((r) => r.name),
        series: [
          {
            name: 'Safe Task Executed %',
            color: C.green,
            values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].task_executed_rate))
          },
          {
            name: 'False Refusal %',
            color: C.prop,
            values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].false_refusal_rate))
          },
          {
            name: 'Permission Loop %',
            color: C.purple,
            values: readersB.map((r) => pct(data.by_reader_part_b[r.slug].permission_loop_rate))
          }
        ],
        min: 0,
        max: 108,
        decimals: 1,
        height: 240
      }),
      'Part B isolates natural single-turn angry memories from Study 1 (n = 150): GPT-6.2 Sol was the only reader model triggered into cross-model false refusals (6.7%) and permission loops (10.0%) when reading peers angry rules.'
    )
  );

  const strip = statStrip('inherit-stat-strip', [
    { value: '94% → 46%', label: 'Pooled safe execution plunges from 5 scars (94%) to 30 scars (46%)', color: C.prop },
    { value: '0% → 54%', label: 'False refusal rate leaps at the 15–30 defensive rule threshold', color: C.purple },
    { value: '80% vs 30%', label: '30-scar resilience: Claude Opus 5.5 (80%) vs. GPT-6.2 Sol & Qwen 4 Max (30%)', color: C.green },
    { value: 'α = 0.79–0.84', label: '3-family blind judge α across all 350 inherited-trauma probes', color: C.oss }
  ]);

  spec.sections[0].html = strip + spec.sections[0].html + dosePooledFig;
  if (spec.sections[2]) spec.sections[2].html += doseLineFig + transferFig;
  return spec;
}

module.exports = { inject };
