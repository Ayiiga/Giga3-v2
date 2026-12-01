// @vitest-environment happy-dom
import {afterEach,describe,expect,it} from "vitest";
import {GIGA_CHAT_VOICES,GIGA_VOICE_LANG,isExplicitEnglishVoice} from "../../web/lib/speech/gigaVoiceProfiles";
import {resolveBrowserVoiceForId} from "../../web/lib/chat/gigaVoice";
import {resolveBrowserVoiceForProfile,resolvePronunciationParts} from "../../web/lib/gigalearn/speechSynthesis";
import {buildVoiceSamplePlan} from "../../web/lib/gigalearn/pronunciation";
import {readVoiceLanguageId,writeVoiceLanguageId} from "../../web/lib/chat/voiceLanguagePreference";
const voice=(name:string,lang:string)=>({name,lang,voiceURI:name,localService:true,default:false} as SpeechSynthesisVoice);
afterEach(()=>localStorage.clear());
describe("African English voice preferences",()=>{
 it("exposes both profiles, prefers Ghana, and preserves existing saved choices",()=>{
 for(const id of ["english-african-female","english-african-male"]){
 expect(GIGA_CHAT_VOICES.some(v=>v.id===id)).toBe(true);
 expect(isExplicitEnglishVoice(id)).toBe(true);
 expect(GIGA_VOICE_LANG[id].primary).toBe("en-GH");
 }
 expect(readVoiceLanguageId()).toBe("english-african-female");
 writeVoiceLanguageId("english-british-male");
 expect(readVoiceLanguageId()).toBe("english-british-male");
 });
 it("selects distinct installed male and female African English voices for chat and learning",()=>{
 const voices=[voice("Serena Natural","en-GB"),voice("Daniel Enhanced","en-GB"),voice("Abeo Neural","en-NG"),voice("Ezinne Neural","en-NG")];
 for(const [id,name] of [["english-african-female","Ezinne Neural"],["english-african-male","Abeo Neural"]]){
 expect(resolveBrowserVoiceForId(voices,id).voice?.name).toBe(name);
 expect(resolveBrowserVoiceForProfile(voices,id).voice?.name).toBe(name);
 expect(resolvePronunciationParts(voices,buildVoiceSamplePlan(id))[0].voice?.name).toBe(name);
 }
 writeVoiceLanguageId("english-african-male");
 expect(resolvePronunciationParts(voices,[{text:"Hello",voiceId:"english"}])[0].voice?.name).toBe("Abeo Neural");
 });
 it("exhausts local African English before a recognized-gender British fallback",()=>{
 const gh=voice("English Ghana","en-GH");
 const gbFemale=voice("Serena Natural","en-GB");
 const gbMale=voice("Daniel Enhanced","en-GB");
 for(const id of ["english-african-female","english-african-male"]){
 expect(resolveBrowserVoiceForId([gbFemale,gbMale,gh],id).voice).toBe(gh);
 expect(resolveBrowserVoiceForProfile([gbFemale,gbMale,gh],id).voice).toBe(gh);
 }
 const remote={...gh,localService:false};
 expect(resolveBrowserVoiceForId([remote,gbFemale],"english-african-female").voice).toBe(gbFemale);
 });
 it("migrates the retired automatic preference for existing users",()=>{
 localStorage.setItem("giga3_voice_language_id","english-british");
 expect(readVoiceLanguageId()).toBe("english-african-female");
 expect(localStorage.getItem("giga3_voice_language_id")).toBe("english-african-female");
 writeVoiceLanguageId("english-british");
 expect(readVoiceLanguageId()).toBe("english-african-female");
 const gh=voice("English Ghana","en-GH");
 const uk=voice("Serena Natural","en-GB");
 expect(resolveBrowserVoiceForId([uk,gh]).voice).toBe(gh);
 expect(resolveBrowserVoiceForId([uk,gh],"english-british").voice).toBe(gh);
 expect(resolveBrowserVoiceForProfile([uk,gh],"english").voice).toBe(gh);
 });
 it("uses available English fallback without changing its language tag",()=>{
 const v=voice("English US","en-US");
 expect(resolveBrowserVoiceForId([v],"english-african-female").lang).toBe("en-US");
 expect(resolveBrowserVoiceForProfile([v],"english-african-male").voice).toBe(v);
 });
});
