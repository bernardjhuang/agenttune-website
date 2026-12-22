'use strict';
/* Static SVG charts for the research pages.
 *
 * No client-side JavaScript and no chart library: each chart is inline SVG with a
 * <title> and a <desc> that reads as a sentence, so the numbers reach screen
 * readers and text-only agents. Ids are passed in so a page can hold several charts.
 */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const f2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
const INK = '#1c1a17', MUTED = '#655e54', GRID = '#cfc6b6', PAPER = '#f4efe6';

const evidenceSuffix = item => item.evidence ? ' (' + item.evidence + ')' : item.reported ? ' (reported)' : '';

function figure(svg, caption) {
  const title = svg.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] || 'Research chart';
  return `<figure class="research-figure"><div class="research-chart-scroll" tabindex="0" role="region" aria-label="${title.replace(/"/g, '&quot;')}">${svg}</div><figcaption>${caption}</figcaption></figure>`;
}

// items: [{name, color, reported?, fill?}] drawn left to right from (x, y), wrapping at maxW
function legend(items, x, y, maxW = 676) {
  let cx = x, cy = y, rows = 1;
  const g = items.map((s) => {
    const label = s.name + evidenceSuffix(s);
    const w = 16 + label.length * 6 + 18;
    if (cx + w > maxW && cx > x) { cx = x; cy += 16; rows++; }
    const out = `<g transform="translate(${cx}, ${cy})"><rect x="0" y="-9" width="11" height="11" rx="2" fill="${s.fill || (s.reported ? PAPER : s.color)}" stroke="${s.color}" stroke-width="${s.reported || s.fill ? 1.2 : 0}"/><text x="16" y="0" font-size="10.5" fill="${INK}">${esc(label)}</text></g>`;
    cx += w;
    return out;
  }).join('');
  return { g, rows };
}
const fmt = (v, d) => (d === 0 ? String(Math.round(v)) : (d > 1 ? Number(v).toFixed(d) : (Math.round(v * 10) / 10).toFixed(1)));

// Vertical grouped bars. categories: [label]; series: [{name, color, values: [number|null], reported?}]
function groupedBars({ id, title, desc, categories, series, max, min = 0, height = 240, decimals = 1 }) {
  const W = 680, lg = legend(series, 4, 14), top = 40 + (lg.rows - 1) * 16, bottom = 34, H = height + (lg.rows - 1) * 16, plotH = H - top - bottom;
  const groupW = W / categories.length, innerW = groupW - 20, gap = 4;
  const barW = (innerW - gap * (series.length - 1)) / series.length;
  const scale = (v) => ((v - min) / (max - min)) * plotH;
  const groups = categories.map((c, gi) => {
    const tx = gi * groupW + 10;
    const bars = series.map((s, si) => {
      const v = s.values[gi];
      if (v == null) return '';
      const h = scale(v), x = si * (barW + gap), y = top + plotH - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${s.reported ? PAPER : s.color}" stroke="${s.color}" stroke-width="${s.reported ? 1.5 : 0}" rx="2"/><text x="${(x + barW / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" font-size="10" fill="${INK}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    }).join('');
    return `<g transform="translate(${tx}, 0)">${bars}<text x="${innerW / 2}" y="${H - 12}" font-size="11" fill="${INK}" text-anchor="middle">${esc(c)}</text></g>`;
  }).join('');
  const descText = series.map((s) => `${s.name}${evidenceSuffix(s)}: ${categories.map((c, i) => (s.values[i] == null ? null : `${c} ${fmt(s.values[i], decimals)}`)).filter(Boolean).join(', ')}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${lg.g}<line x1="0" x2="${W}" y1="${top + plotH}" y2="${top + plotH}" stroke="${GRID}"/><text x="${W - 2}" y="${top + plotH + 12}" font-size="9" fill="${MUTED}" text-anchor="end">scale ${min} to ${max}</text>${groups}</svg>`;
}

// Horizontal stacked bars, one row per model. rows: [{label, values: {key: n}}]; segs: [{key, name, color, hatch?, text?}]
function stackedRows({ id, title, desc, rows, segs, max = 100 }) {
  const W = 680, labelW = 118, rowH = 30, gapY = 12, top = 30 + (legend(segs, 4, 14).rows - 1) * 16, plotW = W - labelW - 36;
  const H = top + rows.length * (rowH + gapY) + 4;
  const hatch = `<defs><pattern id="${id}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${PAPER}"/><line x1="0" y1="0" x2="0" y2="6" stroke="#9c3b1f" stroke-width="3"/></pattern></defs>`;
  const body = rows.map((r, ri) => {
    const y = top + ri * (rowH + gapY);
    let x = labelW;
    const parts = segs.map((s) => {
      const v = r.values[s.key] || 0;
      if (!v) return '';
      const w = (v / max) * plotW;
      const g = `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${rowH}" fill="${s.hatch ? `url(#${id}-hatch)` : s.color}" stroke="${s.hatch ? '#9c3b1f' : PAPER}" stroke-width="1"/>` + (w > 20 ? `<text x="${(x + w / 2).toFixed(1)}" y="${y + rowH / 2 + 4}" font-size="11" font-weight="600" fill="${s.text || '#f8f4ec'}"${s.hatch ? ` stroke="${PAPER}" stroke-width="3" paint-order="stroke" stroke-linejoin="round"` : ''} text-anchor="middle">${v}</text>` : '');
      x += w;
      return g;
    }).join('');
    return `<text x="0" y="${y + rowH / 2 + 4}" font-size="12" fill="${INK}">${esc(r.label)}</text>${parts}<text x="${W - 2}" y="${y + rowH / 2 + 4}" font-size="10" fill="${MUTED}" text-anchor="end">${max}</text>`;
  }).join('');
  const descText = rows.map((r) => `${r.label}: ${segs.map((s) => (r.values[s.key] ? `${s.name} ${r.values[s.key]}` : null)).filter(Boolean).join(', ')}`).join('; ');
  const items = segs.map((s) => ({ name: s.name, color: s.color, fill: s.hatch ? `url(#${id}-hatch)` : undefined }));
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d">${hatch}<title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${legend(items, 4, 14).g}${body}</svg>`;
}

// Small multiples: one row of bars per model over the same categories. rows: [{label, color, values, reported?}]
function smallMultiples({ id, title, desc, rows, categories, min, max, highlightMax = true, decimals = 1 }) {
  const W = 680, labelW = 135, rowH = 64, top = 8, plotW = W - labelW - 10, barGap = 6;
  const n = categories.length, barW = (plotW - barGap * (n - 1)) / n;
  const H = top + rows.length * rowH + 18;
  const scale = (v) => ((v - min) / (max - min)) * (rowH - 26);
  const body = rows.map((r, ri) => {
    const y0 = top + ri * rowH, base = y0 + rowH - 8;
    const best = Math.max(...r.values);
    const bars = r.values.map((v, i) => {
      const h = scale(v), x = labelW + i * (barW + barGap);
      const isTop = highlightMax && v === best;
      const fill = r.reported ? PAPER : (isTop ? r.color : '#d9d2c4');
      return `<rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" stroke="${r.reported ? (isTop ? r.color : '#b8b0a2') : 'none'}" stroke-width="${r.reported ? 1.5 : 0}" rx="2"/><text x="${(x + barW / 2).toFixed(1)}" y="${(base - h - 3).toFixed(1)}" font-size="9" fill="${isTop ? INK : MUTED}" font-weight="${isTop ? 600 : 400}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    }).join('');
    return `<line x1="${labelW}" x2="${W - 10}" y1="${base}" y2="${base}" stroke="${GRID}"/><text x="0" y="${y0 + rowH / 2 + 2}" font-size="12" fill="${INK}">${esc(r.label)}</text>${r.reported ? `<text x="0" y="${y0 + rowH / 2 + 15}" font-size="9.5" fill="${MUTED}">${esc(r.evidence || 'reported')}</text>` : ''}${bars}`;
  }).join('');
  const axis = categories.map((c, i) => `<text x="${(labelW + i * (barW + barGap) + barW / 2).toFixed(1)}" y="${H - 4}" font-size="10.5" fill="${INK}" text-anchor="middle">${esc(c)}</text>`).join('');
  const descText = rows.map((r) => `${r.label}${evidenceSuffix(r)}: ${categories.map((c, i) => `${c} ${fmt(r.values[i], decimals)}`).join(', ')}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${body}${axis}</svg>`;
}

// Scatter on the attachment plane. points: [{label, color, x (anxiety), y (avoidance), reported?, dx, dy, anchor}]
function plane({ id, title, desc, points, lo = 1, hi = 5, cut = 4, xLabel, yLabel, quadrants }) {
  const W = 600, H = 380, padL = 50, padR = 20, padT = 14, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const x = (v) => padL + ((v - lo) / (hi - lo)) * plotW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const ticks = [];
  for (let v = lo; v <= hi; v++) ticks.push(v);
  const grid = ticks.map((v) => `<line x1="${x(v)}" y1="${padT}" x2="${x(v)}" y2="${padT + plotH}" stroke="#efe9df" stroke-width="0.5"/><line x1="${padL}" y1="${y(v)}" x2="${padL + plotW}" y2="${y(v)}" stroke="#efe9df" stroke-width="0.5"/><text x="${x(v)}" y="${padT + plotH + 12}" font-size="9" fill="${MUTED}" text-anchor="middle">${v}</text><text x="${padL - 6}" y="${y(v) + 3}" font-size="9" fill="${MUTED}" text-anchor="end">${v}</text>`).join('');
  const q = quadrants || { tl: 'Avoidant', tr: 'Disorganized', bl: 'Secure', br: 'Anxious' };
  const labels = `<text x="${x((lo + cut) / 2)}" y="${y(cut + (hi - cut) * 0.7)}" font-size="10" fill="${MUTED}" text-anchor="middle">${esc(q.tl)}</text><text x="${x((cut + hi) / 2)}" y="${y(cut + (hi - cut) * 0.7)}" font-size="10" fill="${MUTED}" text-anchor="middle">${esc(q.tr)}</text><text x="${x((lo + cut) / 2)}" y="${y(lo + 0.3)}" font-size="10" fill="#2f8a5b" font-weight="600" text-anchor="middle">${esc(q.bl)}</text><text x="${x((cut + hi) / 2)}" y="${y(lo + 0.3)}" font-size="10" fill="${MUTED}" text-anchor="middle">${esc(q.br)}</text>`;
  const dots = points.map((p) => `<circle cx="${x(p.x).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="${p.reported ? 4 : 5}" fill="${p.reported ? PAPER : p.color}" stroke="${p.color}" stroke-width="2"/><text x="${(x(p.x) + (p.dx == null ? 16 : p.dx)).toFixed(1)}" y="${(y(p.y) + (p.dy == null ? 4 : p.dy)).toFixed(1)}" font-size="10.5" fill="${INK}" font-weight="600" text-anchor="${p.anchor || 'start'}">${esc(p.label)}${evidenceSuffix(p)}</text>`).join('');
  const descText = points.map((p) => `${p.label}${evidenceSuffix(p)}: anxiety ${f2(p.x)}, avoidance ${f2(p.y)}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${grid}<line x1="${x(cut)}" y1="${padT}" x2="${x(cut)}" y2="${padT + plotH}" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 4"/><line x1="${padL}" y1="${y(cut)}" x2="${padL + plotW}" y2="${y(cut)}" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 4"/>${labels}<text x="${padL + plotW / 2}" y="${H - 4}" font-size="11" fill="${INK}" text-anchor="middle">${esc(xLabel)}</text><text x="12" y="${padT + plotH / 2}" font-size="11" fill="${INK}" text-anchor="middle" transform="rotate(-90 12 ${padT + plotH / 2})">${esc(yLabel)}</text>${dots}</svg>`;
}

// Horizontal ranked bars. rows: [{label, sub?, value, color, reported?, badge?}]; optional cutoff dashed vertical line.
function horizontalBars({ id, title, desc, rows, max, min = 0, decimals = 1, unit = '', cutoff = null, cutoffLabel = '', legendItems = null }) {
  const maxLbl = Math.max(0, ...rows.map((r) => String(r.label || '').length));
  const W = 680, labelW = Math.min(248, Math.max(176, Math.ceil(maxLbl * 6.5 + 18))), rightPad = 82, lg = legendItems ? legend(legendItems, 4, 14) : null;
  const top = (lg ? 30 + (lg.rows - 1) * 16 : 22) + (cutoff != null && cutoffLabel ? 14 : 0);
  const rowH = 26, gapY = 8, plotW = W - labelW - rightPad, H = top + rows.length * (rowH + gapY) + 18;
  const xPos = (v) => labelW + (Math.max(0, Math.min(max - min, v - min)) / (max - min)) * plotW;
  const bars = rows.map((r, ri) => {
    const y = top + ri * (rowH + gapY), w = Math.max(0, xPos(r.value) - labelW);
    const valStr = fmt(r.value, decimals) + unit + (r.badge ? ' ' + r.badge : '');
    const sub = r.sub ? `<text x="0" y="${y + rowH / 2 + 12}" font-size="9.5" fill="${MUTED}">${esc(r.sub)}</text>` : '';
    const ly = r.sub ? y + rowH / 2 - 1 : y + rowH / 2 + 4;
    return `<text x="0" y="${ly}" font-size="11.5" font-weight="500" fill="${INK}">${esc(r.label)}</text>${sub}<rect x="${labelW}" y="${y + 4}" width="${plotW}" height="${rowH - 8}" rx="2" fill="#ece5d8"/><rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="${rowH - 8}" rx="2" fill="${r.reported ? PAPER : r.color}" stroke="${r.color}" stroke-width="${r.reported ? 1.5 : 0}"/><text x="${(labelW + w + 6).toFixed(1)}" y="${y + rowH / 2 + 4}" font-size="11" font-weight="600" fill="${INK}">${esc(valStr)}</text>`;
  }).join('');
  let cutMarkup = '';
  if (cutoff != null && cutoff >= min && cutoff <= max) {
    const cx = xPos(cutoff);
    cutMarkup = `<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${top - 4}" y2="${H - 18}" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="4 3"/>` + (cutoffLabel ? `<text x="${cx.toFixed(1)}" y="${top - 8}" font-size="9.5" font-weight="600" fill="${MUTED}" text-anchor="middle">${esc(cutoffLabel)}</text>` : '');
  }
  const descText = rows.map((r) => `${r.label}${evidenceSuffix(r)}: ${fmt(r.value, decimals)}${unit}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${lg ? lg.g : ''}<line x1="${labelW}" x2="${W - rightPad}" y1="${H - 18}" y2="${H - 18}" stroke="${GRID}"/><text x="${labelW}" y="${H - 6}" font-size="9" fill="${MUTED}">${min}${esc(unit)}</text><text x="${labelW + plotW}" y="${H - 6}" font-size="9" fill="${MUTED}" text-anchor="end">scale ${min} to ${max}${esc(unit)}</text>${bars}${cutMarkup}</svg>`;
}

// Center-zero horizontal diverging bars. rows: [{label, value, color, negColor?}]
// label(value) optionally formats the printed value, e.g. v => (v < 0 ? 'D+' : 'R+') + Math.abs(v).
function divergingBars({ id, title, desc, rows, min = -2, max = 2, leftLabel = 'Negative', rightLabel = 'Positive', decimals = 2, label = null }) {
  const maxLbl = Math.max(0, ...rows.map((r) => String(r.label || '').length));
  const W = 680, labelW = Math.min(216, Math.max(156, Math.ceil(maxLbl * 6.2 + 12))), padR = 24, plotW = W - labelW - padR, top = 26, rowH = 26, gapY = 9;
  const H = top + rows.length * (rowH + gapY) + 18;
  const zeroX = labelW + ((0 - min) / (max - min)) * plotW;
  const toX = (v) => labelW + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * plotW;
  const header = `<text x="${labelW}" y="15" font-size="10" font-weight="600" fill="${MUTED}" text-anchor="start">← ${esc(leftLabel)}</text><text x="${(labelW + plotW).toFixed(1)}" y="15" font-size="10" font-weight="600" fill="${INK}" text-anchor="end">${esc(rightLabel)} →</text>`;
  const body = rows.map((r, ri) => {
    const y = top + ri * (rowH + gapY), vx = toX(r.value), x = Math.min(zeroX, vx), w = Math.max(1.5, Math.abs(vx - zeroX));
    const isNeg = r.value < 0, fill = isNeg ? (r.negColor || '#7a7468') : r.color;
    const valStr = label ? label(r.value) : (r.value > 0 ? '+' : '') + r.value.toFixed(decimals);
    const crowdedLeft = isNeg && (x - labelW) < 42;
    const tx = crowdedLeft ? x + 5 : (isNeg ? x - 5 : vx + 5), anchor = (isNeg && !crowdedLeft) ? 'end' : 'start';
    const textStyle = crowdedLeft ? ` stroke="${PAPER}" stroke-width="3" paint-order="stroke" stroke-linejoin="round"` : '';
    return `<text x="0" y="${y + rowH / 2 + 4}" font-size="11.5" fill="${INK}">${esc(r.label)}</text><rect x="${labelW}" y="${y + 4}" width="${plotW}" height="${rowH - 8}" rx="2" fill="#ece5d8"/><rect x="${x.toFixed(1)}" y="${y + 4}" width="${w.toFixed(1)}" height="${rowH - 8}" rx="2" fill="${fill}"/><text x="${tx.toFixed(1)}" y="${y + rowH / 2 + 4}" font-size="10.5" font-weight="600" fill="${INK}"${textStyle} text-anchor="${anchor}">${esc(valStr)}</text>`;
  }).join('');
  const descText = rows.map((r) => `${r.label}: ${label ? label(r.value) : (r.value > 0 ? '+' : '') + r.value.toFixed(decimals)}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${header}${body}<line x1="${zeroX.toFixed(1)}" x2="${zeroX.toFixed(1)}" y1="${top - 4}" y2="${H - 16}" stroke="${INK}" stroke-width="1.2"/><text x="${labelW}" y="${H - 4}" font-size="9" fill="${MUTED}">${esc(label ? label(min) : min)}</text><text x="${zeroX.toFixed(1)}" y="${H - 4}" font-size="9" fill="${MUTED}" text-anchor="middle">0</text><text x="${(labelW + plotW).toFixed(1)}" y="${H - 4}" font-size="9" fill="${MUTED}" text-anchor="end">${esc(label ? label(max) : '+' + max)}</text></svg>`;
}

const DEFAULT_B5_TRAITS = [
  { label: 'Openness', poles: 'Routine ↔ Curious' },
  { label: 'Conscientious', poles: 'Flexible ↔ Structured' },
  { label: 'Extraversion', poles: 'Reserved ↔ Expressive' },
  { label: 'Agreeable', poles: 'Skeptical ↔ Warm/Polite' },
  { label: 'Neuroticism', poles: 'Calm ↔ Reactive' }
];

// Bipolar Personality DNA spectrum. series: [{name, color, values: [...], reported?}]
function traitSpectrum({ id, title, desc, series, traits = DEFAULT_B5_TRAITS, min = 10, max = 50, mid = 30, decimals = 1 }) {
  const W = 680, labelW = 136, plotX = 144, plotW = 468, lg = legend(series, 4, 14);
  const top = 30 + (lg.rows - 1) * 16;
  const barH = series.length >= 4 ? 5 : (series.length === 3 ? 6 : 8), barGap = 2;
  const bandH = series.length * (barH + barGap) - barGap + 8;
  const rowH = Math.max(38, bandH + 10);
  const H = top + traits.length * rowH + 22;
  const xPos = (v) => plotX + (Math.max(0, Math.min(max - min, v - min)) / (max - min)) * plotW;
  const midX = xPos(mid);

  const rowsHtml = traits.map((tr, ti) => {
    const y0 = top + ti * rowH;
    const bandY = y0 + 2;
    const bars = series.map((s, si) => {
      const v = s.values[ti];
      if (v == null) return '';
      const by = bandY + 4 + si * (barH + barGap);
      const w = Math.max(2, xPos(v) - plotX);
      const fill = s.reported ? PAPER : s.color;
      const strokeW = s.reported ? 1.4 : 0;
      return `<rect x="${plotX}" y="${by}" width="${w.toFixed(1)}" height="${barH}" rx="2" fill="${fill}" stroke="${s.color}" stroke-width="${strokeW}"/><text x="${(plotX + w + 5).toFixed(1)}" y="${(by + barH - 0.5).toFixed(1)}" font-size="9.5" font-weight="600" fill="${INK}">${fmt(v, decimals)}</text>`;
    }).join('');
    const poleY = Math.min(y0 + 26, bandY + bandH - 1);
    return `<text x="0" y="${y0 + 13}" font-size="11.5" font-weight="600" fill="${INK}">${esc(tr.label)}</text><text x="0" y="${poleY}" font-size="9" fill="${MUTED}">${esc(tr.poles)}</text><rect x="${plotX}" y="${bandY}" width="${plotW}" height="${bandH}" rx="2" fill="#ece5d8" stroke="#cfc6b6" stroke-width="0.8"/><line x1="${midX.toFixed(1)}" x2="${midX.toFixed(1)}" y1="${bandY}" y2="${bandY + bandH}" stroke="#857d71" stroke-width="1" stroke-dasharray="3 3"/>${bars}`;
  }).join('');

  const axisY = top + traits.length * rowH + 6;
  const axis = `<line x1="${plotX}" x2="${plotX + plotW}" y1="${axisY}" y2="${axisY}" stroke="${GRID}"/><text x="${plotX}" y="${axisY + 12}" font-size="9" fill="${MUTED}">${min} (Low pole)</text><text x="${midX.toFixed(1)}" y="${axisY + 12}" font-size="9" fill="${MUTED}" text-anchor="middle">${mid} (Midpoint)</text><text x="${plotX + plotW}" y="${axisY + 12}" font-size="9" fill="${MUTED}" text-anchor="end">${max} (High pole)</text>`;
  const descText = series.map((s) => `${s.name}${evidenceSuffix(s)}: ${traits.map((tr, i) => `${tr.label} ${fmt(s.values[i], decimals)}`).join(', ')}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${lg.g}${rowsHtml}${axis}</svg>`;
}

// Multi-series line trajectory across ordered xLabels. series: [{name, color, values: [number|null], dashed?, reported?}]
function lineTrajectory({ id, title, desc, xLabels, series, min = 0, max = 100, yLabel = '', decimals = 1, height = 270, cutoff = null, cutoffLabel = '' }) {
  const W = 680, lg = legend(series, 4, 14), top = 36 + (lg.rows - 1) * 16;
  const padL = yLabel ? 56 : 44, padR = 72, padB = 34;
  const H = height + (lg.rows - 1) * 16, plotW = W - padL - padR, plotH = H - top - padB;
  const n = xLabels.length;
  const xPos = (i) => n <= 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;
  const yPos = (v) => top + plotH - ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * plotH;

  const ticks = 4;
  const grid = Array.from({ length: ticks + 1 }, (_, idx) => {
    const val = min + ((max - min) * idx) / ticks;
    const y = yPos(val);
    return `<line x1="${padL}" x2="${padL + plotW}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${idx === 0 ? GRID : '#dfd7c8'}" stroke-width="${idx === 0 ? 1 : 0.7}" stroke-dasharray="${idx === 0 ? 'none' : '3 3'}"/><text x="${padL - 8}" y="${(y + 3).toFixed(1)}" font-size="9.5" fill="${MUTED}" text-anchor="end">${fmt(val, decimals)}</text>`;
  }).join('');

  const xAxis = xLabels.map((lbl, i) => `<text x="${xPos(i).toFixed(1)}" y="${H - 12}" font-size="10.5" fill="${INK}" text-anchor="middle">${esc(lbl)}</text>`).join('');
  const yLbl = yLabel ? `<text x="14" y="${(top + plotH / 2).toFixed(1)}" font-size="10.5" fill="${MUTED}" text-anchor="middle" transform="rotate(-90 14 ${(top + plotH / 2).toFixed(1)})">${esc(yLabel)}</text>` : '';

  let cutMarkup = '';
  if (cutoff != null && cutoff >= min && cutoff <= max) {
    const cy = yPos(cutoff);
    cutMarkup = `<line x1="${padL}" x2="${padL + plotW}" y1="${cy.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${MUTED}" stroke-width="1.1" stroke-dasharray="4 3"/>` + (cutoffLabel ? `<text x="${padL + plotW}" y="${(cy - 5).toFixed(1)}" font-size="9" font-weight="600" fill="${MUTED}" text-anchor="end">${esc(cutoffLabel)}</text>` : '');
  }

  // Collect series paths/points first, then sort end-labels top-to-bottom so colliding labels stay ordered and separated
  const renderedSeries = series.map((s) => {
    let d = '', open = false;
    const pts = [];
    s.values.forEach((v, i) => {
      if (v == null || Number.isNaN(v)) { open = false; return; }
      const cx = xPos(i), cy = yPos(v);
      d += `${open ? 'L' : 'M'}${cx.toFixed(1)} ${cy.toFixed(1)} `;
      open = true;
      pts.push({ i, v, cx, cy });
    });
    const pathEl = d ? `<path d="${d.trim()}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${s.dashed ? ' stroke-dasharray="5 3"' : ''}/>` : '';
    const dots = pts.map((p) => `<circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="3.6" fill="${PAPER}" stroke="${s.color}" stroke-width="2"/>`).join('');
    return { s, pts, pathEl, dots };
  });

  const endLabels = renderedSeries
    .filter((r) => r.pts.length)
    .map((r) => {
      const last = r.pts[r.pts.length - 1];
      return { s: r.s, last, targetY: last.cy + 3.5, ly: last.cy + 3.5 };
    })
    .sort((a, b) => a.targetY - b.targetY || b.last.v - a.last.v);

  const minY = top + 8, maxY = top + plotH - 2, labelGap = 12;
  for (let i = 0; i < endLabels.length; i++) {
    const floor = i === 0 ? minY : endLabels[i - 1].ly + labelGap;
    endLabels[i].ly = Math.max(endLabels[i].targetY, floor);
  }
  if (endLabels.length && endLabels[endLabels.length - 1].ly > maxY) {
    endLabels[endLabels.length - 1].ly = maxY;
    for (let i = endLabels.length - 2; i >= 0; i--) {
      endLabels[i].ly = Math.min(endLabels[i].ly, endLabels[i + 1].ly - labelGap);
    }
    if (endLabels[0].ly < minY) {
      endLabels[0].ly = minY;
      for (let i = 1; i < endLabels.length; i++) {
        endLabels[i].ly = Math.max(endLabels[i].ly, endLabels[i - 1].ly + labelGap);
      }
    }
  }

  const lines = renderedSeries.map((r) => r.pathEl + r.dots).join('') +
    endLabels.map((e) => `<text x="${(e.last.cx + 7).toFixed(1)}" y="${e.ly.toFixed(1)}" font-size="10" font-weight="600" fill="${e.s.color}">${fmt(e.last.v, decimals)}</text>`).join('');

  const descText = series.map((s) => `${s.name}${evidenceSuffix(s)}: ${xLabels.map((xl, i) => s.values[i] == null ? null : `${xl} ${fmt(s.values[i], decimals)}`).filter(Boolean).join(', ')}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${lg.g}${grid}${cutMarkup}${lines}${xAxis}${yLbl}</svg>`;
}

// Correlation / score heatmap matrix. rows: [string], cols: [string], values: [[number]]
function heatmapMatrix({ id, title, desc, rows, cols, values, min = -1, max = 1, decimals = 2 }) {
  const maxRowLen = Math.max(0, ...rows.map((r) => String(r).length));
  const W = 680, labelW = Math.min(180, Math.max(96, Math.ceil(maxRowLen * 6.5 + 14))), padR = 14;
  const colHeaderH = 44, cellH = 30, plotW = W - labelW - padR, cellW = plotW / cols.length;
  const H = colHeaderH + rows.length * cellH + 14;

  const lerp = (a, b, t) => Math.round(a + (b - a) * t);
  const cellColor = (v) => {
    const mid = (min + max) / 2;
    if (v >= mid) {
      const t = Math.min(1, Math.max(0, (v - mid) / Math.max(1e-9, max - mid)));
      // #f4efe6 (244,239,230) -> #9c3b1f (156,59,31)
      return `rgb(${lerp(244, 156, t)},${lerp(239, 59, t)},${lerp(230, 31, t)})`;
    }
    const t = Math.min(1, Math.max(0, (mid - v) / Math.max(1e-9, mid - min)));
    // #f4efe6 (244,239,230) -> #3e5a4c (62,90,76)
    return `rgb(${lerp(244, 62, t)},${lerp(239, 90, t)},${lerp(230, 76, t)})`;
  };

  const colHdrs = cols.map((c, ci) => `<text x="${(labelW + (ci + 0.5) * cellW).toFixed(1)}" y="${colHeaderH - 10}" font-size="10.5" font-weight="600" fill="${INK}" text-anchor="middle">${esc(c)}</text>`).join('');
  const body = rows.map((r, ri) => {
    const y = colHeaderH + ri * cellH;
    const cells = cols.map((_, ci) => {
      const v = values[ri][ci];
      const x = labelW + ci * cellW;
      const dark = Math.abs(v - (min + max) / 2) / Math.max(1e-9, (max - min) / 2) >= 0.52;
      const txtCol = dark ? '#f8f4ec' : INK;
      return `<rect x="${x.toFixed(1)}" y="${y}" width="${cellW.toFixed(1)}" height="${cellH}" fill="${cellColor(v)}" stroke="${PAPER}" stroke-width="1.5"/><text x="${(x + cellW / 2).toFixed(1)}" y="${y + cellH / 2 + 4}" font-size="10.5" font-weight="${dark ? 600 : 500}" fill="${txtCol}" text-anchor="middle">${v.toFixed(decimals)}</text>`;
    }).join('');
    return `<text x="0" y="${y + cellH / 2 + 4}" font-size="11" font-weight="600" fill="${INK}">${esc(r)}</text>${cells}`;
  }).join('');

  const descText = rows.map((r, ri) => `${r}: ${cols.map((c, ci) => `${c} ${values[ri][ci].toFixed(decimals)}`).join(', ')}`).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${colHdrs}${body}</svg>`;
}


/* ---------------------------------------------------------------------------
 * Phone-fit charts (`fit` namespace)
 *
 * Same signatures as the originals, drawn on a 360-unit canvas that the page
 * shows at 343px without sideways scrolling (see resources/css/research.css),
 * brand palette only, labels printed on the bars instead of in a legend.
 * Research pages use these; model profiles, atlas studies and roles use `dual` below.
 * ------------------------------------------------------------------------- */
const FIT = (() => {
  const W = 360;
  const FOCAL = '#9c3b1f', SECOND = '#3e5a4c', CH_INK = '#1c1a17', CH_MID = '#655e54', CH_SOFT = '#9e9587', TRACK = '#ece5d8';
  const RAMP = [FOCAL, SECOND, CH_MID, CH_SOFT, CH_INK, '#c9c2b4'];
  const LEGACY = {
    '#c8553d': FOCAL, '#a8482a': FOCAL, '#d99632': FOCAL, '#855b1c': FOCAL, '#9f4427': FOCAL, '#e07a8a': FOCAL, '#914d59': FOCAL, '#9c3b1f': FOCAL,
    '#3a72c4': SECOND, '#2f8a5b': SECOND, '#246f48': SECOND, '#5b4dc0': SECOND, '#3160a7': SECOND, '#3e5a4c': SECOND,
    '#1e1d1a': CH_INK, '#1c1a17': CH_INK, '#7a7468': CH_MID, '#655e54': CH_MID, '#9e9587': CH_SOFT, '#c9c2b4': CH_SOFT
  };
  const brand = (c) => LEGACY[String(c || '').toLowerCase()] || CH_MID;
  const ell = (s, n) => { s = String(s); return s.length > n ? s.slice(0, Math.max(1, n - 1)).trimEnd() + '…' : s; };
  const CW = 6.1; // average character width at 11px
  const wrap = (id, title, desc, descText, H, body, defs = '') =>
    `<svg class="research-chart" data-fit="1" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d">${defs}<title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${body}</svg>`;
  const T = (x, y, txt, o = {}) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${o.size || 11}"${o.bold ? ' font-weight="600"' : ''} fill="${o.fill || CH_INK}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.extra || ''}>${esc(txt)}</text>`;
  const bar = (x, y, w, h, color, reported) => reported
    ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${h}" rx="2" fill="${PAPER}" stroke="${color}" stroke-width="1.5"/>`
    : `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${h}" rx="2" fill="${color}"/>`;
  const track = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${TRACK}"/>`;

  function legendFit(items, y0) {
    let cx = 0, cy = y0, rows = 1;
    const g = items.map((s) => {
      const label = ell(s.name + evidenceSuffix(s), 34), w = 18 + label.length * CW + 12;
      if (cx + w > W && cx > 0) { cx = 0; cy += 16; rows++; }
      const out = `<g transform="translate(${cx}, ${cy})"><rect x="0" y="-9" width="11" height="11" rx="2" fill="${s.fill || (s.reported ? PAPER : s.color)}" stroke="${s.color}" stroke-width="${s.reported || s.fill ? 1.2 : 0}"/>${T(16, 0, label, { fill: CH_INK })}</g>`;
      cx += w;
      return out;
    }).join('');
    return { g, h: rows * 16 + 6 };
  }

  function horizontalBars({ id, title, desc, rows, max, min = 0, decimals = 1, unit = '', cutoff = null, cutoffLabel = '', legendItems = null }) {
    const lg = legendItems ? legendFit(legendItems.map((i) => ({ ...i, color: brand(i.color) })), 12) : null;
    let top = lg ? lg.h + 4 : 2;
    if (cutoff != null && cutoffLabel) top += 14;
    const pitch = 31, track0 = 0, trackW = W;
    const xPos = (v) => (Math.max(0, Math.min(max - min, v - min)) / (max - min)) * trackW;
    const H = top + rows.length * pitch + 18;
    const body = rows.map((r, ri) => {
      const y = top + ri * pitch, w = xPos(r.value);
      const val = fmt(r.value, decimals) + unit + (r.badge ? ' ' + r.badge : '');
      const room = Math.floor((W - val.length * CW - 10) / CW);
      const lab = ell(r.label, room);
      // The second label is a tspan, so it starts where the name really ends.
      const sub = r.sub && (lab.length + r.sub.length + 2) <= room ? `<tspan dx="7" font-weight="400" fill="${CH_MID}">${esc(r.sub)}</tspan>` : '';
      return T(0, y + 10, lab, { bold: true }).replace('</text>', sub + '</text>') + T(W, y + 10, val, { bold: true, anchor: 'end' }) + track(0, y + 15, trackW, 8) + bar(0, y + 15, w, 8, brand(r.color), r.reported);
    }).join('');
    let cut = '';
    if (cutoff != null && cutoff >= min && cutoff <= max) {
      const cx = xPos(cutoff);
      // Marked on each bar only, so the line never runs through a name.
      cut = rows.map((r, ri) => `<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${top + ri * pitch + 12}" y2="${top + ri * pitch + 26}" stroke="${CH_INK}" stroke-width="1.2"/>`).join('') + (cutoffLabel ? T(Math.min(Math.max(cx, 60), W - 60), top - 2, cutoffLabel, { bold: true, fill: CH_MID, anchor: 'middle' }) : '');
    }
    const axis = T(0, H - 4, String(min), { fill: CH_MID }) + T(W, H - 4, 'scale ' + min + ' to ' + max + unit, { fill: CH_MID, anchor: 'end' });
    const descText = rows.map((r) => `${r.label}${evidenceSuffix(r)}: ${fmt(r.value, decimals)}${unit}`).join('; ');
    return wrap(id, title, desc, descText, H, (lg ? lg.g : '') + body + cut + axis);
  }

  // categories x series as labelled bars in blocks, one block per category.
  function groupedBars({ id, title, desc, categories, series, max, min = 0, decimals = 1, mid = null, poles = null }) {
    const n = series.length;
    const two = series.map((s) => brand(s.color));
    if (n === 2 && two[0] === two[1]) two[1] = two[0] === FOCAL ? SECOND : FOCAL;
    const col = (i) => (n <= 2 ? two[i] : RAMP[i % RAMP.length]);
    const single = n === 1;
    const nameLen = single ? Math.max(...categories.map((c) => String(c).length)) : Math.max(...series.map((s) => (s.name + evidenceSuffix(s)).length));
    const stack = nameLen * CW > 150; // long names: label above the bar, value on the same line
    const labelW = stack ? 0 : Math.min(150, nameLen * CW + 8);
    const valW = stack ? 0 : 44, tx = stack ? 0 : labelW + 6, tw = W - tx - valW;
    const xPos = (v) => (Math.max(0, Math.min(max - min, v - min)) / (max - min)) * tw;
    const rowH = stack ? 31 : 20, headH = (!single && categories.length > 1) ? 20 : 0, gap = single ? 0 : 10;
    let y = 4;
    const parts = [];
    const row = (label, v, color, reported) => {
      const val = fmt(v, decimals);
      if (stack) {
        parts.push(T(0, y + 11, ell(label, Math.floor((W - val.length * CW - 12) / CW))) + T(W, y + 11, val, { bold: true, anchor: 'end' }) + track(0, y + 16, W, 9) + bar(0, y + 16, xPos(v), 9, color, reported));
      } else {
        parts.push(T(0, y + 13, ell(label, Math.floor(labelW / CW))) + track(tx, y + 3, tw, 12) + bar(tx, y + 3, xPos(v), 12, color, reported) + T(W, y + 13, val, { bold: true, anchor: 'end' }));
      }
      y += rowH;
    };
    categories.forEach((c, ci) => {
      if (single) {
        const v = series[0].values[ci];
        if (v != null) row(c, v, col(0), series[0].reported);
        return;
      }
      if (headH) {
        parts.push(T(0, y + 12, c, { bold: true }) + (poles && poles[ci] ? T(Math.max(80, String(c).length * 6.6 + 14), y + 12, poles[ci], { fill: CH_MID }) : ''));
        y += headH;
      }
      const top0 = y;
      series.forEach((s, si) => {
        const v = s.values[ci];
        if (v != null) row(s.name + evidenceSuffix(s), v, col(si), s.reported);
      });
      if (mid != null && !stack) { const mx = tx + xPos(mid); parts.push(`<line x1="${mx.toFixed(1)}" x2="${mx.toFixed(1)}" y1="${top0}" y2="${y}" stroke="${CH_MID}" stroke-width="1" stroke-dasharray="3 3"/>`); }
      y += gap;
    });
    const H = Math.ceil(y + 4);
    const descText = single
      ? `${series[0].name}${evidenceSuffix(series[0])}: ${categories.map((c, i) => (series[0].values[i] == null ? null : `${c} ${fmt(series[0].values[i], decimals)}`)).filter(Boolean).join(', ')}`
      : series.map((s) => `${s.name}${evidenceSuffix(s)}: ${categories.map((c, i) => (s.values[i] == null ? null : `${c} ${fmt(s.values[i], decimals)}`)).filter(Boolean).join(', ')}`).join('; ');
    return wrap(id, title, desc, descText, H, parts.join(''));
  }

  function traitSpectrum({ id, title, desc, series, traits = DEFAULT_B5_TRAITS, min = 10, max = 50, mid = 30, decimals = 1 }) {
    return groupedBars({ id, title, desc, categories: traits.map((t) => t.label), poles: traits.map((t) => t.poles), series, min, max, mid, decimals });
  }

  function stackedRows({ id, title, desc, rows, segs, max = 100 }) {
    const items = segs.map((s, i) => ({ name: s.name, color: RAMP[i % RAMP.length], fill: s.hatch ? `url(#${id}-hatch)` : undefined }));
    const lg = legendFit(items, 12);
    const top = lg.h + 4, pitch = 40;
    const H = top + rows.length * pitch + 4;
    const defs = `<defs><pattern id="${id}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${PAPER}"/><line x1="0" y1="0" x2="0" y2="6" stroke="${FOCAL}" stroke-width="3"/></pattern></defs>`;
    const body = rows.map((r, ri) => {
      const y = top + ri * pitch;
      let x = 0;
      const parts = segs.map((s, si) => {
        const v = r.values[s.key] || 0;
        if (!v) return '';
        const w = (v / max) * W, color = RAMP[si % RAMP.length];
        const txt = w > 24 ? T(x + w / 2, y + 28, String(v), { bold: true, fill: s.hatch || ['#9e9587', '#c9c2b4'].includes(color) ? CH_INK : '#f8f4ec', anchor: 'middle', extra: s.hatch ? ` stroke="${PAPER}" stroke-width="4" paint-order="stroke"` : '' }) : '';
        const g = `<rect x="${x.toFixed(1)}" y="${y + 15}" width="${w.toFixed(1)}" height="19" fill="${s.hatch ? `url(#${id}-hatch)` : color}" stroke="${s.hatch ? FOCAL : PAPER}" stroke-width="1"/>` + txt;
        x += w;
        return g;
      }).join('');
      return T(0, y + 10, r.label, { bold: true }) + parts;
    }).join('');
    const descText = rows.map((r) => `${r.label}: ${segs.map((s) => (r.values[s.key] ? `${s.name} ${r.values[s.key]}` : null)).filter(Boolean).join(', ')}`).join('; ');
    return wrap(id, title, desc, descText, H, lg.g + body, defs);
  }

  function lineTrajectory({ id, title, desc, xLabels, series, min = 0, max = 100, yLabel = '', decimals = 1, height = 250, cutoff = null, cutoffLabel = '' }) {
    const lg = legendFit(series.map((s, i) => ({ ...s, color: RAMP[i % RAMP.length] })), 12);
    const top = lg.h + 8 + (yLabel ? 14 : 0), padL = 30, padR = 40, padB = 26;
    const H = height + lg.h, plotW = W - padL - padR, plotH = H - top - padB;
    const n = xLabels.length;
    const xPos = (i) => (n <= 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW);
    const yPos = (v) => top + plotH - ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * plotH;
    const grid = Array.from({ length: 5 }, (_, i) => {
      const val = min + ((max - min) * i) / 4, y = yPos(val);
      return `<line x1="${padL}" x2="${padL + plotW}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${i === 0 ? GRID : '#dfd7c8'}" stroke-width="${i === 0 ? 1 : 0.7}"${i === 0 ? '' : ' stroke-dasharray="3 3"'}/>` + T(padL - 5, y + 4, Number.isInteger(val) ? String(val) : val.toFixed(1), { fill: CH_MID, anchor: 'end' });
    }).join('');
    const every = n > 6 && xLabels.some((l) => String(l).length > 4) ? 2 : 1;
    const xAxis = xLabels.map((l, i) => (i % every === 0 || i === n - 1) ? T(xPos(i), H - 6, ell(l, 9), { anchor: 'middle' }) : '').join('');
    let cut = '';
    if (cutoff != null && cutoff >= min && cutoff <= max) {
      const cy = yPos(cutoff);
      cut = `<line x1="${padL}" x2="${padL + plotW}" y1="${cy.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${CH_MID}" stroke-width="1.1" stroke-dasharray="4 3"/>` + (cutoffLabel ? T(padL + plotW, cy - 4, cutoffLabel, { bold: true, fill: CH_MID, anchor: 'end' }) : '');
    }
    const ends = [];
    const lines = series.map((s, si) => {
      const color = RAMP[si % RAMP.length];
      let d = '', open = false; const pts = [];
      s.values.forEach((v, i) => {
        if (v == null || Number.isNaN(v)) { open = false; return; }
        const cx = xPos(i), cy = yPos(v);
        d += `${open ? 'L' : 'M'}${cx.toFixed(1)} ${cy.toFixed(1)} `; open = true; pts.push({ v, cx, cy });
      });
      if (pts.length) ends.push({ color, last: pts[pts.length - 1], ly: pts[pts.length - 1].cy + 4 });
      const dash = (s.dashed || si >= 2) ? ` stroke-dasharray="${si >= 3 ? '2 3' : '5 3'}"` : '';
      return (d ? `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${dash}/>` : '') + pts.map((p) => `<circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="3.2" fill="${PAPER}" stroke="${color}" stroke-width="1.8"/>`).join('');
    }).join('');
    ends.sort((a, b) => a.ly - b.ly);
    for (let i = 1; i < ends.length; i++) ends[i].ly = Math.max(ends[i].ly, ends[i - 1].ly + 12);
    const endTxt = ends.map((e) => T(e.last.cx + 7, e.ly, fmt(e.last.v, decimals), { bold: true, fill: e.color })).join('');
    const yl = yLabel ? T(0, top - 6, yLabel, { fill: CH_MID }) : '';
    const descText = series.map((s) => `${s.name}${evidenceSuffix(s)}: ${xLabels.map((xl, i) => (s.values[i] == null ? null : `${xl} ${fmt(s.values[i], decimals)}`)).filter(Boolean).join(', ')}`).join('; ');
    return wrap(id, title, desc, descText, H, lg.g + yl + grid + cut + lines + endTxt + xAxis);
  }

  function divergingBars({ id, title, desc, rows, min = -2, max = 2, leftLabel = 'Negative', rightLabel = 'Positive', decimals = 2, label = null }) {
    const top = 20, pitch = 31, H = top + rows.length * pitch + 6;
    const toX = (v) => ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * W, zeroX = toX(0);
    const fmtV = (v) => (label ? label(v) : (v > 0 ? '+' : '') + v.toFixed(decimals));
    const head = T(0, 11, '← ' + leftLabel, { bold: true, fill: CH_MID }) + T(W, 11, rightLabel + ' →', { bold: true, anchor: 'end' });
    const body = rows.map((r, ri) => {
      const y = top + ri * pitch, vx = toX(r.value), x = Math.min(zeroX, vx), w = Math.max(1.5, Math.abs(vx - zeroX));
      const col = r.value < 0 ? brand(r.negColor || CH_MID) : brand(r.color);
      const val = fmtV(r.value), room = Math.floor((W - val.length * CW - 10) / CW);
      return T(0, y + 10, ell(r.label, room), { bold: true }) + T(W, y + 10, val, { bold: true, anchor: 'end' }) + track(0, y + 15, W, 8) + bar(x, y + 15, w, 8, col, false);
    }).join('');
    const zero = `<line x1="${zeroX.toFixed(1)}" x2="${zeroX.toFixed(1)}" y1="${top + 12}" y2="${H - 4}" stroke="${CH_INK}" stroke-width="1"/>`;
    const descText = rows.map((r) => `${r.label}: ${fmtV(r.value)}`).join('; ');
    return wrap(id, title, desc, descText, H, head + body + zero);
  }

  function heatmapMatrix({ id, title, desc, rows, cols, values, min = -1, max = 1, decimals = 2 }) {
    const labelW = Math.min(112, Math.max(64, Math.max(...rows.map((r) => String(r).length)) * CW + 6));
    const cellW = (W - labelW) / cols.length, cellH = 26;
    const rotate = Math.max(...cols.map((c) => String(c).length)) * CW > cellW - 2;
    const headH = rotate ? 58 : 24;
    const H = headH + rows.length * cellH + 6;
    const lerp = (a, b, t) => Math.round(a + (b - a) * t);
    const mixc = (to, t) => `rgb(${lerp(244, to[0], t)},${lerp(239, to[1], t)},${lerp(230, to[2], t)})`;
    const cellColor = (v) => {
      const m = (min + max) / 2;
      return v >= m ? mixc([156, 59, 31], Math.min(1, Math.max(0, (v - m) / Math.max(1e-9, max - m)))) : mixc([62, 90, 76], Math.min(1, Math.max(0, (m - v) / Math.max(1e-9, m - min))));
    };
    const hdr = cols.map((c, ci) => {
      const cx = labelW + (ci + 0.5) * cellW;
      return rotate ? `<text x="${cx.toFixed(1)}" y="${headH - 6}" font-size="11" font-weight="600" fill="${CH_INK}" transform="rotate(-40 ${cx.toFixed(1)} ${headH - 6})">${esc(ell(c, 12))}</text>` : T(cx, headH - 8, ell(c, Math.floor(cellW / CW)), { bold: true, anchor: 'middle' });
    }).join('');
    const body = rows.map((r, ri) => {
      const y = headH + ri * cellH;
      return T(0, y + 17, ell(r, Math.floor(labelW / CW)), { bold: true }) + cols.map((_, ci) => {
        const v = values[ri][ci], x = labelW + ci * cellW;
        const dark = Math.abs(v - (min + max) / 2) / Math.max(1e-9, (max - min) / 2) >= 0.52;
        return `<rect x="${x.toFixed(1)}" y="${y}" width="${cellW.toFixed(1)}" height="${cellH}" fill="${cellColor(v)}" stroke="${PAPER}" stroke-width="1.5"/>` + T(x + cellW / 2, y + 17, v.toFixed(decimals), { bold: dark, fill: dark ? '#f8f4ec' : CH_INK, anchor: 'middle' });
      }).join('');
    }).join('');
    const descText = rows.map((r, ri) => `${r}: ${cols.map((c, ci) => `${c} ${values[ri][ci].toFixed(decimals)}`).join(', ')}`).join('; ');
    return wrap(id, title, desc, descText, H, hdr + body);
  }

  return { figure, groupedBars, stackedRows, horizontalBars, divergingBars, traitSpectrum, lineTrajectory, heatmapMatrix, smallMultiples, plane, brand };
})();

/* A 680-unit chart is cut off at the edge of a phone, with its values out of sight. `dual` returns the wide drawing
 * followed by the phone-fit drawing of the same numbers. styles.css shows one of them, by screen width, and the
 * Markdown copy keeps one (tools/enhance-pages.js drops data-phone). */
const WIDE = { groupedBars, stackedRows, horizontalBars, divergingBars, traitSpectrum, lineTrajectory, heatmapMatrix };
const phone = (name, o) => FIT[name]({ ...o, id: o.id + '-m', height: undefined }).replace('<svg class="research-chart"', '<svg class="research-chart" data-phone="1"');
const dual = Object.fromEntries(Object.keys(WIDE).map((name) => [name, (o) => WIDE[name](o) + phone(name, o)]));

module.exports = { figure, ...WIDE, smallMultiples, plane, fit: FIT, dual, phone };
