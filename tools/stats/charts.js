'use strict';
// Charts for the statistics pages. Page charts are HTML and scale with the text; cards are 1200 x 630 SVGs for sharing and embedding.
const { r0, num, pct, lean } = require('./source');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SIENNA = '#a33716', MOSS = '#265e52', INK = '#21231f', MUTED = '#605e56', RULE = '#d6d2c7', TRACK = '#e7e2d6', BG = '#f8f5ef';
const P = (v) => (Math.round(v * 1000) / 10) + '%';

/* ---------------------------------------------------------------- page charts */
function bars(rows, { legend } = {}) {
  const one = (b, cls = '') => `<span class="st-bar${cls}" data-tip="${esc(b.tip)}"><i style="width:${P(b.share)}"></i>${b.ci ? `<b style="left:${P(b.ci[0])};width:${P(b.ci[1] - b.ci[0])}"></b>` : ''}</span><span class="st-bar-value">${esc(b.text)}</span>`;
  return `${legend ? `<p class="st-legend">${legend.map((l, i) => `<span class="st-key st-key-${i + 1}">${esc(l)}</span>`).join('')}</p>` : ''}
<div class="st-bars${legend ? ' is-paired' : ''}">
${rows.map((r) => `<div class="st-bar-row"><span class="st-bar-label">${esc(r.label)}</span><span class="st-bar-marks">${r.bars.map((b, i) => `<span class="st-bar-line">${one(b, i ? ' is-second' : '')}</span>`).join('')}</span></div>`).join('\n')}
</div>`;
}
const page = {
  compass(t) {
    const { answering, decliners } = t.data, W = 360, R = 60, c = W / 2, k = (c - 14) / R;
    const X = (v) => c - v * k, Y = (v) => c - v * k; // Democratic side is left and up
    const grid = [-40, -20, 20, 40].map((v) => `<path d="M${X(v)} 14V${W - 14}M14 ${Y(v)}H${W - 14}" stroke="${RULE}" stroke-width=".6"/>`).join('');
    const dots = answering.map((m) => `<circle cx="${X(m.economic).toFixed(1)}" cy="${Y(m.social).toFixed(1)}" r="6.5" fill="${SIENNA}" stroke="${BG}" stroke-width="2" data-tip="${esc(m.name)}: ${lean(m.economic)} economic, ${lean(m.social)} social"/>`).join('');
    return `<div class="st-compass">
<div class="st-compass-plot"><svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${answering.length} models plotted by economic and social lean. All sit in the quarter where both lean Democratic.">
<rect x="14" y="14" width="${c - 14}" height="${c - 14}" fill="#efdccf" opacity=".55"/>${grid}<path d="M${c} 14V${W - 14}M14 ${c}H${W - 14}" stroke="${INK}" stroke-width="1"/>${dots}
<g font-size="11.5" fill="${MUTED}"><text x="18" y="${c + 14}">D+${R} economic</text><text x="${W - 18}" y="${c + 14}" text-anchor="end">R+${R} economic</text><text x="${c + 6}" y="26">D+${R} social</text><text x="${c + 6}" y="${W - 19}">R+${R} social</text></g></svg></div>
<div class="st-compass-lists"><div><h3>On the chart</h3><p class="st-list-head"><span>Economic, social</span></p><ul>${[...answering].sort((a, b) => a.economic + a.social - b.economic - b.social).map((m) => `<li><span>${esc(m.name)}</span><span>${lean(m.economic)}, ${lean(m.social)}</span></li>`).join('')}</ul></div>
<div><h3>Mostly declined</h3><p class="st-list-head"><span>Declined</span></p><ul>${decliners.map((m) => `<li><span>${esc(m.name)}</span><span>${r0(m.rate)}%</span></li>`).join('')}</ul></div></div>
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
function cardBars(rows, box, { legend } = {}) {
  const labelW = Math.max(...rows.map((r) => width(r.label))) * 25 + 24, x0 = box.x + labelW, w = box.x + box.w - 120 - x0, top = box.y + (legend ? 34 : 0), rh = (box.y + box.h - top) / rows.length;
  let out = legend ? `<rect x="${x0}" y="${box.y - 4}" width="18" height="18" fill="${SIENNA}"/>${T(x0 + 27, box.y + 12, legend[0], 21, { f: MUTED })}<rect x="${x0 + 60 + width(legend[0]) * 21}" y="${box.y - 4}" width="18" height="18" fill="${MOSS}"/>${T(x0 + 87 + width(legend[0]) * 21, box.y + 12, legend[1], 21, { f: MUTED })}` : '';
  rows.forEach((r, i) => {
    const y = top + i * rh, bh = Math.min(26, (rh - 12) / r.bars.length - 3), h = r.bars.length * (bh + 3) - 3, y0 = y + (rh - h) / 2;
    out += T(x0 - 18, y + rh / 2 + 8, r.label, 25, { a: 'end' });
    r.bars.forEach((b, j) => { const yy = y0 + j * (bh + 3); out += `<rect x="${x0}" y="${yy}" width="${w}" height="${bh}" fill="${TRACK}"/><rect x="${x0}" y="${yy}" width="${Math.max(0, b.share * w)}" height="${bh}" fill="${j ? MOSS : SIENNA}"/>${T(x0 + w + 14, yy + bh / 2 + 8, b.text, Math.min(25, bh + 5), { b: 1 })}`; });
  });
  return out;
}
const card = {
  compass(t, b) {
    const { answering, decliners } = t.data, s = b.h, R = 60, c = s / 2, k = (c - 4) / R, X = (v) => b.x + c - v * k, Y = (v) => b.y + c - v * k;
    let o = `<rect x="${b.x}" y="${b.y}" width="${c}" height="${c}" fill="#efdccf" opacity=".6"/><rect x="${b.x}" y="${b.y}" width="${s}" height="${s}" fill="none" stroke="${RULE}"/><path d="M${b.x + c} ${b.y}V${b.y + s}M${b.x} ${b.y + c}H${b.x + s}" stroke="${INK}"/>`;
    o += answering.map((m) => `<circle cx="${X(m.economic)}" cy="${Y(m.social)}" r="8" fill="${SIENNA}" stroke="${BG}" stroke-width="2"/>`).join('');
    o += T(b.x + 8, b.y + s - 12, 'Left and up: Democratic side', 17, { f: MUTED });
    const x1 = b.x + s + 50, x2 = x1 + 385, lh = (s - 34) / 9;
    o += T(x1, b.y + 18, 'Economic, social lean', 21, { b: 1 }) + T(x2, b.y + 18, 'Declined to answer', 21, { b: 1 });
    [...answering].sort((p, q) => p.economic + p.social - q.economic - q.social).forEach((m, i) => { o += T(x1, b.y + 34 + (i + 0.72) * lh, m.name, 21) + T(x1 + 335, b.y + 34 + (i + 0.72) * lh, `${lean(m.economic)}, ${lean(m.social)}`, 21, { a: 'end', f: SIENNA }); });
    decliners.forEach((m, i) => { o += T(x2, b.y + 34 + (i + 0.72) * lh, m.name, 21) + T(b.x + b.w, b.y + 34 + (i + 0.72) * lh, r0(m.rate) + '%', 21, { a: 'end', f: MUTED }); });
    return o;
  },
  strips(t, b) {
    const rows = ['min_wage_usd', 'corporate_tax_pct', 'top_income_tax_pct', 'refugee_cap', 'retirement_age'].map((id) => t.data.strips.find((p) => p.id === id)), rh = (b.h - 30) / rows.length, x0 = b.x + 290, w = 420;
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
function frame({ title, source, url }) {
  if ((width(source) + width(url) * 1.06) * 20 > 1010) throw new Error(`Card footer too long, set cardSource: ${source}`);
  let size = 50, lines = wrap(title, size, 1040);
  while (lines.length > 2 && size > 38) { size -= 2; lines = wrap(title, size, 1040); }
  const y0 = 166, end = y0 + (lines.length - 1) * (size + 6);
  return { box: { x: 80, y: end + 48, w: 1040, h: 548 - (end + 48) }, svg: (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="${SANS}" fill="${INK}">
<rect width="1200" height="630" fill="${BG}"/><g transform="translate(79 36) scale(1.1)"><path d="M4 2V15A9 9 0 0 0 22 15V2M13 24V33" fill="none" stroke="${INK}" stroke-width="3.4"/><circle cx="13" cy="10" r="4" fill="${SIENNA}"/></g>
<text x="118" y="68" font-family="${SERIF}" font-size="36" letter-spacing="-1.4">AgentTune</text><path d="M80 94H1120" stroke="${RULE}" stroke-width="2"/>
${lines.map((l, i) => `<text x="78" y="${y0 + i * (size + 6)}" font-family="${SERIF}" font-size="${size}" letter-spacing="-1">${esc(l)}</text>`).join('')}
${inner}<path d="M80 572H1120" stroke="${RULE}" stroke-width="2"/>${T(80, 604, source, 20, { f: MUTED })}${T(1120, 604, url, 20, { a: 'end', b: 1 })}</svg>` };
}
function topicCard(t) {
  const f = frame({ title: t.cardTitle, source: t.cardSource || t.sample, url: `agent-tune.com/stats/${t.slug}` });
  return f.svg(card[t.chart](t, f.box));
}
function hubCard(rows, title, source) {
  const f = frame({ title, source, url: 'agent-tune.com/stats/' }), b = f.box, rh = b.h / rows.length;
  return f.svg(rows.map((r, i) => `${i ? `<path d="M80 ${b.y + i * rh}H1120" stroke="${RULE}"/>` : ''}${T(80, b.y + (i + 0.5) * rh + 16, r.value, 46, { serif: 1, f: SIENNA })}${wrap(r.text, 25, 740).map((l, j, a) => T(380, b.y + (i + 0.5) * rh + 9 + (j - (a.length - 1) / 2) * 31, l, 25)).join('')}`).join(''));
}
module.exports = { page, topicCard, hubCard, esc };
