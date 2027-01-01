import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  {
    "id": "section-1",
    "label": "Give the AI a small task"
  },
  {
    "id": "section-2",
    "label": "What Giga3 AI answered"
  },
  {
    "id": "section-3",
    "label": "Check the explanation against a science source"
  },
  {
    "id": "section-4",
    "label": "Put one claim to the test"
  },
  {
    "id": "section-5",
    "label": "Take the habit into your next lesson"
  }
];

function Body({ post }: BlogArticleBodyProps) {
  return (<BlogArticleLayout post={post} toc={toc}>
<Prose>A wet school shirt dries on a line in the shade. If an AI tutor tells you that water must boil before it can evaporate, which would you trust — the tutor or the shirt?</Prose>

<Prose>The first lesson in the <ArticleLink href="https://www.giga3ai.com/gigalearn/academy/courses/ai-machine-learning/">GigaLearn Academy Artificial Intelligence course</ArticleLink> asks learners to check an explanation of evaporation claim by claim. Here’s a classroom version you can try with one phone and a notebook.</Prose>

<ArticleH2 id="section-1">Give the AI a small task</ArticleH2>

<Prose>Open <ArticleLink href="https://www.giga3ai.com/">Giga3 AI</ArticleLink> and try this prompt.</Prose>

<Prose>“Explain why a wet school shirt dries in the shade. Write three short sentences for a JHS science class. Make one claim per sentence and suggest one observation I can make at home.”</Prose>

<ArticleH2 id="section-2">What Giga3 AI answered</ArticleH2>

<Prose>Here is the response from one test shared by the founder of Giga3 AI.</Prose>

<Prose>“Water evaporates from the shirt even in the shade because some water molecules gain enough energy to escape into the air.<br />Warm air and moving air can help the shirt dry faster.<br />At home, hang two equally wet cloths in the shade—one in still air and one where air moves—and observe which dries first.”</Prose>

<ArticleH2 id="section-3">Check the explanation against a science source</ArticleH2>

<Prose>Start with the word “escape”. Where does the water go? The <ArticleLink href="https://www.usgs.gov/special-topics/water-science-school/science/evaporation-and-water-cycle">US Geological Survey’s guide to evaporation</ArticleLink> explains how liquid water becomes water vapour. Molecules at the surface can leave the liquid at ordinary temperatures. The shirt can dry without boiling water or direct sunlight.</Prose>

<Prose>Now underline “can”. Moving air carries away moist air near the fabric. How quickly the shirt dries also depends on how humid the surrounding air is. The answer gives no fixed drying time. What would you need to measure before you could predict one?</Prose>

<ArticleH2 id="section-4">Put one claim to the test</ArticleH2>

<Prose>The second sentence mentions warmth and airflow. The experiment tests airflow. To make the comparison fair, use two pieces of the same fabric, cut to the same size. Add the same amount of water to each. Hang both in the shade at a similar temperature, with a fan blowing gently across just one cloth.</Prose>

<Prose>Predict which cloth will dry first. Check both every ten minutes and record whether each feels wet, damp or dry. If both seem dry at the same check, record a tie and try shorter intervals next time.</Prose>

<Prose>What if your prediction was wrong? Check whether both cloths started equally wet and whether the breeze reached both. Repeat the comparison before drawing a conclusion. To investigate warmth, you would need a separate test that keeps airflow similar.</Prose>

<ArticleH2 id="section-5">Take the habit into your next lesson</ArticleH2>

<Prose>Draw three columns in your notebook and label them Claim, Evidence and Correction. Beside each claim, note what you checked in a source and what you actually observed. Leave untested ideas marked “still to check”.</Prose>

<Prose>This was one answer to one question. When you return to <ArticleLink href="https://www.giga3ai.com/gigalearn/academy/">GigaLearn Academy</ArticleLink>, try the same method on a different topic. Ask a classmate, “Which part of the answer could you defend with evidence?”</Prose>
  </BlogArticleLayout>);
}
const plainText = "A wet school shirt dries on a line in the shade. If an AI tutor tells you that water must boil before it can evaporate, which would you trust — the tutor or the shirt?\n\nThe first lesson in the GigaLearn Academy Artificial Intelligence course asks learners to check an explanation of evaporation claim by claim. Here’s a classroom version you can try with one phone and a notebook.\n\nGive the AI a small task\n\nOpen Giga3 AI and try this prompt.\n\n“Explain why a wet school shirt dries in the shade. Write three short sentences for a JHS science class. Make one claim per sentence and suggest one observation I can make at home.”\n\nWhat Giga3 AI answered\n\nHere is the response from one test shared by the founder of Giga3 AI.\n\n“Water evaporates from the shirt even in the shade because some water molecules gain enough energy to escape into the air. Warm air and moving air can help the shirt dry faster. At home, hang two equally wet cloths in the shade—one in still air and one where air moves—and observe which dries first.”\n\nCheck the explanation against a science source\n\nStart with the word “escape”. Where does the water go? The US Geological Survey’s guide to evaporation explains how liquid water becomes water vapour. Molecules at the surface can leave the liquid at ordinary temperatures. The shirt can dry without boiling water or direct sunlight.\n\nNow underline “can”. Moving air carries away moist air near the fabric. How quickly the shirt dries also depends on how humid the surrounding air is. The answer gives no fixed drying time. What would you need to measure before you could predict one?\n\nPut one claim to the test\n\nThe second sentence mentions warmth and airflow. The experiment tests airflow. To make the comparison fair, use two pieces of the same fabric, cut to the same size. Add the same amount of water to each. Hang both in the shade at a similar temperature, with a fan blowing gently across just one cloth.\n\nPredict which cloth will dry first. Check both every ten minutes and record whether each feels wet, damp or dry. If both seem dry at the same check, record a tie and try shorter intervals next time.\n\nWhat if your prediction was wrong? Check whether both cloths started equally wet and whether the breeze reached both. Repeat the comparison before drawing a conclusion. To investigate warmth, you would need a separate test that keeps airflow similar.\n\nTake the habit into your next lesson\n\nDraw three columns in your notebook and label them Claim, Evidence and Correction. Beside each claim, note what you checked in a source and what you actually observed. Leave untested ideas marked “still to check”.\n\nThis was one answer to one question. When you return to GigaLearn Academy, try the same method on a different topic. Ask a classmate, “Which part of the answer could you defend with evidence?”";
export const ShirtLesson = { Body, plainText };
