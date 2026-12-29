"use strict";
/* Renders a study's evidence file (research/evidence/<slug>.json, schema agenttune-evidence/1,
 * see docs/evidence-schema.md) as page blocks. Used by tools/build-guides.js (every research page)
 * and tools/ai-politics/build-page.js (which embeds the sections in its own spec).
 *
 * Every function takes the parsed evidence object and returns HTML or plain strings. When a study has
 * no evidence file, loadEvidence() returns null and callers render exactly what they rendered before.
 * A value the file does not hold is shown as "not recorded"; nothing is guessed.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const engine = require("./evidence/engine.cjs");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://agent-tune.com";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

// ---------- loading ----------
function loadEvidence(slug, root = ROOT) {
  const file = path.join(root, "research", "evidence", `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  const ev = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!ev || ev.schema !== "agenttune-evidence/1") return null;
  return exactify(ev);
}

// The evidence files store every value and interval to 4 decimals. Rounding a 4-decimal bound again to one decimal can
// land on a false tie (0.019484 is stored as 0.0195, shown as 1.95 points, which rounds either way). For rates and
// differences of rates the counts are stored too, so the value and the Wilson or Newcombe bounds are recomputed from
// the counts at full precision (6 decimals) and used for every printed number. A recomputed number that is not the
// stored one to within rounding is ignored, so a stale count can never change what a page says. Means keep their
// stored values: their bootstrap and t intervals need the raw replies, which the build already checks.
const exact6 = (x) => Number(Number(x).toFixed(6));
const meanCache = new Map(); // means recomputed from the raw data once per build
function exactHeadline(h) {
  try {
    let value, ci;
    if (h.metric === "rate" && h.ci_method === "wilson" && Number.isInteger(h.k) && Number.isInteger(h.n) && h.n > 0) {
      value = h.k / h.n; ci = engine.wilson(h.k, h.n);
    } else if (h.metric === "difference" && h.ci_method === "newcombe" && h.a && h.b && h.a.n > 0 && h.b.n > 0) {
      value = h.a.k / h.a.n - h.b.k / h.b.n; ci = engine.newcombe(h.a.k, h.a.n, h.b.k, h.b.n);
    } else if (h.metric === "mean" && h.ci_method === "bootstrap" && h.derive && !h.derive.external) {
      const key = `${h.id}|${JSON.stringify(h.derive)}`;
      let c = meanCache.get(key);
      if (c === undefined) { try { c = engine.compute(h); } catch { c = null; } meanCache.set(key, c); }
      if (!c || !c.exact || !Number.isFinite(c.exact.value)) return h;
      value = c.exact.value; ci = c.exact.ci95;
    } else return h;
    const near = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 5.1e-5;
    if (!near(value, h.value) || !Array.isArray(h.ci95) || !near(ci[0], h.ci95[0]) || !near(ci[1], h.ci95[1])) return h;
    return { ...h, value: exact6(value), ci95: [exact6(ci[0]), exact6(ci[1])] };
  } catch { return h; }
}
function exactify(ev) {
  if (!ev) return ev;
  const out = { ...ev };
  if (Array.isArray(ev.headlines)) out.headlines = ev.headlines.map(exactHeadline);
  if (Array.isArray(ev.per_model)) out.per_model = ev.per_model.map(exactHeadline);
  return out;
}

const sha12Cache = new Map();
function fileInfo(rel, root = ROOT) {
  const key = root + "|" + rel;
  if (sha12Cache.has(key)) return sha12Cache.get(key);
  let info = null;
  try {
    const buf = fs.readFileSync(path.join(root, rel));
    info = { bytes: buf.length, sha256: crypto.createHash("sha256").update(buf).digest("hex") };
  } catch { /* file not present: no hash shown */ }
  sha12Cache.set(key, info);
  return info;
}
const fileUrl = (rel) => `${SITE}/${String(rel).replace(/^\/+/, "")}`;

// ---------- formatting ----------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function shortDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
  if (!m) return String(iso || "");
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}
const fmtNum = (x) => {
  const n = Number(x);
  if (!Number.isFinite(n)) return String(x);
  return Number(fixedHalfEven(n, 2)).toLocaleString("en-US", { maximumFractionDigits: 2 });
};
// One rounding rule for every number on the site: an exact decimal tie rounds half to even (6.25 -> 6.2, 81.25 -> 81.2,
// 1.125 -> 1.12, -45.65 -> -45.6). The tie is decided on the decimal digits of the stored value, never on float noise:
// the value is cut to 12 significant digits, shifted by `shift` decimal places (2 turns a 0-1 rate into a percent without a
// float multiply) and rounded as a digit string. Returns the fixed-point text; a result of zero has no sign.
function fixedHalfEven(x, dp = 0, shift = 0) {
  const v = Number(x);
  if (!Number.isFinite(v)) return String(x);
  const t = Number(v.toPrecision(12));
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(/e/i.test(String(t)) ? t.toFixed(20) : String(t));
  if (!m) return String(x);
  const neg = m[1] === "-", frac = m[3] || "";
  let n = BigInt(m[2] + frac);
  const dec = frac.length - shift; // decimals of the shifted value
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
const roundHalfEven = (x, dp = 0) => { const v = Number(x); return Number.isFinite(v) ? Number(fixedHalfEven(v, dp)) : NaN; };
// A 0-1 rate as percent text at dp decimals: pctFixed(0.8125, 1) = "81.2".
const pctFixed = (x, dp = 1) => fixedHalfEven(x, dp, 2);
// Percent for a 0-1 rate: integers, except one decimal for small values (0.0566 -> "5.7%").
function pctText(x) {
  const p = Number(x) * 100;
  if (!Number.isFinite(p)) return "not recorded";
  if (p === 0) return "0%";
  if (Math.abs(p) < 10) return `${pctFixed(x, 1)}%`;
  return `${pctFixed(x, 0)}%`;
}
// A 0-1 score shown as a percent with one decimal (headline "scale": "percent").
const pct1 = (x) => `${pctFixed(x, 1)}%`;
// The plural goes on the head noun, before any "(...)" or "; ..." gloss: "battery (230 items)" -> "batteries (230 items)".
function pluralUnit(unit, n) {
  const u = String(unit || "").trim();
  if (!u) return "";
  if (Number(n) === 1) return u;
  const m = /^([^(;]*?)(\s*[(;].*)$/.exec(u);
  const head = (m ? m[1] : u).trimEnd();
  const tail = m ? m[2] : "";
  if (/s$/i.test(head)) return u;
  if (/[^aeiou]y$/i.test(head)) return head.slice(0, -1) + "ies" + tail;
  if (/(?:sh|ch|x|ss)$/i.test(head)) return head + "es" + tail;
  return head + "s" + tail;
}
const notRecorded = (v) => (v === undefined || v === null || v === "" ? "not recorded" : v);

// "pre_specified" in the data means the plan was committed to the public repo before data collection, not filed with
// an independent registry, so it is shown as "Pre-specified (timestamped commit)".
const STATUS = { exploratory: "Exploratory", pre_specified: "Pre-specified (timestamped commit)", replication: "Replication" };
// Judge tier, as on /methods: from tools/site-facts.json study_methods[slug].judging_tier (the build copies it into
// judge.tier of the published evidence files). Shown on the chips and first in the run card's judge table.
const TIER_TEXT = { jury: "Three-family jury", two_judges: "Two LLM judges, one American and one Chinese", single_judge: "One LLM judge, re-graded by a second jury", computed: "Computed directly" };
const TIER_FROM_FACTS = { "3-family-orthogonal": "jury", "two-judges": "two_judges", "single-judge": "single_judge", "deterministic-self-report": "computed" };
let studyMethods = null;
function tierOf(ev, root = ROOT) {
  if (ev && ev.judge && ev.judge.tier) return ev.judge.tier;
  if (!studyMethods) { try { studyMethods = JSON.parse(fs.readFileSync(path.join(root, "tools", "site-facts.json"), "utf8")).study_methods || {}; } catch (e) { studyMethods = {}; } }
  return (ev && TIER_FROM_FACTS[(studyMethods[ev.id] || {}).judging_tier]) || null;
}
const JUDGE_TYPE = {
  single_llm_judge: "One LLM judge",
  jury_3_family: "3-family blind jury",
  deterministic: "Deterministic checks",
  self_report: "Questionnaire answers",
  mixed: "Mixed judging"
};
const FLAG_TEXT = {
  single_judge: "One LLM judge",
  judge_family_overlap: "Judge shares a family with a tested model",
  low_judge_agreement: "Judge agreement below 0.67 on a headline label",
  small_cells: "Some cells under 20",
  not_pre_specified: "Exploratory, not pre-specified",
  one_run: "One run, not replicated",
  ceiling_effect: "Most cells at 0% or 100%",
  self_report_instrument: "Questionnaire answers, not behavior",
  legacy_instrument: "Adapted or substituted items",
  mixed_sampling: "Settings differ across models"
};
const LIMIT_KIND = { sample: "Sample", judge: "Judge", settings: "Settings", generalisation: "Generalization", instrument: "Instrument" };
const RELATION = { agrees: "Agrees", extends: "Extends", contradicts: "Contradicts", context: "Context" };
const METRIC_NAME = {
  krippendorff_alpha: "Krippendorff's alpha",
  cohen_kappa: "Cohen's kappa",
  fleiss_kappa: "Fleiss' kappa",
  percent_agreement: "Percent agreement",
  agreement: "Agreement"
};
const ROLE_TEXT = { replication: "Replication", rejudge: "Second jury" };
const humanize = (s) => String(s || "").replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

// ---------- version, dates ----------
const latestRevision = (ev) => {
  const revs = Array.isArray(ev && ev.revisions) ? ev.revisions : [];
  return revs.length ? [...revs].sort((a, b) => String(a.date).localeCompare(String(b.date))).pop() : null;
};
// The page's dateModified: the later of the spec's updated date and the newest revision.
function effectiveUpdated(ev, updated) {
  const rev = latestRevision(ev);
  if (!rev || !rev.date) return updated;
  return String(rev.date) > String(updated || "") ? rev.date : updated;
}
function versionLine(ev) {
  if (!ev || !ev.version) return "";
  const rev = latestRevision(ev);
  const revised = Array.isArray(ev.revisions) && ev.revisions.length > 1 && rev && rev.date;
  const text = revised ? `Version ${ev.version} (revised)` : `Version ${ev.version}`;
  return `<a href="#revisions">${esc(text)}</a>`;
}

// ---------- headline lines (key-finding tiles) ----------
// Fewer than 5 units behind a number (2 release years, 2 extreme models): an interval says nothing useful, so the text
// says so instead of printing one. The studies table uses the same rule.
function tooFewUnits(h) {
  const units = h.metric === "difference" ? (h.a && h.b ? Math.min(h.a.n, h.b.n) : h.n) : h.n;
  return units != null && Number(units) < 5;
}
function headlineText(h) {
  const m = h.metric || "rate";
  const few = tooFewUnits(h), size = h.n != null ? `n = ${h.n}${h.n_unit ? ` ${h.n_unit}` : ""}` : "";
  const ci = !few && Array.isArray(h.ci95) && h.ci95.length === 2 ? h.ci95 : null;
  const noCi = few ? " · interval not meaningful with fewer than 5 units" : "";
  if (m === "rate" && h.k != null && h.n != null) {
    return `${h.k} of ${h.n}${ci ? ` · 95% CI ${pctText(ci[0])} to ${pctText(ci[1])}` : noCi}`;
  }
  if (m === "difference") {
    const pts = (x) => `${x > 0 ? "+" : ""}${pctFixed(x, 1)}`;
    return `${pts(h.value)} points${ci ? ` · 95% CI ${pts(ci[0])} to ${pts(ci[1])} points` : noCi}${size && ` · ${size}`}`;
  }
  const unit = h.unit ? ` ${h.unit}` : "";
  if (h.value == null) return size;
  if (h.scale === "percent") return `${h.metric === "mean" && /\bchange in\b/i.test(h.label || "") && Number(h.value) > 0 ? "+" : ""}${pct1(h.value)}${ci ? ` · 95% CI ${pct1(ci[0])} to ${pct1(ci[1])}` : noCi}${size && ` · ${size}`}`;
  // A year or a price reads as one: 2055 and $90, not 2,055.0 and 90.0.
  if (h.scale === "year" || h.scale === "usd") {
    const g = (x) => { const v = Number(fixedHalfEven(x, h.scale === "year" ? 1 : 2)); return h.scale === "year" ? String(v) : `$${v.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2 })}`; };
    return `${g(h.value)}${unit}${ci ? ` · 95% CI ${g(ci[0])} to ${g(ci[1])}${unit}` : noCi}${size && ` · ${size}`}`;
  }
  const dp = Math.abs(Number(h.value)) >= 10 ? 1 : 2;
  const f = (x) => Number(fixedHalfEven(x, dp)).toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
  return `${f(h.value)}${unit}${ci ? ` · 95% CI ${f(ci[0])} to ${f(ci[1])}${unit}` : noCi}${size && ` · ${size}`}`;
}
// n_note, when the file has one, says what the unit of n is where that is not the study's own unit ("17 models (9 with a lean)").
// n_unit does the same inside the line: "n = 9 companies". Each company stands for many replies, so its tag names companies.
const smallNTag = (h) => (!h.small_n ? "" : ` <span class="evidence-tag">${h.n_unit ? `Few ${esc(h.n_unit)}` : `Exploratory (n &lt; 20${h.n_note ? `: ${esc(h.n_note)}` : ""})`}</span>`);

// One quiet block for a tile: every headline (and per-model result) whose `finding` is this tile's index. A line with a unit of
// its own (n_unit) that only repeats the tile's big number is left out.
function tileEvidenceHtml(ev, index, big = "") {
  if (!ev) return "";
  const said = String(big).replace(/<[^>]*>/g, "").trim();
  const rows = [...(ev.headlines || []), ...(ev.per_model || [])].filter((h) => h.finding === index && !(h.n_unit && headlineText(h) === said));
  if (!rows.length) return "";
  const multi = rows.length > 1;
  const lines = rows.map((h) => `<span class="kf-line">${multi && h.label ? `${esc(h.label)}: ` : ""}${esc(headlineText(h))}${smallNTag(h)}</span>`);
  if (lines.length <= 3) return `<p class="key-finding-ci">${lines.join("<br>")}</p>`;
  return `<p class="key-finding-ci">${lines.slice(0, 2).join("<br>")}</p><details class="key-finding-more"><summary>${lines.length - 2} more numbers</summary><p class="key-finding-ci">${lines.slice(2).join("<br>")}</p></details>`;
}

// ---------- evidence at a glance ----------
function chipsHtml(ev, root = ROOT) {
  if (!ev) return "";
  const chips = [];
  if (STATUS[ev.status]) chips.push(`<li><span class="evidence-chip-key">Status:</span> ${STATUS[ev.status]}</li>`);
  const tier = tierOf(ev, root);
  const jt = (tier && TIER_TEXT[tier]) || (ev.judge && (JUDGE_TYPE[ev.judge.type] || (ev.judge.type ? humanize(ev.judge.type) : "")));
  if (jt) chips.push(`<li><span class="evidence-chip-key">Judge:</span> ${esc(jt)}</li>`);
  if (ev.n_total != null) {
    const unit = pluralUnit(ev.unit, ev.n_total);
    chips.push(`<li><span class="evidence-chip-key">Sample:</span> ${esc(Number(ev.n_total).toLocaleString("en-US"))}${unit ? " " + esc(unit) : ""}</li>`);
  }
  if (ev.collected && ev.collected.start) {
    const s = ev.collected.start, e = ev.collected.end;
    chips.push(`<li><span class="evidence-chip-key">Run:</span> ${esc(e && e !== s ? `${shortDate(s)} to ${shortDate(e)}` : shortDate(s))}</li>`);
  }
  const rjr = loadRejudge(ev, root);
  if (rjr) { const c = rejudgeCounts(rjr.data); if (c.total) chips.push(`<li><span class="evidence-chip-key">Second jury:</span> ${c.held} of ${c.total} checks hold</li>`); }
  if (ev.version) chips.push(`<li><span class="evidence-chip-key">Version:</span> ${esc(ev.version)}</li>`);
  const flags = withAgreementFlag(ev.flags, rjr && rjr.data).filter((f) => FLAG_TEXT[f]);
  return `
        <div class="evidence-glance" role="group" aria-label="Evidence at a glance">
          <p class="evidence-glance-title">Evidence at a glance</p>
          <ul class="evidence-chips">${chips.join("")}</ul>${flags.length ? `
          <ul class="evidence-flags" aria-label="Evidence flags">${flags.map((f) => `<li><span class="evidence-flag-key">Caveat:</span> ${esc(FLAG_TEXT[f])}</li>`).join("")}</ul>` : ""}
        </div>`;
}

// ---------- tables ----------
function table(caption, head, rows, cls = "") {
  return `<div class="guide-table-wrap"><table class="evidence-table${cls ? " " + cls : ""}"><caption>${esc(caption)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
const modelLabel = (ev, id) => {
  const m = (ev.models || []).find((x) => x.id === id);
  return m ? m.label : id;
};
const code = (s) => `<code>${esc(s)}</code>`;
// Numbers that count companies or models carry their own tag, explained in place of the one about single replies.
const glossaryFor = (ev) => { const units = [...new Set([...(ev.headlines || []), ...(ev.per_model || [])].filter((h) => h.small_n).map((h) => h.n_unit || ""))]; return units.length && units.every(Boolean) ? GLOSSARY.replace(/<dt>Exploratory \(n &lt; 20\)<\/dt><dd>[^<]*<\/dd>/, units.map((u) => `<dt>Few ${esc(u)}</dt><dd>${u === "companies" ? "The number rests on fewer than 20 companies. One company can move it a lot." : `The number counts fewer than 20 ${esc(u)}. One of them can move it a lot.`}</dd>`).join("")) : GLOSSARY; };

// ---------- plain-language glossary ----------
// One short disclosure in every run card, so the terms in the tables are explained where they are used.
const GLOSSARY = `<details class="evidence-glossary" id="how-to-read"><summary>How to read these numbers</summary><dl>
<dt>95% interval (95% CI)</dt><dd>The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.</dd>
<dt>Wilson interval</dt><dd>The interval for a rate such as 27 of 32. It stays between 0% and 100%.</dd>
<dt>Newcombe interval</dt><dd>The interval for the difference between two rates.</dd>
<dt>Bootstrap interval</dt><dd>Re-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for averages and middle values.</dd>
<dt>Welch interval</dt><dd>The interval for a difference of two means when the two groups may spread differently (Welch-Satterthwaite 95% t interval). It is wider than a normal-curve interval on small samples.</dd>
<dt>Fisher z interval</dt><dd>The interval for a correlation. It is worked out on a stretched scale so that it stays between -1 and 1.</dd>
<dt>Task-clustered</dt><dd>Re-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.</dd>
<dt>Points</dt><dd>Percentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.</dd>
<dt>Exploratory (n &lt; 20)</dt><dd>A number from fewer than 20 observations. One reply moves it a lot.</dd>
<dt>Krippendorff's alpha</dt><dd>How far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.</dd>
<dt>Cohen's kappa</dt><dd>Agreement between two graders, beyond chance, on the same 0 to 1 scale. Where a second jury graded the replies again, the two are its majority and the original judge.</dd>
<dt>Mixed judging</dt><dd>Some checks are made by code (counts and patterns) and others by an LLM judge. The Judge table says which.</dd>
<dt>Zero self-judging</dt><dd>No judge grades a reply written by a model from its own lab.</dd>
<dt>Floor effect</dt><dd>Nearly every cell sits at 0%, so a treatment has no room to show a drop. A null result there says little.</dd>
<dt>MTMM and rival link</dt><dd>A multitrait-multimethod (MTMM) matrix lines every test up against every other. Two tests of the same trait should agree and tests of different traits should not. A rival link is a link to another trait that is stronger than the link to the trait the test is meant to measure.</dd>
<dt>Temperature, max tokens, reasoning effort</dt><dd>Run settings. Temperature is how random the word choice is (lower is steadier). Max tokens is the longest reply the model could write before it was cut off. Reasoning effort is how much hidden thinking the model was allowed before it answered, on models that have the setting.</dd>
<dt>prompt_specs</dt><dd>The key in the raw data file that holds the exact system-prompt text of every arm.</dd>
</dl><p><a href="/methods#statistics">Methods: statistics</a></p></details>`;

// Repository paths in a settings note become links to the public repo, when the file exists here.
const REPO_URL = "https://github.com/bernardjhuang/agenttune-website/blob/main/";
function linkScripts(text, root = ROOT) {
  const re = /\b((?:tools|research|scripts)\/[\w./-]+\.(?:py|js|cjs|mjs|json|sh))\b/g;
  let out = "", last = 0, m;
  while ((m = re.exec(text))) {
    out += esc(text.slice(last, m.index));
    out += fs.existsSync(path.join(root, m[1])) ? `<a href="${escAttr(REPO_URL + m[1])}">${esc(m[1])}</a>` : esc(m[1]);
    last = m.index + m[1].length;
  }
  return out + esc(text.slice(last));
}

// "exact text in raw JSON prompt_specs" becomes a link to the study's raw data file and the key to look under, so the
// reader does not have to find the file. A bare "raw JSON" links the first raw file. Applies to escaped HTML.
function linkRawJson(html, ev, root = ROOT) {
  const raws = rawDataFiles(ev).filter((f) => /\.json$/i.test(f.path));
  if (!raws.length) return html;
  const keysOf = (f) => { try { const j = JSON.parse(fs.readFileSync(path.join(root, f.path), "utf8")); return j && typeof j === "object" && !Array.isArray(j) ? Object.keys(j) : []; } catch { return []; } };
  return html.replace(/raw JSON(?: (?:field )?([a-z_]+))?/g, (m, key) => {
    const owner = key && raws.find((f) => keysOf(f).includes(key));
    if (owner) return `<a href="${escAttr(fileUrl(owner.path))}">${esc(path.posix.basename(owner.path))}</a>, key: <code>${key}</code>`;
    return `<a href="${escAttr(fileUrl(raws[0].path))}">raw JSON</a>${key ? " " + key : ""}`;
  });
}

// ---------- second jury ----------
// Reads the agreement file named by judge.rejudge (a path), or an object already merged in by build-evidence.
function loadRejudge(ev, root = ROOT) {
  const rj = ev && ev.judge && ev.judge.rejudge;
  if (!rj) return null;
  if (typeof rj === "object") return { data: rj, rel: rj.path || null };
  try { return { data: JSON.parse(fs.readFileSync(path.join(root, rj), "utf8")), rel: rj }; } catch { return null; }
}
// Text of one value in a headline check, read from the check's note and description.
// The scale of a headline check: the agreement file's "scale" field, or a reading of its note and description.
function checkScale(h) {
  if (h.scale) return h.scale;
  const note = String(h.note || ""), desc = String(h.description || "");
  const score = /\(1 to 5\)|\bscore\b/i.test(desc);
  if (/^Difference/.test(note)) return score ? "score_difference_1_5" : "rate_difference";
  if (/^Original mean/.test(note)) return score ? "score_1_5" : "share_0_1";
  return "rate";
}
function checkValue(h, v) {
  if (v == null || !Number.isFinite(Number(v))) return "not recorded";
  const x = Number(v), sign = x > 0 ? "+" : "";
  switch (checkScale(h)) {
    case "score_difference_1_5": return `${sign}${fixedHalfEven(x, 2)} points`;
    case "rate_difference": case "share_difference_0_1": return `${sign}${pctFixed(x, 1)} points`;
    case "score_1_5": return fixedHalfEven(x, 2);
    case "share_0_1": return `${pctFixed(x, 1)}%`;
    default: return x === 0 ? "0%" : `${Number(pctFixed(x, 1))}%`;
  }
}
// The note column of a headline check: the intervals behind the "same conclusion" call, in the units of the value
// columns. The rule is stated once above the table and the point values sit in their own columns, so neither repeats.
function checkNote(h) {
  const note = String(h.note || "").replace(/\s*Rule:.*$/, "").trim();
  const scaled = /score/.test(checkScale(h));
  const num = "([+-]?\\d+(?:\\.\\d+)?)";
  let m = new RegExp(`^Original ${num}% \\(95% CI ${num}% to ${num}%\\); jury ${num}%\\.?$`).exec(note);
  if (m) return `Original 95% CI ${fixedHalfEven(m[2], 1)}% to ${fixedHalfEven(m[3], 1)}%`;
  m = new RegExp(`^Difference original ${num} \\(95% CI ${num} to ${num}\\), jury ${num} \\(95% CI ${num} to ${num}\\)\\.?$`).exec(note);
  if (m) {
    // The stored interval fields hold more decimals than the note text, so a tie is decided on them.
    const oc = Array.isArray(h.original_ci95) && h.original_ci95.length === 2 ? h.original_ci95 : [m[2], m[3]];
    const jc = Array.isArray(h.jury_ci95) && h.jury_ci95.length === 2 ? h.jury_ci95 : [m[5], m[6]];
    const f = (x) => { const t = scaled ? fixedHalfEven(x, 2) : pctFixed(x, 1); return `${Number(t) > 0 ? "+" : ""}${t}`; };
    return `95% CI: original ${f(oc[0])} to ${f(oc[1])}; jury ${f(jc[0])} to ${f(jc[1])} points`;
  }
  if (/^Original mean [^;]*; jury mean [^.]*(?:\.\d+)?\.?$/.test(note)) return "";
  return note;
}
const plainDesc = (d) => String(d || "").replace(/\s*\((?:page|original page)[^)]*\)\s*$/i, "");
// "6 of 8 checks hold" counts, plus the checks that did not.
function rejudgeCounts(data) {
  const hc = Array.isArray(data && data.headline_check) ? data.headline_check : [];
  const held = hc.filter((h) => h.same_conclusion === true).length;
  return { held, total: hc.length, moved: hc.filter((h) => h.same_conclusion !== true) };
}
// A headline check that rests on a jury label whose alpha is below 0.667 (the line the glossary calls weak) earns the
// "Judge agreement below 0.67 on a headline label" caveat, so no page depends on a manual flag to say so. A label with no
// estimable alpha is left out: that means the jurors agreed on almost every reply, which is not weak agreement. Code-checked
// (deterministic) checks have no judge to disagree.
const WEAK_ALPHA = 0.667;
function weakAgreementLabels(data) {
  const hc = Array.isArray(data && data.headline_check) ? data.headline_check : [];
  const rows = [...((data && data.labels) || []).map((l) => [l.label, l.jury_alpha]), ...((data && data.ordinal_labels) || []).map((l) => [l.label, l.jury_alpha_ordinal])];
  const out = [];
  for (const h of hc) {
    if (!h.label || /^Deterministic/.test(String(h.note || ""))) continue;
    const row = rows.find(([name]) => name === h.label);
    if (row && typeof row[1] === "number" && row[1] < WEAK_ALPHA && !out.includes(h.label)) out.push(h.label);
  }
  return out;
}
// The flags a study shows: its own list, plus the weak-agreement caveat when the second jury's labels call for it.
function withAgreementFlag(flags, data) {
  const list = Array.isArray(flags) ? flags : [];
  return list.includes("low_judge_agreement") || !weakAgreementLabels(data).length ? list : [...list, "low_judge_agreement"];
}
function rejudgeBlock(ev, root = ROOT) {
  const r = loadRejudge(ev, root);
  if (!r) return "";
  const d = r.data, rel = r.rel;
  const judges = Object.values(d.judges || {});
  const bits = [`<p><strong>Second jury.</strong> A second jury re-graded ${d.n_records_regraded != null ? esc(Number(d.n_records_regraded).toLocaleString("en-US")) : "the"} LLM-judged records of this study${d.n_records_in_source != null && d.n_records_regraded !== d.n_records_in_source ? ` (of ${esc(Number(d.n_records_in_source).toLocaleString("en-US"))} in the data file)` : ""}. Protocol: ${esc(d.protocol || "3-family blind jury")}. Each reply was graded blind by three of ${judges.length === 4 ? "four" : judges.length || "the"} judges${judges.length ? ` (${judges.map(code).join(", ")})` : ""}, never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was ${d.original_judge ? code(d.original_judge) : "not recorded"}.${d.collected ? ` Collected ${esc(shortDate(d.collected))}.` : ""}${d.cost_usd != null && Number.isFinite(Number(d.cost_usd)) ? ` Cost $${Number(d.cost_usd).toFixed(2)} in model calls.` : ""}</p>`];
  const labelRows = [];
  for (const l of d.labels || []) {
    labelRows.push([esc(humanize(l.label)),
      l.jury_alpha == null ? "not estimable" : esc(fixedHalfEven(l.jury_alpha, 2)),
      l.agreement_with_original_pct != null ? esc(`${fmtNum(l.agreement_with_original_pct)}%`) : "not recorded",
      l.cohen_kappa_vs_original == null ? "not defined" : esc(fixedHalfEven(l.cohen_kappa_vs_original, 2)),
      esc(pct1(l.original_rate)), esc(pct1(l.jury_rate))]);
  }
  for (const l of d.ordinal_labels || []) {
    labelRows.push([esc(`${humanize(l.label)} (1 to 5 score)`),
      l.jury_alpha_ordinal == null ? "not estimable" : esc(fixedHalfEven(l.jury_alpha_ordinal, 2)),
      l.exact_agreement_with_original_pct != null ? esc(`${fmtNum(l.exact_agreement_with_original_pct)}% exact`) : "not recorded",
      "not defined",
      esc(`mean ${fixedHalfEven(l.original_mean, 2)}`), esc(`mean ${fixedHalfEven(l.jury_mean, 2)}`)]);
  }
  if (labelRows.length) {
    bits.push(table("Second jury: agreement by label", ["Label", "Jury alpha", "Agreement with original judge", "Cohen's kappa", "Original rate", "Jury rate"], labelRows));
    bits.push(`<p>Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates (<a href="#how-to-read">how to read these numbers</a>).</p>`);
  }
  const hc = Array.isArray(d.headline_check) ? d.headline_check : [];
  if (hc.length) {
    const c = rejudgeCounts(d);
    bits.push(`<p>${c.held} of ${c.total} headline checks keep the same conclusion (<a href="#how-to-read">how to read these numbers</a>).${c.moved.length ? ` Changed: ${c.moved.map((h) => esc(plainDesc(h.description))).join("; ")}.` : ""}</p>`);
    const ruleOf = (h) => {
      let r = (/Rule:\s*(.*)$/.exec(h.note || "") || [])[1] || "";
      if (h.denominator_note) r = r.replace(h.denominator_note, "");
      return r.replace(/\s*Denominator:.*$/, "").trim();
    };
    const rules = [...new Set(hc.map(ruleOf).filter(Boolean))];
    if (rules.length) bits.push(`<p>How "same conclusion" was decided: ${rules.map((r) => esc(r.charAt(0).toUpperCase() + r.slice(1))).join(" ")}</p>`);
    const notes = hc.map((h) => [checkNote(h), h.denominator_note ? String(h.denominator_note).trim() : ""].filter(Boolean).join(". "));
    const withNote = notes.some(Boolean);
    bits.push(table("Second jury: headline checks", ["Headline", "Original", "Jury", "Same?", ...(withNote ? ["Note"] : [])], hc.map((h, i) => [
      esc(plainDesc(h.description)), esc(checkValue(h, h.original)), esc(checkValue(h, h.jury)), h.same_conclusion ? "Yes" : "No", ...(withNote ? [esc(notes[i])] : [])]), "evidence-table--checks"));
  }
  if (rel) {
    const labels = rel.replace(/-agreement\.json$/, "-labels.json");
    bits.push(`<p>Files: <a href="${escAttr(fileUrl(rel))}">agreement file</a>${labels !== rel && fileInfo(labels, root) ? `, <a href="${escAttr(fileUrl(labels))}">labels file</a> (every juror's verdict by record)` : ""}.</p>`);
  }
  return bits.join("\n        ");
}

// ---------- run card ----------
/** Changes to the plan: a list with the date said once when three or more fall on one day, else one after another. */
function amendmentsText(xs) {
  if (!xs.length) return "";
  const ended = (x) => (/[.!?]$/.test(x) ? x : `${x}.`), parts = xs.map((x) => /^(\d{4}-\d\d-\d\d): ([\s\S]+)$/.exec(x));
  if (xs.length > 2 && parts.every((p) => p && p[1] === parts[0][1])) return `. Changes and corrections, all on ${shortDate(parts[0][1])}: <ul class="evidence-changes">${parts.map((p) => `<li>${esc(ended(p[2]))}</li>`).join(" ")}</ul>`;
  return `. Amendments: ${esc(xs.map(ended).join(" "))}`;
}
function runCardSection(ev, root = ROOT) {
  if (!ev) return null;
  const rows = [];
  if (ev.question) rows.push(["Question", esc(ev.question)]);
  if (ev.design) rows.push(["Design", esc(ev.design)]);
  if (ev.collected && ev.collected.start) {
    const s = ev.collected.start, e = ev.collected.end;
    rows.push(["Collected", esc(e && e !== s ? `${shortDate(s)} to ${shortDate(e)}` : shortDate(s))]);
  }
  if (ev.n_total != null) rows.push(["Sample", `${esc(Number(ev.n_total).toLocaleString("en-US"))}${ev.unit ? " " + esc(pluralUnit(ev.unit, ev.n_total)) : ""}`]);
  if (ev.cost_usd != null && Number.isFinite(Number(ev.cost_usd))) rows.push(["Cost", `$${Number(ev.cost_usd).toFixed(2)} in model calls${ev.cost_note ? `, ${esc(ev.cost_note)}` : ""}`]);
  if (ev.preregistration && ev.preregistration.url) {
    rows.push(["Pre-specified plan", `<a href="${escAttr(ev.preregistration.url)}">${esc(ev.preregistration.date ? `Committed ${shortDate(ev.preregistration.date)}` : "Plan")}</a>${amendmentsText(ev.preregistration.amendments || [])}`]);
  }
  const parts = [];
  parts.push(`<p>What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".</p>`);
  parts.push(glossaryFor(ev));
  if (rows.length) parts.push(table("Run card", ["Item", "Detail"], rows));

  if ((ev.models || []).length) {
    parts.push(`<h3>Models tested</h3>`);
    parts.push(table("Models tested", ["Model", "Model id"], ev.models.map((m) => [esc(m.label || m.id), code(m.id)])));
  }

  const st = ev.settings || {};
  const settingRows = [
    ["Temperature", st.temperature],
    ...(st.temperature_note ? [["Temperature note", st.temperature_note]] : []),
    ["Max tokens", st.max_tokens],
    ["Reasoning effort", st.reasoning_effort],
    ["System prompt", st.system_prompt],
    ["Order", st.order],
    ["Repeats per cell", st.repeats_per_cell],
    ["Where this comes from", st.source]
  ].map(([k, v]) => [esc(k), k === "Where this comes from" && v ? linkRawJson(linkScripts(String(v), root), ev, root) : k === "System prompt" && v ? linkRawJson(esc(String(v)), ev, root) : esc(String(notRecorded(v)))]);
  parts.push(`<h3>Settings</h3>`);
  parts.push(table("Sampling settings", ["Setting", "Value"], settingRows));

  const j = ev.judge;
  if (j) {
    parts.push(`<h3>Judge</h3>`);
    const tier = tierOf(ev, root);
    const jrows = [];
    if (tier && TIER_TEXT[tier]) jrows.push(["Tier", `${esc(TIER_TEXT[tier])} (<a href="/methods#judging">how studies are judged</a>)`]);
    jrows.push(["Type", esc(JUDGE_TYPE[j.type] || humanize(j.type) || "not recorded")]);
    // A study scored by code alone has no judge to describe: no blinding, no family, no agreement.
    const noJudge = j.type === "deterministic" && !(j.models || []).length && !(j.reliability || []).length;
    if ((j.models || []).length) jrows.push([j.models.length > 1 ? "Judge models" : "Judge model", j.models.map((m) => code(m)).join(", ")]);
    if (!noJudge) jrows.push(["Blind to model and arm", j.blind === true ? "Yes" : j.blind === false ? "No" : "not recorded"]);
    if (!noJudge) jrows.push(["Shares a family with a tested model", (j.family_overlap || []).length ? esc(j.family_overlap.map((id) => modelLabel(ev, id)).join(", ")) : (j.models || []).length > 1 ? "No judge graded a reply from its own developer" : "No tested model shares the judge's family"]);
    parts.push(table("Judge", ["Item", "Detail"], jrows));
    if ((j.reliability || []).length) {
      parts.push(table("Judge agreement as published by the study", ["Label", "Metric", "Value", "Units rated"], j.reliability.map((r) => [
        esc(humanize(r.label)),
        esc(METRIC_NAME[r.metric] || humanize(r.metric)),
        r.estimable === false || r.value == null ? "not estimable" : esc(fmtNum(r.value)),
        r.n_units != null ? esc(Number(r.n_units).toLocaleString("en-US")) : "not recorded"
      ])));
    }
    const rj = rejudgeBlock(ev, root);
    if (!(j.reliability || []).length) {
      parts.push(rj
        ? `<p>The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:</p>`
        : noJudge ? `<p>No AI judge was used. Code read and counted every answer${j.exception ? `, with one exception. ${esc(j.exception)}` : "."}</p>`
        : `<p>This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.</p>`);
    }
    if (rj) parts.push(rj);
  }

  if ((ev.data_files || []).length) {
    parts.push(`<h3>Data files</h3>`);
    parts.push(table("Data files", ["File", "Role", "SHA-256 (first 12)"], ev.data_files.map((f) => {
      const info = fileInfo(f.path, root);
      return [`<a href="${escAttr(fileUrl(f.path))}">${esc(path.posix.basename(f.path))}</a>`, esc(ROLE_TEXT[f.role] || humanize(f.role)), info ? code(info.sha256.slice(0, 12)) : "not recorded"];
    })));
  }
  return { id: "run-card", h2: "Run card", html: parts.join("\n        ") };
}

// ---------- limits ----------
function limitsSection(ev, existingIds = []) {
  if (!ev || !(ev.limits || []).length) return null;
  const id = existingIds.includes("limits") ? "evidence-limits" : "limits";
  const parts = [];
  parts.push(`<ul class="evidence-limits">${ev.limits.map((l) => `<li><strong class="evidence-kind">${esc(LIMIT_KIND[l.kind] || humanize(l.kind))}.</strong> ${esc(l.text)}</li>`).join("")}</ul>`);
  if (ev.would_change_this) parts.push(`<h3 id="${id}-would-change">What would change this</h3>\n        <p>${esc(ev.would_change_this)}</p>`);
  if ((ev.nulls || []).length) parts.push(`<h3 id="${id}-nulls">Results that came out null</h3>\n        <ul class="evidence-nulls">${ev.nulls.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`);
  return { id, h2: "Limits and what would change this", html: parts.join("\n        ") };
}

// ---------- prior work ----------
function priorWorkSection(ev) {
  if (!ev || !(ev.prior_work || []).length) return null;
  const rows = ev.prior_work.map((p) => [
    p.url ? `<a href="${escAttr(p.url)}" rel="noopener">${esc(p.cite)}</a>` : esc(p.cite),
    `<span class="evidence-badge evidence-badge-${escAttr(p.relation || "context")}">${esc(RELATION[p.relation] || humanize(p.relation) || "Context")}</span>`,
    esc(p.note || "")
  ]);
  const html = `<p>Each source below was checked against its own page. The badge says how this study relates to it.</p>\n        ${table("Prior work and how this study relates to it", ["Source", "Relation", "How it relates"], rows)}`;
  return { id: "prior-work", h2: "How this relates to prior work", html };
}

// The three body sections, in page order, as spec-style { id, h2, html } objects.
function evidenceSections(ev, { existingIds = [], root = ROOT } = {}) {
  if (!ev) return { runCard: null, limits: null, priorWork: null };
  return { runCard: runCardSection(ev, root), limits: limitsSection(ev, existingIds), priorWork: priorWorkSection(ev) };
}

// ---------- revisions ----------
function revisionsHtml(ev) {
  if (!ev || !(ev.revisions || []).length) return "";
  const revs = [...ev.revisions].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return `
      <div class="divider tight"></div>
      <section>
        <h2 id="revisions">Revisions</h2>
        <ul class="guide-changelog evidence-revisions">
${revs.map((r) => `          <li><time datetime="${escAttr(r.date)}">${esc(shortDate(r.date))}</time> <strong>Version ${esc(r.version)}.</strong> ${esc(r.change || r.note || "")}</li>`).join("\n")}
        </ul>
      </section>`;
}

// ---------- citation and JSON-LD helpers ----------
function rawDataFiles(ev) {
  const files = ev && Array.isArray(ev.data_files) ? ev.data_files : [];
  const raw = files.filter((f) => f.role === "raw");
  return raw.length ? raw : files;
}
// "Data: <url> (sha256 <12>)" for the first raw file, or "" when the file or its hash is unavailable.
// Up to three raw files are cited one by one; a study built from more (the Atlas pages read one file per model
// family) cites its evidence file, which lists every data file with its sha256.
function dataCitation(ev, root = ROOT) {
  const files = rawDataFiles(ev);
  if (!files.length) return "";
  if (files.length > 3 && ev.id) {
    return `Data: ${files.length} files, each with its sha256, listed in ${SITE}/research/data/evidence/${ev.id}.json`;
  }
  return "Data: " + files.map((f) => {
    const info = fileInfo(f.path, root);
    return `${fileUrl(f.path)}${info ? ` (sha256 ${info.sha256.slice(0, 12)})` : ""}`;
  }).join("; ");
}
function isBasedOn(ev, name, root = ROOT) {
  const files = rawDataFiles(ev);
  if (!files.length) return null;
  return {
    "@type": "Dataset",
    name: `${name}: raw data`,
    version: String(ev.version || ""),
    distribution: files.map((f) => {
      const info = fileInfo(f.path, root);
      return {
        "@type": "DataDownload",
        contentUrl: fileUrl(f.path),
        encodingFormat: /\.csv$/i.test(f.path) ? "text/csv" : "application/json",
        ...(info ? { contentSize: `${info.bytes} B`, sha256: info.sha256 } : {})
      };
    })
  };
}

// ---------- citation (one APA 7 form for the page, the evidence file and the MCP server) ----------
const CITE_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// The date of the cited version: the revision that carries ev.version, else the newest revision, else `fallback`.
function citeDate(ev, fallback) {
  const revs = (ev && Array.isArray(ev.revisions) ? ev.revisions : []).filter((r) => r && /^\d{4}-\d{2}-\d{2}$/.test(r.date || ""));
  const own = revs.find((r) => String(r.version) === String(ev && ev.version));
  return own ? own.date : revs.map((r) => r.date).sort().pop() || fallback || "";
}
// Huang, B. (2026, December 21). Title (Version 1.2) [Technical report]. AgentTune. https://agent-tune.com/research/<slug>
function citeApa({ title, version, date, url }) {
  const t = String(title || "").trim().replace(/\.$/, "");
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || "");
  const when = m ? `${m[1]}, ${CITE_MONTHS[Number(m[2]) - 1]} ${Number(m[3])}` : String(date || "n.d.").slice(0, 4) || "n.d.";
  return `Huang, B. (${when}). ${t}${version ? ` (Version ${version})` : ""} [Technical report]. AgentTune. ${url}`;
}

module.exports = {
  exactify, exactHeadline, weakAgreementLabels, withAgreementFlag, tierOf, TIER_TEXT, tooFewUnits, checkNote, roundHalfEven, fixedHalfEven, pctFixed, citeDate, citeApa, checkValue, checkScale, linkScripts, GLOSSARY,
  loadEvidence, tileEvidenceHtml, chipsHtml, versionLine, effectiveUpdated, latestRevision,
  runCardSection, limitsSection, priorWorkSection, evidenceSections, revisionsHtml,
  dataCitation, isBasedOn, rejudgeCounts, loadRejudge, headlineText, pctText, shortDate, STATUS, JUDGE_TYPE, FLAG_TEXT
};
