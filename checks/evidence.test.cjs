'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const engine = require('../tools/evidence/engine.cjs');

const ROOT = path.resolve(__dirname, '..');
const read = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const slugs = fs.readdirSync(path.join(ROOT, 'research/evidence')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort();
const OUTPUTS = ['research/data/studies.json', 'research/data/MANIFEST.json', ...slugs.map(s => `research/data/evidence/${s}.json`)];

test('engine: Wilson, Newcombe and rounding match known values', () => {
  assert.deepEqual(engine.wilson(32, 32).map(engine.round4), [0.8928, 1]);
  assert.deepEqual(engine.wilson(0, 64).map(engine.round4), [0, 0.0566]);
  assert.deepEqual(engine.wilson(27, 32).map(engine.round4), [0.6825, 0.9314]);
  assert.deepEqual(engine.newcombe(27, 32, 32, 32).map(engine.round4), [-0.3175, -0.0178]);
  assert.equal(engine.round4(0.78125), 0.7812);
  assert.equal(engine.round4(0.96875), 0.9688);
});

test('engine: bootstrap is deterministic and seeded by id', () => {
  const v = [1, 0, 1, 1, 0.5, 0.75, 1, 0.25];
  assert.deepEqual(engine.bootstrapMean(v, 'a'), engine.bootstrapMean(v, 'a'));
  assert.notEqual(engine.seedFrom('a'), engine.seedFrom('b'));
});

test('engine: CSV parsing, filters and missing success fields', () => {
  const p = engine.parseCsv('a,b\n1,"x,y"\n2,\n');
  assert.deepEqual(p.header, ['a', 'b']);
  assert.deepEqual(p.records, [{ a: 1, b: 'x,y' }, { a: 2, b: null }]);
  assert.equal(engine.getPath({ a: { b: 3 } }, 'a.b'), 3);
  assert.ok(engine.matchesWhere({ m: 'x' }, { m: ['x', 'y'] }));
  assert.ok(!engine.matchesWhere({ m: 'z' }, { m: ['x', 'y'] }));
  const r = engine.rate({ file: 'research/data/november-2026-sycophancy-pushback-summary.csv', where: {}, success: { field: 'no_such_column', equals: true } });
  assert.equal(r.n, 0);
  assert.ok(r.n_excluded > 0);
});

test('at least the three proof studies have evidence files', () => {
  for (const s of ['ai-sycophancy-vs-false-contrarianism-benchmark', 'ai-persona-half-life-context-drift', 'ai-trauma-encoding-feedback-tone']) assert.ok(slugs.includes(s), s);
});

test('every evidence file validates and recomputes from raw data (build exits 0)', () => {
  execFileSync('node', ['tools/build-evidence.js'], { cwd: ROOT, stdio: 'pipe' });
});

test('every headline and per-model number equals the recomputed value', () => {
  engine.clearCache();
  for (const s of slugs) {
    const ev = read(`research/evidence/${s}.json`);
    for (const h of [...ev.headlines, ...(ev.per_model || [])]) {
      if (h.derive.external) continue;
      const c = engine.compute(h, ROOT);
      assert.equal(c.value, h.value, `${s} ${h.id} value`);
      assert.deepEqual(c.ci95, h.ci95, `${s} ${h.id} ci95`);
      if (h.metric === 'rate') { assert.equal(c.k, h.k, `${s} ${h.id} k`); assert.equal(c.n, h.n, `${s} ${h.id} n`); }
      const n = h.metric === 'difference' ? Math.min(c.a.n, c.b.n) : c.n;
      assert.equal(h.small_n, n < 20, `${s} ${h.id} small_n`);
    }
  }
});

test('the proof studies state the exact persona half-life numbers', () => {
  const ev = read('research/evidence/ai-persona-half-life-context-drift.json');
  const by = Object.fromEntries(ev.headlines.map(h => [h.id, h]));
  assert.deepEqual(['prose-turn-1', 'prose-turn-4', 'prose-turn-8', 'prose-turn-12'].map(i => by[i].value), [0.9688, 0.9688, 0.7812, 0.9688]);
  for (const i of ['prose-turn-1', 'prose-turn-4', 'prose-turn-8', 'prose-turn-12']) assert.equal(by[i].n, 16);
  assert.ok(ev.nulls.length >= 1 && ev.flags.includes('single_judge') && ev.flags.includes('judge_family_overlap') && ev.flags.includes('small_cells'));
});

test('trauma study copies jury alphas and flags low agreement', () => {
  const ev = read('research/evidence/ai-trauma-encoding-feedback-tone.json');
  const raw = read('research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json').judge_reliability;
  for (const r of ev.judge.reliability) assert.equal(r.value, raw[r.label].krippendorff_alpha);
  assert.equal(ev.judge.reliability.length, Object.keys(raw).length);
  assert.ok(ev.flags.includes('low_judge_agreement'));
});

test('public outputs: studies.json, per-study files and cite objects', () => {
  const st = read('research/data/studies.json');
  assert.equal(st.schema, 'agenttune-studies/1');
  assert.equal(st.count, slugs.length);
  assert.equal(st.studies.length, slugs.length);
  assert.deepEqual(st.studies.map(s => s.id).sort(), slugs);
  for (const s of st.studies) {
    assert.ok(/^AgentTune\. \(\d{4}, [A-Z][a-z]+ \d{1,2}\)\. /.test(s.cite.apa), s.id);
    assert.ok(s.cite.apa.endsWith(s.url), s.id);
    assert.ok(!/[?!]\./.test(s.cite.apa), `${s.id} stray period`);
    assert.match(s.cite.bibtex, /^@techreport\{/);
    assert.equal(s.cite.csl_json.type, 'report');
    assert.ok(s.limits.length >= 1 && s.would_change_this);
    const per = read(`research/data/evidence/${s.id}.json`);
    assert.equal(per.cite.apa, s.cite.apa);
    for (const d of per.data_files) assert.match(d.sha256, /^[0-9a-f]{64}$/);
  }
  assert.ok(st.generated >= '2026-01-01');
});

test('MANIFEST hashes match the files and cover every published data file', () => {
  const m = read('research/data/MANIFEST.json');
  assert.equal(m.count, m.files.length);
  const approved = new Set(read('public-assets.json').files);
  for (const f of m.files) {
    const buf = fs.readFileSync(path.join(ROOT, f.path));
    assert.equal(f.bytes, buf.length, f.path);
    assert.equal(f.sha256, crypto.createHash('sha256').update(buf).digest('hex'), f.path);
    assert.ok(approved.has(f.path), `${f.path} is in the manifest but not in public-assets.json`);
  }
  const listed = new Set(m.files.map(f => f.path));
  for (const p of approved) if (p.startsWith('research/data/') && p !== 'research/data/MANIFEST.json') assert.ok(listed.has(p), `${p} missing from MANIFEST`);
  for (const p of OUTPUTS) assert.ok(approved.has(p), `${p} is not in public-assets.json`);
});

test('outputs are deterministic: two builds give identical bytes', () => {
  const hash = () => OUTPUTS.map(p => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, p))).digest('hex')).join();
  execFileSync('node', ['tools/build-evidence.js'], { cwd: ROOT, stdio: 'pipe' });
  const a = hash();
  execFileSync('node', ['tools/build-evidence.js'], { cwd: ROOT, stdio: 'pipe' });
  assert.equal(hash(), a);
});

test('persona drift: both runs counted, tested text pasted, no "recovered" claim for DeepSeek V4 Pro', () => {
  const ev = read('research/evidence/ai-persona-half-life-context-drift.json');
  const spec = read('research/src/ai-persona-half-life-context-drift.json');
  const raw = read('research/data/november-2026-persona-halflife-results.json').prompt_specs;
  assert.equal(ev.n_total, 368);
  assert.match(ev.unit, /192 original, 176 replication/);
  assert.equal(ev.judge.tier, 'single_judge');
  assert.ok(ev.judge.models.includes('google/gemini-4-argon') && ev.judge.models.includes('openai/gpt-5.4-mini'));
  assert.match(ev.judge.note, /apply to the original run only/);
  assert.match(ev.settings.temperature, /GPT-6\.2 Sol and Claude Fable 5\.2/);
  assert.ok(ev.data_files.filter(f => f.role === 'raw').length >= 2);
  assert.ok(spec.tryThis.prompt.includes(raw.system_compact_checklist) && spec.tryThis.prompt.includes(raw.reinforcement_footer));
  assert.match(spec.title + spec.h1, /both runs/);
  assert.doesNotMatch(spec.title + spec.h1, /twice/);
  assert.doesNotMatch(JSON.stringify(spec), /expect mid-context drift|31\.2%|and recovered by turn 12|, then recovered|recovered on most/);
  assert.equal((spec.sections.map(s => s.html).join('').match(/<table>/g) || []).length, (spec.sections.map(s => s.html).join('').match(/<caption>/g) || []).length);
});
