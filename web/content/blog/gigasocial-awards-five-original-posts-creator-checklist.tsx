import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  { id: "choose-five-posts", label: "Choose five posts with different jobs" },
  { id: "record-permissions", label: "Keep a record of what you made and what you used" },
  { id: "check-season-rules", label: "Check how nominations, referrals and voting work" },
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>A short video can show how you made a woven basket. A second post can explain what makes it last. Put those pieces together and a stranger can understand both your craft and what you bring to it. That is a useful starting point for creators preparing for the GigaSocial Awards.</Prose>
      <Prose>The official awards page describes the December 2026 Creator Edition as pending. Check the season panel for dates, categories, eligibility and any confirmed prizes before you submit anything or invite people to vote. <ArticleLink href="/gigasocial/awards/">GigaSocial Awards season rules</ArticleLink>.</Prose>
      <ArticleH2 id="choose-five-posts">Choose five posts with different jobs</ArticleH2>
      <Prose>If the season adopts version 2, its published entry requirements include a completed profile, the nominee’s consent and five original public posts that pass content review. Try choosing one post that introduces your work, one that shows your process, one that explains a decision, one that answers a common question and one that shows a finished result. A food creator might pair a finished recipe with a clip explaining how to recognise the right texture. These are portfolio ideas. Use the season panel to confirm the actual entry categories.</Prose>
      <ArticleFigure
        src="/images/blog/support-creator-editing.jpg"
        alt="Ghanaian creator editing video on a laptop at a home desk"
        caption="Include a post that shows how you make or edit your work."
      />
      <ArticleH2 id="record-permissions">Keep a record of what you made and what you used</ArticleH2>
      <Prose>Save the public link and original file for each post. Note who filmed, edited or contributed to it, and keep any permission for third-party music, photos or clips. Ask a friend to open each link on a phone and tell you, in one sentence, what you made and why it matters. If they struggle, add a clearer caption or pick a stronger example. <ArticleLink href="/gigasocial/">Explore GigaSocial</ArticleLink>.</Prose>
      <ArticleFigure
        src="/images/blog/digital-literacy-social.jpg"
        alt="Young adults in Ghana checking information together on a smartphone"
        caption="Ask someone to open your portfolio links on a phone before you submit them."
      />
      <ArticleH2 id="check-season-rules">Check how nominations, referrals and voting work</ArticleH2>
      <Prose>Under version 2, nominations are free. Qualifying referrals can make a creator eligible for assessment at specified stages. Advancement depends on the published season rules. Where version 2 voting applies, each registered person has one free vote per category per season. Additional votes cost GH₵1 each and count toward the public-voting component. Judges’ scores are assessed separately. <ArticleLink href="/gigasocial/awards/">Read the official voting and eligibility terms</ArticleLink>.</Prose>
      <Prose>Before sharing an entry, check that the official link opens, add one sentence about the work you want people to see and let supporters decide whether to participate. Keep the five-post portfolio ready to share with collaborators even while the season is pending.</Prose>
      <Prose><em>GigaSocial Awards is operated by <ArticleLink href="/">Giga3 AI</ArticleLink>, which is affiliated with Giga3 AI News &amp; More. Featured image credit: original AI-generated illustration.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = `A short video can show how you made a woven basket. A second post can explain what makes it last. Put those pieces together and a stranger can understand both your craft and what you bring to it. That is a useful starting point for creators preparing for the GigaSocial Awards.

The official awards page describes the December 2026 Creator Edition as pending. Check the season panel for dates, categories, eligibility and any confirmed prizes before you submit anything or invite people to vote. GigaSocial Awards season rules.

Choose five posts with different jobs

If the season adopts version 2, its published entry requirements include a completed profile, the nominee’s consent and five original public posts that pass content review. Try choosing one post that introduces your work, one that shows your process, one that explains a decision, one that answers a common question and one that shows a finished result. A food creator might pair a finished recipe with a clip explaining how to recognise the right texture. These are portfolio ideas. Use the season panel to confirm the actual entry categories.

Keep a record of what you made and what you used

Save the public link and original file for each post. Note who filmed, edited or contributed to it, and keep any permission for third-party music, photos or clips. Ask a friend to open each link on a phone and tell you, in one sentence, what you made and why it matters. If they struggle, add a clearer caption or pick a stronger example. Explore GigaSocial.

Check how nominations, referrals and voting work

Under version 2, nominations are free. Qualifying referrals can make a creator eligible for assessment at specified stages. Advancement depends on the published season rules. Where version 2 voting applies, each registered person has one free vote per category per season. Additional votes cost GH₵1 each and count toward the public-voting component. Judges’ scores are assessed separately. Read the official voting and eligibility terms.

Before sharing an entry, check that the official link opens, add one sentence about the work you want people to see and let supporters decide whether to participate. Keep the five-post portfolio ready to share with collaborators even while the season is pending.

GigaSocial Awards is operated by Giga3 AI, which is affiliated with Giga3 AI News & More. Featured image credit: original AI-generated illustration.`;

export const GigaSocialAwardsCreatorChecklist = { Body, plainText };
