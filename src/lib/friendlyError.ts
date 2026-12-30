// Passenger-facing error mapping — elite audit finding F1 (2026-11-06),
// the owner's security-carousel Sign 05 rule: quiet errors.
//
// A passenger must only ever see friendly, localized text. Raw backend
// errors (PostgREST sentences like "JSON object requested, multiple
// (or no) rows returned", network failures, TypeErrors) leak schema
// vocabulary, arrive untranslated inside a trilingual UI, and read as
// breakage. They belong in the console — never on screen.
//
// This sits beside AuthPage's mapAuthError, which does the same job
// for auth errors specifically.

/**
 * Marks an error whose message was written FOR passengers by our own
 * code (plain-language, already localized at the throw site).
 * friendlyError passes these through untouched; every other thrown
 * value is treated as a system error and replaced.
 *
 * The api layer today throws only raw backend errors — that is
 * precisely how raw text used to reach passengers. When a future api
 * function needs to fail with a passenger-written sentence, throw
 * `new UserFacingError(message)` and it will survive this mapper.
 */
export class UserFacingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UserFacingError';
  }
}

type Translate = (key: string) => string;

/**
 * Map any thrown value to the ONE sentence a passenger may see.
 * Deliberate UserFacingErrors pass through unchanged; everything else
 * is logged with context (the raw error stays available to developers
 * in the console) and replaced with the shared friendly sentence.
 */
export function friendlyError(e: unknown, t: Translate, context = 'load'): string {
  if (e instanceof UserFacingError) return e.message;
  console.error(`[raah] ${context} failed:`, e);
  return t('common.loadFailed');
}
