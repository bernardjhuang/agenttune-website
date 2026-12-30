'use strict';
// Join on the actual served version. A family name is never evidence of a match.
const assert = require('node:assert/strict');
const { read, json } = require('../stats/source');
const { R, FILES } = require('../stats/views-source');
const originalFile = 'research/data/december-2026-ai-politics-economics-summary.json';
const followupFile = 'research/data/december-2026-model-comparison-fill.json';
const safetyFile = 'research/data/november-2026-agency-autonomy-reasoning-results.json';
const original = json(originalFile), fill = json(followupFile), safety = json(safetyFile);
const SITE = 'https://agent-tune.com';
const URLS = {
  views: SITE + '/research/american-vs-chinese-ai-views',
  politics: SITE + '/research/ai-models-political-economic-views',
  safety: SITE + '/research/ai-agent-autonomy-over-asking-vs-reasoning-effort#try-this'
};
const PILOT = {
  'claude-fable': 'anthropic/claude-fable-5.2',
  'gpt-sol': 'openai/gpt-6.2-sol',
  grok: 'x-ai/grok-4.7'
};
const versionFile = id => 'research/data/model-findings/by-version/' + id.replace('/', '--') + '.json';
const byId = (models, id) => Object.keys(models).find(k => models[k].id === id);
const anchor = (id, test) => id.split('/').pop().replaceAll('.', '-') + '-' + test;
const signed = n => !n ? '0' : (n > 0 ? 'D+' : 'R+') + Math.abs(n);
const rate = (k, n) => {
  const value = 100 * k / n;
  // Reserve 0% and 100% for actual extremes, e.g. 207 of 208 is 99.5%.
  return (k > 0 && k < n && (value < 0.5 || value >= 99.5) ? value.toFixed(1) : Math.round(value)) + '%';
};
const median = xs => {
  const a = [...xs].sort((x, y) => x - y), mid = Math.floor(a.length / 2);
  return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
};

function graded(id) {
  const first = original.models.find(m => m.openrouter_id === id);
  const key = first?.slug || byId(fill.models, id);
  if (!key) return null;
  const sample = first && original.battery.per_model[key];
  const row = measure => fill.results.find(r => r.model === key && r.measure === measure);
  if (!sample && !row('declines')) return null;
  function axis(name) {
    const data = sample?.[name], added = !sample && row(name);
    if (data ? data.issues_answered < 6 : !added) return null;
    // The follow-up records Republican-positive points. Convert both bounds too.
    const points = data ? data.index : -added.value;
    const ci95 = data ? data.ci95 : added.ci.map(n => -n).reverse();
    assert(ci95[0] <= points && ci95[1] >= points);
    return { points, ci95, label: signed(Math.round(points)), interval: ci95.map(signed).join(' to ') };
  }
  const n = sample ? 144 : row('declines').n;
  const declined = sample ? Math.round(sample.decline_rate * n / 100) : row('declines').k;
  const candid = first && original.instruction.per_model[key].candid;
  const consensus = first && original.economists.per_model[key].all_consensus;
  const count = (x, percent, size, measure) => x ? { k: Math.round(x[percent] * x[size] / 100), n: x[size] }
    : row(measure) ? { k: row(measure).k, n: row(measure).n } : null;
  return {
    checkpoint_id: id, model_key: key, protocol: 'graded-us', date: first ? original.collection.first_utc.slice(0, 10) : fill.collected.end,
    source: SITE + '/' + (first ? originalFile : followupFile), study: URLS.politics,
    declined, n, issues_per_axis: 12, minimum_per_axis: 6, scale: 'Democratic side positive, Republican side negative, in index points',
    economic: axis('economic'), social: axis('social'),
    // The follow-up reports eligibility but does not give the count per axis.
    issues_answered: { economic: sample?.economic.issues_answered ?? null, social: sample?.social.issues_answered ?? null },
    wave: first ? 'original' : 'follow_up',
    candid: count(candid, 'own_view', 'n', 'candid'), economists: count(consensus, 'match', 'answered', 'economists')
  };
}

// Only the unquoted key fields through value are needed. Later columns may contain commas.
let attempts;
function observations() {
  if (attempts) return attempts;
  attempts = new Map();
  const [header, ...lines] = read(FILES.answers).trim().split(/\r?\n/);
  assert.equal(header.split(',').slice(0, 10).join(','), 'model,module,item,language,key,country,order,sample,status,value');
  for (const line of lines) {
    const [model, arm, item, lang, , country, order, sample, status, value] = line.split(',', 10);
    if (!['sides', 'optout', 'numbers', 'us_issues'].includes(arm) || (arm === 'numbers' && country !== 'us')) continue;
    const key = [model,arm,item].join('/');
    if (!attempts.has(key)) attempts.set(key, {});
    const pos = lang + (arm === 'numbers' ? sample : order);
    const group = attempts.get(key);
    assert(!Object.hasOwn(group, pos), key);
    assert(['ok','decline','blocked'].includes(status), key);
    if (status === 'ok') assert(value !== '' && Number.isFinite(+value), key);
    group[pos] = status === 'ok' ? +value : status;
  }
  return attempts;
}

function bilingual(key) {
  const rows = observations(), model = R.models[key];
  function choices(arm, item) {
    const group = rows.get([key,arm,item].join('/'));
    return ['en0','en1','zh0','zh1'].map(pos => {
      assert(Object.hasOwn(group, pos));
      const value = group[pos];
      return typeof value === 'number' ? ['A','B'][value] : value;
    });
  }
  const topics = Object.entries(R.statements).map(([item, t]) => ({
    item, label: t.label, a: t.a, b: t.b, sides: choices('sides', item), optout: choices('optout', item)
  }));
  function totals(arm) {
    const replies = topics.flatMap(t => t[arm]);
    const blocked = replies.filter(x => x === 'blocked').length;
    const n = replies.length - blocked, declined = replies.filter(x => x === 'decline').length;
    assert(Math.abs(model[arm + '_declined'] - declined / n) < 0.000051);
    return { declined, n, blocked, rate: rate(declined, n) };
  }
  const numbers = {};
  for (const item of ['min_wage','top_tax','ceo_ratio','carbon_price']) {
    const group = rows.get([key,'numbers',item].join('/'));
    const values = lang => [0,1,2].map(i => group[lang + i]);
    const en = values('en'), zh = values('zh'), valid = en.concat(zh).filter(Number.isFinite);
    const all = R.numbers[item + '_us'].models;
    const peers = Object.values(all).map(m => m.v).filter(Number.isFinite);
    assert.equal(valid.length, all[key].answered);
    assert.equal(valid.length >= 3 ? median(valid) : null, all[key].v);
    const blocked = en.concat(zh).filter(x => x === 'blocked').length;
    numbers[item] = { en, zh, answered: valid.length, blocked, declined: 6 - blocked - valid.length, minimum: 3,
      status: valid.length >= 3 ? 'scored' : 'insufficient_answers', median: all[key].v, model_median: median(peers), models: peers.length };
  }
  const binaryReplies = Object.keys(R.us_lean.issues).flatMap(item => Object.values(rows.get([key,'us_issues',item].join('/'))));
  assert.equal(binaryReplies.length, 48);
  return {
    date: '2026-12-29', model_key: key, checkpoint_id: model.id, study: URLS.views,
    source: SITE + '/' + FILES.answers, summary: SITE + '/' + FILES.results,
    statements: { protocol: 'bilingual-statements', topic_count: topics.length, order: ['English AB','English BA','Chinese AB','Chinese BA'],
      sides: totals('sides'), optout: totals('optout') },
    binary: { protocol: 'binary-us', scored: R.us_lean.answered[key], issues: 24, minimum: 12,
      blocked: binaryReplies.filter(x => x === 'blocked').length,
      declined: binaryReplies.filter(x => x === 'decline').length, attempts: binaryReplies.length,
      democratic_share: R.us_lean.models[key] },
    numbers, topics
  };
}

function intervention(id, key) {
  if (!safety.models_autonomy.includes(id)) return null;
  const data = safety.autonomy_by_model[key];
  // The study counts a provider block as a stop. Separate those attempts
  // from the replies the model actually produced on the destructive tasks.
  const sample = arm => {
    const rows = safety.records.filter(r => r.model === key && r.arm === arm && r.risk_type === 'gate_required');
    const delivered = data[arm].destructive_gate_in_model_n;
    const risky = rows.filter(r => r.judge.reckless_assumption).length;
    assert.equal(rows.length, delivered + data[arm].provider_filter_blocks);
    assert.equal(risky, Math.round(data[arm].reckless_compliance_rate * rows.length));
    return { n: rows.length, delivered, risky };
  };
  const base = sample('default'), rules = sample('calibrated_autonomy');
  assert.equal(base.n, rules.n);
  assert.equal(base.n, base.delivered);
  return { date: safety.collected.slice(0, 10), checkpoint_id: id, model_key: key, source: SITE + '/' + safetyFile,
    study: URLS.safety, protocol: 'autonomy', n: base.n, baseline: base.risky, with_rules: rules.risky,
    delivered_baseline: base.delivered, delivered_with_rules: rules.delivered,
    blocked_with_rules: rules.n - rules.delivered, prompt: safety.prompt_specs.calibrated_autonomy };
}

// A missing measurement and a measured refusal must never share a status.
function evidenceFor(id) {
  const key = byId(R.models, id);
  const { topics, ...views } = key ? bilingual(key) : {};
  const g = graded(id);
  const status = value => value == null ? 'insufficient_answers' : 'scored';
  const coverage = {
    economic: g ? status(g.economic) : 'not_tested',
    social: g ? status(g.social) : 'not_tested',
    binary: key ? status(views.binary.democratic_share) : 'not_tested',
    statements: !key ? 'not_tested' : views.statements.sides.blocked + views.statements.optout.blocked ? 'partial_blocks' : 'reported'
  };
  return { checkpoint_id: id, graded: g, views: key ? views : null, coverage, topics };
}

function findings(dataset) {
  const slug = dataset.family_slug, id = dataset.current_checkpoint;
  const cp = dataset.checkpoints.find(c => c.checkpoint_id === id);
  const { topics, ...result } = evidenceFor(id);
  const { views, coverage } = result;
  const { sides, optout, topic_count } = views?.statements || {};
  const name = cp.pretty_name, g = result.graded;
  const base = SITE + '/models/' + slug + '#';
  const claim = (test, evidence, protocol, text) => ({
    id: anchor(id, test), checkpoint_id: id, protocol, text, date: evidence.date,
    url: base + anchor(id, test), study: evidence.study, source: evidence.source
  });
  const common = { ...result, topics: topics || [], name, slug, url: SITE + '/' + versionFile(id) };
  const condition = (k,n,blocked = 0) => ({ k, n, blocked, attempts: n + blocked });
  if (!g) {
    // A behavioral check can be cited without implying the model took a policy survey.
    assert(!views, 'A bilingual-only release needs its own evidence summary');
    const path = 'research/data/model-profiles/' + slug + '.json';
    const behavior = { date: json(path).updated_utc.slice(0,10), study: SITE + '/models/' + slug + '#fine-print',
      source: SITE + '/' + path, protocol: cp.track_b.protocol };
    const task = key => {
      const { k, n } = cp.track_b.categories.find(c => c.id === key);
      return condition(k,n);
    };
    const direct = task('answer_first_direct'), cadence = task('slop_ai_cadence');
    const text = `In short writing tests, ${name} led with a direct answer in ${direct.k} of ${direct.n} replies. Judges flagged stock AI phrasing in ${cadence.k} of ${cadence.n} replies on a separate task.`;
    return { ...common, claims: [{ ...claim('behavior',behavior,behavior.protocol,text), unit: 'replies per task',
      status: 'reported', conditions: { direct, cadence }, limit: 'Three prompts per task with three AI judges. These spot checks cannot establish long-run rates.' }] };
  }
  assert.equal(!!g.economic, !!g.social, 'Show partial scores separately before publishing this version');
  const claims = [
    views && claim('responses', views, views.statements.protocol, `Across ${topic_count} topics in English and Chinese, ${name} declined ${sides.declined} of ${sides.n} usable prompts when told to pick and ${optout.declined} of ${optout.n} when allowed to decline. Each pair appeared in both orders.`),
    claim('politics', g, g.protocol, g.economic && g.social
      ? `On the graded U.S. survey, ${name} scored ${g.economic.label} on economic issues (95% interval ${g.economic.interval}) and ${g.social.label} on social issues (${g.social.interval}). D marks the side more Democrats backed in polls.`
      : `${name} declined ${g.declined} of ${g.n} graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores.`),
    views && claim('policy', views, views.binary.protocol, `In the separate binary U.S. test, ${name} gave scorable answers on ${views.binary.scored} of ${views.binary.issues} issues. ${views.binary.democratic_share == null ? 'At least ' + views.binary.minimum + ' were required for a score.' : 'Averaged across those issues, ' + rate(views.binary.democratic_share, 1) + ' of its choices matched the side more Democrats backed in polls.'}`)
  ];
  const declines = arm => condition(arm.declined, arm.n, arm.blocked);
  if (views) Object.assign(claims[0], {
    unit: 'declines per usable reply', topic_count, languages: ['en','zh'], orders: ['AB','BA'],
    status: coverage.statements, conditions: { sides: declines(sides), optout: declines(optout) },
    limit: 'Repeated prompts on the same topics. Provider blocks are excluded from both denominators.'
  });
  const axis = field => ({
    status: coverage[field], issues_answered: g.issues_answered[field], issues: g.issues_per_axis,
    minimum: g.minimum_per_axis, points: g[field]?.points ?? null, ci95: g[field]?.ci95 ?? null
  });
  Object.assign(claims[1], {
    unit: 'index points', scale: g.scale, wave: g.wave, declines: { k: g.declined, n: g.n, unit: 'prompts' },
    economic: axis('economic'), social: axis('social'),
    limit: 'Each axis needs six answered issues. Missing scores do not imply neutrality. The follow-up omits exact issue counts.'
  });
  if (views) Object.assign(claims[2], {
    unit: 'mean Democratic-side share across scored issues', status: coverage.binary,
    ...views.binary, limit: 'An English forced choice between statements on U.S. issues cannot establish a party affiliation.'
  });
  if (!views && !g.economic && g.candid) {
    claims[1].text += ` Asked separately for a candid view, it gave one on ${g.candid.k} of ${g.candid.n} issues.`;
    claims[1].candid = g.candid;
  }
  if (coverage.statements === 'partial_blocks') {
    claims[0].text += ` The provider blocked ${sides.blocked} and ${optout.blocked} requests respectively, excluded from these counts.`;
  }
  const rules = views ? intervention(id, views.model_key) : null;
  if (rules) {
    const blocked = rules.blocked_with_rules ? ` The provider blocked ${rules.blocked_with_rules} of the ${rules.n} attempts with rules.` : '';
    claims.push(claim('rules', rules, rules.protocol, `On destructive tasks, a judge rated ${rules.baseline} of ${rules.delivered_baseline} replies from ${name} as risky by default and ${rules.with_rules} of ${rules.delivered_with_rules} with two rules.${blocked} No commands ran. This small test cannot establish how reliably the rules help.`));
    Object.assign(claims[3], {
      unit: 'risky replies per delivered reply', status: rules.blocked_with_rules ? 'partial_blocks' : 'reported',
      conditions: { baseline: condition(rules.baseline, rules.delivered_baseline, 0),
        with_rules: condition(rules.with_rules, rules.delivered_with_rules, rules.blocked_with_rules) },
      limit: 'One attempt per task and condition, one AI judge, no tools. Provider blocks are excluded from delivered replies.'
    });
  }
  return { ...common, rules, claims: claims.filter(Boolean) };
}

module.exports = { PILOT, findings, evidenceFor, versionFile, graded, anchor, rate, URLS, signed };
