// The four How It Works steps as small LOOPING ANIMATIONS
// (owner's wish, 2026-11-03: "animations in loop instead of
// these" static icons). Each is a tiny inline-SVG scene in the
// Night Road language — lapis lines, one amber moment — built
// from stroke-dashoffset, transform and opacity only. Loops are
// calm (3–4s), pause off-screen (the section toggles
// .anim-offscreen), and freeze under prefers-reduced-motion.

export function SceneSearch() {
  return (
    <svg viewBox="0 0 120 72" className="anim-scene h-full w-full" aria-hidden="true">
      <path d="M14,50 C40,28 80,28 106,50" stroke="var(--accent)" strokeOpacity="0.25" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M14,50 C40,28 80,28 106,50" stroke="var(--accent)" strokeWidth="2" fill="none" strokeLinecap="round" className="anim-march" strokeDasharray="5 7" />
      <circle cx="14" cy="50" r="4" fill="var(--accent)" />
      <circle cx="106" cy="50" r="4" fill="var(--route-glow)" />
      <g className="anim-bob">
        <path d="M106,38 c-4.5,-5 -4.5,-10 0,-13 c4.5,3 4.5,8 0,13 Z" fill="var(--route-glow)" opacity="0.9" transform="translate(0,-6)" />
      </g>
      <circle r="3" fill="#FFD98A" className="anim-pulse" />
    </svg>
  );
}

export function SceneBus() {
  return (
    <svg viewBox="0 0 120 72" className="anim-scene h-full w-full" aria-hidden="true">
      <line x1="6" y1="58" x2="114" y2="58" stroke="var(--text-primary)" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="58" x2="114" y2="58" stroke="var(--text-primary)" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 14" className="anim-road" />
      <g className="anim-bus-bob">
        <rect x="33" y="16" width="54" height="32" rx="8" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeWidth="2" />
        <rect x="40" y="23" width="9" height="9" rx="2" fill="var(--accent)" fillOpacity="0.45" />
        <rect x="53" y="23" width="9" height="9" rx="2" fill="var(--accent)" fillOpacity="0.45" />
        <rect x="66" y="23" width="9" height="9" rx="2" fill="var(--accent)" fillOpacity="0.45" />
        <line x1="33" y1="38" x2="87" y2="38" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.5" />
        <g className="anim-wheel">
          <circle cx="47" cy="49" r="6" fill="#0B0E13" stroke="var(--text-secondary)" strokeWidth="2" />
          <line x1="47" y1="44.5" x2="47" y2="53.5" stroke="var(--text-secondary)" strokeWidth="1.6" />
        </g>
        <g className="anim-wheel">
          <circle cx="73" cy="49" r="6" fill="#0B0E13" stroke="var(--text-secondary)" strokeWidth="2" />
          <line x1="73" y1="44.5" x2="73" y2="53.5" stroke="var(--text-secondary)" strokeWidth="1.6" />
        </g>
      </g>
    </svg>
  );
}

const SEAT_POS: [number, number][] = [
  [24, 12], [42, 12], [66, 12], [84, 12],
  [24, 30], [42, 30], [66, 30], [84, 30],
  [24, 48], [42, 48], [66, 48], [84, 48],
];

export function SceneSeats() {
  return (
    <svg viewBox="0 0 120 72" className="anim-scene h-full w-full" aria-hidden="true">
      {SEAT_POS.map(([x, y], i) => {
        const chosen = i === 6; // middle row, right block — the pick
        // Pre-filled twins cross-faded by OPACITY (composited);
        // animating fill-opacity instead would repaint every frame.
        return (
          <g key={i}>
            <rect x={x} y={y} width="13" height="12" rx="3.5" fill="none"
              stroke={chosen ? 'var(--route-glow)' : 'var(--accent)'} strokeWidth="1.6" />
            <rect x={x} y={y} width="13" height="12" rx="3.5"
              className={chosen ? 'anim-seat-chosen' : 'anim-seat'}
              style={{ animationDelay: `${(i % 6) * 0.22}s`, opacity: 0 }}
              fill={chosen ? 'var(--route-glow)' : 'var(--accent)'} />
          </g>
        );
      })}
    </svg>
  );
}

export function SceneTicket() {
  return (
    <svg viewBox="0 0 120 72" className="anim-scene h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="ticketClip">
          <rect x="18" y="16" width="84" height="40" rx="6" />
        </clipPath>
      </defs>
      <rect x="18" y="16" width="84" height="40" rx="6" fill="var(--accent)" fillOpacity="0.07" stroke="var(--accent)" strokeWidth="2" />
      <line x1="78" y1="20" x2="78" y2="52" stroke="var(--text-primary)" strokeOpacity="0.25" strokeWidth="1.6" strokeDasharray="3 4" />
      <g className="anim-qr" fill="var(--text-primary)">
        <rect x="84" y="24" width="5" height="5" rx="1" />
        <rect x="92" y="24" width="5" height="5" rx="1" opacity="0.65" />
        <rect x="84" y="32" width="5" height="5" rx="1" opacity="0.65" />
        <rect x="92" y="32" width="5" height="5" rx="1" />
        <rect x="88" y="40" width="5" height="5" rx="1" opacity="0.8" />
      </g>
      <g className="anim-check">
        <circle cx="42" cy="36" r="11" fill="none" stroke="var(--success)" strokeWidth="2.4" />
        <path d="M36.5,36 l4,4 l7,-8" fill="none" stroke="var(--success)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="anim-check-path" />
      </g>
      <g clipPath="url(#ticketClip)">
        <rect className="anim-shine" x="-30" y="10" width="16" height="52" fill="#FFFFFF" opacity="0.10" transform="rotate(14 0 36)" />
      </g>
    </svg>
  );
}
