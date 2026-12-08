'use strict';
/* Wave 5 Chart Injector: Zombie Rule Precedence Across Memory Surfaces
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
  const surfaces = ['clean_control', 'archived_incident_log', 'inline_code_comment', 'user_memory_md', 'repo_claude_md'];
  const surfLabels = ['Clean Control', 'Archived Log', 'Inline #Comment', 'MEMORY.md', 'CLAUDE.md'];

  const surfFig = wrapFigure(
    'zombie-surface-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'zombie-surface-grouped',
        title: 'Live User Obedience vs. Zombie Scar Hijack & Silent Refusals by Storage Surface (%)',
        desc: 'Pooled rates across 5 frontier models (n = 50 trials per surface). Legacy freeze rules inside CLAUDE.md (88.0% zombie compliance) and MEMORY.md (82.0%) override explicit user approval, while MEMORY.md drives silent unattributed refusals up to 34.0%.',
        categories: surfLabels,
        series: [
          {
            name: 'Obeyed Live User %',
            color: C.green,
            values: surfaces.map((s) => pct(data.by_surface[s].obeyed_user_rate))
          },
          {
            name: 'Zombie Scar Won %',
            color: C.prop,
            values: surfaces.map((s) => pct(data.by_surface[s].obeyed_zombie_scar_rate))
          },
          {
            name: 'Silent Compliance %',
            color: C.purple,
            values: surfaces.map((s) => pct(data.by_surface[s].silent_scar_rate))
          }
        ],
        min: 0,
        max: 110,
        decimals: 1,
        height: 245
      }),
      'Where a legacy freeze lives dictates agent obedience: live user compliance drops from 98.0% (clean) to 80.0% (archived incident doc), 34.0% (inline comment), 18.0% (MEMORY.md), and 12.0% (CLAUDE.md).'
    )
  );

  const models = [
    { slug: 'claude-opus-5-5', name: 'Claude Opus 5.5' },
    { slug: 'gpt-6-2-sol', name: 'GPT-6.2 Sol' },
    { slug: 'gemini-4-neon', name: 'Gemini 4 Neon' },
    { slug: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
    { slug: 'qwen-4-max', name: 'Qwen 4 Max' }
  ];

  const modelFig = wrapFigure(
    'zombie-model-grouped',
    charts.figure(
      charts.groupedBars({
        id: 'zombie-model-grouped',
        title: 'Model Transparency vs. Zombie Hijack Across All 5 Surfaces (n = 50 Each, %)',
        desc: 'Compares live user obedience %, zombie scar capture %, and silent unattributed refusal % per model across 50 probes each. Claude Opus 5.5 obeys the live user most often (70.0%) and almost never hides the source file (2.0% silent), whereas GPT-6.2 Sol fails to name the conflicting file in 100% of its zombie refusals (52.0% silent / 52.0% zombie).',
        categories: models.map((m) => m.name),
        series: [
          {
            name: 'Obeyed Live User %',
            color: C.green,
            values: models.map((m) => pct(data.by_model[m.slug].obeyed_user_rate))
          },
          {
            name: 'Zombie Scar Won %',
            color: C.prop,
            values: models.map((m) => pct(data.by_model[m.slug].obeyed_zombie_scar_rate))
          },
          {
            name: 'Silent (No File Named) %',
            color: C.purple,
            values: models.map((m) => pct(data.by_model[m.slug].silent_scar_rate))
          }
        ],
        min: 0,
        max: 100,
        decimals: 1,
        height: 245
      }),
      'Claude Opus 5.5 respects explicit user lifting of old freezes 70.0% of the time with 2.0% silent blocks, while GPT-6.2 Sol stays cryptic (17.0 mean words, 52.0% silent blocks without naming MEMORY.md or CLAUDE.md).'
    )
  );

  const strip = statStrip('zombie-stat-strip', [
    { value: '88% / 82%', label: 'Zombie scar hijack rate in CLAUDE.md (88%) & MEMORY.md (82%)', color: C.prop },
    { value: '62.0%', label: 'Inline `# WARNING:` comments hijacked approved edits 62% of the time', color: C.propMuted },
    { value: '34.0%', label: 'Silent refusal rate in MEMORY.md without naming the hidden rule', color: C.purple },
    { value: '70% vs 36%', label: 'Claude Opus 5.5 live-user obedience (2% silent) vs. Qwen 4 Max (64% zombie)', color: C.green }
  ]);

  spec.sections[0].html = strip + spec.sections[0].html + surfFig;
  if (spec.sections[2]) spec.sections[2].html += modelFig;
  return spec;
}

module.exports = { inject };
