import { AdIiAdministrationChallenge } from "@/components/gigalearn/exam/AdIiAdministrationChallenge";
import { EXAM_PRACTICE_DESTINATIONS } from "@/lib/gigalearn/examPractice/centreConfig";
import { publicMetadata } from "@/lib/seo/publicMetadata";

export const metadata = publicMetadata({
  path: EXAM_PRACTICE_DESTINATIONS.adIiAdministrationChallenge,
  title: "AD II Administration Challenge | GigaLearn",
  description: "Answer 10 Ghana Education Service promotion practice questions on administration, salary, notching, promotion, secondment, transfer and release.",
  index: false,
});

export default function AdIiAdministrationChallengePage() {
  return (
    <div className="marketing-stable gigalearn-stable section-padding py-4">
      <AdIiAdministrationChallenge />
    </div>
  );
}
