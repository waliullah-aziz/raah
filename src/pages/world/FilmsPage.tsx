import { useRef, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { FILMS } from '@/lib/world/films';
import { worldMedia } from '@/lib/world/config';
import type { FilmItem, FilmPart } from '@/lib/world/types';
import { FilmErrorPanel, L, useWorldMeta, useWorldFocus } from '@/components/world/bits';
import { useOneEngineVideo } from '@/components/world/VideoEngine';
import { Ltr } from '@/components/Ltr';

const fmtDur = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * The Films page (B4, library-research/21 Shelf D): the world's
 * moving pictures, in one room — the 1928 expedition film, the
 * 1976 bazaar film, an early Afghan feature, the archive portraits
 * and the short clips. Every film is hosted here as a web
 * transcode of its archive master; the player carries
 * preload="none", so no bytes move before the reader presses
 * play (media law). Rights are printed under every film, and the
 * captions say where each film was really made — the buzkashi
 * clip's caption names Tajikistan, because that is where its
 * camera stood. A film split to fit the platform's per-file cap
 * stands in labelled parts, in order.
 */
/**
 * One part's player. Every player registers with the one-engine rule
 * (starting any film pauses every other), and a part that cannot
 * load is replaced by the calm error panel with a retry — never the
 * browser's bare broken-player glyph (video-fix, 2026-11-26).
 */
function PartPlayer({
  film,
  part,
  onEnded,
  registerPlayer,
}: {
  film: FilmItem;
  part: FilmPart;
  onEnded?: () => void;
  registerPlayer: (el: HTMLVideoElement | null) => void;
}) {
  const { lang } = useLang();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useOneEngineVideo(videoRef, attempt);

  if (failed) {
    return (
      <FilmErrorPanel
        onRetry={() => {
          setFailed(false);
          setAttempt((a) => a + 1);
        }}
      />
    );
  }
  return (
    <video
      key={attempt}
      ref={(el) => {
        videoRef.current = el;
        registerPlayer(el);
      }}
      controls
      preload="none"
      poster={worldMedia(part.poster)}
      src={worldMedia(part.file)}
      aria-label={L(film.title, lang)}
      onError={() => setFailed(true)}
      onEnded={onEnded}
      className="max-h-[70vh] w-full rounded-lg bg-black object-contain"
    />
  );
}

function FilmBlock({ film }: { film: FilmItem }) {
  const { lang, t } = useLang();
  const playersRef = useRef<Array<HTMLVideoElement | null>>([]);
  /** Auto-advance: when a part ends, the next part's player is
   * brought into view and starts — the reader never has to hunt
   * for it and press play again. */
  const advanceFrom = (i: number) => {
    const next = playersRef.current[i + 1];
    if (!next) return;
    next.scrollIntoView({ block: 'center', behavior: 'smooth' });
    void next.play().catch(() => {});
  };
  return (
    <article id={`film-${film.slug}`} className="mt-12 scroll-mt-24 first:mt-8">
      <h2 dir="auto" className="wt-h2 text-[var(--w-ink)]">
        {L(film.title, lang)}
      </h2>
      <p className="wt-data mt-2 text-[var(--w-data)]">
        <Ltr>{film.year}</Ltr> · {film.maker} · <Ltr>{fmtDur(film.duration)}</Ltr>
      </p>
      <p className="wt-body mt-3 text-[var(--w-body)]">{L(film.twin, lang)}</p>

      <div className="mt-5 space-y-6">
        {film.parts.map((part, i) => (
          <div key={part.file}>
            {film.parts.length > 1 ? (
              <p className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="wt-small text-[var(--w-ink)]" style={{ fontWeight: 600 }}>{L(part.label, lang)}</span>
                <span className="wt-data text-[var(--w-data)]">
                  <Ltr>{fmtDur(part.duration)}</Ltr>
                </span>
              </p>
            ) : null}
            <PartPlayer
              film={film}
              part={part}
              registerPlayer={(el) => {
                playersRef.current[i] = el;
              }}
              onEnded={i < film.parts.length - 1 ? () => advanceFrom(i) : undefined}
            />
          </div>
        ))}
      </div>

      <p className="wt-small mt-3 text-[var(--w-body)]">{L(film.caption, lang)}</p>
      <p className="wt-credit mt-2 text-[var(--w-credit)]">{film.rights}</p>
      <p className="wt-credit mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--w-credit)]">
        <span>
          {film.credit.author} · {film.credit.license}
        </span>
        <a
          href={film.credit.page}
          target="_blank"
          rel="noreferrer"
          className="wt-data inline-flex items-center gap-1 text-[var(--w-lapis)] hover:underline"
        >
          {t('world.commonsLink')}
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </p>
    </article>
  );
}

export function FilmsPage() {
  const { route } = useRouter();
  useWorldFocus(route.name === 'worldFilms' ? route.focus : undefined);
  const { lang, t } = useLang();
  useWorldMeta(`${t('world.filmsTitle')} — ${t('world.name')}`, t('world.filmsIntro'));

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 sm:px-6">
      {/* The page head (RE-DRESS BUILD 4; redress-standard
          §§3/5/6): H1 + the intro as the Lead — medallion, atlas
          number and ink deleted; the computed count with them
          (LAW ZERO, 2026-11-28). Each film's own length still
          prints on its card — an intrinsic fact, not inventory. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.filmsTitle')}</h1>
        <p className="wt-lead mt-4 text-[var(--w-body)]">{t('world.filmsIntro')}</p>
      </header>

      {/* Poster wall (bank 54 §8): every film's own first frame,
          anchoring down to its player. Posters are frames of the
          films themselves, so no credit line is owed beyond the
          rights printed under each film. C4 CLOSED (REDESIGN
          BUILD 5): W-33's play + duration badge ON the poster is
          superseded by parent ruling C4 — the duration moved into
          the label's data line beneath; a centred play disc
          (glyph only, no data) keeps the wall reading as films. */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {FILMS.map((film) => (
          <a key={film.slug} href={`#film-${film.slug}`} className="group block">
            <span className="relative block overflow-hidden rounded-lg">
              <img
                src={worldMedia(film.parts[0].poster)}
                alt={L(film.title, lang)}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
                  <Play className="h-4 w-4 fill-current" aria-hidden />
                </span>
              </span>
            </span>
            <span dir="auto" className="wt-small mt-2 block text-[var(--w-ink)] group-hover:underline" style={{ fontWeight: 600 }}>
              {L(film.title, lang)}
            </span>
            <span className="wt-data mt-0.5 block text-[var(--w-data)]">
              <Ltr>{film.year}</Ltr> · <Ltr>{fmtDur(film.duration)}</Ltr>
            </span>
          </a>
        ))}
      </div>

      {FILMS.map((film) => (
        <FilmBlock key={film.slug} film={film} />
      ))}
    </div>
  );
}
