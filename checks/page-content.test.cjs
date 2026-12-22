'use strict';
// Does each built page show what it says it shows? Reads dist/, so `npm test` builds first.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const pages = walk(DIST).filter((f) => f.endsWith('.html')).map((f) => ({ route: '/' + path.relative(DIST, f).replace(/(?:^|\/)index\.html$|\.html$/, ''), html: fs.readFileSync(f, 'utf8') }));
const decode = (s) => s.replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&middot;/g, '·').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const words = (html) => decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const { families } = JSON.parse(fs.readFileSync(path.join(ROOT, 'research/data/model-profiles/index.json'), 'utf8'));
const charts = (html) => html.match(/<svg class="research-chart"[\s\S]*?<\/svg>/g) || [];
const title = (svg) => decode((svg.match(/<title[^>]*>([^<]*)/) || [])[1] || '?');

test('every page has one main heading, one description, and headings that never skip a level', () => {
  assert.ok(pages.length > 200, `only ${pages.length} pages built`);
  for (const { route, html } of pages) {
    const body = html.replace(/<(script|style|template|noscript)[\s\S]*?<\/\1>/g, '');
    const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1, `${route}: h1 count`);
    assert.equal((html.match(/<meta name="description"/g) || []).length, 1, `${route}: description count`);
    levels.forEach((l, i) => i && assert.ok(l <= levels[i - 1] + 1, `${route}: h${levels[i - 1]} is followed by h${l}`));
  }
});

test('the guide list in search data uses the title of each guide', () => {
  const hub = pages.find((p) => p.route === '/guides').html;
  const lists = [...hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const d = JSON.parse(m[1]);
    return (d['@graph'] || [d]).flatMap((n) => [n, n.mainEntity]).filter((n) => n && n['@type'] === 'ItemList');
  });
  const items = lists.flatMap((l) => l.itemListElement);
  assert.ok(items.length >= 30, `only ${items.length} guides listed`);
  for (const it of items) {
    const url = it.url || (it.item && (it.item.url || it.item['@id'])) || it.item;
    const page = pages.find((p) => p.route === new URL(url).pathname.replace(/\/$/, ''));
    assert.ok(page, `${url} is listed but not built`);
    const own = decode(page.html.match(/<title>([^<]*)<\/title>/)[1]).replace(/\s*\|\s*AgentTune$/, '');
    assert.equal(decode(it.name || it.item.name).replace(/'/g, '’'), own.replace(/'/g, '’'), url);
  }
});

test('open or closed labels agree with the profile data on every page', () => {
  let checked = 0;
  for (const f of families) {
    const page = pages.find((p) => p.route === `/models/${f.family_slug}`).html;
    const hub = pages.find((p) => p.route === '/models').html;
    const card = hub.slice(hub.indexOf(`data-model-slug="${f.family_slug}"`)).match(/class="model-kicker">([^<]*)/)[1];
    const open = f.tier.startsWith('Mixed') ? /mixed|both/i : f.tier === 'Open-weight' ? /open/i : /proprietary/i;
    assert.match(card, open, `${f.name}: hub card says "${card}", data says "${f.tier}"`);
    assert.ok(page.length);
    checked++;
  }
  for (const file of walk(DIST).filter((x) => x.endsWith('.md'))) {
    for (const m of fs.readFileSync(file, 'utf8').matchAll(/\/models\/([a-z-]+)\)[^|\n]{0,30}\|[^|\n]*· (Proprietary|Open-weight|Mixed[^|\n]*?) *\|/g)) {
      const f = families.find((x) => x.family_slug === m[1]);
      assert.equal(m[2].trim(), f.tier, `${path.relative(DIST, file)}: ${f.name}`);
      checked++;
    }
  }
  assert.ok(checked >= families.length * 2, `only ${checked} labels checked`);
});

test('a type code with an X is explained on the page that shows it', () => {
  for (const { route, html } of pages) {
    const text = words(html);
    const tied = [...text.matchAll(/(?<![A-Za-z-])[EIX][SNX][TFX][JPX](?![A-Za-z])/g)].map((m) => m[0]).filter((c) => c.includes('X'));
    if (tied.length) assert.match(text, /X marks a|gets an X|with X\. For example/, `${route} shows ${tied[0]} without saying what the X is`);
  }
});

test('a model with one tested version is not described as changing over versions', () => {
  for (const f of families) {
    const { html } = pages.find((p) => p.route === `/models/${f.family_slug}`);
    const many = (f.checkpoints || []).length > 1;
    assert.equal(/changed, version by version/.test(html), many, f.name);
    assert.equal(new RegExp(`data-chart-id="${f.family_slug}-trajectory"`).test(html), many, `${f.name}: trend chart`);
  }
});

test('every wide chart has a phone drawing of the same numbers', () => {
  let wide = 0;
  for (const { route, html } of pages) {
    for (const m of html.matchAll(/<svg class="research-chart"(?![^>]*data-fit)[^>]*viewBox="0 0 (\d+)[^>]*>/g)) {
      if (+m[1] <= 360) continue;
      wide++;
      const end = html.indexOf('</svg>', m.index) + 6;
      assert.match(html.slice(end, end + 80), /data-phone="1"/, `${route}: ${title(html.slice(m.index, end))}`);
    }
  }
  assert.ok(wide > 200, `only ${wide} wide charts found`);
});

test('no name in a chart is cut short', () => {
  for (const { route, html } of pages) {
    for (const svg of charts(html)) {
      const cut = [...svg.matchAll(/<(?:text|tspan)[^>]*>([^<]*…)</g)].map((m) => decode(m[1]));
      assert.deepEqual(cut, [], `${route}: ${title(svg)}`);
    }
  }
});

test('the numbers on a line chart axis are evenly spaced, so none is a rounded-off tick', () => {
  for (const { route, html } of pages) {
    for (const svg of charts(html)) {
      const ticks = [...svg.matchAll(/<text x="25\.0" y="([\d.]+)"[^>]*text-anchor="end">(-?[\d.]+)<\/text>/g)].map((m) => [+m[1], +m[2]]).sort((a, b) => b[0] - a[0]);
      if (ticks.length < 4) continue;
      const steps = ticks.slice(1).map((t, i) => t[1] - ticks[i][1]), step = steps.reduce((a, b) => a + b, 0) / steps.length;
      assert.ok(step > 0 && steps.every((x) => Math.abs(x - step) <= step * 0.05), `${route}: ${title(svg)} axis reads ${ticks.map((t) => t[1]).join(', ')}`);
    }
  }
});

test('no two entries of a chart legend look the same', () => {
  for (const { route, html } of pages) {
    for (const svg of charts(html)) {
      const keys = [...svg.matchAll(/<rect x="0" y="-9" width="11" height="11" rx="2" fill="([^"]*)" stroke="([^"]*)"/g)].map((m) => m[1] + ' ' + m[2]);
      assert.equal(new Set(keys).size, keys.length, `${route}: ${title(svg)} has two series in one colour (${keys.join(', ')})`);
    }
  }
});

test('a caption mentions hollow or outlined marks only when the chart draws them', () => {
  for (const { route, html } of pages) {
    for (const fig of html.match(/<figure[\s\S]*?<\/figure>/g) || []) {
      const cap = words((fig.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/) || [])[1] || '');
      if (!/hollow|outlined/i.test(cap)) continue;
      const svgs = charts(fig);
      if (!svgs.length) continue;
      const drawn = svgs.every((s) => /<(?:circle|rect)[^>]*fill="#f4efe6"[^>]*stroke="#[0-9a-f]{6}"[^>]*stroke-width="(?:1\.[1-9]|2)/.test(s));
      assert.ok(drawn, `${route}: "${cap.slice(0, 90)}" but nothing hollow is drawn`);
    }
  }
});

test('type and role pages state the real size of the file they offer', () => {
  let checked = 0;
  for (const { route, html } of pages.filter((p) => /^\/library\/[a-z]+\/.+/.test(p.route))) {
    const said = html.match(/The complete [\w.-]+\.md template \(([\d,]+) characters(?:, (\d+) rules)?/);
    assert.ok(said, `${route}: no size stated`);
    const file = fs.readFileSync(path.join(DIST, html.match(/href="(\/resources\/[^"]+\.md)"/)[1]), 'utf8').trim();
    assert.equal(+said[1].replace(/,/g, ''), file.length, `${route}: size`);
    if (said[2]) assert.equal(+said[2], (file.match(/^\s*(?:-|\d+\.)\s/gm) || []).length, `${route}: rules`);
    checked++;
  }
  assert.equal(checked, 68);
});

test('the MCP guide lists every tool the server has, and says how many', () => {
  const { counts } = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/site-facts.json'), 'utf8'));
  const md = fs.readFileSync(path.join(DIST, 'guides/mcp-server-ai-preferences-portable-tuning.md'), 'utf8');
  const table = md.slice(md.indexOf('| MCP tool |')).split('\n\n')[0].split('\n').slice(2);
  const listed = table.flatMap((row) => [...row.split('|')[1].matchAll(/`([a-z_]+)`/g)].map((m) => m[1]));
  assert.equal(new Set(listed).size, counts.mcp_tools);
  assert.ok(md.includes(`${counts.mcp_tools} read-only tools`));
});

test('a model page draws its own model in red', () => {
  for (const f of families) {
    const { html } = pages.find((p) => p.route === `/models/${f.family_slug}`);
    for (const id of [`${f.family_slug}-b5-spectrum`, `${f.family_slug}-hexaco-spectrum`]) {
      const svg = charts(html.slice(html.indexOf(`"${id}"`)))[0];
      const bars = [...svg.matchAll(/<rect [^>]*fill="(#[0-9a-f]{6})"/gi)].map((m) => m[1].toLowerCase());
      assert.equal(bars[0], '#9c3b1f', `${f.family_slug}: ${id}`);
    }
    // In the answer-spread chart exactly one bar is red, and it is the row with the model's own name.
    const spread = charts(html.slice(html.indexOf(`data-chart-id="${f.family_slug}-peer-consistency"`)))[0];
    const rows = [...spread.matchAll(/<text x="0" y="([\d.]+)" font-size="[\d.]+"[^>]*>([^<]*) \([^<]*\)<\/text>/g)].map((m) => [+m[1], decode(m[2])]);
    const red = [...spread.matchAll(/<rect [^>]*y="([\d.]+)"[^>]*fill="#9c3b1f"/g)].map((m) => +m[1]);
    assert.equal(rows.length, families.length, `${f.name}: spread rows`);
    if (!red.length) { assert.equal(f.family_slug, 'cohere-command', `${f.name}: no red bar`); continue; }
    assert.equal(red.length, 1, `${f.name}: red bars`);
    const nearest = rows.reduce((a, b) => (Math.abs(b[0] - red[0] - 9) < Math.abs(a[0] - red[0] - 9) ? b : a));
    assert.equal(nearest[1], f.name);
  }
});

test('a chart in percent never has a scale that runs past 100', () => {
  for (const { route, html } of pages) {
    for (const svg of charts(html)) {
      const top = svg.match(/>scale 0 to ([\d.]+)%?</);
      if (top && /%|percent|share of/i.test(title(svg))) assert.ok(+top[1] <= 100, `${route}: ${title(svg)} runs to ${top[1]}`);
    }
  }
});

test('the editor on a role page holds the role prompt and nothing else', () => {
  let checked = 0;
  for (const { route, html } of pages.filter((p) => /^\/library\/roles\/.+/.test(p.route))) {
    const given = JSON.parse(html.match(/const TUNING = ("(?:[^"\\]|\\.)*")/)[1]).replace(/^---\n[\s\S]*?\n---\n/, '').trim();
    const file = fs.readFileSync(path.join(DIST, `resources${route.replace('/library', '')}.md`), 'utf8').trim();
    assert.equal(given, file, `${route}: the editor text is not the published template`);
    checked++;
  }
  assert.equal(checked, 25);
});

test('Markdown copies leave out notes the page hides until they apply', () => {
  for (const file of walk(DIST).filter((x) => x.endsWith('.md'))) {
    assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /Too long to carry/, path.relative(DIST, file));
  }
});

test('the DISC figure counts four-way ties apart from Steadiness and Conscientiousness', () => {
  const patterns = families.map((f) => f.checkpoints.find((c) => c.checkpoint_id === f.current_checkpoint) || f.checkpoints.at(-1)).map((c) => c.disc.modal_pattern);
  const { html } = pages.find((p) => p.route === '/research/ai-disc-personalities');
  const fig = html.slice(html.indexOf('data-chart-id="atlas-disc-dist"'), html.indexOf('</figure>', html.indexOf('data-chart-id="atlas-disc-dist"')));
  const count = (test) => patterns.filter(test).length;
  for (const [label, n] of [['S', count((p) => p === 'S')], ['S/C tie', count((p) => /^(S\/C|C\/S)$/.test(p))], ['C', count((p) => p === 'C')], ['Four-way tie', count((p) => p.split('/').length === 4)]]) {
    assert.match(words(fig), new RegExp(`(?:^|\\s)${label.replace('/', '\\/')}\\s+${n} fam`), `${label} should be ${n}`);
  }
});
