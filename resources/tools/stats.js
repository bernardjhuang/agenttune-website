/* Statistics pages: copy, share and save a single number, sort tables, find a statistic on the hub, chart tooltips.
   Every number, link and download is in the page without this script. */
(() => {
  'use strict';
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const base = location.origin + location.pathname;
  const track = (name) => window.atTrack?.(name);
  let toastTimer;
  function toast(text) {
    document.querySelector('.st-toast')?.remove();
    const t = el('div', { className: 'st-toast', textContent: text }); t.setAttribute('role', 'status');
    document.body.append(t); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.remove(), 2200);
  }
  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); toast(done); }
    catch { window.prompt('Copy this text:', text); }
  }

  /* Share menu */
  const targets = (url, text) => {
    const u = encodeURIComponent(url), t = encodeURIComponent(text);
    return [['X', `https://x.com/intent/post?text=${t}&url=${u}`], ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ['Reddit', `https://www.reddit.com/submit?url=${u}&title=${t}`], ['Bluesky', `https://bsky.app/intent/compose?text=${t}%20${u}`]];
  };
  let open = null;
  function close(focus) { if (!open) return; const { menu, button } = open; open = null; menu.remove(); button.setAttribute('aria-expanded', 'false'); if (focus) button.focus(); }
  function shareButton(cls, url, text) {
    const button = el('button', { type: 'button', textContent: 'Share', className: cls }), wrap = el('span', { className: 'st-share' }, button);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', async () => {
      track('stats_share');
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: text, text, url }); } catch { /* closed by the reader */ } return; }
      const same = open?.button === button; close(); if (same) return;
      const link = el('button', { type: 'button', textContent: 'Copy link' }); link.addEventListener('click', () => { copy(url, 'Link copied'); close(true); });
      const menu = el('ul', { className: 'st-menu' }, ...targets(url, text).map(([name, href]) => el('li', {}, el('a', { href, target: '_blank', rel: 'noopener', textContent: name }))), el('li', {}, link));
      wrap.append(menu); button.setAttribute('aria-expanded', 'true'); open = { menu, button };
    });
    return wrap;
  }
  document.addEventListener('click', (e) => { if (open && !e.target.closest('.st-share')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(true); });

  /* One statistic as a 1200 x 675 image, drawn in the browser */
  async function saveImage(li) {
    const { value, claim, meta } = li.dataset, W = 1200, H = 675, pad = 84;
    await Promise.all(['500 150px Newsreader', '400 46px Newsreader', '400 24px "IBM Plex Sans"', '600 24px "IBM Plex Sans"'].map((f) => document.fonts.load(f, value + claim))).catch(() => {});
    const c = el('canvas', { width: W, height: H }), g = c.getContext('2d');
    g.fillStyle = '#f8f5ef'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#a33716'; g.fillRect(0, 0, W, 10);
    let size = 150; do { g.font = `500 ${size}px Newsreader, Georgia, serif`; size -= 6; } while (g.measureText(value).width > W - 2 * pad && size > 50);
    g.fillText(value, pad - 4, 218);
    const lines = (px) => { g.font = `400 ${px}px Newsreader, Georgia, serif`; const out = []; let cur = ''; for (const w of claim.split(' ')) { const next = cur ? cur + ' ' + w : w; if (g.measureText(next).width > W - 2 * pad && cur) { out.push(cur); cur = w; } else cur = next; } out.push(cur); return out; };
    let px = 48, body = lines(px); while (body.length > 5 && px > 32) { px -= 2; body = lines(px); }
    g.fillStyle = '#21231f'; body.forEach((l, i) => g.fillText(l, pad, 306 + i * px * 1.28));
    g.fillStyle = '#d6d2c7'; g.fillRect(pad, H - 96, W - 2 * pad, 2);
    g.fillStyle = '#605e56'; g.font = '400 24px "IBM Plex Sans", Helvetica, sans-serif'; g.fillText(meta, pad, H - 50);
    g.fillStyle = '#21231f'; g.font = '600 24px "IBM Plex Sans", Helvetica, sans-serif'; const src = 'agent-tune.com/stats'; g.fillText(src, W - pad - g.measureText(src).width, H - 50);
    c.toBlob((blob) => { const a = el('a', { href: URL.createObjectURL(blob), download: `${li.id}.png` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Image saved'); }, 'image/png');
  }

  for (const li of document.querySelectorAll('[data-stat]')) {
    const url = `${base}#${li.id}`, claim = li.dataset.claim, b = (text, fn) => { const x = el('button', { type: 'button', textContent: text }); x.addEventListener('click', fn); return x; };
    li.querySelector('.st-text').append(el('div', { className: 'st-stat-actions' },
      b('Copy with source', () => { copy(`${claim} (AgentTune, ${li.dataset.meta}) ${url}`, 'Quote and source copied'); track('stats_copy'); }),
      shareButton('', url, claim),
      b('Save as image', () => { saveImage(li); track('stats_image'); })));
  }

  for (const figure of document.querySelectorAll('[data-share-title]')) {
    const sub = figure.classList.contains('is-sub');
    figure.querySelector('[data-chart-actions]')?.prepend(shareButton(sub ? 'st-link' : 'st-action is-primary', sub ? `${base}#${figure.id}` : base, figure.dataset.shareTitle));
  }
  for (const t of document.querySelectorAll('.st-embed textarea')) t.addEventListener('focus', () => t.select());
  for (const d of document.querySelectorAll('.st-embed')) d.addEventListener('toggle', () => { if (d.open) { track('stats_embed'); d.querySelector('textarea').focus(); } });
  // "Copy with source" under the byline; without this script the link goes to the citation.
  for (const a of document.querySelectorAll('[data-copy-text]')) a.addEventListener('click', (e) => { e.preventDefault(); copy(a.dataset.copyText, 'Quote and source copied'); track('stats_copy'); });
  // Drop the "swipe sideways" hint from any table that already fits.
  const swipes = () => { for (const p of document.querySelectorAll('[data-swipe]')) { const w = p.nextElementSibling; p.hidden = w.scrollWidth <= w.clientWidth + 1; } };
  if (document.querySelector('[data-swipe]')) { swipes(); addEventListener('resize', swipes); }
  const cite = document.querySelector('[data-cite]');
  if (cite) { const x = el('button', { type: 'button', className: 'st-action', textContent: 'Copy citation' }); x.addEventListener('click', () => { copy(cite.textContent.trim(), 'Citation copied'); track('stats_cite'); }); cite.after(x); }

  /* Sort a table by any column */
  for (const table of document.querySelectorAll('[data-sortable]')) {
    const heads = [...table.tHead.rows[0].cells], body = table.tBodies[0];
    heads.forEach((th, i) => {
      const button = el('button', { type: 'button', textContent: th.textContent }); th.replaceChildren(button);
      button.addEventListener('click', () => {
        const num = th.classList.contains('is-num'), dir = th.getAttribute('aria-sort') === (num ? 'descending' : 'ascending') ? (num ? 1 : -1) : (num ? -1 : 1);
        const key = (r) => { const c = r.cells[i]; return num ? (c.dataset.v === '' ? null : +c.dataset.v) : c.textContent.trim(); };
        heads.forEach((h) => h.removeAttribute('aria-sort')); th.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending');
        body.append(...[...body.rows].sort((a, b) => { const x = key(a), y = key(b); if (x === null || y === null) return (x === null) - (y === null); return dir * (num ? x - y : x.localeCompare(y)); }));
      });
    });
  }

  /* Compare two models: recolor the dots that are already on the page */
  for (const box of document.querySelectorAll('[data-explore]')) {
    const picks = [...box.querySelectorAll('[data-pick]')], more = box.querySelector('[data-explore-more]');
    const params = new URLSearchParams(location.search), valid = (v, s) => [...s.options].some((o) => o.value === v);
    picks.forEach((s) => { const v = params.get(s.dataset.pick); if (v && valid(v, s)) s.value = v; });
    const draw = () => {
      const chosen = picks.map((s) => s.value);
      for (const row of box.querySelectorAll('.st-dots-row')) {
        const dots = [...row.querySelectorAll('[data-m]')];
        dots.forEach((d) => d.classList.remove('is-on-1', 'is-on-2'));
        chosen.forEach((m, i) => {
          const d = dots.find((x) => x.dataset.m === m), out = row.querySelector(`[data-out="${'ab'[i]}"]`);
          d?.classList.add(`is-on-${i + 1}`); out.textContent = d ? d.dataset.t : (row.dataset.declined || '').split(' ').includes(m) ? 'Declined' : 'No score'; out.classList.toggle('is-none', !d);
        });
      }
      if (more) more.href = `${more.pathname}?a=${chosen[0]}&b=${chosen[1]}`;
    };
    picks.forEach((s) => s.addEventListener('change', () => {
      draw(); track('stats_compare');
      const u = new URL(location.href); picks.forEach((p) => u.searchParams.set(p.dataset.pick, p.value)); history.replaceState(null, '', u);
    }));
    box.querySelector('[data-explore-pick]').hidden = false; box.querySelector('[data-explore-names]').hidden = true; draw(); // the pickers carry the colors now
  }

  /* Hub: find a statistic */
  const form = document.querySelector('[data-stat-find]');
  if (form) {
    form.hidden = false;
    const input = form.querySelector('input'), status = form.querySelector('[data-find-status]'), sections = [...document.querySelectorAll('[data-topic]')];
    const run = () => {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
      // A typed word matches the start of a word, so “rent” finds rent control and not “current”.
      const starts = words.map((w) => new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
      for (const s of sections) {
        let hits = 0;
        for (const r of s.querySelectorAll('[data-row]')) { const show = words.length ? starts.every((re) => re.test(r.dataset.find)) : r.dataset.lead === '1'; r.hidden = !show; hits += show; }
        s.hidden = !hits; n += hits; s.querySelector('.st-topic-body')?.classList.toggle('is-searching', words.length > 0);
      }
      for (const x of document.querySelectorAll('[data-hub-extra]')) x.hidden = words.length > 0;
      status.textContent = !words.length ? '' : n ? `${n} ${n === 1 ? 'statistic matches' : 'statistics match'}` : 'No statistic matches. Try a model name, a topic or one shorter word.';
    };
    input.addEventListener('input', run); form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
    const q = new URLSearchParams(location.search).get('q'); if (q) { input.value = q; } if (input.value) run();
  }

  /* Tooltips on chart marks */
  let tip;
  const hide = () => { tip?.remove(); tip = null; };
  const show = (e) => {
    const m = e.target.closest?.('[data-tip]'); if (!m) return hide(); hide();
    tip = el('div', { className: 'st-tip', textContent: m.dataset.tip }); document.body.append(tip);
    const r = m.getBoundingClientRect(), t = tip.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(innerWidth - t.width - 8, r.left + r.width / 2 - t.width / 2)) + scrollX}px`;
    tip.style.top = `${(r.top - t.height - 8 > 0 ? r.top - t.height - 8 : r.bottom + 8) + scrollY}px`;
  };
  for (const box of document.querySelectorAll('figure, [data-explore]')) { box.addEventListener('pointerover', show); box.addEventListener('pointerleave', hide); box.addEventListener('click', show); }
})();
