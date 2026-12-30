import { User, Ticket, LogOut, Menu, X, Sun, Moon, Globe, Building2, Shield, ChevronDown, Mail, Search, MapPin, Route as RouteIcon, ArrowUp, Landmark } from 'lucide-react';
import { useState, useEffect, useRef, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';
import { useLang, type Language } from '@/lib/i18n';
import { navigate, useRouter, type RouteState } from '@/lib/router';
import { markIntroDoor } from '@/lib/world/introDoor';
import { GirihPattern } from './GirihPattern';

export function Header() {
  const { user, signOut, isAdmin, isCompanyStaff } = useAuth();
  const { route } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const acctRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<HTMLDivElement>(null);

  /* Scroll-aware elevation + reading progress: past a few px the header
     gains a soft shadow (opacity-only layer, Butter Pass §11.3), and the
     route-gradient bar at its top edge fills with the page's progress.
     One passive, rAF-throttled listener; the bar is written directly to
     its transform (no re-render), the shadow flips one boolean. */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        const bar = progressRef.current;
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
          bar.style.transform = `scaleX(${p})`;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* BIG CHANGE WAVE A2 (2026-11-28): the glass velocity sheen is
     DELETED — no decoration layer reacts to scroll any more. The
     chrome is a solid bordered surface; the only moving part left
     is the plain lapis progress fill above. */

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
    setAcctOpen(false);
  }, [route]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (acctRef.current && !acctRef.current.contains(e.target as Node)) setAcctOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // The drawer must never outlive the page it covered: any route
  // change closes it (nav taps, BottomNav, logo, sign-out).
  useEffect(() => {
    setMenuOpen(false);
  }, [route.name]);

  const handleSignOut = async () => {
    setMenuOpen(false);
    navigate({ name: 'home' });
    await signOut();
  };

  const navHome = () => navigate({ name: 'home' });
  const navBookings = () => navigate({ name: 'bookings' });
  const navSignIn = () => navigate({ name: 'signin' });
  const navCompanyDash = () => navigate({ name: 'companyDashboard' });
  const navAdmin = () => navigate({ name: 'adminDashboard' });

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'fa', label: 'Dari', native: 'دری' },
    { code: 'ps', label: 'Pashto', native: 'پښتو' },
  ];

  /* BIG CHANGE WAVE A1 (2026-11-28) — the header by subtraction.
     The primary nav carries only what a first-time visitor weighs:
     Companies · Routes · Cities · the world · Help · About RAAH.
     Home leaves the bar (the logo already goes home), and My
     Bookings / Company Dashboard / Admin move into the account
     menu below. This closes N7 by REMOVAL: the admin header that
     overflowed 1280/1440 now holds six short items for every role. */
  const navItems: { label: string; active: boolean; onClick: () => void; icon?: ReactNode; dense?: boolean }[] = [
    { label: t('nav.companies'), active: route.name === 'companies' || route.name === 'company', onClick: () => navigate({ name: 'companies' }) },
    { label: t('nav.routes'), active: route.name === 'routes' || route.name === 'routeDetail', onClick: () => navigate({ name: 'routes' }) },
    { label: t('nav.cities'), active: route.name === 'cities' || route.name === 'city', onClick: () => navigate({ name: 'cities' }) },
    // «About Afghanistan» — icon-first (dense): the label waits for
    // 2xl so the header never overflows at xl.
    { label: t('world.name'), active: route.name.startsWith('world'), onClick: () => { markIntroDoor(); navigate({ name: 'world' }); }, icon: <Landmark className="h-4 w-4" />, dense: true },
    { label: t('nav.help'), active: route.name === 'help' || route.name === 'tips', onClick: () => navigate({ name: 'help' }) },
    { label: t('nav.about'), active: route.name === 'about', onClick: () => navigate({ name: 'about' }) },
  ];

  /* The account menu's items (A1): everything personal or staff
     lives behind the one account control — bookings for every
     signed-in user, the dashboards only for their roles. */
  const accountItems: { label: string; active: boolean; onClick: () => void; icon: ReactNode }[] = [
    { label: t('nav.bookings'), active: route.name === 'bookings' || route.name === 'ticket' || route.name === 'tracking', onClick: navBookings, icon: <Ticket className="h-4 w-4" /> },
    ...((isCompanyStaff || isAdmin) ? [{ label: t('nav.companyDash'), active: route.name === 'companyDashboard', onClick: navCompanyDash, icon: <Building2 className="h-4 w-4" /> }] : []),
    ...(isAdmin ? [{ label: t('nav.admin'), active: route.name === 'adminDashboard', onClick: navAdmin, icon: <Shield className="h-4 w-4" /> }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      {/* Scroll shadow layer — opacity only, see the scrolled effect above */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-10 shadow-[0_12px_32px_var(--shadow-color)] transition-opacity duration-base ease-standard ${scrolled ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Reading progress — ONE plain lapis fill (A2: the gradient
          and its amber stop are deleted; amber survives only as the
          route-line glow inside booking result cards). */}
      <div
        ref={progressRef}
        aria-hidden
        className="scroll-progress pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent)]"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand lockup — R tile + simple RAAH wordmark (Design v2).
            A1: the mobile tagline under the wordmark is removed
            from the header (it stays in the footer, its home). */}
        <button onClick={navHome} className="flex items-center gap-3 transition-transform duration-base ease-standard hover:scale-[1.02]">
          <span className="logo-shine"><img src="/logo-mark.webp" alt="" className="h-10 w-auto object-contain" /></span>
          <span className="font-brand block font-display text-lg font-extrabold leading-none tracking-[0.18em] text-[var(--text-primary)]">RAAH</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item, i) => (
            <button
              key={i}
              onClick={item.onClick}
              title={item.label}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-all duration-base ease-standard xl:px-4 ${
                item.active ? 'bg-[var(--text-primary)]/10 text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)]'
              }`}
            >
              {item.icon}
              {item.icon ? <span className={item.dense ? 'hidden 2xl:inline' : 'hidden xl:inline'}>{item.label}</span> : item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Language */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-base ease-standard hover:text-[var(--text-primary)]"
            >
              <Globe className="h-4 w-4" />
              <span className="text-xs">{languages.find((l) => l.code === lang)?.native}</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 shadow-xl animate-pop z-50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className={`block w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                      lang === l.code ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                    }`}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="glass-press flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-all duration-base ease-standard hover:scale-110 hover:text-[var(--text-primary)]"
            aria-label={t('common.toggleTheme')}
          >
            <span key={theme} className="animate-crossfade flex">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </span>
          </button>

          {/* Auth — A1: ONE account control. The avatar chip is the
              trigger; My Bookings / the dashboards / Sign Out live
              in its menu, never in the primary nav. */}
          {user ? (
            <div ref={acctRef} className="relative">
              <button
                onClick={() => setAcctOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={acctOpen}
                aria-label={t('nav.account')}
                className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] py-1.5 pe-3 ps-1.5 transition-colors hover:border-[var(--accent)]/50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-white">
                  {user.email?.[0]?.toUpperCase() ?? 'U'}
                </span>
                <ChevronDown className={`h-3.5 w-3.5 text-[var(--text-tertiary)] transition-transform duration-base ease-standard ${acctOpen ? 'rotate-180' : ''}`} />
              </button>
              {acctOpen && (
                <div role="menu" className="absolute end-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 shadow-xl animate-pop">
                  <div dir="ltr" className="truncate px-3 pb-1.5 pt-2 text-left text-xs text-[var(--text-tertiary)]">{user.email}</div>
                  {accountItems.map((item) => (
                    <button
                      key={item.label}
                      role="menuitem"
                      onClick={() => { setAcctOpen(false); item.onClick(); }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                        item.active ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                  <div className="my-1.5 border-t border-[var(--border-subtle)]" />
                  <button
                    role="menuitem"
                    onClick={() => { setAcctOpen(false); void handleSignOut(); }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--error)] transition-colors hover:bg-[var(--error)]/10"
                  >
                    <LogOut className="h-4 w-4" />
                    {t('nav.signOut')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={navSignIn}
              className="flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-primary)] transition-all duration-base ease-standard hover:scale-[1.03] active:scale-[0.98]"
            >
              <User className="h-4 w-4" />
              {t('nav.signIn')}
            </button>
          )}
        </div>

        {/* Mobile Toggle — stays until lg: between md and lg the header
            shows actions but no page links, so the menu must live here
            or tablet/desktop-mode widths lose navigation entirely. */}
        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={toggleTheme} className="glass-press flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--text-primary)]/5 md:hidden" aria-label={t('common.toggleTheme')}>
            <span key={theme} className="animate-crossfade flex">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="glass-press flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--text-primary)]/5"
            aria-label={t('common.menu')}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — solid surface (A2), primary items only;
          the account items sit in their own group below (A1). */}
      {menuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:hidden animate-fade-in">
          <div className="space-y-1 px-4 py-4">
            {navItems.map((item, i) => (
              <button key={i} onClick={() => { item.onClick(); setMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)]/5">
                {item.icon}
                {item.label}
              </button>
            ))}
            {user ? (
              <>
                <div className="px-4 pb-1 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">{t('nav.account')}</div>
                {accountItems.map((item) => (
                  <button key={item.label} onClick={() => { item.onClick(); setMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)]/5">
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </>
            ) : null}
            <div className="flex items-center gap-2 px-4 py-2">
              <Globe className="h-4 w-4 text-[var(--text-tertiary)]" />
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ${lang === l.code ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)]'}`}
                >
                  {l.native}
                </button>
              ))}
            </div>
            {user ? (
              <>
                <div dir="ltr" className="truncate px-4 py-2 text-sm text-[var(--text-tertiary)]">{user.email}</div>
                <button onClick={handleSignOut} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-[var(--error)] transition-colors hover:bg-[var(--error)]/10">
                  <LogOut className="h-4 w-4" />
                  {t('nav.signOut')}
                </button>
              </>
            ) : (
              <button onClick={() => { navSignIn(); setMenuOpen(false); }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-3 text-sm font-semibold text-[var(--bg-primary)]">
                <User className="h-4 w-4" />
                {t('nav.signIn')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Printer's mark (bible §5, The River and the Colophon): one girih star,
 * drawn at full presence only here in the footer — elsewhere the girih
 * is a ≤10% whisper. Two-scale seal (girih §6.2): the decagonal star
 * containing its own half-scale self, in lapis ink (A2, 2026-11-28:
 * the amber ink is retired with the rest of the chrome amber) — the
 * same motif as the whisper, never a competing star. Static SVG, no
 * animation: the footer's stillness is its signature — the journey
 * ends, the book closes.
 */
function PrintersMark() {
  return (
    <GirihPattern variant="seal" className="h-[18px] w-[18px] text-[var(--accent)]" />
  );
}

export function Footer() {
  const { t } = useLang();

  const columns: {
    title: string;
    links: { label: string; onClick: () => void }[];
    action?: { label: string; onClick: () => void };
  }[] = [
    {
      title: t('footer.colExplore'),
      links: [
        { label: t('nav.routes'), onClick: () => navigate({ name: 'routes' }) },
        { label: t('nav.cities'), onClick: () => navigate({ name: 'cities' }) },
        { label: t('world.name'), onClick: () => { markIntroDoor(); navigate({ name: 'world' }); } },
        /* A4 (2026-11-28): Travel Tips folds into Help — the
           separate footer link retires; the tips live on the Help
           page now, one tap via the Support column. */
        { label: t('nav.partners'), onClick: () => navigate({ name: 'partners' }) },
      ],
    },
    {
      title: t('footer.colSupport'),
      links: [
        { label: t('nav.about'), onClick: () => navigate({ name: 'about' }) },
        { label: t('nav.help'), onClick: () => navigate({ name: 'help' }) },
      ],
      // Contact-placement rule (Design v2): the address lives on the Contact
      // page; site chrome carries a designed row that links to it — never a
      // raw email address in the footer.
      action: { label: t('footer.contactUs'), onClick: () => navigate({ name: 'contact' }) },
    },
    {
      title: t('footer.colLegal'),
      links: [
        { label: t('footer.privacy'), onClick: () => navigate({ name: 'privacy' }) },
        { label: t('footer.terms'), onClick: () => navigate({ name: 'terms' }) },
        { label: t('footer.cancellation'), onClick: () => navigate({ name: 'cancellation' }) },
        { label: t('footer.security'), onClick: () => navigate({ name: 'security' }) },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-[var(--bg-primary)]">
      {/* The route hairline — lapis deepening to deep lapis (A2) —
          signs the page end */}
      <div aria-hidden className="route-hairline" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="logo-shine"><img src="/logo-mark.webp" alt="" className="h-9 w-auto object-contain" /></span>
              <div className="flex flex-col justify-center text-start">
                <span className="font-brand block font-display text-base font-extrabold leading-none tracking-[0.18em] text-[var(--text-primary)]">RAAH</span>
                <span className="mt-1 block whitespace-nowrap text-[11px] leading-none text-[var(--text-tertiary)]">{t('footer.tagline')}</span>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-1.5 text-xs text-[var(--text-tertiary)]">
              <span>{t('footer.secure')}</span>
              <span>{t('footer.support')}</span>
              <span>{t('footer.tickets')}</span>
            </div>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">{col.title}</h3>
              {/* B-16: footer links are real targets — 44px rows,
                  the row height carries the rhythm. */}
              <ul className="mt-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button onClick={link.onClick} className="flex min-h-[44px] items-center text-start text-sm text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent)]">
                      {link.label}
                    </button>
                  </li>
                ))}
                {col.action && (
                  <li className="pt-1.5">
                    <button
                      onClick={col.action.onClick}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-hover ease-standard hover:border-[var(--accent)]/50 hover:text-[var(--accent)] active:scale-[0.98]"
                    >
                      <Mail className="h-4 w-4" />
                      {col.action.label}
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>
        {/* Bottom bar: the colophon — the printer's mark beside the line in
            three scripts (the three languages this book is written in),
            then the copyright line only — no contact details here (Design v2). */}
        <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <PrintersMark />
            <span className="text-xs tracking-wide text-[var(--text-tertiary)]">English · دری · پښتو</span>
          </div>
          <div className="mt-2.5">
            <span className="text-xs text-[var(--text-tertiary)]">{t('footer.copyright', { year: new Date().getFullYear() })}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Mobile bottom navigation — BIG CHANGE WAVE A3 (2026-11-28): a
 * FLAT bar anchored to the bottom edge under one hairline (the
 * floating glass pill is retired on the booking side; the world's
 * own bar keeps its council-ruled floating dress — different site,
 * different law). Hidden on task-focused routes (dashboards, auth,
 * checkout, ticket) where a stray tap costs the user their flow.
 * App.tsx uses isBottomNavHidden for the matching shell padding so
 * the bar never covers content.
 */
const BOTTOM_NAV_HIDDEN: RouteState['name'][] = [
  'companyDashboard',
  'adminDashboard',
  'signin',
  'signup',
  'checkout',
  'ticket',
];

export function isBottomNavHidden(routeName: RouteState['name']): boolean {
  return BOTTOM_NAV_HIDDEN.includes(routeName);
}

export function BottomNav() {
  const { route } = useRouter();
  const { user } = useAuth();
  const { t } = useLang();

  if (isBottomNavHidden(route.name)) return null;

  /* BIG CHANGE WAVE A3 (2026-11-28): the Search slot replaces Home
     (home stays one tap away on the logo). Search lands on the
     booking home, whose hero IS the search form. The Bookings slot
     keeps its signed-out behaviour: it goes to sign-in, never to a
     dead end. */
  const items = [
    {
      label: t('nav.search'),
      icon: Search,
      active: route.name === 'search',
      onClick: () => navigate({ name: 'home' }),
    },
    {
      label: t('nav.routes'),
      icon: RouteIcon,
      active: route.name === 'routes' || route.name === 'routeDetail',
      onClick: () => navigate({ name: 'routes' }),
    },
    {
      label: t('nav.cities'),
      icon: MapPin,
      active: route.name === 'cities' || route.name === 'city',
      onClick: () => navigate({ name: 'cities' }),
    },
    {
      label: t('nav.bookings'),
      icon: Ticket,
      active: route.name === 'bookings',
      onClick: () => navigate(user ? { name: 'bookings' } : { name: 'signin' }),
    },
  ];

  return (
    /* A3: FLAT and ANCHORED — full width at bottom-0, one hairline
       on top, no floating pill, no shadow, no glass. */
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-4">
        {items.map((item) => (
          <button
            key={item.label}
            onClick={item.onClick}
            aria-current={item.active ? 'page' : undefined}
            className={`flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors duration-hover ease-standard ${
              item.active ? 'text-[var(--accent)]' : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
            }`}
          >
            {/* One active marker, the Apple way: a soft pill behind the
                icon. (The amber dot retired — two markers were noise.) */}
            <span
              className={`flex items-center justify-center rounded-full px-4 py-1 transition-colors duration-hover ease-standard ${
                item.active ? 'bg-[var(--accent)]/15' : 'bg-transparent'
              }`}
            >
              <item.icon className="h-5 w-5" />
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * BackToTop — a small solid orb that fades in once the reader is
 * deep in a page and glides them home on tap: the rising arrow
 * alone (A2, 2026-11-28: the amber lamp dot is deleted with the
 * rest of the chrome amber, and the glass gives way to a solid
 * bordered surface). Follows the bottom-nav visibility rules (App
 * renders it only where the nav shows). Its own entrance is
 * opacity + a small rise; appearing/disappearing never shifts
 * layout (fixed, pointer-events follow visibility).
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 600);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-[76px] end-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] shadow-lg transition-all duration-base ease-standard hover:text-[var(--accent)] active:scale-95 md:bottom-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
