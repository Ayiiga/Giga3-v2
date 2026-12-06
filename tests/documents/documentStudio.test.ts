import { describe, expect, it } from "vitest";
import {
  documentFromMarkdown,
  evaluateOnePageFit,
  looksLikeDocumentContent,
  markdownToEditorHtml,
  slugFilename,
  tipTapJsonToMarkdown,
  upgradeDocumentMathContent,
} from "../../web/lib/documents/model";
import { exportDocumentPdf } from "../../web/lib/documents/exportPdf";
import { exportDocumentDocx } from "../../web/lib/documents/exportDocx";
import { createDocumentFromTemplate } from "../../web/lib/documents/templates";
import {
  isDocumentCreationRequest,
  isDocumentFollowUpRequest,
} from "../../web/lib/documents/intent";
import { paperDimensionsPt } from "../../web/lib/documents/paper";

const SAMPLE_CV = `# Professional CV

## Contact
- Ama Mensah · ama@example.com · Accra

## Professional summary
Experienced basic school teacher with BECE preparation expertise.

## Experience
### Classroom Teacher — Accra Academy Basic (2020 – Present)
- Improved literacy outcomes for P4 learners
- Led after-school reading club

## Education
### Diploma in Basic Education — University of Education
`;

describe("document model", () => {
  it("detects document-like content and creation intents", () => {
    expect(looksLikeDocumentContent(SAMPLE_CV)).toBe(true);
    expect(looksLikeDocumentContent("Sure, here is a short tip.")).toBe(false);
    expect(isDocumentCreationRequest("Create a CV for a teaching job")).toBe(true);
    expect(isDocumentFollowUpRequest("make it one page and export as Word")).toBe(true);
    expect(
      isDocumentCreationRequest(
        "Prepare a professional business report and export it as PDF."
      )
    ).toBe(true);
    expect(isDocumentFollowUpRequest("Make it shorter and more professional.")).toBe(
      true
    );
  });

  it("does not treat Smart Answers as Document Studio cards", () => {
    const smart = `# Separation techniques

## ⚡ Quick Answer
Separation techniques split mixtures into pure substances.

## 📘 Simple Definition
They are school-lab methods that isolate components of a mixture.

## 🧠 More Complete Explanation
Filtration, distillation, and chromatography each exploit a different physical property.

## 🚀 Next Step
Ask for a BECE-style practice question on filtration.
`;
    expect(looksLikeDocumentContent(smart)).toBe(false);
  });

  it("builds documents with A4/A5 and one-page fit warnings", () => {
    const doc = documentFromMarkdown(SAMPLE_CV, { templateKind: "cv", onePageFit: true });
    expect(doc.paper.size).toBe("A4");
    expect(doc.paper.onePageFit).toBe(true);
    expect(evaluateOnePageFit(doc)).toBeNull();

    const bulky = documentFromMarkdown(`${SAMPLE_CV}\n\n${"More detail. ".repeat(400)}`, {
      templateKind: "cv",
      onePageFit: true,
      paperSize: "A5",
    });
    expect(evaluateOnePageFit(bulky)).toMatch(/one-page layout may be tight/i);
  });

  it("round-trips markdown through editor HTML helpers", () => {
    const html = markdownToEditorHtml(SAMPLE_CV);
    expect(html).toContain("<h1>");
    expect(html).toContain("<ul>");
    const json = {
      type: "doc" as const,
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Professional CV" }],
        },
        {
          type: "paragraph",
          content: [{ type: "text", text: "Hello", marks: [{ type: "bold" }] }],
        },
      ],
    };
    expect(tipTapJsonToMarkdown(json)).toContain("# Professional CV");
    expect(tipTapJsonToMarkdown(json)).toContain("**Hello**");
  });

  it("renders encoded citations and combined emphasis without interpreting escaped HTML", () => {
    const html = markdownToEditorHtml("A claim &#91;P2&#93; with ***emphasis***. &lt;script&gt;");
    expect(html).toContain("[P2]");
    expect(html).toContain("<strong><em>emphasis</em></strong>");
    expect(html).not.toContain("<script>");
    expect(markdownToEditorHtml("`&#91;P2&#93;`")).toContain("&amp;#91;P2&amp;#93;");
  });

  it("preserves underline across equations, links and code in imported documents", () => {
    const html = markdownToEditorHtml("__before $x_1$ [reference](https://example.com) after__");
    expect(html).toContain('<u>before <span data-document-math="inline" data-tex="x_1">');
    expect(html).toContain('<a href="https://example.com">reference</a> after</u>');
    expect(markdownToEditorHtml("__before `a__b` after__")).toContain("<u>before <code>a__b</code> after</u>");
    expect(markdownToEditorHtml("`__literal__`")).toContain("<code>__literal__</code>");

    const markdown = tipTapJsonToMarkdown({
      type: "doc",
      content: [{
        type: "paragraph",
        content: [{ type: "documentMath", attrs: { tex: "x", display: false }, marks: [{ type: "underline" }] }],
      }],
    });
    expect(markdownToEditorHtml(markdown)).toContain('<u><span data-document-math="inline"');
  });

  it("creates professional templates", () => {
    const cv = createDocumentFromTemplate("cv", "Professional CV (A4)");
    expect(cv.title).toMatch(/CV/i);
    expect(cv.paper.onePageFit).toBe(true);
    expect(slugFilename("Business Plan", "docx")).toBe("Business_Plan.docx");
  });
});

describe("document exports", () => {
  it("generates a valid PDF with A4 page size", async () => {
    const doc = documentFromMarkdown(SAMPLE_CV, { title: "Professional_CV", templateKind: "cv" });
    const bytes = await exportDocumentPdf(doc);
    expect(bytes.byteLength).toBeGreaterThan(500);
    expect(String.fromCharCode(...bytes.slice(0, 4))).toBe("%PDF");
    const dims = paperDimensionsPt(doc.paper);
    expect(dims.width).toBeGreaterThan(500);
    expect(dims.height).toBeGreaterThan(700);
  });

  it("generates a real OOXML docx archive", async () => {
    const doc = documentFromMarkdown(SAMPLE_CV, { title: "Professional_CV", templateKind: "cv" });
    // Seed structured content so DOCX exporter uses TipTap path.
    doc.content = {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Professional CV" }],
        },
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "Accra" }],
                },
              ],
            },
          ],
        },
      ],
    };
    const bytes = await exportDocumentDocx(doc);
    expect(bytes.byteLength).toBeGreaterThan(1000);
    // ZIP / OOXML magic
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
  });

  it("handles special characters without throwing", async () => {
    const doc = documentFromMarkdown(
      `# Rapport\n\nCafé résumé — “quotes” & <tags> · 100%\n\n- Élève\n- 日本語`,
      { title: "Special" }
    );
    await expect(exportDocumentPdf(doc)).resolves.toBeInstanceOf(Uint8Array);
    await expect(exportDocumentDocx(doc)).resolves.toBeInstanceOf(Uint8Array);
  });
});

describe("document math import and editing source", () => {
  it("seeds separate display and inline equation nodes with safe links", () => {
    const input = "Given $a=2$.\n\n$$x=\\frac{7\\pm\\sqrt{25}}{4}$$\n\nSee [reference](https://example.com) and [bad](javascript:alert(1)).";
    const html = markdownToEditorHtml(input);
    expect(html).toContain('data-document-math="inline"');
    expect(html).toContain('data-document-math="display"');
    expect(html).toContain('href="https://example.com"');
    expect(html).not.toContain("javascript:");
  });
  it("preserves maths and link source in drafts and upgrades legacy text without mutating the original", () => {
    const legacy = { type: "doc" as const, content: [
      { type: "paragraph", content: [{ type: "text", text: "Result: $x=3$" }] },
      { type: "paragraph", content: [{ type: "text", text: "$x$", marks: [{ type: "code" }] }] },
      { type: "paragraph", content: [{ type: "text", text: "[reference](https://example.com)" }] },
    ] };
    const upgraded = upgradeDocumentMathContent(legacy);
    expect(JSON.stringify(upgraded)).toContain("documentMath");
    expect(JSON.stringify(legacy)).not.toContain("documentMath");
    expect(tipTapJsonToMarkdown(upgraded)).toContain("Result: $x=3$");
    expect(tipTapJsonToMarkdown(upgraded)).toContain("reference](https://example.com)");
    expect(JSON.stringify(upgraded)).toContain('"type":"code"');
  });
});

describe("document maths review regressions", () => {
  it("preserves multiplication signs in already edited draft text", () => {
    const saved = { type: "doc" as const, content: [
      { type: "paragraph", content: [{ type: "text", text: "Compute 2*3*4 and $x=3$." }] },
    ] };
    const migrated = upgradeDocumentMathContent(saved);
    expect(tipTapJsonToMarkdown(migrated)).toBe("Compute 2*3*4 and $x=3$.");
    expect(JSON.stringify(migrated)).not.toContain('"type":"italic"');
  });
  it("serializes equation formatting and destination and handles escaped dollar signs", () => {
    const doc = { type: "doc" as const, content: [{ type: "paragraph", content: [
      { type: "documentMath", attrs: { tex: "x=3", display: false }, marks: [
        { type: "bold" }, { type: "documentLink", attrs: { href: "https://example.com" } },
      ] },
    ] }, { type: "paragraph", content: [{ type: "documentMath", attrs: { tex: "\\text{price \\$5}", display: false } }] }] };
    const md = tipTapJsonToMarkdown(doc);
    expect(md).toContain("[**$x=3$**](https://example.com)");
    expect(md).toContain("\\(\\text{price \\$5}\\)");
    expect(markdownToEditorHtml(md)).toContain('data-document-math="inline"');
  });
});

it("keeps display maths centered through Markdown round-trip", () => {
  const doc = { type: "doc" as const, content: [{ type: "paragraph", content: [{ type: "documentMath", attrs: { tex: "x=3", display: true } }] }] };
  const md = tipTapJsonToMarkdown(doc);
  expect(md).toBe("$$x=3$$");
  expect(markdownToEditorHtml(md)).toContain('data-document-math="display"');
});
