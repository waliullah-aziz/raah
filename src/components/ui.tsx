import { useEffect, useRef } from 'react';
import { useLang } from '@/lib/i18n';
import { formatDate, formatShamsiDate, formatTime } from '@/lib/api';
import { daysUntilLocal } from '@/lib/dates';

/**
 * CountUp — a stat number that counts itself when it scrolls into view.
 * One rAF run (~900ms, ease-out cubic), tabular digits, then it rests at
 * the true value forever. prefers-reduced-motion (and no-IO engines)
 * land on the final number instantly — the count is decoration, the
 * number is the content.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      el.textContent = String(value);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const DURATION = 900;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.disconnect();
          const step = (ts: number) => {
            if (start === null) start = ts;
            const p = Math.min(1, (ts - start) / DURATION);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(eased * value));
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular">
      0
    </span>
  );
}

/**
 * GuardsLamp — bible §16, The Night Guard with a Lamp. One amber dot
 * breathing slowly (opacity only) above a short lapis→amber thread of
 * road. The SAME lamp marks every empty, error and loading moment, so
 * the guard is recognisable everywhere. The wrapper carries
 * .anim-scene, so the standing law applies untouched: frozen while
 * scrolling (.is-scrolling), still in the calm tier, still under
 * prefers-reduced-motion (base opacity 1 = the lamp simply shines).
 */
export function GuardsLamp() {
  return (
    <span className="anim-scene flex flex-col items-center gap-2" aria-hidden="true">
      <span className="guard-lamp" />
      <span className="guard-thread" />
    </span>
  );
}

export function LoadingSpinner({ message }: { message?: string }) {
  return (
    <div className="loader-appear flex flex-col items-center justify-center gap-4 py-24">
      <GuardsLamp />
      {message && <p className="text-sm text-[var(--text-secondary)]">{message}</p>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  message,
  action,
  compact,
}: {
  icon?: React.ReactNode;
  title: string;
  message: string;
  action?: { label: string; onClick: () => void };
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-tertiary)] ${compact ? 'py-10' : 'py-20'} px-6 text-center animate-fade-in`}>
      <GuardsLamp />
      {icon && <div className="text-[var(--text-tertiary)]">{icon}</div>}
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3>
      <p className="max-w-sm text-sm text-[var(--text-secondary)]">{message}</p>
      {action && (
        <button onClick={action.onClick} className="btn-primary mt-1">
          {action.label}
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  message,
  action,
}: {
  message: string;
  action?: { label: string; onClick: () => void };
}) {
  // The guard never panics: no red theatre — the lamp, one honest
  // sentence in plain type, and (where the caller supplies one) one
  // clear next action. Callers that pass only a message are unchanged.
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-tertiary)] py-14 px-6 text-center animate-fade-in">
      <GuardsLamp />
      <p className="max-w-sm text-sm text-[var(--text-primary)]">{message}</p>
      {action && (
        <button onClick={action.onClick} className="btn-primary mt-1">
          {action.label}
        </button>
      )}
    </div>
  );
}

export function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-5 w-5' };
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${sizes[size]} ${i <= Math.round(rating) ? 'text-amber-400' : 'text-[var(--border-default)]'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * CompanyRating — the only honest way to show a company rating.
 * Rated (reviewCount > 0): stars + number, the mean of real review rows.
 * Unrated: a "New" pill — no stars, no number. The stored `rating` seed
 * (migration 001 stamped every company 4.0 at birth) is never displayed.
 * A missing count (a caller that forgot the stats) also reads "New":
 * fail honest, never fail invented.
 */
export function CompanyRating({ reviewCount, avgRating, size = 'sm', showNumber = true }: {
  reviewCount?: number;
  avgRating?: number | null;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}) {
  const { t } = useLang();
  if ((reviewCount ?? 0) <= 0 || avgRating == null) {
    return <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">{t('company.new')}</span>;
  }
  return (
    <span className="flex items-center gap-1.5">
      <StarRating rating={avgRating} size={size} />
      {showNumber && <span className="text-xs font-semibold text-amber-400">{avgRating.toFixed(1)}</span>}
    </span>
  );
}


/**
 * ShamsiLine — the Solar Hijri twin of a Gregorian date, as a quiet
 * second line (Ten Improvements, item 2). Renders nothing in English;
 * in Dari/Pashto it shows the day the passenger actually plans by, in
 * the tertiary footnote register under the date it belongs to.
 */
export function ShamsiLine({ date, className = '' }: { date: string; className?: string }) {
  const { lang } = useLang();
  const shamsi = formatShamsiDate(date, lang);
  if (!shamsi) return null;
  return (
    <span className={`block text-xs font-normal leading-snug text-[var(--text-tertiary)] ${className}`}>
      {shamsi}
    </span>
  );
}

/**
 * RelativeDayLine — the unmisreadable twin of a departure date
 * (Ten Improvements, item 10): "Today", "Tomorrow", "In 3 days",
 * as a quiet line under the date it belongs to. The absolute date
 * always stays — the relative word accompanies, never replaces.
 *
 * Window: product research puts the useful life of "in N days" at
 * about a week; past that the absolute date (with its weekday) is
 * the clearer signal, so the line rests. Past departures get no
 * line at all. The count is calendar days via daysUntilLocal() —
 * a bus tomorrow morning is "Tomorrow" even at 20 hours away.
 * Wording lives in the i18n dictionaries (not Intl.RelativeTime
 * Format): trimmed-ICU Android builds silently fall back to English
 * for Pashto (the item-2 find), the dictionaries never do — and
 * relInDays is only called with count >= 2, so each language's
 * string carries its own correct form for that band (English
 * plural, Dari singular-after-numeral, Pashto oblique plural),
 * the same caller-picks-the-key pattern as the seat-line pair.
 */
export function RelativeDayLine({ date, className = '' }: { date: string; className?: string }) {
  const { t, plural } = useLang();
  const days = daysUntilLocal(date);
  if (days < 0 || days > 7) return null;
  const label = days === 0
    ? t('bookings.relToday')
    : days === 1
      ? t('bookings.relTomorrow')
      : plural('bookings.relInDays', days);
  return (
    <span className={`block text-xs font-medium leading-snug text-[var(--text-secondary)] ${className}`}>
      {label}
    </span>
  );
}

/**
 * DateEcho — the date a passenger can read (Cycle 4, build step 3).
 *
 * A native `<input type="date">` shows whatever the OPERATING SYSTEM
 * says — Latin digits, month-first US order on many Afghan phones —
 * and no page attribute can change that (Chrome docs: "Web authors
 * have no way to change the date format"). The documented answer is
 * to show the date next to the field. This is the print-back: the
 * chosen day in the passenger's own words, under the input it came
 * from — localized Gregorian WITH a weekday (the native control never
 * shows one), the Shamsi twin in Dari/Pashto, and the relative word
 * ("Today" / "Tomorrow" / "In 3 days") while the day is within a week.
 *
 * It is the BookingsPage stack (formatDate + ShamsiLine +
 * RelativeDayLine) packaged for reuse — no new pattern, no new keys,
 * no new dependency. Display-only: it never touches the input's
 * value, validation or navigation. Renders nothing when the field is
 * empty, so a cleared date leaves no stale words behind. Leading is
 * snug (2026-11-30 fold pass): a 3-line echo is a caption stack,
 * and 1.375 keeps it readable in every script while buying back
 * 3px a line against the mobile fold budget.
 */
export function DateEcho({ date, className = '' }: { date: string; className?: string }) {
  const { lang } = useLang();
  if (!date) return null;
  return (
    <span className={`mt-1 block text-xs leading-snug text-[var(--text-tertiary)] ${className}`}>
      {formatDate(date, lang)}
      <ShamsiLine date={date} />
      <RelativeDayLine date={date} />
    </span>
  );
}

/**
 * TimeEcho — the clock time a staff member can read (Cycle 5, step 1).
 *
 * The date input's twin for the time input: a native `<input
 * type="time">` shows whatever the OPERATING SYSTEM says — "08:00 AM"
 * on a US-locale phone, even on a Dari page — and no page attribute
 * can change that (the same Formgong-tested rule as the date input:
 * the value is always HH:MM, the display is the OS's). The answer is
 * the same print-back: the chosen time in the reader's own clock,
 * under the input it came from — formatTime, so English keeps "8:00
 * AM" and Dari/Pashto get the pinned 24-hour "08:00" (the regional
 * convention hesabyar states outright: "Time always 24h latin digits
 * (unchanged by language)"). No new pattern, no new keys, no new
 * dependency. Display-only: it never touches the input's value or
 * validation. Renders nothing when the field is empty.
 */
export function TimeEcho({ time, className = '' }: { time: string; className?: string }) {
  const { lang } = useLang();
  if (!time) return null;
  return (
    <span className={`mt-1.5 block text-xs leading-relaxed text-[var(--text-tertiary)] ${className}`}>
      {formatTime(time, lang)}
    </span>
  );
}
