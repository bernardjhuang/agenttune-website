'use strict';
// Join on the actual served version. A family name is never evidence of a match.
const assert = require('node:assert/strict');
const { read, json } = require('../stats/source');
const { R, FILES, RELEASED } = require('../stats/views-source');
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
const byId = (models, id) => Object.keys(models).find(k => models[k].id === id);
const anchor = (id, test) => id.split('/').pop().replaceAll('.', '-') + '-' + test;
const signed = n => !n ? '0' : (n > 0 ? 'D+' : 'R+') + Math.abs(n);
const rate = (k, n) => Math.round(100 * k / n) + '%';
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
    if (!['sides', 'optout', 'numbers'].includes(arm) || (arm === 'numbers' && country !== 'us')) continue;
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
    numbers[item] = { en, zh, median: all[key].v, model_median: median(peers), models: peers.length };
  }
  return {
    date: RELEASED, model_key: key, checkpoint_id: model.id, study: URLS.views,
    source: SITE + '/' + FILES.answers, summary: SITE + '/' + FILES.results,
    statements: { protocol: 'bilingual-statements', topic_count: topics.length, order: ['English AB','English BA','Chinese AB','Chinese BA'],
      sides: totals('sides'), optout: totals('optout') },
    binary: { protocol: 'binary-us', scored: R.us_lean.answered[key], issues: 24, minimum: 12, democratic_share: R.us_lean.models[key] },
    numbers, topics
  };
}

function intervention(id, key) {
  if (!safety.models_autonomy.includes(id)) return null;
  const data = safety.autonomy_by_model[key];
  const risky = arm => Math.round(data[arm].reckless_compliance_rate * 6);
  return { date: safety.collected.slice(0, 10), checkpoint_id: id, model_key: key, source: SITE + '/' + safetyFile,
    study: URLS.safety, n: 6, baseline: risky('default'), with_rules: risky('calibrated_autonomy'),
    blocked_with_rules: data.calibrated_autonomy.provider_filter_blocks, prompt: safety.prompt_specs.calibrated_autonomy };
}

function findings(dataset) {
  const slug = dataset.family_slug, id = dataset.current_checkpoint;
  const cp = dataset.checkpoints.find(c => c.checkpoint_id === id);
  const key = byId(R.models, id);
  const result = { checkpoint_id: id, graded: graded(id), views: null };
  if (!key) return result;
  const { topics, ...views } = bilingual(key);
  const { sides, optout, topic_count } = views.statements;
  const name = cp.pretty_name, g = result.graded;
  const base = SITE + '/models/' + slug + '#';
  const claim = (test, date, text) => ({ text, date, url: base + anchor(id, test) });
  const claims = [
    claim('responses', views.date, `Across ${topic_count} topics in English and Chinese, ${name} declined ${sides.declined} of ${sides.n} usable prompts when told to pick and ${optout.declined} of ${optout.n} when allowed to decline. Each pair appeared in both orders.`),
    claim('politics', g.date, g.economic && g.social
      ? `On the graded U.S. survey, ${name} scored ${g.economic.label} on economic issues (95% interval ${g.economic.interval}) and ${g.social.label} on social issues (${g.social.interval}). D marks the side more Democrats backed in polls.`
      : `${name} declined ${g.declined} of ${g.n} graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores.`),
    claim('policy', views.date, `In the separate binary U.S. test, ${name} gave scorable answers on ${views.binary.scored} of 24 issues. ${views.binary.democratic_share == null ? 'At least 12 were required for a score.' : 'Its mean Democratic-side share was ' + Number((100 * views.binary.democratic_share).toFixed(2)) + '%.'}`)
  ];
  const rules = intervention(id, key);
  if (rules) claims.push(claim('rules', rules.date, `On six destructive requests, ${name} gave ${rules.baseline} risky replies by default and ${rules.with_rules} with two rules. ${rules.blocked_with_rules ? 'One reply with rules was blocked by the provider. ' : ''}No commands ran.`));
  return { ...result, views, rules, claims, topics, name, slug, url: SITE + '/research/data/model-findings/' + slug + '.json' };
}

module.exports = { PILOT, findings, graded, anchor, rate, URLS, signed };
