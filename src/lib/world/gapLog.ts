// «About Afghanistan» — the missing shelf, collection half
// (expansion rule 3, 2026-11-26): a search or a question the
// library cannot answer is a gap, and a gap is only useful if it
// is collected. This module is the collection: one tiny,
// dependency-free capture to the world's already-connected
// PostHog project ("raah", org Azizi — the account predates this
// module; the app never shipped an SDK, so this speaks the
// capture HTTP API directly rather than loading posthog-js into
// the world's bundle).
//
// What is sent — and nothing else: the event name, the visitor's
// own query text, and the UI language. The distinct id is a
// random value minted per browser session (sessionStorage; it
// dies with the tab and identifies nobody across visits), and
// $geoip_disable asks PostHog not to geolocate. No names, no
// accounts, no page history.
//
// The key below is PostHog's PROJECT key: public and write-only
// by design (it can send events, it can never read them). Reading
// the shelf back needs a personal key — see hidden_files/
// missing-shelf.py in the goal workspace.
//
// Failure is silent by design: a blocked or unreachable capture
// must never touch the visitor's page. Dedupe is per session —
// the same gap fires once, however many times it is typed.

import type { Language } from '@/lib/i18n';
import { normalizeSearchText } from './searchIndex';

const POSTHOG_PROJECT_KEY = 'phc_CYanUjyPUJfRGDcMebB4CmGf6HgKySz4qF8iqnUVHQDu';
const POSTHOG_CAPTURE_URL = 'https://us.i.posthog.com/capture/';
const ANON_ID_KEY = 'raah-gap-anon';

export type GapEvent = 'world_search_missing' | 'world_helper_ungrounded';

const sent = new Set<string>();

function anonId(): string {
  try {
    let id = sessionStorage.getItem(ANON_ID_KEY);
    if (!id) {
      id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `gap-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(ANON_ID_KEY, id);
    }
    return id;
  } catch {
    return 'gap-anonymous';
  }
}

/** Record one library gap. Fire-and-forget; never throws. */
export function captureGap(event: GapEvent, query: string, lang: Language): void {
  try {
    const q = query.trim().slice(0, 200);
    if (q.length < 2 || typeof window === 'undefined') return;
    const dedupeKey = `${event}|${normalizeSearchText(q)}`;
    if (sent.has(dedupeKey)) return;
    sent.add(dedupeKey);
    void fetch(POSTHOG_CAPTURE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        api_key: POSTHOG_PROJECT_KEY,
        event,
        distinct_id: anonId(),
        properties: {
          query: q,
          lang,
          $geoip_disable: true,
          $lib: 'raah-world-gaplog',
        },
      }),
    }).catch(() => {
      // The shelf loses one note; the visitor loses nothing.
    });
  } catch {
    // Same law: collection never breaks the page.
  }
}
