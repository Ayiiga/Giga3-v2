import { StandaloneDiscoveryPage } from "@/components/seo/StandaloneDiscoveryPage";
import { publicMetadata } from "@/lib/seo/publicMetadata";

const page = {
  "path": "/business",
  "title": "Giga3 AI Business Tools — Planning and productivity",
  "description": "Explore practical AI workflows for business planning, professional documents, marketing drafts and Marketplace listings with Giga3 AI.",
  "steps": [
    [
      "Plan your business",
      "Describe your customers, product, costs and assumptions. Separate actual expenditure from projections and check calculations."
    ],
    [
      "Prepare customer communications",
      "Draft a clear offer, list the real price and terms, and review all claims before publishing."
    ],
    [
      "Manage sales enquiries",
      "Use Marketplace to explore digital listings and physical goods enquiries. Verify the seller, payment terms and delivery details before committing."
    ]
  ],
  "links": [
    [
      "Document Studio",
      "/documents/"
    ],
    [
      "Marketplace",
      "/marketplace/"
    ],
    [
      "Business AI guide",
      "/ai-for-business-ghana/"
    ],
    [
      "Pricing",
      "/pricing/"
    ]
  ]
} as const;

export const metadata = publicMetadata({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <StandaloneDiscoveryPage {...page} />;
}
