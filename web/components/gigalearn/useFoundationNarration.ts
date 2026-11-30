import { useLayoutEffect, useRef, useState } from "react";
import { speakWithGigaLearnVoice, stopGigaLearnVoice } from "@/lib/gigalearn/speechSynthesis";

export function useFoundationNarration() {
  const request = useRef<symbol | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useLayoutEffect(() => () => {
    if (request.current === null) return;
    request.current = null;
    stopGigaLearnVoice();
  }, []);

  function stop() {
    if (request.current !== null) {
      request.current = null;
      stopGigaLearnVoice();
    }
    setPlaying(false);
    setAudioError(false);
  }

  async function toggle(text: string) {
    if (request.current !== null) {
      stop();
      return;
    }
    const id = Symbol();
    request.current = id;
    setPlaying(true);
    setAudioError(false);

    function finish(error = false) {
      if (request.current !== id) return;
      request.current = null;
      setPlaying(false);
      setAudioError(error);
    }

    const queued = await speakWithGigaLearnVoice({
      text,
      onEnd: () => finish(),
      onError: () => finish(true),
      onCancel: () => finish(),
    }).catch(() => false);
    if (!queued) finish(true);
  }

  return { playing, audioError, toggle, stop };
}
