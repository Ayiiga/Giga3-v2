import { describe, expect, it } from "vitest";
import { buildInviteLinks } from "../../web/lib/growth/inviteLinks";

describe("voluntary Giga3 AI invitations", () => {
  it("opens a WhatsApp recipient picker and a recipient-free email draft with the original attribution", () => {
    const url = "https://www.giga3ai.com/chat/login?ref=AB12";
    const links = buildInviteLinks(url, "referral")!;
    expect(new URL(links.whatsapp).searchParams.get("text")).toContain(url);
    expect(links.email.startsWith("mailto:?")).toBe(true);
    expect(decodeURIComponent(links.email)).toContain(url);
    expect(decodeURIComponent(links.email)).toContain("Eligible referred accounts");
  });
  it("discloses the affiliate incentive without guaranteeing a reward", () => {
    const links = buildInviteLinks("https://www.giga3ai.com/?ref=affiliate123", "affiliate")!;
    expect(decodeURIComponent(links.email)).toContain("may earn an affiliate commission on qualifying conversions");
  });
  it("rejects unsafe, off-site, credential-bearing and unattributed URLs", () => {
    for (const url of ["javascript:alert(1)", "http://www.giga3ai.com/?ref=ABC", "https://evil.example/?ref=ABC", "https://www.giga3ai.com.evil.example/?ref=ABC", "https://user@www.giga3ai.com/?ref=ABC", "https://www.giga3ai.com/"]) {
      expect(buildInviteLinks(url, "referral")).toBeNull();
    }
  });
});
