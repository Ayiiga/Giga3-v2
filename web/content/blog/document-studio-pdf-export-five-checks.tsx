import { BlogArticleLayout } from "@/components/blog/BlogHeader";
import { ArticleH2, ArticleLink, Prose } from "@/components/seo/SeoArticleParts";
import type { BlogArticleBodyProps } from "@/lib/blog/posts";

const toc = [
  { id: "format", label: "1. Choose the format the recipient needs" },
  { id: "page-breaks", label: "2. Check the page break that could cause confusion" },
  { id: "phone", label: "3. Open the exported file on a phone" },
  { id: "links", label: "4. Test the links and read the last page" },
  { id: "filename", label: "5. Give the file a name people can recognise" },
  { id: "next-handout", label: "Try it on your next handout" },
] as const;

function Body({ post }: BlogArticleBodyProps) {
  return (
    <BlogArticleLayout post={post} toc={toc}>
      <Prose>A revision handout can look fine in the editor and still arrive with a clipped table or a question split across two pages. A short check of the exported file can save your class, team or client from having to ask for a replacement.</Prose>
      <Prose>The public <ArticleLink href="/documents/">Document Studio page</ArticleLink> lists PDF and Word export, and the <ArticleLink href="/features/">Giga3 AI feature guide</ArticleLink> lists A4 and A5 page setup. Here is a five-minute routine you can use with either a lesson handout or a short report.</Prose>
      <ArticleH2 id="format">1. Choose the format the recipient needs</ArticleH2>
      <Prose>Send a PDF when readers need a copy to read or print. Send a Word file when a colleague needs to revise the text or leave comments. If you send both, use the same version number and make clear which file people should edit.</Prose>
      <ArticleH2 id="page-breaks">2. Check the page break that could cause confusion</ArticleH2>
      <Prose>For a JHS science handout, try A4 if the school plans to print it on A4 paper. Open the export and find the first diagram or table. Make sure any labels are readable and that the question it belongs to is close by. If the table is too wide, shorten the column headings or split the table, then export again.</Prose>
      <ArticleH2 id="phone">3. Open the exported file on a phone</ArticleH2>
      <Prose>Open the file itself in your usual phone viewer. Scan the first page at normal zoom, then find one dense section. Check whether the title, instructions and figures are legible. For a report, look closely at dates and totals. For a worksheet, check that learners can match each question to its answer choices.</Prose>
      <ArticleH2 id="links">4. Test the links and read the last page</ArticleH2>
      <Prose>Tap any links a reader is expected to use. Check that the last page contains everything you meant to share and remove anything meant only for you, such as a marking guide, draft note or unnecessary student details. If printing matters, use print preview to check the margins and page count.</Prose>
      <ArticleH2 id="filename">5. Give the file a name people can recognise</ArticleH2>
      <Prose>A name such as JHS2-Electric-Circuits-Revision-v1.pdf tells readers what they are opening and helps you identify the right copy later. If you make a correction, update the version in the filename. Reopen the final attachment from the message or folder you intend to share.</Prose>
      <ArticleH2 id="next-handout">Try it on your next handout</ArticleH2>
      <Prose>Export one page and check the layout, phone readability, links and filename before you share it. If the file needs a correction, make it in the editable copy and repeat the check on the new export. You can start from <ArticleLink href="/">Giga3 AI</ArticleLink> and open <ArticleLink href="/documents/">Document Studio</ArticleLink>.</Prose>
    </BlogArticleLayout>
  );
}

const plainText = `A revision handout can look fine in the editor and still arrive with a clipped table or a question split across two pages. A short check of the exported file can save your class, team or client from having to ask for a replacement.

The public Document Studio page lists PDF and Word export, and the Giga3 AI feature guide lists A4 and A5 page setup. Here is a five-minute routine you can use with either a lesson handout or a short report.

1. Choose the format the recipient needs

Send a PDF when readers need a copy to read or print. Send a Word file when a colleague needs to revise the text or leave comments. If you send both, use the same version number and make clear which file people should edit.

2. Check the page break that could cause confusion

For a JHS science handout, try A4 if the school plans to print it on A4 paper. Open the export and find the first diagram or table. Make sure any labels are readable and that the question it belongs to is close by. If the table is too wide, shorten the column headings or split the table, then export again.

3. Open the exported file on a phone

Open the file itself in your usual phone viewer. Scan the first page at normal zoom, then find one dense section. Check whether the title, instructions and figures are legible. For a report, look closely at dates and totals. For a worksheet, check that learners can match each question to its answer choices.

4. Test the links and read the last page

Tap any links a reader is expected to use. Check that the last page contains everything you meant to share and remove anything meant only for you, such as a marking guide, draft note or unnecessary student details. If printing matters, use print preview to check the margins and page count.

5. Give the file a name people can recognise

A name such as JHS2-Electric-Circuits-Revision-v1.pdf tells readers what they are opening and helps you identify the right copy later. If you make a correction, update the version in the filename. Reopen the final attachment from the message or folder you intend to share.

Try it on your next handout

Export one page and check the layout, phone readability, links and filename before you share it. If the file needs a correction, make it in the editable copy and repeat the check on the new export. You can start from Giga3 AI and open Document Studio.`;

export const DocumentStudioExportGuide = { Body, plainText };
