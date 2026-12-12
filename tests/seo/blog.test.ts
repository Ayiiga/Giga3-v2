import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { BLOG_CATEGORIES, categorySlugForName } from "../../web/lib/blog/categories";
import { BLOG_POST_REGISTRY } from "../../web/lib/blog/postRegistry";
import {
  getBlogSitemapEntriesFromRegistry,
  getRegistryBlogPosts,
  getRegistryBlogPostBySlug,
  getRelatedRegistryBlogPosts,
} from "../../web/lib/blog/postListing";
import { blogArticleMetadata, blogIndexMetadata } from "../../web/lib/blog/metadata";
import { blogJsonLdAuthor } from "../../web/components/blog/BlogArticleJsonLd";

const WEB_ROOT = resolve(__dirname, "../../web");

describe("blog slug aliases for Search Console / title-inferred URLs", () => {
  it("301s the title-shaped coding-vs-ai URL to the published canonical slug", () => {
    const redirects = readFileSync(resolve(WEB_ROOT, "public/_redirects"), "utf8");
    expect(redirects).toContain(
      "/blog/coding-vs-ai-which-skill-should-beginners-learn-first/ /blog/coding-vs-ai-which-skill-beginners-learn-first/  301"
    );
    expect(redirects).toContain(
      "/blog/coding-vs-ai-which-skill-should-beginners-learn-first  /blog/coding-vs-ai-which-skill-beginners-learn-first/  301"
    );
    expect(redirects).toContain(
      "/blog/google-gemini-ai-login-guide  /blog/gemini-ai-login-guide/  301"
    );
    expect(redirects).toContain(
      "/blog/google-gemini-ai-login-guide/ /blog/gemini-ai-login-guide/  301"
    );
    expect(
      BLOG_POST_REGISTRY.some((p) => p.slug === "gemini-ai-login-guide")
    ).toBe(true);
    // Canonical published slug remains without the extra "should" segment.
    expect(
      BLOG_POST_REGISTRY.some((p) => p.slug === "coding-vs-ai-which-skill-beginners-learn-first")
    ).toBe(true);
    expect(
      BLOG_POST_REGISTRY.some((p) => p.slug === "coding-vs-ai-which-skill-should-beginners-learn-first")
    ).toBe(false);
  });
});

describe("blog post registry", () => {
  it("has the published articles with valid categories", () => {
    expect(BLOG_POST_REGISTRY).toHaveLength(44);
    const slugs = BLOG_POST_REGISTRY.map((p) => p.slug);
    expect(slugs).toContain("how-to-report-cyber-incident-ghana");
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain("waec-bece-examiner-reports-20-minute-revision-lesson");
    expect(slugs).toContain("affiliate-marketing-ghana-trust-first-guide");
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain("waec-bece-examiner-reports-20-minute-revision-lesson");
    expect(slugs).toContain("affiliate-marketing-ghana-trust-first-guide");
    expect(slugs).toContain("track-first-affiliate-campaign-seven-days");
    expect(slugs).toContain("gigalearn-academy-beginner-ai-practical-project");
    expect(slugs).toContain("best-ai-tools-in-ghana-2026");
    expect(slugs).toContain("ai-for-bece-wassce-preparation-ghana");
    expect(slugs).toContain("top-ai-apps-in-ghana-2026");
    expect(slugs).toContain("wassce-2026-results-ghana");
    expect(slugs).toContain("ghana-wage-system-ghc-60000-vs-ghc-21-77");
    expect(slugs).toContain("one-million-coders-ghana-tech-future");
    expect(slugs).toContain("ai-tools-for-ghanaian-students-2026");
    expect(slugs).toContain("ai-for-ghanaian-teachers");
    expect(slugs).toContain("wassce-ai-study-guide");
    expect(slugs).toContain("ai-money-making-opportunities-ghana");
    expect(slugs).toContain("facebook-tiktok-whatsapp-fact-checking");
    expect(slugs).toContain("african-youth-ai-future-jobs");
    expect(slugs).toContain("ghana-ai-future-opportunities-challenges");
    expect(slugs).toContain("chatgpt-vs-gemini-vs-claude-ghana-2026");
    expect(slugs).toContain("make-money-with-ai-ghana-2026");
    expect(slugs).toContain("africa-ai-that-solves-real-problems");
    expect(slugs).toContain("how-to-start-learning-coding-in-ghana");
    expect(slugs).toContain("one-million-coders-ghana-courses-skills-careers");
    expect(slugs).toContain("ai-skills-every-ghanaian-student-should-learn-2026");
    expect(slugs).toContain("coding-vs-ai-which-skill-beginners-learn-first");
    expect(slugs).toContain("how-to-build-first-software-project-beginner-ghana");
    expect(slugs).toContain("deepai-guide");
    expect(slugs).toContain("chatgpt-zero-zerogpt-explained");
    expect(slugs).toContain("photoroom-ai-tutorial");
    expect(slugs).toContain("claude-ai-login-guide");
    expect(slugs).toContain("gemini-ai-login-guide");
    expect(slugs).toContain("dollar-to-cedi-usd-ghs-conversion-guide");
    expect(slugs).toContain("how-to-make-money-as-a-content-creator-in-ghana");
    expect(slugs).toContain("how-to-write-delivery-quote-physical-goods-ghana");
    expect(slugs).toContain("gigasocial-awards-five-original-posts-creator-checklist");
    expect(slugs).toContain("gigasocial-awards-nomination-voting-guide");
    expect(slugs).toContain("gigalearn-academy-courses-guide");
    expect(slugs).toContain("gigalearn-foundation-practicals");
    expect(slugs).toContain("gigalearn-primary-science-experiments");
    expect(slugs).toContain("bece-wassce-25-minute-practice-routine");
    expect(slugs).toContain("ghana-national-ai-strategy-opportunities-students-businesses");
    expect(slugs).toContain("ai-in-ghanaian-schools-guide-teachers-students");
    expect(slugs).toContain("mobile-money-fraud-ghana-protect-momo-account");
    expect(slugs).toContain("ghana-small-business-digital-visibility-online-customers");
    for (const post of BLOG_POST_REGISTRY) {
      expect(categorySlugForName(post.category)).toBeTruthy();
      expect(post.featuredImageAlt.length).toBeGreaterThan(10);
    }
  });

  it("exposes posts with hrefs and reading time", () => {
    const posts = getRegistryBlogPosts();
    expect(posts).toHaveLength(44);
    for (const post of posts) {
      expect(post.href).toBe(`/blog/${post.slug}/`);
      expect(post.readingTime).toMatch(/min read/);
    }
  });

  it("returns related posts by category and tags", () => {
    const current = getRegistryBlogPostBySlug("best-ai-tools-in-ghana-2026")!;
    const related = getRelatedRegistryBlogPosts(current, 2);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((p) => p.slug !== current.slug)).toBe(true);
  });
});

describe("blog metadata", () => {
  it("sets article openGraph type and canonical for posts", () => {
    const post = getRegistryBlogPosts()[0];
    const meta = blogArticleMetadata(post);
    expect(meta.alternates?.canonical).toBe(`/blog/${post.slug}/`);
    expect(meta.openGraph?.type).toBe("article");
    expect(meta.openGraph?.publishedTime).toContain(post.publishedAt);
  });

  it("sets unique blog index metadata", () => {
    const meta = blogIndexMetadata();
    expect(meta.title).toEqual({
      absolute: "Giga3 AI Blog — AI, Education & Technology in Ghana",
    });
    expect(meta.alternates?.canonical).toBe("/blog/");
  });
});

describe("blog JSON-LD author type", () => {
  it("defaults editorial-team authors to Organization", () => {
    const editorial = getRegistryBlogPostBySlug("best-ai-tools-in-ghana-2026")!;
    expect(editorial.author).toBe("Giga3 AI Editorial Team");
    expect(editorial.authorType).toBeUndefined();
    expect(blogJsonLdAuthor(editorial)).toEqual({
      "@type": "Organization",
      name: "Giga3 AI Editorial Team",
    });
  });

  it("uses Person when authorType is opted in", () => {
    const founder = getRegistryBlogPostBySlug("africa-ai-that-solves-real-problems")!;
    expect(founder.author).toBe("Ayiiga Benard Issaka");
    expect(founder.authorType).toBe("Person");
    expect(blogJsonLdAuthor(founder)).toEqual({
      "@type": "Person",
      name: "Ayiiga Benard Issaka",
    });
  });
});

describe("shared blog promotion", () => {
  it("promotes Giga3 AI Chat and GigaSocial Awards on every article layout", () => {
    const layout = readFileSync(resolve(WEB_ROOT, "components/blog/BlogHeader.tsx"), "utf8");
    expect(layout).toContain('aria-label="Explore Giga3 AI"');
    expect(layout).toContain('href="/chat/login/"');
    expect(layout).toContain("Try Giga3 AI Chat");
    expect(layout).toContain('href="/gigasocial/awards/"');
    expect(layout).toContain("Explore GigaSocial Awards");
    expect(layout).toContain("free nominations and voting rules published for each season");
  });
});

describe("blog routes (source)", () => {
  it("defines static article and category pages", () => {
    const articlePage = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/[slug]/page.tsx"),
      "utf8"
    );
    expect(articlePage).toContain("generateStaticParams");
    expect(articlePage).toContain("generateMetadata");
    expect(articlePage).toContain("BlogArticleJsonLd");

    const categoryPage = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/category/[categorySlug]/page.tsx"),
      "utf8"
    );
    expect(categoryPage).toContain("generateStaticParams");
    expect(BLOG_CATEGORIES).toHaveLength(10);
  });

  it("has not-found handling for invalid slugs", () => {
    const notFound = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/[slug]/not-found.tsx"),
      "utf8"
    );
    expect(notFound).toContain("Article not found");
  });
});

describe("blog sitemap", () => {
  it("publishes the populated Business category", () => {
    expect(getRegistryBlogPostBySlug("make-money-with-ai-ghana-2026")?.category).toBe("Business");
    const xml = readFileSync(resolve(WEB_ROOT, "public/sitemap-blog.xml"), "utf8");
    expect(xml).toContain("<loc>https://www.giga3ai.com/blog/category/business/</loc>");
  });

  it("lists blog index and all article URLs", () => {
    const xml = readFileSync(resolve(WEB_ROOT, "public/sitemap-blog.xml"), "utf8");
    expect(xml).toContain("https://www.giga3ai.com/blog/");
    for (const post of getRegistryBlogPosts()) {
      expect(xml).toContain(`https://www.giga3ai.com${post.href}`);
    }
  });

  it("derives blog index lastmod from registry metadata", () => {
    const posts = getRegistryBlogPosts();
    const expected = posts.reduce((latest, post) => {
      const date = post.updatedAt ?? post.publishedAt;
      return date > latest ? date : latest;
    }, posts[0]!.publishedAt);
    const indexEntry = getBlogSitemapEntriesFromRegistry().find((entry) =>
      entry.loc.endsWith("/blog/")
    );
    expect(indexEntry?.lastmod).toBe(expected);
  });

  it("ships an RSS feed for blog discovery", () => {
    const rss = readFileSync(resolve(WEB_ROOT, "public/blog/rss.xml"), "utf8");
    expect(rss).toContain("<rss");
    for (const post of getRegistryBlogPosts()) {
      expect(rss).toContain(`https://www.giga3ai.com${post.href}`);
    }
    expect(rss).toContain("https://www.giga3ai.com/blog/waec-bece-examiner-reports-20-minute-revision-lesson/");
    expect(rss).toContain("https://www.giga3ai.com/blog/affiliate-marketing-ghana-trust-first-guide/");
  });
});

describe("blog crawlability (source)", () => {
  it("uses server BlogPostGrid without Convex loading shell on listings", () => {
    const indexPage = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/page.tsx"),
      "utf8"
    );
    const categoryPage = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/category/[categorySlug]/page.tsx"),
      "utf8"
    );
    const grid = readFileSync(resolve(WEB_ROOT, "components/blog/BlogPostGrid.tsx"), "utf8");

    expect(indexPage).toContain("BlogPostGrid");
    expect(categoryPage).toContain("BlogPostGrid");
    expect(grid).not.toContain('"use client"');
    expect(grid).not.toContain("ConvexAppShell");
    expect(grid).toContain("<BlogCard");
  });

  it("noindexes empty blog category pages", () => {
    const categoryPage = readFileSync(
      resolve(WEB_ROOT, "app/(marketing)/blog/category/[categorySlug]/page.tsx"),
      "utf8"
    );
    expect(categoryPage).toContain("index: posts.length > 0");
  });
});

describe("blog accessibility (source)", () => {
  it("blog cards and article layout use alt text and semantic structure", () => {
    const card = readFileSync(resolve(WEB_ROOT, "components/blog/BlogCard.tsx"), "utf8");
    expect(card).toContain("featuredImageAlt");
    expect(card).toContain("<article");

    const layout = readFileSync(resolve(WEB_ROOT, "components/blog/BlogHeader.tsx"), "utf8");
    expect(layout).toContain("<article");
    expect(layout).toContain("<header");
    expect(layout).toContain("page-title");
  });
});

describe("FreeStartupDirectories recognition", () => {
  it("shows the verified listing badge in the global site footer", () => {
    const footer = readFileSync(resolve(WEB_ROOT, "components/layout/Footer.tsx"), "utf8");
    expect(footer).toContain('https://freestartupdirectories.com/tools/giga3-ai');
    expect(footer).toContain('https://freestartupdirectories.com/badges/featured-on-fsd.svg');
    expect(footer).toContain('alt="Featured on FreeStartupDirectories"');
    expect(footer).toContain('rel="noopener noreferrer"');
  });
});

describe("blog navigation", () => {
  it("includes Blog in header nav and footer links", () => {
    const site = readFileSync(resolve(WEB_ROOT, "lib/site.ts"), "utf8");
    expect(site).toContain('href: "/blog"');

    const productLinks = readFileSync(resolve(WEB_ROOT, "lib/seo/productLinks.ts"), "utf8");
    expect(productLinks).toContain('href: "/blog/"');
  });
});
