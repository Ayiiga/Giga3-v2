import { AcademyCourseDirectory } from "@/components/seo/AcademyCourseDirectory";
import { ClientAppHydrationNotice } from "@/components/seo/ClientAppHydrationNotice";
import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const AcademyCatalogueRoot = dynamic(
  () =>
    import("@/components/gigalearn/academy/AcademyPageRoots").then((m) => ({
      default: m.AcademyCatalogueRoot,
    })),
  {
    ssr: false,
    loading: () => <ClientAppHydrationNotice productName="GigaLearn Academy" />,
  }
);

export const metadata = publicMetadata({
  path: "/gigalearn/academy/courses",
  title: "AI, Coding and Robotics Courses | GigaLearn Catalogue",
  description: "Compare AI, web development, robotics and digital safety courses. Browse lesson outlines and choose a practical project to start with.",
});

export default function GigaLearnAcademyCoursesPage() {
  return (
    <>
      <JsonLd
        webPage={{
          path: "/gigalearn/academy/courses",
          name: "GigaLearn Academy Course Catalogue",
          description:
            "Structured course catalogue and learning pathways on GigaLearn Academy.",
        }}
      />
      <JsonLd
        breadcrumbs={[
          { name: "Giga3 AI", path: "/" },
          { name: "GigaLearn", path: "/gigalearn" },
          { name: "Academy", path: "/gigalearn/academy" },
          { name: "Courses", path: "/gigalearn/academy/courses" },
        ]}
      />
      <ProductSeoHeader
        compact
        title="Academy course catalogue"
        description="Explore six practical courses, ten lessons each, with worked examples and projects."
        showProductNav={false}
      />
      <AcademyCourseDirectory />
      <div className="marketing-stable gigalearn-stable section-padding pt-4 pb-6 sm:pt-6">
        <Suspense fallback={<ClientAppHydrationNotice productName="GigaLearn Academy" />}>
          <AcademyCatalogueRoot />
        </Suspense>
      </div>
    </>
  );
}
