# Giga3 AI

[![mcptry](https://mcptry.com/badge/io.github.Ayiiga/gigalearn)](https://mcptry.com/servers/io.github.Ayiiga/gigalearn)

**Giga3 AI is a Ghana-built AI learning and productivity platform** for students, teachers, creators and businesses. It brings study and exam preparation, AI assistance, content tools and community features into a mobile-friendly progressive web app (PWA).

Official website: https://www.giga3ai.com/

## Public products

- **GigaLearn:** study support, subject revision and practice for BECE, WASSCE and Teacher Promotion. Practice materials are learning aids, not official WAEC or GES examinations unless explicitly identified as such.
- **GigaLearn Academy:** structured courses, AI tutoring and the Technology Learning Hub.
- **AI Chat:** writing, research, coding and everyday assistance.
- **Document Studio and Creator Studio:** document creation, editing and social drafting tools.
- **GigaSocial:** creator community, posts and discovery; public Awards pages describe a platform-run initiative, not an external award granted to Giga3 AI.
- **Marketplace:** digital product listings and physical-goods enquiries. Physical delivery, shipping and checkout availability must be checked on the live product pages.

The current feature map lives in [web/lib/seo/productCatalog.ts](web/lib/seo/productCatalog.ts). The live website and [pricing page](https://www.giga3ai.com/pricing/) are the source for public availability and current prices.

## GigaLearn for Gemini CLI

This public repository contains a Gemini CLI extension at its root. It connects to the same read-only GigaLearn MCP server registered in the [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Ayiiga%2Fgigalearn/versions/0.2.0). No Giga3 credentials, local server or extra extension dependencies are required. Gemini CLI itself requires its own supported runtime and authentication.

Install the extension after its release:

```sh
gemini extensions install https://github.com/Ayiiga/Giga3-v2
gemini extensions list
```

For a lightweight direct connection without installing the repository as an extension:

```sh
gemini mcp add --transport http gigalearn https://www.giga3ai.com/mcp
gemini mcp list
```

Use one method, not both. In an authenticated Gemini CLI session, run `/mcp` and confirm that the three GigaLearn tools are available. Ask for an original BECE Mathematics question, answer C for the percentage sample, then request Academy and Awards resources. Keep tool approvals enabled. The integration offers six original practice samples and public links, not full course access or official exam papers.

Privacy: https://www.giga3ai.com/legal/privacy/ — Support: https://www.giga3ai.com/contact/

Gallery discovery requires the public repository topic `gemini-cli-extension` and the root manifest. See [Google's release guide](https://geminicli.com/docs/extensions/releasing/). A gallery listing and a real Gemini CLI session must be verified separately.

## Architecture

| Path | Purpose |
| --- | --- |
| [web/](web/) | Next.js 14 static-export PWA (Cloudflare Pages output: `web/out`) |
| [convex/](convex/) | Convex application backend, authentication, AI, payments and social features |
| [supabase/](supabase/) | Optional Supabase data backend and migrations |
| [frontend/](frontend/) | Legacy HTML/CSS/JS frontend; not the current Next.js PWA |
| [android/](android/) | Android Trusted Web Activity work; do not infer Play Store production availability from the repository |
| [tests/](tests/) | Regression, security and product tests |

Consult [AGENTS.md](AGENTS.md) and [DEPLOYMENT.md](DEPLOYMENT.md) for current architecture, deployment rules and environment setup. Do not use outdated instructions for Stripe or mock email authentication; the current project has security-gated authentication and Paystack billing flows.

## Development and checks

Use Node.js 22 and provide required environment variables through local configuration or GitHub Actions secrets. Never commit API keys.

```sh
cd web
npm ci --legacy-peer-deps
# Configure web/.env.local using web/.env.local.example
npm run lint
npm run build
npm run seo:audit
npm run check:undefined
```

The PWA is built as a static export; the output directory is `web/out`. The [Cloudflare Pages workflow](.github/workflows/pages.yml) builds and audits this output before deployment. A successful commit or PR is **not** proof of a successful live deployment.

## Public discoverability

The public [press and company information](https://www.giga3ai.com/press/) page describes the platform, founder, product links, media contact and external directory profiles. Key education entry points include:

- https://www.giga3ai.com/gigalearn/academy/
- https://www.giga3ai.com/gigalearn/exam/
- https://www.giga3ai.com/study-guides/
- https://www.giga3ai.com/ai-for-teachers-ghana/

The canonical domain is **https://www.giga3ai.com/**. Sitemaps and robots directives are generated by `web/scripts/generate-public-seo-sitemap.mjs`; relevant public pages are checked by `web/scripts/seo-audit.mjs`.

Search engine indexing, ranking, traffic, third-party reviews, funding and endorsement must never be claimed without independent evidence. Directory inclusion is not endorsement by an education authority. The platform is not an official WAEC or GES service.

## Founder-reported adoption

As of **20 November 2026**, the founder reports **110 real users** from **117 registered accounts**, with teachers representing more than half of the real users. These figures are based on founder confirmation and a platform admin screenshot, not independent third-party analytics; they should be kept dated if reused.

## Contacts and company profiles

- Website: https://www.giga3ai.com/
- Press: https://www.giga3ai.com/press/
- Crunchbase: https://www.crunchbase.com/organization/giga3-ai
- SaaSHub: https://www.saashub.com/giga3-ai
- StartupList Africa: https://www.startuplist.africa/startups/giga3-ai
- GitHub: https://github.com/Ayiiga/Giga3-v2

These are external directory/profile references, **not claims of awards, investment, official educational accreditation or media endorsement**.

For questions about the product, use the contact details on the [official site](https://www.giga3ai.com/contact/).
