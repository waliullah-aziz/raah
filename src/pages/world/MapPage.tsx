import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Minus, Plus, RotateCcw, Search } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import type { RouteState } from '@/lib/router';
import { PROVINCES, regionName } from '@/lib/world/taxonomy';
import { photoItem, photoNote } from '@/lib/world/photoFacts';
import { storyCard } from '@/lib/world/cards';
import {
  storiesOfProvince,
  photosOfProvince,
  timelineOfProvince,
  provinceImage,
} from '@/lib/world/provinces';
import { PROVINCE_GAPS } from '@/lib/world/province-gaps';
import { MUSIC_ANTHEMS, QASIM_TRACKS, ATTAN_CLIP } from '@/lib/world/media';
import type { AudioTrack } from '@/lib/world/types';
import { filmsOfProvince } from '@/lib/world/mapData';
import { worldMedia } from '@/lib/world/config';
import {
  L,
  WLink,
  CreditLine,
  PhotoTile,
  StoryCard,
  StoryRow,
  SectionHeading,
  PendingChip,
  focalPosition,
  AudioBlock,
  openWorldSearch,
  useWorldMeta,
} from '@/components/world/bits';
import { FlatMap, provinceName } from '@/components/world/FlatMap';
import type { FlatMapHandle, ProvincesFile } from '@/components/world/FlatMap';

/**
 * THE LIVING MAP — «نقشهٔ زنده», the 19th section. FLAT 2D since
 * the owner's order of 2026-11-27 23:08: the 3D relief instrument
 * was rejected outright («خیلی زشته») and deleted whole — renderer,
 * tiers, heightmaps, watchdog. What stands here now is a flat
 * vector map in the Google-Maps register (see FlatMap.tsx): the
 * same COD-AB geometry, the same corpus panels, the same
 * ?province= URL state — at a fraction of the bytes, with crisp
 * DOM labels at every zoom.
 *
 * CHROME (redress-standard §§1–9, RE-DRESS BUILD 4) as amended
 * by the OWNER CORRECTIONS (2026-11-28), LAW ZERO: the head is
 * H1 + Lead — the computed depth line is abolished, and no panel
 * prints an inventory count; a province row carries its REGION
 * (a world fact) where its counts stood. Panel heads are type +
 * space; the zoom controls are bare glyphs on ≥44px targets; a
 * province without a face gets NO designed plate (§7) — the
 * panel opens on its head and its honest thin furniture, exactly
 * as its province page does.
 */

const PROVINCE_IDS = PROVINCES.map((p) => p.id);

export function MapPage({ route }: { route: Extract<RouteState, { name: 'worldMap' }> }) {
  const { t } = useLang();
  useWorldMeta(t('world.mapTitle'), t('world.mapIntro'));

  const validInitial =
    route.province && PROVINCE_IDS.includes(route.province) ? route.province : null;
  const [selected, setSelected] = useState<string | null>(validInitial);
  const [geom, setGeom] = useState<ProvincesFile | null>(null);
  const mapRef = useRef<FlatMapHandle | null>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  /* The geometry: the COD-AB-derived lite bake (17 KB gz) — the
     only data the flat map needs. The panels below render from the
     corpus immediately; the map fills in when this lands. */
  useEffect(() => {
    let cancelled = false;
    fetch(worldMedia('map/provinces-lite.json'))
      .then((r) => {
        if (!r.ok) throw new Error(`provinces-lite: ${r.status}`);
        return r.json();
      })
      .then((json) => {
        if (!cancelled) setGeom(json as ProvincesFile);
      })
      .catch((err) => {
        console.error('[living-map] geometry failed to load', err);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  /* Selection → URL state (replaceState: no history spam, no
     router push per tap — the study's URL-state law). */
  useEffect(() => {
    const url = selected
      ? `/about-afghanistan/map?province=${encodeURIComponent(selected)}`
      : '/about-afghanistan/map';
    if (window.location.pathname + window.location.search !== url) {
      window.history.replaceState(null, '', url);
    }
  }, [selected]);

  const applySelection = useCallback((id: string | null, fly: boolean) => {
    setSelected(id);
    if (fly) mapRef.current?.focusProvince(id);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      {/* The head (RE-DRESS BUILD 4; redress-standard §§3/6) —
          H1 + the intro as the Lead. The computed depth line that
          stood under it is abolished by LAW ZERO (2026-11-28). */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.mapTitle')}</h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.mapIntro')}</p>
      </header>

      {/* The stage: the flat map carries its own light register in
          both themes — soft neutral ground, like a Google map
          embedded in the page. */}
      <div
        className="relative mt-6 overflow-hidden rounded-lg bg-[#E9E7E0]"
        style={{ height: 'min(88vw, 62vh, 560px)', minHeight: 300 }}
      >
        {geom ? (
          <>
            <FlatMap
              ref={mapRef}
              geom={geom}
              selected={selected}
              initialProvince={validInitial}
              onSelect={(id) => applySelection(id, true)}
            />
            {/* The stage controls (§5): bare glyphs on ≥44px
                targets, riding the light stage directly. */}
            <div
              className="absolute bottom-3 end-3 flex flex-col"
              style={{ filter: 'drop-shadow(0 1px 2px rgba(255,255,255,0.85))' }}
            >
              <button
                type="button"
                aria-label={t('world.mapZoomIn')}
                onClick={() => mapRef.current?.zoomBy(1.45)}
                className="flex h-11 w-11 items-center justify-center text-[#3C4043]"
              >
                <Plus className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={t('world.mapZoomOut')}
                onClick={() => mapRef.current?.zoomBy(1 / 1.45)}
                className="flex h-11 w-11 items-center justify-center text-[#3C4043]"
              >
                <Minus className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={t('world.mapReset')}
                onClick={() => applySelection(null, true)}
                className="flex h-11 w-11 items-center justify-center text-[#3C4043]"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            </div>
          </>
        ) : null}
      </div>

      {/* Panels — real corpus data, dressed by RE-DRESS BUILD 4.
          The panel is an <aside> (OWNER CORRECTIONS finisher,
          2026-11-28): it is complementary landmark content, and
          the permanent probes (probe-map, probe-nocounts) read
          the panel through that landmark — before this, the
          panel was a bare div and probe-map's panel checks read
          an empty string (its region check failed, its LAW ZERO
          absence checks passed vacuously). */}
      <aside>
        {selected ? (
          <ProvincePanel
            key={selected}
            provinceId={selected}
            onClose={() => applySelection(null, true)}
          />
        ) : (
          <CountryPanel onPick={(id) => applySelection(id, true)} />
        )}
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CountryPanel({ onPick }: { onPick: (id: string) => void }) {
  const { t, lang } = useLang();
  const tracks: AudioTrack[] = [...MUSIC_ANTHEMS, ...QASIM_TRACKS, ATTAN_CLIP];
  return (
    <div className="pb-4">
      <section className="mt-10">
        <SectionHeading>{t('world.mapProvinces')}</SectionHeading>
        {/* The province index (§8, completeness density): plain
            text rows — name at Card, its REGION as the data line
            (a world fact; the computed counts that stood here are
            abolished by LAW ZERO, 2026-11-28) — separated by the
            rows' own padding (§2: space first). */}
        <ul className="mt-4">
          {PROVINCES.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onPick(p.id)}
                className="flex min-h-[44px] w-full flex-wrap items-baseline gap-x-4 gap-y-0.5 py-3 text-start"
              >
                <span className="wt-card min-w-0 flex-1 font-display text-[var(--w-ink)]">
                  {provinceName(p.id, lang)}
                </span>
                <span className="wt-data text-[var(--w-data)]">{regionName(p.region, lang)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* The music shelf — the country's own shelf (media.ts has no
          per-province place field; music is never faked per
          province, so it lives here, in the country panel). */}
      <section className="mt-12">
        <SectionHeading>{t('world.musicTitle')}</SectionHeading>
        <div className="mt-4 border-t border-[var(--w-rule)]">
          {tracks.map((track) => (
            <div key={track.slug} className="border-b border-[var(--w-rule)] py-4">
              <AudioBlock track={track} framed={false} />
              <p className="wt-credit mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--w-credit)]">
                <span>{track.rights}</span>
                <a
                  href={track.page}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--w-lapis)] hover:underline"
                >
                  {t('world.commonsLink')}
                  <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ProvincePanel({
  provinceId,
  onClose,
}: {
  provinceId: string;
  onClose: () => void;
}) {
  const { t, lang } = useLang();
  const name = provinceName(provinceId, lang);
  const prov = PROVINCES.find((p) => p.id === provinceId);
  const stories = storiesOfProvince(provinceId);
  const photos = photosOfProvince(provinceId);
  const timeline = timelineOfProvince(provinceId);
  const films = filmsOfProvince(provinceId);
  const faceSlug = provinceImage(provinceId);
  const face = faceSlug ? photoItem(faceSlug) : undefined;
  const faceKey = faceSlug;
  const shelfPhotos = photos.filter((g) => g.slug !== faceKey).slice(0, 8);
  const lead = stories.slice(0, 4);
  const rest = stories.slice(4, 10);
  const gap = PROVINCE_GAPS[provinceId];
  /* ProvincePage's own thin rule + its cross-named story (a story
     held under another province that this province's page names —
     Kapisa → the kingdom story standing in Parwan). */
  const thin = stories.length < 3 && !!gap;
  const cross = gap?.crossSlug ? storyCard(gap.crossSlug) : undefined;

  /* LAW ZERO (2026-11-28): the panel's depth line keeps only the
   * REGION — a world fact. The story/photo/timeline counts that
   * shared the line are abolished. */
  const depth = prov ? regionName(prov.region, lang) : null;

  return (
    <div className="pb-4">
      {/* The panel head (§§2/3/6): the name at H2, its region as
          ONE quiet data line, the way back as a lapis text link. */}
      <div className="mt-8 flex items-start justify-between gap-4">
        <div>
          <h2 className="wt-h2 font-display text-[var(--w-ink)]">{name}</h2>
          {depth ? <p className="wt-data mt-2 text-[var(--w-data)]">{depth}</p> : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="wt-data inline-flex min-h-[44px] shrink-0 items-center text-[var(--w-lapis)] hover:underline"
        >
          {t('world.mapReset')}
        </button>
      </div>

      {/* The face, where the corpus holds one (§7): focal crop,
          a `whole` face contained on the tint, caption + credit
          under the photograph. A province WITHOUT a face gets NO
          plate at all — designed plates are abolished (§7); the
          panel opens on its head and its stories, exactly as the
          province page has since Build 3. */}
      {face ? (
        <figure className="mt-6 max-w-xl">
          <img
            src={worldMedia(`gallery/${face.slug}-card.webp`)}
            alt={L(face.title, lang)}
            loading="lazy"
            style={face.whole ? undefined : { objectPosition: focalPosition(face.slug) }}
            className={`aspect-[4/3] w-full rounded-lg bg-[var(--w-plate)] ${face.whole ? 'object-contain' : 'object-cover'}`}
          />
          <figcaption className="mt-2">
            <p className="wt-small text-[var(--w-ink)]" style={{ fontWeight: 600 }}>{L(face.title, lang)}</p>
            <p className="wt-small mt-0.5 text-[var(--w-body)]">{L(photoNote(face.slug) ?? face.title, lang)}</p>
            <CreditLine credit={face.credit} className="mt-1" />
          </figcaption>
        </figure>
      ) : null}

      {thin && gap ? (
        /* The honest thin state — ProvincePage's own furniture
           since Build 3: a tint panel (separation by tint, §2),
           the noted head, the gap note, the cross-named story. */
        <section aria-label={t('world.searchNoted')} className="mt-8 max-w-xl bg-[var(--w-plate-2)] px-5 py-6">
          <h3 className="wt-h3 font-display text-[var(--w-ink)]">{t('world.searchNoted')}</h3>
          <p className="wt-small mt-2 text-[var(--w-body)]">{gap.note}</p>
          {lang !== 'en' ? (
            <p className="mt-3">
              <PendingChip />
            </p>
          ) : null}
          {cross ? (
            <div className="mt-4">
              <StoryCard card={cross} />
            </div>
          ) : null}
        </section>
      ) : null}

      {lead.length > 0 ? (
        <section className="mt-10">
          <SectionHeading>{t('world.shelfStories')}</SectionHeading>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {lead.map((card) => (
              <StoryCard key={card.slug} card={card} />
            ))}
          </div>
          {rest.length > 0 ? (
            <div className="mt-2 border-t border-[var(--w-rule)]">
              {rest.map((card) => (
                <StoryRow key={card.slug} card={card} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {shelfPhotos.length > 0 ? (
        <section className="mt-10">
          <SectionHeading>{t('world.galleryTitle')}</SectionHeading>
          {/* The shelf rides the ONE §7 anatomy (PhotoTile, as
              the gallery and the province page do) — focal crops,
              `whole` photographs contained, the fixed label. */}
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {shelfPhotos.map((g) => (
              <WLink key={g.slug} to={{ name: 'worldGallery', focus: `photo:${g.slug}` }} className="group block text-start">
                <PhotoTile item={g} />
              </WLink>
            ))}
          </div>
        </section>
      ) : null}

      {films.length > 0 ? (
        <section className="mt-10">
          <SectionHeading>{t('world.filmsTitle')}</SectionHeading>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {films.map((film) => (
              <WLink
                key={film.slug}
                to={{ name: 'worldFilms', focus: `film:${film.slug}` }}
                className="block"
              >
                <img
                  src={worldMedia(film.parts[0].poster)}
                  alt={L(film.title, lang)}
                  loading="lazy"
                  className="aspect-video w-full rounded-lg object-cover"
                />
                <span dir="auto" className="wt-card mt-2 block font-display text-[var(--w-ink)]">{L(film.title, lang)}</span>
                <span className="wt-small mt-0.5 block text-[var(--w-body)]">{L(film.twin, lang)}</span>
              </WLink>
            ))}
          </div>
        </section>
      ) : null}

      {timeline.length > 0 ? (
        <section className="mt-10">
          <SectionHeading>{t('world.timelineTitle')}</SectionHeading>
          <ul className="mt-4 border-t border-[var(--w-rule)]">
            {timeline.slice(0, 6).map(({ entry, index }) => (
              <li key={index} className="border-b border-[var(--w-rule)]">
                <WLink
                  to={{ name: 'worldTimeline', focus: `timeline:${index}` }}
                  className="flex items-baseline gap-4 py-3"
                >
                  <span className="wt-data w-24 shrink-0 tabular-nums text-[var(--w-data)]">
                    {L(entry.when, lang)}
                  </span>
                  <span className="wt-small text-[var(--w-ink)]">{L(entry.title, lang)}</span>
                </WLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* The onward doors (§§2/5): plain rows — a line icon in
          ink, name + line; the filled lapis disc and the border-y
          frame are deleted (the Build 2/3 utility precedent). */}
      <div className="mt-12 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => openWorldSearch(name)}
          className="flex min-h-[44px] items-center gap-4 py-3 text-start"
        >
          <Search className="h-5 w-5 shrink-0 text-[var(--w-ink)]" aria-hidden />
          <span>
            <span className="wt-card block font-display text-[var(--w-ink)]">{t('world.searchLabel')}</span>
            <span className="wt-small mt-0.5 block text-[var(--w-body)]">{name}</span>
          </span>
        </button>
        <WLink
          to={{ name: 'worldProvince', province: provinceId }}
          className="flex min-h-[44px] items-center gap-4 py-3"
        >
          <span>
            <span className="wt-card block font-display text-[var(--w-ink)]">{name}</span>
            <span className="wt-small mt-0.5 block text-[var(--w-body)]">
              {prov ? regionName(prov.region, lang) : ''}
            </span>
          </span>
        </WLink>
      </div>
    </div>
  );
}
