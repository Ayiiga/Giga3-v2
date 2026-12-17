/** @vitest-environment edge-runtime */
/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { beforeAll, describe, expect, it } from "vitest";
import { api } from "../../convex/_generated/api";
import { createSessionToken } from "../../convex/sessionAuth";
import schema from "../../convex/schema";
const modules=import.meta.glob("../../convex/**/*.*s");
beforeAll(()=>{process.env.SESSION_SIGNING_SECRET="test-curriculum-sync-secret-not-production";});
describe("authenticated curriculum progress",()=>{
  it("grades selected answers, isolates accounts and rejects forged legacy writes",async()=>{
    const t=convexTest(schema,modules);
    const alice=await createSessionToken("curriculum-alice@example.com");
    const bob=await createSessionToken("curriculum-bob@example.com");
    const at=Date.now()-1000;
    const sync=(sessionToken:string,selected:number,time=at)=>t.mutation(api.gigaLearnProgress.syncCurriculumAnswers,{sessionToken,answers:[{itemId:"housefly-1",selected,at:time}]});
    expect(await sync(alice,2)).toEqual({saved:1});
    expect(await sync(alice,0,at-1000)).toEqual({saved:0});
    expect(await sync(alice,2)).toEqual({saved:0});
    const list=(sessionToken:string)=>t.query(api.gigaLearnProgress.listCurriculumAnswers,{sessionToken,mapping:"housefly"});
    expect(await list(alice)).toEqual([{itemId:"housefly-1",correct:true,at}]);
    expect(await list(bob)).toEqual([]);
    expect(await sync(alice,99,at+1)).toEqual({saved:0});
    expect(await sync(alice,0,at+1)).toEqual({saved:1});
    expect(await list(alice)).toEqual([{itemId:"housefly-1",correct:false,at:at+1}]);
    await expect(t.mutation(api.gigaLearnProgress.recordAssessment,{sessionToken:alice,topicKey:"nacca-item-v1/housefly-1",score:100})).rejects.toThrow();
  });
});

it("does not let item-level evidence displace general topic progress",async()=>{
  const t=convexTest(schema,modules);
  const sessionToken=await createSessionToken("curriculum-dashboard@example.com");
  await t.mutation(api.gigaLearnProgress.recordAssessment,{sessionToken,topicKey:"science/water",score:80});
  await t.mutation(api.gigaLearnProgress.syncCurriculumAnswers,{sessionToken,answers:[{itemId:"housefly-1",selected:2,at:Date.now()}]});
  const topics=await t.query(api.gigaLearnProgress.listProgress,{sessionToken,limit:1});
  expect(topics.map(x=>[x.topicKey,x.lastScore])).toEqual([["science/water",80]]);
  expect(await t.query(api.gigaLearnProgress.listCurriculumAnswers,{sessionToken,mapping:"housefly"})).toHaveLength(1);
});
