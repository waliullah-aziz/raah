import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { ATTAN_CLIP, MUSIC_ANTHEMS, QASIM_TRACKS } from '@/lib/world/media';
import type { AudioTrack, L3 } from '@/lib/world/types';
import { fetchStoryBody } from '@/lib/world/storyData';
import { photoItem } from '@/lib/world/photoFacts';
import { worldMedia } from '@/lib/world/config';
import { AudioBlock, CreditLine, L, SectionHeading, focalPosition, useWorldMeta, useWorldFocus } from '@/components/world/bits';

/** One track with its rights furniture (bank 54 §5): the exact
 *  rights string and the Commons page link, printed compactly
 *  under every player on the page — anthems, Qasim and the Attan
 *  alike, not just the anthems as before. */
function TrackWithRights({ track }: { track: AudioTrack }) {
  const { t } = useLang();
  return (
    /* One ruled row per track (placement pass W-21's grouping, on
     * the atlas grammar — REDESIGN BUILD 5): the player and its
     * rights line share one row between hairlines — the rights
     * text never floats outside the row it belongs to. */
    <div
      id={`music-${track.slug}`}
      className="scroll-mt-28 border-b border-[var(--w-rule)] py-4"
    >
      <AudioBlock track={track} framed={false} />
      <p className="wt-credit mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--w-credit)]">
        <span>{track.rights}</span>
        <a
          href={track.page}
          target="_blank"
          rel="noreferrer"
          className="wt-data inline-flex items-center gap-1 text-[var(--w-lapis)] hover:underline"
        >
          {t('world.commonsLink')}
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </p>
    </div>
  );
}

/**
 * The Music page (world-order pass, the owner's order): music gets
 * its own room, and the important pieces stand first. The anthems
 * shelf leads — 1926, 1943, the republic's anthem of 1973–78,
 * Qasim's song of 1919, Millī Surūd, and the honestly-labelled
 * 1978–92 rendering — each with its rights line printed under it.
 * Then Ustad Qasim's songs, the folk drum of the Attan, and the
 * artist link cards. Every player is the world's one shared
 * AudioEngine (bits.AudioBlock): one sound at a time, seekable,
 * exactly as wave 2 built it. This page is the canonical shelf —
 * the anthem story keeps its own player, and the old Hands "listen"
 * shelf renders this same page.
 */
export function MusicPage() {
  const { route } = useRouter();
  /* B2 (2026-11-28): this room renders at its nested home — the
     Hands door's listen shelf — so a track focus arrives on the
     worldShelf route now (the legacy worldMusic route hands over
     to the same shelf, focus intact). */
  useWorldFocus(
    route.name === 'worldMusic' ? route.focus : route.name === 'worldShelf' ? route.focus : undefined,
  );
  const { lang, t } = useLang();
  useWorldMeta(`${t('world.musicTitle')} — ${t('world.name')}`, t('world.musicIntro'));
  // The Ahmad Zahir story's outward link card is the only piece of
  // story-body data this page needs (first-story-weight Step 1) —
  // one small JSON instead of the whole Hands section module. While
  // it loads (or if it fails) the card simply stays absent, exactly
  // as before when the story carried no link card.
  const [zahir, setZahir] = useState<{ label: L3; url: string; note: L3 } | null>(null);
  useEffect(() => {
    let alive = true;
    fetchStoryBody('ahmad-zahir').then((body) => {
      if (alive) setZahir(body?.linkCard ?? null);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 sm:px-6">
      {/* The page head (RE-DRESS BUILD 4; redress-standard
          §§3/5/6): H1 + the intro as the Lead — medallion, atlas
          number and ink deleted. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.musicTitle')}</h1>
        <p className="wt-lead mt-4 text-[var(--w-body)]">{t('world.musicIntro')}</p>
      </header>

      {/* The voice himself (bank 54 §5): Ahmad Zahir in concert. */}
      {(() => {
        const concert = photoItem('ahmad-zahir-concert');
        if (!concert) return null;
        return (
          <figure className="mt-8 max-w-xl">
            <img
              src={worldMedia('gallery/ahmad-zahir-concert-card.webp')}
              alt={L(concert.title, lang)}
              loading="lazy"
              style={{ objectPosition: focalPosition('ahmad-zahir-concert') }}
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 flex justify-end">
              <CreditLine credit={concert.credit} />
            </figcaption>
          </figure>
        );
      })()}

      {/* (1) THE ANTHEMS — the headline shelf */}
      <section className="mt-12">
        <SectionHeading>{t('world.musicAnthemsTitle')}</SectionHeading>
        <p className="wt-body mt-2 text-[var(--w-body)]">{t('world.musicAnthemsLine')}</p>
        <div className="mt-6 border-t border-[var(--w-rule)]">
          {MUSIC_ANTHEMS.map((track) => (
            <TrackWithRights key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* (2) USTAD QASIM — the master's songs */}
      <section className="mt-12">
        <SectionHeading>{t('world.musicQasimTitle')}</SectionHeading>
        <p className="wt-body mt-2 text-[var(--w-body)]">{t('world.musicQasimLine')}</p>
        <div className="mt-6 border-t border-[var(--w-rule)]">
          {QASIM_TRACKS.map((track) => (
            <TrackWithRights key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* (3) FOLK — the Attan's drum, captioned honestly */}
      <section className="mt-12">
        <SectionHeading>{t('world.musicFolkTitle')}</SectionHeading>
        <p className="wt-body mt-2 text-[var(--w-body)]">{t('world.musicFolkLine')}</p>
        <div className="mt-6 border-t border-[var(--w-rule)]">
          <TrackWithRights track={ATTAN_CLIP} />
        </div>
      </section>

      {/* (4) THE VOICES — artist link cards (links already verified
          in story data; a card exists only where the world already
          carries the verified link) */}
      {zahir ? (
        <section className="mt-12">
          <SectionHeading>{t('world.musicArtistsTitle')}</SectionHeading>
          <a
            href={zahir.url}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 flex items-center justify-between gap-4 py-5"
          >
            <span>
              <span className="wt-h3 flex items-center gap-2 text-[var(--w-ink)]">
                {L(zahir.label, lang)}
                <ArrowUpRight className="h-5 w-5 text-[var(--w-lapis)] rtl:-scale-x-100" aria-hidden />
              </span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">{L(zahir.note, lang)}</span>
            </span>
          </a>
        </section>
      ) : null}
    </div>
  );
}
