# Authentication hardening rollout

Phase 1 requires a dedicated, independently generated `ADMIN_SESSION_SIGNING_SECRET` in the target Convex environment before deployment. Generate a cryptographically random secret (at least 32 random bytes) using a trusted local tool or password manager. Do not commit it, paste it in tickets, expose it in NEXT_PUBLIC variables, or reuse any user session or administrative key. Existing dedicated secrets may be retained if independent and strong. Verify staging login before deployment; existing admin sessions signed using other keys will require reauthentication. Never restore shared-key fallback to fix a configuration failure.

## Release gates

- All repository CI checks green; review the security regression tests.
- Confirm dedicated secret configured without exposing its value.
- Confirm ordinary password, social and Supabase sign-in remain functional.
- Confirm a revoked user session cannot exchange for an administrator session.
- Confirm non-admin accounts cannot exchange for an administrator session.
- Confirm authorized administrator can sign in and use dashboard after deployment.
- Check Convex deploy, Cloudflare Pages deploy (if relevant), and physical Android PWA regression.
- Do not claim production success without evidence.

## Remaining work (separate reviewed changes)

Per-request admin identity and revocation, shared key retirement and effective failed-attempt throttling, MFA with recovery, email ownership verification and consistent identity linking, atomic password recovery and registration, short-lived access and rotating refresh credentials, secure browser session transport compatible with the static PWA, endpoint authorization and suspension audit, security telemetry and concurrency tests. Coordinate migrations and staging before removing legacy paths. Never disable existing users' access without a recovery path.
