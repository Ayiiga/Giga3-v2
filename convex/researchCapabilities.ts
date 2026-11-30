/**
 * Research capability routing — shared detection and query shaping for
 * Live Web, current news, fact-check, and deep research modes.
 */
import { extractUrlsFromText } from "./liveWeb/liveWebSecurity";

/** True when the user pasted at least one valid public http(s) URL. */
export function queryContainsPublicUrl(query: string): boolean {
  return extractUrlsFromText(query.trim()).length > 0;
}

export const RESEARCH_CAPABILITY_IDS = [
  "general",
  "live_web",
  "current_news",
  "ghana_news",
  "africa_news",
  "world_news",
  "technology",
  "business",
  "education",
  "sports",
  "entertainment",
  "science",
  "politics",
  "breaking_news",
  "fact_check",
  "verify_image",
  "deep_research",
  "startup_funding",
] as const;

export type ResearchCapabilityId = (typeof RESEARCH_CAPABILITY_IDS)[number];

export type VerificationVerdict =
  | "confirmed"
  | "partially_true"
  | "misleading"
  | "false"
  | "insufficient_evidence"
  | "developing";

export type NewsStatusLabel = "verified" | "developing" | "unverified" | "disputed";

export type ResponseBasis =
  | "ai_knowledge"
  | "live_web"
  | "current_news"
  | "fact_checked"
  | "device_location";

const NEWS_CAPABILITIES = new Set<ResearchCapabilityId>([
  "current_news",
  "ghana_news",
  "africa_news",
  "world_news",
  "technology",
  "business",
  "education",
  "sports",
  "entertainment",
  "science",
  "politics",
  "breaking_news",
]);

const TIME_SENSITIVE_RE =
  /\b(today|tonight|yesterday|this week|this month|this year|latest|current|recent|breaking|just now|right now|as of now|news|headlines|now|202[4-9]|stock price|weather|score|election|who is (the )?president|regulation|law passed|match result|final score)\b/i;

/** News lookup phrasing that includes "announcement" — not user-pasted notices. */
const NEWS_ANNOUNCEMENT_LOOKUP_RE =
  /\b(latest|recent|current|new|today'?s?|breaking)\b[\s\S]{0,24}\bannouncement\b/i;

const GHANA_NEWS_RE =
  /\b(ghana(?:ian)?\s+(?:news|headlines|updates|politics)|news (?:in|from|about) ghana|(?:happening|going on|situation|updates?)\s+(?:in|across|around)\s+ghana|accra|kumasi|tamale|tema|black stars|parliament of ghana|mahama|akufo-addo|graphic online|myjoyonline|ghanaweb|citinewsroom|citi fm|joy news|daily graphic)\b/i;

/** Time-sensitive signals other than the word "today" by itself. */
const TIME_SENSITIVE_BESIDES_TODAY_RE =
  /\b(tonight|yesterday|this week|this month|this year|latest|current|recent|breaking|just now|right now|as of now|news|headlines|now|202[4-9]|stock price|weather|score|election|who is (the )?president|regulation|law passed|match result|final score)\b/i;

/** Search-query bias only. The full registry is too long for one site: OR query. */
const GHANA_SEARCH_DOMAINS = [
  "graphic.com.gh",
  "myjoyonline.com",
  "citinewsroom.com",
  "ghanaweb.com",
  "gna.org.gh",
  "3news.com",
] as const;

const OTHER_COUNTRY_RE =
  /\b(nepal|nigeria|kenya|uganda|tanzania|south africa|united states|united kingdom|uk|usa|india|china|france|germany)\b/i;

const BREAKING_NEWS_RE =
  /\b(breaking news|just broke|developing story|news flash|urgent:?|live updates?)\b/i;

const FACT_CHECK_RE =
  /\b(fact[- ]?check|verify (this )?(claim|news|screenshot|image|photo|post|tweet)|is this (?:news )?(true|real|fake|genuine|accurate)|true or false|fake news|misinformation|disinformation|debunk|did this (happen|really)|authentic or (fake|misinformation))\b/i;

const VERIFY_IMAGE_RE =
  /\b(verify (this )?(image|screenshot|photo|picture|meme|post)|is this (screenshot|image|photo) (real|fake|genuine)|check (this )?(image|screenshot))\b/i;

const LOCATION_INTENT_RE =
  /\b(where am i|what('s| is) my location|my (current )?location|where do i live|locate me)\b/i;

import { GHANA_NEWS_SOURCE_HINTS } from "./newsEvidence/sourceRegistry";
import {
  classifyInformationRequest,
  detectAnswerFromUserContextIntent,
  type InformationRequestMode,
} from "./newsEvidence/userContextRouting";

export { GHANA_NEWS_SOURCE_HINTS };
export type { InformationRequestMode };
export {
  classifyInformationRequest,
  detectAnswerFromUserContextIntent,
  hasSubstantiveUserProvidedContent,
  USER_PROVIDED_CONTENT_GUIDANCE,
} from "./newsEvidence/userContextRouting";

export function isValidResearchCapability(
  value: string | undefined | null
): value is ResearchCapabilityId {
  return (
    typeof value === "string" &&
    (RESEARCH_CAPABILITY_IDS as readonly string[]).includes(value)
  );
}

export function isNewsCapability(id: ResearchCapabilityId): boolean {
  return NEWS_CAPABILITIES.has(id);
}

const CAREER_EDUCATION_RE =
  /\b(mphil|m\.phil|phd|bsc|msc|mba|degree|programme|program|major|speciali[sz]e|career|job market|marketable|all[- ]weather|which one|which is better|pros and cons|opportunities in|data science|statistics|university|tertiary|postgraduate)\b/i;

/** Career guidance and academic program comparisons — use live web, not high-stakes verification UI. */
export function shouldEnableCareerOrEducationResearch(query: string): boolean {
  const q = query.trim();
  if (!q || isConversationalChatQuery(q)) return false;
  if (detectAnswerFromUserContextIntent(q)) return false;
  return CAREER_EDUCATION_RE.test(q);
}

export function shouldAutoEnableLiveWeb(query: string): boolean {
  const q = query.trim();
  if (!q) return false;
  if (detectAnswerFromUserContextIntent(q)) return false;
  if (isBareGhanaTodayMention(q)) return false;
  if (/\bannouncement\b/i.test(q)) {
    if (NEWS_ANNOUNCEMENT_LOOKUP_RE.test(q)) return true;
    // "Is this announcement still current?" — verification, not pasted-notice context.
    if (
      /\bis this\b[\s\S]{0,48}\b(current|genuine|real|legitimate|accurate|true|official|valid)\b/i.test(
        q
      )
    ) {
      return TIME_SENSITIVE_RE.test(q);
    }
    return false;
  }
  return TIME_SENSITIVE_RE.test(q);
}

export function detectGhanaNewsIntent(query: string): boolean {
  return GHANA_NEWS_RE.test(query.trim());
}

/**
 * A Ghana mention plus "today" with no news or current-events wording.
 * "I visited Ghana today" must not open Ghana news search.
 */
function isBareGhanaTodayMention(query: string): boolean {
  const q = query.trim();
  if (!/\bghana(?:ian)?\b/i.test(q) || !/\btoday\b/i.test(q)) return false;
  if (
    detectCurrentEventsIntent(q) ||
    detectGhanaNewsIntent(q) ||
    detectBreakingNewsIntent(q)
  ) {
    return false;
  }
  if (TIME_SENSITIVE_BESIDES_TODAY_RE.test(q)) return false;
  if (
    /\b(figures|inflation|economy|happening|situation|updates?|headlines|latest|breaking|news)\b/i.test(
      q
    )
  ) {
    return false;
  }
  return true;
}

export function detectBreakingNewsIntent(query: string): boolean {
  return BREAKING_NEWS_RE.test(query.trim());
}

const CURRENT_EVENTS_RE =
  /\b(what(?:'s|\s+is)\s+(?:happening|going on)|what\s+happened|status\s+of|update\s+on|situation\s+in|developments\s+in)\b/i;

export function detectCurrentEventsIntent(query: string): boolean {
  const q = query.trim();
  if (CURRENT_EVENTS_RE.test(q)) return true;
  if (
    /\b(ghana|nepal|africa|world|country|countries)\b/i.test(q) &&
    /\b(happening|going on|situation|update|news|developments)\b/i.test(q)
  ) {
    return true;
  }
  return false;
}

/** Headline/news lookup — not fact-check verification (handled separately). */
export function detectNewsRetrievalIntent(query: string): boolean {
  const q = query.trim();
  if (isBareGhanaTodayMention(q)) return false;
  if (detectCurrentEventsIntent(q)) return true;
  if (detectGhanaNewsIntent(q) || detectBreakingNewsIntent(q)) return true;
  if (
    /\bghana\b/i.test(q) &&
    /\b(latest|today|current|breaking|figures|inflation|economy|news|headlines)\b/i.test(q)
  ) {
    return true;
  }
  return (
    /\b(latest|current|today'?s?|recent|breaking)\b[\s\S]{0,32}\bnews\b/i.test(q) ||
    /\bnews (today|update|updates|headlines|briefing)\b/i.test(q) ||
    /\b(headlines|what(?:'s| is) (?:in|on) the news)\b/i.test(q)
  );
}

const STARTUP_FUNDING_INTENT_RE = /\b(funding|fundraise|fundraising|grant|grants|accelerator|incubator|investor|investment|venture capital|seed capital|startup competition|innovation challenge|pitch competition|non[- ]dilutive|capital raise)\b/i;

/** Funding requests are research tasks, not requests for generic funding-monitoring software. */
export function detectStartupFundingIntent(query: string): boolean {
  const q = query.trim();
  if (!STARTUP_FUNDING_INTENT_RE.test(q)) return false;
  return /monitor|track|find|search|look for|identify|apply|eligible|opportunit|funding for|grants? for|who funds|funding status|funding rounds|raised funding|funding sources/i.test(q);
}
export function detectFactCheckIntent(query: string): boolean {
  return FACT_CHECK_RE.test(query.trim());
}

export function detectVerifyImageIntent(
  query: string,
  hasImageAttachment: boolean
): boolean {
  if (hasImageAttachment && VERIFY_IMAGE_RE.test(query.trim())) return true;
  if (hasImageAttachment && FACT_CHECK_RE.test(query.trim())) return true;
  return false;
}

export function detectLocationIntent(query: string): boolean {
  return LOCATION_INTENT_RE.test(query.trim());
}

/** Greetings and small talk — skip live web even when a news persona is active. */
const CONVERSATIONAL_GREETING_RE =
  /^(hi|hello|hey|yo|hiya|good\s+(morning|afternoon|evening|night)|thanks?|thank\s+you|ok(?:ay)?|please|help|how\s+are\s+you|what(?:'s|\s+is)\s+up)[\s!.,?]*$/i;

export function isConversationalChatQuery(query: string): boolean {
  const q = query.trim();
  if (!q || q.length > 96) return false;
  // Short current-events questions ("What is happening in Ghana") have no
  // question mark and used to be treated as small talk.
  if (
    detectCurrentEventsIntent(q) ||
    detectNewsRetrievalIntent(q) ||
    detectGhanaNewsIntent(q) ||
    detectBreakingNewsIntent(q) ||
    detectFactCheckIntent(q)
  ) {
    return false;
  }
  if (CONVERSATIONAL_GREETING_RE.test(q)) return true;
  // Capability questions without a topic need a conversation, not a paid lookup.
  if (/^(?:(?:can|could|would|will) you (?:please )?(?:help|assist) me with (?:my )?research|can you (?:do|help with) research|i need help with (?:my )?research|help me with (?:my )?research)[\s!.,?]*$/i.test(q)) return true;
  if (q.length <= 28 && !TIME_SENSITIVE_RE.test(q) && !/\?/.test(q)) {
    return /^[\p{L}\p{N}\s'.,!-]+$/u.test(q);
  }
  return false;
}

function mentionsGhanaPlace(query: string): boolean {
  return /\b(ghana(?:ian)?|accra|kumasi|tamale|tema|black stars)\b/i.test(query);
}

/**
 * Current-events and headline lookups get a news capability so live search,
 * Ghana source bias, and evidence checks actually run.
 */
export function resolveNewsLookupCapability(query: string): ResearchCapabilityId | null {
  const q = query.trim();
  const lookup =
    detectNewsRetrievalIntent(q) ||
    detectCurrentEventsIntent(q) ||
    detectGhanaNewsIntent(q) ||
    detectBreakingNewsIntent(q);
  if (!lookup) return null;

  const ghana = mentionsGhanaPlace(q) || detectGhanaNewsIntent(q);
  const mentionsAfrica = /\bafrica(?:n)?\b/i.test(q);
  const otherCountry = OTHER_COUNTRY_RE.test(q);
  if (ghana && mentionsAfrica && !otherCountry) {
    return "africa_news";
  }
  if (ghana && !otherCountry) {
    return detectBreakingNewsIntent(q) ? "breaking_news" : "ghana_news";
  }
  if (mentionsAfrica && !ghana) return "africa_news";
  if (detectBreakingNewsIntent(q)) return "breaking_news";
  return "current_news";
}

/** Text-only chat without live web — use the lightweight conversational worker. */
export function shouldUseConversationalWorker(args: {
  needsLiveWeb: boolean;
  attachmentCount: number;
  needsMediaWorker?: boolean;
}): boolean {
  return !args.needsLiveWeb && args.attachmentCount === 0 && !args.needsMediaWorker;
}

/** Fast text jobs that should not inherit long research recovery timeouts. */
export function isFastTextReplyJob(job: {
  kind?: "reply" | "regenerate" | "conversational";
  liveWeb?: boolean;
  attachmentsJson?: string;
  content?: string;
}): boolean {
  if (job.kind === "conversational") return true;
  if (job.liveWeb) return false;
  if (job.attachmentsJson) return false;
  return typeof job.content === "string" && job.content.trim().length > 0;
}

export function resolveResearchCapability(args: {
  explicit?: string | null;
  query: string;
  liveWebEnabled: boolean;
  hasImageAttachment?: boolean;
}): ResearchCapabilityId {
  if (isValidResearchCapability(args.explicit) && args.explicit !== "general") {
    if (isConversationalChatQuery(args.query)) {
      return "general";
    }
    if (
      isNewsCapability(args.explicit) &&
      !detectNewsRetrievalIntent(args.query) &&
      !detectGhanaNewsIntent(args.query) &&
      !detectBreakingNewsIntent(args.query)
    ) {
      return "general";
    }
    return args.explicit;
  }

  const q = args.query.trim();
  if (isConversationalChatQuery(q)) {
    return "general";
  }

  if (detectStartupFundingIntent(args.query)) return "startup_funding";

  if (detectVerifyImageIntent(args.query, Boolean(args.hasImageAttachment))) {
    return "verify_image";
  }

  if (detectFactCheckIntent(args.query)) {
    return "fact_check";
  }

  if (classifyInformationRequest(q) === "answer_from_user_context") {
    return "general";
  }

  if (/\b(literature review|peer[- ]reviewed (articles?|papers?|studies|sources)|systematic review|(?:find|cite|locate) (?:relevant |recent |academic )?(?:journal articles?|research papers?|scholarly sources))\b/i.test(q)) {
    return "deep_research";
  }

  const newsLookup = resolveNewsLookupCapability(q);
  if (newsLookup) return newsLookup;

  // Explicit citation requests deserve retrieval even for timeless topics.
  if (/\b(?:with (?:clear |credible |reliable |academic |verified )?(?:sources|citations|references)|cite (?:your |the )?sources|provide (?:clear |credible |reliable )?(?:sources|citations|references))\b/i.test(q)) {
    return "live_web";
  }

  if (shouldEnableCareerOrEducationResearch(q)) {
    return "live_web";
  }

  if (shouldAutoEnableLiveWeb(q)) {
    return "live_web";
  }

  return "general";
}

/**
 * Whether this turn should run live web / news research before the model call.
 * Persona and workspace (News desk) set tone — they do NOT force live web on
 * greetings or general chat.
 */
export function queryNeedsLiveWeb(args: {
  query: string;
  capability: ResearchCapabilityId;
  mode?: string;
  hasImageAttachment?: boolean;
}): boolean {
  const q = args.query.trim();
  if (!q || args.hasImageAttachment) return false;
  // Pasted public URLs always attempt a safe webpage read (robots/paywall handled server-side).
  if (queryContainsPublicUrl(q)) return true;
  if (isConversationalChatQuery(q)) return false;

  const infoMode = classifyInformationRequest(q);
  if (infoMode === "answer_from_user_context") return false;
  if (infoMode === "verify_user_content") {
    return (
      detectVerifyImageIntent(q, true) ||
      detectFactCheckIntent(q) ||
      detectGhanaNewsIntent(q) ||
      detectBreakingNewsIntent(q) ||
      detectNewsRetrievalIntent(q) ||
      shouldAutoEnableLiveWeb(q) ||
      detectCurrentEventsIntent(q)
    );
  }

  if (detectStartupFundingIntent(q)) return true;
  if (detectVerifyImageIntent(q, true)) return true;
  if (detectFactCheckIntent(q)) return true;
  if (detectCurrentEventsIntent(q)) return true;
  if (detectGhanaNewsIntent(q) || detectBreakingNewsIntent(q)) return true;
  if (detectNewsRetrievalIntent(q)) return true;
  if (shouldAutoEnableLiveWeb(q)) return true;
  if (shouldEnableCareerOrEducationResearch(q)) return true;

  if (shouldRunLiveWebResearch(args.capability)) {
    if (isNewsCapability(args.capability)) {
      return (
        detectNewsRetrievalIntent(q) ||
        detectGhanaNewsIntent(q) ||
        detectBreakingNewsIntent(q)
      );
    }
    return (
      args.capability === "live_web" ||
      args.capability === "deep_research" ||
      args.capability === "fact_check" ||
      args.capability === "verify_image"
    );
  }

  return false;
}

export function shouldRunLiveWebResearch(capability: ResearchCapabilityId): boolean {
  return (
    capability === "live_web" ||
    capability === "deep_research" ||
    isNewsCapability(capability) ||
    capability === "fact_check" ||
    capability === "verify_image"
  );
}

export function buildGhanaNewsSearchQuery(query: string): string {
  const cleaned = query.trim().replace(/\s+/g, " ");
  const mentionsAfrica = /\bafrica(?:n)?\b/i.test(cleaned);
  const scope = mentionsAfrica ? "Ghana Africa news headlines today" : "Ghana news headlines today";
  const siteBias = GHANA_SEARCH_DOMAINS.slice(0, 3)
    .map((d) => `site:${d}`)
    .join(" OR ");
  return `${cleaned} ${scope} (${siteBias})`.trim();
}

export function buildResearchSearchQuery(
  query: string,
  capability: ResearchCapabilityId
): string {
  const trimmed = query.trim();
  const ghanaScoped =
    mentionsGhanaPlace(trimmed) || detectGhanaNewsIntent(trimmed);
  if (capability === "ghana_news" || (capability === "africa_news" && ghanaScoped)) {
    return buildGhanaNewsSearchQuery(trimmed);
  }

  if (capability === "startup_funding") return `${trimmed} official startup funding grants accelerators incubators eligibility deadline application Ghana Africa`;
  if (!isNewsCapability(capability)) return trimmed;

  const categoryHints: Record<ResearchCapabilityId, string> = {
    general: "",
    live_web: "",
    current_news: "latest news today",
    ghana_news: "",
    africa_news: "Africa news today",
    world_news: "world news today",
    technology: "technology news today",
    business: "business news today",
    education: "education news today",
    sports: "sports news scores today",
    entertainment: "entertainment news today",
    science: "science news today",
    politics: "political news today",
    breaking_news: detectGhanaNewsIntent(trimmed)
      ? buildGhanaNewsSearchQuery(trimmed)
      : "breaking news today",
    fact_check: "",
    verify_image: "",
    deep_research: "",
  };

  const hint = categoryHints[capability];
  if (!hint) return trimmed;
  return `${trimmed} ${hint}`.trim();
}

export const NEWS_RESPONSE_FORMAT_GUIDANCE = [
  "Live-web answer format (user-facing — keep internal evidence in the package, not in the reply):",
  "- Be concise, professional, and easy for ordinary readers to understand.",
  "- Lead with a direct answer, then optional **Quick facts** bullets when helpful.",
  "- End with **Sources** — 2–5 publisher names as markdown links (e.g. [Reuters](url)). No raw search metadata.",
  "- Include publication dates in prose when available and the question is time-sensitive (today/latest/breaking).",
  "- Do NOT show Confidence scores, Why lines, tier numbers, providerId, or retrieval diagnostics.",
  "- Do NOT prefix with **Reported** / **Verified** labels unless the user asked for verification.",
  "- Never invent facts, quotes, dates, or URLs. Distinguish source-reported claims from verified facts.",
  "- If evidence is weak or snippet-only, say so once briefly — do not repeat after every source.",
  "- If evidence is insufficient, say so clearly and briefly — do not pad with general knowledge.",
  "- Do not deflect by telling the user to check other news sites.",
].join("\n");

export function researchSystemPromptAddon(capability: ResearchCapabilityId): string {
  switch (capability) {
    case "ghana_news":
      return [
        "Mode: Ghana news assistant.",
        "Focus on current Ghana headlines from multiple credible outlets (e.g. Graphic Online, MyJoyOnline, GhanaWeb, Citi Newsroom, B&FT, Pulse Ghana).",
        "Cross-check important claims across at least two independent sources when possible.",
        "Prefer primary/official sources for government, election, and security stories.",
        NEWS_RESPONSE_FORMAT_GUIDANCE,
        "Never present training-data headlines as today's news.",
      ].join("\n");
    case "fact_check":
    case "verify_image":
      return [
        "Mode: Fact verification.",
        "Extract the specific claim, search reputable and primary sources, compare evidence, and give a clear verdict.",
        "Possible verdict labels: CONFIRMED, PARTIALLY TRUE, MISLEADING, FALSE, INSUFFICIENT EVIDENCE, DEVELOPING.",
        "Do not label FALSE merely because a claim cannot be found.",
        "Do not label TRUE merely because one website says so.",
        "Explain the evidence behind your verdict and cite sources with dates.",
        NEWS_RESPONSE_FORMAT_GUIDANCE,
      ].join("\n");
    case "breaking_news":
      return [
        "Mode: Breaking news.",
        "Prefer very recent primary and official sources. For Ghana stories, cross-check Graphic Online, MyJoyOnline, GhanaWeb, and Citi Newsroom.",
        "Label each item: **Verified**, **Developing**, **Unverified**, or **Disputed**.",
        "Do not present old information as breaking news. Never invent developing stories.",
        NEWS_RESPONSE_FORMAT_GUIDANCE,
      ].join("\n");
    default:
      if (isNewsCapability(capability)) {
        return [
          "Mode: Current news research.",
          "Search current sources, prefer primary/official sources where appropriate, cross-check important claims.",
          NEWS_RESPONSE_FORMAT_GUIDANCE,
        ].join("\n");
      }
      if (capability === "startup_funding") {
        return [
          "Mode: Startup Funding Intelligence.",
          "Interpret the startup or organisation named by the user as the funding-seeking subject, not as a funding-monitoring product or tool.",
          "Find actionable funding opportunities for that subject: grants, accelerators, incubators, startup competitions, innovation challenges, fellowships, and suitable investment programmes.",
          "Prioritise official programme and application pages. For every opportunity provide provider, amount or benefits only when published, eligibility, geography/stage fit, deadline (or explicitly say not published), application status, and direct official application/source link.",
          "Separate open opportunities, upcoming/rolling opportunities, closed opportunities, and general investor leads. Do not present investor directories or monitoring software as funding opportunities.",
          "Assess fit only from facts supplied by the user or reliable sources. Mark unknown eligibility details as unknown; do not imply the startup qualifies without evidence.",
          "Distinguish confirmed funding already received from funding being sought. Never invent funding rounds, investors, awards, application status, amounts, dates, or partnerships.",
          "Treat a request to monitor as a request for a current search unless an ongoing scheduled monitor is explicitly configured. State that a one-time search is not continuous monitoring.",
          "For a named startup, search both its exact name and relevant sector/geography funding programmes. Do not assume similarly named organisations are the same entity.",
          NEWS_RESPONSE_FORMAT_GUIDANCE,
        ].join("\n");
      }
      if (capability === "deep_research") {
        return [
          "Mode: Deep research.",
          "Compare multiple authoritative sources, note conflicts, and cite publication dates.",
          NEWS_RESPONSE_FORMAT_GUIDANCE,
        ].join("\n");
      }
      if (capability === "live_web") {
        return [
          "Mode: Live web research.",
          "Prefer official primary sources when appropriate, then reputable reporting (Reuters, BBC, AP, etc.).",
          "Use reference sources (Britannica, Wikipedia) for background only — not as proof of breaking news.",
          "Write a clean, concise answer in plain language. Do not add a **Sources** section or URL list unless the user asked for sources, citations, or references.",
          "Never pretend model knowledge is live information.",
          "- Be concise and professional. Lead with a direct answer.",
          "- Do NOT show Confidence scores, Why lines, tier numbers, or retrieval diagnostics.",
        ].join("\n");
      }
      return "";
  }
}

export function responseBasisForCapability(
  capability: ResearchCapabilityId,
  usedLiveWeb: boolean
): ResponseBasis {
  if (capability === "fact_check" || capability === "verify_image") {
    return usedLiveWeb ? "fact_checked" : "ai_knowledge";
  }
  if (capability === "ghana_news" || isNewsCapability(capability)) {
    return usedLiveWeb ? "current_news" : "ai_knowledge";
  }
  if (capability === "live_web" || capability === "deep_research" || capability === "startup_funding") {
    return usedLiveWeb ? "live_web" : "ai_knowledge";
  }
  return usedLiveWeb ? "live_web" : "ai_knowledge";
}

export const RESEARCH_CAPABILITY_LABELS: Record<ResearchCapabilityId, string> = {
  general: "General Research",
  live_web: "Live Web",
  current_news: "Current News",
  ghana_news: "Ghana News",
  africa_news: "Africa News",
  world_news: "World News",
  technology: "Technology",
  business: "Business",
  education: "Education",
  sports: "Sports",
  entertainment: "Entertainment",
  science: "Science",
  politics: "Politics",
  breaking_news: "Breaking News",
  fact_check: "Fact Check",
  verify_image: "Verify Image",
  deep_research: "Deep Research",
  startup_funding: "Startup Funding Intelligence",
};

export function liveSearchUnavailableNewsFallback(capability: ResearchCapabilityId): string {
  if (capability === "startup_funding") return "Startup Funding Intelligence could not access live search, so current opportunities and deadlines cannot be verified. No funding matches are being presented as confirmed; try again when live research is available.";
  if (capability === "ghana_news" || capability === "breaking_news") {
    return "Live web search is temporarily unavailable. I cannot verify the very latest Ghana headlines right now. Below is the most recent reliable information I have — items without fresh confirmation are labeled **Unverified**.";
  }
  if (isNewsCapability(capability)) {
    return "Live web search is temporarily unavailable. I cannot verify the latest headlines right now. Below is the most recent reliable information available — unconfirmed items are labeled **Unverified**.";
  }
  return "Live web is temporarily unavailable. I can provide general AI knowledge, but cannot verify the latest information right now.";
}
