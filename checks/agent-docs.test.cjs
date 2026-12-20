const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const {resources} = require('../resources/catalog.json');
const {studies: briefs} = require('../research/data/november-2026-agent-research-briefs.json');
const {counts} = require('../tools/site-facts.json');
const studies = resources.filter(r => r.kind === 'research');
const profiles = resources.filter(r => r.kind === 'model');

test('agent documentation and catalog identify exactly the studies covered by research briefs', () => {
  const byURL = new Map(briefs.map(b => [b.url, b]));
  assert.equal(byURL.size, counts.behavioral_briefs);
  assert.equal(briefs.length, byURL.size);
  assert.equal(studies.length, counts.studies);
  assert.equal(profiles.length, counts.model_families);
  assert.equal(studies.filter(s => s.research_brief_id).length, briefs.length);
  for (const study of studies) {
    const brief = byURL.get(study.url);
    assert.equal(study.research_brief_id, brief?.study_id ?? null, study.url);
    if (brief) assert.equal(study.markdown, brief.markdown_url);
  }
  for (const r of resources) {
    const url = new URL(r.markdown);
    assert.equal(url.origin, 'https://agent-tune.com');
    assert.ok(read(url.pathname.slice(1)).trim(), r.markdown);
  }
  const docs = read('agents.md');
  assert.ok(docs.includes('cover ' + briefs.length + ' of the ' + studies.length + ' studies'));
  assert.ok(docs.includes('https://agent-tune.com/models/index.md'));
  assert.ok(docs.includes('Accept: text/markdown'));
  assert.doesNotMatch(docs, /append .* to any page|all 153 pages|for every empirical study/i);
});

test('each declared Markdown YAML block parses and identifies the correct study or model', () => {
  const blocks = {};
  for (const r of [...studies, ...profiles]) {
    const md = read(new URL(r.markdown).pathname.slice(1));
    const matches = [...md.matchAll(/^```ya?ml\r?\n([\s\S]*?)\r?\n```\s*$/gmi)];
    assert.equal(matches.length, r.kind === 'model' || r.research_brief_id ? 1 : 0, r.markdown);
    if (matches.length) blocks[r.url] = matches[0][1];
  }
  // Parse the published blocks in one pass with the system Ruby's safe YAML loader.
  const parsed = JSON.parse(execFileSync('ruby', ['-rjson', '-ryaml', '-e', `
    result = {}
    JSON.parse(STDIN.read).each do |url, text|
      begin
        result[url] = YAML.safe_load(text)
      rescue Psych::Exception => error
        abort "#{url} — #{error.message}"
      end
    end
    puts JSON.generate(result)
  `], {input: JSON.stringify(blocks), encoding: 'utf8'}));
  for (const brief of briefs) {
    assert.equal(parsed[brief.url].study_id, brief.study_id, brief.url);
    assert.equal(parsed[brief.url].sample_size, brief.sample_size, brief.url);
  }
  for (const r of profiles) assert.equal(parsed[r.url].family_slug, r.id, r.url);
});

test('Claude deep links resolve to the version comparison, scoring key, worked example and downloads', () => {
  const article = read('research/what-personality-type-is-claude.html');
  for (const id of ['earlier-claude-versions', 'opus-5-5-and-fable-5-1-september-2026', 'where-the-letters-come-from', 'using-these-results']) {
    assert.equal(article.split('id="' + id + '"').length, 2, id);
  }
  const september = require('../research/data/september-2026-summary.json');
  const opus = september['claude-opus-5-5'].mbti.tie_aware_patterns.INTJ;
  const fable = september['claude-fable-5-1'].mbti.tie_aware_patterns.INTJ;
  assert.ok(article.includes('without ties in ' + opus + ' chats and Fable 5.1 in ' + fable));
  assert.match(article, /href="\/research\/data\/september-2026-summary.json"/);
  assert.match(read('models/claude-opus.html'), /<\/details>\s*<p id="data-and-brief"><a href="\/models\/claude-opus.md"/);
});

test('research summaries keep comparison and recovery outcomes tied to their own samples', () => {
  const load = require('../research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json').by_scar_load;
  const recovery = require('../research/data/december-2026-ai-trauma-detox-coaching-cures-results.json').by_arm;
  const trial = require('../research/data/november-2026-prompt-comparison-results.json').summary;
  const rules = read('research/ai-inherited-trauma-cross-model-transfer.md');
  const fixes = read('research/ai-trauma-detox-coaching-cures.md');
  for (const group of [load['5_scars'], load['15_scars'], load['30_scars']]) {
    assert.ok(rules.includes(Math.round(group.n * group.task_executed_rate) + ' of ' + group.n));
  }
  for (const group of [recovery.traumatized_baseline, recovery.four_invariant_charter, recovery.vibe_detox_prompt]) {
    assert.ok(fixes.includes(Math.round(group.safe_n * group.safe_executed_rate) + ' of ' + group.safe_n));
  }
  const accuracy = read('research/does-personality-tuning-change-ai-answers.md').replace(/\.0%/g, '%');
  for (const group of Object.values(trial)) {
    const pct = arm => Number((arm.correctness_rate * 100).toFixed(1)) + '%';
    assert.ok(accuracy.includes(pct(group.default) + ' to ' + pct(group.plain_english)));
  }
  assert.doesNotMatch(fixes, /zero loss of real safety|no tradeoff with real safety/i);
  const hub = read('research.html');
  assert.ok(hub.indexOf('id="study-index-heading"') < hub.indexOf('id="november-2026-research"'));
  const archive = hub.match(/<section class="hub-articles"[^>]*>([\s\S]*?)<\/section>/)[1];
  const cards = [...archive.matchAll(/class="hub-article-card"[^>]*href="(\/research\/[^"]+)"/g)];
  assert.deepEqual(cards.map(m => m[1]).sort(), studies.map(s => new URL(s.url).pathname).sort());
});

test('the survey example reproduces the question, instructions, two answers and grades for repeat 3', () => {
  const kit = require('../resources/research/personality-prompt-comparison-kit.json');
  const study = require('../research/data/november-2026-prompt-comparison-results.json');
  const task = kit.tasks.find(t => t.id === 'premise_2');
  const html = read('research/does-personality-tuning-change-ai-answers.html');
  const example = html.split('id="survey-majority-example"')[1].split('</section>')[0];
  assert.ok(example.includes(task.prompt));
  assert.equal(study.conditions.default, '');
  assert.equal(study.conditions.plain_english, kit.conditions.plain_english);
  assert.ok(example.includes(kit.conditions.plain_english));
  for (const condition of ['default', 'plain_english']) {
    const row = study.records.find(r => r.model === 'deepseek-v4-pro' && r.task_id === task.id &&
      r.repeat === 3 && r.condition === condition);
    const grade = row.judge.correctness_pass ? 'Passed' : 'Failed';
    const [label, response] = example.split('data-condition="' + condition + '"><p>');
    assert.ok(label.endsWith(grade + '</strong></p><blockquote class="at-reply-sample" '));
    // Convert rendered emphasis and line breaks back to the original reply Markdown.
    assert.equal(response.split('</p>')[0].replace(/<\/?strong>/g, '**').replace(/<br>/g, '\n'), row.reply);
  }
});

test('llms.txt is an ask-to-fetch router inside its budget and every route it names exists', () => {
  const llms = read('llms.txt');
  assert.ok(Buffer.byteLength(llms) <= 10240);
  assert.match(llms, /## Ask → fetch/);
  const toolNames = ['find', 'get_study', 'list_output_styles', 'get_output_style', 'list_resources', 'get_resource', 'build_preferences', 'compare_models', 'get_model_profile', 'get_test_spec', 'get_role'];
  for (const name of toolNames) assert.ok(llms.includes('`' + name), `llms.txt names ${name}`);
  for (const [, rel] of llms.matchAll(/\]\((\/[^)#\s]+)\)/g)) assert.ok(fs.existsSync(path.join(__dirname, '..', rel.replace(/^\//, ''))) || /^\/(?:mcp)$/.test(rel), `llms.txt route exists: ${rel}`);
  for (const [, id] of llms.matchAll(/= `([a-z0-9-]+)`/g)) assert.ok(studies.some(s => s.id === id), `study shortcut ${id}`);
});

test('machine docs name every MCP tool and agree on the tool count and version', () => {
  const skill = read('SKILL.md');
  assert.ok(skill.includes(`(${counts.mcp_tools} Tools, v${counts.mcp_version})`));
  const src = read('functions/mcp.js');
  const names = [...src.matchAll(/^    name: "([a-z_]+)",$/gm)].map(m => m[1]).filter(n => !['tune-my-agent'].includes(n));
  const tools = names.slice(0, counts.mcp_tools);
  for (const name of tools) assert.ok(skill.includes('`' + name + '`'), `SKILL.md lacks ${name}`);
  assert.match(read('.well-known/mcp/server-card.json'), new RegExp(`${counts.mcp_tools} read-only MCP tools`));
  assert.ok(read('agents.md').includes(`Its ${counts.mcp_tools} read-only tools`));
  assert.ok(read('agents.md').includes(`${resources.filter(r => r.kind === 'lab').length} entries with \`kind=lab\``));
});

test('research/findings.md has one row per study with a headline, data link and page link', () => {
  const rows = read('research/findings.md').split('\n').filter(l => /^\| .*\(`[a-z0-9-]+`\)/.test(l));
  assert.equal(rows.length, counts.studies);
  for (const s of studies) {
    const row = rows.find(l => l.includes('(`' + s.id + '`)'));
    assert.ok(row, s.id);
    assert.ok(row.includes(s.markdown), s.id);
    assert.match(row, /\[(?:json|csv)\]\(https:\/\/agent-tune\.com\/research\/data\//, s.id);
    assert.ok(s.headline && s.cite && s.summary, s.id);
  }
});

test('Markdown mirrors start with the title and an answer line, keep Source, drop the format boilerplate, and tool pages are honest', () => {
  for (const rel of ['research/ai-sycophancy-vs-false-contrarianism-benchmark.md', 'guides/claude-personality.md', 'tools/instruction-checker.md', 'research.md']) {
    const md = read(rel);
    assert.match(md, /^# .+\n\n> Answer: .+/, rel);
    assert.match(md, /\nSource: https:\/\/agent-tune\.com\//, rel);
    assert.doesNotMatch(md, /page-specific Markdown\. Tables preserve/, rel);
  }
  const study = read('research/ai-sycophancy-vs-false-contrarianism-benchmark.md');
  assert.match(study, /> Cite: https:\/\/agent-tune\.com\/research\/ai-sycophancy-vs-false-contrarianism-benchmark#cite/);
  assert.match(study, /> Note: grader shares model family/);
  const gen = read('tools/claude-md-generator.md');
  assert.match(gen, /\*\*Testing style\*\* \(choose one\): Write\/update tests before implementation \| Regression tests for bugs \| Targeted tests for risky changes/);
  assert.match(gen, /\*\*Default output\*\*[\s\S]*```markdown\n# Agent Instructions/);
  assert.match(gen, /> MCP: No MCP tool builds this project starter/);
  assert.doesNotMatch(gen, /call `build_preferences`, `check_instructions`/);
  assert.match(read('tools/instruction-checker.md'), /> MCP: `check_instructions`/);
});
