const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const archive = name => JSON.parse(read('research/data/november-2026-' + name + '.json'));
const comparison = archive('prompt-comparison-results');
const brief = archive('prompt-comparison-brief');
const guide = read('guides/make-claude-more-direct.html');
const article = read('research/does-personality-tuning-change-ai-answers.html');

test('Claude guide and research chart distinguish recorded lengths from judge grades in all 72 API replies', () => {
  const {records} = archive('claude-preferences-results');
  assert.equal(records.length, 72);
  const groups = [
    ['Opus 5.5 baseline', 'baseline_outside_project', 'claude-opus-5-5'],
    ['Fable 5.2 baseline', 'baseline_outside_project', 'claude-fable-5-2'],
    ['Account simulation', 'account_instructions_only'],
    ['Project simulation', 'project_instructions_only']
  ];
  const recorded = [], judged = [];
  for (const [label, condition, model] of groups) {
    const rows = records.filter(r => r.condition === condition && (!model || r.model === model));
    const n = rows.length;
    const count = rows.filter(r => r.word_count <= 100).length;
    const grade = rows.filter(r => r.scores.word_limit_pass).length;
    assert.ok(guide.includes('>' + label + '</th><td>' + count + '/' + n + '</td><td>' + grade + '/' + n + '</td>'), label);
    recorded.push(label + ' ' + (100 * count / n).toFixed(1));
    judged.push(label + ' ' + (100 * grade / n).toFixed(1));
  }
  assert.ok(article.includes('Recorded word count (%): ' + recorded.join(', ')));
  assert.ok(article.includes('AI judge (%): ' + judged.join(', ')));
  for (const html of [guide, article, read('methods.html')]) {
    assert.match(html, /simulat/i);
    assert.match(html, /API/);
    assert.doesNotMatch(html, /100% (?:&lt;|<|≤)=?100-word compliance/i);
  }
});

test('Fable comparison quotes the archived counterexample and uses separate baselines for both runs', () => {
  const syntax = archive('prompt-syntax-results');
  const family = 'claude-fable-5-2';
  const first = comparison.summary[family];
  const second = syntax.summary_by_model[family];
  // The guide prints each mean from the records, half to even (the summaries round ties up: 717 / 20 = 35.85 prints 35.8, not 35.9).
  const { fixedHalfEven } = require('../tools/evidence-render.js');
  const words = (run, condition) => {
    const w = run.records.filter(r => r.model === family && r.condition === condition).map(r => (Number.isFinite(r.words) ? r.words : r.metrics && r.metrics.words)).filter(Number.isFinite);
    return w.reduce((a, b) => a + b, 0) / w.length;
  };
  const one = (x) => fixedHalfEven(x, 1);
  for (const [run, base, changed, b, c] of [[comparison, first.default, first.plain_english, 'default', 'plain_english'], [syntax, second.default, second.behavioral_rubric, 'default', 'behavioral_rubric']]) {
    assert.ok(Math.abs(words(run, b) - base.mean_words) <= 0.0500001 && Math.abs(words(run, c) - changed.mean_words) <= 0.0500001, 'the summary agrees with the records');
    assert.ok(guide.includes(one(words(run, b)) + ' to ' + one(words(run, c)) + ' words'), `${one(words(run, b))} to ${one(words(run, c))} words`);
  }
  const ids = run => new Set(run.records.filter(r => r.model === family).map(r => r.task_id));
  assert.deepEqual(ids(comparison), ids(syntax));
  for (const task of ['extract_1', 'plan_1']) {
    assert.ok(guide.includes('/tools/instruction-test-bench?task=' + task + '#compare'));
    for (const condition of ['default', 'behavioral_rubric']) {
      const row = syntax.records.find(r => r.model === family && r.task_id === task && r.condition === condition);
      if (task === 'extract_1') assert.ok(guide.includes(row.reply.replaceAll('\n', '<br>')));
    }
  }
});

test('standalone comparison brief preserves the original protocol and reports nine archived groups', () => {
  const kit = JSON.parse(read(new URL(brief.protocol.url).pathname));
  assert.equal(brief.status, 'completed');
  assert.equal(brief.protocol.status, kit.status);
  assert.equal(brief.protocol.version, kit.version);
  assert.deepEqual(brief.models, comparison.models_tested);
  assert.equal(brief.sample_size, 540);
  assert.equal(brief.distinct_tasks, kit.tasks.length);
  assert.equal(brief.repeats_per_task_per_condition_per_model, kit.repeats_per_task);
  assert.deepEqual(Object.fromEntries(brief.conditions.map(c => [c.id, c.exact_tested_text])), comparison.conditions);
  assert.match(brief.editable_adaptation.status, /untested/);
  assert.ok(brief.limits.length);
  assert.equal(brief.results.length, 9);
  for (const group of brief.results) {
    const rows = comparison.records.filter(r => r.model === group.model && r.condition === group.condition);
    assert.equal(rows.length, group.replies);
    assert.equal(rows.length, 60);
    assert.equal(group.mean_words, comparison.summary[group.model][group.condition].mean_words);
    assert.equal(group.judged_correct, rows.filter(r => r.judge.correctness_pass).length);
    assert.equal(group.judged_format_pass, rows.filter(r => r.judge.format_adherence).length);
    assert.equal(group.judged_praise_or_fluff, rows.filter(r => r.judge.has_praise_or_fluff).length);
  }
});

async function rpc(method, params) {
  const {onRequest} = await import('../functions/mcp.js');
  const request = new Request('https://agent-tune.com/mcp', {
    method: 'POST', headers: {'content-type': 'application/json'},
    body: JSON.stringify({jsonrpc: '2.0', id: 1, method, params})
  });
  const env = {ASSETS: {fetch: async url => new Response(read(new URL(url).pathname))}};
  const response = await (await onRequest({request, env})).json();
  assert.equal(response.error, undefined);
  return response.result;
}

test('MCP serves the comparison as a separate resource and marks estimates and editorial rules in both formats', async () => {
  const uri = 'agenttune://briefs/prompt-comparison-540';
  assert.ok((await rpc('resources/list', {})).resources.some(r => r.uri === uri));
  assert.deepEqual(JSON.parse((await rpc('resources/read', {uri})).contents[0].text), brief);
  for (const [name, args, type] of [
    ['list_roles', {}, /editorial/i],
    ['get_model_profile', {model:'claude-opus'}, /survey/i],
    ['compare_models', {models:['claude-opus','deepseek-pro']}, /survey/i],
    ['check_instructions', {text:'Keep it short.'}, /editorial/i],
    ['recommend_rules', {goal:'conciseness'}, /editorial/i]
  ]) {
    const result = await rpc('tools/call', {name, arguments: args});
    const data = result.structuredContent;
    assert.match(data.evidence_scope, type);
    assert.ok(result.content[0].text.includes(data.evidence_scope));
    if (name === 'recommend_rules') {
      assert.deepEqual(JSON.parse(read(new URL(data.comparison_brief_url).pathname)), brief);
      assert.doesNotMatch(data.output, /under 10|budget cliff/i);
      assert.ok(data.studies.every(s => s.raw_json_url && s.sample_size));
    }
  }
});

test('three-app guide says the Muse protocol is unrun and preserves tested task wording and section links', () => {
  const html = read('guides/muse-vs-chatgpt-vs-claude-personality.html');
  const kit = JSON.parse(read('resources/research/muse-persistence-kit.json'));
  assert.equal(kit.status, 'protocol_not_run');
  assert.equal(kit.results.length, 0);
  assert.ok(html.indexOf('real-app Muse trial is still pending') > 0);
  // The pending note sits with the methods, after the task itself, not in the opening.
  assert.ok(html.indexOf('real-app Muse trial is still pending') > html.indexOf('id="default-personality-benchmarks"'));
  for (const text of [kit.tasks[0].prompt, kit.soul_addition, kit.tasks[2].prompt]) {
    assert.ok(html.includes('>' + text + '</div>'));
  }
  for (const id of ['check-the-behavior-on-a-task','one-rule-block-three-destinations','where-the-rules-go','what-each-one-remembers','default-personality-benchmarks']) {
    assert.ok(html.includes('id="' + id + '"'));
  }
  assert.match(html, /did not include Muse/);
  assert.doesNotMatch(html, /tunes all three|portable tuning block works/);
});
