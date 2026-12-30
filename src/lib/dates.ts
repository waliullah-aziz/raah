/**
 * Local calendar date (YYYY-MM-DD) in the device's own timezone.
 *
 * `new Date().toISOString()` is UTC, not local time: in Kabul (+04:30) a
 * user opening the app before 04:30 in the morning would get *yesterday*
 * as "today", and every "search today" button would search a date with no
 * trips. Shifting by the device's timezone offset first keeps "today"
 * honest wherever the phone is.
 */
export function todayLocal(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/**
 * Whole CALENDAR days from today (local) until a YYYY-MM-DD date:
 * 0 = today, 1 = tomorrow, negative = past.
 *
 * Both sides are pure calendar dates, so the subtraction is done on
 * their UTC midnights (Date.UTC of the Y/M/D parts) and divided by a
 * fixed 86,400,000 — every step is exact integer math. Subtracting
 * local timestamps instead would count 24-hour spans: a bus leaving
 * tomorrow morning, 20 hours from now, would floor to "0 days", and a
 * DST change (23/25-hour local days) could shift the count again.
 * "Today" itself comes from todayLocal(), so the +04:30 early-morning
 * trap documented above can never make tomorrow read as today.
 */
export function daysUntilLocal(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  const [ty, tm, td] = todayLocal().split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86400000);
}
