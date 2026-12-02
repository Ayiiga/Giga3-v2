"use client";

import { ProductCover } from "@/components/marketplace/ProductCover";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { formatGhs } from "@/lib/marketplace/catalog";
import {
  DISCOVERY_COLLECTIONS,
  PRICE_FILTERS,
  listingMatchesCollection,
  listingMatchesPrice,
  type DiscoveryCollectionId,
} from "@/lib/marketplace/discovery";
import { api } from "convex/_generated/api";
import { useQuery } from "convex/react";
import { ArrowUpRight, BadgeCheck, Search, SlidersHorizontal, Store, X } from "lucide-react";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { marketplacePhysicalItemPath } from "@/lib/seo/publicPaths";

const PAGE_SIZE = 24;

const COLLECTION_SHORT_LABELS: Record<DiscoveryCollectionId, string> = {
  "physical-goods": "Physical goods",
  "ebooks-learning": "Books & learning",
  "courses-training": "Courses",
  "ai-prompts": "AI resources",
  "design-templates": "Design",
  "software-dev": "Software",
  "creator-resources": "Creator tools",
};

function collectionButtonClass(active: boolean) {
  return `min-h-11 shrink-0 rounded-full border px-3.5 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm ${
    active
      ? "border-violet-700 bg-violet-700 text-white dark:border-violet-300 dark:bg-violet-300 dark:text-violet-950"
      : "border-border bg-card text-foreground hover:border-violet-400"
  }`;
}

function MarketplaceBrowseInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const debouncedQuery = useDebouncedValue(query, 300);
  const [collectionId, setCollectionId] = useState<DiscoveryCollectionId | "">("");
  const [priceFilterId, setPriceFilterId] = useState<string>("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<"newest" | "price-low" | "price-high">("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q != null && q !== query) setQuery(q);
    // Sync from deep links only when the URL q changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedQuery, collectionId, priceFilterId, verifiedOnly, sort]);

  // Call production-compatible args only. Server-side discovery filters land with
  // the Convex deploy from this PR; until then filter client-side so browse works.
  const listings = useQuery(api.marketplace.searchListings, {
    query: debouncedQuery || undefined,
    verifiedOnly: verifiedOnly || undefined,
    limit: 80,
  });

  const priceFilter = PRICE_FILTERS.find((p) => p.id === priceFilterId) ?? PRICE_FILTERS[0]!;

  const filteredSorted = useMemo(() => {
    if (!listings) return listings;
    const matched = listings.filter((item) => {
      if (!listingMatchesCollection(item, collectionId)) return false;
      if (!listingMatchesPrice(item.priceGhs, priceFilter.min, priceFilter.max)) return false;
      return true;
    });
    return [...matched].sort((a, b) => {
      if (sort === "price-low") return a.priceGhs - b.priceGhs;
      if (sort === "price-high") return b.priceGhs - a.priceGhs;
      const aTime = a.createdAt ?? a.updatedAt ?? 0;
      const bTime = b.createdAt ?? b.updatedAt ?? 0;
      return bTime - aTime;
    });
  }, [listings, collectionId, priceFilter.min, priceFilter.max, sort]);

  const visible = filteredSorted?.slice(0, visibleCount) ?? null;
  const hasMore = Boolean(filteredSorted && filteredSorted.length > visibleCount);

  const extraFilterCount = Number(Boolean(priceFilterId)) + Number(verifiedOnly) + Number(sort !== "newest");
  const hasRefinements = Boolean(query || collectionId || extraFilterCount);

  function resetRefinements() {
    setQuery("");
    setCollectionId("");
    setPriceFilterId("");
    setVerifiedOnly(false);
    setSort("newest");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <Container className="discover-stable document-compact py-3 pb-[calc(var(--primary-nav-offset,0px)+1rem)] sm:py-5">
      <div id="marketplace-catalogue" className="mx-auto max-w-5xl scroll-mt-20 space-y-3 sm:space-y-4">
        <div className="space-y-2.5 rounded-2xl border border-border bg-card p-2.5 sm:p-4">
          <div className="relative min-w-0">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-accent" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              aria-label="Search marketplace"
              className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-12 text-base text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query ? (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-0.5 top-0.5 grid h-11 w-11 place-items-center rounded-lg text-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                <X className="h-4 w-4" aria-hidden />
              </button>
            ) : null}
          </div>
          <div className="-mx-0.5 flex min-w-0 gap-1.5 overflow-x-auto px-0.5 py-1 sm:flex-wrap" role="group" aria-label="Marketplace collections">
            <button type="button" aria-pressed={collectionId === ""} onClick={() => setCollectionId("")} className={collectionButtonClass(collectionId === "")}>
              All products
            </button>
            {DISCOVERY_COLLECTIONS.map((collection) => (
              <button key={collection.id} type="button" aria-pressed={collectionId === collection.id} onClick={() => setCollectionId(collection.id)} className={collectionButtonClass(collectionId === collection.id)}>
                {COLLECTION_SHORT_LABELS[collection.id]}
              </button>
            ))}
          </div>
          <details className="rounded-xl border border-border bg-background px-3">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold leading-6 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
              <SlidersHorizontal className="mr-1.5 inline h-4 w-4 text-accent" aria-hidden /> Filters &amp; sort
              {extraFilterCount ? <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-950">{extraFilterCount} active</span> : null}
            </summary>
            <div className="grid min-w-0 gap-2 pb-3 sm:grid-cols-3 [&_select]:min-h-11 [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-border [&_select]:bg-card [&_select]:px-2 [&_select]:text-sm">
              <select value={priceFilterId} onChange={(e) => setPriceFilterId(e.target.value)} aria-label="Price filter">
                {PRICE_FILTERS.map((price) => <option key={price.id || "any"} value={price.id}>{price.label}</option>)}
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort">
                <option value="newest">Newest</option>
                <option value="price-low">Price: low → high</option>
                <option value="price-high">Price: high → low</option>
              </select>
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-foreground">
                <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="h-4 w-4 rounded accent-violet-700" />
                Verified only
              </label>
            </div>
          </details>
        </div>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 px-0.5">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Browse products</h2>
            <span aria-live="polite" className="text-xs font-medium text-muted">
              {filteredSorted ? `${visible?.length ?? 0} shown` : "Loading…"}
            </span>
          </div>
          {hasRefinements ? (
            <button type="button" onClick={resetRefinements} className="min-h-11 px-1 text-xs font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
              Clear filters
            </button>
          ) : null}
        </div>
        {!visible ? (
          <LoadingState label="Loading marketplace…" />
        ) : visible.length === 0 ? (
          <div className="space-y-3">
            <EmptyState
              icon={Store}
              title="No products found"
              description="Try another search, collection or price — or start a new listing."
            />
            <div className="flex justify-center">
              <ButtonLink href="/marketplace/sell" size="sm">
                Start Selling
              </ButtonLink>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {visible.map((item, index) => {
                const hasPreview = Boolean(
                  item.previewText ||
                    item.previewToc ||
                    item.previewIntro ||
                    item.previewUrl
                );
                const physical = item.productType === "physical_item";
                const itemPath = physical ? marketplacePhysicalItemPath(item._id) : `/marketplace/item/${item._id}/`;
                return (
                  <article
                    key={item._id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm hover:border-violet-400 sm:rounded-[1.25rem] sm:p-3"
                  >
                    <Link href={itemPath} className="block">
                      <ProductCover
                        src={item.coverImageUrl}
                        title={item.title}
                        category={item.category}
                        productType={
                          item.productType ? String(item.productType) : null
                        }
                        className="w-full"
                        aspectClassName="aspect-[4/5]"
                        fit={physical ? "cover" : "contain"}
                        loading={index < 4 ? "eager" : "lazy"}
                      />
                    </Link>
                    <div className="mt-2 flex min-h-0 flex-1 flex-col gap-1 px-0.5">
                      <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                        <Link href={itemPath}>
                          <h3 className="line-clamp-2 break-words text-sm font-semibold leading-snug text-foreground group-hover:text-violet-800 dark:group-hover:text-violet-300 sm:text-[0.95rem]">
                            {item.title}
                          </h3>
                        </Link>
                        <span className="shrink-0 text-sm font-bold tabular-nums text-violet-800 dark:text-violet-300">
                          {formatGhs(item.priceGhs)}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs text-muted">{item.description}</p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                        <span className="rounded-md bg-violet-500/10 px-1.5 py-0.5 text-violet-800 dark:text-violet-200">
                          {item.category}
                        </span>
                        {item.productType === "physical_item" ? (
                          <span className="rounded-md bg-amber-50 px-1.5 py-0.5 font-medium text-amber-800">Enquiry only</span>
                        ) : null}
                        {item.creator?.verified ? (
                          <span className="inline-flex items-center gap-0.5 font-medium text-violet-700 dark:text-violet-300">
                            <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                            Verified
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-auto flex flex-col gap-1.5 pt-2 sm:flex-row sm:flex-wrap">
                        {hasPreview && !physical ? (
                          <Link
                            href={`/marketplace/item/${item._id}/#preview`}
                            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-border px-2 text-[11px] font-medium hover:border-violet-400"
                          >
                            Preview
                          </Link>
                        ) : null}
                        <Link
                          href={itemPath}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-violet-700 px-2 text-xs font-semibold text-white hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {physical ? "Enquire" : item.purchaseReady ? "View & buy" : "View details"}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {hasMore ? (
              <div className="flex justify-center pt-2">
                <Button variant="secondary" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
                  Load more
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </Container>
  );
}

export function MarketplaceBrowseClient() {
  return (
    <ConvexAppShell>
      <Suspense fallback={<LoadingState label="Loading marketplace…" />}>
        <MarketplaceBrowseInner />
      </Suspense>
    </ConvexAppShell>
  );
}
