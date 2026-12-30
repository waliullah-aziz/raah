import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Scroll-reveal wrapper (Design v2 §9; Butter Pass, charter §11).
 * Two engines, one choreography (+18px rise, fade):
 *  - SDA path (preferred): where CSS scroll-driven animations exist,
 *    the entrance is tied 1:1 to scroll position by the compositor
 *    (.reveal-sda + view() timeline in index.css) — it feels locked to
 *    the finger, costs no JS, and its BASE STATE IS VISIBLE, so an
 *    engine that lies about support still shows the content.
 *  - IO fallback (below): children start soft-hidden (.reveal) and ease
 *    in once when they approach the viewport.
 * Choreography rules (IO path):
 *  - Reveal ONCE, then unobserve — no re-hiding on scroll-back.
 *  - A 1.2s safety timeout reveals regardless, so content can NEVER be
 *    trapped invisible (slow devices, odd viewports, observer quirks).
 *  - No IntersectionObserver → revealed immediately.
 *  - prefers-reduced-motion: never takes the SDA path, and the CSS
 *    layer forces .reveal visible.
 * Stagger via `delay` (ms) — a transition-delay on the IO path; inert
 * under SDA, where scroll position is the only clock.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // MOTION + LUXURY §2 (2026-11-29): inside the world, the reveal
    // is ONE recipe — IO threshold 0.15, rootMargin −10%, unobserve
    // after fire, 24px / 560ms / --ease-lux (the .world-root .reveal
    // CSS carries the choreography). The world never takes the SDA
    // path (its linear timeline is not the standard's ease), and
    // the booking path below is untouched.
    if (el.closest('.world-root')) {
      let doneW = false;
      const showW = () => {
        if (doneW) return;
        doneW = true;
        el.classList.add('is-in');
      };
      const safetyW = window.setTimeout(showW, 1200);
      if (!('IntersectionObserver' in window)) {
        showW();
        return () => window.clearTimeout(safetyW);
      }
      const ioW = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              showW();
              ioW.unobserve(el);
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
      );
      ioW.observe(el);
      return () => {
        ioW.disconnect();
        window.clearTimeout(safetyW);
      };
    }

    // Butter Pass: scroll-driven path. Detection is feature-based, and
    // the swap is safe by construction — .reveal-sda hides nothing on
    // its own; only the @supports-gated animation moves it.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      !reduced &&
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline: view()')
    ) {
      el.classList.remove('reveal');
      el.classList.add('reveal-sda');
      return;
    }

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      el.classList.add('is-in');
    };
    const safety = window.setTimeout(show, 1200);
    if (!('IntersectionObserver' in window)) {
      show();
      return () => window.clearTimeout(safety);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
