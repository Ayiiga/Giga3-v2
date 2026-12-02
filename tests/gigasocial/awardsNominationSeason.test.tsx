/** @vitest-environment happy-dom */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Simulate } from "react-dom/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getFunctionName } from "convex/server";
import { AwardsNominateClient } from "../../web/components/gigasocial/awards/AwardsNominateClient";

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
const state = vi.hoisted(() => ({ token: "session", submit: vi.fn(async () => ({ status: "submitted" })), queries: [] as any[] }));
vi.mock("@/lib/auth", () => ({ getSessionToken: () => state.token }));
vi.mock("@/components/providers/ConvexAppShell", () => ({ ConvexAppShell: ({ children }: any) => children }));
vi.mock("../../web/node_modules/convex/dist/esm/react/index.js", () => ({
  useAction: () => vi.fn(),
  useMutation: () => state.submit,
  useQuery: (ref: any, args: any) => {
    const name = getFunctionName(ref); state.queries.push({ name, args });
    if (name.endsWith(":listPublicSeasons")) return [{ slug: "new-v2" }, { slug: "legacy" }];
    if (name.endsWith(":listMyNominations")) return [];
    if (name.endsWith(":getPublicSeason")) return args.slug === "legacy" ? { slug: "legacy", title: "Legacy season", nominationsOpen: true, votingRules: "Legacy rules", categories: [{ slug: "art", categoryId: "a", name: "Art" }] } : args.slug === "new-v2" ? { slug: "new-v2", title: "New campaign", nominationsOpen: false, categories: [] } : null;
    return undefined;
  },
}));
let root: Root; let host: HTMLDivElement;
function mount(search: string) {
  window.history.replaceState({}, "", `/gigasocial/awards/nominate/${search}`);
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
  act(() => root.render(createElement(AwardsNominateClient)));
}
afterEach(() => { act(() => root?.unmount()); host?.remove(); state.token = "session"; state.submit.mockClear(); state.queries = []; sessionStorage.clear(); });
describe("season-specific nominations", () => {
  it("submits to the chosen legacy season even when the newest campaign is closed", async () => {
    mount("?season=legacy");
    expect(host.textContent).toContain("Legacy rules");
    expect(host.textContent).not.toContain("Nominations are currently closed");
    const name = host.querySelector('input[maxlength="80"]')!;
    const biography = host.querySelector('textarea[maxlength="4000"]')!;
    act(() => { Simulate.change(name, { target: { value: "Creator Name" } } as any); Simulate.change(biography, { target: { value: "Original creative work and a sufficiently detailed biography for this nomination." } } as any); });
    const button = Array.from(host.querySelectorAll("button")).find(b => b.textContent === "Submit")!;
    expect(button.disabled).toBe(false);
    await act(async () => { button.click(); });
    expect(state.submit).toHaveBeenCalledWith(expect.objectContaining({ seasonSlug: "legacy", categorySlug: "art" }));
  });
  it("does not silently redirect an unknown season into a different campaign", () => {
    mount("?season=missing");
    expect(host.textContent).toContain("No published award season");
    expect(host.querySelector('button')).toBeNull();
  });
  it("preserves the selected season through sign-in", () => {
    state.token = ""; mount("?season=legacy");
    const link = host.querySelector("a")!;
    act(() => { link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); });
    expect(sessionStorage.getItem("giga3_post_login_next")).toBe("/gigasocial/awards/nominate/?season=legacy");
  });
});
