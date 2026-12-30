import { useLang } from '@/lib/i18n';
import { CreditLine, WLink, focalPosition, useWorldMeta } from '@/components/world/bits';
import { worldMedia } from '@/lib/world/config';
import { provinceDisplayName } from '@/lib/cities';
import { PROVINCES, REGIONS, provinceDisplayEn, regionName, type RegionId } from '@/lib/world/taxonomy';
import { photosOfProvince, provinceImage, storiesOfProvince } from '@/lib/world/provinces';
import { photoItem } from '@/lib/world/photoFacts';
import { SECTION_CARDS } from '@/lib/world/sections';

/** By Province — the atlas index (RE-DRESS BUILD 3; redress-
 *  standard §§2, 4, 6, 7, 8) as amended by the OWNER CORRECTIONS
 *  (2026-11-28), LAW ZERO: no printed counts anywhere — the depth
 *  line, the region-head counts and the per-province story/photo
 *  counts are all abolished. Thirty-four provinces grouped under
 *  region heads that are the name alone IN TEXT — the coloured
 *  region rules and per-region inks are abolished (§4); space,
 *  not lines, separates the groups (§2). A province with a real
 *  face photograph (its PROVINCE_FACE pin — a photograph OF that
 *  province) is a §7 tile: 4:3, the focal crop from the photo's
 *  data, then the §7 label shape — name (slot reserved), the
 *  data line (its REGION — a world fact; slot reserved at its
 *  measured height), then the face's FULL credit (never
 *  truncated; slot reserved at the measured 3-line height, as
 *  in the gallery). A province with NO face photograph is a
 *  TEXT ROW in the same region (name + region; «Being gathered»
 *  where the corpus holds nothing yet — a state, not a count)
 *  — the girih pattern plates and letter tiles are DEAD (§7:
 *  no pattern plate where a photograph should be); the map
 *  shows the gap, never hides it (Gate G3). No province is
 *  enlarged by accident of order. */
export function ProvincesPage() {
  const { lang, t } = useLang();
  const def = SECTION_CARDS.find((c) => c.id === 'by-province')!;
  const title = def.name![lang] || def.name!.en;
  const intro = def.hook[lang] || def.hook.en;
  useWorldMeta(`${title} — ${t('world.name')}`, intro);

  const dataLineFor = (p: (typeof PROVINCES)[number], regionId: RegionId) => {
    const empty = storiesOfProvince(p.id).length === 0 && photosOfProvince(p.id).length === 0;
    return empty
      ? [regionName(regionId, lang), t('world.beingGathered')].join(' · ')
      : regionName(regionId, lang);
  };
  const nameFor = (p: (typeof PROVINCES)[number]) =>
    lang === 'en' ? provinceDisplayEn(p.id) : provinceDisplayName(p.id, lang);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6">
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{title}</h1>
        <p className="wt-lead mt-3 max-w-2xl text-[var(--w-body)]">{intro}</p>
      </header>

      {REGIONS.map((region) => {
        const provinces = PROVINCES.filter((p) => p.region === region.id);
        if (provinces.length === 0) return null;
        const faced = provinces.filter((p) => provinceImage(p.id));
        const faceless = provinces.filter((p) => !provinceImage(p.id));
        return (
          <section key={region.id} aria-label={regionName(region.id, lang)} className="mt-12">
            <h2 className="wt-h2 font-display text-[var(--w-ink)]">{regionName(region.id, lang)}</h2>
            {faced.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {faced.map((p) => {
                  const image = provinceImage(p.id)!;
                  return (
                    <WLink
                      key={p.id}
                      to={{ name: 'worldProvince', province: p.id }}
                      className="group block w-full text-start"
                    >
                      <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--w-plate)]">
                        <img
                          src={worldMedia(`gallery/${image}-card.webp`)}
                          alt=""
                          loading="lazy"
                          style={{ objectPosition: focalPosition(image) }}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="block pt-2">
                        <span className="wt-card block min-h-[1lh] font-display text-[var(--w-ink)]">{nameFor(p)}</span>
                        <span className="wt-data mt-1 block min-h-[2lh] text-[var(--w-data)]">
                          {dataLineFor(p, region.id)}
                        </span>
                        <CreditLine credit={photoItem(image)!.credit} className="mt-1 min-h-[3lh]" />
                      </span>
                    </WLink>
                  );
                })}
              </div>
            ) : null}
            {faceless.length > 0 ? (
              <ul className="mt-2 divide-y divide-[var(--w-rule)]">
                {faceless.map((p) => {
                  /* BIG CHANGE WAVE B6 (2026-11-28): a face-less
                     province whose gallery DOES hold a licence-
                     verified photograph of it (the curated
                     GALLERY_PROVINCE mapping — never an automatic
                     first-photo guess) gains that photograph as
                     its row's thumbnail, with its credit travelling
                     beneath. Where the gallery holds none, the
                     dignified text row stands as it was — no
                     silhouette, no designed plate (§7). */
                  const own = photosOfProvince(p.id)[0];
                  return (
                    <li key={p.id}>
                      <WLink
                        to={{ name: 'worldProvince', province: p.id }}
                        className="flex items-center gap-4 py-4"
                      >
                        {own ? (
                          <img
                            src={worldMedia(`gallery/${own.slug}-card.webp`)}
                            alt=""
                            loading="lazy"
                            style={{ objectPosition: focalPosition(own.slug) }}
                            className="aspect-[4/3] w-24 shrink-0 rounded-md object-cover"
                          />
                        ) : null}
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <span className="wt-card font-display text-[var(--w-ink)]">{nameFor(p)}</span>
                            <span className="wt-data text-[var(--w-data)]">{dataLineFor(p, region.id)}</span>
                          </span>
                          {own ? <CreditLine credit={own.credit} className="mt-1" /> : null}
                        </span>
                      </WLink>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
