import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildRoutingContextFromUser,
  completeChatWithFailover,
  looksLikeOpenAiApiKey,
  looksLikeOpenAiModel,
  normalizeGeminiChatModel,
  resolveSubscriptionChatModel,
} from "../../convex/chatEngine";

describe("looksLikeOpenAiModel", () => {
  it("accepts real model ids", () => {
    for (const m of ["gpt-4o", "gpt-4o-mini", "gpt-3.5-turbo", "o3-mini", "chatgpt-4o-latest"]) {
      expect(looksLikeOpenAiModel(m)).toBe(true);
    }
  });

  it("rejects pasted secrets and keys (the prod misconfiguration)", () => {
    for (const m of [
      "domain_pk_6a1f823693888193b2a3d30c9b037d710615e83677803824",
      "sk-proj-abcdef1234567890",
      "pk_live_abc123",
      "rk_test_abc",
    ]) {
      expect(looksLikeOpenAiModel(m)).toBe(false);
    }
  });

  it("rejects empty / oversized / garbage values", () => {
    expect(looksLikeOpenAiModel(undefined)).toBe(false);
    expect(looksLikeOpenAiModel("")).toBe(false);
    expect(looksLikeOpenAiModel("  ")).toBe(false);
    expect(looksLikeOpenAiModel("a".repeat(80))).toBe(false);
    expect(looksLikeOpenAiModel("has spaces in it")).toBe(false);
  });
});

describe("looksLikeOpenAiApiKey", () => {
  it("accepts sk- keys", () => {
    expect(looksLikeOpenAiApiKey("sk-proj-abcdefghijklmnopqrstuvwxyz")).toBe(true);
  });
  it("rejects non-key values", () => {
    expect(looksLikeOpenAiApiKey(undefined)).toBe(false);
    expect(looksLikeOpenAiApiKey("")).toBe(false);
    expect(looksLikeOpenAiApiKey("gpt-4o")).toBe(false);
    expect(looksLikeOpenAiApiKey("pk_live_x")).toBe(false);
    expect(looksLikeOpenAiApiKey("sk-short")).toBe(false);
  });
});

describe("normalizeGeminiChatModel", () => {
  it("keeps plain chat models and strips models/ prefix", () => {
    expect(normalizeGeminiChatModel("gemini-2.5-flash")).toBe("gemini-2.5-flash");
    expect(normalizeGeminiChatModel("models/gemini-2.5-flash")).toBe("gemini-2.5-flash");
  });
  it("replaces image models with the chat default", () => {
    expect(normalizeGeminiChatModel("imagen-4.0-fast-generate-001")).toBe("gemini-2.5-flash");
  });
});

describe("subscription chat model assignment", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it.each([
    ["free", "gpt-5-nano"],
    ["basic", "gpt-5-mini"],
    ["pro", "gpt-5"],
    ["premium", "gpt-5.2"],
  ] as const)("selects the %s model for an active account", (plan, model) => {
    const context = buildRoutingContextFromUser({
      subscriptionPlan: plan,
      subscriptionExpiresAt: Date.now() + 60_000,
      mode: "general",
      query: "Explain fractions",
    });
    expect(context.modelPlan).toBe(plan);
    expect(resolveSubscriptionChatModel(plan)).toBe(model);
  });

  it.each(["free", "premium", "unknown"])("keeps inactive %s accounts on the free model even with purchased credits", (plan) => {
    const context = buildRoutingContextFromUser({
      subscriptionPlan: plan,
      subscriptionExpiresAt: Date.now() - 60_000,
      hasPurchasedCredits: true,
      chatSystem: "pro",
      mode: "general",
      query: "Explain fractions",
    });
    expect(context.modelPlan).toBe("free");
  });

  it("calls OpenAI with the plan model and the compatible token parameter", async () => {
    vi.stubEnv("OPENAI_API_KEY", "sk-test-key-for-routing");
    vi.stubEnv("OPENAI_CHAT_MODEL_FREE", "gpt-5-nano");
    const fetchMock = vi.fn(async (_url: unknown, options?: RequestInit) => {
      const payload = JSON.parse(String(options?.body));
      expect(payload.model).toBe("gpt-5-nano");
      expect(payload.max_completion_tokens).toBeGreaterThan(0);
      expect(payload).not.toHaveProperty("max_tokens");
      expect(payload).not.toHaveProperty("temperature");
      return Response.json({ choices: [{ message: { content: "One half." } }] });
    });
    vi.stubGlobal("fetch", fetchMock);
    const query = "Explain fractions";
    const result = await completeChatWithFailover(
      [{ role: "user", content: query }],
      buildRoutingContextFromUser({ subscriptionPlan: "free", mode: "general", query })
    );
    expect(result).toMatchObject({ content: "One half.", providerId: "openai_primary" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
