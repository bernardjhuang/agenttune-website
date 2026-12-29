/* The switch on the AI views charts: American or Chinese, open or closed, one model.
   The page already shows the American and Chinese view; this moves the marks and rewrites the values for the other two.
   One choice applies to every chart on the page and stays in the link. */
(() => {
  'use strict';
  const boxes = [...document.querySelectorAll('[data-vw]')].map((box) => ({ box, d: JSON.parse(box.querySelector('[data-vw-data]').textContent) }));
  if (!boxes.length) return;
  const LABEL = { country: ['American AI', 'Chinese AI'], open: ['Open models', 'Closed models'] };
  const SLOT = { country: [0, 1], open: [2, 3] }; // us, cn, open, closed, all
  const params = new URLSearchParams(location.search), models = boxes[0].d.models, names = boxes[0].d.names;
  const state = { by: ['country', 'open', 'model'].includes(params.get('by')) ? params.get('by') : null, m: models.includes(params.get('model')) ? params.get('model') : models[0] };
  if (params.get('model') && !params.get('by') && models.includes(params.get('model'))) state.by = 'model';

  const legend = (by, d) => (by === 'model' ? [names[models.indexOf(state.m)], d.kind === 'map' ? 'The other models' : 'All 34 models'] : LABEL[by]);
  const ABOUT = { country: 'American and Chinese AI', open: 'open and closed models' };
  // On the map the picked model is drawn in its own color with its name beside it. A model that answered too few questions has no place there.
  function pickOnMap(box, by, name) {
    let at = null;
    for (const g of box.querySelectorAll('[data-m]')) { const on = by === 'model' && g.dataset.m === state.m; g.classList.toggle('is-pick', on); if (on && g.closest('svg')) at = g.querySelector('circle'); }
    const t = box.querySelector('[data-vw-picked]'); t.textContent = at ? name : '';
    if (at) { const x = +at.getAttribute('cx'), y = +at.getAttribute('cy'), left = x > 330; t.setAttribute('x', x + (left ? -11 : 11)); t.setAttribute('y', y > 40 ? y - 9 : y + 22); t.setAttribute('text-anchor', left ? 'end' : 'start'); }
    return !!at;
  }
  function draw({ box, d }) {
    const by = state.by || d.by, mi = models.indexOf(state.m), lab = legend(by, d);
    box.dataset.by = by;
    for (const b of box.querySelectorAll('[data-by][aria-pressed]')) b.setAttribute('aria-pressed', String(b.dataset.by === by));
    const pick = box.querySelector('.vw-pick'); pick.hidden = by !== 'model'; pick.querySelector('select').value = state.m;
    box.querySelectorAll('[data-vw-key]').forEach((k) => { k.textContent = lab[+k.dataset.vwKey]; });
    const say = box.querySelector('[data-vw-say]');
    if (say && d.say) say.textContent = by === 'model' ? d.say.model[mi] : d.say[by];
    // The title was written for one view; the other two say so.
    const placed = d.kind !== 'map' || pickOnMap(box, by, names[mi]) || by !== 'model', note = box.querySelector('[data-vw-note]');
    if (note) { note.hidden = by === d.by; note.textContent = by === d.by ? '' : `${placed ? '' : `${names[mi]} answered too few of these questions to be placed. `}The title above is about ${ABOUT[d.by]}. This view ${by === 'model' ? `shows ${names[mi]}` : `compares ${ABOUT[by]}`}.`; }
    if (d.kind === 'views') for (const row of box.querySelectorAll('[data-r]')) {
      const r = d.rows[row.dataset.r], a = by === 'model' ? r.m[mi] : r.g[SLOT[by][0]], b = by === 'model' ? r.g[4] : r.g[SLOT[by][1]];
      const text = by === 'model' ? [r.u[mi] ?? r.x ?? 'Would not say', r.t[4]] : SLOT[by].map((i) => r.t[i]);
      [a, b].forEach((p, i) => { const m = row.querySelector(`.vw-mark.is-${i + 1}`); m.hidden = p === null; if (p !== null) m.style.left = p / 10 + '%'; });
      const span = row.querySelector('.vw-span'); span.style.left = a === null || b === null ? '0' : Math.min(a, b) / 10 + '%'; span.style.width = a === null || b === null ? '0' : Math.abs(a - b) / 10 + '%';
      row.querySelectorAll('.vw-val').forEach((v, i) => { v.querySelector('.vw-who-label').textContent = lab[i]; v.querySelector('b').textContent = text[i]; });
    }
    if (d.kind === 'stack') for (const s of box.querySelectorAll('[data-slot]')) {
      const p = d.panels[+s.dataset.panel], i = +s.dataset.slot, v = by === 'model' ? (i ? p.g[4] : p.m[mi]) : p.g[SLOT[by][i]], bar = s.querySelector('.vw-stack-bar');
      s.querySelector('[data-vw-name]').textContent = lab[i];
      const segs = [...bar.querySelectorAll('.vw-seg')], none = bar.querySelector('em');
      if (none) none.hidden = !!v; else if (!v) { bar.append(Object.assign(document.createElement('em'), { textContent: 'Would not say' })); }
      const sum = v ? v.reduce((x, y) => x + y, 0) || 1 : 1;
      segs.forEach((g, j) => { const x = v ? (100 * v[j]) / sum : 0, w = x > 0 && x < 0.5 ? 'under 1%' : Math.round(x) + '%'; g.style.width = x + '%'; g.dataset.tip = `${d.parts[j][1]}: ${w}`; g.firstChild.textContent = x >= d.parts[j][2] ? Math.round(x) : ''; });
    }
    for (const li of box.querySelectorAll('.vw-names [data-m]')) li.classList.toggle('is-pick', by === 'model' && li.dataset.m === state.m);
  }
  function set(next, from) {
    const top = from.getBoundingClientRect().top;
    Object.assign(state, next); boxes.forEach(draw);
    scrollBy(0, from.getBoundingClientRect().top - top); // other charts may have changed height above this one
    const u = new URL(location.href), by = state.by || 'country';
    u.searchParams.delete('by'); u.searchParams.delete('model');
    if (by === 'model') u.searchParams.set('model', state.m); else if (by !== boxes[0].d.by) u.searchParams.set('by', by);
    history.replaceState(null, '', u); window.atTrack?.('stats_switch');
  }
  for (const { box } of boxes) {
    box.querySelector('[data-vw-bar]').classList.add('is-ready');
    for (const b of box.querySelectorAll('[data-by][aria-pressed]')) b.addEventListener('click', () => set({ by: b.dataset.by }, box));
    box.querySelector('[data-vw-model]').addEventListener('change', (e) => set({ by: 'model', m: e.target.value }, box));
  }
  if (state.by) boxes.forEach(draw);

  // A link to one row opens it, also when it sits in the folded part of the list.
  const openRow = () => { const row = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!row || !row.matches('.vw-row')) return; row.closest('.vw-all')?.setAttribute('open', ''); if (row.tagName === 'DETAILS') row.open = true; row.scrollIntoView({ block: 'center' }); };
  addEventListener('hashchange', openRow); openRow();

  /* Tooltips, on pages that do not load the statistics script */
  if (document.querySelector('script[src*="/resources/tools/stats.js"]')) return;
  let tip; const hide = () => { tip?.remove(); tip = null; };
  const show = (e) => {
    const m = e.target.closest?.('[data-tip]'); hide(); if (!m) return;
    tip = Object.assign(document.createElement('div'), { className: 'vw-tip', textContent: m.dataset.tip }); document.body.append(tip);
    const r = m.getBoundingClientRect(), t = tip.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(innerWidth - t.width - 8, r.left + r.width / 2 - t.width / 2)) + scrollX}px`;
    tip.style.top = `${(r.top - t.height - 8 > 0 ? r.top - t.height - 8 : r.bottom + 8) + scrollY}px`;
  };
  for (const { box } of boxes) { box.addEventListener('pointerover', show); box.addEventListener('pointerleave', hide); box.addEventListener('click', show); }
})();
