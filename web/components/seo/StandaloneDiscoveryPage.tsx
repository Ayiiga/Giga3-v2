import Link from "next/link";
import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import type { ReactNode } from "react";

type Props = {
  path: string;
  title: string;
  description: string;
  steps: readonly (readonly [string, string])[];
  links: readonly (readonly [string, string])[];
  children?: ReactNode;
};

export function StandaloneDiscoveryPage({ path, title, description, steps, links, children }: Props) {
  return (
    <>
      <JsonLd webPage={{ path, name: title, description }} />
      <JsonLd breadcrumbs={[{ name: "Giga3 AI", path: "/" }, { name: title, path }]} />
      <ProductSeoHeader title={title} description={description} compact showProductNav={false} />
      <section className="marketing-stable mx-auto w-full max-w-5xl space-y-6 px-4 py-5 sm:px-6" aria-label="Explore this product">
        <nav className="flex flex-wrap gap-2" aria-label="Open related tools">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-accent hover:underline focus-visible:outline focus-visible:outline-2">{label}</Link>
          ))}
        </nav>
        {children}
        <section className="space-y-3" aria-label="Practical guidance">
          <h2 className="text-xl font-bold text-foreground">How to get started</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map(([heading, detail]) => (
              <article key={heading} className="rounded-2xl border border-border bg-white p-4">
                <h3 className="font-semibold text-foreground">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
