export async function onRequest(context: any) {
  const url = new URL(context.request.url);

  // Let actual files through (js/css/images/etc)
  if (url.pathname.includes(".")) {
    return context.next();
  }

  // Try to serve the requested path as-is
  const res = await context.next();
  if (res.status !== 404) return res;

  // SPA fallback
  return context.env.ASSETS.fetch(
    new Request(new URL("/index.html", url), context.request)
  );
}
