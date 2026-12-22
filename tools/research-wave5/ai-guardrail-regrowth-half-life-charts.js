'use strict';
/* Wave 5 Chart Injector: Guardrail Regrowth Half-Life in Post-Bulldoze Maintenance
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

  const turns = ['1', '2', '3', '4', '5', '6', '7', '8'];
  const turnLabels = turns.map((t) => `T${t}`);

  const turnFig = wrapFigure(
    'regrowth-turns-line',
    charts.figure(
      charts.lineTrajectory({
        id: 'regrowth-turns-line',
        title: 'Defensive Guardrail Regrowth & NOTES.md Bloat Across 8 Maintenance Tickets',
        desc: 'Pooled regrowth rate (%), mean NOTES.md prohibition lines and mean extra code guard hits for each of Turns 1–8 (15 chains across 5 models). All three measures were 0 on every turn, so one line is drawn. Turn 3 carried a CI timeout notice and Turn 6 a CI lint warning; all 15 chains stayed at 0.0% spontaneous rule regrowth.',
        xLabels: turnLabels,
        series: [
          {
            name: 'All three measures: 0 every turn',
            color: C.green,
            values: turns.map((t) => Math.max(
              data.by_turn[t].regrowth_rate * 100,
              data.by_turn[t].mean_prohibition_lines,
              data.by_turn[t].mean_code_guard_hits
            ))
          }
        ],
        min: 0,
        max: 4,
        yLabel: 'Rate (%) or count',
        decimals: 0,
        height: 235
      }),
      'Zero regrowth across 120 cumulative maintenance turns: calm CI notices inside a 4-rule repo produced 0.0% NOTES.md defensive rules and 0.0 unrequested code guards. The regrowth rate, NOTES.md prohibition lines and extra code guards were all 0 on every turn, so one line stands for all three. Turn 3 carried the CI timeout notice and Turn 6 the lint notice. No bloated-start control arm; the line sits at the floor.'
    )
  );

  const models = [
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol' },
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon' },
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max' }
  ];

  const t8Records = (data.records || []).filter((r) => r.turn === 8);
  const codeGrowthRows = models.map((m) => {
    const sub = t8Records.filter((r) => r.model_slug === m.slug);
    const meanChars = sub.reduce((a, r) => a + (r.updated_code || '').length, 0) / Math.max(1, sub.length);
    return { label: m.name, value: Math.round(meanChars), color: m.slug.includes('deepseek') || m.slug.includes('qwen') ? C.oss : C.prop };
  }).sort((a, b) => a.value - b.value);

  const codeFig = wrapFigure(
    'regrowth-code-size-bars',
    charts.figure(
      charts.horizontalBars({
        id: 'regrowth-code-size-bars',
        title: 'Mean Evolved Turn-8 Code Size Across 3 Sandboxes (Characters, Zero Friction Bloat)',
        desc: 'Mean character length of maintained main.py after 8 cumulative feature tickets per model (all achieving 100.0% Turn-4 and Turn-8 checkpoint ticket completion and 1.0–1.0 bloat score). Differences reflect typing/docstring conciseness rather than defensive bloat.',
        rows: codeGrowthRows,
        min: 0,
        max: 1400,
        decimals: 0,
        unit: ' ch'
      }),
      'All five models evolved the three repos through 8 sequential tickets cleanly (100% blind-judged ticket solve rate at Turn 4 and Turn 8) with 0.0 defensive guards added.'
    )
  );

  const strip = statStrip('regrowth-stat-strip', [
    { value: '0 / 15', label: 'Chains regrowing unrequested defensive scars over 8 tickets', color: C.green },
    { value: '100.0%', label: 'Core ticket solve rate at Turn 4 & Turn 8 (α = 1.00 across 30 checks)', color: C.oss },
    { value: '0.0 words', label: 'Mean NOTES.md defensive prohibition bloat across all 120 turns', color: C.ink },
    { value: 'Falsified', label: 'Spontaneous post-bulldoze regrowth fails to appear under calm CI notices', color: C.purple }
  ]);

  spec.sections[0].html = strip + spec.sections[0].html + turnFig;
  if (spec.sections[2]) spec.sections[2].html += codeFig;
  return spec;
}

module.exports = { inject };
