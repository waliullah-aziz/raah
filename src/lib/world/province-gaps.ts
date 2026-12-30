/** Province gap notes (bank 49 §4.2/G3; org file 02's GAP NOTES,
 *  condensed at build). A province page shows its gap, never hides
 *  it: the note names what is verified, what is coming, and what is
 *  not held anywhere — no invented holdings, ever. English only for
 *  now; the page prints the note with the pending marker until the
 *  translation teams supply the Dari/Pashto forms.
 *  Coverage wave (2026-11-29): notes rewritten to the post-wave
 *  truth — the five zero provinces and most thin shelves filled;
 *  only Sar-e Pol and Faryab still show a note (two stories each). */
export interface ProvinceGap {
  note: string;
  /** A story held under another province that this page cross-names
   *  (Kapisa → the kingdom story standing in Parwan). */
  crossSlug?: string;
}

export const PROVINCE_GAPS: Record<string, ProvinceGap> = {
  badghis: {
    note: 'Badghis stands on its verified stories — the pistachio forests, and the province’s argued-over name. A third chapter is owed by a future west harvest.',
  },
  daykundi: {
    note: 'Daykundi’s verified stories stand here now — its almonds, its 2004 creation, its capital at work, and its river’s first miles.',
  },
  kapisa: {
    note: 'Kapisa’s own stories stand here now — its ancient wine, its Tagab pomegranates, the Chinese pilgrim, and Freshta Kohistani. The kingdom that gave the province its name still stands where its capital stood — in Parwan.',
    crossSlug: 'kapisa-kingdom',
  },
  kunduz: {
    note: 'Kunduz’s harvest has landed — the Sher Khan Bandar bridge, the white gold of Spinzar, the Greek hoard, and the road from Drapsaka. The melon chapter waits for sources that can carry its claims.',
  },
  laghman: {
    note: 'Laghman’s shelf is filled from its own harvest — Ashoka’s Aramaic stone, the Lampaka kingdom, and the pegmatite fields. The Mehtar Lam shrine traditions stay held, unverified, in the research bank.',
  },
  paktia: {
    note: 'Paktia’s own stories stand here now — Gardez’s fortress and its Ganesha, the historian Gardezi, and the German years. The chilgoza forests story still stands in Khost by the first-named rule.',
  },
  paktika: {
    note: 'Paktika’s own stories stand here now — Herodotus’s Pactyans, the province’s birth in 1979, and the earthquake of 2022.',
  },
  uruzgan: {
    note: 'Uruzgan’s stories stand here now — its two rivers, its almonds, the 2004 split, and Gizab. The Hazara & the Hazarajat chapter is handled with its sources’ own caution when it lands.',
  },
  baghlan: {
    note: 'One Baghlan story is still held: Rabatak — written, and held only for want of a verified photograph; the one photograph in circulation under that name is documented as showing another site. A photo watch, not a writing job.',
  },
  samangan: {
    note: 'Samangan’s shelf has filled — Takht-e Rostam, the rock-cut stupa, and Aybak the caravan town stand here now, beside the Palaeolithic caves story.',
  },
  'sar-e-pol': {
    note: 'Sar-e Pol’s second story — the refused oil survey of 1938 — has landed. The Amu Darya fields chapter is held in the research bank until it can be told from opened sources; the province stands on two strong stories until then.',
  },
  faryab: {
    note: 'Faryab’s towns are in the gallery now — Maymana and Andkhoy in depth. Its stories stand in the library — the Andkhoy carpets and the Maymana khanate; a Faryab-first chapter is owed by a future north harvest.',
  },
  wardak: {
    note: 'Wardak’s shelf has filled — its apples, its river’s source, its capital town, and its wool. No further Wardak item is held in any harvest yet.',
  },
  khost: {
    note: 'Khost’s anchor story is shared with Paktia and Paktika and stands here by the first-named rule. Its own harvest stands beside it — the 1924 rebellion and the two capitals; the stadium chapter is held for want of a photograph.',
  },
  kunar: {
    note: 'Kunar’s shelf has filled from its own harvest — the Pech pegmatites and the river join the cedar. The national-park story still spans Kunar but stands in Nuristan.',
  },
};
