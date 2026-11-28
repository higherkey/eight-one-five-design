/*
 * Kipu lives at kipu-games.eight1fivedesign.com, a custom domain on the
 * Cloudflare Pages project that builds higherkey/kipu. Kipu routes and loads
 * its files from the site root, so it can't be served under /kipu/ without a
 * base-path rework. Send /kipu links to the same page on the Kipu domain.
 */
const KIPU_ORIGIN = "https://kipu-games.eight1fivedesign.com";

export function onRequest({ request, params }) {
  const url = new URL(request.url);
  const segments = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  const rest = segments.map(encodeURIComponent).join("/");
  return Response.redirect(KIPU_ORIGIN + "/" + rest + url.search, 302);
}
