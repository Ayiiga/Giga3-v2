// @vitest-environment happy-dom
import { fireEvent, within } from "@testing-library/dom";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { LiteracyStudio } from "../../web/components/gigalearn/LiteracyStudio";
const { speak, stop } = vi.hoisted(()=>({speak:vi.fn(async (_args: {text:string})=>true),stop:vi.fn()}));
vi.mock("@/lib/gigalearn/speechSynthesis",()=>({speakWithGigaLearnVoice:speak,stopGigaLearnVoice:stop}));
afterEach(()=>{vi.resetAllMocks();vi.unstubAllGlobals();});
it("switches readers, stops narration and gives comprehension feedback",async()=>{
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
 speak.mockResolvedValue(true);
 const host=document.body.appendChild(document.createElement("div"));const root=createRoot(host);const screen=within(host);
 const tap=(name:string)=>act(async()=>fireEvent.click(screen.getByRole("button",{name})));
 try{
 await act(async()=>root.render(<LiteracyStudio/>));
 await tap("Hear story");
 expect(screen.getByRole("button",{name:"Stop reading"})).toBeTruthy();
 await tap("2");
 expect(stop).toHaveBeenCalledTimes(1);
 await tap("Pink");
 expect(screen.getByText(/Read the story again/)).toBeTruthy();
 await tap("Red");
 expect(screen.getByText(/Well done!/)).toBeTruthy();
 await tap("Sound boxes");
 await tap("2");
 expect(screen.getByText(/Try again with your partner/)).toBeTruthy();
 await tap("3");
 expect(screen.getByRole("button",{name:"Next round"})).toBeTruthy();
 await tap("Next round");
 expect(screen.getByText(/How many sounds are in ship/)).toBeTruthy();
 await tap("Word transformation");
 await tap("i");
 expect(screen.getByText(/Your word: sit/)).toBeTruthy();
 await tap("Finger tracing");
 expect(screen.getByRole("img",{name:"Trace letter s"})).toBeTruthy();
 await act(async()=>fireEvent.change(screen.getByRole("combobox"),{target:{value:"b"}}));
 expect(screen.getByRole("img",{name:"Trace letter b"})).toBeTruthy();
 }finally{act(()=>root.unmount());host.remove();}
});
