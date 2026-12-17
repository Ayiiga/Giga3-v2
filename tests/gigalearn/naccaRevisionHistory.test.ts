/** @vitest-environment happy-dom */
import { beforeEach, describe, expect, it } from "vitest";
import { setAuthSession } from "../../web/lib/auth";
import { curriculumHistoryKey, curriculumRevision, readCurriculumAnswers, recordCurriculumAnswer } from "../../web/lib/gigalearn/naccaRevisionHistory";
const token=(email:string)=>`giga3.v1.${Buffer.from(JSON.stringify({email})).toString("base64url")}.signature`;
const now=Date.parse("2026-12-17T12:00:00Z");
beforeEach(()=>localStorage.clear());
describe("curriculum revision history",()=>{
  it("schedules wrong answers now and correct answers after three days",()=>{
    const queue=curriculumRevision("housefly",[
      {mapping:"housefly",itemId:"housefly-1",selected:2,at:now},
      {mapping:"housefly",itemId:"housefly-2",selected:1,at:now},
    ],now);
    expect(queue.map(r=>[r.item.id,r.due])).toEqual([["housefly-2",true],["housefly-1",false]]);
    expect(queue[1]!.dueAt).toBe(now+3*86400000);
  });
  it("keeps latest answers, rejects invalid choices and isolates accounts",()=>{
    setAuthSession("alice@example.com",token("alice@example.com"));
    const alice=curriculumHistoryKey();
    recordCurriculumAnswer(alice,{mapping:"housefly",itemId:"housefly-1",selected:0,at:now});
    recordCurriculumAnswer(alice,{mapping:"housefly",itemId:"housefly-1",selected:2,at:now+1});
    recordCurriculumAnswer(alice,{mapping:"housefly",itemId:"housefly-1",selected:99,at:now+2});
    expect(readCurriculumAnswers()).toHaveLength(1);
    expect(readCurriculumAnswers()[0]!.selected).toBe(2);
    setAuthSession("bob@example.com",token("bob@example.com"));
    expect(readCurriculumAnswers(alice)).toEqual([]);
    recordCurriculumAnswer(alice,{mapping:"housefly",itemId:"housefly-2",selected:0,at:now});
    expect(readCurriculumAnswers()).toEqual([]);
    setAuthSession("alice@example.com",token("alice@example.com"));
    expect(readCurriculumAnswers()).toHaveLength(1);
  });
});

it("merges newer cross-device evidence and keeps the newest local answer", () => {
  const remote = [{itemId:"housefly-1",correct:true,at:now-1000}];
  expect(curriculumRevision("housefly",[],now,remote)[0]).toMatchObject({correct:true,due:false});
  const local=[{mapping:"housefly" as const,itemId:"housefly-1",selected:0,at:now}];
  expect(curriculumRevision("housefly",local,now,remote)[0]).toMatchObject({correct:false,due:true});
  expect(curriculumRevision("housefly",local,now,[{...remote[0]!,at:now}])[0]).toMatchObject({correct:true,due:false});
});

it("ignores malformed or unknown saved rows and keeps newest valid answers",()=>{
 const key=curriculumHistoryKey()!;
 localStorage.setItem(key,JSON.stringify([null,{itemId:"unknown",mapping:"housefly",selected:0,at:now},{itemId:"housefly-1",mapping:"housefly",selected:99,at:now},{itemId:"housefly-1",mapping:"housefly",selected:2,at:now-1},{itemId:"housefly-1",mapping:"housefly",selected:0,at:now-2}]));
 expect(readCurriculumAnswers()).toEqual([{itemId:"housefly-1",mapping:"housefly",selected:2,at:now-1}]);
});
