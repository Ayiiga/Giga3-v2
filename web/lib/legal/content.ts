export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  effectiveDate: string;
  description: string;
  intro?: readonly string[];
  sections: readonly LegalSection[];
  outro?: readonly string[];
};

export const LEGAL_EFFECTIVE_DATE = "September 2, 2026";

export const legalDocuments: readonly LegalDocument[] = [
  {
    slug: "terms",
    title: "Terms of Service",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description: "Giga3 AI Terms of Service — eligibility, subscriptions, payments, and user responsibilities.",
    sections: [
      {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        paragraphs: [
          'By accessing or using Giga3 AI ("the Service"), you agree to these Terms of Service. If you do not agree, please do not use the Service.',
        ],
      },
      {
        id: "eligibility",
        title: "2. Eligibility",
        paragraphs: [
          "You must meet the minimum age required by the laws of your jurisdiction to use Giga3 AI. If you are under the required age, you must have permission from a parent or legal guardian.",
        ],
      },
      {
        id: "accounts",
        title: "3. User Accounts",
        paragraphs: [
          "You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account.",
        ],
      },
      {
        id: "ai-services",
        title: "4. AI Services",
        paragraphs: [
          "Giga3 AI provides AI-powered text, image generation, and other productivity tools. AI-generated content may be inaccurate or incomplete and should be reviewed before relying on it for important decisions.",
        ],
      },
      {
        id: "subscriptions",
        title: "5. Subscriptions and automatic renewal",
        paragraphs: [
          "Some features require a paid subscription billed monthly in Ghanaian cedis (GHS). Each subscription period lasts 30 days and includes the monthly credit allowance shown at checkout; credits refill when a new period starts.",
          "Subscriptions renew automatically. Where your payment method supports repeat charges (for example a bank card), we will charge it up to two days before your current period ends. Where it does not (for example mobile money), we will email you before your period ends so you can renew manually, and your plan will end if you do not.",
          "You can turn off automatic renewal at any time from the Subscription tab in your Wallet, or by removing your saved payment method there. Turning renewal off keeps your plan until the end of the period you have already paid for; no further charges are made.",
          "If an automatic charge fails we will notify you by email and retry for a short period. If it still cannot be completed, your plan returns to the Free tier at the end of the paid period.",
          "Subscription benefits, pricing, and limits may change with notice where required by law.",
        ],
      },
      {
        id: "payments",
        title: "6. Payments",
        paragraphs: [
          "Payments are processed by Paystack, a third-party payment provider. Card details are entered on Paystack's secure checkout and never on Giga3 AI servers.",
          "For GigaSocial Awards seasons adopting version 2 before nominations open, each registered person receives one free vote per category per season, then additional votes cost GH₵1 each. Cash contributions labelled Support the Awards Fund generate no votes. Net paid-vote receipts and fund contributions support the awards fund after processing fees and refunds; creator tips remain separate. Detailed totals are restricted to the relevant applicant and authorised administrators, while voters retain access to their own receipts. Season-specific eligibility, judging, deadlines and refund rules are published on the Awards page. Previously accepted season rules remain applicable to existing entrants.",
          "To support automatic renewal, Paystack may return a tokenised payment authorisation which we store to charge future periods. This token is not your card number; you can delete it at any time from your Wallet, which also turns off automatic renewal.",
        ],
      },
      {
        id: "user-content",
        title: "7. User Content",
        paragraphs: [
          "You retain ownership of the content you submit. By using the Service, you grant Giga3 AI permission to process your content solely to provide, maintain, and improve the Service.",
        ],
      },
      {
        id: "prohibited",
        title: "8. Prohibited Activities",
        paragraphs: ["You agree not to:"],
        bullets: [
          "Violate any applicable laws.",
          "Attempt unauthorized access to the Service.",
          "Distribute malware or harmful code.",
          "Abuse, disrupt, or overload the platform.",
          "Use the Service to infringe intellectual property rights.",
          "Generate or distribute unlawful or harmful content.",
        ],
      },
      {
        id: "ip",
        title: "9. Intellectual Property",
        paragraphs: [
          "The Giga3 AI platform, branding, software, and related materials are owned by Giga3 AI or its licensors.",
        ],
      },
      {
        id: "availability",
        title: "10. Service Availability",
        paragraphs: [
          "We strive for reliable service but do not guarantee uninterrupted or error-free operation.",
        ],
      },
      {
        id: "liability",
        title: "11. Limitation of Liability",
        paragraphs: [
          "To the maximum extent permitted by law, Giga3 AI is not liable for indirect, incidental, or consequential damages arising from use of the Service.",
        ],
      },
      {
        id: "termination",
        title: "12. Termination",
        paragraphs: [
          "We may suspend or terminate accounts that violate these Terms or applicable laws.",
        ],
      },
      {
        id: "changes",
        title: "13. Changes to Terms",
        paragraphs: [
          "We may update these Terms from time to time. Continued use of the Service after updates constitutes acceptance of the revised Terms.",
        ],
      },
      {
        id: "contact",
        title: "14. Contact",
        paragraphs: [
          "Questions regarding these Terms should be directed to Giga3 AI through the official support channels listed on the website.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "How Giga3 AI collects, uses, stores, and protects your information on the website and PWA.",
    intro: [
      "Welcome to Giga3 AI. Your privacy is important to us. This Privacy Policy explains how we collect, use, store, and protect your information when you use the Giga3 AI website and Progressive Web App (PWA).",
    ],
    sections: [
      {
        id: "information-collected",
        title: "Information We Collect",
        paragraphs: ["We may collect:"],
        bullets: [
          "Account information such as your name, email address, and profile details.",
          "Chat prompts and responses to provide and improve our AI services.",
          "Subscription and payment information processed securely by our payment providers. Giga3 AI does not store your full payment card details.",
          "Awards applicants can see aggregate totals for their own candidacy, not competitors’ private totals or voters’ payment details. Authorised administrators can access payment and referral records for administration, fraud review and reconciliation. Voters can access their own receipts. Live vote totals and revenue are not publicly disclosed.",
          "Device information, browser type, operating system, IP address, and usage analytics.",
          "Files and images you upload for AI processing.",
        ],
      },
      {
        id: "how-we-use",
        title: "How We Use Your Information",
        paragraphs: ["We use your information to:"],
        bullets: [
          "Provide AI chat and image generation services.",
          "Process subscriptions and payments.",
          "Improve our products, features, and user experience.",
          "Detect fraud, abuse, and security threats.",
          "Provide customer support.",
          "Comply with legal obligations.",
        ],
      },
      {
        id: "ai-services",
        title: "AI Services",
        paragraphs: [
          "Your prompts and uploaded content may be processed by trusted third-party AI providers to generate responses or images. We work with providers that maintain appropriate security and privacy standards.",
        ],
      },
      {
        id: "news-web",
        title: "News and Web Content",
        paragraphs: [
          "When live news or web search features are used, Giga3 AI may retrieve information from trusted public sources. We strive to provide accurate information and cite sources where appropriate, but we cannot guarantee the accuracy or completeness of third-party content.",
        ],
      },
      {
        id: "data-security",
        title: "Data Security",
        paragraphs: [
          "We use industry-standard security measures to protect your data from unauthorized access, alteration, disclosure, or destruction. While we take reasonable precautions, no online service can guarantee absolute security.",
        ],
      },
      {
        id: "data-retention",
        title: "Data Retention",
        paragraphs: [
          "We retain your information only for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our policies.",
        ],
      },
      {
        id: "your-rights",
        title: "Your Rights",
        paragraphs: [
          "Depending on your location, you may have the right to:",
          "To delete your Giga3 AI account yourself, follow the steps on our Account deletion page at /legal/delete-account/.",
        ],
        bullets: [
          "Access your personal data.",
          "Correct inaccurate information.",
          "Delete your account and personal data.",
          "Request a copy of your data.",
          "Withdraw consent where applicable.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "We use cookies and similar technologies to keep you signed in, improve performance, remember your preferences, and analyze usage. You can manage cookies through your browser settings.",
        ],
      },
      {
        id: "children",
        title: "Children's Privacy",
        paragraphs: [
          "Giga3 AI includes education features used by school-age learners, including children under 13, and other features intended for older users.",
          "We ask signed-in users for birth month and year (not government ID) to apply age-appropriate access. Accounts identified as under 13 cannot use public social posting, follows, or direct messaging. Chat for those accounts uses additional child-safety rules.",
          "We minimize personal information collected from children. Parents or guardians who believe a child provided data inappropriately may contact support through the website to request review or deletion. This description reflects product controls; it is not a certification of COPPA, GDPR-K, or Google Play Families Policy compliance.",
        ],
      },
      {
        id: "changes",
        title: "Changes to This Policy",
        paragraphs: [
          "We may update this Privacy Policy from time to time. Significant changes will be communicated through the website or application.",
        ],
      },
      {
        id: "contact",
        title: "Contact Us",
        paragraphs: [
          "If you have any questions about this Privacy Policy or your personal data, please contact the Giga3 AI support team through the official support page or contact email listed on the website.",
        ],
      },
    ],
    outro: [
      "By using Giga3 AI, you acknowledge that you have read and agree to this Privacy Policy.",
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description: "How Giga3 AI uses cookies and similar technologies.",
    intro: ["Giga3 AI uses cookies and similar technologies to:"],
    sections: [
      {
        id: "uses",
        title: "Cookie uses",
        bullets: [
          "Keep users signed in.",
          "Remember preferences.",
          "Improve website performance.",
          "Analyze usage trends.",
          "Enhance security.",
          "Support essential platform functionality.",
        ],
      },
    ],
    outro: [
      "You can manage or disable cookies through your browser settings. Some features may not function properly if essential cookies are disabled.",
    ],
  },
  {
    slug: "refunds",
    title: "Refund Policy",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "Giga3 AI refund and cancellation policy: how automatic renewal works, how to cancel from your Wallet, and when refunds are considered.",
    sections: [
      {
        id: "general",
        title: "General policy",
        paragraphs: [
          "Subscription fees are generally non-refundable except where required by applicable law.",
        ],
      },
      {
        id: "cancellation",
        title: "Cancelling automatic renewal",
        paragraphs: [
          "Paid plans last 30 days. Automatic renewal is available only when an eligible reusable payment authorization is saved and renewal is enabled. Mobile money payments require manual renewal from your Wallet. If automatic renewal is active, open your Wallet, choose the Subscription tab and select “Turn off auto-renewal” before the next charge. You keep access until the end of the period you have paid for.",
          "Cancelling does not refund the current period. Credits already granted for that period remain available until it ends.",
        ],
      },
      {
        id: "considered",
        title: "Refund requests may be considered if",
        bullets: [
          "You were charged due to a billing error.",
          "You were charged multiple times for the same subscription.",
          "The Service could not be provided because of a verified technical issue caused by Giga3 AI.",
        ],
      },
      {
        id: "not-provided",
        title: "Refunds are generally not provided for",
        bullets: [
          "Partial subscription periods.",
          "Change of mind.",
          "Failure to cancel before renewal.",
          "Violations of the Terms of Service that result in account suspension.",
        ],
      },
      {
        id: "processing",
        title: "Processing",
        paragraphs: [
          "Approved refunds will be processed using the original payment method where possible.",
        ],
      },
    ],
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "Giga3 AI Acceptable Use Policy — what you may not do with our AI, social, learning and marketplace tools, and how violations are handled.",
    intro: ["You agree to use Giga3 AI responsibly and lawfully.", "You must not use Giga3 AI to:"],
    sections: [
      {
        id: "prohibited",
        title: "Prohibited uses",
        bullets: [
          "Break the law.",
          "Commit fraud or deception.",
          "Harass, threaten, or abuse others.",
          "Distribute malware or malicious software.",
          "Attempt unauthorized access to systems or accounts.",
          "Spam or automate abusive activity.",
          "Infringe copyrights, trademarks, or other intellectual property rights.",
          "Upload viruses or harmful code.",
          "Circumvent subscription limits or security measures.",
          "Generate content that promotes illegal activities.",
        ],
      },
    ],
    outro: [
      "Users are responsible for verifying AI-generated content before relying on it.",
      "Violation of this policy may result in warnings, suspension, or permanent termination of your account.",
      "Giga3 AI reserves the right to investigate suspected misuse and cooperate with lawful requests from authorities where required by applicable law.",
    ],
  },
  {
    slug: "ai-usage",
    title: "AI Usage Policy",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "How Giga3 AI generates answers, which third-party AI providers may process your prompts, how AI output is labelled, and what you should verify before relying on it.",
    intro: [
      "Giga3 AI combines several artificial-intelligence services into one platform. This policy explains, in plain language, how those services work and what they do not do.",
    ],
    sections: [
      {
        id: "providers",
        title: "1. Third-party AI providers",
        paragraphs: [
          "Prompts, attached files and relevant conversation history are sent from our servers to third-party AI providers to generate a response. Depending on the feature and configuration these may include OpenAI, Google (Gemini) and fal.ai/OpenRouter for text, and fal.ai, Replicate and Google for images and video.",
          "Requests use a server-side failover chain: if the first configured provider is unavailable or returns an eligible error, the request may be retried with the next provider. Provider credentials never leave our servers and are never sent to your browser.",
          "Each provider processes data under its own terms. We do not control how a provider operates its models; do not include passwords, payment details or other secrets in prompts.",
        ],
      },
      {
        id: "accuracy",
        title: "2. Accuracy and verification",
        paragraphs: [
          "AI output can be wrong, incomplete, outdated or biased, even when it sounds confident. Giga3 AI does not review individual answers for accuracy.",
          "Verify important facts, figures, citations, code and legal, medical or financial information with reliable sources before acting on them. Educational answers in GigaLearn are study aids, not verified curriculum material, unless a resource is explicitly marked as verified.",
        ],
      },
      {
        id: "live-web",
        title: "3. Live web and sources",
        paragraphs: [
          "When you enable Live Web, we search the public web and read publicly accessible pages to ground the answer, and we show the sources we used. A listed source means the page was consulted; it does not guarantee the statement attributed to it is correct. Open important sources yourself.",
        ],
      },
      {
        id: "labelling",
        title: "4. Labelling of AI content",
        paragraphs: [
          "Text, images and video created with Giga3 AI tools are AI-generated. When you publish AI-generated media to GigaSocial or sell it on the Marketplace, do not present it as a human-made original where that would mislead others, and follow the Acceptable Use Policy.",
        ],
      },
      {
        id: "your-content",
        title: "5. Your prompts and outputs",
        paragraphs: [
          "You keep ownership of the prompts you write and, to the extent permitted by law and the providers' terms, the outputs generated for you. We process prompts and outputs to provide the service, keep your conversation history, apply safety and abuse controls, and improve reliability.",
          "We do not sell your prompts. We do not use them to train models ourselves; third-party providers apply their own data policies.",
        ],
      },
      {
        id: "credits",
        title: "6. Credits",
        paragraphs: [
          "AI requests consume credits according to the rates shown in your account. For chat, credits are deducted only after a provider has produced a reply; if every configured provider fails and you receive our built-in fallback message instead, no credits are charged for that request.",
        ],
      },
      {
        id: "prohibited-ai",
        title: "7. Prohibited AI uses",
        bullets: [
          "Generating content that is unlawful, defamatory, hateful or sexually explicit involving minors.",
          "Creating deceptive impersonations of real people or organisations.",
          "Producing malware, exploits or instructions for serious harm.",
          "Automated bulk generation intended to spam or manipulate search engines, social platforms or the Marketplace.",
          "Attempting to extract provider credentials, system prompts or other users' data.",
        ],
      },
    ],
    outro: [
      "This policy supplements the Terms of Service and Acceptable Use Policy. Where they conflict, the stricter rule applies.",
    ],
  },
  {
    slug: "security",
    title: "Security Overview",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "How Giga3 AI protects accounts, payments and data: server-side secrets, signed sessions, Paystack-verified payments, rate limiting and security monitoring.",
    intro: [
      "This page describes the security practices actually in place on Giga3 AI. It is written for users and evaluators and is kept in step with the platform; it is not a certification or a guarantee.",
    ],
    sections: [
      {
        id: "accounts",
        title: "1. Accounts and sessions",
        bullets: [
          "Sessions are signed tokens issued only after you prove ownership of your email: a password check, an emailed reset link that expires after one hour, or a verified Supabase sign-in.",
          "Resetting your password signs out every other device. Reset links are single-use, point only at giga3ai.com, and the request response never reveals whether an account exists.",
          "An email address that already has a Giga3 account cannot be re-registered by someone else; it can only be claimed through the emailed reset link.",
          "Passwords are stored as salted scrypt hashes; we never store or log plain-text passwords.",
          "Sign-in, sign-up and reset endpoints are rate-limited, and repeated failures are recorded as security events for review.",
        ],
      },
      {
        id: "payments",
        title: "2. Payments",
        bullets: [
          "Checkout runs on Paystack. Card and mobile-money details are entered on Paystack, not on Giga3 AI.",
          "Every payment is verified server-side with Paystack before credits or plans are granted; webhook messages are checked against Paystack's signature before they are trusted.",
          "For automatic renewal we store only the tokenised authorisation Paystack returns, never a card number. You can delete it from your Wallet.",
        ],
      },
      {
        id: "secrets",
        title: "3. Keys and secrets",
        bullets: [
          "AI provider keys, payment secrets and signing secrets live only in server configuration. They are not included in the web app bundle or exposed to the browser.",
          "AI provider failover happens on the server; the browser only ever talks to Giga3 AI.",
        ],
      },
      {
        id: "transport",
        title: "4. Transport and browser protections",
        bullets: [
          "All traffic uses HTTPS with HTTP Strict Transport Security.",
          "The site sends a Content Security Policy, frame-ancestors restrictions and other hardening headers to reduce cross-site scripting and clickjacking risk.",
        ],
      },
      {
        id: "authorization",
        title: "5. Access control",
        bullets: [
          "Every request that reads or changes your data requires your session token; the server derives your identity from that token, never from values the browser sends.",
          "Marketplace downloads are released only after the server confirms you purchased the item or created it, and that the file passed review.",
          "Administrative functions require a separate admin credential.",
        ],
      },
      {
        id: "reporting",
        title: "6. Reporting a vulnerability",
        paragraphs: [
          "If you believe you have found a security issue, email hello@giga3ai.com with the details and steps to reproduce. Please give us reasonable time to investigate and fix before disclosing publicly. We do not currently run a paid bug-bounty programme.",
        ],
      },
    ],
    outro: [
      "No online service can guarantee absolute security. We continue to review and improve these controls and will update this page when they change.",
    ],
  },
  {
    slug: "delete-account",
    title: "Account deletion",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    description:
      "How to delete your Giga3 AI account, what personal data is removed, and what may be retained for legal or operational reasons.",
    intro: [
      "This page explains how to permanently delete your Giga3 AI account. It is written for users of the Giga3 AI website, Progressive Web App, and Android app, and matches the self-service deletion flow in Settings.",
    ],
    sections: [
      {
        id: "how-to-delete",
        title: "1. How to delete your account (self-service)",
        paragraphs: [
          "If you can still sign in to Giga3 AI, use the in-app Delete account flow. Deletion is permanent and cannot be undone.",
        ],
        bullets: [
          "Open https://www.giga3ai.com/ and sign in with the email address for the account you want to delete.",
          "Go to Settings (https://www.giga3ai.com/settings/).",
          "In the Danger zone, select Delete account.",
          "Type your account email exactly to confirm, then confirm deletion.",
          "After a successful deletion you are signed out and cannot use that account again.",
        ],
      },
      {
        id: "cannot-access",
        title: "2. If you cannot access your account",
        paragraphs: [
          "If you cannot sign in (for example you lost access to the email inbox), email hello@giga3ai.com from an address that proves you control the account when possible. Include the account email, that you are requesting account deletion, and enough detail for us to verify the request. We will process verified deletion requests through the same account-deletion controls used in the product.",
        ],
      },
      {
        id: "data-deleted",
        title: "3. Personal data deleted when you delete your account",
        paragraphs: [
          "When self-service deletion succeeds, Giga3 AI permanently removes the following for that account email:",
        ],
        bullets: [
          "Your user account profile record (the users row tied to your email).",
          "Password credentials and hashed password material for that email.",
          "All active sessions for that email (you are signed out everywhere).",
          "Chat conversations and messages owned by that account.",
        ],
      },
      {
        id: "data-retained",
        title: "4. Data that may be retained",
        paragraphs: [
          "Account deletion removes the account and chat history described above. It does not erase every operational or legal record that may still reference your former email. We may retain the following for legitimate operational or legal reasons:",
        ],
        bullets: [
          "Payment, subscription, credit, and billing authorisation records needed for accounting, tax, dispute resolution, fraud prevention, and compliance with applicable law. These are kept only as long as those purposes require (typically aligned with financial-record retention obligations in the jurisdictions where we operate).",
          "A security audit event that an account deletion occurred, used to detect abuse and investigate security incidents. Audit events are retained for security monitoring and then removed or aggregated under our normal security-log retention practices.",
          "Aggregated or de-identified usage analytics that no longer identify you personally.",
          "Records of purchases, payouts, or content shared with other users (for example marketplace transactions) where we must keep a commercial or legal record, or where removing the record would break another user’s purchase or rights.",
          "Backups and disaster-recovery copies, which may take a limited time to expire after live deletion, and logs held by infrastructure providers under their own retention schedules.",
        ],
      },
      {
        id: "third-parties",
        title: "5. Third-party processors",
        paragraphs: [
          "Prompts and uploaded content may already have been processed by AI and payment providers while you used the Service. Deleting your Giga3 AI account does not automatically erase copies those processors may hold under their own policies. See our Privacy Policy for how we use processors.",
        ],
      },
      {
        id: "permanent",
        title: "6. Deletion is permanent",
        paragraphs: [
          "Once deletion completes, you cannot recover the deleted account, password, or chat history. Creating a new account with the same email later starts fresh and does not restore prior chats or credits tied to the deleted account.",
        ],
      },
      {
        id: "privacy",
        title: "7. Privacy Policy",
        paragraphs: [
          "For a full description of how Giga3 AI collects and uses personal data, read the Privacy Policy at /legal/privacy/.",
        ],
      },
      {
        id: "contact",
        title: "8. Contact",
        paragraphs: [
          "Questions about account deletion: hello@giga3ai.com.",
        ],
      },
    ],
  },
] as const;

export const legalDocumentBySlug = Object.fromEntries(
  legalDocuments.map((doc) => [doc.slug, doc])
) as Record<(typeof legalDocuments)[number]["slug"], (typeof legalDocuments)[number]>;

export const legalNavLinks = legalDocuments.map((doc) => ({
  href: `/legal/${doc.slug}/`,
  label: doc.title,
}));
