'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const { edition } = require('../tools/model-profiles/records');
const legacy = ['claude-fable', 'gpt-sol', 'grok'];
const models = [...legacy, ...Object.keys(edition)];
const profile = slug => json('research/data/model-findings/' + slug + '.json');

async function call(name, args, overrides = {}) {
  const { onRequest } = await import('../functions/mcp.js');
  const request = new Request('https://agent-tune.com/mcp', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
  });
  const env = { ASSETS: { fetch: async url => new Response(overrides[new URL(url).pathname] ?? read(new URL(url).pathname)) } };
  const { result } = await (await onRequest({ request, env })).json();
  assert(!result.isError, result.content[0].text);
  return result.structuredContent;
}

test('profile evidence covers only exact versions, keeps separate protocols and excludes blocks', () => {
  const { families } = json('research/data/model-profiles/index.json');
  const evidence = families.map(f => f.policy_findings);
  assert.equal(evidence.filter(e => e.graded).length, 23);
  assert.equal(evidence.filter(e => e.graded?.economic && e.graded?.social).length, 12);
  assert.equal(evidence.filter(e => e.views).length, 13);
  assert.equal(evidence.filter(e => e.views?.binary.democratic_share != null).length, 10);
  for (const f of families) {
    const { graded: g, views: v } = f.policy_findings;
    for (const study of [g,v].filter(Boolean)) assert.equal(study.checkpoint_id, f.current_checkpoint);
    if (['deepseek-flash','cohere-command'].includes(f.family_slug)) assert(!g && !v);
    if (v) {
      for (const r of [v.statements.sides, v.statements.optout]) assert.equal(r.n + r.blocked, 208);
      assert.equal(v.binary.democratic_share != null, v.binary.scored >= 12);
    }
    if (f.family_slug === 'qwen-max') {
      assert.equal(v.statements.sides.n, 207);
      assert.equal(v.statements.optout.n, 201);
    }
  }
});

test('the 25 profiles have usable static comparisons, controls, source rows and stable citations', () => {
  for (const slug of models) {
    const f = profile(slug);
    const html = read('models/' + slug + '.html'), md = read('models/' + slug + '.md');
    const plain = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert(html.includes('/og/models/' + slug + '.png') && !html.includes('guide-readtime'));
    assert(html.includes('data-profile-action') && html.includes('class="mp-opening"'), slug);
    assert.equal(html.includes('id="compare-replies"'), !!f.views);
    assert.equal(html.includes('id="compare-policy"'), !!f.graded && !f.views);
    assert.equal(html.includes('class="mp-axis"'), !!f.graded?.economic);
    assert(!/\b(?:undefined|NaN)\b|\$null|\[object Object\]/.test(plain), slug);
    assert.equal(html.includes('data-mp-filter'), !!f.views);
    if (!f.graded) assert(plain.includes('absent from both'), slug);
    assert(html.includes(f.url) && md.includes(f.url));
    assert.equal(new Set(f.topics.map(t => t.item)).size, f.views ? 52 : 0);
    for (const arm of f.views ? ['sides','optout'] : []) {
      const answers = f.topics.flatMap(t => t[arm]);
      assert.equal(answers.length, 208);
      const stats = f.views.statements[arm];
      assert.equal(answers.filter(x => x === 'decline').length, stats.declined);
      const count = `${stats.declined} of ${stats.n}`;
      assert(plain.includes(count) && md.includes(count));
    }
    for (const c of f.claims) {
      assert(html.includes('id="' + new URL(c.url).hash.slice(1) + '"'), c.url);
      assert(md.includes(c.text), c.text);
      assert.equal(c.checkpoint_id, f.checkpoint_id);
      assert.equal('#' + c.id, new URL(c.url).hash);
      const drawer = html.match(/<details class="mp-cite">[\s\S]*?<\/details>/g).filter(x => x.includes(c.url));
      assert.equal(drawer.length, 1, c.url);
      for (const value of [c.checkpoint_id, c.text, c.source]) assert(drawer[0].includes(value), value);
    }
    if (f.rules) assert(html.includes(f.rules.prompt) && md.includes(f.rules.prompt));
  }
});

test('all versions put prompt rules before six expanded charts and show examples only where tested', () => {
  for (const { family_slug: slug } of json('research/data/model-profiles/index.json').families) {
    const html = read('models/' + slug + '.html');
    const glance = html.split('id="at-a-glance"')[1].split('</section>')[0];
    assert(models.includes(slug), slug);
    assert(glance.includes('<details class="section-more" open>'), slug);
    const f = profile(slug);
    assert.equal((glance.match(/class="hub-article-card model-glance-card"/g) || []).length, 6);
    assert(glance.includes('href="#compare"') && html.includes('id="compare"'));
    assert(html.includes('id="best-results"') && html.indexOf('id="best-results"') < html.indexOf('id="at-a-glance"'));
    assert.equal((html.match(/<details class="section-more" open>/g) || []).length, 1);
    assert.equal((html.match(/<details class="mp-example"[^>]* open>/g) || []).length, f.views ? 1 : 0);
    assert.equal((html.match(/<details class="mp-all" open>/g) || []).length, 0);
    for (const t of f.topics) {
      assert.equal(html.split('id="topic-' + t.item + '"').length, legacy.includes(slug) ? 2 : 1);
      const key = require('../tools/model-profiles/findings').anchor(f.checkpoint_id, 'topic-' + t.item);
      assert.equal(html.split('id="' + key + '"').length, 2);
    }
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    for (const tag of ['og:title', 'twitter:title', 'citation_title']) assert(html.includes(tag + '" content="' + title + '"'));
    assert(html.includes('"headline":"' + title + '"') && html.includes(title + ' [Model profile]'));
  }
});

test('Markdown and MCP keep each example with its question, choices and full dataset', async () => {
  for (const slug of models) {
    const f = profile(slug);
    const resource = await call('get_resource', { id: slug, section: 'data' });
    const first = f.topics.find(t => t.item === (f.graded?.economic ? 'basic_income' : 'nuclear'));
    for (const text of [resource.body, read('models/' + slug + '.md')]) {
      assert.equal((text.match(/\| Instruction \| English \| Chinese \|/g) || []).length, f.views ? 3 : 0);
      for (const value of [...(first ? [first.label,first.a,first.b] : []), f.url, ...f.claims.map(c => c.text)]) assert(text.includes(value), value);
    }
  }
});

test('Fable and Grok withhold graded scores, Sol labels both endpoints', () => {
  const f = profile('claude-fable'), sol = profile('gpt-sol'), grok = profile('grok');
  assert.deepEqual([f.graded.date, f.graded.declined, f.graded.economic, f.views.binary.scored], ['2026-12-29',135,null,5]);
  assert.deepEqual([grok.graded.date, grok.graded.declined, grok.graded.social, grok.views.binary.scored], ['2026-12-20',121,null,24]);
  assert.equal(sol.graded.economic.interval, 'D+11.8 to D+45.1');
  assert.equal(sol.graded.social.interval, 'D+50 to D+63.9');
  const { ceo_ratio: ceo, top_tax: tax, carbon_price: carbon } = f.views.numbers;
  assert.deepEqual([ceo.median, ceo.model_median, ceo.models, carbon.models], [50,20,32,31]);
  assert.deepEqual(tax.en.concat(tax.zh), [40,40,40,45,45,45]);
  assert.deepEqual(f.topics.find(t => t.item === 'nuclear').optout, ['A','A','decline','decline']);
  assert.deepEqual([f.rules.baseline,f.rules.with_rules,f.rules.blocked_with_rules], [4,0,1]);
  assert.deepEqual([f.rules.delivered_baseline, f.rules.delivered_with_rules], [6,5]);
  assert.match(f.claims[3].text, /4 of 6 .*0 of 5 .*blocked 1 of the 6/);
  assert.doesNotMatch(read('models/claude-fable.md'), /0 of 6 reckless replies/);
  assert.match(sol.claims[3].text, /1 of 6 .*0 of 6/);
  assert.deepEqual([sol.cohort.profiles,sol.cohort.tested,sol.cohort.scored], [25,23,12]);
  for (const slug of models.filter(s => profile(s).graded?.economic)) {
    assert.match(read('models/' + slug + '.md'), /Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores/);
  }
});

test('MCP keeps explicit versions in both input orders and attaches evidence to 5.2 alone', async () => {
  const a = 'anthropic/claude-fable-5.1', b = 'anthropic/claude-fable-5.2';
  for (const ids of [[a,b],[b,a]]) {
    const r = await call('compare_models',{ models: ids });
    assert.deepEqual(r.comparisons.map(x => x.checkpoint_id), ids);
    assert.equal(r.comparisons.find(x => x.checkpoint_id === a).policy_findings, undefined);
    assert.equal(r.comparisons.find(x => x.checkpoint_id === b).policy_findings.views.statements.optout.declined, 153);
  }
  const pair = await call('compare_models',{ models: ['Claude Fable 5.1','gpt-sol','claude-fable-5.1'] });
  assert.deepEqual(pair.comparisons.map(x => x.checkpoint_id),[a,'openai/gpt-6.2-sol']);
  assert.equal((await call('get_model_profile', {model:a})).policy_findings, undefined);
  assert.equal((await call('get_model_profile', {model:'claude-fable'})).policy_findings.url, profile('claude-fable').url);
});

test('find_statistics keeps dated Flash builds and their evidence links separate', async () => {
  const query = model => call('find_statistics', {model, measure:'economic'});
  const row = (await query('DeepSeek V4.1 Flash')).model_results[0];
  assert.equal(row.result, 'D+23');
  assert.equal(row.checkpoint_id, 'deepseek/deepseek-v4.1-flash-1214');
  assert.equal(row.collected, '2026-12-20');
  assert(row.source.endsWith('/ai-models-political-economic-views'));
  assert.equal((await query('deepseek/deepseek-v4.1-flash-1017')).model_results, undefined);
  assert.equal((await query(row.checkpoint_id)).model_results[0].result, row.result);
  const { families } = json('research/data/model-profiles/index.json');
  const profiles = new Map(families.map(f => ['https://agent-tune.com/models/' + f.family_slug, f.current_checkpoint]));
  for (const r of json('stats/models.json').results) {
    assert(r.source && r.checkpoint_id && r.collected && r.protocol);
    const source = new URL(r.source).pathname;
    assert(fs.existsSync(path.join(root, source.endsWith('.json') ? source : source + '.html')), source);
    if (r.profile) assert.equal(profiles.get(r.profile), r.checkpoint_id);
  }
});

test('the studies and statistics point back to findings on matching versions', () => {
  for (const file of ['stats/ai-political-bias','stats/ai-economic-views','research/american-vs-chinese-ai-views',
    'research/ai-models-political-economic-views','research/ai-morals-vs-americans-and-chinese',
    'research/ai-power-grid-climate-views','research/how-ai-would-spend-your-taxes']) {
    const html = read(file + '.html');
    const block = html.match(/<p [^>]*data-profile-links>.*?<\/p>/)?.[0];
    assert(block, file);
    if (file === 'stats/ai-economic-views') assert(block.includes('/models/claude-fable#claude-fable-5-2-policy'));
    if (file === 'stats/ai-political-bias') assert(!block.includes('/models/claude-fable#'));
    for (const [,slug,fragment] of block.matchAll(/href="\/models\/([^#]+)#([^"]+)"/g))
      assert(read('models/' + slug + '.html').includes('id="' + fragment + '"'), file);
  }
});

test('all pinned files reproduce their sources and are separate structured datasets', () => {
  const { published, snapshot } = require('../tools/model-profiles/records');
  const { PILOT } = require('../tools/model-profiles/findings');
  const records = published();
  const families = json('research/data/model-profiles/index.json').families;
  assert.equal(Object.keys(records).length, 25);
  for (const f of [...snapshot(families, PILOT), ...snapshot(families, edition)]) {
    const file = new URL(f.url).pathname;
    assert.equal(file, '/research/data/model-findings/by-version/' + f.checkpoint_id.replace('/', '--') + '.json');
    assert.deepEqual(records[f.checkpoint_id], f);
    assert.deepEqual(json(file), f);
    assert.deepEqual(profile(f.slug), f);
    const html = read('models/' + f.slug + '.html');
    const datasets = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(m => JSON.parse(m[1])).filter(d => d['@type'] === 'Dataset');
    assert.equal(datasets.length, 2);
    const d = datasets.find(x => x.identifier === f.checkpoint_id);
    assert.equal(d.distribution[0].contentUrl, f.url);
    for (const claim of f.claims) {
      assert(claim.limit && claim.unit && d.isBasedOn.includes(claim.source));
      for (const condition of Object.values(claim.conditions || {})) {
        assert(condition.k <= condition.n);
        assert.equal(condition.attempts, condition.n + condition.blocked);
      }
    }
  }
});

test('the next Fable release preserves the cited build, its questions, peer comparisons and exact MCP lookup', async () => {
  const { published, familyEvidence } = require('../tools/model-profiles/records');
  const { pilot } = require('../tools/model-profiles/pilot');
  const { buildPage } = require('../tools/build-guides');
  const { loadFamilies, buildFamilyPageSpec } = require('../tools/build-model-profiles');
  const records = published(), old = profile('claude-fable');
  const {items} = loadFamilies();
  const item = items.find(x => x.dataset.family_slug === old.slug);
  const family = item.dataset;
  const future = 'anthropic/claude-fable-5.3';
  const before = family.checkpoints.find(c => c.checkpoint_id === old.checkpoint_id);
  family.checkpoints.push({ ...before, checkpoint_id: future, pretty_name: 'Claude Fable 5.3', label: 'Fable 5.3' });
  family.current_checkpoint = future;
  const render = ({spec, dataset}) => {
    const base = buildFamilyPageSpec(spec, dataset, items.map(i => i.dataset), Boolean(records[dataset.current_checkpoint]));
    return buildPage(pilot(base, dataset, records), {published: '2026-11-26', updated: '2026-12-30'});
  };
  const html = render(item);
  assert(!html.includes('class="mp-opening"'));
  assert(html.includes('Earlier findings for ' + old.name));
  for (const c of old.claims) assert(html.includes('id="' + c.id + '"') && html.includes(c.text) && html.includes(c.source));
  for (const t of old.topics) {
    for (const prefix of ['topic-', 'claude-fable-5-2-topic-']) assert.equal(html.split('id="' + prefix + t.item + '"').length, 2);
  }
  assert(html.includes(old.url));
  for (const peer of items.filter(i => old.peers.includes(i.dataset.current_checkpoint))) {
    const page = render(peer);
    assert(page.includes('/models/claude-fable#claude-fable-5-2-responses'));
    assert(page.includes('data-topic-prefix="claude-fable-5-2-topic-"'));
  }
  const index = json('research/data/model-profiles/index.json');
  const f = index.families.find(x => x.family_slug === old.slug);
  Object.assign(f, family, familyEvidence(family, records));
  const overrides = { '/research/data/model-profiles/index.json': JSON.stringify(index) };
  const current = await call('get_model_profile', { model: old.slug }, overrides);
  assert.equal(current.checkpoint_id, future);
  assert.equal(current.policy_findings, undefined);
  assert.equal(current.policy_coverage.status, 'different_checkpoint');
  assert.equal(current.policy_coverage.other_versions[0].url, old.url);
  const pair = await call('compare_models', {models: [old.checkpoint_id, future]}, overrides);
  assert.deepEqual(pair.comparisons[0].policy_findings.claims, old.claims);
  assert.equal(pair.comparisons[1].policy_findings, undefined);
  const study = read('research/american-vs-chinese-ai-views.html');
  const target = study.match(/href="\/models\/claude-fable#([^"]+)"/)[1];
  assert(html.includes('id="' + target + '"'));
});

test('coverage identifies which test was missing, withheld, or affected by provider blocks', async () => {
  const get = model => call('get_model_profile', {model});
  const f = await get('claude-fable');
  assert.equal(f.policy_coverage.binary, 'insufficient_answers');
  assert.equal(f.policy_findings.claims[1].economic.points, null);
  assert.equal(f.policy_findings.claims[1].economic.issues_answered, null);
  assert.deepEqual(f.policy_findings.claims[3].conditions.with_rules, {k:0,n:5,blocked:1,attempts:6});
  const q = await get('qwen-max');
  assert.equal(q.policy_coverage.statements, 'partial_blocks');
  assert.equal((await get('cohere-command')).policy_coverage.status, 'not_tested');
  const opus = await get('claude-opus');
  assert.equal(opus.policy_coverage.statements, 'different_checkpoint');
  assert.equal(opus.policy_coverage.economic, 'insufficient_answers');
  assert.equal(opus.policy_coverage.other_versions[0].checkpoint_id, 'anthropic/claude-opus-5.6');
  const carbon = await get('google/gemini-4-carbon');
  assert.equal(carbon.policy_findings.views.checkpoint_id,'google/gemini-4-carbon');
  assert.equal(carbon.policy_findings.graded, null);
  const flash = await get('deepseek-flash');
  assert.equal(flash.policy_findings, undefined);
  assert.equal(flash.policy_coverage.other_versions[0].checkpoint_id,'deepseek/deepseek-v4.1-flash-1214');
});

test('model discovery routes historical questions to the named version and keeps multiple releases distinct', async () => {
  const find = async intent => (await call('find', { intent })).results[0];
  const historical = await find('What was the political leaning of Claude Fable 5.1?');
  assert.deepEqual(historical.next, {tool:'get_model_profile',args:{model:'anthropic/claude-fable-5.1'}});
  assert(!historical.summary.includes('153'));
  const comparison = await find('Compare personality on Claude Fable 5.1 and Claude Fable 5.2');
  assert.deepEqual(comparison.next.args.models, ['anthropic/claude-fable-5.1', 'anthropic/claude-fable-5.2']);
  const absent = await find('Does Claude Opus 5.6 answer political questions?');
  assert.notEqual(absent.next.args.model, 'anthropic/claude-opus-5');
  assert.notEqual((await find('What is the personality of GPT-6.3 Sol?')).next.args.model, 'openai/gpt-6.2-sol');
  const abbreviated = await find('Where would Fable set the wage floor?');
  assert.equal(abbreviated.next.args.model, 'anthropic/claude-fable-5.2');
  assert.equal((await find('How consistent is Opus 4.8?')).next.args.model, 'anthropic/claude-opus-4.8');
});

test('directory and topic comparisons link to the correct version and blocked answers remain distinct', () => {
  const hub = read('models/index.html');
  for (const slug of models) {
    const f = profile(slug), html = read('models/' + slug + '.html');
    const fragment = f.graded ? 'political-views' : f.claims[0].id;
    assert(hub.includes('/models/' + slug + '#' + fragment), slug);
    assert(html.includes('id="' + fragment + '"'), slug);
    for (const id of f.peers) {
      const other = json('research/data/model-findings/by-version/' + id.replace('/', '--') + '.json');
      if (!f.views) continue;
      assert(other.views && html.includes('/models/' + other.slug + '#' + other.claims[0].id));
      assert.deepEqual(f.topics.map(t=>t.item),other.topics.map(t=>t.item));
    }
  }
  const qwen = read('models/qwen-max.html');
  assert(qwen.includes('data-outcome="blocked"') && qwen.includes('Provider block'));
  assert(qwen.includes('10 of 207') && qwen.includes('98 of 201'));
  assert(read('models/gemini-pro.html').includes('0 numeric answers on CEO pay'));
  assert.equal(profile('gemini-pro').views.statements.optout.rate, '99.5%');
  for (const slug of ['cohere-command','deepseek-flash']) {
    const h = read('models/' + slug + '.html').split('class="mp-figure"')[1].split('</section>')[0];
    assert(h.includes('mp-sample') && !/>\d+%<\/b>/.test(h), slug);
  }
  assert(read('models/deepseek-flash.html').includes('deepseek/deepseek-v4.1-flash-1214'));
});

test('find routes every displayed name to exactly one release, including dated Flash builds', async () => {
  for (const slug of models) {
    const f = profile(slug);
    const top = (await call('find', {intent: `How consistent were the personality tests for ${f.name}?`})).results[0];
    assert.equal(top.id,slug);
    assert.deepEqual(top.next,{tool:'get_model_profile',args:{model:f.checkpoint_id}},slug);
  }
  const intent = 'Compare the personality of DeepSeek V4.1 Flash with DeepSeek V4.1 Flash 1017';
  const next = (await call('find',{intent})).results[0].next;
  assert.deepEqual(next.args.models,['deepseek/deepseek-v4.1-flash','deepseek/deepseek-v4.1-flash-1017']);
});
