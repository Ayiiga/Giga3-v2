import { describe, expect, it } from "vitest";
import { naccaPilotStandards, type PilotKey } from "../../web/lib/gigalearn/naccaPilot";
import { subjectDiagnosticItems, subjectDiagnosticSummary } from "../../web/lib/gigalearn/naccaSubjectDiagnostic";
import { guidedCurriculumTasks } from "../../web/lib/gigalearn/naccaGuidedTasks";

describe("subject-wide curriculum diagnostic",()=>{
  it("samples every available indicator for the selected grade and subject exactly once",()=>{
    const all=Object.keys(naccaPilotStandards) as PilotKey[];
    const expected=all.filter(key=>naccaPilotStandards[key].level==="Basic 7"&&naccaPilotStandards[key].subject==="Science");
    const items=subjectDiagnosticItems("Basic 7","Science");
    expect(items.map(item=>item.mapping)).toEqual(expected);
    expect(new Set(items.map(item=>item.id)).size).toBe(items.length);
    expect(subjectDiagnosticItems("Basic 7","Unknown subject")).toEqual([]);
  });
  it("does not grade unanswered or invalid selections",()=>{
    const items=subjectDiagnosticItems("SHS 1","Mathematics");
    expect(items).toHaveLength(2);
    const summary=subjectDiagnosticSummary(items,{[items[0]!.id]:items[0]!.answer,[items[1]!.id]:99});
    expect(summary.map(row=>[row.answered,row.correct])).toEqual([[true,true],[false,false]]);
  });
  it("keeps teacher-observed activities linked to known indicators",()=>{
    expect(guidedCurriculumTasks).toHaveLength(320);
    for(const task of guidedCurriculumTasks){
      expect(naccaPilotStandards[task.mapping].source).toContain("#page=");
      expect(task.instructions.length).toBeGreaterThan(1);
      expect(task.observation.length).toBeGreaterThan(1);
    }
  });
});

it("screens all eleven available SHS3 General Science mappings",()=>{
  expect(subjectDiagnosticItems("SHS 3","General Science")).toHaveLength(11);
});

it("screens all seventeen currently available Basic 7 Computing indicators",()=>{
 expect(subjectDiagnosticItems("Basic 7","Computing")).toHaveLength(17);
});

it("screens available Basic 8 and 9 Computing indicators separately",()=>{
 expect(subjectDiagnosticItems("Basic 8","Computing")).toHaveLength(7);
 expect(subjectDiagnosticItems("Basic 9","Computing")).toHaveLength(10);
});

it("screens the five available Basic 7 RME indicators",()=>{
 expect(subjectDiagnosticItems("Basic 7","Religious and Moral Education")).toHaveLength(5);
});

it("keeps teacher-observed oral and creative KG activities within the matching grade",()=>{
 expect(subjectDiagnosticItems("KG 1","Integrated KG curriculum")).toHaveLength(5);
 expect(subjectDiagnosticItems("KG 2","Integrated KG curriculum")).toHaveLength(8);
});

it("screens twenty-one available Basic 4 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 4","Science")).toHaveLength(21);});

it("screens the twenty-one mapped Basic 5 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 5","Science")).toHaveLength(21);});

it("screens the twenty-four mapped Basic 6 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 6","Science")).toHaveLength(24);});

it("screens 31 currently mapped Basic 7 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 7","Science")).toHaveLength(31);});

it("screens thirty-five available Basic 8 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 8","Science")).toHaveLength(35);});

it("screens twenty-two available Basic 9 Science indicators",()=>{expect(subjectDiagnosticItems("Basic 9","Science")).toHaveLength(22);});

it("screens the newly mapped primary grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 1","Science")).toHaveLength(8);expect(subjectDiagnosticItems("Basic 2","Science")).toHaveLength(4);expect(subjectDiagnosticItems("Basic 3","Science")).toHaveLength(5);expect(subjectDiagnosticItems("Basic 4","Mathematics")).toHaveLength(9);});

it("screens the new subject coverage",()=>{expect(subjectDiagnosticItems("Basic 7","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 8","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 9","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 8","Mathematics")).toHaveLength(3);expect(subjectDiagnosticItems("Basic 8","Religious and Moral Education")).toHaveLength(3);expect(subjectDiagnosticItems("SHS 1","English Language")).toHaveLength(3);});

it("includes new grade-subject diagnostic groups",()=>{expect(subjectDiagnosticItems("Basic 4","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 1","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 4","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 1","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 2","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 3","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 4","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 9","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","General Science")).toHaveLength(1);});

it("screens new French and SHS elective groups",()=>{expect(subjectDiagnosticItems("Basic 4","French")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","French")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","French")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Government")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Government")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Government")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Biology")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Biology")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Biology")).toHaveLength(1);});

it("screens all newly mapped Physics grade groups and Basic 9 Mathematics",()=>{expect(subjectDiagnosticItems("SHS 1","Physics")).toHaveLength(4);expect(subjectDiagnosticItems("SHS 2","Physics")).toHaveLength(3);expect(subjectDiagnosticItems("SHS 3","Physics")).toHaveLength(3);expect(subjectDiagnosticItems("Basic 9","Mathematics")).toHaveLength(1);});

it("screens nine newly mapped grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 7","Creative Arts and Design")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 8","Creative Arts and Design")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 9","Creative Arts and Design")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 7","French")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 8","French")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 9","French")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","History")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","History")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","History")).toHaveLength(1);});

it("screens seven new grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 1","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 2","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 4","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 7","Physical and Health Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 8","Physical and Health Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 2","Religious and Moral Education")).toHaveLength(1);});

it("screens five additional primary grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 3","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","Physical Education")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","History")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 3","Religious and Moral Education")).toHaveLength(1);});

it("screens new senior English grade groups",()=>{expect(subjectDiagnosticItems("SHS 2","English Language")).toHaveLength(2);expect(subjectDiagnosticItems("SHS 3","English Language")).toHaveLength(1);});

it("screens eight newly mapped senior subject groups",()=>{expect(subjectDiagnosticItems("SHS 1","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Social Studies")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Computing")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","ICT")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","ICT")).toHaveLength(1);});

it("screens six new grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 4","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 5","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 6","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Economics")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Economics")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Economics")).toHaveLength(1);});

it("screens the four new grade-subject groups",()=>{expect(subjectDiagnosticItems("Basic 1","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 2","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 3","Creative Arts")).toHaveLength(1);expect(subjectDiagnosticItems("Basic 9","Physical and Health Education")).toHaveLength(2);});

it("screens Additional Mathematics separately from Mathematics",()=>{expect(subjectDiagnosticItems("SHS 1","Additional Mathematics")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Additional Mathematics")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Additional Mathematics")).toHaveLength(1);});

it("screens six separate agricultural grade-subject groups",()=>{expect(subjectDiagnosticItems("SHS 1","Agricultural Science")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Agricultural Science")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Agricultural Science")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Agriculture")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Agriculture")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Agriculture")).toHaveLength(1);});

it("screens SHS3 ICT",()=>{expect(subjectDiagnosticItems("SHS 3","ICT")).toHaveLength(1);});

it("screens senior literature and RME across all three grades",()=>{expect(subjectDiagnosticItems("SHS 1","Literature in English")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Literature in English")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Literature in English")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 1","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 2","Religious and Moral Education")).toHaveLength(1);expect(subjectDiagnosticItems("SHS 3","Religious and Moral Education")).toHaveLength(1);});
