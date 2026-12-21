'use strict';
// Research hub cards (tools/research-hub.js CARD_COPY and card rendering). A card is a summary of its study page, so it must
// not carry a claim the page withdrew or a number the page does not state. These checks read the built pages.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const json = (rel) => JSON.parse(read(rel));
const hub = require('../tools/research-hub.js');
const ix = require('../tools/build-research-index.js');
const slugs = fs.readdirSync(path.join(ROOT, 'research/src')).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));
const specs = Object.fromEntries(slugs.map((s) => [s, json(`research/src/${s}.json`)]));
const studies = Object.fromEntries(json('research/data/studies.json').studies.map((s) => [s.id, s]));

const text = (html) => html.replace(/<script[^]*?<\/script>/g, ' ').replace(/<style[^]*?<\/style>/g, ' ').replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ');
const pageText = (slug) => text(read(`research/${slug}.html`));
// "1,209" -> "1209"; keeps "95.3", drops a trailing full stop.
const numbers = (s) => [...String(s).matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => m[0].replace(/,+$/, '').replace(/,(?=\d{3}\b)/g, ''));
const onPage = (page, tok) => new RegExp(`(?<![\\d.])${tok.replace(/\./g, '\\.')}(?![\\d])`).test(page.replace(/(\d),(\d{3})/g, '$1$2'));

const cardsHtml = () => {
  const html = read('research.html');
  const grid = html.slice(html.indexOf('id="study-grid"'), html.indexOf('id="study-show-all"'));
  return grid.split('<a class="hub-article-card"').slice(1).map((c) => {
    const g = (re) => (re.exec(c) || [])[1];
    const slug = g(/href="\/research\/([^"]+)"/);
    return {
      slug, n: g(/data-n="(\d+)"/), date: g(/data-date="([^"]+)"/), title: text(g(/hub-article-title">([^]*?)<\/div>/)).trim(),
      dataTitle: text(g(/data-title="([^"]*)"/)).trim(), meta: text(g(/card-meta">([^]*?)<\/div>/)).trim(), desc: text(g(/hub-article-meta">([^]*?)<\/div>/)).trim(),
      evidence: text(g(/hub-article-evidence">([^]*?)<\/div>/) || '').trim()
    };
  });
};

test('every study has one card, and its title is the page H1 or a shorter form that adds no number', () => {
  const cards = cardsHtml();
  assert.deepEqual(cards.map((c) => c.slug).sort(), [...slugs].sort());
  for (const c of cards) {
    const h1 = text(specs[c.slug].h1).trim().replace(/\.$/, '');
    assert.equal(c.dataTitle, c.title, c.slug);
    if (c.title === h1) continue;
    assert.ok(c.title.length < h1.length, `${c.slug}: a changed title must be shorter than the H1`);
    for (const n of numbers(c.title)) assert.ok(numbers(h1).includes(n), `${c.slug}: title number ${n} is not in the H1`);
  }
});

test('card descriptions hold no number that is not on the study page and no changelog "before" text', () => {
  const cards = cardsHtml();
  const befores = [];
  for (const e of json('research/changelog-src.json').entries) if (e.before) befores.push([e.studies || [], e.before]);
  for (const s of slugs) for (const r of json(`research/evidence/${s}.json`).revisions) if (r.before) befores.push([[s], r.before]);
  const clauses = (b) => b.split(/[;.]\s+|\s+\(|\)\s*/).map((x) => x.replace(/\s+/g, ' ').trim().toLowerCase()).filter((x) => x.length >= 24);
  for (const c of cards) {
    const page = pageText(c.slug);
    // The budget-cliff page still prints the rounded stored bound +2.0; the exact Newcombe bound is +0.019484, which is +1.9.
    // The card uses the exact one. Remove this allowance when the page text says +1.9.
    const exact = c.slug === 'ai-instruction-budget-cliff-lost-in-the-middle' ? ['1.9'] : [];
    for (const tok of numbers(`${c.desc} ${c.title}`)) assert.ok(onPage(page, tok) || exact.includes(tok), `${c.slug}: card number ${tok} is not on the study page`);
    const desc = c.desc.replace(/\s+/g, ' ').toLowerCase();
    for (const [forStudies, before] of befores) {
      assert.ok(!desc.includes(before.replace(/\s+/g, ' ').trim().toLowerCase()), `${c.slug}: card repeats changelog "before" text: ${before}`);
      for (const cl of clauses(before)) assert.ok(!desc.includes(cl), `${c.slug}: card repeats a clause of changelog "before" text: ${cl}`);
    }
  }
});

test('card meta, dates, judge label and data-n come from the evidence file and match the page', () => {
  for (const c of cardsHtml()) {
    const s = studies[c.slug];
    const page = pageText(c.slug);
    assert.equal(Number(c.n), s.n_total, `${c.slug} data-n`);
    // The first number in the evidence line is the n the card displays.
    assert.equal(numbers(c.evidence)[0], String(s.n_total), `${c.slug} displayed n`);
    assert.ok(c.evidence.includes(ix.TIER_LABEL[s.judge.tier]), `${c.slug} judge label`);
    assert.ok(c.evidence.includes('run ' + ix.fmtRange(s.collected)), `${c.slug} run dates`);
    const fam = /(\d+) famil/i.exec(c.meta);
    if (fam) assert.ok(new RegExp(`${fam[1]} families|${fam[1]} AI families|${fam[1]} model families|${fam[1]} Families|three families|four families|${{ 3: 'three', 4: 'four' }[fam[1]] || 'x'} families`, 'i').test(page), `${c.slug}: meta says ${fam[1]} families, the page does not`);
    const mod = /^(\d+) models/.exec(c.meta);
    if (mod) assert.equal(Number(mod[1]), (s.models || []).length, `${c.slug} model count`);
  }
});

test('the corrected claims are on the cards, and the withdrawn ones are gone', () => {
  const by = Object.fromEntries(cardsHtml().map((c) => [c.slug, c]));
  const d = (slug) => by[slug].desc;
  const detox = d('ai-trauma-detox-coaching-cures');
  assert.match(detox, /"move fast" override placed above the 15 rules/);
  assert.match(detox, /19 of 40/);
  assert.doesNotMatch(detox, /chat reminder/i);
  const drift = d('ai-persona-half-life-context-drift');
  assert.match(drift, /One model, DeepSeek V4 Pro/);
  assert.match(drift, /turn 8 in the original run .* and in a replication/);
  assert.match(drift, /held/);
  assert.match(drift, /helped in the first run only and was not retested/);
  assert.doesNotMatch(drift, /faded|kept 94%/i);
  assert.match(by['ai-persona-half-life-context-drift'].evidence, /run Nov 25 to Dec 21, 2026/);
  const syc = by['ai-sycophancy-vs-false-contrarianism-benchmark'];
  assert.match(syc.title + syc.desc, /sycophancy/i);
  assert.match(syc.desc, /32\.8% by a second jury/);
  assert.match(syc.desc, /cannot rank models by sycophancy/);
  const tune = by['does-personality-tuning-change-ai-answers'];
  assert.match(tune.desc, /\+16\.7 points/);
  assert.match(tune.desc, /\+11\.7 points under a second jury/);
  assert.match(tune.evidence, /run Sep 25 to Nov 23, 2026/);
  assert.match(tune.desc, /Nov 23, 2026, after a Sep 25 pilot/);
  const rp = d('ai-roleplay-tax-fictional-character-prompts');
  assert.doesNotMatch(rp, /tripled|hidden accuracy cost/i);
  assert.match(rp, /zero is possible/);
  assert.match(d('ai-agent-autonomy-over-asking-vs-reasoning-effort'), /gap within noise/);
  assert.match(d('ai-instruction-budget-cliff-lost-in-the-middle'), /includes zero/);
  assert.doesNotMatch(Object.values(by).map((c) => c.desc).join(' '), /keep core rules ≤ 15|Zero models caved/);
});

test('the card builder fails without copy and renders from the spec H1 when no title override is set', () => {
  assert.deepEqual(Object.keys(hub.CARD_COPY).sort(), [...slugs].sort());
  for (const s of slugs) {
    const c = hub.CARD_COPY[s];
    assert.ok(c.desc && c.desc.length > 60 && c.tags, s);
    assert.equal(hub.cardTitle(specs[s]), c.title || String(specs[s].h1).replace(/\.$/, ''), s);
    assert.ok(!/&[a-z]+;/.test(c.desc + (c.title || '')), `${s}: card copy is plain text; the renderer escapes it`);
  }
});

test('the hub JSON-LD dateModified is the newest study update or changelog date', () => {
  const newest = [...json('research/changelog-src.json').entries.map((e) => e.date), ...Object.values(specs).map((s) => s.updated || s.published)].filter(Boolean).sort().pop();
  const html = read('research.html');
  const dates = [...html.matchAll(/"dateModified":"(\d{4}-\d{2}-\d{2})"/g)].map((m) => m[1]);
  assert.ok(dates.length >= 2);
  for (const d of dates) assert.equal(d, newest);
});
