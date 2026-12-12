import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  {"id":"course-outline","label":"What the Academy course covers"},
  {"id":"improve-your-prompt","label":"Start with a prompt you can improve"},
  {"id":"check-the-output","label":"Check the output before sharing"},
  {"id":"save-your-work","label":"Keep a copy of your work"},
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>A good way to start learning AI is to give it one job you can check. Make a short study handout on a topic you already know. Once you’ve reviewed the draft, you should be able to explain what you asked for, which parts you checked and what you changed.</Prose>
      <ArticleH2 id="course-outline">What the Academy course covers</ArticleH2>
      <Prose>GigaLearn Academy’s public Artificial Intelligence course outline lists ten lessons. It covers writing prompts with clear constraints, checking answers and finishing a project with a record of your edits. The workspace lessons are free to study. External tools or services can have separate costs. <ArticleLink href="/gigalearn/academy/courses/ai-machine-learning/">Open the Artificial Intelligence course outline</ArticleLink>.</Prose>
      <ArticleFigure
        src="/images/blog/support-teacher-planning.jpg"
        alt="A teacher preparing lesson notes at a desk"
        caption="Start with a topic you already know well enough to check."
      />
      <ArticleH2 id="improve-your-prompt">Start with a prompt you can improve</ArticleH2>
      <Prose>Try: “Write a revision handout on evaporation.” Save the first draft. Then add the intended audience, the length and the output you need: “Write a 120-word handout for JHS learners. Explain evaporation using wet clothes drying on a line. End with two short questions and a separate answer key. Flag any detail that needs checking.” Compare what the second instruction made clearer.</Prose>
      <ArticleFigure
        src="/images/blog/support-fact-check-moment.jpg"
        alt="A reader checking information on a smartphone"
        caption="Compare each claim with a reliable source before sharing your handout."
      />
      <ArticleH2 id="check-the-output">Check the output before sharing</ArticleH2>
      <Prose>Compare each explanation and answer against a school textbook or another reliable source. For the evaporation example, check whether the draft correctly describes liquid water becoming water vapour and avoids implying that water has to boil. Revise any wording a learner might misread. Save the two prompts, your source and one sentence explaining the most important correction.</Prose>
      <ArticleH2 id="save-your-work">Keep a copy of your work</ArticleH2>
      <Prose>Export or copy your final handout and verification notes somewhere you control. The Academy says its workspace progress and completion certificates are stored in your browser. A completion certificate records workspace completion. Formal accreditation and instructor review are outside its scope. <ArticleLink href="/gigalearn/academy/">Browse GigaLearn Academy</ArticleLink>.</Prose>
      <Prose><em>Giga3 AI News &amp; More is affiliated with <ArticleLink href="/">Giga3 AI</ArticleLink>. The handout exercise is an editorial example. Featured image credit: Giga3 AI editorial illustration.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = `A good way to start learning AI is to give it one job you can check. Make a short study handout on a topic you already know. Once you’ve reviewed the draft, you should be able to explain what you asked for, which parts you checked and what you changed.

What the Academy course covers

GigaLearn Academy’s public Artificial Intelligence course outline lists ten lessons. It covers writing prompts with clear constraints, checking answers and finishing a project with a record of your edits. The workspace lessons are free to study. External tools or services can have separate costs. Open the Artificial Intelligence course outline.

Start with a prompt you can improve

Try: “Write a revision handout on evaporation.” Save the first draft. Then add the intended audience, the length and the output you need: “Write a 120-word handout for JHS learners. Explain evaporation using wet clothes drying on a line. End with two short questions and a separate answer key. Flag any detail that needs checking.” Compare what the second instruction made clearer.

Check the output before sharing

Compare each explanation and answer against a school textbook or another reliable source. For the evaporation example, check whether the draft correctly describes liquid water becoming water vapour and avoids implying that water has to boil. Revise any wording a learner might misread. Save the two prompts, your source and one sentence explaining the most important correction.

Keep a copy of your work

Export or copy your final handout and verification notes somewhere you control. The Academy says its workspace progress and completion certificates are stored in your browser. A completion certificate records workspace completion. Formal accreditation and instructor review are outside its scope. Browse GigaLearn Academy.

Giga3 AI News & More is affiliated with Giga3 AI. The handout exercise is an editorial example. Featured image credit: Giga3 AI editorial illustration.`;

export const AcademyAiPracticalProject = { Body, plainText };
