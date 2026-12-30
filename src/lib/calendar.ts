/**
 * TEN-7 — "Add to calendar": a client-side .ics (RFC 5545) for a booked
 * trip, generated on the phone — no server, no library, works offline
 * once the page is loaded.
 *
 * Format decisions (researched 2026-11-06, dossier item 7):
 * - Times are written in UTC (the "Z" form). RFC 5545 offers three
 *   date-time forms; UTC is the one every importer (Google Calendar on
 *   Android, Apple Calendar, Outlook) honours identically. TZID would
 *   require a matching VTIMEZONE block per §3.2.19 or importers diverge,
 *   and floating time re-pins the wall clock to whatever zone opens the
 *   file — a Kabul departure would silently move for a passenger whose
 *   phone is set elsewhere. The instant is derived from the departure
 *   wall time with the same local-Date discipline as arrivalInfo()
 *   (api.ts), so the calendar event matches the times the ticket itself
 *   displays on that phone.
 * - DTEND is explicit (departure + route duration) rather than DURATION —
 *   the pair is what travel .ics files in the wild carry, and every
 *   importer renders it without arithmetic of its own.
 * - UID is the booking ref (stable per booking): re-downloading the file
 *   updates the same calendar event instead of planting a twin.
 * - ONE reminder: VALARM -PT2H. A RAAH passenger must reach the terminal
 *   and, on a cash-at-office booking, pay before boarding — two hours is
 *   the travel-industry lead that leaves room for both; a stack of
 *   alarms is the pattern passengers learn to dismiss.
 */

export interface TripCalendarInput {
  bookingRef: string;
  title: string;
  description: string;
  /** Departure city (a terminal string when one exists) — optional. */
  location?: string;
  /** YYYY-MM-DD, wall clock at the departure city. */
  departureDate: string;
  /** HH:MM[:SS], wall clock at the departure city. */
  departureTime: string;
  durationMinutes: number;
}

const encoder = new TextEncoder();
const octetLength = (s: string): number => encoder.encode(s).length;

/** RFC 5545 §3.3.11 escaping for TEXT values: backslash first, then
 * semicolon/comma, and every newline becomes the two characters \n. */
export function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/** RFC 5545 §3.1 folding: no physical line over 75 octets; a fold is
 * CRLF + one space, so continuation lines carry at most 74 octets of
 * content. Folds on character boundaries — a multi-byte Dari/Pashto
 * character is never split across a fold. */
export function foldIcsLine(line: string): string {
  if (octetLength(line) <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let limit = 75;
  for (const ch of line) {
    const w = octetLength(ch);
    if (octetLength(current) + w > limit) {
      parts.push(current);
      current = ch;
      limit = 74;
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts.join('\r\n ');
}

/** YYYYMMDDTHHMMSSZ from a Date (toISOString is always UTC). */
function formatUtc(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/** The full .ics text (CRLF line endings), or null when the departure
 * won't parse — callers hide the action in that case. */
export function buildTripIcs(input: TripCalendarInput, now: Date = new Date()): string | null {
  const dep = new Date(`${input.departureDate}T${input.departureTime}`);
  if (isNaN(dep.getTime())) return null;
  const arr = new Date(dep.getTime() + input.durationMinutes * 60000);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RAAH//Ticket Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${input.bookingRef}@raah.pages.dev`,
    `DTSTAMP:${formatUtc(now)}`,
    `DTSTART:${formatUtc(dep)}`,
    `DTEND:${formatUtc(arr)}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `DESCRIPTION:${escapeIcsText(input.description)}`,
    ...(input.location ? [`LOCATION:${escapeIcsText(input.location)}`] : []),
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(input.title)}`,
    'TRIGGER:-PT2H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

export function calendarFilename(bookingRef: string): string {
  const safe = bookingRef.replace(/[^A-Za-z0-9-_]+/g, '-');
  return `raah-ticket-${safe}.ics`;
}

/** Build the file and hand it to the phone as a download. Purely local:
 * Blob + object URL, no network — the ticket's offline saved copy can
 * offer the same action at a terminal with no signal. */
export function downloadTripCalendar(input: TripCalendarInput): boolean {
  const ics = buildTripIcs(input);
  if (!ics) return false;
  try {
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = calendarFilename(input.bookingRef);
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch {
    return false;
  }
}
