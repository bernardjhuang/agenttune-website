"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROLES, BLUEPRINTS } = require("../tools/specialist-roles");

const read = (file) => fs.readFileSync(path.resolve(__dirname, "../dist", file), "utf8");
const hub = read("library/index.html");
const unescape = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

function inOrder(html, markers) {
  let previous = -1;
  for (const marker of markers) {
    const offset = html.indexOf(marker);
    assert.ok(offset > previous, marker + " is missing or out of order");
    previous = offset;
  }
}

test("The hub opens with the chooser and the task starters, then one filter bar and one list of all 68", () => {
  inOrder(hub, ['class="hub-header', 'class="lb-chooser"', 'id="find-task"', 'id="browse-templates"', 'data-lb-filter', 'id="all-templates"']);
  assert.equal((hub.match(/<li class="lb-row" data-kind="(?:role|style)"/g) || []).length, 68);
  assert.equal((hub.match(/<li class="lb-row" data-kind="role"/g) || []).length, 25);
  assert.equal((hub.match(/<li class="lb-row" data-kind="style"/g) || []).length, 43);
  assert.equal((hub.match(/<li class="lb-row" data-kind="pod"/g) || []).length, BLUEPRINTS.length);
  // The three-way chooser names the three jobs and reaches the Claude Code pages.
  for (const text of ["I have a job", "I want a reply style", "I use Claude Code"]) assert.ok(hub.includes(text), text);
  assert.match(hub, /href="\/subagents\/"/);
  assert.match(hub, /href="\/output-styles\/"/);
  // Plain counts: 68 = 25 + 43; the 72 is the map the roles came from.
  assert.match(hub, /68 templates: 25 roles and 43 reply styles\./);
  assert.match(hub, /72-role map/);
  assert.match(hub, /href="\/tools\/instruction-test-bench#compare"/);
  // Collapsed explanation sits after the list.
  assert.ok(hub.indexOf('id="try-it"') > hub.indexOf('id="all-templates"'));
  assert.doesNotMatch(hub, /type-strip/);
  for (const asset of ["resources/tools/task-library.js", "resources/tools/task-library.css", "resources/tools/library-filter.js"]) {
    assert.ok(read(asset).length > 0, asset);
    assert.ok(hub.includes("/" + asset), asset);
  }
  // Every row has a per-row Copy that points at the published file for that template.
  for (const role of ROLES) {
    assert.ok(hub.includes('href="/library/roles/' + role.slug + '"'), role.slug);
    assert.ok(hub.includes('data-lb-row-copy="/resources/roles/' + role.slug + '.md"'), role.slug);
    assert.equal(read("resources/roles/" + role.slug + ".md").trim(), role.templateBody.trim());
  }
});

test("Task starters are real templates and carry the same text as that template's page", () => {
  const data = hub.match(/<script type="application\/json" id="task-data">([\s\S]*?)<\/script>/);
  assert.ok(data, "Starter data missing");
  const tasks = JSON.parse(data[1]);
  assert.equal(tasks.length, 6);
  for (const task of tasks) {
    assert.ok(task.text && task.example && task.expect, task.id);
    assert.equal(task.text, read(task.copy.slice(1)).trim(), task.id);
    const page = read(task.href.slice(1) + ".html");
    assert.ok(page.includes(JSON.stringify(task.text).replace(/</g, "\\u003c")), task.id + " page copy text");
    assert.ok(hub.includes('href="' + task.href + '"'), task.id);
  }
  assert.deepEqual(tasks.map((t) => t.href).slice(1), ["/library/roles/red-team-critic", "/library/roles/content-editor", "/library/roles/project-manager", "/library/roles/code-reviewer", "/library/roles/research-analyst"]);
  assert.ok(unescape(hub.match(/<textarea id="task-rules"[^>]*>([\s\S]*?)<\/textarea>/)[1]).includes(tasks[0].text));
  assert.ok(JSON.parse(hub.match(/id="app-data">([\s\S]*?)<\/script>/)[1]).some((a) => a.id === "claude-code"));
});

test("Task chips show a template, retarget the app and copy exactly what is shown", async () => {
  const { fixture } = require("./browser-fixture.cjs");
  const { ctx, ids, run } = fixture(hub);
  ctx.location.hash = "";
  ctx.Option = function (name, value) { this.text = name; this.value = value; };
  for (const id of ["task-app", "pick"]) ids.get(id).add = (option) => ids.get(id).append(option);
  ids.get("task-data").textContent = hub.match(/id="task-data">([\s\S]*?)<\/script>/)[1];
  ids.get("app-data").textContent = hub.match(/id="app-data">([\s\S]*?)<\/script>/)[1];
  const tasks = JSON.parse(ids.get("task-data").textContent);
  let copied;
  ctx.navigator.clipboard.writeText = async (value) => { copied = value; };
  run("resources/tools/task-library.js");
  const chips = ids.get("tasks").children;
  assert.equal(chips.length, 6);
  assert.equal(ids.get("task-rules").value, tasks[0].text);
  chips[4].onclick();
  assert.equal(ids.get("task-title").textContent, "Code review");
  assert.equal(ids.get("source").href, "/library/roles/code-reviewer");
  assert.equal(ids.get("task-rules").value, tasks[4].text);
  await ids.get("copy").onclick();
  assert.equal(copied, tasks[4].text);
  // Claude Code shows the subagent path for a role.
  const apps = JSON.parse(ids.get("app-data").textContent);
  ids.get("task-app").value = String(apps.findIndex((a) => a.id === "claude-code"));
  ids.get("task-app").onchange();
  assert.equal(ids.get("path").textContent, ".claude/agents/code-reviewer.md");
  // Editing stays in the page and is what gets copied.
  ids.get("edit").onclick();
  ids.get("task-rules").value = "My own instructions";
  ids.get("task-rules").oninput();
  await ids.get("copy").onclick();
  assert.equal(copied, "My own instructions");
  chips[0].onclick();
  assert.equal(ids.get("task-rules").value, tasks[0].text);
});

test("The filter bar combines search, kind, group and app, and counts what it shows", () => {
  const { fixture } = require("./browser-fixture.cjs");
  const { ctx, document, ids, run } = fixture(hub);
  ctx.location.hash = "";
  const rows = Array.from(hub.matchAll(/<li class="lb-row" data-kind="([^"]+)" data-group="([^"]+)" data-chars="(\d*)" data-words="([^"]*)">/g), ([, kind, group, chars, words]) => {
    const fit = { hidden: true, dataset: {}, textContent: "" };
    return { hidden: false, dataset: { kind, group, chars, words: words.replace(/&amp;/g, "&") }, querySelector: (sel) => (sel === "[data-lb-fit]" ? fit : { textContent: "" }), fit };
  });
  assert.equal(rows.length, 68 + BLUEPRINTS.length);
  const form = { hidden: true, addEventListener() {} };
  document.querySelector = (sel) => (sel === "[data-lb-filter]" ? form : null);
  document.querySelectorAll = (sel) => (sel === "#all-templates .lb-row" ? rows : []);
  ids.get("app-data").textContent = hub.match(/id="app-data">([\s\S]*?)<\/script>/)[1];
  ids.get("lb-group").querySelectorAll = () => [];
  ids.get("lb-group").selectedOptions = [];
  ids.get("lb-q").value = ""; ids.get("lb-kind").value = ""; ids.get("lb-group").value = ""; ids.get("lb-app").value = "";
  run("resources/tools/library-filter.js");
  assert.equal(form.hidden, false);
  const shown = () => rows.filter((r) => !r.hidden && r.dataset.kind !== "pod").length;
  assert.equal(shown(), 68);
  ids.get("lb-q").value = "code review"; ids.get("lb-q").fire("input");
  assert.ok(shown() >= 1 && shown() < 5);
  assert.ok(!rows.find((r) => r.dataset.words.includes("code reviewer")).hidden);
  ids.get("lb-q").value = "UI"; ids.get("lb-q").fire("input");
  assert.ok(!rows.find((r) => r.dataset.words.includes("ux-product-designer") || r.dataset.words.includes("ux & product designer")).hidden);
  ids.get("lb-q").value = ""; ids.get("lb-kind").value = "style"; ids.get("lb-kind").fire("input");
  assert.equal(shown(), 43);
  ids.get("lb-kind").value = "role"; ids.get("lb-group").value = "engineering"; ids.get("lb-group").fire("input");
  assert.equal(shown(), ROLES.filter((r) => r.group === "engineering").length);
  assert.match(ids.get("lb-count").textContent, /^6 templates$/);
  ids.get("lb-kind").value = ""; ids.get("lb-group").value = ""; ids.get("lb-app").value = "chatgpt"; ids.get("lb-app").fire("input");
  // Every template is under ChatGPT's 1,500-character field, and the list says so.
  assert.ok(rows.filter((r) => r.dataset.kind !== "pod").every((r) => r.fit.textContent === "Fits" && r.fit.hidden === false));
  assert.match(ids.get("lb-app-note").textContent, /Custom Instructions/);
  ids.get("lb-q").value = "zzzz"; ids.get("lb-app").value = ""; ids.get("lb-q").fire("input");
  assert.equal(ids.get("lb-empty").hidden, false);
});

const copyTextOf = (html) => JSON.parse(html.match(/<script type="application\/json" id="lb-copy-text">([\s\S]*?)<\/script>/)[1]);
const TABS = ["chatgpt", "claude", "gemini", "muse", "claude-code", "codex", "cursor"];

test("Every role page has one Copy text, per-app install tabs with a Claude Code subagent, and one section order", () => {
  for (const role of ROLES) {
    const html = read("library/roles/" + role.slug + ".html");
    inOrder(html, ['id="role-copy"', 'class="lb-ba', 'id="install"', 'id="edit"', 'id="raw"', 'id="rules"', 'id="team"', 'id="evidence"', 'id="faq"']);
    assert.equal(copyTextOf(html), role.templateBody.trim(), role.slug);
    for (const tab of TABS) assert.ok(html.includes('data-lb-tab="' + tab + '"'), role.slug + " " + tab);
    assert.ok(html.includes("<code>.claude/agents/" + role.slug + ".md</code>"), role.slug);
    assert.ok(html.includes('data-lb-src="/subagents/' + role.slug + '.md"'), role.slug);
    assert.ok(html.includes('href="/resources/roles/' + role.slug + '.md" download'), role.slug);
    assert.ok(html.includes("roleEditor: true"), role.slug);
    assert.ok(html.includes("weighted profile estimates"), role.slug);
    const pods = BLUEPRINTS.filter((pod) => pod.seats.includes(role.slug));
    for (const pod of pods) assert.ok(html.includes('href="/subagents/#' + pod.id + '"'), role.slug + " links its pod page");
    assert.ok(html.includes('href="/subagents/"'), role.slug + " links the pods page");
    assert.ok(!/Copy base template|#\d+ \/ 72/.test(html), role.slug);
    assert.equal((html.match(/<nav class="lb-anchors"[\s\S]*?<\/nav>/)[0].match(/<a /g) || []).length, 4, role.slug);
  }
  assert.match(read("library/roles/code-reviewer.html"), /Request changes\. Two issues block the release/);
});

test("Every tuning page leads with the effect and an example, then install tabs with the Copy near the top", () => {
  const catalog = require("../library/index.json");
  assert.equal(catalog.tunings.length, 43);
  for (const t of catalog.tunings) {
    const html = read(new URL(t.page).pathname.slice(1) + ".html");
    inOrder(html, ['class="hub-header lb-hero"', 'id="example"', 'id="install"', 'class="lb-anchors"', 'id="edit"', 'id="raw"', 'id="rules"', 'id="related"', 'id="evidence"', 'id="faq"']);
    assert.equal(copyTextOf(html), read(new URL(t.body).pathname.slice(1)).trim(), t.slug);
    for (const tab of TABS) assert.ok(html.includes('data-lb-tab="' + tab + '"'), t.slug + " " + tab);
    assert.ok(html.includes("~/.claude/output-styles/agenttune-" + t.system + "-" + t.slug + ".md"), t.slug);
    assert.doesNotMatch(html, /class="c-editor|Read-only template|lib-v2-jump|data-prompt-model/, t.slug);
    // The first Copy sits before every collapsed section and well inside the first screens.
    const copyAt = html.indexOf("data-lb-copy");
    assert.ok(copyAt > 0 && copyAt < html.indexOf('id="edit"'), t.slug);
    assert.ok(html.indexOf('id="install"') < html.indexOf('id="rules"'), t.slug);
    assert.equal((html.match(/<nav class="lb-anchors"[\s\S]*?<\/nav>/)[0].match(/<a /g) || []).length, 4, t.slug);
    assert.ok(html.includes("integration-deep"), t.slug);
  }
});

test("/subagents/ lists the five pods with every seat file and /output-styles/ lists all 43 styles", () => {
  const subs = read("subagents/index.html");
  for (const pod of BLUEPRINTS) {
    assert.ok(subs.includes('id="' + pod.id + '"'), pod.id);
    for (const seat of pod.seats) {
      assert.ok(subs.includes('href="/library/roles/' + seat + '"'), pod.id + " " + seat);
      assert.ok(subs.includes('data-lb-src="/subagents/' + seat + '.md"'), seat);
    }
    assert.ok(subs.includes("for s in " + pod.seats.join(" ") + "; do curl"), pod.id + " install command");
  }
  const styles = read("output-styles/index.html");
  assert.equal((styles.match(/data-lb-src="\/output-styles\/agenttune-/g) || []).length, 43);
  assert.match(styles, /\/output-style/);
  const sitemap = read("sitemap.xml");
  for (const route of ["/subagents/", "/output-styles/"]) assert.ok(sitemap.includes("<loc>https://agent-tune.com" + route + "</loc>"), route);
  for (const page of [subs, styles]) assert.doesNotMatch(page, /name="robots"[^>]*noindex/);
});
