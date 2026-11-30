import { escapeHtml, markdownToEditorHtml } from "./model";
import { documentAppearance } from "./designs";
import type { GigaDocument } from "./types";
import { safeDocumentLink } from "./documentLinks";

function safeMargin(value: number): number {
  return Number.isFinite(value) ? Math.max(5, Math.min(40, value)) : 16;
}

/** Render only known editor nodes and attributes; all text and URLs remain escaped.
 * Structured content is authoritative, including blank paragraphs and cell boundaries.
 */
function structuredPrintBody(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { type?: string; text?: string; attrs?: Record<string, unknown>; marks?: Array<{type?: string; attrs?: Record<string, unknown>}>; content?: unknown[] };
  if (n.type === "text") {
    let html = escapeHtml(typeof n.text === "string" ? n.text : "");
    for (const mark of Array.isArray(n.marks) ? n.marks : []) {
      if (!mark) continue;
      switch (mark.type) {
        case "bold": html = "<strong>" + html + "</strong>"; break;
        case "italic": html = "<em>" + html + "</em>"; break;
        case "underline": html = "<u>" + html + "</u>"; break;
        case "strike": html = "<s>" + html + "</s>"; break;
        case "code": html = "<code>" + html + "</code>"; break;
        case "link": {
          const href = safeDocumentLink(mark.attrs?.href);
          if (href) html = '<a href="' + escapeHtml(href) + '" rel="noopener noreferrer">' + html + "</a>";
          break;
        }
        case "textStyle": {
          const color = mark.attrs?.color;
          if (typeof color === "string" && /^#[a-f0-9]{6}$/i.test(color)) html = '<span style="color:' + color + '">' + html + "</span>";
          break;
        }
      }
    }
    return html;
  }
  const children = (Array.isArray(n.content) ? n.content : []).map(structuredPrintBody).join("");
  const align = n.attrs?.textAlign;
  const alignment = typeof align === "string" && ["left","center","right","justify"].includes(align) ? ' style="text-align:' + align + '"' : "";
  switch (n.type) {
    case "paragraph": return "<p" + alignment + ">" + (children || "<br>") + "</p>";
    case "heading": {
      const level = n.attrs?.level === 2 ? 2 : n.attrs?.level === 3 ? 3 : 1;
      return "<h" + level + alignment + ">" + children + "</h" + level + ">";
    }
    case "hardBreak": return "<br>";
    case "horizontalRule": return "<hr>";
    case "bulletList": return "<ul>" + children + "</ul>";
    case "orderedList": {
      const start = n.attrs?.start;
      return "<ol" + (typeof start === "number" && Number.isSafeInteger(start) && start > 0 ? ' start="' + start + '"' : "") + ">" + children + "</ol>";
    }
    case "listItem": return "<li>" + children + "</li>";
    case "blockquote": return "<blockquote>" + children + "</blockquote>";
    case "codeBlock": return "<pre><code>" + children + "</code></pre>";
    case "table": return "<table><tbody>" + children + "</tbody></table>";
    case "tableRow": return "<tr>" + children + "</tr>";
    case "tableHeader":
    case "tableCell": {
      const tag = n.type === "tableHeader" ? "th" : "td";
      const spans = ["colspan","rowspan"].map(key => {
        const value = n.attrs?.[key];
        return typeof value === "number" && Number.isInteger(value) && value > 1 && value <= 100 ? " " + key + '="' + value + '"' : "";
      }).join("");
      return "<" + tag + spans + ">" + children + "</" + tag + ">";
    }
    default: return children;
  }
}

/** Printable UTF-8 alternative; browser/OS controls installed fonts and PDF availability. */
export function buildUnicodePrintHtml(doc: GigaDocument): string {
  const appearance = documentAppearance(doc);
  const paper = doc.paper.size === "A5" ? "A5" : "A4";
  const orientation = doc.paper.orientation === "landscape" ? "landscape" : "portrait";
  const margins = doc.paper.marginsMm;
  const margin = [margins.top, margins.right, margins.bottom, margins.left].map(v => safeMargin(v) + "mm").join(" ");
  const accent = /^#[a-f0-9]{6}$/i.test(appearance.color) ? appearance.color : "#5b21b6";
  const body = doc.content?.content?.length ? structuredPrintBody(doc.content) : markdownToEditorHtml(doc.markdown);
  const photo = doc.templateKind === "cv" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(doc.profilePhotoDataUrl ?? "") ? '<img class="portrait" alt="CV photograph" src="' + doc.profilePhotoDataUrl + '">' : "";
  const signature = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(doc.signatureDataUrl ?? "") ? '<img class="signature" alt="Document signature" src="' + doc.signatureDataUrl + '">' : "";
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>" + escapeHtml(doc.title) + "</title><style>" +
    "@page{size:" + paper + " " + orientation + ";margin:" + margin + "}body{font-family:" + (appearance.serif ? "Georgia,serif" : "Arial,sans-serif") + ";font-size:11pt;line-height:1.55;color:#18181b;overflow-wrap:anywhere;margin:16px}h1,h2,h3{color:" + accent + ";break-after:avoid}h1{font-size:24pt}h2{font-size:16pt}h3{font-size:13pt}p{orphans:2;widows:2}table{width:100%;border-collapse:collapse}th,td{padding:6px;border:1px solid #bcbcbc;text-align:left}tr{break-inside:avoid}thead{display:table-header-group}pre{white-space:pre-wrap}img{max-width:100%;break-inside:avoid}.portrait{float:right;width:26mm;height:auto;margin:0 0 8px 12px}.signature{display:block;width:52mm;margin-top:12px}.print-controls{background:#f4f4f5;padding:12px;margin-bottom:20px}button{min-height:44px;padding:8px 16px;font-size:16px}@media print{body{margin:0}.print-controls{display:none}}"+
    "</style></head><body><div class=\"print-controls\"><p>Choose Save as PDF in your browser or device print dialog. Review the preview for font coverage and pagination.</p><button type=\"button\" id=\"print-document\">Print / Save as PDF</button></div>" + photo + body + signature + "</body></html>";
}

export function openUnicodePrintPreview(doc: GigaDocument): void {
  const preview = window.open("", "_blank");
  if (!preview) throw new Error("Print preview was blocked. Allow pop-ups or export Word to preserve the text.");
  preview.opener = null;
  preview.document.open();
  preview.document.write(buildUnicodePrintHtml(doc));
  preview.document.close();
  preview.document.getElementById("print-document")?.addEventListener("click", () => preview.print());
}
