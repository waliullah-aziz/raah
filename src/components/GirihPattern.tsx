import { useId } from 'react';

interface GirihPatternProps {
  className?: string;
  /** Field variant only: vertical shift of the tile grid, in pattern
   *  units. The door-page header band uses -20 so the band's window
   *  holds ONE complete centre medallion row — the corner decagons,
   *  which sit centred on the tile corners and are completed by the
   *  neighbouring tile in an open field, otherwise read as clipped
   *  half-medallions along the band's top edge (mobile audit X4). */
  patternOffsetY?: number;
  /**
   * 'field' (default): the 96px tiling whisper used in brand zones.
   * 'seal' (girih §6.2): one standalone two-scale motif — a large
   * decagram/decagon containing its own half-scale self, with a pentagon
   * heart — for the footer printer's mark and the About founder seal
   * ONLY. Same component, not a second asset; stroke-only, no fill,
   * no filter, no gradient, no animation. Strokes are non-scaling so
   * the seal reads at both footer-mark size (18px) and seal size (~80px).
   */
  variant?: 'field' | 'seal';
}

/**
 * The Girih Whisper v2 — girih-inspired decagonal linework (Timurid family,
 * research-2026-11-04-girih §6.1). Replaces the old 8-point khatam lattice:
 * a decagram star field built from the five-tile rules — every angle a
 * multiple of 36°, every polygon regular (equal edges within each scale).
 * Two-scale rhythm: the centre star carries its own smaller self (outer
 * decagon R=26, inner decagon R=13, centre pentagon R=6), echoing the
 * self-similar girih of the Timurid shrines. Corner decagons sit centred
 * on the tile corners, so neighbouring tiles complete them and the seam
 * is invisible. Pure SVG strokes in currentColor — constructed geometry,
 * never a picture; no fill, no filter, no gradient, no animation.
 * The parent controls presence via text color + opacity (use 0.05–0.08,
 * brand zones only: hero floor, auth side, ticket header, empty states).
 * Honesty label: "girih-inspired" — never a claim to reproduce a named
 * shrine's tiles.
 * Seal variant (girih §6.2): the same motif at one figure, two scales —
 * used ONLY by the footer printer's mark and the About founder seal.
 */
export function GirihPattern({ className = '', variant = 'field', patternOffsetY = 0 }: GirihPatternProps) {
  const rawId = useId();
  const id = `girih-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  // Regular n-gon vertices, first vertex pointing up (-90°), so every
  // angle in the figure is a multiple of 360/n (36° for the decagon).
  const polygonPoints = (cx: number, cy: number, r: number, n: number) =>
    Array.from({ length: n }, (_, k) => {
      const a = (-90 + (k * 360) / n) * (Math.PI / 180);
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');

  // Decagram {10/3}: join every third vertex of the decagon — one closed
  // 10-pointed star path, the girih decagon star.
  const decagramPath = (cx: number, cy: number, r: number) => {
    const pts = Array.from({ length: 10 }, (_, k) => {
      const a = (-90 + k * 36) * (Math.PI / 180);
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
    });
    let idx = 0;
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < 10; i++) {
      idx = (idx + 3) % 10;
      d += ` L ${pts[idx][0].toFixed(1)} ${pts[idx][1].toFixed(1)}`;
    }
    return `${d} Z`;
  };

  // One corner decagon + its half-scale inner self (clipped by the tile;
  // the neighbouring tiles complete it, so the seam never shows).
  const corner = (cx: number, cy: number, key: string) => (
    <g key={key}>
      <polygon points={polygonPoints(cx, cy, 17, 10)} />
      <polygon points={polygonPoints(cx, cy, 8.5, 10)} />
    </g>
  );

  // Seal variant (girih §6.2): the two-scale motif as one figure —
  // outer decagram + decagon (R=42), its half-scale self (R=21), and a
  // pentagon heart (R=10.5, the Pange). Still, stroke-only, no animation.
  if (variant === 'seal') {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        className={className}
        width="100%"
        height="100%"
        viewBox="0 0 96 96"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d={decagramPath(48, 48, 42)} vectorEffect="non-scaling-stroke" />
          <polygon points={polygonPoints(48, 48, 42, 10)} vectorEffect="non-scaling-stroke" />
          <path d={decagramPath(48, 48, 21)} vectorEffect="non-scaling-stroke" />
          <polygon points={polygonPoints(48, 48, 21, 10)} vectorEffect="non-scaling-stroke" />
          <polygon points={polygonPoints(48, 48, 10.5, 5)} vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform={patternOffsetY ? `translate(0 ${patternOffsetY})` : undefined}>
          <g fill="none" stroke="currentColor" strokeWidth="1">
            {/* Centre decagonal star, two scales + pentagon heart (Pange) */}
            <path d={decagramPath(48, 48, 26)} />
            <polygon points={polygonPoints(48, 48, 26, 10)} />
            <polygon points={polygonPoints(48, 48, 13, 10)} />
            <polygon points={polygonPoints(48, 48, 6, 5)} />
            {/* Corner decagons — tile the field */}
            {corner(0, 0, 'tl')}
            {corner(96, 0, 'tr')}
            {corner(0, 96, 'bl')}
            {corner(96, 96, 'br')}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
