import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequest } from "../../web/functions/_middleware.js";
import { readFileSync } from "node:fs";

const site = "https://www.giga3ai.com";
const sitemap = site + "/sitemap-editorial.xml";
const article = (slug: string) => site + "/blog/editorial/" + slug + "/";
function context(url = sitemap, method = "GET") {
  return { request: new Request(url, { method }), env: {}, next: vi.fn(async () => new Response("fallback")) };
}
function result(value: unknown) {
  return new Response(JSON.stringify({ status: "success", value }), { headers: { "Content-Type": "application/json" } });
}
afterEach(() => vi.unstubAllGlobals());
describe("live editorial sitemap", () => {
  it("is linked by the root sitemap", () => {
    expect(readFileSync("web/public/sitemap.xml", "utf8")).toContain("<loc>" + sitemap + "</loc>");
  });
  it("follows pagination, deduplicates, and admits only canonical editorial URLs", async () => {
    const first = article("first");
    const second = article("second");
    const fetcher = vi.fn().mockResolvedValueOnce(result({page:[{url:first,updatedAt:Date.UTC(2026,10,1)},{url:"https://external.example/blog/editorial/bad/"},{url:site+"/blog/editorial/alias"},{url:first+"?x=1"}],isDone:false,continueCursor:"next"})).mockResolvedValueOnce(result({page:[{url:first},{url:second}],isDone:true,continueCursor:"end"}));
    vi.stubGlobal("fetch", fetcher);
    const ctx = context();
    const response = await onRequest(ctx);
    const xml = await response.text();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/xml");
    expect(xml).toContain("<loc>"+site+"/blog/editorial/</loc>");
    expect(xml).toContain("<loc>"+second+"</loc>");
    expect(xml.split("<loc>"+first+"</loc>")).toHaveLength(2);
    expect(xml).toContain("2026-11-01T00:00:00.000Z");
    expect(xml).not.toContain("external.example");
    expect(xml).not.toContain("alias");
    expect(xml).not.toContain("?x=1");
    expect(JSON.parse(fetcher.mock.calls[1][1].body).args.paginationOpts.cursor).toBe("next");
    expect(ctx.next).not.toHaveBeenCalled();
  });
  it("returns retryable 503 instead of a partial sitemap on backend failure", async () => {
    vi.stubGlobal("fetch",vi.fn().mockResolvedValueOnce(result({page:[{url:article("first")}],isDone:false,continueCursor:"next"})).mockResolvedValueOnce(new Response("unavailable",{status:503})));
    const response=await onRequest(context());
    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.text()).not.toContain(article("first"));
  });
  it("keeps the public editorial index in an otherwise empty sitemap", async () => {
    vi.stubGlobal("fetch",vi.fn().mockResolvedValue(result({page:[],isDone:true})));
    const response=await onRequest(context());
    expect(response.status).toBe(200);
    const xml=await response.text();
    expect(xml).toContain("<url><loc>"+site+"/blog/editorial/</loc></url>");
    expect(xml.match(/<url>/g)).toHaveLength(1);
  });
  it("serves HEAD without a body", async () => {
    vi.stubGlobal("fetch",vi.fn().mockResolvedValue(result({page:[{url:article("first")}],isDone:true})));
    const response=await onRequest(context(sitemap,"HEAD"));
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("");
  });
  it("returns a real 404 for an unpublished editorial slug", async () => {
    vi.stubGlobal("fetch",vi.fn().mockResolvedValue(result(null)));
    const response=await onRequest(context(article("unpublished")));
    expect(response.status).toBe(404);
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex");
  });
});
