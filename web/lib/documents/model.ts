import type { DocJson, DocumentTemplateKind, GigaDocument } from "@/lib/documents/types";
import { defaultPaper } from "@/lib/documents/types";
import { matchInlineMath, matchLink, parseInlineMarkdown, readDisplayMath, safeMarkdownHref, type InlineNode } from "@/lib/chat/messageMarkdownParser";
import { documentMathSource } from "@/lib/chat/renderMathMl";
import {
  extractCleanDocumentContent,
  inferDocumentTitle,
  normalizeEncodedCitationMarkers,
} from "@/lib/chat/cleanDocumentExport";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `doc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

/** Escape HTML for safe TipTap seed content. */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mathSeedHtml(tex: string, display = false): string {
  return '<span data-document-math="' + (display ? "display" : "inline") +
    '" data-tex="' + escapeHtml(tex) + '">' + escapeHtml(documentMathSource(tex, display)) + "</span>";
}

function inlineToHtml(raw: string): string {
  function render(nodes: InlineNode[]): string {
    return nodes.map((node) => {
      switch (node.type) {
        case "text": return escapeHtml(node.text);
        case "code": return "<code>" + escapeHtml(node.text) + "</code>";
        case "math": return mathSeedHtml(node.tex, node.display);
        case "strong": return "<strong>" + render(node.children) + "</strong>";
        case "em": return "<em>" + render(node.children) + "</em>";
        case "underline": return "<u>" + render(node.children) + "</u>";
        case "link": {
          const href = node.href && safeMarkdownHref(node.href);
          const label = render(node.children);
          return href ? '<a href="' + escapeHtml(href) + '">' + label + "</a>" : label;
        }
      }
    }).join("");
  }
  return render(parseInlineMarkdown(raw, { underline: true }));
}

/** Upgrade literal maths in saved pre-math-schema drafts, without rebuilding the
 * surrounding document or modifying fenced/code-marked text. */
export function upgradeDocumentMathContent(doc: DocJson): DocJson {
  type Mark = { type: string; attrs?: Record<string, unknown> };
  type ExistingNode = { type?: string; text?: string; marks?: Mark[]; content?: unknown[]; [key: string]: unknown };
  function upgradeText(source: string, marks: Mark[]): unknown[] {
    const result: unknown[] = [];
    let start = 0;
    const emitText = (text: string, active: Mark[]) => {
      if (text) result.push({ type: "text", text, ...(active.length ? { marks: active } : {}) });
    };
    for (let index = 0; index < source.length; index++) {
      if (source[index] === "\x60") {
        const end = source.indexOf("\x60", index + 1);
        if (end >= 0) { index = end; continue; }
      }
      const math = (source[index] === "$" || source[index] === "\\") ? matchInlineMath(source, index) : null;
      const link = source[index] === "[" ? matchLink(source, index) : null;
      const href = link && safeMarkdownHref(link.href);
      if (!math && !(link && href)) continue;
      emitText(source.slice(start, index), marks);
      if (math) {
        result.push({ type: "documentMath", attrs: { tex: math.tex, display: Boolean(math.display) }, ...(marks.length ? { marks } : {}) });
        start = math.end;
      } else if (link && href) {
        const linkedMarks = [...marks, { type: "documentLink", attrs: { href } }];
        result.push(...upgradeText(link.label, linkedMarks));
        start = link.end;
      }
      index = start - 1;
    }
    emitText(source.slice(start), marks);
    return result;
  }
  function visit(value: unknown): unknown[] {
    if (!value || typeof value !== "object") return [value];
    const node = value as ExistingNode;
    if (node.type === "codeBlock") return [value];
    if (node.type === "text" && typeof node.text === "string" && !node.marks?.some((m) => m.type === "code" || m.type === "documentLink")) {
      return upgradeText(node.text, node.marks ?? []);
    }
    if (Array.isArray(node.content)) return [{ ...node, content: node.content.flatMap(visit) }];
    return [value];
  }
  return { ...doc, content: (doc.content ?? []).flatMap(visit) };
}

/** Convert markdown document body into sanitized HTML for TipTap. */
export function markdownToEditorHtml(markdown: string): string {
  const lines = normalizeEncodedCitationMarkers(markdown).replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }
    const equation = readDisplayMath(lines, i);
    if (equation) {
      out.push("<p>" + mathSeedHtml(equation.tex, true) + "</p>");
      i = equation.next;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${inlineToHtml(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }
    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i])) {
        items.push(`<li><p>${inlineToHtml(lines[i].replace(/^[-*+]\s+/, ""))}</p></li>`);
        i += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(`<li><p>${inlineToHtml(lines[i].replace(/^\d+\.\s+/, ""))}</p></li>`);
        i += 1;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }
    if (line.trim() === "---" || line.trim() === "***") {
      out.push("<hr>");
      i += 1;
      continue;
    }
    if (line.trim() === "") {
      i += 1;
      continue;
    }
    const para: string[] = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("```") &&
      !/^(#{1,3})\s+/.test(lines[i]) &&
      !/^[-*+]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !readDisplayMath(lines, i)
    ) {
      para.push(lines[i]);
      i += 1;
    }
    out.push(`<p>${inlineToHtml(para.join(" "))}</p>`);
  }
  return out.join("") || "<p></p>";
}

/** Best-effort TipTap JSON → markdown for AI regenerate / drafts. */
export function tipTapJsonToMarkdown(doc: DocJson | null | undefined): string {
  if (!doc?.content || !Array.isArray(doc.content)) return "";
  const parts: string[] = [];

  function inlineText(node: unknown): string {
    if (!node || typeof node !== "object") return "";
    const n = node as { type?: string; text?: string; marks?: Array<{ type: string; attrs?: { href?: string } }>; attrs?: { tex?: string; display?: boolean }; content?: unknown[] };
    if (n.type === "text" || n.type === "documentMath") {
      let t = n.type === "documentMath" ? documentMathSource(n.attrs?.tex ?? "", n.attrs?.display === true) : n.text ?? "";
      const marks = new Set((n.marks ?? []).map((m) => m.type));
      if (marks.has("code")) t = `\`${t}\``;
      if (marks.has("bold") || marks.has("strong")) t = `**${t}**`;
      if (marks.has("italic") || marks.has("em")) t = `*${t}*`;
      if (marks.has("underline")) t = `__${t}__`;
      const href = safeMarkdownHref(n.marks?.find((m) => m.type === "documentLink")?.attrs?.href ?? "");
      if (href) t = `[${t}](${href})`;
      return t;
    }
    if (Array.isArray(n.content)) return n.content.map(inlineText).join("");
    return "";
  }

  function walk(node: unknown): void {
    if (!node || typeof node !== "object") return;
    const n = node as {
      type?: string;
      attrs?: { level?: number };
      content?: unknown[];
    };
    switch (n.type) {
      case "heading": {
        const level = Math.min(3, Math.max(1, n.attrs?.level ?? 1));
        parts.push(`${"#".repeat(level)} ${inlineText(n)}`);
        parts.push("");
        break;
      }
      case "paragraph":
        parts.push(inlineText(n));
        parts.push("");
        break;
      case "bulletList":
        for (const item of n.content ?? []) {
          const li = item as { content?: unknown[] };
          const text = (li.content ?? []).map(inlineText).join("").trim();
          parts.push(`- ${text}`);
        }
        parts.push("");
        break;
      case "orderedList": {
        let i = 1;
        for (const item of n.content ?? []) {
          const li = item as { content?: unknown[] };
          const text = (li.content ?? []).map(inlineText).join("").trim();
          parts.push(`${i}. ${text}`);
          i += 1;
        }
        parts.push("");
        break;
      }
      case "codeBlock":
        parts.push("```" + "\n" + inlineText(n) + "\n```");
        parts.push("");
        break;
      case "horizontalRule":
        parts.push("---");
        parts.push("");
        break;
      case "hardBreak":
        parts.push("");
        break;
      default:
        if (Array.isArray(n.content)) n.content.forEach(walk);
    }
  }

  doc.content.forEach(walk);
  return parts.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function inferTemplateKind(title: string, markdown: string): DocumentTemplateKind {
  const hay = `${title}\n${markdown}`.toLowerCase();
  if (/\b(cv|resume|curriculum vitae)\b/.test(hay)) return "cv";
  if (/\b(application letter|cover letter)\b/.test(hay)) return "application-letter";
  if (/\bbusiness plan\b/.test(hay)) return "business-plan";
  if (/\blesson note/.test(hay)) return "lesson-notes";
  if (/\bmeeting minutes\b/.test(hay)) return "meeting-minutes";
  if (/\binvoice\b/.test(hay)) return "invoice";
  if (/\bproposal\b/.test(hay)) return "proposal";
  if (/\b(thesis|dissertation)\b/.test(hay)) return "thesis";
  if (/\b(research paper|research study|academic research)\b/.test(hay)) return "research-paper";
  if (/\b(book|manuscript)\b/.test(hay)) return "book";
  if (/\b(presentation|slide deck|slides)\b/.test(hay)) return "presentation";
  if (/\breport\b/.test(hay)) return "report";
  if (/\bmemo\b/.test(hay)) return "memo";
  return "generic";
}

/** Build a GigaDocument from AI / chat markdown. */
export function documentFromMarkdown(
  raw: string,
  options?: {
    title?: string;
    templateKind?: DocumentTemplateKind;
    paperSize?: "A4" | "A5";
    onePageFit?: boolean;
    pageTarget?: 1 | 2;
    id?: string;
  }
): GigaDocument {
  const markdown = extractCleanDocumentContent(raw);
  const title = options?.title?.trim() || inferDocumentTitle(markdown);
  const templateKind = options?.templateKind ?? inferTemplateKind(title, markdown);
  const paper = defaultPaper(options?.paperSize ?? (templateKind === "cv" ? "A4" : "A4"));
  if (options?.onePageFit != null) paper.onePageFit = options.onePageFit;
  else if (templateKind === "cv") paper.onePageFit = true;
  if (options?.pageTarget) paper.pageTarget = options.pageTarget;
  else if (templateKind === "cv") paper.pageTarget = paper.onePageFit ? 1 : 2;

  const now = Date.now();
  return {
    id: options?.id ?? newId(),
    title,
    templateKind,
    ...(templateKind === "cv" ? { cvLayout: "atelier" as const, cvAccent: "Violet" as const } : {}),
    paper,
    content: { type: "doc", content: [] },
    markdown,
    createdAt: now,
    updatedAt: now,
    fitWarning: null,
  };
}

/** Rough character budget for one-page CV warnings (not deletion). */
export function evaluateOnePageFit(doc: GigaDocument): string | null {
  const target = doc.paper.pageTarget ?? (doc.paper.onePageFit ? 1 : null);
  if (!target) return null;
  const text = doc.markdown.replace(/\s+/g, " ").trim();
  const limit = (doc.paper.size === "A5" ? 1800 : 3200) * target;
  if (text.length <= limit) return null;
  return `This ${doc.paper.size} ${target === 1 ? "one-page" : "two-page"} layout may be tight (${text.length.toLocaleString()} characters). Shorten wording if appropriate; content will not be deleted. Verify the PDF page count after export.`;
}

/**
 * Smart Answers use multiple ## headings (Quick Answer, Key Points, …).
 * Those are chat teaching layouts — not Document Studio export cards.
 * Matching them as "documents" pinned sticky Export actions over the reply.
 */
export function isSmartAnswerShapedContent(raw: string): boolean {
  const smartHeading =
    /^#{1,3}\s*(?:[⚡📘🧠🔑🌍📝🚀]\s*)?(?:Quick Answer|Simple Definition|More Complete Explanation|Key Points|Real[- ]World Example|Practice\s*\/\s*Try It|Next Step)\b/gim;
  const hits = raw.match(smartHeading) ?? [];
  if (hits.length >= 2) return true;
  return /^#{1,3}\s*⚡\s*Quick Answer\b/im.test(raw);
}

export function looksLikeDocumentContent(raw: string): boolean {
  const clean = extractCleanDocumentContent(raw);
  if (clean.length < 180) return false;
  if (isSmartAnswerShapedContent(clean)) return false;
  const headings = (clean.match(/^#{1,3}\s+/gm) ?? []).length;
  const lists = (clean.match(/^[-*+\d]+\.?\s+/gm) ?? []).length;
  if (headings >= 2) return true;
  if (headings >= 1 && lists >= 3) return true;
  if (/\b(curriculum vitae|professional summary|cover letter|business plan|lesson notes)\b/i.test(clean)) {
    return true;
  }
  return clean.length >= 600 && lists >= 4;
}

export function slugFilename(title: string, ext: string): string {
  const slug = title
    .replace(/[^\w\s-]+/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 60);
  return `${slug || "Document"}.${ext}`;
}
