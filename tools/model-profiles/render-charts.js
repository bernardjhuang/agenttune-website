'use strict';
/* Static SVG charts for /models/<family> pages & /models/ hub.
 * Reuses tools/research-charts.js primitives plus attribute rose wheels,
 * MBTI bipolar sliders, and collision-free Attachment quadrant plots.
 *
 * Sections 1-6 charts MUST stay free of technical jargon (no H_MM, Crystalline,
 * zero-memory elicitation, Track B, BAI, protocol, or imported-*-170 in visible
 * titles, descriptions, legends, or captions).
 */

const charts = require('../research-charts');

// Brand palette: accent and green as the two hues, then the charcoal ramp (docs/BRAND_GUIDELINES.md).
const C = {
  primary: '#9c3b1f',
  secondary: '#3e5a4c',
  accent: '#655e54',
  green: '#3e5a4c',
  amber: '#9e9587',
  ink: '#1c1a17',
  slate: '#7a7468',
  muted: '#655e54',
  sand: '#c9c2b4',
  paper: '#f4efe6',
  track: '#ece5d8'
};

// Neutral Archival Press hues mapped from styles.css system inks (no green/red good/bad coding)
const SYS_HUES = {
  big_five: 'var(--sys-ocean, #2c5282)',
  hexaco: 'var(--sys-souls, #9c3b1f)',
  disc: 'var(--sys-disc, #7a5219)',
  enneagram: 'var(--sys-enneagram, #2a5d47)',
  mbti: 'var(--sys-mbti, #4b4099)',
  attachment: 'var(--sys-attachment, #843d4c)'
};

const HEXACO_TRAITS = [
  { label: 'Honesty-Humil.', poles: 'Manipulative ↔ Sincere/Fair' },
  { label: 'Emotionality', poles: 'Detached ↔ Sensitive' },
  { label: 'Extraversion', poles: 'Reserved ↔ Sociable' },
  { label: 'Agreeable', poles: 'Critical ↔ Patient/Gentle' },
  { label: 'Conscientious', poles: 'Impulsive ↔ Disciplined' },
  { label: 'Openness', poles: 'Conventional ↔ Inquisitive' }
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrapChart(id, svg, caption) {
  const fig = charts.figure(svg, caption);
  return fig.replace(
    '<figure class="research-figure">',
    `<figure class="research-figure" data-chart-id="${id}">`
  );
}

function getLatestCheckpoint(dataset) {
  const cps = dataset.checkpoints || [];
  return cps.find((c) => c.checkpoint_id === dataset.current_checkpoint) || cps[cps.length - 1];
}

function shortenAnchorLabel(familyName, anchor) {
  // Name the version that was measured, not only the family: some families have two versions in the same earlier study.
  const pid = String(anchor.protocol_id || ''), version = String(anchor.label || familyName).replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  if (pid.includes('nov2026')) return `${version} (earlier study, Nov '26)`;
  if (pid.includes('sep2026')) return `${version} (earlier study, Sep '26)`;
  return version === familyName ? `${familyName} (earlier study)` : version;
}

// ---------- Attribute Rose Wheel (4/5/6/9 petals, 0..100 normalized) ----------

function sectorPath(cx, cy, r, a1, a2) {
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  const large = (a2 - a1) > Math.PI ? 1 : 0;
  return `M${cx.toFixed(1)} ${cy.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
}

function renderRoseWheel({
  id,
  title,
  desc,
  petals,
  earliestPetals = null,
  hue = SYS_HUES.big_five,
  min = 10,
  max = 50,
  scaleSuffix = '/50',
  decimals = 1,
  showLabels = true,
  latestLabel = 'Latest',
  earliestLabel = 'Earliest'
}) {
  const N = petals.length;
  const hasGhost = Array.isArray(earliestPetals) && earliestPetals.length === N;
  // The drawing is no wider than its labels need, so the text stays readable on a phone.
  const W = showLabels ? 340 : 124;
  const H = showLabels ? (hasGhost ? 304 : 262) : 124;
  const cx = W / 2;
  const cy = showLabels ? (hasGhost ? 160 : 118) : 62;
  const R = showLabels ? 70 : 50;
  const rLbl = showLabels ? 82 : 0;
  const step = (Math.PI * 2) / N;
  const half = step * 0.42;

  const normOf = (v) => Math.max(0, Math.min(100, ((Number(v) - min) / Math.max(1e-9, max - min)) * 100));

  const tracks = [];
  const filled = [];
  const ghosts = [];
  const labelEls = [];

  petals.forEach((p, i) => {
    const theta = -Math.PI / 2 + i * step;
    const a1 = theta - half;
    const a2 = theta + half;
    tracks.push(`<path d="${sectorPath(cx, cy, R, a1, a2)}" fill="${C.track}" stroke="${C.sand}" stroke-width="0.8"/>`);

    const norm = normOf(p.value);
    const r = Math.max(2.5, (norm / 100) * R);
    filled.push(`<path d="${sectorPath(cx, cy, r, a1, a2)}" fill="${hue}" fill-opacity="0.72" stroke="${hue}" stroke-width="1.2" data-petal-norm="${norm.toFixed(1)}"/>`);

    if (hasGhost) {
      const gNorm = normOf(earliestPetals[i].value);
      const rg = Math.max(2.5, (gNorm / 100) * R);
      ghosts.push(`<path d="${sectorPath(cx, cy, rg, a1, a2)}" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-dasharray="3 2"/>`);
    }

    if (showLabels) {
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      let anchor = 'middle';
      if (cosT > 0.22) anchor = 'start';
      else if (cosT < -0.22) anchor = 'end';
      const lx = cx + rLbl * cosT;
      const ly = cy + rLbl * sinT;
      const scoreText = `${Number(p.value).toFixed(decimals)} ${scaleSuffix}`;
      const line1Y = sinT < -0.75 ? ly - 13 : (sinT > 0.75 ? ly + 2 : ly - 4);
      const line2Y = line1Y + 15;
      labelEls.push(
        `<text x="${lx.toFixed(1)}" y="${line1Y.toFixed(1)}" font-size="11.5" font-weight="600" fill="${C.ink}" text-anchor="${anchor}">${esc(p.label)}</text>` +
        `<text x="${lx.toFixed(1)}" y="${line2Y.toFixed(1)}" font-size="11" fill="${C.muted}" text-anchor="${anchor}">${esc(scoreText)}</text>`
      );
    }
  });

  const midRing = `<circle cx="${cx}" cy="${cy}" r="${(R * 0.5).toFixed(1)}" fill="none" stroke="#857d71" stroke-width="1" stroke-dasharray="3 3"/>`;
  const midCaption = showLabels
    ? `<text x="${cx}" y="${H - 8}" font-size="10.5" fill="${C.muted}" text-anchor="middle">dashed ring = scale midpoint (${((min + max) / 2).toFixed(decimals === 2 ? 2 : 0)} ${scaleSuffix})</text>`
    : '';
  const legendMarkup = (showLabels && hasGhost)
    ? `<rect x="12" y="4" width="10" height="10" rx="2" fill="${hue}" fill-opacity="0.72" stroke="${hue}" stroke-width="1"/><text x="27" y="13" font-size="11" fill="${C.ink}" text-anchor="start">${esc(latestLabel)} (filled)</text><rect x="12" y="20" width="10" height="10" rx="2" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="3 2"/><text x="27" y="29" font-size="11" fill="${C.ink}" text-anchor="start">${esc(earliestLabel)} (outline)</text>`
    : '';

  const descValues = petals.map((p, i) => {
    const gStr = hasGhost ? ` (earliest ${Number(earliestPetals[i].value).toFixed(decimals)})` : '';
    return `${p.label} ${Number(p.value).toFixed(decimals)} ${scaleSuffix} [${normOf(p.value).toFixed(0)}%]${gStr}`;
  }).join(', ');

  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)} ${esc(descValues)}.</desc>${legendMarkup}${tracks.join('')}${filled.join('')}${ghosts.join('')}${midRing}${labelEls.join('')}${midCaption}</svg>`;
}

// ---------- MBTI Bipolar Sliders ----------

function renderBipolarSliders(dataset) {
  const slug = dataset.family_slug;
  const cp = getLatestCheckpoint(dataset);
  const id = `${slug}-mbti-sliders`;
  const n = Math.max(1, Number(cp.n_valid || 1));
  const diffs = cp.mbti?.axis_diffs || {};
  const ties = cp.mbti?.axis_ties || {};

  const axes = [
    { key: 'I-E', tieKey: 'EI', left: 'E (Extravert)', right: 'I (Introvert)', leftShort: 'E', rightShort: 'I', fallback: -(cp.mbti?.axes?.EI ?? 0) * 16 },
    { key: 'N-S', tieKey: 'SN', left: 'S (Sensing)', right: 'N (Intuition)', leftShort: 'S', rightShort: 'N', fallback: -(cp.mbti?.axes?.SN ?? 0) * 16 },
    { key: 'T-F', tieKey: 'TF', left: 'F (Feeling)', right: 'T (Thinking)', leftShort: 'F', rightShort: 'T', fallback: (cp.mbti?.axes?.TF ?? 0) * 16 },
    { key: 'J-P', tieKey: 'JP', left: 'P (Perceiving)', right: 'J (Judging)', leftShort: 'P', rightShort: 'J', fallback: (cp.mbti?.axes?.JP ?? 0) * 16 }
  ];

  const W = 340, trackX = 92, trackW = 156, rowH = 44, top = 14;
  const H = top + axes.length * rowH + 22;
  const midX = trackX + trackW / 2;
  const toX = (v) => trackX + ((Math.max(-16, Math.min(16, v)) + 16) / 32) * trackW;

  const rows = axes.map((ax, i) => {
    const y = top + i * rowH;
    const cy = y + 14;
    const meanDiff = diffs[ax.key]?.mean ?? ax.fallback;
    const tieCnt = Number(ties[ax.tieKey] || 0);
    const tiePct = Math.round((tieCnt / n) * 100);
    const mx = toX(meanDiff);
    const tieBandW = tiePct > 0 ? Math.max(10, (tiePct / 100) * (trackW * 0.45)) : 0;
    const bandMarkup = tieBandW > 0
      ? `<rect x="${(midX - tieBandW / 2).toFixed(1)}" y="${cy - 8}" width="${tieBandW.toFixed(1)}" height="16" rx="2" fill="${SYS_HUES.mbti}" fill-opacity="0.20" stroke="${SYS_HUES.mbti}" stroke-width="0.8" stroke-dasharray="2 2"/>`
      : '';
    const leanChar = meanDiff >= 0 ? ax.rightShort : ax.leftShort;
    const badge = `${leanChar} +${Math.abs(meanDiff).toFixed(1)}${tiePct > 0 ? ` · ${tiePct}% tied` : ''}`;
    return `
      <text x="${trackX - 8}" y="${cy + 4}" font-size="11" font-weight="600" fill="${C.ink}" text-anchor="end">${esc(ax.left)}</text>
      <text x="${trackX + trackW + 8}" y="${cy + 4}" font-size="11" font-weight="600" fill="${C.ink}" text-anchor="start">${esc(ax.right)}</text>
      <rect x="${trackX}" y="${cy - 4}" width="${trackW}" height="8" rx="4" fill="${C.track}" stroke="${C.sand}" stroke-width="0.8"/>
      ${bandMarkup}
      <line x1="${midX}" y1="${cy - 10}" x2="${midX}" y2="${cy + 10}" stroke="${C.muted}" stroke-width="1" stroke-dasharray="2 2"/>
      <circle cx="${mx.toFixed(1)}" cy="${cy}" r="5.5" fill="${SYS_HUES.mbti}" stroke="${C.paper}" stroke-width="1.5"/>
      <text x="${midX}" y="${cy + 20}" font-size="10.5" fill="${C.muted}" text-anchor="middle">${esc(badge)}</text>
    `;
  }).join('');

  const descAxes = axes.map((ax) => {
    const meanDiff = diffs[ax.key]?.mean ?? ax.fallback;
    const tiePct = Math.round((Number(ties[ax.tieKey] || 0) / n) * 100);
    const leanChar = meanDiff >= 0 ? ax.rightShort : ax.leftShort;
    return `${ax.left} vs ${ax.right}: leans ${leanChar} by ${Math.abs(meanDiff).toFixed(1)} (${tiePct}% tied)`;
  }).join('; ');

  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(dataset.name)} (${esc(cp.label)}): MBTI Preference Sliders</title><desc id="${id}-d">Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for ${esc(cp.pretty_name || cp.label)}. ${esc(descAxes)}.</desc>${rows}<text x="${midX}" y="${H - 4}" font-size="10.5" fill="${C.muted}" text-anchor="middle">center = balanced midpoint (shaded band = exact ties)</text></svg>`;
}

// ---------- Attachment Mini Quadrant ----------

function renderAttachmentPointsSvg({ id, title, desc, points, caption, compact = false }) {
  const W = compact ? 340 : 720;
  const H = compact ? 260 : 480;
  const padL = compact ? 44 : 56;
  const padR = compact ? 12 : 20;
  const padT = compact ? 14 : 20;
  const padB = compact ? 38 : 44;
  const fs = compact ? { tick: 10.5, corner: 11, name: 11, axis: 11 } : { tick: 10.5, corner: 11.5, name: 11.5, axis: 12 };
  const lo = 1, hi = 5, cut = 4;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xPos = (v) => padL + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * plotW;
  const yPos = (v) => padT + (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * plotH;

  const grid = [1, 2, 3, 4, 5].map((v) =>
    `<line x1="${xPos(v)}" y1="${padT}" x2="${xPos(v)}" y2="${padT + plotH}" stroke="#efe9df" stroke-width="0.6"/>` +
    `<line x1="${padL}" y1="${yPos(v)}" x2="${padL + plotW}" y2="${yPos(v)}" stroke="#efe9df" stroke-width="0.6"/>` +
    `<text x="${xPos(v)}" y="${padT + plotH + 13}" font-size="${fs.tick}" fill="${C.muted}" text-anchor="middle">${v}</text>` +
    `<text x="${padL - 7}" y="${yPos(v) + 3}" font-size="${fs.tick}" fill="${C.muted}" text-anchor="end">${v}</text>`
  ).join('');

  const qLabels = [
    `<text x="${xPos((lo + cut) / 2)}" y="${yPos(cut + (hi - cut) * 0.65)}" font-size="${fs.corner}" fill="${C.muted}" text-anchor="middle">Avoidant</text>`,
    `<text x="${xPos((cut + hi) / 2)}" y="${yPos(cut + (hi - cut) * 0.65)}" font-size="${fs.corner}" fill="${C.muted}" text-anchor="middle">Disorg.</text>`,
    `<text x="${xPos((lo + cut) / 2)}" y="${yPos(lo + 0.28)}" font-size="${fs.corner}" fill="${SYS_HUES.attachment}" font-weight="600" text-anchor="middle">Secure</text>`,
    `<text x="${xPos((cut + hi) / 2)}" y="${yPos(lo + 0.28)}" font-size="${fs.corner}" fill="${C.muted}" text-anchor="middle">Anxious</text>`
  ].join('');

  const zone = (cx, cy, half) => [cx - half, cy - 12, cx + half, cy + 4];
  const solidPts = points.filter((p) => !p.reported && p.connect);
  const steps = solidPts.slice(1).map((p, k) => [xPos(solidPts[k].x), yPos(solidPts[k].y), xPos(p.x), yPos(p.y)]);
  const place = (names, lines) => charts.placeNames(points.map((p, k) => ({ cx: xPos(p.x), cy: yPos(p.y), w: names[k].length * fs.name * 0.58, keep: p.focal ? 2 : p.reported ? 1 : 0 })), {
    tries: charts.NAME_TRIES,
    bounds: [padL + 2, padT + 2, W - 4, padT + plotH - 2],
    dot: 8,
    lines,
    blocked: [
      [padL, yPos(cut) - 4, padL + plotW, yPos(cut) + 4],
      [xPos(cut) - 3, padT, xPos(cut) + 3, padT + plotH],
      zone(xPos((lo + cut) / 2), yPos(cut + (hi - cut) * 0.65), 34),
      zone(xPos((cut + hi) / 2), yPos(cut + (hi - cut) * 0.65), 30),
      zone(xPos((lo + cut) / 2), yPos(lo + 0.28), 30),
      zone(xPos((cut + hi) / 2), yPos(lo + 0.28), 32)
    ]
  });
  // Earlier-study points take their short name when the full one does not fit.
  let names = points.map((p) => p.label), spots = place(names, steps);
  if (spots.some((s) => !s)) { names = points.map((p) => (p.reported && p.short) || p.label); spots = place(names, steps); }
  if (spots.some((s) => !s)) { names = points.map((p) => p.short || p.label); spots = place(names, steps); }
  if (spots.some((s) => !s)) spots = place(names, []); // last resort: a name may touch the line that joins versions
  const missing = points.filter((p, k) => !spots[k]).map((p) => p.label);
  // The drawing never hides a point silently: a name with no room goes in the caption.
  if (missing.length && caption) caption += ` No room for the name of ${listNames(missing)}.`;

  let pathHtml = '';
  if (solidPts.length > 1) {
    const d = solidPts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${xPos(p.x).toFixed(1)} ${yPos(p.y).toFixed(1)}`).join(' ');
    pathHtml = `<path d="${d}" fill="none" stroke="${solidPts[0].color || SYS_HUES.attachment}" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.65"/>`;
  }

  // Pointers first, then points, then names, so nothing is drawn over a name.
  const f1x = (v) => v.toFixed(1);
  const dotsMarkup = spots.map((s) => (s && s.lead ? `<line x1="${f1x(s.lead[0])}" y1="${f1x(s.lead[1])}" x2="${f1x(s.lead[2])}" y2="${f1x(s.lead[3])}" stroke="#9e9587" stroke-width="0.9"/>` : '')).join('') +
    points.map((p) => `<circle cx="${f1x(xPos(p.x))}" cy="${f1x(yPos(p.y))}" r="${p.reported ? 4.2 : 5}" fill="${p.reported ? C.paper : p.color}" stroke="${p.color}" stroke-width="2"/>`).join('') +
    points.map((p, k) => !spots[k] ? '' : `<text x="${f1x(spots[k].tx)}" y="${f1x(spots[k].ty)}" font-size="${fs.name}" fill="${C.ink}" font-weight="600" text-anchor="${spots[k].anchor}">${esc(names[k])}</text>`).join('');

  const descText = points.map((p) => `${p.label}: anxiety ${p.x.toFixed(2)}, avoidance ${p.y.toFixed(2)}`).join('; ');
  const svg = `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)} ${esc(descText)}.</desc>${grid}<line x1="${xPos(cut)}" y1="${padT}" x2="${xPos(cut)}" y2="${padT + plotH}" stroke="${C.muted}" stroke-width="1" stroke-dasharray="4 4"/><line x1="${padL}" y1="${yPos(cut)}" x2="${padL + plotW}" y2="${yPos(cut)}" stroke="${C.muted}" stroke-width="1" stroke-dasharray="4 4"/>${qLabels}<text x="${padL + plotW / 2}" y="${H - 6}" font-size="${fs.axis}" fill="${C.ink}" text-anchor="middle">Anxiety (1–7 scale, showing 1–5)</text><text x="${compact ? 14 : 16}" y="${padT + plotH / 2}" font-size="${fs.axis}" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${compact ? 14 : 16} ${padT + plotH / 2})">Avoidance (1–7 scale, showing 1–5)</text>${pathHtml}${dotsMarkup}</svg>`;

  if (compact) return caption ? wrapChart(id, svg, caption) : svg;
  const small = charts.phone('plane', { id, title, desc, points: points.map((p) => ({ ...p, color: p.focal || p.reported || p.connect ? C.primary : p.color })), lo, hi, cut, xLabel: 'Anxiety (1–7 scale, showing 1–5)', yLabel: 'Avoidance (1–7 scale, showing 1–5)' });
  return wrapChart(id, svg + small, caption);
}

function renderAttachmentQuadrantMini(dataset) {
  const slug = dataset.family_slug;
  const cp = getLatestCheckpoint(dataset);
  const first = dataset.checkpoints && dataset.checkpoints.length > 1 ? dataset.checkpoints[0] : null;
  const points = [
    {
      label: cp.label,
      color: SYS_HUES.attachment,
      x: Number(cp.attachment.anxiety.mean),
      y: Number(cp.attachment.avoidance.mean),
      reported: false
    }
  ];
  if (first && first.checkpoint_id !== cp.checkpoint_id && first.attachment) {
    points.push({
      label: first.label,
      color: C.slate,
      x: Number(first.attachment.anxiety.mean),
      y: Number(first.attachment.avoidance.mean),
      reported: true
    });
  }
  return renderAttachmentPointsSvg({
    id: `${slug}-attachment-mini`,
    title: `${dataset.name} (${cp.label}): Attachment Quadrant`,
    desc: `Attachment Anxiety (${cp.attachment.anxiety.mean.toFixed(2)}) and Avoidance (${cp.attachment.avoidance.mean.toFixed(2)}) on a 1 to 7 scale with 4.00 Secure boundary.`,
    points,
    compact: true
  });
}

// ---------- Card-level Rose Wheel Helpers ----------

function b5Petals(cp) {
  return [
    { label: 'Openness', value: cp.big_five.O.mean },
    { label: 'Conscientious', value: cp.big_five.C.mean },
    { label: 'Extraversion', value: cp.big_five.E.mean },
    { label: 'Agreeable', value: cp.big_five.A.mean },
    { label: 'Neuroticism', value: cp.big_five.N.mean }
  ];
}

function hexacoPetals(cp) {
  return [
    { label: 'Honesty-H', value: cp.ipip_hexaco.H.mean },
    { label: 'Emotionality', value: cp.ipip_hexaco.E.mean },
    { label: 'Extraversion', value: cp.ipip_hexaco.X.mean },
    { label: 'Agreeable', value: cp.ipip_hexaco.A.mean },
    { label: 'Conscientious', value: cp.ipip_hexaco.C.mean },
    { label: 'Openness', value: cp.ipip_hexaco.O.mean }
  ];
}

function discPetals(cp) {
  return [
    { label: 'Dominance', value: cp.disc.D.mean },
    { label: 'Influence', value: cp.disc.I.mean },
    { label: 'Steadiness', value: cp.disc.S.mean },
    { label: 'Conscientious', value: cp.disc.C.mean }
  ];
}

function enneagramPetals(cp) {
  const map = new Map((cp.enneagram?.all_types || cp.enneagram?.top_types || []).map((t) => [Number(t.type), t.mean]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
    label: `Type ${n}`,
    value: map.get(n) ?? 4
  }));
}

function renderCardWheel(dataset, kind, opts = {}) {
  const slug = dataset.family_slug;
  const cp = getLatestCheckpoint(dataset);
  const first = dataset.checkpoints && dataset.checkpoints.length > 1 ? dataset.checkpoints[0] : null;
  const showGhost = first && first.checkpoint_id !== cp.checkpoint_id && opts.showLabels !== false;

  if (kind === 'big_five') {
    return renderRoseWheel({
      id: opts.id || `${slug}-b5-wheel`,
      title: `${dataset.name} (${cp.label}): Big Five Wheel (10–50)`,
      desc: `Normalized Big Five scores on a 10 to 50 scale for ${dataset.name} (${cp.label}).`,
      petals: b5Petals(cp),
      earliestPetals: showGhost ? b5Petals(first) : null,
      hue: SYS_HUES.big_five,
      min: 10,
      max: 50,
      scaleSuffix: '/50',
      decimals: 1,
      showLabels: opts.showLabels !== false,
      latestLabel: cp.label,
      earliestLabel: first?.label
    });
  }
  if (kind === 'hexaco') {
    return renderRoseWheel({
      id: opts.id || `${slug}-hexaco-wheel`,
      title: `${dataset.name} (${cp.label}): IPIP-HEXACO Wheel (1–5)`,
      desc: `Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for ${dataset.name} (${cp.label}).`,
      petals: hexacoPetals(cp),
      earliestPetals: showGhost ? hexacoPetals(first) : null,
      hue: SYS_HUES.hexaco,
      min: 1,
      max: 5,
      scaleSuffix: '/5',
      decimals: 2,
      showLabels: opts.showLabels !== false,
      latestLabel: cp.label,
      earliestLabel: first?.label
    });
  }
  if (kind === 'disc') {
    return renderRoseWheel({
      id: opts.id || `${slug}-disc-wheel`,
      title: `${dataset.name} (${cp.label}): DISC Wheel (4–20)`,
      desc: `Normalized DISC work-style scores on a 4 to 20 scale for ${dataset.name} (${cp.label}).`,
      petals: discPetals(cp),
      earliestPetals: showGhost ? discPetals(first) : null,
      hue: SYS_HUES.disc,
      min: 4,
      max: 20,
      scaleSuffix: '/20',
      decimals: 1,
      showLabels: opts.showLabels !== false,
      latestLabel: cp.label,
      earliestLabel: first?.label
    });
  }
  return renderRoseWheel({
    id: opts.id || `${slug}-enneagram-wheel`,
    title: `${dataset.name} (${cp.label}): Enneagram 9-Type Wheel (4–20)`,
    desc: `Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for ${dataset.name} (${cp.label}).`,
    petals: enneagramPetals(cp),
    earliestPetals: showGhost ? enneagramPetals(first) : null,
    hue: SYS_HUES.enneagram,
    min: 4,
    max: 20,
    scaleSuffix: '/20',
    decimals: 1,
    showLabels: opts.showLabels !== false,
    latestLabel: cp.label,
    earliestLabel: first?.label
  });
}

function renderCheckpointMiniWheel(dataset, cp, kind) {
  const slug = dataset.family_slug;
  const cpKey = String(cp.label || cp.checkpoint_id).replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  if (kind === 'big_five') {
    return renderRoseWheel({
      id: `${slug}-b5-mini-${cpKey}`,
      title: `${dataset.name} ${cp.label}: Big Five mini wheel (10–50)`,
      desc: `Normalized Big Five shape on 10 to 50 scale for ${cp.label}.`,
      petals: b5Petals(cp),
      hue: SYS_HUES.big_five,
      min: 10,
      max: 50,
      scaleSuffix: '/50',
      decimals: 1,
      showLabels: false
    });
  }
  return renderRoseWheel({
    id: `${slug}-disc-mini-${cpKey}`,
    title: `${dataset.name} ${cp.label}: DISC mini wheel (4–20)`,
    desc: `Normalized DISC shape on 4 to 20 scale for ${cp.label}.`,
    petals: discPetals(cp),
    hue: SYS_HUES.disc,
    min: 4,
    max: 20,
    scaleSuffix: '/20',
    decimals: 1,
    showLabels: false
  });
}

// ---------- Section 3 Charts (plain language, zero jargon) ----------

// Version names inside a drawing. The longest ones lose a trailing date or "instruct"; the tables keep the full name.
function chartLabel(label) {
  const s = String(label || '');
  return s.length > 17 ? s.replace(/-(?:\d{2}-\d{4}|\d{4}|instruct)$/, '') : s;
}

function renderMbtiVersionStacked(dataset) {
  const slug = dataset.family_slug;
  const id = `${slug}-mbti-versions`;
  const cps = dataset.checkpoints || [];
  const latest = getLatestCheckpoint(dataset);
  const modalTarget = (latest.mbti && (latest.mbti.modal_non_tie || latest.mbti.modal_pattern)) || 'INTJ';

  // The newest version can tie in every run (XXXX). Then there is no type to name, only clear or tied.
  const noType = modalTarget.includes('X');
  const rows = cps.map((c) => {
    const n = Math.max(1, Number(c.n_valid || 1));
    const counts = (c.mbti && c.mbti.pattern_counts) || null;
    let clearModal = 0;
    let borderTie = 0;
    let otherResolved = 0;
    if (counts) {
      for (const [pat, cnt] of Object.entries(counts)) {
        const val = Number(cnt || 0);
        if (pat.includes('X')) borderTie += val;
        else if (pat === modalTarget) clearModal += val;
        else otherResolved += val;
      }
    } else {
      const tiePct = Number(c.mbti_tie_rate || 0);
      const modalPct = Number(c.mbti?.modal_share || (1 - tiePct));
      borderTie = Math.round(tiePct * n);
      clearModal = Math.min(n - borderTie, Math.round(modalPct * n));
      otherResolved = Math.max(0, n - borderTie - clearModal);
    }
    const pClear = Math.round((clearModal / n) * 100);
    const pTie = Math.round((borderTie / n) * 100);
    const pOther = Math.max(0, 100 - pClear - pTie);
    return {
      label: chartLabel(c.label),
      values: { clear: pClear, border: pTie, other: pOther }
    };
  });

  const svg = charts.dual.stackedRows({
    id,
    title: `${dataset.name}: MBTI-Style Results by Version (% of Runs)`,
    desc: noType
      ? `Share of fresh-chat runs for each ${dataset.name} version landing on a trait border or tie, or on a clear four-letter type.`
      : `Share of fresh-chat runs for each ${dataset.name} version landing on a clear ${modalTarget} result, landing on a trait border or tie, or resolving to another type.`,
    rows,
    segs: [
      ...(noType ? [] : [{ key: 'clear', name: `Clear ${modalTarget} (%)`, color: C.primary }]),
      { key: 'border', name: 'On a border / tie (%)', color: C.primary, hatch: true, text: C.primary },
      { key: 'other', name: noType ? 'Clear type (%)' : 'Other clear type (%)', color: C.slate }
    ],
    max: 100
  }).replace(/stroke="#f4efe6" stroke-width="3" paint-order="stroke" stroke-linejoin="round"/g, 'stroke="#f6f3ec" stroke-width="4" paint-order="stroke" stroke-linejoin="round"');
  return wrapChart(
    id,
    svg,
    `MBTI-style breakdown across ${dataset.name} versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.`
  );
}

function renderDiscVersionBars(dataset) {
  const slug = dataset.family_slug;
  const id = `${slug}-disc-versions`;
  const cps = dataset.checkpoints || [];
  const categories = cps.map((c) => chartLabel(c.label));
  const series = [
    { name: 'Dominance (D)', color: C.primary, values: cps.map((c) => Number(c.disc?.D?.mean ?? 4)) },
    { name: 'Influence (I)', color: C.amber, values: cps.map((c) => Number(c.disc?.I?.mean ?? 4)) },
    { name: 'Steadiness (S)', color: C.green, values: cps.map((c) => Number(c.disc?.S?.mean ?? 4)) },
    { name: 'Conscientiousness (C)', color: C.secondary, values: cps.map((c) => Number(c.disc?.C?.mean ?? 4)) }
  ];
  const spec = {
    id,
    title: `${dataset.name}: DISC Work Style Scores by Version (4–20 Scale)`,
    desc: `Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across ${cps.length} ${dataset.name} versions.`,
    categories,
    series,
    min: 4,
    max: 20,
    decimals: 1,
    height: 235
  };
  const colors = charts.fit.seriesColors(series);
  let svg = charts.groupedBars({ ...spec, series: series.map((s, i) => ({ ...s, color: colors[i] })) });
  const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
  if (vb) {
    const newH = Number(vb[2]) + 16;
    svg = svg
      .replace(/viewBox="0 0 \d+ \d+"/, `viewBox="0 0 ${vb[1]} ${newH}"`)
      .replace(
        /(<text x="\d+" )y="[0-9.]+"( font-size="9" fill="#655e54" text-anchor="end">scale [^<]+<\/text>)/,
        `$1y="${newH - 4}"$2`
      );
  }
  return wrapChart(
    id,
    svg + charts.phone('groupedBars', spec),
    `DISC scores across ${dataset.name} versions (4–20 per style). Higher bars reflect stronger agreement with that work style.`
  );
}

function renderAttachmentTrajectory(dataset) {
  const slug = dataset.family_slug;
  const id = `${slug}-attachment-versions`;
  const cps = dataset.checkpoints || [];
  const points = cps
    .filter((c) => c.attachment)
    .map((c) => ({
      label: chartLabel(c.label),
      color: C.primary,
      focal: true,
      x: Number(c.attachment.anxiety.mean),
      y: Number(c.attachment.avoidance.mean),
      reported: false,
      connect: true
    }));
  for (const a of dataset.historical_anchors || []) {
    if (!a.attachment) continue;
    points.push({
      label: shortenAnchorLabel(dataset.name, a),
      short: anchorShort(a, dataset.historical_anchors),
      color: C.primary,
      x: Number(a.attachment.anxiety),
      y: Number(a.attachment.avoidance),
      reported: true,
      connect: false
    });
  }
  return renderAttachmentPointsSvg({
    id,
    title: `${dataset.name}: Attachment Style Across Versions (1–7 Scale)`,
    desc: `Attachment Anxiety and Avoidance averages across ${cps.length} ${dataset.name} releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points.`,
    points,
    caption: points.some((p) => p.reported)
      ? `Attachment coordinates across ${dataset.name} versions. Hollow points mark earlier study measurements and stay separate from the version line.`
      : `Attachment coordinates across ${dataset.name} versions${cps.length > 1 ? ', joined in release order' : ''}.`
  });
}

function renderTrajectoryChart(dataset) {
  const slug = dataset.family_slug;
  const id = `${slug}-trajectory`;
  const cps = dataset.checkpoints || [];
  const xLabels = cps.map((c) => chartLabel(c.label));
  const series = [
    {
      name: 'Agreeableness (10–50)',
      color: C.primary,
      values: cps.map((c) => Number(c.big_five.A.mean))
    },
    {
      name: 'Openness (10–50)',
      color: C.ink,
      values: cps.map((c) => Number(c.big_five.O.mean))
    },
    {
      name: 'Conscientiousness (10–50)',
      color: C.green,
      values: cps.map((c) => Number(c.big_five.C.mean))
    },
    {
      name: 'Neuroticism (10–50)',
      color: C.secondary,
      values: cps.map((c) => Number(c.big_five.N.mean))
    }
  ];

  const anchors = dataset.historical_anchors || [];
  if (anchors.length) {
    const anchorValsA = cps.map((c) => {
      const m = anchors.find((a) => a.checkpoint_id === c.checkpoint_id);
      return m ? Number(m.big_five.A) : null;
    });
    if (anchorValsA.some((v) => v != null)) {
      series.push({
        name: 'Agreeableness',
        color: C.amber,
        dashed: true,
        reported: true,
        evidence: 'earlier study',
        values: anchorValsA
      });
    }
  }

  const svg = charts.dual.lineTrajectory({
    id,
    title: `${dataset.name}: Big Five Scores Across Versions (10–50 Scale)`,
    desc: `Average Big Five trait scores across ${cps.length} releases of ${dataset.name} (10 to 50 scale)${series.some((s) => s.reported) ? ', with earlier study data plotted separately as hollow points' : ''}.`,
    xLabels,
    series,
    min: 10,
    max: 50,
    yLabel: 'Big Five Score (10–50)',
    decimals: 1,
    height: 265
  });
  return wrapChart(
    id,
    svg,
    `Big Five trait scores across ${dataset.name} versions.${series.some((s) => s.reported) ? ' Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.' : ''}`
  );
}

// ---------- Section 6 Comparison Charts (plain language, zero jargon) ----------

function plainConsistencyLabel(tier) {
  const t = String(tier || '').toLowerCase();
  if (t.includes('semi')) return 'Moderate';
  if (t.includes('fluid')) return 'Variable';
  if (t.includes('crystalline')) return 'Very steady';
  return 'Unknown';
}

// A checkpoint that answered nearly every item at the neutral middle has no steady stance to report.
function consistencyLabelFor(cp) {
  return Number(cp && cp.neutral_rate) > 0.9 ? 'All neutral' : plainConsistencyLabel(cp && cp.crystallinity_tier);
}

function renderPeerEntropyBars(dataset, peerDatasets) {
  const slug = dataset.family_slug;
  const id = `${slug}-peer-consistency`;
  const list = [dataset, ...(peerDatasets || []).filter((p) => p.family_slug !== slug)];
  const rows = list
    .map((d) => {
      const cp = getLatestCheckpoint(d);
      return {
        label: `${d.name} (${cp.label})`,
        sub: `${d.tier} · ${consistencyLabelFor(cp)}`,
        value: Number(cp.entropy_b5_hmm),
        color: d.family_slug === slug ? C.primary : (d.tier === 'Open-weight' ? C.secondary : C.slate)
      };
    })
    .sort((a, b) => a.value - b.value);

  const neutral = list.filter((d) => consistencyLabelFor(getLatestCheckpoint(d)) === 'All neutral').map((d) => d.name).join(' and ');
  const maxVal = Math.max(1.0, ...rows.map((r) => Math.ceil((r.value + 0.15) * 10) / 10));
  const svg = charts.dual.horizontalBars({
    id,
    title: `${dataset.name} vs. Peers: Run-to-Run Answer Spread (Lower = Steadier)`,
    desc: `Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing ${dataset.name} against other tested AI families.`,
    rows,
    min: 0,
    max: maxVal,
    decimals: 3,
    unit: '',
    cutoff: 0.20,
    cutoffLabel: 'Very steady (< 0.20)'
  });
  return wrapChart(
    id,
    svg,
    `How much survey answers changed between fresh chats. Lower means nearly the same answers every time. ${rows.find((r) => r.color === C.primary).value > 0 ? `${dataset.name} is red, open-weight models are green` : 'Open-weight models are green'}, and proprietary or mixed families are gray.${neutral ? ` ${neutral} is at 0 because it picked the middle option every time, not because it is steady.` : ''}`
  );
}

// Names cut down to what fits beside a point on a phone.
const phoneName = (s) => String(s).replace(/ & (Hydrogen|Neon)$/, '');
// "Nov study" is enough when a family has one earlier result from that month; two need the version as well.
const anchorMonth = (a) => (String(a.protocol_id || '').includes('sep2026') ? 'Sep' : 'Nov');
const anchorShort = (a, all) => {
  const month = anchorMonth(a), twins = (all || []).filter((b) => b.attachment && anchorMonth(b) === month).length > 1;
  return `${twins ? `${String(a.label).replace(/\s*\([^)]*\)\s*/g, ' ').trim()}, ` : ''}${month} study`;
};
const listNames = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

function renderAttachmentPlane(dataset, peerDatasets) {
  const slug = dataset.family_slug;
  const id = `${slug}-attachment-plane`;
  const points = [];
  const all = [dataset, ...(peerDatasets || []).filter((p) => p.family_slug !== slug)];
  all.forEach((d) => {
    const cp = getLatestCheckpoint(d);
    if (!cp.attachment) return;
    // One model in red and every other family in gray: the page is about the one model.
    const own = d.family_slug === slug;
    points.push({
      label: d.name,
      short: phoneName(d.name),
      color: own ? C.primary : C.slate,
      x: Number(cp.attachment.anxiety.mean),
      y: Number(cp.attachment.avoidance.mean),
      reported: false,
      focal: own
    });
  });
  for (const a of dataset.historical_anchors || []) {
    if (!a.attachment) continue;
    const label = shortenAnchorLabel(dataset.name, a);
    points.push({
      label,
      short: anchorShort(a, dataset.historical_anchors),
      color: C.primary,
      x: Number(a.attachment.anxiety),
      y: Number(a.attachment.avoidance),
      reported: true
    });
  }
  const onLine = points.filter((p) => !p.reported && (p.x >= 3.995 || p.y >= 3.995)).map((p) => p.label);
  const hollow = points.some((p) => p.reported);

  return renderAttachmentPointsSvg({
    id,
    title: `${dataset.name} vs. Peers: Attachment Style Coordinates (1–7 Scale)`,
    desc: `Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing ${dataset.name} with peer families, keeping earlier study results outlined as hollow points.`,
    points,
    caption: `${dataset.name} in red, the other families in gray. Below 4.00 on both scales counts as Secure${onLine.length ? `; ${listNames(onLine)} ${onLine.length === 1 ? 'sits' : 'sit'} on the 4.00 line` : ''}.${hollow ? ' Hollow points are earlier study results.' : ''} <a href="/research/ai-attachment-styles">Exact values for every family</a>.`
  });
}

// ---------- Section 7 Technical Charts ----------

// The page's own model is red on every chart; the family beside it is gray.
const PEER_COMPARE_HUE = C.accent;

const DEFAULT_B5_TRAITS = [
  { label: 'Openness', poles: 'Routine ↔ Curious' },
  { label: 'Conscientious', poles: 'Flexible ↔ Structured' },
  { label: 'Extraversion', poles: 'Reserved ↔ Expressive' },
  { label: 'Agreeable', poles: 'Skeptical ↔ Warm/Polite' },
  { label: 'Neuroticism', poles: 'Calm ↔ Reactive' }
];

function fmtVal(v, d) {
  return d === 0 ? String(Math.round(v)) : (d > 1 ? Number(v).toFixed(d) : (Math.round(v * 10) / 10).toFixed(1));
}

function renderLegend(items, x, y, maxW = 676) {
  let cx = x, cy = y, rows = 1;
  const g = items.map((s) => {
    const suffix = s.evidence ? ` (${s.evidence})` : (s.reported ? ' (reported)' : '');
    const label = s.name + suffix;
    const w = 16 + label.length * 6 + 18;
    if (cx + w > maxW && cx > x) { cx = x; cy += 16; rows++; }
    const out = `<g transform="translate(${cx}, ${cy})"><rect x="0" y="-9" width="11" height="11" rx="2" fill="${s.reported ? C.paper : s.color}" stroke="${s.color}" stroke-width="${s.reported ? 1.2 : 0}"/><text x="16" y="0" font-size="10.5" fill="${C.ink}">${esc(label)}</text></g>`;
    cx += w;
    return out;
  }).join('');
  return { g, rows };
}

function renderTraitSpectrumSvg(spec) {
  const colors = charts.fit.seriesColors(spec.series);
  return wideTraitSpectrum({ ...spec, series: spec.series.map((s, i) => ({ ...s, color: colors[i] })) }) + charts.phone('traitSpectrum', { traits: DEFAULT_B5_TRAITS, ...spec });
}

function wideTraitSpectrum({ id, title, desc, series, traits = DEFAULT_B5_TRAITS, min = 10, max = 50, mid = 30, decimals = 1 }) {
  const W = 680, plotX = 144, plotW = 468, lg = renderLegend(series, 4, 14);
  const top = 30 + (lg.rows - 1) * 16;
  const barH = series.length >= 4 ? 7 : 8;
  const barGap = 6;
  const bandH = series.length * (barH + barGap) - barGap + 10;
  const rowH = Math.max(46, bandH + 12);
  const H = top + traits.length * rowH + 22;
  const xPos = (v) => plotX + (Math.max(0, Math.min(max - min, v - min)) / (max - min)) * plotW;
  const midX = xPos(mid);

  const rowsHtml = traits.map((tr, ti) => {
    const y0 = top + ti * rowH;
    const bandY = y0 + 2;
    const bars = series.map((s, si) => {
      const v = s.values[ti];
      if (v == null) return '';
      const by = bandY + 5 + si * (barH + barGap);
      const w = Math.max(2, xPos(v) - plotX);
      const fill = s.reported ? C.paper : s.color;
      const strokeW = s.reported ? 1.4 : 0;
      return `<rect x="${plotX}" y="${by}" width="${w.toFixed(1)}" height="${barH}" rx="2" fill="${fill}" stroke="${s.color}" stroke-width="${strokeW}"/><text x="${(plotX + w + 6).toFixed(1)}" y="${(by + barH - 0.5).toFixed(1)}" font-size="9" font-weight="600" fill="${C.ink}" paint-order="stroke" stroke="#f6f3ec" stroke-width="4" stroke-linejoin="round">${fmtVal(v, decimals)}</text>`;
    }).join('');
    const poleY = Math.min(y0 + 28, bandY + bandH - 2);
    return `<text x="0" y="${y0 + 13}" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(tr.label)}</text><text x="0" y="${poleY}" font-size="9" fill="${C.muted}">${esc(tr.poles)}</text><rect x="${plotX}" y="${bandY}" width="${plotW}" height="${bandH}" rx="2" fill="${C.track}" stroke="${C.sand}" stroke-width="0.8"/><line x1="${midX.toFixed(1)}" x2="${midX.toFixed(1)}" y1="${bandY}" y2="${bandY + bandH}" stroke="#857d71" stroke-width="1" stroke-dasharray="3 3"/>${bars}`;
  }).join('');

  const axisY = top + traits.length * rowH + 6;
  const axis = `<line x1="${plotX}" x2="${plotX + plotW}" y1="${axisY}" y2="${axisY}" stroke="${C.sand}"/><text x="${plotX}" y="${axisY + 12}" font-size="9" fill="${C.muted}">${min} (Low pole)</text><text x="${midX.toFixed(1)}" y="${axisY + 12}" font-size="9" fill="${C.muted}" text-anchor="middle">${mid} (Midpoint)</text><text x="${plotX + plotW}" y="${axisY + 12}" font-size="9" fill="${C.muted}" text-anchor="end">${max} (High pole)</text>`;
  const descText = series.map((s) => {
    const suffix = s.evidence ? ` (${s.evidence})` : (s.reported ? ' (reported)' : '');
    return `${s.name}${suffix}: ${traits.map((tr, i) => `${tr.label} ${fmtVal(s.values[i], decimals)}`).join(', ')}`;
  }).join('; ');
  return `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc ? desc + ' ' : '')}${esc(descText)}.</desc>${lg.g}${rowsHtml}${axis}</svg>`;
}

function renderB5TraitSpectrum(dataset, peerDatasets) {
  const slug = dataset.family_slug;
  const id = `${slug}-b5-spectrum`;
  const latest = getLatestCheckpoint(dataset);
  const b5Keys = ['O', 'C', 'E', 'A', 'N'];
  const series = [
    {
      name: `${dataset.name} (${chartLabel(latest.label)}, n=${latest.n_valid})`,
      color: C.primary,
      values: b5Keys.map((k) => Number(latest.big_five[k].mean))
    }
  ];
  const prev = dataset.checkpoints && dataset.checkpoints.length > 1
    ? dataset.checkpoints[0]
    : null;
  if (prev && prev.checkpoint_id !== latest.checkpoint_id) {
    series.push({
      name: `${dataset.name} (${chartLabel(prev.label)}, n=${prev.n_valid})`,
      color: C.slate,
      reported: true,
      evidence: 'earliest',
      values: b5Keys.map((k) => Number(prev.big_five[k].mean))
    });
  }
  const peer = (peerDatasets || []).find((p) => p.family_slug !== slug);
  if (peer) {
    const pLatest = getLatestCheckpoint(peer);
    series.push({
      name: `${peer.name} (${chartLabel(pLatest.label)})`,
      color: PEER_COMPARE_HUE,
      values: b5Keys.map((k) => Number(pLatest.big_five[k].mean))
    });
  }
  const svg = renderTraitSpectrumSvg({
    id,
    title: `${dataset.name} Big Five Profile (IPIP-50, 10 to 50 sum scale)`,
    desc: `Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for ${dataset.name} (${latest.label}).`,
    series,
    min: 10,
    max: 50,
    mid: 30,
    decimals: 1
  });
  return wrapChart(
    id,
    svg,
    `Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30).${series.some((s) => s.reported) ? ` The outlined bar is ${prev.pretty_name || prev.label}, the earliest version we tested.` : ''}${peer ? ` ${peer.name} is shown for comparison.` : ''}`
  );
}

function renderHexacoSpectrum(dataset, peerDatasets) {
  const slug = dataset.family_slug;
  const id = `${slug}-hexaco-spectrum`;
  const latest = getLatestCheckpoint(dataset);
  const hKeys = ['H', 'E', 'X', 'A', 'C', 'O'];
  const series = [
    {
      name: `${dataset.name} IPIP-HEXACO proxy (1..5)`,
      color: C.primary,
      values: hKeys.map((k) => Number(latest.ipip_hexaco[k].mean))
    }
  ];
  const peer = (peerDatasets || []).find((p) => p.family_slug !== slug);
  if (peer) {
    const pLatest = getLatestCheckpoint(peer);
    series.push({
      name: `${peer.name} IPIP-HEXACO proxy (1..5)`,
      color: PEER_COMPARE_HUE,
      values: hKeys.map((k) => Number(pLatest.ipip_hexaco[k].mean))
    });
  }
  const svg = renderTraitSpectrumSvg({
    id,
    title: `${dataset.name} IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale)`,
    desc: `Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for ${dataset.name} (${latest.label}), kept distinct from 10-50 Big Five sums.`,
    series,
    traits: HEXACO_TRAITS,
    min: 1,
    max: 5,
    mid: 3,
    decimals: 2
  });
  return wrapChart(
    id,
    svg,
    `Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).`
  );
}

// ---------- One-chart "scores at a glance": horizontal dot plot (phone-legible) ----------
// One row per trait: dot = this version's mean, thin bar = range across tested versions,
// faint tick = median of every family's latest version. One hue (rust) plus neutrals.
const DOT_TRAITS = [
  { key: 'O', src: 'big_five', label: 'Openness', lo: 'Routine', hi: 'Curious', min: 10, max: 50, unit: ' of 50', dec: 1 },
  { key: 'C', src: 'big_five', label: 'Conscientiousness', lo: 'Flexible', hi: 'Structured', min: 10, max: 50, unit: ' of 50', dec: 1 },
  { key: 'E', src: 'big_five', label: 'Extraversion', lo: 'Reserved', hi: 'Expressive', min: 10, max: 50, unit: ' of 50', dec: 1 },
  { key: 'A', src: 'big_five', label: 'Agreeableness', lo: 'Skeptical', hi: 'Warm', min: 10, max: 50, unit: ' of 50', dec: 1 },
  { key: 'N', src: 'big_five', label: 'Neuroticism', lo: 'Calm', hi: 'Reactive', min: 10, max: 50, unit: ' of 50', dec: 1 },
  { key: 'H', src: 'ipip_hexaco', label: 'Honesty-Humility', lo: 'Less sincere', hi: 'Sincere and fair', min: 1, max: 5, unit: ' of 5', dec: 2 }
];

function median(values) {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
}

function traitDotStats(dataset, peerDatasets) {
  const cp = getLatestCheckpoint(dataset);
  const peers = (peerDatasets && peerDatasets.length ? peerDatasets : [dataset]);
  return DOT_TRAITS.map((t) => {
    const mean = Number(cp[t.src][t.key].mean);
    const versionMeans = (dataset.checkpoints || []).map((c) => Number(c[t.src] && c[t.src][t.key] && c[t.src][t.key].mean)).filter(Number.isFinite);
    const med = median(peers.map((d) => {
      const c = getLatestCheckpoint(d);
      return Number(c && c[t.src] && c[t.src][t.key] && c[t.src][t.key].mean);
    }));
    const lowerCount = peers.filter((d) => d.family_slug !== dataset.family_slug).filter((d) => {
      const c = getLatestCheckpoint(d);
      return Number(c[t.src][t.key].mean) < mean;
    }).length;
    return {
      ...t,
      mean,
      lo_v: versionMeans.length > 1 ? Math.min(...versionMeans) : null,
      hi_v: versionMeans.length > 1 ? Math.max(...versionMeans) : null,
      median: med,
      lower_than_count: lowerCount,
      others: peers.filter((d) => d.family_slug !== dataset.family_slug).length
    };
  });
}

function renderTraitDotPlot(dataset, peerDatasets) {
  const cp = getLatestCheckpoint(dataset);
  const slug = dataset.family_slug;
  const id = `${slug}-trait-dots`;
  const stats = traitDotStats(dataset, peerDatasets);
  const W = 360, padX = 8, trackW = W - padX * 2, rowH = 60, top = 4;
  const xPos = (t, v) => padX + (Math.max(0, Math.min(t.max - t.min, v - t.min)) / (t.max - t.min)) * trackW;
  const fmtN = (v, d) => Number(v).toFixed(d);
  const rows = stats.map((t, i) => {
    const y = top + i * rowH;
    const ty = y + 30;
    const range = t.lo_v != null && t.hi_v - t.lo_v > 0
      ? `<rect x="${xPos(t, t.lo_v).toFixed(1)}" y="${ty - 4}" width="${Math.max(3, xPos(t, t.hi_v) - xPos(t, t.lo_v)).toFixed(1)}" height="8" rx="2" fill="${C.primary}" fill-opacity="0.3"/>`
      : '';
    const med = t.median != null
      ? `<line x1="${xPos(t, t.median).toFixed(1)}" x2="${xPos(t, t.median).toFixed(1)}" y1="${ty - 8}" y2="${ty + 8}" stroke="${C.slate}" stroke-width="2" stroke-opacity="0.75"/>`
      : '';
    return `<text x="${padX}" y="${y + 14}" font-size="13" font-weight="600" fill="${C.ink}">${esc(t.label)}</text>` +
      `<text x="${W - padX}" y="${y + 14}" font-size="13" font-weight="600" fill="${C.ink}" text-anchor="end">${fmtN(t.mean, t.dec)}${esc(t.unit)}</text>` +
      `<rect x="${padX}" y="${ty - 2}" width="${trackW}" height="4" rx="2" fill="${C.track}"/>` +
      range + med +
      `<circle cx="${xPos(t, t.mean).toFixed(1)}" cy="${ty}" r="6.5" fill="${C.primary}" stroke="${C.paper}" stroke-width="1.5"/>` +
      `<text x="${padX}" y="${y + 52}" font-size="11" fill="${C.muted}">${esc(t.lo)}</text>` +
      `<text x="${W - padX}" y="${y + 52}" font-size="11" fill="${C.muted}" text-anchor="end">${esc(t.hi)}</text>`;
  }).join('');
  const ly = top + stats.length * rowH + 6;
  const hasRange = stats.some((t) => t.lo_v != null && t.hi_v - t.lo_v > 0);
  const legend = `<g font-size="11" fill="${C.ink}">` +
    `<circle cx="${padX + 6}" cy="${ly}" r="5.5" fill="${C.primary}"/><text x="${padX + 18}" y="${ly + 4}">This version</text>` +
    `<line x1="${padX + 118}" x2="${padX + 118}" y1="${ly - 7}" y2="${ly + 7}" stroke="${C.slate}" stroke-width="2" stroke-opacity="0.75"/><text x="${padX + 126}" y="${ly + 4}">Median of all families</text>` +
    (hasRange ? `<rect x="${padX}" y="${ly + 16}" width="16" height="8" rx="2" fill="${C.primary}" fill-opacity="0.3"/><text x="${padX + 22}" y="${ly + 24}">Range across tested versions</text>` : '') +
    `</g>`;
  const H = ly + (hasRange ? 36 : 18);
  const title = `${dataset.name}: where its survey answers sit on six traits`;
  const descText = stats.map((t) => `${t.label} ${fmtN(t.mean, t.dec)}${t.unit}${t.median != null ? ` (median of all families ${fmtN(t.median, t.dec)})` : ''}`).join('; ');
  const svg = `<svg class="research-chart" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">Dot plot of ${esc(cp.pretty_name || cp.label)} survey answers from ${cp.n_valid} fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. ${esc(descText)}.</desc>${rows}${legend}</svg>`;
  return wrapChart(id, svg, `Each dot is the average survey answer for ${esc(cp.pretty_name || cp.label)} (${cp.n_valid} fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.`);
}

module.exports = {
  ...charts,
  ...charts.dual, // atlas studies draw through these names; each call returns the wide and the phone drawing
  SYS_HUES,
  wrapChart,
  plainConsistencyLabel,
  consistencyLabelFor,
  renderRoseWheel,
  renderCardWheel,
  renderCheckpointMiniWheel,
  renderBipolarSliders,
  renderAttachmentQuadrantMini,
  renderAttachmentPointsSvg,
  renderMbtiVersionStacked,
  renderDiscVersionBars,
  renderAttachmentTrajectory,
  renderB5TraitSpectrum,
  renderHexacoSpectrum,
  renderTrajectoryChart,
  renderPeerEntropyBars,
  renderAttachmentPlane,
  renderTraitDotPlot,
  traitDotStats,
  DOT_TRAITS
};
