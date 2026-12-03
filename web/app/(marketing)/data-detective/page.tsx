import { DataDetectivePreview } from "@/components/dataDetective/DataDetectivePreview";
import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { publicMetadata } from "@/lib/seo/publicMetadata";

export const metadata = publicMetadata({
  path: "/data-detective",
  title: "Giga3Data Detective",
  description: "Explore a private, on-device CSV analysis preview inside Giga3 AI.",
  index: false,
});

export default function DataDetectivePage() {
  return (
    <>
      <ProductSeoHeader title="Giga3Data Detective" description="CSV analysis preview" showProductNav={false} />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {process.env.GIGA3_DATA_DETECTIVE_PREVIEW === "true" ? <DataDetectivePreview /> : <p>This preview is currently unavailable.</p>}
      </main>
    </>
  );
}
