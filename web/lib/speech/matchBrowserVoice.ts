/**
 * Strict browser-voice matching.
 * A tag matches only itself or a regional variant of the same tag
 * (`ak` ↔ `ak-GH`). `en-GB` does not match `en-US`.
 * The spoken `lang` is always the installed voice's own tag so the
 * engine does not reject the utterance.
 */

type VoiceGender = "male" | "female";

export type VoiceLangConfig = {
  primary: string;
  fallbacks: string[];
  /**
   * When set, rank English/male browser voices toward warmer, more natural
   * options. Female GigaLearn profiles must omit this so their matching is unchanged.
   */
  preferWarmMale?: boolean;
  preferredGender?: VoiceGender;
  /** Exhaust these exact locale tags before considering other English fallbacks within each local/remote tier. */
  priorityLocales?: readonly string[];
};

export type MatchedBrowserVoice = {
  /** BCP-47 tag to assign on the utterance — the voice's own lang when one is chosen. */
  lang: string;
  voice: SpeechSynthesisVoice | null;
  matchedLang: string | null;
  /** True when the chosen voice is in the requested language, not an English stand-in. */
  native: boolean;
};

const ENGLISH_PREFERENCE = ["en-GB", "en-US", "en-GH", "en"];

function normalize(tag: string): string {
  return tag.trim().toLowerCase().replace(/_/g, "-");
}

/** Android WebView sometimes reports `en_US`. SpeechSynthesis expects `en-US`. */
export function speechLangTag(tag: string | null | undefined, fallback = "en"): string {
  const normalized = (tag || "").trim().replace(/_/g, "-");
  return normalized || fallback;
}

export function voiceMatchesLang(voiceLang: string, tag: string): boolean {
  const v = normalize(voiceLang);
  const t = normalize(tag);
  if (!v || !t) return false;
  if (v === t) return true;
  if (v.startsWith(`${t}-`)) return true;
  if (t.startsWith(`${v}-`)) return true;
  return false;
}

function isEnglishTag(tag: string): boolean {
  const t = normalize(tag);
  return t === "en" || t.startsWith("en-");
}

function isLocalVoice(voice: SpeechSynthesisVoice): boolean {
  return voice.localService !== false;
}

function voicesForTag(voices: SpeechSynthesisVoice[], tag: string): SpeechSynthesisVoice[] {
  const wanted = normalize(tag);
  const exact = voices.filter((voice) => normalize(voice.lang || "") === wanted);
  const pool =
    exact.length > 0
      ? exact
      : voices.filter((voice) => voiceMatchesLang(voice.lang || "", tag));
  return pool;
}

function voiceGender(voice: SpeechSynthesisVoice): VoiceGender | undefined {
  const label = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  if (/\b(female|woman|samantha|karen|zira|serena|hazel|libby|sonia|maisie|abena|naa|ezinne|asilia|leah|efua|ama)\b/.test(label)) return "female";
  if (/\b(male|man|david|daniel|arthur|thomas|james|george|ryan|oliver|guy|onyx|musa|kofi|abeo|chilemba|luke|kwame|tunde)\b/.test(label)) return "male";
  return undefined;
}

function scoreVoice(voice: SpeechSynthesisVoice, preferredGender?: VoiceGender): number {
  const label = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  const gender = voiceGender(voice);
  let score = 0;
  if (preferredGender && gender) score += gender === preferredGender ? 16 : -16;
  if (/\b(neural|natural|enhanced|premium|wavenet|studio|journey)\b/.test(label)) score += 8;
  if (/\b(espeak|compact|robot|mbrola)\b/.test(label)) score -= 6;
  return score;
}

export function scoreWarmMaleVoice(voice: SpeechSynthesisVoice): number {
  return scoreVoice(voice, "male");
}

function findFirst(
  voices: SpeechSynthesisVoice[],
  tags: string[],
  preferredGender?: VoiceGender,
  priorityLocales?: readonly string[]
): SpeechSynthesisVoice | undefined {
  const local = voices.filter(isLocalVoice);
  for (const pool of [local, voices]) {
    // Preserve local-first playback. Within a local/remote tier, exhaust African locales first.
    if (priorityLocales?.length) {
      const african = pool.filter(voice => priorityLocales.some(tag => normalize(voice.lang || "") === normalize(tag)));
      const ranked = findFirstInPool(african, [...priorityLocales], preferredGender);
      if (ranked) return ranked;
    }
    const ranked = findFirstInPool(pool, tags, preferredGender);
    if (ranked) return ranked;
  }
  return undefined;
}

function findFirstInPool(pool: SpeechSynthesisVoice[], tags: string[], preferredGender?: VoiceGender): SpeechSynthesisVoice | undefined {
    for (const candidates of preferredGender
      ? [pool.filter((voice) => voiceGender(voice) === preferredGender), pool]
      : [pool]) {
      for (const tag of tags) {
        const best = voicesForTag(candidates, tag)
          .sort((a, b) => scoreVoice(b, preferredGender) - scoreVoice(a, preferredGender))[0];
        if (best) return best;
      }
    }
  return undefined;
}

export function matchBrowserVoice(
  voices: SpeechSynthesisVoice[],
  config?: VoiceLangConfig
): MatchedBrowserVoice {
  const requested = config ? [config.primary, ...config.fallbacks] : ["en-GB", "en-US", "en"];
  const requestedEnglish = !config || isEnglishTag(config.primary);
  const preferredGender = config?.preferredGender ?? (config?.preferWarmMale ? "male" : undefined);
  // On-device voices stay smooth on mobile data. A remote en-GB voice must not
  // beat a local en-US voice, or English playback stutters and drops.
  const nativeVoice =
    findFirst(voices, requested, preferredGender, config?.priorityLocales);

  if (nativeVoice) {
    return {
      lang: speechLangTag(nativeVoice.lang, config?.primary || "en-GB"),
      voice: nativeVoice,
      matchedLang: nativeVoice.lang || null,
      native: true,
    };
  }

  const english =
    findFirst(voices, ENGLISH_PREFERENCE, preferredGender) ??
    voices.find((voice) => isEnglishTag(voice.lang || "")) ??
    null;

  if (english) {
    return {
      lang: speechLangTag(english.lang, "en-GB"),
      voice: english,
      matchedLang: english.lang || null,
      native: requestedEnglish,
    };
  }

  const any = voices.find(isLocalVoice) ?? voices[0] ?? null;
  return {
    lang: speechLangTag(any?.lang, "en"),
    voice: any,
    matchedLang: any?.lang ?? null,
    native: false,
  };
}
