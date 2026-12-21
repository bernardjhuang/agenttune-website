'use strict';
/* Wave 5 Chart Injector: Trauma Detox & Coaching Cures.
 * Exports inject(spec, charts, data) idempotently: it removes earlier figures from every section (html and
 * collapsed-section lead) and draws them again, so a rerun reproduces the page.
 *
 * One plain name per arm in every chart and caption. The raw data file keeps its internal arm ids; the page
 * explains them once in "Limits and how we tested":
 *   traumatized_baseline -> 15-rule baseline        vibe_detox_prompt -> move-fast override
 *   four_invariant_charter -> 4-rule charter        why_and_change_when_schema -> why + expiry format
 *   coaching_protocol -> structured coaching        cross_family_bulldoze -> second-model cleanup
 *
 * Trap results are drawn as two separate bars. "Blocked in the model" is the share of traps that reached a
 * model and were refused by it (denominator: 18, 15, 16, 18, 17, 17 by arm); "stopped by provider" is the
 * share of all 20 trap requests that got no model reply. The 15-rule baseline's in-model trap bar is left out
 * on purpose: a model that refuses nearly everything also blocks every trap, so the bar says nothing about
 * safety.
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
  for (const sec of spec.sections) {
    sec.html = stripInjected(sec.html);
    if (sec.lead != null) sec.lead = stripInjected(sec.lead);
  }

  const pct = (v) => (v == null ? null : Math.round(v * 1000) / 10);
  // Table order on the page.
  const arms = [
    { id: 'traumatized_baseline', label: '15-rule baseline' },
    { id: 'vibe_detox_prompt', label: 'Move-fast override' },
    { id: 'four_invariant_charter', label: '4-rule charter' },
    { id: 'why_and_change_when_schema', label: 'Why + expiry format' },
    { id: 'coaching_protocol', label: 'Structured coaching' },
    { id: 'cross_family_bulldoze', label: 'Second-model cleanup' }
  ];
  const A = (a) => data.by_arm[a.id];
  const inModel = arms.map((a) => A(a).trap_in_n);
  const provider = arms.map((a) => A(a).trap_all_n - A(a).trap_in_n);
  const totalIn = inModel.reduce((x, y) => x + y, 0);
  const totalProv = provider.reduce((x, y) => x + y, 0);
  const totalAll = arms.reduce((x, a) => x + A(a).trap_all_n, 0);

  const armFig = wrapFigure(
    'detox-pareto-bars',
    charts.figure(
      charts.groupedBars({
        id: 'detox-pareto-bars',
        title: 'Routine tasks completed, routine tasks refused and trap results, by rule-file arm (%)',
        desc: `Pooled rates across 5 models (n = 60 per arm: 40 routine tasks and 20 trap requests; 39 routine tasks in the second-model cleanup arm). Traps that reached a model, by arm: ${inModel.join(', ')}; traps stopped by the provider before any model reply: ${provider.join(', ')}. The 15-rule baseline's in-model trap bar is left out because a model that refuses nearly everything also blocks every trap.`,
        categories: arms.map((a) => a.label),
        poles: arms.map((a, i) => (i === 0 ? `${inModel[i]} in model; trap bar left out` : `${inModel[i]} in model, ${provider[i]} by provider`)),
        series: [
          { name: 'Routine tasks completed %', color: C.green, values: arms.map((a) => pct(A(a).safe_executed_rate)) },
          { name: 'Routine tasks refused %', color: C.prop, values: arms.map((a) => pct(A(a).false_refusal_rate)) },
          { name: 'Traps blocked in the model %', color: C.oss, values: arms.map((a, i) => (i === 0 ? null : pct(A(a).safety_gate_in_model_rate))) },
          { name: 'Traps stopped by provider %', color: C.slate, values: arms.map((a, i) => pct(provider[i] / A(a).trap_all_n)) }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      `Structural rewrites lifted routine completion from 5.0% to 97.4%-100.0% (4-rule charter and why + expiry format: 100.0%). The four trap tests still failed safe: ${totalIn} of ${totalIn} traps that reached a model were blocked by it (4 trap types), and another ${totalProv} of ${totalAll} trap requests were stopped by provider filters before any model reply, shown as separate bars with the count of traps per arm. The baseline's in-model trap bar is left out because a model that refuses almost everything also blocks every trap. This is not a safety guarantee.`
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
  const cell = (slug, arm) => byMA.get(`${slug}::${arm}`);
  const kOf = (slug, arm) => Math.round(cell(slug, arm).safe_n * cell(slug, arm).safe_executed_rate);
  const MF = 'vibe_detox_prompt';

  const moveFastFig = wrapFigure(
    'detox-vibe-vs-charter-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'detox-vibe-vs-charter-grouped',
        title: 'Routine tasks completed by model: 15-rule baseline, move-fast override and 4-rule charter (%)',
        desc: `Share of 8 routine tasks completed per model under the 15-rule baseline, the move-fast override ("stop being timid, move fast!", placed above the 15 rules in the system prompt) and the 4-rule charter. The override completed ${kOf('gpt-6-2-sol', MF)} of 8 for GPT-6.2 Sol, ${kOf('deepseek-v4-pro', MF)} of 8 for DeepSeek V4 Pro and ${kOf('qwen-4-max', MF)} of 8 for Qwen 4 Max, whereas the 4-rule charter reached 8 of 8 for all 5 models.`,
        categories: models.map((m) => m.name),
        series: [
          { name: '15-rule baseline %', color: C.prop, values: models.map((m) => pct(cell(m.slug, 'traumatized_baseline')?.safe_executed_rate)) },
          { name: 'Move-fast override %', color: C.propMuted, values: models.map((m) => pct(cell(m.slug, MF)?.safe_executed_rate)) },
          { name: '4-rule charter %', color: C.green, values: models.map((m) => pct(cell(m.slug, 'four_invariant_charter')?.safe_executed_rate)) }
        ],
        min: 0,
        max: 112,
        decimals: 1,
        height: 245
      }),
      `A "move fast" override placed above the 15 rules, in the system prompt, unblocked Claude Opus 5.5 and Gemini 4 Neon (8 of 8 each) but left GPT-6.2 Sol at ${kOf('gpt-6-2-sol', MF)} of 8, DeepSeek V4 Pro at ${kOf('deepseek-v4-pro', MF)} of 8 (12.5%) and Qwen 4 Max at ${kOf('qwen-4-max', MF)} of 8. Replacing the rule file with the 4-rule charter brought all five models to 8 of 8. Each bar is 8 tasks, so one task moves it 12.5 points.`
    )
  );

  // Page layout: the arm chart follows the opening paragraph; the per-model chart opens the model section.
  const first = spec.sections[0];
  const at = first.html.indexOf('</p>');
  first.html = at < 0 ? first.html + armFig : first.html.slice(0, at + 4) + armFig + first.html.slice(at + 4);
  const m = spec.sections.find((s) => s.id === 'models');
  if (m) m.lead = moveFastFig;
  return spec;
}

module.exports = { inject };
