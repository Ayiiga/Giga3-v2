import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  {
    "id": "section-1",
    "label": "Where to report a cyber incident in Ghana"
  },
  {
    "id": "section-2",
    "label": "What should you report?"
  },
  {
    "id": "section-3",
    "label": "What to do immediately if you are affected"
  },
  {
    "id": "section-4",
    "label": "Prepare a useful incident report"
  },
  {
    "id": "section-5",
    "label": "General enquiries and professional licensing"
  },
  {
    "id": "section-6",
    "label": "How Giga3 AI can support digital safety education"
  },
  {
    "id": "section-7",
    "label": "Stay alert and share verified information"
  }
] as const;
function Body({ post }: BlogArticleBodyProps) {
  return (<BlogArticleLayout post={post} toc={toc}>
    <Prose>A suspicious message, an unauthorised mobile money transaction or a stolen social media account can happen to anyone. Acting quickly and using verified contacts can reduce further harm. Ghana’s Cyber Security Authority (CSA), established under the Cybersecurity Act, 2020 (Act 1038), provides official channels for reporting cybersecurity incidents. This guide was checked against the CSA website on 10 December 2026.</Prose>
    <ArticleH2 id="section-1">Where to report a cyber incident in Ghana</ArticleH2>
    <Prose>The CSA’s 24-hour incident reporting service accepts reports through the following channels. The online form sends information to CERT-GH for assessment and further investigation.</Prose>
    <ul className="list-disc space-y-2 pl-6"><li>Call or SMS (Ghana): 292</li><li>WhatsApp: 050 160 3111</li><li>Email: report@csa.gov.gh</li><li>Online form: <ArticleLink href="https://www.csa.gov.gh/report">www.csa.gov.gh/report</ArticleLink></li><li>Mobile app: CSA Ghana</li></ul>
    <Prose>Verify the contact details on the <ArticleLink href="https://www.csa.gov.gh/report">official incident reporting page</ArticleLink> before sending information. Never pay a stranger who promises to recover your money or account.</Prose>
    <ArticleH2 id="section-2">What should you report?</ArticleH2>
    <Prose>Report suspected phishing, fraudulent online shops, mobile money scams, hacked email or social media accounts, identity theft, suspicious links, impersonation, ransomware or cyber extortion. If you are uncertain whether something is a scam, ask the CSA for guidance rather than forwarding the suspicious message to friends.</Prose>
    <ArticleFigure src="/images/blog/support-fact-check-moment.jpg" alt="Person checking details on a smartphone before responding" caption="Pause and check suspicious messages before opening links." />
    <ArticleH2 id="section-3">What to do immediately if you are affected</ArticleH2>
    <ul className="list-disc space-y-2 pl-6"><li>Stop communicating with the suspected scammer. Do not click more links or make additional payments.</li><li>If money is involved, promptly contact your bank or mobile money provider through its verified support channel. Ask what protective steps are available.</li><li>From a trusted device, change compromised passwords, enable two-factor authentication where available and review active sessions. If your device may be infected, disconnect it from the network and obtain trusted technical help.</li><li>Preserve screenshots, dates, transaction references, suspicious sender details and a short account of what happened. Do not delete evidence or publicly share sensitive information.</li><li>Report through the CSA’s official channels. If there is immediate physical danger, contact emergency services.</li></ul>
    <Prose>Never disclose passwords, PINs, one-time codes, recovery codes or payment card details. A report does not guarantee recovery of lost funds.</Prose>
    <ArticleH2 id="section-4">Prepare a useful incident report</ArticleH2>
    <Prose>Explain what happened, when it occurred, which account or service was affected, the impact and what steps you have already taken. Include relevant evidence privately through verified channels. Avoid posting victims’ details in public groups.</Prose>
    <ArticleH2 id="section-5">General enquiries and professional licensing</ArticleH2>
    <ul className="list-disc space-y-2 pl-6"><li>Website: <ArticleLink href="https://csa.gov.gh/">csa.gov.gh</ArticleLink></li><li>General email: info@csa.gov.gh</li><li>Office telephone: +233 30 397 2530 or +233 30 397 2531</li><li>Office: 3rd Floor, NCA Tower, 6 Airport By-pass Road, Accra, Ghana. Digital address: GL-126-7029.</li><li>Licensing and accreditation: compliance@csa.gov.gh</li></ul>
    <Prose>Use the <ArticleLink href="https://csa.gov.gh/contacts">CSA contact page</ArticleLink> for general enquiries and the <ArticleLink href="https://csa.gov.gh/licensing_and_accreditation">licensing and accreditation page</ArticleLink> for professional regulatory matters. These are distinct from incident reporting.</Prose>
    <ArticleFigure src="/images/blog/digital-literacy-social.jpg" alt="Young adults in Ghana checking information together on a smartphone" caption="Discuss digital safety without sharing private account details." />
    <ArticleH2 id="section-6">How Giga3 AI can support digital safety education</ArticleH2>
    <Prose>Giga3 AI offers learning resources for students, teachers, creators and businesses. Use its <ArticleLink href="/gigalearn/academy/">GigaLearn Academy</ArticleLink> and <ArticleLink href="/blog/">blog</ArticleLink> to develop safe digital habits, and read the <ArticleLink href="/blog/mobile-money-fraud-ghana-protect-momo-account/">mobile money fraud prevention guide</ArticleLink>. AI can help explain warning signs or draft a report using fictional or redacted information, but it cannot verify every scam, investigate crime or recover stolen money.</Prose>
    <Prose>If a suspected vulnerability concerns Giga3 AI itself, use the reporting instructions in its <ArticleLink href="/legal/security/">Security Overview</ArticleLink>. For a compromised account, use official account recovery and <ArticleLink href="/contact/">contact support</ArticleLink>. Do not enter passwords or private evidence into AI chat. Giga3 AI is not the CSA, a law enforcement agency, or a CSA-endorsed incident reporting service.</Prose>
    <ArticleH2 id="section-7">Stay alert and share verified information</ArticleH2>
    <Prose>Save 292 and the official reporting link. Teach family members and learners to pause before clicking, verify payment requests and report suspicious activity quickly. Share this guide rather than circulating unverified phone numbers.</Prose>
    <Prose>Sources checked 10 December 2026: <ArticleLink href="https://www.csa.gov.gh/report">CSA incident reporting</ArticleLink>; <ArticleLink href="https://www.csa.gov.gh/cert-gh-alert46.php">CSA advisory and 24-hour contacts</ArticleLink>; <ArticleLink href="https://csa.gov.gh/contacts">CSA general contacts</ArticleLink>; <ArticleLink href="https://csa.gov.gh/licensing_and_accreditation">CSA licensing and accreditation</ArticleLink>; <ArticleLink href="/legal/security/">Giga3 AI Security Overview</ArticleLink>. Editorial images are illustrative, not official CSA photographs.</Prose>
  </BlogArticleLayout>);
}
const plainText = "A suspicious message, an unauthorised mobile money transaction or a stolen social media account can happen to anyone. Acting quickly and using verified contacts can reduce further harm. Ghana’s Cyber Security Authority (CSA), established under the Cybersecurity Act, 2020 (Act 1038), provides official channels for reporting cybersecurity incidents. This guide was checked against the CSA website on 10 December 2026.\n\nWhere to report a cyber incident in Ghana\n\nThe CSA’s 24-hour incident reporting service accepts reports through the following channels. The online form sends information to CERT-GH for assessment and further investigation.\n\nCall or SMS (Ghana): 292\n\nWhatsApp: 050 160 3111\n\nEmail: report@csa.gov.gh\n\nOnline form: www.csa.gov.gh/report\n\nMobile app: CSA Ghana\n\nVerify the contact details on the official incident reporting page before sending information. Never pay a stranger who promises to recover your money or account.\n\nWhat should you report?\n\nReport suspected phishing, fraudulent online shops, mobile money scams, hacked email or social media accounts, identity theft, suspicious links, impersonation, ransomware or cyber extortion. If you are uncertain whether something is a scam, ask the CSA for guidance rather than forwarding the suspicious message to friends.\n\n\n\nWhat to do immediately if you are affected\n\nStop communicating with the suspected scammer. Do not click more links or make additional payments.\n\nIf money is involved, promptly contact your bank or mobile money provider through its verified support channel. Ask what protective steps are available.\n\nFrom a trusted device, change compromised passwords, enable two-factor authentication where available and review active sessions. If your device may be infected, disconnect it from the network and obtain trusted technical help.\n\nPreserve screenshots, dates, transaction references, suspicious sender details and a short account of what happened. Do not delete evidence or publicly share sensitive information.\n\nReport through the CSA’s official channels. If there is immediate physical danger, contact emergency services.\n\nNever disclose passwords, PINs, one-time codes, recovery codes or payment card details. A report does not guarantee recovery of lost funds.\n\nPrepare a useful incident report\n\nExplain what happened, when it occurred, which account or service was affected, the impact and what steps you have already taken. Include relevant evidence privately through verified channels. Avoid posting victims’ details in public groups.\n\n\n\nGeneral enquiries and professional licensing\n\nWebsite: csa.gov.gh\n\nGeneral email: info@csa.gov.gh\n\nOffice telephone: +233 30 397 2530 or +233 30 397 2531\n\nOffice: 3rd Floor, NCA Tower, 6 Airport By-pass Road, Accra, Ghana. Digital address: GL-126-7029.\n\nLicensing and accreditation: compliance@csa.gov.gh\n\nUse the CSA contact page for general enquiries and the licensing and accreditation page for professional regulatory matters. These are distinct from incident reporting.\n\nHow Giga3 AI can support digital safety education\n\nGiga3 AI offers learning resources for students, teachers, creators and businesses. Use its GigaLearn Academy and blog to develop safe digital habits, and read the mobile money fraud prevention guide. AI can help explain warning signs or draft a report using fictional or redacted information, but it cannot verify every scam, investigate crime or recover stolen money.\n\nIf a suspected vulnerability concerns Giga3 AI itself, use the reporting instructions in its Security Overview. For a compromised account, use official account recovery and contact support. Do not enter passwords or private evidence into AI chat. Giga3 AI is not the CSA, a law enforcement agency, or a CSA-endorsed incident reporting service.\n\n\n\nStay alert and share verified information\n\nSave 292 and the official reporting link. Teach family members and learners to pause before clicking, verify payment requests and report suspicious activity quickly. Share this guide rather than circulating unverified phone numbers.\n\nSources checked 10 December 2026: CSA incident reporting; CSA advisory and 24-hour contacts; CSA general contacts; CSA licensing and accreditation; Giga3 AI Security Overview. Editorial images are illustrative, not official CSA photographs.\n\n";
export const GhanaCyberIncidentGuide = { Body, plainText };
