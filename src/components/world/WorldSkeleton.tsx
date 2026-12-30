/** The calm static shell a world page paints while its chunk is in
 *  flight (user-eye S7-2/S3-2): the world's frame — a title block and
 *  a hero frame at the hero's own aspect, so content lands without
 *  layout shift. No spinner, no words in the wrong language.
 *
 *  PERFORMANCE PASS (2026-11-27): the skeleton lives in its own
 *  module with no world-data imports, so App can paint it from the
 *  booking shell while the world chrome itself loads lazily —
 *  before this move it rode inside bits.tsx, whose data imports
 *  chained the whole library into the entry chunk. The markup is
 *  byte-identical to the bits.tsx original. */
export function WorldSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6" aria-hidden>
      <div className="h-9 w-2/3 max-w-md rounded-lg bg-[var(--bg-secondary)]" />
      <div className="mt-4 h-4 w-1/2 max-w-xs rounded bg-[var(--bg-secondary)]" />
      <div className="mt-8 aspect-[16/9] w-full rounded-2xl bg-[var(--bg-secondary)] sm:aspect-[21/9]" />
      <div className="mt-10 grid gap-4 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-44 rounded-lg bg-[var(--bg-secondary)]" />
        ))}
      </div>
    </div>
  );
}
