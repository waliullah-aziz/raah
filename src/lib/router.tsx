import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { FALLBACK_CITIES, cityBySlug, citySlug } from './cities';
import { WORLD } from './world/config';

/* SEPARATION BUILD (2026-11-28): the world's URL prefix comes from
 * config, never a literal — '/about-afghanistan' in the integrated
 * deployment, '' in the standalone one, where the world lives at
 * its own origin's root. WP builds a world URL from its suffix. */
const WP = WORLD.basePath;
const wp = (suffix: string): string => (WP ? `${WP}${suffix}` : suffix || '/');

export type RouteState =
  | { name: 'home' }
  | { name: 'company'; companyId: string }
  | { name: 'companies' }
  | { name: 'search'; fromCityId: string; toCityId: string; date: string; returnDate?: string; companyId?: string; passengers?: number }
  | { name: 'seats'; tripId: string }
  | { name: 'checkout'; tripId: string; seatNumbers: number[] }
  | { name: 'ticket'; bookingId: string }
  | { name: 'tracking'; bookingId: string }
  | { name: 'bookings' }
  | { name: 'signin' }
  | { name: 'signup' }
  | { name: 'companyDashboard' }
  | { name: 'adminDashboard' }
  | { name: 'about' }
  | { name: 'routes' }
  | { name: 'routeDetail'; fromName: string; toName: string }
  | { name: 'cities' }
  | { name: 'city'; cityId: string }
  | { name: 'help' }
  | { name: 'tips' }
  | { name: 'partners' }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'cancellation' }
  | { name: 'security' }
  | { name: 'contact' }
  // «About Afghanistan» — the world (architecture §2.3). Its routes live
  // under one prefix and render WorldLayout chrome instead of the
  // booking chrome (see App.tsx).
  | { name: 'world' }
  | { name: 'worldGlance'; focus?: string }
  | { name: 'worldDoor'; door: string; focus?: string }
  | { name: 'worldShelf'; door: string; shelf: string; focus?: string }
  | { name: 'worldStory'; door: string; slug: string }
  | { name: 'worldTimeline'; focus?: string }
  | { name: 'worldGallery'; focus?: string }
  | { name: 'worldReading'; focus?: string }
  | { name: 'worldRecords'; focus?: string }
  | { name: 'worldCredits' }
  | { name: 'worldMusic'; focus?: string }
  | { name: 'worldFilms'; focus?: string }
  | { name: 'worldSections' }
  | { name: 'worldMap'; province?: string }
  | { name: 'worldProvinces' }
  | { name: 'worldProvince'; province: string }
  | { name: 'worldThemes' }
  | { name: 'worldRegister'; focus?: string }
  | { name: 'worldNotFound' };

interface RouterContextValue {
  route: RouteState;
  navigate: (route: RouteState) => void;
}

// ---------------------------------------------------------------------------
// Real URLs (2026-11-15). Every page has one address now: refresh restores
// the page instead of dropping the passenger on Home, and any page can be
// shared — the address bar is the share button (Airbnb's model: copy the
// URL, that's the link). The sitemap already promised these paths; the
// app finally serves them.
//
// Server half: none needed. Cloudflare Pages auto-detects SPAs — with no
// top-level 404.html in dist, any unrecognized path serves index.html
// with 200 (verified live 2026-11-15). A `/* /index.html 200` rule in
// _redirects is NOT added: current Pages builds reject it as a redirect
// loop and ignore it. Never add a top-level 404.html either — it would
// switch the native fallback off and every deep link would 404.
// ---------------------------------------------------------------------------

/** A city id as it appears in a URL: the name slug when the id is a
 *  built-in fallback id, the raw id otherwise (a live database UUID
 *  passes through — it still resolves, it just isn't pretty). */
function cityParamForId(id: string): string {
  const fb = FALLBACK_CITIES.find((c) => c.id === id);
  return fb ? citySlug(fb.name) : id;
}

/** The reverse: a slug becomes the built-in fallback id, a fallback id
 *  passes through, and anything else (a live UUID) passes through
 *  untouched for SearchPage's name-based remap to resolve. */
function cityIdForParam(param: string | null): string | null {
  if (!param) return null;
  const bySlug = cityBySlug(param);
  if (bySlug) return bySlug.id;
  return param;
}

function splitRoutePair(joined: string): { fromName: string; toName: string } | null {
  // "kabul-herat" / "mazar-i-sharif-herat": try every hyphen split and
  // keep the one where BOTH halves are known city slugs. Deterministic
  // because no city slug is a prefix of another (see cities.ts).
  const parts = joined.split('-');
  for (let i = 1; i < parts.length; i++) {
    const from = cityBySlug(parts.slice(0, i).join('-'));
    const to = cityBySlug(parts.slice(i).join('-'));
    if (from && to) return { fromName: from.name, toName: to.name };
  }
  return null;
}

/** Organization build (org file 05): a focus is a search id carried in
 *  the URL hash — the DOM id is the same string with ':' → '-'. Old
 *  URLs stay byte-for-byte identical: the hash appears only when a
 *  focus is set. */
const withFocus = (url: string, focus?: string): string =>
  focus ? `${url}#${focus}` : url;

export function routeToUrl(route: RouteState): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'companies':
      return '/companies';
    case 'company':
      return `/companies/${encodeURIComponent(route.companyId)}`;
    case 'search': {
      const params = new URLSearchParams();
      params.set('from', cityParamForId(route.fromCityId));
      params.set('to', cityParamForId(route.toCityId));
      params.set('date', route.date);
      if (route.returnDate) params.set('return', route.returnDate);
      if (route.companyId) params.set('company', route.companyId);
      if (route.passengers && route.passengers > 1) params.set('passengers', String(route.passengers));
      return `/search?${params.toString()}`;
    }
    case 'seats':
      return `/trips/${encodeURIComponent(route.tripId)}/seats`;
    case 'checkout': {
      const seats = route.seatNumbers.length > 0 ? `?seats=${route.seatNumbers.join(',')}` : '';
      return `/trips/${encodeURIComponent(route.tripId)}/checkout${seats}`;
    }
    case 'ticket':
      return `/tickets/${encodeURIComponent(route.bookingId)}`;
    case 'tracking':
      return `/tickets/${encodeURIComponent(route.bookingId)}/track`;
    case 'bookings':
      return '/bookings';
    case 'signin':
      return '/sign-in';
    case 'signup':
      return '/sign-up';
    case 'companyDashboard':
      return '/company';
    case 'adminDashboard':
      return '/admin';
    case 'about':
      return '/about';
    case 'routes':
      return '/routes';
    case 'routeDetail':
      return `/routes/${citySlug(route.fromName)}-${citySlug(route.toName)}`;
    case 'cities':
      return '/cities';
    case 'city': {
      const city = FALLBACK_CITIES.find((c) => c.id === route.cityId);
      return `/cities/${city ? citySlug(city.name) : encodeURIComponent(route.cityId)}`;
    }
    case 'help':
      return '/help';
    case 'tips':
      return '/travel-tips';
    case 'partners':
      return '/for-companies';
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
    case 'cancellation':
      return '/cancellation';
    case 'security':
      return '/security';
    case 'contact':
      return '/contact';
    case 'world':
      return wp('');
    case 'worldGlance':
      return withFocus(wp('/glance'), route.focus);
    case 'worldDoor':
      return withFocus(wp(`/${route.door}`), route.focus);
    case 'worldShelf':
      return withFocus(wp(`/${route.door}/shelf/${route.shelf}`), route.focus);
    case 'worldStory':
      return wp(`/${route.door}/${route.slug}`);
    case 'worldTimeline':
      return withFocus(wp('/story/timeline'), route.focus);
    case 'worldGallery':
      return withFocus(wp('/gallery'), route.focus);
    case 'worldReading':
      return withFocus(wp('/reading'), route.focus);
    case 'worldRecords':
      return withFocus(wp('/records'), route.focus);
    case 'worldCredits':
      return wp('/credits');
    case 'worldMusic':
      return withFocus(wp('/music'), route.focus);
    case 'worldFilms':
      return withFocus(wp('/films'), route.focus);
    case 'worldSections':
      return wp('/sections');
    case 'worldMap':
      // The selected province rides the query string (the study's
      // URL-state law: every map state has an address). In-page
      // selection changes sync with history.replaceState, so this
      // case mainly serves shared/deep links.
      return route.province
        ? `${wp('/map')}?province=${encodeURIComponent(route.province)}`
        : wp('/map');
    case 'worldProvinces':
      return wp('/provinces');
    case 'worldProvince':
      return wp(`/provinces/${route.province}`);
    case 'worldThemes':
      return wp('/themes');
    case 'worldRegister':
      return withFocus(wp('/people/register'), route.focus);
    case 'worldNotFound':
      // Never navigated to programmatically — the router produces it
      // in place, at the mistyped URL the visitor actually typed.
      return wp('');
  }
}

/** Parse the world's own segments (the path BELOW the world prefix:
 *  [] is the world home) into a world route. Shared by both
 *  deployments — integrated strips '/about-afghanistan' first;
 *  standalone parses the whole path as the world's (SEPARATION
 *  BUILD, 2026-11-28). Every segment is validated: a wrong world
 *  URL renders the world's own 404 page (worldNotFound) instead of
 *  an empty shell (user-eye S8-2/S4-16), and the natural /timeline
 *  is an alias for the timeline, whose canonical address stays
 *  <prefix>/story/timeline. */
function parseWorldRoute(wseg: string[], q: URLSearchParams, focus?: string): RouteState {
  const second = wseg[0] ?? '';
  const third = wseg[1] ?? '';
  const fourth = wseg[2] ?? '';
  const extra = wseg.length > 3;
  if (!second) return { name: 'world' };
  if (!third && !extra) {
    if (second === 'glance') return { name: 'worldGlance', focus };
    if (second === 'gallery') return { name: 'worldGallery', focus };
    if (second === 'reading') return { name: 'worldReading', focus };
    if (second === 'credits') return { name: 'worldCredits' };
    if (second === 'records') return { name: 'worldRecords', focus };
    /* BIG CHANGE WAVE B2 (2026-11-28): Music nests under «Hands,
       Music & the Table» — the old /music address resolves straight
       to the Hands door's listen shelf, its nested home. The focus
       (a track deep link) rides along. */
    if (second === 'music') return { name: 'worldShelf', door: 'hands', shelf: 'listen', focus };
    if (second === 'films') return { name: 'worldFilms', focus };
    if (second === 'sections') return { name: 'worldSections' };
    if (second === 'map') {
      const p = q.get('province');
      return { name: 'worldMap', province: p || undefined };
    }
    if (second === 'timeline') return { name: 'worldTimeline', focus };
    if (second === 'provinces') return { name: 'worldProvinces' };
    if (second === 'themes') return { name: 'worldThemes' };
  }
  if (second === 'provinces' && third && !fourth && !extra) {
    return { name: 'worldProvince', province: decodeURIComponent(third) };
  }
  // The Register lives under the people door but is not a story —
  // it must be matched before the story branch below can read
  // 'register' as a slug.
  if (second === 'people' && third === 'register' && !fourth && !extra) {
    return { name: 'worldRegister', focus };
  }
  if (second === 'story' && third === 'timeline' && !fourth && !extra) return { name: 'worldTimeline', focus };
  const STORY_DOORS = ['story', 'places', 'people', 'land', 'hands'];
  const SHELVES = ['stories', 'gallery', 'listen', 'reading', 'facts'];
  if (third === 'shelf' && fourth && !extra && (STORY_DOORS.includes(second) || second === 'glance' || second === 'gallery') && SHELVES.includes(fourth)) {
    return { name: 'worldShelf', door: second, shelf: fourth, focus };
  }
  if (third && third !== 'shelf' && !fourth && !extra && STORY_DOORS.includes(second)) {
    return { name: 'worldStory', door: second, slug: third };
  }
  if (!third && STORY_DOORS.includes(second)) return { name: 'worldDoor', door: second, focus };
  return { name: 'worldNotFound' };
}

/** Parse a URL back into a route. Anything unrecognized or incomplete
 *  falls back to Home — a mistyped shared link lands on a real page,
 *  never on a dead end. A search needs a valid from, to and date;
 *  anything less is not a search. */
export function routeFromUrl(pathname: string, search: string, hash = ''): RouteState {
  const path = pathname.replace(/\/+$/, '') || '/';
  const q = new URLSearchParams(search);
  // Organization build (org file 05): the hash is a focus — a search id
  // such as 'photo:jam-tower'. Honoured on first load and on SPA
  // navigation alike; unknown focuses are ignored by the pages.
  const focus = hash ? decodeURIComponent(hash.replace(/^#/, '')) || undefined : undefined;
  const seg = path.split('/').filter(Boolean);
  // SEPARATION BUILD: in the standalone deployment every path is a
  // world path — there are no booking routes to fall back to, and a
  // wrong address is the world's own 404, never a booking page.
  if (WORLD.standalone) return parseWorldRoute(seg, q, focus);
  const first = seg[0] ?? '';
  const second = seg[1] ?? '';
  const third = seg[2] ?? '';

  switch (first) {
    case '':
      return { name: 'home' };
    case 'companies':
      return second ? { name: 'company', companyId: decodeURIComponent(second) } : { name: 'companies' };
    case 'search': {
      const fromId = cityIdForParam(q.get('from'));
      const toId = cityIdForParam(q.get('to'));
      const date = q.get('date');
      if (!fromId || !toId || !date) return { name: 'home' };
      const searchRoute: Extract<RouteState, { name: 'search' }> = { name: 'search', fromCityId: fromId, toCityId: toId, date };
      const ret = q.get('return');
      if (ret) searchRoute.returnDate = ret;
      const companyId = q.get('company');
      if (companyId) searchRoute.companyId = companyId;
      const passengers = Number(q.get('passengers'));
      if (Number.isFinite(passengers) && passengers > 1) searchRoute.passengers = Math.floor(passengers);
      return searchRoute;
    }
    case 'trips':
      if (second && third === 'seats') return { name: 'seats', tripId: decodeURIComponent(second) };
      if (second && third === 'checkout') {
        const seats = (q.get('seats') ?? '')
          .split(',')
          .map((s) => Number(s))
          .filter((n) => Number.isFinite(n) && n > 0);
        return { name: 'checkout', tripId: decodeURIComponent(second), seatNumbers: seats };
      }
      return { name: 'home' };
    case 'tickets':
      if (second && third === 'track') return { name: 'tracking', bookingId: decodeURIComponent(second) };
      if (second) return { name: 'ticket', bookingId: decodeURIComponent(second) };
      return { name: 'bookings' };
    case 'bookings':
      return { name: 'bookings' };
    case 'sign-in':
      return { name: 'signin' };
    case 'sign-up':
      return { name: 'signup' };
    case 'company':
      return { name: 'companyDashboard' };
    case 'admin':
      return { name: 'adminDashboard' };
    case 'about':
      return { name: 'about' };
    case 'routes': {
      if (!second) return { name: 'routes' };
      const pair = splitRoutePair(second);
      return pair ? { name: 'routeDetail', fromName: pair.fromName, toName: pair.toName } : { name: 'routes' };
    }
    case 'cities': {
      if (!second) return { name: 'cities' };
      const city = cityBySlug(second);
      return city ? { name: 'city', cityId: city.id } : { name: 'cities' };
    }
    case 'help':
      return { name: 'help' };
    case 'travel-tips':
      return { name: 'tips' };
    case 'for-companies':
      return { name: 'partners' };
    case 'privacy':
      return { name: 'privacy' };
    case 'terms':
      return { name: 'terms' };
    case 'cancellation':
      return { name: 'cancellation' };
    case 'security':
      return { name: 'security' };
    case 'contact':
      return { name: 'contact' };
    case 'about-afghanistan':
      return parseWorldRoute(seg.slice(1), q, focus);
    default:
      return { name: 'home' };
  }
}

function readCurrentRoute(): RouteState {
  if (typeof window === 'undefined') return { name: 'home' };
  return routeFromUrl(window.location.pathname, window.location.search, window.location.hash);
}

let currentRoute: RouteState = readCurrentRoute();
const listeners: Set<(route: RouteState) => void> = new Set();

function applyRoute(route: RouteState, push: boolean) {
  const apply = () => {
    currentRoute = route;
    if (push && typeof window !== 'undefined') {
      const url = routeToUrl(route);
      const current = window.location.pathname + window.location.search;
      // No duplicate history entries for navigating to the page
      // already showing (e.g. a re-search for the same trip).
      if (url !== current) window.history.pushState(null, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    listeners.forEach((fn) => fn(route));
  };
  // View Transitions: page changes morph (cross-fade + a breath of
  // scale from the browser's compositor) instead of hard-cutting —
  // the single biggest "feels like an expensive app" upgrade, at
  // 0 KB. Guarded three ways: API support, the user's
  // reduced-motion setting (the CSS kill-switch cannot reach this
  // API, so the check lives here), and a plain swap everywhere
  // else. (Harvest wave, 2026-11-03.)
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  if (
    typeof doc.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    doc.startViewTransition(() => flushSync(apply));
  } else {
    apply();
  }
}

export function navigate(route: RouteState) {
  applyRoute(route, true);
}

/** Replace the current history entry instead of pushing (redirects:
 *  an alias address hands over to the canonical one without leaving
 *  the alias in the back stack). */
export function navigateReplace(route: RouteState) {
  if (typeof window !== 'undefined') {
    window.history.replaceState(null, '', routeToUrl(route));
  }
  applyRoute(route, false);
}

// Back / forward buttons: the URL already changed, so restore the page
// it names without pushing a new entry.
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    applyRoute(readCurrentRoute(), false);
  });
}

function subscribe(fn: (route: RouteState) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useRouter(): RouterContextValue {
  const [route, setRoute] = useState<RouteState>(currentRoute);

  useEffect(() => {
    return subscribe((r) => setRoute(r));
  }, []);

  return { route, navigate };
}
