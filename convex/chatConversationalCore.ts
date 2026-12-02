"use node";

/**
 * Shared synchronous conversational reply — greetings and small talk.
 * Used by the public quick-reply action and the fast acceptMessage path.
 */

import type { ActionCtx } from "./_generated/server";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import {
  buildRoutingContextFromUser,
  completeChatWithFailover,
  getChatProviderLabel,
  trimChatMessages,
  type ChatEngineResult,
} from "./chatEngine";
import { getSystemPrompt } from "./aiModes";
import {
  chatSystemStyleAddon,
  responseDetailStyleAddon,
} from "./assistantIdentity";
import { personaSystemPromptAddon } from "./gigaPersonas";
import { buildChatSubscriptionGuidanceAddon } from "./chatSubscriptionGuidance";
import { buildInterestSystemAddon, parseInterestProfile } from "./userLearning";
import { prepareAnswerQualityContext, validateAnswerQuality } from "./answerQuality";
import { isQualifyingAwardsReply, shouldAcceptConversationalEngineResult } from "./chatConversationalAcceptance";
import { CHAT_ERROR_CODES, classifyProviderError } from "./chatErrorCodes";
import { logChatReply } from "./chatReplyLog";
import { hasWritingCraftIntent } from "./writingCraft";
import {
  CHILD_AI_SYSTEM_ADDENDUM,
  scanTextForSafetyHits,
  shouldBlockUnsafeContent,
  UNSAFE_OUTPUT_FALLBACK_MESSAGE,
} from "./childSafetyPolicy";

export const CONVERSATIONAL_REPLY_TIMEOUT_MS = 45_000;

const ENGINE_FALLBACK_SNIPPET =
  "having trouble reaching our AI services on this connection";

export function isEngineFallbackReply(content: string): boolean {
  return content.toLowerCase().includes(ENGINE_FALLBACK_SNIPPET);
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error(`${label} timed out after ${ms}ms`)),
      ms
    );
    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export type ConversationalReplyArgs = {
  requestId?: string;
  jobId?: Id<"chatReplyJobs">;
  conversationId: Id<"conversations">;
  userId: string;
  content: string;
  mode: string;
  personaId?: string;
  /** User-selected chat system (fast/smart/…); defaults to fast when omitted. */
  chatSystem?: string;
  /** Optional reply depth: quick | detailed | expert */
  responseDetail?: string;
  since: number;
};

export type ConversationalReplyResult = {
  content: string;
  chatProviderLabel: string;
  usedFallback: boolean;
  providerId: string;
  durationMs: number;
  errorCode?: string;
};

export async function executeConversationalReply(
  ctx: ActionCtx,
  args: ConversationalReplyArgs
): Promise<ConversationalReplyResult> {
  const started = Date.now();
  const requestId = args.requestId ?? args.jobId ?? args.conversationId;

  const context = await ctx.runQuery(internal.platform.loadReplyContextByConversation, {
    conversationId: args.conversationId,
    historyLimit: 6,
  });
  const user = context?.user;
  const history = context?.history ?? [];

  const qualityContext = prepareAnswerQualityContext({
    mode: args.mode,
    query: args.content,
    attachments: [],
    history: history.map((turn) => ({ role: turn.role, content: turn.content })),
  });

  const chatSystem = args.chatSystem?.trim() || "fast";

  let systemPrompt =
    getSystemPrompt(args.mode) +
    chatSystemStyleAddon(chatSystem) +
    responseDetailStyleAddon(args.responseDetail, args.content) +
    buildInterestSystemAddon(parseInterestProfile(user?.interestProfile)) +
    "\n\n" +
    qualityContext.systemPromptAddon +
    "\n\n" +
    buildChatSubscriptionGuidanceAddon({
      subscriptionPlan: user?.subscriptionPlan,
      subscriptionExpiresAt: user?.subscriptionExpiresAt,
      credits: user?.credits,
      query: args.content,
    });

  const ageAccess = await ctx.runQuery(internal.childSafety.getAgeAccessInternal, {
    email: args.userId,
  });
  if (ageAccess.requiresChildAiMode) {
    systemPrompt += `\n\n${CHILD_AI_SYSTEM_ADDENDUM}`;
  }
  const personaAddon = ageAccess.requiresChildAiMode
    ? ""
    : personaSystemPromptAddon(args.personaId);
  if (personaAddon) {
    systemPrompt += `\n\n${personaAddon}`;
  }
  systemPrompt += hasWritingCraftIntent(args.content)
    ? "\n\nDeliver the finished writing the user asked for. Stay natural and professional. No preamble or closing commentary. Do not invent current news or run web research unless the user asks for live information."
    : qualityContext.responseMode === "educational"
      ? "\n\nReply helpfully in natural human phrasing. Match length to the question — direct for simple facts, deeper only when teaching or asked. Do not invent current news or run web research unless the user asks for live information."
      : "\n\nReply helpfully and concisely. Do not invent current news or run web research unless the user asks for live information.";

  const chatMessages = trimChatMessages([
    { role: "system" as const, content: systemPrompt },
    ...history.slice(0, -1).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content: args.content },
  ]);

  const routing = buildRoutingContextFromUser({
    subscriptionPlan: user?.subscriptionPlan ?? "free",
    subscriptionExpiresAt: user?.subscriptionExpiresAt,
    hasPurchasedCredits: user?.hasPurchasedCredits,
    mode: args.mode,
    query: args.content,
    chatSystem,
  });

  logChatReply("conversational_start", {
    requestId,
    conversationId: args.conversationId,
    userId: args.userId,
    jobId: args.jobId ?? null,
  });

  let engineResult: ChatEngineResult;
  try {
    engineResult = await withTimeout(
      completeChatWithFailover(chatMessages, routing),
      CONVERSATIONAL_REPLY_TIMEOUT_MS,
      "conversationalReply"
    );
    // Only reject true outages. usedFallback means a secondary provider succeeded —
    // treating that as ALL_PROVIDERS_FAILED discarded real replies in production.
    if (
      !shouldAcceptConversationalEngineResult({
        providerId: engineResult.providerId,
        content: engineResult.content,
        usedFallback: engineResult.usedFallback,
      })
    ) {
      throw new Error(CHAT_ERROR_CODES.ALL_PROVIDERS_FAILED);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const errorCode = classifyProviderError(message);
    logChatReply("conversational_provider_failed", {
      requestId,
      conversationId: args.conversationId,
      userId: args.userId,
      errorCode,
      error: message,
      durationMs: Date.now() - started,
    });
    throw err instanceof Error ? err : new Error(message);
  }

  const validated = validateAnswerQuality({
    answer: engineResult.content,
    context: qualityContext,
  });
  let safeContent = validated.content;
  const outputHits = scanTextForSafetyHits(safeContent);
  if (shouldBlockUnsafeContent(outputHits, ageAccess.category)) {
    safeContent = UNSAFE_OUTPUT_FALLBACK_MESSAGE;
  }

  await ctx.runMutation(internal.platform.appendAssistantReplyIfMissing, {
    conversationId: args.conversationId,
    userId: args.userId,
    content: safeContent,
    since: args.since,
  });

  await ctx.runMutation(internal.platformStatsRecorder.recordAiRequestInternal, {
    latencyMs: Date.now() - started,
    failed: false,
    userId: isQualifyingAwardsReply(engineResult, safeContent === UNSAFE_OUTPUT_FALLBACK_MESSAGE) ? args.userId : undefined,
  });

  logChatReply("conversational_done", {
    requestId,
    conversationId: args.conversationId,
    userId: args.userId,
    providerId: engineResult.providerId,
    errorCode: null,
    durationMs: Date.now() - started,
    fallbackUsed: engineResult.usedFallback,
  });

  return {
    // Return exactly what was persisted. Never bypass the child-safety fallback
    // on the fast conversational path.
    content: safeContent,
    chatProviderLabel: getChatProviderLabel(engineResult.providerId),
    usedFallback: engineResult.usedFallback,
    providerId: engineResult.providerId,
    durationMs: Date.now() - started,
  };
}
