import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import FeaturesPage, { metadata as featuresMetadata } from "../../web/app/(marketing)/features/page";
import AfricanAiToolsPage, { metadata as africaMetadata } from "../../web/app/(marketing)/african-ai-tools/page";
import { BLOG_POST_REGISTRY } from "../../web/lib/blog/postRegistry";
import { PRODUCT_CATALOG } from "../../web/lib/seo/productCatalog";

describe("public product availability and pricing claims", () => {
  it.each([
    ["/features/", FeaturesPage, featuresMetadata],
    ["/african-ai-tools/", AfricanAiToolsPage, africaMetadata],
  ] as const)("keeps %s canonical, and aligns metadata, structured data and links", (url, Page, metadata) => {
    const html = renderToStaticMarkup(<Page />);
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.description).not.toMatch(/media studio|gigaedits?|video ai/i);
    expect(html).not.toMatch(/href="\/(?:media|gigaedits?|video)(?:\/|")/i);
    expect(html).not.toMatch(/href="\/[^"]*\/\//);
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map(([, json]) => JSON.parse(json))
      .find(item => item["@type"] === "WebPage");
    expect(schema?.description).toBe(metadata.description);
  });

  it("publishes the same versioned Awards voting price in the guide and product catalogue", () => {
    const guide = BLOG_POST_REGISTRY.find(post => post.slug === "gigasocial-awards-nomination-voting-guide");
    const awards = PRODUCT_CATALOG.find(product => product.href === "/gigasocial/awards/");
    for (const description of [guide?.description, guide?.excerpt, awards?.description]) {
      expect(description).toMatch(/initial free vote/);
      expect(description).toMatch(/GH₵1 additional votes/);
      expect(description).toMatch(/version 2 rules/);
    }
  });
});
