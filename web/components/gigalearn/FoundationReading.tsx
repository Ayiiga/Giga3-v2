"use client";

import { useState } from "react";
import { useFoundationNarration } from "./useFoundationNarration";

const story = "Mansa had three mangoes. She put two in a bowl for her brother. She kept one to eat after school.";

export function FoundationReading() {
  const [choice, setChoice] = useState<string | null>(null);
  const { playing, audioError, toggle } = useFoundationNarration();

  return (
    <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6" aria-labelledby="foundation-reading">
      <h3 id="foundation-reading" className="text-xl font-bold">Mansa and the mangoes</h3>
      <p>Say the /m/ sound with your lips together. Listen for it at the start of Mansa and mangoes.</p>
      <p className="rounded-xl border border-border p-3 text-lg leading-relaxed">{story}</p>
      <button type="button" className="gigalearn-control gigalearn-control--primary px-4" data-learn-tone="pink" onClick={() => void toggle(story)}>
        {playing ? "Stop reading" : "Read the story aloud"}
      </button>
      {audioError && <p role="status">Audio is unavailable on this device. You can read the story above with an adult.</p>}
      <fieldset className="space-y-2">
        <legend className="font-semibold">Why did Mansa put mangoes in the bowl?</legend>
        <div className="grid gap-2">
          {["To share them with her brother", "To take all three to school", "To keep them all for herself"].map((answer) => (
            <button
              key={answer}
              className="gigalearn-control gigalearn-control--choice px-4 py-2"
              data-learn-tone="pink"
              type="button"
              aria-pressed={choice === answer}
              onClick={() => setChoice(answer)}
            >
              {answer}
            </button>
          ))}
        </div>
        <p role="status" className="min-h-12">
          {choice === null ? "" : choice === "To share them with her brother"
            ? "Yes. The second sentence says the two mangoes were for her brother."
            : "Read the second sentence again. Who were the two mangoes for?"}
        </p>
      </fieldset>
      <p>Retell the story to a partner. Change the fruit and tell them who gets each piece.</p>
    </section>
  );
}
