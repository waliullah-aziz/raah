import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { GirihPattern } from './GirihPattern';
import { Reveal } from './Reveal';

/** Hero band for content/legal pages — pattern motif, no imagery.
 * `roadThread` (About/Help/Tips only — the Chaikhana): the host draws
 * the road on the table before he speaks — a short lapis→amber line,
 * drawn once with the family's route-line-draw (transform only, then
 * still). About keeps its full Herat→Kabul RouteLine instead. */
export function PageHero({ title, subtitle, children, roadThread = false }: { title: string; subtitle?: string; children?: ReactNode; roadThread?: boolean }) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
      <GirihPattern className="pointer-events-none absolute inset-0 h-full w-full text-[var(--text-primary)] opacity-[0.04]" />
      <div className="pointer-events-none absolute -top-[30%] left-[20%] h-[36vh] w-[36vh] rounded-full bg-[var(--accent)]/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display max-w-2xl text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{subtitle}</p>}
        {roadThread && (
          <div aria-hidden className="mt-6 flex w-40 items-center">
            <span className="block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--accent)]" />
            <span className="relative mx-1 h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <span className="route-line-draw absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)] rtl:bg-gradient-to-l" />
            </span>
            <span className="block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--route-glow)]" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">{children}</h2>
      {/* ANIM-10 #9: a destination dot travels its short rule as the
          section enters (scroll-scrubbed SDA; at rest — and in every
          tier without the timeline — it simply sits at the rule's
          end, a finished mark). */}
      <div aria-hidden className="guide-marker relative mt-3 h-[2px] w-[34px] rounded-full bg-[var(--border-default)]">
        <span className="guide-marker-dot absolute h-[7px] w-[7px] rounded-full bg-[var(--route-glow)]" style={{ insetInlineStart: 0, top: '-2.5px' }} />
      </div>
    </>
  );
}

/** Accordion FAQ, matching the home page pattern. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Reveal>
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="card overflow-hidden animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(i, 6)})` }}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
            <span className="text-sm font-semibold text-[var(--text-primary)]">{item.q}</span>
            <ChevronDown className={`h-4 w-4 flex-shrink-0 text-[var(--text-tertiary)] transition-transform duration-base ease-standard ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && (
            /* Same road-thread as the home FAQ: a lapis hairline at the
               reading-start edge, RTL-correct. */
            <div className="px-5 pb-4 animate-crossfade border-s-2 border-[var(--accent)]">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
    </Reveal>
  );
}

/** A titled prose section used by About and the legal pages.
 * `fleck` (About only): one pyrite fleck of amber before the heading
 * — the design soul's lapis law (gold points suspended in deep blue),
 * spent on the house's own story and nowhere else in prose. */
export function ProseSection({ title, body, fleck = false }: { title: string; body: string; fleck?: boolean }) {
  return (
    <Reveal>
      <section>
        <h2 className={`${fleck ? 'flex items-center gap-2.5' : ''} text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl`}>{fleck && <span aria-hidden className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--route-glow)]" />}{title}</h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">{body}</p>
      </section>
    </Reveal>
  );
}
