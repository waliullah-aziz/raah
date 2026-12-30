import { Bus, Search } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import {
  CreditLine,
  L,
  PendingChip,
  PhotoTile,
  StoryCard,
  StoryRow,
  WImg,
  WLink,
  focalPosition,
  openWorldHelper,
  openWorldSearch,
  useWorldMeta,
} from '@/components/world/bits';
import { worldMedia } from '@/lib/world/config';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName } from '@/lib/cities';
import { PROVINCES, provinceDisplayEn, regionName } from '@/lib/world/taxonomy';
import { photosOfProvince, provinceImage, storiesOfProvince, timelineOfProvince } from '@/lib/world/provinces';
import { PROVINCE_GAPS } from '@/lib/world/province-gaps';
import { photoItem } from '@/lib/world/photoFacts';
import { storyCard } from '@/lib/world/cards';

/** One province's page (RE-DRESS BUILD 3; redress-standard §§2,
 *  3, 6, 7): one province, all its evidence, in the calm grammar.
 *  The head is the WHC place pattern — a region kicker in data
 *  grey, the province NAME as the page's one big-type moment
 *  (44px, once — §3); the count lines that followed the name are
 *  abolished by LAW ZERO (2026-11-28). NO designed face plate: the
 *  lead figure is the pinned PROVINCE_FACE photograph (16:10,
 *  focal crop; a `whole` face prints contained in 4:3 on the
 *  tint) — or, where no face exists, the first story's
 *  photograph — or no hero at all; the girih letter plate is
 *  DEAD (§7). Then its stories in the Build 2 card anatomy, its
 *  photographs as the shared §7 Photo Tiles, its timeline slice
 *  as text rows. The photo shelf never repeats a photograph the
 *  page already shows (the dedupe law, R-04/05/06 — the counts
 *  still read the province's full holdings). A thin province
 *  shows the honest gap shelf (Gate G3). */
export function ProvincePage({ provinceId }: { provinceId: string }) {
  const { lang, t } = useLang();
  const def = PROVINCES.find((p) => p.id === provinceId);
  const name = def ? (lang === 'en' ? provinceDisplayEn(provinceId) : provinceDisplayName(provinceId, lang)) : provinceId;
  useWorldMeta(`${name} — ${t('world.name')}`);

  if (!def) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-16 text-center sm:px-6">
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.notFoundTitle')}</h1>
        <p className="wt-body mt-3 text-[var(--w-body)]">{t('world.notFoundBody')}</p>
        <WLink
          to={{ name: 'worldProvinces' }}
          className="wt-data mt-6 inline-flex min-h-[44px] items-center text-[var(--w-lapis)] hover:underline"
        >
          {t('world.searchProvinces')}
        </WLink>
      </div>
    );
  }

  const stories = storiesOfProvince(provinceId);
  const photos = photosOfProvince(provinceId);
  const rows = timelineOfProvince(provinceId);
  const gap = PROVINCE_GAPS[provinceId];
  const thin = stories.length < 3 && !!gap;
  const cross = gap?.crossSlug ? storyCard(gap.crossSlug) : undefined;
  const enName = provinceDisplayName(provinceId, 'en');
  const cities = FALLBACK_CITIES.filter((c) => c.province === enName);

  const face = provinceImage(provinceId);
  const faceItem = face ? photoItem(face) : undefined;

  /* Dedupe law: the photo shelf skips every photograph the page
   * already shows — the face and every story card's photograph. */
  const shownSlugs = new Set<string>(stories.map((s) => s.photo));
  if (cross) shownSlugs.add(cross.photo);
  if (face) shownSlugs.add(face);
  const shelfPhotos = photos.filter((item) => !shownSlugs.has(item.slug));

  /* OWNER CORRECTIONS (2026-11-28), LAW ZERO: the count lines
   * that stood under the name (stories · photographs · timeline
   * entries, computed) are abolished. The header keeps the
   * region — a world fact — above the name. */

  /** A Chapter Head: the name in quiet text — space separates
   *  the chapters; the coloured rule died with the per-section
   *  ink (§§2, 4), and the computed count with LAW ZERO. */
  const ChapterHead = ({ title }: { title: string }) => (
    <h2 className="wt-h2 font-display text-[var(--w-ink)]">{title}</h2>
  );

  const cardStories = stories.slice(0, 6);
  const rowStories = stories.slice(6);

  /* The lead figure (§7): the face where one exists; where none
   * does, the first story's photograph leads; where neither
   * exists, the page opens on its text — no designed plate. */
  const leadStory = !face && cardStories.length > 0 ? cardStories[0] : undefined;
  const leadSlug = face ?? leadStory?.photo;
  const leadItem = faceItem ?? (leadStory ? photoItem(leadStory.photo) : undefined);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6">
      <header>
        <p className="wt-data text-[var(--w-data)]">{regionName(def.region, lang)}</p>
        <h1 className="wt-h1-place mt-2 font-display text-[var(--w-ink)]">{name}</h1>
        {/* Supplement A3: the hard-facts line — the record's own
            facts under the name (region · the province's cities),
            plain data text, no counts of the library (LAW ZERO
            holds: these are the place's facts, not inventory). */}
        <p className="wt-data mt-3 text-[var(--w-data)]">
          {[regionName(def.region, lang), ...cities.map((c) => cityDisplayName(c, lang))]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </header>

      {/* The lead figure (§7): the face (or the first story's
          photograph), its label beneath — caption + credit;
          nothing on the photograph (ruling C4). A `whole` lead
          prints contained in the 4:3 frame on the surface tint. */}
      {leadSlug && leadItem ? (
        <figure className="mt-8">
          {leadItem.whole ? (
            <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--w-plate)]">
              <WImg
                src={worldMedia(`gallery/${leadSlug}-hero.webp`)}
                alt={L(leadItem.title, lang)}
                eager
                className="block h-full w-full"
                imgClassName="h-full w-full object-contain"
              />
            </span>
          ) : (
            <WImg
              src={worldMedia(`gallery/${leadSlug}-hero.webp`)}
              alt={L(leadItem.title, lang)}
              eager
              imgStyle={{ objectPosition: focalPosition(leadSlug) }}
              className="block w-full overflow-hidden rounded-lg"
              imgClassName="aspect-[16/10] w-full object-cover"
            />
          )}
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="wt-small text-[var(--w-body)]">{L(leadItem.title, lang)}</span>
            <CreditLine credit={leadItem.credit} />
          </figcaption>
        </figure>
      ) : null}

      {stories.length > 0 ? (
        <section aria-label={t('world.shelfStories')} className="mt-16 sm:mt-24">
          <ChapterHead title={t('world.shelfStories')} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {cardStories.map((card) => (
              <StoryCard key={card.slug} card={card} />
            ))}
          </div>
          {rowStories.length > 0 ? (
            <div className="mt-2">
              {rowStories.map((card) => (
                <StoryRow key={card.slug} card={card} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {cross ? (
        <section aria-label={L(cross.title, lang)} className="mt-12 max-w-xl">
          <StoryCard card={cross} />
        </section>
      ) : null}

      {thin ? (
        <section aria-label={t('world.searchNoted')} className="mt-12 bg-[var(--w-plate-2)] px-5 py-6 sm:px-6">
          <h2 className="wt-h3 font-display text-[var(--w-ink)]">{t('world.searchNoted')}</h2>
          <p className="wt-small mt-2 max-w-2xl text-[var(--w-body)]">{gap.note}</p>
          {lang !== 'en' ? (
            <p className="mt-3">
              <PendingChip />
            </p>
          ) : null}
        </section>
      ) : null}

      {shelfPhotos.length > 0 ? (
        <section aria-label={t('world.galleryTitle')} className="mt-16 sm:mt-24">
          <ChapterHead title={t('world.galleryTitle')} />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {shelfPhotos.map((item) => (
              <WLink
                key={item.slug}
                to={{ name: 'worldGallery', focus: `photo:${item.slug}` }}
                className="group block w-full text-start"
              >
                <PhotoTile item={item} />
              </WLink>
            ))}
          </div>
        </section>
      ) : null}

      {rows.length > 0 ? (
        <section aria-label={t('world.timelineTitle')} className="mt-16 sm:mt-24">
          <ChapterHead title={t('world.timelineTitle')} />
          <ul className="mt-2 divide-y divide-[var(--w-rule)]">
            {rows.map(({ entry, index }) => (
              <li key={index}>
                <WLink
                  to={{ name: 'worldTimeline', focus: `timeline:${index}` }}
                  className="flex items-baseline gap-4 py-4"
                >
                  <span className="wt-data w-28 shrink-0 text-[var(--w-data)]">{L(entry.when, lang)}</span>
                  <span className="wt-small text-[var(--w-ink)]">{L(entry.title, lang)}</span>
                </WLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* The two utilities, demoted to plain rows (§§2, 4): a line
          icon in ink, no filled disc, no ruled frame. */}
      <div className="mt-12 grid gap-x-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => openWorldSearch(name)}
          className="flex items-center gap-4 py-4 text-start"
        >
          <Search className="h-6 w-6 shrink-0 text-[var(--w-ink)]" aria-hidden />
          <span>
            <span className="wt-card block font-display text-[var(--w-ink)]">{t('world.searchLabel')}</span>
            <span className="wt-small mt-0.5 block text-[var(--w-body)]">{name}</span>
          </span>
        </button>

        {cities.length > 0 ? (
          <WLink to={{ name: 'city', cityId: cities[0].id }} className="flex items-center gap-4 py-4">
            <Bus className="h-6 w-6 shrink-0 text-[var(--w-ink)]" aria-hidden />
            <span>
              <span className="wt-card block font-display text-[var(--w-ink)]">{t('world.travelTitle')}</span>
              <span className="wt-small mt-0.5 block text-[var(--w-body)]">
                {cities.map((c) => cityDisplayName(c, lang)).join(' · ')}
              </span>
            </span>
          </WLink>
        ) : null}
      </div>

      {/* Supplement A3: the same-region rail — the province's
          neighbours as face + name tiles, then the tell-us-more
          close, so the record page never dead-ends. */}
      {(() => {
        const neighbours = PROVINCES.filter((p) => p.region === def.region && p.id !== provinceId).slice(0, 4);
        if (!neighbours.length) return null;
        return (
          <section aria-label={regionName(def.region, lang)} className="mt-16 sm:mt-24">
            <ChapterHead title={regionName(def.region, lang)} />
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {neighbours.map((p) => {
                const faceSlug = provinceImage(p.id);
                const item = faceSlug ? photoItem(faceSlug) : undefined;
                const pName = lang === 'en' ? provinceDisplayEn(p.id) : provinceDisplayName(p.id, lang);
                return (
                  <WLink key={p.id} to={{ name: 'worldProvince', province: p.id }} className="w-card-fx w-zoom block text-start">
                    {faceSlug && item ? (
                      <WImg
                        src={worldMedia(`gallery/${faceSlug}-card.webp`)}
                        alt={L(item.title, lang)}
                        className="block w-full overflow-hidden rounded-lg"
                        imgClassName="aspect-[4/3] w-full object-cover"
                      />
                    ) : null}
                    <span className="wt-card mt-3 block font-display text-[var(--w-ink)]">{pName}</span>
                  </WLink>
                );
              })}
            </div>
          </section>
        );
      })()}

      <section className="mt-16 max-w-[680px] sm:mt-24">
        <h2 className="wt-h2 font-display text-[var(--w-ink)]">{t('world.tellUsMoreTitle')}</h2>
        <p className="wt-body mt-2 text-[var(--w-body)]">{t('world.tellUsMoreLine')}</p>
        <button
          type="button"
          data-world-helper-trigger
          onClick={() => openWorldHelper()}
          className="w-press wt-data mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[var(--w-lapis-fill)] px-5 font-semibold text-white"
        >
          {t('world.tellUsMoreCta')}
        </button>
      </section>
    </div>
  );
}
