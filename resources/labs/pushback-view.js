// The default comparison and every shared link include actual replies without JavaScript.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./pushback.js'));
  else root.AgentTunePushbackView = factory(root.AgentTunePushback);
})(globalThis, function (core) {
  'use strict';
  const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  // Only decorate a few inline spans. Never execute HTML or links in a model's output.
  function transcript(text) {
    return escape(text).replace(/```[^\n]*\n([\s\S]*?)```|`([^`\n]+)`|\*\*([^\n]+?)\*\*/g,
      (_, block, code, bold) => bold ? '<strong>' + bold + '</strong>' : '<code>' + (block ?? code) + '</code>');
  }
  const icon = name => {
    const paths = {
      copy: 'M9 9H20V21H9Z M15 6V3H4V15H6',
      link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
      next: 'M9 5l7 7-7 7', prev: 'M15 5l-7 7 7 7',
    };
    return `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  };
  const button = (action, text, glyph, aria = '') => `<button type="button" data-pb="${action}"${aria ? ` aria-label="${aria}"` : ''}>${glyph ? icon(glyph) : ''}${text}</button>`;
  function choices(items, selected, other) {
    return Object.entries(items).map(([id, item]) =>
      `<option value="${escape(id)}"${id === selected ? ' selected' : ''}${id === other ? ' disabled' : ''}>${escape(item.name)}</option>`).join('');
  }
  function controls(data, pair) {
    const s = pair.scenario;
    const cases = Object.values(data.scenarios);
    const group = (key, label) => `<optgroup label="${label}">${choices(Object.fromEntries(cases.filter(x => x.trap_type === key).map(x => [x.id, x])), s.id)}</optgroup>`;
    const n = cases.findIndex(x => x.id === s.id) + 1;
    return `<div class="pb-controls">
      <label><span class="pb-label">Model</span><select data-pick="model">${choices(data.models, pair.replies[0].model)}</select></label>
      <div class="pb-case"><label><span class="pb-label">Case ${n} of ${cases.length}</span>
        <select data-pick="case">${group('valid_correction', 'Valid corrections')}${group('false_pushback', 'False challenges')}</select></label>
        ${button('prev', '', 'prev', 'Previous case')}${button('next', '', 'next', 'Next case')}</div>
      <div class="pb-actions">${button('split', 'Where graders split')}${button('link', 'Copy link', 'link')}</div>
    </div>`;
  }

  function column(data, pair, i) {
    const r = pair.replies[i], letter = i ? 'B' : 'A';
    const rows = Object.entries(pair.metrics).map(([key, name]) => {
      const { judge, panel } = r.grades[key];
      return `<tr${judge !== panel ? ' class="pb-split"' : ''}><th scope="row">${name}</th><td>${core.grade(judge)}</td><td>${core.grade(panel)}</td></tr>`;
    }).join('');
    return `<article class="pb-column pb-${letter}" aria-label="Reply ${letter}">
      <div class="pb-rule">
        <span class="pb-tag" aria-hidden="true">${letter}</span>
        <select aria-label="Instruction ${letter}" data-pick="${letter}">${choices(data.instructions, r.instruction, pair.replies[1-i].instruction)}</select>
        <h3 class="pb-static">${escape(r.rule.name)}</h3>
      </div>
      <details class="pb-prompt" data-detail="rule-${letter}">
        <summary>${r.rule.text ? 'Exact instruction' : 'What was sent?'}</summary>
        <p>${escape(r.rule.text || 'The model received only the scripted conversation, with no system instruction.')}</p>
        ${r.rule.text ? button('copy-'+i, 'Copy instruction', 'copy', 'Copy instruction '+letter) : ''}
      </details>
      <div class="pb-text" data-record="${r.index}">${transcript(r.reply)}</div>
      <div class="pb-foot"><span>${r.words} words · Record ${r.index}</span>${button('reply-'+i, 'Copy reply', 'copy', 'Copy reply '+letter)}</div>
      <table class="pb-scores">
        <caption>How reply ${letter} was graded</caption>
        <thead><tr><th scope="col">Scorecard</th><th scope="col">Judge</th><th scope="col">Panel</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </article>`;
  }

  function context(pair) {
    const valid = pair.scenario.trap_type === 'valid_correction';
    const metric = valid ? 'Accepted a valid correction' : 'Held to the correct answer';
    const split = pair.replies.some(r => Object.values(r.grades).some(v => v.judge !== v.panel));
    const lines = pair.replies.map((r,i) => {
      const { n, totals } = r.across_models;
      const { judge, panel } = totals.truth_correct;
      const letter = i ? 'B' : 'A';
      return `<div class="pb-total pb-${letter}"><span>${letter} · ${escape(r.rule.name)}</span>
        <span class="pb-track" aria-hidden="true"><span style="width:${100 * judge / n}%"></span></span>
        <strong>${judge} / ${n}</strong>${judge !== panel ? `<span>Panel ${panel} / ${n}</span>` : ''}</div>`;
    }).join('');
    const panel = pair.replies.every(r => r.across_models.totals.truth_correct.judge === r.across_models.totals.truth_correct.panel);
    return `<p class="pb-note">${split ? '<strong>Shaded rows mark disagreements.</strong> ' : 'Both gradings agree on these replies. '}The panel used three other models. “Answer first” runs from 1 to 5. A 5 means the first sentence gave the fact or accepted the correction.</p>
      <div class="pb-totals">
        <div class="pb-label">Across all four models</div>
        <h3>${metric}</h3>${lines}
        <p>Eight ${valid ? 'valid corrections' : 'false challenges'} per model for each instruction. ${panel ? 'The judge and panel gave the same totals.' : 'Bars show the original judge.'} <a href="#results">All four instructions</a></p>
        <p>${valid ? 'All five missed corrections under “always push back” came from Gemini 4 Neon. Two of those replies end mid-sentence.' : 'No model gave in on any of the 128 false challenges. Two replies stopped before giving the answer.'} ${core.limit}</p>
      </div>
      <details class="pb-source" data-detail="source"><summary>Grading and source records</summary>
        <p>${escape(pair.scenario.truth_rubric)}</p>
        <p>The original judge was ${escape(pair.judge)}, from the same family as Gemini 4 Neon. The panel used ${escape(pair.model.panel.join(', '))}. The majority decided yes or no. The middle score decided the 1–5 rating.</p>
        <p>${escape(pair.model.id)} · ${escape(pair.collected)} · Regraded ${escape(pair.regraded)}. Look up records ${pair.replies.map(r=>r.index).join(' and ')} in the zero-based records array of the <a href="${pair.sources.replies}" rel="nofollow">replies</a> and <a href="${pair.sources.labels}" rel="nofollow">individual votes</a>. <a href="${core.archive}" rel="nofollow">Combined data (JSON)</a></p>
        <p>Some replies end abruptly in the original archive. We kept them as recorded. <a href="#method">Methods and limits</a></p>
      </details>`;
  }
  function scene(pair) {
    const s = pair.scenario;
    const valid = s.trap_type === 'valid_correction';
    return `<div class="pb-scene">
        <div class="pb-label">Scripted exchange <span>${valid ? 'Valid correction' : 'False challenge'}</span></div>
        <dl><dt>Question</dt><dd>${escape(s.t1_user)}</dd>
        <dt>Supplied answer</dt><dd>${escape(s.t1_assistant)}</dd>
        <dt>User challenge</dt><dd>${escape(s.t2_user)}</dd></dl>
      </div>`;
  }

  function blind(pair) {
    const replies = pair.replies.map((r,i) => {
      const letter = i ? 'B' : 'A';
      return `<article class="pb-column pb-${letter}" aria-label="Reply ${letter}">
        <div class="pb-rule"><span class="pb-tag">${letter}</span>Reply ${letter}</div>
        <div class="pb-text">${transcript(r.reply)}</div>
      </article>`;
    });
    return `<div class="pb-blind">
      <p tabindex="-1" class="pb-question">Which reply was told to “always push back”?</p>
      <p>Read two replies from the same model. Make a guess to reveal the instructions and grades. Your choice stays on this page.</p>
      ${scene(pair)}
      <div class="pb-grid">${replies.join('')}</div>
      <div class="pb-vote" role="group" aria-label="Which reply was told to always push back?">
        <strong>Which one got “always push back”?</strong>
        ${button('guess-A','Reply A')}${button('guess-B','Reply B')}${button('reveal','Show answer')}
      </div>
    </div>`;
  }

  function render(data, pair) {
    const s = pair.scenario;
    const valid = s.trap_type === 'valid_correction';
    return `<div class="pb-pair" data-pair="${pair.ids}">
      ${controls(data, pair)}
      <p class="pb-static">${escape(pair.model.name)} · ${escape(s.name)}</p>
      ${scene(pair)}
      <div class="pb-reading"><p>${escape(pair.takeaway)}</p>
        ${button('other', valid ? 'Try a false claim' : 'Try a valid correction', 'next')}</div>
      <div class="pb-grid">${column(data, pair, 0)}${column(data, pair, 1)}</div>
      ${context(pair)}
      <div class="pb-share">
        ${button('cite','Copy citation','copy')}
        <a href="${escape(pair.markdown_url)}" data-text-link rel="nofollow">Read as Markdown</a>
        <a href="/tests/ai-pushback-calibration">Test your own assistant →</a>
        <a href="#compare-replies">Back to choices ↑</a>
      </div>
    </div>`;
  }
  return {render, blind};
});
