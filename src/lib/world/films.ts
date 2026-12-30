import type { FilmItem } from './types';

/**
 * The Films shelf (B4, library-research/21 Shelf D): fourteen films,
 * every licence re-read from its Wikimedia Commons file page at build
 * time and every film watched in part (frames at start / middle /
 * end) before it was hosted. Masters total ~1.1 GB; what stands here
 * are web transcodes — H.264 MP4 at each film's native resolution
 * (720p ceiling), faststart, audio kept — each file inside the
 * platform's 25 MB cap, the long films split into labelled parts at
 * equal cuts. Posters are frames of the films themselves.
 *
 * Order is the century's order: 1928 first, the 2018 clips last.
 * Captions say who made each film and where its camera really stood —
 * the buzkashi clip names Tajikistan, because that is where it was
 * filmed; the two American government films are labelled as official
 * portraits of their moment, and the Indian Diplomacy pair as the
 * Indian foreign ministry's own telling of the friendship.
 */
const WHOLE = { en: 'The whole film', fa: 'فیلم کامل', ps: 'بشپړ فلم' };
const part = (n: number, of: number) => ({
  en: `Part ${n} of ${of}`,
  fa: `بخش ${n} از ${of}`,
  ps: `برخه ${n} له ${of} څخه`,
});

export const FILMS: FilmItem[] = [
  {
    slug: 'voyage-1928',
    title: {
      en: 'Voyage en Afghanistan',
      fa: 'سفر در افغانستان',
      ps: 'په افغانستان کې سفر',
    },
    year: '1928',
    maker: 'Frédéric Gadmer',
    duration: 1920.9,
    twin: {
      en: "32 minutes of 1928: Ghazni, Kandahar and Kabul filmed by a French expedition — among the earliest journeys of Afghanistan on film.",
      fa: '۳۲ دقیقه از ۱۹۲۸: غزنی، قندهار و کابل فیلم‌شده توسط یک هیئت فرانسوی — از نخستین سفرهای فیلم‌شدهٔ افغانستان.',
      ps: 'د ۱۹۲۸ کال ۳۲ دقیقې: غزني، کندهار او کابل د یوه فرانسوي پلاوي په کامره کې — په فلم کې د افغانستان له لومړنیو سفرونو څخه.',
    },
    caption: {
      en: 'Filmed from July to October 1928 by Frédéric Gadmer, cameraman of a French railway-study mission (the Clemenceau mission). Shown here in two parts.',
      fa: 'این فیلم را فردریک گادمر، فیلم‌بردار یک هیئت فرانسویِ مطالعهٔ راه‌آهن (هیئت کلمانسو)، از جولای تا اکتبر ۱۹۲۸ گرفته است. در اینجا در دو بخش پیشکش می‌شود.',
      ps: 'دا فلم فردریک ګادمر، د رېل پټلۍ د مطالعې د یوه فرانسوي پلاوي (کلېمانسو پلاوي) فلم اخیستونکي، د ۱۹۲۸ کال له جولای تر اکتوبره اخیستی دی. دلته په دوو برخو کې وړاندې کېږي.',
    },
    rights: 'CC BY-SA 4.0 — Frédéric Gadmer, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Frédéric Gadmer',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Voyage_en_Afghanistan_-_AI13626.webm',
    },
    parts: [
      { label: part(1, 2), file: 'films/voyage-1928/part-1.mp4', poster: 'films/voyage-1928/poster-1.webp', duration: 960.5, mb: 18.6 },
      { label: part(2, 2), file: 'films/voyage-1928/part-2.mp4', poster: 'films/voyage-1928/poster-2.webp', duration: 960.4, mb: 18.7 },
    ],
  },
  {
    slug: 'like-eagles',
    title: {
      en: 'Like Eagles — مانند عقاب',
      fa: 'مانند عقاب',
      ps: 'د عقاب په څېر',
    },
    year: '1964',
    maker: 'Faiz Mohammad Khairzada',
    duration: 4773.2,
    twin: {
      en: "A Paghman girl, one wish — Kabul's independence jashn: the first feature film shot entirely in Afghanistan.",
      fa: 'یک دختر از پغمان و یک آرزو — جشن استقلال کابل: نخستین فیلم داستانی‌ای که سراسر در افغانستان فیلم شد.',
      ps: 'له پغمانه یوه نجلۍ او یوه هیله — د کابل د خپلواکۍ جشن: لومړنی داستاني فلم چې ټول په افغانستان کې جوړ شو.',
    },
    caption: {
      en: "Directed by Faiz Mohammad Khairzada; the Kabul Times announced it in October 1964. Shahla's story is woven through real footage of the 1963 independence celebrations. Shown here in five parts. A few later sources date it some years on; the 1964 announcement is contemporary.",
      fa: 'کارگردان: فیض‌محمد خیرزاده؛ روزنامهٔ کابل تایمز در اکتبر ۱۹۶۴ از آن خبر داد. داستان شهلا با تصاویر واقعی جشن استقلال ۱۹۶۳ بافته شده است. در پنج بخش پیشکش می‌شود؛ چند منبعِ پسین آن را چند سال دیرتر می‌دانند، اما خبر ۱۹۶۴ هم‌زمان با خود فیلم است.',
      ps: 'ډایرکټر یې فیض محمد خیرزاده دی؛ کابل ټایمز د ۱۹۶۴ په اکتوبر کې د هغه خبر ورکړ. د شهلا کیسه د ۱۹۶۳ د خپلواکۍ د جشن له اصلي انځورونو سره اوبدل شوې ده. په پنځو برخو کې وړاندې کېږي؛ ځینې وروستۍ سرچینې یې څو کاله وروسته بولي، خو د ۱۹۶۴ خبر له فلم سره هممهاله دی.',
    },
    rights: 'Public domain — an Afghan audiovisual work published more than 50 years ago, as stated on its Wikimedia Commons page. Transcoded to MP4 for the web.',
    credit: {
      author: 'Faiz Mohammad Khairzada',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:FIRST_AFGHAN_MOVIE_%D9%85%D8%A7%D9%86%D9%86%D8%AF_%D8%B9%D9%82%D8%A7%D8%A8_%22Like_Eagles%22.webm',
    },
    parts: [
      { label: part(1, 5), file: 'films/like-eagles/part-1.mp4', poster: 'films/like-eagles/poster-1.webp', duration: 955.0, mb: 24.4 },
      { label: part(2, 5), file: 'films/like-eagles/part-2.mp4', poster: 'films/like-eagles/poster-2.webp', duration: 955.0, mb: 24.4 },
      { label: part(3, 5), file: 'films/like-eagles/part-3.mp4', poster: 'films/like-eagles/poster-3.webp', duration: 955.0, mb: 24.6 },
      { label: part(4, 5), file: 'films/like-eagles/part-4.mp4', poster: 'films/like-eagles/poster-4.webp', duration: 955.0, mb: 24.5 },
      { label: part(5, 5), file: 'films/like-eagles/part-5.mp4', poster: 'films/like-eagles/poster-5.webp', duration: 953.2, mb: 24.3 },
    ],
  },
  {
    slug: 'afghanistan-nara',
    title: {
      en: 'Afghanistan — the Newsreel',
      fa: 'افغانستان — نشریهٔ تصویری',
      ps: 'افغانستان — خبري فلم',
    },
    year: '1973',
    maker: 'National Archives (United States)',
    duration: 649.5,
    twin: {
      en: "11 minutes, 1973: an American archive newsreel tours the country's land, history, faith and streets.",
      fa: '۱۱ دقیقه از ۱۹۷۳: یک نشریهٔ تصویری آمریکایی از بایگانی ملی، سرزمین، تاریخ، دین و کوچه‌های کشور را می‌گردد.',
      ps: 'د ۱۹۷۳ کال ۱۱ دقیقې: د امریکا د ملي ارشیف یوه خبري ټوټه د هېواد ځمکه، تاریخ، دین او کوڅې ګرځوي.',
    },
    caption: {
      en: "A United States government newsreel held by the US National Archives (ARC 1601463): America's official portrait of Afghanistan in 1973 — watch it as one.",
      fa: 'یک نشریهٔ تصویری حکومت ایالات متحده، نگهداری‌شده در بایگانی ملی آمریکا (ARC 1601463): تصویر رسمی آمریکا از افغانستان در ۱۹۷۳ — با همین چشم باید دیده شود.',
      ps: 'د امریکا د حکومت یوه خبري ټوټه، چې د امریکا په ملي ارشیف کې ساتل کېږي (ARC 1601463): په ۱۹۷۳ کې د افغانستان رسمي امریکایي انځور — په همدې سترګه یې وګورئ.',
    },
    rights: 'Public domain — a work of the United States federal government (National Archives), via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'National Archives',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Afghanistan.ogv',
    },
    parts: [
      { label: WHOLE, file: 'films/afghanistan-nara/film.mp4', poster: 'films/afghanistan-nara/poster.webp', duration: 649.5, mb: 24.3 },
    ],
  },
  {
    slug: 'bazar',
    title: {
      en: 'The Afghan Bazaar',
      fa: 'بازار افغان',
      ps: 'افغان بازار',
    },
    year: '1976',
    maker: 'Stanisław Ubermanowicz',
    duration: 459.8,
    twin: {
      en: 'One bazaar, whole: animal markets, carpet sellers, potters, kebab smoke and a tea house — filmed in 1976.',
      fa: 'یک بازار، به تمامی: بازار حیوانات، قالین‌فروشان، کوزه‌گران، دود کباب و یک چای‌خانه — فیلم‌شده در ۱۹۷۶.',
      ps: 'یو بازار، په بشپړ ډول: د څارویو بازار، غالۍ پلورونکي، کلالان، د کباب لوګی او یوه چایخانه — په ۱۹۷۶ کې اخیستل شوی.',
    },
    caption: {
      en: 'Filmed by Stanisław Ubermanowicz with the Polish Ethnological Expedition; the sound was recorded by Danuta Penkala-Gawęcka, Andrzej Ananicz, Marek Bero and Marek Gawęcki.',
      fa: 'فیلم‌برداری: ستانیسلاو اوبرمانوویچ، با هیئت مردم‌شناسی پولند؛ صدا از دانوتا پنکالا-گاوینتسکا، آندژی آنانیتش، مارک برو و مارک گاوینتسکی.',
      ps: 'فلم اخیستنه: ستانیسلاو اوبرمانوویچ، د پولنډ د ولس پوهنې له پلاوي سره؛ غږ یې دانوتا پنکالا-ګاوینڅکا، اندرې انانیچ، مارک بېرو او مارک ګاویڅکي ثبت کړی دی.',
    },
    rights: 'CC BY 4.0 — Stanisław Ubermanowicz, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Stanisław Ubermanowicz',
      license: 'CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Film_Afganski_bazar.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/bazar/film.mp4', poster: 'films/bazar/poster.webp', duration: 459.8, mb: 22.9 },
    ],
  },
  {
    slug: 'afghanistan-1982',
    title: {
      en: 'Afghanistan — The Struggle for Freedom Continues',
      fa: 'افغانستان — مبارزه برای آزادی ادامه دارد',
      ps: 'افغانستان — د ازادۍ مبارزه روانه ده',
    },
    year: '1982',
    maker: 'US Information Agency',
    duration: 2828.8,
    twin: {
      en: "47 minutes of war: America's information agency films the Soviet war in Afghanistan, in 1982.",
      fa: '۴۷ دقیقه از جنگ: ادارهٔ اطلاعات آمریکا جنگ شوروی در افغانستان را در ۱۹۸۲ فیلم می‌کند.',
      ps: 'د جګړې ۴۷ دقیقې: د امریکا د اطلاعاتو اداره په ۱۹۸۲ کې په افغانستان کې د شوروي جګړه فلموي.',
    },
    caption: {
      en: "Made by the US Information Agency at the height of the Soviet war — an American government film of its moment, not a neutral record. This copy is C-SPAN's Reel America broadcast of the archive film; the broadcaster's marks sit in its corners. Shown here in three parts.",
      fa: 'ساختهٔ ادارهٔ اطلاعات آمریکا در اوج جنگ شوروی — فیلم حکومت آمریکا در زمان خودش، نه یک سند بی‌طرف. این نسخه، پخش «ریل امریکا»ی شبکهٔ C-SPAN از فیلم بایگانی است؛ نشانه‌های شبکه در گوشه‌هایش دیده می‌شود. در سه بخش پیشکش می‌شود.',
      ps: 'د شوروي جګړې په اوج کې د امریکا د اطلاعاتو ادارې جوړ کړی — د خپل وخت د امریکا د حکومت فلم، بې پلوه سند نه دی. دا کاپي د C-SPAN د «ریل امریکا» خپرونه ده؛ د شبکې نښې یې په کونجونو کې ښکاري. په درېیو برخو کې وړاندې کېږي.',
    },
    rights: 'Public domain — a work of the US Information Agency, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'US Information Agency',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Afghanistan_1982_The_Struggle_for_Freedom_Continues.webm',
    },
    parts: [
      { label: part(1, 3), file: 'films/afghanistan-1982/part-1.mp4', poster: 'films/afghanistan-1982/poster-1.webp', duration: 943.0, mb: 24.4 },
      { label: part(2, 3), file: 'films/afghanistan-1982/part-2.mp4', poster: 'films/afghanistan-1982/poster-2.webp', duration: 943.0, mb: 24.4 },
      { label: part(3, 3), file: 'films/afghanistan-1982/part-3.mp4', poster: 'films/afghanistan-1982/poster-3.webp', duration: 942.8, mb: 24.4 },
    ],
  },
  {
    slug: 'kites',
    title: {
      en: 'Kites over Kabul',
      fa: 'کاغذپران‌ها بر فراز کابل',
      ps: 'د کابل پر سر کاغذبادونه',
    },
    year: '2006',
    maker: 'Didiervberghe',
    duration: 22.2,
    twin: {
      en: '22 seconds of evening: a kite party near the Kabul stadium, early 2006.',
      fa: '۲۲ ثانیه از یک شامگاه: جشن کاغذپران‌بازی نزدیک ورزشگاه کابل، اوایل ۲۰۰۶.',
      ps: 'د یوه ماښام ۲۲ ثانیې: د کابل لوبغالي ته نږدې د کاغذبادونو مېله، د ۲۰۰۶ په لومړیو کې.',
    },
    caption: {
      en: 'Filmed by Didiervberghe near the stadium in Kabul in early 2006, as the sun goes down.',
      fa: 'فیلم‌برداری دیدیه‌وبرگه، نزدیک ورزشگاه کابل، اوایل ۲۰۰۶، هنگام غروب.',
      ps: 'د دیدیه وبرګه فلم، د کابل لوبغالي ته نږدې، د ۲۰۰۶ په لومړیو کې، د لمر لوېدو پر مهال.',
    },
    rights: 'CC BY 3.0 — Didiervberghe, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Didiervberghe',
      license: 'CC BY 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Kabul_kites_at_night.ogv',
    },
    parts: [
      { label: WHOLE, file: 'films/kites/film.mp4', poster: 'films/kites/poster.webp', duration: 22.2, mb: 1.3 },
    ],
  },
  {
    slug: 'tortillas',
    title: {
      en: 'Naan from the Tandoor — Mazar-i-Sharif',
      fa: 'نان از تنور — مزار شریف',
      ps: 'له تنوره نان — مزار شریف',
    },
    year: '2008',
    maker: 'Viktor Pinchuk',
    duration: 11.3,
    twin: {
      en: '11 seconds inside a Mazar-i-Sharif bakery: naan coming hot from the clay oven.',
      fa: '۱۱ ثانیه در یک نانوایی مزار شریف: نان گرم از تنور گلی بیرون می‌آید.',
      ps: 'د مزار شریف په یوه نانوايي کې ۱۱ ثانیې: ګرم نان له خټین تنور څخه راوځي.',
    },
    caption: {
      en: "A bakery in Mazar-i-Sharif in 2008, filmed by the traveller Viktor Pinchuk. The Commons file is named 'Afghan tortillas' — the bread is naan.",
      fa: 'یک نانوایی در مزار شریف در ۲۰۰۸، فیلم‌شده توسط جهانگرد ویکتور پینچوک. نام فایل در کامنز «تورتیلای افغانی» است — اما این نان، نان است.',
      ps: 'په ۲۰۰۸ کې په مزار شریف کې یوه نانوايي، چې سیلاني ویکتور پینچوک اخیستې ده. په کامنز کې د فایل نوم «افغان تورتیلا» دی — خو دا ډوډۍ نان دی.',
    },
    rights: 'CC BY-SA 4.0 — Viktor Pinchuk, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Viktor Pinchuk',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Afghan_tortillas.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/tortillas/film.mp4', poster: 'films/tortillas/poster.webp', duration: 11.3, mb: 1.7 },
    ],
  },
  {
    slug: 'bakery-kabul',
    title: {
      en: 'A Kabul Bakery',
      fa: 'یک نانوایی در کابل',
      ps: 'په کابل کې یوه نانوايي',
    },
    year: '2008',
    maker: 'Viktor Pinchuk',
    duration: 8.0,
    twin: {
      en: "8 seconds, 2008: Kabul bakers stack the morning's naan.",
      fa: '۸ ثانیه از ۲۰۰۸: نانوایان کابل نان صبح را روی هم می‌چینند.',
      ps: 'د ۲۰۰۸ کال ۸ ثانیې: د کابل نانوایان د سهار نان سره انباروي.',
    },
    caption: {
      en: 'Inside a Kabul bakery in 2008, filmed by Viktor Pinchuk.',
      fa: 'درون یک نانوایی کابل در ۲۰۰۸، فیلم‌شده توسط ویکتور پینچوک.',
      ps: 'په ۲۰۰۸ کې د کابل د یوې نانوايي دننه، ویکتور پینچوک اخیستی دی.',
    },
    rights: 'CC BY-SA 4.0 — Viktor Pinchuk, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Viktor Pinchuk',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Bakery.ogv',
    },
    parts: [
      { label: WHOLE, file: 'films/bakery-kabul/film.mp4', poster: 'films/bakery-kabul/poster.webp', duration: 8.0, mb: 1.7 },
    ],
  },
  {
    slug: 'humsaye',
    title: {
      en: 'Humsaye — Two Nations, Two Neighbours',
      fa: 'همسایه — دو ملت، دو همسایه',
      ps: 'همسایه — دو ملتونه، دو ګاونډیان',
    },
    year: '2010',
    maker: 'Indian Diplomacy',
    duration: 584.9,
    twin: {
      en: 'Two ancient cultures, one road: the Afghans who made India home, and the friendship that holds them.',
      fa: 'دو فرهنگ کهن، یک راه: افغان‌هایی که هند را خانه ساختند و دوستی‌ای که آنان را نگه داشته است.',
      ps: 'دوه لرغوني کلتورونه، یوه لاره: هغه افغانان چې هند یې کور وګرځاوه او هغه دوستي چې دوی یې ساتلي دي.',
    },
    caption: {
      en: "A film by Indian Diplomacy, the Indian foreign ministry's channel (2010), about the centuries of people-to-people ties between Afghanistan and India — the Indian government's own portrait of the friendship.",
      fa: 'فیلمی از «دیپلماسی هند»، کانال وزارت خارجهٔ هند (۲۰۱۰)، دربارهٔ سده‌ها پیوند مردمی میان افغانستان و هند — تصویر حکومت هند از این دوستی.',
      ps: 'د «هندي ډیپلوماسۍ» فلم، د هند د بهرنیو چارو وزارت کانال (۲۰۱۰)، د افغانستان او هند ترمنځ د پېړیو د ولسي اړیکو په اړه — د دې دوستۍ هندي حکومتي انځور.',
    },
    rights: 'CC BY 3.0 — Indian Diplomacy, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Indian Diplomacy',
      license: 'CC BY 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Humsaye-_Two_Nations,_Two_Neighbours.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/humsaye/film.mp4', poster: 'films/humsaye/poster.webp', duration: 584.9, mb: 24.0 },
    ],
  },
  {
    slug: 'buzkashi',
    title: {
      en: 'Buzkashi — Twelve Seconds',
      fa: 'بزکشی — دوازده ثانیه',
      ps: 'بزکښي — دولس ثانیې',
    },
    year: '2014',
    maker: 'griffhome (Flickr)',
    duration: 11.9,
    twin: {
      en: "12 seconds of thunder: horsemen fight for the carcass in buzkashi, the game of the northern plains.",
      fa: '۱۲ ثانیه از غرش: سوارکاران در بزکشی بر سر لاشه می‌جنگند — بازی دشت‌های شمال.',
      ps: 'د تندر ۱۲ ثانیې: سپاره په بزکښۍ کې د مړه څاروي پر سر جنګېږي — د شمالي دښتو لوبه.',
    },
    caption: {
      en: 'Honest label: this clip was filmed across the border in Tajikistan, not Afghanistan — the same game, played the same way. Shared on Flickr by griffhome; on Wikimedia Commons since 2014. No freely licensed buzkashi film shot in Afghanistan has been found yet.',
      fa: 'برچسب صادقانه: این کلیپ آن‌سوی مرز، در تاجیکستان فیلم شده است، نه در افغانستان — همان بازی، با همان شیوه. گریف‌هوم آن را در فلیکر گذاشته؛ از ۲۰۱۴ در کامنز است. هنوز فیلمی آزاد از بزکشیِ فیلم‌شده در افغانستان پیدا نشده است.',
      ps: 'رښتینی نښان: دا کلیپ له پولې ها خوا په تاجکستان کې اخیستل شوی، نه په افغانستان کې — هماغه لوبه، په هماغه ډول. ګریفهوم په فلیکر کې خپور کړی؛ له ۲۰۱۴ راهیسې په کامنز کې دی. تر اوسه د افغانستان دننه اخیستل شوی وړیا بزکښي فلم نه دی موندل شوی.',
    },
    rights: 'CC BY-SA 2.0 — griffhome (Flickr), via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'griffhome',
      license: 'CC BY-SA 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Buzkashi_-_45_Flickr_-_Fotosharing.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/buzkashi/film.mp4', poster: 'films/buzkashi/poster.webp', duration: 11.9, mb: 3.2 },
    ],
  },
  {
    slug: 'river-wakhan',
    title: {
      en: 'River Crossing — the Wakhan',
      fa: 'گذر از رودخانه — واخان',
      ps: 'له سینده تېرېدل — واخان',
    },
    year: '2018',
    maker: 'Benoît Vicart',
    duration: 25.0,
    twin: {
      en: '25 seconds, no bridge: a Wakhan river taken head-on, water over the wheels.',
      fa: '۲۵ ثانیه، بی‌پل: رودخانه‌ای در واخان روبه‌رو گرفته می‌شود، آب از چرخ‌ها می‌گذرد.',
      ps: '۲۵ ثانیې، بې پله: د واخان یو سیند مخامخ نیول کېږي، اوبه له ټایرونو تېرېږي.',
    },
    caption: {
      en: 'Filmed by Benoît Vicart in the Wakhan Corridor on 16 August 2018, from inside the vehicle.',
      fa: 'فیلم‌برداری بنوآ ویکار در کریدور واخان، ۱۶ اگست ۲۰۱۸، از درون موتر.',
      ps: 'د بنوا ویکار فلم، د واخان په دهلېز کې، د ۲۰۱۸ د اګست په ۱۶مه، د موټر له دننه.',
    },
    rights: 'CC0 — Benoît Vicart dedicated this film to the public domain, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Benoît Vicart',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:River_crossing_wakhan.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/river-wakhan/film.mp4', poster: 'films/river-wakhan/poster.webp', duration: 25.0, mb: 13.2 },
    ],
  },
  {
    slug: 'driving-wakhan',
    title: {
      en: 'The Wakhan Road',
      fa: 'راه واخان',
      ps: 'د واخان لاره',
    },
    year: '2018',
    maker: 'Benoît Vicart',
    duration: 15.1,
    twin: {
      en: '15 seconds of gravel and dust: driving the Wakhan Corridor the way it really is.',
      fa: '۱۵ ثانیه از جغل و خاک: رانندگی در کریدور واخان، همان‌گونه که واقعاً هست.',
      ps: 'د جغل او خاورو ۱۵ ثانیې: د واخان په دهلېز کې موټر چلول، لکه څنګه چې په رښتیا دی.',
    },
    caption: {
      en: 'Filmed by Benoît Vicart in the Wakhan Corridor on 13 August 2018.',
      fa: 'فیلم‌برداری بنوآ ویکار در کریدور واخان، ۱۳ اگست ۲۰۱۸.',
      ps: 'د بنوا ویکار فلم، د واخان په دهلېز کې، د ۲۰۱۸ د اګست په ۱۳مه.',
    },
    rights: 'CC0 — Benoît Vicart dedicated this film to the public domain, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Benoît Vicart',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Driving_Wakhan.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/driving-wakhan/film.mp4', poster: 'films/driving-wakhan/poster.webp', duration: 15.1, mb: 8.1 },
    ],
  },
  {
    slug: 'friends-forever',
    title: {
      en: 'Friends Across Forever',
      fa: 'دوستان برای همیشه',
      ps: 'د تل لپاره ملګري',
    },
    year: '2018',
    maker: 'Indian Diplomacy',
    duration: 686.4,
    twin: {
      en: 'Cricket as a home ground: Afghan players in India, and the families who followed them there.',
      fa: 'کریکت به‌مثابهٔ خانه: بازیکنان افغان در هند و خانواده‌هایی که دنبال آنان رفتند.',
      ps: 'کرکټ د کور په توګه: په هند کې افغان لوبغاړي او هغه کورنۍ چې ورپسې ولاړې.',
    },
    caption: {
      en: "A film by Indian Diplomacy, the Indian foreign ministry's channel (2018), told through the Afghan cricket team — whose home ground was in India — and Afghan residents of Delhi.",
      fa: 'فیلمی از «دیپلماسی هند»، کانال وزارت خارجهٔ هند (۲۰۱۸)، از زبان تیم کریکت افغانستان — که میدان خانگی‌اش در هند بود — و افغان‌های مقیم دهلی.',
      ps: 'د «هندي ډیپلوماسۍ» فلم، د هند د بهرنیو چارو وزارت کانال (۲۰۱۸)، د افغانستان د کرکټ لوبډلې له خولې — چې کورنی میدان یې په هند کې و — او په ډیلي کې مېشت افغانان.',
    },
    rights: 'CC BY 3.0 — Indian Diplomacy, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Indian Diplomacy',
      license: 'CC BY 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Friends_Across_Forever.webm',
    },
    parts: [
      { label: WHOLE, file: 'films/friends-forever/film.mp4', poster: 'films/friends-forever/poster.webp', duration: 686.4, mb: 23.1 },
    ],
  },
  {
    slug: 'kabul-trash',
    title: {
      en: "Kabul — the Men Who Sort the Waste",
      fa: 'کابل — مردانی که زباله را جدا می‌کنند',
      ps: 'کابل — هغه سړي چې کثافات جلا کوي',
    },
    year: '2018',
    maker: 'Voice of America',
    duration: 44.2,
    twin: {
      en: '44 seconds, 2018: men and boys in Kabul earn a living from what the city throws away.',
      fa: '۴۴ ثانیه از ۲۰۱۸: مردان و پسران کابل از آنچه شهر دور می‌اندازد، روزی می‌سازند.',
      ps: 'د ۲۰۱۸ کال ۴۴ ثانیې: د کابل سړي او هلکان له هغه څه ژوند جوړوي چې ښار یې غورځوي.',
    },
    caption: {
      en: 'Voice of America footage from Kabul, published in 2018: waste pickers sorting the neighbourhood dumps for leftovers and recyclable materials.',
      fa: 'تصاویر صدای آمریکا از کابل، نشرشده در ۲۰۱۸: زباله‌گردانی که انبارهای زبالهٔ محله‌ها را برای پس‌مانده و مواد بازیافتی جدا می‌کنند.',
      ps: 'د امریکا غږ انځورونه له کابله، په ۲۰۱۸ کې خپاره شوي: کثافات ټولوونکي د ګاونډونو ډېرانونه د پاتې شونو او بیا کارېدونکو توکو لپاره جلا کوي.',
    },
    rights: 'Public domain — Voice of America, via Wikimedia Commons. Transcoded to MP4 for the web.',
    credit: {
      author: 'Voice of America',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Poor_men_and_children_scavenge_the_trash_dumps_of_Kabul%27s_neighborhoods_for_leftovers_and_recyclable_materials..webm',
    },
    parts: [
      { label: WHOLE, file: 'films/kabul-trash/film.mp4', poster: 'films/kabul-trash/poster.webp', duration: 44.2, mb: 8.9 },
    ],
  },
];
