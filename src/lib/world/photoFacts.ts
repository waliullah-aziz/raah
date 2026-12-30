// «About Afghanistan» — the photo-facts accessor (PERFORMANCE
// PASS, 2026-11-27): the galleryItem-shaped lookup over the
// generated tile facts (photoFacts.generated.ts), for every
// surface that shows photographs without needing the Gallery's
// lightbox notes — story heroes, province shelves, the map
// panels. The Gallery page itself keeps the full GALLERY.
import { PHOTO_FACTS, PHOTO_NOTES } from './photoFacts.generated';
import type { L3, PhotoFact } from './types';

const BY_SLUG = new Map<string, PhotoFact>(PHOTO_FACTS.map((f) => [f.slug, f]));

/** The tile facts of one photograph, by gallery slug — the same
 *  undefined-for-unknown contract as galleryItem. */
export const photoItem = (slug: string): PhotoFact | undefined => BY_SLUG.get(slug);

/** The note of a province-face photograph (the map panel's
 *  caption) — generated for the face slugs only. */
export const photoNote = (slug: string): L3 | undefined => PHOTO_NOTES[slug];

export { PHOTO_FACTS };
