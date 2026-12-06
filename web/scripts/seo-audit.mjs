#!/usr/bin/env node
/**
 * Static SEO audit over the exported site (web/out).
 *
 * Checks every HTML page for: <title>, meta description, canonical, robots,
 * a single <h1>, Open Graph basics, valid JSON-LD, and <html lang>. Flags
 * duplicate titles / descriptions / canonicals across indexable pages and
 * cross-checks sitemap.xml against the pages that actually exist.
 *
 * Usage: node scripts/seo-audit.mjs [--out out] [--json report.json]
 * Exit code 1 when any error-level issue is found (warnings do not fail).
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import { CANONICAL_ORIGIN as SITE, canonicalLoc, robotsTxt } from "./seo-route-policy.mjs";

const args = process.argv.slice(2);
const outDir = resolve(args.includes("--out") ? args[args.indexOf("--out") + 1] : "out");
const jsonPath = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "_next") continue;
      walk(full, acc);
    } else if (entry === "index.html" || (entry.endsWith(".html") && !entry.startsWith("_"))) {
      acc.push(full);
    }
  }
  return acc;
}

function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, "i"));
  return m ? decode(m[1]) : null;
}

function metaContent(html, key, value) {
  const re = new RegExp(`<meta[^>]*\\s${key}=["']${value}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag ? attr(tag, "content") : null;
}

function routeOf(file) {
  const rel = relative(outDir, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"/index.html".length)}/`;
  return `/${rel.replace(/\.html$/, "")}`;
}

const pages = walk(outDir).map((file) => {
  const html = readFileSync(file, "utf8");
  const route = routeOf(file);
  const title = decode(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? "").trim();
  const description = metaContent(html, "name", "description");
  const canonical = (() => {
    const tag = html.match(/<link[^>]*rel=["']canonical["'][^>]*>/i)?.[0];
    return tag ? attr(tag, "href") : null;
  })();
  const robots = metaContent(html, "name", "robots") ?? "";
  const noindex = /\bnoindex\b/i.test(robots) || /\bnoindex\b/i.test(metaContent(html, "name", "googlebot") ?? "");
  const h1s = [...html.matchAll(/<h1[\s>]/gi)].length;
  const ogTitle = metaContent(html, "property", "og:title");
  const ogDescription = metaContent(html, "property", "og:description");
  const ogImage = metaContent(html, "property", "og:image");
  const lang = attr(html.match(/<html[^>]*>/i)?.[0] ?? "", "lang");
  const jsonLd = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => {
      try {
        const parsed = JSON.parse(m[1]);
        return { ok: true, type: parsed["@type"] ?? null };
      } catch (e) {
        return { ok: false, error: e.message };
      }
    }
  );
  return {
    route,
    title,
    description,
    canonical,
    robots,
    noindex,
    h1s,
    ogTitle,
    ogDescription,
    ogImage,
    lang,
    jsonLd,
  };
});

const errors = [];
const warnings = [];
const err = (route, msg) => errors.push({ route, msg });
const warn = (route, msg) => warnings.push({ route, msg });

const indexable = pages.filter((p) => !p.noindex && p.route !== "/404/" && p.route !== "/404");

/** Exact marketing routes that must stay indexable — no prefix matching ("/" matches everything). */
const IMPORTANT_PUBLIC_ROUTES = new Set([
  "/",
  "/ai-for-ghana/",
  "/ghana-ai/",
  "/ai-tools-for-students-ghana/",
  "/ai-for-teachers-ghana/",
  "/ai-for-schools-ghana/",
  "/ai-for-bece-wassce-ghana/",
  "/gigalearn/",
  "/gigalearn/exam/",
  "/gigalearn/exam/bece/",
  "/gigalearn/exam/wassce/",
  "/gigalearn/exam/promotion/",
  "/gigalearn/exam/practice/",
  "/gigasocial/",
  "/blog/deepai-guide/",
  "/blog/category/gigasocial-awards/",
  "/features/",
  "/pricing/",
  "/about/",
  "/press/",
  "/blog/",
]);

for (const p of pages) {
  const isNotFound = p.route === "/404" || p.route === "/404/";
  if (!p.lang) err(p.route, "missing <html lang>");
  if (!p.title) err(p.route, "missing <title>");
  for (const block of p.jsonLd) {
    if (!block.ok) err(p.route, `invalid JSON-LD: ${block.error}`);
  }
  if (IMPORTANT_PUBLIC_ROUTES.has(p.route) && p.noindex && !isNotFound) {
    err(p.route, "important public page is noindex");
  }
  if (p.noindex || isNotFound) continue;

  if (!p.description) err(p.route, "missing meta description");
  else if (p.description.length < 50) warn(p.route, `short meta description (${p.description.length} chars)`);
  else if (p.description.length > 165) warn(p.route, `long meta description (${p.description.length} chars)`);
  if (p.title.length > 70) warn(p.route, `long <title> (${p.title.length} chars)`);
  if (!p.canonical) err(p.route, "missing canonical");
  else {
    const expected = `${SITE}${p.route}`;
    if (p.canonical !== expected) {
      err(p.route, `canonical ${p.canonical} does not match route (${expected})`);
    }
  }
  if (p.h1s === 0) err(p.route, "no <h1>");
  else if (p.h1s > 1) err(p.route, `${p.h1s} <h1> elements`);
  if (!p.ogTitle || !p.ogDescription) warn(p.route, "missing og:title/og:description");
  if (!p.ogImage) warn(p.route, "missing og:image");
  const isUserGeneratedSocial = /^\/gigasocial\/(post|profile)\//.test(p.route);
  if (!isUserGeneratedSocial && /Giga3AI/i.test(p.title)) {
    err(p.route, "title uses non-standard branding (Giga3AI — use Giga3 AI)");
  }
  if (!isUserGeneratedSocial && p.description && /Giga3AI/i.test(p.description)) {
    err(p.route, "meta description uses non-standard branding (Giga3AI — use Giga3 AI)");
  }
  if (p.canonical && !p.canonical.endsWith("/")) {
    err(p.route, `canonical missing trailing slash: ${p.canonical}`);
  }
}

function dupes(list, key, label) {
  const seen = new Map();
  for (const p of list) {
    const v = p[key];
    if (!v) continue;
    seen.set(v, [...(seen.get(v) ?? []), p.route]);
  }
  for (const [v, routes] of seen) {
    if (routes.length > 1) err(routes.join(" , "), `duplicate ${label}: "${v.slice(0, 80)}"`);
  }
}
dupes(indexable, "title", "<title>");
dupes(indexable, "description", "meta description");
dupes(indexable, "canonical", "canonical");

for (const p of indexable) {
  if (p.jsonLd.length === 0) warn(p.route, "no JSON-LD blocks found");
}

// Sitemap consistency — supports sitemap index + child urlsets.
function collectSitemapLocs(outDir) {
  const allLocs = [];
  const sitemapPath = join(outDir, "sitemap.xml");
  if (!existsSync(sitemapPath)) return allLocs;

  const rootXml = readFileSync(sitemapPath, "utf8");
  const isIndex = rootXml.includes("<sitemapindex");

  if (isIndex) {
    const childFiles = [...rootXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    for (const childUrl of childFiles) {
      const childName = childUrl.startsWith(`${SITE}/`) ? childUrl.slice(SITE.length + 1) : "";
      if (!/^sitemap-[a-z0-9-]+\.xml$/.test(childName)) {
        err("/sitemap.xml", `invalid child sitemap URL: ${childUrl}`);
        continue;
      }
      // This exact child is generated by Pages middleware from published Convex rows.
      // Its response and failure behavior are covered by editorialSitemap tests.
      if (childName === "sitemap-editorial.xml") continue;
      const childPath = join(outDir, childName);
      if (!existsSync(childPath)) {
        err("/sitemap.xml", `missing child sitemap: ${childName}`);
        continue;
      }
      const childXml = readFileSync(childPath, "utf8");
      allLocs.push(...[...childXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
    }
  } else {
    allLocs.push(...[...rootXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
  }

  return allLocs;
}

let sitemapLocs = [];
try {
  sitemapLocs = collectSitemapLocs(outDir);
  if (!sitemapLocs.length) err("/sitemap.xml", "sitemap.xml missing or empty");
} catch {
  err("/sitemap.xml", "sitemap.xml missing from build output");
}
const routeSet = new Set(pages.map((p) => p.route));
const indexableSet = new Set(indexable.map((p) => p.route));
const robotsPath = join(outDir, "robots.txt");
if (!existsSync(robotsPath) || readFileSync(robotsPath, "utf8") !== robotsTxt()) {
  err("/robots.txt", "exported robots.txt is missing or differs from the public crawl policy");
}

const seenLocs = new Set();
for (const loc of sitemapLocs) {
  if (seenLocs.has(loc)) err("/sitemap.xml", `duplicate sitemap URL: ${loc}`);
  seenLocs.add(loc);
  if (canonicalLoc(loc) !== loc) {
    err("/sitemap.xml", `sitemap URL is private or noncanonical: ${loc}`);
    continue;
  }
  const route = loc.slice(SITE.length) || "/";
  if (!routeSet.has(route)) err("/sitemap.xml", `sitemap lists ${route} but no page was built`);
  else if (!indexableSet.has(route)) err("/sitemap.xml", `sitemap lists noindex page ${route}`);
}
const sitemapRoutes = new Set(sitemapLocs.map((l) => l.slice(SITE.length) || "/"));
for (const p of indexable) {
  if (!sitemapRoutes.has(p.route)) warn(p.route, "indexable page not listed in sitemap (index or child sitemaps)");
}

// Public curriculum examples must be in HTML, not only in the hydration payload.
try {
  const resourcesPath = join(outDir, "gigalearn", "resources", "index.html");
  if (existsSync(resourcesPath)) {
    const html = readFileSync(resourcesPath, "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    for (const expected of [
      'data-testid="public-learning-aids"',
      "Trace a complete electric circuit",
      "Build an argument paragraph",
      "Ratio at the market",
      "Show answer",
      'href="/study-guides/"',
      'href="#interactive-learning-library"',
    ]) {
      if (!html.includes(expected)) err("/gigalearn/resources/", `missing static learning material: ${expected}`);
    }
  }
} catch {
  err("/gigalearn/resources/", "could not inspect static learning materials");
}

// Blog index must expose crawlable article links (not a client-only loading shell).
try {
  const blogIndexPath = join(outDir, "blog", "index.html");
  if (existsSync(blogIndexPath)) {
    const blogHtml = readFileSync(blogIndexPath, "utf8");
    if (/Loading…|Loading\.\.\./.test(blogHtml)) {
      err("/blog/", "blog index HTML contains a loading shell instead of article links");
    }
    const articleLinks = [...blogHtml.matchAll(/href="(\/blog\/[^"?#]+\/)"/g)]
      .map((m) => m[1])
      .filter((href) => !href.startsWith("/blog/category/"));
    if (articleLinks.length < 5) {
      err(
        "/blog/",
        `blog index has ${articleLinks.length} article <a href> links in static HTML (expected ≥5)`
      );
    }
  }
} catch {
  err("/blog/", "blog index.html missing from build output");
}

// Every exported public post needs an ordinary link from the public hub.
try {
  const socialHtml = readFileSync(join(outDir, "gigasocial", "index.html"), "utf8");
  const linkedPosts = new Set([...socialHtml.matchAll(/href="(\/gigasocial\/post\/[^"?#]+\/)"/g)].map((m) => m[1]));
  for (const route of sitemapRoutes) {
    if (route.startsWith("/gigasocial/post/") && !linkedPosts.has(route)) {
      err("/gigasocial/", `public post has no crawlable hub link: ${route}`);
    }
  }
} catch {
  err("/gigasocial/", "public hub HTML missing from build output");
}

try {
  const notFoundPath = join(outDir, "404.html");
  if (!existsSync(notFoundPath)) err("/404.html", "static export is missing 404.html");
  else {
    const notFound = readFileSync(notFoundPath, "utf8");
    if (!/noindex/i.test(notFound)) err("/404.html", "404 page is indexable");
    if (/rel=["']canonical["'][^>]*href=["']https:\/\/www\.giga3ai\.com\/["']/i.test(notFound)) {
      err("/404.html", "404 canonical points at the homepage");
    }
  }
} catch {
  err("/404.html", "404.html missing from build output");
}

// robots.txt sanity.
try {
  const robots = readFileSync(join(outDir, "robots.txt"), "utf8");
  const sitemapLines = robots.match(/^Sitemap:\s*\S+/gim) ?? [];
  if (sitemapLines.length !== 1 || sitemapLines[0] !== "Sitemap: https://www.giga3ai.com/sitemap.xml") {
    err("/robots.txt", "robots.txt must reference only https://www.giga3ai.com/sitemap.xml");
  }
  if (/sitemap-index\.xml/i.test(robots)) {
    err("/robots.txt", "robots.txt still references sitemap-index.xml");
  }
  const disallows = [...robots.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]);
  for (const route of sitemapRoutes) {
    if (disallows.some((d) => route.startsWith(d))) {
      err("/robots.txt", `sitemap route ${route} is blocked by Disallow`);
    }
  }
} catch {
  err("/robots.txt", "robots.txt missing from build output");
}

const report = {
  pages: pages.length,
  indexable: indexable.length,
  noindex: pages.filter((p) => p.noindex).length,
  sitemapEntries: sitemapLocs.length,
  errors,
  warnings,
};
if (jsonPath) writeFileSync(jsonPath, JSON.stringify({ ...report, detail: pages }, null, 2));

console.log(
  `SEO audit: ${report.pages} pages (${report.indexable} indexable, ${report.noindex} noindex), ${report.sitemapEntries} sitemap entries`
);
for (const w of warnings) console.log(`  warn  ${w.route} — ${w.msg}`);
for (const e of errors) console.log(`  ERROR ${e.route} — ${e.msg}`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
