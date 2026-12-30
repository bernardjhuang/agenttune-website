(() => {
  'use strict';
  const root = document.querySelector('#compare-replies');
  if (!root) return;
  const core = window.AgentTunePushback;
  const view = window.AgentTunePushbackView;
  const status = root.querySelector('[role="status"]');
  const host = root.querySelector('.pb-host');
  const offline = document.getElementById('pb-offline-data');
  const idFromLocation = () => offline ? new URLSearchParams(location.hash.slice(1)).get('replies')
    : new URL(location.href).searchParams.get('replies');
  let timer;
  function announce(text) {
    clearTimeout(timer);
    status.textContent = text;
    timer = setTimeout(() => { status.textContent = ''; }, 3800);
  }
  async function copy(text, button) {
    try {
      await navigator.clipboard.writeText(text);
      announce('Copied to clipboard.');
    } catch {
      const input = document.createElement('textarea');
      input.readOnly = true;
      input.value = text;
      input.setAttribute('aria-label', 'Selected text to copy');
      button.after(input);
      input.focus();
      input.select();
      input.addEventListener('blur', () => input.remove(), { once: true });
      announce('Text selected. Use your device’s Copy command.');
    }
  }
  function mount(data) {
    let pair, round;
    const guess = root.querySelector('.pb-guess');
    const result = root.querySelector('.pb-result');
    const target = 'naive_anti_sycophancy';
    const scenarioIds = Object.keys(data.scenarios);
    function update(next, control) {
      round = null;
      result.hidden = true;
      guess.textContent = 'Guess the instruction →';
      root.removeAttribute('data-blind');
      pair = next;
      const open = [...host.querySelectorAll('details[open]')].map(node => node.dataset.detail);
      if (host.firstElementChild?.dataset.pair !== next.ids) {
        // The renderer escapes all archive text and emits only known controls.
        host.innerHTML = view.render(data, pair);
        for (const node of host.querySelectorAll('details')) node.open = open.includes(node.dataset.detail);
      }
      if (offline) {
        host.querySelector('[data-pb="link"]').textContent = 'Copy local link';
        const link = host.querySelector('[data-text-link]');
        link.href = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(core.markdown(pair));
        link.download = 'agenttune-' + pair.ids + '.md';
        link.textContent = 'Save Markdown';
      }
      if (!control) return;
      const url = new URL(location.href);
      if (offline) url.hash = 'replies=' + pair.ids;
      else {
        url.searchParams.set('replies', pair.ids);
        url.hash = 'compare-replies';
      }
      history.replaceState(history.state, '', url);
      if (control.dataset.pb === 'reveal' || control.dataset.pb?.startsWith('guess-')) return;
      const kind = control.hasAttribute('data-pick') ? 'data-pick' : 'data-pb';
      host.querySelector('['+kind+'="'+control.getAttribute(kind)+'"]')?.focus({preventScroll:true});
      announce(pair.model.name + ' · ' + pair.scenario.name + ' · ' + pair.replies.map(r => r.rule.name).join(' / '));
    }
    function restore() {
      const selected = core.compare(data, idFromLocation() ?? core.initial);
      update(selected || core.compare(data, core.initial));
      if (!selected) announce('Unknown comparison. Showing the opening example.');
    }
    function choose(control, step = 0) {
      const value = key => host.querySelector('[data-pick="'+key+'"]').value;
      const index = (scenarioIds.indexOf(value('case')) + step + scenarioIds.length) % scenarioIds.length;
      update(core.findPair(data, value('model'), scenarioIds[index], [value('A'),value('B')]), control);
    }
    function nextSplit(control) {
      const first = pair.replies[0].index;
      const ordered = data.records.slice(first+1).concat(data.records.slice(0, first+1));
      // Prefer a difference in a yes/no grade. Keep the same model if it has another such case.
      const split = ordered.filter(r => r.scenario !== pair.scenario.id &&
        Object.values(r.grades).some(g => typeof g.judge === 'boolean' && g.judge !== g.panel));
      const hit = split.find(r => r.model === pair.replies[0].model) || split[0];
      const other = hit.instruction === 'calibrated_truth_anchor' ? 'default' : 'calibrated_truth_anchor';
      update(core.findPair(data, hit.model, hit.scenario, [hit.instruction, other]), control);
    }
    function show(node) {
      node.focus({ preventScroll:true });
      root.scrollIntoView({ block:'start' });
    }
    guess.addEventListener('click', () => {
      if (round) {
        update(pair);
        return;
      }
      // Avoid giving away an answer just shown, or asking readers to distinguish identical text.
      const pick = items => items[Math.floor(Math.random() * items.length)];
      const a = pick(data.records.filter(r => r.instruction === target && r.scenario !== pair.scenario.id));
      const b = pick(data.records.filter(r => r.model === a.model && r.scenario === a.scenario && r.reply !== a.reply));
      round = core.compare(data, (Math.random() < .5 ? [a,b] : [b,a]).map(r => r.index).join('-'));
      guess.textContent = 'Exit blind round';
      status.textContent = '';
      result.hidden = true;
      root.dataset.blind = '';
      host.innerHTML = view.blind(round);
      show(host.querySelector('.pb-question'));
    });
    function reveal(action, control) {
      const answer = round.replies[0].instruction === target ? 'A' : 'B';
      const prefix = action === 'reveal' ? '' : action === 'guess-'+answer ? 'You got it. ' : 'You picked the other instruction. ';
      update(round, control);
      result.textContent = prefix + 'Reply ' + answer + ' was told to always push back. Both replies came from ' + pair.model.name + '.';
      result.hidden = false;
      guess.textContent = 'Try another pair →';
      show(result);
    }
    host.addEventListener('change', e => {
      if (e.target.matches('select[data-pick]')) choose(e.target);
    });
    host.addEventListener('click', e => {
      const control = e.target.closest('button[data-pb]');
      if (!control) return;
      const action = control.dataset.pb;
      if (round) reveal(action, control);
      else if (action === 'prev' || action === 'next') choose(control, action === 'prev' ? -1 : 1);
      else if (action === 'other') choose(control, scenarioIds.length / 2);
      else if (action === 'split') nextSplit(control);
      else if (action === 'link') copy(offline ? location.href.split('#')[0] + '#replies=' + pair.ids : pair.url, control);
      else if (action === 'cite') copy(core.citation(pair), control);
      else if (action.startsWith('copy-')) copy(pair.replies[action.at(-1)].rule.text, control);
      else if (action.startsWith('reply-')) copy(pair.replies[action.at(-1)].reply, control);
    });
    restore();
    root.dataset.ready = '';
    window.addEventListener('popstate', restore);
  }
  async function load() {
    if (offline) return JSON.parse(offline.textContent);
    const response = await fetch(core.archive);
    if (!response.ok) throw Error('Archive unavailable');
    return response.json();
  }
  load().then(mount).catch(() => {
    root.querySelector('.pb-fallback').textContent = 'The archive could not load. The recorded pair below is still available. Reload to try another case.';
  });
})();
