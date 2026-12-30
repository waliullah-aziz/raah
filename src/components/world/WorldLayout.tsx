import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, Globe, Search, X } from 'lucide-react';
import { useLang, type Language } from '@/lib/i18n';
import { useRouter, type RouteState } from '@/lib/router';
import { WORLD } from '@/lib/world/config';
import { peekIntroDoor } from '@/lib/world/introDoor';
import { WLink, worldFooterSections } from './bits';
import { audioEngine } from './AudioEngine';
import { useDialogTrap } from './useDialogTrap';

/* PERFORMANCE PASS (2026-11-27): the finder and the helper are
 * dialogs a visitor opens on purpose — their graphs (the search
 * index over the whole corpus; the helper's full-text grounding)
 * load on first open, never with the chrome. The search sheet
 * already rendered only while open; the helper panel renders
 * nothing while closed, so it mounts on first open and stays
 * mounted (its page-turn close behaviour is untouched). */
const WorldSearch = lazy(() => import('./WorldSearch').then((m) => ({ default: m.WorldSearch })));
const WorldHelper = lazy(() => import('./WorldHelper').then((m) => ({ default: m.WorldHelper })));
const WorldIntro = lazy(() => import('./WorldIntro').then((m) => ({ default: m.WorldIntro })));
/* Warm the intro chunk the moment the world shell loads on a
   world path, so the veil can be up at frame one; WorldIntro
   itself stands down if it still arrives late (never splash over
   reading — council law, council-intro-synthesis.md). */
if (typeof window !== 'undefined' && window.location.pathname.startsWith(WORLD.basePath)) {
  void import('./WorldIntro');
  /* MOTION + LUXURY §4: when the intro will play (first home
     landing of the session, chunk still frame-one), the hero
     choreography arms BEFORE first paint — html.w-intro-on is
     what the w-hero-* / chrome-in animations key on. Mirrors
     WorldIntro's own stand-down rules exactly. */
  try {
    const onHome =
      window.location.pathname === WORLD.basePath ||
      window.location.pathname === `${WORLD.basePath}/`;
    /* The door correction (2026-12-01, mirroring WorldIntro's
       stand-down exactly): a booking-door tap is the world home's
       frame one, so a fresh door stamp (< 4s old — peeked, not
       consumed; WorldIntro spends it) arms the choreography and
       the warm-up even though the document itself is minutes old. */
    const doorAt = peekIntroDoor();
    const fromDoor =
      doorAt !== null && typeof performance !== 'undefined' && performance.now() - doorAt < 4000;
    if (
      onHome &&
      !window.sessionStorage.getItem('aa-intro-seen') &&
      typeof performance !== 'undefined' &&
      (performance.now() < 700 || fromDoor)
    ) {
      document.documentElement.classList.add('w-intro-on');
      /* MARK HAND-OVER WARM-UP (owner ruling 2026-12-01; the mark
         itself became the owner's reference image 2026-12-02 —
         WorldIntro.tsx): the intro will play, so start the mark
         image NOW, in parallel with the intro chunk — otherwise
         it lands mid-veil and the chrome mark gets only a blink
         before the lift. An image needs no capability gate:
         every device that can show the intro can warm it. (The
         shader era warmed a JS chunk + its 241 KB texture here,
         WebGL2-gated; the 3D-geometry era warmed its chunk the
         same way — both are history.) */
      try {
        const img = new Image();
        img.src = '/world-mark-reference.webp';
        const pool = new Image();
        pool.src = '/world-pool.webp';
      } catch { /* no warm-up: the intro's own preload still races */ }
    }
  } catch { /* private mode: no choreography, content simply shows */ }
}

/** The bottom bar's five marks, drawn in the girih line language
 *  (REDESIGN BUILD 1, standard §4.7 + disposition C6): geometry only,
 *  one stroke weight, no icon font. Home = arch, Map = the folded
 *  relief, Gallery = frame, Reading = open book; the fifth mark is
 *  the R logo image itself (never redrawn, never mirrored) in the
 *  integrated bar, and the list mark (Sections) on the standalone
 *  site — hourly run 22, 2026-11-30, nav brief; the council split
 *  on the mark (Gemini: 2×2 grid; DeepSeek: list reads as an index,
 *  grid reads as apps) was resolved toward the list, mirrored in
 *  RTL like the other directional marks. The list's bullets are
 *  filled squares — still geometry, and legible at 22px where a
 *  stroked 3.6px square would not be.
 *  OWNER NAV RULING 2026-11-27 04:05: «نگاه» (Glance) leaves the
 *  bottom bar — it appears several times inside the site; the bar
 *  carries only sections that divide the whole site, and the Living
 *  Map takes the second slot: خانه · نقشه · گالری · مطالعه · RAAH.
 *  OWNER RULING 2026-11-30 19:25: the integrated bar's fifth slot
 *  STAYS the RAAH exit («RAAH بماند، بخش‌ها از دکمهٔ بالا می‌رسد») —
 *  Sections reaches the integrated bar never; the standalone bar's
 *  fifth slot is Sections. */
const NavMark = {
  arch: (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 20v-5.5a7.5 7.5 0 0 1 15 0V20" />
      <path d="M2.5 20h19" />
      <path d="M9.5 20v-4a2.5 2.5 0 0 1 5 0v4" />
    </svg>
  ),
  relief: (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5.5 9 3.5l6 2 5-2v15l-5 2-6-2-5 2Z" />
      <path d="M9 3.5v15M15 5.5v15" />
      <polyline points="5.2,15.5 8.6,11 11.4,13.6 14.2,9.6 18.8,14" />
    </svg>
  ),
  frame: (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3.5" y="5" width="17" height="14" />
      <polygon points="12,9.3 14.7,12 12,14.7 9.3,12" />
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 6.2C10.2 5 8 4.4 5 4.4v13.2c3 0 5.2.6 7 1.8 1.8-1.2 4-1.8 7-1.8V4.4c-3 0-5.2.6-7 1.8Z" />
      <path d="M12 6.2v13.2" />
    </svg>
  ),
  list: (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4.2" y="5.2" width="3.6" height="3.6" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="4.2" y="10.2" width="3.6" height="3.6" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="4.2" y="15.2" width="3.6" height="3.6" rx="0.8" fill="currentColor" stroke="none" />
      <path d="M11 7h9M11 12h9M11 17h9" />
    </svg>
  ),
};

/**
 * The world's own chrome (architecture §2.2): entering «About
 * Afghanistan» feels like entering a different website — a slim
 * header with the brand mark and the world's wordmark, its own
 * footer, and a quiet "RAAH ↗" exit. No booking residue.
 *
 * RE-DRESS BUILD 1 (2026-11-27, redress-standard §1/§9): the
 * chrome's dress is the quiet bar + link-block footer documented
 * at each block below; the Night Atlas chrome (64px bar + mobile
 * index strip + filled search disc + colophon) is superseded.
 * The standing functional laws survive every redress: the header
 * is NOT the map (no destination outranks another in the bar; the
 * map has its own page), the wordmark is a real link home, the
 * sections door is always visible and never behind a menu, and
 * the bar sticks so search and home are reachable from deep in a
 * long page.
 *
 * Finder fix (same evening, the owner's third flaw): deep in a
 * long page a reader could neither search nor return — the bar
 * sticks, so it now carries a Search button opening the finder
 * as a sheet under the bar, from any page in the world.
 *
 * Ask redesign (same evening, the owner's design verdict): the
 * helper's floating bright-blue pill sat in the corner of every
 * page attracting the eye for no reason — deleted. Ask is a
 * citizen of the bar now, a quiet bordered button beside Search
 * (the Sparkles icon alone carries the lapis accent), and the
 * layout owns its open state like the search overlay's.
 */

/* The language menu's rows: each language in its OWN name, the
 * booking chrome's list exactly (English · دری · پښتو) — a reader
 * finds their language by its shape, not by a code. */
const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fa', label: 'دری' },
  { code: 'ps', label: 'پښتو' },
];

export function WorldLayout({ children }: { children: ReactNode }) {
  const { lang, setLang, t } = useLang();
  const { route } = useRouter();
  /* B2 (2026-11-28): the footer reads worldFooterSections — the
     index list plus Credits, which moved here from the index. */
  const groups = worldFooterSections(t, lang);
  // The footer's link columns (§9): the five groups distributed
  // WHOLE into three balanced columns — weight = items + the group
  // head; a column closes when the next group would carry it past
  // the mean. Computed from the same list the Sections page reads,
  // so the footer can never drift from it.
  const footerColumns = (() => {
    const weight = (g: (typeof groups)[number]) => g.items.length + 1;
    const target = groups.reduce((n, g) => n + weight(g), 0) / 3;
    const columns: (typeof groups)[] = [[]];
    let size = 0;
    for (const g of groups) {
      if (columns.length < 3 && size > 0 && size + weight(g) > target + weight(g) / 2) {
        columns.push([]);
        size = 0;
      }
      columns[columns.length - 1].push(g);
      size += weight(g);
    }
    return columns;
  })();
  /* §9: the header shrinks on scroll (past 40px the row steps
     56px → 44px on the micro token). Transform discipline is kept
     for content; this one chrome height rides a transition, never
     a keyframe. */
  const [shrunk, setShrunk] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setShrunk(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* §9: the bottom bar's indicator is FLIP-driven — measured from
     the live DOM (physical rects, so RTL mirrors for free) and
     written to the nav's --ind-x; the CSS transition (420ms,
     --ease-lux) does the travelling. */
  const barRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = barRef.current;
    if (!nav) return;
    const place = () => {
      const active = nav.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!active) {
        nav.style.setProperty('--ind-x', '0px');
        nav.style.setProperty('--ind-w', '0px');
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      const w = 18;
      nav.style.setProperty('--ind-w', `${w}px`);
      nav.style.setProperty('--ind-x', `${rect.left - navRect.left + rect.width / 2 - w / 2}px`);
    };
    const raf = requestAnimationFrame(place);
    window.addEventListener('resize', place);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', place);
    };
  }, [route, lang]);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchSeed, setSearchSeed] = useState('');
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  // Focus trap + return (WCAG 2.4.3 / APG Dialog, run 44): Tab stays
  // inside the search sheet while it is open; on close, focus goes
  // back to the trigger — the header search button when the sheet
  // was opened from a province search door instead.
  useDialogTrap(searchOpen, searchDialogRef, (remembered) =>
    remembered && remembered.isConnected ? remembered : searchTriggerRef.current,
  );
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const [helperOpen, setHelperOpen] = useState(false);
  // PERFORMANCE PASS: the helper mounts on first open, then stays
  // mounted exactly as it always has (see the lazy note above).
  const [helperMounted, setHelperMounted] = useState(false);
  useEffect(() => {
    if (helperOpen) setHelperMounted(true);
  }, [helperOpen]);

  // The shared audio engine falls silent on every route change —
  // a song never follows the reader into another room.
  useEffect(() => {
    audioEngine.stop();
  }, [route]);

  // A page turn closes the search overlay and the language menu,
  // like the helper's panel (and like the booking header's menu).
  useEffect(() => {
    setSearchOpen(false);
    setLangOpen(false);
  }, [route]);

  // The language menu's closings (the booking header's habits):
  // a tap anywhere outside it puts it away, and Escape puts it
  // away and hands focus back to its trigger.
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        langBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);

  const chooseLang = (code: Language) => {
    setLang(code);
    setLangOpen(false);
    langBtnRef.current?.focus();
  };

  /* SKIP LINK (hourly deep research run 7, 2026-11-30; WCAG 2.4.1 /
     G1, GOV.UK skip-link pattern): the anchor's own jump scrolls
     the page; the handler moves keyboard focus onto <main> so a
     screen reader starts announcing content, not the link. The ring
     on the programmatic target is suppressed (GOV.UK's
     .govuk-skip-link-focused-element) — the viewport jump + the
     next Tab landing on the first real control, which carries the
     standard ring, is the orientation; a rectangle around the whole
     page would be noise. The class leaves on blur, so the
     suppression never outlives the skip. */
  const skipToMain = () => {
    const main = document.getElementById('aa-main');
    if (!main) return;
    main.classList.add('w-skip-target');
    main.addEventListener('blur', () => main.classList.remove('w-skip-target'), { once: true });
    main.focus();
  };

  // A page may ask the finder to open prefilled (organization build:
  // the province pages' search door) — bits.tsx's openWorldSearch
  // dispatches the event; the layout owns the overlay, so it listens.
  useEffect(() => {
    const onSeed = (e: Event) => {
      setSearchSeed((e as CustomEvent<string>).detail ?? '');
      setSearchOpen(true);
    };
    window.addEventListener('raah:world-search', onSeed);
    return () => window.removeEventListener('raah:world-search', onSeed);
  }, []);

  // The Sections page's helper card asks the panel to open the same
  // way (SECTIONS FIX Part D) — the layout owns the panel.
  useEffect(() => {
    const onHelper = () => setHelperOpen(true);
    window.addEventListener('raah:world-helper', onHelper);
    return () => window.removeEventListener('raah:world-helper', onHelper);
  }, []);

  // SECTIONS FIX Part A: a waiting service worker is only discovered
  // when the browser checks — a long-lived world tab could otherwise
  // sit on a stale precache for days. Ask the registration to check
  // on every world route change and whenever the tab returns to the
  // foreground; the prompt itself surfaces in the world chrome (the
  // UpdateBanner's world variant). World-scoped: this layout renders
  // only inside the world.
  useEffect(() => {
    const check = () => {
      navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {});
    };
    check();
    const onVis = () => {
      if (document.visibilityState === 'visible') check();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [route]);

  // While the overlay is open the page stays still behind it and
  // Escape puts the searcher away (the helper sheet's patterns).
  useEffect(() => {
    if (!searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen]);

  return (
    <div className="world-root flex min-h-screen flex-col bg-[var(--w-field)] pb-[calc(140px+env(safe-area-inset-bottom))] lg:pb-0">
      {/* SKIP LINK (run 7; WCAG 2.4.1 / G1): the first tab stop on
          every world page — one Tab from anywhere lands here, one
          Enter lands on the content, past the repeating header.
          First child of the page root, never inside the header or
          a nav (GOV.UK's placement rule); the intro veil holds no
          tab stops and dismisses on the same keydown, so the first
          Tab reaches this link even on the first home visit. */}
      <a href="#aa-main" onClick={skipToMain} className="w-skip-link">
        {t('world.skipToContent')}
      </a>
      {/* THE INTRO (owner order 2026-11-28 15:39; council-designed,
          see WorldIntro.tsx): the mark draws itself once per
          session, on the world home only. */}
      {route.name === 'world' ? (
        <Suspense fallback={null}>
          <WorldIntro />
        </Suspense>
      ) : null}
      {/* Chrome is SOLID in every tier (wave 2, owner's phone): v1's
          translucent bars leaned on backdrop-filter, which the .calm
          tier switches off — page text then scrolled visibly under
          the bars. No backdrop-filter carries legibility here now. */}
      <header className={`sticky top-0 z-50 bg-[var(--w-field)]${shrunk ? ' is-shrunk' : ''}`}>
        {/* RE-DRESS BUILD 1 — the quiet bar (redress-standard §1):
            ONE 56px bar, no second strip, ever. Four chunks at most
            (Cowan): the brand (his metallic R + the wordmark — the
            biggest thing in the bar), the sections door as a quiet
            TEXT link, language as quiet text (SUPERSEDED
            2026-11-28 by the owner's menu order — the control is a
            menu now; still no pill, no disc, no fill), and search as a bare
            line glyph in a 44px transparent target. NO fill on any
            bar element — the filled lapis search disc is abolished
            (zero of twelve studied headers fills search). No count,
            no emblem, no second job in the bar. Every function of
            the old chrome survives as a single always-visible tap
            target: brand (home), sections door, language, search.
            The bar carries no bottom rule — it separates by being
            the bar (sticky, opaque) the way the studied bars do. */}
        {/* FRAMED CONTROLS (owner order 2026-11-28 14:50, from his
            phone screenshot: «تمام بخش‌ها با زبان‌ها خیلی چسبیده و
            هیچ‌کدام یک قاب خاص ندارند — یکم ازشون جدا کن»): the
            re-dress's bare-text controls are SUPERSEDED — each of
            the three controls carries its OWN frame (a quiet
            --w-plate fill inside a --w-rule border, full-round)
            with real air between them. THE MEASURED SPEC (owner
            15:02: the header only after research; chrome council
            2026-11-28, three seats + the measured Apple/Google
            references): the frame is 36px tall — Google's own pill
            height — with 12px inner padding and 8px gaps; my first
            unresearched 44px attempt was rejected by the owner as
            big and ugly, and he was right. The 44px tap target
            survives invisibly (a 4px pseudo-element expansion on
            each control). The brand stays unframed — it is the
            biggest thing in the bar, not a control. */}
        <div className="w-bar-row mx-auto flex h-14 max-w-6xl items-center justify-between gap-1.5 px-2 min-[380px]:gap-2 sm:gap-4 sm:px-6">
          <WLink
            to={{ name: 'world' }}
            current={route.name === 'world'}
            ariaLabel={t('world.name')}
            className="flex min-h-[44px] min-w-0 items-center gap-0.5 text-start"
          >
            {/* THE WORLD'S OWN MARK (owner separation order
                2026-11-28 13:11 + 15:07): the brand carries the
                library's own logo now — the flowing double ridge
                he chose from the ChatGPT boards and had traced to
                vector — never RAAH's R. The R survives in this
                chrome only as the bottom bar's exit-door label,
                where it names the destination it opens. */}
            <img src="/world-mark.svg" alt="" className="h-5 w-auto shrink-0 min-[380px]:h-[22px] min-[480px]:h-6" />
            {/* Measured fit (390px): the EN wordmark needs 153px —
                more than the bar can hold beside its three other
                jobs (the whole row measures 431px against 358px),
                so below 480px the EN wordmark steps aside rather
                than truncate (the name stands as the page's H1
                directly under the bar, and on the link's aria-label;
                the studied phone bars — Apple above all — run an
                icon-only brand for the same reason). The FA (104px)
                and PS (115px) names fit and stay at every width. */}
            <span className={`wt-wordmark truncate font-display text-[var(--w-ink)] ${lang === 'en' ? 'max-[479px]:hidden' : ''}`}>
              {t('world.name')}
            </span>
          </WLink>
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <WLink
              to={{ name: 'worldSections' }}
              current={route.name === 'worldSections'}
              className={`wt-small relative flex h-9 items-center whitespace-nowrap rounded-full border border-[var(--w-rule)] bg-[var(--w-plate)] px-2 w-fx after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] min-[380px]:px-2.5 min-[480px]:px-3 ${
                route.name === 'worldSections' ? 'text-[var(--w-lapis)]' : 'text-[var(--w-body)] hover:text-[var(--w-ink)]'
              }`}
            >
              {t('world.allSections')}
            </WLink>
            {/* LANGUAGE MENU (owner order 2026-11-28 08:54:
                «زبان‌ها را از اینجا بردار و یک مینو بساز… عین Raah
                همون‌طور حرفه‌ای بساز»): the inline strip — crammed
                at px-0.5, then aired by FIX 1 — is REMOVED. In its
                place the booking chrome's own language treatment,
                translated into the world's tokens: ONE quiet
                trigger (globe glyph + the current language's own
                name + a caret clipped in CSS, so the bar
                gains a single pictogram, not a pile) opening a
                small panel anchored to the trigger in the
                plate / rule / shadow register the search sheet
                uses. No pill, no disc, no fill on the trigger —
                the bar's law stands. Rows are a full 44px; the
                active language reads in ink with a lapis check —
                the strip's underline, moved indoors. Choosing
                calls the same setLang the strip called: no route
                change, no history entry. It closes on selection,
                outside tap, Escape (focus returns to the trigger),
                focus leaving the control, and any page turn. */}
            <div
              ref={langRef}
              className="relative"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setLangOpen(false);
              }}
            >
              <button
                type="button"
                ref={langBtnRef}
                onClick={() => setLangOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                className={`wt-small relative flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--w-rule)] bg-[var(--w-plate)] px-2 w-fx after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] min-[380px]:px-2.5 min-[480px]:px-3 ${
                  langOpen ? 'text-[var(--w-ink)]' : 'text-[var(--w-body)] hover:text-[var(--w-ink)]'
                }`}
              >
                <Globe className="h-4 w-4 shrink-0 max-[479px]:hidden" aria-hidden />
                <span>{LANGS.find((l) => l.code === lang)?.label}</span>
                <span
                  aria-hidden
                  className={`h-[7px] w-[10px] shrink-0 bg-current transition-transform duration-[200ms] [transition-timing-function:var(--ease-lux)] [clip-path:polygon(50%_100%,0_38%,0_0,50%_62%,100%_0,100%_38%)] ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {langOpen ? (
                <div
                  role="menu"
                  aria-label="Language"
                  className="absolute end-0 top-full z-50 mt-2 min-w-[10rem] rounded-xl border border-[var(--w-rule)] bg-[var(--w-plate)] p-1.5 shadow-[var(--w-shadow)]"
                >
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={lang === l.code}
                      /* 3.1.2 / H58 (run 7): each row names a language
                         in that language's own words — the row carries
                         that language, so a screen reader switches
                         pronunciation instead of reading «دری» with
                         English rules. */
                      lang={l.code}
                      onClick={() => chooseLang(l.code)}
                      className={`wt-small flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-3 w-fx ${
                        lang === l.code
                          ? 'text-[var(--w-ink)]'
                          : 'text-[var(--w-body)] hover:bg-[var(--w-plate-2)] hover:text-[var(--w-ink)]'
                      }`}
                    >
                      <span>{l.label}</span>
                      {lang === l.code ? <Check className="h-4 w-4 shrink-0 text-[var(--w-lapis)]" aria-hidden /> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            {/* Search is a ghost glyph, never a filled disc (the
                calm study's rule 2): a 20px line glyph inside a
                44px transparent target; the aria-label carries the
                word the disc used to print. */}
            <button
              type="button"
              ref={searchTriggerRef}
              onClick={() => { setLangOpen(false); setSearchOpen(true); }}
              aria-label={t('world.searchOpen')}
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--w-rule)] bg-[var(--w-plate)] text-[var(--w-ink)] w-fx after:absolute after:-inset-1 after:rounded-full after:content-[''] hover:text-[var(--w-lapis)]"
            >
              <Search className="h-[18px] w-[18px] shrink-0" aria-hidden />
            </button>
          </div>
        </div>

        {/* The search overlay (finder fix, 2026-11-25 evening):
            a sheet anchored under the bar — full width on mobile,
            the finder's own results behaviour inside it. Choosing
            a result navigates and closes; Escape, the close button
            and the dimmed page behind all dismiss it. */}
        {searchOpen ? (
          <div
            ref={searchDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('world.searchLabel')}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-[var(--w-rule)] bg-[var(--w-plate)] shadow-[var(--w-shadow)]"
          >
            <div className="mx-auto flex max-w-6xl items-start gap-2 px-4 py-4 sm:px-6">
              <div className="min-w-0 flex-1">
                <Suspense fallback={null}>
                  <WorldSearch autoFocus initialQuery={searchSeed} onNavigate={() => setSearchOpen(false)} />
                </Suspense>
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t('world.searchClose')}
                className="mt-7 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] w-fx hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        ) : null}
      </header>

      {searchOpen ? (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setSearchOpen(false)} aria-hidden />
      ) : null}

      <main id="aa-main" tabIndex={-1} className="flex-1 scroll-mt-14">
        {children}
      </main>

      {/* THE FOOTER (RE-DRESS BUILD 1, redress-standard §9): a
          link block, nothing else — the quietest surface on the
          site. Section NAMES as bare text links in columns (whole
          groups, each destination once — W-29 stands: Credits
          lives in the Collections group and nowhere else, so the
          service row carries no second Credits link), one service
          action (the RAAH exit, as text), and ONE closing line:
          the atlas's honest line + the year. Forbidden here and
          now removed: statistics and the depth table (§6 — a
          number prints once, at the head of what it counts, and
          zero of ten studied footers repeats one), the brand /
          description band, the seal medallion, photos, per-section
          data. Separation from the page is the plate-2 tint alone
          — no rule. This footer is the WORLD's only — the booking
          app does not share it. */}
      <footer className="mt-16 bg-[var(--w-plate-2)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6">
          <nav aria-label={t('world.allSections')} className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {footerColumns.map((column, ci) => (
              <div key={ci} className="space-y-8">
                {column.map((group) => (
                  <section key={group.key} aria-label={group.title}>
                    <h2 className="wt-small text-[var(--w-ink)]">{group.title}</h2>
                    <ul className="mt-1">
                      {group.items.map((item) => (
                        <li key={item.key}>
                          <WLink
                            to={item.to}
                            current={item.isCurrent(route)}
                            className="wt-data flex min-h-[44px] items-center text-[var(--w-body)] w-fx hover:text-[var(--w-ink)]"
                          >
                            {item.label}
                          </WLink>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ))}
          </nav>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <p className="wt-small max-w-xl text-[var(--w-body)]">
              {/* SEPARATION BUILD (2026-11-28): on its own site the
                  closing line is the standalone note — the integrated
                  FA/PS notes call the library a room inside RAAH,
                  which is only true inside RAAH. */}
              {t(WORLD.standalone ? 'world.footerNoteStandalone' : 'world.footerNote')} © {new Date().getFullYear()}
            </p>
            {/* The RAAH exit exists only inside RAAH — the standalone
                site has no booking sibling to exit to. */}
            {WORLD.standalone ? null : (
              <WLink
                to={{ name: 'home' }}
                className="wt-small inline-flex min-h-[44px] items-center gap-1 text-[var(--w-lapis)] hover:underline"
              >
                <span style={{ fontWeight: 600 }}>RAAH</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </WLink>
            )}
          </div>
        </div>
      </footer>

      {/* The AI helper: the panel only — since SECTIONS FIX Part D
          its trigger is the named helper card on the Sections page
          (bits.tsx's openWorldHelper), answering from the finder's
          own memory through the key-holding endpoint. */}
      {helperMounted ? (
        <Suspense fallback={null}>
          <WorldHelper open={helperOpen} onOpenChange={setHelperOpen} />
        </Suspense>
      ) : null}

      {/* World bottom bar (mobile) — THE FLOATING BAR (owner order
          2026-11-28 15:01: «فقط پایین رو میگم» — the bottom bar
          rebuilt like RAAH booking's own, or better where research
          knows better, 15:03). The chrome council of the same day
          (three seats, unanimous; synthesis in the goal's
          hidden_files/council-chrome-synthesis.md) confirmed the
          booking bar's geometry as the researched answer: floating,
          12px insets on both axes, radius 26px, the booking bar's
          own deep shadow, one hairline border. ONE deliberate
          difference: booking floats on glass; the world's chrome
          law is solid surfaces only, so this bar floats on the
          plate. Five destinations, 22px line glyphs, 11px labels;
          the active destination in lapis (glyph + label), no pill,
          no filled slot, no amber. Real links like everything else
          in the world. The page's bottom padding (5.5rem + safe
          area, on the root) clears the floated bar. */}
      <nav
        ref={barRef}
        aria-label={t('world.name')}
        className="fixed inset-x-4 bottom-4 z-50 rounded-[26px] border border-[var(--w-rule)] bg-[var(--w-plate)] shadow-[var(--w-shadow)] lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* §9: the travelling indicator — FLIP-measured in the
            effect above, animated by the .w-bar-indicator CSS. */}
        <span className="w-bar-indicator" aria-hidden="true" />
        <div className="grid grid-cols-5">
          {[
            { mark: NavMark.arch, label: t('world.barHome'), to: { name: 'world' } as RouteState, on: route.name === 'world' },
            { mark: NavMark.relief, label: t('world.barMap'), to: { name: 'worldMap' } as RouteState, on: route.name === 'worldMap' },
            { mark: NavMark.frame, label: t('world.barGallery'), to: { name: 'worldGallery' } as RouteState, on: route.name === 'worldGallery' },
            { mark: NavMark.book, label: t('world.barReading'), to: { name: 'worldReading' } as RouteState, on: route.name === 'worldReading' },
            // SEPARATION BUILD (2026-11-28): the fifth slot is the
            // RAAH exit door — integrated only. HOURLY RUN 22
            // (2026-11-30, nav brief): on its own site the fifth
            // slot is the Sections door instead — owner ruling
            // 2026-11-30 19:25 keeps RAAH in the integrated bar.
            ...(WORLD.standalone
              ? [{ mark: NavMark.list, label: t('world.barSections'), to: { name: 'worldSections' } as RouteState, on: route.name === 'worldSections' }]
              : [{ mark: <img src="/logo-mark.webp" alt="" className="h-[22px] w-[22px] object-contain" />, label: 'RAAH', to: { name: 'home' } as RouteState, on: false }]),
          ].map((item, i) => (
            <WLink
              key={i}
              to={item.to}
              current={item.on}
              className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 px-1 py-2 ${
                item.on ? 'text-[var(--w-lapis)]' : 'text-[var(--w-body)]'
              }`}
            >
              {item.mark}
              <span className="wt-bar max-w-full truncate">{item.label}</span>
            </WLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
