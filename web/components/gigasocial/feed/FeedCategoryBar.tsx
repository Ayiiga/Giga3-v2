"use client";

import { cn } from "@/lib/utils";
import { FEED_CATEGORIES, type FeedCategoryId } from "@/lib/gigasocial/feedCategories";
import { memo } from "react";

export const FeedCategoryBar = memo(function FeedCategoryBar({
  value,
  onChange,
}: {
  value: FeedCategoryId;
  onChange: (category: FeedCategoryId) => void;
}) {
  const categoryButton = (category: (typeof FEED_CATEGORIES)[number]) => {
    const active = value === category.id;
    return (
      <button
        key={category.id}
        type="button"
        role="tab"
        aria-selected={active}
        onClick={() => onChange(category.id)}
        className={cn(
          "inline-flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-full border px-1 py-1 text-center text-xs font-semibold sm:gap-1.5 sm:px-3",
          active
            ? "border-accent/40 bg-accent/10 text-foreground"
            : "border-border bg-white text-muted hover:border-accent/25 hover:text-foreground"
        )}
      >
        <span className="hidden sm:inline" aria-hidden>{category.emoji}</span>
        {category.label}
      </button>
    );
  };
  return (
    <>
      <div className="grid grid-cols-4 gap-1 pb-0.5 sm:gap-2" role="tablist" aria-label="Feed categories">
        {FEED_CATEGORIES.slice(0, 4).map(categoryButton)}
      </div>
      <details className="social-more-categories">
        <summary>More categories</summary>
        <div className="grid grid-cols-3 gap-1 sm:grid-cols-5" role="tablist" aria-label="Additional feed categories">
          {FEED_CATEGORIES.slice(4).map(categoryButton)}
        </div>
      </details>
    </>
  );
});
