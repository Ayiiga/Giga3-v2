import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import { TeachingResourcesLibrary } from "@/components/gigalearn/TeachingResourcesLibrary";
import { ConvexAppShell } from "@/components/providers/ConvexAppShell";
import { curriculumAids, curriculumAidReference } from "@/lib/gigalearn/curriculumAids";

const featuredSlugs = ["science-circuit", "argument-paragraph", "ratio-market"];
const featuredAids = curriculumAids.filter((aid) => featuredSlugs.includes(aid.slug));

export const metadata = publicMetadata({
  path: "/gigalearn/resources",
  title: "Teaching Materials & Practical Resources | GigaLearn",
  description: "Explore Ghana JHS and SHS teaching materials, laboratory equipment, practical guides and learning resources.",
});

export default function TeachingResourcesPage() {
  return (
    <>
      <JsonLd webPage={{ path: "/gigalearn/resources", name: "Teaching Materials & Practical Resources", description: "Ghana JHS and SHS practical learning library." }} />
      <JsonLd breadcrumbs={[{ name: "Giga3 AI", path: "/" }, { name: "GigaLearn", path: "/gigalearn" }, { name: "Teaching Resources", path: "/gigalearn/resources" }]} />
      <ProductSeoHeader compact title="Teaching Materials & Practical Resources" description="Explore Ghana JHS and SHS practical learning materials." showProductNav={false} />
      <section aria-labelledby="public-aids-heading" data-testid="public-learning-aids" className="mx-auto w-full max-w-6xl space-y-3 px-4 pt-4 sm:px-6">
        <h2 id="public-aids-heading" className="text-xl font-bold">Free JHS learning materials</h2>
        <p className="text-sm text-muted">Read these curriculum examples without signing in or waiting for the interactive library. These are selected examples, not a complete syllabus.</p>
        <div className="grid gap-3 md:grid-cols-3">
          {featuredAids.map((aid) => (
            <article key={aid.slug} className="min-w-0 rounded-xl border border-violet-200 bg-white p-4 text-slate-950">
              <p className="text-xs font-semibold text-violet-800">{aid.subject} · JHS</p>
              <h3 className="mt-1 font-bold">{aid.title}</h3>
              <p className="mt-1 text-sm">{aid.topic}</p>
              <details className="mt-3">
                <summary className="cursor-pointer font-semibold text-sm text-violet-900">Read the learning material</summary>
                <dl className="mt-2 space-y-2 text-sm">
                  {aid.parts.map(([label, example, explanation]) => (
                    <div key={label}>
                      <dt className="font-semibold">{label}: {example}</dt>
                      <dd>{explanation}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-sm font-semibold">{aid.prompt}</p>
                <details className="mt-1 text-sm"><summary className="cursor-pointer font-semibold">Show answer</summary><p>{aid.answer}</p></details>
                <a href={curriculumAidReference(aid)} className="mt-2 inline-block text-sm text-violet-800 underline">NaCCA curriculum reference</a>
              </details>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a href="#interactive-learning-library" className="font-semibold underline">Browse interactive learning materials</a>
          <a href="/study-guides/" className="font-semibold underline">Free study guides</a>
          <a href="/gigalearn/exam/bece/" className="font-semibold underline">BECE revision</a>
          <a href="/gigalearn/exam/wassce/" className="font-semibold underline">WASSCE revision</a>
        </div>
      </section>
      <div id="interactive-learning-library" className="marketing-stable gigalearn-stable section-padding pt-4 pb-6 sm:pt-6 px-4 sm:px-6"><ConvexAppShell><TeachingResourcesLibrary /></ConvexAppShell></div>
    </>
  );
}
