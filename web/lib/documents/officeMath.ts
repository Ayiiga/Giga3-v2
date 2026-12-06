import { Math as OfficeMath, MathRun, MathFraction, MathRadical, MathSubScript, MathSuperScript, MathSubSuperScript, type MathComponent, type MathRunOptions } from "docx";
import { renderSafeMathMl } from "@/lib/chat/renderMathMl";

type Element = { tag: string; children: Element[]; text: string; attributes: string };
function decodeXml(text: string): string {
  return text.replace(/&(?:#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity) => {
    const key = entity.slice(1, -1);
    if (key[0] === "#") return String.fromCodePoint(key[1].toLowerCase() === "x" ? parseInt(key.slice(2), 16) : Number(key.slice(1)));
    return ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" } as Record<string, string>)[key] ?? entity;
  });
}

/** Parse only the bounded, locally generated KaTeX MathML, not user HTML. */
function parseGeneratedMath(markup: string): Element {
  const root: Element = { tag: "root", children: [], text: "", attributes: "" };
  const stack = [root];
  for (const token of markup.match(/<[^>]+>|[^<]+/g) ?? []) {
    const current = stack[stack.length - 1]!;
    if (token.startsWith("</")) {
      if (stack.length === 1 || token.slice(2, -1) !== current.tag) throw new Error("Unbalanced MathML");
      stack.pop();
    } else if (token.startsWith("<")) {
      const match = /^<([a-z][a-z0-9]*)([^>]*)>$/i.exec(token);
      if (!match || stack.length > 80) throw new Error("Unsupported MathML");
      const child: Element = { tag: match[1], attributes: match[2], children: [], text: "" };
      current.children.push(child);
      if (!token.endsWith("/>")) stack.push(child);
    } else current.text += decodeXml(token);
  }
  if (stack.length !== 1) throw new Error("Unbalanced MathML");
  return root;
}

const variants = new Map<string, Omit<MathRunOptions, "text">>([
  ["normal", { style: "plain" }],
  ["bold", { style: "bold" }],
  ["italic", { style: "italic" }],
  ["bold-italic", { style: "boldItalic" }],
  ["double-struck", { script: "doubleStruck" }],
  ["script", { script: "script" }],
  ["bold-script", { script: "script", style: "bold" }],
  ["fraktur", { script: "fraktur" }],
  ["bold-fraktur", { script: "fraktur", style: "bold" }],
  ["sans-serif", { script: "sansSerif" }],
  ["bold-sans-serif", { script: "sansSerif", style: "bold" }],
  ["sans-serif-italic", { script: "sansSerif", style: "italic" }],
  ["sans-serif-bold-italic", { script: "sansSerif", style: "boldItalic" }],
  ["monospace", { script: "monospace" }],
]);

function convert(node: Element): MathComponent[] {
  const children = () => node.children.flatMap(convert);
  const arg = (index: number) => {
    if (!node.children[index]) throw new Error("Missing math argument");
    return convert(node.children[index]!);
  };
  const variant = /\bmathvariant="([^"]+)"/.exec(node.attributes)?.[1];
  if (variant && !/^(mi|mn|mo|mtext|ms)$/.test(node.tag)) throw new Error("Unsupported inherited math variant");
  switch (node.tag) {
    case "root": case "span": case "math": case "mrow": case "mstyle": return children();
    case "semantics": return arg(0);
    case "annotation": case "annotation-xml": return [];
    case "mi": case "mn": case "mo": case "mtext": case "ms": {
      if (node.children.length) throw new Error("Unsupported text element");
      const formatting = variant ? variants.get(variant) : node.tag === "mtext" ? { normalText: true } : {};
      if (!formatting) throw new Error("Unsupported math variant");
      return [new MathRun({ text: node.text, ...formatting })];
    }
    case "mspace": return [new MathRun(" ")];
    case "mfrac":
      if (/linethickness="(?:0|0em|0px)"/.test(node.attributes)) throw new Error("Unsupported barless fraction");
      return [new MathFraction({ numerator: arg(0), denominator: arg(1) })];
    case "msqrt": return [new MathRadical({ children: children() })];
    case "mroot": return [new MathRadical({ children: arg(0), degree: arg(1) })];
    case "msub": return [new MathSubScript({ children: arg(0), subScript: arg(1) })];
    case "msup": return [new MathSuperScript({ children: arg(0), superScript: arg(1) })];
    case "msubsup": return [new MathSubSuperScript({ children: arg(0), subScript: arg(1), superScript: arg(2) })];
    default: throw new Error("MathML element not yet mapped to Office Math: " + node.tag);
  }
}

/** Native editable Word equations; unsupported structures are explicitly rejected
 * here so the caller can preserve their source rather than silently lose meaning. */
export function toOfficeMath(tex: string, display = false): OfficeMath | null {
  try {
    const markup = renderSafeMathMl(tex, display);
    if (!markup) return null;
    const children = convert(parseGeneratedMath(markup));
    return children.length ? new OfficeMath({ children }) : null;
  } catch {
    return null;
  }
}
