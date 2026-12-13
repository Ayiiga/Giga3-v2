import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  { id: "experience-ai", label: "Experience AI launches in Ghana" },
  { id: "industrial-skills-week", label: "Industrial Skills Week connects training and work" },
  { id: "training-data-activity", label: "Try a short exercise on training data" },
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>Two events in Accra this week approached digital skills from different starting points. Experience AI launched in Ghana with resources for teachers and learners. Industrial Skills Week Africa brought training providers and employers into the same conversation about the skills people need at work.</Prose>
      <ArticleH2 id="experience-ai">Experience AI launches in Ghana</ArticleH2>
      <Prose>STEMAIDE Africa’s launch notice scheduled the event for 9 December at the Ghana–India Kofi Annan Centre of Excellence in ICT. Ghana News Agency reported the launch on 10 December. The Raspberry Pi Foundation and Google DeepMind developed the programme, and STEMAIDE Africa is bringing it to Ghana. The organiser describes lesson plans, classroom activities and assessments that introduce AI and machine learning. <ArticleLink href="https://luma.com/n0lzpvge">Launch notice</ArticleLink> · <ArticleLink href="https://gna.org.gh/2026/12/experience-ai-to-equip-ghanaian-teachers-learners-with-digital-skills/">Ghana News Agency coverage</ArticleLink>.</Prose>
      <ArticleFigure
        src="/images/blog/support-coding-mentorship.jpg"
        alt="Learners working with a mentor on a computer"
        caption="Practical activities can help learners connect AI concepts to familiar tasks."
      />
      <ArticleH2 id="industrial-skills-week">Industrial Skills Week connects training and work</ArticleH2>
      <Prose>The 10 December Industrial Skills Week Africa programme in Accra brought together vocational training institutions, government representatives and industry. The event was part of the 9–11 December African Festival of Arts, Culture and Creatives. AUDA-NEPAD’s programme included a showcase of the Africa Critical Skills Bank. 3News separately reported that participants discussed aligning training with changing labour-market needs. <ArticleLink href="https://events.auda-nepad.org/afestacc26/iswa-2026">AUDA-NEPAD programme</ArticleLink> · <ArticleLink href="https://3news.com/news/education-ministry-ctvet-auda-nepad-advance-africas">3News coverage</ArticleLink>.</Prose>
      <ArticleFigure
        src="/images/blog/support-team-project-build.jpg"
        alt="A team collaborating on a practical project"
        caption="Workplace skills grow through tasks learners can practise and explain."
      />
      <ArticleH2 id="training-data-activity">Try a short exercise on training data</ArticleH2>
      <Prose>Give one group pictures of only ripe bananas and another group pictures of bananas at several stages of ripeness. Ask each group to write a rule for recognising a banana, then test both rules using a green banana and an unrelated fruit. Ask which examples the groups lacked and how those gaps changed their decisions. This paper exercise gives learners a way to discuss why the examples used in training matter, even without a device.</Prose>
      <Prose>For an independent study activity, GigaLearn Academy lists public course outlines in AI and other digital skills. Pick one skill and produce a short piece of work you can explain to someone else. <ArticleLink href="/gigalearn/academy/">Browse GigaLearn Academy</ArticleLink>.</Prose>
      <Prose><em>Giga3 AI News &amp; More is affiliated with <ArticleLink href="/">Giga3 AI</ArticleLink>. The classroom exercise is an editorial example. Featured image credit: original AI-generated illustration of a fictional training room.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = `Two events in Accra this week approached digital skills from different starting points. Experience AI launched in Ghana with resources for teachers and learners. Industrial Skills Week Africa brought training providers and employers into the same conversation about the skills people need at work.

Experience AI launches in Ghana

STEMAIDE Africa’s launch notice scheduled the event for 9 December at the Ghana–India Kofi Annan Centre of Excellence in ICT. Ghana News Agency reported the launch on 10 December. The Raspberry Pi Foundation and Google DeepMind developed the programme, and STEMAIDE Africa is bringing it to Ghana. The organiser describes lesson plans, classroom activities and assessments that introduce AI and machine learning. Launch notice · Ghana News Agency coverage.

Industrial Skills Week connects training and work

The 10 December Industrial Skills Week Africa programme in Accra brought together vocational training institutions, government representatives and industry. The event was part of the 9–11 December African Festival of Arts, Culture and Creatives. AUDA-NEPAD’s programme included a showcase of the Africa Critical Skills Bank. 3News separately reported that participants discussed aligning training with changing labour-market needs. AUDA-NEPAD programme · 3News coverage.

Try a short exercise on training data

Give one group pictures of only ripe bananas and another group pictures of bananas at several stages of ripeness. Ask each group to write a rule for recognising a banana, then test both rules using a green banana and an unrelated fruit. Ask which examples the groups lacked and how those gaps changed their decisions. This paper exercise gives learners a way to discuss why the examples used in training matter, even without a device.

For an independent study activity, GigaLearn Academy lists public course outlines in AI and other digital skills. Pick one skill and produce a short piece of work you can explain to someone else. Browse GigaLearn Academy.

Giga3 AI News & More is affiliated with Giga3 AI. The classroom exercise is an editorial example. Featured image credit: original AI-generated illustration of a fictional training room.`;

export const AccraInnovationWeekly = { Body, plainText };
