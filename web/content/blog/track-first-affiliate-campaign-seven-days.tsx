import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  {"id":"day-one","label":"Day 1. Pick one audience, one link and one useful post"},
  {"id":"days-two-to-six","label":"Days 2–6. Record what actually happened"},
  {"id":"day-seven","label":"Day 7. Choose one change for the next test"},
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>Your first affiliate post gets 30 clicks. Did the recommendation work? The answer depends on what people did after opening the link and which actions the programme actually credits. A seven-day log can show where readers stop and what to improve in your next post.</Prose>
      <ArticleH2 id="day-one">Day 1. Pick one audience, one link and one useful post</ArticleH2>
      <Prose>Choose an offer you have checked yourself and show one thing your audience can do with it. For example, if you post study tips for BECE learners, show how to answer a written question before revealing the model response. You can practise the demonstration with GigaLearn’s public written-answer drills. <ArticleLink href="/gigalearn/exam/">Explore GigaLearn Exam Practice</ArticleLink>.</Prose>
      <Prose>Use the tracking link supplied by the affiliate programme you are testing. Put a disclosure beside it, such as “I may earn a commission if you use this link.” Read the programme’s terms and record what counts as a qualifying action, how long it can take to validate, and whether refunds or cancellations can reverse a commission.</Prose>
      <ArticleFigure
        src="/images/blog/support-creator-editing.jpg"
        alt="A Ghanaian creator editing video on a laptop at a home desk"
        caption="Create one useful post for the audience you want to reach."
      />
      <ArticleH2 id="days-two-to-six">Days 2–6. Record what actually happened</ArticleH2>
      <Prose>Keep one line per day with the post, clicks, qualifying actions, pending commissions and confirmed payouts. Use the programme’s own dashboard for each figure it provides. If a metric is missing, enter “unavailable.” Use zero only when the dashboard shows zero. Skip collecting names, phone numbers or payment details for this log.</Prose>
      <Prose>Here is a fictional example. A post gets 30 tracked clicks, two qualifying actions appear as pending, and the dashboard shows zero paid out. Your report should preserve all three figures. Recheck the pending actions after the programme’s stated review period.</Prose>
      <ArticleFigure
        src="/images/blog/support-skills-roadmap-notebook.jpg"
        alt="An open notebook for writing down calculations and plans"
        caption="Keep one daily record of the results you can verify."
      />
      <ArticleH2 id="day-seven">Day 7. Choose one change for the next test</ArticleH2>
      <Prose>If your post drew few clicks, try a clearer opening that shows the problem you solve. If people clicked but few took the qualifying action, check whether the landing page delivers what you described. If actions are still pending, let the review window finish before judging the result. Change one thing at a time so you can see what made the difference.</Prose>
      <Prose><em>Giga3 AI News &amp; More is affiliated with <ArticleLink href="/">Giga3 AI</ArticleLink>. This tutorial uses illustrative figures. The GigaLearn link is a public learning resource. Featured image credit: original AI-generated illustration.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = `Your first affiliate post gets 30 clicks. Did the recommendation work? The answer depends on what people did after opening the link and which actions the programme actually credits. A seven-day log can show where readers stop and what to improve in your next post.

Day 1. Pick one audience, one link and one useful post

Choose an offer you have checked yourself and show one thing your audience can do with it. For example, if you post study tips for BECE learners, show how to answer a written question before revealing the model response. You can practise the demonstration with GigaLearn’s public written-answer drills. Explore GigaLearn Exam Practice.

Use the tracking link supplied by the affiliate programme you are testing. Put a disclosure beside it, such as “I may earn a commission if you use this link.” Read the programme’s terms and record what counts as a qualifying action, how long it can take to validate, and whether refunds or cancellations can reverse a commission.

Days 2–6. Record what actually happened

Keep one line per day with the post, clicks, qualifying actions, pending commissions and confirmed payouts. Use the programme’s own dashboard for each figure it provides. If a metric is missing, enter “unavailable.” Use zero only when the dashboard shows zero. Skip collecting names, phone numbers or payment details for this log.

Here is a fictional example. A post gets 30 tracked clicks, two qualifying actions appear as pending, and the dashboard shows zero paid out. Your report should preserve all three figures. Recheck the pending actions after the programme’s stated review period.

Day 7. Choose one change for the next test

If your post drew few clicks, try a clearer opening that shows the problem you solve. If people clicked but few took the qualifying action, check whether the landing page delivers what you described. If actions are still pending, let the review window finish before judging the result. Change one thing at a time so you can see what made the difference.

Giga3 AI News & More is affiliated with Giga3 AI. This tutorial uses illustrative figures. The GigaLearn link is a public learning resource. Featured image credit: original AI-generated illustration.`;

export const FirstAffiliateCampaignGuide = { Body, plainText };
