# Giga3 AI — Cloudflare Pages deployment guide

This document is the canonical checklist for deploying **Giga3-v2** to production.

## Architecture

| Layer | Technology | Hosted on |
|-------|------------|-----------|
| API / DB / AI actions | Convex (`convex/`) | Convex Cloud |
| Marketing + app UI | Next.js 14 static export (`web/`) | Cloudflare Pages project **`giga3ai`** |
| Legacy static UI (optional) | `frontend/` | Not used by current CI workflow |

Production domain (from `frontend/CNAME`): **`www.giga3ai.com`** — attach this custom domain to the **`giga3ai`** Pages project in Cloudflare.

---

## Step-by-step deployment report

### Phase 1 — Convex backend (required)

1. **Install root dependencies** (Convex CLI):
   ```bash
   npm install
   ```
2. **Log in** (once per machine):
   ```bash
   npx convex login
   ```
3. **Deploy functions and schema** from the repository root:
   ```bash
   npx convex deploy
   ```
   Use your **production** Convex deployment (not the anonymous dev deployment).

   **GitHub Actions (recommended):** In the repo → **Settings → Secrets → Actions**, add:

   | Secret | Value |
   |--------|--------|
   | `CONVEX_DEPLOY_KEY` | Production deploy key from Convex → **production** deployment → **Settings → Deploy key**. Must look like `prod:your-deployment-name\|eyJ…` (not `user-…`, not `preview:…`). |

   Pushes to `main` that touch `convex/` run **Deploy Convex backend**. If deploy fails, open the workflow log — the **Validate deploy key** step reports format issues; **Deploy to Convex** prints the last lines of the CLI output.

   Local non-interactive deploy:
   ```bash
   CONVEX_DEPLOY_KEY='prod:…' ./scripts/convex-deploy.sh
   ```

4. **Copy deployment URLs** from the Convex dashboard (Settings → Deployment URLs):
   - **Deployment URL** → `https://<your-deployment>.convex.cloud` (use for `NEXT_PUBLIC_CONVEX_URL`)
   - **HTTP Actions / site URL** → `https://<your-deployment>.convex.site` (optional; `NEXT_PUBLIC_CONVEX_SITE_URL`)

5. **Set Convex environment variables** (Dashboard → Settings → Environment variables, or CLI):

   | Variable | Required | Purpose |
   |----------|----------|---------|
   | `OPENAI_API_KEY` | **Yes** | Chat (`platform.sendMessage`, legacy `ai.askAI`) |
   | `OPENAI_MODEL` | No | Default `gpt-4o-mini` |
   | `OPENAI_FALLBACK_MODEL` | No | Backup OpenAI model in failover |
   | `OPENAI_FALLBACK_API_KEY` | No | Optional second OpenAI key |
   | `OPENAI_IMAGE_MODEL` | No | Chat/Media OpenAI image model, default `gpt-image-1` (generations + edits when account supports it) |
   | `OPENAI_IMAGE_MAX_WAIT_MS` | No | OpenAI image timeout, default `90000` |
   | `FREE_IMAGE_DAILY_LIMIT` | No | Free-tier successful AI images per calendar day, default `1` (only when daily quota flag is on) |
   | `FREE_IMAGE_QUOTA_TIMEZONE` | No | Daily reset timezone, default `Africa/Accra` |
   | `GIGA3_FREE_IMAGE_DAILY_QUOTA_ENABLED` | No | **Opt-in.** When `true`, enforces Accra free-image daily quota. Default **off** until staging validates |
   | `GIGA3_FREE_IMAGE_GENERATION_ENABLED` | No | When `false`, free users see upgrade instead of free image pipeline (default enabled) |
   | `GIGA3_OPENAI_IMAGE_REQUIRES_SUBSCRIPTION` | No | When `false`, OpenAI images are not subscription-gated (default requires subscription) |
   | `FREE_OPENAI_DAILY_LIMIT` | No | Free Giga3 Pro *text* messages/day (separate from images), default `5` |
   | `GEMINI_API_KEY` | For Gemini failover + media backup | Google AI Studio key |
   | `GEMINI_MODEL` | No | Default `gemini-2.5-flash` |
   | `GEMINI_IMAGE_MODEL` | No | Imagen backup for text-to-image, default `imagen-4.0-fast-generate-001` |
   | `GEMINI_IMAGE_EDIT_MODEL` | No | Gemini backup for editing + Imagen fallback, default `gemini-2.5-flash-image` |
   | `FAL_KEY` or `FAL_API_KEY` | For fal.ai failover | fal.ai dashboard |
   | `FAL_MODEL` | No | Chat LLM on fal OpenRouter / any-llm, default `google/gemini-2.5-flash` |
   | `FAL_IMAGE_MODEL` | No | Image model, default `fal-ai/flux/schnell` (see fal.ai docs) |
   | `REPLICATE_API_TOKEN` | For media | Image/video generation |
   | `REPLICATE_IMAGE_MODEL` | No | Text-to-image backup, default `black-forest-labs/flux-schnell` |
   | `REPLICATE_IMAGE_EDIT_MODEL` | No | Image editing backup, default `black-forest-labs/flux-kontext-pro` |
   | `REPLICATE_VIDEO_MODEL` | No | Default `bytedance/seedance-2.0` (text/image-to-video + audio) |
   | `REPLICATE_VIDEO_DURATION` | No | Seedance clip length in seconds, default `7` |
   | `REPLICATE_VIDEO_RESOLUTION` | No | Seedance output, default `720p` |
   | `REPLICATE_VIDEO_GENERATE_AUDIO` | No | Seedance synced audio, default `true` |
   | `REPLICATE_VIDEO_MAX_WAIT_MS` | No | Poll timeout; default 12 min for Seedance |
   | `PAYSTACK_SECRET_KEY` | For billing | Paystack server API |
   | `PAYSTACK_PREMIUM_GHS` | No | Default `49` |
   | `PAYSTACK_CREDITS_5_GHS` | No | Default `5` (Starter one-time pack) |
   | `PAYSTACK_CREDITS_10_GHS` | No | Default `10` (Mini one-time pack) |
   | `PAYSTACK_CREDITS_20_GHS` | No | Default `20` (Creator one-time pack) |
   | `PAYSTACK_CREDITS_60_GHS` | No | Default `60` (grants same number of credits) |
   | `PAYSTACK_CREDITS_150_GHS` | No | Default `150` |
   | `PAYSTACK_CREDITS_500_GHS` | No | Default `500` |
   | `FRONTEND_URL` | **Yes (prod)** | Paystack/Stripe redirects + password-reset links, e.g. `https://www.giga3ai.com` |
   | `RESEND_API_KEY` | **Yes for email** | Password reset + engagement emails via [Resend](https://resend.com). Without this, forgot-password cannot deliver mail. GitHub secret is synced on Convex deploy. |
   | `AUTH_FROM_EMAIL` | Recommended | After verifying `giga3ai.com`, set `Giga3 AI <noreply@giga3ai.com>` on Convex **and** as a GitHub Actions variable/secret so deploy does not leave it unset. App code falls back to `onboarding@resend.dev` only when Convex env is empty (testing — owner inbox only). Deploy **does not** overwrite Convex when the GitHub value is unset. |
   | `AUTH_EMAIL_FALLBACK_INBOX` | Optional | Receives operational notices when a reset email fails to send. It must never receive another user's reset link. Synced from GitHub only when set. |
   | `GOOGLE_CLIENT_ID` | For Google sign-in | OAuth web client ID. Same value as `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Not a client secret. Also accepts `AUTH_GOOGLE_CLIENT_ID` / `AUTH_GOOGLE_ID`. |
   | `AUTH_APPLE_CLIENT_ID` / `AUTH_APPLE_TEAM_ID` / `AUTH_APPLE_KEY_ID` / `AUTH_APPLE_PRIVATE_KEY` | Apple sign-in | Services ID + Sign in with Apple key. Redirect: `https://<deployment>.convex.site/auth/oauth/callback`. See `docs/SOCIAL_AUTH.md`. Separate from connectors. |
   | `AUTH_MICROSOFT_CLIENT_ID` / `AUTH_MICROSOFT_CLIENT_SECRET` | Microsoft sign-in | Entra web app. Optional `AUTH_MICROSOFT_TENANT`. Not `MICROSOFT_CONNECTOR_*`. |
   | `AUTH_GITHUB_CLIENT_ID` / `AUTH_GITHUB_CLIENT_SECRET` | GitHub sign-in | GitHub OAuth App callback on `/auth/oauth/callback`. |
   | `CONNECTOR_TOKEN_ENCRYPTION_KEY` | For Connectors | AES-GCM key for Drive/Gmail/Outlook/Zoom/Moodle/Notion tokens. Falls back to `SESSION_SIGNING_SECRET` if unset. |
   | `GOOGLE_CONNECTOR_CLIENT_ID` / `GOOGLE_CONNECTOR_CLIENT_SECRET` | Google Drive + Gmail connectors | Confidential OAuth web client (not the GIS sign-in client). Redirect: `https://<deployment>.convex.site/connectors/oauth/callback`. |
   | `MICROSOFT_CONNECTOR_CLIENT_ID` / `MICROSOFT_CONNECTOR_CLIENT_SECRET` | Outlook Calendar | Entra app registration. Optional `MICROSOFT_CONNECTOR_TENANT` (default `common`). |
   | `ZOOM_CONNECTOR_CLIENT_ID` / `ZOOM_CONNECTOR_CLIENT_SECRET` | Zoom meetings | Zoom Marketplace OAuth app. |
   | `NOTION_CONNECTOR_CLIENT_ID` / `NOTION_CONNECTOR_CLIENT_SECRET` | Notion | Notion public integration. |

   See `docs/CONNECTORS.md` for scopes, status meanings, and smoke checks. Never put connector secrets in `NEXT_PUBLIC_*`.
   | `STRIPE_SECRET_KEY` | Legacy only | Old token checkout in `payments.ts` |
   | `HF_TOKEN` | No (MMS not enabled) | Server-side Hugging Face token. Fine-grained read token. Not read by the static site. |
   | `KHAYA_SUBSCRIPTION_KEY` | For African voice and translation | GhanaNLP / Khaya key. Sent only as `Ocp-Apim-Subscription-Key` from Convex. |
   | `TAVILY_API_KEY` | Optional (live web) | Primary server-side web search provider for chat live-web research. Never expose in the browser or `NEXT_PUBLIC_*`. |
   | `SERPER_API_KEY` | Optional (live web) | Fallback search API when Tavily is unavailable or not configured. |
   | `BRAVE_SEARCH_API_KEY` | Optional (live web) | Third fallback search API. |
   | `GIGA3_LIVE_WEB_ENABLED` | No | Default enabled. Set `false` to disable live web research server-side. |
   | `LIVE_WEB_SEARCH_TIMEOUT_MS` | No | Search API timeout (default `10000`). |
   | `LIVE_WEB_MAX_SEARCH_RESULTS` | No | Max search hits per query (default `5`). |
   | `LIVE_WEB_MAX_PAGES_TO_READ` | No | Max pages fetched after search (default `3`). |
   | `LIVE_WEB_RATE_LIMIT_PER_HOUR` | No | Per-user live web requests per hour (default `30`). |

   **Live web search (`TAVILY_API_KEY`) — Convex server secret only**

   Chat live-web research (current news, fact-check, sports scores, etc.) runs in Convex via `convex/liveWeb/`. When `TAVILY_API_KEY` is set, Tavily is the preferred search provider; Serper and Brave are optional fallbacks. If no search API key is configured, Giga3 falls back to Gemini Google Search grounding during answer generation — chat continues to work normally.

   Do **not** set `TAVILY_API_KEY` (or other search keys) in Cloudflare Pages, GitHub Pages build env, or any `NEXT_PUBLIC_*` variable.

   1. Convex Dashboard → production deployment → **Settings → Environment Variables** → add `TAVILY_API_KEY`.
   2. Or from a trusted machine: `npx convex env set TAVILY_API_KEY "tvly-…"` (never commit the key).

   Optional: add GitHub secret `TAVILY_API_KEY` so **Deploy Convex backend** can sync it on each deploy (same pattern as `GEMINI_API_KEY`).

   ```bash
   npx convex env set OPENAI_API_KEY "sk-..."
   npx convex env set FRONTEND_URL "https://www.giga3ai.com"
   npx convex env set PAYSTACK_SECRET_KEY "sk_live_..."
   npx convex env set RESEND_API_KEY "re_..."
   npx convex env set AUTH_FROM_EMAIL "Giga3 AI <noreply@giga3ai.com>"
   npx convex env set AUTH_EMAIL_FALLBACK_INBOX "ayiiga3@gmail.com"
   ```

   **Chat AI images (cost & free allowance)**

   - Free users (when `GIGA3_FREE_IMAGE_DAILY_QUOTA_ENABLED=true`): **1 successful** chat AI image per calendar day in `FREE_IMAGE_QUOTA_TIMEZONE` (default `Africa/Accra`). Failed generations release the reservation and do not consume the allowance. Concurrent requests are serialized via `feedbackRateLimits`. Leave the flag unset/false in production until staging has verified reserve/release.
   - Subscribers use OpenAI Images (`OPENAI_IMAGE_MODEL`, default `gpt-image-1`) when configured, with fal → Replicate → Gemini failover. Image edits use OpenAI `/v1/images/edits` when supported, else Replicate Kontext / Gemini edit models. API keys stay on Convex only.
   - Defaults: square HD / 1024×1024 class sizes to control cost; do not auto-generate images without an explicit user request.
   - CV / resume and cover-letter scaffolds in chat are free templates and **do not** use the free image allowance or image credits.
   - Expected OpenAI image cost: typically on the order of a few US cents per `gpt-image-1` generation/edit (see current OpenAI pricing). Prefer keeping free-tier traffic on fal/Replicate/Gemini.

   **`HF_TOKEN` (African TTS) — Convex server secret only**

   The Next.js app is a static export on Cloudflare Pages. Pages has no runtime that can keep a secret out of the browser, and any `NEXT_PUBLIC_*` value is inlined into the client bundle at build time.

   Do **not** set `HF_TOKEN` or `NEXT_PUBLIC_HF_TOKEN` in:
   - Cloudflare Pages → Settings → Environment variables
   - GitHub Actions build env for the Pages workflow
   - `web/.env.local` values that get prefixed with `NEXT_PUBLIC_`

   Set `HF_TOKEN` on the Convex production deployment (the API process), using a fine-grained Hugging Face token with read access:

   1. Convex Dashboard → production deployment → **Settings → Environment Variables** → add `HF_TOKEN`.
   2. Or from a trusted machine, without writing the token into git: `npx convex env set HF_TOKEN` plus the value only in that local command.

   `facebook/mms-tts-aka` and `facebook/mms-tts-ewe` are CC-BY-NC 4.0 and are not deployed by a Hugging Face Inference Provider. Setting `HF_TOKEN` does not turn on synthesis.

   **Khaya / GhanaNLP (`KHAYA_SUBSCRIPTION_KEY`)**

   African read-aloud, translation, and transcription use the Khaya APIs from Convex, not from the browser:

   - TTS: `POST /tts/v2/synthesize` on `https://translation-api.ghananlp.org`
   - Translation: `POST /v2/translate`
   - ASR: `POST /asr/v3/transcribe`

   The PWA calls Convex `POST /v1/audio/speech`, `POST /v1/translate`, and `POST /v1/audio/transcriptions`. English read-aloud stays on the device voice. Set `KHAYA_SUBSCRIPTION_KEY` on the Convex deployment the same way as other server secrets. Do not put it in Cloudflare Pages or in a `NEXT_PUBLIC_` variable. `HF_TOKEN` is not this key.

   **Email checklist (forgot password + engagement digests):**
   1. **Verify `giga3ai.com` in Resend** (required to email users other than the Resend account owner):
      - Open [resend.com/domains](https://resend.com/domains) → **Add Domain** → `giga3ai.com`
      - Add the DNS records Resend shows (SPF/MX + DKIM CNAMEs) in **Cloudflare → giga3ai.com → DNS**
      - Click **Verify** in Resend (propagation can take a few minutes)
      - Set `AUTH_FROM_EMAIL` to `Giga3 AI <noreply@giga3ai.com>` on Convex
   2. Until the domain is verified, `onboarding@resend.dev` can only deliver to the Resend owner inbox. Forgot-password still addresses the reset link **only** to the user's registered email. It does not forward the link to `AUTH_EMAIL_FALLBACK_INBOX`. That inbox may get a delivery-failure notice with no reset URL. Verify the domain before expecting other users to receive mail.
   3. Set GitHub secret `RESEND_API_KEY` (CI syncs it on Convex deploy) **and** set the same key on the Convex production deployment. Prefer a **full-access** key if you will manage domains via API (`node scripts/setup-resend-domain.mjs`).
   4. Set GitHub Actions variable (or secret) `AUTH_FROM_EMAIL` to `Giga3 AI <noreply@giga3ai.com>` so deploy keeps Convex in sync after domain verify. Or run **Actions → Setup Resend sending domain**.
   5. Test Forgot password on `/chat/login/` for a non-owner address — you should receive a 1-hour reset link after domain verify.
   6. Engagement digests run **daily** (UTC 15:00) for inactive opted-in users (still occasional per person — about every 4+ days); unsubscribe via `/email/unsubscribe` on the Convex site.
   7. New sign-ups also receive a welcome email when Resend is configured.

6. **Configure Convex auth / CORS** (if needed): allow your Pages origin (`https://www.giga3ai.com`, `https://giga3ai.pages.dev`) in the Convex dashboard.

---

### Phase 2 — GitHub repository secrets

Add these under **Settings → Secrets and variables → Actions → Repository secrets**:

| Secret | Required | Value / notes |
|--------|----------|----------------|
| `CF_API_TOKEN` | **Yes** | Cloudflare API token with **Account → Cloudflare Pages → Edit** |
| `CF_ACCOUNT_ID` | **Yes** | Cloudflare account ID (dashboard URL or API) |
| `NEXT_PUBLIC_CONVEX_URL` | **Yes** | Production Convex URL, e.g. `https://<deployment>.convex.cloud` |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | Recommended | `https://<deployment>.convex.site` (exported for future use; not required by current UI) |
| `NEXT_PUBLIC_GIGA3_DATA_BACKEND` | Recommended | `supabase` to store chat/media history in Supabase while Convex remains active for AI/media/billing |
| `NEXT_PUBLIC_SUPABASE_URL` | Required for Supabase mode | `https://bgkkrezloideuwfwkloz.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Required for Supabase mode | Supabase anon public key for project `bgkkrezloideuwfwkloz` |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Recommended | Paystack Inline popup (`pk_live_…`); fallback: Convex `PAYSTACK_PUBLIC_KEY` via `paystack.getClientConfig` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | For Google sign-in | Public OAuth web client ID. Must match Convex `GOOGLE_CLIENT_ID`. Do not store a Google client secret in GitHub or the client bundle. |
| ~~`CF_PROJECT_NAME`~~ | **Not used** | Workflow deploys to hardcoded project **`giga3ai`** |

**`CF_PROJECT_NAME` confirmation:** the Cloudflare Pages project name must be **`giga3ai`**. The GitHub workflow sets `projectName: giga3ai` explicitly so the secret is not required.

---

### Phase 3 — Cloudflare Pages project

1. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** *or* rely on GitHub Actions upload only (this repo uses **Actions → `cloudflare/pages-action`** to upload `web/out`).
2. Ensure a Pages project named **`giga3ai`** exists (create it if missing).
3. **Custom domain:** add `www.giga3ai.com` (and optionally apex `giga3ai.com`) to project **`giga3ai`**.
4. If you also connect the GitHub repo in the Cloudflare UI, **disable** duplicate builds or use only one deploy path to avoid conflicting uploads.

**Equivalent manual build settings** (if building in Cloudflare UI instead of Actions):

| Setting | Value |
|---------|--------|
| Root directory | `/` (repo root) |
| Build command | `cd web && npm install && npm run build` |
| Build output directory | `web/out` |
| Node.js version | `20` |
| Environment variables | Same `NEXT_PUBLIC_*` as GitHub secrets |

---

### Phase 4 — Deploy via GitHub Actions

1. Push to **`main`** (or run workflow **Deploy to Cloudflare Pages** manually).
2. Workflow file: `.github/workflows/pages.yml`
3. Steps: validate secrets → `npm install` in `web/` → `npm run lint` → `npm run build` → upload **`web/out`** to project **`giga3ai`**.
4. Confirm the run in **Actions** tab; site URL will be `https://giga3ai.pages.dev` (plus custom domain).

---

### Phase 5 — Post-deploy verification

- [ ] `https://www.giga3ai.com/` loads marketing home
- [ ] `/chat/login/` — sign in works (localStorage email)
- [ ] `/chat/` — send message (needs `OPENAI_API_KEY` on Convex)
- [ ] `/pricing/`, `/subscribe/`, `/credits/` — Paystack flow (needs `PAYSTACK_SECRET_KEY`, `FRONTEND_URL`)
- [ ] `/media/` — image job (needs `REPLICATE_API_TOKEN`)
- [ ] `/marketplace/` — Creator Academy shelf + listings
- [ ] PWA: `manifest.webmanifest`, `sw.js` served (see `web/public/_headers`)

### Creator Academy marketplace seed (GHS 150 × 4)

Official PDF series live under `web/public/marketplace/series/` (regenerate with `cd web && npm run generate:creator-series-pdfs`). After **both** Convex and Pages have deployed:

```bash
npx convex run marketplaceSeed:seedGiga3CreatorSeries '{"adminKey":"YOUR_PLATFORM_STATS_ADMIN_KEY"}'
```

Optional Convex env: `MARKETPLACE_OFFICIAL_SELLER_EMAIL` (default `academy@giga3ai.com`). The action fetches PDFs from `FRONTEND_URL`, stores them in Convex `_storage`, and publishes four listings at **GHS 150** each (tags `giga3-official-series` / `giga3-series-1`…`4`). Buyers download via **My purchases** after Paystack — do not link the public PDF paths in marketing CTAs.

---

## Next.js build configuration

`web/next.config.mjs`:

- `output: "export"` — static HTML export for Cloudflare Pages
- `trailingSlash: true` — compatible with static hosting
- `images.unoptimized: true` — required for static export

`web/package.json` scripts:

- `prebuild` → `node scripts/generate-icons.mjs`
- `build` → `next build` → output in **`web/out/`**

---

## Client environment variables (baked in at build time)

Set in GitHub Actions (or `web/.env.local` for local production builds):

| Variable | Used in | Notes |
|----------|---------|--------|
| `NEXT_PUBLIC_CONVEX_URL` | `web/lib/convex/env.ts` | **Required** — Convex client URL (`.convex.cloud`) |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | `web/lib/convex/env.ts` | Optional — HTTP actions URL (`.convex.site`) |
| `NEXT_PUBLIC_GIGA3_DATA_BACKEND` | `web/lib/dataBackend.ts` | `supabase` switches chat/media history reads and writes to Supabase |
| `NEXT_PUBLIC_SUPABASE_URL` | `web/lib/supabase.ts` | Required when data backend is `supabase` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `web/lib/supabase.ts` | Required when data backend is `supabase` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `web/components/chat/GoogleSignInButton.tsx` | Public Google Identity Services client ID. Omit to hide the Google button. |

**Convention:** This repo is Next.js only. Do **not** use `EXPO_PUBLIC_CONVEX_*` — those names are not read by the app.

### Cloudflare Pages environment variables

If Cloudflare **builds** the site (not only uploads `web/out` from GitHub Actions), set the same names in the Pages project → **Settings → Environment variables** (Production):

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_CONVEX_URL` | `https://perfect-lark-521.convex.cloud` |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | `https://perfect-lark-521.convex.site` |
| `NEXT_PUBLIC_GIGA3_DATA_BACKEND` | `supabase` |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://bgkkrezloideuwfwkloz.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |

When deploy uses **GitHub Actions** (this repo’s default), variables are injected in `.github/workflows/pages.yml` at build time; Cloudflare only hosts static files from `web/out` and does not need them unless you add a CF-native build.


Do **not** put `OPENAI_API_KEY` in the Next.js app — it belongs only on Convex.

### Meta Model API owner pilot

1. Confirm that the owner's Meta Model API account has Standard-mode access and billing for the intended region.
2. In the Convex dashboard, set the server-side environment variable `META_MODEL_API_KEY` on the test deployment. Set `META_MODEL_PILOT_ENABLED=true` when ready to make billable test requests.
3. Sign in as the Giga3 owner with adult age attestation and open **Admin dashboard → Muse Spark pilot**. Run a fixed benchmark and check the answer, latency and token usage.
4. To disable the pilot, remove `META_MODEL_PILOT_ENABLED` or set it to `false`.

The pilot sends only the bundled fictional prompts, uses the pinned Standard-mode model `muse-spark-1.3`, and permits six attempts per 15 minutes. Keep the key in Convex. Review Meta's [terms](https://dev.meta.ai/legal/terms-of-service) and [geographic policy](https://dev.meta.ai/legal/geographic-use-policy) before expanding access.


---

## GitHub Actions: Convex deploy

Workflow: `.github/workflows/convex-deploy.yml`

**Triggers:** push to `main` when `convex/**`, `package.json`, or the workflow file changes; or **Run workflow** manually.

**Required GitHub secret:** `CONVEX_DEPLOY_KEY` — production deploy key (`prod:perfect-lark-521|eyJ…`).

**Optional secrets** (synced after deploy): `OPENAI_API_KEY`, `GEMINI_API_KEY`, `FAL_KEY`.

The job applies `CHAT_*` latency defaults after each successful deploy.

---

## Health monitoring (Step 9)

Production liveness probe (no authentication, no PII):

```bash
curl -s https://perfect-lark-521.convex.site/health
# {"ok":true,"service":"giga3-convex","version":1,"ts":...}
```

Wire uptime monitors to this URL. Implementation: `convex/health.ts` routed in `convex/http.ts`.

Static sitemaps are generated at build time by `web/scripts/generate-public-seo-sitemap.mjs`. The only sitemap to submit is `https://www.giga3ai.com/sitemap.xml`.

## Search engines

Canonical host is `https://www.giga3ai.com`. `functions/_middleware.js` redirects `https://giga3ai.com` to that host. HTTP on either host is upgraded by Cloudflare before the function runs, so `http://giga3ai.com/` can take two hops (HTTPS, then www). Pages `_redirects` cannot change the hostname.

This repository cannot read Google Search Console or Bing Webmaster Tools. Do not treat a successful deploy as proof of indexing.

Manual steps once those accounts are available:

1. Add and verify the property `https://www.giga3ai.com` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Submit `https://www.giga3ai.com/sitemap.xml` in both. There is no `sitemap-index.xml`.
3. Inspect `https://www.giga3ai.com/` and record the canonical Google or Bing selected, the indexing state, and any exclusion reason. Those results are not known from this repo.
4. Optional IndexNow: set GitHub secret `INDEXNOW_KEY` (8–128 letters, digits, or hyphens). The Pages build writes `/{key}.txt` into the deploy, and the workflow POSTs only public URLs whose sitemap `lastmod` changed. Private routes are omitted. Unchanged URLs are not sent. If the secret is unset, the step logs a skip and the deploy still succeeds.

---

## Known blockers and fixes

| Blocker | Impact | Fix |
|---------|--------|-----|
| Missing `NEXT_PUBLIC_CONVEX_URL` in CI | Build succeeds but app shows “Set NEXT_PUBLIC_CONVEX_URL” | Add GitHub secret; rebuild |
| Convex not deployed | Chat/media/billing API 404 | Run `npx convex deploy` |
| Wrong `FRONTEND_URL` on Convex | Paystack return URLs broken | `npx convex env set FRONTEND_URL https://www.giga3ai.com` |
| No `web/package-lock.json` | Slower CI; `npm ci` skipped | Run `cd web && npm install` locally and commit lockfile |
| Pages project name ≠ `giga3ai` | Deploy action fails | Rename project or change `projectName` in workflow |
| Duplicate Cloudflare Git integration + Actions | Double deploys / overwrites | Use one deploy method |
| Outdated README (`frontend/` deploy) | Confusion | See updated root `README.md` |

---

## Quick reference commands

```bash
# Backend
npm install
npx convex deploy

# Frontend (local production build)
cd web && npm install
export NEXT_PUBLIC_CONVEX_URL="https://YOUR_DEPLOYMENT.convex.cloud"
npm run lint && npm run build
# Static files: web/out/
```

## Chat latency (mobile / African networks)

Convex env (optional):

- `CHAT_PROVIDER_TIMEOUT_MS` — per-provider timeout (default `22000`)
- `CHAT_MAX_TOKENS` — shorter replies, faster download (default `1024`)
- `CHAT_MAX_HISTORY_TURNS` — trim context (default `12`)
- `CHAT_ENABLE_FAL` — set `false` to skip slow fal chat fallback (recommended)

Gemini + OpenAI are raced in parallel; fal queue LLM is not used for chat.


## Chat error: Could not find users:getUser

This means production Convex never received the latest functions (deploy CI is failing).

1. Open [Actions → Deploy Convex backend](https://github.com/Ayiiga/Giga3-v2/actions/workflows/convex-deploy.yml)
2. Open the latest failed run → **Summary** for the error tail
3. Regenerate deploy key: Convex dashboard → **perfect-lark-521** → Settings → Deploy key → `prod:perfect-lark-521|…`
4. Set GitHub secret **CONVEX_DEPLOY_KEY** (repository secrets or environment **CF_ACCOUNT_ID**)
5. Re-run the workflow on `main`

After a green deploy, refresh https://www.giga3ai.com/chat — `users:getUser` and `platformActions:sendMessage` will be available.

## Deployment trigger — 2026-11-17

This documentation-only change requests the existing `Deploy to Cloudflare Pages` workflow on `main` for merged GigaSocial Android video-stability PR #766 (`74d52e5`). No application code is changed. Confirm the Cloudflare workflow and production website before declaring deployment successful.
