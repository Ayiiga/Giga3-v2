import {
  ArticleFigure,
  ArticleH2,
  ArticleH3,
  ArticleLink,
  BulletList,
  Prose,
} from "@/components/seo/SeoArticleParts";
import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

type TocEntry = { id: string; label: string };

function createBody(
  toc: readonly TocEntry[],
  Content: React.ComponentType,
): React.ComponentType<BlogArticleBodyProps> {
  return function SeriesArticleBody({ post }: BlogArticleBodyProps) {
    return (
      <BlogArticleLayout post={post} toc={toc}>
        <Content />
      </BlogArticleLayout>
    );
  };
}

const strategyToc = [
  { id: "strategy", label: "What the strategy means" },
  { id: "opportunities", label: "Opportunities for Ghanaians" },
  { id: "infrastructure", label: "Infrastructure and investment" },
  { id: "prepare", label: "Five practical steps" },
  { id: "questions", label: "Questions to keep asking" },
] as const;

function AiStrategyContent() {
  return (
    <>
      <Prose>
        Ghana has moved from discussing artificial intelligence as a distant possibility to
        setting out a national plan for its development and use. The National Artificial
        Intelligence Strategy 2025–2035 was launched on 24 April 2026. For students, teachers,
        workers and business owners, the important question is practical: what skills should we
        build, and how can we use AI without putting people or information at risk?
      </Prose>
            <ArticleFigure src="/images/blog/african-youth-ai-jobs.jpg" alt="African young people collaborating around laptops while building digital skills" caption="Digital skills and practical projects can help young people prepare for Ghana’s AI economy." />
      <ArticleFigure src="/images/blog/one-million-coders.jpg" alt="Young Ghanaians learning coding together in a community technology hub" caption="Skills programmes matter most when learners can practise and build real projects." />
      <ArticleH2 id="strategy">What is Ghana’s National AI Strategy?</ArticleH2>
      <Prose>
        The strategy is a national framework for developing and using AI in ways that support
        Ghana’s economy and public services. The Ministry of Communication, Digital Technology
        and Innovations describes priorities that include ethical AI, data governance,
        infrastructure, talent development and applications in sectors such as education,
        agriculture, healthcare, finance and public administration.
      </Prose>
      <Prose>
        The Ministry’s official announcement also identifies local-language inclusion as an
        important goal. AI tools that work well only in major global languages may not serve
        everyone. Ghanaian languages and local knowledge need thoughtful representation in the
        data and systems being developed.
      </Prose>
      <ArticleH2 id="opportunities">What opportunities could it create?</ArticleH2>
      <ArticleH3>For students and young people</ArticleH3>
      <Prose>
        Students can begin with digital foundations: computer literacy, problem-solving,
        mathematics, communication and basic coding. AI literacy should include knowing how to
        ask useful questions, check an answer, protect personal information and recognise when a
        tool has made a mistake. A certificate alone is not enough; a small project that solves a
        real problem is stronger evidence of skill.
      </Prose>
      <Prose>
        The government’s One Million Coders Programme is part of the national digital-skills
        agenda. Anyone interested should follow official programme announcements for
        eligibility, application dates and training arrangements rather than relying on forwarded
        messages or unofficial payment requests.
      </Prose>
      <ArticleH3>For teachers and schools</ArticleH3>
      <Prose>
        AI can help a teacher prepare examples, generate practice questions, simplify difficult
        explanations and adapt learning activities. It should not replace professional
        judgement. Teachers must check facts, align materials with the approved curriculum and
        avoid entering pupils’ names, marks, medical details or other personal information into
        public AI services.
      </Prose>
      <ArticleH3>For businesses and workers</ArticleH3>
      <Prose>
        Small businesses can test AI on limited, low-risk tasks: drafting a product description,
        preparing a customer-service response, summarising non-confidential feedback or planning
        social-media content. A staff member should review every customer-facing output.
        Businesses should not upload customer databases, passwords, bank details or confidential
        contracts to tools without an approved data-protection arrangement.
      </Prose>
      <ArticleH2 id="infrastructure">The infrastructure and investment question</ArticleH2>
      <Prose>
        At the strategy launch, government announced plans for a national AI computing centre and
        funding for implementation. These announcements signal policy direction; they should
        not be confused with proof that every planned facility or service is already operational.
        Readers should check official updates for procurement, construction, access and delivery
        milestones.
      </Prose>
      <ArticleH2 id="prepare">Five practical steps to prepare</ArticleH2>
      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted">
        <li>Build strong digital foundations before chasing advanced AI certificates.</li>
        <li>Learn to verify AI-generated claims against reliable sources.</li>
        <li>Create a small portfolio project, such as a local-language learning aid or business workflow.</li>
        <li>Protect personal and customer data, and get consent before collecting or processing it.</li>
        <li>Follow official government and institutional announcements for training and funding opportunities.</li>
      </ol>
      <ArticleH2 id="questions">Questions Ghanaians should keep asking</ArticleH2>
      <Prose>
        Who can access the training outside major cities? How will local languages be represented?
        What safeguards will protect citizens’ data? How will schools and small businesses receive
        support? And how will the country measure whether AI is improving services and creating
        useful work? These questions matter as much as the technology itself.
      </Prose>
      <Prose>
        Ghana’s AI future will depend on people who can identify real problems, build useful
        solutions and use technology responsibly. Start with one skill and one practical project.
        Then keep learning.
      </Prose>
      <Prose>
        Read the official{" "}
        <a className="text-accent underline" href="https://moc.gov.gh/2026/04/24/ghana-launches-national-ai-strategy-to-drive-digital-transformation-and-economic-growth/" target="_blank" rel="noreferrer">National AI Strategy launch announcement</a>,
        explore the Ministry’s{" "}
        <a className="text-accent underline" href="https://moc.gov.gh/downloads/" target="_blank" rel="noreferrer">official strategy and policy downloads</a>,
        and learn more about <ArticleLink href="/">Giga3 AI</ArticleLink>.
      </Prose>
      <Prose>
        <em>Editorial note: This article explains public policy and practical preparation.
        Programme details, funding arrangements and implementation milestones may change;
        verify them with the responsible institutions.</em>
      </Prose>
    </>
  );
}

const schoolsToc = [
  { id: "literacy", label: "AI literacy in Ghana" },
  { id: "teachers", label: "How teachers can use AI" },
  { id: "students", label: "How students can use AI" },
  { id: "prompt", label: "A sample BECE prompt" },
  { id: "privacy", label: "Privacy and child protection" },
  { id: "limits", label: "What AI cannot replace" },
  { id: "plan", label: "A school-level starting plan" },
] as const;

function SchoolsContent() {
  return (
    <>
      <Prose>
        Artificial intelligence can help a teacher prepare a lesson or help a learner practise a
        difficult topic. It can also produce wrong answers, invented references and work that a
        student does not understand. The safest approach for Ghanaian schools is to treat AI as an
        assistant for learning, not as the teacher, textbook or examiner.
      </Prose>
            <ArticleFigure src="/images/blog/support-teacher-planning.jpg" alt="Teacher preparing classroom lesson materials at a desk" caption="AI can assist lesson preparation, but teachers remain responsible for accuracy and curriculum fit." />
      <ArticleFigure src="/images/blog/support-students-group-study.jpg" alt="Students working together with notebooks during a study session" caption="Learners should use AI to practise and understand, not to bypass independent thinking." />
      <ArticleH2 id="literacy">Why AI literacy is becoming relevant in Ghana</ArticleH2>
      <Prose>
        Ghana’s National AI Strategy 2025–2035 identifies education and skills development among
        the areas where AI can be applied. In July 2026, the Ghana News Agency reported that a
        curriculum review committee had presented proposed KG–Primary Six revisions that included
        AI literacy, computational thinking, coding and digital citizenship. The report described
        proposals submitted for consideration, not proof that every proposed change had already
        taken effect. Schools should continue to follow current NaCCA and GES instructions.
      </Prose>
      <ArticleH2 id="teachers">How teachers can use AI without handing over professional judgement</ArticleH2>
      <ArticleH3>Prepare and adapt learning materials</ArticleH3>
      <Prose>
        A teacher can ask an AI tool to suggest examples for a lesson, create a first draft of a
        worksheet or explain a concept at different reading levels. The teacher must check the
        content, correct errors and ensure the activity matches the syllabus, learners’ age and
        local context.
      </Prose>
      <ArticleH3>Create better questions</ArticleH3>
      <Prose>
        AI can generate draft multiple-choice questions, short-answer prompts and revision
        exercises. Review every option. Watch for ambiguous wording, two correct answers,
        implausible distractors and answers that can be guessed from grammar or length. Build an
        answer key and explanation before giving the questions to learners.
      </Prose>
      <ArticleH3>Support feedback</ArticleH3>
      <Prose>
        A teacher may use AI to suggest feedback on a sample paragraph or to identify a possible
        misconception. The teacher should make the final judgement, especially when marks affect
        a learner’s record. Do not upload identifiable scripts, class lists or confidential
        assessment records to a public AI chatbot.
      </Prose>
      <ArticleH2 id="students">How students can use AI for learning</ArticleH2>
      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted">
        <li>Try the question yourself before asking AI for help.</li>
        <li>Ask for an explanation in simple language, then request a second example.</li>
        <li>Check the explanation against your class notes, textbook or teacher.</li>
        <li>Solve a fresh question without AI to test whether you understand.</li>
        <li>Be honest about assistance when your school or teacher requires disclosure.</li>
      </ol>
      <ArticleH2 id="prompt">A sample prompt for a BECE learner</ArticleH2>
      <blockquote className="rounded-xl border-l-4 border-violet-400 bg-violet-50 p-4 text-base leading-relaxed text-foreground">
        “Explain photosynthesis for a JHS learner in Ghana. Use simple English, define the
        difficult words, give one example from everyday life, then ask me five questions one at a
        time. Do not reveal the answer until I respond.”
      </blockquote>
      <Prose>
        This kind of prompt makes the tool act more like a practice partner. The learner still has
        to think, answer and correct mistakes.
      </Prose>
      <ArticleH2 id="privacy">Privacy and child protection come first</ArticleH2>
      <Prose>
        Never enter a learner’s full name, phone number, home address, school identification
        number, health information, password or private family circumstances into an AI tool
        unless the school has an approved lawful process and appropriate safeguards. For
        classroom demonstrations, use fictional names and sample data. Teachers should also
        consider age restrictions, school policies, parental communication and the possibility
        that a service stores prompts.
      </Prose>
      <ArticleH2 id="limits">What AI cannot replace</ArticleH2>
      <Prose>
        AI cannot replace a teacher’s knowledge of a learner, classroom relationships, practical
        demonstrations, safeguarding duties or professional responsibility. It may help prepare
        a lesson, but it cannot reliably know whether a child is confused, anxious or facing a
        challenge outside school. Human attention remains essential.
      </Prose>
      <ArticleH2 id="plan">A simple school-level starting plan</ArticleH2>
      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted">
        <li>Agree on acceptable and unacceptable uses with school leadership.</li>
        <li>Train teachers to verify facts and protect learner information.</li>
        <li>Begin with low-risk tasks such as creating examples or revision prompts.</li>
        <li>Test activities with a small group and gather feedback.</li>
        <li>Review accuracy, accessibility, cost and learning outcomes before wider use.</li>
      </ol>
      <Prose>
        For more learning resources, visit <ArticleLink href="/">Giga3 AI</ArticleLink> and read
        our <ArticleLink href="/blog/gigalearn-academy-courses-guide/">GigaLearn Academy overview</ArticleLink>.
        For curriculum developments, consult{" "}
        <a className="text-accent underline" href="https://nacca.gov.gh/" target="_blank" rel="noreferrer">NaCCA</a>
        {" "}and the{" "}
        <a className="text-accent underline" href="https://moe.gov.gh/" target="_blank" rel="noreferrer">Ministry of Education</a>.
      </Prose>
      <Prose>
        <em>Sources: <a className="text-accent underline" href="https://gna.org.gh/2026/07/education-ministry-receives-revised-basic-school-curriculum/" target="_blank" rel="noreferrer">Ghana News Agency report on the proposed basic-school curriculum review (22 July 2026)</a>;
        {" "}<a className="text-accent underline" href="https://moc.gov.gh/2026/04/24/ghana-launches-national-ai-strategy-to-drive-digital-transformation-and-economic-growth/" target="_blank" rel="noreferrer">Ministry of Communication announcement of Ghana’s National AI Strategy</a>.</em>
      </Prose>
    </>
  );
}

const momoToc = [
  { id: "why", label: "Why payment safety matters" },
  { id: "habits", label: "Ten ways to protect MoMo" },
  { id: "warning", label: "Common warning signs" },
  { id: "response", label: "What to do after fraud" },
  { id: "agents", label: "Advice for agents and shops" },
  { id: "guidance", label: "Official guidance" },
] as const;

function MomoContent() {
  return (
    <>
      <Prose>
        Mobile money makes it easier to pay bills, send money and run a business. But a single
        careless action can expose an account to fraud. The Cyber Security Authority (CSA) warns
        users never to share their mobile money PIN and advises them to verify transaction
        messages before leaving an agent’s shop.
      </Prose>
            <ArticleFigure src="/images/blog/support-fact-check-moment.jpg" alt="Person carefully checking information on a smartphone before trusting it" caption="Pause and verify unexpected messages before responding or transferring money." />
      <ArticleFigure src="/images/blog/digital-literacy-social.jpg" alt="Young adults in Ghana checking information together on a smartphone" caption="Digital awareness helps people recognise suspicious messages and impersonation attempts." />
      <ArticleH2 id="why">Why digital payment safety matters</ArticleH2>
      <Prose>
        In September 2026, Ghana’s Cyber Security Authority said it had recorded 3,876
        cybersecurity incidents between January and July 2026, with online fraud accounting for
        about 47 per cent. The same CSA announcement, citing the Bank of Ghana’s 2025 Fraud
        Report, said fraud cases across banks, specialised deposit-taking institutions and
        payment service providers rose from 16,733 in 2024 to 24,778 in 2025. These figures cover
        the categories and periods stated by the CSA; they should not be read as a count of MoMo
        victims alone.
      </Prose>
      <ArticleH2 id="habits">Ten habits that help protect your MoMo account</ArticleH2>
      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted">
        <li>Keep your PIN secret. A genuine agent or telecom worker should not need your PIN to process a transaction for you.</li>
        <li>Use a PIN that is difficult to guess. Avoid birthdays, repeated digits and simple sequences.</li>
        <li>Do not hand your unlocked phone to another person to complete a transaction. Keep the device in your possession.</li>
        <li>Read the amount and recipient carefully before confirming a transfer.</li>
        <li>Wait for the official confirmation message after depositing or sending money. Do not rely only on a screenshot shown by someone else.</li>
        <li>Treat unexpected calls and messages as suspicious, especially claims that your wallet will be blocked or rewarded unless you act immediately.</li>
        <li>Never disclose an OTP, card CVV, password or Ghana Card details to someone who contacts you unexpectedly.</li>
        <li>Verify business payment requests using a contact number you already trust, not a number supplied in a suspicious message.</li>
        <li>Secure your phone with a screen lock, update its software and avoid installing unknown apps or opening suspicious links.</li>
        <li>If you suspect fraud, contact your network or financial provider immediately through its official channel and report the incident to the CSA.</li>
      </ol>
      <ArticleH2 id="warning">Common warning signs</ArticleH2>
      <Prose>
        Be careful when someone says you have won a prize but must first send money; asks you to
        reverse a transfer to an unfamiliar number; claims to be customer care and requests your
        PIN or OTP; sends a link to “verify” your wallet; or pressures you to act before you can
        check the story. Fraudsters may also impersonate a business, public official, bank or
        mobile network.
      </Prose>
      <ArticleH2 id="response">What to do if money has been taken</ArticleH2>
      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted">
        <li>Contact your mobile network or financial service provider immediately and request assistance with the affected wallet or transaction.</li>
        <li>Keep transaction IDs, messages, phone numbers, dates and screenshots. Do not delete evidence.</li>
        <li>Change compromised credentials using the provider’s official process. Secure your email and phone account as well.</li>
        <li>Report the incident to the Cyber Security Authority. Its published reporting contacts include call or text 292, WhatsApp 0501603111 and report@csa.gov.gh.</li>
        <li>If a bank account or payment card is involved, contact the bank through its verified customer-service channel.</li>
      </ol>
      <ArticleH2 id="agents">A note for shop owners and MoMo agents</ArticleH2>
      <Prose>
        Train staff to verify payment confirmations, protect customer information and avoid
        keeping PINs or OTPs. Display clear payment instructions, reconcile transactions and use
        official merchant tools. A customer’s screenshot is not proof that funds have reached your
        account; check the merchant statement or provider confirmation.
      </Prose>
      <ArticleH2 id="guidance">Keep the official guidance close</ArticleH2>
      <Prose>
        Read the CSA’s{" "}
        <a className="text-accent underline" href="https://www.csa.gov.gh/mobile_money_fraud.php" target="_blank" rel="noreferrer">mobile money fraud prevention guidance</a>
        {" "}and its{" "}
        <a className="text-accent underline" href="https://csa.gov.gh/2026-national-cyber-security-awareness-month-launched-to-build-digital-trust.php" target="_blank" rel="noreferrer">2026 cybersecurity awareness announcement</a>.
        For suspicious activity, use the CSA’s published reporting channels rather than replying
        to the suspected scammer.
      </Prose>
      <Prose>
        Digital confidence starts with simple habits. Keep your PIN private, verify before you pay
        and pause whenever a message creates pressure or fear.
      </Prose>
    </>
  );
}

const businessToc = [
  { id: "push", label: "Ghana’s SME digitalisation push" },
  { id: "steps", label: "Seven steps to improve visibility" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "support", label: "Where to find support" },
];

function SmallBusinessContent() {
  return (
    <>
      <Prose>
        A small business in Ghana does not need an expensive website on day one to become easier
        to find and trust online. It does need accurate business information, clear product
        photos, reliable contact details, transparent prices and a habit of responding to
        customers. Digital visibility works when people can discover a business, understand its
        offer and complete a purchase with confidence.
      </Prose>
            <ArticleFigure src="/images/blog/support-small-business-phone.jpg" alt="Small business owner using a smartphone to manage customer enquiries" caption="Clear business information and prompt replies help customers feel confident." />
      <ArticleFigure src="/images/blog/photoroom-ai-tutorial.jpg" alt="Ghanaian seller photographing products with a smartphone beside a stall counter" caption="Accurate, well-lit product photos help buyers understand what they are ordering." />
      <ArticleH2 id="push">Ghana’s SME digitalisation push</ArticleH2>
      <Prose>
        On 29 June 2026, the Ghana Enterprises Agency, UNDP and GI-KACE announced the launch of an
        MSME Digital Gateway intended to connect entrepreneurs with business support, finance and
        market information. The announcement describes a public initiative for improving access
        to services. Business owners should visit the official platform and check eligibility and
        current services rather than assume every service or funding opportunity is automatically
        available to all firms.
      </Prose>
      <Prose>
        The Ghana Enterprises Agency has also described digital visibility support for selected
        SMEs, including websites or landing pages, social media, WhatsApp Business and content
        guidance. This shows that a credible online presence involves more than posting adverts.
      </Prose>
      <ArticleH2 id="steps">Seven steps to improve your online presence</ArticleH2>
      <ArticleH3>1. Make your business identity consistent</ArticleH3>
      <Prose>
        Use the same business name, logo, phone number, location and opening hours across your
        social pages, website and directories. If you serve customers by delivery, explain the
        areas covered and how delivery fees are calculated.
      </Prose>
      <ArticleH3>2. Set up WhatsApp Business carefully</ArticleH3>
      <Prose>
        Complete your business profile, add a catalogue with accurate descriptions and prices,
        and use greeting messages and quick replies to answer common questions. Keep customer
        conversations respectful. Do not add people to marketing groups without permission.
      </Prose>
      <ArticleH3>3. Photograph products honestly</ArticleH3>
      <Prose>
        Use clear, well-lit photographs of the actual item. Show important details such as size,
        colour, packaging and condition. If a picture is illustrative or shows a different model,
        label it. Misleading photos may produce a sale once, but they damage repeat business.
      </Prose>
      <ArticleH3>4. Write listings that answer customer questions</ArticleH3>
      <Prose>
        A good listing explains what the product is, who it is for, the price, what is included,
        availability, delivery arrangements, accepted payment methods and the return or exchange
        policy. Our guide to{" "}
        <ArticleLink href="/blog/photoroom-ai-tutorial/">product photography and listings</ArticleLink>
        {" "}covers ways to make product information clearer.
      </Prose>
      <ArticleH3>5. Make payment instructions safe</ArticleH3>
      <Prose>
        Use payment channels you can verify and issue confirmation or receipts. Never ask a
        customer to send a PIN or OTP. Confirm incoming payments in your official merchant or
        wallet account; a screenshot alone may be edited or may show a transaction that has not
        completed.
      </Prose>
      <ArticleH3>6. Publish useful content, not only promotions</ArticleH3>
      <Prose>
        Show how a product works, answer common questions, explain care instructions or share a
        short customer guide. Ask permission before publishing a customer’s photo or testimonial.
        A regular schedule that you can maintain is better than a burst of posts followed by
        silence.
      </Prose>
      <ArticleH3>7. Measure what brings genuine enquiries</ArticleH3>
      <Prose>
        Record where enquiries come from, which products attract questions, how many enquiries
        become completed orders and why customers do not proceed. Use this information to improve
        your photos, descriptions, prices or delivery process. Collect only the customer
        information needed to fulfil an order and protect it.
      </Prose>
      <ArticleH2 id="mistakes">Avoid these digital business mistakes</ArticleH2>
      <BulletList items={[
        "Posting prices that are no longer valid.",
        "Using copied images without permission.",
        "Claiming that a product is original, certified or guaranteed without evidence.",
        "Paying an unknown person who promises instant followers or sales.",
        "Sharing customer phone numbers or order details publicly.",
        "Ignoring complaints or deleting reasonable questions instead of responding professionally.",
      ]} />
      <ArticleH2 id="support">Where to find support</ArticleH2>
      <Prose>
        Visit the{" "}
        <a className="text-accent underline" href="https://gea.gov.gh/" target="_blank" rel="noreferrer">Ghana Enterprises Agency</a>
        {" "}for official SME support information and the{" "}
        <a className="text-accent underline" href="https://www.undp.org/ghana/press-releases/msme-digital-gateway-launched-connect-entrepreneurs-business-support-finance-and-markets" target="_blank" rel="noreferrer">UNDP announcement about the MSME Digital Gateway</a>.
        Check the current programme rules, eligibility and deadlines before applying.
      </Prose>
      <Prose>
        Giga3 AI publishes practical resources for creators, learners and businesses. Explore{" "}
        <ArticleLink href="/">Giga3 AI</ArticleLink> and the{" "}
        <ArticleLink href="/blog/make-money-with-ai-ghana-2026/">guide to earning with AI in Ghana</ArticleLink>
        {" "}for more digital business reading.
      </Prose>
      <Prose>
        A customer should not have to guess who you are, what you sell or how to pay safely. Make
        those details clear, then improve your online presence one step at a time.
      </Prose>
    </>
  );
}

export const GhanaAiStrategyBody = {
  Body: createBody(strategyToc, AiStrategyContent),
  plainText: "Ghana National AI Strategy 2025–2035, education, skills, local languages, infrastructure, One Million Coders, responsible AI, privacy, students, teachers, workers and businesses.",
};
export const GhanaSchoolsAiBody = {
  Body: createBody(schoolsToc, SchoolsContent),
  plainText: "AI in Ghanaian schools, teachers, students, lesson planning, BECE practice, AI literacy, NaCCA, GES, privacy, child protection, assessment and classroom learning.",
};
export const GhanaMomoSafetyBody = {
  Body: createBody(momoToc, MomoContent),
  plainText: "Mobile money fraud in Ghana, MoMo PIN, OTP, mobile wallets, scams, cybersecurity, Cyber Security Authority, reporting, payment safety and merchants.",
};
export const GhanaSmallBusinessBody = {
  Body: createBody(businessToc, SmallBusinessContent),
  plainText: "Ghanaian small businesses, SME digital visibility, WhatsApp Business, product photography, online listings, mobile payments, customer trust, GEA and MSME Digital Gateway.",
};
