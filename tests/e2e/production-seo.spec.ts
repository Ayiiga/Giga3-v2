import { expect, test } from "@playwright/test";

const site = "https://www.giga3ai.com";
const auditOrigin = new URL(process.env.GIGA3_E2E_BASE_URL ?? site).origin;
const auditUrl = (path: string) => new URL(path, auditOrigin).href;

const priorityPaths = [
  "/features/",
  "/african-ai-tools/",
  "/gigasocial/awards/",
  "/blog/gigasocial-awards-nomination-voting-guide/",
  "/marketplace/",
  "/blog/deepai-guide/",
  "/blog/how-to-make-money-as-a-content-creator-in-ghana/",
  "/blog/editorial/ai-tools-for-teachers-in-ghana-a-practical-guide/",
  "/blog/category/business/",
  "/gigalearn/exam/wassce/",
  "/gigalearn/exam/promotion/",
  "/gigalearn/academy/courses/",
  "/study-guides/bece-english-comprehension-ghana/",
] as const;

test.describe("public SEO audit", () => {
  for (const path of [...priorityPaths, "/marketplace/sell/"]) {
    test(`${path} serves its canonical page and expected index directive`, async ({ page }) => {
      const response = await page.goto(auditUrl(path), { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + path);
      const robots = [
        response?.headers()["x-robots-tag"],
        ...await page.locator('meta[name="robots"]').evaluateAll(elements =>
          elements.map(element => element.getAttribute("content"))),
      ].join(" ");
      if (path === "/marketplace/sell/") {
        expect(robots).toMatch(/noindex/i);
      } else {
        expect(robots).not.toMatch(/noindex/i);
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      }
    });
  }

  test("the Academy workspace serves its study planner at the canonical URL", async ({ page }) => {
    const path = "/gigalearn/academy/workspace/";
    const response = await page.goto(auditUrl(path + "#study"));
    expect(response?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + path);
    await expect(page.getByRole("heading", { name: "My learning plan" })).toBeVisible();
    await page.getByRole("link", { name: "Set up my plan" }).click();
    await expect(page.getByLabel("What is your main learning goal?")).toBeVisible();
    await page.getByRole("button", { name: "Skip for now" }).click();
    await expect(page.getByRole("heading", { name: "Explore courses" })).toBeVisible();
  });

  test("priority pages are in published sitemaps and seller tooling is excluded", async ({ request }) => {
    const index = await request.get(auditUrl("/sitemap.xml"));
    expect(index.status()).toBe(200);
    const children = [...(await index.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
    expect(children).toContain(site + "/sitemap-editorial.xml");
    const locations = new Set<string>();
    for (const url of children) {
      expect(new URL(url).origin).toBe(site);
      const child = await request.get(auditUrl(new URL(url).pathname));
      expect(child.status(), url).toBe(200);
      for (const [, location] of (await child.text()).matchAll(/<loc>(.*?)<\/loc>/g)) {
        locations.add(location);
      }
    }
    for (const path of priorityPaths) expect(locations.has(site + path), path).toBe(true);
    expect(locations.has(site + "/marketplace/sell/")).toBe(false);
  });

  test("audit requests target the configured deployment while canonicals retain the production origin", () => {
    expect(new URL(auditUrl("/features/")).origin).toBe(auditOrigin);
    expect(new URL(auditUrl("/sitemap.xml")).origin).toBe(auditOrigin);
    expect(site).toBe("https://www.giga3ai.com");
  });

  for (const variant of [
    "http://giga3ai.com/features",
    "https://giga3ai.com/features/",
    site + "/features",
    site + "/pricing.html",
  ]) {
    test(`${variant} resolves to its canonical HTTPS destination`, async ({ request }) => {
      test.skip(auditOrigin !== site, "Production-host redirect checks apply only to the production origin");
      const response = await request.get(variant);
      expect(response.status()).toBe(200);
      expect(response.url()).toBe(site + (variant.endsWith("pricing.html") ? "/pricing/" : "/features/"));
    });
  }
});
