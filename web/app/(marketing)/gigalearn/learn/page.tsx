import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";
import { DiscoverHub } from "@/components/gigalearn/discover/DiscoverHub";

const page = {
  "path": "/gigalearn/learn",
  "title": "GigaLearn Learn & Discovery",
  "description": "Explore learning media and study resources by country, grade, subject and topic. Find lessons, teaching materials and revision paths on GigaLearn.",
  "steps": [
    [
      "Find your level",
      "Choose your country and grade in Discover. Use subject and topic filters to narrow the available catalogue."
    ],
    [
      "Study and practise",
      "Read or watch the resource, explain the main idea in your own words and try a related practice question."
    ],
    [
      "Continue learning",
      "Use Exam Practice for revision or Academy for structured courses. Only downloaded, supported media is available offline."
    ]
  ],
  "links": [
    [
      "Open GigaLearn study workspace",
      "/gigalearn/?tab=learn"
    ],
    [
      "Exam Practice",
      "/gigalearn/exam/"
    ],
    [
      "Learning materials",
      "/gigalearn/resources/"
    ]
  ]
} as const;

export const metadata = publicMetadata({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <StandaloneDiscoveryPage {...page}><DiscoverHub /></StandaloneDiscoveryPage>;
}
