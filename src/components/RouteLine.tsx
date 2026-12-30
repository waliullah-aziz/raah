interface RouteLineProps {
  from: string;
  to: string;
  animated?: boolean;
  className?: string;
}

/**
 * The Route Line — RAAH's signature motif (Design System v1 §1).
 * Origin lapis dot, hairline track, amber destination dot.
 * Functional first: it shows the journey. It appears in the hero,
 * on trip cards, on the ticket, and in empty states.
 *
 * When `animated` (hero only), the line is alive — the Route Journey:
 * a halo breathes off the origin, a light glides the track to the
 * destination, and a soft ring receives it there. Transform + opacity
 * only (Butter Pass); the beats share one cycle in index.css.
 */
export function RouteLine({ from, to, animated = false, className = '' }: RouteLineProps) {
  return (
    <div
      className={`flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label={`${from} → ${to}`}
    >
      {/* Origin — lapis dot (with a departure halo when animated) */}
      <span className="relative flex-shrink-0">
        {animated && (
          <span aria-hidden className="route-origin-halo absolute inset-0 rounded-full bg-[var(--accent)]" />
        )}
        <span className="relative block h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)]" />
      </span>

      <span
        key={from}
        className="whitespace-nowrap text-sm font-semibold text-[var(--text-primary)] animate-crossfade"
      >
        {from}
      </span>

      {/* Track — gradient hairline, draws in when animated. The gradient
          mirrors in RTL (rtl:bg-gradient-to-l) so lapis always starts at
          the origin dot and amber always lands on the destination. When
          animated, a light (the traveler) glides along the track. */}
      <span className="relative mx-1 h-[2px] min-w-8 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
        <span
          className={`absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-strong)] to-[var(--route-glow)] rtl:bg-gradient-to-l ${
            animated ? 'route-line-draw' : ''
          }`}
        />
        {animated && (
          <span
            aria-hidden
            className="route-traveler absolute start-0 top-0 h-full w-[30%] rounded-full bg-[linear-gradient(90deg,transparent,var(--accent-strong)_30%,#ffffff_50%,var(--accent-strong)_70%,transparent)] rtl:bg-[linear-gradient(270deg,transparent,var(--accent-strong)_30%,#ffffff_50%,var(--accent-strong)_70%,transparent)]"
          />
        )}
      </span>

      <span
        key={to}
        className="whitespace-nowrap text-sm font-semibold text-[var(--text-primary)] animate-crossfade"
      >
        {to}
      </span>

      {/* Destination — the road light, warm amber (with an arrival ring
          when animated) */}
      <span className="relative flex-shrink-0">
        {animated && (
          <span aria-hidden className="route-dest-ring absolute inset-0 rounded-full border-2 border-[var(--route-glow)]" />
        )}
        <span className="relative block h-2.5 w-2.5 rounded-full bg-[var(--route-glow)] shadow-[0_0_8px_color-mix(in_srgb,var(--route-glow)_65%,transparent)]" />
      </span>
    </div>
  );
}
