import type { ReactNode } from 'react';

/**
 * The Section Emblems (SECTIONS FIX 2026-11-27, Part C — the owner's
 * ruling: the stock Lucide chips were "the kind on the most
 * superficial websites"). ONE bespoke family for the 18 destinations,
 * drawn by hand as inline SVG on the site's own girih construction
 * language: the GirihStar's 100-unit grid, octagon rings and turned
 * squares, the seal's decagon. One stroke weight (5 units), stroke
 * only in the destination's accent colour (the parent sets
 * currentColor), a filled heart/dot only where the motif needs a
 * centre. No icon font, no Lucide, no emoji, no animation — the
 * emblem is jewellery, not clip-art: with every word covered, motif
 * + colour still tell the destinations apart (the covered-text gate).
 *
 * Motifs are drawn from each destination's own matter (the standard
 * in the build report, after the British Museum / Smithsonian /
 * Europeana / Library of Congress study): the rulers wear the full
 * khatam star — the crown translated into geometry, never a crown
 * pictogram; the records wear a summit, never a trophy.
 */
const S = {
  stroke: 'currentColor',
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const line = (x1: number, y1: number, x2: number, y2: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} fill="none" {...S} />
);
const poly = (points: string, filled = false) =>
  filled ? (
    <polygon points={points} fill="currentColor" stroke="none" />
  ) : (
    <polygon points={points} fill="none" {...S} />
  );
const dot = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;
const ring = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} fill="none" {...S} />;

/** Octagon vertices, first point up, on the 100-grid. */
const oct = (r: number) => {
  const c = 50;
  return Array.from({ length: 8 }, (_, k) => {
    const a = (-90 + k * 45) * (Math.PI / 180);
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
};
/** Decagon vertices (the seal's construction). */
const dec = (r: number) => {
  const c = 50;
  return Array.from({ length: 10 }, (_, k) => {
    const a = (-90 + k * 36) * (Math.PI / 180);
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
};
/** Pentagon heart. */
const pent = (r: number) => {
  const c = 50;
  return Array.from({ length: 5 }, (_, k) => {
    const a = (-90 + k * 72) * (Math.PI / 180);
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
};
/** A four-point star (diamond sparkle), filled. */
const star4 = (cx: number, cy: number, r: number) =>
  poly(`${cx},${cy - r} ${cx + r * 0.32},${cy - r * 0.32} ${cx + r},${cy} ${cx + r * 0.32},${cy + r * 0.32} ${cx},${cy + r} ${cx - r * 0.32},${cy + r * 0.32} ${cx - r},${cy} ${cx - r * 0.32},${cy - r * 0.32}`, true);

const book = (
  <>
    <path d="M50,32 C41,24 29,23 20,27 V73 C29,69 41,70 50,78 C59,70 71,69 80,73 V27 C71,23 59,24 50,32 Z" fill="none" {...S} />
    <path d="M50,32 V78" fill="none" {...S} />
  </>
);

const EMBLEMS: Record<string, ReactNode> = {
  /* The country in one ring: an octagon with the seeing point. */
  glance: (
    <>
      {poly(oct(37))}
      {dot(50, 50, 7)}
    </>
  ),
  /* Three steps rising inside an open arch — the guided entry. */
  'start-here': (
    <>
      <path d="M27,86 V48 A23,23 0 0 1 73,48 V86" fill="none" {...S} />
      <path d="M33,82 H46 V70 H59 V58 H68" fill="none" {...S} />
    </>
  ),
  /* A ridge line over a river bend — the land telling its story. */
  story: (
    <>
      <path d="M13,60 L33,36 L49,52 L64,32 L87,56" fill="none" {...S} />
      <path d="M13,79 C29,71 43,87 59,79 C69,74 78,81 87,77" fill="none" {...S} />
    </>
  ),
  /* A mihrab arch with a star in its crown. */
  places: (
    <>
      <path d="M31,87 V47 A19,19 0 0 1 69,47 V87" fill="none" {...S} />
      {line(22, 87, 78, 87)}
      {star4(50, 41, 9)}
    </>
  ),
  /* Terraced lake-rings under a ridge — Band-e Amir's geometry. */
  land: (
    <>
      <path d="M12,38 L31,23 L51,37 L69,25 L88,38" fill="none" {...S} />
      <ellipse cx={31} cy={64} rx={11} ry={5.5} fill="none" {...S} />
      <ellipse cx={57} cy={75} rx={13} ry={6} fill="none" {...S} />
      <ellipse cx={75} cy={60} rx={8.5} ry={4.5} fill="none" {...S} />
    </>
  ),
  /* The map mark: the seal's decagon with its pentagon heart. */
  'by-province': (
    <>
      {poly(dec(36))}
      {poly(pent(14))}
    </>
  ),
  /* The Living Map: the country raised in relief — peaks on a
     plinth, the four-point star over the highest summit. Distinct
     from by-province's map mark: this is the land itself, lifted. */
  'living-map': (
    <>
      <polyline points="14,72 32,40 44,58 57,30 72,54 86,72" fill="none" {...S} />
      {line(10, 82, 90, 82)}
      <path d="M57,8 L59.5,15.5 L67,18 L59.5,20.5 L57,28 L54.5,20.5 L47,18 L54.5,15.5 Z" fill="currentColor" stroke="none" />
    </>
  ),
  /* BIG CHANGE WAVE B2 (2026-11-28): the 'by-era', 'music' and
     'credits' emblems retire with their index cards — the emblem
     set once more names exactly the destinations the index holds. */
  /* Two heads, two shoulders, one people. */
  people: (
    <>
      {ring(35, 42, 11)}
      <path d="M21,80 C21,66 49,66 49,80" fill="none" {...S} />
      {ring(64, 38, 9)}
      <path d="M53,80 C53,68 77,68 77,80" fill="none" {...S} />
    </>
  ),
  /* The khatam star at full weight — the crown as geometry. */
  rulers: (
    <>
      <rect x="28" y="28" width="44" height="44" fill="none" {...S} />
      <rect x="28" y="28" width="44" height="44" fill="none" {...S} transform="rotate(45 50 50)" />
      {poly(oct(9), true)}
    </>
  ),
  /* The open register: a book whose pages carry name-lines. */
  register: (
    <>
      {book}
      {line(29, 44, 41, 44)}
      {line(29, 57, 41, 57)}
      {line(59, 44, 71, 44)}
      {line(59, 57, 71, 57)}
    </>
  ),
  /* The loom: warp threads crossed by one woven diamond. */
  hands: (
    <>
      {line(31, 25, 31, 75)}
      {line(43, 25, 43, 75)}
      {line(57, 25, 57, 75)}
      {line(69, 25, 69, 75)}
      {poly('50,33 65,50 50,67 35,50')}
      {line(23, 83, 77, 83)}
    </>
  ),
  /* A film frame: sprocket ticks and the inner picture. */
  films: (
    <>
      <rect x="21" y="27" width="58" height="46" rx="5" fill="none" {...S} />
      {line(33, 33, 33, 39)}
      {line(45, 33, 45, 39)}
      {line(57, 33, 57, 39)}
      {line(69, 33, 69, 39)}
      {line(33, 61, 33, 67)}
      {line(45, 61, 45, 67)}
      {line(57, 61, 57, 67)}
      {line(69, 61, 69, 67)}
      <rect x="40" y="43" width="20" height="14" fill="none" {...S} />
    </>
  ),
  /* A framed picture: a mountain line and its sun. */
  gallery: (
    <>
      <rect x="23" y="23" width="54" height="54" fill="none" {...S} />
      <path d="M31,66 L45,47 L55,58 L61,51 L70,66" fill="none" {...S} />
      {dot(62, 35, 4)}
    </>
  ),
  /* The open book with a star rising from its gutter. */
  reading: (
    <>
      {book}
      {star4(50, 16, 7)}
    </>
  ),
  /* A summit with its flag — a peak, never a trophy. */
  records: (
    <>
      <path d="M16,79 L43,29 L57,51 L65,39 L84,79" fill="none" {...S} />
      {line(43, 29, 43, 16)}
      {poly('43,16 57,20.5 43,25', true)}
    </>
  ),
  /* One rising line, three era-marks growing along it. */
  timeline: (
    <>
      <path d="M15,73 L85,27" fill="none" {...S} />
      {dot(28, 65, 4.5)}
      {dot(50, 50, 6)}
      {dot(72, 35, 7.5)}
    </>
  ),
};

export function SectionEmblem({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      {EMBLEMS[id] ?? EMBLEMS.glance}
    </svg>
  );
}

/** All destination ids carrying an emblem (probe + test surface). */
export const EMBLEM_IDS = Object.keys(EMBLEMS);
