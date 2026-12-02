"use client";

import { ProductCover } from "@/components/marketplace/ProductCover";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { formatGhs } from "@/lib/marketplace/catalog";
import { copyTextToClipboard, buildShareDestination } from "@/lib/marketplace/promotionalCaption";
import { formatTimestamp } from "@/lib/datetime";
import { api } from "convex/_generated/api";
import { useQuery } from "convex/react";
import { BadgeCheck, Link2, Store, ShoppingBasket, Share2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { parseEnquiryBasket, enquiryBasketStorageKey } from "@/lib/marketplace/enquiryBasket";

function CreatorStorefrontInner() {
  const params = useSearchParams();
  const handle = (params.get("handle") ?? "").trim().toLowerCase();
  return <Storefront key={handle} handle={handle} />;
}

function Storefront({ handle }: { handle: string }) {

  const [copied, setCopied] = useState(false);
  const [shareNotice, setShareNotice] = useState("");
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [basketReady, setBasketReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const basketKey = enquiryBasketStorageKey(handle);
  const profile = useQuery(api.creatorProfiles.getByHandle, handle ? { handle } : "skip");
  const storefront = useQuery(api.marketplace.listPublishedByHandle, handle ? { handle, limit: 48, search, offset } : "skip");
  const listingIds = useMemo(() => Object.keys(basket).sort(), [basket]);
  const resolvedBasket = useQuery(api.marketplace.resolveStorefrontBasket, handle && listingIds.length ? { handle, listingIds } : "skip");

  useEffect(() => {
    try {
      setBasket(parseEnquiryBasket(window.localStorage.getItem(basketKey)));
    } catch {
      setStorageAvailable(false);
    }
    setBasketReady(true);
  }, [basketKey]);

  useEffect(() => {
    if (!basketReady) return;
    try {
      window.localStorage.setItem(basketKey, JSON.stringify(basket));
    } catch {
      setStorageAvailable(false);
    }
  }, [basket, basketKey, basketReady]);

  if (!handle) {
    return (
      <EmptyState
        icon={Store}
        title="Missing creator handle"
        description="Open a storefront from a product page, or use /creator/?handle=yourname."
      />
    );
  }

  if (profile === undefined) {
    return <LoadingState label="Loading storefront…" />;
  }

  if (!profile) {
    return (
      <EmptyState
        icon={Store}
        title="Creator not found"
        description="This handle is not linked to a public seller profile."
      />
    );
  }

  const listings = storefront?.listings ?? [];
  const sharePath = `/creator/?handle=${encodeURIComponent(profile.handle)}`;

  const shopUrl = `https://www.giga3ai.com${sharePath}`;
  const shopCaption = `Discover products from ${profile.displayName} on Giga3 AI Marketplace.`;
  const filteredListings = listings;
  const basketItems = (resolvedBasket ?? []).flatMap(row => row.item ? [row.item] : []);
  const unavailableIds = resolvedBasket ? listingIds.filter(id => !basketItems.some(item => item._id === id)) : [];
  const basketCount = Object.values(basket).reduce((sum, count) => sum + count, 0);
  const basketLoading = listingIds.length > 0 && resolvedBasket === undefined;
  const subtotal = basketItems.reduce((sum, item) => sum + Math.round(item.priceGhs * 100) * (basket[item._id] ?? 0), 0) / 100;

  function changeQuantity(id: string, delta: number) {
    if (!basketReady) return;
    setBasket(previous => {
      const next = { ...previous };
      const quantity = Math.min(99, Math.max(0, (previous[id] ?? 0) + delta));
      if (quantity === 0) delete next[id];
      else if (previous[id] || Object.keys(previous).length < 200) next[id] = quantity;
      return next;
    });
  }

  async function shareShop() {
    setShareNotice("");
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: profile.displayName, text: shopCaption, url: shopUrl });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
    const ok = await copyTextToClipboard(`${shopCaption}\n${shopUrl}`);
    setShareNotice(ok ? "Shop link and caption copied. Paste into your preferred app or Status." : "Could not copy. Use the shop link or channel buttons.");
  }

  async function copyShareLink() {
    try {
      const ok = await copyTextToClipboard(shopUrl);
      if (!ok) throw new Error("Copy failed");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-[calc(var(--primary-nav-offset,0px)+1.25rem)] sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ButtonLink href="/marketplace" variant="ghost" size="sm">
          ← Marketplace
        </ButtonLink>
        <button
          type="button"
          onClick={() => void copyShareLink()}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-sm"
        >
          <Link2 className="h-4 w-4" aria-hidden />
          {copied ? "Link copied" : "Copy shop link"}
        </button>
        <button type="button" onClick={() => void shareShop()} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white"><Share2 className="h-4 w-4" aria-hidden /> Share storefront</button>
      </div>
      {shareNotice ? <p role="status" className="text-sm text-muted">{shareNotice}</p> : null}

      <header className="rounded-2xl border border-border bg-card p-5 sm:p-7">
        <div className="flex gap-4">
          {profile.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt=""
              className="h-16 w-16 shrink-0 rounded-2xl object-cover sm:h-20 sm:w-20"
            />
          ) : (
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-800 text-xl font-bold text-white sm:h-20 sm:w-20"
              aria-hidden
            >
              {(profile.displayName || "?").slice(0, 1).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {profile.displayName}
              </h1>
              {profile.verified ? (
                <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  <BadgeCheck className="h-5 w-5" aria-hidden />
                  Verified seller
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-muted">@{profile.handle}</p>
            {profile.bio ? (
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                {profile.bio}
              </p>
            ) : null}
            {profile.publicBusinessLocation ? (
              <address className="mt-3 not-italic text-sm text-muted">
                <span className="font-semibold">Business location: </span>
                {profile.publicBusinessLocation.address}, {profile.publicBusinessLocation.town}, {profile.publicBusinessLocation.region}
              </address>
            ) : null}
            <p className="mt-3 text-sm text-muted">
              {profile.totalSales} sales
              {profile.createdAt ? ` · joined ${formatTimestamp(profile.createdAt)}` : ""}
            </p>
          </div>
        </div>
      </header>
      <div className="flex flex-wrap gap-2">
        {(["whatsapp", "telegram", "facebook", "linkedin"] as const).map(channel => (
          <a key={channel} href={buildShareDestination(channel, { title: profile.displayName, text: shopCaption, url: shopUrl })} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl border border-border bg-card px-3 text-sm capitalize">Share on {channel}</a>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <a href="#enquiry-basket" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold"><ShoppingBasket className="h-4 w-4" aria-hidden /> Basket ({basketCount})</a>
        <ButtonLink href="/marketplace/purchases/" variant="secondary" size="sm">Track enquiries</ButtonLink>
      </div>
      <label className="block space-y-1 text-sm font-medium">
        Search this shop
        <input type="search" value={search} onChange={e => { setSearch(e.target.value); setOffset(0); }} maxLength={200} placeholder="Product name or category" className="w-full rounded-xl border border-border bg-card px-4 py-3" />
      </label>

      <section aria-labelledby="storefront-listings-heading">
        <h2 id="storefront-listings-heading" className="mb-3 text-lg font-semibold">
          Products
        </h2>
        {storefront === undefined ? <LoadingState label="Loading products…" /> : listings.length === 0 ? (
          <EmptyState
            icon={Store}
            title={search ? "No matching products" : "No products on this page"}
            description={search ? "Try another search." : "Browse another page or return to the Marketplace."}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {filteredListings.map((item) => (
              <article key={item._id} className="saas-card flex min-w-0 flex-col rounded-2xl p-2.5 sm:p-3">
              <Link
                key={item._id}
                href={item.productType === "physical_item" ? `/marketplace/item/?id=${encodeURIComponent(item._id)}` : `/marketplace/item/${item._id}/`}
                className="flex flex-1 flex-col"
              >
                <ProductCover
                  src={item.coverImageUrl}
                  title={item.title}
                  category={item.category}
                  productType={
                    item.productType ? String(item.productType) : null
                  }
                  className="w-full"
                  aspectClassName="aspect-[3/4]"
                  fit="contain"
                />
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{item.description}</p>
                <p className="mt-2 text-sm font-bold tabular-nums">{formatGhs(item.priceGhs)}</p>
              </Link>
              {item.productType === "physical_item" ? (
                <button type="button" onClick={() => changeQuantity(item._id, 1)} disabled={!basketReady || (basket[item._id] ?? 0) >= 99 || (!basket[item._id] && listingIds.length >= 200)} className="mt-3 min-h-11 rounded-xl bg-emerald-800 px-2 text-sm font-semibold text-white disabled:opacity-50">{(basket[item._id] ?? 0) > 0 ? `Add another (${basket[item._id]} selected)` : "Add to basket"}</button>
              ) : null}
              </article>
            ))}
          </div>
        )}
        {offset > 0 || storefront?.hasMore ? <div className="flex items-center justify-between gap-2">
          <button type="button" disabled={offset === 0} onClick={() => setOffset(n => Math.max(0, n - 48))} className="min-h-11 rounded-xl border px-4 disabled:opacity-50">Previous</button>
          <span className="text-sm text-muted">Page {Math.floor(offset / 48) + 1}</span>
          <button type="button" disabled={!storefront?.hasMore} onClick={() => setOffset(n => n + 48)} className="min-h-11 rounded-xl border px-4 disabled:opacity-50">Next</button>
        </div> : null}
      </section>
      <section id="enquiry-basket" aria-label="Enquiry basket" className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><ShoppingBasket className="h-5 w-5" aria-hidden /> Enquiry basket ({basketCount})</h2>
        <p className="text-sm text-muted">Plan your purchase. Quantities and prices are estimates; stock, delivery fees and any applicable tax must be confirmed before purchase. No order or payment is created here. {storageAvailable ? "Basket saved on this device; prices and availability are checked against the current shop listings." : "Browser storage unavailable; basket is kept only while this page is open."}</p>
        {basketLoading ? <p role="status" className="text-sm text-muted">Checking saved basket items…</p> : basketCount === 0 ? <p className="text-sm text-muted">Add physical products to start your basket.</p> : basketItems.map(item => (
          <div key={item._id} className="space-y-2 rounded-xl border border-border p-3">
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm tabular-nums">{formatGhs(item.priceGhs)} each · {formatGhs(Math.round(item.priceGhs * 100) * (basket[item._id] ?? 0) / 100)}</p>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" aria-label={`Decrease ${item.title} quantity`} onClick={() => changeQuantity(item._id, -1)} className="min-h-11 min-w-11 rounded-lg border border-border">−</button>
              <span aria-live="polite">{basket[item._id]}</span>
              <button type="button" aria-label={`Increase ${item.title} quantity`} onClick={() => changeQuantity(item._id, 1)} disabled={(basket[item._id] ?? 0) >= 99} className="min-h-11 min-w-11 rounded-lg border border-border">+</button>
              <button type="button" onClick={() => setBasket(prev => { const next = { ...prev }; delete next[item._id]; return next; })} className="min-h-11 px-2 text-sm underline">Remove</button>
              <Link href={`/marketplace/item/?id=${encodeURIComponent(item._id)}`} className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 text-sm font-semibold">Ask seller</Link>
            </div>
          </div>
        ))}
        {unavailableIds.map(id => <div key={id} className="flex items-center justify-between gap-2 rounded-xl border p-3"><span className="text-sm">Saved product unavailable ({basket[id]} selected)</span><button type="button" onClick={() => setBasket(prev => { const next = { ...prev }; delete next[id]; return next; })} className="min-h-11 px-2 text-sm underline">Remove</button></div>)}
        <p className="flex justify-between gap-2 font-semibold" aria-live="polite"><span>Estimated subtotal for available items (delivery and applicable tax excluded)</span><span className="tabular-nums">{basketLoading ? "Checking…" : formatGhs(subtotal)}</span></p>
        {basketCount > 0 ? <button type="button" onClick={() => setBasket({})} className="min-h-11 px-2 text-sm underline">Clear basket</button> : null}
      </section>
    </div>
  );
}

export function CreatorStorefrontClient() {
  return (
    <ConvexAppShell>
      <div className="marketing-stable py-6 sm:py-10">
        <Suspense fallback={<LoadingState label="Loading storefront…" />}>
          <CreatorStorefrontInner />
        </Suspense>
      </div>
    </ConvexAppShell>
  );
}
