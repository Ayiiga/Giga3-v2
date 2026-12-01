import { DEFAULT_ENGLISH_VOICE_ID } from "@/lib/speech/gigaVoiceProfiles";

const STORAGE_KEY = "giga3_voice_language_id";
export const DEFAULT_VOICE_ID = DEFAULT_ENGLISH_VOICE_ID;

function normalizeVoiceId(id: string | null): string {
  return !id || id === "english-british" ? DEFAULT_VOICE_ID : id;
}

export const VOICE_LANGUAGE_EVENT = "giga3:voice-language";

export function readVoiceLanguageId(): string {
  if (typeof window === "undefined") return DEFAULT_VOICE_ID;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const selected = normalizeVoiceId(stored);
    if (stored === "english-british") {
      try { localStorage.setItem(STORAGE_KEY, selected); } catch { /* still return the new default */ }
    }
    return selected;
  } catch {
    return DEFAULT_VOICE_ID;
  }
}

export function writeVoiceLanguageId(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const selected = normalizeVoiceId(id);
    localStorage.setItem(STORAGE_KEY, selected);
    window.dispatchEvent(new CustomEvent(VOICE_LANGUAGE_EVENT, { detail: selected }));
  } catch {
    /* ignore quota / private mode */
  }
}

export function subscribeVoiceLanguageId(
  listener: (voiceId: string) => void
): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = (event: Event) => {
    const detail = (event as CustomEvent<string>).detail;
    if (typeof detail === "string") listener(normalizeVoiceId(detail));
  };
  window.addEventListener(VOICE_LANGUAGE_EVENT, handler);
  return () => window.removeEventListener(VOICE_LANGUAGE_EVENT, handler);
}
