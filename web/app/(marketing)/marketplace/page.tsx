import { Container } from "@/components/ui/Container";
import { ArrowUpRight, Package, ShoppingBag, Store, WalletCards } from "lucide-react";
import Link from "next/link";
import { PublicProductPageShell } from "@/components/seo/PublicProductPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { MARKETPLACE_PAGE_SHELL } from "@/lib/seo/productPageContent";
import dynamic from "next/dynamic";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const MARKETPLACE_META_DESCRIPTION =
  "Discover ebooks, templates, clothes, shoes and other goods on Giga3 AI Marketplace. Buy digital downloads with Paystack in GHS; enquire about physical goods.";

export const metadata = publicMetadata({
  path: "/marketplace",
  title: "Giga3 AI Marketplace — Discover. Buy. Sell. | Giga3 AI",
  description: MARKETPLACE_META_DESCRIPTION,
});

const MarketplaceBrowseClient = dynamic(
  () =>
    import("@/components/marketplace/MarketplaceBrowseClient").then(
      (m) => m.MarketplaceBrowseClient
    ),
  { ssr: false }
);

export default function MarketplacePage() {
  return (
    <>
      <JsonLd
        webPage={{
          path: "/marketplace",
          name: "Giga3 AI Marketplace",
          description: MARKETPLACE_META_DESCRIPTION,
        }}
      />
      <JsonLd
        breadcrumbs={[
          { name: "Giga3 AI", path: "/" },
          { name: "Marketplace", path: "/marketplace" },
        ]}
      />
      <Container className="pt-4 sm:pt-7">
        <header className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[1.65rem] bg-[#19113a] px-5 py-5 text-white sm:px-8 sm:py-8">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#6434aa_0%,transparent_63%)]" />
          <div aria-hidden className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-violet-200/25 shadow-[0_0_0_24px_rgba(221,214,254,0.07),0_0_0_48px_rgba(221,214,254,0.05)] sm:right-4 sm:h-80 sm:w-80" />
          <ShoppingBag aria-hidden className="pointer-events-none absolute right-14 top-10 hidden h-28 w-28 text-violet-200/30 sm:block" strokeWidth={1} />
          <div className="relative">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-violet-100">
              <Store className="h-4 w-4" aria-hidden /> Giga3 AI Marketplace
            </p>
            <h1 className="mt-2 text-[clamp(1.65rem,6vw,3.25rem)] font-extrabold leading-[1.07] tracking-[-0.035em]">
              Discover. Buy. Sell.
            </h1>
            <p className="mt-2 max-w-[34ch] text-sm leading-5 text-violet-100 sm:max-w-lg sm:text-base">
              Shop digital downloads and discover goods from independent sellers.
            </p>
            <nav aria-label="Marketplace shortcuts" className="mt-4 flex flex-wrap gap-2">
              <Link href="/marketplace/purchases" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-200/40 px-3 text-xs font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-sm">
                <WalletCards className="h-4 w-4" aria-hidden /> My purchases
              </Link>
              <Link href="/marketplace/sell" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-100 px-3 text-xs font-bold text-violet-950 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-sm">
                Business tools <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </nav>
          </div>
        </header>
        <details className="mx-auto mt-2 max-w-5xl rounded-xl border border-border bg-card px-3 text-sm">
          <summary className="min-h-11 cursor-pointer py-2.5 text-xs font-medium sm:text-sm leading-6 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <Package className="mr-1.5 inline h-4 w-4 text-accent" aria-hidden /> <span>Paystack for downloads · Physical enquiries</span>
          </summary>
          <p className="pb-3 leading-6 text-muted">
            Approved digital downloads use Paystack. For physical goods, buyers can request seller-provided shipping quotes or arrange collection through an in-app enquiry. Giga3 AI does not yet process physical-item checkout, book couriers or guarantee delivery. Never pay sellers outside the app.
          </p>
        </details>
      </Container>
      <MarketplaceBrowseClient />
      <PublicProductPageShell
        {...MARKETPLACE_PAGE_SHELL}
        title="Digital Products, Clothing, Shoes and More"
        titleAs="h2"
        compact
      />
    </>
  );
}
