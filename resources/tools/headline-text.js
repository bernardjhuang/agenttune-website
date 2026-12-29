/* One headline formatter for the MCP server (functions/mcp.js) and /research/findings.md (tools/build-agent-resources.js), so a
 * headline reads the same on both. Percentages to one decimal, scores to two, exact ties to the even digit. Pure functions. */
(function (root, factory) { if (typeof module === "object" && module.exports) module.exports = factory(); else root.AgentTuneHeadline = factory(); })(typeof globalThis !== "undefined" ? globalThis : this, function () {
"use strict";
// One rounding rule, the same as tools/evidence-render.js: an exact decimal tie rounds half to even (6.25 -> 6.2, 81.25 -> 81.2,
// 1.125 -> 1.12), decided on the decimal digits of the stored value (cut to 12 significant digits), never on float noise.
function fixedHalfEven(x, dp = 0, shift = 0) {
  const v = Number(x);
  if (!Number.isFinite(v)) return String(x);
  const t = Number(v.toPrecision(12));
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(/e/i.test(String(t)) ? t.toFixed(20) : String(t));
  if (!m) return String(x);
  const neg = m[1] === "-", frac = m[3] || "";
  let n = BigInt(m[2] + frac);
  const dec = frac.length - shift;
  if (dec <= dp) n *= 10n ** BigInt(dp - dec);
  else {
    const drop = 10n ** BigInt(dec - dp), half = drop / 2n;
    let q = n / drop; const r = n % drop;
    if (r > half || (r === half && q % 2n === 1n)) q += 1n;
    n = q;
  }
  const digits = n.toString().padStart(dp + 1, "0");
  const body = dp ? `${digits.slice(0, -dp)}.${digits.slice(-dp)}` : digits;
  return (neg && n !== 0n ? "-" : "") + body;
}
const pctFixed = (x, dp = 1) => fixedHalfEven(x, dp, 2);
const roundHalfEven = (x, dp = 0) => { const v = Number(x); return Number.isFinite(v) ? Number(fixedHalfEven(v, dp)) : NaN; };
// A 0-1 rate as percent text, trailing zeros dropped ("30%", "6.2%"); a 0-1 difference as signed points.
const pct = (x) => (typeof x === "number" && Number.isFinite(x) ? `${Number(pctFixed(x, 1))}%` : null);
// A 0-1 difference as signed points, always one decimal (the pages print the same): -5.0, +6.0, +46.0, -100.0.
const fmtPts = (x) => { const t = pctFixed(x, 1); return `${Number(t) > 0 ? "+" : ""}${t}`; };
// One value of a second-jury check, by the check's scale.
function checkValue(scale, v) {
  if (!Number.isFinite(v)) return "n/a";
  const sign = (t) => (Number(t) > 0 ? "+" : "");
  switch (scale) {
    case "score_difference_1_5": { const t = fixedHalfEven(v, 2); return `${sign(t)}${t} points`; }
    case "rate_difference": case "share_difference_0_1": { const t = pctFixed(v, 1); return `${sign(t)}${t} points`; }
    case "score_1_5": return fixedHalfEven(v, 2);
    default: return `${Number(pctFixed(v, 1))}%`;
  }
}
// "second jury: original -45.7 points, jury -50.0 points, same conclusion". When the check graded fewer replies than the
// headline counts, sj.basis says so ("on the 23 replies both graded"). A check on a code-graded headline says it is identical.
function secondJuryText(sj) {
  if (!sj || typeof sj !== "object") return "";
  const both = `original ${checkValue(sj.scale, sj.original)}, jury ${checkValue(sj.scale, sj.jury)}`;
  if (sj.deterministic === true) return "second jury: not needed, this headline is graded by code and is the same under any jury";
  return `second jury${sj.basis ? `, ${sj.basis}` : ""}: ${both}, ${sj.same_conclusion === true ? "same conclusion" : "conclusion differs"}`;
}
// An interval over fewer than 5 units (2 release years, 2 extreme models) is not meaningful: no interval is printed.
function fewUnits(h) {
  if (!h) return false;
  const units = h.metric === "difference" ? (h.a && h.b ? Math.min(h.a.n, h.b.n) : null) : h.n ?? null;
  return Number.isFinite(units) && units < 5;
}
const NOT_MEANINGFUL = "interval not meaningful with fewer than 5 units";
// "k of n (value, 95% CI lo to hi)" for one headline, in the house style. The same text is written to /research/findings.md.
// opts.labelMax cuts only the label (at a word, with an ellipsis), never the value or the interval.
function headlineText(h, opts = {}) {
  if (!h) return "";
  const rateDiff = h.metric === "difference" && h.a && h.b;
  const asPct = h.metric === "rate" || h.metric === undefined || h.scale === "percent";
  const few = fewUnits(h);
  const hasCi = !few && Array.isArray(h.ci95) && h.ci95.length === 2;
  const num2 = (x) => String(roundHalfEven(Number(x), 2));
  let bits = "", v = null, ci = null;
  if (rateDiff) {
    bits = `${h.a.k} of ${h.a.n} vs ${h.b.k} of ${h.b.n}`;
    v = Number.isFinite(h.value) ? `${fmtPts(h.value)} points` : null;
    ci = hasCi ? `95% CI ${fmtPts(h.ci95[0])} to ${fmtPts(h.ci95[1])} points` : null;
  } else {
    if (Number.isFinite(h.k) && Number.isFinite(h.n)) bits = `${h.k} of ${h.n}`;
    else if (few && Number.isFinite(h.n)) bits = `n = ${h.n}`;
    const signed = h.metric === "mean" && h.scale === "percent" && /\bchange in\b/i.test(h.label || "") && Number(h.value) > 0;
    v = asPct ? (signed ? "+" : "") + pct(h.value) : Number.isFinite(h.value) ? num2(h.value) : null;
    ci = hasCi ? (asPct ? `95% CI ${pct(h.ci95[0])} to ${pct(h.ci95[1])}` : `95% CI ${num2(h.ci95[0])} to ${num2(h.ci95[1])}`) : null;
  }
  if (few) ci = NOT_MEANINGFUL;
  const inner = [v, ci].filter(Boolean).join(", ");
  const head = bits ? bits + (inner ? ` (${inner})` : "") : inner;
  let label = String(h.label || "").replace(/:\s*$/, "");
  const max = opts.labelMax;
  if (Number.isFinite(max) && label.length > max) {
    let cut = label.slice(0, max).replace(/[\s,;:(]+\S*$/, "");
    if (cut.split("(").length > cut.split(")").length) cut = cut.slice(0, cut.lastIndexOf("("));
    label = cut.replace(/[\s,;:(]+$/, "") + "…";
  }
  const extra = [h.n_note ? String(h.n_note) : "", secondJuryText(h.second_jury)].filter(Boolean).join("; ");
  return `${label ? label + (head ? ": " : "") : ""}${head}${h.small_n ? (h.n_unit ? ` [few ${h.n_unit}]` : " [small n, exploratory]") : ""}${extra ? `; ${extra}` : ""}`.trim();
}

return Object.freeze({ fixedHalfEven, pctFixed, checkValue, secondJuryText, roundHalfEven, pct, fmtPts, fewUnits, NOT_MEANINGFUL, headlineText });
});
