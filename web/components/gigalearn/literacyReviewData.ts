import { nextWorldReview, type WorldReview } from "@/lib/gigalearn/worldReview";

export const literacyPalette = [
 {name:"Ruby",bg:"#9f1239",light:"#fff1f2"},
 {name:"Violet",bg:"#6d28d9",light:"#f5f3ff"},
 {name:"Ocean",bg:"#075985",light:"#f0f9ff"},
 {name:"Emerald",bg:"#047857",light:"#ecfdf5"},
 {name:"Berry",bg:"#9d174d",light:"#fdf2f8"},
 {name:"Amber",bg:"#92400e",light:"#fffbeb"},
 {name:"Indigo",bg:"#3730a3",light:"#eef2ff"},
] as const;
type Question = {prompt:string; cue:string; options:readonly string[]; answer:number; hint:string; transfer:string; picture?:string};
const q=(prompt:string,cue:string,options:readonly string[],answer:number,hint:string,transfer:string,picture?:string):Question=>({prompt,cue,options,answer,hint,transfer,picture});
export const literacyReviewQuestions: readonly (readonly [Question,Question])[] = [
 [
 q("Which word begins with the same sound as sun?","Sun",["mango","spoon","dog"],1,"Listen for the hiss at the beginning of sun.","Find another word starting with that sound.","spoon"),
 q("Which word begins with the same sound as top?","Top",["table","pencil","nose"],0,"Listen for the short sound at the start of top.","Say a new word starting with that sound.","table"),
 ],
 [
 q("Which word begins with the same sound as mat?","Mat",["hen","rabbit","mango"],2,"Close your lips and hum the first sound.","Name something else with that beginning sound.","mango"),
 q("Which word begins with the same sound as red?","Red",["dog","rabbit","cat"],1,"Listen to the first sound in red.","Say a sentence using your answer.","rabbit"),
 ],
 [
 q("Which word begins with the same sound as fan?","Fan",["fork","ball","goat"],0,"Let air pass gently between your upper teeth and lower lip.","Find a safe object with the same beginning sound.","fork"),
 q("Which word begins with the same sound as bat?","Bat",["cup","lion","ball"],2,"Listen to the sound made when your lips open.","Make a sentence with your answer.","ball"),
 ],
 [
 q("Which word has the same vowel sound as rain?","Rain",["ran","boat","train"],2,"Say rain and ran slowly. Compare the middle sounds.","Make another word that rhymes with rain."),
 q("Which word has the same vowel sound as goat?","Goat",["boat","got","cat"],0,"Listen to the vowel in goat, not the first letter.","Draw an object with that vowel sound."),
 ],
 [
 q("Which word ends with the same sound as wing?","Wing",["win","ring","wet"],1,"Listen for the final sound, not the letter n on its own.","Invent a rhyme for ring."),
 q("Which word has the same vowel sound as book?","Book",["boot","back","look"],2,"Listen to the short vowel in book.","Say a sentence using your answer.","book"),
 ],
 [
 q("Which word begins with the same sound as ship?","Ship",["sheep","chair","sip"],0,"Listen to the quiet shushing sound.","Find another word beginning with sh.","sheep"),
 q("Which word begins with the same sound as chin?","Chin",["thin","chair","sheep"],1,"Listen for ch at the beginning.","Say two more words beginning with ch.","chair"),
 ],
 [
 q("Which word has the same vowel sound as coin?","Coin",["cone","can","join"],2,"Say coin and cone slowly. Compare the vowel sounds.","Tell a short story about a pretend coin."),
 q("Which word has the same vowel sound as cloud?","Cloud",["out","cold","lid"],0,"Listen for the vowel in cloud.","Find another word that rhymes with out."),
 ],
];

const key=(owner:string,group:number)=>"giga3_gigalearn_literacy_review:v1:"+encodeURIComponent(owner)+":"+group;
export function loadLiteracyReview(owner:string,group:number):WorldReview|null{
 try{
 const raw=localStorage.getItem(key(owner,group));if(!raw)return null;
 const r:WorldReview=JSON.parse(raw);
 return r&&Number.isInteger(r.stage)&&r.stage>=-1&&r.stage<=4&&Number.isFinite(r.dueAt)&&(r.nextVariant===0||r.nextVariant===1)?r:null;
 }catch{return null;}
}
export function saveLiteracyReview(owner:string,group:number,review:WorldReview):boolean{
 try{localStorage.setItem(key(owner,group),JSON.stringify(review));return true;}catch{return false;}
}
export function advanceLiteracyReview(previous:WorldReview|null,correct:boolean,usedHint:boolean,now=Date.now()){
 return nextWorldReview(previous,{correct,usedHint},now);
}
export function recommendLiteracyGroup(reviews:readonly (WorldReview|null)[],now=Date.now()):number|null{
 const due=reviews.findIndex(r=>r!==null&&r.dueAt<=now);
 if(due>=0)return due;
 const fresh=reviews.findIndex(r=>r===null);
 return fresh>=0?fresh:null;
}
