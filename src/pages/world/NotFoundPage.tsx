import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { WLink, worldSections, useWorldMeta } from '@/components/world/bits';

/**
 * The world's own 404 (user-eye S8-2/S4-16): a wrong world URL used
 * to render the chrome around nothing at all. Now it renders this —
 * inside the world chrome, saying plainly that the page is not here,
 * with the way home and every section listed in the owner's groups,
 * so a mistyped or moved link is a doorway, never a dead end.
 */
export function NotFoundPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  useWorldMeta(`${t('world.notFoundTitle')} — ${t('world.name')}`, t('world.notFoundBody'));
  const groups = worldSections(t, lang);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6">
      {/* RE-DRESS BUILD 4 (§§5/7): the girih seal is deleted —
          the star survives only as the app icon / favicon, never
          as page furniture; designed plates are abolished,
          including here. The page opens on its title. */}
      <h1 className="wt-h1 font-display text-[var(--w-ink)]">
        {t('world.notFoundTitle')}
      </h1>
      <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.notFoundBody')}</p>
      {/* The page's one filled primary (§9): the way home. The
          scale hover is gone — the atlas does not bounce. */}
      <WLink
        to={{ name: 'world' }}
        className="wt-small mt-8 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent-strong)] px-5 py-2.5 text-white"
      >
        <span style={{ fontWeight: 600 }}>{t('world.notFoundHome')}</span>
      </WLink>

      {/* The sections as a text index (§8): group heads in data
          text, the names as plain rows under them — the ruled
          colophon grammar is deleted (§2). */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <section key={group.key} aria-label={group.title}>
            <h2 className="wt-data mb-2 text-[var(--w-data)]">{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.key}>
                  <WLink
                    to={item.to}
                    current={item.isCurrent(route)}
                    className="wt-small flex min-h-[44px] items-center text-[var(--w-body)] w-fx hover:text-[var(--w-ink)]"
                  >
                    {item.label}
                  </WLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
