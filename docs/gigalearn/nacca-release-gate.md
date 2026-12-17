# NaCCA curriculum release gate — GigaLearn Phase 2/3 (#912)

Status: BLOCKED. This gate is for the comprehensive curriculum upgrade, not a statement that the current live product has been audited.

## Scope
Audit all supported pre-tertiary school grades and subject combinations against the current official NaCCA curriculum, starting from its KG/Primary, CCP and secondary catalogues recorded in nacca-release-manifest.json. Establish applicability by grade, edition and subject; do not assume every subject in the platform selector is a statutory school subject. Record non-applicable combinations with reasons and owner-approved scope, and treat robotics/enrichment, adult Academy and teacher professional development according to their relevant frameworks, not invented pupil indicators. Distinguish old and transitional curricula, including phased changes for SHS and WAEC cohorts.

## Evidence
Build an authoritative inventory of applicable standards and indicators from source documents and exact pages. Use a composite key of curriculum edition, subject, grade, standard, indicator. Codes are not globally unique across subjects. For each item or activity, record the stable item ID, source/page, learning objective, assessment method, answer/explanation and independent review outcome. Keep original practice separate from official past papers. Include coverage of knowledge, application, skills and teacher-observed outcomes; an objective question does not prove full mastery of a practical or oral indicator. Independently check content, language, age suitability, accessibility, answer keys, duplicate items and mapping fit. Map all existing and new school-learning activities; classify unmapped and superseded material honestly. Do not claim NaCCA approval without evidence.

## Gates
Each phase and feature must have a nonempty inventory report, a verified denominator and zero unmapped items, with independent academic review. Include a coverage matrix of all in-scope indicators and explicit gaps, not only a list of items already mapped. Report counts separately for standards, indicators and content items. Review source editions and source pages and verify the reports against the actual release candidate. A manifest check is a structural evidence check, not a substitute for reviewing the educational content or verifying the inventory denominator. The three pilot references are partial mappings only.

Run from repository root:
`node scripts/verify-nacca-release.mjs`

A nonzero result blocks this upgrade. Do not run direct Cloudflare Pages or Convex deployment commands to bypass the gate. On the upgrade branch, CI has a separate evidence job; Pages and Convex workflows have a preflight. These changes must not be merged to main until the curriculum gate and normal CI, review, static export, offline, physical Android and production checks are satisfied. Existing main deployment configuration remains unchanged while this PR is open. If accidentally merged while incomplete, the proposed preflight would also block unrelated deployments; do not merge an incomplete upgrade. Branch protection configuration is a separate administrative control.

Owner release approval and independent review must be real and documented, never pre-filled. Keep issue #912 open until comprehensive verification and approved deployment.
