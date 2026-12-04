import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { completeChatWithFailover, type ChatCompletionMessage } from "../../convex/chatEngine";

const { responses, chat } = vi.hoisted(() => ({ responses: vi.fn(), chat: vi.fn() }));

vi.mock("openai", () => ({
  default: class {
    responses = { create: responses };
    chat = { completions: { create: chat } };
  },
}));

const messages: ChatCompletionMessage[] = [
  { role: "system", content: "Explain your answer." },
  { role: "user", content: "Explain probability in simple terms." },
];
const routing = { tier: "premium", mode: "general", query: messages[1].content } as const;

describe("Giga3AI Engine Upgrade Responses pilot", () => {
  beforeEach(() => {
    vi.stubEnv("OPENAI_API_KEY", "unit-test-key");
    vi.stubEnv("OPENAI_PREMIUM_MODEL", "gpt-4o");
    vi.stubEnv("OPENAI_FALLBACK_MODEL", "gpt-3.5-turbo");
    vi.stubEnv("OPENAI_FALLBACK_API_KEY", undefined);
    vi.stubEnv("GEMINI_API_KEY", undefined);
    vi.stubEnv("GIGA3_OPENAI_RESPONSES_PILOT", undefined);
    responses.mockResolvedValue({ status: "completed", output_text: "Responses answer" });
    chat.mockResolvedValue({ choices: [{ message: { content: "Chat answer" } }] });
  });

  afterEach(() => {
    vi.resetAllMocks();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("keeps the default Chat Completions route when the pilot is off", async () => {
    expect(await completeChatWithFailover(messages, routing)).toMatchObject({
      providerId: "openai_primary",
      content: "Chat answer",
    });
    expect(responses).not.toHaveBeenCalled();
  });

  it("preserves prompt roles and turns response storage off in the pilot", async () => {
    vi.stubEnv("GIGA3_OPENAI_RESPONSES_PILOT", "true");
    expect(await completeChatWithFailover(messages, routing)).toMatchObject({
      providerId: "openai_primary",
      content: "Responses answer",
    });
    expect(responses).toHaveBeenCalledWith(expect.objectContaining({
      model: "gpt-4o",
      input: messages,
      max_output_tokens: expect.any(Number),
      store: false,
    }));
    expect(chat).not.toHaveBeenCalled();
  });

  it("routes an incomplete pilot reply through the existing fallback", async () => {
    vi.stubEnv("GIGA3_OPENAI_RESPONSES_PILOT", "true");
    const logUsage = vi.spyOn(console, "info").mockImplementation(() => {});
    responses.mockResolvedValue({
      status: "incomplete",
      incomplete_details: { reason: "max_output_tokens" },
      output_text: "Partial output",
      usage: { input_tokens: 50, output_tokens: 100 },
    });
    expect(await completeChatWithFailover(messages, routing)).toMatchObject({
      providerId: "openai_fallback_model",
      content: "Chat answer",
      usedFallback: true,
    });
    expect(chat).toHaveBeenCalledWith(expect.objectContaining({ model: "gpt-3.5-turbo" }));
    expect(logUsage).toHaveBeenCalledWith("[chat] OpenAI Responses pilot usage", {
      model: "gpt-4o",
      status: "incomplete",
      incompleteReason: "max_output_tokens",
      inputTokens: 50,
      outputTokens: 100,
    });
  });

  it("keeps attachment turns on the existing route when the pilot is on", async () => {
    vi.stubEnv("GIGA3_OPENAI_RESPONSES_PILOT", "true");
    const withAttachment: ChatCompletionMessage[] = [messages[0], {
      ...messages[1],
      attachments: [{ kind: "text", name: "notes.txt", text: "Lesson notes", sizeBytes: 12 }],
    }];
    expect(await completeChatWithFailover(withAttachment, routing)).toMatchObject({
      providerId: "openai_primary",
      content: "Chat answer",
    });
    expect(responses).not.toHaveBeenCalled();
  });
});
