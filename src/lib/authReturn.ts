// Auth-link landings (2026-11-16, Dept G cycle 3 build step 2).
//
// The problem: every Supabase email/OAuth link redirects to the site
// origin (the only URL the dashboard allow-list guarantees), so a
// passenger who clicks "confirm your email" or "sign in with Google"
// lands on Home — signed in, but with no visible next step. The
// password-reset link is worse: the set-new-password form lives on the
// sign-in page, so the reset arrival lands on Home and the form never
// appears unless the passenger finds sign-in by hand.
//
// The fix, in three parts (all client-side — the dashboard redirect-URL
// list still needs Ayaan's sign-in to change, and nothing here touches
// it):
//
//   1. Google sign-in remembers where the passenger was (sessionStorage,
//      the pattern half of GitHub's Supabase apps use — e.g.
//      labscommunity/intelinside, CongPlatform/cong-platform,
//      ExtensionShield — because the OAuth response carries its tokens
//      in the URL hash, the return address itself must stay the bare
//      origin; the route is remembered by us, not by the URL).
//   2. An email-link arrival (access_token in the hash, or ?code= for
//      PKCE) with a session lands the passenger on their own page —
//      the stored return-to when there is one, else My Bookings. The
//      rule is the booking world's rule: after sign-in, a reservation
//      service shows your reservations, not the marketing homepage
//      (DeepSync's first-screen rule: if everyone clicks away to the
//      same page, that page should be the landing).
//   3. A password-recovery arrival never takes the bookings landing —
//      App routes it to the sign-in page, where AuthPage already shows
//      the set-new-password form when the recovery flag is set.
//
// Safety: the landing runs at most once per page load, only when the
// arrival URL actually carried auth tokens AND a session is present, so
// a normal reload with a session never moves the passenger, and a
// password/OTP sign-in (no tokens in the URL, no stored return-to)
// leaves AuthPage's own navigation in charge. A stored return-to is
// consumed only on a token arrival, so a stale value from an abandoned
// Google attempt can never fire later. Stored values are validated
// (same-origin path only) and sign-in/sign-up targets map to
// /bookings, since AuthPage bounces a signed-in user off those pages
// anyway.
import { routeFromUrl, type RouteState } from './router';

export const AUTH_RETURN_KEY = 'raah:returnTo';

/** Remember where the passenger was before leaving for Google. Auth
 *  pages map to /bookings — returning to the sign-in form while signed
 *  in would just bounce again. */
export function rememberReturnTo(pathAndSearch: string): void {
  try {
    const target =
      pathAndSearch.startsWith('/sign-in') || pathAndSearch.startsWith('/sign-up')
        ? '/bookings'
        : pathAndSearch;
    sessionStorage.setItem(AUTH_RETURN_KEY, target);
  } catch {
    // Private mode: no storage, the landing falls back to /bookings.
  }
}

/** Read and consume the stored return-to. Only a same-origin path is
 *  trusted — anything else (or nothing) means "no return-to". */
export function takeReturnTo(): string | null {
  try {
    const raw = sessionStorage.getItem(AUTH_RETURN_KEY);
    sessionStorage.removeItem(AUTH_RETURN_KEY);
    if (!raw || !raw.startsWith('/') || raw.startsWith('//')) return null;
    return raw;
  } catch {
    return null;
  }
}

export type AuthLinkArrival = 'signin' | 'recovery';

/** Did this page load arrive from a Supabase auth link? The implicit
 *  flow puts access_token in the hash (type=recovery for a reset link);
 *  the PKCE flow puts ?code= in the query. Anything else is an
 *  ordinary load. */
export function detectAuthLinkArrival(hash: string, search: string): AuthLinkArrival | null {
  const h = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash);
  if (h.get('access_token')) return h.get('type') === 'recovery' ? 'recovery' : 'signin';
  if (new URLSearchParams(search).get('code')) return 'signin';
  return null;
}

/** The route an auth-link arrival lands on, or null to stay put.
 *  Recovery never lands here (App routes it to the reset form). A
 *  stored return-to wins; otherwise an arrival that landed on Home
 *  goes to My Bookings; an arrival that somehow landed on a real page
 *  stays where it is. */
export function landingRoute(
  arrival: AuthLinkArrival,
  returnTo: string | null,
  currentPath: string,
  currentSearch: string,
): RouteState | null {
  if (arrival === 'recovery') return null;
  if (returnTo) {
    try {
      const url = new URL(returnTo, 'http://raah.local');
      const route = routeFromUrl(url.pathname, url.search);
      if (route.name === 'signin' || route.name === 'signup') return { name: 'bookings' };
      return route;
    } catch {
      return { name: 'bookings' };
    }
  }
  const current = routeFromUrl(currentPath, currentSearch);
  if (current.name !== 'home') return null;
  return { name: 'bookings' };
}
