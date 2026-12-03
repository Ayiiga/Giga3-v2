/** @vitest-environment happy-dom */

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it } from "vitest";
import { ResourceVisual } from "../../web/components/gigalearn/ResourceVisual";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

function failVisibleImage() {
  const image = host.querySelector(":scope > figure > button img");
  if (!image) throw new Error("Expected a visible illustration");
  act(() => image.dispatchEvent(new Event("error")));
}

it("uses the uploaded image first, then the credited photo and the schematic", () => {
  act(() => root.render(<ResourceVisual slug="microscope" title="Compound microscope" imageUrl="/uploaded.png" large />));

  expect(host.querySelector("img")?.getAttribute("src")).toBe("/uploaded.png");
  expect(host.querySelector("img")?.alt).toBe("Compound microscope");
  expect(host.querySelector("figcaption")?.textContent).toBe("Catalogue illustration");

  failVisibleImage();
  expect(host.querySelector("img")?.getAttribute("src")).toContain("compound-microscopes.webp");
  expect(host.querySelector("img")?.alt).toContain("Two real laboratory microscopes");
  expect(host.querySelector("figcaption")?.textContent).toContain("RWhitwam");
  expect(host.textContent).toContain("give 400×");

  failVisibleImage();
  expect(host.querySelector("img")?.getAttribute("src")).toMatch(/microscope\.svg$/);
  expect(host.querySelector("img")?.alt).toContain("Begin focusing");
  expect(host.querySelector("figcaption")?.textContent).toBe("GigaLearn teaching schematic");
});

it("keeps other views usable after both the selected source image and its schematic fail", () => {
  act(() => root.render(<ResourceVisual slug="human-reproductive-system-organs-and-functions" title="Human reproductive systems" large />));
  failVisibleImage();
  failVisibleImage();

  expect(host.querySelector('[role="status"]')?.textContent).toContain("Illustration not yet available");
  const maleView = [...host.querySelectorAll("button")].find(button => button.textContent === "Male anatomy");
  expect(maleView).toBeDefined();
  act(() => maleView?.click());

  expect(host.querySelector('[role="status"]')).toBeNull();
  expect(host.querySelector("img")?.getAttribute("src")).toMatch(/\/male-reproductive-anatomy\.webp$/);
  expect(host.textContent).toContain("Vas deferens (sperm duct)");
});
