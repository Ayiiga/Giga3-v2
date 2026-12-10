import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "../../web/components/sections/Hero";
import { LEARNING_WORLDS } from "../../web/lib/gigalearn/learningWorlds";
import { PRODUCT_CATALOG } from "../../web/lib/seo/productCatalog";
import { FREE_SIGNUP_HREF } from "../../web/lib/payments/marketingPricing";

// The shared Next Link stub only renders href and children. Preserve anchor
// presentation props in this suite so the regression checks exercise the CTA.
vi.mock("next/link", () => ({
  default: ({ href, children, className, style }: {
    href: string; children: React.ReactNode; className?: string; style?: React.CSSProperties;
  }) => <a href={href} className={className} style={style}>{children}</a>,
}));

describe("public education-first homepage", () => {
  const html = renderToStaticMarkup(<Hero />);
  it("renders the premium homepage palette without disabled gradient utilities", () => {
    expect(html).toContain('data-home-hero="premium-indigo"');
    expect(html).toContain("linear-gradient(135deg, #24135e 0%, #173b79 58%, #075985 100%)");
    expect(html).toContain("linear-gradient(110deg, #5eead4 0%, #38bdf8 100%)");
    expect(html).toContain("text-[#082f49]");
    expect(html).toContain("text-[#e0f2fe]");
    expect(html).not.toContain("bg-gradient-to-");
    expect(html).toContain("focus-visible:outline-white");
    expect(html).toContain("Continue learning");
  });

  it("renders one clear headline and crawlable links to major products", () => {
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    for (const href of [
      "/gigalearn/exam/", "/gigalearn/exam/bece/", "/gigalearn/exam/wassce/",
      "/gigalearn/exam/promotion/", "/gigalearn/academy/workspace/",
      "/gigalearn/academy/courses/", "/gigalearn/academy/my/", "/gigalearn/creators/",
      "/gigalearn/learn/", "/gigalearn/resources/", "/gigasocial/awards/",
      "/chat/", "/creator-studio/", "/documents/", "/business/", "/marketplace/",
      "/blog/", "/pricing/", "/legal/privacy/", "/legal/security/", "/help/",
    ]) expect(html).toContain(`href="${href}"`);
    expect(html).toContain(`href="${FREE_SIGNUP_HREF.replace(/&/g, "&amp;")}"`);
  });
  it("covers the public product catalogue and additional education and support routes", () => {
    const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g), match => match[1].replace(/\/$/, ""));
    for (const product of PRODUCT_CATALOG) {
      // Academy workspace and courses are the primary direct destinations;
      // the public Academy catalogue must also be reachable.
      expect(hrefs).toContain(product.href.replace(/\/$/, ""));
    }
    for (const href of [
      "/gigalearn/?tab=teacher", "/gigalearn/?tab=parent", "/gigalearn/?tab=insight",
      "/gigalearn/?tab=my-learning", "/gigalearn/academy/tech/", "/gigalearn/academy/certificates/",
      "/gigalearn/academy/verify/", "/install/", "/features/", "/about/", "/contact/",
      "/legal/terms/", "/study-guides/",
    ]) expect(html).toContain(`href="${href}"`);
  });
  it("distinguishes browser-local workspace returns from signed-in Academy records", () => {
    expect(html).toContain('href="/gigalearn/academy/workspace/#progress"');
    expect(html).toContain('href="/gigalearn/academy/workspace/#certificates"');
    expect(html).toContain("Workspace progress (this browser)");
    expect(html).toContain("Workspace certificates (this browser)");
    expect(html).toContain("Account courses");
    expect(html).toContain("Account certificates");
    expect(html).toContain("browser-local Academy activities");
  });
  it("links every real learning world and preserves honest product copy", () => {
    for (const world of LEARNING_WORLDS) {
      expect(html).toContain(`href="/gigalearn/?world=${world.id}"`);
      expect(html).toContain(world.title);
    }
    expect(html).not.toMatch(/guaranteed prizes|accredited certificate|unlimited premium|href="\/(?:gigaedits?|media|admin)\//i);
    expect(html).toContain("Premium tools use credits");
  });
});
