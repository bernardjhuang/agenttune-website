'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

test('published crawler policy allows the entire site by default and for every named group', () => {
  const file = readFileSync(path.join(__dirname, '../dist/robots.txt'), 'utf8');
  const policy = file.replace(/#.*$/gm, '');
  assert.match(policy, /^user-agent:[ \t]*\*[ \t]*$/im);
  assert.match(policy, /^allow:[ \t]*\/[ \t]*$/im);
  assert.doesNotMatch(policy, /^\s*disallow:[ \t]*\S/im);
  assert.match(policy, /^sitemap: https:\/\/agent-tune\.com\/sitemap\.xml$/im);
});

test('HTTP www redirects directly to the canonical URL with the path and query intact', async () => {
  const { default: worker } = await import('../workers/www-redirect/index.mjs');
  for (const suffix of ['/', '/robots.txt', '/sitemap.xml', '/models/claude-fable', '/a%2Fb?q=a%20b&q=c', '//example.org/path']) {
    for (const method of ['GET', 'HEAD', 'POST']) {
      const res = worker.fetch(new Request('http://www.agent-tune.com' + suffix, { method }));
      assert.equal(res.status, method === 'POST' ? 308 : 301);
      assert.equal(res.headers.get('location'), 'https://agent-tune.com' + suffix);
    }
  }
  for (const url of ['https://agent-tune.com/', 'https://www.agent-tune.com/', 'http://example.org/']) {
    assert.equal(worker.fetch(new Request(url)).status, 404);
  }
});

test('Markdown at a sitemap URL keeps that page indexable, direct copies and excluded URLs stay noindex', async () => {
  const { onRequest } = await import('../functions/_middleware.js');
  const sitemap = readFileSync(path.join(__dirname, '../dist/sitemap.xml'), 'utf8');
  const markdown = () => new Response('# Example', {
    headers: { 'content-type': 'text/markdown', 'x-robots-tag': 'noindex' },
  });
  let reads = 0;
  const assets = {
    async fetch(req) {
      if (new URL(req.url).pathname !== '/sitemap.xml') return markdown();
      reads++;
      return new Response(sitemap);
    },
  };
  const get = (route, method = 'GET', ASSETS = assets) => onRequest({
    request: new Request(new URL(route, 'https://agent-tune.com'), { method, headers: { accept: 'text/markdown' } }),
    env: { ASSETS }, next: markdown,
  });
  for (const route of ['/', '/models/', '/models/claude-fable?source=agent', '/stats/ai-political-bias', '/research/american-vs-chinese-ai-views']) {
    for (const method of ['GET', 'HEAD']) {
      const res = await get(route, method);
      assert.equal(res.headers.get('x-robots-tag'), null, route);
      assert.match(res.headers.get('vary'), /Accept/i);
      assert.equal(await res.text(), method === 'HEAD' ? '' : '# Example');
    }
  }
  assert.equal(reads, 1);
  for (const route of ['/models/claude-fable.md', '/models/claude-fable.html', '/guides/ai-personality-glossary', 'https://preview.example/models/claude-fable']) {
    assert.equal((await get(route)).headers.get('x-robots-tag'), 'noindex', route);
  }
  const unavailable = { fetch(req) {
    if (req.url.endsWith('/sitemap.xml')) throw new Error('Unavailable');
    return markdown();
  }};
  const fallback = await get('/models/claude-fable', 'GET', unavailable);
  assert.equal(fallback.headers.get('x-robots-tag'), 'noindex');
  assert.equal(await fallback.text(), '# Example');
});
