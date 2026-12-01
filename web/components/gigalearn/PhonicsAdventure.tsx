"use client";

import { useState } from "react";
import { useFoundationNarration } from "./useFoundationNarration";
import { phonicsGroups, phonicsPicture, trickyWords, creativeProjects, type SoundCard } from "./phonicsAdventureData";
import { LearningAward } from "./LearningAward";
import { LiteracyStudio } from "./LiteracyStudio";

const control = "gigalearn-control px-3 py-2 min-h-12";
const primary = control + " gigalearn-control--primary";
const panel = "space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6";
type World = keyof typeof creativeProjects;

function SoundLesson({ sound }: { sound: SoundCard }) {
  const narration = useFoundationNarration();
  const [stage, setStage] = useState<"explore" | "listen" | "build" | "create">("explore");
  const [choice, setChoice] = useState<string | null>(null);
  const [built, setBuilt] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const picture = phonicsPicture(sound.pictureId);
  const letters = [...sound.practice];
  const tiles = letters.map((letter, index) => ({letter, index})).reverse();
  const word = built.map(index => letters[index]).join("");
  const choices = sound.id.length % 2 === 0 ? [sound.example, sound.contrast] : [sound.contrast, sound.example];
  function change(next: typeof stage) { narration.stop(); setStage(next); }
  const audio = (text: string, label: string) => <button type="button" className={primary} onClick={() => void narration.toggle(text)}>{narration.playing ? "Stop audio" : label}</button>;
  return <section className={panel} aria-label="Sound adventure">
    <div className="flex items-center justify-between gap-2">
      <p className="text-sm font-semibold">Listen • Explore • Build • Create</p>
      <span className="rounded-2xl bg-violet-100 px-4 py-2 text-3xl font-bold text-violet-900">{sound.letters}</span>
    </div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Choose lesson activity">
      {(["explore","listen","build","create"] as const).map(item => <button type="button" key={item} className={control + " capitalize"} aria-pressed={stage === item} onClick={() => change(item)}>{item}</button>)}
    </div>
    {stage === "explore" && <>
      {picture ? <img className="mx-auto h-[54svh] max-h-[32rem] min-h-48 w-full rounded-2xl object-contain" src={picture.image} alt={picture.name} width={768} height={768} /> : <div className="grid min-h-48 place-items-center rounded-2xl bg-violet-100 text-7xl font-bold text-violet-900">{sound.letters}</div>}
      <h4 className="text-center text-3xl font-bold">{sound.example}</h4>
      <p>{sound.cue} Practise with your teacher or caregiver.</p>
      {audio(sound.example + ". " + sound.cue, "Hear word and instruction")}
      <p className="text-sm text-muted">The device reads words and instructions aloud. Ask an adult to model the isolated sound.</p>
      <button type="button" className={control} onClick={() => change("listen")}>Try listening</button>
    </>}
    {stage === "listen" && <>
      <h4 className="text-xl font-bold">Listen for the target sound</h4>
      <p>Ask a partner to model the sound represented by {sound.letters}, as in the word you just explored. Which word matches it?</p>
      {audio(choices.join(". "), "Hear both words")}
      <div className="grid grid-cols-2 gap-2">{choices.map(option => <button type="button" className={control + " gigalearn-control--choice"} key={option} aria-pressed={choice === option} onClick={() => setChoice(option)}>{option}</button>)}</div>
      <p role="status">{choice === null ? "" : choice === sound.example ? "Well done! Say the matching word again with your partner." : "Try again. Listen to both words slowly with your partner."}</p>
      {choice === sound.example && <button type="button" className={control} onClick={() => change("build")}>Build a word</button>}
    </>}
    {stage === "build" && <>
      <h4 className="text-xl font-bold">Build a spelling</h4>
      <p>Listen to the word, then tap letters in order. Ask an adult to help if this spelling is new.</p>
      {audio(sound.practice, "Hear the word")}
      <p className="min-h-16 rounded-xl border border-border p-3 text-center text-3xl tracking-widest" aria-live="polite">{word || "…"}</p>
      <div className="flex flex-wrap gap-2">{tiles.map(({letter,index}) => <button type="button" className={control + " min-w-12 text-2xl"} key={index} disabled={built.includes(index)} onClick={() => {setBuilt(old => [...old,index]);setChecked(false);}}>{letter}</button>)}</div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={control} disabled={!built.length} onClick={() => {setBuilt(old => old.slice(0,-1));setChecked(false);}}>Undo</button>
        <button type="button" className={primary} disabled={built.length !== letters.length} onClick={() => setChecked(true)}>Check spelling</button>
        <button type="button" className={control} onClick={() => {setBuilt([]);setChecked(false);}}>Start again</button>
      </div>
      {checked && <p role="status">{word === sound.practice ? "Excellent spelling! Read it to a partner." : "Not yet. Listen again, undo letters or start again."}</p>}
      {checked && word === sound.practice && <><LearningAward title="Word Builder" detail="You assembled this spelling." tone="pink" /><button type="button" className={control} onClick={() => change("create")}>Create something</button></>}
    </>}
    {stage === "create" && <>
      <h4 className="text-xl font-bold">Your turn to create</h4>
      <p>Find a safe object or think of another word that shares the target sound. Draw it on paper, label it with help and tell a partner a short story about it.</p>
      <p className="font-semibold">Explain: where do you hear the sound in your word?</p>
      <p>There can be many good answers. Ask your partner for a new idea. Take a screen break while you create.</p>
      <button type="button" className={control} onClick={() => change("explore")}>Explore again</button>
    </>}
    {narration.audioError && <p role="status">Audio is unavailable. Ask a teacher or caregiver to read aloud.</p>}
  </section>;
}

function TrickyWordPractice() {
  const [index, setIndex] = useState(0);
  const narration = useFoundationNarration();
  const item = trickyWords[index];
  return <section className={panel} aria-label="Tricky words">
    <h3 className="text-xl font-bold">Tricky words</h3>
    <p className="text-sm">{index+1} / {trickyWords.length}</p>
    <p className="rounded-xl border border-border p-6 text-center text-5xl font-bold">{item.word}</p>
    <p>{item.note}</p><p className="text-xl">{item.sentence}</p>
    <button type="button" className={primary} onClick={() => void narration.toggle(item.word + ". " + item.sentence)}>{narration.playing ? "Stop audio" : "Hear word and sentence"}</button>
    {narration.audioError && <p role="status">Read with a teacher or caregiver.</p>}
    <p>Say the word, cover it, write it on paper and check. Make your own sentence with a partner.</p>
    <div className="flex gap-2"><button type="button" className={control} disabled={index===0} onClick={() => {narration.stop();setIndex(i=>i-1);}}>Previous word</button><button type="button" className={control} disabled={index===trickyWords.length-1} onClick={() => {narration.stop();setIndex(i=>i+1);}}>Next word</button></div>
  </section>;
}

export function PhonicsAdventure({ early = false }: { early?: boolean }) {
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"sounds" | "tricky" | "studio">("sounds");
  return <div className="space-y-4">
    <header className="rounded-3xl bg-violet-700 p-4 text-white">
      <h3 className="text-2xl font-bold">Phonics &amp; Reading Adventure</h3>
      <p>{early ? "KG guided learning. For toddlers, explore objects and sounds together without tests." : "Choose a sound, investigate, practise and create."}</p>
    </header>
    <div role="group" aria-label="Literacy path" className="flex flex-wrap gap-2">
      <button type="button" className={control} aria-pressed={mode === "sounds"} onClick={() => setMode("sounds")}>Sound groups</button>
      <button type="button" className={control} aria-pressed={mode === "tricky"} onClick={() => setMode("tricky")}>Tricky words</button>
      <button type="button" className={control} aria-pressed={mode === "studio"} onClick={() => setMode("studio")}>Literacy studio</button>
    </div>
    {mode === "studio" ? <LiteracyStudio /> : mode === "tricky" ? <TrickyWordPractice /> : <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Sound groups">{phonicsGroups.map((_,i) => <button type="button" className={control} key={i} aria-pressed={group===i} onClick={() => {setGroup(i);setIndex(0);}}>Group {i+1}</button>)}</div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Sounds">{phonicsGroups[group].map((sound,i) => <button key={sound.id} type="button" className={control + " min-h-16 text-xl font-bold"} aria-pressed={index===i} aria-label={sound.letters + ", as in " + sound.example} onClick={() => setIndex(i)}>{sound.letters}{sound.id.startsWith("oo-") || sound.id.startsWith("th-") ? <span className="block text-xs font-normal">{sound.example}</span> : null}</button>)}</div>
      <SoundLesson key={phonicsGroups[group][index].id} sound={phonicsGroups[group][index]} />
    </>}
    <p className="text-sm text-muted">A guided practice path, not a certified curriculum or mastery assessment. Children may revisit any activity.</p>
  </div>;
}

export function CreativeProjects({ world }: { world: World }) {
  const [index,setIndex] = useState(0);
  const [reflected,setReflected] = useState(false);
  const projects = creativeProjects[world];
  const item = projects[index];
  return <section className={panel} aria-label="Creative projects">
    <h3 className="text-2xl font-bold">Create &amp; Discover</h3>
    <p>Choose a challenge. Explore with real materials, invent an idea and explain your thinking to a partner.</p>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Choose creative project">{projects.map((project,i)=><button key={project.title} type="button" className={control} aria-pressed={index===i} onClick={()=>{setIndex(i);setReflected(false);}}>{project.title}</button>)}</div>
    <h4 className="text-xl font-bold">{item.title}</h4>
    <p>{item.prompt}</p>
    <p className="font-semibold">{item.reflection}</p>
    <button type="button" className={primary} onClick={()=>setReflected(true)}>I shared my thinking</button>
    {reflected && <p role="status">Wonderful effort. Ask your partner for one suggestion and try a new idea. This is a reflection, not an automatic mastery score.</p>}
  </section>;
}
