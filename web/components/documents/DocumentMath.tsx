"use client";

import { Mark, Node } from "@tiptap/core";
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from "@tiptap/react";
import { useState } from "react";
import { renderSafeMathMl, documentMathSource } from "@/lib/chat/renderMathMl";
import { safeMarkdownHref } from "@/lib/chat/messageMarkdownParser";

function MathView({ node, editor, updateAttributes }: NodeViewProps) {
  const tex = typeof node.attrs.tex === "string" ? node.attrs.tex : "";
  const display = node.attrs.display === true;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(tex);
  const markup = renderSafeMathMl(tex, display);
  const valid = renderSafeMathMl(draft, display) !== null;
  return (
    <NodeViewWrapper as="span" contentEditable={false}
      className={display ? "document-math document-math-display" : "document-math"}
      style={{ display: display ? "block" : "inline-block", maxWidth: "100%", overflowX: "auto", verticalAlign: "middle", marginBlock: display ? "0.5em" : undefined }}>
      {editing && editor.isEditable ? (
        <span className="not-prose inline-flex max-w-full flex-wrap items-center gap-2">
          <textarea aria-label="Equation source" value={draft} maxLength={2000}
            rows={display ? 3 : 1} className="min-w-0 max-w-full rounded border p-1 text-sm"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); setEditing(false); } }} />
          <button type="button" disabled={!valid} onClick={() => {
            updateAttributes({ tex: draft.trim() }); setEditing(false);
          }}>Apply</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </span>
      ) : (
        <span
          role={editor.isEditable ? "button" : undefined}
          tabIndex={editor.isEditable ? 0 : undefined}
          title={editor.isEditable ? "Edit equation" : undefined}
          onClick={() => { if (editor.isEditable) { setDraft(tex); setEditing(true); } }}
          onKeyDown={(e) => { if (editor.isEditable && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault(); setDraft(tex); setEditing(true);
          } }}>
          {markup ? <span dangerouslySetInnerHTML={{ __html: markup }} /> : <span>{documentMathSource(tex, display)}</span>}
        </span>
      )}
    </NodeViewWrapper>
  );
}

export const DocumentMath = Node.create({
  name: "documentMath", group: "inline", inline: true, atom: true,
  addAttributes() {
    return {
      tex: { default: "", parseHTML: (element: HTMLElement) => element.getAttribute("data-tex") || "", rendered: false },
      display: { default: false, parseHTML: (element: HTMLElement) => element.getAttribute("data-document-math") === "display", rendered: false },
    };
  },
  parseHTML() { return [{ tag: "span[data-document-math][data-tex]" }]; },
  renderHTML({ node }) {
    const tex = String(node.attrs.tex || "");
    const display = node.attrs.display === true;
    return ["span", { "data-document-math": display ? "display" : "inline", "data-tex": tex }, documentMathSource(tex, display)];
  },
  renderText({ node }) { return documentMathSource(String(node.attrs.tex || ""), node.attrs.display === true); },
  addNodeView() { return ReactNodeViewRenderer(MathView); },
});

export const DocumentLink = Mark.create({
  name: "documentLink", inclusive: false,
  addAttributes() { return { href: { default: null } }; },
  parseHTML() {
    return [{ tag: "a[href]", getAttrs: (element) => {
      const href = safeMarkdownHref((element as HTMLElement).getAttribute("href") || "");
      return href ? { href } : false;
    } }];
  },
  renderHTML({ HTMLAttributes }) {
    const href = safeMarkdownHref(String(HTMLAttributes.href || ""));
    return href ? ["a", { href, target: "_blank", rel: "noopener noreferrer" }, 0] : ["span", {}, 0];
  },
});
