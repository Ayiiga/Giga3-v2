"use client";

import {
  extractHashtagsFromText,
  stripHashtagsFromText,
} from "@/lib/gigasocial/hashtags";
import { cn } from "@/lib/utils";
import { memo, useId, useMemo, useState } from "react";

function captionLinks(text: string) {
  return text.split(/(https?:\/\/[^\s<>"']+)/gi).map((part, index) => {
    if (index % 2 === 0) return part;
    let url: URL;
    try { url = new URL(part); } catch { return part; }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return part;
    return <a key={index} href={url.href} target="_blank" rel="noopener noreferrer ugc" className="underline">{part}</a>;
  });
}

export const GigaSocialPostCaption = memo(function GigaSocialPostCaption({
  description,
  hashtags,
  className,
}: {
  description: string;
  hashtags?: string[];
  className?: string;
}) {
  const captionText = useMemo(() => stripHashtagsFromText(description), [description]);
  const tags = useMemo(() => {
    const source = hashtags?.length ? hashtags : extractHashtagsFromText(description);
    return [...new Set(source.filter(tag => /^[\p{L}\p{N}_]{1,64}$/u.test(tag)))].slice(0, 12);
  }, [description, hashtags]);
  const [expanded, setExpanded] = useState(false);
  const captionId = useId();
  const canExpand = captionText.length > 140 || captionText.split("\n").length > 3;
  const preview = captionText.split("\n").slice(0, 3).join("\n").slice(0, 140).trimEnd();

  if (!captionText && !tags.length) return null;

  return (
    <div className={cn("gigasocial-post-caption", className)}>
      {captionText ? (
        <p id={captionId} className="gigasocial-post-description whitespace-pre-wrap break-words text-foreground">
          {canExpand && !expanded ? preview + "…" : captionLinks(captionText)}
        </p>
      ) : null}
      {canExpand ? <button type="button" className="social-caption-toggle" aria-expanded={expanded}
        aria-controls={captionId} onClick={() => setExpanded(value => !value)}>{expanded ? "See less" : "See more"}</button> : null}
      {tags.length ? (
        <p
          className="gigasocial-post-hashtags mt-1 line-clamp-2 text-[11px] leading-snug text-muted"
          aria-label="Post hashtags"
        >
          {tags.map(tag => (
            <a key={tag} href={`/gigasocial/?hashtag=${encodeURIComponent(tag)}`} className="mr-2 underline">#{tag}</a>
          ))}
        </p>
      ) : null}
    </div>
  );
});
