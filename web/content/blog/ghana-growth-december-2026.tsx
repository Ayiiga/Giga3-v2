import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const sections0 = [
  [
    "Week 1: Identify your weak topics",
    "Begin with a short set of questions in each subject you are preparing for. Work without notes and record whether mistakes come from a missing concept, a misread question, or incomplete working. Choose two weak topics per subject rather than trying to revise everything in a single evening."
  ],
  [
    "Week 2: Repair one skill at a time",
    "Use your textbook or teacher's notes to review a weak topic, then answer a new question. For mathematics, find the selling price of a GH₵120 item after a 10% discount: the discount is GH₵12 and the selling price is GH₵108. Try a new example with different numbers before moving on. For science, explain an observation in your own words and check whether your explanation includes both the cause and the correct scientific term."
  ],
  [
    "Week 3: Mix topics and practise timing",
    "Combine old and new topics in short sessions. Start with 20 minutes if that is manageable, then increase the time gradually. In English, read the question carefully and underline the detail requested. For written answers, allocate time for checking spelling, units and logical steps. Keep time practice separate from learning unfamiliar material."
  ],
  [
    "Week 4: Recheck and revise the plan",
    "Try a fresh set of questions without hints. Compare your new performance with week one by topic, not only by total marks. Keep a record with the columns topic, error, corrected explanation and next retry date. Revisit difficult topics after one day, three days and a week. Ask a teacher for help if the same error persists."
  ],
  [
    "Use AI as a tutor, not an answer sheet",
    "Try this prompt: Act as my revision tutor. Ask one original question on percentages, wait for my answer, give one hint if needed and explain the solution after I attempt it. Verify the feedback with your teacher or textbook. Do not upload personal examination records or use AI during an examination. GigaLearn offers original practice questions; it does not provide leaked or guaranteed WAEC questions. Confirm the official 2027 timetable and subject requirements through WAEC and your school when available."
  ]
] as const;
function Body0({ post }: BlogArticleBodyProps) {
  const toc = sections0.map(([label], index) => ({ id: `section-${index+1}`, label }));
  return <BlogArticleLayout post={post} toc={toc}>
    <Prose>A four-week revision plan for Ghanaian BECE and WASSCE candidates with worked examples, spaced practice and an error tracker.</Prose>
    <ArticleFigure src="/images/blog/bece-wassce-ai.jpg" alt="Students revising exam topics together with notebooks" caption="Try a short diagnostic before setting your weekly priorities." />
    {sections0.map(([heading, body], index) => <section key={heading}><ArticleH2 id={`section-${index+1}`}>{heading}</ArticleH2><Prose>{body}</Prose></section>)}
    <ArticleFigure src="/images/blog/support-teacher-planning.jpg" alt="Teacher preparing revision materials at a desk" caption="Use teacher feedback to decide which topics to practise again." />
    <Prose><ArticleLink href="/gigalearn/exam/">Start GigaLearn Exam Practice</ArticleLink> · <ArticleLink href="https://waecgh.org/">WAEC Ghana</ArticleLink>.</Prose>
  </BlogArticleLayout>;
}
export const FourWeekStudyPlan = { Body: Body0, plainText: sections0.map(([heading, body]) => heading + "\n" + body).join("\n\n") };

const sections1 = [
  [
    "Day 1: Map the work before automating",
    "Choose one recurring task such as responding to enquiries about product stock. Write down the information you collect, the decision you make and the response you send. Mark steps that need a human decision, such as refunds, changes in price or unusual delivery requests. Record how much time the task currently takes."
  ],
  [
    "Days 2 and 3: Create a reliable reference sheet",
    "Use a notebook or spreadsheet to maintain current product names, quantities, prices, delivery zones and return terms. As an example, a vendor has three bags available at GH₵85 each; delivery costs GH₵20. Two bags plus delivery cost GH₵190. Treat this as a sample, not a market price. Include a date beside stock figures so outdated information is easy to spot."
  ],
  [
    "Days 4 and 5: Try an AI-assisted draft",
    "Use a prompt such as: Draft a concise customer reply based only on the product facts below. Show the calculation and ask for confirmation. If a detail is missing, say it must be checked. Do not collect payment credentials. Review the draft against your reference sheet before sending. Do not paste customers' private information into public AI tools. This workflow is manual and does not require connecting WhatsApp or giving an agent access to your account."
  ],
  [
    "Day 6: Test unusual situations",
    "Try a sold-out item, a delivery outside your service area and a disputed payment. The response should ask a human to check instead of inventing stock, promising delivery or declaring payment received. For payment verification use your own authorised payment dashboard, not a customer's screenshot. Never request a PIN, password or one-time code."
  ],
  [
    "Day 7: Review the evidence",
    "Compare your baseline with the week's results: enquiries handled, total minutes spent, incorrect drafts caught and completed orders. For instance, a reduction from 60 minutes to 45 minutes represents 15 minutes saved, or 25%. This is illustrative, not a guaranteed result. If quality declines, improve the reference sheet or keep the task manual. Only expand automation after a successful supervised trial, with permission and suitable privacy safeguards."
  ]
] as const;
function Body1({ post }: BlogArticleBodyProps) {
  const toc = sections1.map(([label], index) => ({ id: `section-${index+1}`, label }));
  return <BlogArticleLayout post={post} toc={toc}>
    <Prose>Test a supervised AI workflow for customer enquiries, stock questions and quotes, with a simple seven-day performance tracker.</Prose>
    <ArticleFigure src="/images/blog/ghana-delivery-quote.jpg" alt="Shopkeeper preparing a delivery quote beside packed parcels" caption="Check product prices and delivery fees before drafting a reply." />
    {sections1.map(([heading, body], index) => <section key={heading}><ArticleH2 id={`section-${index+1}`}>{heading}</ArticleH2><Prose>{body}</Prose></section>)}
    <ArticleFigure src="/images/blog/support-small-business-phone.jpg" alt="Business owner reviewing customer enquiries on a smartphone" caption="Review each AI-assisted draft before sending it to a customer." />
    <Prose><ArticleLink href="/business/">Explore Giga3 AI Business Tools</ArticleLink>.</Prose>
  </BlogArticleLayout>;
}
export const SmallBusinessWorkflowTest = { Body: Body1, plainText: sections1.map(([heading, body]) => heading + "\n" + body).join("\n\n") };
