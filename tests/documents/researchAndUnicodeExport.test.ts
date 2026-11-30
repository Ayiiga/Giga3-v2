import { describe, expect, it } from "vitest";
import { PDFDocument, PDFName } from "pdf-lib";
import JSZip from "jszip";
import { documentFromMarkdown, markdownToEditorHtml, tipTapJsonToMarkdown } from "../../web/lib/documents/model";
import { buildUnicodePrintHtml } from "../../web/lib/documents/unicodePrint";
import { safeDocumentLink } from "../../web/lib/documents/documentLinks";
import { exportDocumentPdf } from "../../web/lib/documents/exportPdf";
import { exportDocumentDocx } from "../../web/lib/documents/exportDocx";
import { createDocumentFromTemplate } from "../../web/lib/documents/templates";
import { splitAssistantResponseDisplay } from "../../web/lib/chat/deriveResponseDisplay";

describe("research document integrity", () => {
  it("keeps escaped pipes and formatting characters in source URLs intact", () => {
    const html = markdownToEditorHtml("| Name | Value |\n| --- | --- |\n| A \\| B | 42 |\n\n[**Python module**](https://github.com/org/repo/blob/main/__init__.py)");
    expect(html).toContain("<td><p>A | B</p></td><td><p>42</p></td>");
    expect(html).toContain('href="https://github.com/org/repo/blob/main/__init__.py"');
    expect(html).toContain("<strong>Python module</strong>");
  });
  it("preserves Unicode, safe links and tables in the browser print preview", () => {
    const doc = documentFromMarkdown("# Science and Twi\n\nΓ, ɛ, ɔ, ₉ and 日本語.\n\n[Reference](https://example.org/page)\n\n| Name | Value |\n| --- | --- |\n| G | 9.8 |\n\n<script>alert(1)</script>");
    doc.paper.orientation = "landscape";
    const html = buildUnicodePrintHtml(doc);
    expect(html).toContain("Γ, ɛ, ɔ, ₉ and 日本語.");
    expect(html).toContain('href="https://example.org/page"');
    expect(html).toContain("<table>");
    expect(html).toContain("@page{size:A4 landscape");
    expect(html).not.toContain("<script>");
    expect(safeDocumentLink("javascript:alert(1)")).toBeNull();
    expect(markdownToEditorHtml("[bad](javascript:alert(1))")).not.toContain("<a ");
  });

  it("preserves a structured hyperlink in Markdown, Word and PDF", async () => {
    const doc = documentFromMarkdown("# Report");
    doc.content = { type: "doc", content: [
      { type: "paragraph", content: [{ type: "text", text: "Reference", marks: [{ type: "link", attrs: { href: "https://example.org/page" } }] }] }
    ] };
    expect(tipTapJsonToMarkdown(doc.content)).toContain("[Reference](https://example.org/page)");
    const pdf = await PDFDocument.load(await exportDocumentPdf(doc));
    expect(pdf.getPages()[0].node.get(PDFName.of("Annots"))).toBeDefined();
    const zip = await JSZip.loadAsync(await exportDocumentDocx(doc));
    expect(await zip.file("word/_rels/document.xml.rels")?.async("string")).toContain("https://example.org/page");
  });

  it("retains editable tables in Markdown and Word", async () => {
    const doc = documentFromMarkdown("# Results");
    doc.content = { type: "doc", content: [{
      type: "table", content: [{ type: "tableRow", content: [{ type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Result" }] }] }] },
      { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "42" }] }] }] }]
    }] };
    expect(tipTapJsonToMarkdown(doc.content)).toContain("| Result |\n| --- |\n| 42 |");
    const zip = await JSZip.loadAsync(await exportDocumentDocx(doc));
    expect(await zip.file("word/document.xml")?.async("string")).toContain("<w:tbl>");
  });

  it("preserves separate paragraphs and blank lines inside Word table cells", async () => {
    const doc = documentFromMarkdown("# Results");
    doc.content = { type: "doc", content: [{
      type: "table", content: [{ type: "tableRow", content: [{ type: "tableCell", content: [
        { type: "paragraph", content: [{ type: "text", text: "12" }] },
        { type: "paragraph" },
        { type: "paragraph", content: [{ type: "text", text: "34" }] },
      ] }] }]
    }] };
    const zip = await JSZip.loadAsync(await exportDocumentDocx(doc));
    const xml = (await zip.file("word/document.xml")?.async("string")) ?? "";
    const cell = xml.match(/<w:tc>[\s\S]*?<\/w:tc>/)?.[0] ?? "";
    const paragraphs = cell.match(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>|<w:p\s*\/>/g) ?? [];
    expect(paragraphs).toHaveLength(3);
    expect(paragraphs[0]).toContain(">12</w:t>");
    expect(paragraphs[2]).toContain(">34</w:t>");
  });

  it("prints structured Unicode cells without flattening paragraphs or injecting markup", () => {
    const doc = documentFromMarkdown("# Stale markdown");
    doc.content = { type: "doc", content: [{
      type: "table", content: [{ type: "tableRow", content: [{ type: "tableCell", content: [
        { type: "paragraph", content: [{ type: "text", text: "12" }] },
        { type: "paragraph" },
        { type: "paragraph", content: [{ type: "text", text: "34ɔ" }] },
        { type: "paragraph", content: [{ type: "text", text: "<script>alert(1)</script>", marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }] }] },
      ] }] }]
    }] };
    const html = buildUnicodePrintHtml(doc);
    expect(html).toContain("<td><p>12</p><p><br></p><p>34ɔ</p>");
    expect(html).not.toContain("<script>");
    expect(html).not.toContain('href="javascript:');
    expect(html).not.toContain("<h1>Stale markdown</h1>");
  });

  it("does not turn opening prose into a title; offers new template variants", () => {
    const raw = "Yes, I can help you plan the research.\n\n" + "Start with a focused question and choose relevant evidence. ".repeat(4);
    expect(splitAssistantResponseDisplay(raw)).toEqual({ title: null, content: raw });
    expect(createDocumentFromTemplate("lesson-notes", "Interactive learning guide").markdown).toContain("Hands-on activity");
    expect(createDocumentFromTemplate("research-paper", "Evidence and research brief").markdown).toContain("Evidence comparison");
  });
});
