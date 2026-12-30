import { lazy, Suspense, useEffect } from 'react';
import { navigate, navigateReplace, useRouter } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { Header, Footer, BottomNav, BackToTop, isBottomNavHidden } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { CompanyProfilePage } from '@/pages/CompanyProfilePage';
import { CompaniesPage } from '@/pages/CompaniesPage';
import { SearchPage } from '@/pages/SearchPage';
import { SeatSelectionPage } from '@/pages/SeatSelectionPage';
import { BookingsPage } from '@/pages/BookingsPage';
import { AuthPage } from '@/pages/AuthPage';
import { TrackingPage } from '@/pages/TrackingPage';
import { LoadingSpinner } from '@/components/ui';
import UpdateBanner from '@/components/UpdateBanner';
import { ChunkErrorBoundary } from '@/components/ChunkErrorBoundary';
import { useLang } from '@/lib/i18n';

// Heavy, rarely-first pages load on demand so the first paint stays light:
// checkout + ticket pull in the QR library; the dashboards are the biggest pages.
const CheckoutPage = lazy(() =>
  import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const TicketPage = lazy(() =>
  import('@/pages/TicketPage').then((m) => ({ default: m.TicketPage }))
);
const CompanyDashboardPage = lazy(() =>
  import('@/pages/CompanyDashboardPage').then((m) => ({ default: m.CompanyDashboardPage }))
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
// Content + legal pages: read-mostly, visited on demand — lazy so the home
// bundle never carries them.
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const RoutesIndexPage = lazy(() => import('@/pages/RoutesIndexPage').then((m) => ({ default: m.RoutesIndexPage })));
const RouteDetailPage = lazy(() => import('@/pages/RouteDetailPage').then((m) => ({ default: m.RouteDetailPage })));
const CitiesIndexPage = lazy(() => import('@/pages/CitiesIndexPage').then((m) => ({ default: m.CitiesIndexPage })));
const CityGuidePage = lazy(() => import('@/pages/CityGuidePage').then((m) => ({ default: m.CityGuidePage })));
const HelpPage = lazy(() => import('@/pages/HelpPage').then((m) => ({ default: m.HelpPage })));

/* BIG CHANGE WAVE B2 (2026-11-28): any in-app navigation still
   holding the old worldMusic route (a stored link, a stale tab)
   is replaced by Music's nested home — the Hands door's listen
   shelf — so the address bar and the back stack only ever carry
   the canonical address. The Music room renders underneath for
   the single frame the hand-over takes. */
function WorldMusicRedirect({ focus }: { focus?: string }) {
  useEffect(() => {
    navigateReplace({ name: 'worldShelf', door: 'hands', shelf: 'listen', focus });
  }, [focus]);
  return <WorldMusicPage />;
}
const ForCompaniesPage = lazy(() => import('@/pages/ForCompaniesPage').then((m) => ({ default: m.ForCompaniesPage })));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const CancellationPage = lazy(() => import('@/pages/CancellationPage').then((m) => ({ default: m.CancellationPage })));
const SecurityPage = lazy(() => import('@/pages/SecurityPage').then((m) => ({ default: m.SecurityPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
// «About Afghanistan» — the world: its own chrome (WorldLayout) and its
// own pages, all lazy so the booking bundle never carries them.
// PERFORMANCE PASS (2026-11-27): the chrome itself joins the lazy
// set — it used to be the one static world import in this file, and
// its graph (bits → the corpus indexes) chained the whole library
// into the entry chunk. The skeleton that paints while it loads is
// a standalone module with no world-data imports.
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

function App() {
  const { route } = useRouter();
  const { t } = useLang();
  const { passwordRecovery } = useAuth();

  /* Auth-link landing, recovery half (2026-11-16): a password-reset
     email link lands on / (Supabase redirects to the site origin),
     but the set-new-password form lives on the sign-in page — so take
     the passenger straight there instead of leaving them on Home with
     a fresh session and no visible next step. AuthPage already shows
     the reset form whenever this flag is set, and does NOT bounce a
     signed-in user home while it is set. */
  useEffect(() => {
    if (passwordRecovery && route.name !== 'signin') navigate({ name: 'signin' });
  }, [passwordRecovery, route.name]);

  /* Smoothness law (2026-11-03): while a scroll is in flight,
     <html> carries .is-scrolling and every paint animation in
     the CSS freezes — a scroll becomes pure layer compositing.
     The class releases ~160ms after the last scroll event. */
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
     2026-11-04, owner's twin orders: "never lag again" AND
     "everything alive"): .calm is the LITE tier — blur, paint
     animations and dust layers switch off, but the living loops
     (transform/opacity, composited for free) stay alive. .still
     rests even the loops, and is reserved for hardware that is
     truly struggling (≤4 cores / ≤2 GB, or a live measurement of
     mostly >42 ms frames). Static signals (Save-Data, 2G/3G,
     ≤6 cores / ≤4 GB) land a device in lite; everything else is
     measured by an FPS watchdog after startup, and the verdict
     is remembered so the device starts in its tier on every
     future visit. The layout and content never change. */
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

  /* Spotlight cards (2026-11-04): one delegated pointer listener
     feeds the .spot glow on desktop cards. It writes two CSS vars
     on the hovered card only — no state, no re-render, nothing on
     touch devices, and it stands down in the calm tier. */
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

  /* Scroll wind (owner spec, 2026-11-02): the dust fields FLOW at a
     speed proportional to the scroll speed — a slow scroll stirs a
     gentle drift, a hard fling streams them. One rAF loop wakes on
     scroll and sleeps at rest; each frame it integrates the smoothed
     signed scroll velocity into every field's own offset (own rate,
     own direction — B flows against the others), wrapping inside a
     span so the flow never ends. Transform-only writes on the four
     .dust-vel layers; the SDA parallax wrappers and the fields' own
     CSS time-drifts are separate layers and stay untouched. */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    type Field = { el: HTMLElement; rx: number; ry: number; ox: number; oy: number };
    const fields: Field[] = [
      { el: document.querySelector<HTMLElement>('.dust-a-vel'), rx: 0, ry: -0.1, ox: 0, oy: 0 },
      { el: document.querySelector<HTMLElement>('.dust-b-vel'), rx: 0, ry: 0.07, ox: 0, oy: 0 },
      { el: document.querySelector<HTMLElement>('.dust-c-vel'), rx: -0.05, ry: -0.13, ox: 0, oy: 0 },
      { el: document.querySelector<HTMLElement>('.dust-d-vel'), rx: 0, ry: -0.16, ox: 0, oy: 0 },
    ].filter((f): f is Field => !!f.el);
    if (!fields.length) return;
    const SPAN = 264;
    const wrap = (v: number) => (((v + SPAN / 2) % SPAN) + SPAN) % SPAN - SPAN / 2;
    let raf = 0;
    let running = false;
    let lastY = window.scrollY;
    let sv = 0;
    let calm = 0;
    const tick = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      sv = sv * 0.8 + delta * 0.2;
      for (const f of fields) {
        f.ox = wrap(f.ox + sv * f.rx);
        f.oy = wrap(f.oy + sv * f.ry);
        f.el.style.transform = `translate3d(${f.ox.toFixed(1)}px, ${f.oy.toFixed(1)}px, 0)`;
      }
      if (Math.abs(sv) < 0.05) {
        calm += 1;
        if (calm > 40) {
          running = false;
          return;
        }
      } else {
        calm = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (document.documentElement.classList.contains('calm')) return;
      if (running) return;
      running = true;
      calm = 0;
      lastY = window.scrollY;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  // No global auth gate: public pages render immediately and the session
  // resolves in the background (pages that need a user handle it themselves).

  let page: React.ReactNode;
  switch (route.name) {
    case 'home':
      page = <HomePage />;
      break;
    case 'company':
      page = <CompanyProfilePage companyId={route.companyId} />;
      break;
    case 'companies':
      page = <CompaniesPage />;
      break;
    case 'search':
      page = <SearchPage route={route} />;
      break;
    case 'seats':
      page = <SeatSelectionPage tripId={route.tripId} />;
      break;
    case 'checkout':
      page = <CheckoutPage tripId={route.tripId} seatNumbers={route.seatNumbers} />;
      break;
    case 'ticket':
      page = <TicketPage bookingId={route.bookingId} />;
      break;
    case 'tracking':
      page = <TrackingPage bookingId={route.bookingId} />;
      break;
    case 'bookings':
      page = <BookingsPage />;
      break;
    case 'signin':
      page = <AuthPage mode="signin" />;
      break;
    case 'signup':
      page = <AuthPage mode="signup" />;
      break;
    case 'companyDashboard':
      page = <CompanyDashboardPage />;
      break;
    case 'adminDashboard':
      page = <AdminDashboardPage />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'routes':
      page = <RoutesIndexPage />;
      break;
    case 'routeDetail':
      page = <RouteDetailPage fromName={route.fromName} toName={route.toName} />;
      break;
    case 'cities':
      page = <CitiesIndexPage />;
      break;
    case 'city':
      page = <CityGuidePage cityId={route.cityId} />;
      break;
    case 'help':
      page = <HelpPage />;
      break;
    case 'tips':
      /* A4 (2026-11-28): Travel Tips folds into Help — the old
         /travel-tips address serves the Help page, whose own tips
         section now carries the eight stones. */
      page = <HelpPage />;
      break;
    case 'partners':
      page = <ForCompaniesPage />;
      break;
    case 'privacy':
      page = <PrivacyPage />;
      break;
    case 'terms':
      page = <TermsPage />;
      break;
    case 'cancellation':
      page = <CancellationPage />;
      break;
    case 'security':
      page = <SecurityPage />;
      break;
    case 'contact':
      page = <ContactPage />;
      break;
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
      page = <HomePage />;
  }

  // The world wears its own chrome: entering «About Afghanistan» is
  // entering a different website — no booking header, footer, bottom
  // nav or ambient layers; WorldLayout carries its own.
  if (route.name.startsWith('world')) {
    return (
      <Suspense fallback={<WorldSkeleton />}>
        <WorldLayout>
          <div key={JSON.stringify(route)} className="animate-page">
            {/* The world's loading state is a calm static skeleton in
                the world's own frame (user-eye S7-2/S3-2) — never a
                spinner with English words on a Dari page. */}
            <ChunkErrorBoundary>
              <Suspense fallback={<WorldSkeleton />}>{page}</Suspense>
            </ChunkErrorBoundary>
          </div>
          <UpdateBanner variant="world" />
        </WorldLayout>
      </Suspense>
    );
  }

  // Mobile bottom nav (Design v2): reserve shell space wherever the bar
  // shows so it never covers content; task routes hide it entirely.
  const showBottomNav = !isBottomNavHidden(route.name);

  return (
    <div className={`flex min-h-screen flex-col bg-[var(--bg-primary)] ${showBottomNav ? 'pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0' : ''}`}>
      {/* Ambient breath — a barely-there living glow behind the whole app */}
      <div aria-hidden className="ambient-glow">
        <span className="aurora" />
        <span className="ambient-glow-a absolute inset-0" />
        <span className="ambient-glow-b absolute inset-0" />
        {/* Dust: 4 fields x 3 layers each — wrapper = scroll parallax
            (each its own speed/direction), vel = fling surge, field =
            slow time drift. They intermix instead of sliding as sheets. */}
        <span className="dust-a"><span className="dust-vel dust-a-vel"><span className="dust-field dust-a-field" /></span></span>
        <span className="dust-b"><span className="dust-vel dust-b-vel"><span className="dust-field dust-b-field" /></span></span>
        <span className="dust-c"><span className="dust-vel dust-c-vel"><span className="dust-field dust-c-field" /></span></span>
        <span className="dust-d"><span className="dust-vel dust-d-vel"><span className="dust-field dust-d-field" /></span></span>
      </div>
      <Header />
      <main className="flex-1">
        <div key={JSON.stringify(route)} className="animate-page">
          {/* STALE-SHELL RECOVERY (run 15): the boundary sits INSIDE the
              route-keyed div, so navigating remounts it — a failed page can
              never stick its error onto the next page. Header, footer,
              bottom nav and the update banner all survive a page failure. */}
          <ChunkErrorBoundary>
            <Suspense fallback={<LoadingSpinner message={t('common.loading')} />}>{page}</Suspense>
          </ChunkErrorBoundary>
        </div>
      </main>
      <Footer />
      {showBottomNav && <BottomNav />}
      {showBottomNav && <BackToTop />}
      <UpdateBanner />
    </div>
  );
}

export default App;
