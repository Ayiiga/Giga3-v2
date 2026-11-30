import { readVoiceLanguageId } from "@/lib/chat/voiceLanguagePreference";
import type { GigaLearnVoice } from "@/lib/gigalearn/concreteObjects";
import type { PronunciationPart } from "@/lib/gigalearn/pronunciation";
import { logSpeechDiagnostic } from "@/lib/speech/browserSpeechDiagnostics";
import { ENGLISH_VOICE_PROFILES, GIGA_VOICE_LANG, isExplicitEnglishVoice } from "@/lib/speech/gigaVoiceProfiles";
import {
  cancelBrowserSpeechSynthesis,
  currentSpeechGeneration,
  isActiveSpeechGeneration,
  onSpeechCancel,
  isSpeechSynthActive,
  resumePausedSpeech,
  resumeSpeechEngine,
  scheduleSpeechAfterGap,
  SPEECH_ONSTART_WATCHDOG_MS,
  SPEECH_RESUME_WATCHDOG_MS,
  waitUntilSpeechEngineIdle,
} from "@/lib/speech/browserSpeechSession";
import {
  getCachedBrowserVoices,
  loadBrowserVoices,
  resolveVoiceByUri,
  warmUpBrowserVoices,
} from "@/lib/speech/loadBrowserVoices";
import {
  isBenignSpeechError,
  speechErrorCode,
} from "@/lib/speech/speechErrorHandling";
import {
  matchBrowserVoice,
  speechLangTag,
  type MatchedBrowserVoice,
  type VoiceLangConfig,
} from "@/lib/speech/matchBrowserVoice";

const LEARN_VOICE_IDS = [
  "english",
  ...ENGLISH_VOICE_PROFILES.map((voice) => voice.id),
  "abena-twi",
  "musa-hausa",
  "naa-ga",
  "kofi-ewe",
  "ade-yoruba",
  "zawadi-swahili",
] as const;

/** Retain the existing male preference for these African-language profiles. */
const MALE_WARM_VOICE_IDS = new Set(["musa-hausa", "kofi-ewe"]);

/** GigaLearn voice ids reuse the shared chat BCP-47 map (no duplicate tags). */
export const GIGALEARN_VOICE_LANG: Record<string, VoiceLangConfig> = Object.fromEntries(
  LEARN_VOICE_IDS.map((id) => {
    const base = GIGA_VOICE_LANG[id] ?? GIGA_VOICE_LANG["english-british"];
    return [
      id,
      MALE_WARM_VOICE_IDS.has(id) ? { ...base, preferWarmMale: true } : { ...base },
    ];
  })
);

export type ResolvedSpeechVoice = MatchedBrowserVoice;

/** Pure resolver — pick the best installed browser voice for a GigaLearn profile. */
export function resolveBrowserVoiceForProfile(
  voices: SpeechSynthesisVoice[],
  voiceId?: string
): ResolvedSpeechVoice {
  const config = GIGALEARN_VOICE_LANG[voiceId || "english"] ?? GIGALEARN_VOICE_LANG.english;
  return matchBrowserVoice(voices, config);
}

function pronunciationVoiceId(voiceId: string): string {
  if (voiceId !== "english") return voiceId;
  const preferred = readVoiceLanguageId();
  return isExplicitEnglishVoice(preferred) ? preferred : voiceId;
}

export function resolvePronunciationParts(
  voices: SpeechSynthesisVoice[],
  parts: PronunciationPart[]
): Array<{ text: string; lang: string; voice: SpeechSynthesisVoice | null; voiceUri: string | null }> {
  const spoken: Array<{ text: string; lang: string; voice: SpeechSynthesisVoice | null; voiceUri: string | null }> = [];

  for (const part of parts) {
    const config = GIGALEARN_VOICE_LANG[pronunciationVoiceId(part.voiceId)] ?? GIGALEARN_VOICE_LANG.english;
    const match = matchBrowserVoice(voices, config);
    if (part.requireNative && !match.native) {
      const fallback = part.phoneticFallback?.trim();
      if (!fallback) continue;
      const english = matchBrowserVoice(voices, GIGALEARN_VOICE_LANG[pronunciationVoiceId("english")]);
      spoken.push({
        text: fallback,
        lang: english.lang,
        voice: english.voice,
        voiceUri: english.voice?.voiceURI ?? null,
      });
      continue;
    }
    const text = part.text.trim();
    if (!text) continue;
    spoken.push({
      text,
      lang: match.lang,
      voice: match.voice,
      voiceUri: match.voice?.voiceURI ?? null,
    });
  }

  return spoken;
}

/** Keep every utterance alive until playback ends. Chrome collects unreferenced ones. */
let retainedLearnUtterances: SpeechSynthesisUtterance[] = [];
let learnPlaybackWatchdog: ReturnType<typeof setInterval> | null = null;
let learnPlaybackActive = false;
let cancelLearnRequest: (() => void) | undefined;

function clearLearnPlaybackWatchdog(): void {
  if (learnPlaybackWatchdog == null) return;
  clearInterval(learnPlaybackWatchdog);
  learnPlaybackWatchdog = null;
}

function resetGigaLearnPlaybackState(): void {
  learnPlaybackActive = false;
  retainedLearnUtterances = [];
  clearLearnPlaybackWatchdog();
}

onSpeechCancel(() => {
  const cancel = cancelLearnRequest;
  cancelLearnRequest = undefined;
  resetGigaLearnPlaybackState();
  cancel?.();
});

export function isGigaLearnVoiceSpeaking(): boolean {
  return learnPlaybackActive;
}

export function stopGigaLearnVoice(): void {
  cancelBrowserSpeechSynthesis();
}

function resolveLivePartVoice(
  part: { voice: SpeechSynthesisVoice | null; voiceUri: string | null; lang: string },
  useVoice: boolean
): SpeechSynthesisVoice | null {
  if (!useVoice || !part.voiceUri) return null;
  const live = resolveVoiceByUri(getCachedBrowserVoices(), part.voiceUri);
  return live ?? part.voice;
}

function queueUtterances(
  parts: Array<{ text: string; lang: string; voice: SpeechSynthesisVoice | null; voiceUri: string | null }>,
  rate: number,
  pitch: number,
  session: number,
  callbacks?: PlaybackCallbacks
): void {
  retainedLearnUtterances = [];
  learnPlaybackActive = true;

  void waitUntilSpeechEngineIdle(() => isActiveSpeechGeneration(session)).then(() => {
    if (!isActiveSpeechGeneration(session)) return;

    const synth = window.speechSynthesis;
    resumeSpeechEngine();

    clearLearnPlaybackWatchdog();
    learnPlaybackWatchdog = setInterval(() => {
      if (!isActiveSpeechGeneration(session)) {
        clearLearnPlaybackWatchdog();
        return;
      }
      resumePausedSpeech();
    }, SPEECH_RESUME_WATCHDOG_MS);

    let index = 0;
    let heardPart = false;

    const finish = () => {
      if (!isActiveSpeechGeneration(session)) return;
      cancelLearnRequest = undefined;
      resetGigaLearnPlaybackState();
      if (!heardPart && callbacks?.onError) callbacks.onError();
      else callbacks?.onEnd?.();
    };

    const speakNext = (noVoiceForPart = false) => {
      if (!isActiveSpeechGeneration(session)) return;
      if (index >= parts.length) {
        finish();
        return;
      }

      const part = parts[index]!;
      let utter: SpeechSynthesisUtterance;
      try {
        utter = new SpeechSynthesisUtterance(part.text.slice(0, 2000));
      } catch {
        index += 1;
        speakNext();
        return;
      }

      const voice = resolveLivePartVoice(part, !noVoiceForPart);
      utter.lang = speechLangTag(voice?.lang || part.lang, "en");
      if (voice) {
        try {
          utter.voice = voice;
        } catch {
          utter.voice = null;
        }
      }
      utter.rate = rate;
      utter.pitch = pitch;

      let settled = false;
      let started = false;
      let onstartWatchdog: ReturnType<typeof setTimeout> | null = null;

      const clearOnstartWatchdog = () => {
        if (onstartWatchdog == null) return;
        clearTimeout(onstartWatchdog);
        onstartWatchdog = null;
      };

      const retryPartWithoutVoice = () => {
        if (settled || !isActiveSpeechGeneration(session)) return;
        settled = true;
        clearOnstartWatchdog();
        try {
          synth.cancel();
        } catch {
          /* ignore */
        }
        void waitUntilSpeechEngineIdle(() => isActiveSpeechGeneration(session)).then(() => {
          if (!isActiveSpeechGeneration(session)) return;
          resumeSpeechEngine();
          speakNext(true);
        });
      };

      const advance = (completed = false) => {
        if (settled || !isActiveSpeechGeneration(session)) return;
        settled = true;
        clearOnstartWatchdog();
        heardPart ||= completed;
        const nextIndex = index + 1;
        if (nextIndex >= parts.length) {
          finish();
          return;
        }
        scheduleSpeechAfterGap(
          () => {
            if (!isActiveSpeechGeneration(session)) return;
            index = nextIndex;
            speakNext();
          },
          undefined,
          () => isActiveSpeechGeneration(session)
        );
      };

      utter.onstart = () => {
        if (settled || !isActiveSpeechGeneration(session)) return;
        clearOnstartWatchdog();
        if (!started) {
          started = true;
          logSpeechDiagnostic("speak_onstart", { session, module: "gigalearn", chunk: index });
        }
      };
      utter.onend = () => {
        logSpeechDiagnostic("speak_onend", { session, module: "gigalearn", chunk: index });
        advance(true);
      };
      utter.onerror = (event) => {
        if (settled || !isActiveSpeechGeneration(session)) return;
        clearOnstartWatchdog();
        const code = speechErrorCode(event);
        logSpeechDiagnostic("speak_onerror", { session, module: "gigalearn", chunk: index, code });
        if (isBenignSpeechError(code)) {
          advance();
          return;
        }
        if (!noVoiceForPart && part.voiceUri) {
          logSpeechDiagnostic("speak_retry", { session, module: "gigalearn", reason: "error", code });
          retryPartWithoutVoice();
          return;
        }
        advance();
      };

      retainedLearnUtterances.push(utter);
      logSpeechDiagnostic("speak_chunk", {
        session,
        module: "gigalearn",
        chunk: index,
        lang: utter.lang,
        voiceName: voice?.name ?? null,
      });

      const engineActiveBeforeSpeak = isSpeechSynthActive();
      onstartWatchdog = window.setTimeout(() => {
        if (started || settled || !isActiveSpeechGeneration(session)) return;
        const engineAcceptedThisUtterance = isSpeechSynthActive() && !engineActiveBeforeSpeak;
        if (engineAcceptedThisUtterance) {
          if (!started) {
            started = true;
            logSpeechDiagnostic("speak_onstart", {
              session,
              module: "gigalearn",
              chunk: index,
              inferred: true,
            });
          }
          return;
        }
        logSpeechDiagnostic("speak_retry", { session, module: "gigalearn", reason: "onstart_watchdog", chunk: index });
        if (!noVoiceForPart && part.voiceUri) {
          retryPartWithoutVoice();
          return;
        }
        advance();
      }, SPEECH_ONSTART_WATCHDOG_MS);

      try {
        synth.speak(utter);
      } catch {
        clearOnstartWatchdog();
        advance();
      }
    };

    speakNext();
  });
}

/** Returns whether speech was queued. The completion callback runs after the final utterance. */
export async function speakWithGigaLearnVoice(args: SpeakWithGigaLearnVoiceArgs): Promise<boolean> {
  const voiceId = pronunciationVoiceId(args.voiceId || "english");
  return speakPronunciationSequence(
    [{ text: args.text, voiceId }],
    {
      rate: args.rate ?? 0.9,
      pitch: args.pitch ?? 1,
      onEnd: args.onEnd,
      onError: args.onError,
      onCancel: args.onCancel,
    }
  );
}

type PlaybackCallbacks = {
  onEnd?: () => void;
  onError?: () => void;
  onCancel?: () => void;
};

export type SpeakWithGigaLearnVoiceArgs = PlaybackCallbacks & {
  text: string;
  voiceId?: string;
  rate?: number;
  pitch?: number;
};

/** Speak English first, then a native African voice or an English phonetic guide. */
export async function speakPronunciationSequence(
  parts: PronunciationPart[],
  options?: PlaybackCallbacks & { rate?: number; pitch?: number }
): Promise<boolean> {
  if (typeof window === "undefined" || !window.speechSynthesis ||
    typeof SpeechSynthesisUtterance !== "function") return false;
  const queued = parts.some((part) => part.text.trim() || part.phoneticFallback?.trim());
  if (!queued) return false;

  warmUpBrowserVoices();
  stopGigaLearnVoice();
  const session = currentSpeechGeneration();
  cancelLearnRequest = options?.onCancel;

  logSpeechDiagnostic("speak_start", {
    session,
    module: "gigalearn",
    parts: parts.length,
  });

  try {
    const voices = await loadBrowserVoices();
    if (!isActiveSpeechGeneration(session)) return false;
    const resolved = resolvePronunciationParts(voices, parts);
    if (resolved.length === 0) {
      cancelLearnRequest = undefined;
      return false;
    }
    queueUtterances(resolved, options?.rate ?? 0.9, options?.pitch ?? 1, session, options);
    return true;
  } catch {
    if (isActiveSpeechGeneration(session)) cancelLearnRequest = undefined;
    return false;
  }
}

export function voiceProfileLanguageLabel(voice: GigaLearnVoice | undefined): string {
  if (!voice) return "English";
  return voice.language.split("·")[0]?.trim() || voice.language;
}
