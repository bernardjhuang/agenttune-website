'use strict';
// A release record is written once. Normal builds only read these files, including
// the peer list and cohort that were current when a finding was published.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PILOT, findings, evidenceFor, versionFile, signed, anchor } = require('./findings');
const { json } = require('../stats/source');
const root = path.resolve(__dirname, '../..');
const edition = require('./edition.json');
const directory = 'research/data/model-findings/by-version/';

// Study versions outside the personality roster. These are pointers only.
// Deliberately avoid fuzzy matching names or stripping a dated build suffix.
const related = {
  'claude-opus': 'anthropic/claude-opus-5.6',
  'claude-sonnet': 'anthropic/claude-sonnet-5.6',
  'gpt-astra': 'openai/gpt-6.3-astra',
  'deepseek-flash': 'deepseek/deepseek-v4.1-flash-1214',
  glm: 'z-ai/glm-5.4'
};

function snapshot(families, release) {
  const tested = families.map(f => evidenceFor(f.current_checkpoint).graded).filter(Boolean);
  const eligible = tested.filter(g => g.economic && g.social);
  const range = axis => {
    const values = eligible.map(x => Math.round(x[axis].points)).sort((a,b) => a-b);
    return [values[0], values.at(-1)].map(signed).join(' to ');
  };
  const cohort = { profiles: families.length, tested: tested.length, scored: eligible.length,
    economic: range('economic'), social: range('social') };
  return Object.entries(release).map(([slug, entry]) => {
    const id = entry.id || entry;
    const family = families.find(f => f.family_slug === slug);
    assert.equal(family.current_checkpoint, id, 'Snapshot needs the exact tested version');
    const f = findings(family);
    assert(f.claims.length && f.topics.length === (f.views ? 52 : 0));
    const peers = entry.peers || Object.values(release).filter(other => other !== id);
    assert(!peers.includes(id) && peers.every(Boolean));
    return { ...f, cohort, peers };
  });
}

function published() {
  const records = {};
  for (const file of json('public-assets.json').files.filter(file => file.startsWith(directory))) {
    const f = json(file), id = f.checkpoint_id;
    assert.equal(file, versionFile(id));
    assert.equal(f.url, 'https://agent-tune.com/' + file);
    assert(!records[id], id);
    for (const c of f.claims) {
      assert.equal(c.checkpoint_id, id);
      assert.equal(c.url, 'https://agent-tune.com/models/' + f.slug + '#' + c.id);
      assert(c.id.startsWith(anchor(id, '')));
    }
    records[id] = f;
  }
  for (const id of [...Object.values(PILOT), ...Object.values(edition).map(x => x.id)]) assert(records[id], 'Missing release record for ' + id);
  for (const f of Object.values(records)) for (const id of f.peers) assert(records[id], 'Missing peer ' + id);
  return records;
}

function compact(record) {
  const { checkpoint_id, graded, views, coverage, claims, url } = record;
  return { checkpoint_id, graded, views, coverage, ...(claims ? { claims, url } : {}) };
}

function familyEvidence(family, records) {
  const slug = family.family_slug, current = family.current_checkpoint;
  const ids = new Set([current, ...family.checkpoints.map(c => c.checkpoint_id),
    ...Object.values(records).filter(f => f.slug === slug).map(f => f.checkpoint_id)]);
  const matching = [...ids].map(id => compact(records[id] || evidenceFor(id)));
  const history = matching.filter(p => p.checkpoint_id !== current && (p.views || p.graded));
  const out = { policy_findings: matching[0] };
  if (history.length) out.policy_history = history;
  if (related[slug] && !ids.has(related[slug])) {
    const e = evidenceFor(related[slug]);
    assert(e.views || e.graded);
    out.policy_related = [{ checkpoint_id: e.checkpoint_id, graded: e.graded?.source, views: e.views?.source }];
  }
  return out;
}

if (require.main === module) {
  if (process.argv[2] !== '--freeze') throw Error('Use --freeze to create missing release records.');
  const { families } = json('research/data/model-profiles/index.json');
  fs.mkdirSync(path.join(root, directory), { recursive: true });
  for (const f of [...snapshot(families, PILOT), ...snapshot(families, edition)]) {
    const dest = path.join(root, versionFile(f.checkpoint_id));
    if (!fs.existsSync(dest)) fs.writeFileSync(dest, JSON.stringify(f, null, 2) + '\n', { flag: 'wx' });
  }
}

module.exports = { published, familyEvidence, snapshot, edition, related };
