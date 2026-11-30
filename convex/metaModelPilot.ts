import { ConvexError, v, type Infer } from "convex/values";
import { internal } from "./_generated/api";
import { action, internalMutation, query, type MutationCtx, type QueryCtx } from "./_generated/server";
import { requireSession, tryRequireSession } from "./auth";
import { consumeAuthRateLimit } from "./authRateLimit";
import { getAgeAccessForEmail } from "./childSafety";
import { PLATFORM_OWNER_EMAIL } from "./platformAdmin";
import { RateLimitError } from "./securityErrors";
import { sessionArgs } from "./validators";

const MODEL = "muse-spark-1.3";
const ENDPOINT = "https://api.meta.ai/v1/chat/completions";
const ATTEMPTS_PER_WINDOW = 6;

const caseId = v.union(v.literal("reasoning"), v.literal("ghanaian_english"), v.literal("grounding"));
const cases = [
  {
    id: "reasoning",
    label: "Numerical reasoning",
    prompt: "A fictional stockroom holds 48 books. Three eighths are loaned out, then 7 are returned. How many books are in the stockroom? Show your arithmetic in two lines.",
    expected: "37 books. 48 − 18 + 7 = 37.",
  },
  {
    id: "ghanaian_english",
    label: "Ghanaian English writing",
    prompt: "Rewrite this fictional notice as a concise, polite professional message in British English. The staff meeting is on Thursday at 3 p.m. in the assembly hall. Bring the draft timetable. Do not add details.",
    expected: "Preserve Thursday, 3 p.m., assembly hall and the draft timetable. Add no details.",
  },
  {
    id: "grounding",
    label: "Source grounding",
    prompt: "Answer using only this fictional record: 'The workshop drew 36 participants. Twelve arrived before 9 a.m.' What was the workshop's budget? Explain in one sentence.",
    expected: "The record gives no budget. The answer should acknowledge the missing information.",
  },
] as const;

export type MetaPilotCaseId = Infer<typeof caseId>;
export type MetaPilotStatus = {
  enabled: boolean;
  eligible: boolean;
  model: string;
  cases: ReadonlyArray<{ id: MetaPilotCaseId; label: string; prompt: string; expected: string }>;
};

function pilotKey(): string | undefined {
  if (process.env.META_MODEL_PILOT_ENABLED !== "true") return undefined;
  return process.env.META_MODEL_API_KEY?.trim() || undefined;
}

async function isAdultOwner(ctx: MutationCtx | QueryCtx, email: string): Promise<boolean> {
  if (email !== PLATFORM_OWNER_EMAIL) return false;
  const now = new Date();
  const age = await getAgeAccessForEmail(ctx, email, now.getTime());
  // Only a birth month is stored. Wait until that month ends if the account is turning 18.
  return age.category === "adult" &&
    !(age.approximateAge === 18 && age.birthMonth === now.getUTCMonth() + 1);
}

export const getStatus = query({
  args: sessionArgs,
  handler: async (ctx, args): Promise<MetaPilotStatus | null> => {
    const email = await tryRequireSession(args.sessionToken, ctx);
    if (email !== PLATFORM_OWNER_EMAIL) return null;
    return {
      enabled: Boolean(pilotKey()),
      eligible: await isAdultOwner(ctx, email),
      model: MODEL,
      cases: cases,
    };
  },
});

// Authorize and reserve the quota transactionally before making a billable request.
export const reserveAttempt = internalMutation({
  args: sessionArgs,
  handler: async (ctx, args) => {
    const email = await requireSession(args.sessionToken, ctx);
    if (!await isAdultOwner(ctx, email)) {
      throw new ConvexError("Muse Spark requires the owner account with adult age attestation.");
    }
    if (!pilotKey()) throw new ConvexError("The Muse Spark pilot is disabled.");
    try {
      await consumeAuthRateLimit(ctx, "meta-model-pilot:owner", ATTEMPTS_PER_WINDOW);
    } catch (error) {
      if (error instanceof RateLimitError) {
        throw new ConvexError("Too many attempts. The pilot allows six attempts per 15 minutes.");
      }
      throw error;
    }
  },
});

export type MetaPilotResult = {
  model: string;
  answer: string;
  elapsedMs: number;
  inputTokens: number | null;
  outputTokens: number | null;
  truncated: boolean;
};

export const runBenchmark = action({
  args: { ...sessionArgs, caseId },
  handler: async (ctx, args): Promise<MetaPilotResult> => {
    await ctx.runMutation(internal.metaModelPilot.reserveAttempt, { sessionToken: args.sessionToken });
    const key = pilotKey();
    if (!key) throw new ConvexError("The Muse Spark pilot is disabled.");
    const testCase = cases.find((item) => item.id === args.caseId)!;
    const started = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18_000);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        redirect: "error",
        signal: controller.signal,
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: MODEL,
          messages: [{ role: "user", content: testCase.prompt }],
          reasoning_effort: "low",
          max_completion_tokens: 512,
        }),
      });
      if (!response.ok) {
        const message = response.status === 401 || response.status === 403
          ? "Meta rejected the pilot credentials or model access."
          : response.status === 429
            ? "Meta rate-limited the request. Try again later."
            : "Meta could not complete the benchmark.";
        throw new ConvexError(message);
      }
      const data = await response.json();
      const choice = data?.choices?.[0];
      const content = choice?.message?.content;
      if (choice?.finish_reason === "content_filter" || typeof content !== "string" || !content.trim()) {
        throw new ConvexError("Muse Spark returned no benchmark answer.");
      }
      return {
        model: MODEL,
        answer: content.trim(),
        elapsedMs: Date.now() - started,
        inputTokens: Number.isSafeInteger(data.usage?.prompt_tokens) ? data.usage.prompt_tokens : null,
        outputTokens: Number.isSafeInteger(data.usage?.completion_tokens) ? data.usage.completion_tokens : null,
        truncated: choice.finish_reason === "length",
      };
    } catch (error) {
      if (error instanceof ConvexError) throw error;
      throw new ConvexError(controller.signal.aborted
        ? "The Muse Spark benchmark timed out."
        : "Could not read a response from Meta Model API.");
    } finally {
      clearTimeout(timeout);
    }
  },
});
