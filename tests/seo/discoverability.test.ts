import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { apexToWwwRedirect as edgeRedirect } from "../../web/functions/canonicalHost.js";
import {
  apexToWwwRedirect,
  canonicalLoc,
  changedPublicUrls,
  isPrivatePath,
  robotsTxt,
} from "../../web/scripts/seo-route-policy.mjs";

const root = resolve(__dirname, "../..");

describe("robots and private routes", () => {
  it("allows public pages, blocks account routes, and lists one sitemap", () => {
    const robots = robotsTxt();
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain("Disallow: /admin/");
    expect(robots).toContain("Disallow: /chat/");
    // Login must remain crawlable so Google can observe noindex (not stuck as robots-blocked).
    expect(robots).toContain("Allow: /chat/login/");
    expect(robots.indexOf("Disallow: /chat/")).toBeLessThan(robots.indexOf("Allow: /chat/login/"));
    expect(robots).toContain("Disallow: /wallet/");
    expect(robots).toContain("Disallow: /marketplace/purchases/");
    expect(robots.match(/^Sitemap:/gm)).toHaveLength(1);
    expect(robots).toContain("Sitemap: https://www.giga3ai.com/sitemap.xml");
    expect(robots).not.toContain("sitemap-index.xml");
    expect(robots).not.toContain("Disallow: /blog");
    expect(robots).not.toContain("Disallow: /pricing");
    expect(robots).not.toContain("Disallow: /gigalearn");
  });

  it("does not emit crawlable login?next= variants from ProductSignInPrompt", () => {
    const src = readFileSync(
      resolve(root, "web/components/seo/ProductSignInPrompt.tsx"),
      "utf8"
    );
    expect(src).toContain('href="/chat/login/"');
    expect(src).toContain("rememberPostLoginPath");
    expect(src).not.toMatch(/href=\{?[`'"]\/chat\/login\?next=/);
    expect(src).toContain('rel="nofollow"');
  });

  it("keeps the committed robots.txt aligned with the policy", () => {
    const robots = readFileSync(resolve(root, "web/public/robots.txt"), "utf8");
    expect(robots).toBe(robotsTxt());
  });
});

describe("sitemap URL policy", () => {
  it("rejects private, query, and off-host URLs", () => {
    expect(isPrivatePath("/chat/")).toBe(true);
    expect(isPrivatePath("/wallet/")).toBe(true);
    expect(isPrivatePath("/marketplace/sell/")).toBe(true);
    expect(isPrivatePath("/pricing/")).toBe(false);
    expect(canonicalLoc("https://www.giga3ai.com/pricing")).toBe("https://www.giga3ai.com/pricing/");
    expect(canonicalLoc("https://www.giga3ai.com/chat/")).toBeNull();
    expect(canonicalLoc("https://www.giga3ai.com/pricing/?plan=pro")).toBeNull();
    expect(canonicalLoc("https://example.com/pricing/")).toBeNull();
  });

  it("excludes noindex and retired surfaces from search submissions without blocking public learning", () => {
    for (const route of ["/home/", "/insights/", "/help/", "/offline.html/", "/404/", "/gigalearn/academy/my/", "/gigalearn/academy/course/", "/gigalearn/academy/assess/", "/gigalearn/academy/author/", "/gigalearn/academy/certificates/", "/creator/", "/beta/", "/gigaedit/", "/gigaedits/", "/media/", "/video/plans/", "/ai-studio/", "/gigalearn//academy/", "/%63hat/"]) {
      expect(canonicalLoc(route)).toBeNull();
    }
    for (const route of ["/ai-assistant/", "/business/", "/gigalearn/learn/", "/gigalearn/creators/", "/gigalearn/academy/workspace/", "/gigalearn/academy/courses/", "/gigalearn/academy/verify/", "/gigasocial/earnings/", "/creator-studio/", "/marketplace/", "/legal/privacy/"]) {
      expect(canonicalLoc(route)).toBe("https://www.giga3ai.com" + route);
    }
    expect(changedPublicUrls(new Map(), new Map([["https://www.giga3ai.com/media/", "2026-12-04"], ["https://www.giga3ai.com/gigalearn/learn/", "2026-12-04"]]))).toEqual(["https://www.giga3ai.com/gigalearn/learn/"]);
  });

  it("does not list private routes in the static sitemap", () => {
    const xml = readFileSync(resolve(root, "web/public/sitemap-static.xml"), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    expect(new Set(locs).size).toBe(locs.length);
    for (const loc of locs) {
      expect(loc.startsWith("https://www.giga3ai.com/")).toBe(true);
      expect(loc.endsWith("/")).toBe(true);
      expect(loc).not.toContain("/chat/");
      expect(loc).not.toContain("/wallet/");
      expect(loc).not.toContain("/admin/");
      expect(loc).not.toContain("/api/");
      expect(canonicalLoc(loc)).toBe(loc);
    }
  });
});

describe("IndexNow diff", () => {
  it("submits only changed public URLs", () => {
    const before = new Map([
      ["https://www.giga3ai.com/pricing/", "2026-09-01"],
      ["https://www.giga3ai.com/blog/post/", "2026-09-01"],
      ["https://www.giga3ai.com/wallet/", "2026-09-01"],
    ]);
    const after = new Map([
      ["https://www.giga3ai.com/pricing/", "2026-09-01"],
      ["https://www.giga3ai.com/about/", "2026-09-18"],
      ["https://www.giga3ai.com/chat/", "2026-09-18"],
    ]);
    expect(changedPublicUrls(before, after).sort()).toEqual([
      "https://www.giga3ai.com/about/",
      "https://www.giga3ai.com/blog/post/",
    ]);
  });
});

describe("canonical host redirect", () => {
  it("normalizes duplicate separators in one hop without losing queries or changing assets", () => {
    const cases = [
      ["https://www.giga3ai.com///", "https://www.giga3ai.com/"],
      ["http://giga3ai.com//blog///deepai-guide?ref=one", "https://www.giga3ai.com/blog/deepai-guide/?ref=one"],
      ["https://www.giga3ai.com//sitemap.xml", "https://www.giga3ai.com/sitemap.xml"],
      ["http://www.giga3ai.com/pricing/", "https://www.giga3ai.com/pricing/"],
      ["https://example.com//blog/", null],
    ];
    for (const [input, expected] of cases) {
      expect(apexToWwwRedirect(input)).toBe(expected);
      expect(edgeRedirect(input)).toBe(expected);
      if (expected) expect(edgeRedirect(expected)).toBeNull();
    }
  });

  it("redirects both historical social aliases directly to the public hub", () => {
    const redirects = readFileSync(resolve(root, "web/public/_redirects"), "utf8");
    expect(redirects).toMatch(/^\/social\s+\/gigasocial\/\s+301$/m);
    expect(redirects).toMatch(/^\/social\/\s+\/gigasocial\/\s+301$/m);
  });

  it("sends the apex host to www over https and leaves www alone", () => {
    expect(apexToWwwRedirect("https://giga3ai.com/pricing/")).toBe(
      "https://www.giga3ai.com/pricing/"
    );
    expect(apexToWwwRedirect("https://giga3ai.com/ghana-ai")).toBe(
      "https://www.giga3ai.com/ghana-ai/"
    );
    expect(apexToWwwRedirect("https://giga3ai.com/offline.html")).toBe(
      "https://www.giga3ai.com/offline.html"
    );
    expect(apexToWwwRedirect("http://giga3ai.com/blog/post/?x=1")).toBe(
      "https://www.giga3ai.com/blog/post/?x=1"
    );
    expect(apexToWwwRedirect("https://www.giga3ai.com/pricing/")).toBeNull();
  });

  it("is applied by the Pages middleware before other handling", () => {
    const src = readFileSync(resolve(root, "web/functions/_middleware.js"), "utf8");
    expect(src).toContain("apexToWwwRedirect");
    expect(src.indexOf("apexToWwwRedirect")).toBeLessThan(src.indexOf("isGigaSocialPostPath"));
  });

  it("serves offline.html from bundled HTML (avoids ASSETS pretty-URL to /offline)", () => {
    const middleware = readFileSync(resolve(root, "web/functions/_middleware.js"), "utf8");
    expect(middleware).toContain("isOfflineHtmlPath");
    expect(middleware).toContain("OFFLINE_PAGE_HTML");
    expect(middleware).toContain("serveOfflineHtml");
    expect(middleware).not.toContain("ASSETS.fetch(assetRequest)");
  });

  it("returns HTTP 404 for soft-404 pretty-URL paths", () => {
    const middleware = readFileSync(resolve(root, "web/functions/_middleware.js"), "utf8");
    expect(middleware).toContain("isSoft404Path");
    expect(middleware).toContain("serveSoft404");
    expect(middleware).toContain('status: 404');
  });

  it("keeps the PWA offline shell HTML in sync with the middleware bundle", () => {
    const pub = readFileSync(resolve(root, "web/public/offline.html"), "utf8");
    const bundled = readFileSync(resolve(root, "web/functions/offlinePageHtml.js"), "utf8");
    expect(bundled).toContain("OFFLINE_PAGE_HTML");
    // JSON.stringify of the public file must appear in the module export.
    expect(bundled).toContain("export const OFFLINE_PAGE_HTML = " + JSON.stringify(pub) + ";");
    expect(bundled.length).toBeGreaterThan(pub.length);
  });
});

describe("noindex app shells avoid homepage canonical leak", () => {
  it("sets self canonical on dashboard and account shells", () => {
    const checks: [string, string][] = [
      ["web/app/(marketing)/home/layout.tsx", 'canonical: "/home/"'],
      ["web/app/(marketing)/insights/layout.tsx", 'canonical: "/insights/"'],
      ["web/app/(marketing)/profile/page.tsx", 'canonical: "/profile/"'],
      ["web/app/(marketing)/settings/page.tsx", 'canonical: "/settings/"'],
      ["web/app/(marketing)/wallet/page.tsx", 'canonical: "/wallet/"'],
      ["web/app/(marketing)/workspace/page.tsx", 'canonical: "/workspace/"'],
      ["web/app/(marketing)/credits/page.tsx", 'canonical: "/credits/"'],
      ["web/app/(marketing)/subscribe/page.tsx", 'canonical: "/subscribe/"'],
      ["web/app/(marketing)/admin/page.tsx", 'canonical: "/admin/"'],
      ["web/app/(marketing)/marketplace/sell/page.tsx", 'canonical: "/marketplace/sell/"'],
      [
        "web/app/(marketing)/marketplace/purchases/page.tsx",
        'canonical: "/marketplace/purchases/"',
      ],
      ["web/app/(app)/chat/login/page.tsx", 'canonical: "/chat/login/"'],
    ];
    for (const [file, needle] of checks) {
      expect(readFileSync(resolve(root, file), "utf8")).toContain(needle);
    }
  });

  it("links the indexable press page from the footer product map", () => {
    const links = readFileSync(resolve(root, "web/lib/seo/productLinks.ts"), "utf8");
    expect(links).toContain('href: "/press/"');
  });
});

describe("404 and homepage structured data", () => {
  it("marks the not-found page noindex with a non-homepage canonical", () => {
    const src = readFileSync(resolve(root, "web/app/not-found.tsx"), "utf8");
    expect(src).toContain("index: false");
    expect(src).toContain('canonical: "/404/"');
    expect(src).not.toContain('canonical: "/404.html"');
    expect(src).not.toContain('canonical: "/"');
  });

  it("emits WebSite, Organization, and WebApplication markup on the homepage", () => {
    const home = readFileSync(resolve(root, "web/app/(marketing)/page.tsx"), "utf8");
    expect(home).toContain("SiteStructuredData");
    expect(home).toContain("offers={HOME_OFFERS}");
    const schema = readFileSync(
      resolve(root, "web/components/seo/SiteStructuredData.tsx"),
      "utf8"
    );
    expect(schema).toContain('"@type": "WebSite"');
    expect(schema).toContain("buildOrganizationSchemaNode");
    expect(schema).toContain('"@type": "WebApplication"');
    const jsonLd = readFileSync(resolve(root, "web/components/seo/JsonLd.tsx"), "utf8");
    expect(jsonLd).not.toContain("aggregateRating");
    expect(jsonLd).not.toContain("reviewCount");
  });

  it("marks blog posts as Article and BlogPosting with breadcrumbs", () => {
    const src = readFileSync(resolve(root, "web/components/blog/BlogArticleJsonLd.tsx"), "utf8");
    expect(src).toContain('"Article"');
    expect(src).toContain('"BlogPosting"');
    expect(src).toContain("BreadcrumbList");
  });
});
