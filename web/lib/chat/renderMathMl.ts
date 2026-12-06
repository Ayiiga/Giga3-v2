import { renderToString } from "katex";

/** Shared bounded, untrusted-TeX renderer. Never pass arbitrary HTML through. */
export function renderSafeMathMl(tex: string, display = false): string | null {
  if (typeof tex !== "string" || !tex.trim() || tex.length > 2000) return null;
  try {
    return renderToString(tex, {
      output: "mathml", displayMode: display, trust: false,
      throwOnError: true, maxExpand: 100, maxSize: 12,
    });
  } catch {
    return null;
  }
}

export function documentMathSource(tex: string, display = false): string {
  if (tex.includes("$") || tex.includes("\n")) return display ? "\\[" + tex + "\\]" : "\\(" + tex + "\\)";
  const delimiter = display ? "$$" : "$";
  return delimiter + tex + delimiter;
}
