// «About Afghanistan» — the Reading Room: 14 public-domain books.
// The first 11 are the SAFE list C1–C11 of library-research/13-media-
// books.md; C12–C14 (Malleson, Holdich, Tate) were added by the
// 100 MB harvest, library-research/21-hundred-mb-harvest.md Shelf C.
// Since B3 the books themselves are hosted on this site (the
// `hosted` parts — the works themselves; a volume over the platform's
// 25 MB file cap is split into labelled parts), and the links are
// the exact Internet Archive / Project Gutenberg source copies;
// copies the research flags as CC BY-NC are never used. Two bank
// scans failed the completeness check at build time and were
// replaced by complete editions (Cabool: the 1843 printing's scan
// holds only printed pp. 13–89, so the 1842 edition is hosted;
// Lady Sale: the bank's scan is Vol. I of two, so the one-volume
// 1843 edition is hosted). Below the books,
// the Magazine Shelf (wave 3, library-research/20-wave3-verified-
// bank.md §4 + §3e): story/link-only cards in that file's exact
// corrected wordings — "LIFE, 1968" with no 26 July date, the TIME
// Nachtwey piece never called a cover, the AMRC archive at its
// corrected 76,000 photographs, 1987–1994. The file's unverifiable
// "Kandahār" magazine claim is dropped entirely, as it orders.
import type { BookItem, ShelfItem } from './types';

const IA = 'Internet Archive';
const PG = 'Project Gutenberg';

export const BOOKS: BookItem[] = [
  {
    slug: 'elphinstone-caubul',
    title: 'An Account of the Kingdom of Caubul',
    author: 'Mountstuart Elphinstone',
    year: '1815 · 1839',
    cover: 'books/elphinstone-caubul/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The founding book — the first great English account of Afghanistan’s peoples, customs and government, from the 1808–09 mission to Shah Shuja.',
      fa: 'کتاب بنیان — نخستین گزارش بزرگ انگلیسی از مردم، رسوم و حکومت افغانستان، از مأموریت ۱۸۰۸–۰۹ نزد شاه شجاع.',
      ps: 'بنسټیز کتاب — د افغانستان د خلکو، دودونو او حکومت لومړی لوی انګلیسي راپور، د شاه شجاع په وخت کې د ۱۸۰۸–۰۹ له ماموریت څخه.',
    },
    links: [
      { label: `${IA} — Vol. 1 (1815)`, url: 'https://archive.org/details/bub_gb_FOc-AAAAYAAJ' },
      { label: `${IA} — Vol. 2 (1839)`, url: 'https://archive.org/details/in.ernet.dli.2015.83084' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1 · Part 1', fa: 'جلد ۱ · بخش ۱', ps: 'ټوک ۱ · برخه ۱' }, file: 'books/elphinstone-caubul/vol-1-part-1.pdf', mb: 23.8, pages: 382 },
        { label: { en: 'Vol. 1 · Part 2', fa: 'جلد ۱ · بخش ۲', ps: 'ټوک ۱ · برخه ۲' }, file: 'books/elphinstone-caubul/vol-1-part-2.pdf', mb: 22.6, pages: 381 },
        { label: { en: 'Vol. 2 · Part 1', fa: 'جلد ۲ · بخش ۱', ps: 'ټوک ۲ · برخه ۱' }, file: 'books/elphinstone-caubul/vol-2-part-1.pdf', mb: 16.2, pages: 230 },
        { label: { en: 'Vol. 2 · Part 2', fa: 'جلد ۲ · بخش ۲', ps: 'ټوک ۲ · برخه ۲' }, file: 'books/elphinstone-caubul/vol-2-part-2.pdf', mb: 16.7, pages: 231 },
      ],
    },
  },
  {
    slug: 'masson-journeys',
    title: 'Narrative of Various Journeys in Balochistan, Afghanistan, and the Panjab',
    author: 'Charles Masson',
    year: '1842–44',
    cover: 'books/masson-journeys/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'Masson lived in Kabul for years, dug the Buddhist stupas of Jalalabad and Bagram, and recorded everyday Afghan life like no one else of his century.',
      fa: 'ماسون سال‌ها در کابل زیست، استوپه‌های بودایی جلال‌آباد و بگرام را کاوید و زندگی روزمرهٔ افغان‌ها را چون هیچ‌کس در قرنش ثبت کرد.',
      ps: 'ماسون کلونه په کابل کې واوسېد، د جلال اباد او بګرام بودایي سټوپې یې وکېندلې او د افغانانو ورځنی ژوند یې په خپله پېړۍ کې تر هر چا ښه ثبت کړ.',
    },
    note: {
      en: 'The hosted set is the three-volume Narrative (1844 issue, vols. I–II; 1842 issue, vol. III); the 1844 printing\'s extra fourth volume, on the Kalât insurrection, is not in this set.',
      fa: 'مجموعهٔ میزبانی‌شده روایت سه‌جلدی است (چاپ ۱۸۴۴، جلدهای ۱–۲؛ چاپ ۱۸۴۲، جلد ۳)؛ جلد چهارم اضافی چاپ ۱۸۴۴، دربارهٔ شورش قلات، در این مجموعه نیست.',
      ps: 'کوربه شوې ټولګه درې ټوکه روایت دی (۱۸۴۴ چاپ، ۱–۲ ټوک؛ ۱۸۴۲ چاپ، ۳ ټوک)؛ د ۱۸۴۴ چاپ اضافي څلورم ټوک، د قلات د پاڅون په اړه، په دې ټولګه کې نشته.',
    },
    links: [
      { label: `${IA} — Vol. I`, url: 'https://archive.org/details/in.ernet.dli.2015.210709' },
      { label: `${IA} — Vol. II`, url: 'https://archive.org/details/in.ernet.dli.2015.210710' },
      { label: `${IA} — Vol. III`, url: 'https://archive.org/details/india.history.resource.40334' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1 · Part 1', fa: 'جلد ۱ · بخش ۱', ps: 'ټوک ۱ · برخه ۱' }, file: 'books/masson-journeys/vol-1-part-1.pdf', mb: 19.7, pages: 258 },
        { label: { en: 'Vol. 1 · Part 2', fa: 'جلد ۱ · بخش ۲', ps: 'ټوک ۱ · برخه ۲' }, file: 'books/masson-journeys/vol-1-part-2.pdf', mb: 20.7, pages: 258 },
        { label: { en: 'Vol. 2 · Part 1', fa: 'جلد ۲ · بخش ۱', ps: 'ټوک ۲ · برخه ۱' }, file: 'books/masson-journeys/vol-2-part-1.pdf', mb: 19.2, pages: 245 },
        { label: { en: 'Vol. 2 · Part 2', fa: 'جلد ۲ · بخش ۲', ps: 'ټوک ۲ · برخه ۲' }, file: 'books/masson-journeys/vol-2-part-2.pdf', mb: 20.0, pages: 245 },
        { label: { en: 'Vol. 3', fa: 'جلد ۳', ps: 'ټوک ۳' }, file: 'books/masson-journeys/vol-3.pdf', mb: 20.7, pages: 522 },
      ],
    },
  },
  {
    slug: 'burnes-bokhara',
    title: 'Travels into Bokhara',
    author: 'Alexander Burnes',
    year: '1834',
    cover: 'books/burnes-bokhara/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The journey from India to Kabul, Bukhara and Persia (1831–33) that made “Bokhara Burnes” famous across Europe.',
      fa: 'سفر از هند تا کابل، بخارا و فارس (۱۸۳۱–۳۳) که «برنز بخارایی» را در سراسر اروپا مشهور کرد.',
      ps: 'له هند څخه کابل، بخارا او فارس ته سفر (۱۸۳۱–۳۳) چې «د بخارا برنز» یې په ټوله اروپا کې مشهور کړ.',
    },
    links: [
      { label: `${IA} — Vol. 1 (1834)`, url: 'https://archive.org/details/travelsintobokha01burnuoft' },
      { label: `${IA} — Vol. 2 (1834)`, url: 'https://archive.org/details/10466493bsb' },
      { label: `${IA} — Vol. 3 (1834)`, url: 'https://archive.org/details/travelsintobokh07burngoog' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/burnes-bokhara/vol-1.pdf', mb: 23.8, pages: 398 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/burnes-bokhara/vol-2.pdf', mb: 19.3, pages: 503 },
        { label: { en: 'Vol. 3', fa: 'جلد ۳', ps: 'ټوک ۳' }, file: 'books/burnes-bokhara/vol-3.pdf', mb: 15.9, pages: 369 },
      ],
    },
  },
  {
    slug: 'burnes-cabool',
    title: 'Cabool: A Personal Narrative',
    author: 'Alexander Burnes',
    year: '1842',
    cover: 'books/burnes-cabool/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'Burnes’s own account of living in Kabul as Britain’s envoy in 1836–38, just before the First Anglo-Afghan War.',
      fa: 'روایت خود برنز از زندگی در کابل به‌صورت فرستادهٔ بریتانیا در ۱۸۳۶–۳۸، درست پیش از جنگ اول انگلیس و افغان.',
      ps: 'په ۱۸۳۶–۳۸ کې په کابل کې د بریتانیا د استازي په توګه د برنز خپل راپور، د انګلیس-افغان له لومړۍ جګړې لږ دمخه.',
    },
    links: [
      { label: `${IA} — 1843 printing (partial scan)`, url: 'https://archive.org/details/caboolpersonalna00burn' },
      { label: `${IA} — 1842 edition`, url: 'https://archive.org/details/india.history.resource.41520' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/burnes-cabool/book.pdf', mb: 17.8, pages: 440 },
      ],
    },
  },
  {
    slug: 'forster-journey',
    title: 'A Journey from Bengal to England — through Afghanistan and Persia',
    author: 'George Forster',
    year: '1798',
    cover: 'books/forster-journey/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The first Englishman to travel overland through Afghanistan and write it down — he crossed in disguise in 1783–84.',
      fa: 'نخستین انگلیسی که از راه زمین از افغانستان گذشت و آن را نوشت — در ۱۷۸۳–۸۴ با لباس مبدل عبور کرد.',
      ps: 'لومړی انګرېز چې په وچه له افغانستان څخه تېر شو او ویې لیکه — په ۱۷۸۳–۸۴ کې په بدل شکل تېر شو.',
    },
    links: [
      { label: `${IA} — Vol. I`, url: 'https://archive.org/details/india.history.resource.71621' },
      { label: `${IA} — Vol. II`, url: 'https://archive.org/details/india.history.resource.71620' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/forster-journey/vol-1.pdf', mb: 20.7, pages: 337 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/forster-journey/vol-2.pdf', mb: 14.9, pages: 305 },
      ],
    },
  },
  {
    slug: 'ferrier-history',
    title: 'History of the Afghans',
    author: 'J. P. Ferrier, trans. William Jesse',
    year: '1858',
    cover: 'books/ferrier-history/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'A French officer’s history of Afghanistan from the earliest times to 1850, written from travel inside the country.',
      fa: 'تاریخ افغانستان از کهن‌ترین روزگار تا ۱۸۵۰، نوشتهٔ افسری فرانسوی از سفر در داخل کشور.',
      ps: 'د افغانستان تاریخ له تر ټولو پخوانیو وختونو تر ۱۸۵۰ پورې، د یوه فرانسوي افسر لیکل شوی چې په هېواد کې دننه یې سفر کړی و.',
    },
    links: [
      { label: IA, url: 'https://archive.org/details/10433437bsb' },
      { label: `${IA} — alt. scan`, url: 'https://archive.org/details/in.ernet.dli.2015.280241' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/ferrier-history/part-1.pdf', mb: 13.0, pages: 262 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/ferrier-history/part-2.pdf', mb: 13.8, pages: 263 },
      ],
    },
  },
  {
    slug: 'lady-sale-journal',
    title: 'A Journal of the Disasters in Affghanistan, 1841–2',
    author: 'Lady Florentia Sale',
    year: '1843',
    cover: 'books/lady-sale-journal/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The most famous eyewitness diary of the 1842 retreat from Kabul — written by a general’s wife who lived it.',
      fa: 'مشهورترین یادداشت شاهد عینی از عقب‌نشینی ۱۸۴۲ از کابل — نوشتهٔ همسر جنرالی که خودش آن را زیست.',
      ps: 'له کابل څخه د ۱۸۴۲ د شاتګ تر ټولو مشهور یادښت — د یوه جنرال د مېرمنې لیکلی چې پخپله یې هغه ورځې تېرې کړې وې.',
    },
    links: [
      { label: `${PG} No. 50219`, url: 'https://www.gutenberg.org/ebooks/50219' },
      { label: `${IA} — 1843 edition`, url: 'https://archive.org/details/journalofdisaste00sale' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/lady-sale-journal/book.pdf', mb: 25.0, pages: 496 },
      ],
    },
  },
  {
    slug: 'raverty-poetry',
    title: 'Selections from the Poetry of the Afghans',
    author: 'trans. H. G. Raverty',
    year: '1862',
    cover: 'books/raverty-poetry/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The first English translations of Pashto poetry — including Khushal Khan Khattak and the Sufi poets of the Pashtuns.',
      fa: 'نخستین ترجمه‌های انگلیسی شعر پشتو — از جمله خوشحال خان ختک و شاعران صوفی پشتون‌ها.',
      ps: 'د پښتو شعر لومړنۍ انګلیسي ژباړې — د خوشحال خان خټک او د پښتنو د صوفي شاعرانو په ګډون.',
    },
    links: [
      { label: IA, url: 'https://archive.org/details/selectionsfrompo00raverich' },
      { label: `${IA} — alt. scan`, url: 'https://archive.org/details/india.history.resource.70978' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/raverty-poetry/book.pdf', mb: 17.2, pages: 396 },
      ],
    },
  },
  {
    slug: 'babur-nama',
    title: 'The Babur-nama in English (Memoirs of Babur)',
    author: 'trans. Annette S. Beveridge',
    year: '1921–22',
    cover: 'books/babur-nama/cover.webp',
    coverCredit: { en: 'Cover: title page of the same Luzac edition, from the Toronto copy · Public domain', fa: 'جلد: صفحهٔ عنوانِ همان چاپ لوزاک، از نسخهٔ تورنتو · مالکیت عمومی', ps: 'پوښ: د هماغه لوزاک چاپ سرپاڼه، د تورنټو له نسخې څخه · عامه ملکیت' },
    why: {
      en: 'Babur’s own memoirs — the founder of the Mughal Empire writing about Kabul, the city he loved above every city he conquered.',
      fa: 'خاطرات خود بابر — بنیان‌گذار امپراتوری مغول که از کابل می‌نویسد، شهری که آن را بیش از هر شهری که فتح کرد دوست داشت.',
      ps: 'د بابر خپل یادښتونه — د مغولو د امپراتورۍ بنسټګر چې د کابل په اړه لیکي، هغه ښار چې تر هر نیول شوي ښار یې ډېر خوښاوه.',
    },
    links: [
      { label: `${IA} — Vol. I`, url: 'https://archive.org/details/india.history.resource.88935' },
      { label: `${IA} — Vol. II`, url: 'https://archive.org/details/india.history.resource.88936' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/babur-nama/vol-1.pdf', mb: 21.8, pages: 564 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/babur-nama/vol-2.pdf', mb: 23.7, pages: 486 },
      ],
    },
  },
  {
    slug: 'whinfield-masnavi',
    title: 'Masnavi I Ma’navi — The Spiritual Couplets of Rumi',
    author: 'trans. E. H. Whinfield',
    year: '1898',
    cover: 'books/whinfield-masnavi/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'The classic public-domain English Masnavi of Rumi of Balkh — born in Balkh, in today’s Afghanistan.',
      fa: 'مثنوی کلاسیک انگلیسیِ مالکیت عمومی از رومیِ بلخ — زادهٔ بلخ، در افغانستان امروز.',
      ps: 'د بلخي رومي کلاسیک انګلیسي مثنوي په عامه مالکیت کې — په بلخ کې زېږېدلی، د نن په افغانستان کې.',
    },
    links: [{ label: IA, url: 'https://archive.org/details/masnaviimanavisp00jala_0' }],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/whinfield-masnavi/book.pdf', mb: 13.7, pages: 384 },
      ],
    },
  },
  {
    slug: 'atkinson-shahnameh',
    title: 'The Shah Nameh of the Persian Poet Firdausi',
    author: 'trans. James Atkinson',
    year: '1886',
    cover: 'books/atkinson-shahnameh/cover.webp',
    coverCredit: { en: 'Cover: title page of the 1886 Chandos Classics edition · Public domain', fa: 'جلد: صفحهٔ عنوانِ چاپ ۱۸۸۶ چندوس کلاسیکس · مالکیت عمومی', ps: 'پوښ: د ۱۸۸۶ د چندوس کلاسیکس چاپ سرپاڼه · عامه ملکیت' },
    why: {
      en: 'Ferdowsi’s epic of Rostam and the kings — the story-book of the whole Persian-speaking world, Afghanistan included — in its first English translation.',
      fa: 'حماسهٔ فردوسی از رستم و شاهان — کتاب داستان سراسر جهان فارسی‌زبان، از جمله افغانستان — در نخستین ترجمهٔ انگلیسی‌اش.',
      ps: 'د فردوسي حماسه د رستم او پاچاهانو — د ټولې فارسي ژبې نړۍ کیسه‌کتاب، افغانستان په ګډون — په خپله لومړنۍ انګلیسي ژباړه کې.',
    },
    links: [
      { label: `${IA} — 1886 Chandos Classics edition`, url: 'https://archive.org/details/dli.ernet.278040' },
      { label: `${IA} — 1886 edition (alt. scan)`, url: 'https://archive.org/details/in.ernet.dli.2015.102375' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 4', fa: 'بخش ۱ از ۴', ps: 'برخه ۱ له ۴ څخه' }, file: 'books/atkinson-shahnameh/part-1.pdf', mb: 21.5, pages: 112 },
        { label: { en: 'Part 2 of 4', fa: 'بخش ۲ از ۴', ps: 'برخه ۲ له ۴ څخه' }, file: 'books/atkinson-shahnameh/part-2.pdf', mb: 20.4, pages: 113 },
        { label: { en: 'Part 3 of 4', fa: 'بخش ۳ از ۴', ps: 'برخه ۳ له ۴ څخه' }, file: 'books/atkinson-shahnameh/part-3.pdf', mb: 20.1, pages: 113 },
        { label: { en: 'Part 4 of 4', fa: 'بخش ۴ از ۴', ps: 'برخه ۴ له ۴ څخه' }, file: 'books/atkinson-shahnameh/part-4.pdf', mb: 19.4, pages: 112 },
      ],
    },
  },
  {
    slug: 'malleson-history',
    title: 'History of Afghanistan',
    author: 'G. B. Malleson',
    year: '1878',
    cover: 'books/malleson-history/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: '1878: war begins again — Malleson’s history of Afghanistan from the earliest times, in one volume.',
      fa: '۱۸۷۸: جنگ دوباره آغاز می‌شود — تاریخ مالسون از افغانستان از کهن‌ترین روزگار، در یک جلد.',
      ps: '۱۸۷۸: جګړه بیا پیلېږي — د مالسون تاریخ د افغانستان له پخوانیو وختونو، په یوه ټوک کې.',
    },
    links: [
      { label: IA, url: 'https://archive.org/details/historyofafghani00mall' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/malleson-history/book.pdf', mb: 23.3, pages: 538 },
      ],
    },
  },
  {
    slug: 'holdich-borderland',
    title: 'The Indian Borderland, 1880–1900',
    author: 'T. Hungerford Holdich',
    year: '1901',
    cover: 'books/holdich-borderland/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'Twenty years on the frontier — Holdich, the Royal Engineers surveyor, on the commissions that marked Afghanistan’s borders.',
      fa: 'بیست سال در سرحد — هولدیچ، نقشه‌بردار مهندسان سلطنتی، از کمیسیون‌هایی که مرزهای افغانستان را نشانه گذاشتند.',
      ps: 'شل کاله په سرحد کې — هولدیچ، د شاهي انجینرانو سروې کوونکی، د هغو کمیسیونونو په اړه چې د افغانستان پولې یې په نښه کړې.',
    },
    links: [
      { label: IA, url: 'https://archive.org/details/in.ernet.dli.2015.530055' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/holdich-borderland/book.pdf', mb: 12.6, pages: 516 },
      ],
    },
  },
  {
    slug: 'tate-kingdom',
    title: 'The Kingdom of Afghanistan: A Historical Sketch',
    author: 'G. P. Tate',
    year: '1911',
    cover: 'books/tate-kingdom/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: {
      en: 'A whole kingdom in 224 pages — Tate’s 1911 sketch of Afghanistan’s history, printed in Bombay and Calcutta.',
      fa: 'پادشاهی‌ای کامل در ۲۲۴ صفحه — طرح تاریخی تیت از افغانستان در ۱۹۱۱، چاپ بمبئی و کلکته.',
      ps: 'یوه بشپړه پاچاهي په ۲۲۴ مخونو کې — د ټېټ ۱۹۱۱ تاریخي طرحه د افغانستان، په بمبئی او کلکته کې چاپ شوې.',
    },
    links: [
      { label: IA, url: 'https://archive.org/details/kingdomofafghani00taterich' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/tate-kingdom/book.pdf', mb: 15.8, pages: 258 },
      ],
    },
  },

  /* ——— G1 · BOOKS II (library-research/35, manifest 40): the
   * second-gigabyte harvest's 41 verified public-domain works,
   * hosted as 68 files under the 25 MiB cap (splits at page ranges;
   * every file byte-verified against the bank at build time), then
   * the two in-copyright works the harvest names — Sykes (1940) and
   * Adamec (1972–85) — as link-only entries with their rights lines.
   * The FA/PS why/note/rights lines of this block are composed
   * renderings, listed for the owner ear bundle in the G1 report. */

  {
    slug: 'kaye-war',
    title: 'History of the War in Afghanistan',
    author: 'John William Kaye',
    year: '1874',
    cover: 'books/kaye-war/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The standard history of the First Anglo-Afghan War, written from the official papers — still the narrative every later account answers to.', fa: 'تاریخ معیار جنگ اول انگلیس و افغان، نوشته‌شده از روی اسناد رسمی — هنوز روایتی که هر گزارش بعدی باید به آن پاسخ دهد.', ps: 'د انګلیس-افغان د لومړۍ جګړې معیاري تاریخ، له رسمي اسنادو لیکل شوی — لا هم هغه روایت چې هر وروستی راپور ورته ځواب ورکوي.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/historyofwarinaf01kayeuoft' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/historyofwarinaf02kayeuoft' },
      { label: 'Internet Archive — Vol. 3', url: 'https://archive.org/details/historyofwarinaf03kayeuoft' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1 · Part 1', fa: 'جلد ۱ · بخش ۱', ps: 'ټوک ۱ · برخه ۱' }, file: 'books/kaye-war/vol-1-part-1.pdf', mb: 17.6, pages: 264 },
        { label: { en: 'Vol. 1 · Part 2', fa: 'جلد ۱ · بخش ۲', ps: 'ټوک ۱ · برخه ۲' }, file: 'books/kaye-war/vol-1-part-2.pdf', mb: 17.8, pages: 264 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/kaye-war/vol-2.pdf', mb: 19.5, pages: 458 },
        { label: { en: 'Vol. 3 · Part 1', fa: 'جلد ۳ · بخش ۱', ps: 'ټوک ۳ · برخه ۱' }, file: 'books/kaye-war/vol-3-part-1.pdf', mb: 17.9, pages: 263 },
        { label: { en: 'Vol. 3 · Part 2', fa: 'جلد ۳ · بخش ۲', ps: 'ټوک ۳ · برخه ۲' }, file: 'books/kaye-war/vol-3-part-2.pdf', mb: 17.6, pages: 263 }
      ],
    },
  },
  {
    slug: 'hensman-afghan-war',
    title: 'The Afghan War of 1879–80',
    author: 'Howard Hensman',
    year: '1882',
    cover: 'books/hensman-afghan-war/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'A war correspondent\'s history of the Second Anglo-Afghan War, written close to the events of 1879–80.', fa: 'تاریخ جنگ دوم انگلیس و افغان از قلم خبرنگاری جنگی، نزدیک به رویدادهای ۱۸۷۹–۸۰ نوشته شده است.', ps: 'د دوهمې انګلیس-افغان جګړې تاریخ د یوه جنګي خبریال په قلم، د ۱۸۷۹–۸۰ پېښو ته نږدې لیکل شوی.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/afghanwarof1879800hens' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/hensman-afghan-war/part-1.pdf', mb: 19.6, pages: 306 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/hensman-afghan-war/part-2.pdf', mb: 20.3, pages: 306 }
      ],
    },
  },
  {
    slug: 'eyre-cabul',
    title: 'The Military Operations at Cabul, with a Journal of Imprisonment in Afghanistan',
    author: 'Vincent Eyre',
    year: '1843',
    cover: 'books/eyre-cabul/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'An artillery officer\'s account of the Kabul catastrophe of 1841–42 — and of his own imprisonment in Afghanistan.', fa: 'روایت افسر توپخانه از فاجعهٔ کابل در ۱۸۴۱–۴۲ — و از اسارت خودش در افغانستان.', ps: 'د توپچي یوه افسر راپور د کابل له فاجعې څخه په ۱۸۴۱–۴۲ کې — او په افغانستان کې د خپل بند په اړه.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/10433433bsb' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/eyre-cabul/book.pdf', mb: 15.5, pages: 483 }
      ],
    },
  },
  {
    slug: 'wood-oxus',
    title: 'A Personal Narrative of a Journey to the Source of the River Oxus',
    author: 'John Wood',
    year: '1841',
    cover: 'books/wood-oxus/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'John Wood\'s journey by way of Kabul and Badakhshan to the source of the Oxus, the great river of Afghanistan\'s north.', fa: 'سفر جان وود از راه کابل و بدخشان تا سرچشمهٔ آمودریا، رود بزرگ شمال افغانستان.', ps: 'د جان ووډ سفر د کابل او بدخشان له لارې د آمو سیند تر سرچینې پورې، د افغانستان د شمال لوی سیند.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/10468646bsb' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/wood-oxus/book.pdf', mb: 18.5, pages: 455 }
      ],
    },
  },
  {
    slug: 'vigne-visit',
    title: 'A Personal Narrative of a Visit to Ghuzni, Kabul and Afghanistan',
    author: 'G. T. Vigne',
    year: '1840',
    cover: 'books/vigne-visit/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'A traveller\'s visit to Ghazni, Kabul and Afghanistan in the 1830s — courts, cities and the road between them.', fa: 'بازدید سیاحی از غزنی، کابل و افغانستان در دههٔ ۱۸۳۰ — دربارها، شهرها و راه میان آن‌ها.', ps: 'په ۱۸۳۰مو کلونو کې غزني، کابل او افغانستان ته د یوه سیلاني لیدنه — دربارونه، ښارونه او د هغوی ترمنځ لاره.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/dli.ernet.16093' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/vigne-visit/part-1.pdf', mb: 14.2, pages: 254 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/vigne-visit/part-2.pdf', mb: 14.1, pages: 254 }
      ],
    },
  },
  {
    slug: 'bellew-afghanistan',
    title: 'Afghanistan and the Afghans',
    author: 'H. W. Bellew',
    year: '1879',
    cover: 'books/bellew-afghanistan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Lectures on Afghanistan and its people by the surgeon who travelled the country with its missions.', fa: 'سخنرانی‌هایی دربارهٔ افغانستان و مردمش از جراحی که با مأموریت‌ها در این کشور سفر کرد.', ps: 'د افغانستان او د هغه د خلکو په اړه لکچرونه، د هغه جراح له خوا چې له ماموریتونو سره یې په دې هېواد کې سفر کړی و.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/afghanistanafgha00bellrich' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/bellew-afghanistan/book.pdf', mb: 10.1, pages: 272 }
      ],
    },
  },
  {
    slug: 'bellew-races',
    title: 'The Races of Afghanistan',
    author: 'H. W. Bellew',
    year: '1880',
    cover: 'books/bellew-races/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Bellew\'s short account of the peoples of Afghanistan, as a frontier surgeon recorded them.', fa: 'گزارش کوتاه بلیو از اقوام افغانستان، چنان‌که جراحی سرحدی آن‌ها را ثبت کرد.', ps: 'د افغانستان د قومونو په اړه د بېلیو لنډ راپور، لکه څنګه چې یوه سرحدي جراح ثبت کړي وو.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/b28988838' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/bellew-races/book.pdf', mb: 10.9, pages: 136 }
      ],
    },
  },
  {
    slug: 'bellew-journal',
    title: 'Journal of a Political Mission to Afghanistan in 1857',
    author: 'H. W. Bellew',
    year: '1862',
    cover: 'books/bellew-journal/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The journal of the 1857 political mission to Kandahar — Bellew travelling with the party that went to negotiate there.', fa: 'یادداشت مأموریت سیاسی ۱۸۵۷ به قندهار — بلیو همراه هیأتی که برای مذاکره آنجا رفت.', ps: 'په ۱۸۵۷ کې کندهار ته د سیاسي ماموریت یادښت — بېلیو له هغه پلاوي سره چې هلته د مذاکرې لپاره تللی و.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/dli.bengal.10689.16972' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/bellew-journal/part-1.pdf', mb: 13.7, pages: 258 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/bellew-journal/part-2.pdf', mb: 14.2, pages: 258 }
      ],
    },
  },
  {
    slug: 'bellew-ethnography',
    title: 'An Enquiry into the Ethnography of Afghanistan',
    author: 'H. W. Bellew',
    year: '1891',
    cover: 'books/bellew-ethnography/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Bellew\'s enquiry into the ethnography of Afghanistan — its peoples and origins, gathered over a career on the frontier.', fa: 'پژوهش بلیو در قوم‌نگاری افغانستان — اقوام و ریشه‌های آن‌ها، گردآوری‌شده در سراسر کاری در سرحد.', ps: 'د افغانستان په قومپوهنه کې د بېلیو څېړنه — د هغه قومونه او ریښې، په سرحد کې د یوه ژوند په اوږدو کې راټولې شوې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/b29005590' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/bellew-ethnography/book.pdf', mb: 21.8, pages: 216 }
      ],
    },
  },
  {
    slug: 'raverty-dictionary',
    title: 'A Dictionary of the Puk\'hto, Pus\'hto, or Language of the Afghans',
    author: 'H. G. Raverty',
    year: '1867',
    cover: 'books/raverty-dictionary/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Raverty\'s great dictionary of Pashto, the language of the Afghans — the enlarged second edition of 1867. His Selections from the Poetry of the Afghans is also on this shelf.', fa: 'فرهنگ بزرگ راورتی از زبان پشتو، زبان افغان‌ها — چاپ دوم گسترش‌یافتهٔ ۱۸۶۷. «گزیدهٔ شعر افغان‌ها»ی او نیز در همین قفسه است.', ps: 'د پښتو ژبې لوی قاموس د راورتي — د افغانانو ژبه — د ۱۸۶۷ پراخه شوې دوهمه چاپ. د هغه «د افغانانو د شعر ګزیده» هم په دې المارۍ کې شته.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/adictionarypukh01ravegoog' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 3', fa: 'بخش ۱ از ۳', ps: 'برخه ۱ له ۳ څخه' }, file: 'books/raverty-dictionary/part-1.pdf', mb: 21.3, pages: 206 },
        { label: { en: 'Part 2 of 3', fa: 'بخش ۲ از ۳', ps: 'برخه ۲ له ۳ څخه' }, file: 'books/raverty-dictionary/part-2.pdf', mb: 22.7, pages: 207 },
        { label: { en: 'Part 3 of 3', fa: 'بخش ۳ از ۳', ps: 'برخه ۳ له ۳ څخه' }, file: 'books/raverty-dictionary/part-3.pdf', mb: 21.8, pages: 206 }
      ],
    },
  },
  {
    slug: 'holdich-gates',
    title: 'The Gates of India',
    author: 'T. H. Holdich',
    year: '1910',
    cover: 'books/holdich-gates/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The historical geography of the Afghan borderland — the passes and gates through which armies entered India. A different book from Holdich\'s Indian Borderland, also on this shelf.', fa: 'جغرافیای تاریخی سرزمین مرزی افغان — گذرگاه‌ها و دروازه‌هایی که سپاهیان از آن‌ها به هند درآمدند. کتابی دیگر از «سرحد هند» هولدیچ که آن هم در این قفسه است.', ps: 'د افغان سرحدي سیمې تاریخي جغرافیه — هغه کوتلونه او دروازې چې پوځونه پرې هند ته ننوتل. د هولدیچ له «د هند سرحد» څخه بل کتاب، هغه هم په دې المارۍ کې شته.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/cu31924023895406' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/holdich-gates/book.pdf', mb: 18.9, pages: 594 }
      ],
    },
  },
  {
    slug: 'yate-england-russia',
    title: 'England and Russia Face to Face in Asia: Travels with the Afghan Boundary Commission',
    author: 'A. C. Yate',
    year: '1887',
    cover: 'books/yate-england-russia/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Travels with the Afghan Boundary Commission that drew Afghanistan\'s northern border in the 1880s.', fa: 'سفر با کمیسیون تحدید حدود افغان که مرز شمالی افغانستان را در دههٔ ۱۸۸۰ کشید.', ps: 'له هغه افغان سرحدي کمیسیون سره سفر چې په ۱۸۸۰مو کلونو کې یې د افغانستان شمالي پوله وکاږله.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/englandrussiafac00yate' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/yate-england-russia/part-1.pdf', mb: 21.8, pages: 268 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/yate-england-russia/part-2.pdf', mb: 22.4, pages: 268 }
      ],
    },
  },
  {
    slug: 'yate-northern-afghanistan',
    title: 'Northern Afghanistan: Letters from the Afghan Boundary Commission',
    author: 'C. E. Yate',
    year: '1888',
    cover: 'books/yate-northern-afghanistan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Letters from the Afghan Boundary Commission in the north — the border country and its people.', fa: 'نامه‌هایی از کمیسیون تحدید حدود افغان در شمال — سرزمین مرزی و مردمش.', ps: 'په شمال کې له افغان سرحدي کمیسیون څخه لیکونه — سرحدي سیمه او خلک یې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/in.ernet.dli.2015.501707' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/yate-northern-afghanistan/part-1.pdf', mb: 18.3, pages: 224 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/yate-northern-afghanistan/part-2.pdf', mb: 18.4, pages: 224 }
      ],
    },
  },
  {
    slug: 'life-abdur-rahman',
    title: 'The Life of Abdur Rahman, Amir of Afghanistan',
    author: 'ed. Sultan Mahomed Khan',
    year: '1900',
    cover: 'books/life-abdur-rahman/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The Amir Abdur Rahman\'s own life story, told by himself — the making of the Afghan state in its ruler\'s words.', fa: 'داستان زندگی خود امیر عبدالرحمن، به گفتهٔ خودش — ساخته‌شدن دولت افغان به زبان حاکمش.', ps: 'د امیر عبدالرحمن خپل ژوندلیک، پخپله ویلی — د افغان دولت جوړېدل د هغه د واکمن په خپلو خبرو کې.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/lifeofabdurrahma01abdauoft' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/in.ernet.dli.2015.283094' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/life-abdur-rahman/vol-1.pdf', mb: 19.2, pages: 368 },
        { label: { en: 'Vol. 2 · Part 1', fa: 'جلد ۲ · بخش ۱', ps: 'ټوک ۲ · برخه ۱' }, file: 'books/life-abdur-rahman/vol-2-part-1.pdf', mb: 22.3, pages: 111 },
        { label: { en: 'Vol. 2 · Part 2', fa: 'جلد ۲ · بخش ۲', ps: 'ټوک ۲ · برخه ۲' }, file: 'books/life-abdur-rahman/vol-2-part-2.pdf', mb: 24.3, pages: 112 },
        { label: { en: 'Vol. 2 · Part 3', fa: 'جلد ۲ · بخش ۳', ps: 'ټوک ۲ · برخه ۳' }, file: 'books/life-abdur-rahman/vol-2-part-3.pdf', mb: 25.4, pages: 111 }
      ],
    },
  },
  {
    slug: 'forbes-afghan-wars',
    title: 'The Afghan Wars, 1839–42 and 1878–80',
    author: 'Archibald Forbes',
    year: '1892',
    cover: 'books/forbes-afghan-wars/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Both Afghan wars in one volume — 1839–42 and 1878–80 — by a war correspondent who covered the second.', fa: 'هر دو جنگ افغان در یک جلد — ۱۸۳۹–۴۲ و ۱۸۷۸–۸۰ — از خبرنگاری جنگی که دومی را پوشش داد.', ps: 'دواړه افغان جګړې په یوه ټوک کې — ۱۸۳۹–۴۲ او ۱۸۷۸–۸۰ — د یوه جنګي خبریال له خوا چې دوهمه یې پوښلې وه.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/afghanwars18394200forbuoft' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/forbes-afghan-wars/book.pdf', mb: 14.1, pages: 366 }
      ],
    },
  },
  {
    slug: 'shadbolt-campaigns',
    title: 'The Afghan Campaigns of 1878–1880',
    author: 'S. H. Shadbolt',
    year: '1882',
    cover: 'books/shadbolt-campaigns/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The Afghan campaigns of 1878–1880 in two divisions — the history of the war, and the biographies of the officers who fought in it.', fa: 'لشکرکشی‌های افغان ۱۸۷۸–۱۸۸۰ در دو بخش — تاریخ جنگ، و زندگی‌نامهٔ افسرانی که در آن جنگیدند.', ps: 'د ۱۸۷۸–۱۸۸۰ افغان لښکرکشیانې په دوو برخو کې — د جګړې تاریخ، او د هغو افسرانو ژوندلیکونه چې پکې وجنګېدل.' },
    note: { en: 'The archive numbers the two scans the other way round — the volume it calls 2 holds the Historical Division, so that division is set first here.', fa: 'بایگانی دو اسکن را وارونه شماره‌گذاری کرده است — جلدی که «۲» نامیده، بخش تاریخی را دربر دارد، پس آن بخش در این‌جا نخست آمده است.', ps: 'آرشیف دو سکینونه برعکس شمېرلي دي — هغه ټوک چې «۲» یې بولي تاریخي برخه لري، نو هغه برخه دلته لومړی ایښودل شوې ده.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/afghancampaignso01shad' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/afghancampaignso02shad' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Historical Division · Part 1', fa: 'Historical Division · بخش ۱', ps: 'Historical Division · برخه ۱' }, file: 'books/shadbolt-campaigns/vol-2-part-1.pdf', mb: 17.1, pages: 196 },
        { label: { en: 'Historical Division · Part 2', fa: 'Historical Division · بخش ۲', ps: 'Historical Division · برخه ۲' }, file: 'books/shadbolt-campaigns/vol-2-part-2.pdf', mb: 17.3, pages: 196 },
        { label: { en: 'Biographical Division · Part 1', fa: 'Biographical Division · بخش ۱', ps: 'Biographical Division · برخه ۱' }, file: 'books/shadbolt-campaigns/vol-1-part-1.pdf', mb: 12.2, pages: 182 },
        { label: { en: 'Biographical Division · Part 2', fa: 'Biographical Division · بخش ۲', ps: 'Biographical Division · برخه ۲' }, file: 'books/shadbolt-campaigns/vol-1-part-2.pdf', mb: 14.8, pages: 182 }
      ],
    },
  },
  {
    slug: 'hanna-second-war',
    title: 'The Second Afghan War, 1878–79–80',
    author: 'H. B. Hanna',
    year: '1899–1904',
    cover: 'books/hanna-second-war/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Hanna\'s detailed military history of the Second Afghan War — volumes I and II.', fa: 'تاریخ نظامی پرجزئیات هانا از جنگ دوم افغان — جلدهای ۱ و ۲.', ps: 'د دوهمې افغان جګړې په اړه د هانا تفصیلي پوځي تاریخ — ۱ او ۲ ټوکونه.' },
    note: { en: 'Hanna added a third volume in 1910; this set holds Volumes I–II as published in 1899 and 1904.', fa: 'هانا در ۱۹۱۰ جلد سومی افزود؛ این مجموعه جلدهای ۱–۲ را چنان‌که در ۱۸۹۹ و ۱۹۰۴ چاپ شدند در بر دارد.', ps: 'هانا په ۱۹۱۰ کې درېیم ټوک ورزیات کړ؛ دا ټولګه ۱–۲ ټوکونه لري لکه څنګه چې په ۱۸۹۹ او ۱۹۰۴ کې چاپ شوي وو.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/secondafghanwar101hann' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/secondafghanwar102hann' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/hanna-second-war/vol-1.pdf', mb: 20.2, pages: 408 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/hanna-second-war/vol-2.pdf', mb: 21.9, pages: 394 }
      ],
    },
  },
  {
    slug: 'hamilton-afghanistan',
    title: 'Afghanistan',
    author: 'Angus Hamilton',
    year: '1910',
    cover: 'books/hamilton-afghanistan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'A portrait of Afghanistan in 1910 — its government, army, trade and people in the reign of Abdur Rahman\'s son.', fa: 'تصویری از افغانستان در ۱۹۱۰ — حکومت، سپاه، تجارت و مردمش در روزگار پسر عبدالرحمن.', ps: 'په ۱۹۱۰ کې د افغانستان انځور — حکومت، پوځ، سوداګري او خلک یې د عبدالرحمن د زوی په واکمنۍ کې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/afghanistan00hami' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/hamilton-afghanistan/book.pdf', mb: 16.7, pages: 358 }
      ],
    },
  },
  {
    slug: 'martin-under-amir',
    title: 'Under the Absolute Amir',
    author: 'Frank A. Martin',
    year: '1907',
    cover: 'books/martin-under-amir/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Life under Abdur Rahman from inside his works — an engineer\'s view of the Amir\'s Kabul and its factories.', fa: 'زندگی زیر فرمان عبدالرحمن از درون کارگاه‌هایش — نگاه مهندسی به کابل امیر و کارخانه‌هایش.', ps: 'د عبدالرحمن تر واک لاندې ژوند د هغه د کارخانو له دننه — د امیر کابل او فابریکو ته د یوه انجینر کتنه.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/underabsoluteami00martuoft' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/martin-under-amir/book.pdf', mb: 20.9, pages: 384 }
      ],
    },
  },
  {
    slug: 'wheeler-ameer',
    title: 'The Ameer Abdur Rahman',
    author: 'Stephen Wheeler',
    year: '1895',
    cover: 'books/wheeler-ameer/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'A short life of Abdur Rahman, the \'Iron Amir\' who welded Afghanistan into one state.', fa: 'زندگی‌نامهٔ کوتاه عبدالرحمن، «امیر آهنین» که افغانستان را به دولتی یگانه بدل کرد.', ps: 'د عبدالرحمن لنډ ژوندلیک، هغه «اوسپنیز امیر» چې افغانستان یې په یوه دولت بدل کړ.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/ameerabdurrahman00wheeuoft' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/wheeler-ameer/book.pdf', mb: 14.5, pages: 288 }
      ],
    },
  },
  {
    slug: 'pennell-wild-tribes',
    title: 'Among the Wild Tribes of the Afghan Frontier',
    author: 'T. L. Pennell',
    year: '1909',
    cover: 'books/pennell-wild-tribes/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Sixteen years as a doctor among the tribes of the Afghan frontier — a missionary-surgeon\'s record of the borderland\'s people.', fa: 'شانزده سال طبابت میان قبایل سرحد افغان — ثبت جراح مبلغ از مردم سرزمین مرزی.', ps: 'د افغان سرحد په قبیلو کې شپاړس کاله ډاکټري — د سرحدي سیمې د خلکو په اړه د یوه مبلغ جراح ثبت.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/amongwildtribeso00penn_0' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/pennell-wild-tribes/book.pdf', mb: 15.8, pages: 382 }
      ],
    },
  },
  {
    slug: 'vambery-travels',
    title: 'Travels in Central Asia',
    author: 'Ármin Vámbéry',
    year: '1865',
    cover: 'books/vambery-travels/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The disguised journey through Herat and Afghan Turkistan in 1863 that made Vámbéry famous.', fa: 'سفر با لباس مبدل از هرات و ترکستان افغان در ۱۸۶۳ که وامبری را مشهور کرد.', ps: 'په ۱۸۶۳ کې په بدل شکل له هرات او افغان ترکستان څخه سفر چې وامبري یې مشهور کړ.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/travelsincentral00vamb' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/vambery-travels/part-1.pdf', mb: 14.8, pages: 254 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/vambery-travels/part-2.pdf', mb: 13.9, pages: 254 }
      ],
    },
  },
  {
    slug: 'hough-army-indus',
    title: 'A Narrative of the March and Operations of the Army of the Indus, 1838–1839',
    author: 'William Hough',
    year: '1840',
    cover: 'books/hough-army-indus/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The march of the Army of the Indus, 1838–39 — the road to Kandahar and Kabul at the opening of the First Anglo-Afghan War.', fa: 'لشکرکشی سپاه سند، ۱۸۳۸–۳۹ — راه قندهار و کابل در آغاز جنگ اول انگلیس و افغان.', ps: 'د سیند د پوځ لښکرکشی، ۱۸۳۸–۳۹ — د انګلیس-افغان د لومړۍ جګړې په پیل کې کندهار او کابل ته لاره.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/anarrativemarch03houggoog' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/hough-army-indus/part-1.pdf', mb: 15.5, pages: 302 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/hough-army-indus/part-2.pdf', mb: 14.7, pages: 303 }
      ],
    },
  },
  {
    slug: 'warburton-khyber',
    title: 'Eighteen Years in the Khyber, 1879–1898',
    author: 'Robert Warburton',
    year: '1900',
    cover: 'books/warburton-khyber/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Eighteen years in the Khyber — a frontier officer\'s record of the pass, its tribes and their affairs, 1879–1898.', fa: 'هجده سال در خیبر — ثبت افسر سرحدی از گذرگاه، قبایلش و کارهای آن‌ها، ۱۸۷۹–۱۸۹۸.', ps: 'په خیبر کې اتلس کاله — د کوتل، قبیلو او چارو په اړه د یوه سرحدي افسر ثبت، ۱۸۷۹–۱۸۹۸.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/cu31924020369108' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/warburton-khyber/book.pdf', mb: 10.3, pages: 420 }
      ],
    },
  },
  {
    slug: 'robertson-kafirs',
    title: 'The Káfirs of the Hindu-Kush',
    author: 'George Scott Robertson',
    year: '1896',
    cover: 'books/robertson-kafirs/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The classic account of Kafiristan — today\'s Nuristan — its villages, customs and beliefs, recorded in the 1890s.', fa: 'گزارش کلاسیک کافرستان — نورستان امروز — روستاها، رسوم و باورهایش، ثبت‌شده در دههٔ ۱۸۹۰.', ps: 'د کافرستان کلاسیک راپور — د نن نورستان — کلي، دودونه او باورونه یې، په ۱۸۹۰مو کلونو کې ثبت شوي.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/kafirshindukush00robe' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/robertson-kafirs/part-1.pdf', mb: 16.7, pages: 344 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/robertson-kafirs/part-2.pdf', mb: 17.3, pages: 344 }
      ],
    },
  },
  {
    slug: 'durand-frontier',
    title: 'The Making of a Frontier',
    author: 'Algernon Durand',
    year: '1899',
    cover: 'books/durand-frontier/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Five years making the northern frontier — Gilgit, Hunza, Chitral and the Wakhan border with Afghanistan.', fa: 'پنج سال ساختن سرحد شمالی — گلگت، هنزه، چترال و مرز واخان با افغانستان.', ps: 'پنځه کاله د شمالي سرحد جوړول — ګلګت، هنزه، چترال او له افغانستان سره د واخان پوله.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/in.ernet.dli.2015.181196' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/durand-frontier/part-1.pdf', mb: 14.4, pages: 200 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/durand-frontier/part-2.pdf', mb: 14.6, pages: 200 }
      ],
    },
  },
  {
    slug: 'imperial-gazetteer-afghanistan',
    title: 'The Imperial Gazetteer of India — Afghanistan and Nepal (Provincial Series)',
    author: 'Government of India',
    year: '1908',
    cover: 'books/imperial-gazetteer-afghanistan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The Imperial Gazetteer\'s own Afghanistan volume — the country as the 1908 official record states it.', fa: 'جلد خود افغانستان در فرهنگ جغرافیایی امپراتوری — کشور چنان‌که سند رسمی ۱۹۰۸ می‌گوید.', ps: 'په امپراتوري جغرافیایي قاموس کې د افغانستان خپل ټوک — هېواد لکه څنګه چې د ۱۹۰۸ رسمي سند وايي.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/in.ernet.dli.2015.206984' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/imperial-gazetteer-afghanistan/book.pdf', mb: 15.2, pages: 162 }
      ],
    },
  },
  {
    slug: 'imperial-gazetteer-nwfp',
    title: 'Imperial Gazetteer of India, Provincial Series: North-West Frontier Province',
    author: 'Government of India',
    year: '1908',
    cover: 'books/imperial-gazetteer-nwfp/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The frontier province administered against Afghanistan — its districts and the tribal agencies of the border.', fa: 'ایالت سرحدی که در برابر افغانستان اداره می‌شد — ولسوالی‌ها و نمایندگی‌های قبیله‌ای مرز.', ps: 'هغه سرحدي ایالت چې د افغانستان په وړاندې اداره کېده — ولسوالۍ او د پولې قبایلي اېجنسيانې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/in.ernet.dli.2015.120381' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/imperial-gazetteer-nwfp/book.pdf', mb: 9.9, pages: 297 }
      ],
    },
  },
  {
    slug: 'imperial-gazetteer-baluchistan',
    title: 'Imperial Gazetteer of India, Provincial Series: Baluchistan',
    author: 'Government of India',
    year: '1908',
    cover: 'books/imperial-gazetteer-baluchistan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The Baluchistan volume — the country along Afghanistan\'s southern boundary and the Seistan frontier.', fa: 'جلد بلوچستان — سرزمین در امتداد مرز جنوبی افغانستان و سرحد سیستان.', ps: 'د بلوچستان ټوک — د افغانستان د سویلي پولې او د سیستان د سرحد په اوږدو کې سیمه.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/in.ernet.dli.2015.120382' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/imperial-gazetteer-baluchistan/book.pdf', mb: 12.8, pages: 235 }
      ],
    },
  },
  {
    slug: 'gazetteer-afghanistan-1914',
    title: 'Gazetteer of Afghanistan, Part I: Badakhshan',
    author: 'General Staff, India',
    year: '1914',
    cover: 'books/gazetteer-afghanistan-1914/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The General Staff\'s 1914 Gazetteer of Afghanistan — Part I, Badakhshan, valley by valley.', fa: 'فرهنگ جغرافیایی ستاد کل از افغانستان در ۱۹۱۴ — بخش ۱، بدخشان، دره به دره.', ps: 'د افغانستان په اړه د عمومي ستاد ۱۹۱۴ جغرافیایي قاموس — لومړۍ برخه، بدخشان، دره په دره.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/1914-gazetteer-of-afghanistan-part-1-badakshan-by-general-staff-india-s' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/gazetteer-afghanistan-1914/book.pdf', mb: 15.3, pages: 179 }
      ],
    },
  },
  {
    slug: 'thornton-gazetteer',
    title: 'A Gazetteer of the Countries Adjacent to India on the North-West',
    author: 'Edward Thornton',
    year: '1844',
    cover: 'books/thornton-gazetteer/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Thornton\'s 1844 gazetteer of the countries north-west of India — Afghanistan at its heart, place by place.', fa: 'فرهنگ جغرافیایی تورنتون از کشورهای شمال‌غرب هند در ۱۸۴۴ — افغانستان در قلب آن، جا به جا.', ps: 'د هند د شمال لوېدیځو هېوادونو په اړه د ټورنټن ۱۸۴۴ جغرافیایي قاموس — افغانستان یې په زړه کې، ځای په ځای.' },
    note: { en: 'The hosted scans are of the 1994 reprint; the text is Thornton\'s 1844 original.', fa: 'اسکن‌های میزبانی‌شده از چاپ مجدد ۱۹۹۴ است؛ متن، اصل ۱۸۴۴ تورنتون است.', ps: 'کوربه شوي سکینونه د ۱۹۹۴ د بیا چاپ دي؛ متن د ټورنټن ۱۸۴۴ اصل دی.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/gazetteerofcount01edwa' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/gazetteerofcount02edwa' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/thornton-gazetteer/vol-1.pdf', mb: 22.6, pages: 458 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/thornton-gazetteer/vol-2.pdf', mb: 21.5, pages: 416 }
      ],
    },
  },
  {
    slug: 'thorburn-asiatic-neighbours',
    title: 'Asiatic Neighbours',
    author: 'S. S. Thorburn',
    year: '1894',
    cover: 'books/thorburn-asiatic-neighbours/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Essays on the Central Asian question — Afghanistan and its frontier, by a frontier officer in 1894.', fa: 'جستارهایی در مسئلهٔ آسیای مرکزی — افغانستان و سرحدش، از افسر سرحدی در ۱۸۹۴.', ps: 'د مرکزي اسیا د مسئلې په اړه مقالې — افغانستان او سرحد یې، د یوه سرحدي افسر له خوا په ۱۸۹۴ کې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/11613032bsb' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/thorburn-asiatic-neighbours/book.pdf', mb: 16.7, pages: 383 }
      ],
    },
  },
  {
    slug: 'marvin-reconnoitring',
    title: 'Reconnoitring Central Asia',
    author: 'Charles Marvin',
    year: '1886',
    cover: 'books/marvin-reconnoitring/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The Russian advance on Herat and the Panjdeh crisis of 1884–86 — the Afghan frontier emergency of its decade.', fa: 'پیشروی روس‌ها به سوی هرات و بحران پنجده در ۱۸۸۴–۸۶ — اضطرار سرحد افغان در دههٔ خودش.', ps: 'هرات ته د روسونو پرمختګ او د ۱۸۸۴–۸۶ د پنجدې بحران — په خپله لسیزه کې د افغان سرحد بېړنی حالت.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/ReconnoitringCentralAsia' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/marvin-reconnoitring/part-1.pdf', mb: 12.8, pages: 226 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/marvin-reconnoitring/part-2.pdf', mb: 13.3, pages: 226 }
      ],
    },
  },
  {
    slug: 'roberts-forty-one-years',
    title: 'Forty-One Years in India',
    author: 'Lord Roberts',
    year: '1901',
    cover: 'books/roberts-forty-one-years/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Lord Roberts\' memoir — the Second Afghan War, Kabul, Sherpur and the march to Kandahar at its centre.', fa: 'خاطرات لرد رابرتس — جنگ دوم افغان، کابل، شیرپور و لشکرکشی به قندهار در مرکزش.', ps: 'د لارډ رابرټس یادښتونه — دوهمه افغان جګړه، کابل، شېرپور او کندهار ته لښکرکشی یې په مرکز کې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/fortyoneyearsini00robe' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/roberts-forty-one-years/part-1.pdf', mb: 22.2, pages: 360 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/roberts-forty-one-years/part-2.pdf', mb: 22.2, pages: 360 }
      ],
    },
  },
  {
    slug: 'tate-frontiers',
    title: 'The Frontiers of Baluchistan: Travels on the Borders of Persia and Afghanistan',
    author: 'G. P. Tate',
    year: '1909',
    cover: 'books/tate-frontiers/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Travels on the borders of Persia and Afghanistan — the Seistan and Baluch frontiers Tate surveyed. A different book from Tate\'s Kingdom of Afghanistan, also on this shelf.', fa: 'سفر در مرزهای فارس و افغانستان — سرحدهای سیستان و بلوچ که تیت نقشه‌برداری کرد. کتابی دیگر از «پادشاهی افغانستان» تیت که آن هم در این قفسه است.', ps: 'د فارس او افغانستان پر پولو سفر — د سیستان او بلوچستان سرحدونه چې ټېټ سروې کړل. د ټېټ له «د افغانستان پاچاهي» څخه بل کتاب، هغه هم په دې المارۍ کې شته.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/india.history.resource.87538' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/tate-frontiers/book.pdf', mb: 12.2, pages: 359 }
      ],
    },
  },
  {
    slug: 'gordon-roof-of-world',
    title: 'The Roof of the World',
    author: 'T. E. Gordon',
    year: '1876',
    cover: 'books/gordon-roof-of-world/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The journey to the sources of the Oxus across the Afghan Wakhan — the Pamir boundary country.', fa: 'سفر تا سرچشمه‌های آمودریا از راه واخان افغان — سرزمین مرزی پامیر.', ps: 'د افغان واخان له لارې د آمو تر سرچینو پورې سفر — د پامیر سرحدي سیمه.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/cu31924023493517' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/gordon-roof-of-world/book.pdf', mb: 12.0, pages: 304 }
      ],
    },
  },
  {
    slug: 'gray-court-of-amir',
    title: 'At the Court of the Amir',
    author: 'John Alfred Gray',
    year: '1895',
    cover: 'books/gray-court-of-amir/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'At the court of Abdur Rahman — the Amir\'s surgeon tells of Kabul in the 1890s.', fa: 'در دربار عبدالرحمن — جراح امیر از کابل دههٔ ۱۸۹۰ می‌گوید.', ps: 'د عبدالرحمن په دربار کې — د امیر جراح د ۱۸۹۰مو کلونو د کابل په اړه وايي.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/1895-at-the-court-of-the-amir-a-narrative-by-gray-s' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/gray-court-of-amir/book.pdf', mb: 23.9, pages: 542 }
      ],
    },
  },
  {
    slug: 'trumpp-grammar',
    title: 'Grammar of the Pasto, or Language of the Afghans',
    author: 'Ernest Trumpp',
    year: '1873',
    cover: 'books/trumpp-grammar/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Trumpp\'s 1873 grammar of Pashto — the language of the Afghans, set out in full.', fa: 'دستور زبان پشتوی ترومپ در ۱۸۷۳ — زبان افغان‌ها، به تمامی شرح داده شده.', ps: 'د پښتو ژبې په اړه د ټرومپ ۱۸۷۳ ګرامر — د افغانانو ژبه، په بشپړ ډول تشریح شوې.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/1873-grammar-of-the-pasto-or-language-of-the-afghans-by-trumpp-s' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/trumpp-grammar/book.pdf', mb: 14.8, pages: 434 }
      ],
    },
  },
  {
    slug: 'havelock-narrative',
    title: 'Narrative of the War in Affghanistan',
    author: 'Henry Havelock',
    year: '1840',
    cover: 'books/havelock-narrative/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Havelock\'s narrative of the First Anglo-Afghan War — the campaign of 1839–40 in two volumes.', fa: 'روایت هاولاک از جنگ اول انگلیس و افغان — لشکرکشی ۱۸۳۹–۴۰ در دو جلد.', ps: 'د انګلیس-افغان د لومړۍ جګړې په اړه د هاولاک روایت — د ۱۸۳۹–۴۰ لښکرکشی په دوو ټوکونو کې.' },
    note: { en: 'The archive scan of Vol. 2 binds its appendix before the narrative; here the same 336 pages are set in the book’s own order — narrative first, appendix last.', fa: 'اسکنِ بایگانیِ جلد ۲ ضمیمه را پیش از روایت صحافی کرده است؛ در این‌جا همان ۳۳۶ صفحه به ترتیبِ خودِ کتاب چیده شده‌اند — نخست روایت، ضمیمه در پایان.', ps: 'د ۲ ټوک آرشیف سکین ضمیمه له روایت مخکې ګنډلې ده؛ دلته هماغه ۳۳۶ پاڼې د کتاب په خپل ترتیب ایښودل شوې دي — لومړی روایت، ضمیمه په پای کې.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/dli.bengal.10689.1646' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/dli.bengal.10689.1655' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Vol. 1', fa: 'جلد ۱', ps: 'ټوک ۱' }, file: 'books/havelock-narrative/vol-1.pdf', mb: 6.8, pages: 365 },
        { label: { en: 'Vol. 2', fa: 'جلد ۲', ps: 'ټوک ۲' }, file: 'books/havelock-narrative/vol-2.pdf', mb: 6.5, pages: 336 }
      ],
    },
  },
  {
    slug: 'ferrier-caravan',
    title: 'Caravan Journeys and Wanderings in Persia, Afghanistan, Turkistan, and Beloochistan',
    author: 'J. P. Ferrier, trans. William Jesse',
    year: '1857',
    cover: 'books/ferrier-caravan/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'Ferrier\'s caravan journey through Herat to Kabul — the companion to his History of the Afghans, also on this shelf.', fa: 'سفر کاروانی فریه از هرات تا کابل — همراه «تاریخ افغان‌ها»ی او که آن هم در این قفسه است.', ps: 'له هرات څخه کابل ته د فریې کارواني سفر — د هغه د «د افغانانو تاریخ» ملګری، هغه هم په دې المارۍ کې شته.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/caravanjourneysw00ferrrich' },
    ],
    hosted: {
      parts: [
        { label: { en: 'Part 1 of 2', fa: 'بخش ۱ از ۲', ps: 'برخه ۱ له ۲ څخه' }, file: 'books/ferrier-caravan/part-1.pdf', mb: 17.6, pages: 290 },
        { label: { en: 'Part 2 of 2', fa: 'بخش ۲ از ۲', ps: 'برخه ۲ له ۲ څخه' }, file: 'books/ferrier-caravan/part-2.pdf', mb: 18.2, pages: 290 }
      ],
    },
  },
  {
    slug: 'biddulph-tribes',
    title: 'Tribes of the Hindoo Koosh',
    author: 'John Biddulph',
    year: '1880',
    cover: 'books/biddulph-tribes/cover.webp',
    coverCredit: { en: 'Cover: the book\'s own title page, from the hosted scan · Public domain', fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' },
    why: { en: 'The tribes of the Hindu Kush — the peoples of the high valleys, with their vocabularies recorded.', fa: 'قبایل هندوکش — اقوام دره‌های بلند، با واژگانشان ثبت‌شده.', ps: 'د هندوکش قبیلې — د لوړو درو خلک، له ثبت شویو لغتونو سره.' },
    links: [
      { label: 'Internet Archive', url: 'https://archive.org/details/1880-tribes-of-the-hindoo-koosh-by-biddulph-s' },
    ],
    hosted: {
      parts: [
        { label: { en: 'The whole book', fa: 'کتاب کامل', ps: 'بشپړ کتاب' }, file: 'books/biddulph-tribes/book.pdf', mb: 16.9, pages: 364 }
      ],
    },
  },
  {
    slug: 'sykes-history',
    title: 'A History of Afghanistan',
    author: 'Percy Sykes',
    year: '1940',
    why: { en: 'Sykes\'s history of Afghanistan — the work of a lifetime spent on the frontiers of Persia and Afghanistan.', fa: 'تاریخ افغانستان سایکس — حاصل عمری در سرحدهای فارس و افغانستان.', ps: 'د افغانستان په اړه د سایکس تاریخ — د فارس او افغانستان په سرحدونو کې د یوه ژوند حاصل.' },
    rightsNote: { en: 'Published in 1940 and still in copyright in the United States — read it free at the Internet Archive.', fa: 'در ۱۹۴۰ چاپ شده و در ایالات متحده هنوز تحت حق نشر است — آن را رایگان در آرشیف اینترنتی بخوانید.', ps: 'په ۱۹۴۰ کې چاپ شوی او په متحده ایالاتو کې لا هم تر کاپي رایټ لاندې دی — په انټرنیټ ارشیف کې یې وړیا ولولئ.' },
    links: [
      { label: 'Internet Archive — Vol. I', url: 'https://archive.org/details/a-history-of-afghanistan-volume-i' },
      { label: 'Internet Archive — Vol. II', url: 'https://archive.org/details/a-history-of-afghanistan-volume-ii' },
    ],
  },
  {
    slug: 'adamec-gazetteer',
    title: 'Historical and Political Gazetteer of Afghanistan',
    author: 'Ludwig W. Adamec',
    year: '1972–85',
    why: { en: 'The modern scholarly gazetteer of Afghanistan — its districts and place-names, compiled by Ludwig Adamec.', fa: 'فرهنگ جغرافیایی علمی مدرن افغانستان — ولسوالی‌ها و نام جاهایش، گردآوری لودویگ آدامک.', ps: 'د افغانستان عصري علمي جغرافیایي قاموس — ولسوالۍ او د ځایونو نومونه یې، د لوډویګ اډامک راټولونه.' },
    rightsNote: { en: 'In copyright (published 1972–85) — read it free at the Internet Archive.', fa: 'تحت حق نشر است (چاپ ۱۹۷۲–۸۵) — آن را رایگان در آرشیف اینترنتی بخوانید.', ps: 'تر کاپي رایټ لاندې دی (۱۹۷۲–۸۵ چاپ) — په انټرنیټ ارشیف کې یې وړیا ولولئ.' },
    links: [
      { label: 'Internet Archive — Vol. 1', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-1-badakhshan-and-north-eastern-afghanistan' },
      { label: 'Internet Archive — Vol. 2', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-2-farah-and-south-western-afghanistan' },
      { label: 'Internet Archive — Vol. 3', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-3-herat-and-north-western-afghanistan' },
      { label: 'Internet Archive — Vol. 4', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-4-mazar-i-sharif-and-no' },
      { label: 'Internet Archive — Vol. 5', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-5-kandahar-and-south-central-afghanistan' },
      { label: 'Internet Archive — Vol. 6', url: 'https://archive.org/details/historical-and-political-gazetteer-of-afghanistan-volume-6-kabul-and-south-eastern-afghanistan' },
    ],
  },
];


export const SHELF: ShelfItem[] = [
  {
    slug: 'ng-crossroads-1968',
    banner: 'registan-caravan',
    title: 'National Geographic — “Afghanistan: Crossroads of Conquerors”',
    byline: 'Thomas J. Abercrombie — words & photographs',
    year: '1968',
    date: 'September 1968',
    line: {
      en: '20,000 miles by Land Rover, horse and yak — the magazine’s journey across 1960s Afghanistan; the cover: an Afghan mother and baby.',
      fa: '۲۰٬۰۰۰ مایل با لندروور، اسب و یاک — سفر مجله در افغانستان دههٔ ۱۹۶۰؛ روی جلد: مادری افغان و نوزادش.',
      ps: '۲۰٬۰۰۰ میله په لنډروور، اس او یاک — د مجلې سفر د ۱۹۶۰مو کلونو په افغانستان کې؛ پر پوښ: یوه افغان مور او ماشوم یې.',
    },
    links: [
      { label: 'National Geographic — the story, republished by the magazine', url: 'https://www.nationalgeographic.com/history/article/afghanistan-archival-60s' },
    ],
  },
  {
    slug: 'ng-winter-caravan-1972',
    banner: 'kyrgyz-headmen',
    title: 'National Geographic — “Winter Caravan to the Roof of the World”',
    byline: 'Sabrina & Roland Michaud',
    year: '1972',
    date: 'April 1972',
    line: {
      en: 'The Afghan Kyrgyz cross the Pamir snows with their yaks — a winter caravan of 1970–71; the cover: a Kyrgyz boy.',
      fa: 'قرقیزهای افغان با یاک‌هایشان از برف‌های پامیر می‌گذرند — کاروان زمستانی ۱۹۷۰–۷۱؛ روی جلد: پسری قرقیز.',
      ps: 'افغان قرغیزان په خپلو یاکانو د پامیر له واورو تېرېږي — د ۱۹۷۰–۷۱ ژمنی کاروان؛ پر پوښ: یو قرغیز هلک.',
    },
    links: [
      { label: 'ACKU catalogue record — Internet Archive', url: 'https://archive.org/details/azu_acku_pamphlet_gv199_44_p3_s337_1973' },
    ],
  },
  {
    slug: 'ng-turkomans-1973',
    banner: 'buzkashi-wide',
    title: 'National Geographic — “Turkomans, Horsemen of the Steppes”',
    byline: 'Sabrina & Roland Michaud',
    year: '1973',
    date: 'November 1973',
    line: {
      en: 'The Turkomans of Afghan Turkistan, horsemen of the steppes — pages 634–669 of the magazine’s own index.',
      fa: 'ترکمن‌های ترکستان افغان، سواران استپ‌ها — صفحه‌های ۶۳۴–۶۶۹ در فهرست خود مجله.',
      ps: 'د افغان ترکستان ترکمنان، د استپونو سپاره — د مجلې په خپل فهرست کې ۶۳۴–۶۶۹ پاڼې.',
    },
    links: [
      { label: 'National Geographic — the volume 144 index (Internet Archive)', url: 'https://archive.org/download/sim_national-geographic_national-geographic_july-december-1973_144_index/sim_national-geographic_national-geographic_july-december-1973_144_index.pdf' },
    ],
  },
  {
    slug: 'life-pustincha-1968',
    banner: 'tailors-shop-kabul-bazaar',
    title: 'LIFE — the Afghan coat feature',
    byline: 'LIFE magazine',
    year: '1968',
    date: '1968',
    line: {
      en: 'Kabul’s embroidered sheepskin coats — the pustinchas the Beatles made famous, modelled for America in 1968.',
      fa: 'پالتوهای پوست برهٔ گلدوزی‌شدهٔ کابل — پوستینچه‌هایی که بیتل‌ها مشهورشان کرد، در ۱۹۶۸ برای امریکا به نمایش درآمد.',
      ps: 'د کابل ګلدوزي شوي پوستینونه — هغه پوستینچې چې بیټلونو مشهورې کړې، په ۱۹۶۸ کې امریکا ته وښودل شوې.',
    },
    links: [
      { label: 'Dawn — Tim Bonyhady: “When Afghan coats became a hippie must-have”', url: 'https://www.dawn.com/news/1644550' },
    ],
  },
  {
    slug: 'time-nachtwey-2011',
    banner: 'chinooks-jalalabad-airport',
    title: 'TIME — a Black Hawk medevac unit',
    byline: 'James Nachtwey — photographs',
    year: '2011',
    date: '17 January 2011',
    line: {
      en: 'A photo essay from the war: Nachtwey flies with a Black Hawk medevac crew in Afghanistan.',
      fa: 'گزارشی تصویری از جنگ: ناخت‌وی با گروه امداد هوایی بلک‌هاوک در افغانستان پرواز می‌کند.',
      ps: 'له جګړې څخه یو انځوریز راپور: ناختوي په افغانستان کې د بلک هاوک له طبي الوتنې ډلې سره الوزي.',
    },
    links: [],
  },
  {
    slug: 'si-buzkashi-1971',
    banner: 'buzkashi-riders',
    title: 'Sports Illustrated — “Grab the Goat and Ride, Omar!”',
    byline: 'Sports Illustrated',
    year: '1971',
    date: '17 May 1971',
    line: {
      en: 'Buzkashi gallops to Hollywood — “the roughest game in the world”, tied to the film The Horsemen with Omar Sharif.',
      fa: 'بزکشی به هالیوود می‌تازد — «خشن‌ترین بازی جهان»، پیوسته با فیلم «سواران» با عمر شریف.',
      ps: 'بزکشي هالیووډ ته ځغلي — «د نړۍ تر ټولو سخته لوبه»، د عمر شریف له فلم «سواران» سره تړلې.',
    },
    links: [
      { label: 'Internet Archive — the issue itself', url: 'https://archive.org/details/Sports-Illustrated-1971-05-17' },
    ],
  },
  {
    slug: 'amrc-archive',
    banner: 'soviet-mikrorayon-kabul',
    title: 'The Afghan Media Resource Center archive',
    byline: 'AMRC — preserved at the U.S. Library of Congress',
    year: '1987',
    date: '1987–1994',
    line: {
      en: '76,000 photographs, 1,175 hours of film and 356 hours of sound — Afghanistan’s own media archive of 1987–1994, digitised and free to view.',
      fa: '۷۶٬۰۰۰ عکس، ۱٬۱۷۵ ساعت فیلم و ۳۵۶ ساعت صدا — آرشیف رسانه‌ای خود افغانستان از ۱۹۸۷–۱۹۹۴، دیجیتالی‌شده و رایگان برای دیدن.',
      ps: '۷۶٬۰۰۰ انځورونه، ۱٬۱۷۵ ساعته فلم او ۳۵۶ ساعته غږ — د افغانستان خپل رسنیز آرشیف له ۱۹۸۷–۱۹۹۴ څخه، ډیجیټل شوی او وړیا د لیدو لپاره.',
    },
    links: [
      { label: 'Internet Archive — the AMRC collection', url: 'https://archive.org/details/afghanmediaresourcecenter' },
    ],
  },
];
