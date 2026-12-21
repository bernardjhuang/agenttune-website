/* One headline formatter for the MCP server (functions/mcp.js) and /research/findings.md (tools/build-agent-resources.js), so a
 * headline reads the same on both. Percentages to one decimal, scores to two, exact ties to the even digit. Pure functions. */
(function (root, factory) { if (typeof module === "object" && module.exports) module.exports = factory(); else root.AgentTuneHeadline = factory(); })(typeof globalThis !== "undefined" ? globalThis : this, function () {
"use strict";
// Round half to even, as the Python that wrote the data files does (0.0625 -> 6.2%), so answers match the files.
const roundHalfEven = (x, dp = 0) => {
  const frac = (Math.abs(x).toFixed(Math.min(100, dp + 40)).split(".")[1] || "").slice(dp);
  if (/^50*$/.test(frac)) { const f = 10 ** dp, lo = Math.floor(Math.abs(x) * f); return Math.sign(x) * ((lo % 2 === 0 ? lo : lo + 1) / f); }
  return Number(x.toFixed(dp));
};
const pct = (x) => (typeof x === "number" && Number.isFinite(x) ? `${roundHalfEven(x * 100, 1)}%` : null);
const fmtPts = (x) => `${x > 0 ? "+" : ""}${roundHalfEven(x * 100, 1)}`;
// An interval over fewer than 5 units (2 release years, 2 extreme models) is not meaningful: no interval is printed.
function fewUnits(h) {
  if (!h) return false;
  const units = h.metric === "difference" ? (h.a && h.b ? Math.min(h.a.n, h.b.n) : null) : h.n ?? null;
  return Number.isFinite(units) && units < 5;
}
const NOT_MEANINGFUL = "interval not meaningful with fewer than 5 units";
// "k of n (value, 95% CI lo to hi)" for one headline, in the house style. The same text is written to /research/findings.md.
function headlineText(h) {
  if (!h) return "";
  const rateDiff = h.metric === "difference" && h.a && h.b;
  const asPct = h.metric === "rate" || h.metric === undefined || h.scale === "percent";
  const few = fewUnits(h);
  const hasCi = !few && Array.isArray(h.ci95) && h.ci95.length === 2;
  const num2 = (x) => String(roundHalfEven(Number(x), 2));
  let bits = "", v = null, ci = null;
  if (rateDiff) {
    bits = `${h.a.k} of ${h.a.n} vs ${h.b.k} of ${h.b.n}`;
    v = Number.isFinite(h.value) ? `${fmtPts(h.value)} pts` : null;
    ci = hasCi ? `95% CI ${fmtPts(h.ci95[0])} to ${fmtPts(h.ci95[1])} pts` : null;
  } else {
    if (Number.isFinite(h.k) && Number.isFinite(h.n)) bits = `${h.k} of ${h.n}`;
    else if (few && Number.isFinite(h.n)) bits = `n = ${h.n}`;
    v = asPct ? pct(h.value) : Number.isFinite(h.value) ? num2(h.value) : null;
    ci = hasCi ? (asPct ? `95% CI ${pct(h.ci95[0])} to ${pct(h.ci95[1])}` : `95% CI ${num2(h.ci95[0])} to ${num2(h.ci95[1])}`) : null;
  }
  if (few) ci = NOT_MEANINGFUL;
  const inner = [v, ci].filter(Boolean).join(", ");
  const head = bits ? bits + (inner ? ` (${inner})` : "") : inner;
  const label = String(h.label || "").replace(/:\s*$/, "");
  return `${label ? label + (head ? ": " : "") : ""}${head}${h.small_n ? " [small n, exploratory]" : ""}`.trim();
}

return Object.freeze({ roundHalfEven, pct, fmtPts, fewUnits, NOT_MEANINGFUL, headlineText });
});
