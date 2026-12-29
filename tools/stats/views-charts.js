'use strict';
/* Charts for the AI views study. Each has one switch: American or Chinese, open or closed, one model.
 * The page shows the American and Chinese view without any script; resources/tools/views.js moves the marks for the others.
 *   views: a line per question, a dot and a ring on it (a dot inside the ring means the same answer), people as ticks
 *   stack: 100 percent bars, such as a power grid or a budget
 *   valuesmap: countries and models on two axes
 * Styles: resources/css/views.css. Registered as chart forms at the end of tools/stats/charts.js. */
module.exports = ({ T, width, wrap, SERIF, SIENNA, MOSS, INK, MUTED, RULE, BG, GREY }) => {
  const V = require('./views-source');
  const { MODELS, SLUGS, NAME, FMT, esc } = V;
  const PAIR = { country: ['us', 'cn'], open: ['open', 'closed'] };
  const LABEL = { country: ['American AI', 'Chinese AI'], open: ['Open models', 'Closed models'], model: [null, 'All 34 models'] };
  const VIOLET = '#5b4a9c', OCHRE = '#b27a12';
  const clamp = (p) => Math.max(0, Math.min(1, p));
  const pos = (r, d, v) => clamp((v - (r.lo ?? d.lo ?? 0)) / ((r.hi ?? d.hi ?? 1) - (r.lo ?? d.lo ?? 0)));
  const P1 = (p) => Math.round(p * 1000) / 10 + '%';
  const f = (r, d) => { const k = r.fmt || d.fmt || 'pct'; return typeof k === 'function' ? k : FMT[k]; };
  const none = (r, d) => r.none || d.none || 'Too few answered';
  const FIRST = 'gpt-6-3-astra';

  const SWITCH = [['country', 'American or Chinese'], ['open', 'Open or closed'], ['model', 'One model']];
  const groupsForSelect = [['American, closed', 'us', false], ['American, open', 'us', true], ['Chinese, open', 'cn', true], ['Chinese, closed', 'cn', false]];
  const picker = (id) => `<label class="vw-pick" hidden><span class="sr-only">Model</span><select data-vw-model aria-label="Model" id="vw-${id}-model">${groupsForSelect.map(([t, c, o]) => `<optgroup label="${t}">${MODELS.filter((m) => m.c === c && m.open === o).map((m) => `<option value="${m.slug}"${m.slug === FIRST ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
  // Hidden until the script runs, because the buttons do nothing without it. Its space is kept, so nothing jumps.
  const bar = (d) => `<div class="vw-bar" data-vw-bar><div class="vw-switch" role="group" aria-label="Group the models by">${SWITCH.map(([k, t]) => `<button type="button" data-by="${k}" aria-pressed="${k === (d.by || 'country')}">${t}</button>`).join('')}</div>${picker(d.id)}</div>`;
  const legend = (d, extra = '') => { const l = LABEL[d.by || 'country']; return `<p class="vw-legend"><span class="vw-key is-1" data-vw-key="0">${l[0]}</span><span class="vw-key is-2" data-vw-key="1">${l[1]}</span>${extra}</p>`; };
  const pairOf = (d) => PAIR[d.by || 'country'];
  // The title above a chart speaks about one view. The script fills this line in the other two.
  const NOTE = '<p class="vw-note" data-vw-note aria-live="polite" hidden></p>';
  const data = (o) => `<script type="application/json" data-vw-data>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

  /* ---------------------------------------------------------------- lines with a dot and a ring */
  const text = (r, d, v) => (v == null ? r.dash || '–' : f(r, d)(v));
  // A group heading that is a whole sentence keeps its own period in front of the row's name.
  const inGroup = (r, d) => (r.group && d.groupInRows ? r.group + (/[.?!]$/.test(r.group) ? ' ' : ': ') : '') + r.q;
  function marks(r, d) {
    const [a, b] = pairOf(d).map((k) => r.g[k]), pa = a == null ? null : pos(r, d, a), pb = b == null ? null : pos(r, d, b);
    // One small dot per answer, larger when several models gave it.
    const at = new Map();
    if (d.dots !== false) for (const s of SLUGS) if (r.m && r.m[s] != null) { const p = P1(pos(r, d, r.m[s])); at.set(p, (at.get(p) || []).concat(s)); }
    const dots = [...at].map(([p, xs]) => `<i class="vw-dot" style="left:${p};--n:${Math.min(3.2, 1 + 0.42 * Math.sqrt(xs.length - 1)).toFixed(2)}" data-tip="${esc(`${text(r, d, r.m[xs[0]])}: ${xs.length > 6 ? xs.slice(0, 5).map((s) => NAME[s]).join(', ') + ` and ${xs.length - 5} more` : xs.map((s) => NAME[s]).join(', ')}`)}"></i>`).join('');
    const ppl = r.people ? ['us', 'cn'].filter((c) => r.people[c] != null).map((c) => ({ c, p: pos(r, d, r.people[c]) })).sort((x, y) => x.p - y.p) : [];
    // Each tick names its people on its outer side, away from the edge of the chart. Two close ticks named on the same side share one name.
    const PLACE = { us: 'US', cn: 'China' }, lefty = ppl.map((x, i) => { const left = ppl.length === 2 ? i === 0 : x.p > 0.5, flip = left ? x.p < 0.12 : x.p > 0.88; return left !== flip; });
    const joined = ppl.length === 2 && lefty[0] === lefty[1] && ppl[1].p - ppl[0].p < 0.13, both = ppl.map((x) => PLACE[x.c]).join(' · ');
    const ticks = ppl.map((x, i) => `<i class="vw-tick${lefty[i] ? ' is-left' : ''}" style="left:${P1(x.p)}" data-tip="${esc(`${x.c === 'us' ? 'Americans' : 'Chinese people'}: ${text(r, d, r.people[x.c])}`)}">${joined ? (i === (lefty[0] ? 0 : 1) ? `<b>${both}</b>` : '') : `<b>${PLACE[x.c]}</b>`}</i>`).join('');
    const refs = (r.refs || []).map((x) => `<i class="vw-ref" style="left:${P1(pos(r, d, x.v))}" data-tip="${esc(x.tip || `${x.label}: ${text(r, d, x.v)}`)}"><b>${esc(x.short || x.label)}</b></i>`).join('');
    const span = pa != null && pb != null ? `<i class="vw-span" style="left:${P1(Math.min(pa, pb))};width:${P1(Math.abs(pa - pb))}"></i>` : '<i class="vw-span" style="left:0;width:0"></i>';
    const mk = (n, p, v) => `<i class="vw-mark is-${n}"${p == null ? ' hidden' : ''} style="left:${P1(p || 0)}"></i>`;
    return `<span class="vw-line${ticks || refs ? ' has-ticks' : ''}">${dots}${ticks}${refs}${span}${mk(2, pb, b)}${mk(1, pa, a)}</span>`;
  }
  const vals = (r, d) => { const ks = pairOf(d); return `<span class="vw-vals">${ks.map((k, i) => `<span class="vw-val is-${i + 1}"><span class="vw-who-label">${LABEL[d.by || 'country'][i]}</span> <b>${text(r, d, r.g[k])}</b></span>`).join('')}</span>`; };
  const endsOf = (r, d, first) => { const e = r.ends || (first ? d.ends : null); return e ? `<span class="vw-ends" aria-hidden="true"><span>${esc(e[0])}</span><span>${esc(e[1])}</span></span>` : ''; };
  function rowHtml(r, d, first) {
    const inner = `<span class="vw-q"><span>${esc(r.q)}</span>${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span><span class="vw-plot">${marks(r, d)}${endsOf(r, d, first)}</span>${vals(r, d)}`;
    return r.detail ? `<details class="vw-row" id="row-${d.id}-${r.id}" data-r="${r.id}"><summary>${inner}</summary><div class="vw-more">${r.detail}</div></details>` : `<div class="vw-row" id="row-${d.id}-${r.id}" data-r="${r.id}">${inner}</div>`;
  }
  // Positions in tenths of a percent and printed values, for every group and model: what the switch needs.
  function viewsData(d) {
    const rows = {};
    for (const r of d.rows) { const p = (v) => (v == null ? null : Math.round(pos(r, d, v) * 1000)); rows[r.id] = { g: ['us', 'cn', 'open', 'closed', 'all'].map((k) => p(r.g[k])), t: ['us', 'cn', 'open', 'closed', 'all'].map((k) => text(r, d, r.g[k])), m: SLUGS.map((s) => p(r.m ? r.m[s] : null)), u: SLUGS.map((s) => (r.m && r.m[s] != null ? text(r, d, r.m[s]) : null)), ...(r.noneModel ? { x: r.noneModel } : {}) }; }
    return { kind: 'views', by: d.by || 'country', models: SLUGS, names: SLUGS.map((s) => NAME[s]), rows, ...(d.say ? { say: d.say } : {}) };
  }
  const isPeople = (d) => d.rows.some((r) => r.people), isRef = (d) => d.refLabel && d.rows.some((r) => r.refs);
  const views = {
    html(d) {
      const show = d.show && d.rows.length > d.show + 2 ? d.show : d.rows.length;
      const extra = `${d.dots === false ? '' : '<span class="vw-key is-dot">Each model (bigger dot: several)</span>'}${isPeople(d) ? '<span class="vw-key is-tick">People in each country</span>' : ''}${isRef(d) ? `<span class="vw-key is-ref">${esc(d.refLabel)}</span>` : ''}`;
      const rows = (xs, first) => xs.map((r, i) => `${r.group && (i === 0 ? r.group !== first : r.group !== xs[i - 1].group) ? `<p class="vw-group">${esc(r.group)}</p>` : ''}${rowHtml(r, d, i === 0 || (r.group && r.group !== xs[i - 1].group))}`).join('\n');
      return `<div class="vw"${d.fixed ? '' : ' data-vw'} data-by="${d.by || 'country'}" id="vw-${d.id}">
${d.fixed ? '' : bar(d)}
${d.say ? `<p class="vw-say" data-vw-say aria-live="polite">${esc(d.say[d.by || 'country'])}</p>` : d.fixed ? '' : NOTE}
${legend(d, extra)}
<div class="vw-rows">
${rows(d.rows.slice(0, show), null)}
</div>${show < d.rows.length ? `
<details class="vw-all"><summary>Show all ${d.rows.length} ${esc(d.unit || 'questions')}</summary><div class="vw-rows">
${rows(d.rows.slice(show), d.rows[show - 1].group)}
</div></details>` : ''}
${d.fixed ? '' : data(viewsData(d))}</div>`;
    },
    card(d, b) {
      const rows = d.cardRows ? d.cardRows.map((id) => d.rows.find((r) => r.id === id)) : d.rows.slice(0, 6), ks = pairOf(d), lab = LABEL[d.by || 'country'], col = (d.by || 'country') === 'open' ? [VIOLET, OCHRE] : [SIENNA, MOSS];
      const people = rows.some((r) => r.people), refs = rows.some((r) => r.refs) && d.refLabel;
      let kx = b.x; const key = (draw, t) => { const o = draw(kx + 9) + T(kx + 26, b.y + 12, t, 21, { f: MUTED }); kx += 54 + width(t) * 21; return o; };
      let o = key((x) => `<circle cx="${x}" cy="${b.y + 5}" r="7.5" fill="${col[0]}"/>`, lab[0]) + key((x) => `<circle cx="${x}" cy="${b.y + 5}" r="9" fill="none" stroke="${col[1]}" stroke-width="4"/>`, lab[1])
        + (people ? key((x) => `<path d="M${x} ${b.y - 6}v22" stroke="${GREY}" stroke-width="4"/>`, 'People: US and China') : '') + (refs ? key((x) => `<path d="M${x} ${b.y - 6}v22" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 3"/>`, d.refLabel) : '');
      const top = b.y + 34, rh = (b.h - 34) / rows.length, longest = Math.max(...rows.map((r) => width(r.short || r.q))), size = Math.min(25, rh * (longest * rh * 0.52 < 430 ? 0.52 : 0.4)), labelW = Math.min(480, longest * size + 28), valueW = 176, x0 = b.x + labelW, w = b.w - labelW - valueW, X = (r, v) => x0 + 14 + pos(r, d, v) * (w - 28);
      rows.forEach((r, i) => {
        const y = top + (i + 0.5) * rh, [a, c] = ks.map((k) => r.g[k]), lines = wrap(r.short || r.q, size, labelW - 24).slice(0, 2);
        o += lines.map((l, j) => T(b.x, y + size * 0.34 + (j - (lines.length - 1) / 2) * size * 1.15, l, size)).join('') + `<path d="M${x0} ${y}H${x0 + w}" stroke="${RULE}" stroke-width="2"/>`;
        // A name goes beside its tick, on the other side when a mark or the other tick is in the way, and above the tick when both sides are taken.
        const taken = [a, c].filter((v) => v != null).map((v) => [X(r, v) - 17, X(r, v) + 17]);
        if (r.people) for (const [k, z] of [['us', 'cn'], ['cn', 'us']]) if (r.people[k] != null) {
          const x = X(r, r.people[k]), name = k === 'us' ? 'US' : 'China', wide = width(name) * 15, left = r.people[k] < r.people[z] || (r.people.us === r.people.cn && k === 'us'), other = r.people[z] != null ? [[X(r, r.people[z]) - 4, X(r, r.people[z]) + 4]] : [];
          const free = (side) => { const at = side ? [x - 7 - wide, x - 7] : [x + 7, x + 7 + wide]; return at[0] > x0 - 4 && at[1] < x0 + w + 4 && [...taken, ...other].every((t) => t[1] < at[0] || t[0] > at[1]); }, side = free(left) ? left : free(!left) ? !left : null;
          if (side !== null) taken.push(side ? [x - 7 - wide, x - 7] : [x + 7, x + 7 + wide]);
          o += `<path d="M${x} ${y - 15}v30" stroke="${GREY}" stroke-width="4"/>${side === null ? T(Math.max(x0 + wide / 2, Math.min(x0 + w - wide / 2, x)), y - 19, name, 15, { a: 'middle', f: MUTED }) : T(x + (side ? -7 : 7), y - 9, name, 15, { a: side ? 'end' : 'start', f: MUTED })}`;
        }
        if (r.refs) for (const x of r.refs) o += `<path d="M${X(r, x.v)} ${y - 16}v32" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 3"/>${r.refs.length > 1 ? T(X(r, x.v) + 7, y - 11, x.short, 15, { f: MUTED }) : ''}`;
        if (a != null && c != null) o += `<path d="M${X(r, a)} ${y}H${X(r, c)}" stroke="${INK}" stroke-width="3"/>`;
        if (c != null) o += `<circle cx="${X(r, c)}" cy="${y}" r="13" fill="${BG}" stroke="${col[1]}" stroke-width="5"/>`;
        if (a != null) o += `<circle cx="${X(r, a)}" cy="${y}" r="8.5" fill="${col[0]}" stroke="${BG}" stroke-width="1.5"/>`;
        o += T(b.x + b.w - 92, y + size * 0.34, text(r, d, a), size, { a: 'end', b: 1 }) + T(b.x + b.w, y + size * 0.34, text(r, d, c), size, { a: 'end', b: 1 });
      });
      return o + T(b.x + b.w - 92, b.y + 12, ks[0] === 'us' ? 'American' : 'Open', 18, { a: 'end', f: MUTED }) + T(b.x + b.w, b.y + 12, ks[0] === 'us' ? 'Chinese' : 'Closed', 18, { a: 'end', f: MUTED });
    },
    rows(d) {
      const p = isPeople(d), ref = isRef(d), ks = d.fixed ? pairOf(d) : ['us', 'cn', 'open', 'closed'], names = { us: 'American AI', cn: 'Chinese AI', open: 'Open models', closed: 'Closed models' };
      return { columns: [d.rowName || 'Question', ...ks.map((k) => names[k]), ...(p ? ['Americans', 'Chinese people'] : []), ...(ref ? [d.refLabel] : [])], rows: d.rows.map((r) => [inGroup(r, d) + (r.mark ? ` (${r.mark})` : ''), ...ks.map((k) => (r.g[k] == null ? none(r, d) : text(r, d, r.g[k]))), ...(p ? ['us', 'cn'].map((c) => (r.people && r.people[c] != null ? text(r, d, r.people[c]) : 'not asked')) : []), ...(ref ? [(r.refs || []).map((x) => text(r, d, x.v) + (x.label === d.refLabel ? '' : ' ' + x.label)).join('; ') || 'no figure'] : [])]) };
    },
    models: (d) => d.rows.map((r) => ({ question: inGroup(r, d), values: SLUGS.map((s) => ({ model: NAME[s], value: r.m && r.m[s] != null ? text(r, d, r.m[s]) : null })) }))
  };

  /* ---------------------------------------------------------------- 100 percent bars
   * d.panels: [{ title, rows: [{ label, v: {part: percent} } | { slot: 0|1, key }] }]; a slot shows the group or model the switch picks. */
  const share = (v) => (v == null ? 0 : v);
  const segs = (d, v) => { const sum = d.parts.reduce((n, p) => n + share(v[p.id]), 0) || 1; return d.parts.map((p, i) => { const x = (100 * share(v[p.id])) / sum; return `<i class="vw-seg is-p${i + 1}${p.ink ? ' is-ink' : ''}" style="width:${x.toFixed(2)}%;--c:${p.color}"${x > 0 ? ` data-tip="${esc(`${p.name}: ${whole(x)}`)}"` : ''}><b>${x >= (p.min || 6) ? Math.round(x) : ''}</b></i>`; }).join(''); };
  const whole = (x) => (x > 0 && x < 0.5 ? 'under 1%' : Math.round(x) + '%');
  const slotName = (d, i) => LABEL[d.by || 'country'][i];
  const stack = {
    html(d) {
      const ks = pairOf(d);
      return `<div class="vw vw-stacks" data-vw data-by="${d.by || 'country'}" id="vw-${d.id}">
${bar(d)}
${d.say ? `<p class="vw-say" data-vw-say aria-live="polite">${esc(d.say[d.by || 'country'])}</p>` : NOTE}
<p class="vw-legend is-parts">${d.parts.map((p) => `<span class="vw-key is-part" style="--c:${p.color}">${esc(p.name)}</span>`).join('')}</p>
${d.panels.map((p, i) => `<div class="vw-panel">${p.title ? `<p class="vw-group">${esc(p.title)}</p>` : ''}${p.rows.map((r) => { const slot = r.slot != null, v = slot ? p.g[ks[r.slot]] : r.v; return `<div class="vw-stack${slot ? ` is-slot is-${r.slot + 1}` : ' is-fact'}"${slot ? ` data-slot="${r.slot}" data-panel="${i}"` : ''}><span class="vw-stack-label"><span${slot ? ' data-vw-name' : ''}>${esc(slot ? slotName(d, r.slot) : r.label)}</span>${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span><span class="vw-stack-bar">${v ? segs(d, v) : '<em>Too few answered</em>'}</span></div>`; }).join('\n')}</div>`).join('\n')}
${data({ kind: 'stack', by: d.by || 'country', models: SLUGS, names: SLUGS.map((s) => NAME[s]), parts: d.parts.map((p) => [p.id, p.name, p.min || 6]), panels: d.panels.map((p) => ({ g: ['us', 'cn', 'open', 'closed', 'all'].map((k) => (p.g[k] ? d.parts.map((x) => Math.round(share(p.g[k][x.id]) * 10) / 10) : null)), m: SLUGS.map((s) => (p.m[s] ? d.parts.map((x) => Math.round(share(p.m[s][x.id]) * 10) / 10) : null)) })), ...(d.say ? { say: d.say } : {}) })}</div>`;
    },
    card(d, b) {
      const ks = pairOf(d), rows = d.panels.flatMap((p) => p.rows.filter((r) => !r.offCard).map((r, i) => ({ ...r, v: r.slot != null ? p.g[ks[r.slot]] : r.v, name: r.slot != null ? slotName(d, r.slot) : r.label, title: i === 0 ? p.title : null })));
      let kx = b.x, o = d.parts.map((p) => { const s = `<rect x="${kx}" y="${b.y - 5}" width="18" height="18" fill="${p.color}"/>${T(kx + 25, b.y + 11, p.short || p.name, 19, { f: MUTED })}`; kx += 46 + width(p.short || p.name) * 19; return s; }).join('');
      const heads = rows.filter((r) => r.title).length, top = b.y + 30, headH = heads ? 34 : 0, rh = (b.h - 30 - heads * headH) / rows.length, size = Math.min(23, rh * 0.5), labelW = Math.max(...rows.map((r) => width(r.name))) * size + 22, x0 = b.x + labelW, w = b.w - labelW, bh = Math.min(38, rh * 0.74);
      let y = top;
      for (const r of rows) {
        if (r.title) { o += T(b.x, y + 24, r.title, 21, { b: 1 }); y += headH; }
        o += T(b.x, y + rh / 2 + size * 0.34, r.name, size);
        const sum = d.parts.reduce((n, p) => n + share(r.v[p.id]), 0) || 1; let x = x0;
        for (const p of d.parts) { const pw = (share(r.v[p.id]) / sum) * w; if (pw > 0) { o += `<rect x="${x}" y="${y + (rh - bh) / 2}" width="${Math.max(0, pw - 2)}" height="${bh}" fill="${p.color}"/>`; const n = (100 * share(r.v[p.id])) / sum; if (n >= 5) o += T(x + pw / 2 - 1, y + rh / 2 + 7, Math.round(n), 20, { a: 'middle', b: 1, f: p.ink ? INK : '#fffefb' }); } x += pw; }
        y += rh;
      }
      return o;
    },
    rows(d) { return { columns: ['', ...d.parts.map((p) => p.name)], rows: d.panels.flatMap((p) => p.rows.filter((r) => r.slot == null).map((r) => [(p.title ? p.title + ', ' : '') + r.label.toLowerCase(), ...d.parts.map((x) => whole(share(r.v[x.id])))]).concat([['American AI', 'us'], ['Chinese AI', 'cn'], ['Open models', 'open'], ['Closed models', 'closed']].filter(([, k]) => p.g[k]).map(([n, k]) => [`${p.title ? p.title + ', ' : ''}${n}${d.what ? ' ' + d.what : ''}`, ...d.parts.map((x) => whole(share(p.g[k][x.id])))]))) }; },
    models: (d) => d.panels.map((p) => ({ question: p.title || d.name, values: SLUGS.map((s) => ({ model: NAME[s], value: p.m[s] ? d.parts.map((x) => `${x.name} ${whole(share(p.m[s][x.id]))}`).join(', ') : null })) }))
  };

  /* ---------------------------------------------------------------- countries and models on two axes */
  const MW = 640, MH = 440, PHONE = 25 / 15;
  function mapGeo(d, W = MW, H = MH) { // the share card uses its own width and height; the two axes have no common unit
    const all = [...d.countries.map((c) => c.at), ...d.models.map((m) => m.at)], x = all.map((p) => p[0]), y = all.map((p) => p[1]), pad = 0.35;
    const x0 = Math.min(...x) - pad, x1 = Math.max(...x) + pad, y0 = Math.min(...y) - pad, y1 = Math.max(...y) + pad;
    return { X: (v) => ((v - x0) / (x1 - x0)) * W, Y: (v) => (1 - (v - y0) / (y1 - y0)) * H };
  }
  // Labels in order of importance. Each goes to the first of eight places around its dot that is free, or is left out.
  function mapLabels(d, k, W = MW, H = MH) {
    const { X, Y } = mapGeo(d, W, H), dots = [...d.countries.map((c) => [X(c.at[0]), Y(c.at[1]), (d.labels.indexOf(c.name) >= 0 && d.labels.indexOf(c.name) < 3 ? 7 : 4) * k, c.name]), ...d.models.map((m) => [X(m.at[0]), Y(m.at[1]), 7.5 * k, m.slug])], boxes = [], out = {};
    d.labels.forEach((name, i) => {
      const c = d.countries.find((x) => x.name === name); if (!c) throw new Error('No such country on the map: ' + name);
      const big = i < 3, size = (big ? 15 : 12.5) * k, w = width(name) * size * (big ? 1.08 : 1), cx = X(c.at[0]), cy = Y(c.at[1]), g = (big ? 10 : 8) * k;
      const spots = [['start', g, size * 0.34], ['end', -g, size * 0.34], ['start', g * 0.7, size * 1.05], ['start', g * 0.7, -size * 0.45], ['end', -g * 0.7, size * 1.05], ['end', -g * 0.7, -size * 0.45], ['middle', 0, size * 1.35], ['middle', 0, -size * 0.75]];
      const boxOf = ([a, dx, dy]) => { const x = cx + dx - (a === 'end' ? w : a === 'middle' ? w / 2 : 0), y = cy + dy; return [x - 1, y - size * 0.76, x + w + 1, y + size * 0.22]; };
      const free = (b) => b[0] > 2 && b[2] < W - 2 && b[1] > 2 && b[3] < H - 2 && dots.every(([x, y, r, n]) => n === name || x + r < b[0] || x - r > b[2] || y + r < b[1] || y - r > b[3]) && boxes.every((o) => o[2] < b[0] || o[0] > b[2] || o[3] < b[1] || o[1] > b[3]);
      // A name that has to be there takes the place that covers the fewest dots and names.
      const covers = (b) => (b[0] > 2 && b[2] < W - 2 && b[1] > 2 && b[3] < H - 2 ? 0 : 99) + dots.filter(([x, y, r, n]) => n !== name && x + r >= b[0] && x - r <= b[2] && y + r >= b[1] && y - r <= b[3]).length + 3 * boxes.filter((o) => o[2] >= b[0] && o[0] <= b[2] && o[3] >= b[1] && o[1] <= b[3]).length;
      const s = spots.find((x) => free(boxOf(x))) || (big ? [...spots].sort((x, y) => covers(boxOf(x)) - covers(boxOf(y)))[0] : null); if (!s) return;
      boxes.push(boxOf(s)); out[name] = { a: s[0], x: cx + s[1], y: cy + s[2], size, big };
    });
    return out;
  }
  const mapText = (labels, k, cls = '') => Object.entries(labels).map(([name, l]) => `<text class="${[l.big ? 'is-big' : '', cls].filter(Boolean).join(' ')}" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="${l.size.toFixed(1)}"${l.a === 'start' ? '' : ` text-anchor="${l.a}"`} fill="${l.big ? INK : MUTED}"${l.big ? ' font-weight="600"' : ''} paint-order="stroke" stroke="#fffefb" stroke-width="${3.5 * k}" stroke-linejoin="round" pointer-events="none">${esc(name)}</text>`).join('');
  function mapInner(d, by, k = 1, W = MW, H = MH, phone = false) {
    const { X, Y } = mapGeo(d, W, H), n1 = (v) => v.toFixed(1), col = by === 'open' ? [VIOLET, OCHRE] : [SIENNA, MOSS], labels = mapLabels(d, k, W, H);
    const grey = d.countries.map((c) => { const [cx, cy] = [X(c.at[0]), Y(c.at[1])], l = labels[c.name], big = l && l.big; return `<g data-tip="${esc(c.name)}"><circle class="${big ? 'vw-home' : 'vw-land'}" cx="${n1(cx)}" cy="${n1(cy)}" r="${(big ? 6 : 4) * k}" fill="${big ? INK : GREY}"${big ? '' : ' fill-opacity=".6"'}/></g>`; }).join('');
    // Names go on top of the dots, with a pale edge so a dot behind a letter does not spoil it.
    // On a phone the drawing shrinks, so it keeps three names, larger, with places worked out for that size.
    const text = mapText(labels, k, phone ? 'on-wide' : '') + (phone ? mapText(mapLabels({ ...d, labels: d.labels.slice(0, 3) }, PHONE, W, H), 1.7, 'on-phone') : '');
    const mm = d.models.map((m) => { const M = V.R.models[m.slug], one = by === 'open' ? M.open : M.country === 'US', [cx, cy] = [X(m.at[0]), Y(m.at[1])]; return `<g class="vw-pt ${M.country === 'US' ? 'is-us' : 'is-cn'} ${M.open ? 'is-open' : 'is-closed'}" data-m="${m.slug}" data-tip="${esc(m.name)}"><circle class="vw-solid" cx="${n1(cx)}" cy="${n1(cy)}" r="${5.5 * k}" fill="${one ? col[0] : 'none'}"/><circle class="vw-ring" cx="${n1(cx)}" cy="${n1(cy)}" r="${6 * k}" fill="none" stroke="${one ? 'none' : col[1]}" stroke-width="${3 * k}"/></g>`; }).join('');
    return grey + mm + text;
  }
  const valuesmap = {
    html(d) {
      const l = LABEL[d.by || 'country'];
      return `<div class="vw vw-map" data-vw data-by="${d.by || 'country'}" id="vw-${d.id}">
${bar(d)}
${NOTE}
<p class="vw-legend"><span class="vw-key is-1" data-vw-key="0">${l[0]}</span><span class="vw-key is-2" data-vw-key="1">${l[1]}</span><span class="vw-key is-dot">A country</span></p>
<div class="vw-map-plot"><svg viewBox="-6 -6 ${MW + 12} ${MH + 12}" role="img" aria-label="${esc(d.alt)}"><rect x="0" y="0" width="${MW}" height="${MH}" fill="none" stroke="${RULE}"/>${mapInner(d, d.by || 'country', 1, MW, MH, true)}<text class="vw-picked" data-vw-picked paint-order="stroke" stroke="#fffefb" stroke-width="4" stroke-linejoin="round" pointer-events="none"></text></svg></div>
<p class="vw-map-x" aria-hidden="true"><span>${esc(d.ends[0])}</span><span>${esc(d.ends[1])}</span></p>
${data({ kind: 'map', by: d.by || 'country', models: SLUGS, names: SLUGS.map((s) => NAME[s]) })}</div>`;
    },
    card(d, b) {
      const w = b.w, h = b.h - 54; let kx = b.x; const key = (o, t) => { const s = o(kx + 9) + T(kx + 26, b.y + 12, t, 21, { f: MUTED }); kx += 54 + width(t) * 21; return s; };
      return key((x) => `<circle cx="${x}" cy="${b.y + 5}" r="7.5" fill="${SIENNA}"/>`, 'American AI') + key((x) => `<circle cx="${x}" cy="${b.y + 5}" r="7" fill="none" stroke="${MOSS}" stroke-width="4"/>`, 'Chinese AI') + key((x) => `<circle cx="${x}" cy="${b.y + 5}" r="6" fill="${GREY}"/>`, 'A country')
        + `<g transform="translate(${b.x} ${b.y + 28})"><rect width="${w}" height="${h}" fill="none" stroke="${RULE}"/>${mapInner(d, 'country', 1.35, w, h)}</g>` + T(b.x, b.y + b.h - 3, d.ends[0], 18, { f: MUTED }) + T(b.x + w, b.y + b.h - 3, d.ends[1], 18, { a: 'end', f: MUTED });
    },
    rows(d) { return { columns: ['', 'Closest countries'], rows: d.models.map((m) => [m.name, m.closest.join(', ')]) }; }
  };
  return { views, stack, valuesmap, LABEL };
};
