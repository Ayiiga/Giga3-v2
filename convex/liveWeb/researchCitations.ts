import { validatePublicHttpUrl } from "./liveWebSecurity";
import type { LiveWebSource } from "./types";

/** Reference identifiers refer to the exact retrieval snapshot, not its later sorted cards. */
export function researchCitationContext(sources: readonly LiveWebSource[]): string {
  const refs = sources.flatMap((source, index) => {
    const result = validatePublicHttpUrl(source.uri);
    return result.ok ? ["[W" + (index + 1) + "] " + source.title.replace(/[\r\n]+/g, " ").slice(0, 200) + " — " + result.url.toString()] : [];
  });
  if (!refs.length) return "";
  return [
    "Research citation references (use these IDs beside each supported claim, never invent IDs or infer a claim from the URL):",
    ...refs,
    "Use [W1], [W2], etc., only where the retrieved evidence supports the claim. The application converts these references to clickable links. Do not use internal S/P identifiers. Distinguish a retrieved page from a search snippet.",
  ].join("\n");
}

export function resolveResearchCitations(answer: string, sources: readonly LiveWebSource[]): string {
  let fence: string | null = null;
  let unresolved = false;
  const output = answer.split("\n").map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && line.trim() === marker[1]) fence = null;
      return line;
    }
    if (fence) return line;
    return line.split(/(`+[^`\n]*`+)/g).map((part, i) => i % 2 ? part :
      part.replace(/(?:\[|&(?:amp;)?#(?:0*91|x0*5b);)W(\d+)(?:\]|&(?:amp;)?#(?:0*93|x0*5d);)(?!\()/gi, (_match, id: string) => {
        const source = sources[Number(id) - 1];
        const result = source && validatePublicHttpUrl(source.uri);
        if (!result || !result.ok) {
          unresolved = true;
          return "(source unavailable)";
        }
        const url = result.url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29");
        return "[Source " + Number(id) + "](" + url + ")";
      })
    ).join("");
  }).join("\n");
  return unresolved ? output + "\n\nSome citation references could not be matched to retrieved sources; those claims need independent verification." : output;
}

/** Limited overlap screening against evidence already retrieved; not a plagiarism or licence verdict. */
export function hasLongEvidenceOverlap(answer: string, sources: readonly LiveWebSource[]): boolean {
  const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const text = words(answer.slice(0, 40000));
  const size = 20;
  if (text.length < size) return false;
  const windows = new Set<string>();
  for (let i = 0; i + size <= text.length; i++) windows.add(text.slice(i, i + size).join(" "));
  return sources.some(source => {
    const excerpt = words((source.excerpt ?? "").slice(0, 4000));
    for (let i = 0; i + size <= excerpt.length; i++) {
      if (windows.has(excerpt.slice(i, i + size).join(" "))) return true;
    }
    return false;
  });
}

/** Count only links whose reference number AND destination match the retrieved snapshot. */
export function matchedResearchCitationCount(answer: string, sources: readonly LiveWebSource[]): number {
  const ids = new Set<number>();
  const prose = answer.replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, "").replace(/`+[^`\n]*`+/g, "");
  for (const match of prose.matchAll(/\[Source (\d+)\]\((https?:\/\/[^\s)]+)\)/g)) {
    const id = Number(match[1]);
    const source = sources[id - 1];
    const result = source && validatePublicHttpUrl(source.uri);
    if (result?.ok && result.url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29") === match[2]) ids.add(id);
  }
  return ids.size;
}
