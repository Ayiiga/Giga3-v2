"use client";

import { Headphones, Maximize2, Minimize2, Music2, RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";
import { LearningAward } from "./LearningAward";
import { useDiscoveryAudio } from "./DiscoveryPictureLesson";
import { discoveryFruits } from "./discoveryObjects";

const [mango, orange, banana, ...rest] = discoveryFruits;
const gameFruits = [orange, banana, mango, ...rest];
const basketSize = 5;
const basketCount = Math.ceil(gameFruits.length / basketSize);
const leftTargets = new Set([1, 3]);

export function DiscoveryPlay({ onPractise }: { onPractise: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [basket, setBasket] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const { play, stop, audioError } = useDiscoveryAudio();
  const fruits = gameFruits.slice(basket * basketSize, (basket + 1) * basketSize);
  const target = fruits[round];
  const correct = Boolean(target && picked === target.id);
  const finishedAll = basket === basketCount - 1;

  function goNext() {
    stop();
    setPicked(null);
    setRound(round + 1);
  }

  function openBasket(next: number) {
    stop();
    setBasket(next);
    setRound(0);
    setPicked(null);
  }

  const distractor = fruits[(round + fruits.length - 1) % fruits.length];
  const choices = target && distractor ? (leftTargets.has(round) ? [target, distractor] : [distractor, target]) : [];

  return (
    <section className="gigalearn-play-panel gigalearn-fruit-finder space-y-3" data-expanded={expanded} aria-labelledby="fruit-finder">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold" id="fruit-finder">Fruit Finder</h3>
        <button type="button" className="gigalearn-control px-3" aria-pressed={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? <Minimize2 aria-hidden className="h-4 w-4" /> : <Maximize2 aria-hidden className="h-4 w-4" />}{expanded ? "Smaller pictures" : "Larger pictures"}</button>
      </div>
      {target ? (
        <>
          <button
            type="button"
            className="gigalearn-control gigalearn-control--primary w-full px-3 py-2"
            data-learn-tone="blue"
            onClick={() => play(`find-${target.id}`, `Find the ${target.name.toLowerCase()}.`)}
          >
            <Volume2 className="h-5 w-5" aria-hidden /> Find the {target.name.toLowerCase()}
          </button>
          <div className="gigalearn-fruit-choices grid grid-cols-2 gap-2" role="group" aria-label="Fruit pictures">
            {choices.map((fruit) => (
              <button
                key={fruit.id}
                className="gigalearn-control gigalearn-fruit-card gigalearn-big-fruit"
                type="button"
                data-learn-tone="gold"
                aria-label={fruit.name}
                aria-pressed={picked === fruit.id}
                disabled={correct}
                onClick={() => {
                  setPicked(fruit.id);
                  if (fruit.id === target.id) play(target.id, target.name);
                  else play("try-again", "Try again.");
                }}
              >
                <img src={fruit.image} alt="" width="320" height="320" />
              </button>
            ))}
          </div>
          <div className="gigalearn-play-message text-base font-semibold" aria-live="polite">
            {picked && (correct ? `Well spotted! ${target.name}.` : "Try the other picture.")}
          </div>
          {audioError && <p role="status" className="text-sm">Audio could not play. A grown-up can say the fruit name.</p>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm">Basket {basket + 1} of {basketCount} · Fruit {round + 1} of {fruits.length}</p>
            <button
              className="gigalearn-control gigalearn-control--primary px-3"
              data-learn-tone="green"
              type="button"
              disabled={!correct}
              onClick={goNext}
            >
              {round === fruits.length - 1 ? "See my award" : "Find the next fruit"}
            </button>
          </div>
        </>
      ) : (
        <>
          <LearningAward
            title={finishedAll ? "Fruit Finder award" : "Basket award"}
            detail={finishedAll ? `You matched all ${gameFruits.length} fruits!` : `You found all ${fruits.length} fruits in this basket!`}
          />
          <div className="flex flex-wrap gap-2">
            {!finishedAll && (
              <button className="gigalearn-control gigalearn-control--primary px-3" data-learn-tone="green" type="button" onClick={() => openBasket(basket + 1)}>Next basket</button>
            )}
            <button className="gigalearn-control px-3" type="button" onClick={() => openBasket(finishedAll ? 0 : basket)}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Play again
            </button>
            <button className="gigalearn-control px-3" type="button" onClick={() => { stop(); onPractise(); }}>Practise names</button>
          </div>
        </>
      )}
    </section>
  );
}

const tracks = {
  song: { src: "/gigalearn/activities/count-and-clap.mp3", title: "Count and Clap", icon: Music2 },
  rhyme: { src: "/gigalearn/media/ghana/kg2/rhyme-mango-en.mp3", title: "Mango Sweet", icon: Headphones },
} as const;

export function DiscoveryMusic() {
  const [track, setTrack] = useState<keyof typeof tracks>("song");
  const [audioError, setAudioError] = useState(false);
  const selected = tracks[track];
  return (
    <section className="gigalearn-play-panel gigalearn-music-panel space-y-4" aria-labelledby="music-play">
      <h3 className="text-xl font-bold" id="music-play">Songs and rhymes</h3>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a track">
        {(["song", "rhyme"] as const).map((id) => {
          const Icon = tracks[id].icon;
          return (
            <button
              className="gigalearn-control px-3"
              data-learn-tone={id === "song" ? "pink" : "gold"}
              key={id}
              aria-pressed={id === track}
              type="button"
              onClick={() => { setTrack(id); setAudioError(false); }}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {tracks[id].title}
            </button>
          );
        })}
      </div>
      <p>{track === "song" ? "Listen and clap along." : "Listen to the spoken rhyme, then say it together."}</p>
      <audio
        key={selected.src}
        aria-label={track === "song" ? "Count and Clap instrumental" : "Mango Sweet spoken rhyme"}
        src={selected.src}
        className="block w-full max-w-full"
        controls
        preload="none"
        onError={() => setAudioError(true)}
      />
      {audioError && <p role="status">Audio could not load. You can still read the words and clap together.</p>}
      <details className="gigalearn-play-details">
        <summary className="font-semibold">Words for grown-ups</summary>
        {track === "song" ? (
          <>
            <p>One, two, three, clap with me.</p>
            <p>Four and five, hold them high.</p>
            <p>Count the fruit, one by one.</p>
            <p>Count with me, then we’re done.</p>
          </>
        ) : (
          <>
            <p>Mango sweet, mango nice.</p>
            <p>One for you, and one slice!</p>
          </>
        )}
      </details>
    </section>
  );
}
