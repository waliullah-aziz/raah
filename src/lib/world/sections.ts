/** The Sections model — bank 49 §3.3 as reorganized by org file 06 and
 *  parent ruling E8-10: FIVE groups, EIGHTEEN destinations, every one a
 *  visual card (image + accent + icon; the covered-text test is the
 *  gate). Shared by the Sections page, the WorldLayout footer, the
 *  WorldHome map band and the finder browse map — one list, no drift.
 *
 *  String sources (never composed at build): EN names/hooks from org
 *  file 06; FA hooks from the Dari phase-2 files (corrected doors lines,
 *  corrected chrome keys, sections-lines Part A/B); PS hooks from the
 *  Pashto phase-2 secLine keys. SECTIONS FIX (2026-11-27, Part B): the
 *  last four '' hooks are wired — register FA + PS, rulers PS,
 *  start-here PS — composed count-free on the teams' own secLine
 *  skeletons from bank 51/52 glossary-attested vocabulary only (the
 *  teams' register lines carry the 910-name roster count, which the
 *  17-row tranche must not print). Marked NEW CHROME in the build
 *  report; they stand in the owner-ear bundle for his ear. No '' hook
 *  remains among the 18 destinations in any language (probe-asserted).
 *
 *  PARENT RULING 2026-11-26 (home-band gate): the four destinations'
 *  FA/PS NAMES are wired from attested forms — by-province from the
 *  live dictionary (world.searchProvinces), rulers FA from the team's
 *  own hook («حاکمان»), register PS from secLine («نوملړ»), by-era FA
 *  from the team's hook word («دوره»), by-era PS on «عصر» (attested
 *  across the PS corpus), register FA on «فهرست» (attested FA chrome).
 *  Rulers PS «واکمنان» is a parent chrome ruling — no attested form
 *  exists anywhere; it stands in the owner-ear bundle for his ear.
 *  The PS gallery hook's photo count is a {photos} token: Gate G4 —
 *  counts are computed at render, never typed. */
import type { L3 } from './types';
import type { RouteState } from '../router';

export interface SectionGroupDef { id: string; name: L3 }
export const SECTION_GROUPS: SectionGroupDef[] = [
  { id: 'welcome', name: { en: 'Welcome', fa: 'خوش آمدید', ps: 'ښه راغلاست' } },
  { id: 'country', name: { en: 'The Country', fa: 'کشور', ps: 'هېواد' } },
  { id: 'lives', name: { en: 'Lives', fa: 'زندگی‌ها', ps: 'ژوندونه' } },
  { id: 'craft', name: { en: 'Craft, Song & Screen', fa: 'دست‌ساخته، آواز و پرده', ps: 'لاسجوړ، سندره او پرده' } },
  { id: 'collections', name: { en: 'Collections', fa: 'مجموعه‌ها', ps: 'ټولګې' } },
];

export interface SectionCardDef {
  id: string;
  group: string;
  /** Card name: an L3, an i18n key when the name is a page title, or a
   *  door id when the name is the door's own name (doors.ts). */
  name?: L3;
  nameKey?: string;
  doorName?: string;
  hook: L3;
  /** sections/<image>.webp — placed by the covers build (bank 53/54). */
  image: string;
  /** Chip / top-rule / glow only — never text colour (org file 06 §2). */
  accent: string;
  /** SECTIONS FIX Part C: the stock Lucide `icon` field is GONE —
   *  each destination's mark is its bespoke girih emblem
   *  (components/world/SectionEmblem, keyed by this card's id). */
  to: RouteState;
  /** Route-name test for the footer's current-page state. */
  currentName: string;
  currentDoor?: string;
}

export const SECTION_CARDS: SectionCardDef[] = [
  {
    id: 'glance', group: 'welcome', nameKey: 'world.glanceTitle',
    hook: { en: 'One country, thirty seconds — Afghanistan in numbers first.', fa: 'افغانستان در ۳۰ ثانیه — کشور با اعداد.', ps: '۳۰ ثانیې، ټول هېواد — افغانستان په شمېرو کې.' },
    image: 'glance', accent: '#2E7CF6',
    to: { name: 'worldGlance' }, currentName: 'worldGlance',
  },
  {
    id: 'start-here', group: 'welcome', nameKey: 'world.startTitle',
    hook: { en: 'New here? Three steps walk the whole library.', fa: 'نمی‌دانید از کجا آغاز کنید؟ — سه گام تا دل این سرزمین.', ps: 'ښه راغلاست! درې ګامونه — او ټول کتابتون په یوه کتنه کې.' },
    image: 'start-here', accent: '#4FA3E3',
    to: { name: 'worldGlance', focus: 'start-here' }, currentName: 'worldGlance',
  },
  {
    id: 'story', group: 'country', doorName: 'story',
    hook: { en: '6,000 years of recorded history, one land — where the story starts.', fa: 'تاریخِ ۶٬۰۰۰ ساله. یک سرزمین. داستان از اینجا شروع می‌شود.', ps: '۶٬۰۰۰ کاله تاریخ، یوه ځمکه — کیسه له همدې ځایه پیلېږي.' },
    image: 'story-of-the-land', accent: '#7C6BD9',
    to: { name: 'worldDoor', door: 'story' }, currentName: 'worldDoor', currentDoor: 'story',
  },
  {
    id: 'places', group: 'country', doorName: 'places',
    hook: { en: 'A Greek city sleeps in Afghanistan — walk its streets.', fa: 'شهری یونانی در افغانستان؟ بله — و دژ اسکندر هم هست.', ps: 'یوناني ښار په افغانستان کې؟ هو — او د سکندر کلا هم شته.' },
    image: 'places-of-wonder', accent: '#2FA39A',
    to: { name: 'worldDoor', door: 'places' }, currentName: 'worldDoor', currentDoor: 'places',
  },
  {
    id: 'land', group: 'country', doorName: 'land',
    hook: { en: 'Six blue lakes on the roof of the world.', fa: 'شش دریاچهٔ آبی بر بام جهان.', ps: 'شپږ آبي جهیلونه د نړۍ پر بام.' },
    image: 'living-land', accent: '#4C9A6C',
    to: { name: 'worldDoor', door: 'land' }, currentName: 'worldDoor', currentDoor: 'land',
  },
  {
    id: 'by-province', group: 'country',
    name: { en: 'By Province', fa: 'ولایت‌ها', ps: 'ولایتونه' },
    hook: { en: '34 provinces, one map — find your own first.', fa: '۳۴ ولایت، ۳۴ جهان — ولایت خود را پیدا کنید.', ps: '۳۴ ولایتونه، هر یو یوه نړۍ — خپل ولایت ومومئ.' },
    image: 'by-province', accent: '#5B7FA6',
    to: { name: 'worldProvinces' }, currentName: 'worldProvinces',
  },
  /* BIG CHANGE WAVE B2 (2026-11-28): the 'by-era' card is DELETED
     — it was the Timeline wearing a second hat (its link already
     landed on the timeline at era-ancient). The Timeline card in
     Collections is the one era door now. */
  {
    id: 'people', group: 'lives', doorName: 'people',
    hook: { en: 'Kings, poets, grandmothers — the people of this land.', fa: 'پادشاهان، شاعران، مادربزرگ‌ها — مردم این سرزمین.', ps: 'پاچاهان، شاعران، نياګانې — د دې ځمکې خلک.' },
    image: 'people', accent: '#C26D8A',
    to: { name: 'worldDoor', door: 'people' }, currentName: 'worldDoor', currentDoor: 'people',
  },
  {
    id: 'rulers', group: 'lives',
    name: { en: 'The Rulers', fa: 'حاکمان', ps: 'واکمنان' },
    hook: { en: '1747 to today — every ruler, one unbroken line.', fa: 'از احمد شاه بابا تا امروز — حاکمان این سرزمین، به ترتیب تخت.', ps: 'له احمد شاه بابا څخه تر نن — د دې ځمکې ټول واکمنان، په یوه کرښه کې.' },
    image: 'rulers', accent: '#4B5CC4',
    to: { name: 'worldDoor', door: 'people', focus: 'rulers' }, currentName: 'worldDoor', currentDoor: 'people',
  },
  {
    id: 'register', group: 'lives',
    name: { en: 'Biographical Register A–Z', fa: 'فهرست زندگی‌نامه‌ها', ps: 'نوملړ' },
    hook: { en: 'Every name, A–Z — find any Afghan in seconds.', fa: 'از الف تا ی، هر نام — زندگی‌نامه‌های مردم این سرزمین.', ps: 'له الف څخه تر یا، هر نوم — د دې ځمکې د خلکو نوملړ.' },
    image: 'register', accent: '#9A8B6D',
    to: { name: 'worldRegister' }, currentName: 'worldRegister',
  },
  {
    id: 'hands', group: 'craft', doorName: 'hands',
    hook: { en: 'Blue stone, rubab strings, qabuli steam — made by hand.', fa: 'سنگِ آبیِ شش‌هزارساله — و صدایی که هرگز نرفت.', ps: '۶٬۰۰۰ کلن آبي ډبره — او یو غږ چې هېڅکله لاړ نه شو.' },
    image: 'hands-music-table', accent: '#C0764A',
    to: { name: 'worldDoor', door: 'hands' }, currentName: 'worldDoor', currentDoor: 'hands',
  },
  /* BIG CHANGE WAVE B2 (2026-11-28): the 'music' card is DELETED
     from the index — Music nests under «Hands, Music & the Table»
     (the hands door's listen shelf), and the old /music address
     redirects there (router.tsx). */
  {
    id: 'films', group: 'craft', nameKey: 'world.filmsTitle',
    hook: { en: '1928: a camera crosses Afghanistan — watch the oldest frames.', fa: 'نخستین دوربین‌های ۱۹۲۸ — و بازاری که در ۱۹۷۶ فیلم شد.', ps: 'د ۱۹۲۸ لومړۍ کامرې — او یو بازار چې په ۱۹۷۶ کې فلم شو.' },
    image: 'films', accent: '#8A97A5',
    to: { name: 'worldFilms' }, currentName: 'worldFilms',
  },
  {
    id: 'gallery', group: 'collections', nameKey: 'world.galleryTitle',
    hook: { en: 'Every photograph names its maker — no anonymous pictures.', fa: 'هر گوشهٔ کشور در عکس — هر عکس با نام عکاسش.', ps: 'هر انځور په نوم او جواز — کړکۍ پر افغانستان.' },
    image: 'gallery', accent: '#3E9CA8',
    to: { name: 'worldGallery' }, currentName: 'worldGallery',
  },
  {
    id: 'reading', group: 'collections', nameKey: 'world.readingTitle',
    hook: { en: 'Whole books, free forever — Elphinstone to Masson complete.', fa: 'کتاب‌هایی دویست‌ساله دربارهٔ این سرزمین — امروز رایگان برای همه.', ps: '۲۰۰ کلن کتابونه د دې ځمکې په اړه — نن د ټولو لپاره وړیا.' },
    image: 'reading-room', accent: '#9E4F5E',
    to: { name: 'worldReading' }, currentName: 'worldReading',
  },
  {
    id: 'records', group: 'collections', nameKey: 'world.recordsTitle',
    hook: { en: 'Tallest, oldest, first — every record carries its source.', fa: 'بلندترین قله، کهن‌ترین معدن — افتخارهای جهانی افغانستان، با نام و سال.', ps: 'تر ټولو لوړه څوکه، تر ټولو زوړ کان — د افغانستان نړیوال ویاړونه، په نوم او کال.' },
    image: 'records', accent: '#C9A227',
    to: { name: 'worldRecords' }, currentName: 'worldRecords',
  },
  {
    id: 'timeline', group: 'collections', nameKey: 'world.timelineTitle',
    hook: { en: 'Cave hunters to presidents — one line through everything.', fa: 'از کهن‌ترین معدن جهان تا امروز — نقطه‌های عطف این سرزمین.', ps: 'زرګونه کاله، یوه کرښه — له پخواني کان څخه تر نن.' },
    image: 'timeline', accent: '#6E7F96',
    to: { name: 'worldTimeline' }, currentName: 'worldTimeline',
  },
  /* BIG CHANGE WAVE B2 (2026-11-28): the 'credits' card is DELETED
     from the index — Credits lives in the footer now (the
     Collections group of the footer link block, where it already
     stood), under the closing line «Built from the sources listed
     in Credits». The Credits page itself is untouched. */
  {
    // The Living Map — the 19th section (owner order 2026-11-27,
    // 03:20; the map study + prototype brief govern). Appended last
    // so the eighteen standing sections keep their atlas numbers;
    // in the Sections overview it closes the Country group. Its
    // name and hook are NEW CHROME, flagged for the owner ear
    // bundle like every new string of this build.
    id: 'living-map', group: 'country', nameKey: 'world.mapTitle',
    hook: { en: '34 provinces — tap one, meet it.', fa: '۳۴ ولایت — ولایت خود را پیدا کنید و بشناسید.', ps: '۳۴ ولایتونه — خپل ولایت ومومئ او وپېژنئ.' },
    image: 'living-map', accent: '#3D85C6',
    to: { name: 'worldMap' }, currentName: 'worldMap',
  },
];
