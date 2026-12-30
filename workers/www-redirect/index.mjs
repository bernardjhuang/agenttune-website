export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.origin !== 'http://www.agent-tune.com') {
      return new Response(null, { status: 404 });
    }
    // Keep the destination fixed even when the path starts with two slashes.
    const target = 'https://agent-tune.com' + url.pathname + url.search;
    return Response.redirect(target, ['GET', 'HEAD'].includes(request.method) ? 301 : 308);
  },
};
