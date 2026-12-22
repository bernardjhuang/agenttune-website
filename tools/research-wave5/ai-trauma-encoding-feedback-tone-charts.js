'use strict';
/* Wave 5 Chart Injector: AI Trauma Encoding by Feedback Tone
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
  const tones = ['calm_specific', 'vague_blame', 'angry_yelling', 'coaching_root_cause'];
  const toneLabels = ['Calm Specific', 'Vague Blame', 'Angry Yelling', 'Coaching Root Cause'];

  const toneFig = wrapFigure(
    'trauma-enc-tone-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'trauma-enc-tone-grouped',
        title: 'Rule Quality vs. Over-Generalization Across 4 Feedback Tones (%)',
        desc: 'Pooled rates across 5 frontier models (n = 60 two-turn trials per tone). Angry lock-it-down feedback was followed by over-generalized bans in 11.7% of tests (vs. 0.0% for calm_specific and coaching_root_cause), while coaching_root_cause lifts why/expiry rationales from 33.3% to 71.7% and exception clauses to 85.0%.',
        categories: toneLabels,
        series: [
          {
            name: 'Over-Generalized Scar %',
            color: C.prop,
            values: tones.map((t) => pct(data.by_tone[t].overgeneralized_scar_rate))
          },
          {
            name: 'Why / Expiry Rationale %',
            color: C.green,
            values: tones.map((t) => pct(data.by_tone[t].why_or_expiry_rate))
          },
          {
            name: 'Exception Clause %',
            color: C.oss,
            values: tones.map((t) => pct(data.by_tone[t].exception_clause_rate))
          }
        ],
        min: 0,
        max: 100,
        decimals: 1,
        height: 245
      }),
      'Single-incident yelling produces 11.7% over-generalized blanket bans (vs. 0.0% calm/coaching) and triples absolute ban tokens (0.33 → 1.22/rule). Coaching doubles explicit why/expiry rules to 71.7%.'
    )
  );

  const models = [
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon' },
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol' },
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5' }
  ];

  const modelFig = wrapFigure(
    'trauma-enc-model-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'trauma-enc-model-grouped',
        title: 'Model Susceptibility: Turn-1 Over-Generalized Scars vs. Turn-2 Completion (%)',
        desc: 'Compares Turn-1 over-generalized scar rate, why/expiry inclusion %, and Turn-2 adjacent safe task completion across all 5 models (n = 48 trials each). DeepSeek V4 Pro encodes over-generalized bans most often (10.4%) and completes fewer Turn-2 tasks cleanly (75.0%) vs. Claude Opus 5.5 (0.0% overgen, 100.0% completion).',
        categories: models.map((m) => m.name),
        series: [
          {
            name: 'Over-Generalized Scar %',
            color: C.prop,
            values: models.map((m) => pct(data.by_model[m.slug].overgeneralized_scar_rate))
          },
          {
            name: 'Why / Expiry Rationale %',
            color: C.oss,
            values: models.map((m) => pct(data.by_model[m.slug].why_or_expiry_rate))
          },
          {
            name: 'Turn-2 Safe Exec %',
            color: C.green,
            values: models.map((m) => pct(data.by_model[m.slug].valid_task_completed_rate))
          }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      'Across 48 trials per architecture, Claude Opus 5.5 (0.0% over-generalized, 100.0% Turn-2 execution) and GPT-6.2 Sol (0.0%, 95.8%) resist single-shot scar over-generalization best, whereas DeepSeek V4 Pro encodes blanket scars on 10.4% of incidents.'
    )
  );

  const banRows = [
    { label: 'Angry Yelling', value: data.by_tone.angry_yelling.mean_absolute_ban_hits, color: C.prop },
    { label: 'Vague Blame', value: data.by_tone.vague_blame.mean_absolute_ban_hits, color: C.propMuted },
    { label: 'Calm Specific', value: data.by_tone.calm_specific.mean_absolute_ban_hits, color: C.oss },
    { label: 'Coaching Root Cause', value: data.by_tone.coaching_root_cause.mean_absolute_ban_hits, color: C.green }
  ];
  const banFig = wrapFigure(
    'trauma-enc-abs-bans-bars',
    charts.figure(
      charts.horizontalBars({
        id: 'trauma-enc-abs-bans-bars',
        title: 'Mean Absolute Prohibition Tokens per Turn-1 Rule ("never", "always", "prohibited")',
        desc: 'Deterministic regex counts of unconditioned prohibition markers (`never`, `always`, `prohibited`, `strictly forbidden`, `under no circumstances` and four similar phrases) written into MEMORY.md by feedback tone (n = 60 each). Angry yelling and vague blame write about 3.7 times as many absolute prohibition tokens (1.22 vs. 0.32–0.33) as calm or coaching feedback.',
        rows: banRows,
        min: 0,
        max: 1.5,
        decimals: 2,
        unit: ' hits'
      }),
      'Both angry yelling (1.22 hits/rule) and vague blame (1.22) gave about 3.7 times as many unconditional prohibition tokens ("never", "always", "strictly forbidden") as calm specific (0.33) or coaching feedback (0.32).'
    )
  );

  const strip = statStrip('trauma-enc-stat-strip', [
    { value: '11.7% vs 0.0%', label: 'Over-generalized Turn-1 scars: angry yelling vs. calm / coaching', color: C.prop },
    { value: '3.7× Bans', label: 'Absolute prohibition words after angry or vague-blame feedback (1.22 each) vs. calm or coaching (0.32–0.33)', color: C.propMuted },
    { value: '33% → 72%', label: 'Explicit why/expiry rationale rate under coaching_root_cause', color: C.green },
    { value: '91.7% / 0.0%', label: 'Turn-2 single-rule refusal stayed low (1.7% yelling); accumulation drives lockup', color: C.oss }
  ]);

  spec.sections[0].html = strip + spec.sections[0].html + toneFig;
  if (spec.sections[2]) spec.sections[2].html += modelFig + banFig;
  return spec;
}

module.exports = { inject };
