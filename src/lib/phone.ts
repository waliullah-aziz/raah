// TEN-5: Afghan mobile numbers, forgiven and normalised.
//
// A passenger types his number the way it lives in his head —
// 0700 123 456, +93 700 123 456, 0093700123456, with spaces or
// dashes, sometimes with the Persian/Arabic digits his keyboard
// produces. The company, though, needs ONE reachable number: the
// phone is the ticket's lifeline in a pay-cash-at-office world.
//
// normalizeAfghanPhone accepts every common written shape and
// returns the single canonical stored form — "+93" followed by the
// 9-digit national number (which always starts with 7: AWCC 70/71,
// Roshan 72/79, Etisalat 73/78, Salaam 74, Afghan Telecom 75,
// MTN/ATOMA 76/77) — or null when the input cannot be an Afghan
// mobile at all (too short, too long, a landline, a foreign number).

// Dari/Pashto keyboards emit Eastern Arabic digits (۰۱۲۳…) and
// Arabic-Indic digits (٠١٢٣…); fold both back to Latin before
// judging the number, so a correctly-typed number is never refused
// for its script.
function foldDigits(raw: string): string {
  return raw.replace(/[٠-٩۰-۹]/g, (ch) => {
    const code = ch.charCodeAt(0);
    const zero = code >= 0x6f0 ? 0x6f0 : 0x660;
    return String(code - zero);
  });
}

export function normalizeAfghanPhone(raw: string): string | null {
  let d = foldDigits(raw).replace(/\D/g, '');
  // Peel the prefixes in the order a passenger might stack them:
  // international call prefix, country code, domestic trunk zero.
  // Each step is a no-op when that layer is absent, and a number
  // written "+93 0700…" (code AND trunk) sheds both.
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('93')) d = d.slice(2);
  if (d.startsWith('0')) d = d.slice(1);
  // What remains must be exactly the 9-digit mobile NSN.
  return /^7\d{8}$/.test(d) ? `+93${d}` : null;
}

// TEN-9: the same discipline, aimed at a tel: href and at eyes.
//
// telHref — RFC 3966: the global form ("+", country code, digits)
// is the only unambiguous one; local numbers would need a
// phone-context parameter no web page can honestly supply, and
// visual separators belong to display text, never to the URI.
// So when the stored value is an Afghan mobile in any written
// shape, the href is the canonical +93 form. When it is not (a
// landline, a foreign number, anything the normaliser refuses),
// the digits still go in exactly as stored — an imperfect number
// deserves its one tap too, dialled in the passenger's own phone
// context. Stored data is never touched; this is display-layer.
export function telHref(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const canonical = normalizeAfghanPhone(raw);
  if (canonical) return `tel:${canonical}`;
  const folded = foldDigits(raw).trim();
  const digits = folded.replace(/\D/g, '');
  if (!digits) return null;
  return `tel:${folded.startsWith('+') ? '+' : ''}${digits}`;
}

// formatPhoneDisplay — what the passenger reads. A canonical
// Afghan mobile groups as "+93 700 123 456": country code, then
// 3-3-3, the shape Afghan eyes parse fastest. Anything else is
// shown exactly as stored — we never re-group a number we do
// not understand.
export function formatPhoneDisplay(raw: string): string {
  const canonical = normalizeAfghanPhone(raw);
  if (!canonical) return raw;
  const nsn = canonical.slice(3); // the 9-digit national number
  return `+93 ${nsn.slice(0, 3)} ${nsn.slice(3, 6)} ${nsn.slice(6)}`;
}
