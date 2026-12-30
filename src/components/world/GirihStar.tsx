import { useEffect, useRef, useState } from 'react';

/**
 * The Girih Star — the world's signature (design-study §6): an
 * eight-point khatam star (two squares turned 45° over each other)
 * inside an octagon ring, with a small octagon heart. On the world
 * home it DRAWS itself once — stroke-dashoffset over ~900 ms, fired
 * by IntersectionObserver, once only. Everywhere else, and in the
 * .calm/.still performance tiers or under reduced motion, it is
 * simply present, fully drawn. Transform/opacity law untouched:
 * the only animated property is the stroke offset of one SVG.
 */
export function GirihStar({ size = 72, className = '' }: { size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || root.classList.contains('calm') || root.classList.contains('still')) {
      setInstant(true);
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const strokeProps = {
    pathLength: 100,
    strokeDasharray: 100,
    strokeDashoffset: drawn ? 0 : 100,
    style: {
      transition: instant ? 'none' : 'stroke-dashoffset 900ms var(--ease-lux, cubic-bezier(0.16, 1, 0.3, 1))',
    },
  } as const;

  const square = (rotate: number) => (
    <rect
      x="26"
      y="26"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      transform={`rotate(${rotate} 50 50)`}
      {...strokeProps}
    />
  );

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Girih star"
    >
      <polygon
        points="50,4 79,21 96,50 79,79 50,96 21,79 4,50 21,21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.55"
        {...strokeProps}
      />
      {square(0)}
      {square(45)}
      <polygon
        points="50,38 58.5,41.5 62,50 58.5,58.5 50,62 41.5,58.5 38,50 41.5,41.5"
        fill="currentColor"
        stroke="none"
        opacity={drawn ? 0.9 : 0}
        style={{ transition: instant ? 'none' : 'opacity 500ms var(--ease-lux, cubic-bezier(0.16, 1, 0.3, 1)) 650ms' }}
      />
    </svg>
  );
}
