# Giga3AI Engine Upgrade

## Current routing and proposed evaluation

| Lane | Current configuration | Pilot behavior |
| --- | --- | --- |
| Configured OpenAI primary | `OPENAI_MODEL`, default `gpt-4o-mini` | Same model and prompt roles through Responses for eligible text turns when enabled |
| Configured OpenAI premium | `OPENAI_PREMIUM_MODEL`, default `gpt-4o` | Same model and prompt roles through Responses for eligible text turns when enabled |
| OpenAI fallback model and optional secondary key | `OPENAI_FALLBACK_MODEL`, default `gpt-3.5-turbo`, and existing server-side credentials | Existing Chat Completions paths and ordering |
| Gemini and fal.ai/OpenRouter | Existing router and configured models | Existing search, vision and fallback behavior |
| Image generation | Existing image provider path | Existing image provider path |

The repository locks OpenAI SDK 6.39.1, which exposes Responses alongside Chat Completions. See [the official SDK reference and examples](https://github.com/openai/openai-node). This pilot scopes the change to the existing OpenAI primary attempt, to text-only turns and to exact model IDs `gpt-4o` and `gpt-4o-mini`. It sets `store: false` and logs response status, incomplete reason and available token counts, including for incomplete responses, without prompt or reply content. Existing routing, entitlement checks and credit handling continue to run.

## Activation and rollback

The server flag `GIGA3_OPENAI_RESPONSES_PILOT` defaults off. Use a dedicated staging Convex deployment first. Enable it there only after verifying Responses access with the existing project credential and confirming current prices. Disable or unset the flag to return to Chat Completions. The pilot has no new secret, price, user-facing plan or database requirement.

Compare the same redacted evaluation set on both routes: ordinary answers, Ghanaian education and writing prompts, long turns, refusals and provider failures. Record quality against a fixed rubric, timeout and fallback rates, p50/p95 latency, and billable input/output tokens against confirmed rates. Check that replayed requests preserve existing credit idempotency before any controlled production rollout.

The issue's candidate models for reasoning, booking delegation and voice require separate official model, price and project-access verification. The current pilot retains the audited defaults.
