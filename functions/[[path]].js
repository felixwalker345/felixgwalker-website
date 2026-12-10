// An old CV PDF was once published at these addresses. They now answer "410 Gone", which tells
// search engines the file has been removed for good. The CV is available on request only.
// public/_routes.json limits this function to these paths, so the rest of the site stays fully static.
const GONE = new Set(['/FelixWalker_CV_28-05-2026.pdf']);

const page = `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Removed</title><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5">
<h1>This file has been removed</h1><p>My CV is available on request. <a href="https://felixgwalker.com/cv">Request it here</a>.</p></body></html>`;

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (GONE.has(decodeURIComponent(pathname))) {
    return new Response(page, {
      status: 410,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'x-robots-tag': 'noindex, noarchive',
        'cache-control': 'no-store',
      },
    });
  }
  return context.next();
}
