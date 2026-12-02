# GigaSocial Awards: voting, funding and growth rules v2

New draft seasons adopt v2. **Admin → GigaSocial Awards → Create / open version 2 draft** creates a separate same-year campaign without changing the legacy season. Use **Manage season** to switch between them. An existing draft without nominations can also adopt the new rules from its private finance panel. Published seasons retain their accepted rules. Set a future voting closing date before enabling paid voting; this is enforced on the server. Opening nominations records the campaign start; entrants' accounts must have been created on or after that start to count as new referrals. Opening voting retains the existing scoring-formula lock. Public visitors can choose among published seasons. This release does not invent campaign dates, publish a season, confirm prize funding or issue prize payouts.

## Voting and money

- One initial free vote per authenticated person, category and season. Additional votes cost GH₵1 each; batches are limited to 1–1,000 votes per checkout. Self-voting and suspended accounts are blocked.
- The server calculates amounts, requires successful Paystack verification with the matching reference, exact amount and GHS currency, and applies each payment once. Pending checkouts reuse their reference. Contributions explicitly labelled **Support the Awards Fund** generate no votes and never credit a creator's gift balance.
- Cash creator tips and credit gifts remain governed by their separate policies. They are not redirected to the awards fund.
- Late/ineligible settled payments become refund liabilities and generate no votes. Admin refunds use stable references and require provider confirmation before reversal. Signed `refund.processed` events reconcile partial/full refunds; cumulative partial refunds remove enough whole votes to prevent refunded value remaining in the tally. Refunds are deduplicated across provider references and IDs.
- The admin ledger reports gross receipts, confirmed processing fees, verified net receipts, refunds, pending payments and refund liabilities. Unknown fees are explicitly separated; these figures are not a bank balance, sponsor commitment or prize payout record. Administrators can verify a payment to refresh missing fees. Prizes still require the existing funded/contracted advertising gate.

## Privacy

Public candidate endpoints omit live vote totals and financial records. Public cards show profiles and published statuses. Applicants access only their own aggregate free/paid totals and attributed receipts; they cannot see competitor totals, voter identities or payment references. Voters access only their own receipts. Admin financial queries require signed admin credentials. Admin receipts are paginated; referral review shows up to 200 records per selected creator. Expired user sessions return empty private views rather than breaking the screen.

## Growth and assessment

Applicants need a completed profile and five public, original posts cleared by content review. Qualification assessment requires 5 verified new active referrals, semi-final assessment requires 25, and finalist assessment requires 100. Counts are cumulative and eligibility never guarantees advancement. Finalists must remain eligible when results publish.

New users explicitly accept attribution on a candidate's voting page, then complete a qualifying AI conversation or learning assessment on two UTC dates within seven days of account creation. Navigation and heartbeat events do not qualify. The successful reply worker and server-side learning-assessment events record qualifying usage. Each new account can be attributed once; suspended accounts are revoked and admin restoration requires review. Admin review includes a reason and audit trail. The 20,000 target is aggregated from qualified accounts, not an assertion that 20,000 people have already joined or a guarantee of identity uniqueness.

## Release verification

Coverage includes duplicate free votes, paid checkout reuse, exact amount/currency/status/reference checks, signed webhooks, refund replay, partial refunds, late charges, separate contributions, private applicant/admin/voter access, unknown fees, two-day referrals and stage gates. CI runs the full suite, production build, static SEO audit and mobile export checks. Cloudflare deployment additionally waits for the new backend capability query before publishing dependent UI. Real payment collection, settlement and prize payout must be distinguished from simulated tests; do not describe simulations as a completed live charge.
