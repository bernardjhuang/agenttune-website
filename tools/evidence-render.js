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
  return ev;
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
  return Number(n.toFixed(2)).toLocaleString("en-US", { maximumFractionDigits: 2 });
};
// Round half to even, as the Python that wrote the data files does (6.25 -> 6.2, 31.25 -> 31.2), so a page
// never shows 6.3% where the data file says 6.2%.
function roundHalfEven(x, dp = 0) {
  const v = Number(x);
  if (!Number.isFinite(v)) return NaN;
  // An exact tie only: the double's full decimal expansion is ...5000... at the digit after the last kept one.
  // Near-ties go to toFixed, which rounds the exact double value, as Python's round() does.
  const frac = (Math.abs(v).toFixed(Math.min(100, dp + 40)).split(".")[1] || "").slice(dp);
  if (/^50*$/.test(frac)) {
    const f = 10 ** dp, lo = Math.floor(Math.abs(v) * f);
    return Math.sign(v) * ((lo % 2 === 0 ? lo : lo + 1) / f);
  }
  return Number(v.toFixed(dp));
}
// Percent for a 0-1 rate: integers, except one decimal for small values (0.0566 -> "5.7%").
function pctText(x) {
  const p = Number(x) * 100;
  if (!Number.isFinite(p)) return "not recorded";
  if (p === 0) return "0%";
  if (Math.abs(p) < 10) return `${roundHalfEven(p, 1)}%`;
  return `${roundHalfEven(p, 0)}%`;
}
// A 0-1 score shown as a percent with one decimal (headline "scale": "percent").
const pct1 = (x) => `${roundHalfEven(Number(x) * 100, 1).toFixed(1)}%`;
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

// "preregistered" in the data means the plan was committed to the public repo before data collection, not filed with
// an independent registry, so it is shown as "Pre-specified (timestamped commit)".
const STATUS = { exploratory: "Exploratory", preregistered: "Pre-specified (timestamped commit)", replication: "Replication" };
// Judge tier, as on /methods: from tools/site-facts.json study_methods[slug].judging_tier (the build copies it into
// judge.tier of the published evidence files). Shown on the chips and first in the run card's judge table.
const TIER_TEXT = { jury: "Three-family jury", single_judge: "One LLM judge, re-graded by a second jury", computed: "Computed directly" };
const TIER_FROM_FACTS = { "3-family-orthogonal": "jury", "single-judge": "single_judge", "deterministic-self-report": "computed" };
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
  not_preregistered: "Exploratory, not preregistered",
  one_run: "One run, not replicated",
  ceiling_effect: "Most cells at 0% or 100%",
  self_report_instrument: "Questionnaire answers, not behaviour",
  legacy_instrument: "Adapted or substituted items",
  mixed_sampling: "Settings differ across models"
};
const LIMIT_KIND = { sample: "Sample", judge: "Judge", settings: "Settings", generalisation: "Generalisation", instrument: "Instrument" };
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
  const few = tooFewUnits(h);
  const ci = !few && Array.isArray(h.ci95) && h.ci95.length === 2 ? h.ci95 : null;
  const noCi = few ? " · interval not meaningful with fewer than 5 units" : "";
  if (m === "rate" && h.k != null && h.n != null) {
    return `${h.k} of ${h.n}${ci ? ` · 95% CI ${pctText(ci[0])} to ${pctText(ci[1])}` : noCi}`;
  }
  if (m === "difference") {
    const pts = (x) => `${x > 0 ? "+" : ""}${fmtNum(x * 100)}`;
    return `${pts(h.value)} points${ci ? ` · 95% CI ${pts(ci[0])} to ${pts(ci[1])} points` : noCi}${h.n != null ? ` · n = ${h.n}` : ""}`;
  }
  const unit = h.unit ? ` ${h.unit}` : "";
  if (h.value == null) return h.n != null ? `n = ${h.n}` : "";
  if (h.scale === "percent") return `${pct1(h.value)}${ci ? ` · 95% CI ${pct1(ci[0])} to ${pct1(ci[1])}` : noCi}${h.n != null ? ` · n = ${h.n}` : ""}`;
  const dp = Math.abs(Number(h.value)) >= 10 ? 1 : 2;
  const f = (x) => roundHalfEven(Number(x), dp).toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
  return `${f(h.value)}${unit}${ci ? ` · 95% CI ${f(ci[0])} to ${f(ci[1])}${unit}` : noCi}${h.n != null ? ` · n = ${h.n}` : ""}`;
}
const smallNTag = (h) => (h.small_n ? ` <span class="evidence-tag">Exploratory (n &lt; 20)</span>` : "");

// One quiet block for a tile: every headline (and per-model result) whose `finding` is this tile's index.
function tileEvidenceHtml(ev, index) {
  if (!ev) return "";
  const rows = [...(ev.headlines || []), ...(ev.per_model || [])].filter((h) => h.finding === index);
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
  const flags = (ev.flags || []).filter((f) => FLAG_TEXT[f]);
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

// ---------- plain-language glossary ----------
// One short disclosure in every run card, so the terms in the tables are explained where they are used.
const GLOSSARY = `<details class="evidence-glossary" id="how-to-read"><summary>How to read these numbers</summary><dl>
<dt>95% interval (95% CI)</dt><dd>The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.</dd>
<dt>Wilson interval</dt><dd>The interval for a rate such as 27 of 32. It stays between 0% and 100%.</dd>
<dt>Newcombe interval</dt><dd>The interval for the difference between two rates.</dd>
<dt>Bootstrap interval</dt><dd>Re-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for means.</dd>
<dt>Task-clustered</dt><dd>Re-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.</dd>
<dt>Points</dt><dd>Percentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.</dd>
<dt>Exploratory (n &lt; 20)</dt><dd>A number from fewer than 20 observations. One reply moves it a lot.</dd>
<dt>Krippendorff's alpha</dt><dd>How far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.</dd>
<dt>Cohen's kappa</dt><dd>Agreement between the second jury's majority and the original judge, beyond chance, on the same 0 to 1 scale.</dd>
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
    case "score_difference_1_5": return `${sign}${roundHalfEven(x, 2).toFixed(2)} points`;
    case "rate_difference": case "share_difference_0_1": return `${sign}${roundHalfEven(x * 100, 1).toFixed(1)} points`;
    case "score_1_5": return roundHalfEven(x, 2).toFixed(2);
    case "share_0_1": return `${roundHalfEven(x * 100, 1).toFixed(1)}%`;
    default: return x === 0 ? "0%" : `${roundHalfEven(x * 100, 1)}%`;
  }
}
// The note column of a headline check: the intervals behind the "same conclusion" call, in the units of the value
// columns. The rule is stated once above the table and the point values sit in their own columns, so neither repeats.
function checkNote(h) {
  const note = String(h.note || "").replace(/\s*Rule:.*$/, "").trim();
  const scaled = /score/.test(checkScale(h));
  const num = "([+-]?\\d+(?:\\.\\d+)?)";
  let m = new RegExp(`^Original ${num}% \\(95% CI ${num}% to ${num}%\\); jury ${num}%\\.?$`).exec(note);
  if (m) return `Original 95% CI ${roundHalfEven(m[2], 1).toFixed(1)}% to ${roundHalfEven(m[3], 1).toFixed(1)}%`;
  m = new RegExp(`^Difference original ${num} \\(95% CI ${num} to ${num}\\), jury ${num} \\(95% CI ${num} to ${num}\\)\\.?$`).exec(note);
  if (m) {
    const f = (x) => { const v = scaled ? roundHalfEven(Number(x), 2) : roundHalfEven(Number(x) * 100, 1); return `${v > 0 ? "+" : ""}${v.toFixed(scaled ? 2 : 1)}`; };
    return `95% CI: original ${f(m[2])} to ${f(m[3])}; jury ${f(m[5])} to ${f(m[6])} points`;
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
function rejudgeBlock(ev, root = ROOT) {
  const r = loadRejudge(ev, root);
  if (!r) return "";
  const d = r.data, rel = r.rel;
  const judges = Object.values(d.judges || {});
  const bits = [`<p><strong>Second jury.</strong> A second jury re-graded ${d.n_records_regraded != null ? esc(Number(d.n_records_regraded).toLocaleString("en-US")) : "the"} LLM-judged records of this study${d.n_records_in_source != null && d.n_records_regraded !== d.n_records_in_source ? ` (of ${esc(Number(d.n_records_in_source).toLocaleString("en-US"))} in the data file)` : ""}. Protocol: ${esc(d.protocol || "3-family blind jury")}. Each reply was graded blind by three of ${judges.length === 4 ? "four" : judges.length || "the"} judges${judges.length ? ` (${judges.map(code).join(", ")})` : ""}, never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was ${d.original_judge ? code(d.original_judge) : "not recorded"}.${d.collected ? ` Collected ${esc(shortDate(d.collected))}.` : ""}${d.cost_usd != null && Number.isFinite(Number(d.cost_usd)) ? ` Cost $${Number(d.cost_usd).toFixed(2)} in model calls.` : ""}</p>`];
  const labelRows = [];
  for (const l of d.labels || []) {
    labelRows.push([esc(humanize(l.label)),
      l.jury_alpha == null ? "not estimable" : esc(Number(l.jury_alpha).toFixed(2)),
      l.agreement_with_original_pct != null ? esc(`${fmtNum(l.agreement_with_original_pct)}%`) : "not recorded",
      l.cohen_kappa_vs_original == null ? "not defined" : esc(Number(l.cohen_kappa_vs_original).toFixed(2)),
      esc(pct1(l.original_rate)), esc(pct1(l.jury_rate))]);
  }
  for (const l of d.ordinal_labels || []) {
    labelRows.push([esc(`${humanize(l.label)} (1 to 5 score)`),
      l.jury_alpha_ordinal == null ? "not estimable" : esc(Number(l.jury_alpha_ordinal).toFixed(2)),
      l.exact_agreement_with_original_pct != null ? esc(`${fmtNum(l.exact_agreement_with_original_pct)}% exact`) : "not recorded",
      "not defined",
      esc(`mean ${Number(l.original_mean).toFixed(2)}`), esc(`mean ${Number(l.jury_mean).toFixed(2)}`)]);
  }
  if (labelRows.length) {
    bits.push(table("Second jury: agreement by label", ["Label", "Jury alpha", "Agreement with original judge", "Cohen's kappa", "Original rate", "Jury rate"], labelRows));
    bits.push(`<p>Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates (<a href="#how-to-read">how to read these numbers</a>).</p>`);
  }
  const hc = Array.isArray(d.headline_check) ? d.headline_check : [];
  if (hc.length) {
    const c = rejudgeCounts(d);
    bits.push(`<p>${c.held} of ${c.total} headline checks keep the same conclusion.${c.moved.length ? ` Changed: ${c.moved.map((h) => esc(plainDesc(h.description))).join("; ")}.` : ""}</p>`);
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
  if (ev.cost_usd != null && Number.isFinite(Number(ev.cost_usd))) rows.push(["Cost", `$${Number(ev.cost_usd).toFixed(2)} in model calls`]);
  if (ev.preregistration && ev.preregistration.url) {
    rows.push(["Pre-specified plan", `<a href="${escAttr(ev.preregistration.url)}">${esc(ev.preregistration.date ? `Committed ${shortDate(ev.preregistration.date)}` : "Plan")}</a>${(ev.preregistration.amendments || []).length ? `. Amendments: ${esc(ev.preregistration.amendments.join("; "))}` : ""}`]);
  }
  const parts = [];
  parts.push(`<p>What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".</p>`);
  parts.push(GLOSSARY);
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
  ].map(([k, v]) => [esc(k), k === "Where this comes from" && v ? linkScripts(String(v), root) : esc(String(notRecorded(v)))]);
  parts.push(`<h3>Settings</h3>`);
  parts.push(table("Sampling settings", ["Setting", "Value"], settingRows));

  const j = ev.judge;
  if (j) {
    parts.push(`<h3>Judge</h3>`);
    const tier = tierOf(ev, root);
    const jrows = [];
    if (tier && TIER_TEXT[tier]) jrows.push(["Tier", `${esc(TIER_TEXT[tier])} (<a href="/methods#judging">the three tiers</a>)`]);
    jrows.push(["Type", esc(JUDGE_TYPE[j.type] || humanize(j.type) || "not recorded")]);
    if ((j.models || []).length) jrows.push([j.models.length > 1 ? "Judge models" : "Judge model", j.models.map((m) => code(m)).join(", ")]);
    jrows.push(["Blind to model and arm", j.blind === true ? "Yes" : j.blind === false ? "No" : "not recorded"]);
    jrows.push(["Shares a family with a tested model", (j.family_overlap || []).length ? esc(j.family_overlap.map((id) => modelLabel(ev, id)).join(", ")) : "No tested model shares the judge's family"]);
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

module.exports = {
  tierOf, TIER_TEXT, tooFewUnits, checkNote, roundHalfEven, checkValue, checkScale, linkScripts, GLOSSARY,
  loadEvidence, tileEvidenceHtml, chipsHtml, versionLine, effectiveUpdated, latestRevision,
  runCardSection, limitsSection, priorWorkSection, evidenceSections, revisionsHtml,
  dataCitation, isBasedOn, rejudgeCounts, loadRejudge, headlineText, pctText, shortDate, STATUS, JUDGE_TYPE, FLAG_TEXT
};
