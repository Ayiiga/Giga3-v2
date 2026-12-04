import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const page = {
  "path": "/gigalearn/academy/workspace",
  "title": "GigaLearn Academy Workspace — Start and continue courses",
  "description": "Find Academy courses, choose a practical project and continue your enrolled learning pathway. Personal progress and certificates are available through the signed-in Academy tools.",
  "steps": [
    [
      "Choose a course",
      "Review the published course outline, prerequisites and lesson sequence before enrolling."
    ],
    [
      "Work through the lessons",
      "Set aside study time, try the worked examples and keep notes about your practical project."
    ],
    [
      "Review your progress",
      "Open My Courses to see your enrolments. Use the existing assessment and certificate workflows when eligible; no private learner records appear on this page."
    ]
  ],
  "links": [
    [
      "Browse courses",
      "/gigalearn/academy/courses/"
    ],
    [
      "My Academy courses",
      "/gigalearn/academy/my/"
    ],
    [
      "Return to Academy",
      "/gigalearn/academy/"
    ]
  ]
} as const;

export const metadata = publicMetadata({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <StandaloneDiscoveryPage {...page} />;
}
