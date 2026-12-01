// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { fireEvent, within } from "@testing-library/dom";
import { expect, it, vi } from "vitest";
import { DiscoveryPlay } from "../../web/components/gigalearn/DiscoveryPlay";
vi.mock("../../web/components/gigalearn/DiscoveryPictureLesson",()=>({useDiscoveryAudio:()=>({play:vi.fn(),stop:vi.fn(),audioError:false})}));
it("enlarges the fruit choices without resetting the current game",async()=>{
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
 const host=document.body.appendChild(document.createElement("div"));
 const root=createRoot(host);
 const screen=within(host);
 try{
 await act(async()=>root.render(<DiscoveryPlay onPractise={()=>{}}/>));
 const tap=async(name:string)=>act(async()=>fireEvent.click(screen.getByRole("button",{name})));
 await tap("Larger pictures");
 expect(host.querySelector(".gigalearn-fruit-finder")?.getAttribute("data-expanded")).toBe("true");
 await tap("Orange");
 expect(screen.getByText("Well spotted! Orange.")).toBeTruthy();
 await tap("Smaller pictures");
 expect(host.querySelector(".gigalearn-fruit-finder")?.getAttribute("data-expanded")).toBe("false");
 expect(screen.getByText("Well spotted! Orange.")).toBeTruthy();
 await tap("Find the next fruit");
 expect(screen.getByText(/Fruit 2 of 5/)).toBeTruthy();
 }finally{act(()=>root.unmount());host.remove();vi.unstubAllGlobals();}
});
