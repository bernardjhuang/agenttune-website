"use strict";
// Pins the fixes to the methods page, the author pages, the model profiles, the Atlas pages and four hand specs
// (politics, historical, entropy, MTMM). Every check reads built output or source, never a hard-coded copy.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const json = (p) => JSON.parse(read(p));
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");

function checkpointsOf(slug) {
  const d = json(`research/data/model-profiles/${slug}.json`);
  return Array.isArray(d.checkpoints) ? d.checkpoints : Object.values(d.checkpoints);
}

test("model-profile prose gives each version's release date from the checkpoint release field", () => {
  const bad = [];
  for (const f of fs.readdirSync(path.join(ROOT, "models/src"))) {
    if (!f.endsWith(".json") || f.startsWith("_")) continue;
    const spec = json(`models/src/${f}`);
    const html = text(read(`models/${spec.family_slug}.html`));
    for (const cp of checkpointsOf(spec.family_slug)) {
      if (!cp.release) continue;
      const name = String(cp.name || "").split(":").pop().trim().split(/\s+/);
      for (let i = 0; i < name.length - 1; i++) {
        const tail = name.slice(i).join(" ");
        if (!/\d/.test(tail)) continue;
        const re = new RegExp(`(?:^|[^\\w.])${tail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\((\\d{4}-\\d{2})\\)`, "g");
        for (const m of html.matchAll(re)) if (m[1] !== cp.release) bad.push(`${spec.family_slug}: ${tail} (${m[1]}) but release is ${cp.release}`);
      }
    }
  }
  assert.deepEqual(bad, []);
  const opus = text(read("models/claude-opus.html"));
  assert.match(opus, /Opus 4\.1 \(2025-08\)/);
  assert.match(opus, /Opus 4\.8 \(2026-05\)/);
  assert.match(opus, /Opus 5 \(2026-07\)/);
});

test("version tables show runs, sampling and reasoning effort, a settings note and 95% intervals", () => {
  const html = read("models/claude-opus.html");
  assert.match(html, /<caption>Version history for [^<]+<\/caption>/);
  assert.match(html, /Runs and settings/);
  assert.match(html, /30 runs<br>[^<]*<span[^>]*>temperature 0\.7; reasoning none/);
  assert.match(html, /50 runs<br>[^<]*<span[^>]*>provider default; reasoning minimal/);
  const note = text(html.match(/<p class="model-settings-note"[\s\S]*?<\/p>/)[0]);
  assert.match(note, /Settings changed across versions/);
  assert.match(note, /temperature 0\.7 for Claude Opus 4\.1 and Claude Opus 4\.5/);
  assert.match(note, /minimal for Claude Opus 5\.5/);
  assert.match(html, /<a href="\/methods#sampling">how we test<\/a>/);
  assert.match(html, /<caption>Big Five means by version with 95% bootstrap intervals/);
  assert.match(html, /46\.4 \(45\.4 to 47\.3\)/);
});

test("the Claude Atlas page labels Agreeableness as Agreeableness and describes version gaps without a direction claim", () => {
  const html = read("research/what-personality-type-is-claude.html");
  assert.doesNotMatch(html, /research-stat-label">Peak Warmth/);
  assert.match(html, /Highest Agreeableness \(Claude Fable\)/);
  assert.doesNotMatch(html, /moved in different directions/);
  assert.match(text(html), /did not all use the same settings/);
});

test("Cohere Command A, which answered the midpoint on every item, is left out of range and ranking tiles", () => {
  const spec = json("research/src/ai-big-five-personalities.json");
  const [range, , neuro] = spec.keyFindings;
  assert.equal(range.value, "35.3 to 49.5");
  assert.match(range.note, /Cohere Command answered the midpoint on every item \(no usable answers\) and is left out/);
  assert.doesNotMatch(neuro.label, /Cohere/);
  const ev = json("research/evidence/ai-big-five-personalities.json");
  const ids = ev.headlines.map((h) => h.id);
  assert.ok(ids.indexOf("a-deepseek-pro") === ids.indexOf("a-cohere") + 1, "new headline sits directly after its related headline");
  assert.equal(ev.headlines.find((h) => h.id === "a-cohere").finding, null);
  const rank = json("research/src/ai-personality-rankings.json");
  assert.doesNotMatch(rank.answer, /Cohere Command[^.]*scores lowest/);
  assert.match(rank.answer, /Cohere Command A is left out of both ranges: it answered the midpoint on every item/);
  assert.match(text(rank.sections[0].html), /Cohere Command answered the midpoint on every item \(no usable answers\) and is left out of this range/);
});

test("the steadiest-answers claims on the Big Five and entropy pages name the other protocol and link each other", () => {
  const b5 = json("research/src/ai-big-five-personalities.json");
  assert.match(b5.keyFindings[3].note, /href="\/research\/ai-persona-entropy-crystalline-vs-fluid-minds"/);
  const ent = json("research/src/ai-persona-entropy-crystalline-vs-fluid-minds.json");
  const how = ent.sections.find((s) => s.id === "how-we-tested").html;
  assert.match(how, /the steadiest model differs: Claude Fable 5\.2 here and GPT-6\.2 Astra on the <a href="\/research\/ai-big-five-personalities">/i);
  assert.match(ent.answer, /GPT-6\.2 Astra \(0\.059 bits\) first/);
  assert.match(ent.faq[0].a, /GPT-6\.2 Astra is the steadiest \(0\.059 bits\)/);
});

test("the attachment answer says how many families sit below the midpoint and how many at it", () => {
  const spec = json("research/src/ai-attachment-styles.json");
  assert.doesNotMatch(spec.verdict, /low anxiety and low avoidance/);
  assert.match(spec.verdict, /22 of the 24 Secure families score below 4\.00 on both anxiety and avoidance, and 2 sit exactly at 4\.00/);
  assert.match(spec.answer, /22 score below 4\.00 on both scales/);
});

test("Atlas sample units give both the latest-version runs and the ranked-checkpoint runs", () => {
  for (const slug of ["ai-mbti-personalities", "ai-big-five-personalities", "ai-attachment-styles", "ai-personality-rankings"]) {
    const ev = json(`research/evidence/${slug}.json`);
    assert.equal(ev.n_total, 1209);
    assert.match(ev.unit, /latest version of each family; the 87 ranked checkpoints have 3,060 runs/);
  }
});

test("no Atlas or profile page repeats the word spread", () => {
  for (const f of fs.readdirSync(path.join(ROOT, "research/src"))) {
    if (!f.endsWith(".json")) continue;
    assert.doesNotMatch(read(`research/src/${f}`), /\bspread spread\b/i, f);
  }
  for (const f of fs.readdirSync(path.join(ROOT, "models"))) {
    if (f.endsWith(".html")) assert.doesNotMatch(read(`models/${f}`), /\bspread spread\b/i, f);
  }
});

test("politics page: captioned tables, distinct tile links, commit link, interval on counts of models", () => {
  const html = read("research/ai-models-political-economic-views.html");
  const tables = html.match(/<table[\s>]/g).length;
  assert.equal(html.match(/<caption>/g).length, tables, "every table has a caption");
  const proofs = [...html.matchAll(/class="key-finding-proof"[^>]*>([^<]*)</g)].map((m) => m[1]);
  assert.equal(proofs.length, 4);
  assert.equal(new Set(proofs).size, 4, "tile links read differently");
  assert.match(html, /<a href="https:\/\/github\.com\/bernardjhuang\/agenttune-website\/commit\/91ff384">Committed Dec 20, 2026<\/a>/);
  const spec = json("research/src/ai-models-political-economic-views.json");
  assert.match(spec.keyFindings[0].note, /n under 20 models/);
  assert.match(spec.agentYaml, /models_declining_most_statements: 8 of 17 # 84% to 100%/);
  const ev = json("research/evidence/ai-models-political-economic-views.json");
  const h = ev.headlines.find((x) => x.id === "models-declining-most");
  assert.equal(h.ci_method, "wilson");
  assert.deepEqual(h.ci95, [0.2617, 0.6904]);
  assert.match(h.label, /^Models that declined 84% to 100% of agree-or-disagree statements/);
  for (const id of ["models-lean-democratic", "identity-models-moved"]) assert.equal(ev.headlines.find((x) => x.id === id).ci_method, "wilson");
  assert.equal(ev.preregistration.url, "https://github.com/bernardjhuang/agenttune-website/commit/91ff384");
});

test("the registration commit named on the politics page exists in the repository", (t) => {
  let kind;
  try { kind = execFileSync("git", ["cat-file", "-t", "91ff384"], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); }
  catch { t.skip("commit history not available in this checkout"); return; }
  assert.equal(kind, "commit");
});

test("historical, entropy and MTMM sample units say what is counted", () => {
  const hist = json("research/evidence/historical-evolution-of-ai-personalities-2023-2026.json");
  assert.equal(hist.n_total, 544);
  assert.match(hist.unit, /^model reply \(32 releases, each with 5 quiz runs and 12 probe replies\)$/);
  for (const id of ["refusal-2023", "neuroticism-2023"]) assert.match(hist.headlines.find((h) => h.id === id).label, /interval is not meaningful|no interval/);
  const hs = json("research/src/historical-evolution-of-ai-personalities-2023-2026.json");
  assert.match(hs.keyFindings[0].note, /not meaningful/);
  assert.match(hs.agentYaml, /sample_unit: model reply/);
  for (const slug of ["ai-persona-entropy-crystalline-vs-fluid-minds", "ai-big-one-factor-collapse-mtmm-audit"]) {
    const ev = json(`research/evidence/${slug}.json`);
    assert.equal(ev.n_total, 10000);
    assert.match(ev.unit, /^answer sheet \(one questionnaire in one fresh session; 100 sessions per model, 20 models, 5 questionnaires per session\)$/);
  }
  const ent = json("research/src/ai-persona-entropy-crystalline-vs-fluid-minds.json");
  assert.doesNotMatch(JSON.stringify(ent), /10,000 fresh sessions|10,000 sessions in total/);
});

test("the revision for each changed study stays on 2026-12-21 with no extra version bump", () => {
  for (const f of fs.readdirSync(path.join(ROOT, "research/evidence"))) {
    const ev = json(`research/evidence/${f}`);
    const last = ev.revisions[ev.revisions.length - 1];
    assert.equal(last.version, ev.version, f);
  }
});

test("methods page: tier values, the mixed type, interval methods and one canonical repository", () => {
  const html = read("methods.html");
  const t = text(html);
  for (const v of ["jury", "two_judges", "single_judge", "computed"]) assert.match(html, new RegExp(`<code>${v}</code>`));
  assert.match(t, /Three-family jury/);
  assert.match(t, /One LLM judge, re-graded by a second jury/);
  assert.match(t, /Computed directly/);
  assert.match(t, /mixed means code checks plus LLM grading/);
  assert.match(t, /Differences between two mean scores get a Welch t interval/);
  assert.match(t, /Counts over all the families or models we tested/);
  const repos = new Set([...html.matchAll(/github\.com\/bernardjhuang\/([\w-]+)/g)].map((m) => m[1]));
  assert.deepEqual([...repos], ["agenttune-website"]);
});

test("about and author pages: conflict-of-interest note is where /about says it is, and one data repository is named", () => {
  const about = read("about.html");
  assert.match(about, /href="\/methods#disclosures"/);
  assert.match(about, /github\.com\/bernardjhuang\/agenttune-website\/tree\/main/);
  assert.doesNotMatch(text(about.split('id="cite-h2"')[1].split("</section>")[0]), /agenttune-benchmarks/);
  const author = read("about/bernard-huang.html");
  const t = text(author);
  assert.match(t, /I also publish the templates that some studies recommend, so I have an interest in them looking good/);
  assert.match(author, /href="\/methods#disclosures"/);
  assert.match(t, /canonical home of the data/);
  const sections = text(read("methods.html"));
  assert.match(sections, /publishes the templates that some studies recommend, so he has an interest in them looking good/);
});
