/** User-initiated invitation links. No contacts are collected or messages sent here. */
export function buildInviteLinks(rawUrl: string, kind: "referral" | "affiliate") {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:" || url.hostname !== "www.giga3ai.com" || url.port || url.username || url.password || !url.searchParams.get("ref")) return null;
    const text = kind === "affiliate"
      ? "Explore Giga3 AI for learning and productivity. I may earn an affiliate commission on qualifying conversions."
      : "Try Giga3 AI for learning and productivity. Eligible referred accounts may receive bonus credits.";
    const body = text + "\n" + url.toString();
    return {
      whatsapp: "https://wa.me/?text=" + encodeURIComponent(body),
      email: "mailto:?subject=" + encodeURIComponent("Explore Giga3 AI") + "&body=" + encodeURIComponent(body),
    };
  } catch {
    return null;
  }
}
