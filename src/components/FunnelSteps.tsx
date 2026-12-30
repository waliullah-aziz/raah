import { Search, Armchair, ClipboardList, Ticket, Check } from 'lucide-react';
import { useLang } from '@/lib/i18n';

// The booking funnel's progress thread (endowed-progress: arriving
// deep in the funnel with earlier steps already ticked measurably
// raises completion — and here every tick is REAL progress the
// passenger actually made, never decoration). Steps:
// 1 Search → 2 Seats → 3 Details → 4 Ticket.
const STEPS = [
  { n: 1, icon: Search, labelKey: 'funnel.search' },
  { n: 2, icon: Armchair, labelKey: 'funnel.seats' },
  { n: 3, icon: ClipboardList, labelKey: 'funnel.details' },
  { n: 4, icon: Ticket, labelKey: 'funnel.ticket' },
] as const;

export function FunnelSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  const { t } = useLang();
  return (
    <nav aria-label="Booking progress" className="mb-6">
      <ol className="flex items-start">
        {STEPS.map((step, i) => {
          const done = step.n < current;
          const active = step.n === current;
          const Icon = step.icon;
          return (
            <li key={step.n} className={`flex items-start ${i < STEPS.length - 1 ? 'flex-1' : ''}`}>
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors duration-base ${
                    done
                      ? 'bg-[var(--accent)] text-white'
                      : active
                        ? 'bg-[var(--accent-deep)] text-white ring-4 ring-[var(--accent)]/20'
                        : 'border border-[var(--border-default)] text-[var(--text-tertiary)]'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </span>
                <span
                  className={`whitespace-nowrap text-[11px] font-medium ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : done
                        ? 'text-[var(--text-secondary)]'
                        : 'text-[var(--text-tertiary)]'
                  }`}
                >
                  {t(step.labelKey)}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`mx-2 mt-4 h-px flex-1 ${done ? 'bg-[var(--accent)]' : 'bg-[var(--border-default)]'}`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
