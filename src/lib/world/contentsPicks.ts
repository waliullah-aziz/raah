import type { StoryCardData } from './types';

/** ISSUE-AS-HOMEPAGE (hourly research run 38, 2026-12-01; editorial
 *  sweep #6 item 2): the home's contents band lists one story per
 *  story door. The picks are ORDERED candidate lists — primary
 *  first, alternates after — so the dedup law can swap without
 *  inventing a new pick: a candidate that equals today's Story of
 *  the Day is skipped for the next candidate of the same door.
 *
 *  Selection rule (no invention): every candidate carries a REAL
 *  photograph (no cover/plate — cover-led rows need images) and the
 *  strongest hook of its door, judged from the card hooks as
 *  written. Picks, in door order:
 *  - story: Tillya Tepe — "20,600 pieces of gold in six graves…"
 *  - places: Minaret of Jam — "A 65-metre brick tower, alone in a gorge…"
 *  - land: Band-e Amir — "Six lakes of impossible blue…"
 *  - people: Ahmad Shah Baba — "One jirga in 1747 crowned a cavalryman…"
 *  - hands: Lapis Lazuli — "For six thousand years, one mountain…"
 *  Alternates are the next-strongest hooks of the same door.
 *  The module holds strings only — no corpus import — so the home
 *  chunk and the prerender can both read it for free. */
export const CONTENTS_DOORS = ['story', 'places', 'land', 'people', 'hands'] as const;

export const CONTENTS_PICKS: Record<(typeof CONTENTS_DOORS)[number], string[]> = {
  story: ['tillya-tepe', 'rumi-of-balkh', 'the-tricolour'],
  places: ['minaret-of-jam', 'bamiyan', 'ai-khanoum'],
  land: ['band-e-amir', 'noshaq', 'wakhan-corridor'],
  people: ['ahmad-shah-baba', 'buzkashi', 'rashid-khan'],
  hands: ['lapis-lazuli', 'herat-glassblowing', 'rubab'],
};

/** Resolve the five contents rows from the corpus: one card per
 *  door, in CONTENTS_DOORS order, skipping any candidate that is
 *  today's Story of the Day (the dedup law — the SOTD already has
 *  its own plate band directly below). Falls back to the door's
 *  first story if every candidate is the SOTD (cannot happen with
 *  three candidates and one SOTD, but the function never throws). */
export function resolveContentsPicks(cards: StoryCardData[], sotdSlug: string): StoryCardData[] {
  const out: StoryCardData[] = [];
  for (const door of CONTENTS_DOORS) {
    const doorCards = cards.filter((c) => c.door === door);
    const pick =
      CONTENTS_PICKS[door]
        .map((slug) => doorCards.find((c) => c.slug === slug))
        .find((c) => c && c.slug !== sotdSlug) ??
      doorCards.find((c) => c.slug !== sotdSlug) ??
      doorCards[0];
    if (pick) out.push(pick);
  }
  return out;
}
