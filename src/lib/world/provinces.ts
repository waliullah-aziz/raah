/** Province holdings, computed from the data (bank 49 §4.2, Gate G4).
 *  Stories stand in their province by org file 01's assignment;
 *  photographs by org file 02's strict own-note tags; timeline rows
 *  reach a province through their linked story. Nothing here is a
 *  second hand-typed list. */
import { STORY_CARDS } from './cards';
import { TIMELINE } from './timeline';
import { PHOTO_FACTS } from './photoFacts.generated';
import type { PhotoFact, TimelineEntry } from './types';
import { GALLERY_PROVINCE } from './gallery-provinces';
import type { StoryCardData } from './types';

export const storiesOfProvince = (province: string): StoryCardData[] =>
  STORY_CARDS.filter((c) => c.province === province);

/* PERFORMANCE PASS (2026-11-27): the province shelves render
 * tiles, so they read the generated tile FACTS (gallery order
 * preserved) — the full GALLERY and its lightbox notes stay with
 * the Gallery page alone. */
export const photosOfProvince = (province: string): PhotoFact[] =>
  PHOTO_FACTS.filter((g) => GALLERY_PROVINCE[g.slug] === province);

export interface ProvinceTimelineRow { entry: TimelineEntry; index: number }
export const timelineOfProvince = (province: string): ProvinceTimelineRow[] => {
  const slugs = new Set(storiesOfProvince(province).map((c) => c.slug));
  const rows: ProvinceTimelineRow[] = [];
  TIMELINE.forEach((entry, index) => {
    if (entry.storySlug && slugs.has(entry.storySlug)) rows.push({ entry, index });
  });
  return rows;
};

/**
 * The province's face is CURATED, not picked (placement pass, Province
 * Portrait Standard): every province's card portrait is pinned here —
 * a photograph OF that province, portrait-worthy, chosen from its
 * existing gallery and story photographs — or null, where no worthy
 * photograph exists and the index draws the designed plate. The old
 * first-photo rule put a foreign soldier on Zabul, a book page on
 * Kandahar and a museum statuette on Nuristan; curation is the fix.
 * Every slug below was viewed before it was pinned.
 */
export const PROVINCE_FACE: Record<string, string | null> = {
  kabul: 'bala-hissar-1',
  kapisa: 'tagab-pomegranate-packing',
  parwan: 'salang-tunnel',
  wardak: 'wardak-river-valley',
  logar: 'mes-aynak-dig',
  panjshir: 'panjshir-1',
  bamyan: 'band-e-amir-lake',
  daykundi: 'almond-blossom-afghanistan',
  balkh: 'mazar-rowza',
  jowzjan: 'tillya-crown',
  faryab: 'maymana-khanate',
  'sar-e-pol': 'yahya-shrines',
  samangan: 'takht-e-rostam-1',
  badakhshan: 'yamchun-fortress-wakhan',
  takhar: 'ai-khanoum-landscape',
  kunduz: 'kunduz-school-building',
  baghlan: 'surkh-kotal-site',
  nangarhar: 'jalalabad-minarets',
  laghman: 'alingar-river',
  kunar: 'kunar-badel-valley',
  nuristan: 'chitraas-village',
  paktia: 'gardez-ganesha-statue',
  paktika: 'sharana-bazaar-business',
  khost: 'chilgoza-forest-khost',
  ghazni: 'ghazni-minaret-pair',
  kandahar: 'kandahar-aerial-2013',
  helmand: 'lashkari-bazar-ruins',
  zabul: 'qalat-city-fort',
  uruzgan: 'charmestan-valley',
  nimruz: 'hamun-wetland',
  herat: 'herat-citadel-2011',
  badghis: 'murghab-valley-badghis',
  farah: 'kites-farah',
  ghor: 'jam-valley',
};

/** The province's face: the curated portrait above (a gallery slug),
 *  else null (the index draws a designed plate). */
export const provinceImage = (province: string): string | null =>
  PROVINCE_FACE[province] ?? null;
