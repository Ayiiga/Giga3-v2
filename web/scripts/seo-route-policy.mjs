/**
 * Public vs private URL policy for robots.txt, sitemaps, and IndexNow.
 * Robots rules are crawl hints. They are not authentication.
 */

export const CANONICAL_ORIGIN = "https://www.giga3ai.com";
export const CANONICAL_HOST = "www.giga3ai.com";
export const APEX_HOST = "giga3ai.com";

/** Authenticated or account surfaces. Not a security boundary. */
export const PRIVATE_PREFIXES = [
  "/api/",
  "/admin/",
  "/chat/",
  "/wallet/",
  "/credits/",
  "/payment/",
  "/workspace/",
  "/settings/",
  "/profile/",
  "/subscribe/",
  "/marketplace/sell/",
  "/marketplace/purchases/",
];

/** Public pages that must not compete in search. */
export const PUBLIC_NOT_INDEXABLE_PREFIXES = [
  "/help/", "/offline/", "/offline.html/", "/404/", "/404.html/",
  "/home/", "/insights/", "/creator/", "/beta/",
  "/gigalearn/academy/my/", "/gigalearn/academy/assess/",
  "/gigalearn/academy/author/", "/gigalearn/academy/certificates/",
  "/gigalearn/academy/course/",
  "/gigaedit/", "/gigaedits/", "/media/", "/video/", "/ai-studio/",
];

const SITEMAP_URL_LIMIT = 50000;

export function normalizePath(pathname) {
  if (!pathname || pathname.includes("?") || pathname.includes("#")) return null;
  if (!pathname.startsWith("/")) return null;
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function isPrivatePath(pathname) {
  const path = normalizePath(pathname);
  if (!path) return true;
  return PRIVATE_PREFIXES.some((prefix) => path === prefix || path.startsWith(prefix));
}

export function canonicalLoc(value) {
  let url;
  try {
    url = value.startsWith("http") ? new URL(value) : new URL(value, CANONICAL_ORIGIN);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port) return null;
  if (url.hostname !== CANONICAL_HOST && url.hostname !== APEX_HOST) return null;
  if (url.search || url.hash) return null;
  const path = normalizePath(url.pathname);
  if (!path || isPrivatePath(path) || /%|\/{2,}/.test(path)) return null;
  if (PUBLIC_NOT_INDEXABLE_PREFIXES.some((prefix) => path.startsWith(prefix))) return null;
  return `${CANONICAL_ORIGIN}${path === "/" ? "/" : path}`;
}

export function robotsTxt() {
  // Keep /chat/ private, but allow /chat/login/ so Google can see the page's
  // noindex meta (robots.txt blocks prevent Google from observing noindex).
  const lines = ["User-agent: OAI-SearchBot", "User-agent: *", "Allow: /"];
  for (const prefix of PRIVATE_PREFIXES) {
    lines.push(`Disallow: ${prefix}`);
    if (prefix === "/chat/") {
      lines.push("Allow: /chat/login/");
    }
  }
  lines.push(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`);
  return `${lines.join("\n")}\n`;
}

export function sitemapUrlLimit() {
  return SITEMAP_URL_LIMIT;
}

/**
 * URLs whose loc or lastmod changed. Unchanged URLs are omitted.
 * Private URLs are never returned.
 */
export function changedPublicUrls(before, after) {
  const previous = new Map(before);
  const next = new Map(after);
  const changed = [];
  for (const [loc, lastmod] of next) {
    const canonical = canonicalLoc(loc);
    if (!canonical) continue;
    if (previous.get(loc) !== lastmod && previous.get(canonical) !== lastmod) {
      changed.push(canonical);
    }
  }
  for (const loc of previous.keys()) {
    const canonical = canonicalLoc(loc);
    if (!canonical) continue;
    if (!next.has(loc) && !next.has(canonical)) changed.push(canonical);
  }
  return [...new Set(changed)];
}

/** Match the static export trailingSlash convention on apex → www hops. */
function normalizeTrailingSlash(pathname) {
  if (pathname === "/") return "/";
  if (/\.[a-z0-9]+$/i.test(pathname)) return pathname;
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

/** Redirect apex host to the canonical www origin. Returns null when already canonical. */
export function apexToWwwRedirect(requestUrl) {
  const url = new URL(requestUrl);
  if (url.hostname !== APEX_HOST && url.hostname !== CANONICAL_HOST) return null;
  const cleanPath = url.pathname.replace(/\/{2,}/g, "/");
  if (url.hostname === CANONICAL_HOST && url.protocol === "https:" && cleanPath === url.pathname) return null;
  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  url.pathname = normalizeTrailingSlash(cleanPath);
  return url.toString();
}
