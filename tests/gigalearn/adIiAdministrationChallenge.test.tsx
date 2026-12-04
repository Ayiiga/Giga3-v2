// @vitest-environment happy-dom

import { getQueriesForElement, within } from "@testing-library/dom";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, expect, it } from "vitest";
import { AdIiAdministrationChallenge } from "../../web/components/gigalearn/exam/AdIiAdministrationChallenge";
import { AD_II_ADMINISTRATION_QUESTIONS as questions } from "../../web/lib/gigalearn/examPractice/adIiAdministrationChallenge";

let root: Root | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
});

it("withholds feedback until all ten answers are submitted, then scores the final selections", () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  act(() => root?.render(<AdIiAdministrationChallenge />));
  const screen = getQueriesForElement(container);
  const groups = screen.getAllByRole("group");
  const submit = screen.getByRole<HTMLButtonElement>("button", { name: "Submit answers" });
  const first = questions[0];

  expect(groups).toHaveLength(10);
  expect(new Set(questions.map((question) => question.id)).size).toBe(10);
  expect(submit.disabled).toBe(true);

  for (const [index, question] of questions.entries()) {
    act(() => within(groups[index]).getByRole("radio", {
      name: `${question.correct}. ${question.options[question.correct]}`,
    }).click());
  }
  act(() => within(groups[0]).getByRole("radio", { name: `A. ${first.options.A}` }).click());

  expect(submit.disabled).toBe(false);
  expect(screen.queryByText(first.explanation)).toBeNull();
  expect(screen.queryByRole("link", { name: first.source.label })).toBeNull();

  act(() => submit.click());
  expect(screen.getByRole("heading", { name: "You scored 9 out of 10" })).toBeTruthy();
  expect(screen.getByText("Review GES administration.")).toBeTruthy();
  expect(screen.getByText(first.explanation)).toBeTruthy();
  expect(screen.getByRole("link", { name: first.source.label }).getAttribute("href")).toBe(first.source.href);

  act(() => screen.getByRole("button", { name: "Practise again" }).click());
  expect(screen.getByText("0 of 10 answered")).toBeTruthy();
  expect(screen.queryByText(first.explanation)).toBeNull();
});
