import { FILMS } from './films';
import type { FilmItem, L3 } from './types';

/**
 * The Living Map's own data joins (Phase 0).
 *
 * FILMS PLACES-PASS — a film joins a province's panel ONLY where
 * the film's own twin or caption text names the place (the map
 * study's law: link from the work's own words, never guess). Each
 * entry below quotes the naming phrase. Films whose text names no
 * Afghan place (the newsreels, the Indian Diplomacy pair) join no
 * province; the buzkashi clip names Tajikistan in its own honest
 * label and is therefore linked NOWHERE — never faked onto an
 * Afghan province.
 */
const FILM_PROVINCES: Record<string, string[]> = {
  // twin: "Ghazni, Kandahar and Kabul filmed by a French expedition"
  'voyage-1928': ['ghazni', 'kandahar', 'kabul'],
  // twin: "A Paghman girl, one wish — Kabul's independence jashn"
  // (Paghman is a district of Kabul province; the text names Kabul.)
  'like-eagles': ['kabul'],
  // twin: "a kite party near the Kabul stadium"; caption: "in Kabul"
  kites: ['kabul'],
  // title/twin/caption name Mazar-i-Sharif, capital of Balkh
  tortillas: ['balkh'],
  // twin: "Kabul bakers"; caption: "Inside a Kabul bakery"
  'bakery-kabul': ['kabul'],
  // twin/caption: "the Wakhan Corridor" (Wakhan, Badakhshan)
  'river-wakhan': ['badakhshan'],
  'driving-wakhan': ['badakhshan'],
  // twin: "men and boys in Kabul"; caption: "footage from Kabul"
  'kabul-trash': ['kabul'],
};

export function filmsOfProvince(provinceId: string): FilmItem[] {
  return FILMS.filter((f) => (FILM_PROVINCES[f.slug] ?? []).includes(provinceId));
}

/**
 * Landform label anchors (the study §5.2 cartographic placements —
 * label positions on the relief, hand-set; they are NOT data
 * points). Names ride the i18n keys world.land*.
 */
export interface LandformAnchor {
  key: string;
  lon: number;
  lat: number;
}

export const LANDFORMS: LandformAnchor[] = [
  { key: 'world.landHinduKush', lon: 70.6, lat: 36.3 },
  { key: 'world.landAmuDarya', lon: 67.0, lat: 37.9 },
  { key: 'world.landHelmand', lon: 64.0, lat: 31.6 },
  { key: 'world.landDashtMargo', lon: 62.4, lat: 30.7 },
];

/**
 * The map's data credits — they travel onto the Credits page like
 * every other asset's (the study's credit law). Names are dataset
 * names and print as the sources name themselves.
 *
 * MAP 2D REBUILD (2026-11-27, owner order 23:08): the NASA SRTM
 * terrain credit is REMOVED with the heightmaps — the flat map
 * ships no relief data, so nothing may claim it does. Only the
 * COD-AB boundary set remains, which is what the SVG is drawn from.
 */
export interface MapDataCredit {
  name: string;
  credit: string;
  page: string;
}

export const MAP_DATA_CREDITS: MapDataCredit[] = [
  {
    name: 'Province boundaries',
    credit: 'Afghanistan administrative boundaries (COD-AB), OCHA / AGCHO — via the Humanitarian Data Exchange, CC BY-IGO',
    page: 'https://data.humdata.org/dataset/cod-ab-afg',
  },
  {
    name: 'Capital places',
    credit: 'Capital coordinates from the same COD-AB boundary set (OCHA / AGCHO), CC BY-IGO',
    page: 'https://data.humdata.org/dataset/cod-ab-afg',
  },
];

export type { L3 };
