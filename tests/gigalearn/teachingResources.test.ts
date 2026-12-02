import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("GigaLearn teaching materials library", () => {
  it("adds a separate JHS/SHS resource catalogue without replacing exam banks", () => {
    const schema = read("convex/schema.ts");
    expect(schema).toContain("teachingResources: defineTable");
    expect(schema).toContain("teachingResourceDownloadTokens: defineTable");
    expect(schema).toContain('v.literal("jhs")');
    expect(schema).toContain('v.literal("shs")');
    const practice = read("web/components/gigalearn/exam/ExamPracticeHub.tsx");
    expect(practice).toContain("Teaching Materials & Practical Resources");
    expect(practice).toContain("examPracticeHref");
    expect(practice).toContain("Teacher Promotion");
  });

  it("requires platform administrator authentication for publishing and uploads", () => {
    const backend = read("convex/teachingResources.ts");
    expect(backend).toContain("isPlatformAdminEmail(email)");
    expect(backend).toContain("createResource = mutation");
    expect(backend).toContain("createUploadUrl = mutation");
    expect(backend).toContain("attachResourceFile = mutation");
    expect(backend).toContain("seedStarterResources = mutation");
  });

  it("rechecks subscription validity before issuing and consuming protected download tokens", () => {
    const backend = read("convex/teachingResources.ts");
    expect(backend).toContain("isSubscriptionActive");
    expect(backend).toContain("hasActiveSubscriptionAccess");
    expect(backend).toContain('q.eq("userId", email).eq("status", "active")');
    expect(backend).toContain("subscription.periodEnd > now");
    expect(backend).toContain("issueDownloadToken = mutation");
    expect(backend).toContain("isSubscriber: active");
    expect(backend).toContain("Viewing remains free");
    expect(backend).toContain("const fullAccess = true");
    expect(backend).toContain("consumeDownloadToken = internalMutation");
    expect(backend).toContain("row.expiresAt <= Date.now()");
    expect(backend).toContain("row.consumedAt");
    expect(backend).toContain('Cache-Control": "private, no-store"');
  });

  it("keeps the resource page connected to server catalogue queries", () => {
    const ui = read("web/components/gigalearn/TeachingResourcesLibrary.tsx");
    expect(ui).toContain("api.teachingResources.listPublished");
    expect(ui).toContain("Quick access · Science collections");
    expect(ui).toContain('id="resource-results"');
    expect(ui).toContain("JHS laboratory set-ups");
    expect(ui).toContain("9 human body systems");
    expect(ui).toContain("Attach a file to a resource");
    expect(ui).toContain("Choose resource for attachment");
    expect(ui).toContain("normalise(r.title) === fileKey");
    expect(ui).toContain("Publish / update complete Science Aids Library");
    const backend = read("convex/teachingResources.ts");
    expect(backend).toContain('"Laboratory Set-ups"');
    expect(backend).toContain('"Human Biology"');
    expect(backend).toContain("human-endocrine-system-glands-and-functions");
    expect(backend).toContain("human-reproductive-system-organs-and-functions");
    expect(backend).toContain('["Filtration set-up","filtration-set-up"');
    expect(backend).toContain("let restored = 0");
    expect(backend).toContain("status: \"published\"");
    expect(backend).toContain("existing resources refreshed/published");
    const visual = read("web/components/gigalearn/ResourceVisual.tsx");
    expect(ui).toContain("<ResourceVisual");
    expect(visual).toContain("learningAidGalleryFor(slug)");
    expect(visual).toContain("scienceDiagramFor(slug)");
    expect(visual).toContain("onError=");
    expect(visual).toContain("showModal()");
    expect(visual).toContain('aria-label="Zoom in"');
    expect(visual).toContain("data-print-illustration");
    expect(ui).toContain("fileKind: attachmentKind");
    expect(ui).toContain("Worksheet (PDF)");
    expect(ui).toContain("Open full material & illustration");
    expect(ui).toContain("api.teachingResources.getPublicDetail");
    expect(ui).toContain("api.teachingResources.issueDownloadToken");
    expect(ui).toContain("window.print()");
    expect(ui).toContain("detail.isSubscriber");
    expect(ui).toContain("Viewing is free for everyone");
    expect(ui).toContain("sessionReady");
    expect(ui).toContain("Checking your subscription and loading resource details");
    expect(ui).not.toContain("</p>\\n          {!detail.fullAccess");
  });
  it("does not misrepresent a generic icon as a verified laboratory illustration", () => {
    const visual = read("web/components/gigalearn/ResourceVisual.tsx");
    expect(visual).toContain("Illustration not yet available");
    expect(visual).toContain("GigaLearn teaching schematic");
    expect(visual).toContain("Zoom illustration");
    expect(visual).not.toContain("aspect-[9/16]");
  });

});

describe("curated science diagrams", () => {
  it("resolves the seeded experiment slugs to distinct accessible portrait illustrations", async () => {
    const { scienceDiagramFor } = await import("../../web/lib/gigalearn/scienceDiagrams");
    const seed = read("convex/teachingResources.ts");
    const setupList = seed.match(/const setups = (.*);/)?.[1] ?? "";
    const setups: [string, string, string][] = JSON.parse(setupList);
    expect(setups).toHaveLength(18);
    const experiments = setups.map(([, slug]) => slug)
      .filter((slug) => slug !== "simple-titration-set-up-version-2");
    const images = experiments.map((name) => {
      const slug = `setup-${name}`;
      const diagram = scienceDiagramFor(slug);
      expect(diagram?.alt.length).toBeGreaterThan(60);
      const svg = read("web/public" + diagram?.src);
      expect(svg).toContain('viewBox="0 0 450 800"');
      expect(svg).toContain("<title");
      expect(svg).toContain("WHAT TO NOTICE");
      return diagram?.src;
    });
    expect(new Set(images).size).toBe(experiments.length);
    expect(scienceDiagramFor("setup-simple-titration-set-up-version-2")).toEqual(
      scienceDiagramFor("setup-simple-titration-set-up"),
    );
    expect(scienceDiagramFor("equipment-evaporation-set-up")).toBeUndefined();
  });
});

it("bundles a labelled portrait aid for every seeded equipment and human biology resource", async () => {
  const { scienceDiagramFor } = await import("../../web/lib/gigalearn/scienceDiagrams");
  const seed = read("convex/teachingResources.ts");
  const equipment: [string, string, string][] = JSON.parse(seed.match(/const equipment = (.*);/)?.[1] ?? "[]");
  const anatomy = [...seed.matchAll(/make\("(human-[^"]+)"/g)].map((match) => match[1]);
  expect(equipment).toHaveLength(32);
  expect(anatomy).toHaveLength(9);
  const slugs = [
    ...equipment.map(([, slug]) => `equipment-${slug}`),
    ...anatomy,
    "microscope",
    "parts-of-a-compound-microscope",
    "laboratory-thermometer",
    "measuring-beaker",
    "digital-multimeter",
    "science-laboratory-rules-and-safety-precautions",
    "laboratory-safety-symbols-and-meanings",
  ];
  for (const slug of slugs) {
    const diagram = scienceDiagramFor(slug);
    expect(diagram?.alt, slug).toBeTruthy();
    expect(read("web/public" + diagram?.src)).toContain('viewBox="0 0 360 640"');
  }
});


it("offers curriculum aids for every library subject and can search their labelled parts", async () => {
  const { RESOURCE_SUBJECTS, curriculumAids, filterCurriculumAids } = await import("../../web/lib/gigalearn/curriculumAids");
  expect(new Set(curriculumAids.map(aid => aid.subject))).toEqual(new Set(RESOURCE_SUBJECTS));
  expect(new Set(curriculumAids.map(aid => aid.slug)).size).toBe(curriculumAids.length);
  expect(curriculumAids.every(aid => aid.parts.length >= 3 && aid.prompt && aid.answer)).toBe(true);
  expect(filterCurriculumAids("monitor processing", "Computing", "jhs").map(aid => aid.slug)).toEqual(["ipc-keyboard"]);
  expect(filterCurriculumAids("monitor", "Computing", "shs")).toEqual([]);
});

it("bundles distinct, attributed source illustrations for the three anatomy aids", async () => {
  const { learningAidGalleryFor } = await import("../../web/lib/gigalearn/learningAidImages");
  const slugs = [
    "human-excretory-system-organs-and-functions",
    "human-endocrine-system-glands-and-functions",
    "human-reproductive-system-organs-and-functions",
    "microscope",
    "flower-parts",
    "soil-horizons",
  ];
  const assets = slugs.flatMap(slug => {
    const gallery = learningAidGalleryFor(slug);
    expect(gallery?.figures.length, slug).toBeGreaterThan(0);
    if (slug.startsWith("human-")) expect(gallery?.curriculum?.length, slug).toBeGreaterThan(0);
    return gallery!.figures.map(figure => {
      expect(figure.alt.length).toBeGreaterThan(30);
      expect(figure.credit).toBeTruthy();
      expect(figure.source).toMatch(/^https:\/\//);
      expect(figure.licenceUrl).toMatch(/^https:\/\//);
      expect(figure.labels.length).toBeGreaterThanOrEqual(4);
      const asset = readFileSync(resolve(process.cwd(), "web/public/gigalearn/learning-aids", figure.asset));
      expect(asset.subarray(8, 12).toString("ascii")).toBe("WEBP");
      return figure.asset;
    });
  });
  expect(new Set(assets).size).toBe(8);
});
