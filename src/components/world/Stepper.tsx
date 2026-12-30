// «About Afghanistan» — the sticky-graphic stepper (editorial-
// magazines brief, item 1; built run 37).
//
// The Pudding / Scrollama pattern, hand-rolled — no new
// dependency, no scroll listener, no getBoundingClientRect per
// frame: one SVG timeline pinned with CSS `position: sticky`
// while a column of short text steps scrolls past. An
// IntersectionObserver collapsed to the viewport's centre line
// (rootMargin -50% / -50%, threshold 0 — Scrollama's offset 0.5)
// fires only when a step's edge crosses that line, in either
// direction; the callback then reads which step sits at or above
// the line and sets the active index. The graphic never changes,
// only its state does: the dot fills, the progress line grows.
//
// Layout: desktop is two columns — the graphic sticky in its own
// column (grid items-start, so the sticky element is not trapped
// by a stretched parent) — and mobile is one column with the
// graphic sticky at the top, docked under the world header
// (top-14), carrying a horizontal dot strip + the active year.
// Steps are real DOM text in an <ol> (accessible by construction);
// the SVG is aria-hidden — the years live in the steps too.
//
// Reduced motion / .calm: the state logic stays fully working —
// only the transitions are killed (CSS, see .w-stepper-* rules).
// Cheap-phone gate: one SVG + text + one observer; no video, no
// WebGL, no extra JS.
import { useEffect, useRef, useState } from 'react';
import { routeArrow, useLang } from '@/lib/i18n';
import type { StoryStepperStep } from '@/lib/world/types';
import { L, locDigits } from './bits';

/** The vertical timeline's geometry (desktop). Dots sit at
 *  y = TOP + i * STEP for i in 0..n-1. */
const V_TOP = 40;
const V_BOTTOM = 520;
const V_HEIGHT = 560;

/** The horizontal strip's geometry (mobile). */
const H_LEFT = 30;
const H_RIGHT = 330;
const H_Y = 16;

export function StoryStepper({ steps }: { steps: StoryStepperStep[] }) {
  const { lang } = useLang();
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const n = steps.length;
  const rtl = lang === 'fa' || lang === 'ps';

  useEffect(() => {
    const els = stepRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (els.length === 0) return;
    // Which step sits at or above the viewport's middle line.
    // Runs only on observer crossings — never per frame, never
    // on a scroll listener.
    const update = () => {
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= mid) idx = i;
      });
      setActive(idx);
    };
    const io = new IntersectionObserver(update, {
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    });
    els.forEach((el) => io.observe(el));
    update();
    return () => io.disconnect();
  }, [n]);

  if (n < 2) return null;

  const frac = active / (n - 1);
  const vStep = (V_BOTTOM - V_TOP) / (n - 1);
  const vY = (i: number) => V_TOP + i * vStep;
  const hStep = (H_RIGHT - H_LEFT) / (n - 1);
  const hX = (i: number) => H_LEFT + i * hStep;
  // The line sits on the reading-start side: left in LTR, right
  // in RTL (physical coordinates — SVG does not mirror itself).
  const vLineX = rtl ? 100 : 20;
  const vLabelX = rtl ? 82 : 38;
  const span = `${locDigits(steps[0].year, lang)} ${routeArrow(lang)} ${locDigits(steps[n - 1].year, lang)}`;

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-10">
      {/* The graphic — sticky. Mobile: a docked bar under the
          world header (opaque field + hairline, so steps scroll
          beneath it, never through it). Desktop: its own column,
          pinned 96px down, transparent. */}
      <div className="w-stepper-graphic sticky top-14 z-20 -mx-4 border-b border-[var(--w-rule)] bg-[var(--w-field)] px-4 py-3 sm:-mx-6 sm:px-6 lg:top-24 lg:z-auto lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
        {/* Mobile: horizontal dot strip + the active year, large. */}
        <div className="lg:hidden">
          <svg viewBox="0 0 360 40" className="block w-full" aria-hidden="true">
            <line x1={H_LEFT} y1={H_Y} x2={H_RIGHT} y2={H_Y} stroke="var(--w-rule)" strokeWidth="2" />
            <line
              x1={H_LEFT} y1={H_Y} x2={H_RIGHT} y2={H_Y}
              stroke="var(--w-lapis-fill)" strokeWidth="2.5"
              pathLength={1} strokeDasharray="1" strokeDashoffset={1 - frac}
              className="w-stepper-line"
            />
            {steps.map((s, i) => (
              <circle
                key={s.year} cx={hX(i)} cy={H_Y} r={i === active ? 8 : 6}
                fill={i <= active ? 'var(--w-lapis-fill)' : 'var(--w-field)'}
                stroke={i <= active ? 'var(--w-lapis-fill)' : 'var(--w-rule)'}
                strokeWidth="2"
                className="w-stepper-dot"
              />
            ))}
          </svg>
          <p className="wt-h2 mt-1 font-display tabular-nums text-[var(--w-ink)]">
            {locDigits(steps[active].year, lang)}
          </p>
          <p className="wt-data text-[var(--w-data)]">{span}</p>
        </div>
        {/* Desktop: the vertical timeline. */}
        <div className="hidden lg:block">
          <svg viewBox={`0 0 120 ${V_HEIGHT}`} className="block h-[560px] w-[120px]" aria-hidden="true">
            <line x1={vLineX} y1={V_TOP} x2={vLineX} y2={V_BOTTOM} stroke="var(--w-rule)" strokeWidth="2" />
            <line
              x1={vLineX} y1={V_TOP} x2={vLineX} y2={V_BOTTOM}
              stroke="var(--w-lapis-fill)" strokeWidth="2.5"
              pathLength={1} strokeDasharray="1" strokeDashoffset={1 - frac}
              className="w-stepper-line"
            />
            {steps.map((s, i) => (
              <g key={s.year}>
                <circle
                  cx={vLineX} cy={vY(i)} r={i === active ? 9 : 6.5}
                  fill={i <= active ? 'var(--w-lapis-fill)' : 'var(--w-field)'}
                  stroke={i <= active ? 'var(--w-lapis-fill)' : 'var(--w-rule)'}
                  strokeWidth="2"
                  className="w-stepper-dot"
                />
                <text
                  x={vLabelX} y={vY(i) + 5} textAnchor={rtl ? 'end' : 'start'}
                  fill={i <= active ? 'var(--w-ink)' : 'var(--w-data)'}
                  className="w-stepper-year"
                >
                  {locDigits(s.year, lang)}
                </text>
              </g>
            ))}
          </svg>
          <p className="wt-data mt-4 text-[var(--w-data)]">{span}</p>
        </div>
      </div>

      {/* The steps — one idea each, tall enough that only one
          crosses the centre line at a time. */}
      <ol className="mt-2 lg:mt-0">
        {steps.map((step, i) => (
          <li
            key={step.year}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            aria-current={active === i ? 'step' : undefined}
            className="w-stepper-step flex min-h-[68vh] items-center lg:min-h-[78vh]"
          >
            <div
              className={`relative w-full rounded-2xl px-4 py-5 sm:px-5 ${
                active === i ? 'bg-[var(--w-plate)]' : ''
              }`}
            >
              {active === i ? (
                <span aria-hidden className="absolute inset-y-0 start-0 w-[3px] rounded-full bg-[var(--w-lapis-fill)]" />
              ) : null}
              {/* Inactive steps dim by TOKEN, never by opacity
                  (WCAG 1.4.3, run 44): opacity-55 rendered the year
                  at 2.31:1 / 2.24:1 and the body at 2.23:1 / 3.39:1 —
                  no opacity value reaches 4.5:1. --w-data measures
                  4.91 light / 5.92 dark. The active/inactive
                  distinction is carried by the token step + the dot
                  fill + the card background. */}
              <p className={`wt-data tabular-nums ${active === i ? 'text-[var(--w-lapis)]' : 'text-[var(--w-data)]'}`}>
                {locDigits(step.year, lang)}
              </p>
              <p className={`wt-body mt-2 ${active === i ? 'text-[var(--w-body)]' : 'text-[var(--w-data)]'}`}>{L(step.text, lang)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
