"use client";

import { Mail, MessageCircle } from "lucide-react";
import { buildInviteLinks } from "@/lib/growth/inviteLinks";

export function InviteShareActions({ url, kind }: { url: string; kind: "referral" | "affiliate" }) {
  const links = buildInviteLinks(url, kind);
  if (!links) return null;
  const className = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-accent/10";
  return (
    <div className="mt-3 space-y-2">
      <div className="flex flex-wrap gap-2">
        <a className={className} href={links.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" aria-hidden /> Share on WhatsApp
        </a>
        <a className={className} href={links.email}>
          <Mail className="h-4 w-4" aria-hidden /> Invite by email
        </a>
      </div>
      <p className="text-xs text-muted">Choose a friend or group that welcomes invitations. Review your message before sending. Sending alone does not earn a reward.</p>
    </div>
  );
}
