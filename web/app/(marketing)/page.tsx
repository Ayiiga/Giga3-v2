import Link from "next/link";
import { AwardsHomeBanner } from "@/components/gigasocial/awards/AwardsHomeBanner";
import { Contact } from "@/components/sections/Contact";
import { ExamPracticePreview } from "@/components/sections/ExamPracticePreview";
import { Hero } from "@/components/sections/Hero";
import { SiteStructuredData } from "@/components/seo/SiteStructuredData";
import { Pricing } from "@/components/sections/Pricing";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import {
  FREE_STARTER_CREDITS,
  SUBSCRIPTION_PLANS,
} from "@/lib/payments/subscriptionCatalog";
import { FREE_SIGNUP_HREF } from "@/lib/payments/marketingPricing";

const HOME_DESCRIPTION =
  "Practise for BECE, WASSCE and Teacher Promotion, explore GigaLearn Academy, learning worlds, academic writing and AI tools. Built in Ghana for learners and creators.";

const HOME_TITLE = "Giga3 AI | Exams Practice, GigaLearn Academy & AI Tools";

export const metadata = publicMetadata({
  path: "/",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
});

/** Offers mirror the visible homepage pricing teaser (Free and paid plans); Enterprise is quote-based. */
const HOME_OFFERS = [
  {
    name: "Free",
    price: 0,
    priceCurrency: "GHS",
    description: `${FREE_STARTER_CREDITS} starter credits`,
    path: FREE_SIGNUP_HREF,
  },
  ...Object.values(SUBSCRIPTION_PLANS).map((plan) => ({
    name: `${plan.label} (monthly)`,
    price: plan.priceGhs,
    priceCurrency: "GHS",
    description: `${plan.credits} credits per month`,
    path: "/pricing/",
  })),
];

export default function HomePage() {
  return (
    <>
      <SiteStructuredData offers={HOME_OFFERS} homeDescription={HOME_DESCRIPTION} homeTitle={HOME_TITLE} />
      <Hero />
      <ExamPracticePreview />
      <section className="mx-auto max-w-5xl px-5 py-8 text-center"><h2 className="text-2xl font-bold">Free BECE, WASSCE and teacher study guides</h2><p className="mt-3">Explore 30 original worked examples and classroom revision tips.</p><Link className="mt-4 inline-block rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white" href="/study-guides/">Browse free study guides</Link></section>
      <Pricing />
      <AwardsHomeBanner />
      <Contact />
    </>
  );
}
