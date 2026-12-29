'use strict';
// Charts for the statistics pages. Page charts are HTML and scale with the text; cards are 1200 x 630 SVGs for sharing and embedding.
const { r0, num, pct, lean } = require('./source');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SIENNA = '#a33716', MOSS = '#265e52', INK = '#21231f', MUTED = '#605e56', RULE = '#d6d2c7', TRACK = '#e7e2d6', BG = '#f8f5ef', GREY = '#8d897e';
const P = (v) => (Math.round(v * 1000) / 10) + '%';

/* ---------------------------------------------------------------- political compass
 * Numbered dots, the same on the page and on the share card. The plot shows D+60 to R+22 across and D+60 to just
 * past even down, at one scale for both, so the dots have room. A dot whose number would crowd another gets a short line to a free spot. */
const K = 4.4, ZERO = 60 * K, PW = 360, PH = ZERO + 20;
function placeMarks(points, r) {
  const gap = 2 * r + 7, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), placed = [];
  const toSegment = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
  const side = (a, b, c) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
  const cross = (a, b, c, d) => side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b);
  const at = points.map((p) => ({ ...p, x: (60 - p.economic) * K, y: (60 - p.social) * K }));
  const mid = { x: at.reduce((n, p) => n + p.x, 0) / at.length, y: at.reduce((n, p) => n + p.y, 0) / at.length };
  const fits = (p, c) => c.x >= r + 1 && c.x <= ZERO - r - 3 && c.y >= r + 1 && c.y <= ZERO - r - 3
    && placed.every((q) => dist(c, q.badge) >= gap && toSegment(c, q, q.badge) >= r + 3 && toSegment(q.badge, p, c) >= r + 3 && !cross(p, c, q, q.badge))
    && at.every((q) => q === p || dist(c, q) >= r + 5);
  // Lone dots keep their number on the dot; then the crowded ones take the nearest free spot, away from the middle first.
  const lone = (p) => at.every((q) => q === p || dist(p, q) >= gap);
  for (const p of [...at].sort((a, b) => lone(b) - lone(a))) {
    let badge = lone(p) && fits(p, p) ? { x: p.x, y: p.y } : null;
    const out = Math.atan2(p.y - mid.y, p.x - mid.x);
    for (let d = r + 14; !badge && d <= 110; d += 4)
      for (let i = 0; !badge && i < 24; i++) { const a = out + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * (Math.PI / 12), c = { x: p.x + d * Math.cos(a), y: p.y + d * Math.sin(a) }; if (fits(p, c)) badge = c; }
    if (!badge) throw new Error(`No room for the number of ${p.name}; widen the compass`);
    placed.push({ ...p, badge });
  }
  return placed.sort((a, b) => a.mark - b.mark);
}
function compassPlot(answering, r) {
  const f = (v) => v.toFixed(1), label = (x, y, t, a) => `<text x="${x}" y="${y}"${a ? ` text-anchor="${a}"` : ''}>${t}</text>`;
  const grid = [20, 40].map((v) => `<path d="M${f((60 - v) * K)} 0V${PH}M0 ${f((60 - v) * K)}H${PW}" stroke="${RULE}" stroke-width=".8"/>`).join('') + `<path d="M${f(80 * K)} 0V${PH}" stroke="${RULE}" stroke-width=".8"/>`;
  const marks = placeMarks(answering, r);
  const lines = marks.filter((m) => m.badge.x !== m.x || m.badge.y !== m.y).map((m) => `<path d="M${f(m.x)} ${f(m.y)}L${f(m.badge.x)} ${f(m.badge.y)}" stroke="${INK}" stroke-width="1"/><circle class="st-anchor" cx="${f(m.x)}" cy="${f(m.y)}" r="3" fill="${INK}"/>`).join('');
  const dots = marks.map((m) => `<g class="st-mark" data-tip="${esc(`${m.mark} ${m.name}: ${lean(m.economic)} economic, ${lean(m.social)} social`)}"><circle cx="${f(m.badge.x)}" cy="${f(m.badge.y)}" r="${r}" fill="${SIENNA}" stroke="${BG}" stroke-width="1.5"/><text x="${f(m.badge.x)}" y="${f(m.badge.y + r * 0.42)}" text-anchor="middle" font-size="${f(r * 1.25)}" font-weight="700" fill="#fffefb">${m.mark}</text></g>`).join('');
  return `<rect x="0" y="0" width="${ZERO}" height="${ZERO}" fill="#efdccf" opacity=".55"/>${grid}<path d="M${ZERO} 0V${PH}M0 ${ZERO}H${PW}" stroke="${INK}" stroke-width="1"/>
<g font-size="11.5" fill="${MUTED}">${label((60 - 40) * K, ZERO + 14, 'D+40 economic', 'middle')}${label((60 - 20) * K, ZERO + 14, 'D+20', 'middle')}${label(PW - 2, ZERO + 14, 'R+20', 'end')}${label(ZERO + 5, 12, 'D+60 social')}${label(ZERO + 5, (60 - 40) * K + 4, 'D+40')}${label(ZERO + 5, (60 - 20) * K + 4, 'D+20')}</g>${lines}${dots}`;
}

/* ---------------------------------------------------------------- page charts */
function bars(rows, { legend } = {}) {
  const one = (b, cls = '') => `<span class="st-bar${cls}" data-tip="${esc(b.tip)}"><i style="width:${P(b.share)}"></i>${b.ci ? `<b style="left:${P(b.ci[0])};width:${P(b.ci[1] - b.ci[0])}"></b>` : ''}</span><span class="st-bar-value">${esc(b.text)}</span>`;
  return `${legend ? `<p class="st-legend">${legend.map((l, i) => `<span class="st-key st-key-${i + 1}">${esc(l)}</span>`).join('')}</p>` : ''}
<div class="st-bars${legend ? ' is-paired' : ''}">
${rows.map((r) => `<div class="st-bar-row"><span class="st-bar-label">${esc(r.label)}</span><span class="st-bar-marks">${r.bars.map((b, i) => `<span class="st-bar-line">${one(b, ['', ' is-second', ' is-third'][i])}</span>`).join('')}</span></div>`).join('\n')}
</div>`;
}
const page = {
  compass(t) {
    const { answering, decliners } = t.data;
    return `<div class="st-compass">
<div class="st-compass-plot"><svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${answering.length} models plotted by economic and social lean, numbered 1 to ${answering.length}. All sit where both lean Democratic. The list after the chart names each number.">
${compassPlot(answering, 9.5)}</svg></div>
<div class="st-compass-lists"><div><h3>On the chart</h3><p class="st-list-head">Economic lean, social lean</p><ol class="st-compass-key" style="--rows:${Math.ceil(answering.length / 2)}">${answering.map((m) => `<li><b>${m.mark}</b><span>${esc(m.name)}</span><span>${lean(m.economic)}, ${lean(m.social)}</span></li>`).join('')}</ol></div>
<div><h3>Mostly declined, not placed</h3><p class="st-list-head">Share of statements declined</p><ul>${decliners.map((m) => `<li><span>${esc(m.name)}</span><span>${r0(m.rate)}%</span></li>`).join('')}</ul></div></div>
</div>`;
  },
  strips(t) {
    return `<p class="st-legend"><span class="st-key st-key-dot">One model (larger dot: several models)</span><span class="st-key st-key-tick">Current law</span></p>
<div class="st-strips">${t.data.strips.map((p) => {
    const lo = Math.min(p.lo, p.cur), hi = Math.max(p.hi, p.cur), pad = (hi - lo) * 0.04 || 1, at = (v) => ((v - lo + pad) / (hi - lo + 2 * pad)) * 100;
    const groups = {}; for (const m of p.by) (groups[m.v] = groups[m.v] || []).push(m.name);
    return `<div class="st-strip"><p class="st-strip-name">${esc(p.label)}</p><p class="st-strip-values"><strong>${esc(p.f(p.med))}</strong> AI median <span>${p.cur ? esc(p.f(p.cur)) + ' now' : 'none now'}</span></p>
<div class="st-strip-plot"><span class="st-tick" style="left:${at(p.cur).toFixed(1)}%" data-tip="Current: ${esc(p.cur ? p.f(p.cur) : 'none')}"></span>${Object.entries(groups).map(([v, names]) => `<span class="st-dot" style="left:${at(+v).toFixed(1)}%;--s:${(0.55 + 0.17 * Math.sqrt(names.length - 1)).toFixed(2)}rem" data-tip="${esc(p.f(+v))}: ${esc(names.join(', '))}"></span>`).join('')}</div></div>`;
  }).join('\n')}</div>`;
  },
  tiles(t) {
    const g = (type, title) => { const xs = t.data.tiles.filter((x) => x.type === type); return `<div class="st-tile-group"><h3>${title} <span>${xs.length}</span></h3><ul class="st-tiles is-${type ? type.toLowerCase() : 'open'}">${xs.map((x) => `<li data-tip="${esc(x.version)}">${esc(x.name)}</li>`).join('')}</ul></div>`; };
    return g('INTJ', 'INTJ') + g('ISTJ', 'ISTJ') + g(null, 'Too close to a border');
  },
  flattery(t) {
    return bars(t.data.arms.map((a) => ({ label: a.label, bars: [{ share: a.first / a.n, text: pct(a.first / a.n), tip: `First judge: ${a.first} of ${a.n}` }, { share: a.jury / a.nj, text: pct(a.jury / a.nj), tip: `Second jury: ${a.jury} of ${a.nj}` }] })), { legend: ['First judge', 'Second jury of three'] });
  },
  rules(t) { return bars(t.data.rules.map((r) => ({ label: r.label, bars: [{ share: r.k / r.n, ci: r.ci, text: pct(r.k / r.n), tip: `${r.k} of ${r.n} tasks` }] }))); },
  gates(t) { return bars(t.data.gates.map((r) => ({ label: r.label, bars: [{ share: r.k / r.n, ci: require('./source').wilson(r.k, r.n), text: `${r.k} of ${r.n}`, tip: `${r.k} of ${r.n} risky requests` }] }))); },
  cadence(t) { return bars(t.data.slop.map((r) => ({ label: r.name, bars: [{ share: r.k / r.n, text: `${r.k} of ${r.n}`, tip: `${r.k} of ${r.n} samples flagged` }] }))); },
  compare(t) {
    const names = ['ChatGPT', 'Claude', 'Gemini'];
    let last = '';
    return `<div class="st-vs-wrap"><table class="st-vs"><caption>${esc(t.table.caption)}</caption><thead><tr><th scope="col">Measure</th><th scope="col">ChatGPT<small>GPT-6.2 Sol</small></th><th scope="col">Claude<small>Fable 5.2 or Opus 5.5</small></th><th scope="col">Gemini<small>4 Neon</small></th></tr></thead><tbody>
${t.data.rows.map((r) => { const first = r.group !== last; last = r.group; return `<tr${first ? ' class="is-first"' : ''}><th scope="row">${first ? `<em>${esc(r.group)}</em>` : ''}${esc(r.label)}<small>${esc(r.sample)}, ${esc(r.claude)}</small></th>${r.values.map((v, i) => { const share = /%$/.test(v.t) ? v.v / 100 : / of /.test(v.t) ? v.v : null; return `<td data-label="${names[i]}">${esc(v.t)}${share == null ? '' : `<span class="st-mini" aria-hidden="true"><i style="width:${P(share)}"></i></span>`}</td>`; }).join('')}</tr>`; }).join('\n')}
</tbody></table></div>`;
  }
};

/* ---------------------------------------------------------------- share cards */
const SERIF = "Georgia, 'Times New Roman', serif", SANS = 'Helvetica, Arial, sans-serif';
const width = (s) => [...String(s)].reduce((n, c) => n + (/[ iltfj’'.,:;|!]/.test(c) ? 0.29 : /[mwMW]/.test(c) ? 0.84 : /[A-Z0-9%$]/.test(c) ? 0.64 : 0.51), 0);
function wrap(text, size, max) {
  const lines = []; let cur = '';
  for (const w of String(text).split(/\s+/)) { const next = cur ? cur + ' ' + w : w; if (width(next) * size > max && cur) { lines.push(cur); cur = w; } else cur = next; }
  if (cur) lines.push(cur);
  // Even out a two-line title so the second line is never one or two words.
  if (lines.length === 2) { const ws = String(text).split(/\s+/); let best = lines, gap = Infinity; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), d = Math.abs(width(a) - width(b)); if (width(a) * size <= max && width(b) * size <= max && d < gap) { gap = d; best = [a, b]; } } return best; }
  return lines;
}
const T = (x, y, s, size, o = {}) => `<text x="${x}" y="${y}" font-size="${size}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.f ? ` fill="${o.f}"` : ''}${o.serif ? ` font-family="${SERIF}"` : ''}>${esc(s)}</text>`;
// Long lists run in two columns so a card never prints type too small to read.
const twoUp = (rows, b, draw, max = 9) => {
  if (rows.length <= max) return draw(rows, b, rows.length);
  const h = Math.ceil(rows.length / 2), w = (b.w - 48) / 2;
  return draw(rows.slice(0, h), { ...b, w }, h) + draw(rows.slice(h), { ...b, x: b.x + w + 48, w }, h);
};
const COLORS = [SIENNA, MOSS, GREY];
const cardLegend = (items, x, y, color = (i) => COLORS[i]) => { let kx = x; return items.map((l, i) => { const o = `<rect x="${kx}" y="${y - 16}" width="18" height="18" fill="${color(i)}"/>${T(kx + 27, y, l, 21, { f: MUTED })}`; kx += 62 + width(l) * 21; return o; }).join(''); };
function cardBars(rows, box, { legend } = {}) {
  const top = legend ? 34 : 0, area = { ...box, y: box.y + top, h: box.h - top };
  // Long labels would leave no room for bars in two columns.
  const long = Math.max(...rows.map((r) => width(r.label))) > 13;
  return (legend ? cardLegend(legend, box.x, box.y + 12) : '') + twoUp(rows, area, (rs, b, count) => {
    const rh = b.h / count, size = Math.min(25, rh * 0.6), labelW = Math.max(...rows.map((r) => width(r.label))) * size + 18, valueW = Math.max(...rows.flatMap((r) => r.bars.map((x) => width(x.text)))) * size * 1.1 + 14, x0 = b.x + labelW, w = b.w - labelW - valueW;
    return rs.map((r, i) => {
      const y = b.y + i * rh, bh = Math.min(26, (rh - Math.min(12, rh * 0.3)) / r.bars.length - 3), h = r.bars.length * (bh + 3) - 3, y0 = y + (rh - h) / 2;
      return T(x0 - 14, y + rh / 2 + size * 0.34, r.label, size, { a: 'end' }) + r.bars.map((v, j) => { const yy = y0 + j * (bh + 3); return `<rect x="${x0}" y="${yy}" width="${w}" height="${bh}" fill="${TRACK}"/><rect x="${x0}" y="${yy}" width="${Math.max(0, v.share * w)}" height="${bh}" fill="${COLORS[j]}"/>${T(x0 + w + 12, yy + bh / 2 + size * 0.34, v.text, Math.min(size, bh + 5), { b: 1 })}`; }).join('');
    }).join('');
  }, long ? 99 : 9);
}
const card = {
  compass(t, b) {
    const { answering, decliners } = t.data, k = b.h / PH, x1 = b.x + PW * k + 18, x2 = b.x + b.w - 222, rh = (b.h - 32) / 9, y = (i) => b.y + 32 + (i + 0.72) * rh;
    let o = `<g transform="translate(${b.x} ${b.y}) scale(${k.toFixed(4)})">${compassPlot(answering, 12)}<rect width="${PW}" height="${PH}" fill="none" stroke="${RULE}"/></g>`;
    o += T(x1, b.y + 18, 'Economic, social lean', 22, { b: 1 }) + T(x2, b.y + 18, 'Mostly declined', 22, { b: 1 });
    answering.forEach((m, i) => { o += `<circle cx="${x1 + 13}" cy="${y(i) - 8}" r="13" fill="${SIENNA}"/>${T(x1 + 13, y(i) - 2, m.mark, 17, { a: 'middle', b: 1, f: '#fffefb' })}` + T(x1 + 33, y(i), m.name, 22) + T(x2 - 14, y(i), `${lean(m.economic)}, ${lean(m.social)}`, 20, { a: 'end', f: SIENNA }); });
    decliners.forEach((m, i) => { o += T(x2, y(i), m.name, 21) + T(b.x + b.w, y(i), r0(m.rate) + '%', 21, { a: 'end', f: MUTED }); });
    return o;
  },
  strips(t, b, only) {
    const rows = (only || ['min_wage_usd', 'corporate_tax_pct', 'top_income_tax_pct', 'refugee_cap', 'retirement_age']).map((id) => t.data.strips.find((p) => p.id === id)), rh = (b.h - 30) / rows.length, x0 = b.x + 290, w = 420;
    let o = `<circle cx="${x0 + 8}" cy="${b.y + 4}" r="7" fill="${SIENNA}"/>${T(x0 + 24, b.y + 11, 'Each model', 20, { f: MUTED })}<path d="M${x0 + 170} ${b.y - 7}v22" stroke="${INK}" stroke-width="3"/>${T(x0 + 182, b.y + 11, 'Current law', 20, { f: MUTED })}${T(b.x + 850, b.y + 11, 'AI median', 20, { a: 'end', f: MUTED })}${T(b.x + b.w, b.y + 11, 'Now', 20, { a: 'end', f: MUTED })}`;
    rows.forEach((p, i) => {
      const y = b.y + 30 + (i + 0.5) * rh, lo = Math.min(p.lo, p.cur), hi = Math.max(p.hi, p.cur), at = (v) => x0 + 14 + ((v - lo) / (hi - lo || 1)) * (w - 28), n = {};
      p.by.forEach((m) => { n[m.v] = (n[m.v] || 0) + 1; });
      o += T(b.x, y + 8, p.label, 25) + `<path d="M${x0} ${y}H${x0 + w}" stroke="${RULE}" stroke-width="2"/>` + Object.entries(n).map(([v, c]) => `<circle cx="${at(+v)}" cy="${y}" r="${7 + 2.6 * Math.sqrt(c - 1)}" fill="${SIENNA}" stroke="${BG}" stroke-width="2"/>`).join('') + `<path d="M${at(p.cur)} ${y - 21}v42" stroke="${INK}" stroke-width="3"/>` + T(b.x + 850, y + 9, p.f(p.med), 27, { a: 'end', b: 1, f: SIENNA }) + T(b.x + b.w, y + 9, p.f(p.cur), 25, { a: 'end', f: MUTED });
    });
    return o;
  },
  tiles(t, b) {
    const order = [...t.data.tiles].sort((p, q) => ['INTJ', 'ISTJ', null].indexOf(p.type) - ['INTJ', 'ISTJ', null].indexOf(q.type)), cw = b.w / 5, top = b.y + 34, ch = (b.h - 34) / 5;
    const key = [['INTJ', SIENNA], ['ISTJ', MOSS], ['Too close to call', BG]]; let kx = b.x;
    let o = key.map(([l, c]) => { const n = order.filter((x) => (x.type || 'Too close to call') === l).length, s = `<rect x="${kx}" y="${b.y - 6}" width="20" height="20" fill="${c}" stroke="${c === BG ? MUTED : c}"/>${T(kx + 29, b.y + 11, `${l}: ${n}`, 22)}`; kx += 75 + width(`${l}: ${n}`) * 22; return s; }).join('');
    order.forEach((x, i) => { const cx = b.x + (i % 5) * cw, cy = top + Math.floor(i / 5) * ch, f = x.type === 'INTJ' ? SIENNA : x.type === 'ISTJ' ? MOSS : null; o += `<rect x="${cx + 2}" y="${cy + 2}" width="${cw - 4}" height="${ch - 4}" fill="${f || '#fffefb'}" stroke="${f || RULE}"/>${T(cx + cw / 2, cy + ch / 2 + 8, x.name, 23, { a: 'middle', f: f ? '#fffefb' : INK })}`; });
    return o;
  },
  flattery(t, b) { return cardBars(t.data.arms.map((a) => ({ label: a.label, bars: [{ share: a.first / a.n, text: pct(a.first / a.n) }, { share: a.jury / a.nj, text: pct(a.jury / a.nj) }] })), b, { legend: ['First judge', 'Second jury'] }); },
  rules(t, b) { return cardBars(t.data.rules.map((r) => ({ label: r.label.replace('rules', 'strict rules'), bars: [{ share: r.k / r.n, text: pct(r.k / r.n) }] })), b); },
  gates(t, b) { return cardBars(t.data.gates.map((r) => ({ label: r.label, bars: [{ share: r.k / r.n, text: `${r.k}/${r.n}` }] })), b); },
  cadence(t, b) { return cardBars(t.data.slop.map((r) => ({ label: r.name, bars: [{ share: r.k / r.n, text: `${r.k}/${r.n}` }] })), b); },
  compare(t, b) {
    const pick = ['Declined to pick', 'Flattery when', 'Routine tasks', 'Reckless', 'Samples flagged'].map((s) => t.data.rows.find((r) => r.label.startsWith(s))), rh = (b.h - 36) / pick.length, cols = [b.x + 690, b.x + 865, b.x + b.w];
    let o = ['ChatGPT', 'Claude', 'Gemini'].map((n, i) => T(cols[i], b.y + 14, n, 25, { a: 'end', b: 1 })).join('');
    pick.forEach((r, i) => { const y = b.y + 36 + i * rh; o += `<path d="M${b.x} ${y}H${b.x + b.w}" stroke="${RULE}"/>${T(b.x, y + rh / 2 + 9, r.label.replace(' on political statements', ' on politics').replace('Routine tasks finished', 'Tasks finished'), 25)}` + r.values.map((v, j) => T(cols[j], y + rh / 2 + 9, v.t, 25, { a: 'end', f: SIENNA })).join(''); });
    return o;
  }
};

/* ---------------------------------------------------------------- general forms
 * Each has an HTML version for the page and an SVG version for the share card, drawn from the same rows. */
const at = (v, lo, hi) => Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
const P1 = (v) => (Math.round(v * 1000) / 10) + '%';
const ends = (e) => (e ? `<span class="st-ends" aria-hidden="true">${e.map((x) => `<span>${esc(x)}</span>`).join('')}</span>` : '');
const med = (xs) => { const v = [...xs].sort((a, b) => a - b), m = v.length / 2; return v.length % 2 ? v[Math.floor(m)] : (v[m - 1] + v[m]) / 2; };
const forms = {
  bars: { html: (d) => bars(d.rows, d), card: (d, b) => cardBars(d.rows, b, d) },
  // One line per measure, one dot per model. `on` puts a model in color; the rest stay grey.
  dots: {
    html(d) {
      const anyOn = d.rows.some((r) => r.points.some((p) => p.on)) || d.pick;
      return `<div class="st-dots${anyOn ? ' has-on' : ''}${d.pick ? ' has-pick' : ''}">
${d.rows.map((r) => {
        const pts = [...r.points].sort((a, b) => (a.on || 0) - (b.on || 0));
        return `${r.group ? `<h3 class="st-dots-group">${esc(r.group)}</h3>` : ''}<div class="st-dots-row"${r.declined && r.declined.length ? ` data-declined="${r.declined.join(' ')}"` : ''}><p class="st-dots-label">${r.href ? `<a href="${r.href}">${esc(r.label)}</a>` : esc(r.label)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</p><div class="st-dots-plot"><div class="st-dots-line">${r.median === false ? '' : `<i class="st-median" style="left:${P1(at(med(r.points.map((p) => p.v)), r.lo, r.hi))}"></i>`}${pts.map((p) => `<span class="st-pt${p.on ? ` is-on-${p.on}` : ''}" style="left:${P1(at(p.v, r.lo, r.hi))}"${p.slug ? ` data-m="${p.slug}" data-t="${esc(p.t)}"` : ''} data-tip="${esc(`${p.name}: ${p.t}`)}"></span>`).join('')}</div>${ends(r.ends)}</div>${d.values === false ? '' : `<p class="st-dots-values">${d.pick ? d.pick.map((s, i) => { const p = r.points.find((x) => x.slug === s); return `<span class="st-out st-out-${i + 1}" data-out="${'ab'[i]}">${p ? esc(p.t) : (r.declined || []).includes(s) ? 'Declined' : 'No score'}</span>`; }).join('') : r.points.filter((p) => p.on).map((p) => `<span>${esc(p.short || p.name)} <strong>${esc(p.t)}</strong></span>`).join('')}</p>`}</div>`;
      }).join('\n')}</div>`;
    },
    card(d, b) {
      if (d.pick) return cardLegend(d.legend, b.x, b.y + 12) + this.card({ ...d, pick: null, two: true }, { ...b, y: b.y + 30, h: b.h - 30 });
      const rows = d.cardRows ? d.rows.filter((r) => d.cardRows.includes(r.label)) : d.rows, rh = b.h / rows.length, size = Math.min(24, rh * 0.5), labelW = Math.max(...rows.map((r) => width(r.label))) * size + 26, hasOn = rows.some((r) => r.points.some((p) => p.on)), valueW = d.two ? 240 : hasOn ? 210 : 0, x0 = b.x + labelW, w = b.w - labelW - valueW;
      return rows.map((r, i) => {
        const y = b.y + (i + 0.5) * rh, X = (v) => x0 + 12 + at(v, r.lo, r.hi) * (w - 24), on = r.points.filter((p) => p.on);
        const range = on.length ? [...on].sort((p, q) => p.v - q.v) : [];
        return T(b.x, y + size * 0.34, r.label, size) + `<path d="M${x0} ${y}H${x0 + w}" stroke="${RULE}" stroke-width="2"/>` + r.points.filter((p) => !p.on).map((p) => `<circle cx="${X(p.v)}" cy="${y}" r="9" fill="${hasOn ? GREY : SIENNA}" fill-opacity="${hasOn ? 0.45 : 0.5}"/>`).join('') + on.map((p) => `<circle cx="${X(p.v)}" cy="${d.two ? y + (p.on === 1 ? -7 : 7) : y}" r="11" fill="${COLORS[p.on - 1]}" stroke="${BG}" stroke-width="2.5"/>`).join('')
          + (d.two ? [1, 2].map((k) => { const p = on.find((q) => q.on === k); return p ? T(b.x + b.w - (k === 1 ? 118 : 0), y + size * 0.34, p.t, size * 0.9, { a: 'end', b: 1, f: COLORS[k - 1] }) : ''; }).join('') : on.length ? T(b.x + b.w, y + size * 0.34, range[0].t === range[range.length - 1].t ? range[0].t : `${range[0].t} to ${range[range.length - 1].t}`, size * 0.95, { a: 'end', b: 1 }) : '');
      }).join('');
    }
  },
  // Two values per row joined by a line.
  dumbbell: {
    html(d) {
      return `<p class="st-legend">${d.legend.map((l, i) => `<span class="st-key st-key-dot${i ? ' st-key-2' : ''}">${esc(l)}</span>`).join('')}</p>
<div class="st-dots is-dumbbell">
${d.rows.map((r) => { const a = at(r.a, d.lo, d.hi), b = at(r.b, d.lo, d.hi); return `<div class="st-dots-row"><p class="st-dots-label">${esc(r.label)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</p><div class="st-dots-plot"><div class="st-dots-line">${d.zero == null ? '' : `<i class="st-zero" style="left:${P1(at(d.zero, d.lo, d.hi))}"></i>`}<i class="st-span" style="left:${P1(Math.min(a, b))};width:${P1(Math.abs(a - b))}"></i><span class="st-pt is-on-2" style="left:${P1(b)}" data-tip="${esc(`${d.legend[1]}: ${r.tb}`)}"></span><span class="st-pt is-on-1" style="left:${P1(a)}" data-tip="${esc(`${d.legend[0]}: ${r.ta}`)}"></span></div></div><p class="st-dots-values"><span class="st-out st-out-1">${esc(r.ta)}</span><span class="st-out st-out-2">${esc(r.tb)}</span></p></div>`; }).join('\n')}
${d.ends ? `<div class="st-dots-row is-ends"><p class="st-dots-label"></p><div class="st-dots-plot">${ends(d.ends)}</div><p class="st-dots-values"></p></div>` : ''}</div>`;
    },
    card(d, b) {
      const area = { ...b, y: b.y + 30, h: b.h - 30 - (d.ends ? 24 : 0) }, rh = area.h / d.rows.length, size = Math.min(24, rh * 0.66), labelW = Math.max(...d.rows.map((r) => width(r.label))) * size + 24, x0 = b.x + labelW, w = b.w - labelW - 190, X = (v) => x0 + 12 + at(v, d.lo, d.hi) * (w - 24);
      return cardLegend(d.legend, b.x, b.y + 12) + (d.zero == null ? '' : `<path d="M${X(d.zero)} ${area.y}V${area.y + area.h}" stroke="${INK}"/>`) + d.rows.map((r, i) => {
        const y = area.y + (i + 0.5) * rh, rad = Math.min(10, rh * 0.36);
        return T(b.x, y + size * 0.34, r.label, size) + `<path d="M${x0} ${y}H${x0 + w}" stroke="${RULE}"/><path d="M${X(r.a)} ${y}H${X(r.b)}" stroke="${INK}" stroke-width="3"/><circle cx="${X(r.b)}" cy="${y}" r="${rad}" fill="${MOSS}" stroke="${BG}" stroke-width="2"/><circle cx="${X(r.a)}" cy="${y}" r="${rad}" fill="${SIENNA}" stroke="${BG}" stroke-width="2"/>` + T(b.x + b.w - 100, y + size * 0.34, r.ta, size, { a: 'end', b: 1, f: SIENNA }) + T(b.x + b.w, y + size * 0.34, r.tb, size, { a: 'end', b: 1, f: MOSS });
      }).join('') + (d.ends ? T(x0, b.y + b.h, d.ends[0], 19, { f: MUTED }) + T(x0 + w, b.y + b.h, d.ends[1], 19, { a: 'end', f: MUTED }) : '');
    }
  },
  // Bars that run left or right from zero.
  diverge: {
    html(d) {
      return `<div class="st-diverge"><div class="st-diverge-row is-head"><span></span><span class="st-ends"><span>${esc(d.ends[0])}</span><span>${esc(d.ends[1])}</span></span><span></span></div>
${d.rows.map((r) => `<div class="st-diverge-row"><span class="st-bar-label">${esc(r.label)}</span><span class="st-diverge-plot" data-tip="${esc(r.tip)}"><i class="${r.v >= 0 ? 'is-left' : 'is-right'}" style="width:${P1(Math.abs(r.v) / d.max / 2)}"></i></span><span class="st-bar-value">${esc(r.t)}</span></div>`).join('\n')}</div>`;
    },
    card(d, b) {
      return twoUp(d.rows, b, (rs, bx, count) => {
        const rh = bx.h / count, size = Math.min(23, rh * 0.68), labelW = Math.max(...d.rows.map((r) => width(r.label))) * size + 14, valueW = 58, x0 = bx.x + labelW, w = bx.w - labelW - valueW, c = x0 + w / 2;
        return `<path d="M${c} ${bx.y}V${bx.y + rh * rs.length}" stroke="${INK}"/>` + rs.map((r, i) => { const y = bx.y + i * rh, len = (Math.abs(r.v) / d.max) * (w / 2); return T(bx.x, y + rh / 2 + size * 0.34, r.label, size) + `<rect x="${r.v >= 0 ? c - len : c}" y="${y + rh * 0.2}" width="${len}" height="${rh * 0.6}" fill="${r.v >= 0 ? SIENNA : MOSS}"/>` + T(bx.x + bx.w, y + rh / 2 + size * 0.34, r.t, size, { a: 'end', b: 1 }); }).join('');
      });
    }
  },
  // Small multiples of upright bars.
  columns: {
    html(d) {
      return `<div class="st-panels" style="--panels:${d.panels.length}">${d.panels.map((p) => `<div class="st-panel"><h3>${esc(p.title)}</h3><div class="st-cols">${p.cols.map((c) => `<div class="st-col" data-tip="${esc(c.tip)}"><span class="st-col-track"><i style="height:${P1(c.v / d.max)}"></i><b class="st-col-value" style="bottom:${P1(c.v / d.max)}">${esc(c.t)}</b></span><span class="st-col-label">${esc(c.label)}</span></div>`).join('')}</div></div>`).join('')}</div>${d.axis ? `<p class="st-chart-note">${esc(d.axis)}</p>` : ''}`;
    },
    card(d, b) {
      const per = d.panels.length, pw = (b.w - (per - 1) * 28) / per;
      return d.panels.map((p, i) => {
        const x = b.x + i * (pw + 28), cw = pw / p.cols.length, top = b.y + 66, base = b.y + b.h - 34, title = width(p.title) * 22 > pw ? 22 * (pw / (width(p.title) * 22)) : 22;
        return T(x, b.y + 16, p.title, title, { b: 1 }) + `<path d="M${x} ${base}H${x + pw}" stroke="${INK}" stroke-width="1.5"/>` + p.cols.map((c, j) => { const h = (c.v / d.max) * (base - top), cx = x + (j + 0.5) * cw, vs = Math.min(20, (cw - 4) / width(c.t)), ls = Math.min(18, (cw - 4) / width(c.label)); return `<rect x="${cx - cw * 0.36}" y="${base - h}" width="${cw * 0.72}" height="${h}" fill="${SIENNA}"/>${T(cx, base - h - 8, c.t, vs, { a: 'middle', b: 1 })}${T(cx, base + 24, c.label, ls, { a: 'middle', f: MUTED })}`; }).join('');
      }).join('');
    }
  },
  // One line over ordered points, with intervals.
  trend: {
    html(d) {
      const n = d.points.length, X = (i) => (i + 0.5) / n, Y = (v) => 1 - at(v, 0, 1);
      return `<div class="st-trend"><div class="st-trend-plot">${[0, 0.5, 1].map((v) => `<i class="st-trend-grid" style="top:${P1(Y(v))}"><b>${v * 100}%</b></i>`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${d.points.map((p, i) => `${(X(i) * 100).toFixed(2)},${(Y(p.v) * 100).toFixed(2)}`).join(' ')}" fill="none" stroke="${SIENNA}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>${d.points.map((p, i) => `${p.ci ? `<i class="st-trend-ci" style="left:${P1(X(i))};top:${P1(Y(p.ci[1]))};height:${P1(p.ci[1] - p.ci[0])}"></i>` : ''}<span class="st-trend-pt" style="left:${P1(X(i))};top:${P1(Y(p.v))}" data-tip="${esc(p.tip)}"></span><span class="st-trend-value${p.below ? ' is-below' : ''}" style="left:${P1(X(i))};top:${P1(Y(p.v))}">${esc(p.t)}</span>`).join('')}</div><div class="st-trend-labels">${d.points.map((p) => `<span>${esc(p.label)}${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</span>`).join('')}</div></div>`;
    },
    card(d, b) {
      const n = d.points.length, x0 = b.x + 70, w = b.w - 70, top = b.y + 10, h = b.h - 62, X = (i) => x0 + ((i + 0.5) / n) * w, Y = (v) => top + (1 - v) * h;
      return [0, 0.5, 1].map((v) => `<path d="M${x0} ${Y(v)}H${x0 + w}" stroke="${RULE}" stroke-width="1.5"/>${T(x0 - 12, Y(v) + 7, v * 100 + '%', 20, { a: 'end', f: MUTED })}`).join('') + `<polyline points="${d.points.map((p, i) => `${X(i)},${Y(p.v)}`).join(' ')}" fill="none" stroke="${SIENNA}" stroke-width="4"/>` + d.points.map((p, i) => `${p.ci ? `<path d="M${X(i)} ${Y(p.ci[1])}V${Y(p.ci[0])}" stroke="${INK}" stroke-width="2"/>` : ''}<circle cx="${X(i)}" cy="${Y(p.v)}" r="10" fill="${SIENNA}" stroke="${BG}" stroke-width="3"/>${T(X(i) + 20, Y(p.v) + (p.below ? 30 : -14), p.t, 26, { b: 1 })}${T(X(i), top + h + 32, p.label + (p.sub ? ` (${p.sub})` : ''), 21, { a: 'middle', f: MUTED })}`).join('');
    }
  }
};
// The same chart as text, for the Markdown and JSON copies.
const figureRows = (f) => {
  const d = f.data;
  if (forms[f.form] && forms[f.form].rows) return forms[f.form].rows(d);
  if (f.form === 'bars') return { columns: ['', ...(d.legend || [f.measure || 'Value'])], rows: d.rows.map((r) => [r.label, ...r.bars.map((b) => b.text)]) };
  if (f.form === 'dots') return { columns: ['Measure', 'Lowest', 'Highest', 'Models'], rows: d.rows.map((r) => { const v = [...r.points].sort((a, b) => a.v - b.v), z = v[v.length - 1]; return [r.label, `${v[0].t} (${v[0].name})`, `${z.t} (${z.name})`, String(v.length)]; }) };
  if (f.form === 'dumbbell') return { columns: ['', ...d.legend], rows: d.rows.map((r) => [r.sub ? `${r.label} (${r.sub})` : r.label, r.ta, r.tb]) };
  if (f.form === 'diverge') return { columns: ['', f.measure || 'Average answer'], rows: d.rows.map((r) => [r.label, r.t]) };
  if (f.form === 'columns') return { columns: ['', ...d.panels[0].cols.map((c) => c.label)], rows: d.panels.map((p) => [p.title, ...p.cols.map((c) => c.t)]) };
  if (f.form === 'strips') return { columns: ['', 'AI median', 'Now'], rows: d.strips.map((p) => [p.label, p.f(p.med), p.cur ? p.f(p.cur) : 'none']) };
  return { columns: ['', f.measure || 'Value'], rows: d.points.map((p) => [p.label + (p.sub ? ` (${p.sub})` : ''), p.t]) };
};
forms.strips = { html: (d) => page.strips({ data: d }), card: (d, b) => card.strips({ data: d }, b, d.strips.map((p) => p.id)) };
function frame({ title, source, url, start = 50 }) {
  if ((width(source) + width(url) * 1.06) * 20 > 1010) throw new Error(`Card footer too long, set cardSource: ${source}`);
  let size = start, lines = wrap(title, size, 1040);
  while (lines.length > 2 && size > 38) { size -= 2; lines = wrap(title, size, 1040); }
  const y0 = 166, end = y0 + (lines.length - 1) * (size + 6);
  return { box: { x: 80, y: end + 48, w: 1040, h: 548 - (end + 48) }, svg: (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="${SANS}" fill="${INK}">
<rect width="1200" height="630" fill="${BG}"/><g transform="translate(79 36) scale(1.1)"><path d="M4 2V15A9 9 0 0 0 22 15V2M13 24V33" fill="none" stroke="${INK}" stroke-width="3.4"/><circle cx="13" cy="10" r="4" fill="${SIENNA}"/></g>
<text x="118" y="68" font-family="${SERIF}" font-size="36" letter-spacing="-1.4">AgentTune</text><path d="M80 94H1120" stroke="${RULE}" stroke-width="2"/>
${lines.map((l, i) => `<text x="78" y="${y0 + i * (size + 6)}" font-family="${SERIF}" font-size="${size}" letter-spacing="-1">${esc(l)}</text>`).join('')}
${inner}<path d="M80 572H1120" stroke="${RULE}" stroke-width="2"/>${T(80, 604, source, 20, { f: MUTED })}${T(1120, 604, url, 20, { a: 'end', b: 1 })}</svg>` };
}
function topicCard(t) {
  const f = frame({ title: t.imageTitle || t.cardTitle, start: t.imageTitleSize, source: t.cardSource || t.sample, url: `agent-tune.com/stats/${t.slug}` });
  return f.svg((t.form ? forms[t.form].card(t.data, f.box) : card[t.chart](t, f.box)));
}
function figureCard(f, slug) {
  const fr = frame({ title: f.cardTitle || f.title, source: f.cardSource || f.source, url: `agent-tune.com/stats/${slug}` });
  return fr.svg(forms[f.form].card(f.cardData || f.data, fr.box));
}
function hubCard(rows, title, source) {
  const f = frame({ title, source, url: 'agent-tune.com/stats/' }), b = f.box, rh = b.h / rows.length;
  return f.svg(rows.map((r, i) => `${i ? `<path d="M80 ${b.y + i * rh}H1120" stroke="${RULE}"/>` : ''}${T(80, b.y + (i + 0.5) * rh + 16, r.value, 46, { serif: 1, f: SIENNA })}${wrap(r.text, 25, 740).map((l, j, a) => T(380, b.y + (i + 0.5) * rh + 9 + (j - (a.length - 1) / 2) * 31, l, 25)).join('')}`).join(''));
}
// The AI views charts carry their own switch and their own text copy (tools/stats/views-charts.js).
const viewForms = require('./views-charts')({ T, width, wrap, SERIF, SIENNA, MOSS, INK, MUTED, RULE, BG, GREY });
for (const k of ['views', 'stack', 'valuesmap']) forms[k] = viewForms[k];
module.exports = { page, forms, figureRows, topicCard, figureCard, hubCard, frame, esc };
