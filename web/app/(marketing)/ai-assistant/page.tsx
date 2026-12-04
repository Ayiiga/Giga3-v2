import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const page = {
  "path": "/ai-assistant",
  "title": "Giga3 AI Assistant — Chat, research and writing",
  "description": "Explore Giga3 AI Chat for explanations, research, writing and coding. Learn how to ask useful questions and check AI answers before opening your private chat.",
  "steps": [
    [
      "Explain a topic",
      "Give the topic, your level and the kind of example you need. Ask for a worked example and check each step."
    ],
    [
      "Research responsibly",
      "Ask for relevant sources, then open and verify them yourself. Do not treat generated citations as evidence."
    ],
    [
      "Draft and revise",
      "Provide the audience, purpose and constraints. Review factual claims and remove private information before sharing."
    ]
  ],
  "links": [
    [
      "Open AI Chat",
      "/chat/"
    ],
    [
      "Browse prompts",
      "/prompts/"
    ],
    [
      "Compare plans",
      "/pricing/"
    ]
  ]
} as const;

export const metadata = publicMetadata({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <StandaloneDiscoveryPage {...page} />;
}
