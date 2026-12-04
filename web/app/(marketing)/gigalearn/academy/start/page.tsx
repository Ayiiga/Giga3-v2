import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const page = {
  "path": "/gigalearn/academy/start",
  "title": "GigaLearn Academy — How to start learning",
  "description": "Find Academy courses, choose a practical project and continue your enrolled learning pathway. The free workspace stores learning progress in your browser; signed-in Academy courses are separate.",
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
      "Use the workspace Progress and Certificates sections for browser-local records, or My Courses for signed-in enrolments. Back up your work before clearing browser data."
    ]
  ],
  "links": [
    ["Open the free Academy workspace", "/gigalearn/academy/workspace/"],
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
