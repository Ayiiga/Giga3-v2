import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleH3, ArticleLink, BulletList, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  { id: "quote-details", label: "Ask for the details that change the price" },
  { id: "total-and-window", label: "Show the full total and the expected delivery window" },
  { id: "record-the-quote", label: "Keep a simple record of each quote" },
  { id: "marketplace-enquiries", label: "How Marketplace enquiries work" },
] as const;

const quoteFields = [
  "Item and quantity: [item × quantity]",
  "Item subtotal: GH₵[amount]",
  "Packaging, if charged separately: GH₵[amount or 0]",
  "Delivery fee: GH₵[amount or 0 for free pickup]",
  "Total: GH₵[amount]",
  "Delivery or pickup: [area or collection point]",
  "Estimated handover: [date and time window]",
  "Quote valid until: [date and time]",
  "Return or damage reporting: [terms and contact method]",
  "Please confirm: [item, total and handover option]",
];

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>A buyer in Kumasi sees a basket listed for GH₵120. Before deciding, they still need to know the delivery fee, when the parcel could arrive and what to do if it arrives damaged. Put those answers in one quote so the buyer can make a decision without chasing several messages.</Prose>
      <ArticleH2 id="quote-details">Ask for the details that change the price</ArticleH2>
      <Prose>Confirm the item, quantity and delivery area. Ask whether the buyer prefers pickup or delivery, and check stock before quoting. A neighbourhood or pickup point is usually enough for the first estimate. Request precise address details privately only when you need them to arrange a handover.</Prose>
      <ArticleFigure
        src="/images/blog/support-small-business-phone.jpg"
        alt="Small business owner managing customer enquiries on a smartphone"
        caption="Confirm the item, stock and delivery area before sending a quote."
      />
      <ArticleH2 id="total-and-window">Show the full total and the expected delivery window</ArticleH2>
      <Prose>List the item price, delivery fee and total in Ghana cedis. Show any separate packaging charge before the buyer agrees. Give a realistic estimated window and say how long the quote is valid. If delivery costs change after you issue it, send a revised total and get the buyer’s agreement before arranging delivery.</Prose>
      <Prose><strong>Example quote with illustrative prices.</strong> One woven basket costs GH₵120. Estimated delivery to the agreed pickup point costs GH₵25. Total GH₵145. Estimated arrival is Friday afternoon if you confirm by Thursday at 4 p.m. Please confirm the pickup point and contact us if the item arrives damaged.</Prose>
      <ArticleH3>Copy this delivery quote template</ArticleH3>
      <BulletList items={quoteFields} />
      <ArticleFigure
        src="/images/blog/support-fact-check-moment.jpg"
        alt="Person checking details on a smartphone before responding"
        caption="Send the full total and ask the buyer to confirm it before arranging delivery."
      />
      <ArticleH2 id="record-the-quote">Keep a simple record of each quote</ArticleH2>
      <Prose>A notebook or spreadsheet is enough to start. Record the item, quoted total, buyer’s confirmation and expected handover date. Add a short status such as “awaiting confirmation” or “handed over”. Explain your return or damage-reporting terms in the quote, since the buyer may need them before accepting.</Prose>
      <ArticleH2 id="marketplace-enquiries">How Marketplace enquiries work</ArticleH2>
      <Prose>The Giga3 AI Marketplace says buyers can enquire about physical items, arrange collection or request a seller-provided shipping quote in the app. Paystack checkout is currently for eligible digital downloads. The Marketplace guidance tells buyers to avoid off-platform payments. Use the in-app enquiry to clarify availability, delivery and seller terms. <ArticleLink href="/marketplace/">Giga3 AI Marketplace guidance</ArticleLink>.</Prose>
      <Prose><em>Giga3 AI News &amp; More is affiliated with <ArticleLink href="/">Giga3 AI</ArticleLink>. The example prices are illustrative. Featured image credit: original AI-generated illustration.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = `A buyer in Kumasi sees a basket listed for GH₵120. Before deciding, they still need to know the delivery fee, when the parcel could arrive and what to do if it arrives damaged. Put those answers in one quote so the buyer can make a decision without chasing several messages.

Ask for the details that change the price

Confirm the item, quantity and delivery area. Ask whether the buyer prefers pickup or delivery, and check stock before quoting. A neighbourhood or pickup point is usually enough for the first estimate. Request precise address details privately only when you need them to arrange a handover.

Show the full total and the expected delivery window

List the item price, delivery fee and total in Ghana cedis. Show any separate packaging charge before the buyer agrees. Give a realistic estimated window and say how long the quote is valid. If delivery costs change after you issue it, send a revised total and get the buyer’s agreement before arranging delivery.

Example quote with illustrative prices. One woven basket costs GH₵120. Estimated delivery to the agreed pickup point costs GH₵25. Total GH₵145. Estimated arrival is Friday afternoon if you confirm by Thursday at 4 p.m. Please confirm the pickup point and contact us if the item arrives damaged.

Copy this delivery quote template
${quoteFields.join("\n")}

Keep a simple record of each quote

A notebook or spreadsheet is enough to start. Record the item, quoted total, buyer’s confirmation and expected handover date. Add a short status such as “awaiting confirmation” or “handed over”. Explain your return or damage-reporting terms in the quote, since the buyer may need them before accepting.

How Marketplace enquiries work

The Giga3 AI Marketplace says buyers can enquire about physical items, arrange collection or request a seller-provided shipping quote in the app. Paystack checkout is currently for eligible digital downloads. The Marketplace guidance tells buyers to avoid off-platform payments. Use the in-app enquiry to clarify availability, delivery and seller terms. Giga3 AI Marketplace guidance.

Giga3 AI News & More is affiliated with Giga3 AI. The example prices are illustrative. Featured image credit: original AI-generated illustration.`;

export const GhanaDeliveryQuoteGuide = { Body, plainText };
