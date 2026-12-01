import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchPublicPostIds, fetchPublicPostSeoBundle } from "../../web/lib/seo/convexBuildFetch";
import { PublicPostDirectory } from "../../web/components/gigasocial/PublicPostDirectory";

vi.mock("../../web/lib/seo/convexBuildFetch", () => ({
  fetchPublicPostIds: vi.fn(),
  fetchPublicPostSeoBundle: vi.fn(),
}));

describe("public post discovery HTML", () => {
  beforeEach(() => vi.resetAllMocks());

  it("renders real links before hydration and excludes unavailable or private bundles", async () => {
    vi.mocked(fetchPublicPostIds).mockResolvedValue(["public-one", "removed"]);
    vi.mocked(fetchPublicPostSeoBundle).mockImplementation(async (id) => id === "public-one" ? {
      headline: "Learning <together>", bodyPreview: "A public learning discussion",
      author: { handle: "teacher" },
    } as Awaited<ReturnType<typeof fetchPublicPostSeoBundle>> : null);
    const html = renderToStaticMarkup(await PublicPostDirectory());
    expect(html).toContain('href="/gigasocial/post/public-one/"');
    expect(html).toContain("Learning &lt;together&gt;");
    expect(html).toContain("@teacher");
    expect(html).not.toContain("/removed/");
  });

  it("omits the directory when no public bundles are available", async () => {
    vi.mocked(fetchPublicPostIds).mockResolvedValue(["__build_placeholder__"]);
    vi.mocked(fetchPublicPostSeoBundle).mockResolvedValue(null);
    expect(await PublicPostDirectory()).toBeNull();
  });
});
