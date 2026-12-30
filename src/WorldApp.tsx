import { lazy, Suspense, useEffect } from 'react';
import { navigateReplace, useRouter } from '@/lib/router';
import UpdateBanner from '@/components/UpdateBanner';
import { ChunkErrorBoundary } from '@/components/ChunkErrorBoundary';

/* SEPARATION BUILD (2026-11-28): the standalone entry's root — the
 * world as its own site (afghanistan.qd.je). It mirrors App.tsx's
 * world branch exactly (same lazy pages, same chrome, same motion
 * and performance effects) but imports NOTHING from the booking
 * side: no booking pages, no auth, no Supabase — those chunks never
 * enter the standalone bundle, and no booking route can exist here.
 * App.tsx remains the integrated deployment's root, untouched. */
const WorldLayout = lazy(() =>
  import('@/components/world/WorldLayout').then((m) => ({ default: m.WorldLayout }))
);
import { WorldSkeleton } from '@/components/world/WorldSkeleton';
const WorldHome = lazy(() => import('@/pages/world/WorldHome').then((m) => ({ default: m.WorldHome })));
const WorldGlancePage = lazy(() => import('@/pages/world/GlancePage').then((m) => ({ default: m.GlancePage })));
const WorldDoorPage = lazy(() => import('@/pages/world/DoorPage').then((m) => ({ default: m.DoorPage })));
const WorldShelfPage = lazy(() => import('@/pages/world/ShelfPage').then((m) => ({ default: m.ShelfPage })));
const WorldStoryPage = lazy(() => import('@/pages/world/StoryPage').then((m) => ({ default: m.StoryPage })));
const WorldTimelinePage = lazy(() => import('@/pages/world/TimelinePage').then((m) => ({ default: m.TimelinePage })));
const WorldGalleryPage = lazy(() => import('@/pages/world/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const WorldReadingPage = lazy(() => import('@/pages/world/ReadingPage').then((m) => ({ default: m.ReadingPage })));
const WorldCreditsPage = lazy(() => import('@/pages/world/CreditsPage').then((m) => ({ default: m.CreditsPage })));
const WorldRecordsPage = lazy(() => import('@/pages/world/RecordsPage').then((m) => ({ default: m.RecordsPage })));
const WorldMusicPage = lazy(() => import('@/pages/world/MusicPage').then((m) => ({ default: m.MusicPage })));
const WorldFilmsPage = lazy(() => import('@/pages/world/FilmsPage').then((m) => ({ default: m.FilmsPage })));
const WorldSectionsPage = lazy(() => import('@/pages/world/SectionsPage').then((m) => ({ default: m.SectionsPage })));
const WorldMapPage = lazy(() => import('@/pages/world/MapPage').then((m) => ({ default: m.MapPage })));
const WorldProvincesPage = lazy(() => import('@/pages/world/ProvincesPage').then((m) => ({ default: m.ProvincesPage })));
const WorldProvincePage = lazy(() => import('@/pages/world/ProvincePage').then((m) => ({ default: m.ProvincePage })));
const WorldThemesPage = lazy(() => import('@/pages/world/ThemesPage').then((m) => ({ default: m.ThemesPage })));
const WorldRegisterPage = lazy(() => import('@/pages/world/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const WorldNotFoundPage = lazy(() => import('@/pages/world/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

/* BIG CHANGE WAVE B2 (2026-11-28), mirrored from App.tsx: an
 * in-app navigation still holding the old worldMusic route is
 * replaced by Music's nested home — the Hands door's listen
 * shelf — so the address bar and the back stack only ever carry
 * the canonical address. */
function WorldMusicRedirect({ focus }: { focus?: string }) {
  useEffect(() => {
    navigateReplace({ name: 'worldShelf', door: 'hands', shelf: 'listen', focus });
  }, [focus]);
  return <WorldMusicPage />;
}

function WorldApp() {
  const { route } = useRouter();

  /* Smoothness law (2026-11-03), mirrored from App.tsx: while a
   * scroll is in flight, <html> carries .is-scrolling and every
   * paint animation in the CSS freezes. */
  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      document.documentElement.classList.add('is-scrolling');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
      }, 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
      document.documentElement.classList.remove('is-scrolling');
    };
  }, []);

  /* Performance tiers (2026-11-03; two-tier + self-tuning
   * 2026-11-04), mirrored from App.tsx: .calm is the LITE tier,
   * .still rests even the composited loops on struggling
   * hardware. The layout and content never change. */
  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
      deviceMemory?: number;
    };
    const conn = nav.connection;
    const et = conn?.effectiveType ?? '';
    const slowNet = !!conn && (conn.saveData === true || et === 'slow-2g' || et === '2g' || et === '3g');
    const cores = nav.hardwareConcurrency ?? 8;
    const mem = nav.deviceMemory ?? 8;
    const direHw = cores <= 4 || mem <= 2;
    const midHw = cores <= 6 || mem <= 4;
    let rememberedCalm = false;
    let rememberedStill = false;
    try {
      rememberedCalm = localStorage.getItem('raah-calm') === '1';
      rememberedStill = localStorage.getItem('raah-still') === '1';
    } catch { /* private mode */ }
    const root = document.documentElement;
    const applyTiers = (still: boolean) => {
      root.classList.add('calm');
      if (still) root.classList.add('still');
      try {
        localStorage.setItem('raah-calm', '1');
        if (still) localStorage.setItem('raah-still', '1');
      } catch { /* ignore */ }
    };
    if (rememberedStill || direHw) { applyTiers(true); return; }
    if (slowNet || midHw || rememberedCalm) { applyTiers(false); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let frames = 0;
    let bad = 0;
    let dire = 0;
    let last = performance.now();
    const t0 = last;
    const sample = (now: number) => {
      const dt = now - last;
      last = now;
      if (now - t0 > 600) {
        frames += 1;
        if (dt > 26) bad += 1;
        if (dt > 42) dire += 1;
        if (frames >= 90) {
          if (dire / frames > 0.5) applyTiers(true);
          else if (bad / frames > 0.35) applyTiers(false);
          return;
        }
      }
      raf = requestAnimationFrame(sample);
    };
    raf = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* Spotlight cards (2026-11-04), mirrored from App.tsx: one
   * delegated pointer listener feeds the .spot glow on desktop
   * cards. */
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
    const onMove = (e: PointerEvent) => {
      if (document.documentElement.classList.contains('still')) return;
      const el = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0) return;
      el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  let page: React.ReactNode;
  switch (route.name) {
    case 'world':
      page = <WorldHome />;
      break;
    case 'worldGlance':
      page = <WorldGlancePage />;
      break;
    case 'worldDoor':
      page = <WorldDoorPage doorId={route.door} />;
      break;
    case 'worldShelf':
      page = <WorldShelfPage doorId={route.door} shelfId={route.shelf} />;
      break;
    case 'worldStory':
      page = <WorldStoryPage doorId={route.door} slug={route.slug} />;
      break;
    case 'worldTimeline':
      page = <WorldTimelinePage />;
      break;
    case 'worldGallery':
      page = <WorldGalleryPage />;
      break;
    case 'worldReading':
      page = <WorldReadingPage />;
      break;
    case 'worldRecords':
      page = <WorldRecordsPage />;
      break;
    case 'worldCredits':
      page = <WorldCreditsPage />;
      break;
    case 'worldMusic':
      page = <WorldMusicRedirect focus={route.focus} />;
      break;
    case 'worldFilms':
      page = <WorldFilmsPage />;
      break;
    case 'worldSections':
      page = <WorldSectionsPage />;
      break;
    case 'worldMap':
      page = <WorldMapPage route={route} />;
      break;
    case 'worldProvinces':
      page = <WorldProvincesPage />;
      break;
    case 'worldProvince':
      page = <WorldProvincePage provinceId={route.province} />;
      break;
    case 'worldThemes':
      page = <WorldThemesPage />;
      break;
    case 'worldRegister':
      page = <WorldRegisterPage />;
      break;
    case 'worldNotFound':
      page = <WorldNotFoundPage />;
      break;
    default:
      // The standalone router only ever produces world routes;
      // anything else still lands on the world home.
      page = <WorldHome />;
  }

  return (
    <Suspense fallback={<WorldSkeleton />}>
      <WorldLayout>
        <div key={JSON.stringify(route)} className="animate-page">
          {/* The world's loading state is a calm static skeleton in
              the world's own frame (user-eye S7-2/S3-2) — never a
              spinner with English words on a Dari page. */}
          {/* STALE-SHELL RECOVERY (run 15): same boundary as the integrated
              entry — the standalone library must heal a failed chunk too. */}
          <ChunkErrorBoundary>
            <Suspense fallback={<WorldSkeleton />}>{page}</Suspense>
          </ChunkErrorBoundary>
        </div>
        <UpdateBanner variant="world" />
      </WorldLayout>
    </Suspense>
  );
}

export default WorldApp;
