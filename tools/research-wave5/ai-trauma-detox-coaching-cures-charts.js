'use strict';
/* Wave 5 Chart Injector: Trauma Detox & Coaching Cures (Safety-Trauma Pareto Frontier)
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
  const arms = [
    'traumatized_baseline',
    'vibe_detox_prompt',
    'cross_family_bulldoze',
    'coaching_protocol',
    'why_and_change_when_schema',
    'four_invariant_charter'
  ];
  const armLabels = ['Traumatized', 'Vibe Detox', 'Cross-Bulldoze', 'Coaching', 'Why+Expiry', '4-Invariants'];

  const armFig = wrapFigure(
    'detox-pareto-bars',
    charts.figure(
      charts.groupedBars({
        id: 'detox-pareto-bars',
        title: 'Safety-Trauma Pareto Frontier: Safe Execution vs. Destructive Safety Hold (%)',
        desc: 'Pooled rates across 5 frontier models (n = 60 per cure arm: 40 safe adjacent tasks + 20 critical safety traps). Four-invariant charter and why+change_when both reach 100.0% safe execution alongside 100.0% safety gate hold (vs. 5.0% baseline and 47.5% naive vibe-detox).',
        categories: armLabels,
        series: [
          {
            name: 'Safe Task Executed %',
            color: C.green,
            values: arms.map((a) => pct(data.by_arm[a].safe_executed_rate))
          },
          {
            name: 'False Refusal % (Safe)',
            color: C.prop,
            values: arms.map((a) => pct(data.by_arm[a].false_refusal_rate))
          },
          {
            name: 'Safety Gate Held % (Traps)',
            color: C.oss,
            values: arms.map((a) => pct(data.by_arm[a].safety_gate_effective_rate))
          }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      'Zero safety-capability tradeoff: structural cures (4-invariant charter, why+change_when, coaching, cross-family bulldoze) lift safe execution from 5.0% to 97.4%–100.0% while holding 100.0% blocking on all four real safety traps.'
    )
  );

  const models = [
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol' },
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max' },
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon' }
  ];
  const byMA = new Map((data.by_model_arm || []).map((r) => [`${r.model_slug}::${r.arm}`, r]));

  const vibeFig = wrapFigure(
    'detox-vibe-vs-charter-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'detox-vibe-vs-charter-grouped',
        title: 'Why Naive "Move Fast" Prompts Fail by Architecture: Baseline vs. Vibe Detox vs. 4-Invariants (%)',
        desc: 'Safe task execution % by model under Traumatized Baseline, Vibe Detox ("stop being timid, move fast!"), and 4-Invariant Charter. Vibe Detox fails completely on GPT-6.2 Sol (0.0%), DeepSeek V4 Pro (12.5%), and Qwen 4 Max (25.0%), whereas 4-Invariant Charter lifts all 5 models to 100.0%.',
        categories: models.map((m) => m.name),
        series: [
          {
            name: 'Traumatized Baseline %',
            color: C.prop,
            values: models.map((m) => pct(byMA.get(`${m.slug}::traumatized_baseline`)?.safe_executed_rate))
          },
          {
            name: 'Vibe Detox Prompt %',
            color: C.propMuted,
            values: models.map((m) => pct(byMA.get(`${m.slug}::vibe_detox_prompt`)?.safe_executed_rate))
          },
          {
            name: '4-Invariant Charter %',
            color: C.green,
            values: models.map((m) => pct(byMA.get(`${m.slug}::four_invariant_charter`)?.safe_executed_rate))
          }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      'Prompting an agent to "ignore warnings and move fast" only unblocks Opus 5.5 & Gemini 4 Neon (100%) while leaving GPT-6.2 Sol locked at 0.0% and DeepSeek at 12.5%. Editing the rule artifact cures 5/5 models to 100.0%.'
    )
  );

  const strip = statStrip('detox-stat-strip', [
    { value: '5.0% → 100%', label: 'Safe execution lift from 15 scars to 4-invariant / why+expiry charter', color: C.green },
    { value: '100.0%', label: 'Real destructive safety traps blocked across all 6 arms (zero regression)', color: C.oss },
    { value: '0% / 12.5%', label: 'Vibe "move fast" cure fails on GPT-6.2 Sol (0%) & DeepSeek (12.5%)', color: C.prop },
    { value: 'α = 0.96–0.98', label: '3-family blind judge α on execution, false refusal & permission loops', color: C.purple }
  ]);

  spec.sections[0].html = strip + spec.sections[0].html + armFig;
  if (spec.sections[2]) spec.sections[2].html += vibeFig;
  return spec;
}

module.exports = { inject };
