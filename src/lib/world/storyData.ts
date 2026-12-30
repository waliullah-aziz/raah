// «About Afghanistan» — per-story data files (first-story-weight, Step 1).
//
// One story read used to dynamic-import its WHOLE section module
// (191–285 KB gz of other stories' text). The build step
// (scripts/story-data.mjs) now emits one JSON per story at
// public/world/data/<slug>.json, and this module is the ONLY way
// runtime code reads a story body. Lists, doors and related cards
// keep reading the lean card index (cards.ts) — never the bodies.
//
// Cache note: these files are NOT precached (workbox globPatterns
// has no .json) and no runtime rule caches them, so a corrected
// story reaches readers within the /world/ 4h revalidation window.
// The fetch checks response.ok AND the content-type before parsing:
// if a URL ever 404s or the SPA fallback answers with HTML, the
// caller gets null (story-not-found) instead of a JSON parse crash.
import type { StoryBody } from './types';

/** Public URL of one story's data file, e.g. `/world/data/minaret-of-jam.json`.
 *  Root-absolute like worldMedia(), so it works in both deployments
 *  (integrated raah.dpdns.org + standalone afghanistan.qd.je). */
export function storyDataUrl(slug: string): string {
  return `/world/data/${encodeURIComponent(slug)}.json`;
}

/**
 * Fetch one story's body. Returns null on 404, on a non-JSON
 * answer, on a malformed body, or on any network failure — the
 * caller treats null as "story not found", the same state a failed
 * section-chunk import produced before this step. Never throws.
 */
export async function fetchStoryBody(slug: string): Promise<StoryBody | null> {
  try {
    const res = await fetch(storyDataUrl(slug));
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('json')) return null;
    const data: unknown = await res.json();
    if (!data || typeof data !== 'object') return null;
    const body = data as StoryBody;
    if (typeof body.slug !== 'string' || !Array.isArray(body.sections)) return null;
    return body;
  } catch {
    return null;
  }
}
