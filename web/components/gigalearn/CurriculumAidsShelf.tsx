"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ChevronLeft } from "lucide-react";
import { curriculumAidReference, filterCurriculumAids, WAEC_BECE, WAEC_WASSCE } from "@/lib/gigalearn/curriculumAids";
import { learningAidGalleryFor } from "@/lib/gigalearn/learningAidImages";
import { CurriculumAidDiagram } from "./CurriculumAidDiagram";
import { ResourceVisual } from "./ResourceVisual";

const atlas = [
  { slug: "human-excretory-system-organs-and-functions", title: "The urinary system", tags: "kidney ureters bladder urethra excretory", level: "shs" },
  { slug: "human-reproductive-system-organs-and-functions", title: "Human reproductive systems", tags: "anatomy ovaries uterus cervix testis vas deferens", level: "shs" },
  { slug: "human-endocrine-system-glands-and-functions", title: "Endocrine glands", tags: "pancreas thyroid adrenal pituitary hormones", level: "shs" },
  { slug: "microscope", title: "Parts of a compound microscope", tags: "eyepiece objective lens lab equipment", level: "jhs" },
];

export function CurriculumAidsShelf({ subject, level, search, onOpenResource }: {
  subject: string;
  level: string;
  search: string;
  onOpenResource: (slug: string) => void;
}) {
  const [opened, setOpened] = useState<string | null>(null);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const lastOpener = useRef<string | null>(null);
  useEffect(() => {
    if (opened) detailHeading.current?.focus();
    else if (lastOpener.current) document.getElementById(lastOpener.current)?.focus();
  }, [opened]);
  const matches = filterCurriculumAids(search, subject, level);
  const active = matches.find(aid => aid.slug === opened);
  const terms = search.trim().toLowerCase().split(/\s+/);
  const pictures = atlas.filter(item => {
    if (subject !== "all" && subject !== "Integrated Science" && subject !== "Biology") return false;
    if (level !== "all" && level !== item.level) return false;
    const labels = learningAidGalleryFor(item.slug)?.figures.flatMap(figure => figure.labels.map(([name]) => name)) ?? [];
    const searchable = [item.title, item.tags, "integrated science biology", ...labels].join(" ").toLowerCase();
    return terms.every(term => searchable.includes(term));
  });

  const activePicture = pictures.find(item => item.slug === opened);
  function open(slug: string) {
    lastOpener.current = `open-curriculum-${slug}`;
    setOpened(slug);
  }

  const returnToAids = () => setOpened(null);
  if (activePicture) {
    return <section aria-label="Selected illustrated learning aid" className="overflow-hidden rounded-3xl border border-violet-200 bg-white shadow-sm">
      <div className="space-y-2 bg-violet-950 p-5 text-white sm:p-7">
        <button type="button" onClick={returnToAids} className="mb-2 inline-flex min-h-11 items-center gap-1 rounded-lg border border-violet-300 px-3 text-sm font-semibold"><ChevronLeft className="h-4 w-4" /> Back to aids</button>
        <p className="text-sm text-violet-200">{activePicture.level.toUpperCase()} · Integrated Science</p>
        <h2 ref={detailHeading} tabIndex={-1} className="scroll-mt-24 text-2xl font-black sm:text-3xl">{activePicture.title}</h2>
      </div>
      <div className="space-y-4 p-4 sm:p-6">
        <ResourceVisual key={activePicture.slug} slug={activePicture.slug} title={activePicture.title} large />
        <button type="button" onClick={() => onOpenResource(activePicture.slug)} className="min-h-11 rounded-xl border border-violet-200 px-4 text-sm font-bold text-violet-900">Open teaching notes and attachments</button>
      </div>
    </section>;
  }

  if (active) {
    return <section aria-label="Selected curriculum learning aid" className="overflow-hidden rounded-3xl border border-violet-200 bg-white shadow-sm">
      <div className="space-y-2 bg-violet-950 p-5 text-white sm:p-7">
        <button type="button" onClick={returnToAids} className="mb-2 inline-flex min-h-11 items-center gap-1 rounded-lg border border-violet-300 px-3 text-sm font-semibold"><ChevronLeft className="h-4 w-4" /> Back to aids</button>
        <p className="text-sm text-violet-200">{active.subject} · {active.level.toUpperCase()} · {active.format}</p>
        <h2 ref={detailHeading} tabIndex={-1} className="scroll-mt-24 text-2xl font-black sm:text-3xl" lang={active.language}>{active.title}</h2>
        <p className="text-sm text-violet-100" lang={active.language}>{active.topic}</p>
      </div>
      <div className="space-y-5 p-4 sm:p-6">
        {learningAidGalleryFor(active.slug) && <ResourceVisual key={active.slug} slug={active.slug} title={active.title} large />}
        <CurriculumAidDiagram slug={active.slug} />
        <dl className="grid gap-2 sm:grid-cols-2" lang={active.language}>
          {active.parts.map(([label, example, explanation]) => <div key={label} className="min-w-0 rounded-2xl border border-violet-100 bg-violet-50 p-4">
            <dt className="text-xs font-black uppercase tracking-wide text-violet-800">{label}</dt>
            <dd className="mt-1 break-words text-lg font-extrabold text-slate-950" dir="auto">{example}</dd>
            <dd className="mt-1 text-sm leading-6 text-slate-700">{explanation}</dd>
          </div>)}
        </dl>
        <details className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950" lang={active.language}>
          <summary className="cursor-pointer text-sm font-bold">{active.language === "tw" ? "Hwɛ mmuae no" : active.language === "fr" ? "Voir la réponse" : "Show the answer"} · {active.prompt}</summary>
          <p className="mt-2 text-sm" dir="auto">{active.answer}</p>
        </details>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a href={curriculumAidReference(active)} className="font-semibold text-violet-800 underline">NaCCA {active.level.toUpperCase()} curriculum</a>
          {active.exam && <a href={active.exam === "BECE" ? WAEC_BECE : WAEC_WASSCE} className="font-semibold text-violet-800 underline">WAEC {active.exam} reference</a>}
        </div>
      </div>
    </section>;
  }

  return <section aria-labelledby="curriculum-aids-title" className="space-y-4">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="curriculum-aids-title" className="text-xl font-black text-slate-950">Curriculum learning aids</h2>
      <span className="text-sm text-slate-600">{matches.length + pictures.length} aids</span>
    </div>
    {pictures.length > 0 && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {pictures.map(item => <article key={item.slug} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div><p className="text-xs font-bold text-violet-800">{item.level.toUpperCase()} · Integrated Science</p><h3 className="mt-1 font-extrabold text-slate-950">{item.title}</h3></div>
        <ResourceVisual slug={item.slug} title={item.title} />
        <button type="button" id={`open-curriculum-${item.slug}`} onClick={() => open(item.slug)} className="mt-auto flex min-h-11 items-center justify-between gap-2 rounded-xl bg-violet-800 px-3 text-left text-sm font-bold text-white">Open labelled aid <ArrowRight className="h-4 w-4 shrink-0" /></button>
      </article>)}
    </div>}
    {matches.length > 0 && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map(aid => <article key={aid.slug} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-violet-800"><span>{aid.subject} · {aid.level.toUpperCase()}</span><BookOpen className="h-4 w-4 shrink-0" aria-hidden /></div>
        <h3 className="font-extrabold text-slate-950" lang={aid.language}>{aid.title}</h3>
        <p className="text-sm text-slate-600" lang={aid.language}>{aid.topic}</p>
        <button type="button" aria-label={`Open aid: ${aid.title}`} id={`open-curriculum-${aid.slug}`} onClick={() => open(aid.slug)}
          className="mt-auto flex min-h-11 items-center justify-between rounded-xl bg-violet-50 px-3 text-left text-sm font-bold text-violet-950 hover:bg-violet-100">{aid.format} <ArrowRight className="h-4 w-4 shrink-0" /></button>
      </article>)}
    </div>}
    {matches.length === 0 && pictures.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-700">No curriculum aids match these filters. Try a different subject, level, or search term.</p>}
  </section>;
}
