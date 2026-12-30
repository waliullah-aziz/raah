import { useEffect, useRef, useState } from 'react';
import { useDialogTrap } from './useDialogTrap';
import {
  BookOpen, Clapperboard, History, Images, Info, MapPin, Music, ScrollText, SendHorizontal, ShieldAlert, Sparkles, Trophy, X,
  type LucideIcon } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useRouter, routeToUrl } from '@/lib/router';
import { WORLD } from '@/lib/world/config';
import {
  ensureBodyIndex, normalizeSearchText, searchWorld, SEARCH_INDEX, SEARCH_LIMIT_PER_TYPE, SEARCH_TYPE_ORDER,
  type SearchEntry, type SearchEntryType, type SearchGroup,
} from '@/lib/world/searchIndex';
import { captureGap } from '@/lib/world/gapLog';
import { getFullText } from '@/lib/world/fullText';
import { siteIntent, withSiteFacts } from '@/lib/world/siteFacts';
import { L, WLink } from './bits';

/** The finder's group icons — the same ones the Sections cards and
 *  the search results use, so a fallback list reads as the same
 *  kind of door as a search result. */
const TYPE_ICONS: Record<SearchEntryType, LucideIcon> = {
  story: ScrollText,
  photo: Images,
  record: Trophy,
  timeline: History,
  book: BookOpen,
  music: Music,
  film: Clapperboard,
  site: Info,
  province: MapPin,
  city: MapPin,
  register: ScrollText,
  section: Info,
};

const MAX_CONTEXTS = 4;
const MAX_CONTEXT_TEXT = 6000;
/** The whole search index by id — the same corpus the helper digest
 *  was built from (hourly deep research, run 8, 2026-11-30). Cited
 *  ids resolve here, not only among the pages sent as contexts. */
const INDEX_BY_ID = new Map(SEARCH_INDEX.map((entry) => [entry.id, entry]));
const REQUEST_TIMEOUT_MS = 25000;
/** Pause before the client's one quiet retry of a failed ask. */
const RETRY_PAUSE_MS = 800;

/** Words that carry no finder signal, in the world's three
 *  languages — dropped before the word-by-word pass. */
const STOPWORDS = new Set([
  'what', 'is', 'the', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'for', 'who', 'when', 'where', 'why', 'how',
  'do', 'does', 'did', 'are', 'was', 'were', 'it', 'its', 'tell', 'me', 'about', 'please', 'can', 'you', 'and', 'or',
  'چیست', 'است', 'در', 'را', 'از', 'به', 'که', 'چه', 'کی', 'کجا', 'څه', 'دی', 'په', 'کې', 'او', 'له', 'څخه',
]);

/**
 * The finder matches a typed phrase as one string — right for the
 * search box, wrong for a spoken question ("What is the rubab?"
 * is a substring of nothing). So the helper asks the finder twice:
 * the whole question first, then word by word — longest words
 * first, stopwords dropped, hits merged in the finder's own type
 * order, stories leading. A question with no library words in it
 * honestly returns no pages, and the endpoint answers generally.
 */
function finderGroupsForQuestion(q: string): SearchGroup[] {
  const direct = searchWorld(q);
  if (direct.length) return direct;
  const tokens = normalizeSearchText(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((tok) => tok.length >= 3 && !STOPWORDS.has(tok))
    .sort((a, b) => b.length - a.length);
  const byType = new Map<SearchEntryType, SearchEntry[]>();
  const seen = new Set<string>();
  for (const tok of tokens.slice(0, 6)) {
    for (const group of searchWorld(tok)) {
      for (const entry of group.entries) {
        if (seen.has(entry.id)) continue;
        seen.add(entry.id);
        const arr = byType.get(group.type) ?? [];
        arr.push(entry);
        byType.set(group.type, arr);
      }
    }
    if (seen.size >= 8) break;
  }
  return SEARCH_TYPE_ORDER.filter((type) => byType.has(type)).map((type) => ({
    type,
    entries: byType.get(type)!.slice(0, SEARCH_LIMIT_PER_TYPE),
  }));
}

/** Letters that exist in Pashto but not in Dari: ټ ډ ړ ږ ښ ڼ ې ۍ څ ځ.
 *  One of them in a question settles its language on its own. */
const PASHTO_ONLY_LETTERS = /[ټډړږښڼېۍڅځ]/;

/**
 * The question's own language (helper fix 4, 2026-11-28): the
 * helper used to answer in the interface language, so a Dari
 * question under an English interface was answered in English.
 * The endpoint now answers in the language the visitor actually
 * asked in, detected here from the question's own letters:
 * Latin script → English; Arabic script → Pashto when the text
 * carries a Pashto-only letter or the interface is Pashto,
 * otherwise Dari. The interface language still governs the
 * panel's chrome and source titles — only the answer follows
 * the question.
 */
function detectQuestionLang(q: string, uiLang: string): 'en' | 'fa' | 'ps' {
  if (PASHTO_ONLY_LETTERS.test(q)) return 'ps';
  if (/[؀-ۿ]/.test(q)) return uiLang === 'ps' ? 'ps' : 'fa'; // U+0600–U+06FF: the Arabic script block
  return 'en';
}

const MAX_HISTORY_TURNS = 4;
const MAX_HISTORY_ANSWER = 600;

/**
 * The endpoint's memory (helper fix 4): the last few completed
 * turns — a question and the endpoint's own answer to it — ride
 * with the next question so follow-ups («به فارسی بگو», "his
 * son?") resolve against them. Only real endpoint answers pair
 * up: the finder's fallback blocks and the dead-end line carry
 * no `kind`, are not answers, and never enter memory.
 */
function historyFromMessages(list: ChatMessage[]): { q: string; a: string }[] {
  const turns: { q: string; a: string }[] = [];
  for (let i = 0; i + 1 < list.length; i += 1) {
    const userMsg = list[i];
    const assistantMsg = list[i + 1];
    if (userMsg.role !== 'user' || assistantMsg.role !== 'assistant') continue;
    if (assistantMsg.kind === undefined) continue;
    turns.push({ q: userMsg.text, a: assistantMsg.text.slice(0, MAX_HISTORY_ANSWER) });
    i += 1;
  }
  return turns.slice(-MAX_HISTORY_TURNS);
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  /** Assistant answers only: true when the endpoint grounded the
   *  answer in the library pages named in `sources`. False renders
   *  the not-verified badge — part of the UI, never dependent on
   *  the model's own wording — under BADGE LAW v2 (the owner's
   *  order, 2026-11-26): ONLY when `kind` is 'info', the answer
   *  unverified, and so asserting outside information. Greetings,
   *  don't-know answers, site-facts answers and grounded answers
   *  never wear it. A missing kind is treated as 'info'. */
  verified?: boolean;
  /** Assistant answers only: 'chat' for greetings, thanks and
   *  small talk that carry no information; 'unknown' for the
   *  don't-know state — the endpoint's one plain sentence, which
   *  stands entirely alone (no badge, no sources, no noted line;
   *  the gap is collected silently). Anything else is 'info'. */
  kind?: 'info' | 'chat' | 'unknown';
  sources?: SearchEntry[];
  /** Endpoint unreachable: the finder's own results for the
   *  question, shown as links under the honest fallback line. */
  fallbackGroups?: SearchGroup[];
  /** Endpoint unreachable AND the finder holds nothing: the error
   *  line plus a door to the whole map. */
  deadEnd?: boolean;
}

/**
 * The AI helper (owner, 2026-11-25): the third piece of the
 * findability trilogy — navigation, the finder, and now a helper
 * that answers from the finder's own memory. On send, the finder
 * picks the best-matching pages locally, their FULL text (drawn
 * from the same content modules) goes to the endpoint, and the
 * endpoint alone — holding the Gemini key as a secret — talks to
 * the model. The client renders the endpoint's `verified` flag as
 * UI truth: sources as real links when verified, the not-verified
 * badge when not. When the endpoint cannot answer at all, the
 * visitor still gets the finder's results — never a dead screen.
 *
 * Conversation state is session-only (React state; nothing is
 * stored, nothing follows the visitor between visits).
 *
 * The trigger lives in the layout's bar (owner's design verdict,
 * 2026-11-25 evening): the floating bright-blue pill that sat in
 * the corner of every page shouted over the world's quiet chrome,
 * so it is gone — the bar's Ask button owns `open` now (the same
 * lift the finder fix gave the search overlay), and this
 * component keeps only the panel.
 */
export function WorldHelper({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lang, t } = useLang();
  const { route } = useRouter();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  // Focus trap + return (WCAG 2.4.3 / APG Dialog, run 44): Tab stays
  // inside the sheet; on close, focus returns to the Ask button that
  // opened it — the button carries data-world-helper-trigger on all
  // three pages that open the sheet (a Safari mouse click never
  // focuses it, so focus history alone cannot name it).
  useDialogTrap(open, sheetRef, (remembered) =>
    document.querySelector<HTMLElement>('[data-world-helper-trigger]') ?? remembered,
  );

  // A page turn closes the panel — the helper belongs to the page
  // the visitor was reading, like the audio engine's silence.
  // The mount guard matters: the panel mounts lazily on FIRST open,
  // and an unguarded effect fires on that mount and closes the panel
  // the visitor just opened — the first tap did nothing until the
  // second (hourly deep research, run 8, 2026-11-30, reproduced in
  // the rig: 1st dispatch no dialog, 2nd dispatch dialog).
  const mountedRef = useRef(false);
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    onOpenChange(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  // Keep the page still behind the sheet, and land focus in the
  // field the visitor just asked for.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    // Escape closes from ANY focusable inside the sheet (run 44):
    // the input's own onKeyDown only closed it while the input was
    // focused — a keyboard user tabbed to the close button or an
    // example question had no way out. Same window pattern as the
    // search overlay's Escape.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open ]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  const groupLabel = (type: SearchEntryType): string => {
    switch (type) {
      case 'story':
        return t('world.shelfStories');
      case 'photo':
        return t('world.galleryTitle');
      case 'record':
        return t('world.searchRecords');
      case 'timeline':
        return t('world.searchTimeline');
      case 'book':
        return t('world.readingTitle');
      case 'music':
        return t('world.musicTitle');
      case 'film':
        return t('world.filmsTitle');
      case 'site':
        return t('world.creditsTitle');
      case 'province':
        return t('world.searchProvinces');
      case 'city':
        return t('nav.cities');
      case 'register':
        return t('world.searchRegister');
      case 'section':
        return t('world.allSections');
    }
  };

  const send = async (explicit?: string) => {
    const q = (explicit ?? input).trim();
    if (!q || busy) return;
    // Helper fix 4: the question's own language and the
    // conversation so far are read BEFORE this question is
    // appended — they describe the exchange up to now.
    const qLang = detectQuestionLang(q, lang);
    const history = historyFromMessages(messages);
    const prevQuestion = [...messages].reverse().find((m) => m.role === 'user')?.text;
    setInput('');
    setMessages((m) => [...m, { role: 'user', text: q }]);
    setBusy(true);

    // Let the body layer land before judging what the library
    // holds: a page that only mentions the answer in its body is
    // still held, and the missing shelf must never record a gap
    // the library could have filled (idempotent — the finder
    // warms the same build).
    await ensureBodyIndex();

    // The finder chooses the pages; stories lead (the group order
    // already puts them first), the rest follow.
    let groups = finderGroupsForQuestion(q);
    if (!groups.length && prevQuestion && prevQuestion !== q) {
      // A follow-up («به فارسی بگو», "his son?") carries no finder
      // words of its own: hold the pages of the question it
      // follows, so the endpoint can re-ground its answer in
      // them instead of answering from nothing.
      groups = finderGroupsForQuestion(prevQuestion);
    }
    // Helper fix 4: the pages that grounded the PREVIOUS answer
    // lead the held pages for a follow-up. A translate or
    // pronoun question carries few finder words of its own, and
    // the word pass can fill every slot with weak matches —
    // leaving out the one page the conversation is actually
    // about, and its re-answer unverifiable. The previous
    // sources are real held pages, cited once already; the
    // current question's own matches fill the remaining slots.
    const prevSources: SearchEntry[] = history.length
      ? ([...messages].reverse().find((m) => m.role === 'assistant' && m.verified && m.sources && m.sources.length > 0)?.sources ?? [])
      : [];
    const heldEntries = [...prevSources, ...groups.flatMap((g) => g.entries)];
    // Helper fix v2: a question about the site itself — its maker,
    // its size, its contents — also holds the library's fact page
    // about itself, folded in by the shared siteIntent rule (it
    // leads on a strong match, fills a free slot on a weak one).
    const topEntries = withSiteFacts(
      [...new Map(heldEntries.map((e) => [e.id, e])).values()].slice(0, MAX_CONTEXTS),
      siteIntent(normalizeSearchText(q)),
      MAX_CONTEXTS,
    );

    try {
      const contexts = await Promise.all(
        topEntries.map(async (entry) => ({
          id: entry.id,
          title: L(entry.title, lang),
          text: (await getFullText(entry, lang)).slice(0, MAX_CONTEXT_TEXT),
          route: routeToUrl(entry.route),
        }))
      );

      // One quiet retry before the resting state (the owner's
      // defect-2 fix, 2026-11-25 night): a transient platform
      // 502 or a network blip on the first attempt is usually
      // cleared by a second try a breath later, and the visitor
      // should not land on the fallback for a hiccup the line
      // itself recovers from. Only a second failure rests.
      const askEndpoint = async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        try {
          const res = await fetch(WORLD.helperEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ q, lang, qLang, history, contexts }),
            signal: controller.signal,
          });
          if (!res.ok) throw new Error(`helper ${res.status}`);
          const data = (await res.json()) as { answer?: unknown; verified?: unknown; sourceIds?: unknown; kind?: unknown };
          if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('helper malformed');
          return data;
        } finally {
          clearTimeout(timer);
        }
      };
      let data: Awaited<ReturnType<typeof askEndpoint>>;
      try {
        data = await askEndpoint();
      } catch {
        await new Promise((resolve) => setTimeout(resolve, RETRY_PAUSE_MS));
        data = await askEndpoint();
      }

      const sourceIds = Array.isArray(data.sourceIds) ? data.sourceIds.filter((id) => typeof id === 'string') : [];
      // Cited ids resolve against the WHOLE index, not only the pages
      // sent as contexts: the endpoint also accepts citations to
      // DIGEST lines (worker test 46), and a digest-cited page is a
      // real library page with a real route. Resolving only against
      // the sent pages dropped those citations, so a genuinely
      // grounded answer wore the not-verified badge and was wrongly
      // logged as a gap. The index is the same corpus the digest was
      // built from, so this is the same trust boundary — an id that
      // resolves here is a page that exists. Dedupe, and cap at the
      // context count so the list stays short.
      const sources = [...new Set(sourceIds)]
        .map((id) => INDEX_BY_ID.get(id))
        .filter((entry): entry is SearchEntry => entry !== undefined)
        .slice(0, MAX_CONTEXTS);
      // The safe side, mirrored client-side: verified needs sources
      // that actually resolve to pages in the library.
      const verified = data.verified === true && sources.length > 0;
      // 'chat' and 'unknown' only on the endpoint's exact words;
      // a missing or invalid kind is 'info' — when in doubt, the
      // badge can show.
      const kind = data.kind === 'chat' ? 'chat' : data.kind === 'unknown' ? 'unknown' : 'info';
      // No "missing shelf" note here any more (hourly run 16):
      // the DIGEST is the library, so an unverified info answer
      // with no finder groups is a MODEL citation miss, not a
      // library gap — the answer may be digest-grounded and just
      // uncited. The gap is collected only for kind 'unknown'
      // (below), silently; the not-verified badge still warns
      // the visitor on every unverified info answer.
      // The don't-know state (helper fix v2): the gap is still
      // collected for the shelf — silently. The one plain sentence
      // is all the visitor sees: no badge, no noted line.
      if (kind === 'unknown') captureGap('world_helper_ungrounded', q, lang);
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          text: data.answer as string,
          verified,
          sources: verified ? sources : [],
          kind,
        },
      ]);
    } catch {
      // The assistant is resting (endpoint down, not ready, busy or
      // unreachable): the visitor still gets the library itself.
      if (groups.length > 0) {
        setMessages((m) => [...m, { role: 'assistant', text: t('world.helperFallback'), fallbackGroups: groups }]);
      } else {
        // Nothing held and nobody to answer: say both halves
        // honestly — the assistant is resting, and this shelf is
        // empty — and note the gap like any other.
        captureGap('world_helper_ungrounded', q, lang);
        setMessages((m) => [...m, { role: 'assistant', text: t('world.helperDeadEnd'), deadEnd: true }]);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {open ? (
        <>
          <div className="fixed inset-0 z-[60] bg-black/50" onClick={() => onOpenChange(false)} aria-hidden />
          <section
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('world.helperTitle')}
            className="fixed inset-x-0 bottom-0 z-[70] flex h-[min(82dvh,42rem)] flex-col rounded-t-2xl border border-[var(--w-rule)] bg-[var(--w-plate)] shadow-[var(--w-shadow)] sm:inset-x-auto sm:bottom-6 sm:end-6 sm:h-[min(70dvh,42rem)] sm:w-[25rem] sm:rounded-2xl"
          >
            <header className="flex items-center gap-2.5 border-b border-[var(--w-rule)] px-4 py-3.5">
              <Sparkles className="h-5 w-5 shrink-0 text-[var(--w-lapis)]" aria-hidden />
              <h2 className="wt-card min-w-0 flex-1 truncate text-[var(--w-ink)]">
                {t('world.helperTitle')}
              </h2>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={t('world.helperClose')}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] w-fx hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.length === 0 ? (
                <div>
                  <p className="wt-small text-[var(--w-body)]">{t('world.helperIntro')}</p>
                  {/* W-31: the empty state shows what can be asked —
                      three example questions the library can answer,
                      one tap each, instead of a paragraph over a void. */}
                  <div className="mt-4 divide-y divide-[var(--w-rule)] border-y border-[var(--w-rule)]">
                    {(['world.helperExample1', 'world.helperExample2', 'world.helperExample3'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        disabled={busy}
                        onClick={() => void send(t(key))}
                        className="wt-small block min-h-[44px] w-full py-3 text-start text-[var(--w-ink)] w-fx hover:text-[var(--w-lapis)] disabled:opacity-50"
                      >
                        {t(key)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {messages.map((msg, i) =>
                msg.role === 'user' ? (
                  <div key={i} className="flex">
                    <p className="wt-small ms-auto max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-ee-md bg-[var(--accent)]/12 px-3.5 py-2.5 text-[var(--w-ink)]">
                      {msg.text}
                    </p>
                  </div>
                ) : (
                  <div key={i} className="flex">
                    <div className="me-auto max-w-[92%] rounded-2xl rounded-es-md border border-[var(--w-rule)] bg-[var(--w-plate-2)] px-3.5 py-2.5">
                      <p className="wt-small whitespace-pre-wrap text-[var(--w-ink)]">{msg.text}</p>

                      {msg.verified && msg.sources && msg.sources.length > 0 ? (
                        <div className="mt-3 border-t border-[var(--w-rule)] pt-2.5">
                          <p className="wt-data text-[var(--w-data)]">
                            {t('world.helperSources')}
                          </p>
                          <ul className="mt-1.5 space-y-1">
                            {msg.sources.map((entry) => (
                              <li key={entry.id}>
                                <WLink
                                  to={entry.route}
                                  onNavigate={() => onOpenChange(false)}
                                  className="wt-small text-[var(--w-lapis)] hover:underline"
                                >
                                  {L(entry.title, lang)}
                                </WLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {msg.kind === 'info' && msg.verified === false ? (
                        <p
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold"
                          style={{
                            borderColor: 'color-mix(in srgb, var(--warning) 55%, transparent)',
                            color: 'var(--amber-text)',
                            backgroundColor: 'color-mix(in srgb, var(--warning) 12%, transparent)',
                          }}
                        >
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
                          {t('world.helperBadge')}
                        </p>
                      ) : null}

                      {msg.fallbackGroups
                        ? msg.fallbackGroups.map((group) => {
                            const Icon = TYPE_ICONS[group.type];
                            return (
                              <section key={group.type} aria-label={groupLabel(group.type)} className="mt-3">
                                <h3 className="wt-data flex items-center gap-2 text-[var(--w-data)]">
                                  <Icon className="h-4 w-4 text-[var(--w-lapis)]" aria-hidden />
                                  {groupLabel(group.type)}
                                </h3>
                                <ul className="mt-1 divide-y divide-[var(--w-rule)]">
                                  {group.entries.map((entry) => (
                                    <li key={entry.id}>
                                      <WLink
                                        to={entry.route}
                                        onNavigate={() => onOpenChange(false)}
                                        className="block rounded-lg px-1.5 py-2 w-fx hover:bg-[var(--text-primary)]/5"
                                      >
                                        <span className="wt-card block text-[var(--w-ink)]">
                                          {L(entry.title, lang)}
                                        </span>
                                        <span className="wt-small mt-0.5 line-clamp-2 block text-[var(--w-body)]">
                                          {L(entry.sub, lang)}
                                        </span>
                                      </WLink>
                                    </li>
                                  ))}
                                </ul>
                              </section>
                            );
                          })
                        : null}

                      {msg.deadEnd ? (
                        <p className="mt-2.5">
                          <WLink
                            to={{ name: 'worldSections' }}
                            onNavigate={() => onOpenChange(false)}
                            className="wt-small text-[var(--w-lapis)] hover:underline"
                          >
                            {t('world.searchBrowseMap')}
                          </WLink>
                        </p>
                      ) : null}
                    </div>
                  </div>
                )
              )}

              {busy ? (
                <div className="flex" aria-live="polite">
                  <p className="wt-small me-auto inline-flex items-center gap-2 rounded-2xl rounded-es-md border border-[var(--w-rule)] bg-[var(--w-plate-2)] px-3.5 py-2.5 text-[var(--w-body)]">
                    {t('world.helperThinking')}
                    <span className="inline-flex gap-1" aria-hidden>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-tertiary)]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-tertiary)] [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-tertiary)] [animation-delay:300ms]" />
                    </span>
                  </p>
                </div>
              ) : null}
            </div>

            <form
              className="flex items-center gap-2 border-t border-[var(--w-rule)] p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3"
              onSubmit={(e) => {
                e.preventDefault();
                void send();
              }}
            >
              <label htmlFor="world-helper-input" className="sr-only">
                {t('world.helperTitle')}
              </label>
              <input
                ref={inputRef}
                id="world-helper-input"
                type="text"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('world.helperPlaceholder')}
                className="wt-small min-w-0 flex-1 rounded-full border border-[var(--w-rule)] bg-[var(--w-plate-2)] px-4 py-2.5 text-[var(--w-ink)] placeholder:text-[var(--w-data)] focus:border-[var(--w-lapis)]"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label={t('world.helperSend')}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-strong)] text-white transition-opacity disabled:opacity-40"
              >
                <SendHorizontal className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
            </form>
          </section>
        </>
      ) : null}
    </>
  );
}
