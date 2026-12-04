import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const page = {
  "path": "/gigalearn/creators",
  "title": "GigaLearn Creators — Academic writing & learning resources",
  "description": "Plan academic writing, classroom materials and original educational content. Explore responsible research, drafting and revision with GigaLearn and Document Studio.",
  "steps": [
    [
      "Plan an assignment",
      "Read the question and assessment criteria. Write a thesis statement, outline the argument and identify evidence needed."
    ],
    [
      "Use sources ethically",
      "Keep a record of author, title, publication date and page or URL. Quote sparingly, paraphrase in your own words and verify every reference."
    ],
    [
      "Revise your own work",
      "Check the argument, evidence, paragraph structure and required citation style. Follow your institution’s AI-use rules; do not submit invented results or sources."
    ]
  ],
  "links": [
    [
      "Open GigaLearn Create",
      "/gigalearn/?tab=create"
    ],
    [
      "Document Studio",
      "/documents/"
    ],
    [
      "AI Assistant",
      "/ai-assistant/"
    ]
  ]
} as const;

export const metadata = publicMetadata({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <StandaloneDiscoveryPage {...page} />;
}
