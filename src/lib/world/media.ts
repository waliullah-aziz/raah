// «About Afghanistan» — audio & video whose rights were verified in
// library-research/13-media-books.md ("SAFE TO USE" list only), plus
// the wave-2 anthems and the Attan clip verified in
// library-research/15-wave2-verification.md (its SAFE ACTIONS list).
// Rights lines are quoted exactly as those files record them.
import type { AudioTrack } from './types';
import { worldMedia } from './config';

const QASIM_RIGHTS =
  'Public domain — "The author died in 1957, so this work is in the public domain in its country of origin and other countries and areas where the copyright term is the author\'s life plus 60 years or fewer." (Wikimedia Commons file page)';

export const QASIM_TRACKS: AudioTrack[] = [
  {
    slug: 'shabe-mahtab',
    title: { en: 'Shabe Mahtab', fa: 'شب مهتاب', ps: 'د سپوږمۍ شپه' },
    performer: { en: 'Ustad Qasim (1878–1957)', fa: 'استاد قاسم (۱۸۷۸–۱۹۵۷)', ps: 'استاد قاسم (۱۸۷۸–۱۹۵۷)' },
    duration: 323,
    src: worldMedia('rubab/shabe-mahtab.mp3'),
    twin: {
      en: 'A night song from old Kabul radio. Ustad Qasim — singer, composer and rubab master — was the most famous Afghan musician of his age, and the teacher of a generation.',
      fa: 'آهنگی شبانه از رادیوی قدیم کابل. استاد قاسم — خواننده، آهنگساز و استاد رباب — مشهورترین موسیقی‌دان افغان عصر خود و آموزگار یک نسل بود.',
      ps: 'د کابل له پخوانۍ راډیو څخه یوه شپنۍ سندره. استاد قاسم — سندرغاړی، کمپوزر او د رباب استاد — د خپل وخت تر ټولو مشهور افغان موسیقار او د یوه نسل ښوونکی و.',
    },
    rights: QASIM_RIGHTS,
    page: 'https://commons.wikimedia.org/wiki/File:1-Shabe_Mahtab.flac',
  },
  {
    slug: 'shirin-jan',
    title: { en: 'Shirin Jan', fa: 'شیرین جان', ps: 'شیرین جان' },
    performer: { en: 'Ustad Qasim (1878–1957)', fa: 'استاد قاسم (۱۸۷۸–۱۹۵۷)', ps: 'استاد قاسم (۱۸۷۸–۱۹۵۷)' },
    duration: 189,
    src: worldMedia('rubab/shirin-jan.mp3'),
    twin: {
      en: '"Dear Shirin" — a love song carried by the rubab, the lute Afghanistan calls its national instrument. Recordings like this one were pressed in the early recording age and survive by a thread.',
      fa: '«شیرین جان» — آهنگی عاشقانه با رباب، عودی که افغانستان آن را ساز ملی خود می‌خواند. آهنگ‌هایی چون این در آغاز عصر ضبط صدا ثبت شدند و به دشواری تا امروز مانده‌اند.',
      ps: '«شیرین جان» — یوه مینه‌ییزه سندره په رباب سره، هغه ساز چې افغانستان یې خپل ملي ساز بولي. داسې سندرې د غږ ثبتولو په لومړیو کې ثبت شوې او په سختۍ تر نن ورځې پاتې دي.',
    },
    rights: QASIM_RIGHTS,
    page: 'https://commons.wikimedia.org/wiki/File:14-Shirin_Jan.flac',
  },
  {
    slug: 'iashiq-nashavi',
    title: { en: 'Iashiq Nashavi', fa: 'عاشق نشوی', ps: 'عاشق کېږه مه' },
    performer: { en: 'Ustad Qasim (1878–1957)', fa: 'استاد قاسم (۱۸۷۸–۱۹۵۷)', ps: 'استاد قاسم (۱۸۷۸–۱۹۵۷)' },
    duration: 162,
    src: worldMedia('rubab/iashiq-nashavi.mp3'),
    twin: {
      en: '"Do not fall in love" — a warning sung with a smile. Qasim\'s voice, recorded more than half a century before his death in 1957, still opens Afghan radio mornings.',
      fa: '«عاشق نشوی» — هشداری که با لبخند خوانده شده است. صدای قاسم، که بیش از نیم قرن پیش از مرگش در ۱۹۵۷ ضبط شد، هنوز صبح‌های رادیوی افغانستان را می‌گشاید.',
      ps: '«عاشق کېږه مه» — یو خبرداری چې په موسکا ویل شوی. د قاسم غږ، چې په ۱۹۵۷ کې له مړینې نیم پېړۍ دمخه ثبت شو، اوس هم د افغانستان د راډیو سهارونه پرانیزي.',
    },
    rights: QASIM_RIGHTS,
    page: 'https://commons.wikimedia.org/wiki/File:19-Iashiq_nashavi.flac',
  },
];

/** The anthem's road, in sound (research file 15, Part A). Every
 *  recording here is public domain as that file verifies — with the
 *  one honest exception printed in the Millī Surūd twin: the PD
 *  marking covers the US Navy Band's performance; the composition's
 *  creators (Jahani, Wassa) are living men. */
export const ANTHEM_TRACKS: AudioTrack[] = [
  {
    slug: 'royal-anthem-1926',
    title: { en: 'The First Royal Anthem (1926–1943)', fa: 'نخستین سرود شاهی (۱۹۲۶–۱۹۴۳)', ps: 'لومړی شاهي سرود (۱۹۲۶–۱۹۴۳)' },
    performer: { en: 'Music by Khalid Rajab Bey', fa: 'موسیقی از خالد رجب‌بیگ', ps: 'موسیقي د خالد رجب بېګ' },
    duration: 133,
    src: worldMedia('anthems/royal-1926.mp3'),
    twin: {
      en: 'The kingdom’s first anthem — instrumental only, no words at all. It was composed in 1926, in the years of King Amanullah, by Khalid Rajab Bey.',
      fa: 'نخستین سرود پادشاهی — فقط موسیقی، بدون هیچ کلامی. در سال ۱۹۲۶، در دوران شاه امان‌الله، توسط خالد رجب‌بیگ ساخته شد.',
      ps: 'د پادشاهۍ لومړی سرود — یوازې موسیقي، هېڅ کلام نه لري. په ۱۹۲۶ کې، د شاه امان‌الله په کلونو کې، خالد رجب بېګ جوړ کړ.',
    },
    rights:
      'Public domain — "This sound recording was made before 1963 and has not been renewed. It is in the public domain in the United States." (Wikimedia Commons file page)',
    page: 'https://commons.wikimedia.org/wiki/File:Afghanistan_(1926_1943)_Afganist%C3%A1n_(1926-1943).ogg',
  },
  {
    slug: 'kingdom-anthem-1943',
    title: { en: 'The Kingdom Anthem (1943–1973)', fa: 'سرود پادشاهی (۱۹۴۳–۱۹۷۳)', ps: 'د پادشاهۍ سرود (۱۹۴۳–۱۹۷۳)' },
    performer: { en: 'Performed by Mohammed Farukh', fa: 'با اجرای محمد فاروق', ps: 'د محمد فاروق په غږ' },
    duration: 67,
    src: worldMedia('anthems/kingdom-1943.mp3'),
    twin: {
      en: 'From 1943 the kingdom sang a greeting to its king — "Shahe Ghaazi" — for thirty years, until the monarchy fell in 1973. The artist on this recording is Mohammed Farukh.',
      fa: 'از سال ۱۹۴۳ پادشاهی سی سال به شاه خود سلام خواند — «شاه غازی» — تا آن‌که در ۱۹۷۳ پادشاهی پایان یافت. هنرمند این ضبط محمد فاروق است.',
      ps: 'له ۱۹۴۳ څخه پادشاهۍ دېرش کاله خپل پاچا ته سلام وایه — «شاه غازي» — تر دې چې په ۱۹۷۳ کې پادشاهي پای ته ورسېده. د دې ثبت هنرمند محمد فاروق دی.',
    },
    rights:
      'Public domain — "This sound recording was made before 1963 and has not been renewed. It is in the public domain in the United States." (Wikimedia Commons file page)',
    page: 'https://commons.wikimedia.org/wiki/File:Former_national_anthem_of_Afghanistan,_1943%E2%80%931973.oga',
  },
  {
    slug: 'qasim-anthem-1919',
    title: { en: 'Qal’a-yi Islām, Qalb-i Āsiyā — Qasim’s Anthem (1919)', fa: 'قلعهٔ اسلام، قلب آسیا — سرود قاسم (۱۹۱۹)', ps: 'د اسلام کلا، د آسیا زړه — د قاسم سرود (۱۹۱۹)' },
    performer: { en: 'Composed by Ustad Qasim (1878–1957)', fa: 'ساختهٔ استاد قاسم (۱۸۷۸–۱۹۵۷)', ps: 'د استاد قاسم (۱۸۷۸–۱۹۵۷) جوړونه' },
    duration: 167,
    src: worldMedia('anthems/qasim-1919.mp3'),
    twin: {
      en: '"Fortress of Islam, Heart of Asia" — the song Ustad Qasim composed in 1919, in the year of independence. Kabul sang it at Amanullah’s court, and Afghanistan chose it as its national anthem from 1992 to 2006. What you hear is a computer rendering of the music, made in 2021 — the song itself is a century old.',
      fa: '«قلعهٔ اسلام، قلب آسیا» — آهنگی که استاد قاسم در سال ۱۹۱۹، سال استقلال، ساخت. کابل آن را در دربار امان‌الله می‌خواند و افغانستان از ۱۹۹۲ تا ۲۰۰۶ آن را سرود ملی خود برگزید. آنچه می‌شنوید اجرای رایانه‌ای موسیقی است که در ۲۰۲۱ ساخته شده — خود آهنگ یک قرن عمر دارد.',
      ps: '«د اسلام کلا، د آسیا زړه» — هغه سندره چې استاد قاسم په ۱۹۱۹ کې، د خپلواکۍ په کال، جوړه کړه. کابل هغه د امان‌الله په دربار کې ویل او افغانستان له ۱۹۹۲ تر ۲۰۰۶ پورې خپل ملي سرود وټاکه. هغه څه چې اورئ د موسیقۍ کمپیوټري بڼه ده چې په ۲۰۲۱ کې جوړه شوې — پخپله سندره یو پېړۍ عمر لري.',
    },
    rights: QASIM_RIGHTS,
    page: 'https://commons.wikimedia.org/wiki/File:Former_Afghan_national_anthem,_1992-2006.oga',
  },
  {
    slug: 'milli-surud-navy-band',
    title: { en: 'Millī Surūd — the National Anthem (2006)', fa: 'ملی سرود — سرود ملی (۲۰۰۶)', ps: 'ملي سرود (۲۰۰۶)' },
    performer: { en: 'United States Navy Band', fa: 'گروه موسیقی نیروی دریایی ایالات متحده', ps: 'د امریکا د سمندري ځواک موسیقي ډله' },
    duration: 70,
    src: worldMedia('anthems/milli-surud-navy-band.mp3'),
    twin: {
      en: 'The anthem adopted in 2006, sung here by the United States Navy Band: "This land is Afghanistan — the pride of every Afghan." Its words name the country’s peoples, one by one. The recording is a US government performance in the public domain; the anthem itself was written by living creators — the words by Abdul Bari Jahani, the music by Babrak Wassa.',
      fa: 'سرودی که در ۲۰۰۶ برگزیده شد، این‌جا با اجرای گروه موسیقی نیروی دریایی ایالات متحده: «این خاک افغانستان است — افتخار هر افغان.» کلامش مردم این کشور را یک‌به‌یک نام می‌برد. این ضبط اجرای یک نهاد دولتی امریکاست و در مالکیت عمومی است؛ اما خود سرود ساختهٔ خالقان زنده است — کلام از عبدالباری جهانی و موسیقی از ببرک واسا.',
      ps: 'هغه سرود چې په ۲۰۰۶ کې وټاکل شو، دلته د امریکا د سمندري ځواک د موسیقۍ ډلې په اجرا کې: «دا ځمکه افغانستان دی — د هر افغان ویاړ.» کلام یې د هېواد خلک یو په یو نوموي. دا ثبت د امریکا د حکومت اجرا ده او په عامه مالکیت کې دی؛ خو پخپله سرود د ژوندیو جوړوونکو کار دی — کلام د عبدالباري جهاني او موسیقي د ببرک واسا ده.',
    },
    rights:
      'Public domain — "This work is in the public domain in the United States because it is a work prepared by an officer or employee of the United States Government as part of that person’s official duties" — a performance of the United States Navy Band. (Wikimedia Commons file page)',
    page: 'https://commons.wikimedia.org/wiki/File:National_anthem_of_Afghanistan,_performed_by_the_United_States_Navy_Band.wav',
  },
];

/** Wave-3 additions for the Music page, verified against the
 *  Commons API in library-research/18-photo-max.md (the two anthem
 *  verdicts): the republic's anthem in a genuine United States Navy
 *  Band performance, and an honest modern rendering of the 1978–92
 *  melody — included as a rendering, labelled as one, because no
 *  period recording of that anthem is freely licensed. */
export const ANTHEM_REPUBLIC_1973: AudioTrack = {
  slug: 'anthem-republic-1973',
  title: { en: 'The Anthem of the Republic (1973–1978)', fa: 'سرود جمهوری (۱۹۷۳–۱۹۷۸)', ps: 'د جمهوریت سرود (۱۹۷۳–۱۹۷۸)' },
  performer: { en: 'United States Navy Band', fa: 'گروه موسیقی نیروی دریایی ایالات متحده', ps: 'د امریکا د سمندري ځواک موسیقي ډله' },
  duration: 64,
  src: worldMedia('anthems/anthem-republic-1973.mp3'),
  twin: {
    en: 'When the monarchy fell in 1973, the new republic sang its own anthem for five short years. This is the United States Navy Band performing it — the same band whose archive keeps the anthems of the world.',
    fa: 'وقتی در ۱۹۷۳ پادشاهی پایان یافت، جمهوری تازه پنج سال کوتاه سرود خود را خواند. این اجرای گروه موسیقی نیروی دریایی ایالات متحده است — همان گروهی که آرشیفش سرودهای جهان را نگه می‌دارد.',
    ps: 'کله چې په ۱۹۷۳ کې پادشاهي پای ته ورسېده، نوي جمهوریت پنځه لنډ کاله خپل سرود وایه. دا د امریکا د سمندري ځواک د موسیقۍ ډلې اجرا ده — هماغه ډله چې آرشیف یې د نړۍ سرودونه ساتي.',
  },
  rights:
    'Public domain — a work of the United States federal government, performed by the United States Navy Band. (Wikimedia Commons file page)',
  page: 'https://commons.wikimedia.org/wiki/File:Former_Afghan_national_anthem,_1973-1978.oga',
};

export const ANTHEM_1978_RENDERING: AudioTrack = {
  slug: 'anthem-1978-rendering',
  title: {
    en: 'Garam shah, la garam shah — the Anthem of 1978–1992 (instrumental rendering)',
    fa: 'گرم شه، لا گرم شه — سرود ۱۹۷۸–۱۹۹۲ (اجرای سازی)',
    ps: 'ګرم شه، لا ګرم شه — د ۱۹۷۸–۱۹۹۲ سرود (د سازونو بڼه)',
  },
  performer: { en: 'Instrumental rendering by Parchokhalq', fa: 'اجرای سازیِ پارچوخلق', ps: 'د پارچوخلق د سازونو اجرا' },
  duration: 64,
  src: worldMedia('anthems/anthem-1978-rendering.mp3'),
  twin: {
    en: '“Be ardent, be more ardent” — the anthem of 1978 to 1992. No period recording is freely licensed, so what you hear is a modern instrumental rendering of its melody, not a recording from those years.',
    fa: '«گرم باش، گرم‌تر باش» — سرود سال‌های ۱۹۷۸ تا ۱۹۹۲. هیچ ضبطی از آن دوران با مجوز آزاد در دست نیست، پس آنچه می‌شنوید اجرای سازیِ مدرنِ آهنگ آن است، نه ضبطی از آن سال‌ها.',
    ps: '«ګرم شه، لا ګرم شه» — د ۱۹۷۸ تر ۱۹۹۲ سرود. له هغو کلونو هېڅ آزاد ثبت نشته، نو هغه څه چې اورئ د هغې موسیقۍ نوې د سازونو بڼه ده، نه د هغو کلونو ثبت.',
  },
  rights:
    'CC0 — the performer’s own dedication (Parchokhalq), via Wikimedia Commons. The melody is the 1978–92 anthem; its MIDI source, by CalebLikesMessi8, is likewise CC0.',
  page: 'https://commons.wikimedia.org/wiki/File:AfganistanAnthem(1978-1992).ogg',
};

/** The Music page's anthem shelf, in the owner's order: the 1926
 *  royal anthem, the 1943 kingdom anthem, the republic's anthem of
 *  1973–78, Qasim's song of 1919, Millī Surūd — and the 1978–92
 *  rendering last, labelled as the rendering it is. The anthem
 *  story keeps its own four-track player (ANTHEM_TRACKS). */
export const MUSIC_ANTHEMS: AudioTrack[] = [
  ANTHEM_TRACKS[0],
  ANTHEM_TRACKS[1],
  ANTHEM_REPUBLIC_1973,
  ANTHEM_TRACKS[2],
  ANTHEM_TRACKS[3],
  ANTHEM_1978_RENDERING,
];

/** The Attan's drum and surnay, fifteen seconds (research file 15,
 *  §A5): a Mahsud Attan recording from Waziristan — the shared
 *  Pashtun national dance, credited honestly as such. */
export const ATTAN_CLIP: AudioTrack = {
  slug: 'mahsud-attan',
  title: { en: 'The Attan’s Music', fa: 'موسیقی اتن', ps: 'د اتڼ موسیقي' },
  performer: { en: 'Dhol and surnay, Mahsud Attan', fa: 'دهل و سرنا، اتن محسود', ps: 'ډول او سورنای، محسود اتڼ' },
  duration: 15,
  src: worldMedia('attan/mahsud-attan.mp3'),
  twin: {
    en: 'Fifteen seconds of the Attan’s heartbeat: the dhol drum and the surnay pipe. This recording is a Mahsud Attan from Waziristan, across today’s border in Pakistan — the same dance, the same drums, on both sides of the line.',
    fa: 'پانزده ثانیه از نبض اتن: دهل و سرنا. این ضبط اتن محسود از وزیرستان است، آن سوی مرز امروزین در پاکستان — همان رقص و همان دهل، در هر دو سوی خط.',
    ps: 'د اتڼ د زړه پنځلس ثانیې: ډول او سورنای. دا ثبت د وزیرستان محسود اتڼ دی، د نن ورځې پولې هاخوا په پاکستان کې — هماغه ګډا، هماغه ډول، د کرښې په دواړو غاړو.',
  },
  rights: 'CC BY-SA 4.0 — recording by Saifty, via Wikimedia Commons.',
  page: 'https://commons.wikimedia.org/wiki/File:Mahsud_Attan_(dance).ogg',
};

export const HINDU_KUSH_VIDEO = {
  src: worldMedia('band-e-amir/hindu-kush-aerial.mp4'),
  poster: worldMedia('band-e-amir/hindu-kush-poster.webp'),
  duration: 33,
  rights: 'CC BY 3.0 — video by Obakeneko, via Wikimedia Commons (transcoded to MP4 for browsers).',
  credit: {
    author: 'Obakeneko',
    license: 'CC BY 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Aerial_video_of_Hindu_Kush_Range_in_Afghanistan.ogv',
  },
};
