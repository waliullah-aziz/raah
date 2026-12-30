import { ExternalLink } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { L, locDigits, useWorldFocus, useWorldMeta } from '@/components/world/bits';
import { RECORDS, type RecordKind } from '@/lib/world/records';

/** The record books (wave 2, research file 16): ruled fact rows —
 *  the honour, who or what holds it, the year, who gave it, and the
 *  source a reader can check. Verified entries only.
 *
 *  OWNER CORRECTIONS (2026-11-28), audit A6: the table is GROUPED
 *  under quiet kind heads — each record carries a `kind` assigned
 *  from its own giver/source (Guinness → world record, UNESCO →
 *  recognition, IOC → Olympic, and so on), and the groups render
 *  in the fixed order below. A row's deep-link id stays its index
 *  in the RECORDS array, so finder references never move. */
const KIND_ORDER: { kind: RecordKind; key: string }[] = [
  { kind: 'world-record', key: 'world.kindWorldRecord' },
  { kind: 'unesco', key: 'world.kindUnesco' },
  { kind: 'olympic', key: 'world.kindOlympic' },
  { kind: 'award', key: 'world.kindAward' },
  { kind: 'discovery', key: 'world.kindDiscovery' },
  { kind: 'first', key: 'world.kindFirst' },
];
export function RecordsPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  useWorldFocus(route.name === 'worldRecords' ? route.focus : undefined);
  useWorldMeta(`${t('world.recordsTitle')} — ${t('world.name')}`, t('world.recordsIntro'));
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      {/* The atlas page head (REDESIGN BUILD 5) replaces the old
          uppercase kicker — chrome, not content. §5.9's Record
          Plate photo form is NOT taken: the records corpus
          carries no photo field, and the ruled table below keeps
          the plate's field order (honour → who → giver/source →
          year as the value). */}
      {/* The page head (RE-DRESS BUILD 4; redress-standard
          §§3/5/6): H1 + the intro as the Lead — the medallion,
          the atlas number and the records ink are deleted. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.recordsTitle')}</h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.recordsIntro')}</p>
      </header>

      {KIND_ORDER.map(({ kind, key }) => {
        const rows = RECORDS.filter((r) => r.kind === kind);
        if (rows.length === 0) return null;
        return (
          <section key={kind} aria-label={t(key)} className="mt-12 first:mt-10">
            <h2 className="wt-h2 font-display text-[var(--w-ink)]">{t(key)}</h2>
            <div className="mt-4">
              <table className="w-full border-collapse text-start">
                <thead>
                  <tr className="border-b border-[var(--w-rule)]">
                    <th scope="col" className="wt-data px-4 py-3 text-start text-[var(--w-data)] sm:px-5">{t('world.recordsHonour')}</th>
                    <th scope="col" className="wt-data hidden px-4 py-3 text-start text-[var(--w-data)] md:table-cell">{t('world.recordsWho')}</th>
                    <th scope="col" className="wt-data px-4 py-3 text-start text-[var(--w-data)] sm:px-5">{t('world.recordsYear')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={RECORDS.indexOf(row)} id={`record-${RECORDS.indexOf(row)}`} className="scroll-mt-32 border-b border-[var(--w-rule)] align-top">
                <td className="px-4 py-4 sm:px-5">
                  <p dir="auto" className="wt-card text-[var(--w-ink)]">{L(row.honour, lang)}</p>
                  <p dir="auto" className="wt-small mt-1 text-[var(--w-body)] md:hidden">{L(row.who, lang)}</p>
                  <p className="wt-credit mt-1.5 text-[var(--w-credit)]">{row.giver}</p>
                  {/* W-17: the source line is one flex row — the
                      icon leads at the first line's height and the
                      label wraps beside it, never an icon stranded
                      below the last line at the far edge. */}
                  {row.source.url ? (
                    <a
                      href={row.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="wt-data mt-1.5 flex items-start gap-1.5 text-[var(--w-lapis)] hover:underline"
                    >
                      <ExternalLink className="mt-px h-3 w-3 shrink-0" aria-hidden />
                      <span>
                        {t('world.sourceLabel')}: {row.source.label}
                      </span>
                    </a>
                  ) : (
                    <p className="wt-data mt-1.5 text-[var(--w-body)]">
                      {t('world.sourceLabel')}: {row.source.label}
                    </p>
                  )}
                </td>
                <td dir="auto" className="wt-small hidden px-4 py-4 text-[var(--w-body)] md:table-cell">{L(row.who, lang)}</td>
                <td className="px-4 py-4 sm:px-5">
                  {/* W-18: the year prints in the reader's own digits,
                      not wrapped in an LTR island. RE-DRESS BUILD 4
                      (§3): numbers in copy are body size — the year
                      rides the Card token, tabular, not display type. */}
                  <span className="wt-card tabular-nums text-[var(--w-ink)]">{locDigits(row.year, lang)}</span>
                </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
