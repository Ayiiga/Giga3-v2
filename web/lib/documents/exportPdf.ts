import { signatureImageBytes } from "@/lib/documents/signature";
import { documentAppearance } from "@/lib/documents/designs";
import { cvHeadingStyle } from "@/lib/documents/cvLayouts";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { DocJson, GigaDocument } from "@/lib/documents/types";
import { DOC_TEXT_COLORS } from "@/lib/documents/types";
import { mmToPt, paperDimensionsPt } from "@/lib/documents/paper";
import { safeMarkdownHref } from "@/lib/chat/messageMarkdownParser";
import { documentMathSource } from "@/lib/chat/renderMathMl";
import { tipTapJsonToMarkdown } from "@/lib/documents/model";
import { sanitizeForPdfExport } from "@/lib/documents/pdfUnicode";
import { passportPhotoBytes } from "@/lib/documents/profilePhoto";

type Rgb = { r: number; g: number; b: number };

/** WinAnsi-safe text for StandardFonts. UI must warn before PDF export when substitutions occur. */
function toWinAnsiSafe(text: string): string {
  return sanitizeForPdfExport(text).text;
}

function hexToRgb(hex: string): Rgb {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = Number.parseInt(full, 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

type Run = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
  fontSize?: number;
};

type Block =
  | { kind: "heading"; level: number; runs: Run[]; align?: string }
  | { kind: "paragraph"; runs: Run[]; align?: string }
  | { kind: "listItem"; ordered: boolean; index: number; runs: Run[] }
  | { kind: "hr" };

function collectRuns(node: unknown, inherited: Partial<Run> = {}): Run[] {
  if (!node || typeof node !== "object") return [];
  const n = node as {
    type?: string;
    text?: string;
    attrs?: { tex?: string; display?: boolean };
    marks?: Array<{ type: string; attrs?: { color?: string; href?: string } }>;
    content?: unknown[];
  };
  const href = safeMarkdownHref(n.marks?.find((m) => m.type === "documentLink")?.attrs?.href ?? "");
  const withDestination = (text: string) => text + (href ? " (" + href + ")" : "");
  // Retain the source and link destination until positioned equation rendering is complete.
  if (n.type === "documentMath") return [{ ...inherited, text: toWinAnsiSafe(withDestination(documentMathSource(n.attrs?.tex ?? "", n.attrs?.display === true))) }];
  if (n.type === "text") {
    const marks = n.marks ?? [];
    const run: Run = {
      text: toWinAnsiSafe(withDestination(n.text ?? "")),
      bold: inherited.bold || marks.some((m) => m.type === "bold"),
      italic: inherited.italic || marks.some((m) => m.type === "italic"),
      underline: inherited.underline || marks.some((m) => m.type === "underline"),
      color:
        inherited.color ||
        marks.find((m) => m.type === "textStyle")?.attrs?.color ||
        undefined,
      fontSize: inherited.fontSize,
    };
    return run.text ? [run] : [];
  }
  if (n.type === "hardBreak") return [{ text: "\n", ...inherited }];
  const next = { ...inherited };
  if (Array.isArray(n.content)) {
    return n.content.flatMap((child) => collectRuns(child, next));
  }
  return [];
}

function blocksFromJson(doc: DocJson | null | undefined): Block[] {
  const blocks: Block[] = [];
  if (!doc?.content || !Array.isArray(doc.content)) return blocks;

  function walk(node: unknown): void {
    if (!node || typeof node !== "object") return;
    const n = node as {
      type?: string;
      attrs?: { level?: number; textAlign?: string };
      content?: unknown[];
    };
    if (n.type === "heading") {
      blocks.push({
        kind: "heading",
        level: n.attrs?.level ?? 1,
        runs: collectRuns(n),
        align: n.attrs?.textAlign,
      });
      return;
    }
    if (n.type === "paragraph") {
      blocks.push({ kind: "paragraph", runs: collectRuns(n), align: n.attrs?.textAlign });
      return;
    }
    if (n.type === "bulletList") {
      for (const item of n.content ?? []) {
        blocks.push({ kind: "listItem", ordered: false, index: 0, runs: collectRuns(item) });
      }
      return;
    }
    if (n.type === "orderedList") {
      let i = 1;
      for (const item of n.content ?? []) {
        blocks.push({ kind: "listItem", ordered: true, index: i, runs: collectRuns(item) });
        i += 1;
      }
      return;
    }
    if (n.type === "horizontalRule") {
      blocks.push({ kind: "hr" });
      return;
    }
    if (Array.isArray(n.content)) n.content.forEach(walk);
  }

  doc.content.forEach(walk);
  return blocks;
}

function wrapRuns(
  runs: Run[],
  maxWidth: number,
  baseSize: number,
  fonts: { regular: PDFFont; bold: PDFFont; italic: PDFFont; boldItalic: PDFFont }
): Array<Array<Run & { width: number; size: number }>> {
  const lines: Array<Array<Run & { width: number; size: number }>> = [[]];
  let lineWidth = 0;

  const measure = (run: Run, size: number) => {
    const font =
      run.bold && run.italic
        ? fonts.boldItalic
        : run.bold
          ? fonts.bold
          : run.italic
            ? fonts.italic
            : fonts.regular;
    return font.widthOfTextAtSize(run.text, size);
  };

  for (const run of runs) {
    const size = run.fontSize ?? baseSize;
    const words = run.text.split(/(\s+)/);
    for (const word of words) {
      if (!word) continue;
      if (word === "\n") {
        lines.push([]);
        lineWidth = 0;
        continue;
      }
      const w = measure({ ...run, text: word }, size);
      if (lineWidth + w > maxWidth && lines[lines.length - 1]!.length > 0) {
        lines.push([]);
        lineWidth = 0;
        if (/^\s+$/.test(word)) continue;
      }
      lines[lines.length - 1]!.push({ ...run, text: word, width: w, size });
      lineWidth += w;
    }
  }
  return lines.filter((line) => line.length > 0 || lines.length === 1);
}

/** Parse Markdown-only documents without collapsing individual CV bullets. */
function blocksFromMarkdown(markdown: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) {
      blocks.push({ kind: "paragraph", runs: [{ text: toWinAnsiSafe(paragraph.join(" ")) }] });
      paragraph = [];
    }
  };

  for (const source of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const line = source.trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      flush();
      blocks.push({
        kind: "heading",
        level: heading[1].length,
        runs: [{ text: toWinAnsiSafe(heading[2]) }],
      });
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(line)) {
      flush();
      blocks.push({ kind: "hr" });
      continue;
    }
    const bullet = /^[-*+]\s+(.+)$/.exec(line);
    if (bullet) {
      flush();
      blocks.push({ kind: "listItem", ordered: false, index: 0, runs: [{ text: toWinAnsiSafe(bullet[1]) }] });
      continue;
    }
    const number = /^(\d+)[.)]\s+(.+)$/.exec(line);
    if (number) {
      flush();
      blocks.push({
        kind: "listItem",
        ordered: true,
        index: Number(number[1]),
        runs: [{ text: toWinAnsiSafe(number[2]) }],
      });
      continue;
    }
    paragraph.push(line);
  }
  flush();
  return blocks;
}

/**
 * Build a real multi-page PDF from the structured document (pdf-lib).
 * Preserves paper size, margins, typography marks, lists, and colours.
 */
export async function exportDocumentPdf(doc: GigaDocument): Promise<Uint8Array> {
  const content =
    doc.content?.content && doc.content.content.length > 0
      ? doc.content
      : null;

  // Prefer structured TipTap JSON; fall back to markdown→paragraphs.
  let blocks = blocksFromJson(content);
  if (blocks.length === 0) {
    blocks = blocksFromMarkdown(doc.markdown || tipTapJsonToMarkdown(doc.content));
  }

  const pdf = await PDFDocument.create();
  const appearance = documentAppearance(doc);
  const regular = await pdf.embedFont(appearance.serif ? StandardFonts.TimesRoman : StandardFonts.Helvetica);
  const bold = await pdf.embedFont(appearance.serif ? StandardFonts.TimesRomanBold : StandardFonts.HelveticaBold);
  const italic = await pdf.embedFont(appearance.serif ? StandardFonts.TimesRomanItalic : StandardFonts.HelveticaOblique);
  const boldItalic = await pdf.embedFont(appearance.serif ? StandardFonts.TimesRomanBoldItalic : StandardFonts.HelveticaBoldOblique);
  const fonts = { regular, bold, italic, boldItalic };
  const profileImage = doc.templateKind === "cv" && doc.profilePhotoDataUrl
    ? await pdf.embedJpg(passportPhotoBytes(doc.profilePhotoDataUrl))
    : null;

  const pageSize = paperDimensionsPt(doc.paper);
  const margin = {
    top: mmToPt(doc.paper.marginsMm.top),
    right: mmToPt(doc.paper.marginsMm.right),
    bottom: mmToPt(doc.paper.marginsMm.bottom),
    left: mmToPt(doc.paper.marginsMm.left),
  };
  const contentWidth = pageSize.width - margin.left - margin.right;
  const photoWidth = mmToPt(26);
  const photoHeight = mmToPt(33);
  const photoBottom = pageSize.height - margin.top - photoHeight;
  const availableWidth = () => profileImage && pageIndex === 1 && y > photoBottom - 8
    ? contentWidth - photoWidth - 12
    : contentWidth;

  // Soft one-page fit: scale body size slightly, never delete.
  let bodySize = 11;
  if (doc.paper.onePageFit) {
    const chars = (doc.markdown || "").length;
    const limit = doc.paper.size === "A5" ? 1800 : 3200;
    if (chars > limit) bodySize = Math.max(8.5, 11 - (chars - limit) / 800);
  }

  let page: PDFPage = pdf.addPage([pageSize.width, pageSize.height]);
  let y = pageSize.height - margin.top;
  let pageIndex = 1;
  if (profileImage) {
    page.drawImage(profileImage, {
      x: pageSize.width - margin.right - photoWidth,
      y: photoBottom,
      width: photoWidth,
      height: photoHeight,
    });
  }

  const newPage = () => {
    // Footer page number on previous page
    page.drawText(String(pageIndex), {
      x: pageSize.width / 2 - 4,
      y: margin.bottom / 2,
      size: 9,
      font: regular,
      color: rgb(0.4, 0.4, 0.45),
    });
    pageIndex += 1;
    page = pdf.addPage([pageSize.width, pageSize.height]);
    y = pageSize.height - margin.top;
  };

  const ensureSpace = (needed: number) => {
    if (y - needed < margin.bottom) newPage();
  };

  const drawLines = (
    lines: Array<Array<Run & { width: number; size: number }>>,
    align: string | undefined,
    gapAfter: number,
    padding = 0,
  ) => {
    for (const line of lines) {
      const lineW = line.reduce((s, r) => s + r.width, 0);
      const lineWidth = availableWidth();
      let x = margin.left + padding;
      if (align === "center") x = margin.left + (lineWidth - lineW) / 2;
      else if (align === "right") x = margin.left + lineWidth - lineW - padding;
      const size = line[0]?.size ?? bodySize;
      ensureSpace(size * 1.35);
      for (const run of line) {
        const font =
          run.bold && run.italic
            ? boldItalic
            : run.bold
              ? bold
              : run.italic
                ? italic
                : regular;
        const colorHex =
          run.color && Object.values(DOC_TEXT_COLORS).includes(run.color)
            ? run.color
            : run.color?.startsWith("#")
              ? run.color
              : DOC_TEXT_COLORS.black;
        const c = hexToRgb(colorHex || DOC_TEXT_COLORS.black);
        page.drawText(run.text, {
          x,
          y: y - size,
          size: run.size,
          font,
          color: rgb(c.r, c.g, c.b),
        });
        if (run.underline) {
          page.drawLine({
            start: { x, y: y - size - 1 },
            end: { x: x + run.width, y: y - size - 1 },
            thickness: 0.6,
            color: rgb(c.r, c.g, c.b),
          });
        }
        x += run.width;
      }
      y -= size * 1.35;
    }
    y -= gapAfter;
  };

  for (const block of blocks) {
    if (block.kind === "hr") {
      ensureSpace(12);
      page.drawLine({
        start: { x: margin.left, y },
        end: { x: margin.left + contentWidth, y },
        thickness: 0.8,
        color: rgb(0.7, 0.7, 0.75),
      });
      y -= 14;
      continue;
    }
    if (block.kind === "heading") {
      const displayTitle = doc.templateKind === "poster" || doc.templateKind === "flyer";
      const size = block.level === 1 ? bodySize + (displayTitle ? 24 : 12) : block.level === 2 ? bodySize + 4 : bodySize + 2;
      const style = cvHeadingStyle(appearance, block.level);
      const runs = block.runs.map((r) => ({ ...r, color: style.color === "#ffffff" ? style.color : r.color ?? style.color, bold: true, fontSize: size }));
      ensureSpace(size * 1.35 + bodySize * 1.35);
      const padding = style.fill ? 6 : 0;
      const lines = wrapRuns(runs, availableWidth() - padding * 2, size, fonts);
      for (const line of lines) {
        ensureSpace(size * 1.35);
        const width = availableWidth();
        if (style?.fill) {
          const { r, g, b } = hexToRgb(style.fill);
          page.drawRectangle({ x: margin.left, y: y - size * 1.27, width, height: size * 1.35, color: rgb(r, g, b) });
        }
        drawLines([line], block.align, 0, padding);
      }
      if (style?.rule) {
        const { r, g, b } = hexToRgb(style.rule);
        page.drawLine({
          start: { x: margin.left, y },
          end: { x: margin.left + availableWidth(), y },
          thickness: 0.75,
          color: rgb(r, g, b),
        });
      }
      y -= 8;
      continue;
    }
    if (block.kind === "listItem") {
      const bullet = block.ordered ? `${block.index}. ` : "- ";
      const prefixW = regular.widthOfTextAtSize(bullet, bodySize);
      const runs = [{ text: bullet, bold: true }, ...block.runs];
      const lines = wrapRuns(runs, availableWidth() - 4, bodySize, fonts);
      // indent subsequent wrapped lines
      drawLines(lines, "left", 4);
      void prefixW;
      continue;
    }
    drawLines(wrapRuns(block.runs, availableWidth(), bodySize, fonts), block.align, 6);
  }

  if (doc.signatureDataUrl) {
    const signature = await pdf.embedPng(signatureImageBytes(doc.signatureDataUrl));
    const width = Math.min(mmToPt(52), contentWidth);
    const height = width * signature.height / signature.width;
    ensureSpace(height + 6);
    page.drawImage(signature, { x: margin.left, y: y - height - 6, width, height });
  }

  // Footer on last page
  page.drawText(String(pageIndex), {
    x: pageSize.width / 2 - 4,
    y: margin.bottom / 2,
    size: 9,
    font: regular,
    color: rgb(0.4, 0.4, 0.45),
  });

  return pdf.save();
}
