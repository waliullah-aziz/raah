/* Photo essay (photos-media brief, run 38; built run 47): the NYT
   unit — one photograph per scroll stop, place+date lead, one
   caption, credit riding with the frame. Scroll-snap is desktop
   (hover) mandatory / touch proximity / killed under reduced
   motion or .calm (CSS, see .w-essay-* rules); the snap class
   lives on <html> only while a story with an essay is mounted,
   so no other page is affected. The no-JS fallback is the
   default: without the class there is no snap and the stops
   render as a plain stacked column. Every essay photograph
   already renders elsewhere on the story page (hero / section
   images), so the essay adds zero new image bytes and zero new
   decodes. No counts anywhere (LAW ZERO); a quote prints only
   where the record holds a real voice. */
import { useEffect } from 'react';
import { useLang } from '@/lib/i18n';
import type { StoryEssay } from '@/lib/world/types';
import { CreditLine, L, WImg } from './bits';

export function PhotoEssay({ essay, heroSrcSet }: { essay: StoryEssay; heroSrcSet?: string }) {
  const { lang } = useLang();

  useEffect(() => {
    document.documentElement.classList.add('w-essay-snap');
    return () => document.documentElement.classList.remove('w-essay-snap');
  }, []);

  return (
    <div className="w-essay" data-essay>
      {essay.stops.map((stop, i) => (
        <figure key={i} className="w-essay-stop" data-essay-stop={i + 1}>
          <WImg
            src={stop.src}
            srcSet={i === 0 ? heroSrcSet : undefined}
            sizes={i === 0 ? '(max-width: 1024px) 100vw, 1152px' : undefined}
            alt={L(stop.caption, lang)}
            className="block w-full overflow-hidden"
            imgClassName="aspect-[4/3] w-full object-cover lg:aspect-[21/10]"
          />
          <figcaption className="w-measure mt-3">
            <p className="wt-data text-[var(--w-ink)]">{L(stop.placeDate, lang)}</p>
            <p className="wt-body mt-1 text-[var(--w-body)]">{L(stop.caption, lang)}</p>
            {stop.quote ? (
              <p className="wt-body mt-2 font-semibold italic text-[var(--w-ink)]">
                &ldquo;{L(stop.quote, lang)}&rdquo;
              </p>
            ) : null}
            <div className="mt-2">
              <CreditLine credit={stop.credit} />
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
