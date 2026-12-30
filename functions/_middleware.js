/* Cloudflare Pages middleware: Markdown content negotiation (Accept: text/markdown) + Vary: Accept + token headers */
'use strict';

import pushback from '../resources/labs/pushback.js';
import pushbackView from '../resources/labs/pushback-view.js';

function parseAcceptQuality(acceptHeader, mime) {
  const parts = String(acceptHeader || '').split(',');
  let best = -1;
  for (const raw of parts) {
    const segs = raw.trim().split(';').map((s) => s.trim().toLowerCase());
    if (!segs[0]) continue;
    const typeMatch = segs[0] === mime || (mime === 'text/markdown' && segs[0] === 'text/x-markdown');
    if (!typeMatch) continue;
    let q = 1;
    for (const p of segs.slice(1)) {
      if (p.startsWith('q=')) {
        const parsed = Number(p.slice(2));
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) q = parsed;
      }
    }
    if (q > best) best = q;
  }
  return best;
}

export function prefersMarkdown(acceptHeader) {
  const mdQ = parseAcceptQuality(acceptHeader, 'text/markdown');
  if (mdQ <= 0) return false;
  const htmlQ = parseAcceptQuality(acceptHeader, 'text/html');
  return mdQ >= Math.max(0, htmlQ);
}

export function candidateMarkdownPath(pathname) {
  if (!pathname || pathname === '/mcp' || pathname.startsWith('/api/')) return null;
  if (/\.(?:md|json|csv|xml|txt|css|js|png|svg|ico|woff2?|map)$/i.test(pathname)) return null;
  if (pathname === '/') return '/index.md';
  if (pathname.endsWith('/')) return `${pathname}index.md`;
  return `${pathname.replace(/\.html$/i, '')}.md`;
}

function withVaryAccept(headers) {
  const next = new Headers(headers);
  const existing = next.get('vary');
  if (!existing) {
    next.set('vary', 'Accept');
  } else if (!existing.split(',').some((v) => v.trim().toLowerCase() === 'accept')) {
    next.set('vary', `${existing}, Accept`);
  }
  return next;
}

// Only the standalone .md copy should inherit the download's noindex.
// The Pages asset binding and its sitemap belong to the same deployment.
const sitemapPaths = new WeakMap();

async function isPublicPage(assets, url) {
  if (url.origin !== 'https://agent-tune.com') return false;
  let paths = sitemapPaths.get(assets);
  if (!paths) {
    try {
      const sitemap = await assets.fetch(new Request(new URL('/sitemap.xml', url)));
      if (!sitemap.ok) return false;
      const xml = await sitemap.text();
      paths = new Set(Array.from(xml.matchAll(/<loc>https:\/\/agent-tune\.com(\/[^<]*)<\/loc>/g), m => m[1]));
      if (paths.size) sitemapPaths.set(assets, paths);
    } catch {
      // A failed sitemap lookup must not hide the content or expose an excluded page.
      return false;
    }
  }
  return paths.has(url.pathname);
}

// Serve a complete, citable comparison even when a reader cannot run the client.
async function sharedReplies(request, assets, url) {
  const head = request.method === 'HEAD';
  const markdown = url.searchParams.get('format') === 'md' || prefersMarkdown(request.headers.get('accept'));
  const fetchAsset = path => assets.fetch(new Request(new URL(path, url.origin)));
  const unavailable = status => new Response(head ? null : status === 404
    ? 'Unknown pair. Choose two instructions for the same model and question at ' + pushback.route
    : 'This comparison is temporarily unavailable. Read the study at ' + pushback.route,
    { status, headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' } });
  try {
    const archive = await fetchAsset(pushback.archive);
    if (!archive.ok) return unavailable(503);
    const data = await archive.json();
    const pair = pushback.compare(data, url.searchParams.get('replies'));
    if (!pair) return unavailable(404);
    if (markdown) {
      const text = pushback.markdown(pair);
      const headers = {
        'content-type': 'text/markdown; charset=utf-8', 'content-location': pair.markdown_url,
        'x-markdown-tokens': String(Math.ceil(new TextEncoder().encode(text).length / 4)),
        'access-control-allow-origin': '*', 'vary': 'Accept', 'cache-control': 'no-store',
      };
      if (url.searchParams.get('format') === 'md') headers['x-robots-tag'] = 'noindex';
      return new Response(head ? null : text, { headers });
    }
    const page = await fetchAsset(pushback.route);
    if (!page.ok) return unavailable(503);
    const html = await page.text();
    const slot = /<!--pair-start-->[\s\S]*?<!--pair-end-->/;
    if (!slot.test(html)) return unavailable(503);
    const headers = withVaryAccept(page.headers);
    for (const name of ['etag', 'last-modified', 'content-length', 'content-encoding']) headers.delete(name);
    headers.set('cache-control', 'no-store');
    headers.append('link', '<' + pair.markdown_url + '>; rel="alternate"; type="text/markdown"');
    const body = head ? null : html.replace(slot, () => pushbackView.render(data, pair));
    return new Response(body, { headers });
  } catch {
    return unavailable(503);
  }
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const method = (request.method || 'GET').toUpperCase();
  const url = new URL(request.url);
  if (url.pathname === pushback.route && url.searchParams.has('replies') && (method === 'GET' || method === 'HEAD')) {
    return sharedReplies(request, env.ASSETS, url);
  }

  if ((method === 'GET' || method === 'HEAD') && env && env.ASSETS && prefersMarkdown(request.headers.get('accept'))) {
    const mdPath = candidateMarkdownPath(url.pathname);
    if (mdPath) {
      const mdUrl = new URL(mdPath, url.origin);
      const mdRes = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: 'GET' }));
      if (mdRes.ok) {
        const buf = await mdRes.arrayBuffer();
        const approxTokens = Math.max(1, Math.ceil(buf.byteLength / 4));
        const headers = withVaryAccept(mdRes.headers);
        if (headers.get('x-robots-tag') === 'noindex' && await isPublicPage(env.ASSETS, url)) {
          headers.delete('x-robots-tag');
        }
        headers.set('content-type', 'text/markdown; charset=utf-8');
        headers.set('content-location', mdPath);
        headers.set('x-markdown-tokens', String(approxTokens));
        return new Response(method === 'HEAD' ? null : buf, {
          status: mdRes.status,
          statusText: mdRes.statusText,
          headers
        });
      }
    }
  }

  const wantsMarkdown = prefersMarkdown(request.headers.get('accept'));
  const res = await next();
  const ct = (res.headers.get('content-type') || '').toLowerCase();

  // A missing .md or .json file is a data request: answer in plain text or JSON with a pointer, never the HTML 404 page.
  if (res.status === 404 && (method === 'GET' || method === 'HEAD') && /\.(?:md|json)$/i.test(url.pathname)) {
    const isJson = /\.json$/i.test(url.pathname);
    const body = isJson ? notFoundJson(url.pathname) : notFoundText(url.pathname);
    const headers = withVaryAccept(new Headers({ 'content-type': isJson ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }));
    return new Response(method === 'HEAD' ? null : body, { status: 404, headers });
  }

  // A 404 for a client that asked for Markdown gets a short Markdown pointer, not the HTML error page.
  if (res.status === 404 && wantsMarkdown && (method === 'GET' || method === 'HEAD') && !/\.(?:json|csv|xml|js|css|png|svg|ico|woff2?)$/i.test(url.pathname)) {
    const body = notFoundMarkdown(url.pathname);
    const headers = withVaryAccept(new Headers({ 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'no-store' }));
    headers.set('x-markdown-tokens', String(Math.max(1, Math.ceil(body.length / 4))));
    return new Response(method === 'HEAD' ? null : body, { status: 404, headers });
  }

  // Direct .md responses carry the same token estimate as negotiated ones.
  if (res.status === 200 && (method === 'GET' || method === 'HEAD') && /\.md$/i.test(url.pathname) && !res.headers.get('x-markdown-tokens')) {
    const len = Number(res.headers.get('content-length'));
    const buf = Number.isFinite(len) && len > 0 && method === 'HEAD' ? null : await res.arrayBuffer();
    const bytes = buf ? buf.byteLength : len;
    const headers = new Headers(res.headers);
    headers.set('x-markdown-tokens', String(Math.max(1, Math.ceil(bytes / 4))));
    return new Response(method === 'HEAD' ? null : buf, { status: res.status, statusText: res.statusText, headers });
  }

  if (ct.includes('text/html')) {
    const headers = withVaryAccept(res.headers);
    // Point crawlers and agents at the Markdown twin when one exists.
    if (res.status === 200 && (method === 'GET' || method === 'HEAD') && env && env.ASSETS) {
      const mdPath = candidateMarkdownPath(url.pathname);
      if (mdPath) {
        try {
          const probe = await env.ASSETS.fetch(new Request(new URL(mdPath, url.origin).toString(), { method: 'HEAD' }));
          if (probe.ok) headers.append('link', `<${new URL(mdPath, url.origin).href}>; rel="alternate"; type="text/markdown"`);
        } catch (_) { /* no mirror header */ }
      }
    }
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }
  return res;
}

function safePath(pathname) {
  return String(pathname).replace(/[^\w\-./~%]/g, '').slice(0, 120);
}

function notFoundText(pathname) {
  return `Not found: ${safePath(pathname)}
There is no file at this path. Start from https://agent-tune.com/llms.txt (ask-to-fetch routes), the MCP server at https://agent-tune.com/mcp (find, list_studies), or https://agent-tune.com/resources/catalog.json.
`;
}

function notFoundJson(pathname) {
  return JSON.stringify({
    error: 'not_found',
    path: safePath(pathname),
    message: 'There is no file at this path.',
    start_here: 'https://agent-tune.com/llms.txt',
    mcp: 'https://agent-tune.com/mcp',
    catalog: 'https://agent-tune.com/resources/catalog.json'
  }) + '\n';
}

function notFoundMarkdown(pathname) {
  const safe = safePath(pathname);
  return `# Not found

> Answer: There is no page at \`${safe}\`. Start from https://agent-tune.com/llms.txt (ask-to-fetch routes) or search with the MCP \`find {intent}\` tool at https://agent-tune.com/mcp.

- Catalog of guides, studies, models, roles, tools, tests and hubs, with summaries: https://agent-tune.com/resources/catalog.json
- One row per study: https://agent-tune.com/research/findings.md
- Hubs: /research.md, /models/index.md, /guides/index.md, /library/index.md, /tools/index.md
`;
}
