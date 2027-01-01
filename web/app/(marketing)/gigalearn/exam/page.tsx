import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import { ExamPracticeHub } from "@/components/gigalearn/exam/ExamPracticeHub";

export const metadata = publicMetadata({
  path: "/gigalearn/exam",
  title: "BECE, WASSCE & Teacher Promotion Practice | GigaLearn",
  description: "Choose BECE, WASSCE or Teacher Promotion practice in Ghana. Try timed questions, check explanations and plan what to revise next.",
});

export default function GigaLearnExamPracticePage() {
  return (
    <>
      <JsonLd webPage={{ path: "/gigalearn/exam", name: "GigaLearn Exam Practice", description: "Choose Teacher Promotion, BECE or WASSCE examination practice." }} />
      <JsonLd breadcrumbs={[{ name: "Giga3 AI", path: "/" }, { name: "GigaLearn", path: "/gigalearn" }, { name: "Practice", path: "/gigalearn/exam" }]} />
      <ProductSeoHeader compact title="GigaLearn Exam Practice" description="Choose your examination and prepare with confidence." showProductNav={false} />
      <div className="marketing-stable gigalearn-stable section-padding pt-4 pb-6 sm:pt-6"><ExamPracticeHub /></div>
      <p className="section-padding pb-6"><a className="underline" href="/blog/bece-wassce-25-minute-practice-routine/">Try a 25-minute BECE or WASSCE revision routine</a></p>
    </>
  );
}
