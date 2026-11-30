/** @vitest-environment edge-runtime */
/// <reference types="vite/client" />

import { convexTest } from "convex-test";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "../../convex/_generated/api";
import { PLATFORM_OWNER_EMAIL } from "../../convex/platformAdmin";
import schema from "../../convex/schema";
import { createSessionToken } from "../../convex/sessionAuth";

const modules = import.meta.glob("../../convex/**/*.*s");
const fakeKey = "test-only-key";
const fetchMeta = vi.fn<typeof fetch>();

async function account(
  email = PLATFORM_OWNER_EMAIL,
  age?: number,
  revoked = false,
) {
  const t = convexTest(schema, modules);
  const sessionToken = await createSessionToken(email);
  await t.run(async ({ db }) => {
    await db.insert("users", {
      email, tokens: 0, plan: "free", tier: "free", credits: 0, starterCreditsGranted: true,
      subscriptionPlan: "free",
      ...(age === undefined ? {} : {
        birthMonth: 1,
        birthYear: new Date().getUTCFullYear() - age,
        ageAttestedAt: Date.now(),
      }),
      ...(revoked ? { sessionsValidAfter: Date.now() + 60_000 } : {}),
    });
  });
  return { t, sessionToken };
}

describe("Meta Model API owner benchmark", () => {
  beforeEach(() => {
    vi.stubEnv("SESSION_SIGNING_SECRET", "meta-model-pilot-test-session");
    vi.stubEnv("META_MODEL_PILOT_ENABLED", "true");
    vi.stubEnv("META_MODEL_API_KEY", fakeKey);
    vi.stubGlobal("fetch", fetchMeta.mockReset());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it.each([
    { email: PLATFORM_OWNER_EMAIL, age: undefined },
    { email: PLATFORM_OWNER_EMAIL, age: 16 },
    { email: "other@example.com", age: 35 },
    { email: PLATFORM_OWNER_EMAIL, age: 35, revoked: true },
  ])("blocks ineligible accounts before contacting Meta (%j)", async ({ email, age, revoked }) => {
    const { t, sessionToken } = await account(email, age, revoked);
    await expect(t.action(api.metaModelPilot.runBenchmark, { sessionToken, caseId: "reasoning" })).rejects.toThrow();
    expect(fetchMeta).not.toHaveBeenCalled();
  });

  it.each([
    ["META_MODEL_PILOT_ENABLED", "false"],
    ["META_MODEL_API_KEY", ""],
  ])("does not call Meta when %s disables the pilot", async (envName, disabledValue) => {
    vi.stubEnv(envName, disabledValue);
    const { t, sessionToken } = await account(PLATFORM_OWNER_EMAIL, 35);
    expect(await t.query(api.metaModelPilot.getStatus, { sessionToken })).toMatchObject({ enabled: false });
    await expect(t.action(api.metaModelPilot.runBenchmark, { sessionToken, caseId: "reasoning" })).rejects.toThrow(/disabled/);
    expect(fetchMeta).not.toHaveBeenCalled();
  });

  it("sends only the fixed case with the Standard model and returns usage", async () => {
    fetchMeta.mockResolvedValueOnce(Response.json({
      choices: [{ message: { content: "37 books." }, finish_reason: "stop" }],
      usage: { prompt_tokens: 42, completion_tokens: 18 },
    }));
    const { t, sessionToken } = await account(PLATFORM_OWNER_EMAIL, 35);
    const output = await t.action(api.metaModelPilot.runBenchmark, { sessionToken, caseId: "reasoning" });
    expect(output).toMatchObject({ model: "muse-spark-1.3", answer: "37 books.", inputTokens: 42, outputTokens: 18, truncated: false });
    const [url, request] = fetchMeta.mock.calls[0]!;
    expect(url).toBe("https://api.meta.ai/v1/chat/completions");
    expect(request?.headers).toMatchObject({ Authorization: `Bearer ${fakeKey}` });
    const body = JSON.parse(request?.body as string);
    expect(body).toMatchObject({ model: "muse-spark-1.3", max_completion_tokens: 512, reasoning_effort: "low" });
    expect(body.messages).toEqual([{ role: "user", content: expect.stringContaining("fictional stockroom") }]);
    expect(request?.body).not.toContain(PLATFORM_OWNER_EMAIL);
    expect(request?.body).not.toContain(sessionToken);
  });

  it("sanitizes provider failures and limits paid attempts across requests", async () => {
    fetchMeta.mockImplementation(async () => new Response("upstream internal diagnostic", { status: 429 }));
    const { t, sessionToken } = await account(PLATFORM_OWNER_EMAIL, 35);
    const args = { sessionToken, caseId: "grounding" as const };
    for (let run = 0; run < 6; run++) {
      await expect(t.action(api.metaModelPilot.runBenchmark, args)).rejects.toThrow(/Meta rate-limited/);
    }
    await expect(t.action(api.metaModelPilot.runBenchmark, args)).rejects.toThrow(/Too many attempts/);
    expect(fetchMeta).toHaveBeenCalledTimes(6);
  });
});
