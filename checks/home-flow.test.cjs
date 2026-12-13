const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {fixture, ROOT} = require('./browser-fixture.cjs');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

test('the three homepage examples work as HTML, Markdown and independent editable drafts', async () => {
  const html = read('dist/index.html'), md = read('dist/index.md');
  const f = fixture(html);
  const wb = f.document.createElement('section');
  const tabs = [], panels = [];
  for (const [, id, target, name] of html.matchAll(/role="tab" id="([^"]+)" aria-controls="([^"]+)"[^>]*>([^<]+)<\/button>/g)) {
    const tab = f.ids.get(id), panel = f.ids.get(target);
    tab.setAttribute('aria-controls', target);
    const section = html.split('id="' + target + '"')[1].split('</section>')[0];
    assert.ok(section.includes('data-style="' + name + '"'));
    const initial = /<textarea[^>]*>([^<]+)<\/textarea>/.exec(section)[1];
    assert.ok(md.includes(initial));
    const field = panel.querySelector('textarea');
    field.defaultValue = field.value = initial;
    panel.dataset.style = name;
    panel.querySelector('[data-use]').href = /data-use href="([^"]+)"/.exec(section)[1];
    tabs.push(tab);
    panels.push(panel);
  }
  assert.equal(tabs.length, 3);
  wb.querySelectorAll = () => tabs;
  f.document.querySelector = () => wb;
  f.ctx.sessionStorage = f.ctx.localStorage;
  let destination;
  f.ctx.location.assign = href => { destination = href; };
  const js = read('site-ui.js');
  vm.runInContext(js.slice(js.indexOf('const wb ='), js.indexOf('const form=document.querySelector(\'[data-resource-filter]')), f.ctx);
  tabs[0].fire('keydown', {key:'ArrowRight'});
  assert.equal(f.document.activeElement, tabs[1]);
  const panel = panels[1], field = panel.querySelector('textarea');
  panel.querySelector('[data-reveal]').click();
  const draft = '  Revise these lines.\n- Keep spacing intact. ';
  field.value = draft;
  field.fire('input');
  tabs[2].click();
  assert.equal(panel.hidden, true);
  tabs[1].click();
  assert.equal(panel.hidden, false);
  assert.equal(field.value, draft);
  assert.notEqual(panels[0].querySelector('textarea').value, draft);
  let selected = false;
  field.select = () => { selected = true; };
  f.ctx.navigator.clipboard.writeText = async () => { throw Error('denied'); };
  panel.querySelector('[data-hp-copy]').click();
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(selected);
  panel.querySelector('[data-use]').click();
  assert.equal(destination, '/tools/custom-instructions-generator#from-home');
  assert.deepEqual(JSON.parse(f.storage.get('at:from-home:v1')), {style:'Editor', text:draft});
});

test('every indexed page ships the shared menu, working search resources and a canonical URL', () => {
  const urls = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.ok(urls.length > 100);
  for (const [,url] of urls) {
    const route = new URL(url).pathname;
    const html = read('dist' + route + (route.endsWith('/') ? 'index.html' : '.html'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), route);
    assert.match(html,/class="nav-menu"[^>]+aria-controls="site-links"/, route);
    assert.ok(html.includes('id="site-links"') && html.includes('data-open-cmdk'), route);
    for (const asset of ['site-ui.js','resources/tools/navigation.css','resources/tools/navigation.js']) {
      assert.ok(html.includes('/' + asset + '?v='), route + ' missing ' + asset);
    }
  }
});

test('consent gates each type of interaction and the tracker discards any draft text', () => {
  const f = fixture();
  f.run('consent.js');
  f.ctx.atTrack('home_copy');
  assert.equal(f.ctx.dataLayer, undefined);
  f.ids.get('at-consent').querySelector('.at-allow').click();
  for (const name of ['home_copy','guide_copy','test_question_copy','editor_open','template_download','copy_error','setup_untried','setup_useful','setup_needs_work']) {
    f.ctx.atTrack(name, 'private draft');
    assert.deepEqual(Array.from(f.ctx.dataLayer.at(-1)), ['event',name]);
  }
  const before = f.ctx.dataLayer.length;
  f.ctx.atTrack('private draft');
  assert.equal(f.ctx.dataLayer.length, before);
});
