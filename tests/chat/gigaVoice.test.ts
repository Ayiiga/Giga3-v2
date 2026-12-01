import { describe, expect, it } from "vitest";
import {
  GIGA_CHAT_VOICES,
  GIGA_VOICE_LANG,
  resolveBrowserVoiceForId,
} from "../../web/lib/chat/gigaVoice";

function mockVoice(name: string, lang: string): SpeechSynthesisVoice {
  return { name, lang, voiceURI: `${name}-${lang}`, localService: true } as SpeechSynthesisVoice;
}

describe("Giga3 shared voice layer", () => {
  it("exposes African English female first and retires the old automatic option", () => {
    const ids = GIGA_CHAT_VOICES.map((v) => v.id);
    expect(ids[0]).toBe("english-african-female");
    expect(ids).not.toContain("english-british");
    expect(GIGA_VOICE_LANG["english-british"]?.primary).toBe("en-GH");
    expect(ids).toContain("abena-twi");
    expect(ids).toContain("musa-hausa");
    expect(ids).toContain("naa-ga");
    expect(ids).toContain("kofi-ewe");
    expect(ids).toContain("adaeze-yoruba");
    expect(ids).toContain("zawadi-swahili");
  });

  it("maps voice ids to BCP-47 language tags with fallbacks", () => {
    expect(GIGA_VOICE_LANG["abena-twi"]?.primary).toBe("ak-GH");
    expect(GIGA_VOICE_LANG["musa-hausa"]?.primary).toBe("ha-NG");
    expect(GIGA_VOICE_LANG["naa-ga"]?.primary).toBe("gaa-GH");
    expect(GIGA_VOICE_LANG["kofi-ewe"]?.primary).toBe("ee-GH");
    expect(GIGA_VOICE_LANG["zawadi-swahili"]?.primary).toBe("sw-KE");
  });

  it("prefers British English when an explicit British profile is selected", () => {
    const voices = [
      mockVoice("English US", "en-US"),
      mockVoice("English UK", "en-GB"),
    ];
    const resolved = resolveBrowserVoiceForId(voices, "english-british-female");
    expect(resolved.voice?.lang).toBe("en-GB");
  });

  it("prefers an installed voice matching the selected profile language", () => {
    const voices = [
      mockVoice("English US", "en-US"),
      mockVoice("Hausa Nigeria", "ha-NG"),
    ];
    const resolved = resolveBrowserVoiceForId(voices, "musa-hausa");
    expect(resolved.voice?.lang).toBe("ha-NG");
  });

  it("falls back to English when the requested African voice is unavailable", () => {
    const voices = [mockVoice("English US", "en-US")];
    const resolved = resolveBrowserVoiceForId(voices, "abena-twi");
    expect(resolved.voice?.lang).toBe("en-US");
    expect(resolved.lang).toBe("en-US");
    expect(resolved.native).toBe(false);
  });

  it("speaks British English with the installed voice tag when en-GB is missing", () => {
    const voices = [mockVoice("English US", "en-US")];
    const resolved = resolveBrowserVoiceForId(voices, "english-british");
    expect(resolved.voice?.lang).toBe("en-US");
    expect(resolved.lang).toBe("en-US");
    expect(resolved.native).toBe(true);
  });

  it("prefers a local English voice over a remote British voice", () => {
    const remote = mockVoice("Google UK English", "en-GB");
    remote.localService = false;
    const local = mockVoice("English US", "en-US");
    const resolved = resolveBrowserVoiceForId([remote, local], "english-british");
    expect(resolved.voice?.name).toBe("English US");
    expect(resolved.lang).toBe("en-US");
    expect(resolved.native).toBe(true);
  });

  it("treats Android en_US tags as English and speaks them as en-US", () => {
    const voices = [mockVoice("English US", "en_US")];
    const resolved = resolveBrowserVoiceForId(voices, "english-british");
    expect(resolved.voice?.name).toBe("English US");
    expect(resolved.lang).toBe("en-US");
    expect(resolved.native).toBe(true);
  });

  it("picks distinct male and female voices and ranks natural voices ahead of compact ones", () => {
    const voices = [
      mockVoice("Daniel Compact", "en-GB"),
      mockVoice("Daniel Enhanced", "en-GB"),
      mockVoice("Serena Natural", "en-GB"),
    ];
    expect(resolveBrowserVoiceForId(voices, "english-british-male").voice?.name).toBe("Daniel Enhanced");
    expect(resolveBrowserVoiceForId(voices, "english-british-female").voice?.name).toBe("Serena Natural");
  });

  it("uses a local English fallback when the preferred voice is available only online", () => {
    const online = mockVoice("Serena Natural", "en-GB");
    online.localService = false;
    const local = mockVoice("English US", "en-US");
    expect(resolveBrowserVoiceForId([online, local], "english-british-female").voice).toBe(local);
  });

  it("keeps a remote British voice when no local English voice exists", () => {
    const remote = mockVoice("Google UK English", "en-GB");
    remote.localService = false;
    const resolved = resolveBrowserVoiceForId([remote], "english-british");
    expect(resolved.voice?.lang).toBe("en-GB");
    expect(resolved.lang).toBe("en-GB");
  });
});
