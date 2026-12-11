import { ExamPracticeOverview } from "@/components/seo/ExamPracticeOverview";
import { ProductSeoHeader } from "@/components/seo/ProductSeoHeader";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import { ExamSubjectPicker } from "@/components/gigalearn/exam/ExamSubjectPicker";
import {
  getExamBankMeta,
  examPracticeHref,
} from "@/lib/gigalearn/examPractice/examBankMeta";

export const metadata = publicMetadata({
  path: "/gigalearn/exam/wassce",
  title: "WASSCE Core Subject Practice | GigaLearn",
  description:
    "Practise WASSCE English Language, Core Mathematics, Integrated Science and Social Studies.",
});

const CORE_SUBJECTS = [
  {
    id: "english",
    label: "English Language",
    courseSlug: "exam-wassce-english",
  },
  {
    id: "mathematics",
    label: "Core Mathematics",
    courseSlug: "exam-wassce-core-mathematics",
  },
  {
    id: "science",
    label: "Integrated Science",
    courseSlug: "exam-wassce-integrated-science",
  },
  {
    id: "social-studies",
    label: "Social Studies",
    courseSlug: "exam-wassce-social-studies",
  },
] as const;

export default function WassceSubjectPage() {
  const subjects = CORE_SUBJECTS.map((subject) => {
    const bank = getExamBankMeta(subject.courseSlug);
    const questionCount =
      (bank?.pendingQuestionCount ?? 0) + (bank?.approvedQuestionCount ?? 0);
    return {
      id: subject.id,
      label: subject.label,
      questionCount,
      structuredCount: bank?.topics[0]?.structuredCount ?? 0,
      available: questionCount > 0,
      href:
        questionCount > 0
          ? examPracticeHref(subject.courseSlug, { mode: "learn", topic: bank?.topics[0]?.id })
          : undefined,
    };
  });
  return (
    <>
      <ProductSeoHeader
        compact
        title="WASSCE Core Subject Practice"
        description="Choose a subject and practise one question at a time."
        showProductNav={false}
      />
      <div className="marketing-stable gigalearn-stable px-4 pt-3 pb-6 sm:px-6">
        <ExamSubjectPicker
          title="Choose your WASSCE core subject"
          description="Choose objective or written practice where available. Written responses include self-assessment marking guides."
          backHref="/gigalearn/exam/"
          subjects={subjects}
        />
      </div>
      <ExamPracticeOverview exam="wassce" />
    </>
  );
}
