const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { featured, extractPageMeta, ogRelForHtml, modelFacts } = require('../tools/generate-og-site.js');

const ROOT = path.resolve(__dirname, '..');
// Utility listings that share the research hub card on purpose.
const SHARED = new Set(['research/changelog.html', 'research/studies.html']);

test('every guide, study, quiz and tool has written share-card text that fits the card', () => {
  for (const dir of ['research', 'guides', 'tests', 'tools']) {
    for (const file of fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.html') && f !== 'index.html')) {
      const key = `${dir}/${file}`;
      if (!SHARED.has(key)) assert.ok(featured[key], `${key} has no card text in tools/generate-og-site.js`);
    }
  }
  for (const [key, [kicker, deck, short]] of Object.entries(featured)) {
    assert.ok(fs.existsSync(path.join(ROOT, key)), `${key} has card text but no page`);
    assert.ok(ogRelForHtml(key), `${key} has no card path`);
    assert.ok(kicker.length <= 38, `${key} kicker is too long: ${kicker}`);
    assert.ok(deck.length <= 118, `${key} card sentence is too long (${deck.length}): ${deck}`);
    assert.ok((short || extractPageMeta(key).title).length <= 64, `${key} card headline is too long`);
    assert.doesNotMatch(`${kicker} ${deck} ${short || ''}`, /undefined|NaN|—|…/, key);
  }
});

test('numbers on a study card appear on the study page', () => {
  const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
  for (const [key, [kicker, deck, short]] of Object.entries(featured)) {
    if (!key.startsWith('research/') || kicker.startsWith('Interactive')) continue;
    const page = text(fs.readFileSync(path.join(ROOT, key), 'utf8'));
    for (const n of `${kicker} ${deck} ${short || ''}`.match(/\d[\d,]*(?:\.\d+)?/g) || []) {
      assert.ok(page.includes(n), `${key}: the card says ${n}, the page does not`);
    }
  }
});

test('model cards take their access label and type from the profile data', () => {
  const { families } = JSON.parse(fs.readFileSync(path.join(ROOT, 'research/data/model-profiles/index.json'), 'utf8'));
  for (const fam of families) {
    const { access, type } = modelFacts(fam);
    const tier = fam.tier.toLowerCase();
    if (tier === 'open-weight') assert.match(access, /^Open-weight, /, fam.name);
    else if (tier === 'proprietary') assert.match(access, /^Closed, /, fam.name);
    else assert.match(access, /^Open and closed, /, fam.name);
    assert.doesNotMatch(`${access} ${type}`, /undefined|NaN|X{2,}/, fam.name);
    assert.ok(type.length <= 40 && access.length <= 40, `${fam.name} card text is too long`);
  }
});

test('type and role cards show whole sentences that fit two lines', () => {
  const types = require('../tools/generate-og.js');
  const roles = require('../tools/build-specialist-roles.js');
  const cards = [...types.loadContacts().map(types.cardFor), ...roles.ROLES.map(roles.roleCard), roles.HUB_CARD];
  assert.equal(cards.length, 43 + 25 + 1);
  for (const { label, accent, title, deck } of cards) {
    assert.ok(label.length <= 38, `kicker is too long: ${label}`);
    assert.match(accent, /^#[0-9a-f]{6}$/i, title);
    assert.ok(title.length <= 64, `headline is too long: ${title}`);
    assert.ok(deck && deck.length <= 118, `${title}: card sentence is missing or too long (${deck && deck.length})`);
    assert.doesNotMatch(`${label} ${title} ${deck}`, /undefined|NaN|—|…/, title);
  }
});
