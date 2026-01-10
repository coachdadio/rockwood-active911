export async function onRequest(context: any) {
  const url = new URL(context.request.url);

  // Let real files (js/css/png/etc) pass through
  if (url.pathname.includes(".")) {
    return context.next();
  }

  // Try to serve a static file first
  const res = await context.next();
  if (res.status !== 404) return res;

  // SPA fallback: serve index.html
  return context.env.ASSETS.fetch(
    new Request(new URL("/index.html", url), context.request)
  );
}
