import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { L, PendingChip, WLink, useWorldFocus, useWorldMeta } from '@/components/world/bits';
import { useRouter } from '@/lib/router';
import { REGISTER_ROWS } from '@/lib/world/register';
import { SECTION_CARDS } from '@/lib/world/sections';
import { ROLES, roleName } from '@/lib/world/taxonomy';
import { storyCard } from '@/lib/world/index';
import type { RoleId } from '@/lib/world/types';

/** The Biographical Register, tranche 1 (bank 49 §4.4, org file 04).
 *  Text rows only — the Register ships zero photographs (Gate G9).
 *  Seventeen EN-complete rows; a name whose Dari/Pashto form is not
 *  yet verified prints in English with the pending marker — WAITING
 *  is printed, never laundered (parent ruling 6). The letter bar
 *  jumps by the English initial of the name as printed; role chips
 *  filter; the find-a-name box folds all three scripts plainly. */
export function RegisterPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  const focus = route.name === 'worldRegister' ? route.focus : undefined;
  const [role, setRole] = useState<RoleId | 'all'>('all');
  const [query, setQuery] = useState('');
  /* The page's name is the Sections card's ratified name (placement
   * pass, W-23) — localized chrome, not a hardcoded English string. */
  const def = SECTION_CARDS.find((c) => c.id === 'register')!;
  const pageName = def.name ? L(def.name, lang) : 'Biographical Register A–Z';
  useWorldMeta(`${pageName} — ${t('world.name')}`);
  useWorldFocus(focus);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REGISTER_ROWS.filter((row) => {
      if (role !== 'all' && row.role !== role) return false;
      if (!q) return true;
      return (
        row.name.en.toLowerCase().includes(q) ||
        row.name.fa.includes(query.trim()) ||
        row.name.ps.includes(query.trim()) ||
        row.slug.includes(q)
      );
    });
  }, [role, query]);

  const letters = useMemo(() => {
    const present = new Set(rows.map((r) => r.name.en.charAt(0).toUpperCase()));
    return [...present].sort();
  }, [rows]);

  /* OWNER CORRECTIONS (2026-11-28), audit A2: the DISPLAY is
   * sorted alphabetically per the current language — rows within
   * each letter group order by the printed name under that
   * language's collator. The register.ts data order (the rulers-
   * wave harvest order) is untouched; only the rendering sorts.
   * Groups stay keyed by the English initial — the A–Z bar is a
   * Latin index, the page's standing contract. */
  const groups = useMemo(() => {
    const collator = new Intl.Collator(lang === 'fa' ? 'fa' : lang === 'ps' ? 'ps' : 'en');
    const printed = (r: (typeof rows)[number]) => r.name[lang] || r.name.en;
    const map = new Map<string, typeof rows>();
    for (const row of rows) {
      const letter = row.name.en.charAt(0).toUpperCase();
      map.set(letter, [...(map.get(letter) ?? []), row]);
    }
    for (const list of map.values()) {
      list.sort((a, b) => collator.compare(printed(a), printed(b)) || a.name.en.localeCompare(b.name.en));
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [rows, lang]);

  const rolesPresent = ROLES.filter((r) => REGISTER_ROWS.some((row) => row.role === r.id));

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-6 sm:px-6">
      {/* The page head (RE-DRESS BUILD 4; redress-standard
          §§3/5/6): H1 + the two standing paragraphs — the
          medallion, the atlas number and the register's own ink
          are deleted; the one accent is lapis, spent on the role
          tabs' active state below. OWNER CORRECTIONS (2026-11-28),
          LAW ZERO: the second paragraph's "910 verified lives"
          was a printed inventory count and is struck — the one
          sanctioned exception to the paragraphs' byte-identical
          standing; the rest of both paragraphs is unchanged. */}
      <header>
        <h1 className="wt-h1 flex flex-wrap items-center gap-3 font-display text-[var(--w-ink)]">
          {pageName}
          {lang !== 'en' ? <PendingChip /> : null}
        </h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">
          Every name, A–Z — find any Afghan in seconds.
        </p>
        <p className="wt-small mt-2 max-w-2xl text-[var(--w-body)]">
          The first names in the Register. A name stands here only when its sources are checked,
          and more are added as each one clears.
        </p>
      </header>

      <div className="sticky top-14 z-30 -mx-4 mt-8 border-b border-[var(--w-rule)] bg-[var(--w-field)] px-4 py-3 sm:-mx-6 sm:px-6 lg:top-14">
        {/* The A–Z bar as a TEXT index in plain ink (RE-DRESS
            BUILD 4, §4) — the letter discs and the register's
            own ink are gone. */}
        <div className="flex flex-wrap items-center gap-x-1" role="navigation" aria-label="A–Z">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="wt-data inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1 text-[var(--w-ink)] hover:underline"
            >
              {letter}
            </a>
          ))}
        </div>
        {/* The role filters as Data-style text tabs — words only;
            the active tab carries the one lapis accent (§4). */}
        <div className="mt-1 flex flex-wrap items-center gap-x-2">
          <button
            type="button"
            onClick={() => setRole('all')}
            className={`wt-data inline-flex min-h-[44px] items-center border-b-2 px-1 ${role === 'all' ? '' : 'border-transparent text-[var(--w-data)]'}`}
            style={role === 'all' ? { color: 'var(--w-lapis)', borderColor: 'var(--w-lapis)' } : undefined}
          >
            {t('world.allFilter')}
          </button>
          {rolesPresent.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(role === r.id ? 'all' : r.id)}
              className={`wt-data inline-flex min-h-[44px] items-center border-b-2 px-1 ${role === r.id ? '' : 'border-transparent text-[var(--w-data)]'}`}
              style={role === r.id ? { color: 'var(--w-lapis)', borderColor: 'var(--w-lapis)' } : undefined}
            >
              {roleName(r.id, lang)}
            </button>
          ))}
          <label className="relative ms-auto block w-full sm:w-56">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--w-data)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('world.searchPlaceholder')}
              className="wt-small w-full rounded-lg border border-[var(--w-rule)] bg-[var(--w-plate)] py-2 pe-3 ps-9 text-[var(--w-ink)] placeholder:text-[var(--w-data)] focus:border-[var(--w-lapis)] focus:outline-none"
            />
          </label>
        </div>
      </div>

      {groups.map(([letter, groupRows]) => (
        <section key={letter} id={`letter-${letter}`} aria-label={letter} className="mt-8 scroll-mt-40">
          {/* The letter head is the letter alone — its count is
              abolished by LAW ZERO (2026-11-28). */}
          <h2 className="wt-h3 text-[var(--w-ink)]">{letter}</h2>
          <ul className="mt-2">
            {groupRows.map((row) => {
              const printed = row.name[lang] || row.name.en;
              const story = row.storySlug ? storyCard(row.storySlug) : undefined;
              const inner = (
                <>
                  {/* §5.9 row anatomy: name (Card) → breath (Small)
                      → data line (years · role). The old role chip
                      is deleted into the data line. W-22 stands:
                      the pending marker lives at the page head. */}
                  <span dir="auto" className="wt-card block text-[var(--w-ink)]">{printed}</span>
                  <span className="wt-small mt-1 block text-[var(--w-body)]">{row.breath}</span>
                  <span className="wt-data mt-1.5 block text-[var(--w-data)]">
                    {row.years} · {roleName(row.role, lang)}
                  </span>
                </>
              );
              return (
                <li key={row.slug} id={`register-${row.slug}`} className="scroll-mt-40 py-4">
                  {story ? (
                    <WLink to={{ name: 'worldStory', door: story.door, slug: story.slug }} className="block">
                      {inner}
                    </WLink>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {rows.length === 0 ? (
        <p className="wt-small mt-10 text-center text-[var(--w-body)]">{t('world.searchNoResults')}</p>
      ) : null}
    </div>
  );
}
