// «About Afghanistan» — ONE audio engine for the whole world.
//
// The owner found the v1 bug himself: every story rendered its own
// native <audio controls>, so starting a second song never stopped
// the first, and seeking was the browser's business, not ours.
// Wave 2 replaces all of it with a single module-level Audio element
// plus a tiny external store: starting any track swaps the source of
// THE element (the old track stops by construction), every player on
// the page reads the same state, and the seek bar is a range input
// wired straight to currentTime — with the seek held until metadata
// arrives when the track has not loaded yet.
import { useSyncExternalStore } from 'react';
import type { AudioTrack } from '../../lib/world/types';

export interface EngineState {
  slug: string | null;
  playing: boolean;
  current: number;
  duration: number;
}

let audio: HTMLAudioElement | null = null;
let state: EngineState = { slug: null, playing: false, current: 0, duration: 0 };
let pendingSeek: number | null = null;
const listeners = new Set<() => void>();

function emit(next: Partial<EngineState>) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
}

function el(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'none';
    audio.addEventListener('loadedmetadata', () => {
      emit({ duration: Number.isFinite(audio!.duration) ? audio!.duration : 0 });
      if (pendingSeek != null && Number.isFinite(audio!.duration) && audio!.duration > 0) {
        audio!.currentTime = pendingSeek * audio!.duration;
        pendingSeek = null;
      }
    });
    audio.addEventListener('timeupdate', () => emit({ current: audio!.currentTime }));
    audio.addEventListener('play', () => emit({ playing: true }));
    audio.addEventListener('pause', () => emit({ playing: false }));
    audio.addEventListener('ended', () => emit({ playing: false, current: 0 }));
  }
  return audio;
}

export const audioEngine = {
  /** Start a track (or resume it). Any other track stops — same element. */
  play(track: AudioTrack) {
    const a = el();
    if (state.slug !== track.slug) {
      pendingSeek = null;
      a.src = track.src;
      emit({ slug: track.slug, current: 0, duration: track.duration });
    }
    void a.play().catch(() => emit({ playing: false }));
  },
  pause() {
    audio?.pause();
  },
  toggle(track: AudioTrack) {
    if (state.slug === track.slug && state.playing) audioEngine.pause();
    else audioEngine.play(track);
  },
  /** Seek to a fraction (0–1) of the track. Before metadata the seek
   * is held and applied the moment the duration is known. */
  seekFraction(frac: number) {
    const a = el();
    if (Number.isFinite(a.duration) && a.duration > 0) {
      a.currentTime = Math.min(Math.max(frac, 0), 1) * a.duration;
      emit({ current: a.currentTime });
    } else {
      pendingSeek = frac;
      // No load() here: every caller reaches this branch only right
      // after play() set the source, so a load is already in flight —
      // and calling load() again would abort that play() (the element
      // landed paused at the seek point instead of playing). The
      // in-flight load fires loadedmetadata, which applies the seek.
    }
  },
  /** Route change: silence, always. */
  stop() {
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    pendingSeek = null;
    emit({ slug: null, playing: false, current: 0, duration: 0 });
  },
};

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function snapshot(): EngineState {
  return state;
}

export function useAudioEngine(): EngineState {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
