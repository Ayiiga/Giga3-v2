"use node";

import { internalAction } from "./_generated/server";
import { api, internal } from "./_generated/api";
import { blogPopularityLimit, formatBlogPopularity, publishedBlogSlugs } from "./blogPopularity";
import { v } from "convex/values";
import { buildRoutingContextFromUser,
  completeChatWithFailover,
  getChatProviderLabel,
  trimChatMessages,
  type ChatCompletionAttachment,
} from "./chatEngine";
import { getSystemPrompt, isValidMode, type AiModeId } from "./aiModes";
import {
  chatSystemStyleAddon,
  responseDetailStyleAddon,
} from "./assistantIdentity";
import {
  CHILD_AI_SYSTEM_ADDENDUM,
  scanTextForSafetyHits,
  shouldBlockUnsafeContent,
  UNSAFE_OUTPUT_FALLBACK_MESSAGE,
} from "./childSafetyPolicy";
import { personaSystemPromptAddon } from "./gigaPersonas";
import { buildChatSubscriptionGuidanceAddon } from "./chatSubscriptionGuidance";
import { buildInterestSystemAddon, parseInterestProfile } from "./userLearning";
import {
  prepareAnswerQualityContext,
  recordQualityObservation,
  toRetrievalSystemMessage,
  validateAnswerQuality,
} from "./answerQuality";
import { hasWritingCraftIntent } from "./writingCraft";
import { buildMultimodalPrompt } from "./multimodalPrompt";
import type { ActionCtx } from "./_generated/server";
import type { ChatEngineResult, ChatRoutingContext } from "./chatEngine";
import {
  buildChatRoutePlan,
  classifyRequestKind,
  buildPromptCacheKey,
  enhanceImageGenerationPrompt,
  imageAssetOrientation,
  shouldUseResponseCache,
  type RequestKind,
} from "./providerRouter";
import { generateImageWithFallback } from "./mediaEngine";
import { needsExtendedPosterHistory, missingPersonPosterReply, POSTER_REDESIGN_HISTORY_LIMIT, planChatPoster, renderMissingPersonPoster, type ChatPosterPlan } from "./chatPoster";
import { persistImageUrlIfNeeded } from "./mediaStorage";
import type { FalImageSize } from "./falClient";
import type { NewsEvidenceContext } from "./newsEvidence/types";
import { buildNewsEvidencePackage } from "./newsEvidence/pipeline";
import { isLiveNewsEnabled } from "./featureFlags";
import { isChatImageUploadForMessage, missingChatImageReferenceMessage, resolveChatImagePrompt, resolveChatImageSourceUrl } from "./chatImageSource";
import { isLiveWebEnabled } from "./liveWeb/liveWebConfig";
import {
  buildLiveWebMetadata,
  mergeLiveWebSources,
  newsEvidenceWithGrounding,
  runWebResearch,
} from "./liveWeb/webResearchOrchestrator";
import { proposeWebAction } from "./liveWeb/webActionProvider";
import {
  isNewsCapability,
  liveSearchUnavailableNewsFallback,
  researchSystemPromptAddon,
  queryNeedsLiveWeb,
  queryContainsPublicUrl,
  resolveResearchCapability,
  responseBasisForCapability,
  shouldRunLiveWebResearch,
  type ResearchCapabilityId,
} from "./researchCapabilities";
import {
  classifyInformationRequest,
  USER_PROVIDED_CONTENT_GUIDANCE,
} from "./newsEvidence/userContextRouting";
import { prepareSourcesForUserPresentation, userRequestedSources } from "./newsEvidence/userPresentation";
import { researchCitationContext, resolveResearchCitations, hasLongEvidenceOverlap } from "./liveWeb/researchCitations";
import {
  formatGiga3BlogContextBlock,
  matchGiga3BlogPosts,
} from "./giga3BlogCatalog";
import {
  formatVerificationContextBlock,
  verifyChatClaim,
} from "./factVerification";
import {
  isVideoAttachment,
  mediaSystemPromptAddon,
  resolveMediaCapability,
} from "./mediaCapabilities";
import {
  chatJobProcessingBudgetMs,
  chatWorkerImageTimeoutMs,
  chatWorkerTextTimeoutMs,
} from "./chatTiming";
import { CHAT_ERROR_CODES } from "./chatErrorCodes";
import { chatUserFacingMessage } from "./chatUserMessages";
import { logChatReply } from "./chatReplyLog";

// Kept below the client reply-wait deadline (CHAT_REPLY_WAIT_MS) so the worker
// persists a real or fallback reply — clearing "Thinking…" gracefully via the
// live query — before the client's own failsafe error fires.
const WORKER_TEXT_TIMEOUT_MS = chatWorkerTextTimeoutMs();
const WORKER_IMAGE_TIMEOUT_MS = chatWorkerImageTimeoutMs();

function withWorkerTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label: string
): Promise<T> {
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

/** Rows loaded for prompt history — the engine trims to CHAT_MAX_HISTORY_TURNS turns anyway. */
function replyHistoryLimit(): number {
  const turns = Number(process.env.CHAT_MAX_HISTORY_TURNS) || 12;
  return Math.max(8, Math.min(120, turns * 2 + 4));
}

function hasHallucinationRisk(flags: string[]): boolean {
  return flags.some((flag) =>
    [
      "missing_citations",
      "unsupported_claims",
      "fabricated_citations",
      "high_stakes_unverified",
      "ocr_not_verified",
      "image_analysis_unavailable",
      "attachment_analysis_unavailable",
    ].includes(flag)
  );
}

async function resolveRoutingContext(
  ctx: ActionCtx,
  email: string,
  user: {
    subscriptionPlan?: string;
    subscriptionExpiresAt?: number | null;
  },
  mode: AiModeId,
  query: string,
  chatSystem?: string
): Promise<ChatRoutingContext> {
  const hasPurchasedCredits = await ctx.runQuery(
    internal.credits.userHasPurchasedCreditsInternal,
    { userId: email }
  );
  const base = buildRoutingContextFromUser({
    subscriptionPlan: user.subscriptionPlan ?? "free",
    subscriptionExpiresAt: user.subscriptionExpiresAt,
    hasPurchasedCredits,
    mode,
    query,
    chatSystem,
  });

  if (base.tier === "premium" || chatSystem !== "pro") {
    return base;
  }

  const snapshot = await ctx.runQuery(internal.freeOpenAiQuota.getSnapshotInternal, {
    userId: email,
  });
  if (snapshot.remaining > 0) {
    return {
      ...base,
      tier: "premium",
      usingFreeOpenAiQuota: true,
    };
  }

  return base;
}

async function recordAiUsage(
  ctx: ActionCtx,
  args: {
    email: string;
    mode: AiModeId;
    routing: ChatRoutingContext;
    engineResult: ChatEngineResult;
    requestKind: "text_chat" | "image_generation";
    cached: boolean;
    conversationId: string;
  }
) {
  await ctx.runMutation(internal.aiUsageAnalytics.recordAiUsageInternal, {
    userId: args.email,
    providerId: args.engineResult.providerId,
    requestKind: args.requestKind,
    mode: args.mode,
    tier: args.routing.tier,
    latencyMs: args.engineResult.latencyMs ?? 0,
    usedFallback: args.engineResult.usedFallback,
    cached: args.cached,
    usedWebSearch: args.engineResult.usedWebSearch ?? false,
    conversationId: args.conversationId,
  });
}

async function runHybridAiEngine(
  ctx: ActionCtx,
  args: {
    email: string;
    mode: AiModeId;
    query: string;
    systemPrompt: string;
    chatMessages: ReturnType<typeof trimChatMessages>;
    routing: ChatRoutingContext;
    hasAttachments: boolean;
    hasImageAttachment?: boolean;
    imageAttachments?: Array<{ dataUrl?: string }>;
    imageAttachmentsAreHistorical?: boolean;
    priorTurns: Array<{ role: string; content: string }>;
    posterPlan?: ChatPosterPlan;
    conversationId: string;
    quotaReservationId: string;
    subscriptionPlan: string;
    subscriptionExpiresAt?: number | null;
    forceWebSearch?: boolean;
  }
): Promise<
  ChatEngineResult & {
    cached: boolean;
    requestKind: RequestKind;
    usedFreeImageQuota?: boolean;
    freeOpenAiQuotaReservationId?: string;
  }
> {
  const sourceImageUrl = resolveChatImageSourceUrl({
    query: args.query,
    imageAttachments: args.imageAttachments ?? [],
    imageAttachmentsAreHistorical: args.imageAttachmentsAreHistorical,
    history: args.priorTurns,
  });
  const hasEditableImageSource = Boolean(sourceImageUrl);

  const routePlan = buildChatRoutePlan({
    tier: args.routing.tier,
    mode: args.mode,
    query: args.query,
    hasAttachments: args.hasAttachments,
    hasImageAttachment: args.hasImageAttachment,
    hasEditableImageSource,
    chatSystem: args.routing.chatSystem,
  });
  if (args.forceWebSearch && routePlan.requestKind === "text_chat") {
    routePlan.enableWebSearch = true;
  }

  if (
    args.routing.tier === "free" &&
    args.routing.chatSystem === "pro" &&
    routePlan.requestKind === "text_chat" &&
    !args.posterPlan
  ) {
    const exhausted: ChatEngineResult & { cached: boolean; requestKind: RequestKind } = {
      content:
        `You've used all ${process.env.FREE_OPENAI_DAILY_LIMIT ?? "5"} free OpenAI messages for today. ` +
        "Subscribe or buy credits for unlimited Giga3 Pro, or switch to Fast / Smart / Creator free models.",
      providerId: "local_fallback",
      usedFallback: true,
      latencyMs: 0,
      cached: false,
      requestKind: "text_chat",
    };
    return exhausted;
  }

  // Check the hourly abuse limit first. A request rejected here must not
  // consume one of the user's scarce daily free OpenAI messages.
  await ctx.runMutation(internal.aiRateLimit.consumeAiRateLimitInternal, {
    userId: args.email,
    tier: args.routing.tier,
  });

  // Daily OpenAI usage is reserved after cache lookup and committed only
  // once a usable reply has been persisted.
  let freeOpenAiQuotaReserved = false;

  if (args.posterPlan?.kind === "ask") return {
    content: args.posterPlan.content, providerId: "local_fallback", usedFallback: false,
    latencyMs: 0, cached: false, requestKind: "image_generation",
  };
  if (args.posterPlan?.kind === "missing_person") {
    const svg = renderMissingPersonPoster(args.posterPlan);
    const url = await persistImageUrlIfNeeded(ctx, `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`);
    return {
      content: missingPersonPosterReply(args.posterPlan, url),
      providerId: "local_fallback", usedFallback: false,
      latencyMs: 0, cached: false, requestKind: "image_generation",
    };
  }

  if (routePlan.requestKind === "image_generation" || args.posterPlan?.kind === "image") {
    const missingReference = missingChatImageReferenceMessage(args.query, sourceImageUrl);
    if (missingReference) return {
      content: missingReference, providerId: "local_fallback", usedFallback: true,
      latencyMs: 0, cached: false, requestKind: "image_generation",
    };
    const started = Date.now();
    const prompt = args.posterPlan?.prompt ?? resolveChatImagePrompt(args.query, args.priorTurns);
    const orientation = imageAssetOrientation(prompt);
    const imageSize: FalImageSize = orientation === "portrait"
      ? "portrait_4_3" : orientation === "landscape" ? "landscape_4_3" : "square_hd";
    let result: ChatEngineResult & { cached: boolean; requestKind: RequestKind };
    try {
      const image = await generateImageWithFallback({
        prompt: enhanceImageGenerationPrompt(prompt),
        sourceImageUrl,
        imageSize,
      });
      const imageUrl = await persistImageUrlIfNeeded(ctx, image.imageUrl);
      result = {
        content: sourceImageUrl
          ? `Here is your edited image:\n\n${imageUrl}`
          : `Here is your generated image:\n\n${imageUrl}`,
        providerId: image.provider === "openai" ? "openai_image" : image.provider,
        usedFallback: image.provider !== "openai",
        latencyMs: Date.now() - started,
        cached: false,
        requestKind: "image_generation",
      };
    } catch (error) {
      logChatReply("image_generation_failed", {
        conversationId: args.conversationId,
        error: error instanceof Error ? error.message : String(error),
      });
      result = {
        content: "Image generation could not finish. Please try again. No image credits were charged.",
        providerId: "local_fallback",
        usedFallback: true,
        latencyMs: Date.now() - started,
        cached: false,
        requestKind: "image_generation",
      };
    }
    await recordAiUsage(ctx, {
      email: args.email, mode: args.mode, routing: args.routing,
      engineResult: result, requestKind: "image_generation", cached: false,
      conversationId: args.conversationId,
    });
    return result;
  }

  const cacheEligible = args.priorTurns.length === 0 && shouldUseResponseCache({
    hasAttachments: args.hasAttachments,
    queryLength: args.query.length,
  });
  const promptHash = buildPromptCacheKey({
    mode: args.mode,
    tier: args.routing.tier,
    systemPrompt: args.systemPrompt,
    query: args.query,
  });

  if (cacheEligible) {
    const cached = await ctx.runQuery(internal.aiResponseCache.readCachedResponseInternal, {
      promptHash,
    });
    if (cached) {
      const result: ChatEngineResult & { cached: boolean; requestKind: RequestKind } = {
        content: cached.content,
        providerId: cached.providerId,
        usedFallback: false,
        latencyMs: 0,
        cached: true,
        requestKind: "text_chat",
      };
      await recordAiUsage(ctx, {
        email: args.email,
        mode: args.mode,
        routing: args.routing,
        engineResult: result,
        requestKind: "text_chat",
        cached: true,
        conversationId: args.conversationId,
      });
      return result;
    }
  }

  if (args.routing.usingFreeOpenAiQuota && routePlan.requestKind !== "image_generation") {
    const reserved = await ctx.runMutation(internal.freeOpenAiQuota.tryReserveInternal, {
      userId: args.email,
      requestId: args.quotaReservationId,
    });
    if (!reserved.ok) {
      const exhausted: ChatEngineResult & { cached: boolean; requestKind: RequestKind } = {
        content:
          `You've used all ${reserved.snapshot.limit} free OpenAI messages for today. ` +
          "Subscribe or buy credits for unlimited Giga3 Pro, or switch to another model.",
        providerId: "local_fallback",
        usedFallback: true,
        latencyMs: 0,
        cached: false,
        requestKind: "text_chat",
      };
      return exhausted;
    }
    freeOpenAiQuotaReserved = !reserved.alreadyCommitted;
    logChatReply("free_openai_quota_reserved", {
      conversationId: args.conversationId,
      userId: args.email,
      remaining: reserved.snapshot.remaining,
      requestId: args.quotaReservationId,
    });
  }

  const engineResult = await withWorkerTimeout(
    completeChatWithFailover(args.chatMessages, args.routing),
    args.hasAttachments || args.hasImageAttachment
      ? WORKER_IMAGE_TIMEOUT_MS
      : WORKER_TEXT_TIMEOUT_MS,
    "completeChatWithFailover"
  );

  if (cacheEligible && engineResult.providerId !== "local_fallback") {
    await ctx.runMutation(internal.aiResponseCache.writeCachedResponseInternal, {
      promptHash,
      content: engineResult.content,
      providerId: engineResult.providerId,
    });
  }

  await recordAiUsage(ctx, {
    email: args.email,
    mode: args.mode,
    routing: args.routing,
    engineResult,
    requestKind: "text_chat",
    cached: false,
    conversationId: args.conversationId,
  });

  if (freeOpenAiQuotaReserved && engineResult.providerId === "local_fallback") {
    await ctx.runMutation(internal.freeOpenAiQuota.releaseReservationInternal, {
      userId: args.email,
      requestId: args.quotaReservationId,
    });
    freeOpenAiQuotaReserved = false;
  }

  return {
    ...engineResult,
    cached: false,
    requestKind: "text_chat",
    ...(freeOpenAiQuotaReserved
      ? { freeOpenAiQuotaReservationId: args.quotaReservationId }
      : {}),
  };
}

const FALLBACK_REPLY = chatUserFacingMessage(CHAT_ERROR_CODES.ALL_PROVIDERS_FAILED);

/** Clear, honest reply when the user hit the AI rate limit (not a service outage). */
function rateLimitReply(message: string): string {
  return `${message}\n\nYour message was saved. You can also upgrade on the Subscription page or buy credits for higher limits.`;
}

function isRateLimitError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  return err.name === "RateLimitError" || /rate limit/i.test(err.message);
}

/** Background worker — generates the assistant reply after the client gets a fast ack. */
export const processJob = internalAction({
  args: { jobId: v.id("chatReplyJobs") },
  handler: async (ctx, args) => {
    const job = await ctx.runQuery(internal.chatReplyJobs.getJob, {
      jobId: args.jobId,
    });

    if (!job) return;

    if (job.cancelled || job.status === "cancelled") {
      await ctx.runMutation(internal.chatReplyJobs.deleteJob, {
        jobId: args.jobId,
      });
      return;
    }

    if (job.status === "done") {
      await ctx.runMutation(internal.chatReplyJobs.deleteJob, {
        jobId: args.jobId,
      });
      return;
    }

    const workerStarted = Date.now();
    let quotaReplyPersisted = false;
    logChatReply("worker_start", {
      jobId: args.jobId,
      conversationId: job.conversationId,
      userId: job.userId,
      kind: job.kind ?? "reply",
      chatSystem: job.chatSystem ?? null,
      mode: job.mode,
    });

    // Marks processing and reports cancellation in one hop (was two).
    const begin = await ctx.runMutation(internal.chatReplyJobs.beginProcessing, {
      jobId: args.jobId,
    });
    if (begin.cancelled) {
      await ctx.runMutation(internal.chatReplyJobs.deleteJob, {
        jobId: args.jobId,
      });
      return;
    }
    if (!begin.claimed) {
      logChatReply("worker_skip_duplicate", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: job.userId,
      });
      return;
    }

    const email = job.userId;
    const mode = (isValidMode(job.mode) ? job.mode : "general") as AiModeId;
    let attachments = job.attachmentsJson
      ? (JSON.parse(job.attachmentsJson) as ChatCompletionAttachment[])
      : [];

    let hasCurrentImageAttachment = attachments.some(attachment => attachment.kind === "image" && Boolean(attachment.dataUrl));

    const isCancelled = async () => {
      const fresh = await ctx.runQuery(internal.chatReplyJobs.getJob, {
        jobId: args.jobId,
      });
      return !fresh || fresh.cancelled || fresh.status === "cancelled";
    };

    try {
      if (begin.cancelled) {
        return;
      }

      // Conversation, bounded history, recap and user in ONE round trip.
      const context = await ctx.runQuery(internal.platform.loadReplyContextInternal, {
        jobId: args.jobId,
        historyLimit: needsExtendedPosterHistory(job.content)
          ? Math.max(POSTER_REDESIGN_HISTORY_LIMIT + 1, replyHistoryLimit())
          : replyHistoryLimit(),
      });
      const conv = context?.conversation;
      if (!context || !conv) {
        throw new Error("Conversation not found");
      }
      const history = context.history;
      const targetUserMessage = [...history].reverse().find(message =>
        message.role === "user" && message.content === job.content && message.createdAt <= job.createdAt
      );
      const priorTurns = targetUserMessage
        ? history.slice(0, history.indexOf(targetUserMessage))
        : history.filter(message => message.createdAt < job.createdAt);
      const segmentRecap = context.segmentRecap;

      // Follow-ups like "explain that diagram" often omit a re-upload. Reuse the
      // latest vision payloads stored on the conversation (jobs are deleted after reply).
      if (!attachments.some((a) => a.kind === "image" && a.dataUrl)) {
        const VISION_FOLLOWUP_TTL_MS = 45 * 60 * 1000;
        const storedAt = conv.lastVisionAttachmentsAt ?? 0;
        if (
          conv.lastVisionAttachmentsJson &&
          storedAt <= (targetUserMessage?.createdAt ?? job.createdAt) &&
          Date.now() - storedAt <= VISION_FOLLOWUP_TTL_MS
        ) {
          try {
            const prior = JSON.parse(
              conv.lastVisionAttachmentsJson
            ) as ChatCompletionAttachment[];
            const images = prior.filter(
              (a) => a.kind === "image" && Boolean(a.dataUrl)
            );
            if (images.length > 0) {
              attachments = [...attachments, ...images.slice(0, 2)];
              // Replacement jobs can omit attachmentsJson. Match the original
              // user turn, not the replacement job's later creation time.
              hasCurrentImageAttachment = isChatImageUploadForMessage({
                storedAt, messageCreatedAt: targetUserMessage?.createdAt,
              });
            }
          } catch {
            /* ignore corrupt JSON */
          }
        }
      }

      const last = history[history.length - 1];
      if (
        last?.role === "assistant" &&
        last.createdAt >= job.createdAt &&
        job.kind !== "regenerate"
      ) {
        await ctx.runMutation(internal.chatReplyJobs.markJobStatus, {
          jobId: args.jobId,
          status: "done",
        });
        return;
      }

      const refreshedUser = context.user;
      logChatReply("worker_context_loaded", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        historyCount: history.length,
        contextMs: Date.now() - workerStarted,
      });
      await ctx.runMutation(internal.chatReplyJobs.touchJobActivity, {
        jobId: args.jobId,
      });

      const qualityContext = prepareAnswerQualityContext({
        mode,
        query: job.content,
        attachments,
        history: history.map((turn) => ({
          role: turn.role,
          content: turn.content,
        })),
      });

      const writingCraft = hasWritingCraftIntent(job.content);
      const popularityLimit = attachments.length === 0 && !writingCraft
        ? blogPopularityLimit(job.content)
        : null;
      let blogPopularityReply: string | null = null;
      if (popularityLimit !== null) {
        const counts = await ctx.runQuery(api.blogStats.getStatsBatch, {
          slugs: publishedBlogSlugs,
        }).catch(() => null);
        blogPopularityReply = formatBlogPopularity(counts, popularityLimit);
      }

      const matchedBlogPosts = matchGiga3BlogPosts(job.content);
      const blogContextBlock = formatGiga3BlogContextBlock(matchedBlogPosts);

      const systemPromptBase =
        getSystemPrompt(mode) +
        chatSystemStyleAddon(job.chatSystem) +
        responseDetailStyleAddon(job.responseDetail, job.content) +
        buildInterestSystemAddon(parseInterestProfile(refreshedUser?.interestProfile)) +
        "\n\n" +
        qualityContext.systemPromptAddon +
        (blogContextBlock ? `\n\n${blogContextBlock}` : "");

      let systemPrompt =
        systemPromptBase +
        "\n\n" +
        buildChatSubscriptionGuidanceAddon({
          subscriptionPlan: refreshedUser?.subscriptionPlan,
          subscriptionExpiresAt: refreshedUser?.subscriptionExpiresAt,
          credits: refreshedUser?.credits,
          query: job.content,
        });
      const ageAccess = await ctx.runQuery(internal.childSafety.getAgeAccessInternal, {
        email,
      });
      if (ageAccess.requiresChildAiMode) {
        systemPrompt += `\n\n${CHILD_AI_SYSTEM_ADDENDUM}`;
      }
      const personaAddon = ageAccess.requiresChildAiMode
        ? ""
        : personaSystemPromptAddon(job.personaId);
      if (personaAddon) {
        systemPrompt += `\n\n${personaAddon}`;
      }
      if (segmentRecap) {
        systemPrompt += `\n\n${segmentRecap}`;
      }

      let liveWebSources: import("./liveWeb/types").LiveWebSource[] = [];
      let citationSources: import("./liveWeb/types").LiveWebSource[] | null = null;
      let liveWebProviderId: string | null = null;
      let liveWebUsed = false;
      let liveWebBasis = responseBasisForCapability("general", false);
      let verificationMetadata:
        | import("./liveWeb/types").LiveWebVerificationMetadata
        | undefined;
      let newsEvidenceContext: NewsEvidenceContext | null = null;

      const hasImageAttachment = attachments.some((a) => a.kind === "image");
      const posterPlan = planChatPoster({
        query: job.content,
        images: attachments.filter(a => a.kind === "image"),
        historicalImages: !hasCurrentImageAttachment,
        uploadAt: conv.lastVisionAttachmentsAt,
        history: priorTurns,
      });
      const imageGenerationRequest = Boolean(posterPlan) || classifyRequestKind(job.content, mode, {
        hasImageAttachment: hasCurrentImageAttachment,
        hasEditableImageSource: Boolean(resolveChatImageSourceUrl({
          query: job.content,
          imageAttachmentsAreHistorical: !hasCurrentImageAttachment,
          imageAttachments: attachments.filter(attachment => attachment.kind === "image"),
          history: priorTurns,
        })),
      }) === "image_generation";
      const hasVideoAttachment = attachments.some((a) =>
        isVideoAttachment(a.mimeType, a.name)
      );
      const researchCapability = resolveResearchCapability({
        explicit: job.researchCapability,
        query: job.content,
        liveWebEnabled: Boolean(job.liveWeb),
        hasImageAttachment,
      }) as ResearchCapabilityId;
      const infoRequestMode = classifyInformationRequest(job.content);
      if (infoRequestMode === "answer_from_user_context") {
        systemPrompt += `\n\n${USER_PROVIDED_CONTENT_GUIDANCE}`;
      }

      const requestedGrounding =
        queryContainsPublicUrl(job.content) ||
        job.researchCapability === "live_web" ||
        researchCapability === "deep_research" ||
        (researchCapability === "live_web" && userRequestedSources(job.content));
      const allowResearch = blogPopularityReply === null && (!writingCraft || requestedGrounding);
      const capabilityPrompt = !allowResearch
        ? ""
        : researchSystemPromptAddon(researchCapability);
      if (capabilityPrompt && infoRequestMode !== "answer_from_user_context") {
        systemPrompt += `\n\n${capabilityPrompt}`;
      }

      const mediaCapability = resolveMediaCapability({
        query: job.content,
        hasImageAttachment,
        hasVideoAttachment,
      });
      const mediaPrompt = mediaSystemPromptAddon(mediaCapability, {
        hasImageAttachment,
        hasVideoAttachment,
      });
      if (mediaPrompt) {
        systemPrompt += `\n\n${mediaPrompt}`;
      }

      const shouldResearch =
        allowResearch && shouldRunLiveWebResearch(researchCapability);
      const needsLiveWeb =
        !posterPlan &&
        allowResearch &&
        queryNeedsLiveWeb({
          query: job.content,
          capability: researchCapability,
          mode,
          hasImageAttachment,
        });

      let liveWebSkippedReason: string | null = null;

      if (needsLiveWeb) {
        systemPrompt += isNewsCapability(researchCapability)
          ? "\n\nAnswer this news request from retrieved public sources. If evidence is insufficient, say so clearly and do not invent headlines."
          : "\n\nUse retrieved evidence relevant to the user's exact request. Distinguish pages you read from search snippets. If a requested page could not be read, say so and do not infer its contents.";
      }

      if (
        needsLiveWeb &&
        isLiveWebEnabled() &&
        (!hasImageAttachment ||
          researchCapability === "verify_image" ||
          researchCapability === "fact_check")
      ) {
        try {
          await ctx.runMutation(internal.liveWebRateLimit.consumeLiveWebRateLimitInternal, {
            userId: email,
          });
        } catch (rateErr) {
          if (isRateLimitError(rateErr)) {
            liveWebSkippedReason =
              rateErr instanceof Error
                ? rateErr.message
                : "Live web rate limit reached.";
          } else {
            throw rateErr;
          }
        }

        if (liveWebSkippedReason) {
          systemPrompt += `\n\nLive web is temporarily unavailable (${liveWebSkippedReason}). Answer using Giga3 AI knowledge. If the user asked for today's news or live scores, say you cannot verify the very latest information right now.`;
        } else if (job.liveWebMode === "actions") {
          const proposal = proposeWebAction(job.content);
          const actionReply =
            proposal.blockedReason ??
            "Web Actions require explicit confirmation. No browser automation was performed.";
          await ctx.runMutation(internal.platform.appendMessage, {
            conversationId: job.conversationId,
            userId: email,
            role: "assistant",
            content: actionReply,
            metadataJson: JSON.stringify({
              basis: "knowledge",
              sources: [],
              webActionsLog: [
                {
                  action: proposal.description,
                  timestamp: Date.now(),
                  status: proposal.blockedReason ? "blocked" : "unsupported",
                },
              ],
            }),
          });
          await ctx.runMutation(internal.chatReplyJobs.markJobStatus, {
            jobId: args.jobId,
            status: "done",
          });
          return;
        } else {
        const research = await runWebResearch({
          query: job.content,
          researchCapability,
          onProgress: async (stage) => {
            await ctx.runMutation(internal.chatReplyJobs.updateLiveWebProgress, {
              jobId: args.jobId,
              liveWebProgress: stage,
            });
          },
        });
        await ctx.runMutation(internal.chatReplyJobs.touchJobActivity, {
          jobId: args.jobId,
        });
        liveWebSources = research.sources;
        if (researchCapability === "deep_research" || (researchCapability === "live_web" && userRequestedSources(job.content))) {
          citationSources = research.sources.slice();
        }
        liveWebProviderId = research.providerId;
        liveWebUsed = research.usedLiveSearch || research.sources.length > 0;
        liveWebBasis = responseBasisForCapability(researchCapability, liveWebUsed);
        newsEvidenceContext = research.newsEvidence ?? null;

        if (
          researchCapability === "fact_check" ||
          researchCapability === "verify_image"
        ) {
          try {
            const verification = await verifyChatClaim({
              claim: job.content,
              context: research.contextBlock || undefined,
              imageNote:
                researchCapability === "verify_image"
                  ? "User attached an image containing a claim to verify."
                  : undefined,
            });
            verificationMetadata = {
              verdict: verification.verdict,
              confidence: verification.confidence,
              summary: verification.summary,
            };
            liveWebSources = mergeLiveWebSources(
              liveWebSources,
              verification.trustedSources.map((source) => ({
                title: source.title,
                uri: source.uri,
                domain: source.uri.includes("://")
                  ? new URL(source.uri).hostname.replace(/^www\./i, "")
                  : source.uri,
                accessedAt: verification.checkedAt,
              }))
            );
            liveWebUsed = true;
            liveWebBasis = "fact_checked";
            systemPrompt += `\n\n${formatVerificationContextBlock(verification)}`;
          } catch (verifyErr) {
            systemPrompt += `\n\nFact verification note: ${
              verifyErr instanceof Error
                ? verifyErr.message
                : "Verification is temporarily unavailable."
            }`;
          }
        }

        if (research.contextBlock) {
          systemPrompt += `\n\n${research.contextBlock}`;
        }
        if (citationSources?.length) {
          systemPrompt += `\n\n${researchCitationContext(citationSources)}`;
        }
        if (research.warnings.length) {
          systemPrompt += `\n\nLive web notes:\n${research.warnings.join("\n")}`;
        }
        systemPrompt +=
          "\n\nCite only sources that support the requested answer. Include publication dates when available and relevant. Keep unrelated results out of the answer.";
        }
      } else if (needsLiveWeb && !isLiveWebEnabled()) {
        systemPrompt += `\n\n${liveSearchUnavailableNewsFallback(researchCapability)}`;
        if (isNewsCapability(researchCapability)) {
          newsEvidenceContext = buildNewsEvidencePackage({
            query: job.content,
            capability: researchCapability,
            sources: [],
            pagesReadUrls: [],
            warnings: ["Live web disabled"],
            liveSearchUsed: false,
            retrievalFailed: true,
          });
        }
      } else if (
        shouldResearch &&
        isNewsCapability(researchCapability) &&
        !liveWebUsed &&
        infoRequestMode !== "answer_from_user_context"
      ) {
        systemPrompt += `\n\n${liveSearchUnavailableNewsFallback(researchCapability)}`;
        newsEvidenceContext = buildNewsEvidencePackage({
          query: job.content,
          capability: researchCapability,
          sources: [],
          pagesReadUrls: [],
          warnings: ["Live web search unavailable"],
          liveSearchUsed: false,
          retrievalFailed: true,
        });
      }

      if (isLiveNewsEnabled() && needsLiveWeb) {
        const briefingCategories =
          researchCapability === "ghana_news" || researchCapability === "breaking_news"
            ? ["ghana"]
            : undefined;
        const briefing = await ctx.runQuery(internal.liveNewsInternal.getBriefingInternal, {
          categories: briefingCategories,
        });
        if (briefing) {
          systemPrompt += `\n\n${briefing}`;
        } else if (briefingCategories) {
          systemPrompt +=
            "\n\nGhana headline cache is warming. Use live web results only — do not invent Ghana news.";
        }
      }

      const chatMessages = trimChatMessages([
        { role: "system" as const, content: systemPrompt },
        ...toRetrievalSystemMessage(qualityContext),
        ...priorTurns.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
        {
          role: "user" as const,
          content: attachments.length
            ? buildMultimodalPrompt(job.content, attachments)
            : job.content,
          ...(attachments.length ? { attachments } : {}),
        },
      ]);

      const routing = await resolveRoutingContext(
        ctx,
        email,
        refreshedUser ?? { subscriptionPlan: "free" },
        mode,
        job.content,
        job.chatSystem
      );

      logChatReply("worker_routing", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        tier: routing.tier,
        chatSystem: routing.chatSystem ?? null,
        providerPlan: routing.tier === "premium" ? "openai_first" : "gemini_first",
      });

      const started = Date.now();
      const jobBudgetMs = chatJobProcessingBudgetMs({
        hasImageAttachment: hasImageAttachment || imageGenerationRequest,
      });
      const remainingBudgetMs = Math.max(
        WORKER_TEXT_TIMEOUT_MS,
        jobBudgetMs - (Date.now() - workerStarted)
      );
      const engineResult: Awaited<ReturnType<typeof runHybridAiEngine>> =
        blogPopularityReply !== null
          ? {
              content: blogPopularityReply,
              providerId: "local_fallback",
              usedFallback: false,
              latencyMs: 0,
              cached: false,
              requestKind: "text_chat",
            }
          : await withWorkerTimeout(
            runHybridAiEngine(ctx, {
              email,
              mode,
              query: job.content,
              systemPrompt,
              chatMessages,
              routing,
              hasAttachments: attachments.length > 0,
              hasImageAttachment: hasCurrentImageAttachment,
              imageAttachmentsAreHistorical: !hasCurrentImageAttachment,
              priorTurns,
              posterPlan,
              imageAttachments: attachments
                .filter((a) => a.kind === "image")
                .map((a) => ({ dataUrl: a.dataUrl })),
              conversationId: job.conversationId,
              quotaReservationId: String(args.jobId),
              subscriptionPlan: refreshedUser?.subscriptionPlan ?? "free",
              subscriptionExpiresAt: refreshedUser?.subscriptionExpiresAt,
              forceWebSearch: Boolean(
                needsLiveWeb && isLiveWebEnabled() && !liveWebSkippedReason
              ),
            }),
            Math.min(
              hasImageAttachment || imageGenerationRequest
                ? WORKER_IMAGE_TIMEOUT_MS
                : WORKER_TEXT_TIMEOUT_MS,
              remainingBudgetMs
            ),
            "runHybridAiEngine"
          );
      await ctx.runMutation(internal.chatReplyJobs.touchJobActivity, {
        jobId: args.jobId,
      });
      const latencyMs = engineResult.latencyMs ?? Date.now() - started;

      logChatReply("worker_provider_done", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        providerId: engineResult.providerId,
        tier: routing.tier,
        latencyMs,
        cached: engineResult.cached,
        usedFallback: engineResult.usedFallback,
      });

      if (await isCancelled()) {
        await ctx.runMutation(internal.chatReplyJobs.markJobStatus, {
          jobId: args.jobId,
          status: "cancelled",
        });
        return;
      }

      // Image generations already returned the finished asset URL — skip the
      // answer-quality/auto-visual augmentation (it would append a broken
      // Mermaid block wrapping the image URL and redundant visual specs).
      if (needsLiveWeb && engineResult.requestKind !== "image_generation") {
        const absorbed = newsEvidenceWithGrounding({
          query: job.content,
          capability: researchCapability,
          existing: newsEvidenceContext,
          researchSources: liveWebSources,
          groundingSources: engineResult.groundingSources ?? [],
        });
        newsEvidenceContext = absorbed.evidence;
        liveWebSources = absorbed.sources;
        if ((engineResult.groundingSources?.length ?? 0) > 0) {
          liveWebUsed = true;
          liveWebBasis = responseBasisForCapability(
            researchCapability === "general" ? "current_news" : researchCapability,
            true
          );
        }
      }

      let assistantContent: string;
      let qualityReport: ReturnType<typeof validateAnswerQuality>["report"] | null = null;
      if (blogPopularityReply !== null || engineResult.requestKind === "image_generation") {
        assistantContent = engineResult.content;
      } else {
        const validated = validateAnswerQuality({
          answer: citationSources ? resolveResearchCitations(engineResult.content, citationSources) : engineResult.content,
          researchCitationSources: citationSources ?? undefined,
          context: qualityContext,
          newsEvidence: newsEvidenceContext,
        });
        assistantContent = validated.content;
        if (citationSources && hasLongEvidenceOverlap(assistantContent, citationSources)) {
          assistantContent += "\n\nOriginality note: Some wording closely matches retrieved material. Review quotations, attribution and reuse permissions before publishing.";
        }
        qualityReport = validated.report;
      }

      const outputHits = scanTextForSafetyHits(assistantContent);
      if (shouldBlockUnsafeContent(outputHits, ageAccess.category)) {
        assistantContent = UNSAFE_OUTPUT_FALLBACK_MESSAGE;
        qualityReport = null;
      }

      // Ordinary text chat is credit-free. Capture image credits with the reply write.
      const chargedAi = engineResult.providerId !== "local_fallback";

      // Persist FIRST — this is the moment the user sees the answer. Duplicate
      // protection happens inside the same transaction as the write.
      const persisted = await ctx.runMutation(internal.platform.appendAssistantReplyIfMissing, {
        conversationId: job.conversationId,
        userId: email,
        content: assistantContent,
        since: job.createdAt,
        imageCreditReference: chargedAi && engineResult.requestKind === "image_generation" &&
          engineResult.providerId !== "policy" ? String(args.jobId) : undefined,
        metadataJson:
          needsLiveWeb && isLiveWebEnabled()
            ? (() => {
                const allSources = mergeLiveWebSources(
                  liveWebSources,
                  engineResult.groundingSources ?? []
                );
                const displaySources = prepareSourcesForUserPresentation(
                  allSources,
                  job.content,
                  researchCapability
                );
                return buildLiveWebMetadata({
                  sources: displaySources,
                  usedLiveWeb:
                    liveWebUsed ||
                    Boolean(engineResult.usedWebSearch) ||
                    (engineResult.groundingSources?.length ?? 0) > 0,
                  providerId: liveWebProviderId,
                  basis: liveWebBasis,
                  researchCapability,
                  verification: verificationMetadata,
                  sourcesChecked: allSources.length || undefined,
                });
              })()
            : undefined,
      });
      quotaReplyPersisted = true;
      const quotaReservationId = (engineResult as ChatEngineResult & {
        freeOpenAiQuotaReservationId?: string;
      }).freeOpenAiQuotaReservationId;
      if (quotaReservationId) {
        await ctx.runMutation(internal.freeOpenAiQuota.commitReservationInternal, {
          userId: email,
          requestId: quotaReservationId,
        });
        logChatReply("free_openai_quota_committed", {
          conversationId: job.conversationId,
          userId: email,
          requestId: quotaReservationId,
        });
      }

      logChatReply("worker_reply_persisted", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        written: persisted.written,
        totalMs: Date.now() - workerStarted,
        providerMs: latencyMs,
      });

      if (qualityReport) {
        recordQualityObservation(qualityReport);
        // Analytics only — after the reply is visible.
        await ctx.runMutation(internal.qualityDashboard.recordResponseMetric, {
          responseMode: qualityReport.responseMode,
          confidenceLabel: qualityReport.confidenceLabel,
          citationCount: qualityReport.citationCount,
          verificationVisible: qualityReport.verificationVisible,
          verificationPassed: !hasHallucinationRisk(qualityReport.flags),
          hasHallucinationRisk: hasHallucinationRisk(qualityReport.flags),
        });
      }

      if (!persisted.written) {
        logChatReply("worker_skip_duplicate_reply", {
          jobId: args.jobId,
          conversationId: job.conversationId,
          userId: email,
        });
      } else {
        // Notify when the user is away — bumps installed PWA launcher badge.
        if (engineResult.providerId !== "local_fallback") {
          const isImage = engineResult.requestKind === "image_generation";
          const chatUrl = `/chat/?c=${encodeURIComponent(job.conversationId)}`;
          const preview = assistantContent.replace(/\s+/g, " ").trim().slice(0, 120);
          await ctx.scheduler.runAfter(
            0,
            internal.pushNotificationDispatch.dispatchPushNotification,
            {
              recipientId: email,
              category: "generation",
              title: isImage ? "Image ready" : "AI reply ready",
              body: preview || (isImage ? "Your generated image is ready." : "Your Giga3 reply is ready."),
              url: chatUrl,
              tag: `generation-chat-${args.jobId}`,
              badgeIncrement: 1,
            }
          );
          await ctx.runMutation(internal.platformNotifications.createNotificationInternal, {
            userId: email,
            category: "ai_task",
            title: isImage ? "Image ready" : "AI reply ready",
            body: preview || job.content.slice(0, 120),
            href: chatUrl,
          });
        }
      }


      await ctx.runMutation(internal.platformStatsRecorder.recordAiRequestInternal, {
        latencyMs,
        failed: false,
      });

      const title =
        conv.title === "New chat" || conv.title.endsWith("…")
          ? job.content.slice(0, 48).trim() + (job.content.length > 48 ? "…" : "")
          : conv.title;

      if (title !== conv.title) {
        await ctx.runMutation(internal.platform.updateConversationTitleInternal, {
          conversationId: job.conversationId,
          title,
        });
      }

      await ctx.runMutation(internal.chatReplyJobs.markJobStatus, {
        jobId: args.jobId,
        status: "done",
      });

      logChatReply("worker_done", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        durationMs: Date.now() - workerStarted,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      try {
        if (quotaReplyPersisted) {
          // The answer is already visible: retry commit rather than refunding
          // the allowance after a transient commit/analytics failure.
          await ctx.runMutation(internal.freeOpenAiQuota.commitReservationInternal, {
            userId: job.userId,
            requestId: String(args.jobId),
          });
          logChatReply("free_openai_quota_commit_retried", {
            conversationId: job.conversationId,
            userId: job.userId,
            requestId: String(args.jobId),
          });
        } else {
          await ctx.runMutation(internal.freeOpenAiQuota.releaseReservationInternal, {
            userId: job.userId,
            requestId: String(args.jobId),
          });
          logChatReply("free_openai_quota_released", {
            conversationId: job.conversationId,
            userId: job.userId,
            requestId: String(args.jobId),
            error: message,
          });
        }
      } catch (quotaRecoveryErr) {
        console.error("[chatReplyWorker] quota reservation recovery failed:", quotaRecoveryErr);
      }
      logChatReply("worker_failed", {
        jobId: args.jobId,
        conversationId: job.conversationId,
        userId: email,
        error: message,
        durationMs: Date.now() - workerStarted,
      });
      console.error("[chatReplyWorker] failed:", err);
      if (!(await isCancelled())) {
        await ctx.runMutation(internal.platform.appendAssistantReplyIfMissing, {
          conversationId: job.conversationId,
          userId: email,
          content: isRateLimitError(err) ? rateLimitReply(message) : FALLBACK_REPLY,
          since: job.createdAt,
        });
        await ctx.runMutation(internal.chatReplyJobs.markJobStatus, {
          jobId: args.jobId,
          status: "failed",
        });
        await ctx.runMutation(internal.platformStatsRecorder.recordAiRequestInternal, {
          failed: true,
        });
      }
    } finally {
      await ctx.runMutation(internal.chatReplyJobs.deleteJob, {
        jobId: args.jobId,
      });
    }
  },
});
