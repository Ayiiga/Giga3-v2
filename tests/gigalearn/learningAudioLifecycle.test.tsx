// @vitest-environment happy-dom
import { fireEvent, within } from "@testing-library/dom";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { FoundationReading } from "../../web/components/gigalearn/FoundationReading";
import { FoundationPractical } from "../../web/components/gigalearn/FoundationPracticals";
import { writeVoiceLanguageId } from "../../web/lib/chat/voiceLanguagePreference";
import { useDiscoveryAudio } from "../../web/components/gigalearn/DiscoveryPictureLesson";

const { speak, stop } = vi.hoisted(() => ({
  speak: vi.fn<(args: { text: string; voiceId?: string; onEnd?: () => void; onError?: () => void; onCancel?: () => void }) => Promise<boolean>>(),
  stop: vi.fn(),
}));
vi.mock("@/lib/gigalearn/speechSynthesis", () => ({
  speakWithGigaLearnVoice: speak, stopGigaLearnVoice: stop,
}));

function mount() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  return { root, screen: within(host), dispose: () => { act(() => root.unmount()); host.remove(); } };
}

afterEach(() => { vi.resetAllMocks(); localStorage.clear(); vi.unstubAllGlobals(); });

it("retains the reading request until completion, and stops on exit", async () => {
  speak.mockResolvedValue(true);
  const { root, screen, dispose } = mount();
  try {
    await act(async () => root.render(<FoundationReading />));
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Read the story aloud" })));
    expect(screen.getByRole("button", { name: "Stop reading" })).toBeTruthy();
    const first = speak.mock.calls[0]![0];
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Stop reading" })));
    expect(stop).toHaveBeenCalledTimes(1);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Read the story aloud" })));
    act(() => first.onEnd?.());
    expect(screen.getByRole("button", { name: "Stop reading" })).toBeTruthy();
    act(() => speak.mock.calls[1]![0].onEnd?.());
    expect(screen.getByRole("button", { name: "Read the story aloud" })).toBeTruthy();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Read the story aloud" })));
  } finally { dispose(); }
  expect(stop).toHaveBeenCalledTimes(2);
});

it("cancels old phonics or rhyme audio when switching activity", async () => {
  speak.mockResolvedValue(true);
  const { root, screen, dispose } = mount();
  try {
    await act(async () => root.render(<FoundationPractical activity="rhyme" />));
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Hear the words" })));
    await act(async () => root.render(<FoundationPractical activity="phonics" />));
    expect(stop).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Which word starts with the same sound as moon?")).toBeTruthy();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Hear the words" })));
  } finally { dispose(); }
  expect(stop).toHaveBeenCalledTimes(2);
});

it("keeps phonics audio stoppable through playback and cancels on the next round", async () => {
  speak.mockResolvedValue(true);
  const { root, screen, dispose } = mount();
  try {
    const tap = (name: string) => act(async () => fireEvent.click(screen.getByRole("button", { name })));
    await act(async () => root.render(<FoundationPractical activity="phonics" />));
    await tap("Hear the words");
    expect(speak.mock.calls[0]?.[0].text).toBe("Moon. cup. mango. book.");
    await tap("Stop audio");
    expect(stop).toHaveBeenCalledTimes(1);
    await tap("Hear the words");
    const previous = speak.mock.calls[1]![0];
    await tap("mango");
    await tap("Next words");
    expect(stop).toHaveBeenCalledTimes(2);
    await tap("Hear the words");
    expect(speak.mock.calls[2]?.[0].text).toBe("Sock. sun. bag. pot.");
    act(() => previous.onError?.());
    expect(screen.getByRole("button", { name: "Stop audio" })).toBeTruthy();
    act(() => speak.mock.calls[2]![0].onEnd?.());
    expect(screen.getByRole("button", { name: "Hear the words" })).toBeTruthy();
  } finally { dispose(); }
});

it("speaks the learner’s sentence and stops when editing or changing activities", async () => {
  speak.mockResolvedValue(true);
  const { root, screen, dispose } = mount();
  try {
    const tap = (name: string) => act(async () => fireEvent.click(screen.getByRole("button", { name })));
    await act(async () => root.render(<FoundationPractical activity="sentence" />));
    for (const word of ["Mansa", "counts", "mangoes."]) await tap(word);
    await tap("Hear my sentence");
    expect(speak.mock.calls[0]?.[0].text).toBe("Mansa counts mangoes.");
    expect(screen.getByRole("button", { name: "Stop sentence" })).toBeTruthy();
    await tap("Undo word");
    expect(stop).toHaveBeenCalledTimes(1);
    await tap("mangoes.");
    await tap("Hear my sentence");
    act(() => speak.mock.calls[1]![0].onEnd?.());
    expect(screen.getByRole("button", { name: "Hear my sentence" })).toBeTruthy();
    await tap("Hear my sentence");
    await tap("Check sentence");
    await tap("Next sentence");
    expect(stop).toHaveBeenCalledTimes(2);
    for (const word of ["Kofi", "opens", "the", "bag."]) await tap(word);
    await tap("Hear my sentence");
    await act(async () => root.render(<FoundationPractical activity="phonics" />));
    expect(stop).toHaveBeenCalledTimes(3);
  } finally { dispose(); }
});

it("cancels reading during setup and ignores its late result", async () => {
  let resolveOld: (queued: boolean) => void = () => {};
  speak.mockImplementationOnce(() => new Promise((resolve) => { resolveOld = resolve; }));
  speak.mockResolvedValue(true);
  const { root, screen, dispose } = mount();
  try {
    const tap = (name: string) => act(async () => fireEvent.click(screen.getByRole("button", { name })));
    await act(async () => root.render(<FoundationReading />));
    await tap("Read the story aloud");
    await tap("Stop reading");
    await tap("Read the story aloud");
    await act(async () => resolveOld(false));
    expect(screen.getByRole("button", { name: "Stop reading" })).toBeTruthy();
    act(() => speak.mock.calls[1]![0].onError?.());
    expect(screen.getByText(/Audio is unavailable/)).toBeTruthy();
    expect(stop).toHaveBeenCalledTimes(1);
  } finally { dispose(); }
});

it("retains Discovery media until ended and ignores stale errors after switching", async () => {
  // Exercise the bundled-clip path explicitly now that the default is a speech profile.
  writeVoiceLanguageId("english-british");
  const players: FakeAudio[] = [];
  class FakeAudio {
    onended: (() => void) | null = null;
    onerror: (() => void) | null = null;
    pause = vi.fn();
    load = vi.fn();
    removeAttribute = vi.fn();
    play = vi.fn(async () => {});
    constructor(public src: string) { players.push(this); }
  }
  vi.stubGlobal("Audio", FakeAudio);
  function Probe() {
    const { play, stop: stopAudio, audioError } = useDiscoveryAudio();
    return <><button onClick={() => play("mango", "Mango")}>Mango</button><button onClick={() => play("orange", "Orange")}>Orange</button><button onClick={stopAudio}>Stop</button>{audioError && <p>Error</p>}</>;
  }
  const { root, screen, dispose } = mount();
  try {
    await act(async () => root.render(<Probe />));
    await act(async () => fireEvent.click(screen.getByText("Mango")));
    expect(players[0]!.pause).not.toHaveBeenCalled();
    const staleError = players[0]!.onerror;
    await act(async () => fireEvent.click(screen.getByText("Orange")));
    expect(players[0]!.pause).toHaveBeenCalledTimes(1);
    act(() => staleError?.());
    expect(screen.queryByText("Error")).toBeNull();
    expect(players[1]!.pause).not.toHaveBeenCalled();
    act(() => players[1]!.onended?.());
    expect(players[1]!.pause).toHaveBeenCalledTimes(1);
    await act(async () => fireEvent.click(screen.getByText("Mango")));
  } finally { dispose(); }
  expect(players[2]!.pause).toHaveBeenCalledTimes(1);
});

it("uses the Discovery voice preference and falls back to the offline clip after playback fails", async () => {
  const makeAudio = vi.fn(function (this: { play: () => Promise<void>; pause: () => void; removeAttribute: () => void; load: () => void }) {
    this.play = async () => {};
    this.pause = vi.fn();
    this.removeAttribute = vi.fn();
    this.load = vi.fn();
  });
  vi.stubGlobal("Audio", makeAudio);
  writeVoiceLanguageId("english-african-female");
  speak.mockResolvedValue(true);
  function Probe() {
    const { play } = useDiscoveryAudio();
    return <button onClick={() => play("mango", "Mango")}>Mango</button>;
  }
  const { root, screen, dispose } = mount();
  try {
    await act(async () => root.render(<Probe />));
    await act(async () => fireEvent.click(screen.getByText("Mango")));
    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: "Mango", voiceId: "english-african-female" }));
    expect(makeAudio).not.toHaveBeenCalled();
    const first = speak.mock.calls[0]![0];
    await act(async () => fireEvent.click(screen.getByText("Mango")));
    expect(stop).toHaveBeenCalledTimes(1);
    act(() => first.onError?.());
    expect(makeAudio).not.toHaveBeenCalled();
    act(() => speak.mock.calls[1]![0].onError?.());
    expect(makeAudio).toHaveBeenCalledWith("/gigalearn/activities/discovery/mango.mp3");
  } finally { dispose(); }
});
