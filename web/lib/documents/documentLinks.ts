/** Document hyperlinks are data, never executable markup. */
export function safeDocumentLink(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 2048 || /[\s\u0000-\u001f]/.test(raw)) return null;
  try {
    const url = new URL(raw);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password
      ? url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29") : null;
  } catch { return null; }
}
