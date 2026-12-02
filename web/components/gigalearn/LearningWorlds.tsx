"use client";

import { Eye } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { WORLD_PRACTICALS } from "@/lib/gigalearn/worldPracticals";
import { LEARNING_WORLDS } from "@/lib/gigalearn/learningWorlds";
import { getSessionToken } from "@/lib/auth";
import { offlineProgressOwner } from "@/lib/gigalearn/offlineProgressOwner";
import { DiscoveryPictureLesson } from "./DiscoveryPictureLesson";
import { DiscoveryMusic, DiscoveryPlay } from "./DiscoveryPlay";
import { FloatLab } from "./FloatLab";
import { EXPERIMENTS } from "@/lib/gigalearn/experimentLab";
import { GuidedPractice, useGuidedGrading, type PracticeStep } from "./GuidedPractice";
import { ExperimentLab, ExperimentWorkbench } from "./ExperimentLab";
import { FOUNDATION_ACTIVITIES, FoundationPractical } from "./FoundationPracticals";
import { LearningAward } from "./LearningAward";
import { FoundationReading } from "./FoundationReading";
import { FoundationMathPath } from "./FoundationMathPath";
import { ShapePractice } from "./ShapePractice";
import { WorldReviewCheck } from "./WorldReviewCheck";
import { WorldPractical } from "./WorldPractical";
import { PhonicsAdventure, CreativeProjects } from "./PhonicsAdventure";
import { LiteracyReview } from "./LiteracyReview";

const buttonStyle = "gigalearn-control px-4 py-2";
const primaryButton = "gigalearn-control gigalearn-control--primary px-4 py-2";
const panelStyle = "space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6";

export function LearningWorlds({ worldId }: { worldId: string | null }) {
  const world = LEARNING_WORLDS.find((candidate) => candidate.id === worldId);
  if (!world) return null;
  const owner = offlineProgressOwner(getSessionToken());

  return (
    <section className="gigalearn-world-page mx-auto max-w-3xl space-y-5 px-4" aria-labelledby="world-title">
      <Link href="/gigalearn/" className="gigalearn-control px-3 text-sm">Back to Learn</Link>
      <header>
        <p className="font-semibold text-muted">{world.grades}</p>
        <h2 id="world-title" className="text-3xl font-bold">{world.title}</h2>
      </header>
      {world.id === "discovery" && <DiscoveryActivity owner={owner} />}
      {world.id === "foundation" && <FoundationActivities key={owner ?? "guest"} owner={owner} />}
      {(world.id === "exploration" || world.id === "mastery") && <SchoolWorldActivities key={`${world.id}:${owner ?? "guest"}`} world={world.id} owner={owner} />}
    </section>
  );
}

const subjects = { math: "Mathematics", reading: "Reading", computing: "Computing", arts: "Creative Arts" } as const;

function review(world: "discovery" | "foundation" | "exploration" | "mastery", owner: string | null): PracticeStep {
  return { id: "review", title: "Try a new example", render: () => <WorldReviewCheck world={world} owner={owner} /> };
}

function PathPicker({ entries, path, owner, subject, browse }: {
  entries: PracticeStep[]; path: string; owner: string | null; subject: string; browse?: PracticeStep[];
}) {
  const [mode, setMode] = useState<"guided" | "browse">("guided");
  const [selection, setSelection] = useState(entries[0].id);
  const options = browse ?? entries;
  const activity = options.find(({ id }) => id === selection) ?? options[0];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Activity mode">
        <button type="button" className={buttonStyle} aria-pressed={mode === "guided"} onClick={() => setMode("guided")}>Guided path</button>
        <button type="button" className={buttonStyle} aria-pressed={mode === "browse"} onClick={() => setMode("browse")}>Browse activities</button>
      </div>
      {mode === "guided" ? (
        <GuidedPractice key={path} path={path} owner={owner} subject={subject} steps={entries} />
      ) : (
        <>
          <label className="grid gap-1 font-semibold">Choose an activity
            <select className="gigalearn-experiment-select" value={activity.id} onChange={(event) => setSelection(event.target.value)}>
              {options.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
          <div key={activity.id}>{activity.render()}</div>
        </>
      )}
    </div>
  );
}

function FoundationActivities({ owner }: { owner: string | null }) {
  const [subject, setSubject] = useState<keyof typeof subjects>("math");
  const entries: PracticeStep[] = FOUNDATION_ACTIVITIES[subject].map(({ id, label }) => ({
    id, title: label, render: () => <FoundationPractical activity={id} />,
  }));
  const browse: PracticeStep[] = [];
  if (subject === "math") {
    entries.unshift({ id: "counting", title: "Counting groups", render: () => <CountingGroups /> });
    entries.push(...WORLD_PRACTICALS.foundation.map((lesson) => ({
      id: lesson.id, title: lesson.title, render: () => <WorldPractical lesson={lesson} />,
    })), review("foundation", owner));
    browse.push({ id: "maths-path", title: "Maths Path", render: () => <FoundationMathPath owner={owner} /> });
  }
  if (subject === "reading") {
    browse.push(
      { id: "story", title: "Story time", render: () => <FoundationReading /> },
      { id: "phonics-adventure", title: "Phonics Adventure", render: () => <PhonicsAdventure /> },
      { id: "garden", title: "Sound Garden", render: () => <LiteracyReview owner={owner} /> },
    );
  }
  if (subject === "arts") browse.push({ id: "create", title: "Create & Discover", render: () => <CreativeProjects world="foundation" /> });
  return (
    <div className="space-y-3">
      <label className="grid gap-1 font-semibold">Subject
        <select className="gigalearn-experiment-select" value={subject} onChange={(event) => setSubject(event.target.value as keyof typeof subjects)}>
          {Object.entries(subjects).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <PathPicker key={subject} path={`foundation-${subject}`} owner={owner} subject={subjects[subject]} entries={entries} browse={[...entries, ...browse]} />
    </div>
  );
}

function SchoolWorldActivities({ world, owner }: { world: "exploration" | "mastery"; owner: string | null }) {
  const starter = world === "exploration"
    ? { id: "float", title: "Sink or float", render: () => <FloatLab /> }
    : { id: "evidence", title: "Check evidence", render: () => <EvidencePractice /> };
  const practicals = WORLD_PRACTICALS[world].map((lesson) => ({
    id: lesson.id, title: lesson.title, render: () => <WorldPractical lesson={lesson} />,
  }));
  const entries = [
    starter, ...practicals,
    ...EXPERIMENTS.map((experiment) => ({ id: experiment.id, title: experiment.title, render: () => <ExperimentWorkbench experiment={experiment} /> })),
    review(world, owner),
  ];
  return <PathPicker path={world} owner={owner} subject="Science" entries={entries} browse={[
    starter, ...practicals, { id: "lab", title: "Experiment Lab", render: () => <ExperimentLab /> },
    { id: "create", title: "Create & Discover", render: () => <CreativeProjects world={world} /> },
    review(world, owner),
  ]} />;
}

const discoveryOptions = {
  fruit: "Fruit Finder", music: "Songs and rhymes", kg: "KG shape activity",
  phonics: "KG Phonics Adventure", "sound-garden": "KG Sound Garden",
  create: "Create & Discover", creche: "Crèche caregiver activity",
} as const;

function DiscoveryActivity({ owner }: { owner: string | null }) {
  const [audience, setAudience] = useState<"look" | keyof typeof discoveryOptions>("look");
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Discovery activities">
        <button className={buttonStyle} type="button" data-learn-tone="green" aria-pressed={audience === "look"} onClick={() => setAudience("look")}><Eye aria-hidden className="h-4 w-4 shrink-0" /> Look &amp; say</button>
        <button className={buttonStyle} type="button" data-learn-tone="blue" aria-pressed={audience !== "look"} onClick={() => { if (audience === "look") setAudience("fruit"); }}>Play &amp; practise</button>
      </div>
      {audience !== "look" && <label className="grid gap-1 font-semibold">Discovery activity
        <select className="gigalearn-experiment-select" value={audience} onChange={(event) => setAudience(event.target.value as keyof typeof discoveryOptions)}>
          {Object.entries(discoveryOptions).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>}
      {audience === "phonics" && <PhonicsAdventure early />}
      {audience === "sound-garden" && <LiteracyReview key={owner ?? "guest"} owner={owner} />}
      {audience === "create" && <CreativeProjects world="discovery" />}
      {audience === "look" && <DiscoveryPictureLesson onPlay={() => setAudience("fruit")} />}
      {audience === "fruit" && <DiscoveryPlay onPractise={() => setAudience("look")} />}
      {audience === "music" && <DiscoveryMusic />}
      {audience === "creche" && (
        <section className={panelStyle} aria-label="Caregiver activity">
          <h3 className="text-xl font-bold">Roll and take turns</h3>
          <p>Put the screen down and sit facing the child. Roll a soft, age-appropriate ball gently toward them. Say “roll” in the language you use at home. Pause so the child can push it back or reach for it.</p>
          <p>Stay with the child and stop when they lose interest.</p>
        </section>
      )}
      {audience === "kg" && (
        <PathPicker key={owner ?? "guest"} path="discovery-shapes" subject="Mathematics" owner={owner} entries={[
          { id: "shapes", title: "Flat and solid shapes", render: () => <ShapePractice /> },
          review("discovery", owner),
        ]} />
      )}
      <a className="inline-block text-sm underline" href="/gigalearn/media/discovery/credits.html">Picture credits</a>
    </div>
  );
}

function CountingGroups() {
  const grade = useGuidedGrading();
  const [moved, setMoved] = useState(0);
  const [total, setTotal] = useState<number | null>(null);
  return (
    <section className={panelStyle} aria-label="Counting groups activity">
      <h3 className="text-xl font-bold">How many are in the basket?</h3>
      <p>Put three real fruits or blocks together. Use the picture counters to add two more.</p>
      <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border border-amber-400 bg-amber-50 p-3 dark:bg-amber-950" role="img" aria-label={`${3 + moved} counters in the basket`}>
        {Array.from({ length: 3 + moved }, (_, index) => (
          <img
            key={index}
            src="/gigalearn/media/ghana/kg2/hq/mango.webp"
            alt=""
            width="36"
            height="36"
            className={`h-9 w-9 rounded-lg border-2 object-cover ${index < 3 ? "border-violet-500" : "border-amber-500"}`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={primaryButton} data-learn-tone="blue" disabled={moved === 2} onClick={() => setMoved((value) => Math.min(2, value + 1))}>Add a counter</button>
        <button type="button" className={buttonStyle} disabled={moved === 0} onClick={() => { setMoved(0); setTotal(null); }}>Start again</button>
      </div>
      <p role="status">{moved} of 2 extra counters added.</p>
      {moved === 2 && (
        <fieldset className="space-y-2">
          <legend className="font-semibold">3 + 2 = ?</legend>
          <div className="flex gap-2">
            {[4, 5, 6].map((choice) => (
              <button type="button" key={choice} aria-pressed={total === choice} className={buttonStyle} disabled={!!grade && total === 5} onClick={() => { setTotal(choice); grade?.(choice === 5); }}>{choice}</button>
            ))}
          </div>
          {total !== null && (
            <p role="status">{total === 5 ? "Correct. Count on from three: four, five. Try four blocks and two more with the real blocks." : "Start at three and count on once for each extra counter."}</p>
          )}
        </fieldset>
      )}
      {total === 5 && <LearningAward title="Counting Builder award" detail="You joined two groups and counted all five." />}
    </section>
  );
}

function EvidencePractice() {
  const grade = useGuidedGrading();
  const [picked, setPicked] = useState<number | null>(null);
  const options = [
    "A popular post says shade always makes soil cooler.",
    "A class compared paired shaded and unshaded plots at the same time on five days.",
    "A friend remembers that one shaded place felt cool.",
  ];
  return (
    <section className={panelStyle} aria-label="Evidence evaluation">
      <h3 className="text-xl font-bold">Which evidence supports the claim?</h3>
      <p>Someone claims that shade makes the soil cooler at midday. Choose the source you would examine first to investigate that claim.</p>
      <div className="grid gap-2">
        {options.map((option, index) => (
          <button type="button" key={option} aria-pressed={picked === index} className={buttonStyle + " gigalearn-control--choice"} disabled={!!grade && picked === 1} onClick={() => { setPicked(index); grade?.(index === 1); }}>{option}</button>
        ))}
      </div>
      <p role="status" className="min-h-12">
        {picked === 1 ? "The paired observations compare the conditions directly. Check the actual temperatures and whether the soil and measuring method were comparable." : picked !== null ? "This source offers no repeated comparison. Look for observations taken under comparable conditions." : ""}
      </p>
      {picked === 1 && (
        <>
          <LearningAward title="Brilliant Evidence Detective award" detail="You chose evidence that compares the two conditions directly." tone="violet" />
          <p>On paper, design a check for your school grounds. State what you would measure, what you would keep the same, and what evidence would change your conclusion.</p>
        </>
      )}
      <Link href="/gigalearn/exam/bece/" className="gigalearn-control gigalearn-control--primary px-3 text-sm" data-learn-tone="violet">Open BECE practice</Link>
    </section>
  );
}
