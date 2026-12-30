// «About Afghanistan» — full text for a finder entry, in the
// visitor's language: what the AI helper is grounded on. The search
// index carries titles and one-line subs; the helper needs the
// pages themselves, drawn from the SAME content modules the index
// derives from (never a second hand-kept copy, so the helper can
// never quote a page the site does not have).
//
// Story bodies load per door on demand — the same loaders the
// Story page uses — so opening the helper never pulls all 27
// stories into the first paint.
import type { Language } from '@/lib/i18n';
import type { L3 } from './types';
import type { SearchEntry } from './searchIndex';
import { fetchStoryBody } from './storyData';
import { TIMELINE } from './index';
import { GALLERY } from './gallery';
import { RECORDS } from './records';
import { BOOKS } from './reading';
import { ATTAN_CLIP, MUSIC_ANTHEMS, QASIM_TRACKS } from './media';
import { FILMS } from './films';
import { siteFactsText } from './siteFacts';

const pick = (s: L3, lang: Language): string => s[lang] ?? s.en;

async function storyText(entry: SearchEntry, lang: Language): Promise<string | null> {
  const route = entry.route;
  if (route.name !== 'worldStory') return null;
  // One small JSON per story (first-story-weight Step 1) — the same
  // file the story page reads, so the helper can never quote a page
  // the site does not have.
  const body = await fetchStoryBody(route.slug);
  if (!body) return null;
  const parts: string[] = [];
  for (const section of body.sections) {
    parts.push(pick(section.heading, lang));
    for (const para of section.body) parts.push(pick(para, lang));
    if (section.image) parts.push(pick(section.image.caption, lang));
  }
  for (const fact of body.facts) parts.push(pick(fact.text, lang));
  return parts.join('\n\n');
}

/**
 * The fullest honest text for one finder entry, in the visitor's
 * language. Falls back to the entry's sub line when a type carries
 * nothing longer — the helper then grounds on exactly what the
 * page itself says, no more.
 */
export async function getFullText(entry: SearchEntry, lang: Language): Promise<string> {
  const fallback = pick(entry.sub, lang);
  const sep = entry.id.indexOf(':');
  const kind = sep >= 0 ? entry.id.slice(0, sep) : entry.type;
  const key = sep >= 0 ? entry.id.slice(sep + 1) : '';
  try {
    switch (kind) {
      case 'site': {
        // The library's fact page about itself (helper fix v2):
        // computed from the data at module load, in the visitor's
        // language — the helper grounds on it verbatim.
        return siteFactsText(lang);
      }
      case 'story': {
        const text = await storyText(entry, lang);
        return text ?? fallback;
      }
      case 'record': {
        const row = RECORDS[Number(key)];
        return row ? `${pick(row.who, lang)} — ${pick(row.honour, lang)} (${row.giver}, ${row.year})` : fallback;
      }
      case 'timeline': {
        const item = TIMELINE[Number(key)];
        return item ? `${pick(item.when, lang)} — ${pick(item.title, lang)}. ${pick(item.line, lang)}` : fallback;
      }
      case 'book': {
        const book = BOOKS.find((b) => b.slug === key);
        return book ? `${book.title} — ${book.author} (${book.year}). ${pick(book.why, lang)}` : fallback;
      }
      case 'photo': {
        const item = GALLERY.find((g) => g.slug === key);
        return item ? `${pick(item.title, lang)}. ${pick(item.note, lang)}` : fallback;
      }
      case 'music': {
        const track = [...MUSIC_ANTHEMS, ...QASIM_TRACKS, ATTAN_CLIP].find((tr) => tr.slug === key);
        return track ? `${pick(track.title, lang)} — ${pick(track.performer, lang)}. ${pick(track.twin, lang)}` : fallback;
      }
      case 'film': {
        const film = FILMS.find((f) => f.slug === key);
        return film
          ? `${pick(film.title, lang)} — ${film.maker} (${film.year}). ${pick(film.twin, lang)} ${pick(film.caption, lang)}`
          : fallback;
      }
      default:
        return fallback;
    }
  } catch {
    return fallback;
  }
}
