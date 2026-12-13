"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROLES } = require("../tools/specialist-roles");

const read = (file) => fs.readFileSync(path.resolve(__dirname, "../dist", file), "utf8");
const hub = read("library/index.html");

function inOrder(html, markers) {
  let previous = -1;
  for (const marker of markers) {
    const offset = html.indexOf(marker);
    assert.ok(offset > previous, marker + " is missing or out of order");
    previous = offset;
  }
}

test("The finder leaves all 68 links and a readable starter in the static library", () => {
  inOrder(hub, ['id="find-task"', 'id="task-query"', 'id="task-rules"',
    'id="browse-templates"', 'data-resource-filter="library"', 'id="all-types-strips"']);
  assert.equal((hub.match(/<a class="type-card card-accent"/g) || []).length, 68);
  assert.match(hub, /href="#browse-templates">Browse all 68/);
  assert.match(hub, /href="\/tools\/instruction-test-bench#compare"/);
  for (const extension of ["js", "css"]) {
    const asset = "resources/tools/task-library." + extension;
    assert.ok(read(asset).length > 0);
    assert.ok(hub.includes("/" + asset));
  }
});

test("Starter rules match the published templates and excerpts", () => {
  const data = hub.match(/<script type="application\/json" id="task-data">([\s\S]*?)<\/script>/);
  assert.ok(data, "Starter data missing");
  const tasks = JSON.parse(data[1]);
  assert.equal(tasks.length, 6);
  for (const [index, slug] of ["concise-assistant", "thinking-partner", "writing-editor", "task-coordinator"].entries()) {
    assert.equal(tasks[index].rules, read("resources/muse/" + slug + ".md").trim());
  }
  assert.ok(hub.match(/<textarea id="task-rules"[^>]*>([\s\S]*?)<\/textarea>/)[1].includes(tasks[0].rules));
  assert.ok(read("resources/roles/code-reviewer.md").includes(tasks[4].rules));
  assert.ok(read("guides/grok-personality-settings.html").includes(tasks[5].rules));
  for (const card of tasks) assert.ok(card.rules && card.example);
});

test("Every role gives the exact base length, template, example and separate app export", () => {
  for (const role of ROLES) {
    const html = read("library/roles/" + role.slug + ".html");
    inOrder(html, ['id="role-copy"', 'id="role-plain"', 'class="role-example"', 'id="install"', 'id="editor"']);
    assert.ok(html.includes("Preview the base template · " + role.templateBody.trim().length.toLocaleString("en-US") + " characters"), role.slug);
    assert.ok(html.includes('href="/resources/roles/' + role.slug + '.md" download'), role.slug);
    assert.match(html, /roleEditor: true/);
    assert.match(html, /weighted profile estimates/);
  }
  assert.match(read("library/roles/code-reviewer.html"), /Request changes\. Two issues block the release/);
});

test("App and task aliases reach the correct preview, role links and editable copy", async () => {
  const { fixture } = require("./browser-fixture.cjs");
  const { ctx, document, ids, run, storage } = fixture(hub);
  ctx.location.hash = "";
  ctx.Option = function (name, value) { this.text = name; this.value = value; };
  const starter = document.createElement("aside");
  starter.before = () => {};
  const rules = ids.get("task-rules");
  rules.closest = () => starter;
  ids.get("task-app").add = option => ids.get("task-app").append(option);
  ids.get("task-data").textContent = hub.match(/id="task-data">([\s\S]*?)<\/script>/)[1];
  const catalog = Array.from(hub.matchAll(/<a class="type-card card-accent" href="([^"]+)"[\s\S]*?<\/a>/g), ([html, href]) => {
    const link = document.createElement("a");
    link.setAttribute("href", href);
    link.href = href;
    for (const [, cls, text] of html.matchAll(/class="(type-card-[^"]+)"[^>]*>([^<]+)/g)) {
      link.querySelector("." + cls).textContent = text.replaceAll("&amp;", "&");
    }
    return link;
  });
  document.querySelectorAll = selector => selector.endsWith("a.type-card") ? catalog : [];
  let copied;
  ctx.navigator.clipboard.writeText = async value => { copied = value; };
  run("resources/tools/task-library.js");
  const find = term => {
    ids.get("task-query").value = term;
    ids.get("task-query").oninput();
    return ids.get("catalog-matches").children.map(item => item.href);
  };
  for (const { name, slug } of ROLES) {
    assert.ok(find("ChatGPT " + name).includes("/library/roles/" + slug), name);
  }
  assert.ok(find("UI").includes("/library/roles/ux-product-designer"));
  assert.equal(starter.hidden, true);
  assert.ok(find("INTJ").includes("/library/mbti/intj"));
  assert.ok(find("Claude product manager").includes("#browse-templates=product%20manager"));
  assert.equal(ids.get("path").href, "/guides/claude-personality");
  find("Chat GPT no fluff");
  assert.equal(starter.hidden, false);
  assert.equal(ids.get("task-title").textContent, "Shorter answers");
  assert.equal(ids.get("path").href, "/guides/chatgpt-personality-settings");
  ids.get("edit").onclick();
  rules.value = "My own instructions";
  rules.oninput();
  find("Grok news");
  assert.equal(ids.get("task-title").textContent, "Check the facts");
  find("brevity");
  await ids.get("copy").onclick();
  assert.equal(copied, "My own instructions");
  assert.equal(storage.size, 0);
});
