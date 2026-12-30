// Run against production after a Pages release or a Cloudflare rule change.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const canonical = 'https://agent-tune.com';
const aliases = ['http://www.agent-tune.com', 'https://www.agent-tune.com', 'http://agent-tune.com'];
const policy = readFileSync(new URL('../robots.txt', import.meta.url), 'utf8').trim();

async function check(origin, path, type, { accept = '*/*', noindex = false } = {}) {
  const url = origin + path;
  const res = await fetch(url, {
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
    headers: { Accept: accept, 'User-Agent': 'AgentTune-CrawlAudit/1.0 (+https://agent-tune.com/about)' },
  });
  const body = await res.text();
  if (origin !== canonical) {
    assert.equal(res.status, 301, url);
    assert.equal(res.headers.get('location'), canonical + path, url);
    return;
  }
  assert.equal(res.status, 200, url);
  assert.equal(res.headers.get('cf-mitigated'), null, url);
  assert.match(res.headers.get('content-type') || '', type, url);
  assert.equal(/\bnoindex\b/i.test(res.headers.get('x-robots-tag') || ''), noindex, url);
  if (path === '/robots.txt') assert.equal(body.trim(), policy, 'Live crawler policy differs from robots.txt');
  if (path === '/sitemap.xml') assert.ok(body.includes('<loc>https://agent-tune.com/models/claude-fable</loc>'), url);
  if (res.headers.get('content-type').includes('text/html')) {
    const tags = body.match(/<meta\b[^>]*\bname=["'](?:robots|[^"']*bot)["'][^>]*>/gi) || [];
    const directives = [res.headers.get('x-robots-tag'), ...tags].join(' ');
    assert.doesNotMatch(directives, /\b(noindex|nofollow|none|nosnippet)\b|max-snippet:\s*0\b/i, url);
  }
}

for (const [path, type] of [
  ['/', /text\/html/],
  ['/robots.txt', /text\/plain/],
  ['/sitemap.xml', /(?:application|text)\/xml/],
  ['/models/claude-fable?source=crawl-check', /text\/html/],
  ['/models/deepseek-flash', /text\/html/],
]) {
  await Promise.all([canonical, ...aliases].map(origin => check(origin, path, type)));
  console.log('OK on all four origins', path);
}
await check(canonical, '/llms.txt', /text\/markdown/, { noindex: true });

for (const [route, noindex] of [
  ['/models/claude-fable', false],
  ['/stats/ai-political-bias', false],
  ['/research/american-vs-chinese-ai-views', false],
  ['/models/claude-fable.md', true],
  ['/guides/ai-personality-glossary', true],
]) {
  await check(canonical, route, /text\/markdown/, { accept: 'text/markdown', noindex });
}
console.log('OK on agent discovery, negotiated Markdown and indexing exclusions');
