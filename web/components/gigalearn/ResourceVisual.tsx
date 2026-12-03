"use client";

import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { learningAidGalleryFor } from "@/lib/gigalearn/learningAidImages";
import { scienceDiagramFor } from "@/lib/gigalearn/scienceDiagrams";

export function ResourceVisual({ slug, title, imageUrl, large = false }: {
  slug: string;
  title: string;
  imageUrl?: string | null;
  large?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [view, setView] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const gallery = learningAidGalleryFor(slug);
  const figure = gallery?.figures[view ?? 0];
  const diagram = scienceDiagramFor(slug);
  const sourceImage = figure && `/gigalearn/learning-aids/${figure.asset}`;
  const resolvedImage = [view === null ? imageUrl : undefined, sourceImage, diagram?.src]
    .find(src => src && !failedImages.includes(src));
  const displayedFigure = resolvedImage && resolvedImage === sourceImage ? figure : undefined;
  const schematic = Boolean(resolvedImage && resolvedImage === diagram?.src);
  const alt = displayedFigure?.alt ?? (schematic ? diagram?.alt : undefined) ?? title;
  const showingUpload = view === null && Boolean(imageUrl && resolvedImage === imageUrl);

  function onFailed() {
    if (!resolvedImage) return;
    dialog.current?.close();
    setFailedImages(previous => [...previous, resolvedImage]);
  }

  return (
    <figure className={large ? "max-w-4xl" : undefined}>
      {gallery && large && (gallery.figures.length > 1 || imageUrl) && <div aria-label="Illustration views" role="group" className="mb-3 flex flex-wrap gap-2">
        {imageUrl && !failedImages.includes(imageUrl) && <button type="button" aria-pressed={showingUpload}
          onClick={() => setView(null)} className="min-h-11 rounded-full border border-violet-200 bg-white px-4 text-sm font-bold text-violet-950 aria-pressed:bg-violet-800 aria-pressed:text-white">Uploaded illustration</button>}
        {gallery.figures.map((item, index) => <button key={item.asset} type="button" aria-pressed={!showingUpload && (view ?? 0) === index}
          onClick={() => setView(index)} className="min-h-11 rounded-full border border-violet-200 bg-white px-4 text-sm font-bold text-violet-950 aria-pressed:bg-violet-800 aria-pressed:text-white">{item.name}</button>)}
      </div>}
      {resolvedImage ? <>
        <button type="button" data-print-illustration aria-label={`Zoom illustration for ${title}`}
          onClick={() => { setScale(1); dialog.current?.showModal(); }}
          className="relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white focus-visible:ring-4 focus-visible:ring-violet-300">
          <img key={resolvedImage} src={resolvedImage} alt={alt} onError={onFailed} loading={large ? "eager" : "lazy"}
            className={`mx-auto block w-full object-contain ${large ? "max-h-[40rem]" : "h-56 p-2"}`} />
          <span aria-hidden className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-white">
            <Maximize2 className="h-3 w-3" /> Zoom
          </span>
        </button>
        <figcaption className="mt-2 text-xs leading-5 text-slate-600">
          {displayedFigure ? <><span className="font-semibold">{displayedFigure.name}</span> · <a className="underline" href={displayedFigure.source}>{displayedFigure.credit}</a> · <a className="underline" href={displayedFigure.licenceUrl}>{displayedFigure.licence}</a> · WebP edition</> :
            schematic ? "GigaLearn teaching schematic" : "Catalogue illustration"}
        </figcaption>
        <dialog ref={dialog} aria-label={`Zoomed learning illustration for ${title}`} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(95vw,75rem)] max-w-none rounded-2xl bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/80">
          <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white p-3">
            <span className="mr-auto text-sm font-bold">{displayedFigure?.name ?? "Illustration"}</span>
            <button type="button" aria-label="Zoom out" disabled={scale === 1} onClick={() => setScale(value => value - 0.5)} className="min-h-11 min-w-11 rounded-lg bg-violet-100 font-bold disabled:opacity-50">−</button>
            <button type="button" aria-label="Zoom in" disabled={scale === 3} onClick={() => setScale(value => value + 0.5)} className="min-h-11 min-w-11 rounded-lg bg-violet-100 font-bold disabled:opacity-50">+</button>
            <button type="button" onClick={() => dialog.current?.close()} className="flex min-h-11 items-center gap-1 rounded-lg bg-slate-950 px-3 text-sm font-bold text-white"><X className="h-4 w-4" aria-hidden /> Close</button>
          </div>
          <div className="max-h-[72dvh] overflow-auto bg-white">
            <img src={resolvedImage} alt={alt} loading="lazy" className="block max-w-none" style={{ width: `${scale * 100}%` }} />
          </div>
        </dialog>
      </> : <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700" role="status">
        Illustration not yet available. Read the material for the available notes.
      </div>}
      {large && figure && !showingUpload && <>
        <h3 className="mt-4 text-base font-bold text-slate-950">Labelled parts and their functions</h3>
        <dl className="mt-2 grid gap-2 sm:grid-cols-2">{figure.labels.map(([name, meaning]) => <div key={name} className="rounded-xl bg-slate-100 p-3">
          <dt className="text-sm font-bold text-slate-950">{name}</dt>
          <dd className="mt-1 text-sm text-slate-700">{meaning}</dd>
        </div>)}</dl>
        {gallery?.teachingNote && <p className="mt-3 text-sm text-slate-700">{gallery.teachingNote}</p>}
        {gallery?.curriculum && <ul className="mt-3 space-y-2 text-sm">{gallery.curriculum.map(item => <li key={item.url}>
          <a href={item.url} className="font-semibold text-violet-800 underline">{item.name}</a>
        </li>)}</ul>}
      </>}
    </figure>
  );
}
