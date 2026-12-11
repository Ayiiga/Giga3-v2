import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleFigure, ArticleH2, ArticleH3, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  {
    "id": "section-1",
    "label": "Minutes 0–7. Choose one skill and collect a first answer"
  },
  {
    "id": "section-2",
    "label": "Minutes 7–13. Mark the missing step"
  },
  {
    "id": "section-3",
    "label": "Minutes 13–20. Check the same skill with a fresh question"
  }
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>A mock score tells you how a learner performed on one paper. The written answers tell you what to teach next. A pupil who writes “condensation” may know the term and still leave out where the water came from. A pupil who quotes a whole paragraph may understand the story and still miss a question asking for one reason.</Prose>
      
      <Prose>WAEC Ghana’s official index lists the 2024 and 2025 BECE Chief Examiner’s Reports. Ghana Education News covered their availability on 4 December 2026. Use the relevant subject section to choose a skill for revision, then write a fresh question that tests it. <ArticleLink href="https://waecgh.org/chief-examiners-report/">WAEC’s official report index</ArticleLink> · <ArticleLink href="https://ghanaeducation.org/waec-releases-2024-2025-bece-chief-examiners-reports-pdf/">Ghana Education News coverage</ArticleLink>.</Prose>
      
      <ArticleFigure src="/images/blog/support-students-group-study.jpg" alt="Students studying together with notebooks" caption="Ask learners to write their first answer before discussing it." />
      <ArticleH2 id="section-1">Minutes 0–7. Choose one skill and collect a first answer</ArticleH2>
      
      <Prose>Spend two minutes finding one observation in the report that matches something you have seen in your class. Write the skill in a form you can recognise on the page, such as “gives the reason asked for in one sentence” or “explains an observation using the correct scientific term”. Give learners five minutes to write an answer independently so you can see what they already do.</Prose>
      
      <ArticleFigure src="/images/blog/bece-wassce-ai.jpg" alt="Ghanaian students revising exam topics together" caption="Use a fresh question to check independent understanding." />
      <ArticleH2 id="section-2">Minutes 7–13. Mark the missing step</ArticleH2>
      
      <Prose><strong>English Language.</strong> Give learners this short passage: “The debate club moved its meeting to the library because workers were repairing the classroom roof. The meeting began at two o’clock.” Ask why the club moved its meeting. The answer should identify the roof repairs. If a learner gives the time instead, ask them to underline the words in the question that tell them which detail to find.</Prose>
      
      <Prose><strong>Science.</strong> Put a sealed bottle of cold water on a desk and ask learners where the drops on the outside come from. Look for two ideas: the water vapour came from the surrounding air, and cooling changed it to liquid water by condensation. If the learner names condensation alone, ask them to add its cause and where the water came from.</Prose>
      
      <ArticleH2 id="section-3">Minutes 13–20. Check the same skill with a fresh question</ArticleH2>
      
      <Prose>Change the situation and give learners a few minutes to try again without seeing the first answer. For English, ask why a football match was moved after a passage gives both a reason and a new start time. For Science, ask why droplets form on a cool mirror after a warm shower. Mark the same idea you looked for in the first answer and record how many learners can explain it independently. Use that tally to choose the next lesson’s warm-up.</Prose>
      
      <Prose>Students revising at home can use the same routine with a notebook. Write the answer before opening the model response, circle what you missed, and try a new example the next day. The public GigaLearn Exam Practice page includes original written-answer BECE drills and suggested marking points. <ArticleLink href="/gigalearn/exam/">GigaLearn Exam Practice</ArticleLink>.</Prose>
      
      <Prose><em>Giga3 AI News &amp; More is affiliated with <ArticleLink href="/">Giga3 AI</ArticleLink>. The classroom examples are practice activities. WAEC publishes the examiner reports separately.</em></Prose>
      <Prose><em>Originally published by Giga3 AI News &amp; More on 2026-12-08. <ArticleLink href="https://ayiiga3.wordpress.com/2026/12/08/waec-bece-examiner-reports-20-minute-revision-lesson/">Read the original article</ArticleLink>. Images are existing editorial illustrations from the Giga3 AI blog library.</em></Prose>
    </BlogArticleLayout>
  );
}

const plainText = "A mock score tells you how a learner performed on one paper. The written answers tell you what to teach next. A pupil who writes “condensation” may know the term and still leave out where the water came from. A pupil who quotes a whole paragraph may understand the story and still miss a question asking for one reason.\n\nWAEC Ghana’s official index lists the 2024 and 2025 BECE Chief Examiner’s Reports. Ghana Education News covered their availability on 4 December 2026. Use the relevant subject section to choose a skill for revision, then write a fresh question that tests it. WAEC’s official report index · Ghana Education News coverage.\n\nMinutes 0–7. Choose one skill and collect a first answer\n\nSpend two minutes finding one observation in the report that matches something you have seen in your class. Write the skill in a form you can recognise on the page, such as “gives the reason asked for in one sentence” or “explains an observation using the correct scientific term”. Give learners five minutes to write an answer independently so you can see what they already do.\n\nMinutes 7–13. Mark the missing step\n\nEnglish Language. Give learners this short passage: “The debate club moved its meeting to the library because workers were repairing the classroom roof. The meeting began at two o’clock.” Ask why the club moved its meeting. The answer should identify the roof repairs. If a learner gives the time instead, ask them to underline the words in the question that tell them which detail to find.\n\nScience. Put a sealed bottle of cold water on a desk and ask learners where the drops on the outside come from. Look for two ideas: the water vapour came from the surrounding air, and cooling changed it to liquid water by condensation. If the learner names condensation alone, ask them to add its cause and where the water came from.\n\nMinutes 13–20. Check the same skill with a fresh question\n\nChange the situation and give learners a few minutes to try again without seeing the first answer. For English, ask why a football match was moved after a passage gives both a reason and a new start time. For Science, ask why droplets form on a cool mirror after a warm shower. Mark the same idea you looked for in the first answer and record how many learners can explain it independently. Use that tally to choose the next lesson’s warm-up.\n\nStudents revising at home can use the same routine with a notebook. Write the answer before opening the model response, circle what you missed, and try a new example the next day. The public GigaLearn Exam Practice page includes original written-answer BECE drills and suggested marking points. GigaLearn Exam Practice.\n\nGiga3 AI News & More is affiliated with Giga3 AI. The classroom examples are practice activities. WAEC publishes the examiner reports separately.";
export const WaecRevisionLesson = { Body, plainText };
