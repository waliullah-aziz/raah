// «About Afghanistan» — the one-engine rule for video.
//
// The audio side got this law in Wave 2 (one shared element, so a
// second song can never overlap the first). Video cannot share one
// element — the Films page stands a player per part, and story
// pages mount their own — so the rule is kept by a registry instead:
// every world <video> registers itself here, and the moment one of
// them starts playing, all the others pause. Two films sounding at
// once becomes impossible by construction, on any page.
import { useEffect, type RefObject } from 'react';

const players = new Set<HTMLVideoElement>();

/** Pause every registered video except the one that just started. */
export function pauseOtherVideos(except: HTMLVideoElement) {
  players.forEach((v) => {
    if (v !== except && !v.paused && !v.ended) v.pause();
  });
}

/**
 * Register a <video> element with the one-engine rule for as long as
 * it is mounted. `resetKey` re-registers when the element is
 * remounted under a new React key (the error-state retry does this).
 */
export function useOneEngineVideo(ref: RefObject<HTMLVideoElement | null>, resetKey: unknown = 0) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    players.add(el);
    const onPlay = () => pauseOtherVideos(el);
    el.addEventListener('play', onPlay);
    return () => {
      el.removeEventListener('play', onPlay);
      players.delete(el);
    };
  }, [ref, resetKey]);
}
