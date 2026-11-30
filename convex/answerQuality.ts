import { matchedResearchCitationCount } from "./liveWeb/researchCitations";
import type { LiveWebSource } from "./liveWeb/types";
import { missingPersonPlaceholderIndex, MISSING_PERSON_PLACEHOLDER_FALLBACK, isUndeliveredMissingPersonPosterReply } from "./posterPlaceholder";
import { isPosterRedesignRequest, isImageCommentaryOrInstruction } from "./imageRequestIntent";
import type { AiModeId } from "./aiModes";
import type {
  ChatCompletionAttachment,
  ChatCompletionMessage,
} from "./chatEngine";
import { detectNewsRetrievalIntent, detectGhanaNewsIntent } from "./researchCapabilities";
import type { NewsEvidenceContext } from "./newsEvidence/types";
import { enforceNewsEvidenceIntegrity } from "./newsEvidence/postValidation";
import {
  classifyInformationRequest,
  detectAnswerFromUserContextIntent,
  hasSubstantiveUserProvidedContent,
  USER_PROVIDED_CONTENT_GUIDANCE,
} from "./newsEvidence/userContextRouting";
import {
  applyMtnLowConfidencePrefix,
  buildMtnHeroesSystemPromptAddon,
  detectMtnExplicitVisualRequest,
  detectMtnHeroesOfChangeIntent,
  stripMtnDisallowedVisualContent,
} from "./mtnHeroesOfChangeRules";
import {
  normalizeStructuredCatalogAnswer,
  sanitizeLiveWebUserAnswer,
  shouldShowFullSourceList,
  stripSourcesSectionFromAnswer,
} from "./newsEvidence/userPresentation";
import {
  DOCUMENT_EXPORT_SYSTEM_HINT,
  hasDocumentDeliverableIntent,
  hasWritingCraftIntent,
  NATURAL_RESPONSE_STYLE_ADDON,
  WRITING_CRAFT_SYSTEM_ADDON,
} from "./writingCraft";

type QueryClass =
  | "factual"
  | "academic"
  | "procedural"
  | "creative"
  | "opinion";

export type ResponseMode = "conversational" | "educational" | "high_stakes";

type LearnerLevel = "basic" | "secondary" | "university" | "professional";
type SourceKind = "user_prompt" | "attachment" | "conversation";

type SourceCandidate = {
  kind: SourceKind;
  title: string;
  excerpt: string;
  baseScore: number;
};

export type RankedSource = {
  id: string;
  kind: SourceKind;
  title: string;
  excerpt: string;
  score: number;
};

export type AnswerQualityContext = {
  query: string;
  queryClass: QueryClass;
  responseMode: ResponseMode;
  learnerLevel: LearnerLevel;
  isExamQuestion: boolean;
  isBiographyRequest: boolean;
  confidenceRequested: boolean;
  requiresCitation: boolean;
  showConfidenceByDefault: boolean;
  showVerificationByDefault: boolean;
  mtnHeroesOfChangeMode: boolean;
  hasAnyAttachment: boolean;
  hasImageAttachment: boolean;
  hasDocumentAttachment: boolean;
  hasInlineImageData: boolean;
  systemPromptAddon: string;
  retrievalContextBlock: string | null;
  rankedSources: RankedSource[];
};

export type AnswerQualityReport = {
  confidenceScore: number;
  confidenceLabel: "low" | "medium" | "high";
  responseMode: ResponseMode;
  confidenceVisible: boolean;
  verificationVisible: boolean;
  queryClass: QueryClass;
  requiresCitation: boolean;
  citationCount: number;
  sourceCount: number;
  flags: string[];
};

export type ValidatedAnswer = {
  content: string;
  report: AnswerQualityReport;
};

export type QualityMonitoringSnapshot = {
  totalResponses: number;
  highConfidenceRate: number;
  lowConfidenceRate: number;
  citationCoverageRate: number;
  hallucinationRiskRate: number;
  verificationRate: number;
};

const MAX_EXCERPT_LENGTH = 420;
const MAX_RANKED_SOURCES = 6;
const MAX_HISTORY_CANDIDATES = 8;

const HIGH_STAKES_MODES = new Set<AiModeId>();
const CONVERSATIONAL_MODES = new Set<AiModeId>(["social", "book", "resume"]);

const qualityStats = {
  totalResponses: 0,
  highConfidenceResponses: 0,
  lowConfidenceResponses: 0,
  responsesWithCitation: 0,
  responsesWithHallucinationRisk: 0,
  responsesWithVerification: 0,
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeWhitespace(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

function truncateText(input: string, max = MAX_EXCERPT_LENGTH): string {
  const compact = normalizeWhitespace(input);
  if (compact.length <= max) return compact;
  return `${compact.slice(0, max - 1)}...`;
}

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 3);
}

function lexicalOverlapScore(queryTokens: string[], text: string): number {
  if (queryTokens.length === 0) return 0;
  const tokenSet = new Set(tokenize(text));
  if (tokenSet.size === 0) return 0;
  let overlap = 0;
  for (const queryToken of queryTokens) {
    if (tokenSet.has(queryToken)) overlap += 1;
  }
  return overlap / queryTokens.length;
}

function hasAcademicIntent(query: string): boolean {
  return /\b(exam|homework|waec|bece|sat|igcse|a-?level|solve|calculate|derive|proof|equation|diagram|show\s+work|step[- ]by[- ]step|teach|explain)\b/i.test(
    query
  );
}

/** Fiction / short creative — also covered by writing craft for response mode. */
export function hasCreativeIntent(query: string): boolean {
  return hasWritingCraftIntent(query);
}

function hasResearchBackedIntent(query: string): boolean {
  return /\b(research[- ]backed|evidence[- ]based|with citations?|cite sources?|peer[- ]reviewed|literature review|academic paper|research paper|research report|white paper|case study report)\b/i.test(
    query
  );
}

function hasResearchWritingIntent(query: string): boolean {
  // Bare "business report" / export PDF is document craft, not GigaResearch.
  if (hasWritingCraftIntent(query) && !/\b(research|literature|thesis|dissertation|peer[- ]reviewed)\b/i.test(query)) {
    return false;
  }
  return (
    /\b(write|create|draft|compose|develop|outline|prepare)\b[\s\S]{0,48}\b(book|ebook|research report|article|essay|paper|thesis|dissertation|manuscript|chapter|monograph)\b/i.test(
      query
    ) ||
    /\b(research and write|write (a |an )?research|research (report|paper|article|essay)|analyze this topic)\b/i.test(
      query
    ) ||
    /\bresearch\b[\s\S]{0,36}\b(about|on|into)\b/i.test(query)
  );
}

function hasPersonalNarrativeIntent(query: string): boolean {
  return /\b(my (life|story|experience|journey)|personal (story|memoir|experience)|autobiograph|memoir)\b/i.test(
    query
  );
}

function hasFactCheckIntent(query: string): boolean {
  return /\b(fact[- ]?check|verify (this )?claim|is this (true|accurate)|authentic or misinformation|confirm whether)\b/i.test(
    query
  );
}

function hasOpinionIntent(query: string): boolean {
  return /\b(opinion|think about|which is better|pros and cons|debate)\b/i.test(
    query
  );
}

function hasConversationalIntent(query: string): boolean {
  const compact = query.trim().toLowerCase();
  return (
    /^(hi|hello|hey|thanks|thank you|good morning|good afternoon|good evening|how are you|what's up|whats up)[!.?]*$/.test(
      compact
    ) ||
    /\b(casual chat|small talk)\b/i.test(compact)
  );
}

function isAcademicOrCareerProgramQuery(query: string): boolean {
  return /\b(mphil|m\.phil|phd|bsc|msc|mba|degree|programme|program|major|speciali[sz]e|career|job market|marketable|all[- ]weather|which one|which is better|pros and cons|opportunities in|data science|statistics|university|tertiary|postgraduate)\b/i.test(
    query
  );
}

function hasStructuredCatalogIntent(query: string): boolean {
  return /\b(scholarship|scholarships|fully funded|funding opportunity|fellowship|fellowships|bursary|bursaries|grant|grants|top \d+|best \d+|list of|list the|opportunities for|programs for|programmes for|available for)\b/i.test(
    query
  );
}

function hasHighStakesIntent(query: string): boolean {
  const q = query.trim();
  if (isAcademicOrCareerProgramQuery(q)) {
    if (!/\b(diagnosis|symptom|treatment|dosage|prescribe|side effect|my pain|i feel sick|should i take)\b/i.test(q)) {
      return false;
    }
  }
  if (/\bmedical (statistics|science|research|school|education|informatics|field)\b/i.test(q)) {
    return false;
  }
  return /\b(medical advice|diagnosis|symptom|treatment|drug|dosage|legal advice|lawsuit|financial advice|investment advice|safety[- ]critical|life[- ]threatening)\b/i.test(
    q
  );
}

function hasExternalSourceCitations(answer: string): boolean {
  return /\[.+?\]\(https?:\/\/[^\s)]+\)/.test(answer);
}

function hasNewsStatusLabels(answer: string): boolean {
  return /\*\*(Verified|Developing|Unverified|Disputed)\*\*/i.test(answer);
}

function hasPartialOcrExtraction(answer: string): boolean {
  return (
    /\b(readable|partially readable|unclear|could not read|couldn't read)\b/i.test(answer) &&
    (/\bheading:|paragraph:|section:|top |middle |bottom /i.test(answer) ||
      /```[\s\S]{8,}```/.test(answer) ||
      /\*\*Extracted Text\*\*/i.test(answer))
  );
}
function hasImageTextExtractionIntent(query: string): boolean {
  return (
    /\b(ocr|read|extract|transcribe|write\s*down|copy|detect)\b[\s\S]{0,48}\b(text|words?|letters?|writing)\b/i.test(
      query
    ) ||
    /\b(text|words?|writing)\b[\s\S]{0,48}\b(in|from|on)\b[\s\S]{0,32}\b(image|photo|picture|screenshot|scan|attachment)\b/i.test(
      query
    )
  );
}

function hasBiographyIntent(query: string): boolean {
  return /\b(biograph(?:y|ical)|life story|profile|write .* biography|about this person|personal history)\b/i.test(
    query
  );
}

function hasAttachmentInabilityLanguage(answer: string): boolean {
  return /\b(cannot|can't|unable|do not|don't)\b[\s\S]{0,28}\b(access|analy[sz]e|view|see|process|read|open)\b[\s\S]{0,52}\b(images?|photos?|pictures?|visual|files?|documents?|pdf|attachments?)\b/i.test(
    answer
  ) || /\b(text[- ]based model|can't view images)\b/i.test(answer);
}

function hasRetypeInstruction(answer: string): boolean {
  return /\b(retype|type (it|them|that) again|paste (the )?(text|content)|send (the )?text manually)\b/i.test(
    answer
  );
}

type AutoVisualKind =
  | "infographic"
  | "brochure"
  | "poster"
  | "flyer"
  | "diagram"
  | "flowchart"
  | "mind_map"
  | "timeline"
  | "process_chart"
  | "organizational_chart"
  | "educational_visual"
  | "business_presentation"
  | "study_notes_visualization"
  | "marketing_asset"
  | "social_media_graphic"
  | "comparison_table"
  | "scientific_illustration"
  | "circuit_diagram"
  | "geometry_drawing"
  | "mathematical_graph";

/** True only when the user asked for a visual aid, diagram, chart, or similar. */
export function userRequestedVisualAid(query: string): boolean {
  if (isPosterRedesignRequest(query)) return false;
  return (
    /\b(visual\s+aids?|diagrams?|flow\s*charts?|mind\s*maps?|infographics?|posters?|flyers?|brochures?|mermaid|giga-visual|giga-chart|charts?|graphs?|plots?|illustrations?|timelines?|org(?:anizational)?\s+charts?|circuit\s+diagrams?)\b/i.test(
      query
    ) || /\b(draw|sketch|illustrate|visuali[sz]e)\b/i.test(query)
  );
}

function hasVisualRequestIntent(query: string): boolean {
  return userRequestedVisualAid(query);
}

const FENCED_VISUAL_PATTERN =
  /```(?:mermaid|giga-visual|giga-chart|chart)\b[\s\S]*?```/gi;

/** Remove diagrams and visual-aid blocks the user did not ask for. */
export function stripUnsolicitedVisualAids(answer: string): string {
  let cleaned = answer.replace(FENCED_VISUAL_PATTERN, "");
  cleaned = cleaned.replace(/\n*#{2,3}\s*Visual Aids\b[\s\S]*?(?=\n#{2,3}\s|$)/gi, "");
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n").trim();
  return cleaned;
}

function hasExistingVisualBlock(answer: string): boolean {
  return /```(?:mermaid|giga-visual|giga-chart|chart)\b/i.test(answer);
}

function inferAutoVisualKind(query: string): AutoVisualKind {
  if (/\bbrochure\b/i.test(query)) return "brochure";
  if (/\bflyer\b/i.test(query)) return "flyer";
  if (/\bposter\b/i.test(query)) return "poster";
  if (/\binfographic\b/i.test(query)) return "infographic";
  if (/\bmind ?map\b/i.test(query)) return "mind_map";
  if (/\btimeline\b/i.test(query)) return "timeline";
  if (/\borg(?:anizational)? chart\b/i.test(query)) return "organizational_chart";
  if (/\bflow ?chart\b/i.test(query)) return "flowchart";
  if (/\bprocess\b/i.test(query)) return "process_chart";
  if (/\bpresentation\b/i.test(query)) return "business_presentation";
  if (/\bstudy notes?\b/i.test(query)) return "study_notes_visualization";
  if (/\bmarketing|advertisement|ad\b/i.test(query)) return "marketing_asset";
  if (/\bsocial\b/i.test(query)) return "social_media_graphic";
  if (/\bcomparison|compare|versus|vs\b/i.test(query)) return "comparison_table";
  if (/\bcircuit\b/i.test(query)) return "circuit_diagram";
  if (/\bgeometry|triangle|circle|angle\b/i.test(query)) return "geometry_drawing";
  if (/\bgraph|plot|function|equation|slope\b/i.test(query))
    return "mathematical_graph";
  if (/\bscientific|biology|chemistry|physics\b/i.test(query))
    return "scientific_illustration";
  if (/\bdiagram\b/i.test(query)) return "diagram";
  return "educational_visual";
}

function inferVisualSize(query: string): string {
  if (/\ba3\b/i.test(query)) return "A3";
  if (/\ba4\b/i.test(query)) return "A4";
  if (/\bfacebook\b/i.test(query)) return "Facebook";
  if (/\binstagram\b/i.test(query)) return "Instagram";
  if (/\btiktok\b/i.test(query)) return "TikTok";
  if (/\byoutube\b/i.test(query)) return "YouTube Thumbnail";
  if (/\blinkedin\b/i.test(query)) return "LinkedIn";
  return "A4";
}

function normalizeVisualLabel(input: string): string {
  const compact = normalizeWhitespace(input).replace(/[^\w\s:(),.%/-]/g, "");
  return compact.length > 72 ? `${compact.slice(0, 69)}...` : compact;
}

function extractVisualHighlights(answer: string, max = 5): string[] {
  const bulletLines = answer
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => normalizeVisualLabel(line.replace(/^[-*]\s+/, "")));
  if (bulletLines.length > 0) return bulletLines.slice(0, max);

  const sentences = answer
    .split(/[.!?]\s+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => normalizeVisualLabel(line));
  return sentences.slice(0, max);
}

function inferredVisualTitle(query: string): string {
  const trimmed = normalizeWhitespace(query).replace(/[?!.]+$/, "");
  if (!trimmed) return "Visual Summary";
  return trimmed.length > 80 ? `${trimmed.slice(0, 77)}...` : trimmed;
}

function buildMermaidForQuery(query: string, highlights: string[]): string {
  if (/\bphotosynthesis\b/i.test(query)) {
    return [
      "flowchart LR",
      '  A["Sunlight"] --> B["Chlorophyll captures energy"]',
      '  B --> C["Water + CO₂ intake"]',
      '  C --> D["Glucose produced"]',
      '  D --> E["Oxygen released"]',
    ].join("\n");
  }
  if (/\bwater cycle\b/i.test(query)) {
    return [
      "flowchart LR",
      '  A["Evaporation"] --> B["Condensation"]',
      '  B --> C["Precipitation"]',
      '  C --> D["Collection"]',
      '  D --> A',
    ].join("\n");
  }
  if (/\bmind ?map\b/i.test(query)) {
    const center = inferredVisualTitle(query);
    const branches = highlights.slice(0, 4);
    return [
      "mindmap",
      `  root((${normalizeVisualLabel(center)}))`,
      ...branches.map((branch) => `    ${normalizeVisualLabel(branch)}`),
    ].join("\n");
  }
  if (/\btimeline\b/i.test(query)) {
    const points = highlights.slice(0, 4);
    return [
      "timeline",
      "  title Key Timeline",
      ...points.map((point, index) => `  ${index + 1} : ${normalizeVisualLabel(point)}`),
    ].join("\n");
  }
  if (/\borg(?:anizational)? chart\b/i.test(query)) {
    return [
      "flowchart TD",
      '  A["Leadership"] --> B["Operations"]',
      '  A --> C["Product"]',
      '  A --> D["Finance"]',
      '  B --> E["Execution Team"]',
      '  C --> F["Design & Engineering"]',
    ].join("\n");
  }
  if (/\bcircuit\b/i.test(query)) {
    return [
      "flowchart LR",
      '  A["Battery"] --> B["Switch"]',
      '  B --> C["Resistor"]',
      '  C --> D["Load / Lamp"]',
      '  D --> A',
    ].join("\n");
  }

  const nodes = highlights.slice(0, 4);
  const lines = ["flowchart LR"];
  for (let i = 0; i < nodes.length; i += 1) {
    lines.push(`  N${i + 1}["${normalizeVisualLabel(nodes[i])}"]`);
    if (i > 0) lines.push(`  N${i} --> N${i + 1}`);
  }
  if (nodes.length === 0) {
    lines.push('  N1["Key Concept"] --> N2["Main Steps"] --> N3["Outcome"]');
  }
  return lines.join("\n");
}

function buildVisualSpecBlock(
  query: string,
  answer: string,
  highlights: string[]
): string {
  const kind = inferAutoVisualKind(query);
  const spec = {
    version: "1.0",
    kind,
    title: inferredVisualTitle(query),
    size: inferVisualSize(query),
    summary: truncateText(answer, 240),
    exportFormats: ["PNG", "JPG", "SVG", "PDF"],
    sections: [
      {
        heading: "Key points",
        items: highlights.slice(0, 6),
      },
    ],
  };
  return ["```giga-visual", JSON.stringify(spec, null, 2), "```"].join("\n");
}

function buildChartSpecBlock(query: string, highlights: string[]): string | null {
  if (!/\b(chart|graph|plot|trend|comparison|statistics|data|math|equation)\b/i.test(query)) {
    return null;
  }
  const labels = highlights.slice(0, 5).map((item, index) => {
    const words = item.split(" ").slice(0, 3).join(" ");
    return words || `Metric ${index + 1}`;
  });
  if (labels.length === 0) return null;
  const chart = {
    title: `${inferredVisualTitle(query)} - visualized`,
    type: "bar",
    labels,
    datasets: [
      {
        label: "Relative weight",
        data: labels.map((_, index) => Math.max(1, labels.length - index)),
      },
    ],
  };
  return ["```giga-chart", JSON.stringify(chart, null, 2), "```"].join("\n");
}

function shouldAttachAutoVisuals(
  context: AnswerQualityContext,
  answer: string,
  flags: string[]
): boolean {
  if (
    context.mtnHeroesOfChangeMode &&
    !detectMtnExplicitVisualRequest(context.query)
  ) {
    return false;
  }
  if (/\b(?:cannot|unable to|could not|failed to)\b[\s\S]{0,100}\b(?:generate|render|display|create|image|poster)\b/i.test(answer)) return false;
  if (context.responseMode === "conversational") return false;
  if (hasExistingVisualBlock(answer)) return false;
  if (
    flags.includes("ocr_not_verified") ||
    flags.includes("high_stakes_unverified") ||
    flags.includes("attachment_analysis_unavailable")
  ) {
    return false;
  }
  return hasVisualRequestIntent(context.query);
}

function buildAutoVisualAugmentation(
  context: AnswerQualityContext,
  answer: string
): string | null {
  const highlights = extractVisualHighlights(answer);
  const mermaid = buildMermaidForQuery(context.query, highlights);
  const visualSpec = buildVisualSpecBlock(context.query, answer, highlights);
  const chartSpec = buildChartSpecBlock(context.query, highlights);
  return [
    "### Visual Aids",
    "```mermaid",
    mermaid,
    "```",
    visualSpec,
    chartSpec,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function askedForConfidence(query: string): boolean {
  return /\b(confidence|certainty|certain|how sure|probability|reliability|trust score)\b/i.test(
    query
  );
}

function detectLearnerLevel(mode: AiModeId, query: string): LearnerLevel {
  if (/\b(kid|child|beginner|basic|simple)\b/i.test(query)) return "basic";
  if (/\b(waec|bece|secondary|high school|igcse|a-?level)\b/i.test(query))
    return "secondary";
  if (mode === "university" || /\b(university|college|undergrad|graduate)\b/i.test(query)) {
    return "university";
  }
  if (/\b(professional|industry|workplace|enterprise)\b/i.test(query)) {
    return "professional";
  }
  return "secondary";
}

function detectExamQuestion(query: string): boolean {
  return /\b(waec|bece|sat|igcse|a-?level|exam|past question|marking scheme)\b/i.test(
    query
  );
}

/** User wants deeper substance rather than a restated short answer. */
export function detectDetailFollowUpIntent(query: string): boolean {
  return /\b(more detail|more details|go deeper|elaborate|expand on|tell me more|explain (?:it |this |that )?(?:further|more|in detail|fully|better)|in more depth|don'?t repeat|stop repeating|without repeating|full(?:er)? explanation|deeper explanation|more thorough|can you explain|give (?:me )?(?:the )?details|break it down)\b/i.test(
    query.trim()
  );
}

function inferQueryClass(mode: AiModeId, query: string): QueryClass {
  // Writing craft wins over academic keyword false-positives (e.g. "explain" in a rewrite).
  if (hasWritingCraftIntent(query) || CONVERSATIONAL_MODES.has(mode)) {
    return "creative";
  }
  if (
    hasAcademicIntent(query) ||
    mode === "homework" ||
    mode === "waec" ||
    mode === "gigalearn" ||
    mode === "university" ||
    mode === "coding"
  ) {
    return "academic";
  }
  if (hasCreativeIntent(query)) {
    return "creative";
  }
  if (hasOpinionIntent(query)) {
    return "opinion";
  }
  if (/\b(how to|steps|process|procedure|workflow|implement)\b/i.test(query)) {
    return "procedural";
  }
  return "factual";
}

function inferResponseMode(mode: AiModeId, query: string): ResponseMode {
  if (hasConversationalIntent(query) || CONVERSATIONAL_MODES.has(mode)) {
    return "conversational";
  }
  if (hasWritingCraftIntent(query) && !hasResearchBackedIntent(query)) {
    return "conversational";
  }
  if (hasCreativeIntent(query) && !hasResearchBackedIntent(query)) {
    return "conversational";
  }
  if (hasFactCheckIntent(query)) {
    return "high_stakes";
  }
  if (hasOpinionIntent(query) && !hasFactCheckIntent(query)) {
    return "conversational";
  }
  if (isAcademicOrCareerProgramQuery(query)) {
    return "educational";
  }
  if (mode === "news" || detectNewsRetrievalIntent(query)) {
    return "educational";
  }
  if (detectGhanaNewsIntent(query) && /\b(latest|today|news|headlines|breaking|figures|inflation|economy)\b/i.test(query)) {
    return "educational";
  }
  if (HIGH_STAKES_MODES.has(mode)) {
    return "high_stakes";
  }
  if (hasHighStakesIntent(query)) {
    return "high_stakes";
  }
  return "educational";
}

function buildSourceCandidates(params: {
  query: string;
  attachments: ChatCompletionAttachment[];
  history: Array<{ role: string; content: string }>;
}): SourceCandidate[] {
  const candidates: SourceCandidate[] = [
    {
      kind: "user_prompt",
      title: "User request",
      excerpt: truncateText(params.query),
      baseScore: 0.32,
    },
  ];

  for (const attachment of params.attachments) {
    const attachmentText = attachment.text?.trim();
    if (!attachmentText && !attachment.dataUrl) continue;
    candidates.push({
      kind: "attachment",
      title: `Attachment: ${attachment.name}`,
      excerpt: truncateText(
        attachmentText && attachmentText.length > 0
          ? attachmentText
          : "Image attachment provided (visual content available)."
      ),
      baseScore: 0.62,
    });
  }

  const historyCandidates = params.history
    .filter((turn) => turn.role === "user")
    .slice(-MAX_HISTORY_CANDIDATES)
    .map((turn, index) => ({
      kind: "conversation" as const,
      title: `Conversation context ${index + 1} (user)`,
      excerpt: truncateText(turn.content),
      baseScore: 0.24,
    }));

  candidates.push(...historyCandidates);
  return candidates;
}

function rankSources(
  query: string,
  candidates: SourceCandidate[],
  max = MAX_RANKED_SOURCES
): RankedSource[] {
  const queryTokens = tokenize(query);
  return candidates
    .map((candidate) => {
      const lexical = lexicalOverlapScore(queryTokens, candidate.excerpt);
      const score = clamp(candidate.baseScore + lexical * 0.8, 0, 1);
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map(({ candidate, score }, index) => ({
      id: `S${index + 1}`,
      kind: candidate.kind,
      title: candidate.title,
      excerpt: candidate.excerpt,
      score: Number(score.toFixed(3)),
    }));
}

function buildRetrievalContextBlock(
  queryClass: QueryClass,
  responseMode: ResponseMode,
  rankedSources: RankedSource[]
): string | null {
  if (rankedSources.length === 0) return null;
  const header = `Ranked evidence context (${responseMode}, ${queryClass} query):`;
  const lines = rankedSources.map(
    (source) =>
      `[${source.id}] (${source.kind}, score=${source.score}) ${source.title}: ${source.excerpt}`
  );
  return `${header}\n${lines.join("\n")}`;
}

function learnerInstruction(level: LearnerLevel): string {
  switch (level) {
    case "basic":
      return "- Explain with simple words first, then add one practical example.";
    case "secondary":
      return "- Explain for secondary-school learners with clear steps and worked examples.";
    case "university":
      return "- Explain with university-level rigor, definitions, derivations, and concise structure.";
    case "professional":
      return "- Explain with professional depth, practical trade-offs, and implementation guidance.";
    default:
      return "- Explain clearly with examples and practical context.";
  }
}

function buildSystemPromptAddon(params: {
  mode: AiModeId;
  query: string;
  queryClass: QueryClass;
  responseMode: ResponseMode;
  learnerLevel: LearnerLevel;
  isExamQuestion: boolean;
  isBiographyRequest: boolean;
  confidenceRequested: boolean;
  requiresCitation: boolean;
  hasAnyAttachment: boolean;
  hasImageAttachment: boolean;
  hasDocumentAttachment: boolean;
  hasInlineImageData: boolean;
  rankedSources: RankedSource[];
  mtnHeroesOfChangeMode: boolean;
  detailFollowUp: boolean;
  hasPriorAssistant: boolean;
}): string {
  const researchWritingTask =
    params.mode === "research" ||
    hasResearchWritingIntent(params.query) ||
    (params.mode === "book" && hasResearchBackedIntent(params.query));

  const researchWritingRule =
    params.responseMode === "educational" && researchWritingTask
      ? [
          "GigaResearch — Research & Writing workflow:",
          "- Recognize this as a research/writing task. Use clear headings, short paragraphs, and mobile-friendly hierarchy.",
          "- Lead with the substantive answer. Use topic-specific headings only when useful; skip decorative emoji headings and generic overviews or conclusions.",
          "- A request for help choosing a research topic is a conversation, not a research report: ask one useful question and avoid unrelated sources.",
          "- Prefer primary, official and relevant academic evidence. Cite retrieved sources beside the claims they actually support, with publication details only when available. Never fabricate citations.",
          "- Synthesize and compare evidence in original wording; attribute brief quotations and distinguish facts, interpretations and meaningful limitations.",
          "- Include source types or evidence limitations only when justified by the available evidence; do not invent authority ratings.",
          "- Do not show numeric confidence scores unless the user asks or the topic is high-stakes.",
          "- For books: start with Book Concept (title, subtitle, audience, purpose, length) → Table of Contents → chapters one at a time; maintain consistency across chapters.",
          "- For long manuscripts: Book Plan → Chapter 1 → Chapter 2 → … → Review; do not dump an entire book in one reply unless it is short.",
          hasPersonalNarrativeIntent(params.query)
            ? "- Personal narrative: prioritize the user's supplied experiences; do not pretend to conduct external research."
            : "- If external verification is unavailable, say so briefly and continue with a useful draft using available information.",
        ].join("\n")
      : "";

  const writingCraft = hasWritingCraftIntent(params.query);
  const conversationalRule =
    params.responseMode === "conversational" && !writingCraft
      ? "- Conversational mode: reply naturally and warmly. Do not include transparency notices, confidence scores, citation panels, verification warnings, or evidence sections."
      : "";
  const writingCraftRule = writingCraft ? WRITING_CRAFT_SYSTEM_ADDON : "";
  const documentExportRule = hasDocumentDeliverableIntent(params.query)
    ? DOCUMENT_EXPORT_SYSTEM_HINT
    : "";

  const catalogFormattingRule = hasStructuredCatalogIntent(params.query)
    ? [
        "Structured catalog format (scholarships, grants, programs, opportunities):",
        "- Optional one-sentence frame only if it helps; otherwise start with the list.",
        "- Use a numbered list — one blank line between items.",
        "- Each item: **Program name** on its own line, then nested bullets with **Funding:**, **Eligibility:**, **Deadline:**, **Study mode:**, **Application:** (only include fields you know).",
        "- Use *italics* for deadlines or notes; use markdown links for application URLs.",
        "- Skip a closing wrap-up unless it adds a concrete next step (deadline tip, eligibility caveat). No share footer or 'Made with Giga3 AI' line.",
        "- Never run multiple programs into one paragraph.",
      ].join("\n")
    : "";

  const educationalRule =
    params.responseMode === "educational"
      ? "- Educational mode: lead with the answer. Add teaching structure only when the user is learning or asked for steps/examples. Never show Verification, Confidence scores, Citation count, Evidence used, or Validation flags unless the user explicitly asked for fact-checking. Do not add a **Sources** section or link list unless the user asked for sources, citations, or references — weave facts into the answer naturally."
      : "";

  const detailFollowUpRule = params.detailFollowUp
    ? [
        "- Detail follow-up (required): the user wants deeper substance, not a restatement.",
        "- Do not repeat or lightly rephrase the previous assistant reply.",
        "- Skip or minimize ## ⚡ Quick Answer if it would recycle earlier wording; lead with ## 🧠 More Complete Explanation.",
        "- Add new mechanisms, worked steps, edge cases, contrasts, and a concrete example the prior turn did not cover.",
        "- Sound like a sharp human tutor or colleague: precise language, natural rhythm, no filler templates.",
      ].join("\n")
    : params.hasPriorAssistant && params.responseMode === "educational"
      ? "- Thread follow-up: advance the explanation with new information. Never paste or paraphrase the previous answer."
      : "";

  const examRule = params.isExamQuestion
    ? "- Exam solver mode: provide answer, method, full explanation, marking-scheme style steps, and a final answer summary. Include a diagram only when the user asks for a visual aid, diagram, chart, or graph."
    : "";

  const highStakesRule =
    params.responseMode === "high_stakes"
      ? "- High-stakes mode: verify factual claims against provided evidence before finalizing. Avoid unsupported claims. If evidence is weak, clearly state uncertainty."
      : "";

  const citationRule = params.requiresCitation
    ? "- For factual claims in high-stakes mode, cite only known ranked evidence sources using [S1], [S2], etc. Never invent citations, sources, statistics, people, organizations, or events."
    : params.responseMode === "educational"
      ? "- Citations are optional. Include them only when they improve trustworthiness."
      : "- Do not force citations for casual conversation, opinions, or creative prompts.";

  const confidenceRule =
    params.responseMode === "high_stakes"
      ? "- Confidence scoring is enabled for high-stakes responses."
      : params.confidenceRequested
        ? "- The user requested confidence details; include them briefly if helpful."
        : "- Hide confidence details unless the user explicitly asks.";

  const ocrRule =
    params.hasImageAttachment && hasImageTextExtractionIntent(params.query)
      ? params.hasInlineImageData
        ? "- OCR/image-text tasks: if text is blurry, occluded, or unreadable, state that clearly and do not guess."
        : "- OCR/image-text tasks: no inline image pixels are available. Do not claim successful text extraction."
      : "";

  const multimodalPipelineRule = params.hasAnyAttachment
    ? "- For uploaded files, always run this order before final answers: Input Detection -> Visual Extraction (OCR/handwriting/layout/tables) -> Text Normalization -> Structured Reconstruction -> Reasoning."
    : "";

  const noPretendVisionRule = params.hasAnyAttachment
    ? "- Never claim you analyzed/read/understood an image or document unless extraction actually completed using the uploaded attachment data."
    : "";

  const uncertaintyHandlingRule = params.hasAnyAttachment
    ? "- If handwriting or text is unclear, continue processing, mark unclear parts explicitly, and do not ask the user to retype visible content."
    : "";

  const documentResponseFormatRule = params.hasAnyAttachment
    ? "- For document/image task outputs, use sections in this order when applicable: 1) Summary 2) Extracted Text (OCR) 3) Cleaned Text 4) Structured Interpretation 5) Final Answer."
    : "";

  const documentIntelligenceRule = params.hasDocumentAttachment
    ? "- Detect and handle document types: academic content (exams/assignments/problems), personal documents (notes/biographies/journals), and administrative files (forms/records)."
    : "";

  const biographyRule = params.isBiographyRequest
    ? "- Biography mode (strict): extract names/dates/education/locations/events/achievements; clean grammar and duplicates; organize chronologically (Early Life, Education, Career/Life Journey, Achievements, Personal Details); output OCR Extracted Text, Cleaned Version, Structured Notes, and Final Biography."
    : "";

  const mtnHeroesRule = params.mtnHeroesOfChangeMode
    ? buildMtnHeroesSystemPromptAddon(params.query)
    : "";

  const askedForVisual = userRequestedVisualAid(params.query);
  const smartVisualRule = params.mtnHeroesOfChangeMode
    ? ""
    : askedForVisual
      ? "- The user asked for a visual aid. Include one Mermaid diagram or a ```giga-visual / ```giga-chart block that matches the request."
      : "- Do not add visual aids, diagrams, Mermaid blocks, giga-visual JSON, or giga-chart JSON unless the user explicitly asks for a visual aid, diagram, chart, or infographic.";

  const sectionRule =
    params.responseMode === "conversational" ||
    writingCraft ||
    params.mtnHeroesOfChangeMode ||
    params.isBiographyRequest ||
    params.hasAnyAttachment ||
    researchWritingTask
      ? ""
        : [
          "Giga3 Smart Answers (optional teaching aid — never a mandatory template):",
          "- Prefer plain natural prose. Use a Smart Answers heading only when that section genuinely helps understanding.",
          "- Never force an introduction, summary, or conclusion. Never leave a heading empty.",
          params.detailFollowUp
            ? "- Detail request: expand with new substance (mechanisms, steps, edge cases, fresh examples). Do not recycle earlier wording. Skip ## ⚡ Quick Answer if it would only repeat."
            : "- Simple fact or short definition: answer in plain prose without Smart Answers headings.",
          "- Teaching / how-to / “explain step by step”: optionally use ## ⚡ Quick Answer, ## 📘 Simple Definition, ## 🧠 More Complete Explanation, ## 🔑 Key Points, ## 🌍 Real-World Example, ## 📝 Practice / Try It, and ## 🚀 Next Step — only the ones that help; skip the rest.",
          "- If the user asked for an essay, report, introduction, or conclusion, follow their structure instead of Smart Answers.",
          "- Bold keywords only. Keep paragraphs short but substantive. Use a Ghanaian, African, school, business, or everyday example when an example helps.",
          "- Skip every Smart Answers heading for greetings and one-line chat.",
        ].join("\n");

  const sourceHint =
    params.rankedSources.length > 0
      ? `- Use the ${params.rankedSources.length} ranked evidence source(s) before relying on unstated memory.`
      : "- No ranked source context is available beyond the user prompt; keep factual claims conservative.";

  const userProvidedContentRule = detectAnswerFromUserContextIntent(params.query)
    ? USER_PROVIDED_CONTENT_GUIDANCE
    : "";

  return [
    "Accuracy, Authenticity, and Trustworthiness Engine:",
    "- Prioritize factual correctness, authenticity, and clarity.",
    // Priority: safety/facts → natural organization → user's deliverable → task formats → general quality.
    NATURAL_RESPONSE_STYLE_ADDON,
    writingCraftRule,
    documentExportRule,
    conversationalRule,
    researchWritingRule,
    catalogFormattingRule,
    writingCraft ? "" : educationalRule,
    writingCraft ? "" : detailFollowUpRule,
    writingCraft ? "" : learnerInstruction(params.learnerLevel),
    writingCraft ? "" : examRule,
    highStakesRule,
    citationRule,
    confidenceRule,
    ocrRule,
    multimodalPipelineRule,
    noPretendVisionRule,
    uncertaintyHandlingRule,
    documentResponseFormatRule,
    documentIntelligenceRule,
    biographyRule,
    mtnHeroesRule,
    sectionRule,
    smartVisualRule,
    sourceHint,
    userProvidedContentRule,
  ]
    .filter(Boolean)
    .join("\n");
}

export function prepareAnswerQualityContext(params: {
  mode: AiModeId;
  query: string;
  attachments?: ChatCompletionAttachment[];
  history?: Array<{ role: string; content: string }>;
}): AnswerQualityContext {
  const query = params.query.trim();
  const attachments = params.attachments ?? [];
  const history = params.history ?? [];
  const responseMode = inferResponseMode(params.mode, query);
  const queryClass = inferQueryClass(params.mode, query);
  const learnerLevel = detectLearnerLevel(params.mode, query);
  const isExamQuestion = detectExamQuestion(query);
  const isBiographyRequest = hasBiographyIntent(query);
  const confidenceRequested = askedForConfidence(query);
  const requiresCitation = responseMode === "high_stakes";
  const mtnHeroesOfChangeMode = detectMtnHeroesOfChangeIntent(query);
  const showConfidenceByDefault = false;
  const showVerificationByDefault = false;
  const hasAnyAttachment = attachments.length > 0;
  const hasImageAttachment = attachments.some(
    (attachment) => attachment.kind === "image"
  );
  const hasDocumentAttachment = attachments.some(
    (attachment) => attachment.kind !== "image"
  );
  const hasInlineImageData = attachments.some(
    (attachment) => attachment.kind === "image" && Boolean(attachment.dataUrl)
  );

  const candidates = buildSourceCandidates({ query, attachments, history });
  const rankedSources = rankSources(query, candidates);
  const detailFollowUp = detectDetailFollowUpIntent(query);
  const hasPriorAssistant = history.some(
    (message) => message.role === "assistant" && message.content.trim().length > 0
  );

  return {
    query,
    queryClass,
    responseMode,
    learnerLevel,
    isExamQuestion,
    isBiographyRequest,
    confidenceRequested,
    requiresCitation,
    showConfidenceByDefault,
    showVerificationByDefault,
    mtnHeroesOfChangeMode,
    hasAnyAttachment,
    hasImageAttachment,
    hasDocumentAttachment,
    hasInlineImageData,
    systemPromptAddon: buildSystemPromptAddon({
      mode: params.mode,
      query,
      queryClass,
      responseMode,
      learnerLevel,
      isExamQuestion,
      isBiographyRequest,
      confidenceRequested,
      requiresCitation,
      hasAnyAttachment,
      hasImageAttachment,
      hasDocumentAttachment,
      hasInlineImageData,
      rankedSources,
      mtnHeroesOfChangeMode,
      detailFollowUp,
      hasPriorAssistant,
    }),
    retrievalContextBlock: buildRetrievalContextBlock(
      queryClass,
      responseMode,
      rankedSources
    ),
    rankedSources,
  };
}

function extractCitationIds(answer: string): string[] {
  const ids = new Set<string>();
  const matches = answer.match(/\[S\d+\]/g) ?? [];
  for (const match of matches) {
    ids.add(match.slice(1, -1));
  }
  return [...ids];
}

function estimateClaimDensity(answer: string): number {
  const sentenceCount = Math.max(
    1,
    answer
      .split(/[.!?]\s+/)
      .map((part) => part.trim())
      .filter(Boolean).length
  );
  const numericClaims = (answer.match(/\b\d+(?:\.\d+)?(?:%|x|k|m|b)?\b/gi) ?? [])
    .length;
  const datedClaims = (answer.match(/\b(19|20)\d{2}\b/g) ?? []).length;
  return numericClaims + datedClaims + Math.ceil(sentenceCount * 0.35);
}

function hasUncertaintyDisclosure(answer: string): boolean {
  return /\b(uncertain|not fully sure|cannot verify|may be outdated|limited evidence|might be inaccurate|insufficient evidence)\b/i.test(
    answer
  );
}

function confidenceLabel(score: number): "low" | "medium" | "high" {
  if (score >= 0.75) return "high";
  if (score >= 0.45) return "medium";
  return "low";
}

function stripVerificationSections(answer: string): string {
  return answer
    .replace(/\n+###\s*(Verification|Evidence|Confidence)[\s\S]*$/i, "")
    .replace(/^Transparency note:[\s\S]*?\n\n/i, "")
    .trim();
}

function removeSourceTags(answer: string): string {
  return answer.replace(/\s*\[S\d+\]/g, "").trim();
}

function buildVerificationBlock(
  report: AnswerQualityReport,
  sources: RankedSource[]
): string {
  const sourceSummary =
    sources.length === 0
      ? "No ranked context sources available."
      : sources
          .slice(0, 4)
          .map((source) => `[${source.id}] ${source.title}`)
          .join("; ");
  const flags = report.flags.length === 0 ? "none" : report.flags.join(", ");
  const lines = ["### Verification"];
  if (report.confidenceVisible) {
    lines.push(
      `- Confidence: ${report.confidenceLabel} (${report.confidenceScore.toFixed(2)})`
    );
  }
  lines.push(`- Citation count: ${report.citationCount}`);
  lines.push(`- Evidence used: ${sourceSummary}`);
  lines.push(`- Validation flags: ${flags}`);
  return lines.join("\n");
}

function fallbackImageOcrFailureMessage(hasInlineImageData: boolean): string {
  const reason = hasInlineImageData
    ? "I couldn't reliably read all of the text in the uploaded image."
    : "I couldn't verify OCR because image pixel data was not available in this request.";
  return `${reason}

Please retry with one of these:
1. Re-upload the image (full resolution, not cropped/compressed).
2. Use a clearer image with higher contrast and minimal blur.
3. Send a close-up crop of just the text area.

I won't guess unreadable text — I'll tell you which parts are clear and which are uncertain.`;
}

function fallbackHighStakesUnverified(query: string): string {
  return `I can't confidently verify this high-stakes request with the evidence currently available.

To keep this accurate and trustworthy, please provide one of the following:
1. A trusted source excerpt or attachment.
2. The exact dataset/report you want summarized.
3. Permission to proceed with a conservative, clearly-labeled estimate.

Request received: "${truncateText(query, 180)}"`;
}

export function validateAnswerQuality(params: {
  answer: string;
  context: AnswerQualityContext;
  newsEvidence?: NewsEvidenceContext | null;
  researchCitationSources?: readonly LiveWebSource[];
}): ValidatedAnswer {
  const originalAnswer = params.answer.trim();
  const isNewsRetrieval = detectNewsRetrievalIntent(params.context.query);
  const citationIds = extractCitationIds(originalAnswer);
  const claimDensity = estimateClaimDensity(originalAnswer);
  const hasUrlCitations = hasExternalSourceCitations(originalAnswer);
  const retrievedCitationCount = matchedResearchCitationCount(originalAnswer, params.researchCitationSources ?? []);
  const hasRetrievedCitations = retrievedCitationCount > 0;
  const uncertaintyDisclosure =
    hasUncertaintyDisclosure(originalAnswer) ||
    (isNewsRetrieval && hasNewsStatusLabels(originalAnswer));

  let confidence = 0.7;
  const flags: string[] = [];
  const rankedSourceIds = new Set(
    params.context.rankedSources.map((source) => source.id)
  );
  const rankedAttachmentSourceIds = new Set(
    params.context.rankedSources
      .filter((source) => source.kind === "attachment")
      .map((source) => source.id)
  );
  const citedKnownSourceIds = citationIds.filter((id) => rankedSourceIds.has(id));
  const citedAttachmentSourceIds = citationIds.filter((id) =>
    rankedAttachmentSourceIds.has(id)
  );
  const invalidCitationIds = citationIds.filter((id) => !rankedSourceIds.has(id));

  if (invalidCitationIds.length > 0) {
    confidence -= 0.2;
    flags.push("fabricated_citations");
  }

  if (params.context.requiresCitation && citedKnownSourceIds.length === 0) {
    const newsHasUrlCitations = (isNewsRetrieval && hasUrlCitations) || hasRetrievedCitations;
    if (!newsHasUrlCitations) {
      confidence -= 0.22;
      flags.push("missing_citations");
    }
  }

  if (params.context.responseMode === "high_stakes" && claimDensity >= 2) {
    confidence -= 0.1;
    if (citedKnownSourceIds.length === 0) {
      const newsHasUrlCitations = (isNewsRetrieval && hasUrlCitations) || hasRetrievedCitations;
      if (!newsHasUrlCitations) {
        confidence -= 0.16;
        flags.push("unsupported_claims");
      }
    }
  }

  if (params.context.rankedSources.length === 0) {
    confidence -= 0.12;
    flags.push("limited_context_sources");
  }

  if (uncertaintyDisclosure) {
    confidence += 0.05;
  }

  if (params.context.responseMode === "conversational") {
    confidence += 0.08;
  }

  confidence = clamp(confidence, 0.05, 0.98);
  let normalizedAnswer = originalAnswer;

  const isImageTextExtraction =
    params.context.hasImageAttachment &&
    hasImageTextExtractionIntent(params.context.query);
  const ocrNeedsSafeFallback =
    isImageTextExtraction &&
    !hasPartialOcrExtraction(originalAnswer) &&
    (confidenceLabel(confidence) === "low" ||
      citedAttachmentSourceIds.length === 0 ||
      !params.context.hasInlineImageData);
  if (ocrNeedsSafeFallback) {
    normalizedAnswer = fallbackImageOcrFailureMessage(
      params.context.hasInlineImageData
    );
    confidence = 0.12;
    flags.push("ocr_not_verified");
  }

  const attachmentCapabilityContradiction =
    params.context.hasAnyAttachment &&
    hasAttachmentInabilityLanguage(originalAnswer);
  if (attachmentCapabilityContradiction) {
    normalizedAnswer = params.context.hasImageAttachment
      ? "Image analysis is currently unavailable. Please try again later or contact support."
      : "The document upload did not complete successfully. Please upload the document again.";
    confidence = Math.min(confidence, 0.1);
    flags.push("attachment_analysis_unavailable");
  }

  if (
    params.context.hasAnyAttachment &&
    hasRetypeInstruction(originalAnswer) &&
    !attachmentCapabilityContradiction
  ) {
    normalizedAnswer =
      "I processed the uploaded content as far as possible. Some parts are unclear due to handwriting or image quality. Please upload a clearer image/document (or a close-up crop), and I will continue extraction without guessing.";
    confidence = Math.min(confidence, 0.3);
    flags.push("retype_request_removed");
  }

  const highStakesNeedsFallback =
    params.context.responseMode === "high_stakes" &&
    !ocrNeedsSafeFallback &&
    !(isNewsRetrieval && hasUrlCitations) &&
    (flags.includes("fabricated_citations") || flags.includes("unsupported_claims"));
  if (highStakesNeedsFallback) {
    normalizedAnswer = fallbackHighStakesUnverified(params.context.query);
    confidence = Math.min(confidence, 0.2);
    flags.push("high_stakes_unverified");
  }

  // A real poster request must not be satisfied by an apology, color palette,
  // or copy-and-paste template. Keep explicitly requested poster COPY as text.
  const renderedPosterRequested = !isImageCommentaryOrInstruction(params.context.query) &&
    /\b(?:make|create|generate|design|render|show|give|send|deliver|waiting)\b/i.test(params.context.query) &&
    /\b(?:poster|image)\b/i.test(params.context.query);
  const hasMissingPersonPlaceholder = missingPersonPlaceholderIndex(normalizedAnswer) >= 0 ||
    (renderedPosterRequested && isUndeliveredMissingPersonPosterReply(normalizedAnswer));
  if (hasMissingPersonPlaceholder) normalizedAnswer = MISSING_PERSON_PLACEHOLDER_FALLBACK;

  if (!userRequestedVisualAid(params.context.query)) {
    const stripped = stripUnsolicitedVisualAids(normalizedAnswer);
    if (stripped) normalizedAnswer = stripped;
  }

  if (!hasMissingPersonPlaceholder && shouldAttachAutoVisuals(params.context, normalizedAnswer, flags)) {
    const visualAugmentation = buildAutoVisualAugmentation(
      params.context,
      normalizedAnswer
    );
    if (visualAugmentation) {
      normalizedAnswer = `${normalizedAnswer}\n\n${visualAugmentation}`.trim();
      flags.push("visual_content_generated");
    }
  }

  if (params.context.mtnHeroesOfChangeMode) {
    normalizedAnswer = stripMtnDisallowedVisualContent(normalizedAnswer);
    flags.push("mtn_heroes_text_only");
  }

  const infoRequestMode = classifyInformationRequest(params.context.query);
  const shouldEnforceNewsEvidence =
    params.newsEvidence &&
    (detectNewsRetrievalIntent(params.context.query) ||
      isNewsRetrieval ||
      infoRequestMode === "verify_user_content" ||
      (hasSubstantiveUserProvidedContent(params.context.query) &&
        params.newsEvidence.retrievalFailed));

  if (shouldEnforceNewsEvidence) {
    const enforced = enforceNewsEvidenceIntegrity({
      answer: normalizedAnswer,
      query: params.context.query,
      evidence: params.newsEvidence,
      isNewsQuery: true,
    });
    normalizedAnswer = enforced.content;
    for (const flag of enforced.flags) flags.push(flag);
  }

  const userRequestedFactCheck = hasFactCheckIntent(params.context.query);
  const confidenceVisibility =
    !params.context.mtnHeroesOfChangeMode &&
    (userRequestedFactCheck || params.context.confidenceRequested);
  const verificationVisibility =
    !params.context.mtnHeroesOfChangeMode && userRequestedFactCheck;

  if (verificationVisibility) {
    normalizedAnswer = stripVerificationSections(normalizedAnswer);
  } else {
    normalizedAnswer = sanitizeLiveWebUserAnswer(
      removeSourceTags(stripVerificationSections(normalizedAnswer))
    );
  }

  if (!shouldShowFullSourceList(params.context.query)) {
    normalizedAnswer = stripSourcesSectionFromAnswer(normalizedAnswer);
  }

  if (
    hasStructuredCatalogIntent(params.context.query) ||
    /\d+\.\s+\*\*[^*]+\*\*/.test(normalizedAnswer)
  ) {
    normalizedAnswer = normalizeStructuredCatalogAnswer(normalizedAnswer);
  }

  const lowConfidence = confidenceLabel(confidence) === "low";
  const shouldShowTransparencyNote =
    lowConfidence &&
    verificationVisibility &&
    params.context.responseMode !== "conversational" &&
    !ocrNeedsSafeFallback;
  if (shouldShowTransparencyNote && !uncertaintyDisclosure) {
    flags.push("missing_uncertainty_disclosure");
  }

  const report: AnswerQualityReport = {
    confidenceScore: Number(confidence.toFixed(3)),
    confidenceLabel: confidenceLabel(confidence),
    responseMode: params.context.responseMode,
    confidenceVisible: confidenceVisibility,
    verificationVisible: verificationVisibility,
    queryClass: params.context.queryClass,
    requiresCitation: params.context.requiresCitation,
    citationCount: citedKnownSourceIds.length + retrievedCitationCount,
    sourceCount: params.context.rankedSources.length,
    flags,
  };

  const transparencyPrefix = shouldShowTransparencyNote
    ? "Verification note: confidence is low because available evidence is limited. I am avoiding unsupported claims.\n\n"
    : "";

  const hasVerificationSection = /(^|\n)#{1,3}\s*Verification\b/i.test(normalizedAnswer);
  const verificationBlock =
    verificationVisibility && !hasVerificationSection
      ? `\n\n${buildVerificationBlock(report, params.context.rankedSources)}`
      : "";

  let finalContent = `${transparencyPrefix}${normalizedAnswer}${verificationBlock}`.trim();
  if (params.context.mtnHeroesOfChangeMode) {
    finalContent = applyMtnLowConfidencePrefix(finalContent, {
      confidenceScore: confidence,
      flags,
      answerHasUncertainty:
        uncertaintyDisclosure || /^verification needed\b/i.test(finalContent.trim()),
    });
  }

  return {
    content: finalContent,
    report,
  };
}

export function recordQualityObservation(
  report: AnswerQualityReport
): QualityMonitoringSnapshot {
  qualityStats.totalResponses += 1;
  if (report.confidenceLabel === "high") qualityStats.highConfidenceResponses += 1;
  if (report.confidenceLabel === "low") qualityStats.lowConfidenceResponses += 1;
  if (report.citationCount > 0) qualityStats.responsesWithCitation += 1;
  if (
    report.flags.includes("missing_citations") ||
    report.flags.includes("unsupported_claims") ||
    report.flags.includes("fabricated_citations") ||
    report.flags.includes("ocr_not_verified") ||
    report.flags.includes("attachment_analysis_unavailable")
  ) {
    qualityStats.responsesWithHallucinationRisk += 1;
  }
  if (report.verificationVisible) {
    qualityStats.responsesWithVerification += 1;
  }

  const total = Math.max(1, qualityStats.totalResponses);
  return {
    totalResponses: qualityStats.totalResponses,
    highConfidenceRate: Number(
      (qualityStats.highConfidenceResponses / total).toFixed(3)
    ),
    lowConfidenceRate: Number(
      (qualityStats.lowConfidenceResponses / total).toFixed(3)
    ),
    citationCoverageRate: Number(
      (qualityStats.responsesWithCitation / total).toFixed(3)
    ),
    hallucinationRiskRate: Number(
      (qualityStats.responsesWithHallucinationRisk / total).toFixed(3)
    ),
    verificationRate: Number(
      (qualityStats.responsesWithVerification / total).toFixed(3)
    ),
  };
}

export function toRetrievalSystemMessage(
  context: AnswerQualityContext
): ChatCompletionMessage[] {
  if (!context.retrievalContextBlock) return [];
  return [{ role: "system", content: context.retrievalContextBlock }];
}
