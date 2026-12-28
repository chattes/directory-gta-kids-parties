// TEMPORARY: site taken offline on 2026-12-28 at the owner's request.
// To bring the site back: `git revert` the commit that added this file (or delete this file) and push to main.
export const config = { matcher: '/:path*' };

export function middleware() {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Temporarily offline</title></head><body style="font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0"><main style="text-align:center"><h1>Temporarily offline</h1><p>This site is currently unavailable.</p></main></body></html>',
    { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '86400', 'x-robots-tag': 'noindex' } }
  );
}
