import { describe, expect, it } from "vitest";
import JSZip from "../../web/node_modules/jszip";
import { documentFromMarkdown } from "../../web/lib/documents/model";
import { exportDocumentDocx } from "../../web/lib/documents/exportDocx";
import { toOfficeMath } from "../../web/lib/documents/officeMath";

describe("native Office maths export", () => {
  it("writes actual editable fraction, radical and superscript structures", async () => {
    const source = "# Quadratic equation\n\nGiven $a=2$.\n\n$$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$$\n\nSee [reference](https://example.com).";
    const doc = documentFromMarkdown(source);
    const archive = await JSZip.loadAsync(await exportDocumentDocx(doc));
    const xml = await archive.file("word/document.xml")!.async("string");
    const rels = await archive.file("word/_rels/document.xml.rels")!.async("string");
    expect(xml).toContain("<m:oMath>");
    expect(xml).toMatch(/<m:f(?:>| )/);
    expect(xml).toMatch(/<m:rad(?:>| )/);
    expect(xml).toMatch(/<m:sSup(?:>| )/);
    expect(xml).not.toContain("\\frac");
    expect(xml).toContain("w:hyperlink");
    expect(rels).toContain("https://example.com");
  });
  it("preserves structured inline maths and refuses unsupported math rather than flattening it", async () => {
    const doc = documentFromMarkdown("Example");
    doc.content = { type: "doc", content: [{ type: "paragraph", content: [
      { type: "text", text: "Answer: " },
      { type: "documentMath", attrs: { tex: "\\frac{1}{2}", display: false } },
    ] }] };
    const archive = await JSZip.loadAsync(await exportDocumentDocx(doc));
    const xml = await archive.file("word/document.xml")!.async("string");
    expect(xml).toContain("<m:oMath>");
    expect(xml).toContain("<m:f>");
    expect(toOfficeMath("\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}")).toBeNull();
    expect(toOfficeMath("\\notARealCommand")).toBeNull();
  });
});

it("writes editable double-struck and bold mathematical alphabets", async () => {
  const doc = documentFromMarkdown(String.raw`The real numbers $\mathbb{R}$ and vector $\mathbf{v}$.`);
  const archive = await JSZip.loadAsync(await exportDocumentDocx(doc));
  const xml = await archive.file("word/document.xml")!.async("string");
  expect(xml).toContain('<m:scr m:val="double-struck"');
  expect(xml).toContain('<m:sty m:val="b"');
  expect(xml).not.toContain("mathbb");
  expect(xml).not.toContain("mathbf");
});
