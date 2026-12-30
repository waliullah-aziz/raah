// Bidi-safe seat lists (session9, Dept G queue item 3).
//
// The bug: a bare digit list like "1, 2" inside an RTL sentence renders in
// visual order ("2, 1") — the commas and spaces are neutral characters, so
// the Unicode bidi algorithm resolves them from the surrounding RTL text
// while the digits stay LTR. A passenger reading seats back to staff (or
// forwarding the ticket text) gets the wrong order.
//
// The rule (W3C "How to use Unicode controls for bidi text"): ISOLATE the
// run, never embed it. On screen the list lives in an element with
// dir="ltr" (<Ltr> in components/Ltr.tsx — the pattern rotembenzur/
// EnglishApp's bidi.tsx and AhmadShadeed32/isnad's isolate() both use);
// in plain text, where no markup exists, the list is wrapped in the
// isolate pair LRI (U+2066) ... PDI (U+2069) — never the legacy RLE/LRE
// embeddings. A seat list is an identity string, like a ticket ref or a
// phone number: it never reorders, never wraps mid-list.
//
// Census rule: grep for `seats.join` — the only survivors are the QR
// payload (a machine string, byte-stable by design) and this file.
// The seat-selection stamp pill is NOT touched: its labels carry strong
// RTL words ('چوکی 2', 'سیټ 2'), so the '·'-joined list already orders
// correctly in RTL — only bare digit lists need isolation.

/** LEFT-TO-RIGHT ISOLATE — opens an isolated LTR run in plain text. */
export const LRI = '\u2066';
/** POP DIRECTIONAL ISOLATE — closes an LRI/RLI run. */
export const PDI = '\u2069';

/** A seat list as it reads: ascending, comma-separated — "1, 2, 5". */
export function seatList(seats: readonly number[]): string {
  return [...seats].sort((a, b) => a - b).join(', ');
}

/**
 * A seat list for plain text (share text, SMS preview, .ics description,
 * and the {seats} interpolation inside t() — t() is a plain split/join
 * replace, so the isolates pass through untouched). The LRI/PDI pair
 * keeps "1, 2" reading left-to-right inside an RTL sentence.
 */
export function seatListPlain(seats: readonly number[]): string {
  return `${LRI}${seatList(seats)}${PDI}`;
}
