import { createElement } from "../../web/node_modules/react";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server";
import { describe, expect, it } from "vitest";
import { MessageMarkdown } from "../../web/components/chat/MessageMarkdown";

function htmlFor(content: string): string {
  return renderToStaticMarkup(createElement(MessageMarkdown, { content }));
}

describe("MessageMarkdown markup", () => {
  it("renders emphasis, lists, headings, and safe links", () => {
    const html = htmlFor(
      [
        "### Important",
        "",
        "**Key fact** and *additional context*",
        "",
        "- First",
        "- Second",
        "",
        "1. Step one",
        "2. Step two",
        "",
        "See [Giga3](https://www.giga3ai.com/learn) and [bad](javascript:alert(1)).",
        "",
        "```js",
        "const x = 1;",
        "```",
        "",
        "| A | B |",
        "| --- | --- |",
        "| 1 | 2 |",
      ].join("\n")
    );

    expect(html).toContain("<h3");
    expect(html).toContain("chat-md-h3");
    expect(html).toContain("<strong");
    expect(html).toContain("chat-md-strong");
    expect(html).toContain("Key fact");
    expect(html).toContain("<em");
    expect(html).toContain("chat-md-em");
    expect(html).toContain("<ul");
    expect(html).toContain("<ol");
    expect(html).toContain("Step one");
    expect(html).toContain('href="https://www.giga3ai.com/gigalearn/"');
    expect(html).not.toContain("javascript:");
    expect(html).toContain("chat-md-pre");
    expect(html).toContain("hl-keyword");
    expect(html).toContain("<table");
    expect(html).toContain("<th");
  });

  it("renders a long reply and incomplete streaming text without throwing", () => {
    const long = Array.from({ length: 40 }, (_, index) => `- Item ${index + 1} with **fact**`).join(
      "\n"
    );
    expect(() => htmlFor(long)).not.toThrow();
    const partial = htmlFor("Here is the **important\n\n- First item\n- Second");
    expect(partial).toContain("**important");
    expect(partial).toContain("First item");
    expect(partial).not.toContain("<strong");
  });
});

describe("student maths replies", () => {
  it("renders inline symbols and separate equations with an exact stacked fraction", () => {
    const content = String.raw`### Check the conditions

Since $v = 8$, first check the total treatment placements.

$$8 \times 8 = 16 \times 4$$
$$64 = 64$$

Now solve for \(\lambda\), the number of blocks that contain any pair.

\[
\lambda = \frac{24}{7} = 3\frac{3}{7}
\]

**Final answer.** A pair count must be a whole number, so this design cannot exist.`;
    const html = htmlFor(content);
    expect(html).toContain("Check the conditions</h3>");
    expect(html.match(/aria-label="Equation"/g)).toHaveLength(3);
    expect(html).toContain("<mfrac><mn>24</mn><mn>7</mn></mfrac>");
    expect(html).toContain("<mi>λ</mi>");
    expect(html).toContain("A pair count must be a whole number");
    expect(html).not.toContain("$$");
  });

  it("renders older replies with undelimited equations while preserving prose", () => {
    const html = htmlFor(String.raw`Condition 2 check (solving for \lambda):
\lambda(8 - 1) = 8(4 - 1)
7\lambda = 24
\lambda = \frac{24}{7}

Conclusion:
\lambda \notin \mathbb{Z} \implies \text{BIBD does not exist}`);
    expect(html.match(/aria-label="Equation"/g)).toHaveLength(4);
    expect(html).toContain("Condition 2 check (solving for ");
    expect(html).toContain("<mfrac><mn>24</mn><mn>7</mn></mfrac>");
    expect(html).toContain("<mtext>BIBD");
    expect(html).not.toContain("chat-md-math-fallback");
  });

  it("keeps prices and code readable and never activates untrusted TeX links", () => {
    const html = htmlFor(
      "Fees are $12–$25. Keep `$1 + x$` as code.\n\n" +
      String.raw`$\href{javascript:alert(1)}{unsafe}$`,
    );
    expect(html).toContain("Fees are $12–$25.");
    expect(html).toContain("$1 + x$</code>");
    expect(html).not.toContain("href=");
    expect(html).not.toContain("<a ");
  });
});

describe("extended education maths rendering", () => {
  it.each([
    ["quadratic", String.raw`$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$`, ["<mfrac>", "<msqrt>", "<msup>"]],
    ["nested fractions", String.raw`$$\frac{\frac34+\frac58}{\sqrt{16}+\frac{2^3}{4}}\times\left(\frac73\right)^2$$`, ["<mfrac>", "<msqrt>"]],
    ["matrix", String.raw`$$\begin{pmatrix}4&7\\2&6\end{pmatrix}$$`, ["<mtable", "<mtr", "<mtd"]],
    ["calculus", String.raw`$$\int_0^2(3x^2+4x-1)\,dx$$`, ["<msup>", "∫"]],
    ["scientific notation", String.raw`$$6.022\times10^{23}$$`, ["<msup>", "×"]],
    ["chemistry", String.raw`$$2H_2+O_2\rightarrow2H_2O$$`, ["<msub>", "→"]],
    ["logarithm", String.raw`$$\log_2(x+2)+\log_2(x-2)=3$$`, ["<msub", "log"]],
    ["trigonometry", String.raw`$$2\sin^2\theta-3\sin\theta+1=0$$`, ["sin", "θ"]],
  ] as const)("renders %s without a fallback", (_name, source, markers) => {
    const html = htmlFor(source);
    expect(html).toContain('aria-label="Equation"');
    expect(html).toContain("<math");
    expect(html).not.toContain("chat-md-math-fallback");
    for (const marker of markers) expect(html).toContain(marker);
  });
});
