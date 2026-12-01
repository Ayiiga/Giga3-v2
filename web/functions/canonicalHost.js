/** Canonical host, HTTPS and path separators in one hop. */

export const CANONICAL_HOST = "www.giga3ai.com";
export const APEX_HOST = "giga3ai.com";

/** Match the static export trailingSlash convention on apex → www hops. */
function normalizeTrailingSlash(pathname) {
  if (pathname === "/") return "/";
  if (/\.[a-z0-9]+$/i.test(pathname)) return pathname;
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function apexToWwwRedirect(requestUrl) {
  const url = new URL(requestUrl);
  if (url.hostname !== APEX_HOST && url.hostname !== CANONICAL_HOST) return null;
  // Repeated separators create extra crawlable copies, including // and ///.
  const cleanPath = url.pathname.replace(/\/{2,}/g, "/");
  if (url.hostname === CANONICAL_HOST && url.protocol === "https:" && cleanPath === url.pathname) return null;
  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  url.pathname = normalizeTrailingSlash(cleanPath);
  return url.toString();
}
