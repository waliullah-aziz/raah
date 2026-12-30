// «About Afghanistan» — story bodies, People door.
// Facts verified in library-research/04-customs.md and
// 06-peoples.md. Gul-e Surkh is written historically, per the
// research file's editorial caution.
import type { StoryBody } from './types';
import { worldMedia } from './config';
import { ATTAN_CLIP } from './media';

const P = (author: string, license: string, page: string) => ({ author, license, page });

export const PEOPLE_STORIES: StoryBody[] = [
  {
    slug: 'buzkashi',
    sections: [
      {
        heading: { en: 'One carcass, a storm of horses', fa: 'یک لاشه، طوفانی از اسب‌ها', ps: 'یو مړ څاروی، د اسونو توپان' },
        body: [
          {
            en: 'Dozens of horsemen — in the free-for-all tudabarai form, sometimes hundreds — thunder out of a mounted scrum fighting for one thing: a headless goat or calf carcass weighing up to 50 kilos. That is buzkashi — “goat-pulling” — Afghanistan’s national sport.',
            fa: 'ده‌ها سوارکار — و در شکل آزاد تودبره‌ای گاهی صدها تن — از ازدحامی سواره بیرون می‌تازند و بر سر یک چیز می‌جنگند: لاشهٔ بی‌سر بز یا گوساله‌ای تا ۵۰ کیلو. این بزکشی است — «کشیدن بز» — ورزش ملی افغانستان.',
            ps: 'لسګونه سپاره — او په ازاد تودبره‌یي ډول کې کله سلګونه — له یوه سپاره ګڼه ګوڼه څخه راوځي او د یوه شي لپاره جنګېږي: د وزې یا خوسکي بې سره مړ څاروی چې تر ۵۰ کیلو پورې وي. دا بزکشي ده — «د وزې کشول» — د افغانستان ملي لوبه.',
          },
          {
            en: 'A chapandaz — a master rider — must snatch the carcass from the dust at a gallop, carry it clear of every rival, and drop it inside the scoring circle. Encyclopaedia Britannica calls it one of the roughest games on Earth.',
            fa: 'چاپ‌انداز — سوارکار استاد — باید لاشه را در تاخت از خاک برباید، از همهٔ رقیبان بگذراند و در دایرهٔ امتیاز بیندازد. دانشنامهٔ بریتانیکا آن را از خشن‌ترین بازی‌های زمین می‌خواند.',
            ps: 'چاپ‌انداز — استاد سپور — باید مړ څاروی په ځغاست کې له خاورو راواخلي، له ټولو سیالانو یې تېر کړي او د نمرو په کړۍ کې یې واچوي. د بریتانیکا پوهنغونډ هغه د ځمکې له تر ټولو سختو لوبو څخه بولي.',
          },
        ],
        image: {
          src: worldMedia('buzkashi/s2.webp'),
          credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Nowruz_Buzkashi_Match_in_Mazar_(5778806122).jpg'),
          caption: {
            en: 'A chapandaz drags the carcass clear of the pack — the Nowruz match outside Mazar-i-Sharif, 23 March 2011.',
            fa: 'چاپ‌اندازی لاشه را از ازدحام بیرون می‌کشد — مسابقهٔ نوروزی بیرون مزار شریف، ۲۳ مارچ ۲۰۱۱.',
            ps: 'یو چاپ‌انداز مړ څاروی له ګڼې ګوڼې باسي — د مزار شریف بهر د نوروز لوبه، د ۲۰۱۱ د مارچ ۲۳مه.',
          },
        },
      },
      {
        heading: { en: 'No teams, no shirts', fa: 'بدون تیم، بدون پیراهن یکدست', ps: 'بې ټیمونو، بې یو ډول کمیسونو' },
        body: [
          {
            en: 'In the old form there are no real teams: it is every rider for himself, on horses trained for years for this single game. Owners prize a buzkashi horse above almost anything they own.',
            fa: 'در شکل کهن تیم واقعی‌ای نیست: هر سوار برای خودش است، بر اسب‌هایی که سال‌ها برای همین یک بازی تربیت شده‌اند. مالکان اسب بزکشی را بیش از تقریباً هر دارایی خود عزیز می‌دارند.',
            ps: 'په پخواني ډول کې رښتینی ټیم نشته: هر سپور د ځان لپاره دی، پر هغو اسونو چې کلونه د همدې یوې لوبې لپاره روزل شوي دي. خاوندان د بزکشۍ اس تر نږدې هرې شتمنۍ ډېر ګران بولي.',
          },
          {
            en: 'A master chapandaz is usually in his forties. Strength matters — but reading the storm matters more: knowing the half-second when the scrum will break.',
            fa: 'چاپ‌انداز استاد معمولاً در چهل‌وچند سالگی است. نیرو مهم است — اما خواندن طوفان مهم‌تر: دانستن آن نیم‌ثانیه که ازدحام خواهد شکست.',
            ps: 'استاد چاپ‌انداز معمولاً په څلوېښتو کلونو کې وي. ځواک مهم دی — خو د توپان لوستل ډېر مهم دي: د هغه نیمې ثانیې پېژندل چې ګڼه ګوڼه به ماتېږي.',
          },
        ],
        image: {
          src: worldMedia('buzkashi/s1.webp'),
          credit: P('Nasim Fekrat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Buzkashi,_national_sport.jpg'),
          caption: {
            en: 'Chapandaz riders at full stretch.',
            fa: 'سواران چاپ‌انداز در کشش کامل.',
            ps: 'چاپ‌انداز سپاره په بشپړ کش کې.',
          },
        },
      },
      {
        heading: { en: 'The heartland of the north', fa: 'قلب شمال', ps: 'د شمال زړه' },
        body: [
          {
            en: 'The game’s heartland is the north — Balkh, Kunduz, Badakhshan, Takhar — and its riders are Uzbek, Turkmen, Tajik, Pashtun, Hazara and Kyrgyz horsemen alike. Traditionally it is played on Fridays, and at festivals and weddings.',
            fa: 'قلب بازی شمال است — بلخ، کندز، بدخشان، تخار — و سوارکارانش ازبک، ترکمن، تاجیک، پشتون، هزاره و قرقیزند. سنتاً روزهای جمعه و در جشن‌ها و عروسی‌ها بازی می‌شود.',
            ps: 'د لوبې زړه شمال دی — بلخ، کندز، بدخشان، تخار — او سپاره یې اوزبک، ترکمن، تاجیک، پښتانه، هزاره او قرغیزان دي. په دودیز ډول د جمعې په ورځو او په جشنونو او ودونو کې لوبېږي.',
          },
          {
            en: 'For the Nowruz season, the plains outside Mazar-i-Sharif have historically filled with riders and crowds — buzkashi is the new year’s thunder after the tulips bloom.',
            fa: 'در فصل نوروز، دشت‌های بیرون مزار شریف در گذشته از سوارکار و جمعیت پر می‌شد — بزکشی غرش سال نوست پس از آن که لاله‌ها می‌شکوفند.',
            ps: 'د نوروز په موسم کې، د مزار شریف بهر ډاګونه په تېر کې له سپارو او خلکو ډکېدل — بزکشي د نوي کال غرش دی وروسته له هغه چې لاله ګلونه غوړېږي.',
          },
        ],
        image: {
          src: worldMedia('buzkashi/s3.webp'),
          credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Nowruz_Buzkashi_Match_in_Mazar_(5778804234).jpg'),
          caption: {
            en: 'A buzkashi match outside Mazar-i-Sharif in the Nowruz season, 23 March 2011.',
            fa: 'مسابقهٔ بزکشی بیرون مزار شریف در فصل نوروز، ۲۳ مارچ ۲۰۱۱.',
            ps: 'د مزار شریف بهر د بزکشۍ لوبه د نوروز په موسم کې، د ۲۰۱۱ د مارچ ۲۳مه.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('buzkashi/closer.webp'),
      credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Nowruz_Buzkashi_Match_in_Mazar_(5778260045).jpg'),
      caption: {
        en: 'The scrum at full gallop. A rider who lifts the carcass cleanly out of this storm earns the crowd’s roar.',
        fa: 'ازدحام در تاخت کامل. سوارکاری که لاشه را پاک از این طوفان بیرون بکشد، فریاد جمعیت را می‌برد.',
        ps: 'ګڼه ګوڼه په بشپړ ځغاست کې. هغه سپور چې مړ څاروی له دې توپان څخه پاک پورته کړي، د خلکو چیغې وړي.',
      },
    },
    facts: [
      {
        text: { en: 'The carcass at the game’s centre weighs up to 50 kilos — lifted from the ground at a gallop.', fa: 'لاشهٔ مرکز بازی تا ۵۰ کیلو وزن دارد — و در تاخت از زمین بلند می‌شود.', ps: 'د لوبې په مرکز کې مړ څاروی تر ۵۰ کیلو پورې وي — او په ځغاست کې له ځمکې پورته کېږي.' },
        source: 'Encyclopaedia Britannica — Buzkashi',
      },
      {
        text: { en: 'In the free-for-all tudabarai form, hundreds of riders may contest a single match.', fa: 'در شکل آزاد تودبره‌ای، صدها سوارکار می‌توانند در یک مسابقه شرکت کنند.', ps: 'په ازاد تودبره‌یي ډول کې، سلګونه سپاره په یوه لوبه کې سیالي کولی شي.' },
        source: 'Encyclopaedia Britannica — Buzkashi',
      },
      {
        text: { en: 'A master chapandaz is usually in his forties — experience reads the game better than strength.', fa: 'چاپ‌انداز استاد معمولاً در چهل‌وچند سالگی است — تجربه بازی را بهتر از نیرو می‌خواند.', ps: 'استاد چاپ‌انداز معمولاً په څلوېښتو کلونو کې وي — تجربه لوبه تر ځواک ښه لولي.' },
        source: 'Wikipedia — Buzkashi, citing ethnographic sources',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Buzkashi', url: 'https://www.britannica.com/sports/buzkashi' },
      { label: 'Wikipedia — Buzkashi', url: 'https://en.wikipedia.org/wiki/Buzkashi' },
    ],
    credits: [
      'Hero photograph: Gideon Tsang — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph: Nasim Fekrat — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section and closer photographs (the Nowruz match outside Mazar-i-Sharif, 2011): Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['nowruz', 'wakhan-kyrgyz', 'tillya-tepe'],
  },
  {
    slug: 'wakhan-kyrgyz',
    sections: [
      {
        heading: { en: 'The roof of the world', fa: 'بام جهان', ps: 'د نړۍ بام' },
        body: [
          {
            en: 'At the far end of the Wakhan corridor, where the Pamir, Karakoram and Hindu Kush collide, live the Afghan Kyrgyz — Sunni Muslim herders in round felt yurts, on pastures above 4,000 metres. Afghans call this land bam-e dunya: the roof of the world.',
            fa: 'در دورترین نقطهٔ کریدور واخان، جایی که پامیر، قراقورم و هندوکش به هم می‌رسند، قرقیزهای افغان می‌زیند — چوپانان مسلمان سنی در یورت‌های گرد نمدی، بر چراگاه‌هایی بالای ۴٬۰۰۰ متر. افغان‌ها این سرزمین را بام دنیا می‌خوانند.',
            ps: 'د واخان د دهلېز په تر ټولو لرې څنډه کې، هلته چې پامیر، قراقرم او هندوکش سره ټکر کوي، افغان قرغیزان اوسېږي — سني مسلمان شپانه په ګردو نمتي یورټونو کې، له ۴٬۰۰۰ مترو لوړو څړځایونو کې. افغانان دا ځمکه بام دنیا بولي.',
          },
          {
            en: 'The Afghanistan Analysts Network estimates only about 1,500–2,000 Kyrgyz remain — among the smallest and most remote peoples in the country, and among the highest permanent homes on Earth.',
            fa: 'شبکهٔ تحلیلگران افغانستان برآورد می‌کند تنها نزدیک به ۱٬۵۰۰ تا ۲٬۰۰۰ قرقیز مانده‌اند — از خوردترین و دورافتاده‌ترین مردم کشور، و از بلندترین خانه‌های دائمی زمین.',
            ps: 'د افغانستان د شنونکو شبکه اټکل کوي چې یوازې شاوخوا ۱٬۵۰۰ تر ۲٬۰۰۰ قرغیزان پاتې دي — د هېواد له تر ټولو کوچنیو او لرې ولسونو څخه، او د ځمکې له تر ټولو لوړو دایمي کورونو څخه.',
          },
        ],
        image: {
          src: worldMedia('wakhan-kyrgyz/s-road.webp'),
          credit: P('Hans Birger Nilsen', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Into_the_Wakhan_Valley_(2)_(32220490272).jpg'),
          caption: {
            en: 'The road east through the Wakhan corridor — the valley at whose high end the Kyrgyz live.',
            fa: 'جادهٔ شرقی از میان کریدور واخان — دره‌ای که قرقیزها در انتهای بلندش می‌زیند.',
            ps: 'د واخان د دهلېز ختیځ سړک — هغه دره چې قرغیزان یې په لوړه څنډه کې اوسېږي.',
          },
        },
      },
      {
        heading: { en: 'A life of livestock', fa: 'زندگی‌ای از دام', ps: 'د څارویو ژوند' },
        body: [
          {
            en: 'Nothing is farmed here. Life is livestock — yaks, sheep, goats — moved between winter and summer pastures in a rhythm called vertical nomadism, and barter with the travelling traders who reach the camps.',
            fa: 'اینجا چیزی کشت نمی‌شود. زندگی دام است — یاک، گوسفند و بز — که میان چراگاه‌های زمستانی و تابستانی در ریتمی به نام کوچ عمودی جابه‌جا می‌شود، و دادوستد با تاجران سیاری که به اردوگاه‌ها می‌رسند.',
            ps: 'دلته هېڅ نه کرل کېږي. ژوند څاروي دي — یاکان، پسونه او وزې — چې د ژمي او اوړي د څړځایونو ترمنځ په هغه ریتم کې خوځېږي چې عمودي کوچ ورته ویل کېږي، او له هغو ګرځنده سوداګرو سره راکړه ورکړه چې کمپونو ته رسېږي.',
          },
          {
            en: 'Winter lasts six months. Temperatures fall to −40°C. The nearest road, doctor or bazaar is days away on horseback.',
            fa: 'زمستان شش ماه طول می‌کشد. دما تا منفی ۴۰ درجه می‌افتد. نزدیک‌ترین جاده، داکتر یا بازار روزها راه با اسب دور است.',
            ps: 'ژمی شپږ میاشتې دوام کوي. تودوخه تر −۴۰ درجو پورې لوېږي. تر ټولو نږدې سړک، ډاکټر یا بازار په اسونو ورځې لرې دی.',
          },
        ],
        image: {
          src: worldMedia('wakhan-kyrgyz/s1.webp'),
          credit: P('Benpaarmann', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Wakhan_Corridor.jpg'),
          caption: {
            en: 'The Wakhan Corridor — the Kyrgyz live at its far, high end.',
            fa: 'کریدور واخان — قرقیزها در انتهای دور و بلند آن می‌زیند.',
            ps: 'د واخان دهلېز — قرغیزان یې په لرې، لوړه څنډه کې اوسېږي.',
          },
        },
      },
      {
        heading: { en: 'Cut off by history', fa: 'بریده‌شده با تاریخ', ps: 'د تاریخ لخوا پرې شوي' },
        body: [
          {
            en: 'The Kyrgyz were cut off by borders. Their seasonal migration routes once crossed into Russian and Chinese territory; when those borders closed — after 1917, and again after 1949 — the herders on the Afghan side were left on the roof of the world.',
            fa: 'قرقیزها با مرزها بریده شدند. راه‌های کوچ فصلی‌شان روزگاری به خاک روسیه و چین می‌رسید؛ وقتی آن مرزها بسته شد — پس از ۱۹۱۷ و دوباره پس از ۱۹۴۹ — چوپانان سوی افغان بر بام جهان ماندند.',
            ps: 'قرغیزان د پولو لخوا پرې شول. د هغوی موسمي کوچ لارې یو وخت د روسیې او چین خاورې ته رسېدلې؛ کله چې هغه پولې وتړل شوې — له ۱۹۱۷ وروسته، او بیا له ۱۹۴۹ وروسته — د افغان لوري شپانه د نړۍ پر بام پاتې شول.',
          },
          {
            en: 'Travellers describe them as perhaps the most isolated high-altitude community on the planet. They endure — in yurts, with yaks, at the end of the last road in Afghanistan.',
            fa: 'مسافران آن‌ها را شاید منزوی‌ترین جامعهٔ بلندکوهی سیاره می‌خوانند. آن‌ها پایداری می‌کنند — در یورت‌ها، با یاک‌ها، در پایان آخرین جادهٔ افغانستان.',
            ps: 'مسافر هغوی کېدای شي د سیارې تر ټولو ګوښه لوړه ټولنه بولي. هغوی دوام کوي — په یورټونو کې، له یاکانو سره، د افغانستان د وروستي سړک په پای کې.',
          },
        ],
        image: {
          src: worldMedia('wakhan-kyrgyz/s3.webp'),
          credit: P('Internet Archive Book Images', 'No restrictions', 'https://commons.wikimedia.org/wiki/File:View_Across_Lake_Chakmaktin_Towards_Ak-Tash,_Little_Pamir.jpg'),
          caption: {
            en: 'Lake Chakmaktyn in the Little Pamir, looking towards Ak-Tash near the Chinese frontier, 1912 — the land and its remoteness, in the last years before the border closed.',
            fa: 'دریاچهٔ چقمقتین در پامیر کوچک، رو به آق‌تاش نزدیک مرز چین، ۱۹۱۲ — سرزمین و دورافتادگی‌اش، در واپسین سال‌ها پیش از بسته‌شدن مرز.',
            ps: 'د کوچني پامیر چقمقتین جهیل، د چین پولې ته نږدې آق تاش ته مخامخ، ۱۹۱۲ — ځمکه او لرې والي یې، د پولې له تړل کېدو دمخه په وروستیو کلونو کې.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('wakhan-kyrgyz/closer.webp'),
      credit: P('Hans Birger Nilsen', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Into_the_Wakhan_Valley_(2)_(32220490272).jpg'),
      caption: {
        en: 'Into the Wakhan valley. The Kyrgyz pastures lie beyond these ridges, higher than the clouds spend most of their time.',
        fa: 'به سوی درهٔ واخان. چراگاه‌های قرقیزها پشت این پشته‌هاست، بالاتر از آنجا که ابرها بیشتر وقتشان را می‌گذرانند.',
        ps: 'د واخان درې ته. د قرغیزانو څړځایونه د دې غرونو شاته دي، تر هغه ځایه لوړ چې ورېځې خپل ډېر وخت تېروي.',
      },
    },
    facts: [
      {
        text: { en: 'An estimated 1,500–2,000 Afghan Kyrgyz live in the Little and Great Pamir.', fa: 'برآورد می‌شود ۱٬۵۰۰ تا ۲٬۰۰۰ قرقیز افغان در پامیر کوچک و بزرگ می‌زیند.', ps: 'اټکل کېږي ۱٬۵۰۰ تر ۲٬۰۰۰ افغان قرغیزان په کوچني او لوی پامیر کې اوسېږي.' },
        source: 'Afghanistan Analysts Network (Kazemi, 2012)',
      },
      {
        text: { en: 'Their pastures lie above 4,000 metres — among the highest permanent homes on Earth.', fa: 'چراگاه‌هایشان بالای ۴٬۰۰۰ متر است — از بلندترین خانه‌های دائمی زمین.', ps: 'څړځایونه یې له ۴٬۰۰۰ مترو لوړ دي — د ځمکې له تر ټولو لوړو دایمي کورونو څخه.' },
        source: 'Journal of Ethnobiology and Ethnomedicine 12:2 (2016)',
      },
      {
        text: { en: 'Winter lasts six months here, with temperatures falling to −40°C.', fa: 'زمستان اینجا شش ماه طول می‌کشد و دما تا منفی ۴۰ درجه می‌افتد.', ps: 'ژمی دلته شپږ میاشتې دوام کوي او تودوخه تر −۴۰ درجو پورې لوېږي.' },
        source: 'Afghanistan Analysts Network (Kazemi, 2012)',
      },
    ],
    sources: [
      { label: 'Afghanistan Analysts Network — On the Roof of the World: The Last Kyrgyz in Afghanistan', url: 'https://www.ecoi.net/en/document/1071280.html' },
      { label: 'Journal of Ethnobiology and Ethnomedicine 12:2 (2016)' },
    ],
    credits: [
      'Hero and detail photographs: Hans Birger Nilsen — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph: Benpaarmann — CC BY 2.0 — via Wikimedia Commons.',
      'Section photographs: Aurel Stein — public domain (1912); Internet Archive Book Images — no restrictions — via Wikimedia Commons.',
    ],
    related: ['buzkashi', 'nowruz', 'band-e-amir'],
  },
  {
    slug: 'nowruz',
    sections: [
      {
        heading: { en: 'When day and night stand equal', fa: 'وقتی روز و شب برابر می‌ایستند', ps: 'کله چې ورځ او شپه برابر ودرېږي' },
        body: [
          {
            en: 'Nowruz — the New Day — begins at the spring equinox, around 21 March, when day and night stand exactly equal. It is a festival older than Islam, rooted in ancient spring rites, and it belongs to everyone at the same moment, on the same morning.',
            fa: 'نوروز — روز نو — در اعتدال بهاری، نزدیک ۲۱ مارچ، آغاز می‌شود، وقتی روز و شب دقیقاً برابر می‌ایستند. جشنی کهن‌تر از اسلام است، ریشه در آیین‌های بهاری باستان دارد و در یک لحظه و یک بامداد به همه تعلق دارد.',
            ps: 'نوروز — نوې ورځ — د پسرلي په اعتدال کې، شاوخوا د مارچ په ۲۱مه، پیلېږي، کله چې ورځ او شپه کره برابر ودرېږي. دا له اسلام څخه پخوانی جشن دی، په لرغونو پسرلنیو دودونو کې ریښه لري او په یوه شېبه او یوه سهار د ټولو دی.',
          },
          {
            en: 'Families deep-clean the house, put on new clothes, plant saplings and visit each other for days. UNESCO lists Nowruz as heritage shared by twelve nations at once — Afghanistan among them.',
            fa: 'خانواده‌ها خانه را ژرف پاک می‌کنند، لباس نو می‌پوشند، نهال می‌کارند و روزها به دیدار هم می‌روند. یونسکو نوروز را میراثی مشترک میان دوازده ملت در یک زمان می‌داند — افغانستان در میانشان.',
            ps: 'کورنۍ کور ژور پاکوي، نوې جامې اغوندي، نیالګي کري او ورځې یو بل ته ځي. یونسکو نوروز په یوه وخت کې د دولسو ملتونو ګډ میراث بولي — افغانستان پکې دی.',
          },
        ],
        image: {
          src: worldMedia('nowruz/s3.webp'),
          credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Nowruz_in_northern_Afghanistan-2011.jpg'),
          caption: {
            en: 'Nowruz morning in Mazar-i-Sharif, 21 March 2011 — the equinox day itself.',
            fa: 'صبح نوروز در مزار شریف، ۲۱ مارچ ۲۰۱۱ — خود روز اعتدال.',
            ps: 'د نوروز سهار په مزار شریف کې، د ۲۰۱۱ د مارچ ۲۱مه — پخپله د اعتدال ورځ.',
          },
        },
      },
      {
        heading: { en: 'Seven fruits and a sweet soup', fa: 'هفت میوه و آش شیرین', ps: 'اووه مېوې او خوږ اش' },
        body: [
          {
            en: 'The Nowruz table holds Haft Mewa — seven dried fruits and nuts soaked in syrup — and samanak, a sweet pudding of sprouted wheat that women stir together through the night before the festival, singing as they stir.',
            fa: 'سفرهٔ نوروز هفت میوه دارد — هفت میوه و مغز خشک خیسانده در شیره — و سمنک، حلوا‌ی شیرین از گندم جوانه‌زده که زنان شب پیش از جشن با هم هم می‌زنند و هنگام هم‌زدن می‌خوانند.',
            ps: 'د نوروز دسترخوان اووه مېوې لري — اووه وچې مېوې او مغز په شیره کې لندې شوې — او سمنک، د ځوانو غنمو خوږه حلوا چې ښځې د جشن په شپه یو ځای ښوروي او د ښورولو پر مهال سندرې وايي.',
          },
        ],
        image: {
          src: worldMedia('nowruz/s1.webp'),
          credit: P('Ilhoms', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sumanak_-_traditional_Nawruz_food_in_Tajikistan.jpg'),
          caption: {
            en: 'Samanak, the sprouted-wheat pudding of Nowruz — photographed in Tajikistan, where the same dish opens the year.',
            fa: 'سمنک، حلوا‌ی گندم جوانه‌زدهٔ نوروز — عکس در تاجیکستان، جایی که همین خوراک سال را می‌گشاید.',
            ps: 'سمنک، د نوروز د ځوانو غنمو حلوا — انځور په تاجیکستان کې، چیرې چې همدا خواړه کال پرانیزي.',
          },
        },
      },
      {
        heading: { en: 'The red tulips of Mazar', fa: 'لاله‌های سرخ مزار', ps: 'د مزار سره لاله ګلونه' },
        body: [
          {
            en: 'For the first forty days of the year, wild red tulips flood the green plains around Mazar-i-Sharif — the Gul-e Surkh, the Red Flower festival, timed not by any printed calendar but by the flowers themselves.',
            fa: 'در چهل روز نخست سال، لاله‌های سرخ وحشی دشت‌های سبز گرد مزار شریف را پر می‌کنند — گل سرخ، جشن گل سرخ، که نه با هیچ تقویم چاپی، بلکه با خود گل‌ها زمان‌بندی می‌شود.',
            ps: 'د کال په لومړیو څلوېښتو ورځو کې، وحشي سره لاله ګلونه د مزار شریف په شاوخوا کې شنې ډاګونه ډکوي — ګل سرخ، د سرو ګلونو جشن، چې په هېڅ چاپ شوي جنتري نه، بلکې پخپله په ګلونو ټاکل کېږي.',
          },
          {
            en: 'Historically, great crowds gathered at the shrine of Hazrat Ali for Jahanda Bala, the raising of the sacred banner on New Year’s morning — gatherings recorded at up to 200,000 people. The tulips still bloom every spring; in recent years the season has been marked more privately.',
            fa: 'در گذشته، جمعیت‌های عظیم در زیارت حضرت علی برای جهنده‌بالا گرد می‌آمدند، برافراشتن بیرق مقدس در بامداد سال نو — گردهمایی‌هایی که تا ۲۰۰٬۰۰۰ تن ثبت شده است. لاله‌ها هنوز هر بهار می‌شکوفند؛ در سال‌های اخیر فصل خصوصی‌تر گرامی داشته شده است.',
            ps: 'په تېر کې، لویې ګڼې ګوڼې د حضرت علي په زیارت کې د جهنده بالا لپاره راټولېدلې، د نوي کال په سهار د مقدس بیرغ پورته کول — هغه غونډې چې تر ۲۰۰٬۰۰۰ کسانو پورې ثبت شوې دي. لاله ګلونه لا هم هر پسرلی غوړېږي؛ په وروستیو کلونو کې موسم ډېر په شخصي توګه نمانځل شوی دی.',
          },
        ],
        image: {
          src: worldMedia('nowruz/s2.webp'),
          credit: P('Nasim Fekrat (via Afghanistan Matters)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Mazar-e-Sharif_(4268537856).jpg'),
          caption: {
            en: 'The white pigeons of the shrine at Mazar-i-Sharif.',
            fa: 'کبوتران سفید زیارت در مزار شریف.',
            ps: 'په مزار شریف کې د زیارت سپینې کوترې.',
          },
        },
      },
      {
        heading: { en: 'The farmers’ festival', fa: 'جشن دهقان', ps: 'د بزګرانو جشن' },
        body: [
          {
            en: 'Nowruz is also Jashn-e Dehqan, the Festival of Farmers: the day the agricultural year opens, when farmers parade and the first furrows of spring are blessed. Kites rise, buzkashi thunders, and the country restarts.',
            fa: 'نوروز جشن دهقان هم هست، جشن کشاورزان: روزی که سال کشاورزی گشوده می‌شود، وقتی کشاورزان رژه می‌روند و نخستین شیارهای بهار برکت می‌یابند. کاغذپران‌ها برمی‌خیزند، بزکشی می‌غرد و کشور از نو آغاز می‌شود.',
            ps: 'نوروز د بزګرانو جشن هم دی، جشن دهقان: هغه ورځ چې کرنیز کال پرانیستل کېږي، کله چې بزګران ګام اخلي او د پسرلي لومړني پټي برکت مومي. پتنګان پورته کېږي، بزکشي غړمبېږي او هېواد له سره پیلېږي.',
          },
        ],
        image: {
          src: worldMedia('nowruz/s4.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: the farmers\' festival — Jashn-e Dehqan, when the first furrows of spring are blessed. No photograph of it exists; this artwork was made for this page.',
            fa: 'تصویرسازی: جشن دهقان — جشن دهقان، وقتی نخستین شیارهای بهار تبرک می‌شوند. هیچ عکسی از آن نیست؛ این اثر برای همین صفحه ساخته شده است.',
            ps: 'انځورګري: د دهقان جشن — هغه جشن چې د پسرلي لومړنۍ کرښې پکې برکتېږي. له هغه څخه هېڅ عکس نشته؛ دا اثر د همدې پاڼې لپاره جوړ شوی دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('nowruz/closer.webp'),
      credit: P('Waleedkabul', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haft_Mewa_Afg.jpg'),
      caption: {
        en: 'The makings of Haft Mewa: dried fruits and nuts in jars — seven fruits soaked in syrup for the first morning of the year, the taste of Nowruz.',
        fa: 'مایه‌های هفت‌میوه: میوه‌های خشک و مغزها در شیشه‌ها — هفت میوه که برای بامداد نخست سال در شربت خیسانده می‌شوند، مزهٔ نوروز.',
        ps: 'د هفت مېوې توکي: په بوتلونو کې وچې مېوې او مغز لرونکي — اووه مېوې چې د کال د لومړۍ سهار لپاره په شربت کې لمبېږي، د نوروز خوند.',
      },
    },
    facts: [
      {
        text: { en: 'Nowruz is inscribed by UNESCO as heritage shared by twelve nations at once.', fa: 'یونسکو نوروز را میراثی مشترک میان دوازده ملت در یک زمان نوشته است.', ps: 'یونسکو نوروز په یوه وخت کې د دولسو ملتونو ګډ میراث لیکلی دی.' },
        source: 'UNESCO Intangible Cultural Heritage — Nawrouz',
      },
      {
        text: { en: 'Haft Mewa means “seven fruits” — dried fruits and nuts soaked in syrup for the new year table.', fa: 'هفت میوه یعنی «هفت میوه» — میوه‌ها و مغزهای خشک خیسانده در شیره برای سفرهٔ سال نو.', ps: 'اووه مېوې یعنې «اووه مېوې» — وچې مېوې او مغز په شیره کې لندې شوي د نوي کال د دسترخوان لپاره.' },
        source: 'Wikipedia — Nauruz in Afghanistan',
      },
      {
        text: { en: 'Historic Jahanda Bala gatherings at Mazar-i-Sharif were recorded at up to 200,000 people.', fa: 'گردهمایی‌های تاریخی جهنده‌بالا در مزار شریف تا ۲۰۰٬۰۰۰ تن ثبت شده است.', ps: 'په مزار شریف کې تاریخي جهنده بالا غونډې تر ۲۰۰٬۰۰۰ کسانو پورې ثبت شوې دي.' },
        source: 'TOLOnews (2012), via Wikipedia — Nauruz in Afghanistan',
      },
    ],
    sources: [
      { label: 'UNESCO — Intangible Heritage in Afghanistan', url: 'https://ich.unesco.org/en/state/afghanistan-AF' },
      { label: 'Wikipedia — Nauruz in Afghanistan', url: 'https://en.wikipedia.org/wiki/Nauruz_in_Afghanistan' },
      { label: 'Invisible East (Oxford) — Nowruz, Balkh and Bamiyan', url: 'https://invisibleeast.site.ox.ac.uk/article/nowruz-balkh-and-bamiy' },
    ],
    credits: [
      'Hero and detail photographs (Haft Mewa): Waleedkabul — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Samanak photograph: Ilhoms — CC BY-SA 4.0 — via Wikimedia Commons (photographed in Tajikistan).',
      'Shrine pigeons photograph: Nasim Fekrat (via Afghanistan Matters) — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons.',
      'The farmers\' festival section carries an illustration made for this page (Nano Banana Pro) — no photograph of the festival exists.',
    ],
    related: ['buzkashi', 'rumi-of-balkh', 'wakhan-kyrgyz'],
  },
  {
    slug: 'attan',
    sections: [
      {
        heading: { en: 'A circle that speeds up', fa: 'حلقه‌ای که سرعت می‌گیرد', ps: 'یوه کړۍ چې چټکېږي' },
        body: [
          {
            en: 'The dancers form a circle around the drummer. The dhol sets a pace the feet can follow — then, round by round, it quickens, the circle tightens, heads bow and rise, and by the end the dancers are spinning at a speed that looks impossible to hold. That build, from walking pace to whirl, is the Attan.',
            fa: 'رقصندگان گرد نوازندهٔ دهل حلقه می‌زنند. دهل آهنگی می‌نهد که پاها بتوانند دنبالش کنند — سپس، دور به دور، تندتر می‌شود، حلقه تنگ‌تر می‌شود، سرها خم و راست می‌شوند و در پایان رقصندگان با سرعتی می‌چرخند که نگه‌داشتنش ناممکن می‌نماید. همین ساختن، از گام آرام تا چرخش، اتن است.',
            ps: 'ګډونکي د ډول وهونکي شاوخوا کړۍ جوړوي. ډول یو رفتار ټاکي چې پښې یې تعقیبولی شي — بیا، پړاو په پړاو، چټکېږي، کړۍ تنګېږي، سرونه ټیټېږي او پورته کېږي، او په پای کې ګډونکي په داسې چټکتیا څرخي چې ساتل یې ناممکن ښکاري. همدا جوړونه، له آرام ګام څخه تر څرخېدو، اتڼ دی.',
          },
          {
            en: 'It began among the Pashtuns as a war dance — performed before battle, and to celebrate after it — and in time the whole country took it up. Today it is Afghanistan’s national dance, danced by every people in the land.',
            fa: 'در میان پشتون‌ها به‌عنوان رقص جنگ آغاز شد — پیش از نبرد اجرا می‌شد و پس از آن برای جشن — و با زمان تمام کشور آن را گرفت. امروز رقص ملی افغانستان است، که همهٔ مردم این سرزمین می‌رقصندش.',
            ps: 'د پښتنو په منځ کې د جګړې د ګډا په توګه پیل شو — له جګړې مخکې کېده او وروسته د نمانځنې لپاره — او په وخت سره ټول هېواد هغه واخیست. نن د افغانستان ملي ګډا ده، چې د دې ځمکې ټول خلک یې کوي.',
          },
        ],
        image: {
          src: worldMedia('attan/s1.webp'),
          credit: P('Sgt Tammy K. Hineline', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_National_Army_soldiers_with_the_215th_Corps_perform_the_Attan,_the_national_dance_of_Afghanistan,_during_a_ceremony_at_Camp_Shorabak,_Helmand_province,_Afghanistan,_Aug._19,_2013_130819-M-RF397-288.jpg'),
          caption: {
            en: 'Soldiers of the Afghan National Army dance the Attan at Camp Shorabak, Helmand, on Independence Day 2013.',
            fa: 'سربازان ارتش ملی افغانستان در کمپ شورابک هلمند، در روز استقلال ۲۰۱۳، اتن می‌رقصند.',
            ps: 'د افغانستان د ملي اردو سرتېري د هلمند په شورابک کمپ کې، د ۲۰۱۳ د خپلواکۍ په ورځ، اتڼ کوي.',
          },
        },
      },
      {
        heading: { en: 'Every region its own step', fa: 'هر منطقه گام خودش را دارد', ps: 'هره سیمه خپل ګام لري' },
        body: [
          {
            en: 'There is no single Attan. The Mahsud Attan of Waziristan, the Khattak dance of the Khattak Pashtuns — each region keeps its own steps, its own drum patterns, its own way of holding the body. A good eye can read a dancer’s home from his Attan.',
            fa: 'یک اتن واحد نیست. اتن محسود وزیرستان، رقص ختک پشتون‌های ختک — هر منطقه گام‌های خودش، نقش‌های دهل خودش و شیوهٔ نگه‌داشتن بدنش را دارد. چشمی خوب می‌تواند خانهٔ رقصنده را از اتنش بخواند.',
            ps: 'یو واحد اتڼ نشته. د وزیرستان محسود اتڼ، د خټکو پښتنو خټک ګډا — هره سیمه خپل ګامونه، د ډول خپل نقشونه او د بدن د نیولو خپله لاره لري. ښه سترګه د ګډونکي کور له اتڼ څخه لوستلی شي.',
          },
          {
            en: 'The instruments are few and old: the dhol drum, the surnay pipe, sometimes the rubab. The music is not decoration — it is the engine. When the drum doubles its beat, the circle must answer.',
            fa: 'سازها اندک و کهن‌اند: دهل، سرنا، گاه رباب. موسیقی زینت نیست — موتور است. وقتی دهل ضربش را دوبرابر می‌کند، حلقه باید پاسخ دهد.',
            ps: 'سازونه لږ او زاړه دي: ډول، سورنای، کله کله رباب. موسیقي سینګار نه ده — انجن ده. کله چې ډول خپل ټک دوه چنده کړي، کړۍ باید ځواب ورکړي.',
          },
        ],
        image: {
          src: worldMedia('attan/s2.webp'),
          credit: P('The National Archives UK', 'No restrictions', 'https://commons.wikimedia.org/wiki/File:Khattack_dance_(16669311736).jpg'),
          caption: {
            en: 'The Khattak dance of the Khattak Pashtuns — one of the regional styles — photographed on the North-West Frontier in 1933–35, across today\'s border in Pakistan.',
            fa: 'رقص ختکِ پشتون‌های ختک — یکی از سبک‌های منطقه‌ای — عکس‌گرفته‌شده در سرحد شمال‌غربی در ۱۹۳۳–۳۵، آن سوی مرز امروزین در پاکستان.',
            ps: 'د خټک پښتنو خټک ګډا — له سیمه‌ییزو ډولونو څخه یو — عکس په شمال لوېدیځ سرحد کې په ۱۹۳۳–۳۵ کې اخیستل شوی، د نن ورځې پولې هاخوا په پاکستان کې.',
          },
        },
      },
      {
        heading: { en: 'Where you will meet it', fa: 'کجا آن را خواهید دید', ps: 'چېرته به یې ووینئ' },
        body: [
          {
            en: 'At weddings above all — an Afghan wedding without an Attan is barely a wedding — and at celebrations of Eid and Independence Day, in schoolyards and, in the years of the republic, by soldiers on parade. It is the dance Afghans reach for when joy needs a shape.',
            fa: 'بیش از همه در عروسی‌ها — عروسی افغان بی‌اتن به‌سختی عروسی است — و در جشن‌های عید و روز استقلال، در حیاط مکتب‌ها و، در سال‌های جمهوری، توسط سربازان در رژه. رقصی است که افغان‌ها وقتی شادی به شکل نیاز دارد، به سراغش می‌روند.',
            ps: 'تر هر څه ډېر په ودونو کې — بې اتڼه افغان واده په سختۍ واده دی — او د اختر او خپلواکۍ ورځې په نمانځنو کې، د ښوونځیو په انګړونو کې او، د جمهوریت په کلونو کې، د سرتېرو په پریډ کې. هغه ګډا ده چې افغانان کله چې خوښي بڼې ته اړتیا ولري، ورته لاس رسوي.',
          },
          {
            en: 'Afghanistan has applied to place the Attan on UNESCO’s heritage list. As of today it is not inscribed — the application is the honour so far, and this page prints it as exactly that.',
            fa: 'افغانستان درخواست داده است که اتن در فهرست میراث یونسکو جای گیرد. تا امروز ثبت نشده است — درخواست همان افتخار تا اینجاست و این صفحه دقیقاً همان را چاپ می‌کند.',
            ps: 'افغانستان غوښتنه کړې چې اتڼ د یونسکو په میراث نوملړ کې ځای شي. تر نن ورځې ثبت شوی نه دی — غوښتنه تر دې دمه هماغه ویاړ دی او دا پاڼه هماغه چاپوي.',
          },
        ],
        image: {
          src: worldMedia('attan/s3.webp'),
          credit: P('MSgt Paul Hughes (U.S. Air Force)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_National_Police_(ANP)_recruits_celebrate_their_graduation_day_by_dancing_the_Attan,_a_traditional_Afghan_national_dance,_at_the_Regional_Training_Center-Kandahar_in_Kandahar,_Afghanistan,_Oct_111022-F-AI078-034.jpg'),
          caption: {
            en: 'Police recruits dancing the Attan at their graduation in Kandahar, 22 October 2011 — a celebration, as this section describes; not a wedding.',
            fa: 'نوداموزان پولیس در جشن فراغتشان در قندهار اتن می‌رقصند، ۲۲ اکتبر ۲۰۱۱ — جشنی چون این بخش وصف می‌کند؛ عروسی نیست.',
            ps: 'د پولیسو نوي روزل شوي په کندهار کې په خپل فراغت کې اتڼ کوي، د ۲۰۱۱ د اکتوبر ۲۲مه — یو جشن، لکه څنګه چې دا برخه یې بیانوي؛ واده نه دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('attan/closer.webp'),
      credit: P('Pfc. Christina Sinders', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_attan_dance.jpg'),
      caption: {
        en: 'The Attan in Khowst — scarves flying, the circle at full speed.',
        fa: 'اتن در خوست — دستمال‌ها در پرواز، حلقه با تمام سرعت.',
        ps: 'په خوست کې اتڼ — دسمالونه په الوتنه، کړۍ په بشپړې چټکتیا.',
      },
    },
    facts: [
      {
        text: { en: 'The Attan is the national dance of Afghanistan; it originated as a Pashtun war dance.', fa: 'اتن رقص ملی افغانستان است؛ به‌عنوان رقص جنگ پشتون‌ها آغاز شد.', ps: 'اتڼ د افغانستان ملي ګډا ده؛ د پښتنو د جګړې د ګډا په توګه پیل شو.' },
        source: 'Encyclopædia Britannica — Attan',
      },
      {
        text: { en: 'Regional styles include the Mahsud and Khattak forms, each with its own steps and drum patterns.', fa: 'سبک‌های منطقه‌ای شامل محسود و ختک است، هر یک با گام‌ها و نقش‌های دهل خودش.', ps: 'سیمه‌ییز سبکونه محسود او خټک دي، هر یو په خپلو ګامونو او د ډول نقشونو سره.' },
        source: 'Research bank — Customs (file 04)',
      },
      {
        text: { en: 'Afghanistan has applied for UNESCO inscription of the Attan; it is not yet on the list.', fa: 'افغانستان برای ثبت اتن در یونسکو درخواست داده است؛ هنوز در فهرست نیست.', ps: 'افغانستان د اتڼ د ثبت لپاره یونسکو ته غوښتنه کړې؛ اوس هم په نوملړ کې نه دی.' },
        source: 'UNESCO Intangible Heritage — nominations',
      },
    ],
    sources: [
      { label: 'Wikipedia — Attan', url: 'https://en.wikipedia.org/wiki/Attan' },
    ],
    credits: [
      'Hero photograph: Pfc. Christina Sinders — Public domain (U.S. Army) — via Wikimedia Commons.',
      'Section photograph: Sgt Tammy K. Hineline — Public domain (U.S. Marine Corps) — via Wikimedia Commons.',
      'Recording: Mahsud Attan — Saifty — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photographs: The National Archives UK — no restrictions; MSgt Paul Hughes (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    audio: [ATTAN_CLIP],
    related: ['buzkashi', 'nowruz', 'the-national-anthem'],
  },
  {
    slug: 'kite-flying',
    sections: [
      {
        heading: { en: 'The fighter and the reel-holder', fa: 'جنگجو و چرخه‌گیر', ps: 'جنګیالی او څرخه نیونکی' },
        body: [
          {
            en: 'Gudiparan bazi — kite fighting — is a team sport of two: the gudiparan baz flies the kite, and the charkha gir holds the great wooden reel and feeds the line. The kite itself is a fighter: a tailless diamond of tissue paper and bamboo, flown on a line called tar.',
            fa: 'گودی‌پران‌بازی — جنگ کاغذپران — ورزش تیمی دو نفر است: گودی‌پران‌باز کاغذپران را می‌پراند و چرخه‌گیر چرخهٔ بزرگ چوبی را نگه می‌دارد و نخ را می‌دهد. خود کاغذپران جنگجو است: لوزی بی‌دم از کاغذ نازک و نی، که بر نخی به نام تار می‌پرد.',
            ps: 'ګوډي پران بازي — د کاغذپران جګړه — د دوو کسانو ډله‌ییزه لوبه ده: ګوډي پران باز کاغذپران الوزوي او څرخه ګیر لویه لرګینه څرخه نیسي او تار ورکوي. پخپله کاغذپران جنګیالی دی: له نازک کاغذ او بانس څخه بې لکۍ لوزی، چې په «تار» الوزي.',
          },
          {
            en: 'The tar is the weapon. Fighters coat it with a paste of ground glass and glue, so the line itself cuts. Two kites meet, lines cross and saw against each other — and one string parts. The duel is over in seconds, watched by every roof in the street.',
            fa: 'تار همان سلاح است. جنگجویان آن را با خمیری از شیشهٔ آسیاب‌شده و چسب می‌پوشانند، تا خود نخ ببرد. دو کاغذپران به هم می‌رسند، نخ‌ها می‌گذرند و بر هم ساییده می‌شوند — و یک نخ پاره می‌شود. نبرد در چند ثانیه به پایان می‌رسد، با تماشای هر بام کوچه.',
            ps: 'تار هماغه وسله ده. جنګیالي هغه د میده شوې ښیښې او سرېښ په خمیره پوښي، تر څو پخپله تار پرې کړي. دوه کاغذپران سره یوځای کېږي، تارونه تېرېږي او یو پر بل سولېږي — او یو تار پرې کېږي. جګړه په څو ثانیو کې پای ته رسېږي، د کوڅې هر بام یې ګوري.',
          },
        ],
        image: {
          src: worldMedia('kite-flying/s1.webp'),
          credit: P('U.S. Department of Defense', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Children_playing_with_kites,_Afghanistan_-_20121209.jpg'),
          caption: {
            en: 'Children with kites in Farah province, 2012 — the game belongs to every province, not Kabul alone.',
            fa: 'کودکان با کاغذپران در ولایت فراه، ۲۰۱۲ — این بازی از آن همهٔ ولایت‌هاست، نه تنها کابل.',
            ps: 'په فراه ولایت کې ماشومان له کاغذپرانو سره، ۲۰۱۲ — دا لوبه د ټولو ولایتونو ده، نه یوازې د کابل.',
          },
        },
      },
      {
        heading: { en: 'Run for it', fa: 'بدو دنبالش', ps: 'ورپسې منډه کړه' },
        body: [
          {
            en: 'A cut kite does not belong to its owner anymore. It drifts down over the rooftops — free — and the kite runners, mostly boys, race through the streets to claim it. To catch a fallen champion kite is a prize of its own.',
            fa: 'کاغذپران بریده‌شده دیگر از آن صاحبش نیست. بر فراز بام‌ها شناور می‌افتد — آزاد — و کاغذپران‌دوان‌ها، بیشتر پسران، در کوچه‌ها می‌دوند تا بگیرندش. گرفتن کاغذپران قهرمان افتاده خودش جایزه‌ای است.',
            ps: 'پرې شوی کاغذپران نور د خپل خاوند نه دی. پر بامونو لامبو وهي او لوېږي — آزاد — او کاغذپران منډه وهونکي، ډېری هلکان، په کوڅو کې منډې وهي چې ونیسي. د لوېدلي اتل کاغذپران نیول پخپله یوه جایزه ده.',
          },
          {
            en: 'The season is winter and early spring, when the winds over Kabul are steady. On a good Friday the sky above the old city is crowded with colour, and the rooftops are crowded with families watching.',
            fa: 'فصل آن زمستان و آغاز بهار است، وقتی بادهای کابل ثابت‌اند. در جمعه‌ای خوب آسمان بالای شهر کهنه پر از رنگ است و بام‌ها پر از خانواده‌هایی که تماشا می‌کنند.',
            ps: 'موسم یې ژمی او د پسرلي پیل دی، کله چې د کابل بادونه ثابت وي. په یوه ښه جمعه کې د زاړه ښار پر سر اسمان له رنګونو ډک وي او بامونه له هغو کورنیو ډک وي چې ګوري.',
          },
        ],
        image: {
          src: worldMedia('kite-flying/s2.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: kite runners racing for a cut kite over Kabul\'s rooftops. No photograph of the chase exists; this artwork was made for this page.',
            fa: 'تصویرسازی: کاغذپران‌دوانان در پی کاغذپرانی بریده بر فراز بام‌های کابل. هیچ عکسی از آن تعقیب نیست؛ این اثر برای همین صفحه ساخته شده است.',
            ps: 'انځورګري: پتنګ ځغلونکي د کابل پر بامونو د پرې شوي پتنګ پسې ځغلي. له هغې ځغلونې هېڅ عکس نشته؛ دا اثر د همدې پاڼې لپاره جوړ شوی دی.',
          },
        },
      },
      {
        heading: { en: 'Banned — and back', fa: 'ممنوع شد — و بازگشت', ps: 'منع شو — او بېرته راغی' },
        body: [
          {
            en: 'Under the Taliban government of 1996–2001, kite flying was banned, like music and so much else. The kites disappeared from the Kabul sky for five years.',
            fa: 'در حکومت طالبان ۱۹۹۶–۲۰۰۱، کاغذپران‌بازی ممنوع شد، چون موسیقی و بسیاری چیزهای دیگر. کاغذپران‌ها پنج سال از آسمان کابل ناپدید شدند.',
            ps: 'د ۱۹۹۶–۲۰۰۱ د طالبانو په حکومت کې، کاغذپران بازي منع شوه، لکه موسیقي او ډېر نور څه. کاغذپران د کابل له اسمان څخه پنځه کاله ورک شول.',
          },
          {
            en: 'When the ban fell, the kites came back almost at once — one of the first signs of ordinary joy returning to the city. A bestselling novel, The Kite Runner, then carried Kabul’s rooftops and their duels to readers all over the world.',
            fa: 'وقتی ممنوعیت افتاد، کاغذپران‌ها تقریباً بلافاصله بازگشتند — از نخستین نشانه‌های بازگشت شادی معمولی به شهر. سپس رمانی پرفروش، «بادبادک‌باز»، بام‌های کابل و نبردهایشان را به خوانندگان سراسر جهان رساند.',
            ps: 'کله چې منع ولوېده، کاغذپران نږدې سمدستي بېرته راغلل — ښار ته د عادي خوښۍ د بېرته راتګ له لومړیو نښو څخه. بیا یوه ډېر پلورل شوي ناول، «د کاغذپران منډه وهونکی»، د کابل بامونه او جګړې یې د نړۍ لوستونکو ته ورسولې.',
          },
        ],
        image: {
          src: worldMedia('kite-flying/s3.webp'),
          credit: P('Sgt. Stephen Schmitz (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kites_for_Afghan_children_120119-A-NJ279-008.jpg'),
          caption: {
            en: 'A kite over a hillside at Senjaray, Kandahar, 19 January 2012, with soldiers looking on — the kites returned after the ban years. No photograph of the ban itself exists.',
            fa: 'کاغذپرانی بر فراز تپه‌ای در سنجری، قندهار، ۱۹ جنوری ۲۰۱۲، با سربازانی که تماشا می‌کنند — پران‌ها پس از سال‌های ممنوعیت بازگشتند. هیچ عکسی از خود ممنوعیت نیست.',
            ps: 'یوه ګوډۍ پران د کندهار په سنجري کې پر یوې غونډۍ، ۱۹ جنوري ۲۰۱۲، له سرتېرو سره چې ګوري — پرانونه د بندیز له کلونو وروسته راستانه شول. له پخپله بندیز څخه هېڅ عکس نشته.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('kite-flying/closer.webp'),
      credit: P('Todd Huffman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Kite_in_Kabul_sunset.jpg'),
      caption: {
        en: 'One kite over Kabul at sunset — imagine the Friday sky with hundreds.',
        fa: 'یک کاغذپران بر فراز کابل در غروب — آسمان جمعه را با صدها تصور کنید.',
        ps: 'د لمر لوېدو پر مهال پر کابل یو کاغذپران — د جمعې اسمان په سلګونو تصور کړئ.',
      },
    },
    facts: [
      {
        text: { en: 'The fighting line, tar, is coated with ground glass so it can cut an opponent’s line.', fa: 'نخ جنگ، تار، با شیشهٔ آسیاب‌شده پوشانده می‌شود تا نخ حریف را ببرد.', ps: 'د جګړې تار، تار، په میده شوې ښیښه پوښل کېږي تر څو د سیال تار پرې کړي.' },
        source: 'Research bank — Customs (file 04)',
      },
      {
        text: { en: 'The flyer’s partner, the charkha gir, holds the reel and manages the line during a fight.', fa: 'یار پراننده، چرخه‌گیر، چرخه را نگه می‌دارد و در نبرد نخ را مدیریت می‌کند.', ps: 'د الوزونکي ملګری، څرخه ګیر، څرخه نیسي او په جګړه کې تار سمبالوي.' },
        source: 'Research bank — Customs (file 04)',
      },
      {
        text: { en: 'Kite flying was banned under the Taliban government of 1996–2001 and returned when the ban fell.', fa: 'کاغذپران‌بازی در حکومت طالبان ۱۹۹۶–۲۰۰۱ ممنوع بود و با افتادن ممنوعیت بازگشت.', ps: 'کاغذپران بازي د ۱۹۹۶–۲۰۰۱ د طالبانو په حکومت کې منع وه او د منع په لوېدو بېرته راغله.' },
        source: 'Radio Free Europe/Radio Liberty — Kite Flying in Afghanistan (2002)',
      },
    ],
    sources: [
      { label: 'RFE/RL — Artistry in the Air: Kite Flying in Afghanistan', url: 'https://www.thehandstand.org/archive/december2002/articles/kites.htm' },
    ],
    credits: [
      'Hero photograph: Todd Huffman — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (children in Farah): U.S. Department of Defense — Public domain — via Wikimedia Commons.',
      'Section photograph: Sgt. Stephen Schmitz (U.S. Army) — public domain — via Wikimedia Commons.',
      'The “Run for it” section carries an illustration made for this page (Nano Banana Pro) — no photograph of the chase exists.',
    ],
    related: ['attan', 'buzkashi', 'nowruz'],
  },
  {
    slug: 'behzad',
    sections: [
      {
        heading: { en: 'An orphan in the royal library', fa: 'یتیمی در کتابخانهٔ شاهی', ps: 'په شاهي کتابتون کې یو یتیم' },
        body: [
          {
            en: 'Kamal ud-Din Behzad was born in Herat around 1455–1460 and orphaned young. The painter-calligrapher Mirak Naqqash — director of the Timurid royal library — raised him and taught him to paint, and the great poet-statesman Mir Ali-Shir Nava’i became his protector.',
            fa: 'کمال‌الدین بهزاد نزدیک ۱۴۵۵–۱۴۶۰ در هرات زاده شد و در کودکی یتیم ماند. میرک نقاش — نقاش، خوش‌نویس و مدیر کتابخانهٔ شاهی تیموری — او را بزرگ کرد و نقاشی آموخت، و میرعلی‌شیر نوایی، شاعر و دولتمرد بزرگ، پشتیبانش شد.',
            ps: 'کمال الدین بهزاد شاوخوا ۱۴۵۵–۱۴۶۰ په هرات کې وزېږېد او په ماشومتوب کې یتیم شو. میرک نقاش — انځورګر، خطاط او د تیموري شاهي کتابتون مدیر — هغه وروزه او انځورګري یې ور زده کړه، او میر علي‌شېر نوایي، ستر شاعر او سیاستوال، یې ملاتړی شو.',
          },
          {
            en: 'Herat then was a capital of books: royal workshops bound, illuminated and painted manuscripts for Sultan Husayn Bayqara’s court, and the orphan grew up inside the machine that made them.',
            fa: 'هرات آن روزگار پایتخت کتاب بود: کارگاه‌های شاهی برای دربار سلطان حسین بایقرا نسخه‌ها را صحافی، تذهیب و نقاشی می‌کردند، و آن یتیم در دل همان دستگاه بزرگ شد.',
            ps: 'هرات هغه وخت د کتابونو پلازمېنه وه: شاهي کارګاوو د سلطان حسین بایقرا دربار لپاره نسخې تړلې، ښکلې کولې او انځورولې، او هغه یتیم د همدې دستګاه په زړه کې لوی شو.',
          },
        ],
        image: {
          src: worldMedia('behzad/s1.webp'),
          credit: P('Kamāl ud-Dīn Behzād', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Behzad._Kamelkampf._Golestan_Palast.jpg'),
          caption: {
            en: 'A camel fight, drawn by Behzad — even animals in his hand become theatre.',
            fa: 'نبرد شتران، کشیدهٔ بهزاد — حتی حیوانات در دست او به نمایش بدل می‌شوند.',
            ps: 'د اوښانو جګړه، د بهزاد رسم — ان حیوانات هم د هغه په لاس کې ننداره ګرځي.',
          },
        },
      },
      {
        heading: { en: 'Head of the academy at thirty', fa: 'رئیس آکادمی در سی‌سالگی', ps: 'په دېرش کلنۍ کې د اکاډمۍ مشر' },
        body: [
          {
            en: 'In 1486 a decree of Sultan Husayn Bayqara made Behzad head of Herat’s royal ateliers. Under him, until the court fell in 1506, the Herat academy reached the greatest period in its history — the standard every Persian miniature after it is measured against.',
            fa: 'در ۱۴۸۶ فرمانی از سلطان حسین بایقرا بهزاد را رئیس کارگاه‌های شاهی هرات کرد. زیر نظر او، تا سقوط دربار در ۱۵۰۶، آکادمی هرات به بزرگ‌ترین دورهٔ تاریخش رسید — معیاری که هر مینیاتور پارسی پس از آن با آن سنجیده می‌شود.',
            ps: 'په ۱۴۸۶ کې د سلطان حسین بایقرا یوه فرمان بهزاد د هرات د شاهي کارګاوو مشر کړ. تر هغه لاندې، په ۱۵۰۶ کې د دربار تر سقوط پورې، د هرات اکاډمۍ د خپل تاریخ تر ټولو سترې دورې ته ورسېده — هغه معیار چې هر پارسي مینیاتور ترې وروسته پرې سنجول کېږي.',
          },
          {
            en: 'His building sites swarm: masons haul, carpenters saw, a foreman argues — dozens of small lives at work inside a royal book. Painting, in his hand, stopped posing and started watching.',
            fa: 'صحنه‌های ساختمان‌سازی او غلغله است: بناها بار می‌کشند، نجاران اره می‌کنند، سرکارگری بحث می‌کند — ده‌ها زندگی خورد در کار، در دل کتابی شاهی. نقاشی در دست او از ژست‌گرفتن دست کشید و به تماشا نشست.',
            ps: 'د هغه د ودانۍ جوړولو منظرې ګڼه ګوڼه لري: معماران بار وړي، ترکاڼان ارې کوي، یو مشر کارګر بحث کوي — لسګونه کوچني ژوندونه په کار کې، د یوه شاهي کتاب په زړه کې. انځورګري د هغه په لاس کې له ژست اخیستو لاس واخیست او لیدو ته کېناسته.',
          },
        ],
      },
      {
        heading: { en: 'The painting that thinks', fa: 'نقاشی‌ای که می‌اندیشد', ps: 'هغه انځور چې سوچ کوي' },
        body: [
          {
            en: 'His most famous page is The Seduction of Yusuf, painted in 1488 for a copy of Sa’di’s Bustan: a palace of stairs, doors and balconies becomes the inside of a mind, and couplets from Jami’s poem of Yusuf are inscribed on the painting’s own walls.',
            fa: 'نامدارترین صفحه‌اش «اغوای یوسف» است، کشیده‌شده در ۱۴۸۸ برای نسخه‌ای از بوستان سعدی: قصری از پله‌ها، درها و بالکن‌ها به درون ذهنی بدل می‌شود، و بیت‌هایی از شعر یوسف جامی بر دیوارهای خود نقاشی نوشته شده است.',
            ps: 'د هغه تر ټولو نامتو مخ «د یوسف اغوا» دی، په ۱۴۸۸ کې د سعدي د بوستان یوې نسخې لپاره کښل شوی: د زینو، ورونو او بالکونو یوه ماڼۍ د یوه ذهن په دننه بدلېږي، او د جامي د یوسف له شعر څخه بیتونه د انځور پر خپلو دیوالونو لیکل شوي دي.',
          },
          {
            en: 'Attribution is a careful science with Behzad: only about thirty works can be signed to his hand with confidence — hundreds more carry his style, his school, his shadow.',
            fa: 'نسبت‌دادن آثار به بهزاد دانشی دقیق می‌خواهد: تنها نزدیک سی اثر را می‌توان با اطمینان به دست او نسبت داد — صدها اثر دیگر سبک او، مکتب او و سایهٔ او را دارند.',
            ps: 'بهزاد ته د اثارو منسوبول دقیق علم غواړي: یوازې شاوخوا دېرش اثار په ډاډ د هغه لاس ته منسوبېدای شي — سلګونه نور یې سبک، مکتب او سیوری لري.',
          },
        ],
      },
      {
        heading: { en: 'Tabriz — and a tomb at home', fa: 'تبریز — و آرامگاهی در خانه', ps: 'تبریز — او په کور کې یو قبر' },
        body: [
          {
            en: 'When Herat’s court fell, the new rulers knew his worth: in 1522 Shah Ismail I employed him at Tabriz as director of the royal atelier. He died in 1535, and his tomb stands in Herat, beneath the hill of Koh-i Mukhtar.',
            fa: 'وقتی دربار هرات سقوط کرد، حاکمان تازه ارزشش را می‌دانستند: در ۱۵۲۲ شاه اسماعیل یکم او را در تبریز مدیر کارگاه شاهی کرد. در ۱۵۳۵ درگذشت، و آرامگاهش در هرات است، در پای تپهٔ کوه مختار.',
            ps: 'کله چې د هرات دربار سقوط وکړ، نویو واکمنانو یې ارزښت پېژانده: په ۱۵۲۲ کې شاه اسماعیل لومړي هغه په تبریز کې د شاهي کارګاه مدیر کړ. په ۱۵۳۵ کې مړ شو، او قبر یې په هرات کې دی، د کوه مختار غونډۍ په لمن کې.',
          },
          {
            en: 'In December 2025, UNESCO inscribed Behzad’s style of miniature art — five centuries after the orphan entered the royal library, the world wrote his name into its heritage lists.',
            fa: 'در دسمبر ۲۰۲۵، یونسکو سبک مینیاتور بهزاد را در فهرست میراث خود آورد — پنج قرن پس از آنکه آن یتیم به کتابخانهٔ شاهی درآمد، جهان نامش را در فهرست‌های میراثش نوشت.',
            ps: 'د ۲۰۲۵ په ډسمبر کې، یونسکو د بهزاد د مینیاتور سبک په خپل میراث نوملړ کې راوست — پنځه پېړۍ وروسته تر هغه چې هغه یتیم شاهي کتابتون ته ننوت، نړۍ یې نوم په خپلو میراث نوملړونو کې ولیکه.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('behzad/closer.webp'),
      credit: P('Kamāl ud-Dīn Behzād (scan via The Yorck Project)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kamal-ud-din_Bihzad_-_Construction_of_the_fort_of_Kharnaq.jpg'),
      caption: {
        en: 'Detail of the Kharnaq building site: Behzad’s workers climb, haul and argue — a whole city at work on one page.',
        fa: 'جزئی از صحنهٔ ساختن قلعهٔ خرنق: کارگران بهزاد بالا می‌روند، بار می‌کشند و بحث می‌کنند — شهری کامل در کار، بر یک صفحه.',
        ps: 'د خرنق د ودانۍ جوړولو له منظرې یوه برخه: د بهزاد کارګر خېژي، بار وړي او بحث کوي — یو بشپړ ښار په کار کې، پر یوه مخ.',
      },
    },
    facts: [
      {
        text: { en: 'In 1486 Sultan Husayn Bayqara’s decree made Behzad head of Herat’s royal ateliers.', fa: 'در ۱۴۸۶ فرمان سلطان حسین بایقرا بهزاد را رئیس کارگاه‌های شاهی هرات کرد.', ps: 'په ۱۴۸۶ کې د سلطان حسین بایقرا فرمان بهزاد د هرات د شاهي کارګاوو مشر کړ.' },
        source: 'Wikipedia — Kamāl ud-Dīn Behzād',
      },
      {
        text: { en: 'His most famous work, The Seduction of Yusuf (1488), illustrates Sa’di’s Bustan and carries Jami’s verses on its walls.', fa: 'نامدارترین اثرش، «اغوای یوسف» (۱۴۸۸)، بوستان سعدی را تصویر می‌کند و بیت‌های جامی بر دیوارهایش است.', ps: 'د هغه تر ټولو نامتو اثر، «د یوسف اغوا» (۱۴۸۸)، د سعدي بوستان انځوروي او د جامي بیتونه یې پر دیوالونو دي.' },
        source: 'Wikipedia — Kamāl ud-Dīn Behzād',
      },
      {
        text: { en: 'Behzad died in 1535; his tomb stands in Herat, beneath Koh-i Mukhtar.', fa: 'بهزاد در ۱۵۳۵ درگذشت؛ آرامگاهش در هرات، در پای کوه مختار است.', ps: 'بهزاد په ۱۵۳۵ کې مړ شو؛ قبر یې په هرات کې دی، د کوه مختار په لمن کې.' },
        source: 'Wikipedia — Kamāl ud-Dīn Behzād',
      },
    ],
    sources: [
      { label: 'Wikipedia — Kamāl ud-Dīn Behzād', url: 'https://en.wikipedia.org/wiki/Kam%C4%81l_ud-D%C4%ABn_Behz%C4%81d' },
    ],
    credits: [
      'Hero and closer photographs: Kamāl ud-Dīn Behzād — public domain (scan via The Yorck Project) — via Wikimedia Commons.',
      'Section photograph: Kamāl ud-Dīn Behzād — public domain — via Wikimedia Commons.',
    ],
    related: ['jami-of-herat', 'musalla-minarets', 'herat-friday-mosque'],
  },
  {
    slug: 'jami-of-herat',
    sections: [
      {
        heading: { en: 'Born in Jam, made in Herat', fa: 'زادهٔ جام، ساختهٔ هرات', ps: 'په جام کې زېږېدلی، په هرات کې جوړ شوی' },
        body: [
          {
            en: 'Nur al-Din Abd al-Rahman Jami was born on 7 November 1414 at Kharjerd, in the district of Jam. His family moved to Herat while he was a child, and Herat — its colleges, its Sufi circles, its court — made him the last great classical poet of Persian.',
            fa: 'نورالدین عبدالرحمن جامی در ۷ نومبر ۱۴۱۴ در خرجرد، از توابع جام، زاده شد. خانواده‌اش در کودکی او به هرات کوچید، و هرات — مدرسه‌ها، حلقه‌های صوفی و دربارش — او را واپسین شاعر بزرگ کلاسیک پارسی ساخت.',
            ps: 'نور الدین عبد الرحمن جامي د ۱۴۱۴ د نوامبر په ۷مه په خرجرد، د جام په ولسوالۍ کې، وزېږېد. کورنۍ یې د هغه په ماشومتوب کې هرات ته کډه شوه، او هرات — ښوونځیو، صوفي حلقو او دربار یې — هغه د پارسي وروستی ستر کلاسیک شاعر جوړ کړ.',
          },
          {
            en: 'His pen name is his birthplace: Jami, “the man from Jam”. The name travelled further than the village ever would.',
            fa: 'تخلصش زادگاهش است: جامی، «مرد جام». این نام بسی دورتر از آن روستا سفر کرد.',
            ps: 'د هغه تخلص یې زېږنځای دی: جامي، «د جام سړی». دا نوم تر هغه کلي ډېر لرې سفر وکړ.',
          },
        ],
        image: {
          src: worldMedia('jami-of-herat/s1.webp'),
          credit: P('c. 1430 artist, Herat', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Humay_and_Humayun_in_a_garden._Possibly_from_an_Anthology._Herat,_circa_1430.jpg'),
          caption: {
            en: 'A royal garden in a Herat manuscript of about 1430 (detail) — the painted world Jami grew up in.',
            fa: 'باغی شاهی در نسخه‌ای هراتی از حدود ۱۴۳۰ (جزئی از تصویر) — جهان نقاشی‌شده‌ای که جامی در آن بزرگ شد.',
            ps: 'په شاوخوا ۱۴۳۰ کې په یوه هراتي نسخه کې یو شاهي باغ (د انځور یوه برخه) — هغه انځور شوی جهان چې جامي پکې لوی شو.',
          },
        },
      },
      {
        heading: { en: 'Seven thrones', fa: 'هفت اورنگ', ps: 'اووه اورنګ' },
        body: [
          {
            en: 'His crown is the Haft Awrang — the Seven Thrones — seven long poems, among them Yusuf and Zulaikha, the love story retold for all Persian literature. Around the poems stand some 87 books and letters: commentary, grammar, Sufi lives, and the Baharestan, his “Spring Garden” in Sa’di’s manner.',
            fa: 'تاجش «هفت اورنگ» است — هفت مثنوی بلند، از جمله یوسف و زلیخا، داستان عشقی که برای همهٔ ادبیات پارسی باز گفته شد. گرداگرد شعرها نزدیک ۸۷ کتاب و نامه ایستاده است: شرح، دستور زبان، زندگی‌نامهٔ صوفیان، و بهارستان، «باغ بهار» او به شیوهٔ سعدی.',
            ps: 'د هغه تاج «هفت اورنګ» دی — اووه اوږده مثنوي، پکې یوسف او زلیخا، د مینې هغه کیسه چې د ټولې پارسي ادبیاتو لپاره بېرته وویل شوه. د شعرونو ګردچاپېر شاوخوا ۸۷ کتابونه او لیکونه ولاړ دي: شرحې، ګرامر، د صوفیانو ژوندلیکونه، او بهارستان، د هغه «د پسرلي باغ» د سعدي په ډول.',
          },
          {
            en: 'In his Nafahat al-Uns — lives of the Sufis — he wrote down 35 women of the path, Rabia of Balkh among them. Because Jami remembered her, the world still can.',
            fa: 'در «نفحات الانس» — زندگی‌نامهٔ صوفیان — ۳۵ زن اهل طریقت را نوشت، رابعهٔ بلخی در میانشان. چون جامی او را به یاد آورد، جهان هنوز می‌تواند.',
            ps: 'په خپل «نفحات الانس» — د صوفیانو ژوندلیکونو — کې یې د طریقت ۳۵ ښځې ولیکلې، د بلخ رابعه پکې. ځکه چې جامي هغه یاده کړه، نړۍ لا هم کولای شي.',
          },
        ],
      },
      {
        heading: { en: '“He was a Turk, and I am Tajik”', fa: '«او ترک بود و من تاجیک»', ps: '«هغه ترک و او زه تاجیک»' },
        body: [
          {
            en: 'Herat’s other giant, Alisher Navoi — founder of Turkic literature — sat at Jami’s feet as disciple and friend. Navoi wrote of him: “he was a Turk, and I am Tajik — we were close.” Two languages, one friendship, and a city rich enough to hold both.',
            fa: 'غول دیگر هرات، میرعلی‌شیر نوایی — بنیان‌گذار ادبیات ترکی — شاگرد و دوست جامی بود. نوایی در باره‌اش نوشت: «او ترک بود و من تاجیک — نزدیک بودیم.» دو زبان، یک دوستی، و شهری آن‌قدر غنی که هر دو را در خود جای دهد.',
            ps: 'د هرات بل ستر کس، میر علي‌شېر نوایي — د ترکي ادبیاتو بنسټګر — د جامي شاګرد او دوست و. نوایي د هغه په اړه ولیکل: «هغه ترک و او زه تاجیک — موږ نږدې وو.» دوې ژبې، یوه دوستي، او یو ښار چې دومره شتمن و چې دواړه پکې ځای شي.',
          },
        ],
      },
      {
        heading: { en: 'The poet who designed canals', fa: 'شاعری که کاریز طراحی کرد', ps: 'هغه شاعر چې کاریزونه یې ډیزاین کړل' },
        body: [
          {
            en: 'Jami the mystic was also Jami the engineer: his written manual on the design of Herat’s irrigation works remained a key reference for the city’s irrigation department into modern times. The man who mapped heaven also mapped water.',
            fa: 'جامی عارف، جامی مهندس هم بود: رساله‌اش در طراحی شبکهٔ آبیاری هرات تا روزگار نو مرجع اصلی ادارهٔ آبیاری شهر ماند. مردی که آسمان را نقشه کشید، آب را هم نقشه کشید.',
            ps: 'جامي عارف، جامي انجنیر هم و: د هرات د اوبو لګولو شبکې د ډیزاین په اړه یې لیکلی لارښود تر نوي وخته د ښار د اوبو لګولو ادارې اصلي مرجع پاتې شو. هغه سړي چې اسمان یې نقشه کړ، اوبه یې هم نقشه کړې.',
          },
          {
            en: 'He died in Herat on 9 November 1492, two days past his seventy-eighth birthday. The prince of Herat himself conducted the funeral, and the city turned out in great numbers to carry its poet home.',
            fa: 'در ۹ نومبر ۱۴۹۲ در هرات درگذشت، دو روز پس از هفتادوهشتمین زادروزش. شاهزادهٔ هرات خود نماز جنازه‌اش را خواند، و شهر با جمعیتی عظیم بیرون آمد تا شاعرش را به خانه بدرقه کند.',
            ps: 'هغه د ۱۴۹۲ د نوامبر په ۹مه په هرات کې مړ شو، د خپل اته اویایم زوکړې دوه ورځې وروسته. د هرات شهزاده پخپله یې جنازه وکړه، او ښار په لوی شمېر راووت چې خپل شاعر کور ته بدرګه کړي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Jami was born on 7 November 1414 at Kharjerd, in the district of Jam, and died in Herat on 9 November 1492.', fa: 'جامی در ۷ نومبر ۱۴۱۴ در خرجرد، از توابع جام، زاده شد و در ۹ نومبر ۱۴۹۲ در هرات درگذشت.', ps: 'جامي د ۱۴۱۴ د نوامبر په ۷مه په خرجرد، د جام په ولسوالۍ کې، وزېږېد او د ۱۴۹۲ د نوامبر په ۹مه په هرات کې مړ شو.' },
        source: 'Wikipedia — Jami',
      },
      {
        text: { en: 'His Haft Awrang — the Seven Thrones — gathers seven long poems, Yusuf and Zulaikha among them.', fa: '«هفت اورنگ» او هفت مثنوی بلند را گرد می‌آورد، یوسف و زلیخا در میانشان.', ps: 'د هغه «هفت اورنګ» اووه اوږده مثنوي راټولوي، یوسف او زلیخا پکې.' },
        source: 'Wikipedia — Jami',
      },
      {
        text: { en: 'Jami’s manual on irrigation design stayed a key reference for Herat’s irrigation department into modern times.', fa: 'رسالهٔ جامی در طراحی آبیاری تا روزگار نو مرجع اصلی ادارهٔ آبیاری هرات ماند.', ps: 'د اوبو لګولو ډیزاین په اړه د جامي لارښود تر نوي وخته د هرات د اوبو لګولو ادارې اصلي مرجع پاتې شو.' },
        source: 'Wikipedia — Jami',
      },
    ],
    sources: [
      { label: 'Wikipedia — Jami', url: 'https://en.wikipedia.org/wiki/Jami' },
      { label: 'British Library — Or. 6810, the manuscript of the portrait', url: 'https://commons.wikimedia.org/wiki/File:Jami,_holding_an_astrolabe_(portrait)._By_Behz%C3%A2d,_from_the_Romance_of_Alexander_by_Nez%C3%A2m%C3%AE._Manuscript_of_the_Khamseh_of_the_emir_%27Al%C3%AE_F%C3%A2rs%C3%AE_Barlas,_Herat_1494-1495;_British_Library,_Or._6810,_f_225_v.jpg' },
    ],
    credits: [
      'Hero photograph: Jami, in the guise of the sage Apollonius, holding an astrolabe, Herat, 1494–95 (attributed to Behzad) — public domain — British Library Or. 6810, via Wikimedia Commons.',
      'Section photograph: Herat court artist, c. 1430 — public domain — via Wikimedia Commons.',
    ],
    related: ['behzad', 'rabia-balkhi', 'herat-friday-mosque'],
  },
  {
    slug: 'rabia-balkhi',
    sections: [
      {
        heading: { en: 'The first woman’s voice in Persian', fa: 'نخستین صدای زن در شعر پارسی', ps: 'په پارسي شعر کې د ښځې لومړی غږ' },
        body: [
          {
            en: 'In the 900s, in Balkh, a woman known as Rabia — daughter of Ka’b — wrote poetry in Persian and in Arabic. She is the first woman known to have written in Persian at all, a contemporary of Rudaki, the father of Persian verse.',
            fa: 'در سدهٔ دهم، در بلخ، زنی به نام رابعه — دختر کعب — به پارسی و عربی شعر سرود. او نخستین زنی است که می‌شناسیم به پارسی شعر گفته است، هم‌روزگار رودکی، پدر شعر پارسی.',
            ps: 'په لسمه پېړۍ کې، په بلخ کې، یوې ښځې چې رابعه بلل کېږي — د کعب لور — په پارسي او عربي شعر ووایه. هغه لومړۍ ښځه ده چې پېژنو یې په پارسي یې شعر ویلی دی، د رودکي هممهاله، د پارسي شعر پلار.',
          },
          {
            en: 'Almost nothing certain is known of her life. What survives is a handful of verses, quoted by later writers who could not forget them — a voice carried across a thousand years by other people’s memory.',
            fa: 'از زندگی‌اش تقریباً هیچ چیز قطعی دانسته نیست. آنچه مانده مشتی بیت است، نقل‌شده از نویسندگان پسین که نتوانستند فراموششان کنند — صدایی که هزار سال با حافظهٔ دیگران سفر کرده است.',
            ps: 'د هغه له ژوند څخه نږدې هیڅ ډاډمن څه نه دي معلوم. هغه څه چې پاتې دي یو موټی بیتونه دي، د وروستیو لیکوالانو له خوا نقل شوي چې هېرولای یې نشوای — یو غږ چې زر کاله د نورو په حافظه کې سفر کړی دی.',
          },
        ],
      },
      {
        heading: { en: 'The legend — told as legend', fa: 'افسانه — به نام افسانه', ps: 'افسانه — د افسانې په نوم' },
        body: [
          {
            en: 'Three centuries later, the poet Attar told her story as a romance: Rabia loved Bektash, a slave of her brother’s; discovered, she was shut in a bathhouse, opened her veins, and wrote her last poem on the walls in her own blood as she died.',
            fa: 'سه قرن بعد، عطار داستانش را چون عاشقانه‌ای گفت: رابعه دل به بکتاش، غلام برادرش، باخت؛ چون راز آشکار شد، او را در حمامی بستند، رگ‌هایش را گشود و واپسین شعرش را با خون خود بر دیوارها نوشت و جان داد.',
            ps: 'درې پېړۍ وروسته، عطار یې کیسه د عاشقانه په توګه وویله: رابعه پر بکتاش، د خپل ورور پر غلام، مینه شوه؛ کله چې راز ښکاره شو، هغه یې په حمام کې بنده کړه، رګونه یې پرانستل او وروستی شعر یې په خپله وینه پر دیوالونو ولیکه او ساه یې ورکړه.',
          },
          {
            en: 'It is a story Afghans grow up hearing — and scholars are plain about it: François de Blois, who studied her verses, calls Attar’s tale worthless as a biography. The legend is told here as legend. The poems are the fact.',
            fa: 'این داستانی است که افغان‌ها با شنیدنش بزرگ می‌شوند — و دانشمندان در باره‌اش صریح‌اند: فرانسوا دو بلوآ، که ابیاتش را پژوهیده، روایت عطار را به‌عنوان زندگی‌نامه بی‌ارزش می‌خواند. افسانه اینجا به نام افسانه گفته می‌شود. شعرها واقعیت‌اند.',
            ps: 'دا هغه کیسه ده چې افغانان یې په اورېدو لویېږي — او پوهان یې په اړه څرګند دي: فرانسوا دو بلوا، چې د هغه بیتونه یې څېړلي، د عطار روایت د ژوندلیک په توګه بې ارزښته بولي. افسانه دلته د افسانې په نوم ویل کېږي. شعرونه حقیقت دي.',
          },
        ],
        image: {
          src: worldMedia('rabia-balkhi/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:The_Green_mosque_(masjid_Sabz).jpg'),
          caption: {
            en: 'The Green Mosque of Balkh — the mausoleum of Khwaja Abu Nasr Parsa, where Rabia’s shrine rests.',
            fa: 'مسجد سبز بلخ — آرامگاه خواجه ابونصر پارسا، جایی که مزار رابعه در آن است.',
            ps: 'د بلخ شین جومات — د خواجه ابو نصر پارسا مقبره، هلته چې د رابعې زیارت دی.',
          },
        },
      },
      {
        heading: { en: 'A shrine inside a shrine', fa: 'مزاری در دل مزاری', ps: 'په زیارت کې یو زیارت' },
        body: [
          {
            en: 'Her shrine stands today inside the mausoleum of Khwaja Abu Nasr Parsa (died 1460) in Balkh — the green-tiled building in the photograph. Conservation teams renovated the shrine between 2012 and 2016, caring for a tenth-century poet inside a fifteenth-century tomb.',
            fa: 'مزارش امروز در آرامگاه خواجه ابونصر پارسا (درگذشتهٔ ۱۴۶۰) در بلخ است — همان بنای سبزپوش عکس. گروه‌های مرمت میان ۲۰۱۲ و ۲۰۱۶ مزار را بازسازی کردند؛ شاعری از سدهٔ دهم در آرامگاهی از سدهٔ پانزدهم.',
            ps: 'زیارت یې نن د خواجه ابو نصر پارسا (مړ ۱۴۶۰) په مقبره کې دی په بلخ کې — هماغه شنه ودانۍ چې په عکس کې ده. د بیا رغونې ډلو د ۲۰۱۲ او ۲۰۱۶ ترمنځ زیارت ورغاوه؛ د لسمې پېړۍ یوه شاعره د پنځلسمې پېړۍ په مقبره کې.',
          },
          {
            en: 'And her name is on the map: schools, hospitals and roads carry Rabia’s name in Afghanistan, in Iran, and in Pakistan’s Balochistan. In 1974 Afghan cinema made her its subject — Rabia of Balkh, a landmark film of a young film industry.',
            fa: 'و نامش بر نقشه است: مکتب‌ها، شفاخانه‌ها و جاده‌ها در افغانستان، ایران و بلوچستان پاکستان نام رابعه را دارند. در ۱۹۷۴ سینمای افغانستان او را موضوع خود کرد — «رابعهٔ بلخی»، فیلمی ماندگار از صنعتی جوان.',
            ps: 'او نوم یې پر نقشه دی: ښوونځي، روغتونونه او سړکونه په افغانستان، ایران او د پاکستان په بلوچستان کې د رابعې نوم لري. په ۱۹۷۴ کې د افغانستان سینما هغه خپل موضوع کړه — «د بلخ رابعه»، د یوه ځوان صنعت یوه مشهوره فلم.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Rabia of Balkh is the first known woman poet of the Persian language, a contemporary of Rudaki (died 940/41).', fa: 'رابعهٔ بلخی نخستین شاعر زن شناخته‌شدهٔ زبان پارسی است، هم‌روزگار رودکی (درگذشتهٔ ۹۴۰/۴۱).', ps: 'د بلخ رابعه د پارسي ژبې لومړۍ پېژندل شوې ښځینه شاعره ده، د رودکي هممهاله (مړ ۹۴۰/۴۱).' },
        source: 'Encyclopaedia Iranica — Women Poets project',
      },
      {
        text: { en: 'Attar’s love story of Rabia and Bektash, written centuries later, is dismissed by scholar François de Blois as having no value as a biographical source.', fa: 'داستان عشق رابعه و بکتاش از عطار، که قرن‌ها بعد نوشته شد، از سوی فرانسوا دو بلوآ به‌عنوان منبع زندگی‌نامه بی‌ارزش خوانده شده است.', ps: 'د رابعې او بکتاش د مینې کیسه د عطار، چې پېړۍ وروسته لیکل شوې، فرانسوا دو بلوا د ژوندلیک سرچینې په توګه بې ارزښته بللې ده.' },
        source: 'Encyclopaedia Iranica / Wikipedia — Rabia Balkhi',
      },
      {
        text: { en: 'Her shrine stands in the Khwaja Abu Nasr Parsa mausoleum in Balkh and was renovated in 2012–2016.', fa: 'مزارش در آرامگاه خواجه ابونصر پارسا در بلخ است و در ۲۰۱۲–۲۰۱۶ مرمت شد.', ps: 'زیارت یې په بلخ کې د خواجه ابو نصر پارسا په مقبره کې دی او په ۲۰۱۲–۲۰۱۶ کې ورغول شو.' },
        source: 'Conservation reports, via Wikipedia — Rabia Balkhi',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Women Poets project (Rabia)' },
      { label: 'Wikipedia — Rabia Balkhi', url: 'https://en.wikipedia.org/wiki/Rabia_Balkhi' },
    ],
    credits: [
      'Hero and section photographs: AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['jami-of-herat', 'rumi-of-balkh', 'blue-mosque-of-mazar'],
  },
  {
    slug: 'khushal-khan',
    sections: [
      {
        heading: { en: 'A chief at twenty-eight', fa: 'سرداری در بیست‌وهشت‌سالگی', ps: 'په اته ویشت کلنۍ کې یو مشر' },
        body: [
          {
            en: 'Khushal Khan Khattak was born in May or June 1613 at Akora Khattak, in the Pashtun homeland — today’s Khyber Pakhtunkhwa, in Pakistan. In 1641, aged twenty-eight, he was appointed chief of the Khattak tribe under the Mughal emperor Shah Jahan.',
            fa: 'خوشحال‌خان ختک در می یا جون ۱۶۱۳ در اکوره ختک، در سرزمین پشتون‌ها — خیبر پختونخوای امروز، در پاکستان — زاده شد. در ۱۶۴۱، در بیست‌وهشت‌سالگی، از سوی شاه جهان، امپراتور مغول، سردار قبیلهٔ ختک شد.',
            ps: 'خوشحال خان خټک د ۱۶۱۳ په می یا جون کې په اکوړه خټک، د پښتنو په ټاټوبي — د نن خیبر پښتونخوا، په پاکستان کې — وزېږېد. په ۱۶۴۱ کې، په اته ویشت کلنۍ کې، د مغول امپراتور شاه جهان له خوا د خټکو قبیلې مشر شو.',
          },
          {
            en: 'He hunted, he governed, he fought — and through it all he wrote, in Pashto, at a time when Pashto was a language of the spoken word far more than of the page.',
            fa: 'شکار کرد، حکومت کرد، جنگید — و در همهٔ این‌ها به پشتو نوشت، در روزگاری که پشتو زبان گفتار بود بسی بیش از زبان صفحه.',
            ps: 'هغه ښکار وکړ، حکومت یې وکړ، وجنګېده — او په دې ټولو کې یې په پښتو ولیکل، په هغه وخت کې چې پښتو د خبرو ژبه وه، د لیکلې مخ څخه ډېره.',
          },
        ],
      },
      {
        heading: { en: 'The emperor’s prisoner', fa: 'زندانی امپراتور', ps: 'د امپراتور بندي' },
        body: [
          {
            en: 'Under Aurangzeb the favour ended: Khushal was arrested and held for years in the fortresses of Gwalior and Ranthambore, from 1658 until his release in 1668. He came home preaching the opposite of obedience — Pashtun union against the Mughals.',
            fa: 'در روزگار اورنگ‌زیب آن لطف پایان یافت: خوشحال بازداشت شد و سال‌ها در قلعه‌های گوالیور و رنتمبور زندانی ماند، از ۱۶۵۸ تا رهایی‌اش در ۱۶۶۸. به خانه برگشت و برعکس اطاعت را موعظه کرد — اتحاد پشتون‌ها در برابر مغولان.',
            ps: 'د اورنګزېب په وخت کې هغه مهرباني پای ته ورسېده: خوشحال ونیول شو او کلونه د ګوالیور او رنتمبور په کلاګانو کې بندي پاتې شو، له ۱۶۵۸ څخه تر ۱۶۶۸ پورې یې تر خوشې کېدو. هغه کور ته راستون شو او د اطاعت برعکس یې تبلیغ کړ — د مغولانو پر وړاندې د پښتنو یووالی.',
          },
          {
            en: 'History remembers him as the father of Pashto literature and the national poet of Afghanistan — a title earned as much by the sword he preached with as by the pen.',
            fa: 'تاریخ او را پدر ادبیات پشتو و شاعر ملی افغانستان می‌خواند — لقبی که به همان اندازه با شمشیری به دست آمد که با آن موعظه می‌کرد تا با قلم.',
            ps: 'تاریخ هغه د پښتو ادبیاتو پلار او د افغانستان ملي شاعر بولي — هغه لقب چې هومره په هغه توره ترلاسه شو چې تبلیغ یې پرې کاوه لکه په قلم.',
          },
        ],
        image: {
          src: worldMedia('khushal-khan/s1.webp'),
          credit: P('Unknown author (manuscript, 1689–90)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:(Falconry_manuscript)._Khushal_Khan_Khatak._Baz-nama,_(The_Book_of_Falconry)._Central_Asia_-_Afghanistan,_1689-90_CE.jpg'),
          caption: {
            en: 'A folio of the Baz-nama manuscript — Khushal’s book of falconry, copied in 1689–90, the very years of his death.',
            fa: 'برگی از «بازنامه»، کتاب بازداری خوشحال، رونویسی‌شده در ۱۶۸۹–۹۰ — درست سال‌های مرگ او.',
            ps: 'د «بازنامه»، د خوشحال د باز ساتنې کتاب، یوه پاڼه، په ۱۶۸۹–۹۰ کې لیکل شوې — سم د هغه د مړینې کلونه.',
          },
        },
      },
      {
        heading: { en: '45,000 poems', fa: '۴۵٬۰۰۰ شعر', ps: '۴۵٬۰۰۰ شعرونه' },
        body: [
          {
            en: 'Some historians credit Khushal with more than 45,000 poems. His Diwan alone runs to some 16,000 couplets, and beside the poetry stand whole books: the Baz-nama on falconry, the Swat-nama on the valley he fought for, works on medicine and on the conduct of life.',
            fa: 'برخی مورخان بیش از ۴۵٬۰۰۰ شعر را به خوشحال نسبت می‌دهند. تنها دیوانش نزدیک ۱۶٬۰۰۰ بیت دارد، و کنار شعرها کتاب‌های کامل ایستاده‌اند: بازنامه در بازداری، سوات‌نامه در بارهٔ دره‌ای که برایش جنگید، و آثاری در پزشکی و آیین زندگی.',
            ps: 'ځینې تاریخپوهان خوشحال ته تر ۴۵٬۰۰۰ ډېر شعرونه منسوبوي. یوازې دیوان یې شاوخوا ۱۶٬۰۰۰ بیتونه لري، او د شعرونو تر څنګ بشپړ کتابونه ولاړ دي: بازنامه د باز ساتنې په اړه، سوات‌نامه د هغې درې په اړه چې جګړه یې ور لپاره وکړه، او په طب او د ژوند په آدابو اثار.',
          },
          {
            en: 'One man, writing in a language the empires around him did not write in, built it a library. That is why the title “father of Pashto literature” is not a courtesy — it is a measurement.',
            fa: 'یک مرد، نویسنده به زبانی که امپراتوری‌های گرداگردش به آن نمی‌نوشتند، برایش کتابخانه‌ای ساخت. از این روست که لقب «پدر ادبیات پشتو» تعارف نیست — اندازه است.',
            ps: 'یوه سړي، په هغه ژبه لیکل چې شاوخوا امپراتوریو پرې نه لیکل، هغې ته یو کتابتون جوړ کړ. له همدې امله د «پښتو ادبیاتو پلار» لقب تعارف نه دی — اندازه ده.',
          },
        ],
      },
      {
        heading: { en: '“Where no Mughal dust may fall”', fa: '«جایی که غبار مغول ننشیند»', ps: '«هلته چې د مغولو خاوره نه پرېوځي»' },
        body: [
          {
            en: 'He asked to be buried where “the dust of Mughal horses’ hoofs may not fall on his grave”. He died in February 1689 at Dambara, in Tirah, and his grave at Chashmai village, by Akora Khattak, carries his own inscription: “I have taken up the sword to defend the pride of the Afghan — I am Khushal Khattak, the honourable man of the age.”',
            fa: 'خواست او را جایی دفن کنند که «غبار سم اسب‌های مغول بر گورش ننشیند». در فبروری ۱۶۸۹ در دمبَره، در تیره، درگذشت، و گورش در روستای چشمه‌ای، نزدیک اکوره ختک، نوشتهٔ خودش را دارد: «شمشیر برداشتم تا از غرور افغان دفاع کنم — من خوشحال ختکم، مرد شریف روزگار.»',
            ps: 'هغه وغوښتل چې هلته ښخ شي چې «د مغولو د اسونو د سومانو خاوره پر قبر ونه لوېږي». هغه د ۱۶۸۹ په فبرورۍ کې په ډمبَره، په تیره کې، مړ شو، او قبر یې د اکوړه خټک تر څنګ په چشمه‌یي کلي کې خپله لیکنه لري: «ما توره واخیسته چې د افغان له غرور څخه دفاع وکړم — زه خوشحال خټک یم، د وخت شریف سړی.»',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Khushal Khan Khattak (1613–1689) is honoured as the father of Pashto literature and the national poet of Afghanistan.', fa: 'خوشحال‌خان ختک (۱۶۱۳–۱۶۸۹) پدر ادبیات پشتو و شاعر ملی افغانستان خوانده می‌شود.', ps: 'خوشحال خان خټک (۱۶۱۳–۱۶۸۹) د پښتو ادبیاتو پلار او د افغانستان ملي شاعر بلل کېږي.' },
        source: 'Wikipedia — Khushal Khan Khattak',
      },
      {
        text: { en: 'Made Khattak chief in 1641 at twenty-eight, he was imprisoned by Aurangzeb from 1658 to 1668, then preached Pashtun union.', fa: 'در ۱۶۴۱ در بیست‌وهشت‌سالگی سردار ختک شد، از ۱۶۵۸ تا ۱۶۶۸ زندانی اورنگ‌زیب بود، و سپس اتحاد پشتون‌ها را موعظه کرد.', ps: 'په ۱۶۴۱ کې په اته ویشت کلنۍ کې د خټکو مشر شو، له ۱۶۵۸ تر ۱۶۶۸ پورې د اورنګزېب بندي و، او بیا یې د پښتنو یووالی تبلیغ کړ.' },
        source: 'Wikipedia — Khushal Khan Khattak',
      },
      {
        text: { en: 'His Diwan holds some 16,000 couplets; some historians credit him with more than 45,000 poems in all.', fa: 'دیوانش نزدیک ۱۶٬۰۰۰ بیت دارد؛ برخی مورخان در مجموع بیش از ۴۵٬۰۰۰ شعر به او نسبت می‌دهند.', ps: 'دیوان یې شاوخوا ۱۶٬۰۰۰ بیتونه لري؛ ځینې تاریخپوهان هغه ته په ټوله کې تر ۴۵٬۰۰۰ ډېر شعرونه منسوبوي.' },
        source: 'Wikipedia — Khushal Khan Khattak',
      },
    ],
    sources: [
      { label: 'Wikipedia — Khushal Khan Khattak', url: 'https://en.wikipedia.org/wiki/Khushal_Khan_Khattak' },
    ],
    credits: [
      'Hero photograph: folio of the Baz-nama manuscript, 1689–90 — public domain — via Wikimedia Commons.',
    ],
    related: ['landay', 'attan', 'maiwand-and-malalai'],
  },
  {
    slug: 'landay',
    sections: [
      {
        heading: { en: 'Nine syllables, then thirteen', fa: 'نه هجا، سپس سیزده', ps: 'نه څپې، بیا دیارلس' },
        body: [
          {
            en: 'A landay is two lines and exactly twenty-two syllables — nine in the first line, thirteen in the second — and it must end on the sound “ma” or “na”. Inside that tiny cage, a whole life has to fit: a lover, a war, a homeland, a grief.',
            fa: 'لندی دو بیت است و درست بیست‌ودو هجا — نه در بیت نخست، سیزده در بیت دوم — و باید به آوای «مه» یا «نه» پایان یابد. در آن قفس خورد باید یک زندگی کامل جا شود: عاشقی، جنگی، وطنی، اندوهی.',
            ps: 'لنډۍ دوه بیتونه دي او سم دوه ویشت څپې — نه په لومړي بیت کې، دیارلس په دویم کې — او باید په «مه» یا «نه» غږ پای ته ورسېږي. په هغه کوچني قفس کې باید یو بشپړ ژوند ځای شي: یو مین، یوه جګړه، یو وطن، یو غم.',
          },
          {
            en: 'Landays are oral and anonymous: no author signs them, because every woman who sings one rewrites it a little. They are sung aloud, often to the beat of a hand drum, at weddings, at work, at the well.',
            fa: 'لندی‌ها شفاهی و بی‌نام‌اند: هیچ‌کس امضایشان نمی‌کند، چون هر زنی که یکی را می‌خواند کمی بازنویسی‌اش می‌کند. بلند خوانده می‌شوند، اغلب با ضرب دهل دستی، در عروسی‌ها، سر کار، کنار چاه.',
            ps: 'لنډۍ شفاهي او بې نومه دي: هیڅوک یې نه لاسلیکوي، ځکه هره ښځه چې یوه یې وايي لږ یې بېرته لیکي. په لوړ غږ ویل کېږي، اکثر د لاسي ډهول په ټک، په ودونو کې، په کار کې، د څاه تر څنګ.',
          },
        ],
        image: {
          src: worldMedia('landay/s1.webp'),
          credit: P('Spc. Kristina Truluck', 'Public domain', "https://commons.wikimedia.org/wiki/File:Women%27s_center_in_Kandahar_120202-A-VB845-001.jpg"),
          caption: {
            en: 'Women and girls at a women’s centre in Kandahar — landays are born in gatherings like this one.',
            fa: 'زنان و دختران در مرکز زنان قندهار — لندی‌ها در گردهمایی‌هایی چنین زاده می‌شوند.',
            ps: 'ښځې او نجونې په کندهار کې د ښځو په یوه مرکز کې — لنډۍ په داسې غونډو کې زېږي.',
          },
        },
      },
      {
        heading: { en: 'The women’s newspaper', fa: 'روزنامهٔ زنان', ps: 'د ښځو ورځپاڼه' },
        body: [
          {
            en: 'The landay is made by and for the more than twenty million Pashtun women who live across the Afghanistan–Pakistan border. In two lines it reports what no newspaper reaches: separation from a lover sent to war, anger at a forced marriage, pride, mockery, longing for home.',
            fa: 'لندی ساختهٔ بیش از بیست میلیون زن پشتون است که در دو سوی مرز افغانستان و پاکستان زندگی می‌کنند، و برای همان‌هاست. در دو بیت آنچه را گزارش می‌دهد که هیچ روزنامه‌ای به آن نمی‌رسد: جدایی از معشوقی رفته به جنگ، خشم از ازدواجی اجباری، غرور، ریشخند، دلتنگی خانه.',
            ps: 'لنډۍ د هغو تر شلو میلیونو ډېرو پښتنو ښځو جوړه ده چې د افغانستان–پاکستان پولې دواړو غاړو ته ژوند کوي، او د هماغو لپاره ده. په دوو بیتونو کې هغه څه راپوروي چې هیڅ ورځپاڼه ورته نه رسېږي: له هغه مین څخه بېلتون چې جګړې ته تللی، پر جبري واده غوسه، غرور، ملنډې، د کور یاد.',
          },
          {
            en: 'One landay, as translated in Poetry magazine, runs: “I call. You’re stone. / One day you’ll look and find I’m gone.” Two lines — and a whole marriage, a whole war, inside them.',
            fa: 'یک لندی، چنان‌که در مجلهٔ «پوئتری» ترجمه شده، چنین است: «صدا می‌زنم. تو سنگی. / روزی نگاه خواهی کرد و خواهی دید که رفته‌ام.» دو بیت — و یک ازدواج کامل، یک جنگ کامل، در درونشان.',
            ps: 'یوه لنډۍ، لکه څنګه چې په «پوئټري» مجله کې ژباړل شوې، داسې ده: «زه غږ کوم. ته ډبره یې. / یوه ورځ به وګورې او ومومې چې زه تللې یم.» دوه بیتونه — او یو بشپړ واده، یوه بشپړه جګړه، په دننه کې یې.',
          },
        ],
      },
      {
        heading: { en: 'The world stops to listen', fa: 'جهان می‌ایستد و گوش می‌دهد', ps: 'نړۍ درېږي او غوږ نیسي' },
        body: [
          {
            en: 'In June 2013 the American magazine Poetry devoted its entire issue to landays — reporting by Eliza Griswold, photographs by Seamus Murphy — and a book followed in 2014: I Am the Beggar of the World. The shortest poems of the Pashtun hills had reached the world’s largest poetry audience.',
            fa: 'در جون ۲۰۱۳ مجلهٔ آمریکایی «پوئتری» تمام شماره‌اش را به لندی‌ها اختصاص داد — گزارش الیزا گریسولد، عکس‌های شیموس مورفی — و در ۲۰۱۴ کتابی آمد: «من گدای جهانم». کوتاه‌ترین شعرهای تپه‌های پشتون به بزرگ‌ترین مخاطبان شعر جهان رسیده بود.',
            ps: 'د ۲۰۱۳ په جون کې امریکایي مجلې «پوئټري» خپله ټوله ګڼه لنډیو ته ځانګړې کړه — د الیزا ګریسولډ راپور، د شیموس مرفي عکسونه — او په ۲۰۱۴ کې یو کتاب راغی: «زه د نړۍ فقیره یم». د پښتنو غونډیو تر ټولو لنډ شعرونه د نړۍ تر ټولو لویو شعر لوستونکو ته رسېدلي وو.',
          },
          {
            en: 'Yet the landay’s true archive is not print. It is memory — carried by women who never wrote their names, in a form any listener can hold after one hearing.',
            fa: 'اما بایگانی راستین لندی چاپ نیست. حافظه است — حمل‌شده با زنانی که هرگز نامشان را ننوشتند، در قالبی که هر شنونده‌ای پس از یک بار شنیدن نگهش می‌دارد.',
            ps: 'خو د لنډۍ رښتینی ارشیف چاپ نه دی. حافظه ده — د هغو ښځو له خوا وړل شوې چې هېڅکله یې خپل نومونه ونه لیکل، په داسې قالب کې چې هر اورېدونکی یې له یو ځل اورېدو وروسته ساتلای شي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'A landay has exactly 22 syllables — 9 in the first line, 13 in the second — and ends with the sound “ma” or “na”.', fa: 'لندی درست ۲۲ هجا دارد — ۹ در بیت نخست، ۱۳ در بیت دوم — و با آوای «مه» یا «نه» پایان می‌یابد.', ps: 'لنډۍ سم ۲۲ څپې لري — ۹ په لومړي بیت کې، ۱۳ په دویم کې — او په «مه» یا «نه» غږ پای ته رسېږي.' },
        source: 'Poetry Foundation — Landays',
      },
      {
        text: { en: 'Landays are an oral, anonymous folk form made by and for the more than twenty million Pashtun women across the Afghanistan–Pakistan border.', fa: 'لندی‌ها قالبی شفاهی و بی‌نام و مردمی‌اند، ساختهٔ بیش از بیست میلیون زن پشتون در دو سوی مرز افغانستان و پاکستان، و برای همان‌ها.', ps: 'لنډۍ یو شفاهي، بې نومه ولسي قالب دی، د افغانستان–پاکستان پولې دواړو غاړو ته د تر شلو میلیونو ډېرو پښتنو ښځو جوړ او د هماغو لپاره.' },
        source: 'Poetry Foundation — Landays',
      },
      {
        text: { en: 'Poetry magazine devoted its whole June 2013 issue to landays; the collection I Am the Beggar of the World followed in 2014.', fa: 'مجلهٔ «پوئتری» تمام شمارهٔ جون ۲۰۱۳ خود را به لندی‌ها اختصاص داد؛ مجموعهٔ «من گدای جهانم» در ۲۰۱۴ آمد.', ps: '«پوئټري» مجلې خپله ټوله جون ۲۰۱۳ ګڼه لنډیو ته ځانګړې کړه؛ ټولګه «زه د نړۍ فقیره یم» په ۲۰۱۴ کې راغله.' },
        source: 'Poetry Foundation / Poetry magazine (June 2013)',
      },
    ],
    sources: [
      { label: 'Poetry Foundation — Afghan Landays (Poetry magazine, June 2013)' },
      { label: 'Wikipedia — Landay (poetry)', url: 'https://en.wikipedia.org/wiki/Landay_(poetry)' },
    ],
    credits: [
      'Hero photograph: Capt. Anastasia Burgess — public domain — via Wikimedia Commons.',
      'Section photograph: Spc. Kristina Truluck — public domain — via Wikimedia Commons.',
      'Example landay quoted in the translation published by Poetry magazine (June 2013).',
    ],
    related: ['khushal-khan', 'rabia-balkhi', 'maiwand-and-malalai'],
  },
  {
    slug: 'ahmad-shah-baba',
    sections: [
      {
        heading: { en: 'A prisoner, then a cavalryman', fa: 'نخست اسیر، سپس سوارکار', ps: 'لومړی بندي، بیا سپور' },
        body: [
          {
            en: 'Ahmad Khan was born about 1722 — some authorities say 1723 — in Multan or in Herat; the sources themselves disagree, and the disagreement is printed here rather than hidden. He was a Sadozai of the Popalzai tribe, second son of Mohammad Zaman Khan, a hereditary chief of the Abdali tribal confederation.',
            fa: 'احمد خان حدود ۱۷۲۲ — برخی مراجع ۱۷۲۳ می‌گویند — در مولتان یا در هرات زاده شد؛ خود منابع هم‌صدا نیستند، و آن ناسازگاری اینجا چاپ می‌شود، نه پنهان. او صدوزایی از قبیلهٔ پوپلزایی بود، پسر دوم محمد زمان‌خان، سردار موروثی کنفدراسیون قبیله‌ای ابدالی.',
            ps: 'احمد خان شاوخوا ۱۷۲۲ — ځینې مراجع ۱۷۲۳ وايي — په ملتان یا په هرات کې وزېږېد؛ خپلې سرچینې همغږي نه دي، او هغه اختلاف دلته چاپېږي، نه پټېږي. هغه د پوپلزایي قبیلې سدوزی و، د محمد زمان خان دویم زوی، د ابدالي قبیلوي کنفدراسیون موروثي مشر.',
          },
          {
            en: 'As the 1911 Encyclopaedia Britannica tells it, the boy fell into the hands of the hostile Ghilzais and was kept prisoner at Kandahar — until March 1738, when Nader Shah of Persia took the city, freed him, and soon gave him command of a body of cavalry composed chiefly of Abdalis. He rose to command the Abdali horse in Nader’s army.',
            fa: 'چنان‌که بریتانیکای ۱۹۱۱ می‌گوید، پسر به دست غلجایی‌های دشمن افتاد و در قندهار زندانی ماند — تا مارچ ۱۷۳۸، که نادر شاه افشار شهر را گرفت، او را آزاد کرد و دیری نگذشت که فرماندهی سواره‌نظامی بیشتر از ابدالیان را به او داد. او در سپاه نادر به فرماندهی سواران ابدالی رسید.',
            ps: 'لکه څنګه چې د ۱۹۱۱ بریتانیکا وايي، هلک د دښمنو غلجیانو لاس ته ولوېد او په کندهار کې بندي پاتې شو — تر هغه چې د ۱۷۳۸ په مارچ کې د فارس نادر شاه ښار ونیو، هغه یې ازاد کړ او لږ وروسته یې هغه ته د سپرو قومانده ورکړه چې ډېری یې ابدالیان وو. هغه د نادر په پوځ کې د ابدالي سپرو قومندان شو.',
          },
        ],
      },
      {
        heading: { en: 'June 1747 — the master is murdered', fa: 'جون ۱۷۴۷ — ارباب کشته می‌شود', ps: 'جون ۱۷۴۷ — بادار وژل کېږي' },
        body: [
          {
            en: 'In June 1747 Nader Shah was assassinated, and his Afghan commander was suddenly masterless. The Library of Congress’s country study lists what Ahmad held at that moment: descent from Sado, eponym of the Sadozai; a name as a charismatic leader and seasoned warrior; a trained, mobile force of several thousand cavalrymen — and part of Nader Shah’s own treasury.',
            fa: 'در جون ۱۷۴۷ نادر شاه ترور شد، و فرمانده افغانش ناگهان بی‌ارباب ماند. پژوهش کشوری کتابخانهٔ کنگره آنچه را احمد در آن دم در دست داشت برمی‌شمارد: نسب از سدو، نیای صدوزایی‌ها؛ نامی چون رهبری کاریزماتیک و جنگاوری آزموده؛ نیرویی آموزش‌دیده و چابک از چند هزار سوارکار — و بخشی از خزانهٔ خود نادر شاه.',
            ps: 'د ۱۷۴۷ په جون کې نادر شاه ووژل شو، او افغان قومندان یې ناڅاپه بې باداره پاتې شو. د کانګرس کتابتون هېواد-څېړنه هغه څه شمېري چې احمد په هغه شېبه کې درلودل: له سدو څخه نسب، د سدوزیو نیکه؛ د یوه کاریزماتیک مشر او ازمېل شوي جنګیالي نوم؛ یو روزل شوی، چابک ځواک له څو زرو سپرو څخه — او د نادر شاه د خزانې یوه برخه.',
          },
          {
            en: 'The age’s most famous stone came to him in those years. Iranica’s account of the Koh-i-Noor tells how Shahrokh, Nader’s grandson, tortured by a chief who wanted the diamond’s hiding place, was rescued at the last minute by Ahmad Shah — and gave him the diamond in gratitude. It remained in Kabul, Iranica says, for more than sixty years.',
            fa: 'نام‌آورترین سنگ آن روزگار در همان سال‌ها به او رسید. روایت ایرانیکا از کوه نور می‌گوید شاهرخ، نوهٔ نادر، که سرداری به شکنجه‌اش گرفته بود تا جای الماس را بیابد، در واپسین دم به دست احمد شاه نجات یافت — و الماس را از سر سپاس به او داد. ایرانیکا می‌گوید الماس بیش از شصت سال در کابل ماند.',
            ps: 'د هغه وخت تر ټولو مشهوره ډبره په هماغو کلونو کې هغه ته ورسېده. د کوه نور په اړه د ایرانیکا روایت وايي شاهرخ، د نادر لمسی، چې یوه مشر د الماس د پټنځای لپاره شکنجه کاوه، په وروستۍ شېبه کې د احمد شاه له خوا وژغورل شو — او الماس یې هغه ته د مننې په توګه ورکړ. ایرانیکا وايي الماس تر شپېتو ډېر کلونه په کابل کې پاتې شو.',
          },
        ],
      },
      {
        heading: { en: 'The jirga at Sher-e Sorkh', fa: 'جرگهٔ شیر سرخ', ps: 'د شېر سرخ جرګه' },
        body: [
          {
            en: 'At a jirga — an assembly of elders — held at the holy shrine of Sher-e Sorkh, five kilometres southeast of Kandahar, the Abdali elected Ahmad Khan their supreme chief, and soon after he was formally crowned Ahmad Shah. So the Encyclopaedia Iranica records it: the election and the crowning of 1747 are documented; coins were struck in his name, and Kandahar became his capital.',
            fa: 'در جرگه‌ای — گردهمایی بزرگان — در زیارتگاه شیر سرخ، پنج کیلومتری جنوب‌شرق قندهار، ابدالیان احمد خان را سردار برتر خود برگزیدند و دیری نگذشت که رسماً احمد شاه تاج گرفت. ایرانیکا چنین ثبتش کرده است: انتخاب و تاج‌گذاری ۱۷۴۷ مستند است؛ سکه به نامش زده شد و قندهار پایتختش شد.',
            ps: 'په یوه جرګه کې — د مشرانو غونډه — د شېر سرخ په زیارت کې، د کندهار پنځه کیلومتره سویل ختیځ ته، ابدالیانو احمد خان خپل تر ټولو لوی مشر وټاکه، او لږ وروسته هغه په رسمي توګه د احمد شاه په نوم تاج شو. ایرانیکا یې داسې ثبتوي: د ۱۷۴۷ ټاکنه او تاج اېښودنه مستند دي؛ سکه یې په نوم ووهل شوه او کندهار یې پلازمېنه شوه.',
          },
          {
            en: 'On that occasion, Iranica says, the confederation took a new name from his title: Durr-i-Durran, “Pearl of Pearls” — the Abdali became the Durrani. Why the pearl? Iranica, citing Bellew, offers the small pearl-studded ring the Abdali wore in the right ear; the Library of Congress wonders if it came from a dream, or from the pearl earrings of Nader’s royal guard. Two scholarly bodies, two hedged answers — the title’s origin is honestly uncertain.',
            fa: 'ایرانیکا می‌گوید در همان‌جا کنفدراسیون نام تازه‌ای از لقب او گرفت: درّ درّان، «مروارید مرواریدها» — ابدالی درانی شد. چرا مروارید؟ ایرانیکا، به نقل از بلو، حلقهٔ خورد مرواریدنشانی را پیش می‌کشد که ابدالیان در گوش راست می‌زدند؛ کتابخانهٔ کنگره گمان می‌برد شاید از خوابی آمده باشد، یا از گوشواره‌های مروارید نگهبانان شاهی نادر. دو نهاد دانشی، دو پاسخ محتاط — خاستگاه لقب صادقانه نامعلوم است.',
            ps: 'ایرانیکا وايي په هماغه ځای کې کنفدراسیون له هغه لقب څخه نوی نوم واخیست: درّ درّان، «د مرغلرو مرغلره» — ابدالي دراني شو. ولې مرغلره؟ ایرانیکا، د بلو په حواله، هغه کوچنۍ مرغلره نښانې کړۍ وړاندې کوي چې ابدالیانو په ښي غوږ کې اچوله؛ د کانګرس کتابتون ګومان کوي ښايي له یوه خوب څخه راغلی وي، یا د نادر د شاهي ساتونکو له مرغلري غوږوالو څخه. دوه علمي بنسټونه، دوه محتاط ځوابونه — د لقب سرچینه په رښتیا نامعلومه ده.',
          },
          {
            en: 'Afghan tradition tells the choosing more warmly: that the jirga sat nine days, and that the Sufi Sabir Shah set a sheaf of wheat in Ahmad’s turban as his crown. Later accounts relate it; Iranica’s scholarly record does not. The drawing below — by the Afghan artist Abdul Ghafoor Breshna, made before 1943 — shows that beloved scene as Afghans imagine it.',
            fa: 'سنت افغان‌ها این گزینش را گرم‌تر می‌گوید: که جرگه نه روز نشست، و صابر شاه صوفی خوشه‌ای گندم در دستار احمد نهاد و آن تاجش شد. روایت‌های پسین چنین می‌گویند؛ سند دانشی ایرانیکا نه. نقاشی زیر — از هنرمند افغان عبدالغفور برشنا، ساختهٔ پیش از ۱۹۴۳ — همان صحنهٔ محبوب را نشان می‌دهد، چنان‌که افغان‌ها تصورش می‌کنند.',
            ps: 'د افغانانو دود دا ټاکنه تودتره وايي: چې جرګه نهه ورځې کېناسته، او صوفي صابر شاه د غنمو یو وږی د احمد په پګړۍ کې کېښود او هغه یې تاج شو. وروستي روایتونه یې داسې وايي؛ د ایرانیکا علمي سند نه. لاندې انځور — د افغان هنرمند عبدالغفور برشنا، له ۱۹۴۳ مخکې جوړ شوی — هماغه ګرانه صحنه ښيي، لکه څنګه چې افغانان یې انځوروي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-baba/s1.webp'),
          credit: P('Abdul Ghafoor Breshna', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Coronation_of_Ahmad_Shah_Durrani_in_1747_by_Breshna.jpg'),
          caption: {
            en: 'The legendary crowning at Sher-e Sorkh, as imagined by the Afghan artist Abdul Ghafoor Breshna (before 1943).',
            fa: 'تاج‌گذاری افسانه‌ای در شیر سرخ، چنان‌که هنرمند افغان عبدالغفور برشنا (پیش از ۱۹۴۳) تصورش کرد.',
            ps: 'په شېر سرخ کې افسانوي تاج اېښودنه، لکه څنګه چې افغان هنرمند عبدالغفور برشنا (له ۱۹۴۳ مخکې) انځور کړې ده.',
          },
        },
      },
      {
        heading: { en: 'First, make a country', fa: 'نخست، کشوری بساز', ps: 'لومړی، یو هېواد جوړ کړه' },
        body: [
          {
            en: 'He began, the Library of Congress says, by capturing Ghazni from the Ghilzai Pashtuns, and then wresting Kabul from its local ruler. In 1749 the Mughal ruler ceded him Sindh and the lands west of the Indus — Delhi bought safety for its capital by giving up an empire’s western third.',
            fa: 'کتابخانهٔ کنگره می‌گوید او نخست غزنی را از پشتون‌های غلجایی گرفت، و سپس کابل را از حاکم محلی‌اش. در ۱۷۴۹ فرمانروای مغول سند و سرزمین‌های باختر سند را به او واگذاشت — دهلی امنیت پایتختش را با دادن یک‌سوم باختری امپراتوری خرید.',
            ps: 'د کانګرس کتابتون وايي هغه لومړی غزني له غلجي پښتنو څخه ونیو، او بیا یې کابل له خپل سیمه‌ییز واکمن څخه واخیست. په ۱۷۴۹ کې مغول واکمن هغه ته سند او د سند سیند لوېدیځې خاورې وسپارلې — ډیلي د خپلې پلازمېنې خوندیتوب د امپراتورۍ د لوېدیځې درېیمې برخې په ورکولو واخیست.',
          },
          {
            en: 'He governed as Britannica describes: head of the central government with full control of all departments of state, helped by a prime minister and a council of nine life-term advisers chosen from the chiefs of the leading tribes. The 1911 Britannica sums up his method: he interfered as little as possible with the tribes’ independence, demanding from each only its due share of tribute and soldiers.',
            fa: 'بریتانیکا شیوهٔ حکومتش را چنین وصف می‌کند: رئیس حکومت مرکزی با اختیار کامل همهٔ اداره‌ها، یاری‌شده از وزیر اعظم و شورایی از نه مشاور مادام‌العمر برگزیده از سرداران قبیله‌های بزرگ. بریتانیکای ۱۹۱۱ روشش را چنین خلاصه می‌کند: تا می‌توانست در استقلال قبیله‌ها دست نمی‌برد، و از هر یک تنها سهم درست خراج و سربازش را می‌خواست.',
            ps: 'بریتانیکا یې د حکومت بڼه داسې بیانوي: د مرکزي حکومت مشر د ټولو ادارو په بشپړ واک سره، د یوه لومړي وزیر او د نهو مادام العمر سلاکارانو شورا په مرسته چې د لویو قبیلو له مشرانو یې ټاکلي وو. د ۱۹۱۱ بریتانیکا یې طریقه داسې لنډوي: تر څو چې کولای شوای د قبیلو په خپلواکۍ کې یې لاس نه واهه، او له هرې یې یوازې د خراج او سرتېرو سمه ونډه غوښته.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-baba/s2.webp'),
          credit: P('Unknown artist (Bodleian Library album)', 'Public domain', "https://commons.wikimedia.org/wiki/File:Painting_of_Ahmad_Shah_Abdali_and_his_grand_wazir_Shah_Wali_Khan,_ca.1760's.jpg"),
          caption: {
            en: 'Ahmad Shah with his grand wazir, Shah Wali Khan — a painting of the 1760s, made in his lifetime.',
            fa: 'احمد شاه با وزیر اعظمش، شاه ولی‌خان — نقاشی‌ای از دههٔ ۱۷۶۰، ساخته‌شده در روزگار خودش.',
            ps: 'احمد شاه له خپل لوی وزیر، شاه ولي خان سره — د ۱۷۶۰مو کلونو یوه نقاشي، په خپل وخت کې جوړه شوې.',
          },
        },
      },
      {
        heading: { en: 'West and north', fa: 'باختر و شمال', ps: 'لوېدیځ او شمال' },
        body: [
          {
            en: 'Westward, Herat was held by Nader’s grandson Shah Rukh. Herat fell to Ahmad after almost a year of siege and bloody conflict, the Library of Congress records, and Mashhad with it. Then an army went north of the Hindu Kush and brought the Turkmen, Uzbek, Tajik and Hazara peoples under his control — the study names the peoples and gives no numbers, and none are invented here.',
            fa: 'در باختر، هرات در دست شاهرخ، نوهٔ نادر، بود. کتابخانهٔ کنگره ثبت کرده که هرات پس از نزدیک یک سال محاصره و نبرد خونین به دست احمد افتاد، و مشهد نیز با آن. سپس سپاهی به شمال هندوکش رفت و مردمان ترکمن، ازبک، تاجیک و هزاره را زیر فرمانش آورد — پژوهش نام مردمان را می‌دهد و هیچ شماری نه، و اینجا نیز هیچ شماری ساخته نمی‌شود.',
            ps: 'په لوېدیځ کې، هرات د نادر د لمسي شاه رخ په لاس کې و. د کانګرس کتابتون ثبتوي چې هرات له نږدې یوه کال محاصرې او خونړۍ جګړې وروسته د احمد لاس ته ولوېد، او مشهد هم ورسره. بیا یو پوځ د هندوکش شمال ته لاړ او ترکمن، ازبک، تاجک او هزاره ولسونه یې تر خپل فرمان لاندې راوستل — څېړنه د ولسونو نومونه ورکوي او هېڅ شمېر نه، او دلته هم هېڅ شمېر نه جوړېږي.',
          },
          {
            en: 'In the far north, he and the Amir of Bukhara agreed that the Amu Darya — the ancient Oxus — would mark the division of their lands. Two rulers, one river, a frontier agreed rather than fought over.',
            fa: 'در دوردست شمال، او و امیر بخارا پذیرفتند که آمودریا — اکسوس باستانی — مرز میان سرزمین‌هایشان باشد. دو فرمانروا، یک رود، مرزی که بر سرش توافق شد نه جنگ.',
            ps: 'په لرې شمال کې هغه او د بخارا امیر ومنله چې امو دریا — لرغونی اکسوس — به د هغوی د خاورو ترمنځ پوله وي. دوه واکمنان، یو سیند، یوه پوله چې پرې توافق وشو، نه جګړه.',
          },
        ],
      },
      {
        heading: { en: 'Delhi, and Panipat', fa: 'دهلی و پانی‌پت', ps: 'ډیلي او پانیپت' },
        body: [
          {
            en: 'Eastward lay India. He campaigned there nine times by Britannica’s count — EBSCO counts eight campaigns. The first, in 1748, took Lahore, then met defeat: near Sirhind a Mughal army twice his size beat him and forced his retreat, as EBSCO tells it. The founder’s story keeps the defeat in. He came back anyway.',
            fa: 'در خاور، هند بود. او به شمار بریتانیکا نه بار به آنجا لشکر کشید — ابسکو هشت لشکرکشی می‌شمارد. نخستینش در ۱۷۴۸ لاهور را گرفت، و سپس شکست آمد: نزدیک سرهند سپاهی مغولی دو برابرش او را شکست داد و به عقب‌نشینی واداشت، چنان‌که ابسکو می‌گوید. داستان بنیان‌گذار شکست را در خود نگه می‌دارد. او به هر روی بازگشت.',
            ps: 'په ختیځ کې هند و. هغه د بریتانیکا په شمېر نهه ځله هلته لښکر وکړ — ابسکو اته لښکرکښۍ شمېري. لومړۍ یې په ۱۷۴۸ کې لاهور ونیو، او بیا ماتې راغله: سرهند ته نږدې یوه مغول پوځ چې دوه چنده یې و هغه ته ماتې ورکړه او په شا یې وتمباوه، لکه څنګه چې ابسکو وايي. د بنسټګر کیسه ماتې په ځان کې ساتي. هغه په هر حال بېرته راغی.',
          },
          {
            en: 'Early in 1757 he entered Delhi — and left the Mughal emperor on his throne, under Afghan suzerainty over the Punjab, Sindh and Kashmir. Then, on 14 January 1761 at Panipat, north of Delhi, he destroyed the great Maratha army that had swept into the Punjab. The Library of Congress calls it the high point of Ahmad Shah’s — and Afghan — power. Britannica’s battle article gives estimates of 60,000 to 70,000 deaths; the figure is printed here as Britannica’s estimate, not as a counted fact.',
            fa: 'در آغاز ۱۷۵۷ به دهلی درآمد — و امپراتور مغول را بر تختش گذاشت، زیر فرمانروایی افغانستان بر پنجاب، سند و کشمیر. سپس در ۱۴ جنوری ۱۷۶۱ در پانی‌پت، شمال دهلی، سپاه بزرگ ماراته را که به پنجاب تاخته بود نابود کرد. کتابخانهٔ کنگره آن را اوج قدرت احمد شاه — و قدرت افغان — می‌خواند. مقالهٔ نبرد بریتانیکا برآورد ۶۰٬۰۰۰ تا ۷۰٬۰۰۰ کشته می‌دهد؛ آن شمار اینجا برآورد بریتانیکا چاپ می‌شود، نه واقعیتی شمرده‌شده.',
            ps: 'د ۱۷۵۷ په پیل کې هغه ډیلي ته ننووت — او مغول امپراتور یې پر خپل تخت پرېښود، د پنجاب، سند او کشمیر پر سر د افغانانو تر واک لاندې. بیا د ۱۷۶۱ د جنورۍ په ۱۴مه په پانیپت کې، د ډیلي شمال ته، هغه هغه لوی مرهټه پوځ له منځه یووړ چې پنجاب ته راغلی و. د کانګرس کتابتون هغه د احمد شاه — او د افغانانو — د ځواک لوړ ټکی بولي. د بریتانیکا د جګړې مقاله د ۶۰٬۰۰۰ تر ۷۰٬۰۰۰ مړینې اټکل ورکوي؛ هغه شمېر دلته د بریتانیکا اټکل چاپېږي، نه شمېرل شوی حقیقت.',
          },
          {
            en: 'The last decade was harder. In the 1760s he attempted four times to crush the Sikhs, Britannica says, but his empire was restive with serious revolts nearer home — and by the time of his death he had lost all but nominal control of the Punjab to them.',
            fa: 'دههٔ واپسین سخت‌تر بود. بریتانیکا می‌گوید در دههٔ ۱۷۶۰ چهار بار کوشید سیک‌ها را سرکوب کند، اما امپراتوری‌اش نزدیک خانه گرفتار شورش‌های جدی بود — و هنگام مرگش پنجاب را جز به نام از دست داده بود.',
            ps: 'وروستۍ لسیزه سخت وه. بریتانیکا وايي په ۱۷۶۰مو کې هغه څلور ځله هڅه وکړه سیکان وځپي، خو امپراتوري یې کور ته نږدې په جدي پاڅونونو اخته وه — او د مړینې پر وخت یې پنجاب له نامه پرته له لاسه وتلی و.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-baba/s3.webp'),
          credit: P('Unknown Mughal artist (British Library, Johnson Album 66,3)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Detail_of_Ahmad_Shah_Abdali_on_horseback_from_a_larger_Faizabad-style_painting_of_the_Third_Battle_of_Panipat,_Mughal,_ca.1761%E2%80%931770.jpg'),
          caption: {
            en: 'Ahmad Shah on horseback at Panipat — detail of a Faizabad-style painting of the battle, made within a decade of it, c. 1761–1770 (British Library).',
            fa: 'احمد شاه بر اسب در پانی‌پت — جزئی از نقاشی‌ای فیض‌آبادسبک از نبرد، ساخته‌شده در همان دهه، حدود ۱۷۶۱–۱۷۷۰ (کتابخانهٔ بریتانیا).',
            ps: 'احمد شاه پر اسب په پانیپت کې — د نبرد د فیض‌آباد سبک نقاشۍ یوه برخه، په هماغه لسیزه کې جوړه شوې، شاوخوا ۱۷۶۱–۱۷۷۰ (د بریتانیا کتابتون).',
          },
        },
      },
      {
        heading: { en: 'The poet on the throne', fa: 'شاعر بر تخت', ps: 'پر تخت شاعر' },
        body: [
          {
            en: 'The court he ruled ran in Persian, the language of government across the region. But the king’s own book of verse — his diwan — is in Pashto. The British Library’s catalogue of oriental manuscripts holds two copies of the Diwan-i Ahmad Shah, one of 170 folios and one of 120, both copied in the 1800s: the conqueror’s poems, carried forward in his mother tongue by copyists after his death.',
            fa: 'درباری که او می‌گرداند به پارسی می‌چرخید، زبان حکومت در سراسر منطقه. اما کتاب شعر خود شاه — دیوانش — به پشتوست. فهرست نسخه‌های خطی شرقی کتابخانهٔ بریتانیا دو نسخه از «دیوان احمد شاه» دارد، یکی ۱۷۰ برگ و یکی ۱۲۰ برگ، هر دو رونویسی‌شده در سدهٔ ۱۸۰۰ — شعرهای فاتح، پس از مرگش با دست رونویسان به زبان مادری‌اش به پیش حمل‌شده.',
            ps: 'هغه دربار چې هغه چلاوه په پارسي چلېده، په ټوله سیمه کې د حکومت ژبه. خو د پاچا خپل شعر کتاب — دیوان یې — په پښتو دی. د بریتانیا کتابتون د ختیځو نسخو فهرست د «دیوان احمد شاه» دوه نسخې لري، یوه ۱۷۰ پاڼې او بله ۱۲۰ پاڼې، دواړه په ۱۸۰۰مو کې لیکل شوې — د فاتح شعرونه، له مړینې وروسته د نسخ لیکونکو په مورنۍ ژبه کې وړل شوي.',
          },
          {
            en: 'A diwan under a king’s name is a claim scholars weigh carefully — attribution across the centuries is their work, not this page’s. What the catalogue proves is simpler, and enough: the founder of the empire is kept in London’s great library not only as a conqueror, but as a Pashto poet.',
            fa: 'دیوانی به نام شاهی ادعایی است که دانشمندان با دقت می‌سنجند — انتساب در درازای قرن‌ها کار آن‌هاست، نه این صفحه. آنچه فهرست ثابت می‌کند ساده‌تر و بسنده است: بنیان‌گذار امپراتوری در کتابخانهٔ بزرگ لندن تنها چون فاتح نه، که چون شاعری پشتو نیز نگه داشته می‌شود.',
            ps: 'د یوه پاچا په نوم دیوان هغه ادعا ده چې پوهان یې په دقت سنجوي — د پېړیو په اوږدو کې انتساب د هغوی کار دی، د دې پاڼې نه. هغه څه چې فهرست یې ثابتوي ساده او بس دي: د امپراتورۍ بنسټګر د لندن په لوی کتابتون کې یوازې د فاتح په توګه نه، د پښتو شاعر په توګه هم ساتل کېږي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-baba/s4.webp'),
          credit: P('Unknown artist (British Library, Add.Or.2685)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Oval_portrait_of_Ahmad_Shah_Durrani_wearing_a_green_fur-trimmed_coat_over_a_red_dress_and_holding_an_axe,_ca.1785%E2%80%931790.jpg'),
          caption: {
            en: 'Ahmad Shah in a green fur-trimmed coat, an axe in hand — an oval portrait painted c. 1785–1790, after his death (British Library). No portrait of him from a sitting is proven to exist.',
            fa: 'احمد شاه با پوستینی سبز و تبری در دست — پرتره‌ای بیضی نقاشی‌شده در حدود ۱۷۸۵–۱۷۹۰، پس از مرگش (کتابخانهٔ بریتانیا). هیچ پرتره‌ای از او از روی طبیعت ثابت نشده است.',
            ps: 'احمد شاه په شنه پوستین کې، تبر په لاس — یوه بیضوي نقاشي شاوخوا ۱۷۸۵–۱۷۹۰، له مړینې وروسته (د بریتانیا کتابتون). له ژوند څخه یې هېڅ ثابت انځور نشته.',
          },
        },
      },
      {
        heading: { en: 'The cloak comes to Kandahar', fa: 'خرقه به قندهار می‌رسد', ps: 'خرقه کندهار ته رسېږي' },
        body: [
          {
            en: 'In 1768–69 — the sources differ by a year — Murad Beg, Amir of Bukhara, gave Ahmad Shah a cloak believed to have been worn by the Prophet Muhammad, as part of the treaty that settled their northern frontier. Kandahar has guarded it since. A dedicated shrine, the Kherqa Sharif, was built for it in 1776, beside the tomb Ahmad Shah himself had founded — and scholars suggest the cloak was first meant for the tomb’s own centre: his cenotaph stands a little off-centre in its chamber to this day.',
            fa: 'در ۱۷۶۸–۶۹ — منابع یک سال با هم فرق دارند — مراد بیگ، امیر بخارا، خرقه‌ای را که باور می‌رود خرقهٔ پیامبر محمد بوده است، در چارچوب پیمانی که مرز شمالی‌شان را بست، به احمد شاه داد. قندهار از آن روز نگهبانش است. در ۱۷۷۶ زیارتگاهی ویژه، خرقهٔ شریف، برایش ساخته شد، کنار آرامگاهی که احمد شاه خود بنیاد نهاده بود — و دانشمندان گمان می‌برند خرقه نخست برای مرکز خود آرامگاه خواسته شده بود: سنگ قبر او تا امروز کمی دور از مرکز اتاقش ایستاده است.',
            ps: 'په ۱۷۶۸–۶۹ کې — سرچینې یو کال سره توپیر لري — مراد بېګ، د بخارا امیر، احمد شاه ته یوه خرقه ورکړه چې باور کېږي د پیغمبر محمد خرقه وه، د هغه تړون په چوکاټ کې چې شمالي پوله یې وتړله. کندهار له هغې ورځې راهیسې یې ساتونکی دی. په ۱۷۷۶ کې ورته ځانګړی زیارت، خرقه شریف، جوړ شو، د هغې مقبرې تر څنګ چې احمد شاه خپله بنسټ اېښی و — او پوهان ګومان کوي خرقه لومړی د مقبرې د خپل مرکز لپاره غوښتل شوې وه: د هغه تابوت تر نن ورځې لږ له مرکز څخه اړخ ته ولاړ دی.',
          },
          {
            en: 'The cloak is locked away and rarely seen. Ahmed Rashid’s history records two bringings-out: in 1929, when King Amanullah tried to rally the tribes, and in 1935, during a cholera epidemic. In 1996 Mullah Muhammad Omar held it before a large crowd in Kandahar — held, as the analyst Waheed Muzhda later put it, not worn.',
            fa: 'خرقه قفل است و به‌ندرت دیده می‌شود. تاریخ احمد رشید دو بار بیرون آوردنش را ثبت کرده: در ۱۹۲۹، که شاه امان‌الله کوشید قبیله‌ها را گرد آورد، و در ۱۹۳۵، در همه‌گیری وبا. در ۱۹۹۶ ملا محمد عمر آن را پیش از ازدحامی بزرگ در قندهار بلند کرد — بلندش کرد، چنان‌که وحید مژده، تحلیل‌گر، بعدها گفت، نه این‌که پوشیده باشدش.',
            ps: 'خرقه بنده ده او په ندرت لیدل کېږي. د احمد رشید تاریخ یې دوه ځل راوتل ثبت کړي: په ۱۹۲۹ کې، چې شاه امان‌الله هڅه وکړه قبیلې راټولې کړي، او په ۱۹۳۵ کې، د وبا په خپرېدو کې. په ۱۹۹۶ کې ملا محمد عمر هغه په کندهار کې د یوې لویې ګڼې ګوڼې مخې ته پورته کړه — پورته یې کړه، لکه څنګه چې شنونکي وحید مژده وروسته وویل، نه دا چې وایې غوستې وه.',
          },
        ],
      },
      {
        heading: { en: '1772 — and why they call him Baba', fa: '۱۷۷۲ — و چرا او را بابا می‌خوانند', ps: '۱۷۷۲ — او ولې هغه بابا بولي' },
        body: [
          {
            en: 'In 1772 Ahmad Shah retired to his home in the mountains east of Kandahar, and died there, at Toba Maruf, on 16 or 17 October — so the current Britannica, the British Library and the inscription inside his own tomb agree. The 1911 Britannica gives 1773; the difference is left standing here, as the sources leave it. His son Timur Shah raised the mausoleum over him in Kandahar: an octagonal tomb of fired brick under a large blue-tiled dome, beside the Shrine of the Cloak.',
            fa: 'در ۱۷۷۲ احمد شاه به خانه‌اش در کوه‌های خاور قندهار بازنشست و همان‌جا، در توبه معروف، در ۱۶ یا ۱۷ اکتبر درگذشت — بریتانیکای کنونی، کتابخانهٔ بریتانیا و کتیبهٔ درون آرامگاه خودش بر این هم‌صدایند. بریتانیکای ۱۹۱۱ ۱۷۷۳ می‌دهد، و آن فرق اینجا همان‌جا می‌ایستد که منابعش می‌گذارند. پسرش تیمور شاه آرامگاه را بر او در قندهار برافراشت: گورخانه‌ای هشت‌ضلعی از آجر پخته زیر گنبدی بزرگ کاشی آبی، کنار زیارتگاه خرقه.',
            ps: 'په ۱۷۷۲ کې احمد شاه د کندهار ختیځو غرونو ته خپل کور ته تقاعد شو او همالته، په توبه معروف کې، د اکتوبر په ۱۶ یا ۱۷ مړ شو — اوسنۍ بریتانیکا، د بریتانیا کتابتون او د هغه د خپلې مقبرې دننه لیکنه په دې همغږي دي. د ۱۹۱۱ بریتانیکا ۱۷۷۳ ورکوي، او هغه توپیر دلته همالته ولاړ دی چې سرچینې یې پرېږدي. زوی یې تیمور شاه مقبره پر هغه په کندهار کې جوړه کړه: اته اړخیزه مقبره له پخو خښتو څخه د یوه لوی آبي کاشي ګنبد لاندې، د خرقې زیارت تر څنګ.',
          },
          {
            en: 'Britannica calls him, in one line, “founder of the state of Afghanistan.” The Library of Congress closes its account with the recognition he earned — for holding the tribes in balance and turning their energies outward — as Ahmad Shah Baba, or “Father” of Afghanistan. No source dates the first use of the name Baba. Afghans simply never stopped using it.',
            fa: 'بریتانیکا او را در یک سطر «بنیان‌گذار دولت افغانستان» می‌خواند. کتابخانهٔ کنگره روایتش را با شناختی پایان می‌دهد که او به دست آورد — برای متوازن نگه‌داشتن قبیله‌ها و گرداندن انرژی‌شان به بیرون — چون احمد شاه بابا، «پدر» افغانستان. هیچ منبعی تاریخ نخستین کاربرد نام بابا را نمی‌دهد. افغان‌ها تنها هرگز از به‌کاربردنش باز نایستادند: احمد شاه بابا نامی است بر آرامگاه، و بر حافظهٔ کشور.',
            ps: 'بریتانیکا هغه په یوه کرښه کې «د افغانستان دولت بنسټګر» بولي. د کانګرس کتابتون خپل روایت په هغه پېژندنه پای ته رسوي چې هغه ترلاسه کړې وه — د قبیلو په انډول ساتلو او د هغوی انرژي بهر ته په اړولو — د احمد شاه بابا په توګه، د افغانستان «پلار». هېڅ سرچینه د بابا نوم د لومړي کارونې نېټه نه ورکوي. افغانانو یوازې هېڅکله یې کارول نه دي پرېښي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-baba/s5.webp'),
          credit: P('Benjamin Simpson', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Photograph_of_the_entrance_to_the_tomb_of_Ahmad_Shah_Abdali_in_Kandahar,_Afghanistan,_by_Benjamin_Simpson,_ca.1880.jpg'),
          caption: {
            en: 'The entrance to Ahmad Shah’s tomb in Kandahar — photographed by Benjamin Simpson, c. 1880, a century after the founder’s death.',
            fa: 'ورودی آرامگاه احمد شاه در قندهار — عکس بنجامین سیمپسون، حدود ۱۸۸۰، یک قرن پس از مرگ بنیان‌گذار.',
            ps: 'په کندهار کې د احمد شاه د مقبرې دروازه — د بنجامین سیمپسون عکس، شاوخوا ۱۸۸۰، د بنسټګر له مړینې یوه پېړۍ وروسته.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('ahmad-shah-baba/closer.webp'),
      caption: {
        en: 'The Pearl of Pearls in profile — detail of the Mughal miniature of c. 1757, the closest image of Ahmad Shah made in his lifetime.',
        fa: 'مروارید مرواریدها در نیم‌رخ — جزئی از نگارگری مغولی حدود ۱۷۵۷، نزدیک‌ترین تصویر احمد شاه ساخته‌شده در روزگار خودش.',
        ps: 'د مرغلرو مرغلره په اړخ — د شاوخوا ۱۷۵۷ مغولي نګارګرۍ یوه برخه، د احمد شاه تر ټولو نږدې انځور چې په خپل وخت کې جوړ شوی.',
      },
      credit: P('Mughal court artist (Bibliothèque nationale de France)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Portrait_of_Ahmad-Shah_Durrani._Mughal_miniature._ca._1757,_Biblioth%C3%A8que_nationale_de_France.jpg'),
    },
    facts: [
      {
        text: { en: 'At a jirga at Sher-e Sorkh near Kandahar in 1747, the Abdali elected Ahmad Khan and crowned him Ahmad Shah; from his title Durr-i-Durran — “Pearl of Pearls” — the confederation took its new name, Durrani.', fa: 'در جرگه‌ای در شیر سرخ نزدیک قندهار در ۱۷۴۷، ابدالیان احمد خان را برگزیدند و احمد شاه تاجش گذاشتند؛ کنفدراسیون از لقبش، درّ درّان — «مروارید مرواریدها» — نام تازه‌اش، درانی، را گرفت.', ps: 'په ۱۷۴۷ کې کندهار ته نږدې په شېر سرخ کې په یوه جرګه کې ابدالیانو احمد خان وټاکه او احمد شاه یې تاج کړ؛ کنفدراسیون له هغه لقب، درّ درّان — «د مرغلرو مرغلره» — څخه خپل نوی نوم، دراني، واخیست.' },
        source: 'Encyclopaedia Iranica — DORRĀNĪ',
      },
      {
        text: { en: 'At its widest, his empire extended from the Amu Darya to the Indian Ocean, and from Khorasan into Kashmir, the Punjab and Sindh.', fa: 'امپراتوری‌اش در پهناورترین حد از آمودریا تا اقیانوس هند، و از خراسان تا کشمیر، پنجاب و سند می‌رسید.', ps: 'امپراتوري یې په تر ټولو پراخ حد کې له امو دریا څخه تر هند سمندر پورې، او له خراسان څخه تر کشمیر، پنجاب او سند پورې رسېده.' },
        source: 'Encyclopaedia Britannica — Ahmad Shah Durrani',
      },
      {
        text: { en: 'A diwan of Pashto poetry under Ahmad Shah’s name survives in manuscript: the British Library holds two copies, of 170 and 120 folios.', fa: 'دیوانی از شعر پشتو به نام احمد شاه در نسخه‌های خطی مانده است: کتابخانهٔ بریتانیا دو نسخه دارد، از ۱۷۰ و ۱۲۰ برگ.', ps: 'د احمد شاه په نوم د پښتو شعر دیوان په نسخو کې پاتې دی: د بریتانیا کتابتون دوه نسخې لري، ۱۷۰ او ۱۲۰ پاڼې.' },
        source: 'British Library — Archives & Manuscripts Catalogue',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — DORRĀNĪ', url: 'https://www.iranicaonline.org/articles/dorrani-1/' },
      { label: 'Encyclopaedia Britannica — Ahmad Shah Durrani', url: 'https://www.britannica.com/biography/Ahmad-Shah-Durrani' },
      { label: 'U.S. Library of Congress — Country Studies: Ahmad Shah and the Durrani Empire', url: 'https://country-studies.com/afghanistan/ahmad-shah-and-the-durrani-empire.html' },
      { label: 'British Library — Archives & Manuscripts Catalogue (Diwan-i Ahmad Shah)' },
      { label: 'Impart — Tomb of Ahmad Shah Durrani, Kandahar', url: 'https://imp-art.org/articles/tomb-of-ahmad-shah-durrani-kandahar/' },
    ],
    credits: [
      'Hero portrait: Mughal miniature, c. 1757 — Bibliothèque nationale de France — public domain — via Wikimedia Commons.',
      'Coronation drawing: Abdul Ghafoor Breshna, before 1943 — public domain — via Wikimedia Commons.',
      'The king and his wazir: unknown artist, c. 1760s (Bodleian Library album) — public domain — via Wikimedia Commons.',
      'Panipat detail: unknown Mughal artist, c. 1761–1770 (British Library) — public domain — via Wikimedia Commons.',
      'Oval portrait: unknown artist, c. 1785–1790 (British Library) — public domain — via Wikimedia Commons.',
      'Tomb photograph: Benjamin Simpson, c. 1880 — public domain — via Wikimedia Commons.',
    ],
    related: ['khushal-khan', 'bagh-e-babur', 'maiwand-and-malalai'],
  },
  {
    slug: 'mirwais-hotak',
    sections: [
      {
        heading: { en: 'Kandahar between two empires', fa: 'قندهار میان دو امپراتوری', ps: 'کندهار د دوو امپراتوریو ترمنځ' },
        body: [
          {
            en: 'In 1700 Kandahar was the easternmost province of Safavid Persia, and its people — the Sunni Ghilzai Pashtuns — were ruled by a Georgian governor, Gurgin Khan, sent out in 1704. The city’s own strongman was Mirwais Hotak, its mayor (kalantar) and, in EBSCO’s reference summary of the wars, “one of the richest and most influential Ghilzais.” In 1706 the governor removed him as mayor.',
            fa: 'در ۱۷۰۰ قندهار خاوری‌ترین ولایت فارس صفوی بود، و مردمش — پشتون‌های سنی غلجایی — زیر فرمان والی گرجی، گرگین خان، بودند که در ۱۷۰۴ فرستاده شده بود. مرد نیرومند خود شهر میرویس هوتک بود، کلانترش و، در خلاصهٔ مرجع ابسکو از جنگ‌ها، «یکی از ثروتمندترین و بانفوذترین غلجایی‌ها». در ۱۷۰۶ والی او را از کلانتری برداشت.',
            ps: 'په ۱۷۰۰ کې کندهار د صفوي فارس تر ټولو ختیځ ولایت و، او خلک یې — سني غلجي پښتانه — د یوه ګرجستاني والي، ګورګین خان، تر فرمان لاندې وو چې په ۱۷۰۴ کې لېږل شوی و. د ښار خپل ځواکمن سړی میرویس هوتک و، کلانتر یې او، د ابسکو د جګړو په مرجع لنډیز کې، «یو له شتمنو او اغېزمنو غلجیانو څخه». په ۱۷۰۶ کې والي هغه له کلانترۍ لرې کړ.',
          },
          {
            en: 'What happened next made him dangerous to an empire: Mirwais was sent to the Safavid court at Isfahan as a suspected man — and used the journey to study his captors from inside.',
            fa: 'آنچه پس از آن آمد، او را برای امپراتوری خطرناک کرد: میرویس به گمان بدگمانی به دربار صفوی در اصفهان فرستاده شد — و از آن سفر برای شناختن اسیرکنندگانش از درون بهره گرفت.',
            ps: 'هغه څه چې وروسته وشول، هغه یې یوې امپراتورۍ ته خطرناک کړ: میرویس د شکمن سړي په توګه د اصفهان صفوي دربار ته ولېږل شو — او له هغه سفر څخه یې د خپلو نیونکو د دننه څخه د پېژندلو لپاره کار واخیست.',
          },
        ],
        image: {
          src: worldMedia('mirwais-hotak/s1.webp'),
          credit: P('Sir Benjamin Simpson', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Chilzina_Mountain_at_Kandahar_in_1881.jpg'),
          caption: {
            en: 'Chilzina Mountain over old Kandahar, photographed by Benjamin Simpson c. 1881 — the city Mirwais freed, seen a century and a half later.',
            fa: 'کوه چلزینه بر فراز قندهار کهن، عکس بنجامین سیمپسون حدود ۱۸۸۱ — شهری که میرویس آزاد کرد، یک قرن و نیم پس از آن دیده‌شده.',
            ps: 'د زاړه کندهار پر سر د چل زینې غر، د بنجامین سیمپسون عکس شاوخوا ۱۸۸۱ — هغه ښار چې میرویس ازاد کړ، یوه نېمه پېړۍ وروسته لیدل شوی.',
          },
        },
      },
      {
        heading: { en: 'The prisoner who studied his captors', fa: 'اسیری که اسیرکنندگانش را شناخت', ps: 'هغه بندي چې خپل نیونکي یې وپېژندل' },
        body: [
          {
            en: 'At Isfahan he cleared himself, was freed, and was allowed to meet the Shah himself. Then he was permitted the pilgrimage to Mecca — and came home to Kandahar with an education no army could have given him: he had seen the empire’s court, its factions and its weakness, at close range.',
            fa: 'در اصفهان خود را پاک کرد، آزاد شد و اجازه یافت خود شاه را ببیند. سپس حج مکه به او داده شد — و به قندهار با آموزشی بازگشت که هیچ سپاهی نمی‌توانست بدهدش: دربار امپراتوری، جناح‌ها و ناتوانی‌اش را از نزدیک دیده بود.',
            ps: 'په اصفهان کې یې ځان پاک کړ، ازاد شو او اجازه ورکړل شوه چې پخپله شاه وویني. بیا ورته د مکې حج اجازه ورکړل شوه — او کندهار ته په داسې پوهه راستون شو چې هېڅ پوځ نه شو ورکولای: د امپراتورۍ دربار، ډلې او کمزوري یې له نږدې لیدلي وو.',
          },
          {
            en: 'Tradition relates that in Mecca he obtained a fatwa — a religious ruling — authorising revolt against Shia rule, and that back home he told the people of Kandahar their freedom was a gift they must take. The fatwa is told as tradition, and the famous speech survives only in much later quotation; neither is printed here as a document. What is documented is what he did next.',
            fa: 'روایت می‌گوید که در مکه فتوایی — حکمی دینی — گرفت که شورش علیه فرمانروایی شیعه را روا می‌داشت، و در بازگشت به مردم قندهار گفت آزادی‌شان هدیه‌ای است که باید بگیرندش. فتوا چون روایت گفته می‌شود، و سخن مشهور تنها در نقل‌های بسیار پسین مانده است؛ هیچ‌یک اینجا چون سند چاپ نمی‌شود. آنچه مستند است، کاری است که پس از آن کرد.',
            ps: 'روایت وايي چې په مکه کې یې یوه فتوا — یو دیني حکم — واخیست چې د شیعه واکمنۍ پر خلاف پاڅون یې روا باله، او په راستنېدو یې د کندهار خلکو ته وویل ازادي یې هغه ډالۍ ده چې باید وایې اخلي. فتوا د روایت په توګه ویل کېږي، او مشهوره وینا یوازې په ډېرو وروستیو نقلونو کې پاتې ده؛ هېڅ یو یې دلته د سند په توګه نه چاپېږي. هغه څه چې مستند دي، هغه کار دی چې وروسته یې وکړ.',
          },
        ],
      },
      {
        heading: { en: 'April 1709 — the governor dies', fa: 'اپریل ۱۷۰۹ — والی می‌میرد', ps: 'اپریل ۱۷۰۹ — والي مړ کېږي' },
        body: [
          {
            en: 'In April 1709 Gurgin Khan and his escort were killed, and the Georgian garrison was driven out of Kandahar. The Safavid court sent army after army east; in 1713 a second Persian army, under Rustam Khan, was defeated — and with that victory, EBSCO records, Mirwais secured the whole province.',
            fa: 'در اپریل ۱۷۰۹ گرگین خان و همراهانش کشته شدند، و پادگان گرجی از قندهار رانده شد. دربار صفوی سپاه پی سپاه به خاور فرستاد؛ در ۱۷۱۳ سپاهی دوم فارسی، زیر فرمان رستم خان، شکست خورد — و ابسکو ثبت می‌کند که میرویس با آن پیروزی همهٔ ولایت را به دست آورد.',
            ps: 'د ۱۷۰۹ په اپریل کې ګورګین خان او ملګري یې ووژل شول، او ګرجستاني پوځي اډه له کندهار څخه وشړل شوه. صفوي دربار ختیځ ته پوځ پسې پوځ ولېږه؛ په ۱۷۱۳ کې دویم فارسي پوځ، د رستم خان تر قوماندې لاندې، ماتې وخوړه — او ابسکو ثبتوي چې میرویس په هغه بریا ټول ولایت ونیو.',
          },
          {
            en: 'EBSCO’s verdict on him is plain: Mirwais was “the first Afghan leader successfully to rebel against Persian domination,” and his revolt “laid the basis for the more significant Afghan invasion of Persia a decade later” — the march his own son would lead.',
            fa: 'داوری ابسکو درباره‌اش روشن است: میرویس «نخستین رهبر افغان بود که با کامیابی علیه چیرگی فارس شورید»، و شورشش «زمینهٔ تاختن بس مهم‌تر افغان‌ها به فارس در یک دهه پس از آن را گذاشت» — لشکرکشی‌ای که پسر خودش رهبری‌اش می‌کرد.',
            ps: 'د ابسکو پرېکړه پر هغه روښانه ده: میرویس «لومړی افغان مشر و چې په بریالیتوب یې د فارس د واک پر خلاف پاڅون وکړ»، او د هغه پاڅون «یوه لسیزه وروسته پر فارس د افغانانو د ډېر مهم یرغل بنسټ کېښود» — هغه لښکرکښي چې خپل زوی یې مشري کوله.',
          },
        ],
      },
      {
        heading: { en: 'Death in 1715 — and the troubled house he left', fa: 'مرگ در ۱۷۱۵ — و خانهٔ آشفته‌ای که گذاشت', ps: 'په ۱۷۱۵ کې مړینه — او هغه ناکرار کور چې یې پرېښود' },
        body: [
          {
            en: 'Mirwais ruled from 1709 until his death of natural causes in 1715. His brother Abdul Aziz succeeded him — briefly, and fatally: within two years the founder’s son Mahmud seized the throne from his uncle, and carried the family’s war into Persia itself.',
            fa: 'میرویس از ۱۷۰۹ تا مرگ طبیعی‌اش در ۱۷۱۵ فرمان راند. برادرش عبدالعزیز جانشینش شد — کوتاه و کشنده: در دو سال پسر بنیان‌گذار، محمود، تخت را از عموییش گرفت و جنگ خانواده را به درون خود فارس برد.',
            ps: 'میرویس له ۱۷۰۹ څخه تر خپلې طبیعي مړینې په ۱۷۱۵ پورې حکومت وکړ. ورور یې عبدالعزیز یې ځایناستی شو — لنډ او وژونکی: په دوو کلونو کې د بنسټګر زوی، محمود، تخت له خپل اکا څخه واخیست او د کورنۍ جګړه یې پخپله فارس ته یوړه.',
          },
          {
            en: 'The dynasty he founded — the Hotak dynasty — outlived him by twenty-three years. It ended in 1738, when Nader Shah of Persia defeated the last Hotak ruler, Hussain, after the siege of Kandahar. But the thing Mirwais had proven could not be unproven: Kandahar could throw off an empire, and hold.',
            fa: 'سلسله‌ای که بنیاد گذاشت — سلسلهٔ هوتک — بیست‌وسه سال پس از او زیست. در ۱۷۳۸ پایان یافت، آن‌گاه که نادر شاه فارس واپسین فرمانروای هوتک، حسین، را پس از محاصرهٔ قندهار شکست داد. اما آنچه میرویس ثابت کرده بود، دیگر ناشدنی نبود: قندهار می‌توانست امپراتوری‌ای را براندازد، و بایستد.',
            ps: 'هغه لړۍ چې ده بنسټ کړه — د هوتکو لړۍ — درویشت کاله تر هغه وروسته ژوندۍ وه. په ۱۷۳۸ کې پای ته ورسېده، کله چې د فارس نادر شاه وروستي هوتک واکمن، حسین، ته د کندهار له محاصرې وروسته ماتې ورکړه. خو هغه څه چې میرویس ثابت کړي وو، نور نه شو بدېدای: کندهار کولای شو یوه امپراتوري وغورځوي، او ودرېږي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('mirwais-hotak/closer.webp'),
      caption: {
        en: 'The turquoise dome of Mirwais Hotak’s mausoleum at Kokaran, Kandahar — the mayor who freed a city is buried in it.',
        fa: 'گنبد فیروزه‌ای آرامگاه میرویس هوتک در کوکران قندهار — کلانتری که شهری را آزاد کرد، در آن خفته است.',
        ps: 'په کوکران، کندهار کې د میرویس هوتک د مقبرې فیروزي ګنبد — هغه کلانتر چې یو ښار یې ازاد کړ، په کې خښ دی.',
      },
      credit: P('Muhammad Hassan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mausoleum_of_Mirwais_Hotak,_Kandhar.jpg'),
    },
    facts: [
      {
        text: { en: 'Mirwais Hotak founded the Hotak dynasty in 1709 by rebelling against the Safavid empire in Kandahar; he ruled until his death in 1715.', fa: 'میرویس هوتک در ۱۷۰۹ با شورش علیه امپراتوری صفوی در قندهار سلسلهٔ هوتک را بنیاد گذاشت؛ تا مرگش در ۱۷۱۵ فرمان راند.', ps: 'میرویس هوتک په ۱۷۰۹ کې په کندهار کې د صفوي امپراتورۍ پر خلاف په پاڅون د هوتکو لړۍ بنسټ کړه؛ تر خپلې مړینې په ۱۷۱۵ پورې یې حکومت وکړ.' },
        source: 'EBSCO Research Starters — Persian-Afghan Wars',
      },
      {
        text: { en: 'In 1713 Mirwais defeated a second Persian army under Rustam Khan and secured the whole province of Kandahar.', fa: 'در ۱۷۱۳ میرویس سپاهی دوم فارسی را زیر فرمان رستم خان شکست داد و همهٔ ولایت قندهار را به دست آورد.', ps: 'په ۱۷۱۳ کې میرویس دویم فارسي پوځ ته د رستم خان تر قوماندې لاندې ماتې ورکړه او د کندهار ټول ولایت یې ونیو.' },
        source: 'EBSCO Research Starters — Persian-Afghan Wars',
      },
      {
        text: { en: 'The Hotak dynasty ended in 1738, when Nader Shah defeated Hussain Hotak after the siege of Kandahar.', fa: 'سلسلهٔ هوتک در ۱۷۳۸ پایان یافت، آن‌گاه که نادر شاه پس از محاصرهٔ قندهار حسین هوتک را شکست داد.', ps: 'د هوتکو لړۍ په ۱۷۳۸ کې پای ته ورسېده، کله چې نادر شاه د کندهار له محاصرې وروسته حسین هوتک ته ماتې ورکړه.' },
        source: 'EBSCO Research Starters — Persian-Afghan Wars',
      },
    ],
    sources: [
      { label: 'EBSCO Research Starters — Persian-Afghan Wars', url: 'https://www.ebsco.com/research-starters/history/persian-afghan-wars/' },
    ],
    credits: [
      'Hero photograph: Muhammad Hassan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Sir Benjamin Simpson, c. 1881 — public domain — via Wikimedia Commons.',
    ],
    related: ['mahmud-hotak', 'ahmad-shah-baba', 'dost-mohammad'],
  },
  {
    slug: 'dost-mohammad',
    sections: [
      {
        heading: { en: 'The eleventh son', fa: 'پسر یازدهم', ps: 'یوولسم زوی' },
        body: [
          {
            en: 'Dost Mohammad Khan was born at Kandahar in December 1792, the eleventh son of Sardar Payenda Khan — a Barakzai chief whose sons would inherit a broken empire. The Sadozai empire of Ahmad Shah’s line was falling apart, and the Barakzai brothers divided its cities among themselves like an estate.',
            fa: 'دوست‌محمد خان در دسمبر ۱۷۹۲ در قندهار زاده شد، پسر یازدهم سردار پاینده خان — سردار برکزایی که پسرانش امپراتوری‌ای ازهم‌پاشیده را به ارث می‌بردند. امپراتوری صدوزاییِ دودمان احمد شاه در حال فروپاشی بود، و برادران برکزایی شهرهایش را چون میراثی میان خود بخش می‌کردند.',
            ps: 'دوست محمد خان د ۱۷۹۲ په ډسمبر کې په کندهار کې وزېږېد، د سردار پاینده خان یوولسم زوی — یو برکزي مشر چې زامنو یې یوه نړېدلې امپراتوري په میراث وړله. د احمد شاه د لړۍ سدوزۍ امپراتوري په ړنګېدو وه، او برکزي وروڼو یې ښارونه لکه میراث په خپلو کې وېشل.',
          },
          {
            en: 'The Encyclopaedia Iranica’s biography of him — the scholarly standard — traces how the eleventh son outlasted them all.',
            fa: 'زندگی‌نامه‌اش در دانشنامهٔ ایرانیکا — معیار دانشی — نشان می‌دهد که پسر یازدهم چگونه از همه‌شان بیشتر دوام آورد.',
            ps: 'په ایرانیکا پوهنغونډ کې یې ژوندلیک — علمي معیار — ښيي چې یوولسم زوی څنګه له ټولو ډېر وپاېد.',
          },
        ],
      },
      {
        heading: { en: '1826 — Kabul, and the title of emir', fa: '۱۸۲۶ — کابل و لقب امیر', ps: '۱۸۲۶ — کابل او د امیر لقب' },
        body: [
          {
            en: 'In 1826 Dost Mohammad took effective control of Kabul and assumed the title of emir. With him began the Barakzai — Mohammadzai — dynasty, the line that would rule Afghanistan, in one form or another, for a century and a half. He took Ghazni too; but the map he wanted was bigger than the map he held.',
            fa: 'در ۱۸۲۶ دوست‌محمد فرمان واقعی کابل را به دست گرفت و لقب امیر را بر خود گذاشت. با او سلسلهٔ برکزایی — محمدزایی — آغاز شد، دودمانی که به گونه‌ای یا گونه‌ای دیگر یک قرن و نیم بر افغانستان فرمان می‌راند. غزنی را نیز گرفت؛ اما نقشه‌ای که می‌خواست، از نقشه‌ای که در دست داشت بزرگ‌تر بود.',
            ps: 'په ۱۸۲۶ کې دوست محمد د کابل اصلي واک واخیست او د امیر لقب یې پر ځان کېښود. له هغه سره د برکزیو — محمدزیو — لړۍ پیل شوه، هغه دود چې په یو ډول یا بل به یې یوه نیمه پېړۍ پر افغانستان حکومت کاوه. غزني یې هم ونیو؛ خو هغه نقشه چې ده غوښته، له هغې نقشې لویه وه چې په لاس کې یې وه.',
          },
        ],
      },
      {
        heading: { en: 'The dream he never dropped — Peshawar', fa: 'رؤیایی که هرگز رهایش نکرد — پیشاور', ps: 'هغه خوب چې هېڅکله یې پرېنښود — پېښور' },
        body: [
          {
            en: 'Twice he marched to restore Afghan sovereignty over Peshawar, the great Pashtun city lost to the Sikhs — in 1834, and again in 1837. Twice he failed. Iranica records both attempts plainly; Peshawar was the one piece of the old empire he never recovered, and he never stopped wanting it.',
            fa: 'دو بار لشکر کشید تا فرمانروایی افغان‌ها را بر پیشاور بازگرداند، شهر بزرگ پشتون که به سیک‌ها باخته بود — در ۱۸۳۴ و باز در ۱۸۳۷. دو بار ناکام ماند. ایرانیکا هر دو کوشش را روشن ثبت می‌کند؛ پیشاور تنها پارهٔ امپراتوری کهن بود که هرگز بازنگرفت، و هرگز از خواستنش باز نایستاد.',
            ps: 'دوه ځله یې لښکر وکړ چې پر پېښور د افغانانو واک بېرته راولي، هغه لوی پښتون ښار چې سیکانو ته بایلل شوی و — په ۱۸۳۴ کې، او بیا په ۱۸۳۷ کې. دوه ځله ناکام شو. ایرانیکا دواړه هڅې روښانه ثبتوي؛ پېښور د زړې امپراتورۍ یوازېنۍ ټوټه وه چې هېڅکله یې بېرته ونه نیوله، او هېڅکله یې له غوښتلو لاس وانه خیست.',
          },
        ],
      },
      {
        heading: { en: 'Exile — and the portrait it left', fa: 'تبعید — و پرتره‌ای که از آن ماند', ps: 'جلاوطني — او هغه انځور چې ترې پاتې شو' },
        body: [
          {
            en: 'In 1839 a British-Indian army put the exiled Shah Shuja back on the throne, and Dost Mohammad was deposed. In 1840, after fighting on, he surrendered and was exiled to India — where Emily Eden, the governor-general’s sister, sketched him at Calcutta in 1841 with his sons and his cousin. The lithograph below, published in London in 1844, is that sitting.',
            fa: 'در ۱۸۳۹ سپاهی بریتانیایی-هندی شاه شجاع تبعیدی را بر تخت بازگرداند، و دوست‌محمد برکنار شد. در ۱۸۴۰، پس از نبردهایی، تسلیم شد و به هند تبعید گردید — جایی که امیلی ایدن، خواهر والی کل، در ۱۸۴۱ در کلکته او را با پسران و پسرعمویش کشید. سنگ‌نگارهٔ زیر، چاپ‌شده در لندن در ۱۸۴۴، همان نشست است.',
            ps: 'په ۱۸۳۹ کې یوه برتانوي-هندي پوځ جلاوطنی شاه شجاع بېرته پر تخت کېناوه، او دوست محمد لرې کړای شو. په ۱۸۴۰ کې، له جګړو وروسته، هغه تسلیم شو او هند ته جلاوطن شو — چېرته چې ایمیلي ایډن، د لوی والي خور، په ۱۸۴۱ کې په کلکته کې هغه له خپلو زامنو او تره زوی سره انځور کړ. لاندې ډبرلیک، په ۱۸۴۴ کې په لندن کې چاپ شوی، هماغه ناسته ده.',
          },
          {
            en: 'The occupation collapsed in the catastrophe of 1842, and Dost Mohammad came back — Iranica dates his second reign from 1842, Britannica his return to Kabul to 1843. He then ruled for twenty more years.',
            fa: 'اشغال در فاجعهٔ ۱۸۴۲ فروپاشید، و دوست‌محمد بازگشت — ایرانیکا فرمانروایی دومش را از ۱۸۴۲ می‌داند، بریتانیکا بازگشتش به کابل را ۱۸۴۳. او پس از آن بیست سال دیگر فرمان راند.',
            ps: 'اشغال د ۱۸۴۲ په ناورین کې ونړېد، او دوست محمد بېرته راغی — ایرانیکا یې دویمه واکمني له ۱۸۴۲ څخه بولي، بریتانیکا یې کابل ته راستنېدل ۱۸۴۳. هغه وروسته شل کاله نور حکومت وکړ.',
          },
        ],
        image: {
          src: worldMedia('dost-mohammad/s1.webp'),
          credit: P('Emily Eden', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Lithograph_titled_%27Dost_Mahomed_Khan_(Dost_Mohammad_Khan)_and_Part_of_His_Family%27,_by_Emily_Eden_in_1841_(in_Calcutta),_published_in_%27Portraits_of_the_Princes_%26_People_of_India%27_in_1844.jpg'),
          caption: {
            en: 'Dost Mohammad (centre, in profile) with his sons Hyder Khan and Muhammad Akram Khan and his cousin Abdul Ghani Khan — sketched by Emily Eden at Calcutta in 1841, in his exile.',
            fa: 'دوست‌محمد (میانه، در نیم‌رخ) با پسرانش حیدر خان و محمد اکرم خان و پسرعمویش عبدالغنی خان — کشیدهٔ امیلی ایدن در کلکته در ۱۸۴۱، در تبعیدش.',
            ps: 'دوست محمد (مینځ، په اړخ) له خپلو زامنو حیدر خان او محمد اکرم خان او تره زوی عبدالغني خان سره — د ایمیلي ایډن انځور په کلکته کې په ۱۸۴۱ کې، په جلاوطنۍ کې یې.',
          },
        },
      },
      {
        heading: { en: 'The final map — and death at Herat', fa: 'نقشهٔ واپسین — و مرگ در هرات', ps: 'وروستۍ نقشه — او په هرات کې مړینه' },
        body: [
          {
            en: 'In his second reign he did what no ruler had done before him. He conquered Bamiyan and the Hazarajat in 1849; Britannica’s chronology adds Kandahar in 1855, Balkh and the northern khanates in 1859, and Herat in 1863 — taken on his last campaign, less than a month before he died there, of natural causes, on 9 June 1863.',
            fa: 'در فرمانروایی دومش کاری کرد که هیچ فرمانروایی پیش از او نکرده بود. بامیان و هزاره‌جات را در ۱۸۴۹ گشود؛ گاه‌شمار بریتانیکا قندهار را در ۱۸۵۵، بلخ و خان‌نشین‌های شمال را در ۱۸۵۹ و هرات را در ۱۸۶۳ می‌افزاید — در واپسین لشکرکشی‌اش گرفته‌شده، کمتر از یک ماه پیش از آن‌که همان‌جا به مرگ طبیعی در ۹ جون ۱۸۶۳ بمیرد.',
            ps: 'په خپله دویمه واکمنۍ کې یې هغه کار وکړ چې تر هغه دمخه هېڅ واکمن نه و کړی. بامیان او هزاره جات یې په ۱۸۴۹ کې ونیول؛ د بریتانیکا کرونولوژي کندهار په ۱۸۵۵، بلخ او شمالي خانات په ۱۸۵۹ او هرات په ۱۸۶۳ کې ورزیاتوي — په خپل وروستي لښکرکښي کې ونیول شو، له هغه یوه میاشت هم نه وه تېره چې هلته په طبیعي مړینه د ۱۸۶۳ د جون په ۹مه مړ شو.',
          },
          {
            en: 'Iranica’s verdict is the one this page ends with: he “was the first to bring the region that today constitutes Afghanistan under the control, occasionally tenuous, of a single central government… he laid the foundations of the modern Afghan state.”',
            fa: 'داوری ایرانیکا همان است که این صفحه با آن پایان می‌یابد: او «نخستین کس بود که منطقه‌ای را که امروز افغانستان را می‌سازد، زیر فرمان، گاه سست، یک حکومت مرکزی آورد… او بنیادهای دولت نوین افغان را گذاشت.»',
            ps: 'د ایرانیکا پرېکړه هماغه ده چې دا پاڼه پرې پای ته رسېږي: هغه «لومړی کس و چې هغه سیمه یې چې نن افغانستان جوړوي، د یوه مرکزي حکومت تر واک، کله ناکله سست، لاندې راوسته… هغه د نوي افغان دولت بنسټونه کېښودل.»',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('dost-mohammad/closer.webp'),
      caption: {
        en: 'Dost Mohammad’s face, from Emily Eden’s 1841 sketch — the exile who came back and unified a country.',
        fa: 'چهرهٔ دوست‌محمد، از طرح امیلی ایدن در ۱۸۴۱ — تبعیدی‌ای که بازگشت و کشوری را یکپارچه کرد.',
        ps: 'د دوست محمد مخ، د ایمیلي ایډن د ۱۸۴۱ له انځور څخه — هغه جلاوطنی چې بېرته راغی او یو هېواد یې یو موټی کړ.',
      },
      credit: P('Emily Eden', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Lithograph_titled_%27Dost_Mahomed_Khan_(Dost_Mohammad_Khan)_and_Part_of_His_Family%27,_by_Emily_Eden_in_1841_(in_Calcutta),_published_in_%27Portraits_of_the_Princes_%26_People_of_India%27_in_1844.jpg'),
    },
    facts: [
      {
        text: { en: 'Dost Mohammad (1792–1863), eleventh son of Sardar Payenda Khan, took control of Kabul in 1826 and founded the Barakzai dynasty.', fa: 'دوست‌محمد (۱۷۹۲–۱۸۶۳)، پسر یازدهم سردار پاینده خان، در ۱۸۲۶ فرمان کابل را گرفت و سلسلهٔ برکزایی را بنیاد گذاشت.', ps: 'دوست محمد (۱۷۹۲–۱۸۶۳)، د سردار پاینده خان یوولسم زوی، په ۱۸۲۶ کې د کابل واک واخیست او د برکزیو لړۍ یې بنسټ کړه.' },
        source: 'Encyclopaedia Iranica — BĀRAKZĪ, DŌST MOḤAMMAD KHAN',
      },
      {
        text: { en: 'He twice failed to recover Peshawar, in 1834 and 1837; in his second reign he brought Bamiyan and the Hazarajat (1849), Kandahar, Balkh and Herat under Kabul’s rule.', fa: 'او دو بار در بازپس‌گیری پیشاور ناکام ماند، در ۱۸۳۴ و ۱۸۳۷؛ در فرمانروایی دومش بامیان و هزاره‌جات (۱۸۴۹)، قندهار، بلخ و هرات را زیر فرمان کابل آورد.', ps: 'هغه دوه ځله د پېښور په بېرته نیولو کې ناکام شو، په ۱۸۳۴ او ۱۸۳۷ کې؛ په خپله دویمه واکمنۍ کې یې بامیان او هزاره جات (۱۸۴۹)، کندهار، بلخ او هرات د کابل تر واک لاندې راوستل.' },
        source: 'Encyclopaedia Iranica — BĀRAKZĪ, DŌST MOḤAMMAD KHAN · Encyclopaedia Britannica',
      },
      {
        text: { en: 'Iranica’s verdict: he “laid the foundations of the modern Afghan state.” He died at Herat on 9 June 1863, days after taking the city.', fa: 'داوری ایرانیکا: او «بنیادهای دولت نوین افغان را گذاشت». در ۹ جون ۱۸۶۳ در هرات، روزهایی پس از گرفتن شهر، درگذشت.', ps: 'د ایرانیکا پرېکړه: هغه «د نوي افغان دولت بنسټونه کېښودل». د ۱۸۶۳ د جون په ۹مه په هرات کې، د ښار له نیولو څو ورځې وروسته، مړ شو.' },
        source: 'Encyclopaedia Iranica — BĀRAKZĪ, DŌST MOḤAMMAD KHAN',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BĀRAKZĪ, DŌST MOḤAMMAD KHAN', url: 'https://www.iranicaonline.org/articles/dost-mohammad-khan/' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Dōst Moḥammad (1826–39, 1843–63)' },
    ],
    credits: [
      'Hero photograph: Emily Eden, sketched 1841, published 1844 — public domain — via Wikimedia Commons.',
      'Section photograph: Emily Eden (detail) — public domain — via Wikimedia Commons.',
    ],
    related: ['the-first-anglo-afghan-war', 'the-1842-retreat', 'abdur-rahman'],
  },
  {
    slug: 'abdur-rahman',
    sections: [
      {
        heading: { en: 'A grandson returns from exile', fa: 'نوه‌ای از تبعید بازمی‌گردد', ps: 'یو لمسی له جلاوطنۍ راستنېږي' },
        body: [
          {
            en: 'Abdur Rahman was a grandson of Dost Mohammad, and he had spent some ten years in exile at Samarkand, latterly as a pensioner of the Russians, as the Encyclopaedia Iranica records. In 1880, with the second British war collapsing around them, he returned — and in July 1880 Britain formally recognised him as Afghanistan’s ruler. The price was written into the settlement: Britain kept control of Afghanistan’s foreign relations.',
            fa: 'عبدالرحمن نوهٔ دوست‌محمد بود، و نزدیک ده سال را در تبعید در سمرقند گذرانده بود، در پایان چون مقرری‌بگیر روس‌ها، چنان‌که ایرانیکا ثبت می‌کند. در ۱۸۸۰، که جنگ دوم بریتانیا گردشان فرو می‌ریخت، بازگشت — و در جولای ۱۸۸۰ بریتانیا رسماً او را فرمانروای افغانستان شناخت. بها در توافق نوشته شده بود: بریتانیا فرمان روابط خارجی افغانستان را نگه داشت.',
            ps: 'عبدالرحمن د دوست محمد لمسی و، او نږدې لس کاله یې په سمرقند کې په جلاوطنۍ تېر کړي وو، په پای کې د روسانو د تقاعد اخیستونکي په توګه، لکه څنګه چې ایرانیکا ثبتوي. په ۱۸۸۰ کې، چې د بریتانیا دویمه جګړه یې په شاوخوا کې نړېده، هغه راستون شو — او د ۱۸۸۰ په جولای کې بریتانیا هغه په رسمي توګه د افغانستان واکمن وپېژانده. بیه په جوړجاړي کې لیکل شوې وه: بریتانیا د افغانستان د بهرنیو اړیکو واک وساته.',
          },
        ],
      },
      {
        heading: { en: 'A goat between two lions', fa: 'بزی میان دو شیر', ps: 'د دوو زمریانو ترمنځ یوه وزه' },
        body: [
          {
            en: 'He knew exactly where his country stood. In 1900, near the end of his reign, he wondered in words the Library of Congress preserved: how could Afghanistan, “like a goat between these lions [Britain and Tsarist Russia] or a grain of wheat between two strong millstones… stand in the midway of the stones without being ground to dust?”',
            fa: 'او درست می‌دانست کشورش کجا ایستاده است. در ۱۹۰۰، نزدیک پایان فرمانروایی‌اش، با سخنانی که کتابخانهٔ کنگره نگه داشته است، پرسید: افغانستان چگونه می‌تواند، «چون بزی میان این شیران [بریتانیا و روسیهٔ تزاری] یا دانهٔ گندمی میان دو سنگ آسیای نیرومند… در میانهٔ سنگ‌ها بایستد بی‌آن‌که خاک شود؟»',
            ps: 'هغه سم پوهېده چې هېواد یې چېرته ولاړ دی. په ۱۹۰۰ کې، د خپلې واکمنۍ پای ته نږدې، هغه په هغو ټکو وپوښتل چې د کانګرس کتابتون ساتلي دي: افغانستان څنګه کولای شي، «لکه یوه وزه د دغو زمریانو [بریتانیا او تزاري روسیه] ترمنځ یا د غنمو یوه دانه د دوو ځواکمنو ژرندو ډبرو ترمنځ… د ډبرو په مینځ کې ودرېږي بې له دې چې میده شي؟»',
          },
          {
            en: 'His answer was not war with either lion. It was a state strong enough, at home, that neither would find it soft.',
            fa: 'پاسخش جنگ با هیچ‌یک از شیران نبود. دولتی بود چنان نیرومند، در خانه، که هیچ‌یک نرمش نیابد.',
            ps: 'ځواب یې له هېڅ یوه زمري سره جګړه نه وه. هغه یو داسې دولت و، په کور کې، چې هېڅ یو یې نرم ونه مومي.',
          },
        ],
      },
      {
        heading: { en: 'Building the machine', fa: 'ساختن ماشین', ps: 'د ماشین جوړول' },
        body: [
          {
            en: 'In his own autobiography, as the Library of Congress summarises it, Abdur Rahman set himself three goals: subjugate the tribes, extend the government’s control through a strong and visible army, and reinforce the position of the ruler and the royal family. Everything he built served those three.',
            fa: 'در خودزندگی‌نامه‌اش، چنان‌که کتابخانهٔ کنگره خلاصه می‌کند، عبدالرحمن سه هدف برای خود گذاشت: قبایل را فرمان‌بردار کند، فرمان حکومت را با سپاهی نیرومند و آشکار گسترش دهد، و جایگاه فرمانروا و خانوادهٔ شاهی را استوار کند. هرچه ساخت، در خدمت آن سه بود.',
            ps: 'په خپل ژوندلیک کې، لکه څنګه چې د کانګرس کتابتون یې لنډوي، عبدالرحمن ځان ته درې موخې کېښودې: قبیلې تابع کړي، د حکومت واک د یوه ځواکمن او ښکاره پوځ له لارې وغځوي، او د واکمن او شاهي کورنۍ دریځ ټینګ کړي. هر څه چې یې جوړ کړل، د هغو دریو په چوپړ کې وو.',
          },
          {
            en: 'The Library of Congress credits him with forging “a regular army and the first institutionalized bureaucracy” in the country’s history. He called a loya jirgah of princes, notables and religious leaders; he brought in foreign physicians, engineers — especially for mining — geologists and printers; he imported European machinery and encouraged small factories making soap, candles and leather goods.',
            fa: 'کتابخانهٔ کنگره ساختن «سپاهی منظم و نخستین دیوان‌سالاری نهادینه» را در تاریخ کشور به او می‌دهد. لویه جرگه‌ای از شاهزادگان، بزرگان و رهبران دینی خواند؛ پزشکان، مهندسان — به‌ویژه برای معدن — زمین‌شناسان و چاپگران خارجی آورد؛ ماشین‌آلات اروپایی وارد کرد و کارخانه‌های خوردی را برانگیخت که صابون، شمع و کالای چرمی می‌ساختند.',
            ps: 'د کانګرس کتابتون هغه ته د هېواد په تاریخ کې د «یوه منظم پوځ او لومړۍ بنسټیزې بیروکراسۍ» جوړول ورکوي. هغه د شاهزادګانو، مشرانو او دیني مشرانو یوه لویه جرګه راوبلله؛ بهرني ډاکټران، انجنیران — په ځانګړې توګه د کان لپاره — جیولوجستان او چاپګران یې راوستل؛ اروپایي ماشینونه یې وارد کړل او کوچنۍ فابریکې یې وهڅولې چې صابون، شمعې او چرمي توکي یې جوړول.',
          },
        ],
        image: {
          src: worldMedia('abdur-rahman/s1.webp'),
          credit: P('Frank A. Martin', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Amir_Abdur_Rahman_Khan_of_Afghanistan-cropped.jpg'),
          caption: {
            en: 'Abdur Rahman Khan, the “Iron Amir” — portrait published in 1907, after his death, from the World Digital Library.',
            fa: 'عبدالرحمن خان، «امیر آهنین» — پرتره‌ای چاپ‌شده در ۱۹۰۷، پس از مرگش، از کتابخانهٔ دیجیتال جهانی.',
            ps: 'عبدالرحمن خان، «اوسپنیز امیر» — په ۱۹۰۷ کې چاپ شوی انځور، له مړینې وروسته یې، د نړیوال ډیجیټل کتابتون څخه.',
          },
        },
      },
      {
        heading: { en: 'The borders drawn around him', fa: 'مرزهایی که گردش کشیده شد', ps: 'هغه پولې چې د هغه په شاوخوا وکاږل شوې' },
        body: [
          {
            en: 'While he built, the empires drew his borders for him. In spring 1885, after battle, Russia seized the Panjdeh oasis — and, in the Library of Congress’s words, “without an Afghan say in the matter,” the boundary commission let Russia keep it and fixed the northern frontier at the Amu Darya.',
            fa: 'هنگامی که او می‌ساخت، امپراتوری‌ها مرزهایش را برایش می‌کشیدند. در بهار ۱۸۸۵، پس از نبرد، روسیه واحهٔ پنجده را گرفت — و، به سخن کتابخانهٔ کنگره، «بی‌آن‌که افغان‌ها در آن سخنی داشته باشند»، کمیسیون مرزی به روسیه گذاشت نگهش دارد و مرز شمالی را بر آمودریا بست.',
            ps: 'کله چې هغه جوړول کول، امپراتوریو یې پولې د هغه لپاره کاږلې. د ۱۸۸۵ په پسرلي کې، له جګړې وروسته، روسیې د پنجده شنې سیمه ونیوله — او، د کانګرس کتابتون په ټکو، «بې له دې چې افغانان په کې څه ووايي»، د پولې کمیسیون روسیې ته پرېښوده چې هغه وساتي او شمالي پوله یې پر امو دریا وتړله.',
          },
          {
            en: 'In 1893, under pressure, he accepted Sir Mortimer Durand’s mission to define the limits of British and Afghan control in the Pashtun territories. The Library of Congress notes the lasting question: there are indications Abdur Rahman regarded the line as a delimitation of spheres of responsibility rather than a permanent international frontier — and that it “cut through both tribes and villages.” Two years later Britain insisted he accept sovereignty over the Wakhan corridor, a strip of land wedged between empires. “He had no choice,” the study says, “but to accept Britain’s compromise.”',
            fa: 'در ۱۸۹۳، زیر فشار، هیئت سر مورتیمر دوراند را پذیرفت تا مرزهای فرمان بریتانیا و افغان را در سرزمین‌های پشتون روشن کند. کتابخانهٔ کنگره پرسش ماندگار را یاد می‌کند: نشانه‌هایی هست که عبدالرحمن آن خط را روشن‌کردن حوزه‌های مسؤولیت می‌دانست، نه مرزی همیشگی میان کشورها — و آن خط «هم از میان قبیله‌ها گذشت و هم از روستاها». دو سال پس از آن بریتانیا پافشاری کرد که او فرمانروایی بر کریدور واخان را بپذیرد، نواری از زمین میان امپراتوری‌ها فشرده. پژوهش می‌گوید: «چاره‌ای نداشت جز پذیرفتن سازش بریتانیا.»',
            ps: 'په ۱۸۹۳ کې، تر فشار لاندې، هغه د سر مورتیمر ډیورنډ پلاوی ومنه چې په پښتني سیمو کې د بریتانیا او افغان د واک پولې وټاکي. د کانګرس کتابتون هغه پاتې شوې پوښتنه یادوي: نښې شته چې عبدالرحمن هغه کرښه د مسؤلیت د ساحو ټاکنه بلله، نه د هېوادونو ترمنځ تلپاتې پوله — او هغه کرښه «هم له قبیلو او هم له کلیو تېره شوه». دوه کاله وروسته بریتانیا ټینګار وکړ چې هغه د واخان د دهلېز واک ومني، د خاورې یوه پټۍ د امپراتوریو ترمنځ راګیره. څېړنه وايي: «هغه بله چاره نه درلوده پرته له دې چې د بریتانیا جوړجاړی ومني.»',
          },
        ],
      },
      {
        heading: { en: 'The proof of the system — a peaceful succession', fa: 'نشانهٔ کارآمدی — جانشینی آرام', ps: 'د سیسټم ثبوت — یوه ارامه ځای ناستي' },
        body: [
          {
            en: 'For a hundred years, Afghan thrones had changed by war. Abdur Rahman died in October 1901 — and his eldest son Habibullah succeeded him peacefully, unopposed. The Library of Congress calls that quiet succession “the clearest manifestation” that the Iron Amir had established his control. The goat had stood between the millstones for twenty-one years, and had not been ground to dust.',
            fa: 'صد سال بود تخت‌های افغان با جنگ دگرگون می‌شد. عبدالرحمن در اکتبر ۱۹۰۱ درگذشت — و پسر بزرگش حبیب‌الله آرام، بی‌رقیب، جانشینش شد. کتابخانهٔ کنگره آن جانشینی خاموش را «روشن‌ترین نشانه» می‌خواند که امیر آهنین فرمانش را استوار کرده بود. بز بیست‌ویک سال میان سنگ‌های آسیا ایستاده بود، و خاک نشده بود.',
            ps: 'سل کاله د افغانانو تختونه په جګړه بدېدل. عبدالرحمن د ۱۹۰۱ په اکتوبر کې مړ شو — او مشر زوی یې حبیب الله په ارامۍ، بې سیاله، یې ځایناستی شو. د کانګرس کتابتون هغه چوپه ځای ناستي «تر ټولو روښانه نښه» بولي چې اوسپنیز امیر خپل واک ټینګ کړی و. وزه یوویشت کاله د ژرندو ډبرو ترمنځ ولاړه وه، او میده شوې نه وه.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('abdur-rahman/closer.webp'),
      caption: {
        en: 'The Iron Amir’s face — he ruled from 1880 to 1901, and his borders, drawn by empires, are largely the borders on the map today.',
        fa: 'چهرهٔ امیر آهنین — از ۱۸۸۰ تا ۱۹۰۱ فرمان راند، و مرزهایش، کشیدهٔ امپراتوری‌ها، بیشتر همان مرزهای نقشهٔ امروزند.',
        ps: 'د اوسپنیز امیر مخ — له ۱۸۸۰ څخه تر ۱۹۰۱ پورې یې حکومت وکړ، او پولې یې، د امپراتوریو کاږلې، ډېری یې د نن نقشې هماغه پولې دي.',
      },
      credit: P('Frank A. Martin', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Amir_Abdur_Rahman_Khan_of_Afghanistan-cropped.jpg'),
    },
    facts: [
      {
        text: { en: 'Abdur Rahman (r. 1880–1901) forged a regular army and the first institutionalised bureaucracy in Afghanistan’s history.', fa: 'عبدالرحمن (فرمانروایی ۱۸۸۰–۱۹۰۱) سپاهی منظم و نخستین دیوان‌سالاری نهادینه را در تاریخ افغانستان ساخت.', ps: 'عبدالرحمن (واکمني ۱۸۸۰–۱۹۰۱) د افغانستان په تاریخ کې یو منظم پوځ او لومړۍ بنسټیزه بیروکراسي جوړه کړه.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'The Durand Line was agreed in 1893; the Library of Congress records doubt that Abdur Rahman saw it as a permanent frontier — it “cut through both tribes and villages.”', fa: 'خط دیورند در ۱۸۹۳ پذیرفته شد؛ کتابخانهٔ کنگره گمانی را ثبت می‌کند که عبدالرحمن آن را مرزی همیشگی نمی‌دید — آن خط «هم از میان قبیله‌ها گذشت و هم از روستاها».', ps: 'د ډیورنډ کرښه په ۱۸۹۳ کې ومنل شوه؛ د کانګرس کتابتون هغه شک ثبتوي چې عبدالرحمن هغه تلپاتې پوله نه بلله — هغه کرښه «هم له قبیلو او هم له کلیو تېره شوه».' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'On his death in October 1901 his son Habibullah succeeded peacefully — the clearest sign, says the Library of Congress, that his control was established.', fa: 'با مرگش در اکتبر ۱۹۰۱ پسرش حبیب‌الله آرام جانشین شد — روشن‌ترین نشانه، به گفتهٔ کتابخانهٔ کنگره، که فرمانش استوار شده بود.', ps: 'د ۱۹۰۱ په اکتوبر کې په مړینه یې زوی یې حبیب الله په ارامۍ ځایناستی شو — تر ټولو روښانه نښه، د کانګرس کتابتون په وینا، چې واک یې ټینګ شوی و.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
    ],
    sources: [
      { label: 'U.S. Library of Congress — Country Studies: Modernization and Development of Institutions', url: 'https://countrystudies.us/afghanistan/16.htm' },
      { label: 'Encyclopaedia Iranica — Anglo-Afghan Wars', url: 'https://www.iranicaonline.org/articles/anglo-afghan-wars/' },
    ],
    credits: [
      'Hero photograph: Frank A. Martin, published 1907 — public domain — via Wikimedia Commons.',
      'Section photograph: Frank A. Martin (detail) — public domain — via Wikimedia Commons.',
    ],
    related: ['dost-mohammad', 'gandamak-and-cavagnari', 'amanullah'],
  },
  {
    slug: 'amanullah',
    sections: [
      {
        heading: { en: 'February 1919 — a murdered emir, a young successor', fa: 'فبروری ۱۹۱۹ — امیری کشته‌شده، جانشینی جوان', ps: 'فبروري ۱۹۱۹ — یو وژل شوی امیر، یو ځوان ځایناستی' },
        body: [
          {
            en: 'On 20 February 1919 Emir Habibullah was assassinated while hunting near Jalalabad. His son Amanullah, governor of Kabul, outmanoeuvred an uncle’s rival claim and took the throne — and at his coronation address, Britannica records, he declared Afghanistan “a completely independent country.” In May he made it fact: the third Anglo-Afghan war, and by August the British conceded Afghanistan’s independence. What he did with that independence is this story.',
            fa: 'در ۲۰ فبروری ۱۹۱۹ امیر حبیب‌الله هنگام شکار نزدیک جلال‌آباد کشته شد. پسرش امان‌الله، والی کابل، ادعای رقیب عمویش را پشت سر گذاشت و تخت را گرفت — و در سخن تاج‌گذاری‌اش، بریتانیکا ثبت می‌کند، افغانستان را «کشوری کاملاً مستقل» خواند. در می آن را واقعیت کرد: جنگ سوم افغان و انگلیس، و تا اگست بریتانیا استقلال افغانستان را پذیرفت. آنچه با آن استقلال کرد، این داستان است.',
            ps: 'د ۱۹۱۹ د فبروري په ۲۰مه امیر حبیب الله جلال اباد ته نږدې د ښکار پر مهال ووژل شو. زوی یې امان‌الله، د کابل والي، د خپل اکا سیال دعوه شاته کړه او تخت یې واخیست — او د تاج اېښودو په وینا کې یې، بریتانیکا ثبتوي، افغانستان یې «بشپړ خپلواک هېواد» وباله. په می کې یې هغه حقیقت کړ: درېیمه انګلیس-افغان جګړه، او تر اګست پورې بریتانیا د افغانستان خپلواکي ومنله. هغه څه چې ده له هغې خپلواکۍ سره وکړل، دا کیسه ده.',
          },
        ],
      },
      {
        heading: { en: 'The programme — a constitution', fa: 'برنامه — یک قانون اساسی', ps: 'پروګرام — یو اساسي قانون' },
        body: [
          {
            en: 'Amanullah’s first constitution — adopted by a loya jirgah, dated 1922 by Iranica’s constitutional history and 1923 by the Library of Congress — guaranteed civil rights and an assembly, issued identity cards, and set up secular courts and legal codes alongside the religious ones. In six years he tried to give a tribal kingdom the paperwork of a modern state.',
            fa: 'نخستین قانون اساسی امان‌الله — تصویب‌شده در لویه جرگه، با تاریخ ۱۹۲۲ در تاریخ قانون اساسی ایرانیکا و ۱۹۲۳ در کتابخانهٔ کنگره — حقوق مدنی و مجلسی را تضمین کرد، تذکره داد، و محکمه‌ها و قانون‌های مدنی را در کنار دینی‌ها برپا کرد. در شش سال کوشید به پادشاهی قبیله‌ای کاغذبازی دولتی نوین بدهد.',
            ps: 'د امان‌الله لومړی اساسي قانون — د یوې لویې جرګې له خوا منل شوی، د ایرانیکا په اساسي قانون تاریخ کې ۱۹۲۲ او د کانګرس کتابتون په وینا ۱۹۲۳ — مدني حقونه او یوه جرګه یې تضمین کړل، تذکرې یې ورکړې، او دیني هغو ته څېرمه یې مدني محکمې او قانونونه جوړ کړل. په شپږو کلونو کې یې هڅه وکړه یوه قبیلوي پاچاهۍ ته د یوه نوي دولت کاغذبازي ورکړي.',
          },
        ],
        image: {
          src: worldMedia('amanullah/s1.webp'),
          credit: P('Presidency of the Republic of Turkey', 'CC0 1.0', 'https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_ve_Amanullah_Han.jpg'),
          caption: {
            en: 'Amanullah Khan with Mustafa Kemal Atatürk at Ankara in 1928 — Turkey’s state visit; the Turkish model was the one his adviser Tarzi urged him to follow slowly.',
            fa: 'امان‌الله خان با مصطفی کمال آتاترک در انقره در ۱۹۲۸ — دیدار رسمی ترکیه؛ الگوی ترکی همان بود که مشاورش طرزی او را به پیروی آهسته از آن می‌خواند.',
            ps: 'امان‌الله خان له مصطفی کمال اتاترک سره په انقره کې په ۱۹۲۸ کې — د ترکیې رسمي لیدنه؛ ترکي بېلګه هماغه وه چې سلاکار یې طرزي هغه ورو ورو تعقیب ته هڅوه.',
          },
        },
      },
      {
        heading: { en: 'The social revolution', fa: 'انقلاب اجتماعی', ps: 'ټولنیز انقلاب' },
        body: [
          {
            en: 'The Library of Congress lists the changes plainly: girls’ schools opened; the wearing of the veil was discouraged; slavery and forced labour were abolished; Western dress was encouraged in parts of Kabul; nomads were pressed to settle. Each item was small on paper. Together they reached into every household in the country.',
            fa: 'کتابخانهٔ کنگره دگرگونی‌ها را روشن می‌شمارد: مکتب‌های دختران گشوده شد؛ چادری ناپسند خوانده شد؛ برده‌داری و کار اجباری برداشته شد؛ پوشاک غربی در بخش‌هایی از کابل تشویق شد؛ کوچی‌ها به یکجانشینی فشرده شدند. هر یک بر کاغذ خورد بود. با هم به هر خانهٔ کشور رسیدند.',
            ps: 'د کانګرس کتابتون بدلونونه روښانه شمېري: د نجونو ښوونځي پرانیستل شول؛ چادري ناپسند وبلل شوه؛ غلامي او جبري کار لرې شول؛ په کابل په برخو کې لویدیځ کالي وهڅول شول؛ کوچیان یو ځای مېشتېدو ته اړ کړای شول. هر یو پر کاغذ کوچنی و. په ګډه د هېواد هر کور ته ورسېدل.',
          },
        ],
      },
      {
        heading: { en: 'The money revolution', fa: 'انقلاب پول', ps: 'د پیسو انقلاب' },
        body: [
          {
            en: 'Under the slogans came machinery: Afghanistan’s first national budget in 1922; a national currency, the afghani, in 1923; a census of livestock; the first aircraft, reaching Afghanistan in 1921; a separate Afghan air arm, founded on 22 August 1924; and in 1928 the country’s first modern bank, Bank-i-Melli. A state that cannot count cannot tax — Amanullah set out to count everything.',
            fa: 'زیر شعارها ماشین آمد: نخستین بودجهٔ ملی افغانستان در ۱۹۲۲؛ پولی ملی، افغانی، در ۱۹۲۳؛ سرشماری دام؛ نخستین هواپیما، رسیده به افغانستان در ۱۹۲۱؛ نیروی هوایی جداگانهٔ افغان، بنیان‌گذاشته‌شده در ۲۲ اوت ۱۹۲۴؛ و در ۱۹۲۸ نخستین بانک نوین کشور، بانک ملی. دولتی که نتواند بشمارد، نمی‌تواند مالیات بگیرد — امان‌الله بر آن شد همه‌چیز را بشمارد.',
            ps: 'تر شعارونو لاندې ماشین راغی: د افغانستان لومړۍ ملي بودجه په ۱۹۲۲ کې؛ ملي پیسې، افغانۍ، په ۱۹۲۳ کې؛ د څارویو سرشمېرنه؛ لومړۍ الوتکه، په ۱۹۲۱ کې افغانستان ته رسېدلې؛ جلا افغان هوایي ځواک، د ۱۹۲۴ د اګست په ۲۲مه جوړ شوی؛ او په ۱۹۲۸ کې د هېواد لومړی نوی بانک، بانک ملي. هغه دولت چې شمېرلای نه شي، مالیه نه شي اخیستلای — امان‌الله ودرېد چې هر څه وشمېري.',
          },
        ],
      },
      {
        heading: { en: 'The adviser he stopped hearing', fa: 'مشاوری که دیگر نشنیدش', ps: 'هغه سلاکار چې نور یې وانه ورېد' },
        body: [
          {
            en: 'Mahmud Tarzi — the king’s father-in-law and foreign minister, the intellectual father of Afghan nationalism — urged gradualism: Turkey’s model, but slowly. The Library of Congress records that Amanullah “began to lose his enthusiasm for his mentor’s gradualism,” and that his most famous general, Nadir Khan, left in anger in 1924 to live in exile near Paris. The two men who might have slowed him were gone from the room.',
            fa: 'محمود طرزی — پدرزن و وزیر خارجهٔ شاه، پدر فکری ناسیونالیسم افغان — تدریج را می‌خواند: الگوی ترکیه، اما آهسته. کتابخانهٔ کنگره ثبت می‌کند که امان‌الله «شور خود را برای تدریج استادش از دست دادن گرفت»، و نامورترین سپهسالارش، نادر خان، در ۱۹۲۴ با خشم رفت تا نزدیک پاریس در تبعید زیست کند. دو مردی که شاید آهسته‌اش می‌کردند، از اتاق رفته بودند.',
            ps: 'محمود طرزي — د پاچا خسر او بهرنیو چارو وزیر، د افغان نشنلېزم فکري پلار — تدریج ته بلنه ورکوله: د ترکیې بېلګه، خو ورو. د کانګرس کتابتون ثبتوي چې امان‌الله «د خپل لارښود د تدریج لپاره خپل لېوالتیا له لاسه ورکول پیل کړل»، او تر ټولو مشهور جنرال یې، نادر خان، په ۱۹۲۴ کې په غوسه لاړ چې پاریس ته نږدې په جلاوطنۍ کې واوسي. هغه دوه سړي چې ښايي هغه یې ورو کړی وای، له خونې وتلي وو.',
          },
        ],
      },
      {
        heading: { en: 'The unravelling — and an honest caution', fa: 'ازهم‌گسیختن — و هشداری صادقانه', ps: 'نړېدل — او یو صادقانه خبرداری' },
        body: [
          {
            en: 'The Khost rebellion of 1923–24 was suppressed only when the king accepted religious demands and sharia law regained prominence. In November 1928 the Shinwari rose at Jalalabad; soldiers began to desert; and the king’s attempt to buy loyalty by relaxing the reforms came too late.',
            fa: 'شورش خوست ۱۹۲۳–۲۴ تنها آن‌گاه فروخوابید که شاه خواست‌های دینی را پذیرفت و شریعت باز برتری یافت. در نومبر ۱۹۲۸ شینواری‌ها در جلال‌آباد برخاستند؛ سربازان گریختن گرفتند؛ و کوشش شاه برای خریدن وفاداری با نرم‌کردن اصلاحات دیر آمد.',
            ps: 'د خوست پاڅون ۱۹۲۳–۲۴ یوازې هغه مهال وځپل شو چې پاچا دیني غوښتنې ومنلې او شریعت بېرته لوړ شو. د ۱۹۲۸ په نومبر کې شینوارو په جلال اباد کې پاڅون وکړ؛ سرتېرو تېښته پیل کړه؛ او د اصلاحاتو په نرمه کولو د وفادارۍ اخیستلو لپاره د پاچا هڅه ناوخته راغله.',
          },
          {
            en: 'The Library of Congress adds a caution this page keeps: the common verdict that “the reforms caused the fall” is too simple — the king’s personal unpopularity, and the absence of any institution strong enough to carry the programme, belong in the account too.',
            fa: 'کتابخانهٔ کنگره هشداری می‌افزاید که این صفحه نگهش می‌دارد: داوری رایج که «اصلاحات سقوط را آورد» بیش از اندازه ساده است — ناپسندی شخصی شاه، و نبود هیچ نهادی نیرومند بسنده برای بردن برنامه، نیز باید در حساب بیاید.',
            ps: 'د کانګرس کتابتون یو خبرداری ورزیاتوي چې دا پاڼه یې ساتي: هغه عامه پرېکړه چې «اصلاحاتو سقوط راوست» ډېره ساده ده — د پاچا شخصي ناپسندتیا، او د کوم داسې بنسټ نشتوالی چې پروګرام یوسي، هم باید په حساب کې راشي.',
          },
        ],
      },
      {
        heading: { en: 'January 1929', fa: 'جنوری ۱۹۲۹', ps: 'جنوري ۱۹۲۹' },
        body: [
          {
            en: 'In January 1929 Amanullah abdicated in favour of his brother Inayatullah — who ruled, the Library of Congress records, for only three days before the capital fell to the rebel Kalakani. Amanullah left for exile in Italy, and died in Zurich in 1960. He had ruled for ten years; the argument about his decade has never stopped.',
            fa: 'در جنوری ۱۹۲۹ امان‌الله به سود برادرش عنایت‌الله کناره گرفت — که، کتابخانهٔ کنگره ثبت می‌کند، تنها سه روز فرمان راند پیش از آن‌که پایتخت به دست شورشی کلکانی بیفتد. امان‌الله به تبعید در ایتالیا رفت و در ۱۹۶۰ در زوریخ درگذشت. ده سال فرمان رانده بود؛ بحث دربارهٔ دهه‌اش هرگز نایستاده است.',
            ps: 'د ۱۹۲۹ په جنوري کې امان‌الله د خپل ورور عنایت الله په ګټه له واکه لاس واخیست — چې، د کانګرس کتابتون ثبتوي، یوازې درې ورځې یې حکومت وکړ مخکې له دې چې پلازمېنه یاغي کلکاني ته ولوېږي. امان‌الله ایټالیا ته په جلاوطنۍ لاړ، او په ۱۹۶۰ کې په زوریخ کې مړ شو. لس کاله یې حکومت کړی و؛ د هغه د لسیزې په اړه بحث هېڅکله نه دی درېدلی.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('amanullah/closer.webp'),
      caption: {
        en: 'Amanullah in Ankara, 1928 — a year before the fall, at the height of the fastest decade of change Afghanistan had ever attempted.',
        fa: 'امان‌الله در انقره، ۱۹۲۸ — یک سال پیش از سقوط، در اوج تندترین دههٔ دگرگونی‌ای که افغانستان هرگز آزموده بود.',
        ps: 'امان‌الله په انقره کې، ۱۹۲۸ — له سقوط یو کال مخکې، د بدلون د تر ټولو ګړندۍ لسیزې په اوج کې چې افغانستان هېڅکله ازمېیلې وه.',
      },
      credit: P('Presidency of the Republic of Turkey', 'CC0 1.0', 'https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_ve_Amanullah_Han.jpg'),
    },
    facts: [
      {
        text: { en: 'Amanullah’s reforms included the first constitution (1922–23), girls’ schools, the abolition of slavery and forced labour, and the discouraging of the veil.', fa: 'اصلاحات امان‌الله نخستین قانون اساسی (۱۹۲۲–۲۳)، مکتب‌های دختران، برداشتن برده‌داری و کار اجباری و ناپسندخواندن چادری را دربر می‌گرفت.', ps: 'د امان‌الله اصلاحاتو کې لومړی اساسي قانون (۱۹۲۲–۲۳)، د نجونو ښوونځي، د غلامۍ او جبري کار لرې کول او د چادري ناپسند بلل شامل وو.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'He gave Afghanistan its first national budget (1922), its national currency the afghani (1923) and its first modern bank, Bank-i-Melli (1928).', fa: 'او نخستین بودجهٔ ملی افغانستان (۱۹۲۲)، پول ملی‌اش افغانی (۱۹۲۳) و نخستین بانک نوینش، بانک ملی (۱۹۲۸)، را داد.', ps: 'هغه افغانستان ته یې لومړۍ ملي بودجه (۱۹۲۲)، ملي پیسې یې افغانۍ (۱۹۲۳) او لومړی نوی بانک یې، بانک ملي (۱۹۲۸)، ورکړل.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'He abdicated in January 1929; his brother Inayatullah ruled three days before Kabul fell to Kalakani. Amanullah died in exile in Zurich in 1960.', fa: 'او در جنوری ۱۹۲۹ کناره گرفت؛ برادرش عنایت‌الله سه روز فرمان راند پیش از آن‌که کابل به کلکانی بیفتد. امان‌الله در ۱۹۶۰ در تبعید در زوریخ درگذشت.', ps: 'هغه د ۱۹۲۹ په جنوري کې له واکه لاس واخیست؛ ورور یې عنایت الله درې ورځې حکومت وکړ مخکې له دې چې کابل کلکاني ته ولوېږي. امان‌الله په ۱۹۶۰ کې په زوریخ کې په جلاوطنۍ کې مړ شو.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
    ],
    sources: [
      { label: 'U.S. Library of Congress — Country Studies: Amanullah Khan, 1919–29', url: 'https://countrystudies.us/afghanistan/19.htm' },
      { label: 'Encyclopaedia Britannica — Amanullah Khan' },
      { label: 'Encyclopaedia Iranica — Constitutional History' },
    ],
    credits: [
      'Hero photograph: Presidency of the Republic of Turkey, Ankara 1928 — CC0 1.0 — via Wikimedia Commons.',
      'Section photograph: Presidency of the Republic of Turkey (detail) — CC0 1.0 — via Wikimedia Commons.',
    ],
    related: ['kalakani-and-nadir-shah', 'abdur-rahman', 'zahir-shah'],
  },
  {
    slug: 'zahir-shah',
    sections: [
      {
        heading: { en: 'A nineteen-year-old king', fa: 'پادشاهی نوزده‌ساله', ps: 'یو نولس کلن پاچا' },
        body: [
          {
            en: 'Mohammad Zahir Shah came to the throne on 8 November 1933, aged nineteen, on the day his father Nadir Shah was assassinated. For his first twenty years, Britannica’s history records, he let his uncles run the state: Prime Minister Hashim Khan until 1946, then Shah Mahmud — years of “cautious consolidation of the power of the central government.”',
            fa: 'محمد ظاهر شاه در ۸ نومبر ۱۹۳۳، نوزده‌ساله، در روزی که پدرش نادر شاه کشته شد، بر تخت نشست. در بیست سال نخستش، تاریخ بریتانیکا ثبت می‌کند، گذاشت عموهایش دولت را بگردانند: نخست‌وزیر هاشم خان تا ۱۹۴۶، سپس شاه محمود — سال‌های «استوارسازی محتاطانهٔ قدرت حکومت مرکزی».',
            ps: 'محمد ظاهر شاه د ۱۹۳۳ د نومبر په ۸مه، نولس کلن، په هغه ورځ پر تخت کېناست چې پلار یې نادر شاه ووژل شو. په خپلو لومړیو شلو کلونو کې، د بریتانیکا تاریخ ثبتوي، هغه خپلو اکاګانو ته پرېښودل چې دولت وچلوي: لومړی وزیر هاشم خان تر ۱۹۴۶ پورې، بیا شاه محمود — د «مرکزي حکومت د واک د احتیاطي ټینګولو» کلونه.',
          },
        ],
      },
      {
        heading: { en: 'Neutrality, kept', fa: 'بی‌طرفی، نگه‌داشته‌شده', ps: 'بې طرفي، ساتل شوې' },
        body: [
          {
            en: 'The young king’s state joined the world carefully: the League of Nations in 1934, American recognition the same year, the Treaty of Saadabad with Iran, Iraq and Turkey in 1937. When the Second World War came, the king proclaimed Afghanistan’s neutrality on 17 August 1940 — and held it, expelling Axis personnel under Allied pressure rather than choosing a side.',
            fa: 'دولت شاه جوان با احتیاط به جهان پیوست: جامعهٔ ملل در ۱۹۳۴، شناسایی آمریکا همان سال، پیمان سعدآباد با ایران، عراق و ترکیه در ۱۹۳۷. چون جنگ جهانی دوم آمد، شاه در ۱۷ اگست ۱۹۴۰ بی‌طرفی افغانستان را اعلام کرد — و نگهش داشت، و کارکنان محور را زیر فشار متفقین بیرون کرد به جای آن‌که طرفی بگیرد.',
            ps: 'د ځوان پاچا دولت په احتیاط له نړۍ سره یوځای شو: د ملګرو ملتونو ټولنه په ۱۹۳۴ کې، د امریکا پېژندنه هماغه کال، له ایران، عراق او ترکیې سره د سعداباد تړون په ۱۹۳۷ کې. کله چې دویمه نړیواله جګړه راغله، پاچا د ۱۹۴۰ د اګست په ۱۷مه د افغانستان بې طرفي اعلان کړه — او هغه یې وساتله، او د محور کارکوونکي یې د متحدینو تر فشار لاندې وشړل د دې پر ځای چې یو اړخ واخلي.',
          },
        ],
      },
      {
        heading: { en: 'The liberal opening, 1946–1953', fa: 'گشایش لیبرال، ۱۹۴۶–۱۹۵۳', ps: 'لیبرال پرانیستنه، ۱۹۴۶–۱۹۵۳' },
        body: [
          {
            en: 'Under Shah Mahmud’s premiership the state loosened its grip: Britannica records that he “sanctioned free elections and the establishment of a relatively free press,” and the parliament of 1949–52 is remembered as the “liberal parliament” — students, journalists and opposition voices briefly had a public stage. The opening was real, and it was brief: in 1953 the king handed the premiership to his cousin Daoud, and the grip tightened again.',
            fa: 'زیر نخست‌وزیری شاه محمود دولت چنگش را سست کرد: بریتانیکا ثبت می‌کند که او «انتخابات آزاد و برپایی مطبوعاتی نسبتاً آزاد را روا داشت»، و پارلمان ۱۹۴۹–۵۲ چون «پارلمان لیبرال» یاد می‌شود — محصلان، روزنامه‌نگاران و صداهای مخالف کوتاه صحنه‌ای همگانی یافتند. گشایش راستین بود، و کوتاه بود: در ۱۹۵۳ شاه نخست‌وزیری را به پسرعمویش داوود سپرد، و چنگ باز سخت شد.',
            ps: 'د شاه محمود د لومړي وزارت پر مهال دولت خپله نیونه سسته کړه: بریتانیکا ثبتوي چې هغه «ازادې ټاکنې او د یوه نسبتاً ازاد مطبوعاتو جوړول روا کړل»، او د ۱۹۴۹–۵۲ پارلمان د «لیبرال پارلمان» په توګه یادېږي — زده کوونکو، خبریالانو او مخالفو غږونو لنډ وخت یو عامه ډګر وموند. پرانیستنه رښتینې وه، او لنډه وه: په ۱۹۵۳ کې پاچا لومړی وزارت خپل تره زوی داوود ته وسپاره، او نیونه بېرته سخته شوه.',
          },
        ],
      },
      {
        heading: { en: 'The Helmand gamble', fa: 'قمار هلمند', ps: 'د هلمند قمار' },
        body: [
          {
            en: 'The quiet decades carried one enormous bet. The Helmand valley irrigation project — begun under Abd al-Hadi Dawi, stopped by war — was restarted in 1946 with the American firm Morrison-Knudsen, which stayed until 1959. The Export-Import Bank lent $21 million in November 1949 and $18 million more in November 1953; in July 1952 the Helmand Valley Authority was created to run it. Iranica’s figures, from the project’s own scholarship, put Helmand spending at as much as 20 percent of the entire state budget in some years.',
            fa: 'دهه‌های خاموش یک شرط بس بزرگ داشتند. پروژهٔ آبیاری درهٔ هلمند — آغازشده زیر عبدالهادی داوی، ایستاده از جنگ — در ۱۹۴۶ با شرکت آمریکایی موریسون-نودسن از سر گرفته شد، که تا ۱۹۵۹ ماند. بانک صادرات-واردات در نومبر ۱۹۴۹ بیست‌ویک میلیون دالر و در نومبر ۱۹۵۳ هجده میلیون دیگر وام داد؛ در جولای ۱۹۵۲ ادارهٔ درهٔ هلمند برای گرداندنش ساخته شد. ارقام ایرانیکا، از پژوهش خود پروژه، هزینهٔ هلمند را در برخی سال‌ها تا ۲۰ درصد همهٔ بودجهٔ دولت می‌گذارد.',
            ps: 'ارامو لسیزو یو ډېر لوی شرط درلود. د هلمند درې د اوبو لګولو پروژه — د عبدالهادي داوي پر مهال پیل شوې، له جګړې درېدلې — په ۱۹۴۶ کې د امریکایي شرکت موریسن-نوډسن سره بېرته پیل شوه، چې تر ۱۹۵۹ پورې پاتې شو. د صادراتو-وارداتو بانک د ۱۹۴۹ په نومبر کې ۲۱ میلیونه ډالر او د ۱۹۵۳ په نومبر کې ۱۸ میلیونه نور پور ورکړل؛ د ۱۹۵۲ په جولای کې د هلمند درې اداره د هغې د چلولو لپاره جوړه شوه. د ایرانیکا شمېرې، د پروژې له خپلې څېړنې څخه، د هلمند لګښت په ځینو کلونو کې د ټول دولتي بودجې تر ۲۰ سلنې پورې ږدي.',
          },
          {
            en: 'Its centrepiece still stands: the Kajakay Dam, built in 1954 some 45 miles up the Helmand river from Gereshk — photographed below in 2012, still holding the river two generations later.',
            fa: 'قطعهٔ مرکزی‌اش هنوز ایستاده است: بند کجکی، ساخته‌شده در ۱۹۵۴ نزدیک ۴۵ میل بالاتر از گرشک بر رود هلمند — در عکس زیر در ۲۰۱۲، هنوز دو نسل پس از آن رود را نگه داشته است.',
            ps: 'مرکزي ټوټه یې لا ولاړه ده: د کجکي بند، په ۱۹۵۴ کې جوړ شوی د هلمند سیند پر غاړه له ګرشک څخه شاوخوا ۴۵ میله پورته — لاندې عکس په ۲۰۱۲ کې، دوه نسلونه وروسته لا سیند نیسي.',
          },
        ],
        image: {
          src: worldMedia('zahir-shah/s1.webp'),
          credit: P('Mark Ray, U.S. Army Corps of Engineers', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kajaki_Dam_and_spillway_in_2012.jpg'),
          caption: {
            en: 'The Kajaki Dam and its spillway in 2012 — built in 1954 at the centre of the Helmand project, the quiet reign’s biggest single work.',
            fa: 'بند کجکی و آب‌ریز آن در ۲۰۱۲ — ساخته‌شده در ۱۹۵۴ در مرکز پروژهٔ هلمند، بزرگ‌ترین کار یگانهٔ فرمانروایی خاموش.',
            ps: 'د کجکي بند او اوبه تویوونکی یې په ۲۰۱۲ کې — په ۱۹۵۴ کې د هلمند پروژې په مرکز کې جوړ شوی، د ارامې واکمنۍ تر ټولو لوی یوازېنی کار.',
          },
        },
      },
      {
        heading: { en: 'Forty years', fa: 'چهل سال', ps: 'څلوېښت کاله' },
        body: [
          {
            en: 'Zahir Shah reigned for forty years, from 1933 to 1973 — the longest, and for most Afghans the calmest, reign of the modern age. Its end came not by war but by his own cousin’s coup, told in Daoud’s story. The quiet decades were not empty decades: they were when the modern state — its dams, its ministries, its schools — was assembled.',
            fa: 'ظاهر شاه چهل سال فرمان راند، از ۱۹۳۳ تا ۱۹۷۳ — درازترین، و برای بیشتر افغان‌ها آرام‌ترین، فرمانروایی دوران نوین. پایانش نه با جنگ، که با کودتای پسرعموی خودش آمد، گفته‌شده در داستان داوود. دهه‌های خاموش دهه‌های خالی نبودند: همان هنگام بود که دولت نوین — بندها، وزارت‌ها، مکتب‌هایش — گرد آمد.',
            ps: 'ظاهر شاه څلوېښت کاله حکومت وکړ، له ۱۹۳۳ څخه تر ۱۹۷۳ پورې — د نوي دور تر ټولو اوږده، او د ډېری افغانانو لپاره تر ټولو ارامه، واکمني. پای یې نه په جګړه، بلکې د خپل تره زوی په کودتا راغی، د داوود په کیسه کې ویل شوې. ارامې لسیزې تشې لسیزې نه وې: هماغه مهال و چې نوی دولت — بندونه، وزارتونه، ښوونځي یې — راټول شو.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('zahir-shah/closer.webp'),
      caption: {
        en: 'Zahir Shah in 1963 — the last king of Afghanistan, photographed in the middle of his forty quiet years.',
        fa: 'ظاهر شاه در ۱۹۶۳ — واپسین پادشاه افغانستان، عکس‌گرفته‌شده در میانهٔ چهل سال آرامش.',
        ps: 'ظاهر شاه په ۱۹۶۳ کې — د افغانستان وروستی پاچا، د خپلو څلوېښتو ارامو کلونو په منځ کې انځور شوی.',
      },
      credit: P('Unknown author', 'Public domain', ''),
    },
    facts: [
      {
        text: { en: 'Zahir Shah reigned from 8 November 1933 to 1973 — forty years, beginning aged nineteen after his father’s assassination.', fa: 'ظاهر شاه از ۸ نومبر ۱۹۳۳ تا ۱۹۷۳ فرمان راند — چهل سال، آغازشده در نوزده‌سالگی پس از کشته‌شدن پدرش.', ps: 'ظاهر شاه د ۱۹۳۳ د نومبر له ۸مې تر ۱۹۷۳ پورې حکومت وکړ — څلوېښت کاله، په نولس کلنۍ کې د خپل پلار له وژنې وروسته پیل شوي.' },
        source: 'Encyclopaedia Britannica — Zahir Shah',
      },
      {
        text: { en: 'The Helmand project drew Export-Import Bank loans of $21 million (1949) and $18 million (1953), and in some years took as much as 20 percent of the state budget.', fa: 'پروژهٔ هلمند وام‌های بانک صادرات-واردات ۲۱ میلیون دالری (۱۹۴۹) و ۱۸ میلیون دالری (۱۹۵۳) گرفت، و در برخی سال‌ها تا ۲۰ درصد بودجهٔ دولت را برد.', ps: 'د هلمند پروژې د صادراتو-وارداتو بانک ۲۱ میلیونه ډالره (۱۹۴۹) او ۱۸ میلیونه ډالره (۱۹۵۳) پورونه واخیستل، او په ځینو کلونو کې یې د دولتي بودجې تر ۲۰ سلنې پورې واخیستل.' },
        source: 'Encyclopaedia Iranica — KAJAKAY DAM',
      },
      {
        text: { en: 'Under Prime Minister Shah Mahmud (1946–53), free elections and a relatively free press were sanctioned; the 1949–52 parliament is remembered as the “liberal parliament.”', fa: 'زیر نخست‌وزیر شاه محمود (۱۹۴۶–۵۳)، انتخابات آزاد و مطبوعاتی نسبتاً آزاد روا داشته شد؛ پارلمان ۱۹۴۹–۵۲ چون «پارلمان لیبرال» یاد می‌شود.', ps: 'د لومړي وزیر شاه محمود (۱۹۴۶–۵۳) پر مهال، ازادې ټاکنې او نسبتاً ازاد مطبوعات روا کړای شول؛ د ۱۹۴۹–۵۲ پارلمان د «لیبرال پارلمان» په توګه یادېږي.' },
        source: 'Encyclopaedia Britannica — Zahir Shah',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Zahir Shah' },
      { label: 'Encyclopaedia Iranica — KAJAKAY DAM', url: 'https://www.iranicaonline.org/articles/kajakay-dam/' },
      { label: 'U.S. Library of Congress — Country Studies: Mohammad Zahir Shah', url: 'https://countrystudies.us/afghanistan/22.htm' },
    ],
    credits: [
      'Hero photograph: Unknown author, 1950s — public domain — via Wikimedia Commons.',
      'Section photograph: Mark Ray, U.S. Army Corps of Engineers, 2012 — public domain — via Wikimedia Commons.',
    ],
    related: ['daoud-khan', 'kalakani-and-nadir-shah', 'amanullah'],
  },
  {
    slug: 'daoud-khan',
    sections: [
      {
        heading: { en: '1953 — the cousin takes the premiership', fa: '۱۹۵۳ — پسرعمو نخست‌وزیری را می‌گیرد', ps: '۱۹۵۳ — تره زوی لومړی وزارت اخلي' },
        body: [
          {
            en: 'Mohammad Daoud Khan was the king’s cousin and brother-in-law, an army commander who had run the Helmand works’ security and the Kandahar garrison. In 1953 King Zahir Shah made him prime minister — and, Britannica’s history records, Daoud “used the royal army to consolidate power in his own hands.” The quiet reign had acquired an impatient engine.',
            fa: 'محمد داوود خان پسرعمو و برادرزن شاه بود، فرمانده سپاهی که امنیت کارهای هلمند و پادگان قندهار را گردانده بود. در ۱۹۵۳ شاه ظاهر شاه او را نخست‌وزیر کرد — و، تاریخ بریتانیکا ثبت می‌کند، داوود «از سپاه شاه برای استوارکردن قدرت در دست‌های خود بهره گرفت». فرمانروایی خاموش موتوری بی‌تاب یافته بود.',
            ps: 'محمد داوود خان د پاچا تره زوی او اوښی و، یو پوځي قومندان چې د هلمند د کارونو امنیت او د کندهار پوځي اډه یې چلولې وه. په ۱۹۵۳ کې پاچا ظاهر شاه هغه لومړی وزیر کړ — او، د بریتانیکا تاریخ ثبتوي، داوود «له شاهي پوځ څخه د واک په خپلو لاسونو کې د ټینګولو لپاره کار واخیست». ارامې واکمنۍ یو بې صبره ماشین موندلی و.',
          },
        ],
        image: {
          src: worldMedia('daoud-khan/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Prime_Minister_Mohammad_Daoud_Khan.jpg'),
          caption: {
            en: 'Prime Minister Mohammad Daoud Khan — the premiership, 1953–63, was his first decade of power; the republic would be his second.',
            fa: 'نخست‌وزیر محمد داوود خان — نخست‌وزیری، ۱۹۵۳–۶۳، نخستین دههٔ قدرتش بود؛ جمهوری دومی‌اش می‌شد.',
            ps: 'لومړی وزیر محمد داوود خان — لومړی وزارت، ۱۹۵۳–۶۳، د هغه د واک لومړۍ لسیزه وه؛ جمهوریت به یې دویمه شي.',
          },
        },
      },
      {
        heading: { en: 'Pashtunistan first', fa: 'نخست پشتونستان', ps: 'لومړی پښتونستان' },
        body: [
          {
            en: 'Daoud put one cause above all: Pashtunistan — the demand that the Pashtun lands east of the Durand Line, inside Pakistan, should decide their own future. Britannica records that he “aggressively pursued” it, that it brought Afghanistan and Pakistan to the brink of war, and that he refused every compromise. It was the cause that made him, and the cause that would unmake his premiership.',
            fa: 'داوود آرمانی را بر همه گذاشت: پشتونستان — خواست آن‌که سرزمین‌های پشتون خاور خط دیورند، درون پاکستان، آیندهٔ خود را خود برگزینند. بریتانیکا ثبت می‌کند که او آن را «با تندی دنبال کرد»، که افغانستان و پاکستان را به لب جنگ آورد، و هر سازشی را نپذیرفت. همان آرمان بود که او را ساخت، و همان که نخست‌وزیری‌اش را برمی‌چید.',
            ps: 'داوود یو ارمان تر ټولو لوړ کېښود: پښتونستان — هغه غوښتنه چې د ډیورنډ کرښې ختیځ پښتني سیمې، د پاکستان په دننه کې، خپل راتلونکی پخپله وټاکي. بریتانیکا ثبتوي چې هغه هغه «په تېزۍ تعقیب کړ»، چې افغانستان او پاکستان یې د جګړې څنډې ته راوستل، او هر جوړجاړی یې رد کړ. هماغه ارمان و چې هغه یې جوړ کړ، او هماغه چې لومړی وزارت به یې ور ړنګ کړي.',
          },
        ],
      },
      {
        heading: { en: 'The turn to Moscow', fa: 'چرخش به سوی مسکو', ps: 'ماسکو ته اوښتل' },
        body: [
          {
            en: 'When Daoud asked Washington for weapons and the Americans — Pakistan’s allies — refused, he did what Kabul had avoided for a century: he turned to the Soviet Union for arms and development aid. Britannica’s phrasing is dry and exact: he did so “to the surprise of many.” Soviet officers began training the Afghan army; Soviet money built roads and airfields. The door he opened in the 1950s is the door the country’s tragedy walked through in the 1970s.',
            fa: 'چون داوود از واشنگتن سلاح خواست و آمریکاییان — هم‌پیمانان پاکستان — نپذیرفتند، کاری کرد که کابل یک قرن از آن پرهیزیده بود: برای سلاح و کمک توسعه به سوی اتحاد شوروی چرخید. عبارت بریتانیکا خشک و درست است: او این کار را «مایهٔ شگفتی بسیاری» کرد. افسران شوروی آموزش سپاه افغان را گرفتند؛ پول شوروی راه‌ها و میدان‌های هوایی ساخت. دری که او در دههٔ ۱۹۵۰ گشود، همان دری است که تراژدی کشور در دههٔ ۱۹۷۰ از آن درآمد.',
            ps: 'کله چې داوود له واشنګټن څخه وسلې وغوښتې او امریکایانو — د پاکستان متحدینو — انکار وکړ، هغه هغه کار وکړ چې کابل یوه پېړۍ ترې ډډه کړې وه: د وسلو او پرمختیایي مرستې لپاره شوروي اتحاد ته واوښت. د بریتانیکا عبارت وچ او سم دی: هغه دا کار «د ډېرو د حیرانتیا» لامل وکړ. شوروي افسرانو د افغان پوځ روزنه پیل کړه؛ شوروي پیسو سړکونه او هوایي ډګرونه جوړ کړل. هغه دروازه چې ده په ۱۹۵۰ کلونو کې پرانیسته، هماغه دروازه ده چې د هېواد غمیزه په ۱۹۷۰ کلونو کې ترې راغله.',
          },
        ],
      },
      {
        heading: { en: 'Change from above', fa: 'دگرگونی از بالا', ps: 'له پورته څخه بدلون' },
        body: [
          {
            en: 'At home Daoud pushed the state forward by decree. Britannica’s summary of the decade: “the veil became voluntary and purdah was abolished, education was developed, and steps were taken to improve the economy” — and, in the same breath, “he remained politically repressive and tolerated no opposition.” Both halves are his record; this page prints both.',
            fa: 'در خانه داوود دولت را با فرمان پیش راند. خلاصهٔ بریتانیکا از دهه: «چادری اختیاری شد و پرده برداشته شد، آموزش گسترش یافت، و گام‌هایی برای بهبود اقتصاد برداشته شد» — و، در همان دم، «او از نگاه سیاسی سرکوبگر ماند و هیچ مخالفی را برنتابید». هر دو نیمه کارنامهٔ اوست؛ این صفحه هر دو را چاپ می‌کند.',
            ps: 'په کور کې داوود دولت په فرمان مخ ته بوته. د بریتانیکا د لسیزې لنډیز: «چادري اختیاري شوه او پرده لرې شوه، پوهنه پراخه شوه، او د اقتصاد د ښه کولو لپاره ګامونه واخیستل شول» — او، په هماغه دم، «هغه له سیاسي پلوه ځپونکی پاتې شو او هېڅ مخالفت یې ونه زغمه». دواړه نیمایي یې کارنامه ده؛ دا پاڼه دواړه چاپوي.',
          },
        ],
      },
      {
        heading: { en: 'The fall, 1963', fa: 'سقوط، ۱۹۶۳', ps: 'سقوط، ۱۹۶۳' },
        body: [
          {
            en: 'The Pashtunistan quarrel finally closed the border with Pakistan — Afghanistan’s trade artery — and the king had seen enough. Daoud resigned in March 1963; by May, Britannica records, the border was reopened and relations normalised. The most powerful man in the country became a private citizen. He spent ten years waiting.',
            fa: 'ستیز پشتونستان سرانجام مرز با پاکستان را بست — شریان بازرگانی افغانستان را — و شاه بس دیده بود. داوود در مارچ ۱۹۶۳ کناره گرفت؛ تا می، بریتانیکا ثبت می‌کند، مرز باز شد و روابط عادی گشت. نیرومندترین مرد کشور شهروندی عادی شد. ده سال در انتظار گذراند.',
            ps: 'د پښتونستان شخړې په پای کې له پاکستان سره پوله وتړله — د افغانستان سوداګریزه رګ — او پاچا بس لیدلي وو. داوود د ۱۹۶۳ په مارچ کې استعفا ورکړه؛ تر می پورې، بریتانیکا ثبتوي، پوله بېرته پرانیستل شوه او اړیکې عادي شوې. د هېواد تر ټولو ځواکمن سړی یو عادي وګړی شو. هغه لس کاله په تمه تېر کړل.',
          },
        ],
      },
      {
        heading: { en: 'The decade he waited out', fa: 'دهه‌ای که در انتظار گذراند', ps: 'هغه لسیزه چې په تمه یې تېره کړه' },
        body: [
          {
            en: 'The king’s answer to Daoud was a constitution: approved by a loya jirgah in September–October 1964, it barred members of the royal family from ministerial office — a clause aimed, everyone understood, at Daoud. In the freer air of the constitutional decade, parties formed outside the law’s slow machinery: on 1 January 1965 Afghan communists founded the People’s Democratic Party of Afghanistan. Parliament deadlocked; prime ministers came and went; and the ex-premier watched.',
            fa: 'پاسخ شاه به داوود قانون اساسی بود: تصویب‌شده در لویه جرگه در سپتمبر–اکتبر ۱۹۶۴، اعضای خانوادهٔ شاهی را از وزارت بازداشت — بندی که، همه می‌دانستند، داوود را نشانه گرفته بود. در هوای آزادتر دههٔ قانون اساسی، حزب‌ها بیرون از ماشین کند قانون شکل گرفتند: در ۱ جنوری ۱۹۶۵ کمونیست‌های افغان حزب دموکراتیک خلق افغانستان را بنیاد گذاشتند. پارلمان به بن‌بست رسید؛ نخست‌وزیران آمدند و رفتند؛ و نخست‌وزیر پیشین می‌نگریست.',
            ps: 'داوود ته د پاچا ځواب یو اساسي قانون و: د ۱۹۶۴ په سپتمبر–اکتوبر کې د یوې لویې جرګې له خوا منل شوی، هغه د شاهي کورنۍ غړي له وزارت څخه منع کړل — یو بند چې، هرڅوک پوهېدل، داوود یې په نښه کړی و. د اساسي قانون لسیزې په ازاده هوا کې، ګوندونه د قانون له ورو ماشین څخه بهر جوړ شول: د ۱۹۶۵ د جنوري په ۱مه افغان کمونستانو د افغانستان د خلق ډیموکراتیک ګوند بنسټ کړ. پارلمان په بن‌بست کې ولوېد؛ لومړي وزیران راتلل او تلل؛ او پخواني لومړي وزیر کتل.',
          },
        ],
      },
      {
        heading: { en: '17 July 1973 — the republic', fa: '۱۷ جولای ۱۹۷۳ — جمهوری', ps: 'د ۱۹۷۳ د جولای ۱۷مه — جمهوریت' },
        body: [
          {
            en: 'On 17 July 1973, while the king was in Italy, at Ischia, for treatment of an eye injury, Daoud struck — with the help of leftist army officers. The Library of Congress records a coup that “ended 226 years of royal rule by the Durrani dynasty”; Britannica calls it “virtually bloodless.” The monarchy was abolished, a republic proclaimed, and Daoud became its president. The cousin who had been locked out of office by a constitution simply ended the constitution’s world.',
            fa: 'در ۱۷ جولای ۱۹۷۳، هنگامی که شاه در ایتالیا، در ایسکیا، برای درمان آسیب چشم بود، داوود زد — با یاری افسران چپ‌گرای سپاه. کتابخانهٔ کنگره کودتایی را ثبت می‌کند که «۲۲۶ سال فرمانروایی شاهی سلسلهٔ درانی را پایان داد»؛ بریتانیکا آن را «تقریباً بی‌خون‌ریزی» می‌خواند. پادشاهی برداشته شد، جمهوری اعلام گشت، و داوود رئیس‌جمهورش شد. پسرعمویی که بندی از قانون اساسی از دفترش بیرون نگه داشته بود، به‌سادگی جهان آن قانون اساسی را پایان داد.',
            ps: 'د ۱۹۷۳ د جولای په ۱۷مه، کله چې پاچا په ایټالیا کې، په ایسکیا کې، د سترګې د ټپ د درملنې لپاره و، داوود ګوزار وکړ — د کیڼ اړخو پوځي افسرانو په مرسته. د کانګرس کتابتون یوه کودتا ثبتوي چې «د دراني لړۍ ۲۲۶ کاله شاهي واکمني یې پای ته ورسوله»؛ بریتانیکا هغه «نږدې بې وینې تویولو» بولي. پاچاهي لرې شوه، جمهوریت اعلان شو، او داوود یې ولسمشر شو. هغه تره زوی چې د اساسي قانون یوه بند له دفتره بهر ساتلی و، په ساده توګه د هغه اساسي قانون نړۍ پای ته ورسوله.',
          },
        ],
      },
      {
        heading: { en: 'The republic turns — and the end, April 1978', fa: 'جمهوری می‌چرخد — و پایان، اپریل ۱۹۷۸', ps: 'جمهوریت اوړي — او پای، اپریل ۱۹۷۸' },
        body: [
          {
            en: 'The republic’s alliances reversed within three years. The leftist officers who had made the coup were purged by the end of 1975; in January 1977 a loya jirgah approved Daoud’s own constitution — one party, a strong presidency — and he began edging away from Moscow, toward Iran and the West. In April 1978 the funeral of the murdered leftist Mir Akbar Khyber drew a rally of ten to thirty thousand in Kabul. Arrests followed; the left’s officers answered with a coup of their own.',
            fa: 'هم‌پیمانی‌های جمهوری در سه سال وارونه شد. افسران چپ‌گرایی که کودتا را ساخته بودند، تا پایان ۱۹۷۵ پاک شدند؛ در جنوری ۱۹۷۷ لویه جرگه قانون اساسی خود داوود را تصویب کرد — یک حزب، ریاست‌جمهوری نیرومند — و او از مسکو دورشدن گرفت، به سوی ایران و غرب. در اپریل ۱۹۷۸ جنازهٔ میر اکبر خیبر چپ‌گرای کشته‌شده گردهمایی ده تا سی هزار تن را در کابل کشید. بازداشت‌ها آمد؛ افسران چپ با کودتای خودشان پاسخ دادند.',
            ps: 'د جمهوریت اتحادونه په دریو کلونو کې واوښتل. هغه کیڼ اړخي افسران چې کودتا یې جوړه کړې وه، د ۱۹۷۵ تر پایه پاک شول؛ د ۱۹۷۷ په جنوري کې یوې لویې جرګې د داوود خپل اساسي قانون ومانه — یو ګوند، یو ځواکمن ولسمشر — او هغه له ماسکو څخه لیرې کېدل پیل کړل، د ایران او لویدیځ لور ته. د ۱۹۷۸ په اپریل کې د وژل شوي کیڼ اړخي میر اکبر خیبر جنازې په کابل کې له لسو تر دېرشو زرو خلکو غونډه راوکښه. نیونې راغلې؛ د کیڼ اړخو افسرانو په خپله کودتا ځواب ورکړ.',
          },
          {
            en: 'The Saur coup began on 27 April 1978 at Kabul’s airport. On 28 April, Daoud and most of his family were shot in the presidential palace. The man who had ended the monarchy was killed by the movement he had ridden to power — and the republic he founded outlived him by a matter of hours.',
            fa: 'کودتای ثور در ۲۷ اپریل ۱۹۷۸ در میدان هوایی کابل آغاز شد. در ۲۸ اپریل، داوود و بیشتر خانواده‌اش در کاخ ریاست‌جمهوری تیر خوردند. مردی که پادشاهی را پایان داده بود، به دست جنبشی کشته شد که بر آن سوار به قدرت رسیده بود — و جمهوری‌ای که بنیاد گذاشته بود، چند ساعت بیش پس از او نزیست.',
            ps: 'د ثور کودتا د ۱۹۷۸ د اپریل په ۲۷مه د کابل په هوایي ډګر کې پیل شوه. د اپریل په ۲۸مه، داوود او ډېری کورنۍ یې په ولسمشرۍ ماڼۍ کې په ډزو ووژل شول. هغه سړی چې پاچاهي یې پای ته رسولې وه، د هغه غورځنګ په لاس ووژل شو چې پرې سپور واک ته رسېدلی و — او هغه جمهوریت چې ده بنسټ کړی و، تر هغه څو ساعته ډېر ونه پاېد.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('daoud-khan/closer.webp'),
      caption: {
        en: 'Daoud Khan’s official portrait — prime minister, then president; the man who ended 226 years of royal rule and was killed by his own allies’ heirs.',
        fa: 'پرترهٔ رسمی داوود خان — نخست‌وزیر، سپس رئیس‌جمهور؛ مردی که ۲۲۶ سال فرمانروایی شاهی را پایان داد و به دست وارثان هم‌پیمانان خودش کشته شد.',
        ps: 'د داوود خان رسمي انځور — لومړی وزیر، بیا ولسمشر؛ هغه سړی چې ۲۲۶ کاله شاهي واکمني یې پای ته ورسوله او د خپلو متحدینو د وارثانو په لاس ووژل شو.',
      },
      credit: P('Government of Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Mohammad_Daoud_Khan_official_portrait.jpg'),
    },
    facts: [
      {
        text: { en: 'As prime minister (1953–63) Daoud pursued Pashtunistan, turned to the Soviet Union for arms and aid after Washington refused, and made the veil voluntary.', fa: 'چون نخست‌وزیر (۱۹۵۳–۶۳) داوود پشتونستان را دنبال کرد، پس از نپذیرفتن واشنگتن برای سلاح و کمک به سوی شوروی چرخید، و چادری را اختیاری کرد.', ps: 'د لومړي وزیر په توګه (۱۹۵۳–۶۳) داوود پښتونستان تعقیب کړ، د واشنګټن له انکار وروسته د وسلو او مرستې لپاره شوروي ته واوښت، او چادري یې اختیاري کړه.' },
        source: 'Encyclopaedia Britannica — Zahir Shah',
      },
      {
        text: { en: 'On 17 July 1973 his virtually bloodless coup ended 226 years of Durrani royal rule and proclaimed the Republic of Afghanistan, with Daoud as president.', fa: 'در ۱۷ جولای ۱۹۷۳ کودتای تقریباً بی‌خون‌ریزی‌اش ۲۲۶ سال فرمانروایی شاهی درانی را پایان داد و جمهوری افغانستان را اعلام کرد، با داوود چون رئیس‌جمهور.', ps: 'د ۱۹۷۳ د جولای په ۱۷مه یې نږدې بې وینې کودتا ۲۲۶ کاله دراني شاهي واکمني پای ته ورسوله او د افغانستان جمهوریت یې اعلان کړ، له داوود سره د ولسمشر په توګه.' },
        source: 'U.S. Library of Congress — Country Studies · Encyclopaedia Britannica',
      },
      {
        text: { en: 'Daoud was killed with most of his family on 28 April 1978, in the Saur coup that began at Kabul airport the day before.', fa: 'داوود با بیشتر خانواده‌اش در ۲۸ اپریل ۱۹۷۸ کشته شد، در کودتای ثور که روز پیش در میدان هوایی کابل آغاز شده بود.', ps: 'داوود له ډېرې کورنۍ سره د ۱۹۷۸ د اپریل په ۲۸مه ووژل شو، د ثور په کودتا کې چې ورځ دمخه د کابل په هوایي ډګر کې پیل شوې وه.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Zahir Shah (Daoud’s premiership)' },
      { label: 'U.S. Library of Congress — Country Studies: The Republic of Afghanistan', url: 'https://countrystudies.us/afghanistan/28.htm' },
      { label: 'U.S. Library of Congress — Country Studies: Reform, 1953–63' },
    ],
    credits: [
      'Hero photograph: Government of Afghanistan — public domain — via Wikimedia Commons.',
      'Section photograph: Unknown author — public domain — via Wikimedia Commons.',
    ],
    related: ['zahir-shah', 'amanullah', 'ahmad-shah-baba'],
  },
  {
    slug: 'mahmud-of-ghazni',
    sections: [
      {
        heading: { en: 'A slave-soldier’s son takes a throne', fa: 'پسر سربازِ برده‌ای تخت را می‌گیرد', ps: 'د یوه مریي سرتېري زوی تخت نیسي' },
        body: [
          {
            en: 'The dynasty begins with a slave-soldier. Sebüktigin (r. 977–997), a Turkic slave-governor of the Samanids at Ghazna, made himself independent as Samanid power declined — and left his son a garrison city and an ambition. In March 998 the son, Mahmud, defeated his brother Ismail outside Ghazna and took the throne; Ismail had reigned seven months.',
            fa: 'سلسله با سربازی برده آغاز می‌شود. سبکتگین (فرمانروایی ۹۷۷–۹۹۷)، والی ترکِ بردهٔ سامانیان در غزنه، چون نیروی سامانی رو به زوال رفت خود را مستقل کرد — و برای پسرش شهری پادگانی و جاه‌طلبی‌ای گذاشت. در مارچ ۹۹۸ پسرش، محمود، بیرون غزنه برادرش اسماعیل را شکست داد و تخت را گرفت؛ اسماعیل هفت ماه فرمان رانده بود.',
            ps: 'لړۍ له یوه مریي سرتېري پیل کېږي. سبکتګین (واکمني ۹۷۷–۹۹۷)، په غزنه کې د سامانیانو ترک مریی والي، کله چې ساماني ځواک کمزوری شو ځان خپلواک کړ — او زوی ته یې یو پوځي ښار او یوه هیله پرېښودل. د ۹۹۸ په مارچ کې زوی یې، محمود، د غزني بهر خپل ورور اسماعیل ته ماتې ورکړه او تخت یې ونیو؛ اسماعیل اووه میاشتې واک چلولی و.',
          },
          {
            en: 'What Mahmud built on that throne, Britannica summarises plainly: he expanded into western Iran and the Punjab, sought and won investiture from the Abbasid caliph in Baghdad, and was among the rulers who styled themselves sultan — a title that said the sword, not birth alone, had made him sovereign.',
            fa: 'آنچه محمود بر آن تخت ساخت، بریتانیکا روشن خلاصه می‌کند: به باختر ایران و پنجاب گسترش یافت، از خلیفهٔ عباسی در بغداد خلعت خواست و گرفت، و در میان فرمانروایانی بود که خود را سلطان خواندند — لقبی که می‌گفت شمشیر، نه تنها زاده‌شدن، او را فرمانروا کرده است.',
            ps: 'هغه څه چې محمود پر هغه تخت جوړ کړل، بریتانیکا یې روښانه لنډوي: لویدیځ ایران او پنجاب ته یې پراختیا وکړه، په بغداد کې یې له عباسي خلیفه څخه خلعت وغوښت او ترلاسه یې کړ، او په هغو واکمنانو کې و چې ځان یې سلطان باله — هغه لقب چې ویل یې توره، نه یوازې زېږېدنه، هغه واکمن کړی دی.',
          },
        ],
      },
      {
        heading: { en: 'The road to India', fa: 'راه هند', ps: 'هند ته لار' },
        body: [
          {
            en: 'Campaign after campaign rolled east. The most famous reached Somnath in 1026 — and we know how it sounded because the court poet Farrukhi described the raid in verse that became his most celebrated war poem. Conquest at Ghazni was also literature.',
            fa: 'لشکرکشی پی لشکرکشی به سوی خاور رفت. نام‌آورترین‌شان در ۱۰۲۶ به سومنات رسید — و می‌دانیم چه آوایی داشت، چون فرخی شاعر دربار آن یورش را در شعری وصف کرد که نام‌آورترین شعر جنگی‌اش شد. فتح در غزنی ادبیات هم بود.',
            ps: 'لښکر پسې لښکر ختیځ ته لاړ. تر ټولو مشهور یې په ۱۰۲۶ کې سومنات ته ورسېد — او موږ پوهېږو چې څنګه غږېده ځکه درباري شاعر فرخي هغه برید په شعر کې وصف کړ چې د هغه تر ټولو مشهور جنګي شعر شو. په غزني کې فتح ادبیات هم و.',
          },
          {
            en: 'The court’s own scholar kept the honest ledger. Al-Biruni, who travelled with the armies, set down Hindu doctrines exactly as Hindus held them — and, as the scholarship notes, he was frank about the destruction Mahmud’s raids caused and the hostility they bred. Both halves of that record belong to this story.',
            fa: 'دانشمند خود دربار دفتر راستین را نگاه داشت. بیرونی، که با سپاهیان سفر کرد، باورهای هندوان را دقیقاً چنان‌که خودشان داشتند نوشت — و، چنان‌که پژوهش یاد می‌کند، دربارهٔ ویرانی‌ای که یورش‌های محمود آورد و دشمنی‌ای که پروراند، بی‌پرده بود. هر دو نیمهٔ آن گزارش از این داستان است.',
            ps: 'د دربار خپل عالم رښتینی دفتر وساته. بیروني، چې له پوځونو سره یې سفر کاوه، د هندوانو باورونه دقیقاً لکه څنګه چې خپله یې درلودل ولیکل — او، لکه څنګه چې څېړنه یادوي، د هغه ویجاړۍ په اړه چې د محمود بریدونو راوړه او هغه دښمني چې یې وروزله، بې پردې و. د هغه راپور دواړه نیمې له دې کیسې دي.',
          },
        ],
        image: {
          src: worldMedia('mahmud-of-ghazni/s1.webp'),
          credit: P('Fars News Agency', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Mahmud_of_Ghazni_Tomb_in_Ghazni_province.jpg'),
          caption: {
            en: 'The entrance gate to Sultan Mahmud\'s tomb park at Rauza, near Ghazni — the conqueror who gathered poets and scholars is buried beyond it, outside the city he made an imperial capital.',
            fa: 'دروازهٔ ورودی پارک آرامگاه سلطان محمود در روضه، نزدیک غزنی — فاتحی که شاعران و دانشمندان را گرد آورد، آن سوی آن دفن است، بیرون شهری که پایتخت امپراتوری‌اش کرد.',
            ps: 'په روضه کې د سلطان محمود د مقبرې پارک ته د ننوتلو دروازه، غزني ته نږدې — هغه فاتح چې شاعران او پوهان یې راټول کړل، تر هغې هاخوا خښ دی، له هغه ښار بهر چې خپله امپراتوري پلازمېنه یې کړه.',
          },
        },
      },
      {
        heading: { en: 'A state of two halves', fa: 'دولتی از دو نیمه', ps: 'له دوو نیمو جوړ دولت' },
        body: [
          {
            en: 'The Ghaznavid machine ran on two peoples at once: a Turkic military elite above, and below it a Persian civil administration of secretaries and viziers inherited from the Samanids. Armies took the land; Persian clerks made it a state.',
            fa: 'ماشین غزنوی با دو مردم هم‌زمان می‌گشت: اشراف سپاهی ترک در بالا، و در زیرشان دیوان‌سالاری پارسی از دبیران و وزیران که از سامانیان به ارث رسیده بود. سپاهیان زمین را گرفتند؛ دبیران پارسی آن را دولت کردند.',
            ps: 'غزنوي ماشین په دوو خلکو هم‌مهاله چلېده: ترک پوځي اشراف په سر، او تر لاندې یې فارسي ملکي اداره د منشیانو او وزیرانو چې له سامانیانو په میراث پاتې وه. پوځونو ځمکه ونیوله؛ فارسي منشیانو هغه دولت کړه.',
          },
          {
            en: 'Its finest clerk was Bayhaqi (995–1077), a chancery secretary who wrote the dynasty’s great history from inside the palace. Britannica calls his work the first major prose work in New Persian — the empire’s memory, written by its own pen.',
            fa: 'بهترین دبیرش بیهقی (۹۹۵–۱۰۷۷) بود، دبیر دیوانی که تاریخ بزرگ سلسله را از درون قصر نوشت. بریتانیکا کارش را نخستین اثر بزرگ نثر در فارسی نو می‌خواند — حافظهٔ امپراتوری، نوشتهٔ قلم خودش.',
            ps: 'تر ټولو ښه منشي یې بیهقي (۹۹۵–۱۰۷۷) و، یو دیواني منشي چې د لړۍ لوی تاریخ یې د ماڼۍ له دننه ولیکه. بریتانیکا د هغه کار په نوې فارسي کې لومړی لوی نثري اثر بولي — د امپراتورۍ حافظه، په خپل قلم لیکل شوې.',
          },
        ],
      },
      {
        heading: { en: 'The elegy, and the legend', fa: 'مرثیه، و افسانه', ps: 'مرثیه، او افسانه' },
        body: [
          {
            en: 'Mahmud died in 1030. Farrukhi, who had sung his victories, wrote his elegy — “one of the greatest poems of this kind ever written in Persian,” in Iranica’s judgement. The conqueror’s loudest monument turned out to be a poem.',
            fa: 'محمود در ۱۰۳۰ درگذشت. فرخی، که پیروزی‌هایش را سروده بود، مرثیه‌اش را نوشت — «یکی از بزرگ‌ترین شعرهای این گونه که هرگز به فارسی نوشته شده»، به داوری ایرانیکا. پرسروصداترین یادمان فاتح، شعری از کار درآمد.',
            ps: 'محمود په ۱۰۳۰ کې مړ شو. فرخي، چې د هغه بریاوې یې ویلي وو، د هغه مرثیه ولیکله — «په دې ډول کې له تر ټولو لویو شعرونو څخه چې په فارسي کې لیکل شوي»، د ایرانیکا په پرېکړه. د فاتح تر ټولو غږېدونکی یادګار یو شعر شو.',
          },
          {
            en: 'One famous tale does not belong to the record: that Mahmud cheated Ferdowsi, paying silver where gold was promised. It was written down by Nizami Aruzi around 1156 — over a century later — and scholars treat it as legend. What is truly Ferdowsi’s is smaller and harder: verses in the Shahnameh itself complaining he was poorly rewarded.',
            fa: 'یک حکایت نام‌آور از آنِ سند نیست: این‌که محمود فردوسی را فریفت و نقره داد جایی که زر وعده شده بود. نظامی عروضی آن را حدود ۱۱۵۶ نوشت — بیش از یک قرن پس از آن — و دانشمندان آن را افسانه می‌دانند. آنچه به‌راستی از فردوسی است خوردتر و سخت‌تر است: بیت‌هایی در خود شاهنامه که گله می‌کند پاداشش اندک بود.',
            ps: 'یوه مشهوره کیسه د سند نه ده: دا چې محمود فردوسي وغولاوه او سپین زر یې ورکړل چېرته چې سره زر وعده شوي وو. نظامي عروضي هغه شاوخوا ۱۱۵۶ ولیکله — تر یوه پېړۍ وروسته — او پوهان هغه افسانه بولي. هغه څه چې په رښتیا د فردوسي دي کوچني او سخت دي: پخپله په شاهنامه کې بیتونه چې ګیله کوي اجر یې لږ و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mahmud took the Ghaznavid throne in March 998 after defeating his brother Ismail outside Ghazna; he reigned until 1030.', fa: 'محمود در مارچ ۹۹۸ پس از شکست برادرش اسماعیل بیرون غزنه تخت غزنوی را گرفت؛ تا ۱۰۳۰ فرمان راند.', ps: 'محمود د ۹۹۸ په مارچ کې د غزني بهر خپل ورور اسماعیل ته له ماتې ورکولو وروسته غزنوي تخت ونیو؛ تر ۱۰۳۰ پورې یې واک چلاوه.' },
        source: 'Encyclopaedia Iranica — ESMĀʿĪL b. Seboktegīn',
      },
      {
        text: { en: 'He expanded into western Iran and the Punjab, received investiture from the Abbasid caliph, and was among the rulers who styled themselves sultan.', fa: 'به باختر ایران و پنجاب گسترش یافت، از خلیفهٔ عباسی خلعت گرفت، و در میان فرمانروایانی بود که خود را سلطان خواندند.', ps: 'لویدیځ ایران او پنجاب ته یې پراختیا وکړه، له عباسي خلیفه څخه یې خلعت ترلاسه کړ، او په هغو واکمنانو کې و چې ځان یې سلطان باله.' },
        source: 'Encyclopaedia Britannica — Islamic world: Iran, Afghanistan and India',
      },
      {
        text: { en: 'His secretary Bayhaqi wrote the dynasty’s great history, called by Britannica the first major prose work in New Persian.', fa: 'دبیرش بیهقی تاریخ بزرگ سلسله را نوشت، که بریتانیکا آن را نخستین اثر بزرگ نثر در فارسی نو می‌خواند.', ps: 'د هغه منشي بیهقي د لړۍ لوی تاریخ ولیکه، چې بریتانیکا هغه په نوې فارسي کې لومړی لوی نثري اثر بولي.' },
        source: 'Encyclopaedia Britannica — Islamic world: Iran, Afghanistan and India',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Islamic world: Iran, Afghanistan and India', url: 'https://www.britannica.com/topic/Islamic-world/Iran-Afghanistan-and-India' },
      { label: 'Encyclopaedia Iranica — ESMĀʿĪL b. Seboktegīn', url: 'https://www.iranicaonline.org/articles/esmail-b-seboktegin/' },
      { label: 'Encyclopaedia Iranica — FARROḴĪ SĪSTĀNĪ', url: 'https://www.iranicaonline.org/articles/farroki-sistani/' },
    ],
    credits: [
      'Hero photograph: Classical Numismatic Group — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph: Fars News Agency — CC BY 4.0 — via Wikimedia Commons.',
    ],
    related: ['al-biruni', 'farrukhi-sistani', 'ghazni-the-city'],
  },
  {
    slug: 'al-biruni',
    sections: [
      {
        heading: { en: 'The scholar of Khwarazm', fa: 'دانشمند خوارزم', ps: 'د خوارزم عالم' },
        body: [
          {
            en: 'Abu Rayhan al-Biruni was born in 973 in Khwarazm, on the lower Oxus — astronomer, mathematician, and a student of how peoples count time. Around 1000 he wrote The Chronology of Ancient Nations: how Persians, Sogdians, Khwarazmians, Greeks, Jews, Christians and Arabs each reckon their years, with the astronomy behind their calendars.',
            fa: 'ابو ریحان بیرونی در ۹۷۳ در خوارزم، بر کرانهٔ پایین آمو، زاده شد — اخترشناس، ریاضی‌دان، و پژوهندهٔ این‌که مردمان زمان را چگونه می‌شمارند. حدود ۱۰۰۰ «آثارالباقیه» را نوشت: این‌که پارسیان، سغدیان، خوارزمیان، یونانیان، یهودیان، مسیحیان و عربان هر یک سال‌هایشان را چگونه می‌شمارند، با اخترشناسی پشت گاه‌شمارهایشان.',
            ps: 'ابو ریحان بیروني په ۹۷۳ کې په خوارزم کې، د امو په ښکته غاړه، وزېږېد — ستورپوه، ریاضي پوه، او د دې څېړونکی چې خلک وخت څنګه شمېري. شاوخوا ۱۰۰۰ کې یې «آثار الباقیه» ولیکه: دا چې پارسیان، سغدیان، خوارزمیان، یونانیان، یهودیان، مسیحیان او عربان هر یو خپل کلونه څنګه شمېري، د هغوی د کلیزو تر شا په ستورپوهنه سره.',
          },
        ],
      },
      {
        heading: { en: 'Carried to Ghazni', fa: 'به غزنی آورده‌شده', ps: 'غزني ته راوړل شوی' },
        body: [
          {
            en: 'In 1017 Mahmud conquered Khwarazm and carried its scholars to Ghazni — al-Biruni among them. Britannica’s sentence is blunt: to Ghazna Mahmud brought, sometimes by force, writers and artisans who could adorn his court. Al-Biruni’s position was uneasy — a court astronomer who was, in the scholarship’s own framing, in a sense a captive. He worked at Ghazni for the rest of his life.',
            fa: 'در ۱۰۱۷ محمود خوارزم را گرفت و دانشمندانش را به غزنی آورد — بیرونی در میان‌شان. جملهٔ بریتانیکا بی‌پرده است: محمود به غزنی نویسندگان و هنرمندانی آورد، گاه به زور، که دربارش را بیارایند. جای بیرونی آسوده نبود — اخترشناس درباری که، در چارچوب خود پژوهش، به معنایی اسیر بود. باقی عمرش را در غزنی کار کرد.',
            ps: 'په ۱۰۱۷ کې محمود خوارزم ونیو او پوهان یې غزني ته راوړل — بیروني په منځ کې. د بریتانیکا جمله بې پردې ده: محمود غزني ته لیکوالان او هنرمندان راوړل، کله په زور، چې دربار یې ښکلی کړي. د بیروني ځای ارام نه و — یو درباري ستورپوه چې، د څېړنې په خپل چوکاټ کې، په یوه معنا بندي و. د ژوند پاتې برخه یې په غزني کې کار وکړ.',
          },
        ],
        image: {
          src: worldMedia('al-biruni/s1.webp'),
          credit: P('Al-Biruni (manuscript tradition)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Al-%C4%80%E1%B9%AF%C4%81r_al-b%C4%81qiya_%CA%BFan_al-qur%C5%ABn_al-%E1%B8%96%C4%81liya_Folio_230.jpg'),
          caption: {
            en: 'A folio of al-Biruni’s Chronology of Ancient Nations in a later manuscript copy — the captive scholar’s book on how the world counts time, copied for centuries.',
            fa: 'برگی از آثارالباقیهٔ بیرونی در نسخه‌ای پسین — کتاب دانشمند اسیر دربارهٔ این‌که جهان زمان را چگونه می‌شمارد، قرن‌ها نسخه‌برداری‌شده.',
            ps: 'د بیروني د آثار الباقیه یوه پاڼه په یوه وروستي نسخې کې — د بندي عالم کتاب چې نړۍ وخت څنګه شمېري، پېړۍ نقل شوی.',
          },
        },
      },
      {
        heading: { en: 'India, learned from inside', fa: 'هند، از درون آموخته‌شده', ps: 'هند، له دننه زده شوی' },
        body: [
          {
            en: 'The campaigns became a classroom. Travelling with or following the armies into the Punjab, he learned Sanskrit and read Indian texts in the original, with Brahmin teachers. Around 1030 came the India — Tahqiq ma li’l-Hind — in 80 chapters: religion, philosophy, caste, law, festivals, weights and measures, astronomy, calendars.',
            fa: 'لشکرکشی‌ها برایش صنف درس شدند. با سپاهیان یا از پی‌شان به پنجاب سفر کرد، سانسکریت آموخت و متن‌های هندی را به اصل، با آموزگاران برهمن، خواند. حدود ۱۰۳۰ «هند» آمد — تحقیق ما للهند — در ۸۰ باب: دین، فلسفه، کاست، قانون، جشن‌ها، وزن‌ها و پیمانه‌ها، اخترشناسی، گاه‌شمارها.',
            ps: 'لښکرکښۍ د درس ټولګي شول. له پوځونو سره یا ورپسې پنجاب ته سفر وکړ، سنسکرېټ یې زده کړ او هندي متنونه یې په اصل کې، له برهمن ښوونکو سره، ولوستل. شاوخوا ۱۰۳۰ «هند» راغی — تحقیق ما للهند — په ۸۰ بابونو کې: دین، فلسفه، کاست، قانون، جشنونه، وزنونه او پیمانه، ستورپوهنه، کلیزې.',
          },
          {
            en: 'His method was his own stated aim: to set down Hindu doctrines exactly as Hindus themselves hold them. And he did not flatter his captor — the book is frank about the destruction Mahmud’s raids caused and the hostility they bred. He also translated both ways, carrying Sanskrit works into Arabic, among them Patanjali’s Yoga Sutras.',
            fa: 'روشش هدف اعلام‌شدهٔ خودش بود: باورهای هندوان را دقیقاً چنان‌که خودشان دارند بنویسد. و اسیرکننده‌اش را چاپلوسی نکرد — کتاب دربارهٔ ویرانی‌ای که یورش‌های محمود آورد و دشمنی‌ای که پروراند، بی‌پرده است. هر دو سو هم ترجمه کرد و کارهای سانسکریت را به عربی برد، در میان‌شان یوگا سوتراهای پاتانجلی.',
            ps: 'د هغه تګلاره خپل اعلان شوی هدف و: د هندوانو باورونه دقیقاً لکه څنګه چې خپله یې لري ولیکي. او خپل نیونکي ته یې چاپلوسي ونه کړه — کتاب د هغه ویجاړۍ په اړه چې د محمود بریدونو راوړه او هغه دښمني چې یې وروزله، بې پردې دی. دواړو خواوو ته یې ژباړه وکړه او سنسکرېټ اثار یې عربي ته یوړل، په منځ کې یې د پاتانجلي یوګا سوترې.',
          },
        ],
      },
      {
        heading: { en: 'The measurer', fa: 'اندازه‌گیر', ps: 'اندازه کوونکی' },
        body: [
          {
            en: 'From a mountain near Nandana, in today’s Pakistan, he measured the Earth itself — sighting the horizon’s dip and working the geometry of the planet’s curve. The method is the verified marvel; this library prints the method, not the percentage of accuracy that popular retellings attach to it.',
            fa: 'از کوهی نزدیک نندنه، در پاکستان امروز، خود زمین را اندازه گرفت — فرونشست افق را دید و هندسهٔ خم سیاره را به کار بست. روش، شگفتی سنجیده‌شده است؛ این کتابخانه روش را چاپ می‌کند، نه درصد درستی‌ای را که بازگوهای مردمی به آن می‌بندند.',
            ps: 'د نندنې نږدې له یوه غر څخه، په ننني پاکستان کې، هغه پخپله ځمکه اندازه کړه — د افق ښکته کېدل یې ولیدل او د سیارې د کوږوالي هندسه یې وکاروله. تګلاره تایید شوې حیرانتیا ده؛ دا کتابتون تګلاره چاپوي، نه د سموالي هغه سلنه چې ولسي بیا ویل یې ورسره تړي.',
          },
        ],
      },
      {
        heading: { en: 'Under Mas’ud, and the end', fa: 'زیر مسعود، و پایان', ps: 'د مسعود لاندې، او پای' },
        body: [
          {
            en: 'Under Mahmud’s son Mas’ud his standing improved; he dedicated his great astronomical encyclopaedia, al-Qanun al-Mas’udi, to the new sultan. Britannica counts 146 titles attributed to him, about half on astronomy and mathematics. He died at Ghazni sometime after 1050 — Britannica gives c. 1052, other references c. 1048–1050; unlike his birth year, his death year is not firm, and this page prints it that way.',
            fa: 'زیر مسعود پسر محمود جایش بهتر شد؛ دانشنامهٔ بزرگ اخترشناسی‌اش، قانون مسعودی، را به سلطان تازه پیشکش کرد. بریتانیکا ۱۴۶ عنوان به او نسبت می‌دهد، نزدیک نیمی بر اخترشناسی و ریاضیات. در غزنی پس از ۱۰۵۰ درگذشت — بریتانیکا حدود ۱۰۵۲ می‌دهد، منابع دیگر حدود ۱۰۴۸–۱۰۵۰؛ برخلاف سال زادنش، سال مرگش استوار نیست، و این صفحه همان‌گونه چاپش می‌کند.',
            ps: 'د محمود د زوی مسعود لاندې یې ځای ښه شو؛ خپل لوی ستورپوهنیز پوهنغونډ، قانون مسعودي، یې نوي سلطان ته ډالۍ کړ. بریتانیکا ۱۴۶ عنوانونه هغه ته منسوبوي، نږدې نیم یې په ستورپوهنه او ریاضیاتو. په غزني کې له ۱۰۵۰ وروسته مړ شو — بریتانیکا شاوخوا ۱۰۵۲ ورکوي، نورې سرچینې شاوخوا ۱۰۴۸–۱۰۵۰؛ د هغه د زېږېدنې د کال برعکس، د مړینې کال یې کلک نه دی، او دا پاڼه هغه همداسې چاپوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Al-Biruni (973 – c. 1050) was brought to Ghazni after Mahmud’s conquest of Khwarazm in 1017 and worked there for the rest of his life.', fa: 'بیرونی (۹۷۳ – حدود ۱۰۵۰) پس از فتح خوارزم از سوی محمود در ۱۰۱۷ به غزنی آورده شد و باقی عمرش را آنجا کار کرد.', ps: 'بیروني (۹۷۳ – شاوخوا ۱۰۵۰) په ۱۰۱۷ کې د محمود له خوا د خوارزم له نیولو وروسته غزني ته راوړل شو او د ژوند پاتې برخه یې هلته کار وکړ.' },
        source: 'Encyclopaedia Britannica — al-Bīrūnī',
      },
      {
        text: { en: 'His India (c. 1030), in 80 chapters, describes Hindu religion, science and custom from the sources themselves, by his own stated method.', fa: 'کتاب هند او (حدود ۱۰۳۰)، در ۸۰ باب، دین، دانش و آیین هندو را از خود منابع وصف می‌کند، به روش اعلام‌شدهٔ خودش.', ps: 'د هغه د هند کتاب (شاوخوا ۱۰۳۰)، په ۸۰ بابونو کې، د هندو دین، علم او دود له خپلو سرچینو وصفوي، په خپله اعلان شوې تګلاره.' },
        source: 'Sachau, Alberuni’s India (1888), as surveyed in the al-Biruni literature',
      },
      {
        text: { en: 'Britannica counts 146 titles attributed to al-Biruni, about half of them on astronomy and mathematics.', fa: 'بریتانیکا ۱۴۶ عنوان به بیرونی نسبت می‌دهد، نزدیک نیمی از آن‌ها بر اخترشناسی و ریاضیات.', ps: 'بریتانیکا ۱۴۶ عنوانونه بیروني ته منسوبوي، نږدې نیم یې په ستورپوهنه او ریاضیاتو.' },
        source: 'Encyclopaedia Britannica — al-Bīrūnī',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — al-Bīrūnī', url: 'https://www.britannica.com/biography/al-Biruni' },
      { label: 'Encyclopaedia Britannica — Islamic world: Iran, Afghanistan and India', url: 'https://www.britannica.com/topic/Islamic-world/Iran-Afghanistan-and-India' },
    ],
    credits: [
      'Hero image: Al-Biruni’s lunar-phase diagram — public domain — via Wikimedia Commons.',
      'Section image: Folio of the Chronology of Ancient Nations (manuscript tradition) — public domain — via Wikimedia Commons.',
    ],
    related: ['mahmud-of-ghazni', 'the-shahnamehs-composition', 'nizami-aruzi'],
  },
  {
    slug: 'sanai-of-ghazni',
    sections: [
      {
        heading: { en: 'A court poet of Ghazna', fa: 'شاعر درباری غزنه', ps: 'د غزني درباري شاعر' },
        body: [
          {
            en: 'Hakim Sanai was born in Ghazna and died in Ghazna. Iranica’s argued dating — against the wider ranges popular books repeat — puts his birth about 1087 and his death most likely on 9 July 1131. His father was a teacher; the son became a minor professional poet at the edge of the Ghaznavid court, writing panegyrics — praise poems for pay.',
            fa: 'حکیم سنایی در غزنه زاده شد و در غزنه درگذشت. تاریخ‌گذاری استدلال‌شدهٔ ایرانیکا — در برابر بازه‌های پهن‌تری که کتاب‌های مردمی تکرار می‌کنند — زادنش را حدود ۱۰۸۷ و مرگش را به احتمال بیشتر ۹ جولای ۱۱۳۱ می‌گذارد. پدرش آموزگار بود؛ پسر شاعری حرفه‌ای و خرد در کنارهٔ دربار غزنوی شد و مدیحه می‌نوشت — شعر ستایش در برابر مزد.',
            ps: 'حکیم سنايي په غزنه کې وزېږېد او په غزنه کې مړ شو. د ایرانیکا استدلال شوې نېټه — د هغو پراخو لړیو په وړاندې چې ولسي کتابونه یې تکراروي — د هغه زېږېدنه شاوخوا ۱۰۸۷ او مړینه یې په ډېر ګومان د ۱۱۳۱ د جولای ۹مه ږدي. پلار یې ښوونکی و؛ زوی د غزنوي دربار په څنډه کې یو کوچنی مسلکي شاعر شو او مدحې یې لیکلې — په مزد د ستاینې شعرونه.',
          },
        ],
      },
      {
        heading: { en: 'The turn — told as a story', fa: 'چرخش — چون داستان گفته‌شده', ps: 'اړول — د کیسې په توګه ویل شوی' },
        body: [
          {
            en: 'The famous anecdote says an ascetic “drinker of dregs” mocked him on the road as he carried a poem to the palace, and the words turned his life in a night. It is told here as what it is — an anecdote. Modern scholars treat the one-night conversion as legend; Sanai’s own poems show a slower change of heart. After it came wandering years in Khorasan, and then the road home to Ghazna.',
            fa: 'حکایت نام‌آور می‌گوید زاهدی «دردنوش» بر راه، چون شعری به قصر می‌برد، ریشخندش کرد و سخن‌هایش زندگی‌اش را در یک شب گرداند. اینجا چنان‌که هست گفته می‌شود — حکایت. دانشمندان امروز دگرگونی یک‌شبه را افسانه می‌دانند؛ شعرهای خود سنایی دگرگونی آرام‌تری از دل را نشان می‌دهند. پس از آن سال‌های سرگردانی در خراسان آمد، و سپس راه بازگشت به غزنه.',
            ps: 'مشهور حکایت وايي چې یوه «درد څښونکي» زاهد په لار کې، کله چې هغه یوه شعر ماڼۍ ته وړه، په هغه ملنډې ووهلې او خبرو یې د هغه ژوند په یوه شپه کې واړاوه. دلته لکه څنګه چې ده ویل کېږي — حکایت. ننني پوهان د یوې شپې بدلون افسانه بولي؛ د سنايي خپل شعرونه د زړه ورو بدلون ښيي. له هغه وروسته په خراسان کې د سرګردانۍ کلونه راغلل، او بیا غزني ته د راستنېدو لار.',
          },
        ],
      },
      {
        heading: { en: 'The Garden of Truth', fa: 'حدیقةالحقیقه', ps: 'حدیقه الحقیقه' },
        body: [
          {
            en: 'His great work is the Hadiqat al-Haqiqa — The Garden of Truth — among the first great didactic mystical mathnawis in Persian, and, in Iranica’s words on the poem, one of the most popular works of its kind, copied and recopied for centuries. The folio at the head of this page shows him where he began: addressing the Sultan of Ghazna.',
            fa: 'کار بزرگش حدیقةالحقیقه است — باغ حقیقت — در میان نخستین مثنوی‌های بزرگ تعلیمی عرفانی به فارسی، و، به گفتهٔ ایرانیکا دربارهٔ منظومه، یکی از محبوب‌ترین کارهای گونه‌اش، قرن‌ها نسخه‌برداری و بازنسخه‌برداری‌شده. برگ بالای این صفحه او را آنجا نشان می‌دهد که آغاز کرد: در سخن با سلطان غزنه.',
            ps: 'د هغه لوی کار حدیقه الحقیقه دی — د حقیقت باغ — په فارسي کې له لومړیو لویو تعلیمي عرفاني مثنویو څخه، او، د منظومې په اړه د ایرانیکا په وینا، د خپل ډول له تر ټولو خوښو کارونو څخه، پېړۍ نقل او بیا نقل شوی. د دې پاڼې په سر کې پاڼه هغه هلته ښيي چې یې پیل کړ: د غزني له سلطان سره په خبرو کې.',
          },
        ],
      },
      {
        heading: { en: 'The first', fa: 'نخستین', ps: 'لومړی' },
        body: [
          {
            en: 'Britannica gives him two firsts: author of the first great mystical poem in the Persian language, and the first poet to use the qasidah, the ghazal and the mathnawi — the praise ode, the love lyric and the long rhyming narrative — to carry Sufi philosophy. Forms that had praised kings learned to speak of God.',
            fa: 'بریتانیکا دو نخستین به او می‌دهد: نویسندهٔ نخستین منظومهٔ بزرگ عرفانی در زبان فارسی، و نخستین شاعری که قصیده، غزل و مثنوی را — قصیدهٔ ستایش، غزل عاشقانه و روایت دراز قافیه‌دار را — برای حمل فلسفهٔ صوفیانه به کار گرفت. قالب‌هایی که شاهان را ستوده بودند، سخن از خدا آموختند.',
            ps: 'بریتانیکا هغه ته دوه لومړي ورکوي: په فارسي ژبه کې د لومړي لوی عرفاني شعر لیکوال، او لومړی شاعر چې قصیده، غزل او مثنوي یې — د ستاینې قصیده، مینه‌ییز غزل او اوږد قافیه لرونکی روایت — د صوفي فلسفې د وړلو لپاره وکارول. هغه بڼو چې پاچایان یې ستایلي وو، د خدای خبرې زده کړې.',
          },
        ],
      },
      {
        heading: { en: 'The road others walked', fa: 'راهی که دیگران رفتند', ps: 'هغه لار چې نور پرې لاړل' },
        body: [
          {
            en: 'Sanai’s verse shapes the two greater names who follow him: Attar, and after Attar, Rumi — the Balkh-born poet whose own story lives in this library. The court poet who walked away from the palace became the first milestone on Persian mysticism’s longest road.',
            fa: 'شعر سنایی دو نام بزرگ‌تری را که از پی‌اش می‌آیند شکل می‌دهد: عطار، و پس از عطار، رومی — شاعر زادهٔ بلخ که داستان خودش در این کتابخانه هست. شاعر درباری که از قصر روی گرداند، نخستین سنگ‌نشانهٔ درازترین راه عرفان فارسی شد.',
            ps: 'د سنايي شعر هغه دوه لوی نومونه جوړوي چې ورپسې راځي: عطار، او له عطار وروسته، رومي — د بلخ زېږېدلی شاعر چې خپله کیسه یې په دې کتابتون کې شته. هغه درباري شاعر چې له ماڼۍ څخه یې مخ واړاوه، د فارسي عرفان د تر ټولو اوږدې لارې لومړی نښان شو.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('sanai-of-ghazni/closer.webp'),
      caption: {
        en: 'Detail of the same folio: Sanai before the Sultan of Ghazna — the praiser at the court he would leave for the Garden of Truth.',
        fa: 'جزئی از همان برگ: سنایی پیش سلطان غزنه — مداح در درباری که برای حدیقةالحقیقه ترکش می‌کند.',
        ps: 'د هماغې پاڼې یوه برخه: سنايي د غزني د سلطان په وړاندې — مداح په هغه دربار کې چې د حدیقه الحقیقه لپاره یې پرېږدي.',
      },
      credit: P('British Library, MS Or. 1651', 'Public domain', 'https://commons.wikimedia.org/wiki/File:%22Hakim_Sanai_addressing_the_Sultan_of_Ghazna%22_Folio_from_Hadiqat_al_Haqiqa_(The_Garden_of_Truth_and_The_Path_to_Trek)_MS_OR._1651,_fol._1b.png'),
    },
    facts: [
      {
        text: { en: 'Sanai was born and died in Ghazna; Iranica argues dates of c. 1087–1131 against the wider ranges popular references print.', fa: 'سنایی در غزنه زاده شد و در غزنه درگذشت؛ ایرانیکا تاریخ‌های حدود ۱۰۸۷–۱۱۳۱ را استدلال می‌کند، در برابر بازه‌های پهن‌تری که منابع مردمی چاپ می‌کنند.', ps: 'سنايي په غزنه کې وزېږېد او په غزنه کې مړ شو؛ ایرانیکا د شاوخوا ۱۰۸۷–۱۱۳۱ نېټې استدلال کوي، د هغو پراخو لړیو په وړاندې چې ولسي سرچینې یې چاپوي.' },
        source: 'Encyclopaedia Iranica — SANĀʾI (J.T.P. de Bruijn)',
      },
      {
        text: { en: 'His Hadiqat al-Haqiqa is one of the first of the long line of Persian didactic mathnawis, and one of the most popular works of its kind.', fa: 'حدیقةالحقیقه‌اش یکی از نخستین‌های ردیف دراز مثنوی‌های تعلیمی فارسی است، و یکی از محبوب‌ترین کارهای گونه‌اش.', ps: 'د هغه حدیقه الحقیقه د فارسي تعلیمي مثنویو د اوږدې کرښې له لومړیو څخه ده، او د خپل ډول له تر ټولو خوښو کارونو څخه.' },
        source: 'Encyclopaedia Iranica — on the Ḥadīqa',
      },
      {
        text: { en: 'Britannica calls Sanai the author of the first great mystical poem in Persian, and the first to use the qasidah, ghazal and mathnawi forms for Sufi ideas.', fa: 'بریتانیکا سنایی را نویسندهٔ نخستین منظومهٔ بزرگ عرفانی به فارسی می‌خواند، و نخستینی که قالب‌های قصیده، غزل و مثنوی را برای اندیشه‌های صوفیانه به کار گرفت.', ps: 'بریتانیکا سنايي په فارسي کې د لومړي لوی عرفاني شعر لیکوال بولي، او لومړی چې د قصیدې، غزل او مثنوي بڼې یې د صوفي اندونو لپاره وکارولې.' },
        source: 'Encyclopaedia Britannica — Sanāʾī',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — SANĀʾI', url: 'https://www.iranicaonline.org/articles/sanai-poet/' },
      { label: 'Encyclopaedia Britannica — Sanāʾī', url: 'https://www.britannica.com/biography/Sanai' },
    ],
    credits: [
      'Hero and closer images: Folio from the Hadiqat al-Haqiqa, British Library MS Or. 1651 — public domain — via Wikimedia Commons.',
    ],
    related: ['mahmud-of-ghazni', 'ghazni-the-city', 'rumi-of-balkh'],
  },
  {
    slug: 'farrukhi-sistani',
    sections: [
      {
        heading: { en: 'A slave-soldier’s son in Sistan', fa: 'پسر سربازِ برده‌ای در سیستان', ps: 'په سیستان کې د یوه مریي سرتېري زوی' },
        body: [
          {
            en: 'Farrukhi was born in Sistan — the borderland region that straddles today’s Iran–Afghanistan line; his career and his death belong to Ghazni. His father Julugh had served the Saffarid ruler of Sistan; the young Farrukhi served a local landowner. Then came the refusal that made him: disappointed by the answer on his pay, he left home to find a patron worth his verse.',
            fa: 'فرخی در سیستان زاده شد — سرزمین مرزی که بر خط امروزین ایران–افغانستان نشسته است؛ کار و مرگش از آنِ غزنی است. پدرش جلوغ در خدمت فرمانروای صفاری سیستان بود؛ فرخی جوان در خدمت زمین‌داری محلی بود. سپس نپذیرفتنی آمد که او را ساخت: از پاسخ بر مزدش دل‌سرد شد و خانه را ترک کرد تا پشتیبانی بیابد که شعرش را بیارزد.',
            ps: 'فرخي په سیستان کې وزېږېد — هغه سرحدي سیمه چې د نن په ایران–افغانستان کرښه پروت دی؛ د هغه کار او مړینه د غزني دي. پلار یې جلوغ د سیستان د صفاري واکمن په چوپړ کې و؛ ځوان فرخي د یوه سیمه‌ییز ځمکوال په چوپړ کې و. بیا هغه انکار راغی چې هغه یې جوړ کړ: د خپل مزد په ځواب ناهیلی شو او کور یې پرېښود چې یو ملاتړی ومومي چې شعر یې وارزي.',
          },
        ],
      },
      {
        heading: { en: 'Two poems that changed his life', fa: 'دو شعری که زندگی‌اش را دگرگون کرد', ps: 'دوه شعرونه چې ژوند یې بدل کړ' },
        body: [
          {
            en: 'At Chaghaniyan, in the Oxus country, two qasidas won him his fame: the “caravan of striped cloth” poem, and the poem describing the branding of the amir’s colts on the branding ground. The scene survives because Nizami Aruzi told it in the Chahar Maqala — it is printed here as Aruzi’s account, the telling that Iranica itself dwells on, not as an independent record.',
            fa: 'در چغانیان، در سرزمین آمو، دو قصیده نامش را برایش برد: شعر «کاروان پارچهٔ راه‌راه»، و شعری که داغ‌کردن کره‌اسبان امیر را در داغ‌گاه وصف می‌کند. صحنه از آن رو مانده است که نظامی عروضی در چهار مقاله گفتش — اینجا چون گزارش عروضی چاپ می‌شود، گفتنی که خود ایرانیکا بر آن درنگ می‌کند، نه چون سندی جدا.',
            ps: 'په چغانیان کې، د امو په سیمه کې، دوو قصیدو هغه ته نوم وګاټه: د «پټو ټوټو کاروان» شعر، او هغه شعر چې د امیر د اسونو د زېږېدلو بڅیو داغول په داغ ځای کې وصفوي. صحنه ځکه پاتې ده چې نظامي عروضي په څلورو مقالو کې وویله — دلته د عروضي د راپور په توګه چاپېږي، هغه ویل چې پخپله ایرانیکا پرې درنګ کوي، نه د جلا سند په توګه.',
          },
        ],
      },
      {
        heading: { en: 'The road to Ghazna', fa: 'راه غزنه', ps: 'غزني ته لار' },
        body: [
          {
            en: 'Iranica’s arithmetic puts his arrival in Chaghaniyan in spring 1016; before 408/1017 he entered Sultan Mahmud’s service at Ghazna — and stayed in Ghazna until his death. The fortress at the head of this page is the city he sang his way into: the citadel of the Ghaznavid capital.',
            fa: 'حساب ایرانیکا رسیدنش به چغانیان را بهار ۱۰۱۶ می‌گذارد؛ پیش از ۴۰۸/۱۰۱۷ به خدمت سلطان محمود در غزنه درآمد — و تا مرگش در غزنه ماند. دژ بالای این صفحه شهری است که راهش را به آن با آواز گشود: ارگ پایتخت غزنوی.',
            ps: 'د ایرانیکا حساب د هغه چغانیان ته رسېدل د ۱۰۱۶ په پسرلي کې ږدي؛ له ۴۰۸/۱۰۱۷ څخه مخکې هغه په غزنه کې د سلطان محمود چوپړ ته ننوت — او تر مرګه په غزنه کې پاتې شو. د دې پاڼې په سر کې کلا هغه ښار دی چې هغه ورته په سندرو لاره وموندله: د غزنوي پلازمېنې ارګ.',
          },
        ],
        image: {
          src: worldMedia('farrukhi-sistani/s1.webp'),
          credit: P('Classical Numismatic Group', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mahmud_coin_minted_in_Ghazni.jpg'),
          caption: {
            en: 'Gold dinars of Sultan Mahmud minted at Ghazni — the court Farrukhi joined paid its poets in the sultan\'s own coin.',
            fa: 'دینارهای طلای سلطان محمود ضرب‌شده در غزنی — درباری که فرخی به آن پیوست، شاعرانش را با سکهٔ خود سلطان می‌پرداخت.',
            ps: 'په غزني کې ضرب شوي د سلطان محمود طلایي دینارونه — هغه دربار چې فرخي ورسره یوځای شو، خپل شاعران یې د سلطان په خپلو سکو ورکول.',
          },
        },
      },
      {
        heading: { en: 'The court at its height', fa: 'دربار در اوجش', ps: 'دربار په خپل اوج کې' },
        body: [
          {
            en: 'His Ghazni was the court at full blaze: the festivals of Nowruz, Mehragan and Sada, the hunts, the campaigns. His description of the Somnath raid of 417/1026 became his most celebrated war poem. He served Mahmud’s son Mas’ud I as well, and the viziers Meymandi and Hasanak — a professional’s whole life inside one palace.',
            fa: 'غزنی او دربار در تابش کامل بود: جشن‌های نوروز، مهرگان و سده، شکارها، لشکرکشی‌ها. وصفش از یورش سومنات در ۴۱۷/۱۰۲۶ نام‌آورترین شعر جنگی‌اش شد. مسعود یکم پسر محمود را نیز خدمت کرد، و وزیران میمندی و حسنک را — تمام زندگی یک حرفه‌ای در یک قصر.',
            ps: 'د هغه غزني په بشپړ ځلا کې دربار و: د نوروز، مهرګان او سده جشنونه، ښکارونه، لښکرکښۍ. د ۴۱۷/۱۰۲۶ د سومنات د برید وصف یې تر ټولو مشهور جنګي شعر شو. د محمود زوی مسعود لومړي ته یې هم چوپړ وکړ، او وزیرانو میمندي او حسنک ته — د یوه مسلکي ټول ژوند په یوه ماڼۍ کې.',
          },
        ],
      },
      {
        heading: { en: 'The elegy — and an honest death date', fa: 'مرثیه — و تاریخ مرگی راستین', ps: 'مرثیه — او د مړینې رښتینې نېټه' },
        body: [
          {
            en: 'In 1030 he wrote the elegy for Mahmud — “one of the greatest poems of this kind ever written in Persian,” Iranica judges. He was a minstrel as well as a poet, master of the harp and the lute, and a Divan of about 9,000 distichs survives him. His own death date is often printed as 429/1037–38 — but Iranica shows that date rests only on a 19th-century source. What is certain is narrower, and this page prints only that: he died during the reign of Mas’ud I, between 1030 and 1041.',
            fa: 'در ۱۰۳۰ مرثیهٔ محمود را نوشت — «یکی از بزرگ‌ترین شعرهای این گونه که هرگز به فارسی نوشته شده»، ایرانیکا داوری می‌کند. نوازنده هم بود، استاد چنگ و بربط، و دیوانی نزدیک ۹٬۰۰۰ بیت از او مانده است. تاریخ مرگ خودش اغلب ۴۲۹/۱۰۳۷–۳۸ چاپ می‌شود — اما ایرانیکا نشان می‌دهد آن تاریخ تنها بر منبعی از قرن نوزدهم تکیه دارد. آنچه استوار است باریک‌تر است، و این صفحه تنها همان را چاپ می‌کند: در فرمانروایی مسعود یکم، میان ۱۰۳۰ و ۱۰۴۱، درگذشت.',
            ps: 'په ۱۰۳۰ کې هغه د محمود مرثیه ولیکله — «په دې ډول کې له تر ټولو لویو شعرونو څخه چې په فارسي کې لیکل شوي»، ایرانیکا پرېکړه کوي. هغه سندرغاړی هم و، د چنګ او بربط استاد، او شاوخوا ۹٬۰۰۰ بیتونو دیوان ترې پاتې دی. د هغه د مړینې نېټه ډېر ځله ۴۲۹/۱۰۳۷–۳۸ چاپېږي — خو ایرانیکا ښيي چې هغه نېټه یوازې په یوې نولسمې پېړۍ سرچینې ولاړه ده. هغه څه چې کلک دي تنګ دي، او دا پاڼه یوازې هماغه چاپوي: د مسعود لومړي په واکمنۍ کې، د ۱۰۳۰ او ۱۰۴۱ ترمنځ، مړ شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Farrukhi entered Sultan Mahmud’s service at Ghazna before 1017 and stayed in Ghazna until his death.', fa: 'فرخی پیش از ۱۰۱۷ به خدمت سلطان محمود در غزنه درآمد و تا مرگش در غزنه ماند.', ps: 'فرخي له ۱۰۱۷ څخه مخکې په غزنه کې د سلطان محمود چوپړ ته ننوت او تر مرګه په غزنه کې پاتې شو.' },
        source: 'Encyclopaedia Iranica — FARROḴĪ SĪSTĀNĪ (J.T.P. de Bruijn)',
      },
      {
        text: { en: 'His description of the Somnath raid (1026) became his most celebrated war poem; his 1030 elegy for Mahmud is judged one of the greatest Persian elegies.', fa: 'وصفش از یورش سومنات (۱۰۲۶) نام‌آورترین شعر جنگی‌اش شد؛ مرثیه‌اش در ۱۰۳۰ برای محمود از بزرگ‌ترین مرثیه‌های فارسی دانسته می‌شود.', ps: 'د سومنات د برید (۱۰۲۶) وصف یې تر ټولو مشهور جنګي شعر شو؛ په ۱۰۳۰ کې د محمود لپاره مرثیه یې له لویو فارسي مرثیو څخه بلل کېږي.' },
        source: 'Encyclopaedia Iranica — FARROḴĪ SĪSTĀNĪ',
      },
      {
        text: { en: 'A Divan of about 9,000 distichs survives; Farrukhi was also a master of the harp (chang) and lute (barbat).', fa: 'دیوانی نزدیک ۹٬۰۰۰ بیت مانده است؛ فرخی استاد چنگ و بربط نیز بود.', ps: 'شاوخوا ۹٬۰۰۰ بیتونو دیوان پاتې دی؛ فرخي د چنګ او بربط استاد هم و.' },
        source: 'Encyclopaedia Iranica — FARROḴĪ SĪSTĀNĪ',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — FARROḴĪ SĪSTĀNĪ', url: 'https://www.iranicaonline.org/articles/farroki-sistani/' },
      { label: 'Encyclopaedia Iranica — ČAHĀR MAQĀLA (on Aruzi’s account of Farrukhi)', url: 'http://web.archive.org/web/20261126043242/https://www.iranicaonline.org/articles/cahar-maqala/' },
    ],
    credits: [
      'Hero photograph: U.S. Department of State — public domain — via Wikimedia Commons.',
      'Section photograph: Classical Numismatic Group — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['mahmud-of-ghazni', 'nizami-aruzi', 'al-biruni'],
  },
  {
    slug: 'nizami-aruzi',
    sections: [
      {
        heading: { en: 'The man of four trades', fa: 'مرد چهار پیشه', ps: 'د څلورو کسبونو سړی' },
        body: [
          {
            en: 'Ahmad b. Umar b. Ali — Nizami Aruzi of Samarkand. His birth and death dates are unknown; Iranica places his birth probably in the last quarter of the 11th century, and nearly everything known of his life comes from scattered passages in his own book. In his own telling he held four trades at once: secretary, poet, astrologer and physician.',
            fa: 'احمد بن عمر بن علی — نظامی عروضی سمرقندی. تاریخ‌های زادن و مرگش ناشناخته است؛ ایرانیکا زادنش را گماناً در ربع پایانی قرن یازدهم می‌گذارد، و تقریباً هرچه از زندگی‌اش می‌دانیم از پاره‌های پراکندهٔ کتاب خودش می‌آید. در گفتن خودش چهار پیشه را هم‌زمان داشت: دبیری، شاعری، اخترشناسی و پزشکی.',
            ps: 'احمد بن عمر بن علي — نظامي عروضي سمرقندي. د هغه د زېږېدنې او مړینې نېټې ناپېژندل شوې دي؛ ایرانیکا د هغه زېږېدنه ګومان د یوولسمې پېړۍ په وروستي ربع کې ږدي، او نږدې هر څه چې د هغه له ژوند څخه پېژنو د هغه په خپل کتاب کې له خپرو پاره‌ګانو راځي. په خپل ویلو کې هغه څلور کسبونه هم‌مهاله درلودل: منشي، شاعر، ستورپوه او ډاکټر.',
          },
        ],
      },
      {
        heading: { en: 'Forty-five years with the Ghurids', fa: 'چهل‌وپنج سال با غوریان', ps: 'له غوریانو سره پنځه څلوېښت کاله' },
        body: [
          {
            en: 'When he wrote his book, Aruzi had already spent forty-five years in the service of one dynasty: the Shansabani princes of Ghur, the mountain kings whose line held Bamiyan and Tokharistan. He dedicated the Chahar Maqala to their prince Abu’l-Hasan Husam al-Din Ali — a Samarkand courtier’s life’s work, offered to the kings of this land’s mountains.',
            fa: 'چون کتابش را نوشت، عروضی چهل‌وپنج سال را در خدمت یک سلسله گذرانده بود: شاهزادگان شنسبانی غور، شاهان کوهستان که دودمانشان بامیان و تخارستان را داشت. چهار مقاله را به شاهزاده‌شان ابوالحسن حسام‌الدین علی پیشکش کرد — کار عمر درباری‌ای سمرقندی، پیشکش‌شده به شاهان کوه‌های این سرزمین.',
            ps: 'کله چې هغه خپل کتاب ولیکه، عروضي پنځه څلوېښت کاله د یوې لړۍ په چوپړ کې تېر کړي وو: د غور شنسباني شاهزادګان، د غرونو پاچایان چې لړۍ یې بامیان او تخارستان نیولي وو. څلور مقالې یې د هغوی شاهزاده ابوالحسن حسام الدین علي ته ډالۍ کړې — د یوه سمرقندي درباري د ژوند کار، دې ځمکې د غرونو پاچایانو ته وړاندې شوی.',
          },
        ],
      },
      {
        heading: { en: 'Chasing dead poets', fa: 'از پی شاعران مرده', ps: 'د مړو شاعرانو پسې' },
        body: [
          {
            en: 'His book is also a pilgrim’s diary of literature. In 1110–11 he was in Samarkand collecting what men remembered of Rudaki. In 1112–13, at Balkh, he met Omar Khayyam, who predicted his own tomb would be covered with flower petals each spring. In 1116–17 he stood at Ferdowsi’s tomb at Tus. And in 1135–36 he came back to Nishapur and found Khayyam’s tomb hidden under petals at a garden wall’s foot — the prediction kept.',
            fa: 'کتابش روزانهٔ زائری از ادبیات هم هست. در ۱۱۱۰–۱۱ در سمرقند بود و آنچه مردمان از رودکی به یاد داشتند گرد می‌آورد. در ۱۱۱۲–۱۳، در بلخ، عمر خیام را دید، که پیش‌گویی کرد گورش هر بهار با گلبرگ پوشیده می‌شود. در ۱۱۱۶–۱۷ بر گور فردوسی در توس ایستاد. و در ۱۱۳۵–۳۶ به نیشابور بازگشت و گور خیام را زیر گلبرگ‌ها در پای دیوار باغی یافت — پیش‌گویی نگاه‌داشته‌شده.',
            ps: 'د هغه کتاب د ادبیاتو د یوه زیارت کوونکي ورځپاڼه هم ده. په ۱۱۱۰–۱۱ کې هغه په سمرقند کې و او هغه څه یې راټولول چې خلکو له رودکي څخه په یاد درلودل. په ۱۱۱۲–۱۳ کې، په بلخ کې، هغه له عمر خیام سره ولیدل، چې وړاندوینه یې وکړه چې قبر به یې هر پسرلی په ګلپاڼو پوښل کېږي. په ۱۱۱۶–۱۷ کې هغه په توس کې د فردوسي پر قبر ودرېد. او په ۱۱۳۵–۳۶ کې هغه نیشابور ته راستون شو او د خیام قبر یې د یوه باغ د دېوال په پښه کې تر ګلپاڼو لاندې پټ وموند — وړاندوینه ساتل شوې.',
          },
        ],
      },
      {
        heading: { en: 'Hiding in Herat', fa: 'پنهان در هرات', ps: 'په هرات کې پټېدل' },
        body: [
          {
            en: 'In 1152–53 he was with the Ghurid army when Sultan Sanjar defeated it in the Oba district near Herat — and for some time afterward the courtier lived in hiding in Herat. The man who wrote how kings should live had to disappear inside a conquered city.',
            fa: 'در ۱۱۵۲–۵۳ با سپاه غوری بود چون سلطان سنجر در ناحیهٔ اوبه نزدیک هرات شکستش داد — و مدتی پس از آن درباری در هرات پنهان زیست. مردی که نوشت شاهان چگونه باید بزیند، ناچار شد در شهری گرفته‌شده ناپدید شود.',
            ps: 'په ۱۱۵۲–۵۳ کې هغه له غوري پوځ سره و کله چې سلطان سنجر هرات ته نږدې د اوبه په سیمه کې هغه ته ماتې ورکړه — او څه موده وروسته درباري په هرات کې پټ ژوند کاوه. هغه سړی چې ولیکل پاچایان باید څنګه واوسي، اړ شو په یوه نیول شوي ښار کې ورک شي.',
          },
        ],
        image: {
          src: worldMedia('nizami-aruzi/s1.webp'),
          credit: P('Unknown artist (Baysunghur’s atelier)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Secretary_of_the_%E2%80%98Abbasid_Caliph_Disturbed_by_His_Maidservant._Baysunghur%E2%80%99s_Chahar_Maqala,_1431.jpg'),
          caption: {
            en: 'The secretary at work, from Baysunghur’s 1431 copy of the Chahar Maqala — the first of Aruzi’s four discourses is the secretary’s craft, painted here in Herat’s own Timurid atelier.',
            fa: 'دبیر در کار، از نسخهٔ ۱۴۳۱ بایسنغر از چهار مقاله — نخستین از چهار گفتار عروضی پیشهٔ دبیر است، اینجا در کارگاه تیموری خود هرات نقاشی‌شده.',
            ps: 'منشي په کار کې، د څلورو مقالو د بایسنغر له ۱۴۳۱ نسخې څخه — د عروضي له څلورو مقالو لومړۍ د منشي کسب دی، دلته د هرات په خپل تیموري کارځای کې رنګ شوی.',
          },
        },
      },
      {
        heading: { en: 'The book — and its warning label', fa: 'کتاب — و برچسب هشدارش', ps: 'کتاب — او د هغه د خبرتیا نښه' },
        body: [
          {
            en: 'The Chahar Maqala — Four Discourses — was composed in 1155–57, when its author was already old. Its argument is the title of this page: no ruler, Aruzi held, could do without four men — the secretary who keeps the realm’s order, the poet who keeps its good name, the astrologer who keeps its timing, and the physician who keeps its ruler’s health.',
            fa: 'چهار مقاله در ۱۱۵۵–۵۷ نوشته شد، چون نویسنده‌اش دیگر پیر بود. استدلالش عنوان این صفحه است: هیچ فرمانروایی، عروضی می‌گفت، بی چهار مرد نمی‌تواند — دبیری که نظم مملکت را نگاه می‌دارد، شاعری که نام نیکش را، اخترشناسی که وقت‌شناسی‌اش را، و پزشکی که تندرستی فرمانروایش را.',
            ps: 'څلور مقالې په ۱۱۵۵–۵۷ کې ولیکل شوې، کله چې لیکوال یې لا زوړ و. د هغه استدلال د دې پاڼې سرلیک دی: هېڅ واکمن، عروضي ویل، له څلورو سړیو پرته نه شي کولای — منشي چې د هېواد نظم ساتي، شاعر چې ښه نوم یې ساتي، ستورپوه چې وخت پېژندنه یې ساتي، او ډاکټر چې د واکمن روغتیا ساتي.',
          },
          {
            en: 'And the warning, from Iranica itself: the book’s historical information is “seriously marred by repeated errors,” even about its author’s own lifetime. His most famous anecdote — how Mahmud cheated Ferdowsi of his payment, which Aruzi heard from the poet Mu’izzi in 1120–21, a century after the event — is treasured as literature and printed in this library only as legend. The charm is real; so is the caution.',
            fa: 'و هشدار، از خود ایرانیکا: اطلاعات تاریخی کتاب «به‌جد با خطاهای پیاپی آلوده است»، حتی دربارهٔ روزگار خود نویسنده. نام‌آورترین حکایتش — این‌که محمود فردوسی را از مزدش فریفت، که عروضی از شاعر معزی در ۱۱۲۰–۲۱ شنید، یک قرن پس از رویداد — چون ادبیات گرامی داشته می‌شود و در این کتابخانه تنها چون افسانه چاپ می‌شود. دل‌بردن راست است؛ پرهیز هم راست است.',
            ps: 'او خبرتیا، پخپله له ایرانیکا څخه: د کتاب تاریخي معلومات «په جدي توګه په تکراري تېروتنو ککړ دي»، حتی د لیکوال د خپل وخت په اړه. د هغه تر ټولو مشهور حکایت — دا چې محمود فردوسي له خپل مزد څخه وغولاوه، چې عروضي له شاعر معزي څخه په ۱۱۲۰–۲۱ کې واورېده، له پېښې یوه پېړۍ وروسته — د ادبیاتو په توګه درناوی کېږي او په دې کتابتون کې یوازې د افسانې په توګه چاپېږي. زړه وړل رښتیا دي؛ احتیاط هم رښتیا دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Nizami Aruzi spent forty-five years in the service of the Ghurid Shansabani dynasty and dedicated the Chahar Maqala to its prince Abu’l-Hasan Husam al-Din Ali.', fa: 'نظامی عروضی چهل‌وپنج سال در خدمت سلسلهٔ شنسبانی غوری بود و چهار مقاله را به شاهزاده‌اش ابوالحسن حسام‌الدین علی پیشکش کرد.', ps: 'نظامي عروضي پنځه څلوېښت کاله د غوري شنسباني لړۍ په چوپړ کې وو او څلور مقالې یې د هغې شاهزاده ابوالحسن حسام الدین علي ته ډالۍ کړې.' },
        source: 'Encyclopaedia Iranica — ČAHĀR MAQĀLA (re-opened at build, 2026-11-26)',
      },
      {
        text: { en: 'The Chahar Maqala was composed in 1155–57; its four discourses treat the secretary, the poet, the astrologer and the physician.', fa: 'چهار مقاله در ۱۱۵۵–۵۷ نوشته شد؛ چهار گفتارش دبیر، شاعر، اخترشناس و پزشک را برمی‌رسد.', ps: 'څلور مقالې په ۱۱۵۵–۵۷ کې ولیکل شوې؛ څلور مقالې یې منشي، شاعر، ستورپوه او ډاکټر څېړي.' },
        source: 'Encyclopaedia Iranica — ČAHĀR MAQĀLA',
      },
      {
        text: { en: 'In 1116–17 Aruzi visited Ferdowsi’s tomb at Tus; Iranica warns that his book’s historical details are repeatedly in error, even for his own lifetime.', fa: 'در ۱۱۱۶–۱۷ عروضی گور فردوسی در توس را دید؛ ایرانیکا هشدار می‌دهد جزئیات تاریخی کتابش پیاپی خطا دارد، حتی برای روزگار خودش.', ps: 'په ۱۱۱۶–۱۷ کې عروضي په توس کې د فردوسي قبر ولیده؛ ایرانیکا خبرداری ورکوي چې د هغه د کتاب تاریخي جزئیات په تکرار سره خطا دي، حتی د هغه د خپل وخت لپاره.' },
        source: 'Encyclopaedia Iranica — ČAHĀR MAQĀLA',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ČAHĀR MAQĀLA', url: 'http://web.archive.org/web/20261126043242/https://www.iranicaonline.org/articles/cahar-maqala/' },
      { label: 'Persian Literature in Translation (Packard Humanities Institute) — Nizami Aruzi', url: 'https://persian.packhum.org/author/0175' },
    ],
    credits: [
      'Hero image: Folio of a 1383 copy of the Chahar Maqala — public domain — via Wikimedia Commons.',
      'Section image: Miniature from Baysunghur’s Chahar Maqala, 1431 — public domain — via Wikimedia Commons.',
    ],
    related: ['farrukhi-sistani', 'the-shahnamehs-composition', 'the-samanid-renaissance'],
  },
  {
    slug: 'timurid-herat-gawhar-shad',
    sections: [
      {
        heading: { en: 'A youngest son makes a capital', fa: 'خوردترین پسر پایتختی می‌سازد', ps: 'تر ټولو کوچنی زوی پلازمېنه جوړوي' },
        body: [
          {
            en: 'In 1397 Timur’s youngest son Shah Rukh became governor of Herat; after Timur’s death in 1405 he made Herat the capital of the empire and ruled until 1447. He enlarged the bazaar, encouraged trade, and rebuilt the shrine of Abdullah Ansari at Gazargah about 1425 — a builder-king setting up a builder’s court.',
            fa: 'در ۱۳۹۷ خوردترین پسر تیمور، شاهرخ، والی هرات شد؛ پس از مرگ تیمور در ۱۴۰۵ هرات را پایتخت امپراتوری کرد و تا ۱۴۴۷ فرمان راند. بازار را گسترش داد، بازرگانی را تشویق کرد، و زیارت عبدالله انصاری در گازرگاه را حدود ۱۴۲۵ بازساخت — شاهِ سازنده‌ای که درباری سازنده برپا می‌کرد.',
            ps: 'په ۱۳۹۷ کې د تیمور تر ټولو کوچنی زوی شاهرخ د هرات والي شو؛ په ۱۴۰۵ کې د تیمور له مړینې وروسته هغه هرات د امپراتورۍ پلازمېنه کړه او تر ۱۴۴۷ پورې یې واک چلاوه. بازار یې پراخ کړ، سوداګري یې وهڅوله، او په ګازرګاه کې یې د عبدالله انصاري زیارت شاوخوا ۱۴۲۵ بیا جوړ کړ — یو جوړوونکی پاچا چې جوړوونکی دربار یې جوړاوه.',
          },
        ],
      },
      {
        heading: { en: 'The queen beside the throne', fa: 'ملکه در کنار تخت', ps: 'ملکه د تخت تر څنګ' },
        body: [
          {
            en: 'His wife Gawhar Shad was the daughter of the amir Ghiyath al-Din Tarkhan and the mother of Ulugh Beg, Baysunghor and Muhammad Juki. Iranica’s portrait is of a woman conspicuous at court and active in administration — close to the amirs, influential in her son Baysunghur’s government. Iranica gives no birth year for her, and this page prints none.',
            fa: 'همسرش گوهرشاد دختر امیر غیاث‌الدین ترخان بود و مادر الغ‌بیگ، بایسنغر و محمد جوکی. تصویر ایرانیکا از زنی است نمایان در دربار و کنشگر در اداره — نزدیک به امیران، بانفوذ در حکومت پسرش بایسنغر. ایرانیکا سال زادنی برای او نمی‌دهد، و این صفحه نیز نمی‌دهد.',
            ps: 'د هغه مېرمن ګوهرشاد د امیر غیاث الدین ترخان لور وه او د الغ بیګ، بایسنغر او محمد جوکي مور. د ایرانیکا انځور د یوې ښځې دی چې په دربار کې څرګنده او په اداره کې فعاله وه — امیرانو ته نږدې، د خپل زوی بایسنغر په حکومت کې اغېزمنه. ایرانیکا د هغې لپاره د زېږېدنې کال نه ورکوي، او دا پاڼه هم نه ورکوي.',
          },
        ],
      },
      {
        heading: { en: 'She builds', fa: 'او می‌سازد', ps: 'هغه جوړوي' },
        body: [
          {
            en: 'Her buildings still organise two cities. At Mashhad, her shrine mosque was completed in 821/1418, its endowment established in 829/1426. At Herat, the madrasa-and-mosque complex she built from 820/1417 to 841/1437–38 became the mausoleum of Shah Rukh’s line. Both rose to the designs of Qavam al-Din Shirazi, the most famous architect of the age; Britannica says she worked with him in planning “a series of magnificent public buildings.”',
            fa: 'ساختمان‌هایش هنوز دو شهر را سامان می‌دهند. در مشهد، مسجد زیارتش در ۸۲۱/۱۴۱۸ به پایان رسید و وقفش در ۸۲۹/۱۴۲۶ برقرار شد. در هرات، مجموعهٔ مدرسه و مسجدی که از ۸۲۰/۱۴۱۷ تا ۸۴۱/۱۴۳۷–۳۸ ساخت، آرامگاه دودمان شاهرخ شد. هر دو به طرح قوام‌الدین شیرازی برخاستند، نام‌آورترین معمار عصر؛ بریتانیکا می‌گوید او با وی در طرح‌ریزی «رشته‌ای از بناهای عمومی باشکوه» کار کرد.',
            ps: 'د هغې ودانۍ لا هم دوه ښارونه تنظیموي. په مشهد کې، د هغې زیارت جومات په ۸۲۱/۱۴۱۸ کې بشپړ شو، وقف یې په ۸۲۹/۱۴۲۶ کې ټینګ شو. په هرات کې، د مدرسې او جومات ټولګه چې هغې له ۸۲۰/۱۴۱۷ څخه تر ۸۴۱/۱۴۳۷–۳۸ پورې جوړه کړه، د شاهرخ د کرښې مقبره شوه. دواړه د قوام الدین شیرازي په نقشو پورته شول، د وخت تر ټولو مشهور معمار؛ بریتانیکا وايي هغې له هغه سره د «یو لړ شاندارو عامه ودانیو» په نقشه کولو کې کار وکړ.',
          },
        ],
      },
      {
        heading: { en: 'The court’s engine room', fa: 'موتورخانهٔ دربار', ps: 'د دربار انجن خونه' },
        body: [
          {
            en: 'Britannica’s judgement on the court she shared: Shah Rukh’s patronage of the arts was centred on Herat, and particularly important were the library and the school of miniature painting that developed and flourished there. The queen’s building programme and the king’s library were one project — a capital made of stone and of books.',
            fa: 'داوری بریتانیکا دربارهٔ درباری که او در آن شریک بود: پشتیبانی شاهرخ از هنرها بر هرات متمرکز بود، و به‌ویژه کتابخانه و مکتب نگارگری که آنجا پرورده شد و شکفت، مهم بودند. برنامهٔ ساختمان‌سازی ملکه و کتابخانهٔ شاه یک پروژه بودند — پایتختی ساخته از سنگ و از کتاب.',
            ps: 'د بریتانیکا پرېکړه د هغه دربار په اړه چې هغې پکې ونډه درلوده: د شاهرخ د هنرونو ملاتړ په هرات متمرکز و، او په ځانګړي ډول کتابتون او د کوچني رنګولو مکتب چې هلته وده وکړه او وغوړېد، مهم وو. د ملکې د جوړولو پروګرام او د پاچا کتابتون یو پروژه وو — یوه پلازمېنه له ډبرې او کتابونو جوړه.',
          },
        ],
      },
      {
        heading: { en: 'A decade of holding the empire', fa: 'یک دهه نگاه‌داشتن امپراتوری', ps: 'د امپراتورۍ د نیولو یوه لسیزه' },
        body: [
          {
            en: 'On Shah Rukh’s death in 1447, Gawhar Shad moved to hold the empire for her grandson Ala al-Dawla’s line. She was taken prisoner by Abd al-Latif, rescued on 30 April 1447, and remained a power in the succession struggle for ten years — a queen dowager whom armies had to reckon with.',
            fa: 'با مرگ شاهرخ در ۱۴۴۷، گوهرشاد به نگاه‌داشتن امپراتوری برای دودمان نوه‌اش علاءالدوله برخاست. عبداللطیف اسیرش کرد، در ۳۰ اپریل ۱۴۴۷ رهایی یافت، و ده سال در کشمکش جانشینی نیرویی ماند — ملکهٔ بیوه‌ای که سپاهیان ناچار بودند با او حساب کنند.',
            ps: 'په ۱۴۴۷ کې د شاهرخ په مړینه، ګوهرشاد د خپل لمسي علاء الدوله د کرښې لپاره د امپراتورۍ نیولو ته راووته. عبداللطیف هغه ونیوله، د ۱۴۴۷ د اپریل په ۳۰مه خلاصه شوه، او لس کاله د ځایناستۍ په کشمکش کې یو ځواک پاتې شوه — یوه کونډه ملکه چې پوځونه اړ وو له هغې سره حساب وکړي.',
          },
        ],
      },
      {
        heading: { en: 'July 1457', fa: 'جولای ۱۴۵۷', ps: 'جولای ۱۴۵۷' },
        body: [
          {
            en: 'In July 1457 Abu Sa’id took Herat. Told that the old queen was passing information to her great-grandson’s camp, he had her executed — Iranica dates the execution to 31 July 1457, days after the conquest. Popular retellings often print 19 July for her death; in Iranica’s sequence that is the date of the conquest, not the execution, and this page follows Iranica. Timurid historians, Dawlatshah excepted, condemned the act.',
            fa: 'در جولای ۱۴۵۷ ابوسعید هرات را گرفت. چون به او گفته شد ملکهٔ پیر به اردوی نتیجه‌اش خبر می‌رساند، فرمان اعدامش را داد — ایرانیکا اعدام را ۳۱ جولای ۱۴۵۷ تاریخ می‌گذارد، چند روز پس از فتح. بازگوهای مردمی اغلب ۱۹ جولای را برای مرگش چاپ می‌کنند؛ در رشتهٔ ایرانیکا آن تاریخ فتح است، نه اعدام، و این صفحه از ایرانیکا پیروی می‌کند. تاریخ‌نگاران تیموری، جز دولتشاه، آن کار را نکوهیدند.',
            ps: 'د ۱۴۵۷ په جولای کې ابو سعید هرات ونیو. کله چې ورته وویل شول چې زړې ملکې خپل کړوسي کمپ ته خبرونه لېږل، هغه د هغې د اعدام امر وکړ — ایرانیکا اعدام د ۱۴۵۷ د جولای ۳۱مه نېټه کوي، له فتحې څو ورځې وروسته. ولسي بیا ویل ډېر ځله د هغې د مړینې لپاره د جولای ۱۹مه چاپوي؛ د ایرانیکا په کرښه کې هغه د فتحې نېټه ده، نه د اعدام، او دا پاڼه له ایرانیکا څخه پیروي کوي. تیموري تاریخ لیکونکو، پرته له دولتشاه څخه، هغه کار وغنده.',
          },
        ],
      },
      {
        heading: { en: 'The second flowering she made possible', fa: 'شکوفایی دومی که او ممکن کرد', ps: 'دویم غوړېدل چې هغې شوني کړل' },
        body: [
          {
            en: 'The Herat she built became the stage of a second flowering: under Sultan Husayn Bayqara (r. 1469/70–1506) and his minister Ali-Shir Nava’i — poet in Persian and Turkish, lavish patron and builder — the court reached the summit later generations call the Timurid renaissance. Behzad’s brush and Jami’s pen belong to that court’s frame; their own stories live elsewhere in this library.',
            fa: 'هراتی که او ساخت صحنهٔ شکوفایی دومی شد: زیر سلطان حسین بایقرا (فرمانروایی ۱۴۶۹/۷۰–۱۵۰۶) و وزیرش علی‌شیر نوایی — شاعر به فارسی و ترکی، پشتیبان و سازندهٔ گشاده‌دست — دربار به اوجی رسید که نسل‌های پسین رستاخیز تیموری‌اش می‌خوانند. قلم‌موی بهزاد و قلم جامی از آنِ چارچوب آن دربارند؛ داستان‌های خودشان جای دیگری در این کتابخانه هست.',
            ps: 'هغه هرات چې هغې جوړ کړ د دویم غوړېدلو صحنه شو: د سلطان حسین بایقرا (واکمني ۱۴۶۹/۷۰–۱۵۰۶) او د هغه وزیر علي شیر نوایي لاندې — په فارسي او ترکي کې شاعر، لوی ملاتړی او جوړوونکی — دربار هغه اوج ته ورسېد چې وروستي نسلونه یې تیموري رنسانس بولي. د بهزاد برش او د جامي قلم د هغه دربار له چوکاټ څخه دي؛ خپلې کیسې یې په دې کتابتون کې بل ځای دي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('timurid-herat-gawhar-shad/closer.webp'),
      caption: {
        en: 'Her dome, closer: the ribbed dome of Gawhar Shad’s mausoleum in the Musalla complex — the queen is buried in the Herat she built.',
        fa: 'گنبدش، نزدیک‌تر: گنبد شیاردار آرامگاه گوهرشاد در مجموعهٔ مصلی — ملکه در هراتی خفته است که خودش ساخت.',
        ps: 'د هغې ګنبد، نږدې: په مصلی ټولګه کې د ګوهرشاد د مقبرې رېب لرونکی ګنبد — ملکه په هغه هرات کې خښه ده چې خپله یې جوړ کړ.',
      },
      credit: P('Sven Dirks', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Herat_Gawhar_Shad_mausoleum.jpg'),
    },
    facts: [
      {
        text: { en: 'Gawhar Shad commissioned Herat’s madrasa and mosque complex (1417–1437/38) and Mashhad’s shrine mosque (completed 1418), both by the architect Qavam al-Din Shirazi.', fa: 'گوهرشاد مجموعهٔ مدرسه و مسجد هرات (۱۴۱۷–۱۴۳۷/۳۸) و مسجد زیارت مشهد (به‌پایان‌رسیده در ۱۴۱۸) را سفارش داد، هر دو به دست معمار قوام‌الدین شیرازی.', ps: 'ګوهرشاد د هرات د مدرسې او جومات ټولګه (۱۴۱۷–۱۴۳۷/۳۸) او د مشهد زیارت جومات (په ۱۴۱۸ کې بشپړ شوی) امر کړل، دواړه د معمار قوام الدین شیرازي له خوا.' },
        source: 'Encyclopaedia Iranica — GOWHAR-ŠĀD ĀḠĀ (Beatrice Forbes Manz)',
      },
      {
        text: { en: 'Shah Rukh’s patronage centred on Herat, where a library and a school of miniature painting flourished.', fa: 'پشتیبانی شاهرخ بر هرات متمرکز بود، جایی که کتابخانه و مکتب نگارگری شکفت.', ps: 'د شاهرخ ملاتړ په هرات متمرکز و، چېرته چې یو کتابتون او د کوچني رنګولو مکتب وغوړېدل.' },
        source: 'Encyclopaedia Britannica — Shāh Rokh',
      },
      {
        text: { en: 'Abu Sa’id had Gawhar Shad executed in July 1457; Iranica dates the execution to 31 July, days after his conquest of Herat.', fa: 'ابوسعید گوهرشاد را در جولای ۱۴۵۷ اعدام کرد؛ ایرانیکا اعدام را ۳۱ جولای تاریخ می‌گذارد، چند روز پس از فتح هرات از سوی او.', ps: 'ابو سعید ګوهرشاد د ۱۴۵۷ په جولای کې اعدام کړه؛ ایرانیکا اعدام د جولای ۳۱مه نېټه کوي، د هغه له خوا د هرات له نیولو څو ورځې وروسته.' },
        source: 'Encyclopaedia Iranica — GOWHAR-ŠĀD ĀḠĀ',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — GOWHAR-ŠĀD ĀḠĀ', url: 'https://www.iranicaonline.org/articles/gowhar-sad-aga/' },
      { label: 'Encyclopaedia Britannica — Shāh Rokh', url: 'https://www.britannica.com/biography/Shah-Rokh-Timurid-ruler-of-Iran-and-Turkistan' },
      { label: 'Archnet — Masjid-i Jami’-i Gawhar Shad, Herat', url: 'https://www.archnet.org/sites/3935' },
    ],
    credits: [
      'Hero and closer photographs: František Řiháček, 1962 — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['musalla-minarets', 'behzad', 'jami-of-herat'],
  },
// Wave 3 — People bodies (appended to PEOPLE_STORIES by assemble_wave3.py).
  {
    slug: 'kanishka',
    sections: [
      {
        heading: { en: 'The Yuezhi become an empire', fa: 'یوئه‌ژی‌ها امپراتوری می‌شوند', ps: 'یوئه ژي سترواکي کېږي' },
        body: [
          {
            en: 'The Kushans began as one clan of the Yuezhi, a nomad people driven west across Central Asia. United under a single banner, they crossed into Bactria, absorbed the Greek cities’ inheritance, and built the state that would carry their name. Its greatest emperor was Kanishka — a king whose gold coins show him standing at a fire altar, bearded, booted, in the dress of the steppe and the court at once.',
            fa: 'کوشانیان چون یک تیره از یوئه‌ژی‌ها آغاز کردند، مردمی کوچ‌رو که به سوی غرب آسیای میانه رانده شده بودند. زیر پرچمی واحد گرد آمدند، به باختر درآمدند، میراث شهرهای یونانی را در خود گرفتند و دولتی ساختند که نامشان را برد. بزرگ‌ترین امپراتورش کانیشکا بود — شاهی که سکه‌های طلایش او را کنار آتشدانی ایستاده نشان می‌دهند، ریش‌دار و چکمه‌پوش، در جامهٔ استپ و دربار همزمان.',
            ps: 'کوشانیان د یوئه ژي یوې قبیلې په توګه پیل وکړ، هغه کوچي ولس چې د منځنۍ آسیا لوېدیځ ته شړل شوی و. تر یوه بیرغ لاندې سره یو شول، باختر ته ننوتل، د یوناني ښارونو میراث یې په ځان کې واخیست او هغه دولت یې جوړ کړ چې نوم یې وړه. تر ټولو لوی سترواک یې کانيشکا و — هغه پاچا چې د سرو زرو سکې یې د اورتون تر څنګ ولاړ ښيي، ږیره لرونکی او موزه په پښو، په یوه وخت د سټیپ او دربار په جامه کې.',
          },
        ],
      },
      {
        heading: { en: 'The empire at its zenith', fa: 'امپراتوری در اوج', ps: 'سترواکي په اوج کې' },
        body: [
          {
            en: 'At its height under Kanishka, says the Encyclopaedia Britannica, the Kushan empire “extended from Mathura in the Ganges valley to Bokhara in the Oxus valley and included areas of present-day Afghanistan, Pakistan, Tajikistan, Uzbekistan, and northwestern India”. No Afghan-centred state before or since held quite that shape: one realm from the Oxus to the Ganges.',
            fa: 'در اوجش زیر کانیشکا، دانشنامهٔ بریتانیکا می‌گوید، امپراتوری کوشانی «از ماتورا در درهٔ گنگ تا بخارا در درهٔ آمو گسترده بود و نواحی افغانستان، پاکستان، تاجیکستان، ازبکستان و شمال‌غرب هند امروزی را در بر می‌گرفت». هیچ دولت افغانستان‌محوری پیش یا پس از آن دقیقاً آن پیکر را نداشت: یک قلمرو از آمو تا گنگ.',
            ps: 'په خپل اوج کې د کانيشکا تر واک لاندې، د بریتانیکا پوهنغونډ وايي، کوشاني سترواکي «د ګنګا په دره کې له ماتورا څخه د آمو په دره کې تر بخارا پورې غځېدلې وه او د ننني افغانستان، پاکستان، تاجکستان، ازبکستان او شمال لوېدیځ هند سیمې یې رانغاړلې». هېڅ افغانستان محوره دولت تر هغه مخکې یا وروسته دقیقاً هغه بڼه نه درلوده: یو قلمرو له آمو تر ګنګا پورې.',
          },
        ],
      },
      {
        heading: { en: 'The date war', fa: 'جنگ تاریخ‌ها', ps: 'د نېټو جګړه' },
        body: [
          {
            en: 'So when did he reign? This page prints the fight, because the fight is the fact. Britannica gives Kanishka’s reign as about AD 78–144. The British Museum catalogues his coinage to about AD 127–150 — following the chronology, argued by Harry Falk, that sets his accession in AD 127 from the era named in the Rabatak inscription. Half a century separates the two datings, and specialists still argue it. His cards and coins in this library therefore carry “2nd century CE” — the century is certain; the years are contested.',
            fa: 'پس او کی فرمان راند؟ این صفحه دعوا را چاپ می‌کند، زیرا دعوا خود واقعیت است. بریتانیکا فرمانروایی کانیشکا را حدود ۷۸–۱۴۴ میلادی می‌دهد. موزیم بریتانیا سکه‌هایش را به حدود ۱۲۷–۱۵۰ میلادی تاریخ می‌دهد — پیرو گاه‌شماری‌ای، به استدلال هری فالک، که بر تخت نشستنش را از عصر نام‌برده در کتیبهٔ رباطک ۱۲۷ میلادی می‌نهد. نیم‌قرن این دو تاریخ‌گذاری را جدا می‌کند و متخصصان هنوز بر سرش بحث دارند. از این رو کارت و سکه‌هایش در این کتابخانه «سدهٔ دوم میلادی» را بر خود دارند — سده قطعی است؛ سال‌ها محل نزاع‌اند.',
            ps: 'نو هغه کله واکمني وکړه؟ دا پاڼه جګړه چاپوي، ځکه جګړه پخپله واقعیت دی. بریتانیکا د کانيشکا واکمني شاوخوا ۷۸–۱۴۴ میلادي ورکوي. بریتانیا موزیم یې سکې شاوخوا ۱۲۷–۱۵۰ میلادي ته نېټه ورکوي — د هغه ګاه شمېرنې په پیروۍ، د هري فالک په استدلال، چې تخت ته یې کېناستل د رباطک په کتیبه کې له نومول شوي دور څخه ۱۲۷ میلادي ښيي. نیم پېړۍ دا دوه نېټې سره جلا کوي او متخصصان لا هم پرې بحث کوي. له همدې امله په دې کتابتون کې یې کارت او سکې «دویمه میلادي پېړۍ» لري — پېړۍ ډاډمنه ده؛ کلونه جنجالي دي.',
          },
        ],
      },
      {
        heading: { en: 'A coin from Begram', fa: 'سکه‌ای از بگرام', ps: 'له بګرام څخه یوه سکه' },
        body: [
          {
            en: 'The British Museum holds a gold tetradrachm of Kanishka found at Begram, north of Kabul, and collected by Charles Masson, the deserter-turned-archaeologist who dug Afghanistan’s stupas in the 1830s. Its reverse carries Athsho, the fire god — one face of a coinage that put Greek, Iranian and Indian gods into circulation side by side, in Greek letters spelling the Bactrian tongue.',
            fa: 'موزیم بریتانیا سکهٔ طلای چهار‌درهمی‌ای از کانیشکا دارد که در بگرام، شمال کابل، یافته شد و چارلز ماسون آن را گرد آورد، سرباز فراری‌ای که باستان‌شناس شد و در دههٔ ۱۸۳۰ استوپه‌های افغانستان را کاوید. پشتش آتاشو، خدای آتش، را دارد — یک روی سکه‌ضربی‌ای که خدایان یونانی، ایرانی و هندی را کنار هم به گردش درآورد، با حروف یونانی‌ای که زبان باختری را می‌نوشتند.',
            ps: 'بریتانیا موزیم د کانيشکا د سرو زرو څلور درهمي سکه لري چې د کابل شمال په بګرام کې موندل شوې وه او چارلز ماسن راټوله کړې وه، هغه تښتېدلی سرتېری چې لرغونپوه شو او په ۱۸۳۰ کلونو کې یې د افغانستان ستوپې وکېندلې. شا یې اتشو، د اور خدای، لري — د هغې سکې وهلو یو مخ چې یوناني، ایراني او هندي خدایان یې څنګ په څنګ په ګرځښت کې واچول، په یوناني تورو چې باختري ژبه یې لیکله.',
          },
        ],
      },
      {
        heading: { en: 'A Silk Road state', fa: 'دولتی بر راه ابریشم', ps: 'د ورېښمو پر لاره دولت' },
        body: [
          {
            en: 'The Kushan realm sat on the Silk Road’s central crossing, and Balkh was one of its great transshipment points, where goods changed hands between the Iranian world, Central Asia, India and China. Kanishka’s gold — struck to a standard merchants trusted — was the empire’s passport: the same king at the altar, from the Oxus to the Ganges.',
            fa: 'قلمرو کوشانی بر گذرگاه مرکزی راه ابریشم نشسته بود و بلخ از نقطه‌های بزرگ باراندازش بود، جایی که کالاها میان جهان ایرانی، آسیای میانه، هند و چین دست‌به‌دست می‌شدند. طلای کانیشکا — ضرب‌شده به معیاری که بازرگانان باورش داشتند — گذرنامهٔ امپراتوری بود: همان شاه کنار آتشدان، از آمو تا گنگ.',
            ps: 'کوشاني قلمرو د ورېښمو لارې پر مرکزي څلور لارې ناست و او بلخ یې له لویو بار ښکته کولو ځایونو څخه و، هلته چې توکي د ایراني نړۍ، منځنۍ آسیا، هند او چین ترمنځ لاس په لاس کېدل. د کانيشکا سره زر — په هغه معیار وهل شوي چې سوداګرو پرې باور درلود — د سترواکۍ پاسپورټ و: هماغه پاچا د اورتون تر څنګ، له آمو تر ګنګا پورې.',
          },
        ],
      },
      {
        heading: { en: 'Patronage without a single creed', fa: 'حمایت بی یک آیین واحد', ps: 'له یوه واحد دین پرته ملاتړ' },
        body: [
          {
            en: 'Kanishka is remembered above all as a patron of Buddhism, and under the Kushans the art of Gandhara flourished as never before. But his own coins honour a whole parliament of gods — fire, sun, moon, and the Buddha himself, spelled BODDO in Greek letters. The empire did not ask its peoples to agree about heaven; it asked them to use its roads and its money.',
            fa: 'کانیشکا بیش از هر چیز چون حامی بودیسم به یاد می‌آید و زیر کوشانیان هنر گندهارا چنان شکفت که هرگز پیش از آن نشکفته بود. اما سکه‌های خودش مجلسی کامل از خدایان را گرامی می‌دارند — آتش، خورشید، ماه و خود بودا، که با حروف یونانی «بودو» نوشته می‌شد. امپراتوری از مردمانش نمی‌خواست بر سر آسمان توافق کنند؛ می‌خواست از راه‌ها و پولش بهره برند.',
            ps: 'کانيشکا تر هر څه د بودیزم د ملاتړ په توګه یادېږي او تر کوشانیانو لاندې د ګندهارا هنر داسې وغوړېد چې تر هغه مخکې هېڅکله نه و غوړېدلی. خو خپلې سکې یې د خدایانو ټول مجلس ته درناوی کوي — اور، لمر، سپوږمۍ او پخپله بودا، چې په یوناني تورو «بودو» لیکل کېده. سترواکۍ له خپلو ولسونو نه غوښتل چې د اسمان په اړه سره جوړ شي؛ غوښتل یې چې لارې او پیسې یې وکاروي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'At its zenith the Kushan empire ran from Mathura in the Ganges valley to Bokhara in the Oxus valley, including much of today’s Afghanistan.',
          fa: 'امپراتوری کوشانی در اوجش از ماتورا در درهٔ گنگ تا بخارا در درهٔ آمو می‌رسید و بخش بزرگی از افغانستان امروز را در بر می‌گرفت.',
          ps: 'کوشاني سترواکي په خپل اوج کې د ګنګا په دره کې له ماتورا څخه د آمو په دره کې تر بخارا پورې رسېده او د ننني افغانستان لویه برخه یې رانغاړله.',
        },
        source: 'Encyclopaedia Britannica — Kanishka',
      },
      {
        text: {
          en: 'Kanishka’s dates are disputed: Britannica gives about AD 78–144; the British Museum dates his coinage to about AD 127–150.',
          fa: 'تاریخ‌های کانیشکا محل اختلاف است: بریتانیکا حدود ۷۸–۱۴۴ میلادی می‌دهد؛ موزیم بریتانیا سکه‌هایش را حدود ۱۲۷–۱۵۰ میلادی تاریخ می‌دهد.',
          ps: 'د کانيشکا نېټې جنجالي دي: بریتانیکا شاوخوا ۷۸–۱۴۴ میلادي ورکوي؛ بریتانیا موزیم یې سکې شاوخوا ۱۲۷–۱۵۰ میلادي ته نېټه ورکوي.',
        },
        source: 'Encyclopaedia Britannica; British Museum Collections Online',
      },
      {
        text: {
          en: 'A gold tetradrachm of Kanishka in the British Museum was found at Begram and collected by Charles Masson in 1833–1838.',
          fa: 'سکهٔ طلای چهار‌درهمی کانیشکا در موزیم بریتانیا در بگرام یافته شد و چارلز ماسون در ۱۸۳۳–۱۸۳۸ آن را گرد آورد.',
          ps: 'په بریتانیا موزیم کې د کانيشکا د سرو زرو څلور درهمي سکه په بګرام کې موندل شوې وه او چارلز ماسن په ۱۸۳۳–۱۸۳۸ کې راټوله کړې وه.',
        },
        source: 'British Museum Collections Online, object C IOLC.2629',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kanishka' },
      { label: 'British Museum Collections Online — Kanishka coinage (C IOLC.2629)' },
    ],
    credits: ['World Imaging, Public domain, via Wikimedia Commons'],
    related: ['begram', 'gandharan-art', 'bamiyan'],
  },
// Wave 4 — "People I: the Rank-1 Missing" bodies (appended to PEOPLE_STORIES by assemble_wave4.py).
  {
    slug: 'soraya-tarzi',
    sections: [
      {
        heading: { en: 'Born in exile', fa: 'زادهٔ تبعید', ps: 'په جلاوطنۍ کې زېږېدلې' },
        body: [
          {
            en: 'Soraya Tarzi was born in Damascus on 24 November 1899 — though some sources print 1897, and the honest record keeps both years side by side. She was the daughter of Mahmud Tarzi, the newspaper editor who taught a generation of Afghans to read the modern world, and she grew up in his exile household, among books, newspapers and reformers.',
            fa: 'ثریا طرزی در ۲۴ نومبر ۱۸۹۹ در دمشق زاده شد — هرچند برخی منابع ۱۸۹۷ می‌نویسند، و سابقهٔ صادق هر دو سال را کنار هم نگه می‌دارد. او دختر محمود طرزی بود، سردبیر روزنامه‌ای که نسلی از افغان‌ها را با جهان نو آشنا کرد، و در خانهٔ تبعیدی پدرش، میان کتاب‌ها، روزنامه‌ها و اصلاح‌طلبان بزرگ شد.',
            ps: 'ثریا طرزي د ۱۸۹۹ د نوامبر پر ۲۴مه په دمشق کې وزېږېده — که څه هم ځینې سرچینې ۱۸۹۷ لیکي، او رښتینی رېکارډ دواړه کلونه څنګ پر څنګ ساتي. هغه د محمود طرزي لور وه، د هغه ورځپاڼې چلوونکي چې د افغانانو یوه نسل ته یې د نوې نړۍ لوستل ورزده کړل، او د پلار په جلاوطنه کور کې، د کتابونو، ورځپاڼو او اصلاح غوښتونکو په منځ کې لویه شوه.',
          },
          {
            en: 'When the family returned to Kabul under Amir Habibullah, the girl from Damascus became the bride of the Amir’s third son, Amanullah. They married on 30 August 1913 — and in a court where kings had kept many wives, Amanullah kept one.',
            fa: 'وقتی خانواده در روزگار امیر حبیب‌الله به کابل بازگشت، دختر دمشقی عروس سومین پسر امیر، امان‌الله، شد. آنان در ۳۰ اگست ۱۹۱۳ ازدواج کردند — و در درباری که شاهان همسران بسیار نگه می‌داشتند، امان‌الله تنها یک همسر نگه داشت.',
            ps: 'کله چې کورنۍ د امیر حبیب الله په وخت کې کابل ته راستنه شوه، د دمشق نجلۍ د امیر د درېیم زوی، امان‌الله، ناوې شوه. دوی د ۱۹۱۳ د اګست پر ۳۰مه واده وکړ — او په هغه دربار کې چې پاچاهانو ډېرې مېرمنې ساتلې، امان‌الله یوازې یوه وساتله.',
          },
        ],
      },
      {
        heading: { en: 'A queen in public', fa: 'ملکه‌ای در انظار مردم', ps: 'په خلکو کې یوه ملکه' },
        body: [
          {
            en: 'When Amanullah took the throne in 1919, Soraya appeared in public at his side — at hunts, at cabinet meetings, unveiled before the court. No Afghan queen had been seen so openly before: she was not a figure behind the throne, but a partner in the reform project itself.',
            fa: 'وقتی امان‌الله در ۱۹۱۹ بر تخت نشست، ثریا در کنارش در انظار مردم ظاهر شد — در شکارها، در نشست‌های کابینه، بی‌حجاب در برابر دربار. هیچ ملکهٔ افغانی پیش از آن چنان آشکار دیده نشده بود: او پیکری پشت تخت نبود، بل شریکی در خودِ پروژهٔ اصلاحات بود.',
            ps: 'کله چې امان‌الله په ۱۹۱۹ کې پر تخت کېناست، ثریا د هغه تر څنګ په خلکو کې راڅرګنده شوه — په ښکارونو کې، د کابینې په غونډو کې، د دربار په وړاندې بې پړوني. هېڅ افغان ملکه تر هغه وړاندې دومره ښکاره نه وه لیدل شوې: هغه د تخت تر شا څېره نه وه، بلکې په خپله د اصلاحاتو په پروژه کې شریکه وه.',
          },
        ],
      },
      {
        heading: { en: 'Doors opened, 1921', fa: 'درهایی که در ۱۹۲۱ گشوده شد', ps: 'هغه دروازې چې په ۱۹۲۱ کې پرانستل شوې' },
        body: [
          {
            en: 'In 1921 she founded Irshad al-Naswan, a magazine for women, and helped open Kabul’s first school for girls, the Masturat school. A hospital for women followed in 1924 — among the first in the country.',
            fa: 'در ۱۹۲۱ او ارشاد النسوان را بنیاد نهاد، مجله‌ای برای زنان، و در گشودن نخستین مکتب دخترانهٔ کابل، مکتب مستورات، یاری رساند. شفاخانه‌ای برای زنان در ۱۹۲۴ پی آمد — از نخستین‌ها در کشور.',
            ps: 'په ۱۹۲۱ کې هغې ارشاد النسوان بنسټ کېښود، د ښځو لپاره یوه مجله، او د کابل د نجونو د لومړي ښوونځي، مستورات ښوونځي، په پرانستلو کې یې مرسته وکړه. په ۱۹۲۴ کې د ښځو روغتون پسې راغی — په هېواد کې له لومړیو څخه.',
          },
          {
            en: 'The reforms asked Afghan society to change faster than it would. But for the girls who walked into the Masturat school that year, the door, once opened, was never forgotten.',
            fa: 'اصلاحات از جامعهٔ افغان می‌خواست تندتر از آنچه می‌پذیرفت دگرگون شود. اما برای دخترانی که آن سال پای به مکتب مستورات گذاشتند، دری که یک‌بار گشوده شد، هرگز فراموش نشد.',
            ps: 'اصلاحاتو له افغان ټولنې غوښتل چې تر هغه چټک بدلون وکړي چې هغه یې منلی شي. خو هغو نجونو لپاره چې هغه کال مستورات ښوونځي ته ننوتلې، دروازه چې یو ځل پرانستل شوه، هېڅکله هېره نه شوه.',
          },
        ],
      },
      {
        heading: { en: 'Europe, and the fall', fa: 'اروپا، و سقوط', ps: 'اروپا، او سقوط' },
        body: [
          {
            en: 'In 1927–28 the royal couple toured Europe — the first such journey by an Afghan king and queen — photographed in Berlin, London and Rome. Oxford gave Soraya an honorary degree in 1928, honouring her work for women’s education.',
            fa: 'در ۱۹۲۷–۲۸ زوج سلطنتی به اروپا سفر کردند — نخستین سفر چنانِ یک شاه و ملکهٔ افغان — و در برلین، لندن و روم عکس‌برداری شدند. آکسفورد در ۱۹۲۸ به ثریا درجهٔ افتخاری داد، به پاس کارش برای آموزش زنان.',
            ps: 'په ۱۹۲۷–۲۸ کې شاهي جوړې اروپا ته سفر وکړ — د یوه افغان پاچا او ملکې لومړی داسې سفر — او په برلین، لندن او روم کې یې عکسونه واخیستل شول. اکسفورډ په ۱۹۲۸ کې ثریا ته افتخاري درجه ورکړه، د ښځو د زده کړې لپاره د هغې د کار په ویاړ.',
          },
          {
            en: 'Within months of the homecoming, rebellion forced Amanullah from the throne. In January 1929 the couple left Afghanistan for good, and Soraya spent the rest of her life in exile in Rome.',
            fa: 'چند ماه پس از بازگشت، شورش امان‌الله را از تخت برانداخت. در جنوری ۱۹۲۹ این زوج افغانستان را برای همیشه ترک کردند و ثریا باقی عمرش را در تبعید در روم گذراند.',
            ps: 'کور ته له راستنېدو څو میاشتې وروسته، بغاوت امان‌الله له تخته وغورځاوه. د ۱۹۲۹ په جنورۍ کې جوړې افغانستان د تل لپاره پرېښود او ثریا خپل پاتې ژوند په روم کې په جلاوطنۍ تېر کړ.',
          },
        ],
        image: {
          src: worldMedia('soraya-tarzi/s1.webp'),
          credit: P('Bundesarchiv, Bild 102-05494', 'CC BY-SA 3.0 de', 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-05494,_Berlin,_Besuch_K%C3%B6nig_von_Afghanistan.jpg'),
          caption: {
            en: 'King Amanullah and Queen Soraya in Berlin, 1928 — the tour that made her famous across Europe.',
            fa: 'شاه امان‌الله و ملکه ثریا در برلین، ۱۹۲۸ — سفری که او را در سراسر اروپا نام‌آور کرد.',
            ps: 'پاچا امان‌الله او ملکه ثریا په برلین کې، ۱۹۲۸ — هغه سفر چې هغه یې په ټوله اروپا کې مشهوره کړه.',
          },
        },
      },
      {
        heading: { en: 'Buried at home', fa: 'دفن در وطن', ps: 'په وطن کې خښه شوې' },
        body: [
          {
            en: 'Soraya died in Rome on 20 April 1968. Her body was carried home and buried in the family mausoleum at Jalalabad, beside Amanullah — the queen of the reform years resting in Afghan soil after all.',
            fa: 'ثریا در ۲۰ اپریل ۱۹۶۸ در روم درگذشت. پیکرش به وطن آورده شد و در آرامگاه خانوادگی در جلال‌آباد، در کنار امان‌الله، به خاک سپرده شد — ملکهٔ سال‌های اصلاحات سرانجام در خاک افغانستان آرام گرفت.',
            ps: 'ثریا د ۱۹۶۸ د اپریل پر ۲۰مه په روم کې مړه شوه. جسد یې وطن ته راوړل شو او په جلال اباد کې په کورني مقبره کې، د امان‌الله تر څنګ، خاورو ته وسپارل شو — د اصلاحاتو د کلونو ملکه په پای کې د افغانستان په خاوره کې آرامه شوه.',
          },
          {
            en: 'In 2020, TIME magazine’s “100 Women of the Year” project looked back a century and named Soraya Tarzi its woman of the year for 1927 — the year of the European tour.',
            fa: 'در ۲۰۲۰، پروژهٔ «۱۰۰ زن سال» مجلهٔ تایم یک قرن به عقب نگریست و ثریا طرزی را زن سال خود برای ۱۹۲۷ نامید — سال سفر اروپایی.',
            ps: 'په ۲۰۲۰ کې، د ټایم مجلې «د کال ۱۰۰ ښځې» پروژې یوه پېړۍ شاته وکتل او ثریا طرزي یې د ۱۹۲۷ کال ښځه ونوموله — د اروپایي سفر کال.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Soraya (1899–1968; some sources print 1897) was Amanullah’s only wife, and queen from 1919 to 1929.', fa: 'ثریا (۱۸۹۹–۱۹۶۸؛ برخی منابع ۱۸۹۷ می‌نویسند) تنها همسر امان‌الله و از ۱۹۱۹ تا ۱۹۲۹ ملکه بود.', ps: 'ثریا (۱۸۹۹–۱۹۶۸؛ ځینې سرچینې ۱۸۹۷ لیکي) د امان‌الله یوازینۍ مېرمن وه او له ۱۹۱۹ تر ۱۹۲۹ پورې ملکه وه.' },
        source: 'Wikipedia — Soraya Tarzi; Islamic Arts Museum Malaysia biography',
      },
      {
        text: { en: 'In 1921 she founded the women’s magazine Irshad al-Naswan, and Kabul’s first girls’ school opened; a women’s hospital followed in 1924.', fa: 'در ۱۹۲۱ او مجلهٔ زنان ارشاد النسوان را بنیاد نهاد و نخستین مکتب دخترانهٔ کابل گشوده شد؛ شفاخانهٔ زنان در ۱۹۲۴ پی آمد.', ps: 'په ۱۹۲۱ کې هغې د ښځو مجله ارشاد النسوان بنسټ کېښود او د کابل د نجونو لومړی ښوونځی پرانستل شو؛ په ۱۹۲۴ کې د ښځو روغتون پسې راغی.' },
        source: 'Wikipedia — Soraya Tarzi',
      },
      {
        text: { en: 'TIME’s 100 Women of the Year project named Soraya its woman of the year for 1927.', fa: 'پروژهٔ «۱۰۰ زن سال» تایم ثریا را زن سال خود برای ۱۹۲۷ نامید.', ps: 'د ټایم «د کال ۱۰۰ ښځې» پروژې ثریا د ۱۹۲۷ کال ښځه ونوموله.' },
        source: 'TIME — 100 Women of the Year, as reported by Arab News (2020)',
      },
    ],
    sources: [
      { label: 'Wikipedia — Soraya Tarzi', url: 'https://en.wikipedia.org/wiki/Soraya_Tarzi' },
      { label: 'Soraya Tarzi — Islamic Arts Museum Malaysia, biography', url: 'https://islam.museum/en/person/soraya-tarzi/' },
      { label: 'Arab News — TIME names Afghan queen among women of the century', url: 'https://www.arabnews.com/node/1629896/lifestyle' },
    ],
    credits: [
      'Hero portrait: Queen Soraya Tarzi of Afghanistan — Public domain — via Wikimedia Commons.',
      'Section photograph (the royal couple in Berlin, 1928): Bundesarchiv, Bild 102-05494 — CC BY-SA 3.0 de — via Wikimedia Commons.',
    ],
    related: ['amanullah', 'mahmud-tarzi', 'zahir-shah'],
  },
  {
    slug: 'mahmud-tarzi',
    sections: [
      {
        heading: { en: 'Born in Ghazni, raised in exile', fa: 'زادهٔ غزنی، بزرگ‌شده در تبعید', ps: 'په غزني کې زېږېدلی، په جلاوطنۍ کې لوی شوی' },
        body: [
          {
            en: 'Mahmud Tarzi was born in Ghazni on 23 August 1865. When the Amir Abdur Rahman drove his family out, the boy grew up in exile — Baghdad, Damascus, Istanbul — in cities full of printing presses, reading the newspapers of the Ottoman world and watching empires argue in print.',
            fa: 'محمود طرزی در ۲۳ اگست ۱۸۶۵ در غزنی زاده شد. وقتی امیر عبدالرحمن خانواده‌اش را بیرون راند، آن پسر در تبعید بزرگ شد — بغداد، دمشق، استانبول — در شهرهایی پر از چاپخانه‌ها، روزنامه‌های جهان عثمانی را می‌خواند و می‌دید که امپراتوری‌ها در چاپ با هم بحث می‌کنند.',
            ps: 'محمود طرزي د ۱۸۶۵ د اګست پر ۲۳مه په غزني کې وزېږېد. کله چې امیر عبدالرحمن یې کورنۍ وشړله، هلک په جلاوطنۍ کې لوی شو — بغداد، دمشق، استانبول — په هغو ښارونو کې چې له چاپخانو ډک وو، د عثماني نړۍ ورځپاڼې یې لوستې او لیدل یې چې سترواک په چاپ کې سره بحث کوي.',
          },
        ],
      },
      {
        heading: { en: 'The newspaper that woke a country', fa: 'روزنامه‌ای که کشوری را بیدار کرد', ps: 'هغه ورځپاڼه چې یو هېواد یې راویښ کړ' },
        body: [
          {
            en: 'Home again under the new Amir, Tarzi launched Seraj al-Akhbar — “the Lamp of the News” — in 1911. Encyclopaedia Iranica calls it the first newspaper of modern Afghanistan, and Tarzi the father of Afghan journalism.',
            fa: 'طرزی که در روزگار امیر نو به وطن بازگشته بود، در ۱۹۱۱ سراج‌الاخبار — «چراغ خبرها» — را راه انداخت. دانشنامهٔ ایرانیکا آن را نخستین روزنامهٔ افغانستان نوین، و طرزی را پدر روزنامه‌نگاری افغان می‌خواند.',
            ps: 'طرزي چې د نوي امیر په وخت کې وطن ته راستون شوی و، په ۱۹۱۱ کې سراج الاخبار — «د خبرونو څراغ» — پیل کړ. د ایرانیکا پوهنغونډ هغه د نوي افغانستان لومړۍ ورځپاڼه، او طرزي د افغان ژورنالیزم پلار بولي.',
          },
          {
            en: 'For eight years the Lamp argued for schools, science, independence and the education of women — ideas that a young generation, including a crown prince named Amanullah, read and remembered.',
            fa: 'هشت سال، چراغ برای مکتب‌ها، علم، استقلال و آموزش زنان سخن گفت — اندیشه‌هایی که نسلی جوان، از جمله ولیعهدی به نام امان‌الله، خواند و به یاد سپرد.',
            ps: 'اته کاله، څراغ د ښوونځیو، علم، خپلواکۍ او د ښځو د زده کړې لپاره خبرې وکړې — هغه اندونه چې یوه ځوان نسل، د امان‌الله په نوم یوه ولیعهد په ګډون، ولوستل او په یاد یې وساتل.',
          },
        ],
      },
      {
        heading: { en: 'Firsts for young readers', fa: 'نخستین‌ها برای خوانندگان جوان', ps: 'د ځوانو لوستونکو لپاره لومړي' },
        body: [
          {
            en: 'Tarzi also gave Afghanistan its first children’s magazine, Seraj al-Atfal, and introduced the novel to Afghan readers through his translations — stories as another kind of lamp.',
            fa: 'طرزی همچنان نخستین مجلهٔ کودکان افغانستان، سراج‌الاطفال، را به کشور داد و رمان را از راه ترجمه‌هایش به خوانندگان افغان شناساند — داستان‌ها چون چراغی دیگر.',
            ps: 'طرزي افغانستان ته د ماشومانو لومړۍ مجله، سراج الاطفال، هم ورکړه او ناول یې د خپلو ژباړو له لارې افغان لوستونکو ته وروپېژانده — کیسې لکه بل ډول څراغ.',
          },
        ],
      },
      {
        heading: { en: 'The diplomat of independence', fa: 'دیپلمات استقلال', ps: 'د خپلواکۍ ډیپلومات' },
        body: [
          {
            en: 'When Amanullah won independence in 1919, it was Tarzi — by then foreign minister, and the king’s father-in-law — who led the diplomacy that had Britain confirm it in the treaty of 1921. The pen had become a state.',
            fa: 'وقتی امان‌الله در ۱۹۱۹ استقلال را برد، این طرزی بود — که آن زمان وزیر خارجه و پدرزن شاه بود — که دیپلماسی‌ای را رهبری کرد که بریتانیا را واداشت آن را در پیمان ۱۹۲۱ تأیید کند. قلم دولت شده بود.',
            ps: 'کله چې امان‌الله په ۱۹۱۹ کې خپلواکي وګټله، دا طرزي و — چې هغه وخت د بهرنیو چارو وزیر او د پاچا خسر و — چې هغه ډیپلوماسي یې رهبري کړه چې بریتانیا یې اړه کړه په ۱۹۲۱ تړون کې یې تایید کړي. قلم دولت شوی و.',
          },
          {
            en: 'He died in Istanbul on 22 November 1933, far from Ghazni — but the country his newspaper imagined had already been born.',
            fa: 'او در ۲۲ نومبر ۱۹۳۳ در استانبول، دور از غزنی، درگذشت — اما کشوری که روزنامه‌اش تصور کرده بود، پیشاپیش زاده شده بود.',
            ps: 'هغه د ۱۹۳۳ د نوامبر پر ۲۲مه په استانبول کې، له غزني لرې، مړ شو — خو هغه هېواد چې د هغه ورځپاڼې یې تصور کړی و، لا دمخه زېږېدلی و.',
          },
        ],
        image: {
          src: worldMedia('mahmud-tarzi/s1.webp'),
          credit: P('Auguste Léon', 'Public domain', 'https://commons.wikimedia.org/wiki/File:1922_Mahmud_Tarzi_and_Asma_Rasmya.jpg'),
          caption: {
            en: 'Mahmud Tarzi with Asma Rasmya Khanum, 1922 — a colour photograph from the Albert Kahn collection.',
            fa: 'محمود طرزی با اسما رسمیه خانم، ۱۹۲۲ — عکس رنگی از مجموعهٔ آلبر کان.',
            ps: 'محمود طرزي له اسما رسمیه خانم سره، ۱۹۲۲ — د آلبرټ کان له ټولګې یو رنګه عکس.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Mahmud Tarzi (1865–1933) founded Seraj al-Akhbar in 1911; Iranica calls it the first newspaper of modern Afghanistan.', fa: 'محمود طرزی (۱۸۶۵–۱۹۳۳) در ۱۹۱۱ سراج‌الاخبار را بنیاد نهاد؛ ایرانیکا آن را نخستین روزنامهٔ افغانستان نوین می‌خواند.', ps: 'محمود طرزي (۱۸۶۵–۱۹۳۳) په ۱۹۱۱ کې سراج الاخبار بنسټ کېښود؛ ایرانیکا هغه د نوي افغانستان لومړۍ ورځپاڼه بولي.' },
        source: 'Encyclopaedia Iranica — Maḥmud Ṭarzi',
      },
      {
        text: { en: 'He founded Seraj al-Atfal, Afghanistan’s first children’s publication, and introduced the novel through translation.', fa: 'او سراج‌الاطفال، نخستین نشریهٔ کودکان افغانستان، را بنیاد نهاد و رمان را از راه ترجمه شناساند.', ps: 'هغه سراج الاطفال، د افغانستان د ماشومانو لومړۍ خپرونه، بنسټ کېښوده او ناول یې د ژباړې له لارې وروپېژانده.' },
        source: 'Wikipedia — Mahmud Tarzi',
      },
      {
        text: { en: 'As foreign minister he led the diplomacy that confirmed Afghan independence in the 1921 treaty with Britain.', fa: 'چون وزیر خارجه، او دیپلماسی‌ای را رهبری کرد که استقلال افغانستان را در پیمان ۱۹۲۱ با بریتانیا تأیید کرد.', ps: 'د بهرنیو چارو وزیر په توګه، هغه هغه ډیپلوماسي رهبري کړه چې د افغانستان خپلواکي یې له بریتانیا سره په ۱۹۲۱ تړون کې تایید کړه.' },
        source: 'Encyclopaedia Iranica — Maḥmud Ṭarzi',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Maḥmud Ṭarzi', url: 'https://www.iranicaonline.org/articles/tarzi-mahmud/' },
      { label: 'Wikipedia — Mahmud Tarzi', url: 'https://en.wikipedia.org/wiki/Mahmud_Tarzi' },
    ],
    credits: [
      'Hero portrait: Mahmud Tarzi in 1920 — Public domain — via Wikimedia Commons.',
      'Section photograph (Tarzi with Asma Rasmya, 1922): Auguste Léon — Public domain — via Wikimedia Commons.',
    ],
    related: ['soraya-tarzi', 'amanullah', 'al-afghani'],
  },
  {
    slug: 'bacha-khan',
    sections: [
      {
        heading: { en: 'The Frontier Gandhi', fa: 'گاندیِ سرحد', ps: 'د سرحد ګاندي' },
        body: [
          {
            en: 'Khan Abdul Ghaffar Khan was born in 1890 at Utmanzai, in the Peshawar valley, and became — in Encyclopaedia Britannica’s words — the foremost twentieth-century leader of the Pashtuns. A devout Muslim who took his politics from nonviolence, the British world called him the Frontier Gandhi.',
            fa: 'خان عبدالغفار خان در ۱۸۹۰ در عثمان‌زی، در درهٔ پشاور، زاده شد و — به گفتهٔ دانشنامهٔ بریتانیکا — برجسته‌ترین رهبر پشتون‌ها در قرن بیستم شد. مسلمانی پرهیزگار که سیاستش را از عدم خشونت گرفت، و جهان بریتانیایی او را گاندیِ سرحد خواند.',
            ps: 'خان عبدالغفار خان په ۱۸۹۰ کې په عثمانزو کې، د پېښور په دره کې، وزېږېد او — د بریتانیکا پوهنغونډ په وینا — د شلمې پېړۍ د پښتنو تر ټولو مخکښ مشر شو. یو متدین مسلمان چې سیاست یې له عدم تشدد څخه واخیست، او بریتانوي نړۍ هغه د سرحد ګاندي باله.',
          },
          {
            en: 'He entered politics in 1919, in the agitation against the Rowlatt Acts, and met Gandhi. By the late 1930s he stood in Gandhi’s inner circle — two men in homespun, arguing that empire could be beaten without a rifle.',
            fa: 'او در ۱۹۱۹، در اعتراض‌ها علیه قوانین رولت، وارد سیاست شد و با گاندی دیدار کرد. تا اواخر دههٔ ۱۹۳۰ در حلقهٔ نزدیک گاندی ایستاده بود — دو مرد در جامهٔ خانگی، که استدلال می‌کردند امپراتوری را می‌توان بدون تفنگ شکست داد.',
            ps: 'هغه په ۱۹۱۹ کې، د رولټ قوانینو پر ضد په لاریونونو کې، سیاست ته ننوت او له ګاندي سره یې ولیدل. د ۱۹۳۰مو کلونو تر پایه د ګاندي په نږدې کړۍ کې ولاړ و — دوه سړي په کورنیو جامو کې، چې استدلال یې کاوه سترواک له ټوپک پرته ماتېدلی شي.',
          },
        ],
      },
      {
        heading: { en: 'An army that refused rifles', fa: 'ارتشی که تفنگ را رد کرد', ps: 'هغه پوځ چې ټوپک یې رد کړ' },
        body: [
          {
            en: 'In 1929, after a gathering of the Indian National Congress, he founded the Khudai Khidmatgar — the Servants of God — known everywhere as the Red Shirts: a disciplined Pashtun movement sworn to nonviolent resistance.',
            fa: 'در ۱۹۲۹، پس از گردهمایی کنگرهٔ ملی هند، او خدایی خدمتگار — خادمان خدا — را بنیاد نهاد، که همه‌جا به سرخ‌پوشان شناخته می‌شوند: جنبشی منظم پشتون که به مقاومت بدون خشونت سوگند خورده بود.',
            ps: 'په ۱۹۲۹ کې، د هند د ملي کانګرس له یوې غونډې وروسته، هغه خدایي خدمتګار — د خدای خادمان — بنسټ کېښود، چې هر چېرته په سره پوښانو پېژندل کېږي: یو منظم پښتون غورځنګ چې د عدم تشدد مقاومت ته یې سوګند کړی و.',
          },
          {
            en: 'It asked the hardest thing of a proud people: to absorb blows and not return them. Tens of thousands took the oath.',
            fa: 'آن سخت‌ترین چیز را از مردمی مغرور می‌خواست: ضربات را تحمل کنند و پاسخ ندهند. ده‌ها هزار تن سوگند خوردند.',
            ps: 'هغه له یوه مغرور ولس څخه تر ټولو سخت شی غوښته: ګوزارونه وزغمي او ځواب ور نه کړي. لسګونو زرو سوګند وکړ.',
          },
        ],
        image: {
          src: worldMedia('bacha-khan/s1.webp'),
          credit: P('Unidentified photographer', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Abdul_Ghaffar_Khan_and_Gandhi_in_1940.jpg'),
          caption: {
            en: 'Ghaffar Khan with Mahatma Gandhi, 1940 — the two leaders of nonviolence.',
            fa: 'غفار خان با مهاتما گاندی، ۱۹۴۰ — دو رهبر عدم خشونت.',
            ps: 'غفار خان له مهاتما ګاندي سره، ۱۹۴۰ — د عدم تشدد دوه مشران.',
          },
        },
      },
      {
        heading: { en: 'Prisons, and a homeland divided', fa: 'زندان‌ها، و وطنی تقسیم‌شده', ps: 'زندانونه، او یو وېشل شوی وطن' },
        body: [
          {
            en: 'When the subcontinent was partitioned in 1947, Ghaffar Khan opposed the division and then chose to live in the new Pakistan, fighting on for Pashtun rights and autonomy. The answer was prison: he spent many years in Pakistani jails, and other years in exile, residing in Afghanistan.',
            fa: 'وقتی شبه‌قاره در ۱۹۴۷ تقسیم شد، غفار خان با تقسیم مخالفت کرد و سپس زیستن در پاکستان نو را برگزید، و برای حقوق و خودمختاری پشتون‌ها به مبارزه ادامه داد. پاسخ زندان بود: سال‌های بسیار در زندان‌های پاکستان گذراند، و سال‌هایی دیگر در تبعید، مقیم افغانستان.',
            ps: 'کله چې براعظم په ۱۹۴۷ کې ووېشل شو، غفار خان له وېش سره مخالفت وکړ او بیا یې په نوي پاکستان کې اوسېدل غوره کړل، د پښتنو د حقونو او خودمختارۍ لپاره یې مبارزې ته دوام ورکړ. ځواب زندان و: ډېر کلونه یې د پاکستان په زندانونو کې تېر کړل، او نور کلونه په جلاوطنۍ کې، په افغانستان کې مېشت.',
          },
          {
            en: 'His memoir, My Life and Struggle, appeared in 1969. He returned to Pakistan in 1972, an old man still arguing with governments.',
            fa: 'خاطراتش، «زندگی و مبارزهٔ من»، در ۱۹۶۹ منتشر شد. در ۱۹۷۲ به پاکستان بازگشت، پیرمردی که هنوز با دولت‌ها بحث می‌کرد.',
            ps: 'د هغه خاطرې، «زما ژوند او مبارزه»، په ۱۹۶۹ کې خپرې شوې. په ۱۹۷۲ کې پاکستان ته راستون شو، یو بوډا سړی چې لا یې له حکومتونو سره بحث کاوه.',
          },
        ],
      },
      {
        heading: { en: 'The will', fa: 'وصیت', ps: 'وصیت' },
        body: [
          {
            en: 'Asked where he wished to rest, he refused both easy honours: not in Pakistan, and not beside Gandhi in India, where a place had been offered. His will named the garden of his own house in Jalalabad, across the border — Pashtun soil on the Afghan side.',
            fa: 'وقتی پرسیدند کجا می‌خواهد آرام گیرد، هر دو افتخار آسان را رد کرد: نه در پاکستان، و نه در کنار گاندی در هند، جایی که مکانی پیشنهاد شده بود. وصیتش باغ خانهٔ خودش در جلال‌آباد را نام برد، آن سوی مرز — خاک پشتون در سمت افغانستان.',
            ps: 'کله چې وپوښتل شو چېرته غواړي آرام شي، دواړه اسانه ویاړونه یې رد کړل: نه په پاکستان کې، او نه په هند کې د ګاندي تر څنګ، چېرته چې ځای ورته وړاندیز شوی و. د هغه وصیت په جلال اباد کې د خپل کور باغ ونوماوه، د پولې ها خوا — د افغانستان په لور پښتنه خاوره.',
          },
        ],
      },
      {
        heading: { en: 'The funeral that stopped a war', fa: 'جنازه‌ای که جنگی را ایستاد', ps: 'هغه جنازه چې جګړه یې ودروله' },
        body: [
          {
            en: 'He died in Peshawar on 20 January 1988, aged ninety-seven. Tens of thousands of mourners marched through the Khyber Pass to carry him to Jalalabad; visas were waived for the day. In the middle of the Soviet–Afghan war, both sides declared a one-day ceasefire so the funeral could pass.',
            fa: 'او در ۲۰ جنوری ۱۹۸۸ در پشاور، در نودوهفت سالگی، درگذشت. ده‌ها هزار سوگوار از گذرگاه خیبر گذشتند تا او را به جلال‌آباد برسانند؛ ویزاها برای آن روز لغو شد. در میانهٔ جنگ شوروی و افغانستان، هر دو طرف آتش‌بس یک‌روزه اعلام کردند تا جنازه بگذرد.',
            ps: 'هغه د ۱۹۸۸ د جنورۍ پر ۲۰مه په پېښور کې، په ۹۷ کلنۍ کې، مړ شو. لسګونو زرو سوګوارانو د خیبر له لارې مارش وکړ چې هغه جلال اباد ته یوسي؛ د هغه ورځې لپاره ویزې معاف شوې. د شوروي-افغان جګړې په منځ کې، دواړو لورو یو ورځنی اوربند اعلان کړ چې جنازه تېره شي.',
          },
          {
            en: 'President Najibullah attended; India declared five days of mourning. And the record keeps its shadow too: two bombs struck the mourners and killed fifteen — even peace, that day, was not left unbloodied.',
            fa: 'رئیس‌جمهور نجیب‌الله حاضر شد؛ هند پنج روز عزاداری اعلام کرد. و سابقه سایه‌اش را نیز نگه می‌دارد: دو بمب به سوگواران خورد و پانزده تن را کشت — حتی صلح، آن روز، بی‌خون نماند.',
            ps: 'ولسمشر نجیب‌الله ګډون وکړ؛ هند پنځه ورځې ماتم اعلان کړ. او رېکارډ خپل سیوری هم ساتي: دوو بمونو غمجن ووهل او پنځلس یې ووژل — حتی سوله، هغه ورځ، بې وینې پاتې نه شوه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Britannica calls Ghaffar Khan (1890–1988) the foremost 20th-century leader of the Pashtuns — the “Frontier Gandhi”.', fa: 'بریتانیکا غفار خان (۱۸۹۰–۱۹۸۸) را برجسته‌ترین رهبر پشتون‌ها در قرن بیستم می‌خواند — «گاندیِ سرحد».', ps: 'بریتانیکا غفار خان (۱۸۹۰–۱۹۸۸) د شلمې پېړۍ د پښتنو تر ټولو مخکښ مشر بولي — «د سرحد ګاندي».' },
        source: 'Encyclopaedia Britannica — Khan Abdul Ghaffar Khan',
      },
      {
        text: { en: 'He founded the Khudai Khidmatgar (Red Shirts) movement in 1929 and spent many years in Pakistani prisons.', fa: 'او در ۱۹۲۹ جنبش خدایی خدمتگار (سرخ‌پوشان) را بنیاد نهاد و سال‌های بسیار در زندان‌های پاکستان گذراند.', ps: 'هغه په ۱۹۲۹ کې خدایي خدمتګار (سره پوښان) غورځنګ بنسټ کېښود او ډېر کلونه یې د پاکستان په زندانونو کې تېر کړل.' },
        source: 'Encyclopaedia Britannica — Khan Abdul Ghaffar Khan',
      },
      {
        text: { en: 'At his funeral in January 1988, both sides in the Soviet–Afghan war declared a one-day ceasefire; two bombs killed 15 mourners.', fa: 'در جنازه‌اش در جنوری ۱۹۸۸، هر دو طرف جنگ شوروی و افغانستان آتش‌بس یک‌روزه اعلام کردند؛ دو بمب ۱۵ سوگوار را کشت.', ps: 'د هغه په جنازه کې د ۱۹۸۸ په جنورۍ کې، د شوروي-افغان جګړې دواړو لورو یو ورځنی اوربند اعلان کړ؛ دوو بمونو ۱۵ سوګواران ووژل.' },
        source: 'Mukul Kesavan, in Scroll (book extract); funeral accounts',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Khan Abdul Ghaffar Khan', url: 'https://www.britannica.com/biography/Khan-Abdul-Ghaffar-Khan' },
      { label: 'Scroll — “In 1988, this man stopped the war in Afghanistan with his funeral”', url: 'https://scroll.in/article/870930/in-1988-this-man-stopped-the-war-in-afghanistan-with-his-funeral' },
    ],
    credits: [
      'Hero portrait: Khan Abdul Ghaffar Khan in 1939, photographed by Nirmal Kumar Bose — Public domain — via Wikimedia Commons.',
      'Section photograph (with Gandhi, 1940): Public domain — via Wikimedia Commons.',
    ],
    related: ['khushal-khan', 'rahman-baba', 'amanullah'],
  },
  {
    slug: 'rahman-baba',
    sections: [
      {
        heading: { en: 'The quiet Sufi of the Mohmands', fa: 'صوفی آرام مهمندها', ps: 'د مهمندو ارام صوفي' },
        body: [
          {
            en: 'Abdur Rahman Mohmand — Rahman Baba, Father Rahman — was a Ghoryakhel Mohmand whose family had come to the Peshawar valley from the Ghazni country generations before. He lived at Bahadur Kelay, by Hazarkhwani near Peshawar, and wanted nothing from kings.',
            fa: 'عبدالرحمن مهمند — رحمان بابا — مهمند غوریاخیل بود که خانواده‌اش نسل‌ها پیش از سرزمین غزنی به درهٔ پشاور آمده بود. او در بهادر کلی، نزدیک هزارخوانی در کنار پشاور، می‌زیست و از شاهان هیچ نمی‌خواست.',
            ps: 'عبدالرحمن مهمند — رحمان بابا — یو غوریاخېل مهمند و چې کورنۍ یې نسلونه وړاندې د غزني له خاورې د پېښور درې ته راغلې وه. هغه په بهادر کلي کې، پېښور ته نږدې د هزارخوانۍ تر څنګ، اوسېده او له پاچاهانو یې هېڅ نه غوښتل.',
          },
          {
            en: 'His own verse says it: though the wealthy drink water from a golden cup, he preferred this clay bowl of his. Pashto poetry has never put down that bowl since.',
            fa: 'شعر خودش چنین می‌گوید: هرچند ثروتمندان از جام زرین آب می‌نوشند، او همین کاسهٔ گلی خود را ترجیح می‌داد. شعر پشتو از آن زمان آن کاسه را زمین نگذاشته است.',
            ps: 'د هغه خپل شعر داسې وايي: که څه هم شتمن له زرین جام څخه اوبه څښي، هغه خپل همدا خټین جام غوره باله. پښتو شعر له هغه وخت راهیسې هغه جام نه دی ایښی.',
          },
        ],
      },
      {
        heading: { en: 'The Diwan', fa: 'دیوان', ps: 'دیوان' },
        body: [
          {
            en: 'His Diwan holds 343 poems — short, plain-spoken verses on the love of God, humility and the vanity of the world. By 1728 the collection was already in wide circulation, copied by hand again and again.',
            fa: 'دیوانش ۳۴۳ شعر دارد — ابیاتی کوتاه و ساده‌گو دربارهٔ عشق خدا، فروتنی و بیهودگی دنیا. تا ۱۷۲۸ این مجموعه پیشاپیش به‌طور گسترده در گردش بود و بارها با دست نسخه‌برداری می‌شد.',
            ps: 'د هغه دیوان ۳۴۳ شعرونه لري — لنډ، ساده ویونکي بیتونه د خدای د مینې، عاجزۍ او د نړۍ د بې‌ارزښتۍ په اړه. تر ۱۷۲۸ پورې دا ټولګه لا دمخه په پراخه توګه په ګرځېدو کې وه او بیا بیا په لاس کاپي کېده.',
          },
          {
            en: 'More than twenty-five handwritten copies survive — held by the Pashto Academy in Peshawar, the British Library, the national library in Paris and others. The Diwan was first printed at Lahore in 1877.',
            fa: 'بیش از بیست‌وپنج نسخهٔ دست‌نویس باقی مانده است — نزد اکادمی پشتو در پشاور، کتابخانهٔ بریتانیا، کتابخانهٔ ملی در پاریس و دیگران. دیوان نخست در ۱۸۷۷ در لاهور چاپ شد.',
            ps: 'له پنځه‌ویشتو ډېرې په لاس لیکل شوې نسخې پاتې دي — د پېښور د پښتو اکاډمۍ، د بریتانیا کتابتون، په پاریس کې ملي کتابتون او نورو سره. دیوان لومړی ځل په ۱۸۷۷ کې په لاهور کې چاپ شو.',
          },
        ],
        image: {
          src: worldMedia('rahman-baba/s1.webp'),
          credit: P('British Library', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Folio_of_a_Diwan-i-Rahman_manuscript_(Diwan-i-Rahman_IO_Islamic_2765)_(1).jpg'),
          caption: {
            en: 'A page of the Diwan, copied by hand — one of more than twenty-five surviving manuscripts.',
            fa: 'صفحه‌ای از دیوان، نسخه‌برداری‌شده با دست — یکی از بیش از بیست‌وپنج نسخهٔ بازمانده.',
            ps: 'د دیوان یوه پاڼه، په لاس کاپي شوې — له پنځه‌ویشتو ډېرو پاتې نسخو څخه یوه.',
          },
        },
      },
      {
        heading: { en: 'Dates held lightly', fa: 'تاریخ‌هایی که سبک نگه داشته می‌شوند', ps: 'هغه نېټې چې په احتیاط ساتل کېږي' },
        body: [
          {
            en: 'When exactly he lived, the record does not settle. Scholars working from his own poems have conjectured a birth in the year 1042 of the Hijra — 1632/33 — and a death in 1118 AH, 1706/07; other traditions give different years, some placing him a generation later. This page prints the conjecture as a conjecture.',
            fa: 'این‌که دقیقاً چه زمانی زیست، سابقه حل نمی‌کند. پژوهشگرانی که از شعرهای خودش کار گرفته‌اند، تولد در سال ۱۰۴۲ هجری — ۱۶۳۲/۳۳ — و وفات در ۱۱۱۸ هجری، ۱۷۰۶/۰۷، را حدس زده‌اند؛ روایت‌های دیگر سال‌های متفاوت می‌دهند و برخی او را نسلی دیرتر می‌نهند. این صفحه حدس را چون حدس چاپ می‌کند.',
            ps: 'دا چې هغه کره کله ژوند کاوه، رېکارډ یې نه حل کوي. هغو پوهانو چې د هغه له خپلو شعرونو یې کار اخیستی، زېږون یې د هجري ۱۰۴۲ کال — ۱۶۳۲/۳۳ — او مړینه یې ۱۱۱۸ هجري، ۱۷۰۶/۰۷، اټکل کړې ده؛ نور روایتونه بېل کلونه ورکوي او ځینې یې یو نسل وروسته ږدي. دا پاڼه اټکل د اټکل په توګه چاپوي.',
          },
          {
            en: 'What is certain is the rank: many Pashtuns honour the Diwan next after the Quran itself, and critics have called Rahman Baba the Rumi of Pashto literature.',
            fa: 'آنچه یقینی است مقام است: بسیاری از پشتون‌ها دیوان را پس از خود قرآن گرامی می‌دارند، و منتقدان رحمان بابا را رومیِ ادبیات پشتو خوانده‌اند.',
            ps: 'هغه چې یقیني دی مقام دی: ډېر پښتانه دیوان له قرآن وروسته ګران بولي، او کره کتونکو رحمان بابا د پښتو ادب رومي بللی دی.',
          },
        ],
      },
      {
        heading: { en: 'The shrine at Peshawar', fa: 'زیارتگاه در پشاور', ps: 'په پېښور کې زیارت' },
        body: [
          {
            en: 'His tomb at Peshawar has drawn poets and musicians for three centuries — each spring its gatherings fill with verse. On 5 March 2009 a bomb tore through the shrine, wrecking his grave, the mosque gates and the hall where poets meet.',
            fa: 'آرامگاهش در پشاور سه قرن است شاعران و نوازندگان را می‌کشاند — هر بهار گردهمایی‌هایش از شعر پر می‌شود. در ۵ مارچ ۲۰۰۹ بمبی زیارتگاه را درید و قبرش، دروازه‌های مسجد و تالار دیدار شاعران را ویران کرد.',
            ps: 'د هغه قبر په پېښور کې درې پېړۍ شاعران او سندرغاړي راکاږي — هر پسرلی یې غونډې له شعر ډکېږي. د ۲۰۰۹ د مارچ پر ۵مه یوه بم زیارت وچاوه او د هغه قبر، د جومات دروازې او هغه تالار یې وران کړ چې شاعران پکې سره ویني.',
          },
          {
            en: 'The shrine was rebuilt for some 39 million rupees and reopened in November 2012. The poets came back to the same courtyard — the Diwan outlasting the bomb, as it outlasted everything else.',
            fa: 'زیارتگاه با نزدیک به ۳۹ میلیون روپیه بازسازی شد و در نومبر ۲۰۱۲ دوباره گشوده شد. شاعران به همان صحن بازگشتند — دیوان از بمب دیرپاتر، چنان‌که از هر چیز دیگر دیرپاتر بود.',
            ps: 'زیارت په شاوخوا ۳۹ میلیونه روپیو بیا جوړ شو او د ۲۰۱۲ په نوامبر کې بیا پرانستل شو. شاعران هماغه انګړ ته راستانه شول — دیوان تر بم ډېر پاتې شو، لکه چې تر هر بل شي ډېر پاتې شوی و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Rahman Baba’s Diwan contains 343 poems and was in wide circulation by 1728.', fa: 'دیوان رحمان بابا ۳۴۳ شعر دارد و تا ۱۷۲۸ به‌طور گسترده در گردش بود.', ps: 'د رحمان بابا دیوان ۳۴۳ شعرونه لري او تر ۱۷۲۸ پورې په پراخه توګه په ګرځېدو کې و.' },
        source: 'Wikipedia — Rahman Baba',
      },
      {
        text: { en: 'His dates are conjectured from his poems: born 1042 AH (1632/33), died 1118 AH (1706/07) — not certain.', fa: 'تاریخ‌هایش از شعرهایش حدس زده می‌شود: زادهٔ ۱۰۴۲ هجری (۱۶۳۲/۳۳)، درگذشتهٔ ۱۱۱۸ هجری (۱۷۰۶/۰۷) — یقینی نیست.', ps: 'د هغه نېټې له شعرونو اټکل کېږي: زېږېدلی ۱۰۴۲ هجري (۱۶۳۲/۳۳)، مړ ۱۱۱۸ هجري (۱۷۰۶/۰۷) — یقیني نه دي.' },
        source: 'Journal of the University of Peshawar, via Wikipedia — Rahman Baba',
      },
      {
        text: { en: 'His Peshawar shrine was bombed on 5 March 2009 and reopened in November 2012 after reconstruction.', fa: 'زیارتگاهش در پشاور در ۵ مارچ ۲۰۰۹ بمب خورد و پس از بازسازی در نومبر ۲۰۱۲ دوباره گشوده شد.', ps: 'د هغه د پېښور زیارت د ۲۰۰۹ د مارچ پر ۵مه بم وخوړ او له بیاجوړونې وروسته د ۲۰۱۲ په نوامبر کې بیا پرانستل شو.' },
        source: 'Wikipedia — Rahman Baba; contemporary news reports',
      },
    ],
    sources: [
      { label: 'Wikipedia — Rahman Baba', url: 'https://en.wikipedia.org/wiki/Rahman_Baba' },
      { label: 'BBC News — Pashtuns rally at the shrine (2005)', url: 'http://news.bbc.co.uk/2/hi/south_asia/4231932.stm' },
    ],
    credits: [
      'Hero image: detail of a manuscript painting of the poet, commissioned in 1798 — decades after his death; no likeness from his lifetime exists — Public domain — via Wikimedia Commons.',
      'Section photograph (a Diwan folio, British Library): Public domain — via Wikimedia Commons.',
    ],
    related: ['khushal-khan', 'bacha-khan', 'landay'],
  },
  {
    slug: 'abdullah-ansari',
    sections: [
      {
        heading: { en: 'Born in the citadel', fa: 'زادهٔ ارگ', ps: 'په ارګ کې زېږېدلی' },
        body: [
          {
            en: 'Khwaja Abdullah Ansari was born on 4 May 1006 inside Herat’s Kohandez — the old citadel on the hill — and he barely ever left his city. Herat made him, and he remade Herat’s soul.',
            fa: 'خواجه عبدالله انصاری در ۴ می ۱۰۰۶ در کهندژ هرات — ارگ کهن بر تپه — زاده شد و شهرش را تقریباً هرگز ترک نکرد. هرات او را ساخت، و او روح هرات را از نو ساخت.',
            ps: 'خواجه عبدالله انصاري د ۱۰۰۶ د می پر ۴مه د هرات په کهنډژ کې — پر غونډۍ زوړ ارګ — وزېږېد او خپل ښار یې نږدې هېڅکله پرې نه ښود. هرات هغه جوړ کړ، او هغه د هرات روح له سره جوړ کړ.',
          },
        ],
      },
      {
        heading: { en: 'Prayers in the people’s tongue', fa: 'مناجات به زبان مردم', ps: 'د خلکو په ژبه مناجات' },
        body: [
          {
            en: 'Where scholars wrote in Arabic, Ansari taught ordinary people in their own Persian. His Munajat — the Intimate Prayers, whispered dialogues with God — became a masterpiece of Persian literature, memorised in Herat’s houses for a thousand years.',
            fa: 'جایی که عالمان به عربی می‌نوشتند، انصاری به مردم عادی به فارسی خودشان می‌آموخت. مناجاتش — گفت‌وگوهای نجوایی با خدا — شاهکار ادبیات فارسی شد و هزار سال در خانه‌های هرات از بر خوانده شد.',
            ps: 'هلته چې عالمانو په عربي لیکل، انصاري عادي خلکو ته په خپله فارسۍ ښوونه کوله. د هغه مناجات — له خدای سره ګونګوسي خبرې — د فارسي ادب شاهکار شو او زر کاله د هرات په کورونو کې له یاده ولوستل شو.',
          },
        ],
      },
      {
        heading: { en: 'Pir-i Herat', fa: 'پیر هرات', ps: 'د هرات پیر' },
        body: [
          {
            en: 'Blind in his later years, he died on 8 March 1089, aged eighty-two. Herat gave him the name he still carries: Pir-i Herat, the Elder of Herat.',
            fa: 'در سال‌های پایانی نابینا بود و در ۸ مارچ ۱۰۸۹، در هشتادودو سالگی، درگذشت. هرات نامی به او داد که هنوز بر خود دارد: پیر هرات.',
            ps: 'په وروستیو کلونو کې ړوند و او د ۱۰۸۹ د مارچ پر ۸مه، په دوه اتیا کلنۍ کې، مړ شو. هرات هغه ته هغه نوم ورکړ چې لا یې لري: د هرات پیر.',
          },
        ],
      },
      {
        heading: { en: 'Gazurgah', fa: 'گازرگاه', ps: 'ګازرګاه' },
        body: [
          {
            en: 'His shrine at Gazurgah, among the pines north-east of the city, still draws the faithful and the curious. In 1939 the Swiss traveller Annemarie Schwarzenbach photographed its dome and the market at its gates — the hero image of this page is her frame.',
            fa: 'زیارتگاهش در گازرگاه، میان کاج‌ها در شمال‌شرق شهر، هنوز مؤمنان و کنجکاوان را می‌کشاند. در ۱۹۳۹ مسافر سوئیسی، آنه‌ماری شوارتسنباخ، از گنبدش و بازار در دروازه‌اش عکس گرفت — تصویر اصلی این صفحه قاب اوست.',
            ps: 'د هغه زیارت په ګازرګاه کې، د ښار شمال ختیځ ته د کاجونو په منځ کې، لا مؤمنان او لېوال راکاږي. په ۱۹۳۹ کې سویسي مسافرې، انه‌ماري شوارڅنباخ، د هغه له ګنبد او په دروازه کې یې له بازار څخه عکس واخیست — د دې پاڼې اصلي انځور د هغې چوکاټ دی.',
          },
        ],
        image: {
          src: worldMedia('abdullah-ansari/s1.webp'),
          credit: P('Annemarie Schwarzenbach', 'Public domain', 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Herat-_Basar_-_Schrein_von_Gazar_Gah_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-19-190.jpg'),
          caption: {
            en: 'An archive card of Annemarie Schwarzenbach\'s 1939 Herat photographs — sour milk being churned (left) and the pool at Gazurgah (right), with her handwritten notes.',
            fa: 'کارتی آرشیوی از عکس‌های ۱۹۳۹ هرات آنه‌ماری شوارتسنباخ — مست‌زنی در چپ و حوض گازرگاه در راست، با یادداشت‌های دست‌نویس او.',
            ps: 'د انه‌ماري شوارڅنباخ د ۱۹۳۹ د هرات د عکسونو یوه ارشیفي پاڼه — په چپ کې مست وهل او په ښي کې د ګازرګاه ډنډ، له لاس لیکل شوو یادښتونو سره.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Abdullah Ansari (1006–1089) was born in Herat’s Kohandez citadel and died in Herat.', fa: 'عبدالله انصاری (۱۰۰۶–۱۰۸۹) در ارگ کهندژ هرات زاده شد و در هرات درگذشت.', ps: 'عبدالله انصاري (۱۰۰۶–۱۰۸۹) د هرات په کهنډژ ارګ کې وزېږېد او په هرات کې مړ شو.' },
        source: 'Encyclopaedia Iranica — ʿAbdallāh Anṣāri',
      },
      {
        text: { en: 'His Munajat (Intimate Prayers) is a masterpiece of Persian literature.', fa: 'مناجات او شاهکار ادبیات فارسی است.', ps: 'د هغه مناجات د فارسي ادب شاهکار دی.' },
        source: 'Encyclopaedia Iranica — ʿAbdallāh Anṣāri',
      },
      {
        text: { en: 'He taught ordinary people in Persian rather than Arabic, and is remembered as Pir-i Herat, the Elder of Herat.', fa: 'او به مردم عادی به فارسی، نه عربی، می‌آموخت و چون پیر هرات یاد می‌شود.', ps: 'هغه عادي خلکو ته په فارسۍ، نه په عربي، ښوونه کوله او د هرات پیر په نوم یادېږي.' },
        source: 'Wikipedia — Khwaja Abdullah Ansari',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ʿAbdallāh Anṣāri', url: 'https://www.iranicaonline.org/articles/abdallah-al-ansari/' },
      { label: 'Wikipedia — Khwaja Abdullah Ansari', url: 'https://en.wikipedia.org/wiki/Khwaja_Abdullah_Ansari' },
    ],
    credits: [
      'Hero and section photographs (Gazurgah shrine and its market, 1939): Annemarie Schwarzenbach — Public domain — via Wikimedia Commons.',
    ],
    related: ['jami-of-herat', 'timurid-herat-gawhar-shad', 'rabia-balkhi'],
  },
  {
    slug: 'al-afghani',
    sections: [
      {
        heading: { en: 'The name he chose', fa: 'نامی که خودش برگزید', ps: 'هغه نوم چې خپله یې غوره کړ' },
        body: [
          {
            en: 'He called himself Sayyid Jamal al-Din al-Afghani — Jamal al-Din “the Afghan” — and told the world he was born at Asadabad, near Kabul. But Encyclopaedia Britannica and much modern scholarship, above all Nikki Keddie’s biography, hold that he was born in 1838 at Asadabad near Hamadan, in Persia. Both claims stand here, attributed — the record never settled it, and this page will not settle it for him.',
            fa: 'او خود را سید جمال‌الدین افغانی خواند — جمال‌الدین «افغان» — و به جهان گفت که در اسدآباد، نزدیک کابل، زاده شده است. اما دانشنامهٔ بریتانیکا و بخش بزرگی از پژوهش نوین، بیش از همه زندگی‌نامهٔ نیکی کدی، بر آن‌اند که او در ۱۸۳۸ در اسدآباد نزدیک همدان، در فارس، زاده شده است. هر دو ادعا اینجا با انتساب می‌ایستند — سابقه هرگز آن را حل نکرد، و این صفحه نیز به جای او حلش نخواهد کرد.',
            ps: 'هغه ځان سید جمال الدین افغاني باله — جمال الدین «افغان» — او نړۍ ته یې وویل چې په اسد اباد کې، کابل ته نږدې، زېږېدلی دی. خو د بریتانیکا پوهنغونډ او ډېر نوی څېړنه، تر ټولو وړاندې د نیکي کډي ژوندلیک، پر دې دي چې هغه په ۱۸۳۸ کې په اسد اباد کې همدان ته نږدې، په فارس کې، زېږېدلی دی. دواړه ادعاوې دلته په انتساب سره ولاړې دي — رېکارډ هېڅکله حل نه کړه، او دا پاڼه به یې هم د هغه لپاره حل نه کړي.',
          },
        ],
      },
      {
        heading: { en: 'Kabul, 1866', fa: 'کابل، ۱۸۶۶', ps: 'کابل، ۱۸۶۶' },
        body: [
          {
            en: 'What is documented: from 1866 he was in Afghanistan — Kandahar, then Kabul — a counsellor close to the throne in the years of Sher Ali’s rise, until Afghan politics expelled him, as country after country would.',
            fa: 'آنچه مستند است: از ۱۸۶۶ او در افغانستان بود — قندهار، سپس کابل — مشاوری نزدیک به تخت در سال‌های برخاستن شیرعلی، تا آن‌که سیاست افغان او را بیرون راند، چنان‌که کشور پس از کشور چنین کرد.',
            ps: 'هغه چې مستند دی: له ۱۸۶۶ څخه هغه په افغانستان کې و — کندهار، بیا کابل — په تخت پورې نږدې سلاکار د شیرعلي د راپورته کېدو په کلونو کې، تر هغه چې افغان سیاست هغه وشړه، لکه څنګه چې هېواد پسې هېواد داسې وکړل.',
          },
        ],
      },
      {
        heading: { en: 'Three continents, one argument', fa: 'سه قاره، یک سخن', ps: 'درې براعظمونه، یوه خبره' },
        body: [
          {
            en: 'Cairo, Istanbul, Hyderabad, Paris, London: everywhere he taught the same argument — that Muslim lands must master modern science, wake from decline, and stand together against empire. Students and readers carried the call into Egypt, Turkey, Iran and India; in Kabul, the young Mahmud Tarzi drank it in.',
            fa: 'قاهره، استانبول، حیدرآباد، پاریس، لندن: همه‌جا همان سخن را می‌آموخت — که سرزمین‌های مسلمان باید بر علم نو چیره شوند، از افول بیدار شوند و در برابر امپراتوری کنار هم بایستند. شاگردان و خوانندگان این ندا را به مصر، ترکیه، ایران و هند بردند؛ در کابل، محمود طرزی جوان آن را نوشید.',
            ps: 'قاهره، استانبول، حیدر اباد، پاریس، لندن: هر چېرته یې هماغه خبره ښووله — چې مسلمانې خاورې باید پر نوي علم برلاسې شي، له زوال څخه راویښې شي او د سترواک پر وړاندې سره ودریږي. شاګردانو او لوستونکو دا غږ مصر، ترکیې، ایران او هند ته یوړ؛ په کابل کې، ځوان محمود طرزي هغه وڅښه.',
          },
        ],
        image: {
          src: worldMedia('al-afghani/s1.webp'),
          credit: P('Unidentified photographer', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Sayyid_Dscham%C4%81l_ad-D%C4%ABn_al-Afgh%C4%81n%C4%AB.jpg'),
          caption: {
            en: 'Jamal al-Din al-Afghani in his later years — the wanderer whose classroom was three continents.',
            fa: 'جمال‌الدین افغانی در سال‌های پایانی — سرگردانی که کلاسش سه قاره بود.',
            ps: 'جمال الدین افغاني په وروستیو کلونو کې — هغه سرګردان چې ټولګی یې درې براعظمونه وو.',
          },
        },
      },
      {
        heading: { en: 'Buried in Kabul', fa: 'دفن در کابل', ps: 'په کابل کې خښ شوی' },
        body: [
          {
            en: 'He died in Istanbul on 9 March 1897. In 1944 his remains were carried to Kabul and laid in the mausoleum that stands there today — so the city he claimed as his birthplace keeps his grave, whatever the truth of the claim.',
            fa: 'او در ۹ مارچ ۱۸۹۷ در استانبول درگذشت. در ۱۹۴۴ بقایایش به کابل آورده شد و در آرامگاهی نهاده شد که امروز آنجا ایستاده است — چنان‌که شهری که او زادگاه خود می‌خواند، قبرش را نگه می‌دارد، هرچه حقیقت آن ادعا باشد.',
            ps: 'هغه د ۱۸۹۷ د مارچ پر ۹مه په استانبول کې مړ شو. په ۱۹۴۴ کې یې پاتې شوني کابل ته راوړل شول او په هغه مقبره کې کېښودل شول چې نن هلته ولاړه ده — نو هغه ښار چې هغه یې خپل زېږونځای باله، د هغه قبر ساتي، هر څه چې د ادعا حقیقت وي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Afghani said he was born at Asadabad near Kabul; Britannica and Keddie’s scholarship place his birth at Asadabad near Hamadan, Persia.', fa: 'افغانی گفت در اسدآباد نزدیک کابل زاده شده است؛ بریتانیکا و پژوهش کدی زادگاهش را اسدآباد نزدیک همدان، در فارس، می‌نهند.', ps: 'افغاني وویل په اسد اباد کې کابل ته نږدې زېږېدلی دی؛ بریتانیکا او د کډي څېړنه یې زېږونځای په اسد اباد کې همدان ته نږدې، په فارس کې، ږدي.' },
        source: 'Encyclopaedia Britannica — Jamāl al-Dīn al-Afghānī',
      },
      {
        text: { en: 'He served as a counsellor in Afghanistan from 1866, in Kandahar and Kabul.', fa: 'او از ۱۸۶۶ در افغانستان، در قندهار و کابل، مشاور بود.', ps: 'هغه له ۱۸۶۶ څخه په افغانستان کې، په کندهار او کابل کې، سلاکار و.' },
        source: 'Encyclopaedia Britannica — Jamāl al-Dīn al-Afghānī',
      },
      {
        text: { en: 'His remains were transferred to Kabul in 1944, where his mausoleum stands.', fa: 'بقایایش در ۱۹۴۴ به کابل منتقل شد، جایی که آرامگاهش ایستاده است.', ps: 'د هغه پاتې شوني په ۱۹۴۴ کې کابل ته ولېږدول شول، چېرته چې یې مقبره ولاړه ده.' },
        source: 'Wikipedia — Jamal al-Din al-Afghani',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Jamāl al-Dīn al-Afghānī', url: 'https://www.britannica.com/biography/Jamal-al-Din-al-Afghani' },
      { label: 'Wikipedia — Jamal al-Din al-Afghani', url: 'https://en.wikipedia.org/wiki/Jamal_al-Din_al-Afghani' },
    ],
    credits: [
      'Hero image: a signed sketch of al-Afghani — Public domain — via Wikimedia Commons.',
      'Section photograph: Public domain — via Wikimedia Commons.',
    ],
    related: ['mahmud-tarzi', 'amanullah', 'soraya-tarzi'],
  },
  {
    slug: 'ahmad-shah-massoud',
    sections: [
      {
        heading: { en: 'The valley’s son', fa: 'پسر دره', ps: 'د درې زوی' },
        body: [
          {
            en: 'Ahmad Shah Massoud was born around 1953 at Jangalak, by Bazarak in the Panjshir valley, into a Tajik family; his father was an army colonel. He studied engineering at Kabul’s Polytechnical University, joined Burhanuddin Rabbani’s Islamic Society, and in 1975 took part in a failed uprising against President Daoud Khan.',
            fa: 'احمد شاه مسعود حدود ۱۹۵۳ در جنگلک، نزدیک بازارک در درهٔ پنجشیر، در خانواده‌ای تاجیک زاده شد؛ پدرش سرهنگ ارتش بود. او در پوهنتون پولی‌تخنیک کابل مهندسی خواند، به جمعیت اسلامی برهان‌الدین ربانی پیوست و در ۱۹۷۵ در قیامی ناکام علیه رئیس‌جمهور داوود خان شرکت کرد.',
            ps: 'احمد شاه مسعود شاوخوا ۱۹۵۳ په جنګلک کې، پنجشیر درې بازارک ته نږدې، په یوه تاجکه کورنۍ کې وزېږېد؛ پلار یې د پوځ ډګروال و. هغه د کابل په پولی تخنیک پوهنتون کې انجینري ولوسته، د برهان الدین رباني په اسلامي جمعیت کې شامل شو او په ۱۹۷۵ کې یې د ولسمشر داوود خان پر ضد په یوه ناکام پاڅون کې برخه واخیسته.',
          },
        ],
      },
      {
        heading: { en: 'The Lion of Panjshir', fa: 'شیر پنجشیر', ps: 'د پنجشیر زمری' },
        body: [
          {
            en: 'When the Soviets invaded in 1979, Massoud fought them from his valley — and the Panjshir was never taken. Offensive after offensive broke against the valley’s defences, and the commander in his thirties earned the name the world still uses: the Lion of Panjshir.',
            fa: 'وقتی شوروی در ۱۹۷۹ حمله کرد، مسعود از دره‌اش با آنان جنگید — و پنجشیر هرگز گرفته نشد. حمله پس از حمله در برابر دفاع دره شکست، و آن فرماندهٔ سی‌وچند ساله نامی را برد که جهان هنوز به کار می‌برد: شیر پنجشیر.',
            ps: 'کله چې شورویانو په ۱۹۷۹ کې برید وکړ، مسعود له خپلې درې څخه له هغوی سره وجنګېد — او پنجشیر هېڅکله ونه نیول شو. برید پسې برید د درې د دفاع په وړاندې مات شو، او هغه دېرش کلن قومندان هغه نوم وګاټه چې نړۍ یې لا کاروي: د پنجشیر زمری.',
          },
        ],
      },
      {
        heading: { en: 'Minister, then the last holdout', fa: 'وزیر، سپس آخرین سنگر', ps: 'وزیر، بیا وروستی سنګر' },
        body: [
          {
            en: 'In 1992, under the Peshawar Accord, he became Minister of Defence of the Islamic State of Afghanistan. When the Taliban took Kabul in 1996, he led the United Islamic Front — the Northern Alliance — in resistance; by the late 1990s the alliance’s ground had shrunk until, as Britannica records, the Panjshir valley was its only major holdout.',
            fa: 'در ۱۹۹۲، بر پیمان پشاور، او وزیر دفاع دولت اسلامی افغانستان شد. وقتی طالبان در ۱۹۹۶ کابل را گرفتند، او جبههٔ متحد اسلامی — ائتلاف شمال — را در مقاومت رهبری کرد؛ تا اواخر دههٔ ۱۹۹۰ خاک ائتلاف چنان خورد شده بود که، چنان‌که بریتانیکا ثبت می‌کند، درهٔ پنجشیر تنها سنگر بزرگش بود.',
            ps: 'په ۱۹۹۲ کې، د پېښور پر تړون، هغه د افغانستان اسلامي دولت د دفاع وزیر شو. کله چې طالبانو په ۱۹۹۶ کې کابل ونیو، هغه اسلامي متحد جبهه — شمالي ائتلاف — په مقاومت کې رهبري کړ؛ د ۱۹۹۰مو کلونو تر پایه د ائتلاف خاوره دومره راکمه شوې وه چې، لکه څنګه چې بریتانیکا ثبتوي، د پنجشیر دره یې یوازینی لوی سنګر و.',
          },
        ],
      },
      {
        heading: { en: 'Strasbourg, April 2001', fa: 'استراسبورگ، اپریل ۲۰۰۱', ps: 'ستراسبورګ، اپریل ۲۰۰۱' },
        body: [
          {
            en: 'On 5 April 2001 — his first visit to Europe — Massoud addressed the European Parliament in Strasbourg at the invitation of its president, Nicole Fontaine, who received him as Vice-President of the Islamic State of Afghanistan. The chamber gave him a standing ovation. He asked Europe for humanitarian aid, and warned it plainly: bin Laden’s network and its backers threatened not Afghanistan alone, but the United States and the world.',
            fa: 'در ۵ اپریل ۲۰۰۱ — نخستین سفرش به اروپا — مسعود در پارلمان اروپا در استراسبورگ به دعوت رئیسش، نیکول فونتن، سخن گفت، که او را چون معاون رئیس دولت اسلامی افغانستان پذیرفت. تالار او را ایستاده تشویق کرد. او از اروپا کمک بشردوستانه خواست، و آشکار هشدار داد: شبکهٔ بن لادن و پشتیبانانش نه تنها افغانستان، بل ایالات متحده و جهان را تهدید می‌کنند.',
            ps: 'د ۲۰۰۱ د اپریل پر ۵مه — اروپا ته یې لومړی سفر — مسعود په ستراسبورګ کې د اروپا په پارلمان کې د هغې د رئیسې، نیکول فونټین، په بلنه وینا وکړه، چې هغه یې د افغانستان اسلامي دولت د مرستیال ولسمشر په توګه ومانه. تالار هغه ته په ولاړه چکچکې وکړې. هغه له اروپا بشري مرسته وغوښته، او په ښکاره یې خبرداری ورکړ: د بن لادن شبکه او ملاتړي یې نه یوازې افغانستان، بلکې امریکا او نړۍ ګواښي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-massoud/s1.webp'),
          credit: P('Master Sgt. Michael O’Connor, US armed forces', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Panjshir_River_Valley_in_May_2011.jpg'),
          caption: {
            en: 'The Panjshir river valley in May 2011 — the ground Massoud held when almost everything else was lost.',
            fa: 'درهٔ رود پنجشیر در می ۲۰۱۱ — خاکی که مسعود نگه داشت وقتی تقریباً همه چیز از دست رفته بود.',
            ps: 'د پنجشیر سیند دره د ۲۰۱۱ په می کې — هغه خاوره چې مسعود وساتله کله چې نږدې هر څه له لاسه وتلي وو.',
          },
        },
      },
      {
        heading: { en: '9 September 2001', fa: '۹ سپتمبر ۲۰۰۱', ps: 'د ۲۰۰۱ د سپټمبر ۹مه' },
        body: [
          {
            en: 'Five months later, on 9 September 2001, two al-Qaeda operatives posing as journalists detonated a bomb hidden in a camera battery at Khwaja Bahauddin in Takhar, and Massoud died of his wounds. Two days after that, al-Qaeda struck New York and Washington.',
            fa: 'پنج ماه بعد، در ۹ سپتمبر ۲۰۰۱، دو عامل القاعده که خود را خبرنگار جا زده بودند، بمبی پنهان در باتری دوربین را در خواجه بهاءالدین تخار منفجر کردند و مسعود از زخم‌هایش درگذشت. دو روز پس از آن، القاعده نیویارک و واشنگتن را زد.',
            ps: 'پنځه میاشتې وروسته، د ۲۰۰۱ د سپټمبر پر ۹مه، د القاعدې دوو عاملانو چې ځانونه یې خبریالان ښودلي وو، د کمرې په بېټرۍ کې پټ بم په تخار خواجه بهاءالدین کې وچاوه او مسعود له ټپونو مړ شو. دوه ورځې وروسته، القاعدې نیویارک او واشنګټن ووهل.',
          },
          {
            en: 'Afghanistan named him its National Hero by order of President Hamid Karzai, and under the Republic the date of his death, 9 September, was observed as Martyrs’ Day. His tomb overlooks the valley he never surrendered.',
            fa: 'افغانستان او را به دستور رئیس‌جمهور حامد کرزی قهرمان ملی خود نامید، و در روزگار جمهوری تاریخ وفاتش، ۹ سپتمبر، چون روز شهیدان گرامی داشته می‌شد. آرامگاهش بر دره‌ای می‌نگرد که هرگز تسلیمش نکرد.',
            ps: 'افغانستان هغه د ولسمشر حامد کرزی په امر خپل ملي اتل ونوماوه، او د جمهوریت په وخت کې د هغه د مړینې نېټه، د سپټمبر ۹مه، د شهیدانو ورځې په توګه لمانځل کېده. د هغه مقبره پر هغه دره ګوري چې هېڅکله یې تسلیم نه کړه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Britannica records Massoud as the resistance leader whose Panjshir redoubt was the Northern Alliance’s only major holdout after 1998.', fa: 'بریتانیکا مسعود را رهبر مقاومتی ثبت می‌کند که سنگر پنجشیرش پس از ۱۹۹۸ تنها سنگر بزرگ ائتلاف شمال بود.', ps: 'بریتانیکا مسعود هغه مقاومت مشر ثبتوي چې د پنجشیر سنګر یې له ۱۹۹۸ وروسته د شمالي ائتلاف یوازینی لوی سنګر و.' },
        source: 'Encyclopaedia Britannica — Afghanistan (Massoud coverage)',
      },
      {
        text: { en: 'The European Parliament received him on 5 April 2001 as “Vice-President of the Islamic State of Afghanistan”; he warned of al-Qaeda and asked for humanitarian aid.', fa: 'پارلمان اروپا در ۵ اپریل ۲۰۰۱ او را چون «معاون رئیس دولت اسلامی افغانستان» پذیرفت؛ او از القاعده هشدار داد و کمک بشردوستانه خواست.', ps: 'د اروپا پارلمان د ۲۰۰۱ د اپریل پر ۵مه هغه د «افغانستان اسلامي دولت مرستیال ولسمشر» په توګه ومانه؛ هغه د القاعدې خبرداری ورکړ او بشري مرسته یې وغوښته.' },
        source: 'European Parliament press release, April 2001; ReliefWeb (AFP)',
      },
      {
        text: { en: 'He was assassinated on 9 September 2001 in Takhar by two al-Qaeda operatives posing as journalists, and was later named National Hero of Afghanistan.', fa: 'او در ۹ سپتمبر ۲۰۰۱ در تخار به دست دو عامل القاعده که خود را خبرنگار جا زده بودند ترور شد و بعداً قهرمان ملی افغانستان نام گرفت.', ps: 'هغه د ۲۰۰۱ د سپټمبر پر ۹مه په تخار کې د القاعدې د دوو عاملانو لخوا چې ځانونه یې خبریالان ښودلي وو ترور شو او وروسته د افغانستان ملي اتل ونومول شو.' },
        source: 'Wikipedia — Assassination of Ahmad Shah Massoud; Ahmad Shah Massoud',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Afghanistan: civil war and Massoud', url: 'https://www.britannica.com/place/Afghanistan/Civil-war' },
      { label: 'ReliefWeb (AFP) — Afghan rebel leader addresses European Parliament' },
      { label: 'Wikipedia — Assassination of Ahmad Shah Massoud', url: 'https://en.wikipedia.org/wiki/Assassination_of_Ahmad_Shah_Massoud' },
    ],
    credits: [
      'Hero image (Massoud in Strasbourg, 5 April 2001): © European Union - 2001 — European Parliament — via Wikimedia Commons.',
      'Section photograph (the Panjshir river valley, May 2011): Master Sgt. Michael O’Connor — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['wazir-akbar-khan', 'ayub-khan', 'bacha-khan'],
  },
  {
    slug: 'ustad-sarahang',
    sections: [
      {
        heading: { en: 'Kharabat’s son', fa: 'پسر خرابات', ps: 'د خراباتو زوی' },
        body: [
          {
            en: 'Mohammad Hussain Sarahang was born in 1924 in Kharabat, Kabul’s old lane of hereditary musicians, the son of the musician Ghulam Hussain, who first taught him. Music in Kharabat was not a hobby; it was an inheritance, practised behind courtyard walls for patrons and kings.',
            fa: 'محمدحسین سرآهنگ در ۱۹۲۴ در خرابات، کوچهٔ کهن نوازندگان موروثی کابل، زاده شد، پسر نوازنده غلام‌حسین، که نخست به او آموخت. موسیقی در خرابات سرگرمی نبود؛ میراث بود، که پشت دیوارهای صحن برای حامیان و شاهان تمرین می‌شد.',
            ps: 'محمد حسین سراهنګ په ۱۹۲۴ کې په خراباتو کې، د کابل د میراثي سندرغاړو په زړه کوڅه کې، وزېږېد، د سندرغاړي غلام حسین زوی، چې لومړی یې هغه ته ورزده کړه. په خراباتو کې موسیقي شوق نه و؛ میراث و، چې د انګړونو دېوالونو تر شا د ملاتړو او پاچاهانو لپاره تمرین کېده.',
          },
        ],
      },
      {
        heading: { en: 'Sixteen years in India', fa: 'شانزده سال در هند', ps: 'په هند کې شپاړس کاله' },
        body: [
          {
            en: 'Sent to India as a boy, he studied for sixteen years in the Patiala style under the master Ashiq Ali Khan, and came home to Kabul around 1949, aged twenty-five — a classical vocalist formed by two countries.',
            fa: 'چون پسری به هند فرستاده شد، شانزده سال سبک پاتیالا را نزد استاد عاشق علی خان آموخت و حدود ۱۹۴۹، در بیست‌وپنج سالگی، به کابل بازگشت — آوازخوانی کلاسیک که دو کشور ساخته بودندش.',
            ps: 'د هلک په توګه هند ته ولېږل شو، شپاړس کاله یې د پټیالا سبک د استاد عاشق علي خان تر نظر لاندې زده کړ او شاوخوا ۱۹۴۹ کې، په پنځه‌ویشت کلنۍ کې، کابل ته راستون شو — یو کلاسیک سندرغاړی چې دوو هېوادونو جوړ کړی و.',
          },
        ],
      },
      {
        heading: { en: 'The festival, and a name', fa: 'جشنواره، و یک نام', ps: 'فیستيوال، او یو نوم' },
        body: [
          {
            en: 'At a festival in Kabul’s Pamir Cinema, against a field that included Ustad Qasim and Bade Ghulam Ali Khan, the young singer took the gold medal. A few years later the Afghan government gave him the title by which the country knows him: Sarahang.',
            fa: 'در جشنواره‌ای در سینما پامیر کابل، در برابر میدانی که استاد قاسم و بده غلام علی خان را در خود داشت، آوازخوان جوان مدال طلا را برد. چند سال بعد دولت افغانستان لقبی به او داد که کشور او را با آن می‌شناسد: سرآهنگ.',
            ps: 'د کابل په پامیر سینما کې په یوه فیستيوال کې، د هغه میدان په وړاندې چې استاد قاسم او بډې غلام علي خان پکې وو، ځوان سندرغاړي د سرو زرو مډال وګاټه. څو کاله وروسته د افغانستان حکومت هغه ته هغه لقب ورکړ چې هېواد یې پرې پېژني: سراهنګ.',
          },
        ],
        image: {
          src: worldMedia('ustad-sarahang/s1.webp'),
          credit: P('Ninaras', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Rubab_Player.jpg'),
          caption: {
            en: 'A rubab player — the instrument at the heart of the Kharabat ensemble Sarahang grew up in.',
            fa: 'نوازندهٔ رباب — سازی در قلب گروه خرابات که سرآهنگ در آن بزرگ شد.',
            ps: 'یو رباب غږوونکی — هغه اله چې د خراباتو د هغه ډلې په زړه کې ده چې سراهنګ پکې لوی شو.',
          },
        },
      },
      {
        heading: { en: 'The expert on Bedil', fa: 'بیدل‌شناس', ps: 'بیدل پېژندونکی' },
        body: [
          {
            en: 'He sang the ghazals of Khusrow and, above all, of Bedil — the Persian poet whose verses are famously hard to sing — and Kabul named him a Bedil Shenas, one who truly knows Bedil. He set his craft down in a book, Qanun-e Tarab, the Law of Music.',
            fa: 'او غزل‌های خسرو و، بیش از همه، بیدل را می‌خواند — شاعر فارسی که ابیاتش به دشواری آواز مشهور است — و کابل او را بیدل‌شناس خواند، کسی که بیدل را براستی می‌شناسد. او هنرش را در کتابی نهاد، قانون طرب.',
            ps: 'هغه د خسرو او، تر ټولو ډېر، د بیدل غزلونه ویل — هغه فارسي شاعر چې بیتونه یې په سندرو کې په سختۍ مشهور دي — او کابل هغه بیدل پېژندونکی وباله، هغه څوک چې بیدل په رښتیا پېژني. هغه خپل هنر په یوه کتاب کې کېښود، قانون طرب.',
          },
          {
            en: 'India’s schools of music honoured him in return: titles including Baba-e Musiqee, Father of Music, at Delhi in 1979, and Sher-e Musiqee, Lion of Music, at Allahabad in 1982. Among the students who learned from him in Kabul was a young radio singer named Farida — later Ustad Mahwash.',
            fa: 'مکتب‌های موسیقی هند در برابر او را گرامی داشتند: القابی چون بابای موسیقی در دهلی در ۱۹۷۹، و شیر موسیقی در الله‌آباد در ۱۹۸۲. از شاگردانی که در کابل از او آموختند، آوازخوان جوان رادیو بود به نام فریده — بعداً استاد مهوش.',
            ps: 'د هند د موسیقۍ مکتبونو په ځواب کې هغه ولمانځه: لقبونه لکه د موسیقۍ بابا په ډیلي کې په ۱۹۷۹ کې، او د موسیقۍ زمری په الله اباد کې په ۱۹۸۲ کې. له هغو شاګردانو څخه چې په کابل کې یې له هغه زده کړه وکړه، د راډیو ځوانه سندرغاړې وه فریده نومې — وروسته استاد مهوش.',
          },
        ],
      },
      {
        heading: { en: 'He sang anyway', fa: 'با این همه خواند', ps: 'بیا هم یې وویل' },
        body: [
          {
            en: 'On his last journey to India in 1982 he fell ill, and doctors ordered him not to sing. Homesick, he returned to Kabul — and sang. He died there in 1983, of a heart attack, still in his fifties; the title the state gave him outlived the state that gave it.',
            fa: 'در آخرین سفرش به هند در ۱۹۸۲ بیمار شد و پزشکان دستور دادند نخواند. دلتنگ وطن، به کابل بازگشت — و خواند. در ۱۹۸۳ همان‌جا، از حملهٔ قلبی، هنوز در پنجاه‌وچند سالگی، درگذشت؛ لقبی که دولت به او داده بود از دولتی که داده بودش دیرتر پایید.',
            ps: 'هند ته په خپل وروستي سفر کې په ۱۹۸۲ کې ناروغ شو او ډاکټرانو ورته امر وکړ چې سندرې ونه وايي. د وطن په یاد، کابل ته راستون شو — او ویې ویلې. په ۱۹۸۳ کې همالته، د زړه له حملې، لا په پنځوسو کلونو کې، مړ شو؛ هغه لقب چې دولت ورکړی و تر هغه دولت ډېر پاتې شو چې ورکړی یې و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Sarahang (1924–1983) was born in Kabul’s Kharabat musicians’ quarter and trained in India under Ashiq Ali Khan.', fa: 'سرآهنگ (۱۹۲۴–۱۹۸۳) در محلهٔ نوازندگان خرابات کابل زاده شد و در هند نزد عاشق علی خان آموزش دید.', ps: 'سراهنګ (۱۹۲۴–۱۹۸۳) د کابل د خراباتو د سندرغاړو په کوڅه کې وزېږېد او په هند کې یې د عاشق علي خان تر نظر لاندې زده کړه وکړه.' },
        source: 'Wikipedia — Mohammad Hussain Sarahang',
      },
      {
        text: { en: 'The Afghan government awarded him the title “Sarahang” after he won gold at the Pamir Cinema festival.', fa: 'دولت افغانستان پس از آن‌که او در جشنوارهٔ سینما پامیر طلا برد، لقب «سرآهنگ» را به او داد.', ps: 'د افغانستان حکومت وروسته له هغه چې هغه د پامیر سینما په فیستيوال کې سره زر وګټل، هغه ته د «سراهنګ» لقب ورکړ.' },
        source: 'Wikipedia — Mohammad Hussain Sarahang',
      },
      {
        text: { en: 'He was honoured in India as “Baba-e Musiqee” (Delhi, 1979) and “Sher-e Musiqee” (Allahabad, 1982).', fa: 'او در هند چون «بابای موسیقی» (دهلی، ۱۹۷۹) و «شیر موسیقی» (الله‌آباد، ۱۹۸۲) گرامی داشته شد.', ps: 'هغه په هند کې د «موسیقۍ بابا» (ډیلي، ۱۹۷۹) او «د موسیقۍ زمري» (الله اباد، ۱۹۸۲) په توګه ولمانځل شو.' },
        source: 'Wikipedia — Mohammad Hussain Sarahang',
      },
    ],
    sources: [
      { label: 'Wikipedia — Mohammad Hussain Sarahang', url: 'https://en.wikipedia.org/wiki/Mohammad_Hussain_Sarahang' },
    ],
    credits: [
      'Hero photograph (an Afghan musicians’ ensemble): L.A. Shively, US armed forces — Public domain — via Wikimedia Commons.',
      'Section photograph (a rubab player): Ninaras — CC BY 4.0 — via Wikimedia Commons.',
      'No verified free photograph of Ustad Sarahang exists; the images on this page show the instruments and the musicians’ world of his Kabul, not the master himself.',
    ],
    related: ['ustad-mahwash', 'rubab', 'ahmad-zahir'],
  },
  {
    slug: 'ustad-mahwash',
    sections: [
      {
        heading: { en: 'The secretary who sang', fa: 'منشی‌ای که می‌خواند', ps: 'هغه منشي چې سندرې یې ویلې' },
        body: [
          {
            en: 'Farida Gulali Ayubi was born in 1947 in Kabul’s Karte Char district. Her mother, a teacher of the Quran, had a beautiful voice; her parents still opposed a daughter’s singing on religious grounds. Farida worked as a secretary — until the day Ustad Hafizullah Khayal, who chose Radio Kabul’s music, heard the office girl sing.',
            fa: 'فریده گلالی ایوبی در ۱۹۴۷ در ناحیهٔ کارته چهار کابل زاده شد. مادرش، آموزگار قرآن، صدای زیبایی داشت؛ با این همه پدر و مادرش با آوازخوانی دختر به دلایل دینی مخالف بودند. فریده منشی بود — تا روزی که استاد حفیظ‌الله خیال، که موسیقی رادیو کابل را برمی‌گزید، آواز دختر دفتر را شنید.',
            ps: 'فریده ګلالي ایوبي په ۱۹۴۷ کې د کابل په کارته چهار کې وزېږېده. مور یې، د قرآن ښوونکې، ښکلی غږ درلود؛ بیا هم مور او پلار یې د دیني دلایلو له امله د لور له سندرو ویلو سره مخالف وو. فریده منشي وه — تر هغې ورځې چې استاد حفیظ الله خیال، چې د کابل راډیو موسیقي یې ټاکله، د دفتر د نجلۍ سندره واورېده.',
          },
          {
            en: 'Khayal gave her a stage name — Mahwash, “like the moon” — and in 1967 her voice went out on Kabul Radio for the first time.',
            fa: 'خیال نام هنری‌ای به او داد — مهوش، «چون ماه» — و در ۱۹۶۷ صدایش نخستین بار از رادیو کابل پخش شد.',
            ps: 'خیال هغې ته هنري نوم ورکړ — مهوش، «د سپوږمۍ په څېر» — او په ۱۹۶۷ کې یې غږ لومړی ځل د کابل راډیو څخه خپور شو.',
          },
        ],
      },
      {
        heading: { en: 'Two years with Sarahang', fa: 'دو سال با سرآهنگ', ps: 'له سراهنګ سره دوه کاله' },
        body: [
          {
            en: 'Ustad Sarahang heard her on the radio and took her as a student; she studied with him for two years, learning how a ghazal is carried. In 1975 the composer Hashim Chishti took her as his student in turn — the full Kharabat discipline, opened to a woman.',
            fa: 'استاد سرآهنگ او را از رادیو شنید و شاگرد خود کرد؛ دو سال نزد او آموخت که غزل چگونه برده می‌شود. در ۱۹۷۵ آهنگساز هاشم چشتی به نوبهٔ خود او را شاگرد گرفت — انضباط کامل خرابات، گشوده بر یک زن.',
            ps: 'استاد سراهنګ هغه له راډیو واورېده او خپله شاګرده یې کړه؛ دوه کاله یې له هغه زده کړل چې غزل څنګه وړل کېږي. په ۱۹۷۵ کې ساز جوړوونکي هاشم چشتي په خپل وار هغه شاګرده کړه — د خراباتو بشپړ انضباط، یوې ښځې ته پرانستل شوی.',
          },
        ],
      },
      {
        heading: { en: 'O Bacha', fa: 'او بچه', ps: 'او بچه' },
        body: [
          {
            en: 'In 1977 came the test that made her name: the song “O Bacha” — a playful, quicksilver piece, “like seven songs in one”. Another singer had worked at it for three months and failed. Mahwash learned it in a day.',
            fa: 'در ۱۹۷۷ آزمونی آمد که نامش را ساخت: آهنگ «او بچه» — قطعه‌ای بازیگوش و سیماب‌گون، «چون هفت آهنگ در یک». آوازخوان دیگری سه ماه بر آن کار کرده و ناکام مانده بود. مهوش آن را در یک روز آموخت.',
            ps: 'په ۱۹۷۷ کې هغه ازموینه راغله چې نوم یې جوړ کړ: «او بچه» سندره — یوه لوبغاړې، سیماب ډوله ټوټه، «لکه اووه سندرې په یوه کې». بل سندرغاړي درې میاشتې پرې کار کړی و او ناکام شوی و. مهوش هغه په یوه ورځ کې زده کړه.',
          },
          {
            en: 'President Daoud Khan convened the country’s leading figures of culture to judge the performance. Their verdict gave her the title Ustad — master. She was the first woman in Afghanistan to receive it, and remains the only one. Her own telling of that day is the source this page follows.',
            fa: 'رئیس‌جمهور داوود خان چهره‌های برجستهٔ فرهنگ کشور را گرد آورد تا اجرا را داوری کنند. رأی آنان لقب استاد را به او داد. او نخستین زن در افغانستان بود که آن را گرفت، و هنوز تنها زن است. روایت خودش از آن روز منبعی است که این صفحه پی می‌گیرد.',
            ps: 'ولسمشر داوود خان د هېواد مخکښ کلتوري څېرې راټولې کړې چې اجرا قضاوت کړي. د هغوی پرېکړې هغې ته د استاد لقب ورکړ. هغه په افغانستان کې لومړۍ ښځه وه چې هغه یې واخیست، او لا یوازینۍ ده. د هغې خپله د هغه ورځې کیسه هغه سرچینه ده چې دا پاڼه یې تعقیبوي.',
          },
        ],
      },
      {
        heading: { en: 'Exile', fa: 'تبعید', ps: 'جلاوطني' },
        body: [
          {
            en: 'When the wars closed in, she fled — first to Pakistan, where armed factions each demanded she sing for their cause, on threat of assassination. In October 1991 she received asylum in the United States and settled in Fremont, California.',
            fa: 'وقتی جنگ‌ها نزدیک شدند، او گریخت — نخست به پاکستان، جایی که گروه‌های مسلح هر یک می‌خواستند برای آرمان آنان بخواند، با تهدید ترور. در اکتبر ۱۹۹۱ در ایالات متحده پناهندگی گرفت و در فریمانت کالیفرنیا ساکن شد.',
            ps: 'کله چې جګړې رانږدې شوې، هغه وتښتېده — لومړی پاکستان ته، چېرته چې وسله‌والو ډلو هرې یوې غوښتل د هغوی د ارمان لپاره سندرې ووايي، د ترور په ګواښ. د ۱۹۹۱ په اکتوبر کې یې په امریکا کې پناه واخیسته او د کالیفورنیا په فریمانټ کې مېشته شوه.',
          },
        ],
        image: {
          src: worldMedia('ustad-mahwash/s1.webp'),
          credit: P('Thorsten Krienke', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Afghanese_diasporic_musician_(tabla_and_harmonium).jpg'),
          caption: {
            en: 'An Afghan musician of the diaspora, with harmonium and tabla — the exile stage Mahwash has sung from since 1991.',
            fa: 'نوازنده‌ای افغان از دیاسپورا، با هارمونیوم و طبله — صحنهٔ تبعیدی که مهوش از ۱۹۹۱ از آن خوانده است.',
            ps: 'د دیاسپورا یو افغان سندرغاړی، له هارمونیم او طبلې سره — هغه جلاوطنه صحنه چې مهوش له ۱۹۹۱ راهیسې ترې سندرې ویلي دي.',
          },
        },
      },
      {
        heading: { en: 'The voice that tours', fa: 'صدایی که سفر می‌کند', ps: 'هغه غږ چې سفر کوي' },
        body: [
          {
            en: 'From exile she carried Kabul’s music to the world: the Radio Kaboul concerts with the Kabul Ensemble, a BBC Radio 3 World Music Award in 2003, and from 2012 the Voices of Afghanistan ensemble. “I am a messenger of love,” she says — a secretary from Karte Char who became the only woman ever titled Ustad.',
            fa: 'از تبعید او موسیقی کابل را به جهان برد: کنسرت‌های «رادیو کابل» با گروه کابل، جایزهٔ موسیقی جهانی رادیو ۳ بی‌بی‌سی در ۲۰۰۳، و از ۲۰۱۲ گروه «صداهای افغانستان». او می‌گوید: «من پیام‌آور عشق‌ام» — منشی‌ای از کارته چهار که تنها زنی شد که لقب استاد گرفت.',
            ps: 'له جلاوطنۍ څخه هغې د کابل موسیقي نړۍ ته یوړه: له کابل ډلې سره د «راډیو کابل» کنسرتونه، په ۲۰۰۳ کې د بي بي سي راډیو ۳ د نړیوالې موسیقۍ جایزه، او له ۲۰۱۲ څخه د «افغانستان غږونه» ډله. هغه وايي: «زه د مینې استازې یم» — د کارته چهار یوه منشي چې یوازینۍ ښځه شوه چې د استاد لقب یې واخیست.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mahwash received the title Ustad in 1977 — the first woman, and still the only one, to hold it.', fa: 'مهوش در ۱۹۷۷ لقب استاد را گرفت — نخستین زن، و هنوز تنها زن، که آن را دارد.', ps: 'مهوش په ۱۹۷۷ کې د استاد لقب واخیست — لومړۍ ښځه، او لا یوازینۍ، چې هغه لري.' },
        source: 'Saudi Aramco World — “The Songs of a Lifetime” (2013)',
      },
      {
        text: { en: 'She was born Farida Gulali Ayubi in Kabul in 1947 and received asylum in the United States in October 1991.', fa: 'او با نام فریده گلالی ایوبی در ۱۹۴۷ در کابل زاده شد و در اکتبر ۱۹۹۱ در ایالات متحده پناهندگی گرفت.', ps: 'هغه د فریده ګلالي ایوبي په نوم په ۱۹۴۷ کې په کابل کې وزېږېده او د ۱۹۹۱ په اکتوبر کې یې په امریکا کې پناه واخیسته.' },
        source: 'Wikipedia — Farida Mahwash',
      },
      {
        text: { en: 'She won a BBC Radio 3 World Music Award in 2003.', fa: 'او در ۲۰۰۳ جایزهٔ موسیقی جهانی رادیو ۳ بی‌بی‌سی را برد.', ps: 'هغې په ۲۰۰۳ کې د بي بي سي راډیو ۳ د نړیوالې موسیقۍ جایزه وګټله.' },
        source: 'Wikipedia — Farida Mahwash',
      },
    ],
    sources: [
      { label: 'Saudi Aramco World — “The Songs of a Lifetime”', url: 'https://archive.aramcoworld.com/issue/201302/the.songs.of.a.lifetime.htm' },
      { label: 'Wikipedia — Farida Mahwash', url: 'https://en.wikipedia.org/wiki/Farida_Mahwash' },
    ],
    credits: [
      'Hero photograph (the Afghan Women’s Orchestra at Lancaster House, 2019): Foreign & Commonwealth Office — CC BY 2.0 — via Wikimedia Commons. The girls of the Zohra orchestra walk a road her title opened.',
      'Section photograph (a diaspora musician): Thorsten Krienke — CC BY-SA 2.0 — via Wikimedia Commons.',
      'No verified free photograph of Ustad Mahwash exists; the images on this page show the world her voice opened, not the singer herself.',
    ],
    related: ['ustad-sarahang', 'ahmad-zahir', 'rubab'],
  },
  {
    slug: 'mohammad-nabi',
    sections: [
      {
        heading: { en: 'Logar to Peshawar', fa: 'از لوگر تا پشاور', ps: 'له لوګره تر پېښوره' },
        body: [
          {
            en: 'Mohammad Nabi was born in 1985 in Logar province — some records differ on the exact date. War drove his family across the border to Peshawar, and there, aged about ten, among refugee boys with taped balls and borrowed bats, he picked up cricket.',
            fa: 'محمد نبی در ۱۹۸۵ در ولایت لوگر زاده شد — برخی سوابق در تاریخ دقیق اختلاف دارند. جنگ خانواده‌اش را از مرز به پشاور راند، و آنجا، در حدود ده سالگی، میان پسران مهاجر با توپ‌های نوارپیچ و چوب‌های امانتی، او کرکت را برداشت.',
            ps: 'محمد نبي په ۱۹۸۵ کې په لوګر ولایت کې وزېږېد — ځینې رېکارډونه په کره نېټه کې اختلاف لري. جګړې یې کورنۍ له پولې ها خوا پېښور ته وشړله، او هلته، په شاوخوا لس کلنۍ کې، د مهاجر هلکانو په منځ کې په ټیپ تړلو بالونو او پور اخیستل شویو بټونو سره، هغه کرکټ راواخیست.',
          },
        ],
      },
      {
        heading: { en: 'Spotted', fa: 'دیده‌شده', ps: 'ولیدل شو' },
        body: [
          {
            en: 'In 2003, playing his first competitive match for a local club side, the teenager top-scored with 61 against Rahim Yar Khan Cricket Association. In 2006 his century against the visiting MCC caught the eye of Mike Gatting, who put him on the MCC Young Cricketers programme; a year later he made his first-class debut.',
            fa: 'در ۲۰۰۳، در نخستین مسابقهٔ رقابتی‌اش برای یک باشگاه محلی، آن نوجوان با ۶۱ در برابر انجمن کرکت رحیم‌یارخان بهترین امتیازآور شد. در ۲۰۰۶ صدش در برابر تیم مهمان MCC چشم مایک گتینگ را گرفت، که او را به برنامهٔ کرکت‌بازان جوان MCC نهاد؛ یک سال بعد نخستین بازی درجه‌یکش را انجام داد.',
            ps: 'په ۲۰۰۳ کې، د یوه سیمه‌ییز کلب لپاره په خپله لومړۍ سیالۍ لوبه کې، هغه تنکي ځوان د رحیم یار خان کرکټ ټولنې په وړاندې په ۶۱ تر ټولو ډېرې منډې وکړې. په ۲۰۰۶ کې د مېلمه MCC په وړاندې د هغه سلیزې د مایک ګټینګ سترګې ونیوې، چې هغه یې د MCC ځوانو کرکټرانو پروګرام ته کېښود؛ یو کال وروسته یې خپله لومړۍ درجه لوبه وکړه.',
          },
        ],
      },
      {
        heading: { en: 'Every first', fa: 'هر «نخستین»', ps: 'هر «لومړی»' },
        body: [
          {
            en: 'Then came the climb, rung by rung, with Nabi on every rung: the World Cricket League Division Five title in 2008, and on 19 April 2009 Afghanistan’s first one-day international — against Scotland, where Nabi made 58 and was named Player of the Match. A first T20 international followed in 2010.',
            fa: 'سپس بالا رفتن آمد، پله پله، با نبی بر هر پله: عنوان بخش پنجم لیگ جهانی کرکت در ۲۰۰۸، و در ۱۹ اپریل ۲۰۰۹ نخستین بازی یک‌روزهٔ بین‌المللی افغانستان — در برابر اسکاتلند، جایی که نبی ۵۸ ساخت و بازیکن مسابقه نام گرفت. نخستین بازی بین‌المللی T20 در ۲۰۱۰ پی آمد.',
            ps: 'بیا ختل راغلل، پړاو په پړاو، نبي په هر پړاو کې: په ۲۰۰۸ کې د کرکټ نړیوال لیګ پنځم ډیویژن لقب، او د ۲۰۰۹ د اپریل پر ۱۹مه د افغانستان لومړۍ یوه ورځنۍ نړیواله لوبه — د سکاټلنډ په وړاندې، چېرته چې نبي ۵۸ وکړې او د لوبې غوره لوبغاړی ونومول شو. لومړۍ T20 نړیواله لوبه په ۲۰۱۰ کې پسې راغله.',
          },
          {
            en: 'As captain he led Afghanistan at the 2014 Asia Cup — including a first victory over a Test-playing nation, Bangladesh — and at the 2015 World Cup.',
            fa: 'چون کاپیتان، او افغانستان را در جام آسیا ۲۰۱۴ رهبری کرد — از جمله نخستین پیروزی بر یک کشور صاحب تست، بنگله‌دیش — و در جام جهانی ۲۰۱۵.',
            ps: 'د کپتان په توګه، هغه افغانستان د ۲۰۱۴ اسیا کپ کې رهبري کړ — د ټیسټ لرونکي هېواد، بنګله دېش، په وړاندې لومړۍ بریا په ګډون — او په ۲۰۱۵ نړیوال کپ کې.',
          },
        ],
        image: {
          src: worldMedia('mohammad-nabi/s1.webp'),
          credit: P('Bubun96', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kabul_International_Cricket_Stadium.jpg'),
          caption: {
            en: 'Kabul International Cricket Stadium — the home ground of the game Nabi helped carry from the refugee camps to the world.',
            fa: 'استادیوم بین‌المللی کرکت کابل — خانهٔ بازی‌ای که نبی یاری کرد از اردوگاه‌های مهاجران به جهان برسد.',
            ps: 'د کابل نړیوال کرکټ سټیډیم — د هغې لوبې کور چې نبي مرسته وکړه له مهاجر کمپونو څخه نړۍ ته ورسېږي.',
          },
        },
      },
      {
        heading: { en: 'The century and the auction', fa: 'صد و مزایده', ps: 'سلیزه او بولۍ' },
        body: [
          {
            en: 'In 2015 Nabi scored Afghanistan’s first one-day international century on the tour of Zimbabwe, in a bilateral series win that was the first by an associate nation over a Full Member. On 20 February 2017 the IPL announced its own headline: Mohammad Nabi, bought by Sunrisers Hyderabad, was the first Afghanistan cricketer to join the Indian Premier League.',
            fa: 'در ۲۰۱۵ نبی در سفر زیمبابوه نخستین صد یک‌روزهٔ بین‌المللی افغانستان را ساخت، در پیروزی سلسلهٔ دوجانبه‌ای که نخستین پیروزی یک کشور همکار بر یک عضو کامل بود. در ۲۰ فبروری ۲۰۱۷ آی‌پی‌ال سرخط خودش را اعلام کرد: محمد نبی، خریداری‌شده از سوی سن‌رایزرز حیدرآباد، نخستین کرکت‌باز افغانستان بود که به لیگ برتر هند پیوست.',
            ps: 'په ۲۰۱۵ کې نبي د زمبابوې په سفر کې د افغانستان لومړۍ یوه ورځنۍ نړیواله سلیزه جوړه کړه، په هغه دوه اړخیزه لړۍ بریا کې چې د یوه همکار هېواد لومړۍ بریا وه پر یوه بشپړ غړي. د ۲۰۱۷ د فبرورۍ پر ۲۰مه IPL خپل سرلیک اعلان کړ: محمد نبي، چې سنرایزرز حیدر اباد واخیست، لومړی افغان کرکټر و چې د هند پریمیر لیګ سره یوځای شو.',
          },
          {
            en: 'And in June 2018, aged thirty-three, he stood in the XI for Afghanistan’s first-ever Test match, against India. The refugee boy from Peshawar had been present at every single first.',
            fa: 'و در جون ۲۰۱۸، در سی‌وسه سالگی، او در یازده‌نفر نخستین بازی تست افغانستان، در برابر هند، ایستاد. پسر مهاجر پشاور در تک‌تک «نخستین»ها حاضر بود.',
            ps: 'او د ۲۰۱۸ په جون کې، په درې دېرش کلنۍ کې، هغه د افغانستان د لومړۍ ټیسټ لوبې په یوولسو کې ودرېد، د هند په وړاندې. د پېښور مهاجر هلک په هر یوه «لومړي» کې حاضر و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Nabi learned cricket in Peshawar after his family fled the war; Mike Gatting spotted his 2006 century against the MCC.', fa: 'نبی پس از آن‌که خانواده‌اش از جنگ گریخت، کرکت را در پشاور آموخت؛ مایک گتینگ صد ۲۰۰۶ او را در برابر MCC دید.', ps: 'نبي وروسته له هغه چې کورنۍ یې له جګړې وتښتېده، کرکټ په پېښور کې زده کړ؛ مایک ګټینګ د هغه د ۲۰۰۶ سلیزه د MCC په وړاندې ولیده.' },
        source: 'ICC — Mohammad Nabi profile',
      },
      {
        text: { en: 'He made 58 and was Player of the Match in Afghanistan’s first ODI, against Scotland on 19 April 2009.', fa: 'او در نخستین بازی یک‌روزهٔ افغانستان، در برابر اسکاتلند در ۱۹ اپریل ۲۰۰۹، ۵۸ ساخت و بازیکن مسابقه شد.', ps: 'هغه د افغانستان په لومړۍ یوه ورځنۍ لوبه کې، د سکاټلنډ په وړاندې د ۲۰۰۹ د اپریل پر ۱۹مه، ۵۸ وکړې او د لوبې غوره لوبغاړی شو.' },
        source: 'ICC — Mohammad Nabi profile',
      },
      {
        text: { en: 'On 20 February 2017 the IPL announced Nabi as the first Afghanistan cricketer to join the league.', fa: 'در ۲۰ فبروری ۲۰۱۷ آی‌پی‌ال نبی را نخستین کرکت‌باز افغانستان که به لیگ می‌پیوندد اعلام کرد.', ps: 'د ۲۰۱۷ د فبرورۍ پر ۲۰مه IPL نبي لومړی افغان کرکټر اعلان کړ چې له لیګ سره یوځای کېږي.' },
        source: 'IPL announcement, 20 February 2017, as reported by Hindu BusinessLine and Cricbuzz',
      },
    ],
    sources: [
      { label: 'ICC — Mohammad Nabi: the President' },
      { label: 'ESPNcricinfo — Afghanistan trio earn IPL deals (2017)', url: 'https://www.espncricinfo.com/story/afghanistan-trio-earns-ipl-deals-in-bangalore-auction-1083159' },
    ],
    credits: [
      'Hero photograph: Mohammad Nabi holding an Afghanistan jersey with a young fan in Australia, 2014 — K Popal — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (Kabul International Cricket Stadium): Bubun96 — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['buzkashi', 'nowruz', 'attan'],
  },
  {
    slug: 'rashid-khan',
    sections: [
      {
        heading: { en: 'The night in Sharjah', fa: 'شب شارجه', ps: 'په شارجه کې شپه' },
        body: [
          {
            en: 'On 1 September 2025, in Sharjah, Rashid Khan took 3 for 11 against the United Arab Emirates — and with the final ball of his spell passed Tim Southee’s 164 to become the leading wicket-taker in men’s T20 internationals, on 165 wickets.',
            fa: 'در ۱ سپتمبر ۲۰۲۵، در شارجه، راشد خان با گرفتن ۳ ویکت در برابر ۱۱ رن در برابر امارات متحدهٔ عربی، شمار ویکت‌های خود را به ۱۶۵ رساند و از تیم ساوتی با ۱۶۴ ویکت پیشی گرفت.',
            ps: 'د ۲۰۲۵ کال د سپټمبر پر لومړۍ نېټه په شارجه کې، راشد خان د متحده عربي اماراتو په وړاندې د ۱۱ منډو په بدل کې ۳ وېکټونه واخیستل او ۱۶۵ وېکټونه یې پوره کړل، چې د ټیم ساوتي له ۱۶۴ وېکټونو څخه مخکې شو.',
          },
          {
            en: 'His three wickets told the story of the night: Ethan D’Souza first, then Asif Khan, and finally Dhruv Parashar, whose outside edge was held by substitute fielder Mohammad Ishaq. Afghanistan won by 38 runs; Rashid owned the record.',
            fa: 'سه ویکت او داستان شب را گفت: نخست ایتن دی‌سوزا، سپس آصف خان، و در پایان دروو پاراشار، که لبهٔ بیرونی ضربه‌اش را محمد اسحاق، بازیکن جانشین، مهار کرد. افغانستان با ۳۸ رن برد؛ ریکارد از آن راشد شد.',
            ps: 'د هغه درې وېکټونو د شپې کیسه وکړه: لومړی اېتن ډي سوزا، بیا اصف خان، او په پای کې دروو پاراشار، چې د هغه بېټ څنډه محمد اسحاق، ځایناستي لوبغاړي، ونیوله. افغانستان په ۳۸ منډو بریا ترلاسه کړه؛ ریکارډ د راشد شو.',
          },
        ],
      },
      {
        heading: { en: 'Two hundred', fa: 'دویست', ps: 'دوه سوه' },
        body: [
          {
            en: 'Fourteen months later, on 29 October 2026, again in Sharjah, Rashid became the first bowler ever to 200 men’s T20I wickets — 200 in 120 matches — pinning Zimbabwe’s Tadiwanashe Marumani lbw.',
            fa: 'چهارده ماه بعد، در ۲۹ اکتبر ۲۰۲۶، باز هم در شارجه، راشد نخستین بولری شد که به ۲۰۰ ویکت در مسابقات بین‌المللی T20 مردان رسید — ۲۰۰ ویکت در ۱۲۰ مسابقه — و تادیواناش مارومانی را در برابر زیمبابوه LBW کرد.',
            ps: 'څوارلس میاشتې وروسته، د ۲۰۲۶ کال د اکتوبر پر ۲۹مه، بیا په شارجه کې، هغه لومړنی بولر شو چې د نارینه وو په T20 نړیوالو لوبو کې یې ۲۰۰ وېکټونه پوره کړل — په ۱۲۰ لوبو کې ۲۰۰ وېکټونه — او د زیمبابوه په وړاندې یې تادیواناش ماروماني LBW کړ.',
          },
          {
            en: 'The next man on the list, England’s Adil Rashid, stood on 171. The gap between first and second was already a career.',
            fa: 'نفر بعدی در فهرست، عادل راشد از انگلستان، ۱۷۱ ویکت داشت. فاصلهٔ میان اول و دوم خود یک دورهٔ کامل بود.',
            ps: 'په لېست کې بل کس، د انګلستان عادل راشد، ۱۷۱ وېکټونه درلودل. د لومړي او دویم ترمنځ واټن خپله یو بشپړ مسلک و.',
          },
        ],
      },
      {
        heading: { en: 'The bowler', fa: 'بولر', ps: 'بولر' },
        body: [
          {
            en: 'The record sits on a larger one: Rashid is also the leading wicket-taker in all T20 cricket, 742 wickets in 551 matches, with more T20 hat-tricks than anyone — four.',
            fa: 'این ریکارد بر ریکاردی بزرگ‌تر نشسته است: راشد با ۷۴۲ ویکت در ۵۵۱ مسابقه، پیشتاز ویکت‌گیر تمام مسابقات کرکت T20 جهان است، و با ۴ هت‌تریک، بیشترین هت‌تریک‌ها را دارد.',
            ps: 'دا ریکارډ پر یوه لوی ریکارډ ناست دی: راشد په ۵۵۱ لوبو کې د ۷۴۲ وېکټونو سره په ټولو T20 کرکټ لوبو کې مخکښ وېکټ اخیستونکی دی، او د ۴ هټریکونو سره تر ټولو زیات هټریکونه لري.',
          },
          {
            en: 'He bowls right-arm leg-spin, the googly his weapon, and he has bowled it for Afghanistan since his T20I debut against Zimbabwe in Bulawayo in 2015.',
            fa: 'او لگ‌اسپینر راست‌دست است — گوگلی سلاح اوست — و از ۲۰۱۵، از نخستین بازی بین‌المللی T20 خود در برابر زیمبابوه در بولاوایو، برای افغانستان بولینگ می‌کند.',
            ps: 'هغه ښي لاسي لېګ سپینر دی — ګوګلي یې وسله ده — او له ۲۰۱۵ راهیسې، له خپلې لومړنۍ T20 نړیوالې لوبې راهیسې چې په بولاوایو کې یې د زیمبابوه په وړاندې وکړه، د افغانستان لپاره بولینګ کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'On 1 September 2025 in Sharjah, Rashid took 3 for 11 against the UAE and passed Tim Southee (164) to become the leading men’s T20I wicket-taker, on 165.', fa: 'در ۱ سپتمبر ۲۰۲۵ در شارجه، راشد با ۳ ویکت در برابر ۱۱ رن از تیم ساوتی با ۱۶۴ ویکت پیشی گرفت و با ۱۶۵ ویکت پیشتاز ویکت‌گیر T20I مردان شد.', ps: 'د ۲۰۲۵ کال د سپټمبر پر لومړۍ نېټه په شارجه کې، راشد د ۱۱ منډو په بدل کې ۳ وېکټونه واخیستل او د ټیم ساوتي له ۱۶۴ وېکټونو څخه په مخکې کېدو سره، په ۱۶۵ وېکټونو د نارینه وو د T20I مخکښ وېکټ اخیستونکی شو.' },
        source: 'ICC — Rashid Khan claims T20I wicket record',
      },
      {
        text: { en: 'On 29 October 2026 he became the first bowler to 200 men’s T20I wickets — 200 in 120 matches — dismissing Tadiwanashe Marumani lbw against Zimbabwe in Sharjah.', fa: 'در ۲۹ اکتبر ۲۰۲۶ او نخستین بولری شد که به ۲۰۰ ویکت در T20I مردان رسید — ۲۰۰ ویکت در ۱۲۰ مسابقه — و تادیواناش مارومانی را در برابر زیمبابوه LBW کرد.', ps: 'د ۲۰۲۶ کال د اکتوبر پر ۲۹مه هغه لومړنی بولر شو چې د نارینه وو په T20I کې ۲۰۰ وېکټونه پوره کړل — په ۱۲۰ لوبو کې ۲۰۰ وېکټونه — او د زیمبابوه په وړاندې یې تادیواناش ماروماني LBW کړ.' },
        source: 'A Sports — Rashid Khan becomes first bowler to claim 200 T20I wickets (29 October 2026)',
      },
      {
        text: { en: 'He is also the leading wicket-taker in all T20 cricket — 742 wickets in 551 matches — and holds the record for most T20 hat-tricks, four; his T20I debut was against Zimbabwe in Bulawayo in 2015.', fa: 'او همچنین پیشتاز ویکت‌گیر تمام کرکت T20 است — ۷۴۲ ویکت در ۵۵۱ مسابقه — و با ۴ هت‌تریک، بیشترین هت‌تریک‌ها را دارد؛ نخستین بازی T20I او در برابر زیمبابوه در بولاوایو در ۲۰۱۵ بود.', ps: 'هغه همدارنګه په ټولو T20 کرکټ کې مخکښ وېکټ اخیستونکی دی — په ۵۵۱ لوبو کې ۷۴۲ وېکټونه — او د ۴ هټریکونو سره تر ټولو زیات هټریکونه لري؛ د هغه لومړنۍ T20I لوبه په ۲۰۱۵ کې په بولاوایو کې د زیمبابوه په وړاندې وه.' },
        source: 'A Sports — Rashid Khan becomes first bowler to claim 200 T20I wickets (29 October 2026)',
      },
    ],
    sources: [
      { label: 'ICC — Rashid Khan claims T20I wicket record in Afghanistan victory', url: 'https://www.icc-cricket.com/news/rashid-khan-claims-t20i-wicket-record-in-afghanistan-victory' },
      { label: 'A Sports — Rashid Khan becomes first bowler to claim 200 T20I wickets', url: 'https://a-sports.tv/rashid-khan-becomes-first-bowler-claim-200-t20i-wickets.amp' },
    ],
    credits: [
      'Photograph: Rashid Khan — Afghanistan Cricket Board — CC BY 3.0 — via Wikimedia Commons.',
    ],
    related: ['mohammad-nabi', 'division-five-to-world-cup', 'khalida-popal'],
  },
  {
    slug: 'wazir-akbar-khan',
    sections: [
      {
        heading: { en: 'The Amir’s son', fa: 'پسر امیر', ps: 'د امیر زوی' },
        body: [
          {
            en: 'Mohammad Akbar Khan (1816–1847) was a son of Dost Mohammad Khan — by the historian William Dalrymple’s account his fourth son, and the most capable. He first won fame at the Battle of Jamrud in 1837, where the Sikhs’ great commander Hari Singh Nalwa was killed; some sources credit Akbar with the killing itself, and this page leaves that credit where the sources leave it — unsettled.',
            fa: 'محمد اکبر خان (۱۸۱۶–۱۸۴۷) پسر دوست‌محمد خان بود — به گفتهٔ مورخ ویلیام دالریمپل چهارمین پسرش، و تواناترین آنان. او نخست در نبرد جمرود در ۱۸۳۷ نام برد، جایی که فرماندهٔ بزرگ سیک‌ها، هری سینگ نالوا، کشته شد؛ برخی منابع کشتن را به خود اکبر نسبت می‌دهند، و این صفحه آن نسبت را همان‌جا می‌گذارد که منابع می‌گذارند — ناحل‌شده.',
            ps: 'محمد اکبر خان (۱۸۱۶–۱۸۴۷) د دوست محمد خان زوی و — د تاریخپوه ویلیم ډالریمپل په وینا یې څلورم زوی، او تر ټولو وړ. هغه لومړی ځل د جمرود په جګړه کې په ۱۸۳۷ کې نوم وګاټه، چېرته چې د سکانو لوی قومندان هري سینګ نالوا ووژل شو؛ ځینې سرچینې وژنه خپله اکبر ته منسوبوي، او دا پاڼه هغه منسوبول همالته پرېږدي چې سرچینې یې پرېږدي — ناحل شوی.',
          },
        ],
      },
      {
        heading: { en: 'At large in the Hindu Kush', fa: 'آزاد در هندوکش', ps: 'په هندوکش کې ازاد' },
        body: [
          {
            en: 'When his father surrendered to the British in 1840, Akbar would not. From the Hindu Kush he rallied the resistance; by October 1841, the Library of Congress records, the tribes were flocking to his standard.',
            fa: 'وقتی پدرش در ۱۸۴۰ به بریتانیایی‌ها تسلیم شد، اکبر نشد. از هندوکش مقاومت را گرد آورد؛ تا اکتبر ۱۸۴۱، چنان‌که کتابخانهٔ کنگره ثبت می‌کند، قبایل به سوی پرچمش سرازیر می‌شدند.',
            ps: 'کله چې پلار یې په ۱۸۴۰ کې بریتانویانو ته تسلیم شو، اکبر نه شو. له هندوکش څخه یې مقاومت راټول کړ؛ تر ۱۸۴۱ اکتوبر پورې، لکه څنګه چې د کانګرس کتابتون ثبتوي، قبیلې د هغه بیرغ ته ورماتېدلې.',
          },
        ],
      },
      {
        heading: { en: 'The parley on the riverbank', fa: 'دیدار در کنار رود', ps: 'د سیند په غاړه لیدنه' },
        body: [
          {
            en: 'He rode into Kabul on 25 November 1841 and transformed the uprising. The British envoy, Sir William Macnaghten, was by then plotting to have Akbar seized — the envoy’s own letters show the scheme. At a parley by the Kabul river on 23 December 1841, the two men met — and Akbar killed Macnaghten with his own hand.',
            fa: 'او در ۲۵ نومبر ۱۸۴۱ سواره وارد کابل شد و قیام را دگرگون کرد. سفیر بریتانیا، سر ویلیام مکناتن، آن زمان نقشه می‌کشید اکبر را دستگیر کند — نامه‌های خود سفیر این نقشه را نشان می‌دهد. در دیداری کنار رود کابل در ۲۳ دسمبر ۱۸۴۱، آن دو مرد دیدار کردند — و اکبر مکناتن را با دست خود کشت.',
            ps: 'هغه د ۱۸۴۱ د نوامبر پر ۲۵مه په سپرلۍ کابل ته ننوت او پاڅون یې بدل کړ. بریتانوي سفیر، سر ویلیم مکناټن، هغه وخت نقشه جوړوله چې اکبر ونیسي — د سفیر خپل لیکونه دا نقشه ښيي. د کابل سیند په غاړه په یوه لیدنه کې د ۱۸۴۱ د ډسمبر پر ۲۳مه، هغه دوه سړي سره ولیدل — او اکبر مکناټن په خپل لاس وواژه.',
          },
        ],
        image: {
          src: worldMedia('wazir-akbar-khan/s1.webp'),
          credit: P('Louis Haghe, after James Atkinson', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Balla_Hissar_and_city_of_Caubul,_from_the_upper_part_of_the_citadel_-_NAM_1016345.jpg'),
          caption: {
            en: 'The Bala Hissar and Kabul from the upper citadel — the city Akbar Khan rode into in November 1841.',
            fa: 'بالاحصار و کابل از ارگ بالا — شهری که اکبر خان در نومبر ۱۸۴۱ سواره وارد آن شد.',
            ps: 'بالاحصار او کابل له پورته ارګ څخه — هغه ښار چې اکبر خان د ۱۸۴۱ په نوامبر کې په سپرلۍ ورننوت.',
          },
        },
      },
      {
        heading: { en: 'The retreat', fa: 'عقب‌نشینی', ps: 'شاتګ' },
        body: [
          {
            en: 'The withdrawal that followed ran under the agreement Akbar negotiated: safe passage for the Kabul garrison — more than 16,000 soldiers and followers — in exchange for the British leaving Afghanistan. The column marched out on 6 January 1842 into deep snow, and was destroyed in the passes; that catastrophe is told on its own page of this library.',
            fa: 'عقب‌نشینی پس از آن بر پیمانی رفت که اکبر مذاکره کرده بود: گذر امن برای پادگان کابل — بیش از ۱۶٬۰۰۰ سرباز و همراه — در برابر رفتن بریتانیایی‌ها از افغانستان. ستون در ۶ جنوری ۱۸۴۲ به برف عمیق راه افتاد و در گذرگاه‌ها نابود شد؛ آن فاجعه در صفحهٔ خودش در این کتابخانه گفته شده است.',
            ps: 'وروسته شاتګ پر هغه تړون ولاړ چې اکبر پرې خبرې کړې وې: د کابل ګارنیزون لپاره امن تېرېدل — له ۱۶٬۰۰۰ ډېر سرتېري او ملګري — د افغانستان څخه د بریتانویانو د وتلو په بدل کې. لښکر د ۱۸۴۲ د جنورۍ پر ۶مه په ژوره واوره کې ووت او په لارو کې له منځه لاړ؛ هغه ناورین په دې کتابتون کې په خپله پاڼه کې ویل شوی دی.',
          },
        ],
      },
      {
        heading: { en: 'Wazir', fa: 'وزیر', ps: 'وزیر' },
        body: [
          {
            en: 'With Shah Shuja assassinated and the British gone, Akbar stood as the power in Kabul — the Wazir Akbar Khan whose name a Kabul district and hill still carry. His father returned to the throne in 1843. Akbar died in 1847, about thirty-one years old; where and of what, the record does not settle.',
            fa: 'با ترور شاه شجاع و رفتن بریتانیایی‌ها، اکبر چون قدرت در کابل ایستاد — وزیر اکبر خانی که نامش را هنوز ناحیه‌ای و تپه‌ای در کابل بر خود دارد. پدرش در ۱۸۴۳ به تخت بازگشت. اکبر در ۱۸۴۷، در حدود سی‌ویک سالگی، درگذشت؛ کجا و از چه، سابقه حل نمی‌کند.',
            ps: 'د شاه شجاع په ترور او د بریتانویانو په وتلو سره، اکبر په کابل کې د قدرت په توګه ودرېد — هغه وزیر اکبر خان چې نوم یې لا د کابل یوه ناحیه او غونډۍ لري. پلار یې په ۱۸۴۳ کې تخت ته راستون شو. اکبر په ۱۸۴۷ کې، په شاوخوا یو دېرش کلنۍ کې، مړ شو؛ چېرته او له څه، رېکارډ یې نه حل کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Akbar Khan (1816–1847) was Dost Mohammad’s son; he first won fame at Jamrud in 1837.', fa: 'اکبر خان (۱۸۱۶–۱۸۴۷) پسر دوست‌محمد بود؛ او نخست در جمرود در ۱۸۳۷ نام برد.', ps: 'اکبر خان (۱۸۱۶–۱۸۴۷) د دوست محمد زوی و؛ هغه لومړی ځل په جمرود کې په ۱۸۳۷ کې نوم وګاټه.' },
        source: 'William Dalrymple — Return of a King',
      },
      {
        text: { en: 'By October 1841 the tribes were flocking to Akbar Khan’s standard.', fa: 'تا اکتبر ۱۸۴۱ قبایل به سوی پرچم اکبر خان سرازیر می‌شدند.', ps: 'تر ۱۸۴۱ اکتوبر پورې قبیلې د اکبر خان بیرغ ته ورماتېدلې.' },
        source: 'Library of Congress — Afghanistan: A Country Study',
      },
      {
        text: { en: 'He killed the British envoy Macnaghten at a parley on 23 December 1841.', fa: 'او سفیر بریتانیا مکناتن را در دیداری در ۲۳ دسمبر ۱۸۴۱ کشت.', ps: 'هغه بریتانوي سفیر مکناټن په یوه لیدنه کې د ۱۸۴۱ د ډسمبر پر ۲۳مه وواژه.' },
        source: 'Dalrymple — Return of a King; Dictionary of Indian Biography',
      },
    ],
    sources: [
      { label: 'Wikipedia — Wazir Akbar Khan', url: 'https://en.wikipedia.org/wiki/Wazir_Akbar_Khan' },
      { label: 'Library of Congress — Afghanistan: A Country Study', url: 'https://countrystudies.us/afghanistan/' },
    ],
    credits: [
      'Hero image: Akbar Khan on horseback at Jalalabad, sketched by James Atkinson — Public domain — via Wikimedia Commons.',
      'Section photograph (the Bala Hissar and Kabul): Louis Haghe, after James Atkinson — Public domain — via Wikimedia Commons.',
    ],
    related: ['the-first-anglo-afghan-war', 'the-1842-retreat', 'dost-mohammad'],
  },
  {
    slug: 'ayub-khan',
    sections: [
      {
        heading: { en: 'Sher Ali’s son', fa: 'پسر شیرعلی', ps: 'د شیرعلي زوی' },
        body: [
          {
            en: 'Mohammad Ayub Khan was born in Kabul in 1857, a son of Amir Sher Ali, and grew up to govern Herat — a prince of the Barakzai house in the years when Britain and Russia pressed Afghanistan from both sides.',
            fa: 'محمد ایوب خان در ۱۸۵۷ در کابل زاده شد، پسر امیر شیرعلی، و بزرگ شد تا والی هرات شود — شاهزاده‌ای از خاندان بارکزی در سال‌هایی که بریتانیا و روسیه افغانستان را از هر دو سو می‌فشردند.',
            ps: 'محمد ایوب خان په ۱۸۵۷ کې په کابل کې وزېږېد، د امیر شیرعلي زوی، او لوی شو چې د هرات والي شي — د بارکزي کورنۍ یو شهزاده په هغو کلونو کې چې بریتانیا او روسیې افغانستان له دواړو خواوو فشاراوه.',
          },
        ],
      },
      {
        heading: { en: 'Maiwand', fa: 'میوند', ps: 'میوند' },
        body: [
          {
            en: 'In the summer of 1880 he marched from Herat to relieve Kandahar. On 27 July 1880, at Maiwand, his army — some twelve thousand men — fell on a British-Indian brigade of about two and a half thousand and destroyed it; more than 950 of its soldiers were killed. Afghan memory keeps a girl of Maiwand, Malalai, at the battle’s heart; her story is told on its own page.',
            fa: 'در تابستان ۱۸۸۰ او از هرات برای رهایی قندهار لشکر کشید. در ۲۷ جولای ۱۸۸۰، در میوند، ارتشش — نزدیک به دوازده هزار مرد — بر تیپی بریتانیایی-هندی از حدود دوونیم هزار تاخت و آن را نابود کرد؛ بیش از ۹۵۰ سربازش کشته شدند. حافظهٔ افغان دختری از میوند، ملالی، را در قلب نبرد نگه می‌دارد؛ داستان او در صفحهٔ خودش گفته شده است.',
            ps: 'د ۱۸۸۰ په اوړي کې هغه له هرات څخه د کندهار د خلاصون لپاره لښکر وکړ. د ۱۸۸۰ د جولای پر ۲۷مه، په میوند کې، د هغه پوځ — شاوخوا دوولس زره سړي — پر یوه بریتانوي-هندي لوا چې شاوخوا دوه نیم زره وه ورغی او هغه یې له منځه یوړه؛ له ۹۵۰ ډېر سرتېري یې ووژل شول. افغان حافظه د میوند یوه نجلۍ، ملالۍ، د جګړې په زړه کې ساتي؛ د هغې کیسه په خپله پاڼه کې ویل شوې ده.',
          },
        ],
      },
      {
        heading: { en: 'Kandahar, and the turn', fa: 'قندهار، و چرخش', ps: 'کندهار، او اړونه' },
        body: [
          {
            en: 'Ayub besieged Kandahar — and then came the turn. General Roberts marched his column more than 300 miles from Kabul in about three weeks, and on 1 September 1880, outside Kandahar, Ayub’s army was beaten. The victor of Maiwand lost the campaign in a morning.',
            fa: 'ایوب قندهار را محاصره کرد — و سپس چرخش آمد. جنرال رابرتس ستونش را بیش از ۳۰۰ میل از کابل در حدود سه هفته پیمود، و در ۱ سپتمبر ۱۸۸۰، بیرون قندهار، ارتش ایوب شکست خورد. فاتح میوند کارزار را در یک بامداد باخت.',
            ps: 'ایوب کندهار محاصره کړ — او بیا اړونه راغله. جنرال رابرټس خپل لښکر له کابل څخه له ۳۰۰ میلو ډېر په شاوخوا درېیو اونیو کې وخوځاوه، او د ۱۸۸۰ د سپټمبر پر ۱مه، له کندهار بهر، د ایوب پوځ مات شو. د میوند فاتح کارزار په یوه سهار کې وبایله.',
          },
        ],
        image: {
          src: worldMedia('ayub-khan/s1.webp'),
          credit: P('Frank Feller', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Last_Eleven_at_Maiwand.jpg'),
          caption: {
            en: '“The Last Eleven at Maiwand” — the stand of the 66th Regiment’s last survivors, as Victorian Britain pictured the defeat.',
            fa: '«یازده تن آخر در میوند» — ایستادگی آخرین بازماندگان هنگ ۶۶، چنان‌که بریتانیای ویکتوریایی شکست را تصویر کرد.',
            ps: '«په میوند کې وروستي یوولس» — د ۶۶مې قطعې د وروستیو پاتې شویو درېدنه، لکه څنګه چې ویکتوریایي بریتانیا ماتې انځور کړه.',
          },
        },
      },
      {
        heading: { en: 'One more throw', fa: 'یک کوشش دیگر', ps: 'یو بل هڅه' },
        body: [
          {
            en: 'He tried once more: in July 1881, near the anniversary of Maiwand, he took Kandahar again and held it briefly as its emir. But Abdur Rahman advanced with a stronger hand, defeated him, and Ayub fled across the border into Persia.',
            fa: 'او یک بار دیگر کوشید: در جولای ۱۸۸۱، نزدیک سالگرد میوند، قندهار را دوباره گرفت و مدت کوتاهی چون امیرش نگه داشت. اما عبدالرحمن با دستی نیرومندتر پیش آمد، او را شکست داد و ایوب از مرز به فارس گریخت.',
            ps: 'هغه یو ځل بیا هڅه وکړه: د ۱۸۸۱ په جولای کې، د میوند کلیزې ته نږدې، کندهار یې بیا ونیو او لنډ وخت یې د هغه د امیر په توګه وساته. خو عبدالرحمن په پیاوړي لاس راوړاندې شو، هغه یې مات کړ او ایوب له پولې ها خوا فارس ته وتښتېد.',
          },
        ],
      },
      {
        heading: { en: 'The pensioner of Lahore', fa: 'بازنشستهٔ لاهور', ps: 'د لاهور تقاعد اخیستونکی' },
        body: [
          {
            en: 'In 1888, after negotiations, he accepted a British pension and settled in Lahore. He died there on 7 April 1914 and was buried at Peshawar. Afghanistan remembers him by the name his one great day earned: the Victor of Maiwand.',
            fa: 'در ۱۸۸۸، پس از مذاکرات، او بازنشستگی بریتانیا را پذیرفت و در لاهور ساکن شد. در ۷ اپریل ۱۹۱۴ همان‌جا درگذشت و در پشاور دفن شد. افغانستان او را با نامی یاد می‌کند که روز بزرگش برد: فاتح میوند.',
            ps: 'په ۱۸۸۸ کې، له خبرو وروسته، هغه بریتانوي تقاعد ومانه او په لاهور کې مېشت شو. د ۱۹۱۴ د اپریل پر ۷مه همالته مړ شو او په پېښور کې خښ شو. افغانستان هغه په هغه نوم یادوي چې لویې ورځې یې وګاټه: د میوند فاتح.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Ayub Khan (1857–1914), son of Amir Sher Ali, was governor of Herat before Maiwand.', fa: 'ایوب خان (۱۸۵۷–۱۹۱۴)، پسر امیر شیرعلی، پیش از میوند والی هرات بود.', ps: 'ایوب خان (۱۸۵۷–۱۹۱۴)، د امیر شیرعلي زوی، له میوند وړاندې د هرات والي و.' },
        source: 'Wikipedia — Ayub Khan (Emir of Afghanistan), citing Dupree',
      },
      {
        text: { en: 'At Maiwand on 27 July 1880 his army destroyed a British-Indian brigade; more than 950 of its soldiers were killed.', fa: 'در میوند در ۲۷ جولای ۱۸۸۰ ارتش او تیپی بریتانیایی-هندی را نابود کرد؛ بیش از ۹۵۰ سربازش کشته شدند.', ps: 'په میوند کې د ۱۸۸۰ د جولای پر ۲۷مه د هغه پوځ یوه بریتانوي-هندي لوا له منځه یوړه؛ له ۹۵۰ ډېر سرتېري یې ووژل شول.' },
        source: 'This library’s Maiwand story; Encyclopaedia Iranica — Ayūb Khan',
      },
      {
        text: { en: 'Defeated by Roberts outside Kandahar on 1 September 1880, he died a British pensioner at Lahore on 7 April 1914.', fa: 'او که در ۱ سپتمبر ۱۸۸۰ بیرون قندهار از رابرتس شکست خورد، چون بازنشستهٔ بریتانیا در ۷ اپریل ۱۹۱۴ در لاهور درگذشت.', ps: 'هغه چې د ۱۸۸۰ د سپټمبر پر ۱مه له کندهار بهر له رابرټس څخه مات شو، د بریتانیا د تقاعد اخیستونکي په توګه د ۱۹۱۴ د اپریل پر ۷مه په لاهور کې مړ شو.' },
        source: 'Wikipedia — Ayub Khan; Encyclopaedia Iranica — Ayūb Khan',
      },
    ],
    sources: [
      { label: 'Wikipedia — Ayub Khan (Emir of Afghanistan)', url: 'https://en.wikipedia.org/wiki/Ayub_Khan_(Emir_of_Afghanistan)' },
      { label: 'Encyclopaedia Iranica — Ayūb Khan, Moḥammad' },
    ],
    credits: [
      'Hero portrait: Mohammad Ayub Khan, c. 1887 — Public domain — via Wikimedia Commons.',
      'Section image (“The Last Eleven at Maiwand”): Frank Feller — Public domain — via Wikimedia Commons.',
    ],
    related: ['maiwand-and-malalai', 'the-kandahar-march', 'gandamak-and-cavagnari'],
  },
// Wave 5 — "People II" bodies (appended to PEOPLE_STORIES by assemble_wave5.py).
  {
    slug: 'sultan-ali-mashhadi',
    sections: [
      {
        heading: { en: 'The caveat in his name', fa: 'هشداری در نام او', ps: 'په نوم کې یې احتیاط' },
        body: [
          {
            en: 'His name tells the truth twice. "Mashhadi" means "of Mashhad" — the city in today’s Iran where Sultan Ali was born and where, at the end of his life, he died. He was not an Afghan by birth, and this page does not pretend otherwise. But between those two Mashhad ends of his life stands nearly forty years in Herat, where the orphan boy became the most famous calligrapher of the Timurid age.',
            fa: 'نام او دو بار حقیقت را می‌گوید. «مشهدی» یعنی «از مشهد» — شهری در ایران امروز که سلطان‌علی در آن زاده شد و در پایان عمر در همان‌جا درگذشت. او به تولد افغان نبود و این صفحه وانمود نمی‌کند که بود. اما میان آن دو سرِ مشهدیِ زندگی‌اش نزدیک چهل سال در هرات ایستاده است، جایی که آن پسر یتیم نام‌آورترین خوشنویس عصر تیموری شد.',
            ps: 'نوم یې دوه ځله رښتیا وايي. «مشهدي» یعنې «د مشهد» — هغه ښار په ننني ایران کې چې سلطان علي پکې وزېږېد او د ژوند په پای کې همالته مړ شو. هغه په زېږېدو افغان نه و، او دا پاڼه داسې نه ښيي چې و. خو د ژوند د هغو دوو مشهدي سرونو تر منځ نږدې څلوېښت کاله په هرات کې ولاړ دي، چېرته چې هغه یتیم هلک د تیموري دورې تر ټولو مشهور خوشنویس شو.',
          },
          {
            en: 'His father died when he was seven. No master took the boy in; he practised calligraphy alone, teaching his own hand, until the hand was ready for a court.',
            fa: 'پدرش وقتی او هفت ساله بود درگذشت. هیچ استادی آن پسر را نپذیرفت؛ او تنها خوشنویسی تمرین کرد و دست خودش را آموخت، تا آن دست آمادهٔ دربار شد.',
            ps: 'پلار یې هغه وخت مړ شو چې دی اووه کلن و. هېڅ استاد هغه هلک ونه مانه؛ هغه یوازې خوشنویسي تمرین کړه او خپل لاس یې وروزه، تر څو چې هغه لاس دربار ته چمتو شو.',
          },
        ],
      },
      {
        heading: { en: 'Herat takes the pen, 1468', fa: 'هرات قلم را می‌گیرد، ۱۴۶۸', ps: 'هرات قلم اخلي، ۱۴۶۸' },
        body: [
          {
            en: 'About 1468 he moved to Herat and trained there under the master Azhar, or under Azhar’s student. From 1470 he worked for Sultan Husayn Bayqara and for the sultan’s great minister-poet, Mir Ali Shir Navoi. In 1477–78 he designed the Gazurgah inscription — the lettering for the platform of the saint’s shrine in Herat, where his words still speak in stone.',
            fa: 'حدود ۱۴۶۸ به هرات رفت و آنجا نزد استاد اظهر، یا نزد شاگرد اظهر، آموزش دید. از ۱۴۷۰ برای سلطان حسین بایقرا و برای وزیر-شاعر بزرگ سلطان، میرعلی‌شیر نوایی، کار کرد. در ۱۴۷۷–۷۸ او کتیبهٔ سکوی زیارت گزورگاه در هرات را طراحی کرد — تراسِ آن ولی که خط او هنوز در سنگ سخن می‌گوید.',
            ps: 'شاوخوا ۱۴۶۸ کې هرات ته لاړ او هلته یې د استاد اظهر، یا د اظهر د شاګرد، تر نظر لاندې زده کړه وکړه. له ۱۴۷۰ څخه یې د سلطان حسین بایقرا او د سلطان د لوی وزیر-شاعر، میر علي شېر نوایی، لپاره کار وکړ. په ۱۴۷۷–۷۸ کې یې په هرات کې د ګازرګاه زیارت کتیبه ډیزاین کړه — د ولي د زیارت هغه لیک چې لا هم په ډبره کې خبرې کوي.',
          },
        ],
      },
      {
        heading: { en: 'The books of the 1480s', fa: 'کتاب‌های دههٔ ۱۴۸۰', ps: 'د ۱۴۸۰ لسیزې کتابونه' },
        body: [
          {
            en: 'In Herat’s royal workshops he copied the books the age is remembered by: Sa’di’s Gulistan in 1486, Attar’s Mantiq al-Tayr — the "Language of the Birds" — in a copy dated 1486/87 and now at the Metropolitan Museum of Art, and Sa’di’s Bustan in 1488. Kings owned armies; Sultan Ali owned the page they were remembered on.',
            fa: 'در کارگاه‌های سلطنتی هرات او کتاب‌هایی را کتابت کرد که آن عصر با آن‌ها به یاد می‌آید: گلستان سعدی در ۱۴۸۶، منطق‌الطیر عطار — «زبان پرندگان» — در نسخه‌ای به تاریخ ۱۴۸۶/۸۷ که اکنون در موزیم هنر متروپولیتن است، و بوستان سعدی در ۱۴۸۸. شاهان لشکر داشتند؛ سلطان‌علی صفحه‌ای را داشت که آنان بر آن به یاد می‌مانند.',
            ps: 'د هرات په شاهي کارخانو کې یې هغه کتابونه ولیکل چې هغه دوره پرې یادېږي: د سعدي ګلستان په ۱۴۸۶ کې، د عطار منطق الطیر — «د مرغانو ژبه» — په یوه نسخه کې چې نېټه یې ۱۴۸۶/۸۷ ده او اوس په میټروپولیټن موزیم کې ده، او د سعدي بوستان په ۱۴۸۸ کې. پاچاهانو پوځونه درلودل؛ سلطان علي هغه پاڼه درلوده چې دوی پرې یادېدل.',
          },
        ],
        image: {
          src: worldMedia('sultan-ali-mashhadi/s1.webp'),
          credit: P('The Metropolitan Museum of Art', 'CC0', 'https://commons.wikimedia.org/wiki/File:Folio_from_a_Mantiq_al-tair_(Language_of_the_Birds)_MET_sf63-210-8v.jpg'),
          caption: {
            en: 'Another folio of the same 1486 Mantiq al-Tayr — gold, lapis and the Herat hand at its height.',
            fa: 'برگی دیگر از همان منطق‌الطیر ۱۴۸۶ — طلا، لاجورد و دست هرات در اوجش.',
            ps: 'د هماغه ۱۴۸۶ منطق الطیر بله پاڼه — سره زر، لاجورد او د هرات لاس په خپل اوج کې.',
          },
        },
      },
      {
        heading: { en: 'The classic hand', fa: 'دست کلاسیک', ps: 'کلاسیک لاس' },
        body: [
          {
            en: 'In his writing, the eastern — Khorasani — form of the nastaliq script reached its classic shape: the flowing hand that Persian, and later Urdu and Pashto, books would carry for centuries. Reed College’s anthology of calligraphy masters gives him the title his own age gave him: Qeblat al-Kottab, the "Beacon of Scribes."',
            fa: 'در خط او، شکل شرقی — خراسانی — خط نستعلیق به صورت کلاسیکش رسید: دست روانی که کتاب‌های فارسی، و بعد اردو و پشتو، قرن‌ها آن را حمل کردند. گلچین استادان خوشنویسی کالج رید لقبی را به او می‌دهد که عصر خودش به او داده بود: قبلةالکتاب، «چراغ نویسندگان».',
            ps: 'په خط کې یې د نستعلیق ختیځ — خراساني — ډول خپل کلاسیک شکل ته ورسېد: هغه روان لاس چې فارسي، او وروسته اردو او پښتو، کتابونو به پېړۍ پېړۍ وړه. د رید کالج د خوشنویسانو ګلچین هغه ته هغه لقب ورکوي چې خپلې دورې ورکړی و: قبله الکتاب، «د لیکوالو څراغ».',
          },
        ],
      },
      {
        heading: { en: 'Mashhad again', fa: 'باز مشهد', ps: 'بیا مشهد' },
        body: [
          {
            en: 'Herat fell in 1506, and the master went home. In Mashhad in 1514 he wrote Adab-e Khatt, the "Etiquette of Calligraphy" — the rules of the art set down by the man who had embodied them. He died in Mashhad in 1520. The Metropolitan Museum dates him 1453–1520; Reed College gives his birth as 1437. The sources do not agree on the year he was born, so this page prints neither as settled — only the death year both traditions share, and the city that bookends his life.',
            fa: 'هرات در ۱۵۰۶ سقوط کرد و استاد به خانه بازگشت. در مشهد در ۱۵۱۴ او «آداب خط» را نوشت — قواعد آن هنر، نوشتهٔ مردی که خود تجسم آن بود. او در ۱۵۲۰ در مشهد درگذشت. موزیم متروپولیتن او را ۱۴۵۳–۱۵۲۰ تاریخ می‌گذارد؛ کالج رید تولدش را ۱۴۳۷ می‌دهد. منابع بر سال تولدش توافق ندارند، پس این صفحه هیچ‌کدام را قطعی نمی‌نویسد — تنها سال وفاتی را که هر دو روایت شریک‌اند، و شهری را که دو سر زندگی‌اش را می‌بندد.',
            ps: 'هرات په ۱۵۰۶ کې سقوط وکړ او استاد کور ته ستون شو. په مشهد کې په ۱۵۱۴ کې یې «اداب خط» ولیکه — د هغه هنر قواعد، د هغه سړي په لاس چې پخپله یې مجسم و. هغه په ۱۵۲۰ کې په مشهد کې مړ شو. میټروپولیټن موزیم هغه ۱۴۵۳–۱۵۲۰ ګڼي؛ رید کالج یې زېږون ۱۴۳۷ ورکوي. سرچینې د هغه د زېږون پر کال موافق نه دي، نو دا پاڼه هېڅ یو یې قطعي نه لیکي — یوازې د مړینې هغه کال چې دواړه روایتونه شریکوي، او هغه ښار چې د ژوند دواړه سرونه یې تړي.',
          },
          {
            en: 'His students — Sultan Muhammad Nur, Sultan Muhammad Khandan and others — carried the Herat hand into the next century. The hand outlived the court that paid for it.',
            fa: 'شاگردانش — سلطان محمد نور، سلطان محمد خندان و دیگران — دست هرات را به قرن بعد بردند. آن دست از درباری که برایش می‌پرداخت بیشتر عمر کرد.',
            ps: 'شاګردانو یې — سلطان محمد نور، سلطان محمد خندان او نورو — د هرات لاس بلې پېړۍ ته یووړ. هغه لاس تر هغه دربار ډېر ژوند وکړ چې ورته یې پیسې ورکولې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Met dates Sultan Ali Mashhadi 1453–1520 and dates his Mantiq al-Tayr folio to 892 AH/1486 CE, attributed to Herat.', fa: 'موزیم متروپولیتن سلطان‌علی مشهدی را ۱۴۵۳–۱۵۲۰ تاریخ می‌گذارد و برگ منطق‌الطیر او را به ۸۹۲ هجری/۱۴۸۶ میلادی، منسوب به هرات، تاریخ می‌دهد.', ps: 'میټروپولیټن موزیم سلطان علي مشهدي ۱۴۵۳–۱۵۲۰ ګڼي او د هغه د منطق الطیر پاڼه ۸۹۲ هجري/۱۴۸۶ میلادي، هرات ته منسوبه، ګڼي.' },
        source: 'The Metropolitan Museum of Art — object 63.210.47',
      },
      {
        text: { en: 'From 1470 he worked for Sultan Husayn Bayqara and Navoi, and designed the 1477–78 inscription for Herat’s Gazurgah shrine platform.', fa: 'از ۱۴۷۰ او برای سلطان حسین بایقرا و نوایی کار کرد و کتیبهٔ ۱۴۷۷–۷۸ سکوی زیارت گزورگاه هرات را طراحی کرد.', ps: 'له ۱۴۷۰ څخه یې د سلطان حسین بایقرا او نوایی لپاره کار وکړ او د هرات د ګازرګاه زیارت ۱۴۷۷–۷۸ کتیبه یې ډیزاین کړه.' },
        source: 'Reed College — Anthology of Iranian Masters of Calligraphy; biographical summary',
      },
      {
        text: { en: 'In Mashhad in 1514 he wrote Adab-e Khatt, the "Etiquette of Calligraphy"; he died in Mashhad in 1520.', fa: 'در مشهد در ۱۵۱۴ او «آداب خط» را نوشت؛ در ۱۵۲۰ در مشهد درگذشت.', ps: 'په مشهد کې په ۱۵۱۴ کې یې «اداب خط» ولیکه؛ په ۱۵۲۰ کې په مشهد کې مړ شو.' },
        source: 'Reed College — Anthology of Iranian Masters of Calligraphy',
      },
    ],
    sources: [
      { label: 'The Metropolitan Museum of Art — Mantiq al-Tayr folio, 1486', url: 'https://www.metmuseum.org/art/collection/search/451732' },
      { label: 'Reed College — Anthology of Iranian Masters of Calligraphy: Soltan Ali Mashhadi', url: 'https://www.reed.edu/persian-calligraphy/en/soltan-ali-mashhadi/' },
      { label: 'Sultan Ali Mashhadi — biographical article', url: 'https://en.wikipedia.org/wiki/Sultan_Ali_Mashhadi' },
    ],
    credits: [
      'Hero image (folio from a Mantiq al-Tayr, Herat, dated 892 AH/1486): The Metropolitan Museum of Art — Public domain (Open Access). No portrait of the calligrapher exists; the photographs show his hand’s work.',
      'Section image (folio from the same 1486 Mantiq al-Tayr): The Metropolitan Museum of Art — Public domain (Open Access).',
    ],
    related: ['mir-ali-heravi', 'behzad', 'timurid-herat-gawhar-shad'],
  },
  {
    slug: 'mir-ali-heravi',
    sections: [
      {
        heading: { en: 'The student of a master', fa: 'شاگرد یک استاد', ps: 'د یوه استاد شاګرد' },
        body: [
          {
            en: 'Mir Ali is "Heravi" — of Herat — in his very name, and Herat is where he learned the art: trained in the style of Sultan Ali Mashhadi, the master whose hand had set the standard for the age. The student’s pages would one day be pasted into the most famous album in the Mughal world.',
            fa: 'میرعلی در خود نامش «هروی» است — از هرات — و هرات همان‌جاست که او آن هنر را آموخت: تربیت‌شده در سبک سلطان‌علی مشهدی، استادی که دستش معیار آن عصر را گذاشته بود. برگ‌های آن شاگرد روزی در نام‌آورترین مرقع جهان مغولی چسبانده می‌شدند.',
            ps: 'میر علي په خپل نوم کې «هروي» دی — د هرات — او هرات هغه ځای دی چې هغه پکې هغه هنر زده کړ: د سلطان علي مشهدي په سبک روزل شوی، هغه استاد چې لاس یې د دورې معیار ټاکلی و. د هغه شاګرد پاڼې به یوه ورځ د مغولي نړۍ په تر ټولو مشهور مرقع کې نښلول کېدې.',
          },
        ],
      },
      {
        heading: { en: 'The sultan’s scribe', fa: 'کاتب سلطان', ps: 'د سلطان کاتب' },
        body: [
          {
            en: 'At Sultan Husayn Bayqara’s royal library in Herat he copied firmans — royal orders — and manuscripts, and received the title sultani: the sultan’s own scribe. In a court that measured itself by its books, the pen was an office of state.',
            fa: 'در کتابخانهٔ سلطنتی سلطان حسین بایقرا در هرات او فرمان‌ها — احکام شاهانه — و نسخه‌های خطی را کتابت کرد و لقب «سلطانی» گرفت: کاتب خاص سلطان. در درباری که خود را با کتاب‌هایش می‌سنجید، قلم یک منصب دولتی بود.',
            ps: 'په هرات کې د سلطان حسین بایقرا په شاهي کتابتون کې یې فرمانونه — شاهي امرونه — او لاس لیکل شوي کتابونه ولیکل او د «سلطاني» لقب یې ترلاسه کړ: د سلطان خپل کاتب. په هغه دربار کې چې ځان یې په خپلو کتابونو اندازه کاوه، قلم یو دولتي منصب و.',
          },
        ],
      },
      {
        heading: { en: 'Empires change, the pen stays', fa: 'امپراتوری‌ها عوض می‌شوند، قلم می‌ماند', ps: 'سترواک بدلېږي، قلم پاتې کېږي' },
        body: [
          {
            en: 'Herat’s Timurid world ended in 1505–06. Mir Ali worked on in Mashhad, returned to Herat, and served Safavid patrons — three regimes, one hand. Courts fell; everybody still needed a scribe whose writing looked like authority itself.',
            fa: 'جهان تیموری هرات در ۱۵۰۵–۰۶ پایان یافت. میرعلی در مشهد به کار ادامه داد، به هرات بازگشت و به حامیان صفوی خدمت کرد — سه رژیم، یک دست. دربارها سقوط کردند؛ همه هنوز به کاتبی نیاز داشتند که خطش خود اقتدار به نظر برسد.',
            ps: 'د هرات تیموري نړۍ په ۱۵۰۵–۰۶ کې پای ته ورسېده. میر علي په مشهد کې کار ته دوام ورکړ، هرات ته ستون شو او صفوي ملاتړو ته یې خدمت وکړ — درې رژیمونه، یو لاس. دربارونه وغورځېدل؛ هر چا لا هم هغه کاتب ته اړتیا درلوده چې خط یې پخپله واک ښکارېده.',
          },
        ],
      },
      {
        heading: { en: 'Carried to Bukhara, 1528', fa: 'برده‌شده به بخارا، ۱۵۲۸', ps: 'بخارا ته وړل شوی، ۱۵۲۸' },
        body: [
          {
            en: 'When the Uzbeks took Herat in 1528/29, they carried its treasures north — and its calligrapher was one of them. The Brooklyn Museum’s record is plain: Mir Ali was active at the court in Herat until 1528, "when he was captured and moved to Bukhara by the Uzbeks." A scribe so valuable that conquerors took him as plunder.',
            fa: 'وقتی ازبک‌ها در ۱۵۲۸/۲۹ هرات را گرفتند، گنجینه‌هایش را به شمال بردند — و خوشنویسش یکی از آن‌ها بود. سابقهٔ موزیم بروکلین روشن است: میرعلی تا ۱۵۲۸ در دربار هرات فعال بود، «وقتی اسیر شد و ازبک‌ها او را به بخارا بردند.» کاتبی چنان ارزشمند که فاتحان او را چون غنیمت بردند.',
            ps: 'کله چې ازبکانو په ۱۵۲۸/۲۹ کې هرات ونیو، خزانې یې شمال ته یوړې — او خوشنویس یې یو له هغو څخه و. د بروکلین موزیم رېکارډ روښانه دی: میر علي تر ۱۵۲۸ پورې د هرات په دربار کې فعال و، «کله چې ونیول شو او ازبکانو بخارا ته یووړ». یو کاتب دومره ارزښتناک چې فاتحانو د غنیمت په څېر یووړ.',
          },
        ],
        image: {
          src: worldMedia('mir-ali-heravi/s1.webp'),
          credit: P('The Metropolitan Museum of Art', 'CC0', 'https://commons.wikimedia.org/wiki/File:%22Page_of_Calligraphy_Illuminated_with_Animals_and_Plants_in_a_Field_of_Flowers%22,_Folio_from_the_Shah_Jahan_Album_MET_DP231356.jpg'),
          caption: {
            en: 'A page of calligraphy illuminated with animals and plants, from the Shah Jahan Album — the album world his pages entered.',
            fa: 'صفحه‌ای از خوشنویسی تذهیب‌شده با حیوانات و گیاهان، از مرقع شاه‌جهان — جهان مرقعی که برگ‌های او واردش شدند.',
            ps: 'د خوشنویسۍ یوه پاڼه چې په حیواناتو او بوټو ښکلې شوې، د شاه جهان له مرقع څخه — هغه مرقعي نړۍ چې د هغه پاڼې ورننوتلې.',
          },
        },
      },
      {
        heading: { en: 'The emperors collect him', fa: 'امپراتورها او را گرد می‌آورند', ps: 'سترواکان یې راټولوي' },
        body: [
          {
            en: 'A century later, the Mughal emperors Jahangir and Shah Jahan avidly collected his pages and pasted them into the imperial Shah Jahan Album — his own treatise on the scribe’s art opens that album at the Met. He was famed above all for the qit’a, the single specimen page: one page, perfect, signed by the hand alone.',
            fa: 'یک قرن بعد، امپراتوران مغول جهانگیر و شاه‌جهان برگ‌های او را مشتاقانه گرد آوردند و در مرقع شاهنشاهی شاه‌جهان چسباندند — رسالهٔ خودش دربارهٔ هنر کتابت آن مرقع را در موزیم متروپولیتن می‌گشاید. او بیش از همه به قطعه نام‌آور بود، صفحهٔ نمونهٔ تنها: یک صفحه، کامل، امضاشده تنها با دست.',
            ps: 'یوه پېړۍ وروسته، مغول سترواکانو جهانګیر او شاه جهان د هغه پاڼې په لېوالتیا راټولې کړې او د شاه جهان په شاهي مرقع کې یې ونښلولې — د کتابت د هنر په اړه د هغه خپله رساله په میټروپولیټن کې هغه مرقع پرانیزي. هغه تر هر څه د قطعې لپاره مشهور و، یوازینۍ نمونه پاڼه: یوه پاڼه، بشپړه، یوازې په لاس لاسلیک شوې.',
          },
          {
            en: 'The Brooklyn Museum dates his death to 1544–45; the Met gives "ca. 1550" for some album folios. The sources do not settle the year, so this page prints "about 1544" and leaves the disagreement standing.',
            fa: 'موزیم بروکلین وفاتش را ۱۵۴۴–۴۵ تاریخ می‌گذارد؛ متروپولیتن برای برخی برگ‌های مرقع «حدود ۱۵۵۰» می‌دهد. منابع آن سال را قطعی نمی‌کنند، پس این صفحه «حدود ۱۵۴۴» می‌نویسد و اختلاف را برجا می‌گذارد.',
            ps: 'بروکلین موزیم یې مړینه ۱۵۴۴–۴۵ ګڼي؛ میټروپولیټن د مرقع د ځینو پاڼو لپاره «شاوخوا ۱۵۵۰» ورکوي. سرچینې هغه کال نه قطعي کوي، نو دا پاڼه «شاوخوا ۱۵۴۴» لیکي او اختلاف پر خپل ځای پرېږدي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mir Ali’s own treatise text opens the Shah Jahan Album at the Metropolitan Museum of Art.', fa: 'متن رسالهٔ خود میرعلی مرقع شاه‌جهان را در موزیم هنر متروپولیتن می‌گشاید.', ps: 'د میر علي خپلې رسالې متن په میټروپولیټن موزیم کې د شاه جهان مرقع پرانیزي.' },
        source: 'The Metropolitan Museum of Art — object 55.121.10.38',
      },
      {
        text: { en: 'He was active at Herat’s court until 1528, when he was captured and moved to Bukhara by the Uzbeks; he died in 1544–45.', fa: 'او تا ۱۵۲۸ در دربار هرات فعال بود، وقتی اسیر شد و ازبک‌ها او را به بخارا بردند؛ در ۱۵۴۴–۴۵ درگذشت.', ps: 'هغه تر ۱۵۲۸ پورې د هرات په دربار کې فعال و، کله چې ونیول شو او ازبکانو بخارا ته یووړ؛ په ۱۵۴۴–۴۵ کې مړ شو.' },
        source: 'Brooklyn Museum — object 120414',
      },
      {
        text: { en: 'The Mughal emperors Jahangir and Shah Jahan avidly collected his calligraphy pages for their imperial album.', fa: 'امپراتوران مغول جهانگیر و شاه‌جهان برگ‌های خوشنویسی او را مشتاقانه برای مرقع شاهنشاهی‌شان گرد آوردند.', ps: 'مغول سترواکانو جهانګیر او شاه جهان د هغه د خوشنویسۍ پاڼې په لېوالتیا د خپل شاهي مرقع لپاره راټولې کړې.' },
        source: 'The Metropolitan Museum of Art — object 55.121.10.4',
      },
    ],
    sources: [
      { label: 'The Metropolitan Museum of Art — ‘Unwan from the Shah Jahan Album', url: 'https://www.metmuseum.org/art/collection/search/451285' },
      { label: 'The Metropolitan Museum of Art — album folio of Mir ‘Ali of Herat', url: 'https://www.metmuseum.org/art/collection/search/451287' },
      { label: 'Brooklyn Museum — Mir ‘Ali Haravi', url: 'https://www.brooklynmuseum.org/objects/120414' },
    ],
    credits: [
      'Hero image (‘Unwan page from the Shah Jahan Album, by Mir ‘Ali Haravi): The Metropolitan Museum of Art — Public domain (Open Access). No portrait of the calligrapher exists.',
      'Section image (calligraphy page from the Shah Jahan Album): The Metropolitan Museum of Art — Public domain (Open Access).',
    ],
    related: ['sultan-ali-mashhadi', 'behzad', 'jami-of-herat'],
  },
  {
    slug: 'khalilullah-khalili',
    sections: [
      {
        heading: { en: 'Orphaned at eleven', fa: 'یتیم در یازده‌سالگی', ps: 'په یوولس کلنۍ کې یتیم' },
        body: [
          {
            en: 'Khalilullah Khalili was born in Kabul — in 1907, the year his main biography and a university journal give; Golha’s archive says 1904 and a popular account says 1908, and the disagreement is printed here rather than tidied away. His father was a finance official of King Habibullah. When the king was assassinated, the father was executed, and the eleven-year-old boy was left to study on his own in the Shamali plain north of Kabul.',
            fa: 'خلیل‌الله خلیلی در کابل زاده شد — در ۱۹۰۷، سالی که زندگی‌نامهٔ اصلی‌اش و یک مجلهٔ پوهنتونی می‌دهند؛ بایگانی گلها ۱۹۰۴ می‌گوید و یک روایت مشهور ۱۹۰۸، و این اختلاف اینجا چاپ می‌شود نه این‌که پنهان شود. پدرش مأمور مالیهٔ شاه حبیب‌الله بود. وقتی شاه ترور شد، پدر اعدام شد و آن پسر یازده‌ساله ماند تا تنها در دشت شمالی، شمال کابل، درس بخواند.',
            ps: 'خلیل الله خلیلي په کابل کې وزېږېد — په ۱۹۰۷ کې، هغه کال چې اصلي ژوندلیک یې او یوه پوهنتوني مجله ورکوي؛ د ګلها ارشیف ۱۹۰۴ وايي او یو مشهور روایت ۱۹۰۸، او دا اختلاف دلته چاپېږي نه دا چې پټ شي. پلار یې د شاه حبیب الله د مالیې مامور و. کله چې شاه ترور شو، پلار اعدام شو او هغه یوولس کلن هلک پاتې شو چې یوازې د کابل شمال ته په شمالي دښته کې زده کړه وکړي.',
          },
        ],
      },
      {
        heading: { en: 'Herat years, prison, Kandahar', fa: 'سال‌های هرات، زندان، قندهار', ps: 'د هرات کلونه، زندان، کندهار' },
        body: [
          {
            en: 'He joined his uncle, the governor of Herat, and stayed more than ten years in the west. In 1944, after a clan revolt, he was imprisoned, then exiled to Kandahar — and it was in exile, in the south, that he flourished as a poet. Punishment kept handing him new cities; every city handed him verses.',
            fa: 'او به کاکایش، والی هرات، پیوست و بیش از ده سال در غرب ماند. در ۱۹۴۴، پس از شورش یک قوم، زندانی شد، سپس به قندهار تبعید شد — و در تبعید، در جنوب، بود که چون شاعر شکوفا شد. مجازات پی‌درپی شهرهای تازه به دستش می‌داد؛ هر شهر ابیاتی به دستش می‌داد.',
            ps: 'هغه له خپل تره، د هرات له والي، سره یوځای شو او تر لسو کلونو ډېر په لوېدیځ کې پاتې شو. په ۱۹۴۴ کې، د یوه قوم له بغاوت وروسته، زنداني شو، بیا کندهار ته تبعید شو — او په تبعید کې، په سوېل کې، و چې هغه د شاعر په توګه وغوړېد. سزا پرله پسې نوي ښارونه ورکول؛ هر ښار یې بیتونه ورکول.',
          },
        ],
      },
      {
        heading: { en: 'Minister, teacher, ambassador', fa: 'وزیر، استاد، سفیر', ps: 'وزیر، ښوونکی، سفیر' },
        body: [
          {
            en: 'The exile came home to high office: minister of culture and information, teacher at Kabul University — Golha’s archive also names him a vice-chancellor of the university and director of publications in 1952 — a confidant of King Zahir Shah, a member of the 1964 Constitutional Assembly, and ambassador to Saudi Arabia and Iraq in the 1960s and 1970s.',
            fa: 'آن تبعیدی به منصب‌های بلند به خانه بازگشت: وزیر فرهنگ و اطلاعات، استاد در پوهنتون کابل — بایگانی گلها او را معاون پوهنتون و مدیر نشرات در ۱۹۵۲ نیز می‌نامد — محرم شاه ظاهرشاه، عضو مجلس مؤسسان ۱۹۶۴، و سفیر در عربستان سعودی و عراق در دهه‌های ۱۹۶۰ و ۱۹۷۰.',
            ps: 'هغه تبعید شوی لوړو منصبونو ته کور ته ستون شو: د کلتور او اطلاعاتو وزیر، د کابل پوهنتون ښوونکی — د ګلها ارشیف هغه د پوهنتون مرستیال او په ۱۹۵۲ کې د نشراتو مدیر هم بولي — د شاه ظاهر شاه محرم، د ۱۹۶۴ د اساسي قانون د مجلس غړی، او په ۱۹۶۰ او ۱۹۷۰ لسیزو کې په سعودي عربستان او عراق کې سفیر.',
          },
        ],
        image: {
          src: worldMedia('khalilullah-khalili/s1.webp'),
          credit: P('Unknown photographer', 'Public domain', 'https://commons.wikimedia.org/wiki/File:1950s_Afghanistan_-_Kabul_University_students_changing_classes.jpg'),
          caption: {
            en: 'Kabul University students in the 1950s — the university where Khalili taught.',
            fa: 'محصلان پوهنتون کابل در دههٔ ۱۹۵۰ — پوهنتونی که خلیلی در آن تدریس می‌کرد.',
            ps: 'په ۱۹۵۰ لسیزه کې د کابل پوهنتون محصلان — هغه پوهنتون چې خلیلي پکې تدریس کاوه.',
          },
        },
      },
      {
        heading: { en: 'The last classical master', fa: 'واپسین استاد کلاسیک', ps: 'وروستی کلاسیک استاد' },
        body: [
          {
            en: 'He is remembered as the last of the great classical Persian poets of Afghanistan — a follower of Farrukhi Sistani, the Ghaznavid court poet of nine centuries earlier — and at the same time among the first to bring the modern, Nimai style into the country’s poetry. Thirty-five volumes of poetry carry his name: a bridge with one foot in the eleventh century and one in the twentieth.',
            fa: 'او چون واپسین شاعران بزرگ کلاسیک فارسی افغانستان به یاد می‌آید — پیرو فرخی سیستانی، شاعر دربار غزنوی نه قرن پیشتر — و در همان حال از نخستین کسانی که سبک نوین نیمایی را وارد شعر کشور کردند. سی‌وپنج جلد شعر نام او را حمل می‌کند: پلی با یک پا در قرن یازدهم و یک پا در قرن بیستم.',
            ps: 'هغه د افغانستان د فارسي د لویو کلاسیکو شاعرانو وروستی ګڼل کېږي — د فرخي سیستاني پیرو، د نهو پېړیو وړاندې د غزنوي دربار شاعر — او په همدې حال کې له لومړیو کسانو څخه چې نیمایی نوې سبک یې د هېواد شعر ته راوړ. پنځه دېرش ټوکه شعر یې نوم وړي: یو پل چې یو پښه یې په یوولسمه پېړۍ او بله په شلمه کې ده.',
          },
        ],
      },
      {
        heading: { en: 'Home at last, 2016', fa: 'سرانجام در خانه، ۲۰۱۶', ps: 'په پای کې په کور کې، ۲۰۱۶' },
        body: [
          {
            en: 'After the 1978 coup he left Afghanistan for the last time and died in exile in Islamabad in 1987. In 2016 his remains were brought home to Afghanistan — the orphan of the Shamali plain, the prisoner of 1944, the ambassador, carried back to the soil his verses never left.',
            fa: 'پس از کودتای ۱۹۷۸ او افغانستان را برای واپسین بار ترک کرد و در ۱۹۸۷ در تبعید در اسلام‌آباد درگذشت. در ۲۰۱۶ پیکرش به افغانستان بازآورده شد — یتیم دشت شمالی، زندانی ۱۹۴۴، سفیر، بازگشته به خاکی که ابیاتش هرگز ترکش نکرده بودند.',
            ps: 'د ۱۹۷۸ له کودتا وروسته یې افغانستان د وروستي ځل لپاره پرېښود او په ۱۹۸۷ کې په اسلام اباد کې په تبعید کې مړ شو. په ۲۰۱۶ کې یې پاتې شوني افغانستان ته راوړل شول — د شمالي دښتې یتیم، د ۱۹۴۴ زنداني، سفیر، بېرته هغې خاورې ته چې بیتونو یې هېڅکله نه وه پرېښې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Khalili (1907–1987; Golha gives 1904, a popular account 1908) was Afghanistan’s foremost 20th-century poet; his remains were returned to Afghanistan in 2016.', fa: 'خلیلی (۱۹۰۷–۱۹۸۷؛ گلها ۱۹۰۴ می‌دهد، یک روایت مشهور ۱۹۰۸) برجسته‌ترین شاعر قرن بیستم افغانستان بود؛ پیکرش در ۲۰۱۶ به افغانستان بازآورده شد.', ps: 'خلیلي (۱۹۰۷–۱۹۸۷؛ ګلها ۱۹۰۴ ورکوي، یو مشهور روایت ۱۹۰۸) د افغانستان د شلمې پېړۍ تر ټولو مخکښ شاعر و؛ پاتې شوني یې په ۲۰۱۶ کې افغانستان ته راوړل شول.' },
        source: 'Khalilullah Khalili — biographical article; Golha archive',
      },
      {
        text: { en: 'He wrote 35 volumes of poetry and was among the first to bring the modern Nimai style to Afghanistan.', fa: 'او ۳۵ جلد شعر نوشت و از نخستین کسانی بود که سبک نوین نیمایی را به افغانستان آورد.', ps: 'هغه ۳۵ ټوکه شعر ولیکل او له لومړیو کسانو څخه و چې نیمایی نوی سبک یې افغانستان ته راوړ.' },
        source: 'Khalilullah Khalili — biographical article',
      },
      {
        text: { en: 'He served as ambassador to Saudi Arabia and Iraq and sat in the 1964 Constitutional Assembly.', fa: 'او سفیر در عربستان سعودی و عراق بود و در مجلس مؤسسان ۱۹۶۴ نشست.', ps: 'هغه په سعودي عربستان او عراق کې سفیر و او د ۱۹۶۴ د اساسي قانون په مجلس کې کېناست.' },
        source: 'Khalilullah Khalili — biographical article; Golha archive',
      },
    ],
    sources: [
      { label: 'Khalilullah Khalili — biographical article', url: 'https://en.wikipedia.org/wiki/Khalilullah_Khalili' },
      { label: 'Golha — Khalilullah Khalili', url: 'https://www.golha.co.uk/en/people/422' },
      { label: 'Samangan University journal — on Khalili’s classical mastery', url: 'https://journal.abhinaya.co.id/index.php/jsgds/article/download/222/82/704' },
    ],
    credits: [
      'Hero image (Istalif, a town of the Shamali plain where the orphaned Khalili studied): TrueblueOZ — CC BY-SA 3.0 — via Wikimedia Commons. No verified free photograph of Khalili himself exists; the photographs show his country, not the man.',
      'Section image (Kabul University students, 1950s): Unknown photographer — Public domain — via Wikimedia Commons.',
    ],
    related: ['farrukhi-sistani', 'rahman-baba', 'zahir-shah'],
  },
  {
    slug: 'nadia-anjuman',
    sections: [
      {
        heading: { en: 'A child poet in Herat', fa: 'شاعری کودک در هرات', ps: 'په هرات کې یوه ماشومه شاعره' },
        body: [
          {
            en: 'Nadia Anjuman was born in Herat on 27 December 1980 and was composing poems from childhood. Her city — the Herat of minarets and tilework, of Jami and Ansari — had carried poets for six hundred years. It would have to carry her in secret.',
            fa: 'نادیا انجمن در ۲۷ دسمبر ۱۹۸۰ در هرات زاده شد و از کودکی شعر می‌سرود. شهرش — هرات مناره‌ها و کاشی‌کاری، هرات جامی و انصاری — ششصد سال شاعران را حمل کرده بود. او را می‌بایست در نهان حمل کند.',
            ps: 'نادیا انجمن د ۱۹۸۰ د ډسمبر پر ۲۷مه په هرات کې وزېږېده او له ماشومتوبه یې شعرونه جوړول. ښار یې — د منارو او کاشي هرات، د جامي او انصاري هرات — شپږ سوه کاله شاعران وړي وو. هغه یې باید په پټه وړي وای.',
          },
        ],
      },
      {
        heading: { en: 'The Golden Needle', fa: 'سوزن طلایی', ps: 'طلایي ستن' },
        body: [
          {
            en: 'In 1995–96 the Taliban took Herat and shut girls’ schooling down. From 1996, Anjuman studied literature in secret in the circle of the Golden Needle Sewing School — a sewing class that was really a school, mentored by Herat University professor Muhammad Ali Rahyab, where the students carried their books hidden under sewing things and met three times a week. Poetry, smuggled under thread.',
            fa: 'در ۱۹۹۵–۹۶ طالبان هرات را گرفتند و مکتب‌های دختران را بستند. از ۱۹۹۶، انجمن ادبیات را در نهان در حلقهٔ مکتب خیاطی «سوزن طلایی» آموخت — صنف خیاطی‌ای که در حقیقت یک مکتب بود، با راهنمایی استاد پوهنتون هرات محمدعلی راحیاب، جایی که شاگردان کتاب‌هایشان را پنهان زیر وسایل خیاطی می‌آوردند و هفته‌ای سه بار گرد می‌آمدند. شعر، قاچاق‌شده زیر نخ.',
            ps: 'په ۱۹۹۵–۹۶ کې طالبانو هرات ونیو او د نجونو ښوونځي یې وتړل. له ۱۹۹۶ څخه، انجمن ادبیات په پټه د «طلایي ستنې» د ګنډلو ښوونځي په حلقه کې زده کړل — د ګنډلو ټولګی چې په حقیقت کې ښوونځی و، د هرات پوهنتون د استاد محمد علي راحیاب په لارښوونه، چېرته چې زده کوونکو خپل کتابونه د ګنډلو د شیانو لاندې پټ راوړل او په اونۍ کې درې ځله راټولېدل. شعر، د تار لاندې قاچاق شوی.',
          },
        ],
      },
      {
        heading: { en: 'Gul-e Dodi — "Flower of Smoke"', fa: 'گل دودی — «گل دود»', ps: 'ګل دودي — «د لوګي ګل»' },
        body: [
          {
            en: 'After 2001 the university door reopened, and she studied Dari literature at Herat University. In 2005 her first collection appeared: Gul-e Dodi, "Flower of Smoke" — read and loved in Afghanistan, Pakistan and Iran. A second volume, Yek Sabad Delhoreh — "An Abundance of Worry" — was in preparation.',
            fa: 'پس از ۲۰۰۱ در پوهنتون دوباره گشوده شد و او ادبیات دری را در پوهنتون هرات خواند. در ۲۰۰۵ نخستین مجموعه‌اش منتشر شد: «گل دودی» — خوانده و دوست‌داشته‌شده در افغانستان، پاکستان و ایران. جلد دومی، «یک سبد دلهره»، در دست تهیه بود.',
            ps: 'له ۲۰۰۱ وروسته د پوهنتون دروازه بیا پرانستل شوه او هغې په هرات پوهنتون کې دري ادبیات ولوستل. په ۲۰۰۵ کې یې لومړۍ ټولګه خپره شوه: «ګل دودي» — په افغانستان، پاکستان او ایران کې لوستل شوې او خوښه شوې. دویم ټوک، «یو سبد ډار»، په چمتووالي کې و.',
          },
        ],
        image: {
          src: worldMedia('nadia-anjuman/s1.webp'),
          credit: P('Alimosavisam', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Herat_Centeral_blue_Mosque_Architecture.jpg'),
          caption: {
            en: 'The blue tilework of Herat’s Friday Mosque today — the mosque of Anjuman’s city.',
            fa: 'کاشی‌کاری آبی مسجد جامع هرات امروز — مسجد شهر انجمن.',
            ps: 'نن د هرات د جامع جومات آبي کاشي — د انجمن د ښار جومات.',
          },
        },
      },
      {
        heading: { en: '4 November 2005 — a contested end', fa: '۴ نومبر ۲۰۰۵ — پایانی مورد مناقشه', ps: 'د ۲۰۰۵ د نوامبر ۴مه — یوه جنجالي پای' },
        body: [
          {
            en: 'On 4 November 2005, Nadia Anjuman died after a beating by her husband. What the law did with that fact is contested in the sources, and this page prints the contest rather than a clean verdict: her husband confessed to beating her and claimed she had poisoned herself; reports said he was convicted; the death was officially ruled a suicide and he was released after one month. The United Nations condemned the killing. Which of those sentences a reader believes, the record itself has never settled.',
            fa: 'در ۴ نومبر ۲۰۰۵، نادیا انجمن پس از ضرب‌وشتم به دست شوهرش درگذشت. این‌که قانون با آن حقیقت چه کرد در منابع مورد مناقشه است و این صفحه آن مناقشه را چاپ می‌کند نه یک حکم پاکیزه را: شوهرش به ضرب‌وشتم او اعتراف کرد و ادعا کرد که او خود را مسموم کرده است؛ گزارش‌ها گفتند او محکوم شد؛ مرگ رسماً خودکشی اعلام شد و او پس از یک ماه آزاد شد. سازمان ملل آن کشتار را محکوم کرد. این‌که خواننده کدام یک از آن جمله‌ها را باور کند، خود سابقه هرگز حلش نکرده است.',
            ps: 'د ۲۰۰۵ د نوامبر پر ۴مه، نادیا انجمن د خپل مېړه له وهلو وروسته مړه شوه. قانون له هغه حقیقت سره څه وکړل په سرچینو کې جنجالي دي او دا پاڼه هغه جنجال چاپوي نه یو پاک حکم: مېړه یې د هغې په وهلو اعتراف وکړ او دعوه یې وکړه چې هغې ځان مسموم کړی و؛ راپورونو وویل هغه محکوم شو؛ مړینه رسماً ځانوژنه اعلان شوه او هغه له یوې میاشتې وروسته خوشې شو. ملګرو ملتونو هغه وژنه وغندله. لوستونکی چې په کومه یوه جمله باور کوي، رېکارډ پخپله هېڅکله نه دی حل کړی.',
          },
        ],
      },
      {
        heading: { en: 'Smoke drifts', fa: 'دود پراکنده می‌شود', ps: 'لوګی خپرېږي' },
        body: [
          {
            en: 'Thousands attended her funeral in Herat. Her poems have since crossed languages — in English they travel as Smoke Drifts, translated by Diana Arterian and Marina Omar — carrying the voice of the sewing-school circle into rooms she never entered.',
            fa: 'هزاران تن در جنازه‌اش در هرات حاضر شدند. شعرهایش از آن پس از زبان‌ها گذشته‌اند — به انگلیسی چون «Smoke Drifts» سفر می‌کنند، ترجمهٔ دیانا آرتریان و مارینا عمر — و صدای حلقهٔ مکتب خیاطی را به اتاق‌هایی می‌برند که او هرگز واردشان نشد.',
            ps: 'زرهاو کسان په هرات کې د هغې په جنازه کې حاضر شول. شعرونه یې له هغه وروسته له ژبو تېر شوي — په انګلیسي کې د «Smoke Drifts» په توګه سفر کوي، د ډیانا آرټریان او مارینا عمر ژباړه — او د ګنډلو ښوونځي د حلقې غږ هغو خونو ته وړي چې هغه هېڅکله ورنننوتله.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'From 1996 Anjuman studied literature in secret in the Golden Needle Sewing School circle, mentored by Professor Muhammad Ali Rahyab.', fa: 'از ۱۹۹۶ انجمن ادبیات را در نهان در حلقهٔ مکتب خیاطی سوزن طلایی آموخت، با راهنمایی استاد محمدعلی راحیاب.', ps: 'له ۱۹۹۶ څخه انجمن ادبیات په پټه د طلایي ستنې د ګنډلو ښوونځي په حلقه کې زده کړل، د استاد محمد علي راحیاب په لارښوونه.' },
        source: 'Center for the Art of Translation; Poetry International',
      },
      {
        text: { en: 'Her first collection, Gul-e Dodi ("Flower of Smoke"), was published in 2005 and read in Afghanistan, Pakistan and Iran.', fa: 'نخستین مجموعه‌اش، «گل دودی»، در ۲۰۰۵ منتشر شد و در افغانستان، پاکستان و ایران خوانده شد.', ps: 'لومړۍ ټولګه یې، «ګل دودي»، په ۲۰۰۵ کې خپره شوه او په افغانستان، پاکستان او ایران کې ولوستل شوه.' },
        source: 'Nadia Anjuman — biographical article',
      },
      {
        text: { en: 'She died on 4 November 2005 after being beaten by her husband; the legal outcome is contested — he confessed to the beating, the death was officially ruled suicide, and he was released after a month.', fa: 'او در ۴ نومبر ۲۰۰۵ پس از ضرب‌وشتم به دست شوهرش درگذشت؛ پیامد حقوقی مورد مناقشه است — او به ضرب‌وشتم اعتراف کرد، مرگ رسماً خودکشی اعلام شد و او پس از یک ماه آزاد شد.', ps: 'هغه د ۲۰۰۵ د نوامبر پر ۴مه د مېړه له وهلو وروسته مړه شوه؛ قانوني پایله جنجالي ده — هغه په وهلو اعتراف وکړ، مړینه رسماً ځانوژنه اعلان شوه او هغه له یوې میاشتې وروسته خوشې شو.' },
        source: 'Nadia Anjuman — biographical article (internally contradictory; the contradiction is the record)',
      },
    ],
    sources: [
      { label: 'Nadia Anjuman — biographical article', url: 'https://en.wikipedia.org/wiki/Nadia_Anjuman' },
      { label: 'Center for the Art of Translation — Nadia Anjuman', url: 'https://www.catranslation.org/person/nadia-anjuman/' },
      { label: 'Poetry International — Smoke Drifts review', url: 'https://poetryinternationalonline.com/new-translations-from-the-persian-polish-and-greek/' },
    ],
    credits: [
      'Hero image (tile ornament of Herat’s Friday Mosque, photographed 1933–34): Robert Byron — Public domain — via Wikimedia Commons. No verified free photograph of Nadia Anjuman exists; the photographs show her city.',
      'Section image (Herat Friday Mosque tilework today): Alimosavisam — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['rabia-balkhi', 'soraya-tarzi', 'herat-friday-mosque'],
  },
  {
    slug: 'ahmad-sarmast',
    sections: [
      {
        heading: { en: 'A musician’s son', fa: 'پسر یک موسیقی‌دان', ps: 'د یوه موسیقار زوی' },
        body: [
          {
            en: 'Ahmad Sarmast grew up in Kabul in a house of music: his father, Ustad Salim Sarmast, was a composer and conductor, and the boy studied at Kabul’s vocational music school. Then the country’s music began to be silenced, and the musician’s road led out.',
            fa: 'احمد سرمست در کابل در خانه‌ای از موسیقی بزرگ شد: پدرش، استاد سلیم سرمست، آهنگساز و رهبر ارکستر بود و آن پسر در مکتب مسلکی موسیقی کابل درس خواند. سپس موسیقی کشور آغاز به خاموش‌شدن کرد و راه آن موسیقی‌دان به بیرون کشید.',
            ps: 'احمد سرمست په کابل کې د موسیقۍ په کور کې لوی شو: پلار یې، استاد سلیم سرمست، کمپوزر او د ارکستر مشر و او هلک د کابل د موسیقۍ په مسلکي ښوونځي کې زده کړه وکړه. بیا د هېواد موسیقي په خاموشېدو شوه او د هغه موسیقار لاره بهر ته ووتله.',
          },
        ],
      },
      {
        heading: { en: 'Moscow, then Melbourne', fa: 'مسکو، سپس ملبورن', ps: 'مسکو، بیا میلبورن' },
        body: [
          {
            en: 'He took bachelor’s and master’s degrees at the Moscow Conservatory. Exile brought the family to Australia, and at Monash University in 2005 he earned a PhD in music — Monash records him as the first Afghan ever to receive such a degree.',
            fa: 'او درجه‌های لیسانس و ماستری را در کنسرواتوار مسکو گرفت. تبعید خانواده را به آسترالیا آورد و در پوهنتون موناش در ۲۰۰۵ او دکتری موسیقی گرفت — موناش او را نخستین افغان می‌داند که چنان درجه‌ای گرفته است.',
            ps: 'هغه په مسکو کنسرواتوار کې لیسانس او ماسټري واخیستې. تبعید کورنۍ استرالیا ته راوړه او په موناش پوهنتون کې په ۲۰۰۵ کې یې په موسیقۍ کې دوکتورا واخیسته — موناش هغه لومړی افغان ګڼي چې داسې درجه یې اخیستې ده.',
          },
        ],
      },
      {
        heading: { en: 'The plan, 2006', fa: 'نقشه، ۲۰۰۶', ps: 'پلان، ۲۰۰۶' },
        body: [
          {
            en: 'In 2006 he put the plan in writing — the Revival of Afghan Music (ROAM): a school in Kabul teaching Afghan and Western music side by side. He returned to Kabul in April 2008, and the school was built from the music department of the School of Fine Arts.',
            fa: 'در ۲۰۰۶ او نقشه را مکتوب کرد — احیای موسیقی افغانستان (ROAM): مکتبی در کابل که موسیقی افغان و غربی را پهلو به پهلو بیاموزد. او در اپریل ۲۰۰۸ به کابل بازگشت و آن مکتب از بخش موسیقی مکتب هنرهای زیبا ساخته شد.',
            ps: 'په ۲۰۰۶ کې یې پلان ولیکه — د افغان موسیقۍ بیا راژوندي کول (ROAM): په کابل کې یو ښوونځی چې افغان او لوېدیځه موسیقي څنګ پر څنګ وښيي. هغه د ۲۰۰۸ په اپریل کې کابل ته ستون شو او هغه ښوونځی د ښکلو هنرونو د ښوونځي د موسیقۍ له څانګې جوړ شو.',
          },
        ],
      },
      {
        heading: { en: 'ANIM opens', fa: 'انستیتوت ملی موسیقی گشوده می‌شود', ps: 'د موسیقۍ ملي انسټیټیوټ پرانستل کېږي' },
        body: [
          {
            en: 'The Afghanistan National Institute of Music was inaugurated in Kabul in June 2010 — the Royal Philharmonic Society’s date; Monash dates the school’s opening to 2008, and both are printed here because both stand in the sources. Its first students were the children who needed it most: disadvantaged children, orphans and street-working children, given instruments, teachers and a stage.',
            fa: 'انستیتوت ملی موسیقی افغانستان در جون ۲۰۱۰ در کابل افتتاح شد — تاریخ انجمن سلطنتی فیلارمونیک؛ موناش گشایش مکتب را ۲۰۰۸ می‌داند و هر دو اینجا چاپ می‌شوند چون هر دو در منابع ایستاده‌اند. نخستین شاگردانش کودکانی بودند که بیش از همه به آن نیاز داشتند: کودکان محروم، یتیمان و کودکان کارگر خیابانی، که ساز، استاد و صحنه به دست آوردند.',
            ps: 'د افغانستان د موسیقۍ ملي انسټیټیوټ په ۲۰۱۰ د جون کې په کابل کې پرانستل شو — د شاهي فیلارمونیک ټولنې نېټه؛ موناش د ښوونځي پرانستل ۲۰۰۸ ګڼي، او دواړه دلته چاپېږي ځکه دواړه په سرچینو کې ولاړ دي. لومړي زده کوونکي یې هغه ماشومان وو چې تر ټولو ډېر ورته اړتیا درلوده: بې وسه ماشومان، یتیمان او د سړک کارګر ماشومان، چې سازونه، ښوونکي او سټېج یې ترلاسه کړل.',
          },
          {
            en: 'The school’s young musicians carried Kabul’s music abroad — in February 2013 its students were in Washington, where the US Secretary of State, John Kerry, came to meet them.',
            fa: 'موسیقی‌دانان جوان آن مکتب موسیقی کابل را به بیرون بردند — در فبروری ۲۰۱۳ شاگردانش در واشنگتن بودند، جایی که وزیر خارجهٔ امریکا، جان کری، به دیدارشان آمد.',
            ps: 'د ښوونځي ځوانو موسیقارانو د کابل موسیقي بهر ته یوړه — په ۲۰۱۳ فبروري کې یې زده کوونکي په واشنګټن کې وو، چېرته چې د امریکا د بهرنیو چارو وزیر، جان کیري، د هغوی لیدو ته راغی.',
          },
        ],
      },
      {
        heading: { en: 'The bombing, the prize, the rescue', fa: 'بمب‌گذاری، جایزه، نجات', ps: 'بمب، جایزه، ژغورنه' },
        body: [
          {
            en: 'On 11 December 2014 a suicide attack struck an ANIM ensemble concert and perforated both of Sarmast’s eardrums. He returned to the school. In 2018 the Polar Music Prize was awarded to ANIM and to Sarmast as its founder-director. And after August 2021, when the music was silenced again, he worked with an international coalition to bring the school’s 273 members out of the country — ANIM was re-established in Portugal, its students together, its instruments unpacked in a safer room.',
            fa: 'در ۱۱ دسمبر ۲۰۱۴ یک حملهٔ انتحاری کنسرت گروه انستیتوت را زد و هر دو پردهٔ گوش سرمست را سوراخ کرد. او به مکتب بازگشت. در ۲۰۱۸ جایزهٔ موسیقی پولار به انستیتوت و به سرمست چون بنیان‌گذار و مدیرش داده شد. و پس از اگست ۲۰۲۱، وقتی موسیقی دوباره خاموش شد، او با یک ائتلاف بین‌المللی کار کرد تا ۲۷۳ عضو مکتب را از کشور بیرون بیاورد — انستیتوت در پرتگال دوباره برپا شد، شاگردانش با هم، سازهایش در اتاقی امن‌تر گشوده.',
            ps: 'د ۲۰۱۴ د ډسمبر پر ۱۱مه یوه ځانمرګي برید د انسټیټیوټ د ډلې کنسرت وواهه او د سرمست دواړه د غوږ پردې یې سوري کړې. هغه ښوونځي ته ستون شو. په ۲۰۱۸ کې د پولار موسیقۍ جایزه انسټیټیوټ او سرمست ته د هغه د بنسټ اېښودونکي او مدیر په توګه ورکړل شوه. او د ۲۰۲۱ له اګست وروسته، کله چې موسیقي بیا خاموشه شوه، هغه له یوه نړیوال ائتلاف سره کار وکړ چې د ښوونځي ۲۷۳ غړي له هېواده وباسي — انسټیټیوټ په پرتګال کې بیا جوړ شو، زده کوونکي یې سره یوځای، سازونه یې په یوه خوندي خونه کې پرانستل شوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Sarmast earned his music PhD at Monash University in 2005 — the first Afghan to receive such a degree, Monash records.', fa: 'سرمست دکتری موسیقی‌اش را در پوهنتون موناش در ۲۰۰۵ گرفت — نخستین افغان که چنان درجه‌ای گرفت، چنان‌که موناش ثبت کرده است.', ps: 'سرمست خپله د موسیقۍ دوکتورا په ۲۰۰۵ کې په موناش پوهنتون کې واخیسته — لومړی افغان چې داسې درجه یې واخیسته، لکه څنګه چې موناش ثبت کړې ده.' },
        source: 'Monash University — alumni profile',
      },
      {
        text: { en: 'The Afghanistan National Institute of Music was inaugurated in Kabul in June 2010; Monash dates the school’s opening to 2008.', fa: 'انستیتوت ملی موسیقی افغانستان در جون ۲۰۱۰ در کابل افتتاح شد؛ موناش گشایش مکتب را ۲۰۰۸ می‌داند.', ps: 'د افغانستان د موسیقۍ ملي انسټیټیوټ په ۲۰۱۰ د جون کې په کابل کې پرانستل شو؛ موناش د ښوونځي پرانستل ۲۰۰۸ ګڼي.' },
        source: 'Royal Philharmonic Society; Monash University',
      },
      {
        text: { en: 'In 2018 the Polar Music Prize was awarded to ANIM and to Sarmast, its founder-director; after 2021 the school’s 273 members were brought out and ANIM re-established in Portugal.', fa: 'در ۲۰۱۸ جایزهٔ موسیقی پولار به انستیتوت و به سرمست، بنیان‌گذار و مدیرش، داده شد؛ پس از ۲۰۲۱ هر ۲۷۳ عضو مکتب بیرون آورده شدند و انستیتوت در پرتگال دوباره برپا شد.', ps: 'په ۲۰۱۸ کې د پولار موسیقۍ جایزه انسټیټیوټ او سرمست، د هغه بنسټ اېښودونکي او مدیر، ته ورکړل شوه؛ له ۲۰۲۱ وروسته د ښوونځي ۲۷۳ غړي وایستل شول او انسټیټیوټ په پرتګال کې بیا جوړ شو.' },
        source: 'Polar Music Prize wording via biographical article; World Justice Project',
      },
    ],
    sources: [
      { label: 'Monash University — Ahmad Sarmast, alumni profile', url: 'https://www.monash.edu/arts/alumni/our-alumni/meet-our-alumni/ahmad-sarmast' },
      { label: 'Royal Philharmonic Society — Ahmad Sarmast', url: 'https://royalphilharmonicsociety.org.uk/awards/honorary/sarmast' },
      { label: 'World Justice Project — Ahmad Sarmast', url: 'https://worldjusticeproject.org/world-justice-forum-2022/ahmad-sarmast' },
    ],
    credits: [
      'Hero image (students of the Afghanistan National Institute of Music with US Secretary of State John Kerry, Washington, February 2013): U.S. Department of State — Public domain — via Wikimedia Commons. No verified free photograph of Ahmad Sarmast himself exists; the photograph shows his school’s students.',
    ],
    related: ['negin-khpalwak', 'ustad-mahwash', 'ustad-sarahang'],
  },
  {
    slug: 'negin-khpalwak',
    sections: [
      {
        heading: { en: 'Kunar to Kabul', fa: 'از کنر تا کابل', ps: 'له کونړه تر کابله' },
        body: [
          {
            en: 'Negin Khpalwak was born in 1997 in Kunar province — her name is also printed Khpolwak — and she applied to the Afghanistan National Institute of Music in Kabul having never seen a girl play music in Afghanistan. Her own account of that beginning, told to The New Humanitarian, is the spine of this page: she went to the school anyway.',
            fa: 'نگین خپلواک در ۱۹۹۷ در ولایت کنر زاده شد — نامش خپلواک نیز چاپ می‌شود — و او به انستیتوت ملی موسیقی افغانستان در کابل درخواست داد در حالی که هرگز دختری را در حال نواختن موسیقی در افغانستان ندیده بود. روایت خودش از آن آغاز، گفته‌شده به «نیو هیومانیتارین»، ستون این صفحه است: او با آن هم به مکتب رفت.',
            ps: 'نګین خپلواک په ۱۹۹۷ کې د کونړ په ولایت کې وزېږېده — نوم یې خپلواک هم چاپېږي — او هغې د افغانستان د موسیقۍ ملي انسټیټیوټ ته په کابل کې غوښتنلیک ورکړ په داسې حال کې چې هېڅکله یې کومه نجلۍ په افغانستان کې په موسیقۍ غږولو نه وه لیدلې. د هغه پیل خپل روایت یې، «نیو هیومانیټرین» ته ویل شوی، د دې پاڼې ملا ده: هغه بیا هم ښوونځي ته لاړه.',
          },
        ],
      },
      {
        heading: { en: 'The family’s answer', fa: 'پاسخ خانواده', ps: 'د کورنۍ ځواب' },
        body: [
          {
            en: 'Her uncles told her she had shamed the family. Threats and intimidation followed her decision to go public with her music. She conducted anyway — the threats are part of her record because she refused to let them be the end of it.',
            fa: 'کاکاهایش به او گفتند که خانواده را شرمسار کرده است. تهدید و ارعاب تصمیم او را به آشکار نواختن موسیقی دنبال کرد. او با آن هم رهبری کرد — تهدیدها بخشی از سابقهٔ اوست چون او نپذیرفت که پایان کارش باشند.',
            ps: 'ترونو یې ورته وویل چې کورنۍ یې شرمولې ده. ګواښونو او وېرولو د هغې هغه پرېکړه تعقیب کړه چې موسیقي په ښکاره وغږوي. هغې بیا هم رهبري وکړه — ګواښونه د هغې د رېکارډ برخه دي ځکه هغې ونه منله چې د هغې پای وي.',
          },
        ],
      },
      {
        heading: { en: 'Zohra — the first baton', fa: 'زهره — نخستین چوب رهبری', ps: 'زهره — لومړی ډنډه' },
        body: [
          {
            en: 'At ANIM she rose to conduct Zohra, the institute’s all-female orchestra — and became Afghanistan’s first female conductor. The baton had waited a long time for a hand like hers; no woman in the country’s history had held it before an orchestra before.',
            fa: 'در انستیتوت او به رهبری «زهره»، ارکستر تمام‌زن انستیتوت، رسید — و نخستین رهبر ارکستر زن افغانستان شد. چوب رهبری مدت‌ها در انتظار دستی چون دست او بود؛ هیچ زنی در تاریخ کشور پیش از آن آن را پیش ارکستری نگرفته بود.',
            ps: 'په انسټیټیوټ کې هغه د «زهره»، د انسټیټیوټ د ټولو ښځو ارکستر، رهبرۍ ته ورسېده — او د افغانستان لومړۍ ښځینه کنډکټره شوه. ډنډه ډېر وخت د هغې په څېر لاس ته منتظره وه؛ د هېواد په تاریخ کې هېڅ ښځې تر هغې وړاندې د ارکستر په وړاندې نه وه نیولې.',
          },
        ],
      },
      {
        heading: { en: 'Davos, 2017', fa: 'داووس، ۲۰۱۷', ps: 'ډاووس، ۲۰۱۷' },
        body: [
          {
            en: 'In January–February 2017, Zohra performed at the World Economic Forum in Davos. The Forum’s own words: "At just 19, Negin is Afghanistan’s first female orchestra conductor… leading the Zohra Orchestra, an ensemble of 35 women." Nineteen years old, from Kunar, in front of the world’s presidents and bankers — conducting.',
            fa: 'در جنوری–فبروری ۲۰۱۷، زهره در مجمع جهانی اقتصاد در داووس اجرا کرد. سخن خود مجمع: «در تنها ۱۹ سالگی، نگین نخستین رهبر ارکستر زن افغانستان است… رهبر ارکستر زهره، گروهی از ۳۵ زن.» نوزده‌ساله، از کنر، در برابر رئیس‌جمهورها و بانکداران جهان — در حال رهبری.',
            ps: 'په ۲۰۱۷ جنوري–فبروري کې، زهره په ډاووس کې د نړیوال اقتصادي فورم کې اجرا وکړه. د فورم خپلې خبرې: «یوازې په ۱۹ کلنۍ کې، نګین د افغانستان لومړۍ ښځینه ارکستر کنډکټره ده… د زهره ارکستر رهبري کوي، د ۳۵ ښځو ډله.» نولس کلنه، له کونړه، د نړۍ د ولسمشرانو او بانکدارانو په وړاندې — رهبري کوي.',
          },
        ],
      },
      {
        heading: { en: 'Her stated goal', fa: 'هدف اعلام‌شده‌اش', ps: 'د هغې اعلان شوی هدف' },
        body: [
          {
            en: 'In 2017 she said what she wanted: to study abroad, then come home and conduct the national orchestra. This page prints that as what it is — a young conductor’s stated intention in 2017, spoken at the height of Zohra’s fame. Where she is now, this library does not claim to know.',
            fa: 'در ۲۰۱۷ او گفت چه می‌خواهد: در بیرون درس بخواند، سپس به خانه بازگردد و ارکستر ملی را رهبری کند. این صفحه آن را همان‌طور چاپ می‌کند که هست — قصد اعلام‌شدهٔ یک رهبر جوان در ۲۰۱۷، گفته‌شده در اوج شهرت زهره. این‌که او اکنون کجاست، این کتابخانه ادعای دانستنش را ندارد.',
            ps: 'په ۲۰۱۷ کې هغې وویل څه غواړي: بهر زده کړه وکړي، بیا کور ته راستنه شي او ملي ارکستر رهبري کړي. دا پاڼه هغه هماغسې چاپوي لکه څنګه چې دی — په ۲۰۱۷ کې د یوې ځوانې کنډکټرې اعلان شوی نیت، د زهره د شهرت په اوج کې ویل شوی. هغه اوس چېرته ده، دا کتابتون یې د پوهېدو دعوه نه کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Khpalwak, born 1997 in Kunar, conducts Zohra — the first all-female orchestra in Afghanistan, formed at ANIM.', fa: 'خپلواک، زادهٔ ۱۹۹۷ در کنر، زهره را رهبری می‌کند — نخستین ارکستر تمام‌زن در افغانستان، ساخته‌شده در انستیتوت ملی موسیقی.', ps: 'خپلواک، په ۱۹۹۷ کې په کونړ کې زېږېدلې، زهره رهبري کوي — په افغانستان کې لومړی د ټولو ښځو ارکستر، په ملي انسټیټیوټ کې جوړ شوی.' },
        source: 'Negin Khpalwak — biographical article',
      },
      {
        text: { en: '"At just 19, Negin is Afghanistan’s first female orchestra conductor… leading the Zohra Orchestra, an ensemble of 35 women."', fa: '«در تنها ۱۹ سالگی، نگین نخستین رهبر ارکستر زن افغانستان است… رهبر ارکستر زهره، گروهی از ۳۵ زن.»', ps: '«یوازې په ۱۹ کلنۍ کې، نګین د افغانستان لومړۍ ښځینه ارکستر کنډکټره ده… د زهره ارکستر رهبري کوي، د ۳۵ ښځو ډله.»' },
        source: 'World Economic Forum — Davos 2017',
      },
      {
        text: { en: 'Her uncles told her she had shamed the family, and threats followed her going public — her own account.', fa: 'کاکاهایش به او گفتند خانواده را شرمسار کرده است و تهدیدها آشکار شدنش را دنبال کردند — روایت خودش.', ps: 'ترونو یې ورته وویل کورنۍ یې شرمولې ده، او ګواښونو یې ښکاره کېدل تعقیب کړل — خپل روایت یې.' },
        source: 'The New Humanitarian — Women & Girls, 2017',
      },
    ],
    sources: [
      { label: 'Negin Khpalwak — biographical article', url: 'https://en.wikipedia.org/wiki/Negin_Khpalwak' },
      { label: 'World Economic Forum — Davos 2017 participants', url: 'https://www.weforum.org/stories/leadership/davos-2017-participants-restore-faith-future' },
      { label: 'The New Humanitarian — Afghanistan’s first female conductor', url: 'https://deeply.thenewhumanitarian.org/womenandgirls/community/2017/04/18/afghanistans-first-female-conductor-braves-death-threats-to-make-music' },
    ],
    credits: [
      'Hero portrait (Negin Khpalwak, December 2016): Freshta Ghani — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['ahmad-sarmast', 'ustad-mahwash', 'afghan-dreamers'],
  },
  {
    slug: 'afghan-dreamers',
    sections: [
      {
        heading: { en: 'A team is chosen in Herat', fa: 'تیمی در هرات برگزیده می‌شود', ps: 'په هرات کې یو ټیم ټاکل کېږي' },
        body: [
          {
            en: 'In January 2017, Roya Mahboob’s Digital Citizen Fund in Herat signed on to field a team for the first FIRST Global Challenge — the world championship of high-school robotics. Six girls were selected from applicants across three Herat high schools. Their captain was Fatemah Qaderyan. None of them had touched robotics before.',
            fa: 'در جنوری ۲۰۱۷، صندوق شهروند دیجیتال رؤیا محبوب در هرات پذیرفت که تیمی برای نخستین چالش جهانی FIRST بفرستد — قهرمانی جهان رباتیک مکتب‌های عالی. شش دختر از میان متقاضیان سه مکتب عالی هرات برگزیده شدند. کاپیتان‌شان فاطمه قادریان بود. هیچ‌کدام پیش از آن رباتیک را لمس نکرده بودند.',
            ps: 'په ۲۰۱۷ جنوري کې، په هرات کې د رویا محبوب ډیجیټل سټیزن فنډ ومنله چې د لومړي FIRST ګلوبل چلنج لپاره ټیم ولېږي — د عالي ښوونځیو د روباټیک نړیوال اتلولي. شپږ نجونې د هرات د درېیو عالي ښوونځیو له غوښتونکو څخه وټاکل شوې. کپټانه یې فاطمه قادریان وه. هېڅ یوې یې تر هغه وړاندې روباټیک نه و لمس کړی.',
          },
        ],
      },
      {
        heading: { en: 'The kit in customs, the visas refused', fa: 'کیت در گمرک، ویزاها ردشده', ps: 'کېټ په ګمرک کې، ویزې رد شوې' },
        body: [
          {
            en: 'Their robot kit was held in customs for two months, so the machine other teams practised on for a season reached Herat late and unfamiliar. Then the door closed twice: twice the girls travelled 800 kilometres to the US Embassy in Kabul to ask for visas, and twice they were denied. Teams from other countries were already packing. The Herat six had a robot, a captain, and no way to reach the contest.',
            fa: 'کیت ربات‌شان دو ماه در گمرک ماند، پس ماشینی که تیم‌های دیگر یک فصل بر آن تمرین کرده بودند دیر و ناآشنا به هرات رسید. سپس در دو بار بسته شد: دو بار دختران ۸۰۰ کیلومتر تا سفارت امریکا در کابل سفر کردند تا ویزا بخواهند و دو بار رد شدند. تیم‌های کشورهای دیگر از پیش چمدان می‌بستند. شش دختر هرات یک ربات، یک کاپیتان، و هیچ راهی برای رسیدن به مسابقه داشتند.',
            ps: 'د روباټ کېټ یې دوه میاشتې په ګمرک کې پاتې شو، نو هغه ماشین چې نورو ټیمونو یو فصل پرې تمرین کړی و ناوخته او ناآشنا هرات ته ورسېد. بیا دروازه دوه ځله وتړل شوه: دوه ځله نجونو ۸۰۰ کیلومتره د کابل امریکایي سفارت ته سفر وکړ چې ویزې وغواړي او دوه ځله رد شوې. د نورو هېوادونو ټیمونو له مخکې بکسونه تړل. د هرات شپږو یو روباټ، یوه کپټانه، او سیالۍ ته د رسېدو هېڅ لاره نه درلوده.',
          },
        ],
      },
      {
        heading: { en: '"Where there is a will, there is a way"', fa: '«جایی که اراده هست، راهی هست»', ps: '«چېرته چې اراده وي، لاره وي»' },
        body: [
          {
            en: 'The captain’s words — quoted by FIRST Global itself — became the team’s flag: "Where there is a will, there is a way." The girls took their case to the world’s media. And on 12 July 2017, three days before the competition opened, the door opened: the team was granted entry to the United States.',
            fa: 'سخن کاپیتان — نقل‌شده توسط خود FIRST Global — پرچم تیم شد: «جایی که اراده هست، راهی هست.» دختران پرونده‌شان را به رسانه‌های جهان بردند. و در ۱۲ جولای ۲۰۱۷، سه روز پیش از گشایش مسابقه، در گشوده شد: به تیم اجازهٔ ورود به ایالات متحده داده شد.',
            ps: 'د کپټانې خبرې — پخپله د FIRST Global له خوا نقل شوې — د ټیم بیرغ شوې: «چېرته چې اراده وي، لاره وي.» نجونو خپله قضیه د نړۍ رسنیو ته یوړه. او د ۲۰۱۷ د جولای پر ۱۲مه، له سیالۍ درې ورځې وړاندې، دروازه پرانستل شوه: ټیم ته امریکا ته د ننوتلو اجازه ورکړل شوه.',
          },
        ],
        image: {
          src: worldMedia('afghan-dreamers/s1.webp'),
          credit: P('Kimberly Lamb (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Young_Afghan_girls_inside_the_classroom_of_Aliabad_School-2012.jpg'),
          caption: {
            en: 'Afghan schoolgirls in a classroom, 2012 — the generation the Dreamers came from.',
            fa: 'دختران مکتب افغان در یک صنف، ۲۰۱۲ — نسلی که رؤیاپردازان از آن آمدند.',
            ps: 'په ۲۰۱۲ کې په یوه ټولګي کې افغان ښوونځي نجونې — هغه نسل چې ډریمرز ترې راغلل.',
          },
        },
      },
      {
        heading: { en: 'Washington: the silver medal', fa: 'واشنگتن: مدال نقره', ps: 'واشنګټن: د سپینو زرو مډال' },
        body: [
          {
            en: 'In Washington they ranked 114th of 163 teams — and won the silver medal of the Rajaâ Cherkaoui El Moursli Award for Courageous Achievement, the prize the games keep for courage. The ranking measured a robot built late from a late kit. The medal measured something the ranking could not.',
            fa: 'در واشنگتن آنان از میان ۱۶۳ تیم رتبهٔ ۱۱۴ را گرفتند — و مدال نقرهٔ جایزهٔ شجاعت رجا شرکاوی المورسلی را بردند، جایزه‌ای که بازی‌ها برای شجاعت نگه می‌دارد. رتبه رباتی را سنجید که دیر از کیتی دیررسیده ساخته شده بود. مدال چیزی را سنجید که رتبه نمی‌توانست.',
            ps: 'په واشنګټن کې دوی له ۱۶۳ ټیمونو څخه ۱۱۴م شول — او د رجا شرکاوي المورسلي د زړورتیا جایزې د سپینو زرو مډال یې وګاټه، هغه جایزه چې لوبې یې زړورتیا ته ساتي. رتبې هغه روباټ اندازه کړ چې ناوخته له ناوخته کېټ څخه جوړ شوی و. مډال هغه څه اندازه کړل چې رتبه یې نه شوی کولی.',
          },
        ],
      },
      {
        heading: { en: 'After — and the shadow', fa: 'پس از آن — و سایه', ps: 'له هغه وروسته — او سیوری' },
        body: [
          {
            en: 'The team went on to compete in Estonia — where they later took a first place at Robotex — in Poland and in Canada, and to address world leaders. In Oslo, Fatemah said of children in conflict zones that they "are told that their dreams will only remain dreams." Their story has been retold in the documentary Afghan Dreamers (2023) and the film Rule Breakers (2025).',
            fa: 'آن تیم به رقابت در استونیا — جایی که بعداً در روبوتکس مقام اول گرفتند — در پولند و در کانادا رفت و در برابر رهبران جهان سخن گفت. در اسلو، فاطمه دربارهٔ کودکان مناطق جنگی گفت که به آنان «گفته می‌شود رؤیاهایشان تنها رؤیا خواهند ماند.» داستان‌شان در مستند «رؤیاپردازان افغان» (۲۰۲۳) و فیلم «قانون‌شکنان» (۲۰۲۵) بازگو شده است.',
            ps: 'هغه ټیم په اسټونیا کې سیالۍ ته لاړ — چېرته چې وروسته یې په روبوټېکس سیالۍ کې لومړی ځای واخیست — په پولنډ او کاناډا کې، او د نړۍ د مشرانو په وړاندې یې خبرې وکړې. په اوسلو کې، فاطمې د جګړې په سیمو کې د ماشومانو په اړه وویل چې هغوی ته «ویل کېږي خوبونه به یې یوازې خوبونه پاتې شي.» کیسه یې په مستند «افغان ډریمرز» (۲۰۲۳) او فلم «رول بریکرز» (۲۰۲۵) کې بیا ویل شوې ده.',
          },
          {
            en: 'One week after the team’s return home, Fatemah’s father, Mohammad Asif Qaderyan, was killed in a suicide bombing in Herat — recorded on the team’s biographical page and reported by Al Jazeera. The courage the medal named was not a metaphor, and neither was its price.',
            fa: 'یک هفته پس از بازگشت تیم به خانه، پدر فاطمه، محمدآصف قادریان، در یک بمب‌گذاری انتحاری در هرات کشته شد — ثبت‌شده در صفحهٔ زندگی‌نامهٔ تیم و گزارش‌شده توسط الجزیره. شجاعتی که مدال نامید استعاره نبود، و بهایش نیز نبود.',
            ps: 'کور ته د ټیم له راستنېدو یوه اونۍ وروسته، د فاطمې پلار، محمد اصف قادریان، په هرات کې په یوه ځانمرګي برید کې ووژل شو — د ټیم په ژوندلیک پاڼه کې ثبت شوی او د الجزیرې له خوا راپور شوی. هغه زړورتیا چې مډال ونوموله استعاره نه وه، او بیه یې هم نه وه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Six girls from three Herat high schools formed the 2017 team; their robot kit was held in customs for two months.', fa: 'شش دختر از سه مکتب عالی هرات تیم ۲۰۱۷ را ساختند؛ کیت ربات‌شان دو ماه در گمرک ماند.', ps: 'د هرات د درېیو عالي ښوونځیو شپږو نجونو د ۲۰۱۷ ټیم جوړ کړ؛ د روباټ کېټ یې دوه میاشتې په ګمرک کې پاتې شو.' },
        source: 'FIRST Global — the Afghan Dreamers’ team history',
      },
      {
        text: { en: 'Twice denied US visas after two journeys to Kabul, the team was granted entry on 12 July 2017, three days before the competition.', fa: 'دو بار پس از دو سفر به کابل ویزایشان رد شد؛ تیم در ۱۲ جولای ۲۰۱۷، سه روز پیش از مسابقه، اجازهٔ ورود گرفت.', ps: 'کابل ته له دوو سفرونو وروسته دوه ځله یې ویزې رد شوې؛ ټیم د ۲۰۱۷ د جولای پر ۱۲مه، له سیالۍ درې ورځې وړاندې، د ننوتلو اجازه ترلاسه کړه.' },
        source: 'FIRST Global — the Afghan Dreamers’ team history',
      },
      {
        text: { en: 'In Washington the team won the silver medal of the Rajaâ Cherkaoui El Moursli Award for Courageous Achievement.', fa: 'در واشنگتن تیم مدال نقرهٔ جایزهٔ شجاعت رجا شرکاوی المورسلی را برد.', ps: 'په واشنګټن کې ټیم د رجا شرکاوي المورسلي د زړورتیا جایزې د سپینو زرو مډال وګاټه.' },
        source: 'FIRST Global; Oslo Freedom Forum',
      },
    ],
    sources: [
      { label: 'FIRST Global — Afghan Dreamers: the team’s own history', url: 'https://first.global/afghan-dreamers-girls-robotics-team-rule-breakers/' },
      { label: 'Oslo Freedom Forum — Fatemah Qaderyan and the Afghan Dreamers', url: 'https://oslofreedomforum.com/talk/the-afghan-dreamers/' },
      { label: 'Al Jazeera — father of robotics team member killed in Herat attack (2017)', url: 'https://www.aljazeera.com/news/2017/8/3/father-of-robotics-team-member-killed-in-herat-attack' },
    ],
    credits: [
      'Hero image (schoolgirls in a Herat classroom, 2009): Laura K. Smith (U.S. Air Force) — CC BY 2.0 — via Wikimedia Commons. No free photograph of the Dreamers themselves exists — FIRST Global’s photographs are the organisation’s own; the photographs here show the team’s city and generation.',
      'Section image (schoolgirls in a classroom, 2012): Kimberly Lamb (U.S. Army) — Public domain — via Wikimedia Commons.',
    ],
    related: ['roya-mahboob', 'negin-khpalwak', 'habiba-sarabi'],
  },
  {
    slug: 'roya-mahboob',
    sections: [
      {
        heading: { en: 'Herat, 2010: a company of her own', fa: 'هرات، ۲۰۱۰: شرکتی از آن خودش', ps: 'هرات، ۲۰۱۰: د هغې خپل شرکت' },
        body: [
          {
            en: 'In 2010, in Herat, Roya Mahboob founded the Afghan Citadel Software Company with two classmates from Herat University. The biographical record puts the founding investment at $20,000 — printed here as that record gives it. A software company, in Herat, founded by a woman: each of those words was an argument in 2010.',
            fa: 'در ۲۰۱۰، در هرات، رؤیا محبوب شرکت نرم‌افزار افغان سیتادل را با دو هم‌صنفی از پوهنتون هرات بنیاد نهاد. سابقهٔ زندگی‌نامه سرمایهٔ بنیاد را ۲۰٬۰۰۰ دالر می‌گذارد — اینجا چنان چاپ می‌شود که آن سابقه می‌دهد. یک شرکت نرم‌افزار، در هرات، بنیان‌گذاشته‌شده توسط یک زن: هر یک از آن واژه‌ها در ۲۰۱۰ یک استدلال بود.',
            ps: 'په ۲۰۱۰ کې، په هرات کې، رویا محبوب د افغان سټاډل سافټویر شرکت د هرات پوهنتون له دوو ټولګیوالو سره بنسټ کېښوده. ژوندلیک رېکارډ د بنسټ پانګه ۲۰٬۰۰۰ ډالره ږدي — دلته هماغسې چاپېږي لکه هغه رېکارډ چې ورکوي. یو سافټویر شرکت، په هرات کې، د یوې ښځې له خوا بنسټ شو: د هغو ټکو هر یو په ۲۰۱۰ کې یو دلیل و.',
          },
        ],
      },
      {
        heading: { en: 'The first tech CEO', fa: 'نخستین مدیرعامل فناوری', ps: 'لومړۍ ټېک اجرایي مشره' },
        body: [
          {
            en: 'Her own organisation, the Digital Citizen Fund, names her plainly: "Afghanistan’s first female tech CEO." She became known as one of the first women to run a technology company in the country — and she spent the standing it gave her on other people’s daughters.',
            fa: 'سازمان خودش، صندوق شهروند دیجیتال، او را روشن می‌نامد: «نخستین مدیرعامل زن فناوری افغانستان.» او چون یکی از نخستین زنانی شناخته شد که در کشور یک شرکت فناوری را می‌گرداند — و آن جایگاهی را که به او داد بر دختران دیگران خرج کرد.',
            ps: 'خپل سازمان یې، ډیجیټل سټیزن فنډ، هغه روښانه بولي: «د افغانستان لومړۍ ښځینه ټېک اجرایي مشره.» هغه د لومړیو ښځو څخه وپېژندل شوه چې په هېواد کې یې ټکنالوژۍ شرکت چلاوه — او هغه مقام چې ورکړل شو د نورو په لوڼو یې ولګاوه.',
          },
        ],
      },
      {
        heading: { en: 'Classrooms wired for girls', fa: 'صنف‌هایی سیم‌کشی‌شده برای دختران', ps: 'نجونو ته سمبال ټولګي' },
        body: [
          {
            en: 'In 2012 she established the Digital Citizen Fund, a non-profit to raise Afghan women’s technological and financial literacy, and it began building internet classrooms in high schools — rooms where girls who had never touched a computer could sit down at one, in their own school, in their own city.',
            fa: 'در ۲۰۱۲ او صندوق شهروند دیجیتال را برپا کرد، نهادی غیرانتفاعی برای بالا بردن سواد فناورانه و مالی زنان افغان، و آن نهاد آغاز به ساختن صنف‌های انترنتی در مکتب‌های عالی کرد — اتاق‌هایی که دخترانی که هرگز کمپیوتر را لمس نکرده بودند می‌توانستند پشت یکی بنشینند، در مکتب خودشان، در شهر خودشان.',
            ps: 'په ۲۰۱۲ کې یې ډیجیټل سټیزن فنډ جوړ کړ، یو غیرانتفاعي بنسټ د افغان ښځو د ټکنالوژۍ او مالي سواد د لوړولو لپاره، او هغه په عالي ښوونځیو کې د انټرنېټ ټولګیو په جوړولو پیل وکړ — هغه خونې چې نجونې چې هېڅکله یې کمپیوټر نه و لمس کړی پکې کېناستی شو، په خپل ښوونځي کې، په خپل ښار کې.',
          },
        ],
        image: {
          src: worldMedia('roya-mahboob/s1.webp'),
          credit: P('Todd Huffman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Computer_classes_--_Afghanistan.jpg'),
          caption: {
            en: 'A computer class in Afghanistan — the room Roya Mahboob’s fund set out to multiply.',
            fa: 'یک صنف کمپیوتر در افغانستان — اتاقی که صندوق رؤیا محبوب بر آن شد تا چندبرابرش کند.',
            ps: 'په افغانستان کې یو کمپیوټر ټولګی — هغه خونه چې د رویا محبوب فنډ یې په ډېرولو پسې شو.',
          },
        },
      },
      {
        heading: { en: 'TIME 100, 2013', fa: 'تایم ۱۰۰، ۲۰۱۳', ps: 'ټایم ۱۰۰، ۲۰۱۳' },
        body: [
          {
            en: 'On 18 April 2013, TIME named Roya Mahboob among its 100 Most Influential People in the World — for the internet classrooms and for the Women’s Annex platform. The Tribeca Disruptive Innovation Award followed in 2014. Herat’s software founder was, for a season, one of the hundred names the world was told to know.',
            fa: 'در ۱۸ اپریل ۲۰۱۳، تایم رؤیا محبوب را در میان ۱۰۰ شخصیت بانفوذ جهان نامید — برای صنف‌های انترنتی و برای پلتفرم «ضمیمهٔ زنان». جایزهٔ نوآوری برهم‌زنندهٔ ترایبکا در ۲۰۱۴ پی آمد. بنیان‌گذار نرم‌افزار هرات، برای یک فصل، یکی از آن صد نامی بود که به جهان گفته شد بشناسد.',
            ps: 'د ۲۰۱۳ د اپریل پر ۱۸مه، ټایم رویا محبوب د نړۍ د ۱۰۰ تر ټولو اغېزمنو خلکو په منځ کې ونوموله — د انټرنېټ ټولګیو او د ښځو ضمیمې پلټفارم لپاره. د ټرایبیکا ګډوډوونکې نوښت جایزه په ۲۰۱۴ کې پسې راغله. د هرات سافټویر بنسټ اېښودونکې، د یوه فصل لپاره، له هغو سلو نومونو څخه وه چې نړۍ ته وویل شول وپېژني.',
          },
        ],
      },
      {
        heading: { en: 'The Dreamers, and 2021', fa: 'رؤیاپردازان، و ۲۰۲۱', ps: 'ډریمرز، او ۲۰۲۱' },
        body: [
          {
            en: 'Through the Fund she co-founded and mentored the Afghan Girls Robotics Team — the Afghan Dreamers of Herat, whose own story stands beside this one. And when Kabul fell in August 2021, the biographical record credits her with working through contact with the Qatari government to help evacuate team members and their families. The classrooms had become people, and she did not leave the people behind.',
            fa: 'از راه صندوق او تیم رباتیک دختران افغان را هم‌بنیاد نهاد و راهنمایی کرد — رؤیاپردازان افغان هرات، که داستان خودشان کنار این یکی ایستاده است. و وقتی کابل در اگست ۲۰۲۱ سقوط کرد، سابقهٔ زندگی‌نامه به او نسبت می‌دهد که از راه تماس با حکومت قطر برای بیرون آوردن اعضای تیم و خانواده‌هایشان کار کرد. آن صنف‌ها مردم شده بودند و او مردم را پشت سر نگذاشت.',
            ps: 'د فنډ له لارې هغې د افغان نجونو روباټیک ټیم په بنسټ او لارښوونه کې برخه واخیسته — د هرات افغان ډریمرز، چې خپله کیسه یې د دې تر څنګ ولاړه ده. او کله چې کابل د ۲۰۲۱ په اګست کې سقوط وکړ، ژوندلیک رېکارډ هغه ته منسوبوي چې د قطر له حکومت سره د اړیکې له لارې یې د ټیم د غړو او د هغوی د کورنیو په ایستلو کې کار وکړ. هغه ټولګي خلک شوي وو، او هغې خلک شاته پرې نه ښودل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mahboob founded the Afghan Citadel Software Company in Herat in 2010, with two Herat University classmates.', fa: 'محبوب شرکت نرم‌افزار افغان سیتادل را در ۲۰۱۰ در هرات، با دو هم‌صنفی پوهنتون هرات، بنیاد نهاد.', ps: 'محبوب په ۲۰۱۰ کې په هرات کې د افغان سټاډل سافټویر شرکت بنسټ کېښود، د هرات پوهنتون له دوو ټولګیوالو سره.' },
        source: 'Roya Mahboob — biographical article; Digital Citizen Fund',
      },
      {
        text: { en: 'TIME named her among the 100 Most Influential People in the World in 2013, for the internet classrooms and the Women’s Annex.', fa: 'تایم او را در ۲۰۱۳ در میان ۱۰۰ شخصیت بانفوذ جهان نامید، برای صنف‌های انترنتی و ضمیمهٔ زنان.', ps: 'ټایم هغه په ۲۰۱۳ کې د نړۍ د ۱۰۰ تر ټولو اغېزمنو خلکو په منځ کې ونوموله، د انټرنېټ ټولګیو او د ښځو ضمیمې لپاره.' },
        source: 'Digital Citizen Fund — leadership page; biographical article',
      },
      {
        text: { en: 'Through the Digital Citizen Fund she co-founded the Afghan Girls Robotics Team in Herat in January 2017.', fa: 'از راه صندوق شهروند دیجیتال او تیم رباتیک دختران افغان را در جنوری ۲۰۱۷ در هرات هم‌بنیاد نهاد.', ps: 'د ډیجیټل سټیزن فنډ له لارې هغې په ۲۰۱۷ جنوري کې په هرات کې د افغان نجونو روباټیک ټیم په بنسټ کې برخه واخیسته.' },
        source: 'FIRST Global — the Afghan Dreamers’ team history',
      },
    ],
    sources: [
      { label: 'Digital Citizen Fund — leadership: Roya Mahboob', url: 'https://digitalcitizenfund.format.com/team' },
      { label: 'Roya Mahboob — biographical article', url: 'https://en.wikipedia.org/wiki/Roya_Mahboob' },
      { label: 'FIRST Global — Afghan Dreamers: the team’s own history', url: 'https://first.global/afghan-dreamers-girls-robotics-team-rule-breakers/' },
    ],
    credits: [
      'Hero portrait (Roya Mahboob, photographed by Sobolevaphoto, 12 July 2012): Sobolevaphoto — CC BY-SA 3.0 — via Wikimedia Commons. The licence line was re-read on the file page at build time, as flagged.',
      'Section image (a computer class in Afghanistan): Todd Huffman — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['afghan-dreamers', 'soraya-tarzi', 'mahmud-tarzi'],
  },
  {
    slug: 'kimia-yousofi',
    sections: [
      {
        heading: { en: 'Born in Mashhad, running for Afghanistan', fa: 'زادهٔ مشهد، دونده برای افغانستان', ps: 'په مشهد کې زېږېدلې، د افغانستان لپاره ځغلي' },
        body: [
          {
            en: 'Kimia Yousofi was born on 20 May 1996 in Mashhad, Iran, to Afghan parents from Kandahar, and grew up a refugee child in Iran. Her name is also printed Kamia — Olympics and World Athletics records use both. She was never born in Afghanistan, and this page does not say she was. What she did was choose its colours, three Olympics in a row.',
            fa: 'کیمیا یوسفی در ۲۰ می ۱۹۹۶ در مشهد، ایران، از پدر و مادر افغان از قندهار زاده شد و چون کودک مهاجر در ایران بزرگ شد. نامش کامیا نیز چاپ می‌شود — سابقه‌های المپیک و دوومیدانی جهانی هر دو را به کار می‌برند. او هرگز در افغانستان زاده نشد و این صفحه نمی‌گوید که شد. کاری که او کرد این بود که رنگ‌های آن را برگزید، سه المپیک پی‌درپی.',
            ps: 'کیمیا یوسفي د ۱۹۹۶ د می پر ۲۰مه په مشهد، ایران، کې له افغان مور او پلار څخه چې له کندهاره وو وزېږېده او په ایران کې د کډوالې ماشومې په توګه لویه شوه. نوم یې کامیا هم چاپېږي — د المپیک او نړیوال اتلټیک رېکارډونه دواړه کاروي. هغه هېڅکله په افغانستان کې نه ده زېږېدلې، او دا پاڼه نه وايي چې زېږېدلې ده. هغه څه چې هغې وکړل د هغه رنګونه یې وټاکل، درې المپیکونه پرله پسې.',
          },
        ],
      },
      {
        heading: { en: 'Rio 2016: the flag and the record', fa: 'ریو ۲۰۱۶: پرچم و رکورد', ps: 'ریو ۲۰۱۶: بیرغ او رېکارډ' },
        body: [
          {
            en: 'At the Rio Olympics in 2016 she carried Afghanistan’s flag at the opening ceremony and ran the 100 metres in 14.02 seconds — a national record, set by a twenty-year-old who had learned her athletics in exile.',
            fa: 'در المپیک ریو در ۲۰۱۶ او پرچم افغانستان را در مراسم گشایش حمل کرد و ۱۰۰ متر را در ۱۴٫۰۲ ثانیه دوید — یک رکورد ملی، گذاشته‌شده توسط دختری بیست‌ساله که دوومیدانی‌اش را در تبعید آموخته بود.',
            ps: 'په ۲۰۱۶ کې د ریو په المپیک کې هغې د پرانستې په مراسمو کې د افغانستان بیرغ یووړ او ۱۰۰ متره یې په ۱۴٫۰۲ ثانیو کې وځغلول — یو ملي رېکارډ، د یوې شل کلنې له خوا چې خپل اتلټیک یې په تبعید کې زده کړی و.',
          },
        ],
      },
      {
        heading: { en: 'Tokyo 2020: 13.29', fa: 'توکیو ۲۰۲۰: ۱۳٫۲۹', ps: 'ټوکیو ۲۰۲۰: ۱۳٫۲۹' },
        body: [
          {
            en: 'At the Tokyo Games she carried the flag again, this time beside Farzad Mansouri, and on 30 July 2021 she ran the 100 metres in 13.29 seconds. World Athletics’ own athlete profile lists 13.29 as her personal best, and Reuters reported the run as a new Afghan national record. That is the record line, from the two sources that keep it.',
            fa: 'در بازی‌های توکیو او باز پرچم را حمل کرد، این بار کنار فرزاد منصوری، و در ۳۰ جولای ۲۰۲۱ او ۱۰۰ متر را در ۱۳٫۲۹ ثانیه دوید. پروفایل خود ورزشکار در دوومیدانی جهانی ۱۳٫۲۹ را بهترین رکورد شخصی او می‌داند و رویترز آن دویدن را رکورد ملی تازهٔ افغان گزارش کرد. این است خط رکورد، از دو منبعی که آن را نگه می‌دارند.',
            ps: 'د ټوکیو په لوبو کې هغې بیا بیرغ یووړ، دا ځل د فرزاد منصوري تر څنګ، او د ۲۰۲۱ د جولای پر ۳۰مه یې ۱۰۰ متره په ۱۳٫۲۹ ثانیو کې وځغلول. د نړیوال اتلټیک خپل د لوبغاړې پروفایل ۱۳٫۲۹ د هغې شخصي غوره رېکارډ بولي، او رویټرز هغه ځغلول د نوي افغان ملي رېکارډ په توګه راپور کړ. دا د رېکارډ کرښه ده، له هغو دوو سرچینو چې ساتي یې.',
          },
        ],
        image: {
          src: worldMedia('kimia-yousofi/s1.webp'),
          credit: P('David Jones', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Women%27s_100_metres_semi-final_heat_2_(7738549508).jpg'),
          caption: {
            en: 'The women’s 100 metres at London 2012 — the Olympic stage Yousofi would reach at Rio, Tokyo and Paris.',
            fa: '۱۰۰ متر زنان در لندن ۲۰۱۲ — صحنهٔ المپیکی که یوسفی در ریو، توکیو و پاریس به آن رسید.',
            ps: 'په لندن ۲۰۱۲ کې د ښځو ۱۰۰ متره — هغه المپیک سټېج چې یوسفي په ریو، ټوکیو او پاریس کې ورسېده.',
          },
        },
      },
      {
        heading: { en: 'Flight, then Paris', fa: 'فرار، سپس پاریس', ps: 'تېښته، بیا پاریس' },
        body: [
          {
            en: 'A week after she returned to Kabul from Tokyo, the Taliban took the capital. She fled to Iran and then to Australia, where she rebuilt her training in Sydney with a new coach — and was selected for the Paris 2024 team, six athletes, men and women in equal number, named by the IOC with Afghanistan’s exiled Olympic committee.',
            fa: 'یک هفته پس از بازگشتش از توکیو به کابل، طالبان پایتخت را گرفتند. او به ایران و سپس به آسترالیا گریخت، جایی که تمرینش را در سیدنی با مربی تازه‌ای از نو ساخت — و برای تیم پاریس ۲۰۲۴ برگزیده شد، شش ورزشکار، مردان و زنان به شمار برابر، نام‌برده‌شده توسط کمیتهٔ بین‌المللی المپیک با کمیتهٔ المپیک تبعیدی افغانستان.',
            ps: 'ټوکیو څخه کابل ته له راستنېدو یوه اونۍ وروسته، طالبانو پلازمېنه ونیوله. هغه ایران او بیا استرالیا ته وتښتېده، چېرته چې یې خپل تمرین په سېډني کې له یوه نوي روزونکي سره له سره جوړ کړ — او د پاریس ۲۰۲۴ ټیم ته وټاکل شوه، شپږ لوبغاړي، نارینه او ښځې په برابر شمېر، د نړیوال المپیک کمېټې له خوا د افغانستان له تبعیدي المپیک کمېټې سره نومول شوي.',
          },
          {
            en: 'In Paris she ran 13.42 in the preliminary round — and turned her race bib to the cameras so the world could read it: "Education, Sport, our right." Afterwards she said why: "I have to run for all the girls who can’t."',
            fa: 'در پاریس او در دور مقدماتی ۱۳٫۴۲ دوید — و شمارهٔ مسابقه‌اش را به سوی دوربین‌ها برگرداند تا جهان بخواندش: «آموزش، ورزش، حق ما.» پس از آن او گفت چرا: «من باید برای همهٔ دخترانی بدوم که نمی‌توانند.»',
            ps: 'په پاریس کې هغې په لومړني پړاو کې ۱۳٫۴۲ وځغلول — او خپله د سیالۍ شمېره یې کامرو ته وګرځوله چې نړۍ یې ولولي: «زده کړه، سپورټ، زموږ حق.» وروسته یې وویل ولې: «زه باید د ټولو هغو نجونو لپاره وځغلم چې نه شي کولی.»',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Yousofi was born on 20 May 1996 in Mashhad, Iran, to Afghan parents from Kandahar.', fa: 'یوسفی در ۲۰ می ۱۹۹۶ در مشهد، ایران، از پدر و مادر افغان از قندهار زاده شد.', ps: 'یوسفي د ۱۹۹۶ د می پر ۲۰مه په مشهد، ایران، کې له افغان مور او پلار څخه چې له کندهاره وو وزېږېده.' },
        source: 'Kimia Yousofi — biographical article',
      },
      {
        text: { en: 'World Athletics lists her 100 m personal best as 13.29, run at Tokyo on 30 July 2021; Reuters reported it as a new Afghan national record.', fa: 'دوومیدانی جهانی بهترین رکورد شخصی ۱۰۰ متر او را ۱۳٫۲۹ می‌داند، دویده‌شده در توکیو در ۳۰ جولای ۲۰۲۱؛ رویترز آن را رکورد ملی تازهٔ افغان گزارش کرد.', ps: 'نړیوال اتلټیک د هغې د ۱۰۰ مترو شخصي غوره رېکارډ ۱۳٫۲۹ بولي، په ټوکیو کې د ۲۰۲۱ د جولای پر ۳۰مه ځغلول شوی؛ رویټرز هغه نوی افغان ملي رېکارډ راپور کړ.' },
        source: 'World Athletics — athlete profile (opened and read at build); Reuters, Tokyo 2020',
      },
      {
        text: { en: 'At Paris 2024 she ran 13.42 and turned her bib to the cameras: "Education, Sport, our right."', fa: 'در پاریس ۲۰۲۴ او ۱۳٫۴۲ دوید و شماره‌اش را به سوی دوربین‌ها برگرداند: «آموزش، ورزش، حق ما.»', ps: 'په پاریس ۲۰۲۴ کې هغې ۱۳٫۴۲ وځغلول او خپله شمېره یې کامرو ته وګرځوله: «زده کړه، سپورټ، زموږ حق.»' },
        source: 'Sportstar — Paris 2024 report',
      },
    ],
    sources: [
      { label: 'World Athletics — Kimia Yousofi, athlete profile', url: 'https://worldathletics.org/athletes/afghanistan/kimia-yousofi-14811449' },
      { label: 'Kimia Yousofi — biographical article', url: 'https://en.wikipedia.org/wiki/Kimia_Yousofi' },
      { label: 'Sportstar — "I have to run for all the girls who can’t" (Paris 2024)' },
    ],
    credits: [
      'Hero image (Kimia Yousofi, 2016): Tasnim News Agency — CC BY 4.0 — via Wikimedia Commons.',
      'Section image (the women’s 100 metres semi-final, London 2012): David Jones — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['khalida-popal', 'mohammad-nabi', 'afghan-dreamers'],
  },
  {
    slug: 'khalida-popal',
    sections: [
      {
        heading: { en: 'Eight to ten girls', fa: 'هشت تا ده دختر', ps: 'اته تر لس نجونې' },
        body: [
          {
            en: 'Khalida Popal began playing football in 2004. How many girls played in Afghanistan then? Her own answer, given to FIFA, is the honest measure of the beginning: "At that time there were maybe eight to ten girls in Afghanistan playing football. And now I play and I am the voice for thousands of girls and women in Afghanistan."',
            fa: 'خالده پوپل در ۲۰۰۴ آغاز به فوتبال کرد. آن هنگام چند دختر در افغانستان بازی می‌کردند؟ پاسخ خودش، داده‌شده به فیفا، سنجهٔ صادق آن آغاز است: «در آن زمان شاید هشت تا ده دختر در افغانستان فوتبال بازی می‌کردند. و اکنون من بازی می‌کنم و صدای هزاران دختر و زن در افغانستانم.»',
            ps: 'خالده پوپل په ۲۰۰۴ کې په فوټبال پیل وکړ. هغه وخت په افغانستان کې څو نجونو لوبه کوله؟ خپل ځواب یې، فیفا ته ورکړل شوی، د هغه پیل رښتینې اندازه ده: «هغه وخت شاید په افغانستان کې اته تر لس نجونو فوټبال کاوه. او اوس زه لوبه کوم او په افغانستان کې د زرګونو نجونو او ښځو غږ یم.»',
          },
        ],
      },
      {
        heading: { en: 'The first captain, 2007', fa: 'نخستین کاپیتان، ۲۰۰۷', ps: 'لومړۍ کپټانه، ۲۰۰۷' },
        body: [
          {
            en: 'In 2007 she co-founded the Afghanistan women’s national football team and became its first captain — FIFA’s profile and UN Women agree on the line. She also worked inside the federation she was building the team against the odds within: head of its women’s football committee, and a post in its finance office.',
            fa: 'در ۲۰۰۷ او تیم ملی فوتبال زنان افغانستان را هم‌بنیاد نهاد و نخستین کاپیتانش شد — پروفایل فیفا و زنان سازمان ملل بر آن خط توافق دارند. او در درون فدراسیونی نیز کار کرد که تیم را در آن، برخلاف همهٔ دشواری‌ها، می‌ساخت: رئیس کمیتهٔ فوتبال زنان آن، و منصبی در دفتر مالی‌اش.',
            ps: 'په ۲۰۰۷ کې هغې د افغانستان د ښځو ملي فوټبال ټیم په بنسټ کې برخه واخیسته او لومړۍ کپټانه یې شوه — د فیفا پروفایل او د ملګرو ملتونو ښځې پر هغه کرښه موافق دي. هغې په هغه فدراسیون کې دننه هم کار وکړ چې ټیم یې پکې د ټولو ستونزو پر خلاف جوړاوه: د هغه د ښځو فوټبال کمېټې مشره، او په مالي دفتر کې یې یو منصب.',
          },
        ],
      },
      {
        heading: { en: 'The cost at home', fa: 'بها در خانه', ps: 'په کور کې بیه' },
        body: [
          {
            en: 'FIFA’s profile records what her football cost her family: her brother and her coach were beaten, to force her to quit. She did not quit. The beatings are in FIFA’s own telling of her story — the federation she served publishing the price of serving it.',
            fa: 'پروفایل فیفا ثبت می‌کند که فوتبالش چه بهایی بر خانواده‌اش گذاشت: برادرش و مربی‌اش را زدند تا او را وادار به ترک کنند. او ترک نکرد. آن ضرب‌وشتم‌ها در روایت خود فیفا از داستان اوست — فدراسیونی که او خدمتش می‌کرد بهای خدمت به آن را منتشر می‌کند.',
            ps: 'د فیفا پروفایل ثبتوي چې فوټبال یې پر کورنۍ څه بیه واچوله: ورور او روزونکی یې ووهل شول، چې هغه پرېکړې ته اړ کړي. هغې پرې نه ښوده. هغه وهل د فیفا په خپل روایت کې دي — هغه فدراسیون چې هغې یې خدمت کاوه د هغه د خدمت بیه خپروي.',
          },
        ],
      },
      {
        heading: { en: 'Flight, April 2011', fa: 'فرار، اپریل ۲۰۱۱', ps: 'تېښته، د ۲۰۱۱ اپریل' },
        body: [
          {
            en: 'The threats became, in FIFA’s word, severe, and in April 2011 Popal fled — alone, travelling via India — and claimed asylum in Denmark. The captain left the country. She did not leave the team.',
            fa: 'تهدیدها، به سخن فیفا، شدید شدند و در اپریل ۲۰۱۱ پوپل گریخت — تنها، در سفری از راه هند — و در دنمارک پناهندگی خواست. کاپیتان کشور را ترک کرد. او تیم را ترک نکرد.',
            ps: 'ګواښونه، د فیفا په خبره، سخت شول او په ۲۰۱۱ اپریل کې پوپل وتښتېده — یوازې، د هند له لارې په سفر — او په ډنمارک کې یې پناه وغوښته. کپټانې هېواد پرېښود. هغې ټیم پرې نه ښود.',
          },
        ],
        image: {
          src: worldMedia('khalida-popal/s1.webp'),
          credit: P('Jeth888', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sofia_Harrison,_Women%27s_Team_Player,_Smiling_After_the_Game_-_PHI_vs_AFG,_September_12,_2023.png'),
          caption: {
            en: 'Sofia Harrison of the Afghan women’s team after a match against the Philippines, September 2023 — the team in exile, still playing.',
            fa: 'سوفیا هریسون از تیم زنان افغان پس از مسابقه‌ای برابر فیلیپین، سپتمبر ۲۰۲۳ — تیم در تبعید، هنوز در حال بازی.',
            ps: 'د افغان ښځو ټیم لوبغاړې سوفیا هریسن د فیلیپین پر وړاندې له لوبې وروسته، سپټمبر ۲۰۲۳ — ټیم په تبعید کې، لا لوبه کوي.',
          },
        },
      },
      {
        heading: { en: 'The voice abroad', fa: 'صدا در بیرون', ps: 'په بهر کې غږ' },
        body: [
          {
            en: 'From Denmark she became the team’s programme director and one of its public voices — a speaker at the United Nations and at FIFA’s Conference for Equality and Inclusion. After August 2021, when the new rulers banned women’s sport, ESPN reported her coordinating from Denmark the evacuation of women players and their families — dozens of people, in ESPN’s count. The girl who began among eight to ten players now works so that thousands are not erased.',
            fa: 'از دنمارک او مدیر برنامهٔ تیم و یکی از صداهای علنی‌اش شد — سخنران در سازمان ملل و در کنفرانس فیفا برای برابری و شمول. پس از اگست ۲۰۲۱، وقتی حاکمان تازه ورزش زنان را ممنوع کردند، ای‌اس‌پی‌ان گزارش کرد که او از دنمارک تخلیهٔ بازیکنان زن و خانواده‌هایشان را هماهنگ می‌کرد — ده‌ها تن، به شمار ای‌اس‌پی‌ان. دختری که میان هشت تا ده بازیکن آغاز کرده بود اکنون کار می‌کند تا هزاران تن محو نشوند.',
            ps: 'له ډنمارکه هغه د ټیم د پروګرام مشره او یو له عامه غږونو یې شوه — په ملګرو ملتونو او د فیفا د برابرۍ او شمول په کنفرانس کې ویناواله. د ۲۰۲۱ له اګست وروسته، کله چې نویو واکمنو د ښځو سپورټ منع کړ، ای‌اس‌پی‌ان راپور ورکړ چې هغې له ډنمارکه د ښځینه لوبغاړو او د هغوی د کورنیو ایستل همغږي کول — لسګونه کسان، د ای‌اس‌پی‌ان په شمېر. هغه نجلۍ چې د اتو تر لسو لوبغاړو په منځ کې یې پیل کړی و اوس کار کوي چې زرګونه له منځه لاړې نه شي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Popal co-founded the Afghanistan women’s national team and was its first captain, in 2007.', fa: 'پوپل تیم ملی زنان افغانستان را هم‌بنیاد نهاد و در ۲۰۰۷ نخستین کاپیتانش بود.', ps: 'پوپل د افغانستان د ښځو ملي ټیم په بنسټ کې برخه واخیسته او په ۲۰۰۷ کې یې لومړۍ کپټانه وه.' },
        source: 'FIFA — Khalida Popal profile; UN Women',
      },
      {
        text: { en: 'She began playing in 2004, when "maybe eight to ten" girls in Afghanistan played football — her own words to FIFA.', fa: 'او در ۲۰۰۴ آغاز به بازی کرد، وقتی «شاید هشت تا ده» دختر در افغانستان فوتبال بازی می‌کردند — سخن خودش به فیفا.', ps: 'هغې په ۲۰۰۴ کې په لوبه پیل وکړ، کله چې «شاید اته تر لس» نجونو په افغانستان کې فوټبال کاوه — خپلې خبرې یې فیفا ته.' },
        source: 'FIFA — Khalida Popal profile, 2016',
      },
      {
        text: { en: 'In April 2011 she fled via India to Denmark; from exile she remains the women’s team’s programme director.', fa: 'در اپریل ۲۰۱۱ او از راه هند به دنمارک گریخت؛ از تبعید او مدیر برنامهٔ تیم زنان می‌ماند.', ps: 'په ۲۰۱۱ اپریل کې هغه د هند له لارې ډنمارک ته وتښتېده؛ له تبعيده هغه د ښځو ټیم د پروګرام مشره پاتې کېږي.' },
        source: 'FIFA — Khalida Popal profile, 2016',
      },
    ],
    sources: [
      { label: 'FIFA — Khalida Popal: from captain to programme director (2016)' },
      { label: 'UN Women — Khalida Popal: footballer, activist, role model' },
      { label: 'ESPN — Khalida Popal on the women players’ evacuation (2021)', url: 'https://www.espn.com/soccer/story/_/id/37623590/khalida-popal-afghan-women-soccer-players-plea-help-amid-taliban-takeover' },
    ],
    credits: [
      'Hero image (the Afghan women’s team in exile in Australia with Foreign Minister Penny Wong, 2023): Sarah Friend / Department of Foreign Affairs and Trade — CC BY 4.0 — via Wikimedia Commons.',
      'Section image (Sofia Harrison after Philippines v Afghanistan, September 2023): Jeth888 — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['kimia-yousofi', 'mohammad-nabi', 'habiba-sarabi'],
  },
  {
    slug: 'malalai-kakar',
    sections: [
      {
        heading: { en: 'Not Maiwand’s Malalai', fa: 'ملالی میوند نیست', ps: 'د میوند ملالۍ نه ده' },
        body: [
          {
            en: 'Two women carry this name, and this page keeps them apart on purpose. Malalai of Maiwand died at a famous battle in 1880, a century and a quarter before. Malalai Kakar was a police captain in Kandahar who was killed in 2008. Different woman, different century — the same courage, in a uniform this time.',
            fa: 'دو زن این نام را حمل می‌کنند و این صفحه آنان را عمداً جدا نگه می‌دارد. ملالی میوند در نبردی نام‌آور در ۱۸۸۰ درگذشت، یک قرن و ربع پیش از آن. ملالی کاکر سروان پولیس در قندهار بود که در ۲۰۰۸ کشته شد. زنی دیگر، قرنی دیگر — همان شجاعت، این بار در یونیفورم.',
            ps: 'دوه ښځې دا نوم وړي، او دا پاڼه یې قصداً جلا ساتي. د میوند ملالۍ په ۱۸۸۰ کې په یوه مشهوره جګړه کې مړه شوه، یو پېړۍ او څلورمه برخه تر هغه وړاندې. ملالۍ کاکړ په کندهار کې د پولیسو کپټانه وه چې په ۲۰۰۸ کې ووژل شوه. بله ښځه، بله پېړۍ — هماغه زړورتیا، دا ځل په یونیفارم کې.',
          },
        ],
      },
      {
        heading: { en: 'A police officer before the Taliban', fa: 'افسر پولیس پیش از طالبان', ps: 'له طالبانو وړاندې د پولیسو افسره' },
        body: [
          {
            en: 'Kakar was already a police officer in Kandahar before 1995. When the Taliban took the city, their edict forced her out of the job — a woman in uniform was exactly what the new order could not allow to be seen.',
            fa: 'کاکر پیش از ۱۹۹۵ از پیش افسر پولیس در قندهار بود. وقتی طالبان شهر را گرفتند، فرمان‌شان او را از آن کار بیرون کرد — یک زن در یونیفورم دقیقاً همان بود که نظم تازه نمی‌توانست دیده‌شدنش را اجازه دهد.',
            ps: 'کاکړ له ۱۹۹۵ وړاندې له مخکې په کندهار کې د پولیسو افسره وه. کله چې طالبانو ښار ونیو، فرمان یې هغه له هغه کاره وایستله — په یونیفارم کې یوه ښځه دقیقاً هغه وه چې نوی نظم یې لیدل نه شوای زغملی.',
          },
        ],
      },
      {
        heading: { en: 'The first back, 2001', fa: 'نخستین بازگشته، ۲۰۰۱', ps: 'لومړۍ راستنه شوې، ۲۰۰۱' },
        body: [
          {
            en: 'When the Taliban fell in 2001, Kakar was the first woman to enrol in the Kandahar police force — the first woman back in the uniform the edict had taken from her. She rose to captain and came to head Kandahar city’s department of crimes against women, leading a team of about ten women officers.',
            fa: 'وقتی طالبان در ۲۰۰۱ سقوط کردند، کاکر نخستین زنی بود که در نیروی پولیس قندهار نام‌نویسی کرد — نخستین زن بازگشته به یونیفورمی که فرمان از او گرفته بود. او به سروانی رسید و رئیس بخش جرایم علیه زنان شهر قندهار شد، رهبر تیمی از حدود ده افسر زن.',
            ps: 'کله چې طالبان په ۲۰۰۱ کې وغورځېدل، کاکړ لومړۍ ښځه وه چې د کندهار په پولیسو کې یې نوم لیکنه وکړه — لومړۍ ښځه بېرته هغه یونیفارم ته چې فرمان ترې اخیستی و. هغه کپټانۍ ته ورسېده او د کندهار ښار د ښځو پر وړاندې د جرمونو د څانګې مشره شوه، د شاوخوا لسو ښځینه افسرانو د ټیم مشره.',
          },
          {
            en: 'The work was intimate and dangerous: searching women suspects, entering houses where male officers could not go, taking the complaints of women who had nowhere else to take them. She was also a mother of six.',
            fa: 'آن کار صمیمی و خطرناک بود: تلاشی مظنونان زن، ورود به خانه‌هایی که افسران مرد نمی‌توانستند بروند، گرفتن شکایت‌های زنانی که جای دیگری برای بردنش نداشتند. او مادر شش فرزند نیز بود.',
            ps: 'هغه کار نږدې او خطرناک و: د ښځینه شکمنو پلټنه، هغو کورونو ته ننوتل چې نارینه افسران نه شوای تللی، د هغو ښځو شکایتونه اخیستل چې بل ځای یې د وړلو نه درلود. هغه د شپږو ماشومانو مور هم وه.',
          },
        ],
      },
      {
        heading: { en: '28 September 2008', fa: '۲۸ سپتمبر ۲۰۰۸', ps: 'د ۲۰۰۸ د سپټمبر ۲۸مه' },
        body: [
          {
            en: 'She had received death threats through her final months. On the morning of 28 September 2008, gunmen waiting outside her home shot her as she left for work; her son, who drove her, was seriously wounded. A Taliban spokesman claimed responsibility for the killing.',
            fa: 'او در ماه‌های پایانی‌اش تهدیدهای مرگ دریافت کرده بود. صبح ۲۸ سپتمبر ۲۰۰۸، مردان مسلح منتظر بیرون خانه‌اش او را هنگام رفتن به کار گلوله زدند؛ پسرش، که موترش را می‌راند، به شدت زخمی شد. سخنگوی طالبان مسئولیت آن کشتار را پذیرفت.',
            ps: 'هغې په وروستیو میاشتو کې د مرګ ګواښونه ترلاسه کړي وو. د ۲۰۰۸ د سپټمبر د ۲۸مې په سهار، له کوره بهر منتظرو وسله والو هغه وویشتله کله چې کار ته روانه وه؛ زوی یې، چې موټر یې چلاوه، سخت ټپي شو. د طالبانو ویاند د هغې د وژنې مسؤلیت ومانه.',
          },
          {
            en: 'President Karzai called the killing cowardice. The Interior Ministry praised her as a hero, and the European Union and the United Nations condemned the attack — a UN spokesman calling her a popular, respected and courageous officer. Kandahar buried its captain.',
            fa: 'رئیس‌جمهور کرزی آن کشتار را بزدلی خواند. وزارت داخله او را قهرمان ستود و اتحادیهٔ اروپا و سازمان ملل آن حمله را محکوم کردند — سخنگوی سازمان ملل او را افسری محبوب، محترم و شجاع خواند. قندهار سروانش را به خاک سپرد.',
            ps: 'ولسمشر کرزی هغه وژنه بزدلي وبلله. د کورنیو چارو وزارت هغه اتله وستایله او اروپایي ټولنې او ملګرو ملتونو هغه برید وغانده — د ملګرو ملتونو ویاند هغه یوه محبوبه، درنه او زړوره افسره وبلله. کندهار خپله کپټانه خاورو ته وسپارله.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Kakar was the first woman to enrol in the Kandahar police force after the Taliban’s removal in 2001.', fa: 'کاکر نخستین زنی بود که پس از برکناری طالبان در ۲۰۰۱ در نیروی پولیس قندهار نام‌نویسی کرد.', ps: 'کاکړ لومړۍ ښځه وه چې په ۲۰۰۱ کې د طالبانو له لرې کېدو وروسته یې د کندهار په پولیسو کې نوم لیکنه وکړه.' },
        source: 'Al Jazeera / AFP — obituary report, 2008',
      },
      {
        text: { en: 'As a captain she headed Kandahar city’s department of crimes against women, leading about ten women officers.', fa: 'چون سروان او بخش جرایم علیه زنان شهر قندهار را رهبری می‌کرد، با تیمی از حدود ده افسر زن.', ps: 'د کپټانې په توګه هغې د کندهار ښار د ښځو پر وړاندې د جرمونو څانګه رهبري کوله، د شاوخوا لسو ښځینه افسرانو په مشرۍ.' },
        source: 'Arab News / AFP — 2008',
      },
      {
        text: { en: 'She was shot outside her home on 28 September 2008; the Taliban claimed responsibility through their spokesman.', fa: 'او در ۲۸ سپتمبر ۲۰۰۸ بیرون خانه‌اش گلوله خورد؛ طالبان از راه سخنگویشان مسئولیت را پذیرفتند.', ps: 'هغه د ۲۰۰۸ د سپټمبر پر ۲۸مه له خپل کوره بهر وویشتل شوه؛ طالبانو د خپل ویاند له لارې مسؤلیت ومانه.' },
        source: 'Al Jazeera / AFP — 2008',
      },
    ],
    sources: [
      { label: 'Al Jazeera / AFP — Senior Afghan policewoman shot dead (2008)' },
      { label: 'Arab News / AFP — Top Afghan policewoman killed (2008)', url: 'https://www.arabnews.com/node/316717' },
      { label: 'Malalai Kakar — biographical article', url: 'https://en.wikipedia.org/wiki/Malalai_Kakar' },
    ],
    credits: [
      'Hero image (Malalai Kakar in her Kandahar office, 2004): Stefania Zamparelli — Attribution — via Wikimedia Commons.',
      'Section image (old Kandahar city): Karla Marshall (U.S. Army) — Public domain — via Wikimedia Commons.',
    ],
    related: ['maiwand-and-malalai', 'habiba-sarabi', 'khalida-popal'],
  },
  {
    slug: 'habiba-sarabi',
    sections: [
      {
        heading: { en: 'The girl who walked herself to school', fa: 'دختری که خودش پیاده به مکتب رفت', ps: 'هغه نجلۍ چې پخپله ښوونځي ته لاړه' },
        body: [
          {
            en: 'This is Habiba Sarabi’s story in her own telling, given to UN Women. In the 1960s, her father had no interest in educating a daughter. So the small girl walked herself to the school in their village — and kept walking, past the boys who taunted her for it, year after year.',
            fa: 'این داستان حبیبه سرابی است در روایت خودش، گفته‌شده به زنان سازمان ملل. در دههٔ ۱۹۶۰، پدرش به آموزش یک دختر علاقه‌ای نداشت. پس آن دختر خورد خودش پیاده به مکتب روستایشان رفت — و به راه رفتن ادامه داد، از کنار پسرانی که برای آن کار طعنه‌اش می‌زدند، سال پس از سال.',
            ps: 'دا د حبیبه سرآبی کیسه ده په خپل روایت کې، د ملګرو ملتونو ښځو ته ویل شوې. په ۱۹۶۰ لسیزه کې، پلار یې د لور په زده کړه کې هېڅ لېوالتیا نه درلوده. نو هغه کوچنۍ نجلۍ پخپله د خپل کلي ښوونځي ته لاړه — او تګ ته یې دوام ورکړ، د هغو هلکانو له څنګه چې پرې یې ملنډې وهلې، کال پس له کاله.',
          },
        ],
      },
      {
        heading: { en: 'The hematologist', fa: 'متخصص خون', ps: 'د وینې متخصصه' },
        body: [
          {
            en: 'She became a hematologist — a doctor of the blood — and worked in healthcare in Kabul. The girl nobody would send to school had become the woman other people’s lives passed through.',
            fa: 'او متخصص خون شد — داکتر خون — و در کابل در صحت کار کرد. دختری که هیچ‌کس به مکتب نمی‌فرستادش زنی شده بود که زندگی دیگران از دست او می‌گذشت.',
            ps: 'هغه د وینې متخصصه شوه — د وینې ډاکټره — او په کابل کې یې په روغتیا کې کار وکړ. هغه نجلۍ چې هېچا ښوونځي ته نه لېږله هغه ښځه شوې وه چې د نورو ژوندونه د هغې له لاسه تېرېدل.',
          },
        ],
      },
      {
        heading: { en: '1996: Pakistan — and the secret returns', fa: '۱۹۹۶: پاکستان — و بازگشت‌های نهانی', ps: '۱۹۹۶: پاکستان — او پټ راستنېدل' },
        body: [
          {
            en: 'When the Taliban occupied Kabul in 1996, Sarabi fled to Pakistan with her children; her husband stayed behind. In the refugee camps she worked for civil-society organisations. But she did not stay away: she tells how she travelled back into Kabul in complete secrecy, crossing the border in a burqa, to help set up an underground network of girls’ schools — the doctor, smuggling education past the men who had banned it.',
            fa: 'وقتی طالبان در ۱۹۹۶ کابل را اشغال کردند، سرابی با فرزندانش به پاکستان گریخت؛ شوهرش پشت سر ماند. در اردوگاه‌های مهاجر او برای سازمان‌های جامعهٔ مدنی کار کرد. اما دور نماند: او روایت می‌کند که چگونه در نهان کامل به کابل بازمی‌گشت، از مرز در برقع می‌گذشت، تا در برپایی شبکهٔ زیرزمینی مکتب‌های دختران کمک کند — آن داکتر، آموزش را از کنار مردانی قاچاق می‌کرد که ممنوعش کرده بودند.',
            ps: 'کله چې طالبانو په ۱۹۹۶ کې کابل ونیو، سرآبی له خپلو ماشومانو سره پاکستان ته وتښتېده؛ مېړه یې شاته پاتې شو. د کډوالو په کمپونو کې یې د مدني ټولنې سازمانونو لپاره کار وکړ. خو لرې پاتې نه شوه: هغه روایت کوي چې څنګه په بشپړ پټوالي کابل ته راستنېده، په برقع کې له پولې تېرېده، چې د نجونو ښوونځیو د ځمکې لاندې شبکې په جوړولو کې مرسته وکړي — هغه ډاکټره، زده کړه یې د هغو سړو له څنګه قاچاق کوله چې منع کړې یې وه.',
          },
        ],
      },
      {
        heading: { en: 'Minister, then governor', fa: 'وزیر، سپس والی', ps: 'وزیره، بیا والي' },
        body: [
          {
            en: 'After 2001 she returned to high office: Minister of Women’s Affairs under President Karzai’s Interim Administration. Then, in 2005, she became Governor of Bamyan — the first woman governor of any province in Afghanistan’s history. She tells of the moment it became real: a chief of police, taking orders from her, while local women watched in astonishment.',
            fa: 'پس از ۲۰۰۱ او به منصب بلند بازگشت: وزیر امور زنان در ادارهٔ موقت رئیس‌جمهور کرزی. سپس، در ۲۰۰۵، او والی بامیان شد — نخستین زنی که در تاریخ افغانستان والی هر ولایتی شده باشد. او لحظه‌ای را روایت می‌کند که آن واقعیت شد: رئیس پولیس، در حال گرفتن امر از او، در حالی که زنان محل با شگفتی تماشا می‌کردند.',
            ps: 'له ۲۰۰۱ وروسته هغه لوړ منصب ته راستنه شوه: د ولسمشر کرزی په موقتې اداره کې د ښځو چارو وزیره. بیا، په ۲۰۰۵ کې، هغه د بامیان والي شوه — لومړۍ ښځه چې د افغانستان په تاریخ کې د کوم ولایت والي شوې وي. هغه هغه شېبه روایت کوي چې هغه واقعیت شوه: د پولیسو مشر، له هغې امر اخلي، په داسې حال کې چې سیمه ییزو ښځو په حیرانتیا کتل.',
          },
        ],
        image: {
          src: worldMedia('habiba-sarabi/s1.webp'),
          credit: P('NATO Training Mission-Afghanistan', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Lieutenant_Gen._William_B._Caldwell,_NATO_Training_Mission_Afghanistan_commander,_left,_speaks_with_Bamyan_Provincial_Gov._Dr._Habiba_Sarabi.jpg'),
          caption: {
            en: 'Governor Sarabi with Lt. Gen. William B. Caldwell, commander of the NATO training mission, during her Bamyan governorship.',
            fa: 'والی سرابی با جنرال ویلیام ب. کالدول، فرمانده مأموریت آموزشی ناتو، در دوران والیتش در بامیان.',
            ps: 'والي سرآبی له جنرال ویلیم ب. کالډویل، د ناټو د روزنې ماموریت له قومندان، سره د بامیان د والیتوب په دوره کې.',
          },
        },
      },
      {
        heading: { en: 'The negotiator', fa: 'مذاکره‌کننده', ps: 'مذاکره کوونکې' },
        body: [
          {
            en: 'In 2020, UN Women recorded her as one of only four women sitting in the intra-Afghan peace negotiations — the girl who had walked herself to school, at the table where her country’s future was being argued over, still insisting on being in the room.',
            fa: 'در ۲۰۲۰، زنان سازمان ملل او را یکی از تنها چهار زن نشسته در مذاکرات صلح بین‌الافغانی ثبت کرد — دختری که خودش پیاده به مکتب رفته بود، بر میزی که آیندهٔ کشورش بر سر آن بحث می‌شد، هنوز اصرار داشت که خودش حاضر باشد.',
            ps: 'په ۲۰۲۰ کې، د ملګرو ملتونو ښځو هغه د سولې په بین الافغاني مذاکراتو کې له یوازې څلورو ناستو ښځو څخه یوه ثبت کړه — هغه نجلۍ چې پخپله ښوونځي ته تللې وه، پر هغه مېز چې د هېواد راتلونکې یې پرې بحث کېده، لا ټینګار کاوه چې په خونه کې وي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'In 2005 Sarabi became Governor of Bamyan — the first woman to serve as governor anywhere in Afghanistan.', fa: 'در ۲۰۰۵ سرابی والی بامیان شد — نخستین زنی که در هر جای افغانستان والی شده باشد.', ps: 'په ۲۰۰۵ کې سرآبی د بامیان والي شوه — لومړۍ ښځه چې په افغانستان کې په هر ځای کې والي شوې وي.' },
        source: 'UN Women — "In the words of Habiba Sarabi" (her own account)',
      },
      {
        text: { en: 'After fleeing to Pakistan in 1996, she crossed back into Kabul in secrecy, in a burqa, to help build an underground network of girls’ schools.', fa: 'پس از فرار به پاکستان در ۱۹۹۶، او در نهان، در برقع، به کابل بازمی‌گشت تا در ساختن شبکهٔ زیرزمینی مکتب‌های دختران کمک کند.', ps: 'په ۱۹۹۶ کې پاکستان ته له تښتېدو وروسته، هغه په پټه، په برقع کې، کابل ته راستنېده چې د نجونو ښوونځیو د ځمکې لاندې شبکې په جوړولو کې مرسته وکړي.' },
        source: 'UN Women — "In the words of Habiba Sarabi" (her own account)',
      },
      {
        text: { en: 'She was one of only four women negotiators in the intra-Afghan peace talks.', fa: 'او یکی از تنها چهار زن مذاکره‌کننده در گفتگوهای صلح بین‌الافغانی بود.', ps: 'هغه د سولې په بین الافغاني خبرو کې له یوازې څلورو ښځینه مذاکره کوونکو څخه وه.' },
        source: 'UN Women Asia-Pacific, October 2020',
      },
    ],
    sources: [
      { label: 'UN Women — In the words of Habiba Sarabi', url: 'https://asiapacific.unwomen.org/en/news-and-events/stories/2020/10/in-the-words-of-habiba-sarabi' },
    ],
    credits: [
      'Hero portrait (Habiba Sarabi speaking, April 2011): S.K. Vemmer (U.S. Department of State) — Public domain — via Wikimedia Commons. (UN Women and UNAMA portraits of Sarabi are not freely licensed; this State Department portrait is.)',
      'Section image (Governor Sarabi with the NATO training mission commander): NATO Training Mission-Afghanistan — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['malalai-kakar', 'soraya-tarzi', 'bamiyan'],
  },

  {
    slug: 'ashraf-ghani',
    sections: [
      {
        heading: { en: 'A Logar childhood, an anthropologist’s training', fa: 'کودکی در لوگر، آموزش انسان‌شناس', ps: 'په لوګر کې ماشومتوب، د انسان پېژندونکي روزنه' },
        body: [
          {
            en: 'Ashraf Ghani was born in 1949 in Logar Province, into an Ahmadzai Pashtun family. He studied at Habibia High School in Kabul, spent time in Oregon as an exchange student, and took a degree in anthropology at the American University of Beirut in 1973.',
            fa: 'اشرف غنی در ۱۹۴۹ در ولایت لوگر، در خانواده‌ای پشتون احمدزی زاده شد. در لیسهٔ حبیبیهٔ کابل درس خواند، مدتی چون شاگرد تبادلی در اورگن امریکا بود و در ۱۹۷۳ از پوهنتون امریکایی بیروت در انسان‌شناسی لیسانس گرفت.',
            ps: 'اشرف غني په ۱۹۴۹ کې د لوګر په ولایت کې، په یوه احمدزی پښتنه کورنۍ کې وزېږېد. د کابل په حبیبیه لېسه کې یې زده کړې وکړې، یو څه وخت یې د تبادلې زده کوونکي په توګه د امریکا په اورېګن کې تېر کړ او په ۱۹۷۳ کې یې د بېروت له امریکایي پوهنتون څخه په انسان پېژندنه کې لېسانس واخیست.',
          },
          {
            en: 'He taught at Kabul University, then continued his studies in the United States, taking a master’s degree and a doctorate in anthropology at Columbia University.',
            fa: 'او در پوهنتون کابل تدریس کرد، سپس تحصیلش را در ایالات متحده ادامه داد و از پوهنتون کلمبیا در انسان‌شناسی ماستری و دکتورا گرفت.',
            ps: 'هغه د کابل په پوهنتون کې تدریس وکړ، بیا یې خپلې زده کړې په متحده ایالاتو کې وغځولې او د کولمبیا له پوهنتون څخه یې په انسان پېژندنه کې ماسټري او ډاکټري واخیستې.',
          },
        ],
      },
      {
        heading: { en: '24 years away: Berkeley, the BBC, the World Bank', fa: '۲۴ سال دوری: برکلی، بی‌بی‌سی، بانک جهانی', ps: '۲۴ کاله لرې: برکلي، بي بي سي، نړیوال بانک' },
        body: [
          {
            en: 'Ghani left Afghanistan on 26 August 1977 and did not return for 24 years. He taught at the University of California, Berkeley, in 1983 and at Johns Hopkins University from 1983 to 1991, and in the 1980s he worked as a commentator for the BBC’s Dari and Pashto radio services.',
            fa: 'غنی در ۲۶ اگست ۱۹۷۷ افغانستان را ترک کرد و ۲۴ سال بازنگشت. در ۱۹۸۳ در پوهنتون کالیفرنیا، برکلی، و از ۱۹۸۳ تا ۱۹۹۱ در پوهنتون جانز هاپکینز تدریس کرد و در دههٔ ۱۹۸۰ مفسر خدمات رادیویی دری و پشتوی بی‌بی‌سی بود.',
            ps: 'غني د ۱۹۷۷ د اګست په ۲۶مه افغانستان پرېښود او ۲۴ کاله راستون نه شو. په ۱۹۸۳ کې یې د کالیفورنیا په برکلي پوهنتون کې او له ۱۹۸۳ تر ۱۹۹۱ پورې د جانز هاپکینز په پوهنتون کې تدریس وکړ او په ۱۹۸۰مو کلونو کې د بي بي سي د دري او پښتو راډیویي خدمتونو مبصر و.',
          },
          {
            en: 'In 1985 a Fulbright fellowship took him to Pakistan to study madrasas. In 1991 he joined the World Bank, where he spent 11 years and became its lead anthropologist.',
            fa: 'در ۱۹۸۵ بورسیهٔ فولبرایت او را برای مطالعهٔ مدرسه‌های دینی به پاکستان برد. در ۱۹۹۱ به بانک جهانی پیوست، ۱۱ سال آنجا ماند و انسان‌شناس ارشد آن شد.',
            ps: 'په ۱۹۸۵ کې د فولبرایټ بورس هغه د دیني مدرسو د مطالعې لپاره پاکستان ته یووړ. په ۱۹۹۱ کې له نړیوال بانک سره یوځای شو، ۱۱ کاله هلته پاتې شو او د هغه مشر انسان پېژندونکی شو.',
          },
        ],
      },
      {
        heading: { en: 'Home at last: the finance ministry', fa: 'بازگشت سرانجام: وزارت مالیه', ps: 'په پای کې راستنېدنه: د مالیې وزارت' },
        body: [
          {
            en: 'He returned in December 2001, for the first time in 24 years, as a special advisor to the United Nations, and assisted the UN special representative Lakhdar Brahimi in crafting the Bonn Agreement that set up the post-Taliban order.',
            fa: 'او در دسمبر ۲۰۰۱، نخستین بار پس از ۲۴ سال، چون مشاور ویژهٔ سازمان ملل بازگشت و به لخضر براهیمی، نمایندهٔ ویژهٔ سازمان ملل، در تدوین توافق‌نامهٔ بن که نظم پس از طالبان را بنیان گذاشت، کمک کرد.',
            ps: 'هغه د ۲۰۰۱ په ډسمبر کې، له ۲۴ کلونو وروسته لومړی ځل، د ملګرو ملتونو د ځانګړي سلاکار په توګه راستون شو او د ملګرو ملتونو له ځانګړي استازي لخضر براهیمي سره یې د بن د هوکړې په جوړولو کې مرسته وکړه، هغه هوکړه چې له طالبانو وروسته نظم یې بنسټ کېښود.',
          },
          {
            en: 'As finance minister from June 2002 to December 2004, he is credited with modernising the treasury and streamlining the country’s finances; the magazine Emerging Markets named him Best Finance Minister of Asia for 2003. He later served as chancellor of Kabul University, and in 2008, with Clare Lockhart, he published Fixing Failed States.',
            fa: 'چون وزیر مالیه از جون ۲۰۰۲ تا دسمبر ۲۰۰۴، نوسازی خزانه و سامان‌دهی مالیهٔ کشور به او نسبت داده می‌شود؛ مجلهٔ ایمرجینگ مارکتس او را بهترین وزیر مالیهٔ آسیا در ۲۰۰۳ نامید. بعداً رئیس پوهنتون کابل شد و در ۲۰۰۸ با کلیر لاکهارت کتاب «ترمیم دولت‌های ناکام» را منتشر کرد.',
            ps: 'د ۲۰۰۲ له جون څخه د ۲۰۰۴ تر ډسمبر پورې د مالیې وزیر په توګه، د خزانې نوي کول او د هېواد د مالیې سمبالول هغه ته منسوبېږي؛ د ایمرجنګ مارکېټس مجلې هغه په ۲۰۰۳ کې د اسیا تر ټولو ښه د مالیې وزیر ونوماوه. وروسته د کابل پوهنتون رئیس شو او په ۲۰۰۸ کې یې له کلیر لاکهارت سره د «ناکامو دولتونو سمول» کتاب خپور کړ.',
          },
        ],
      },
      {
        heading: { en: '2014: the election that needed an audit', fa: '۲۰۱۴: انتخاباتی که به بازرسی نیاز داشت', ps: '۲۰۱۴: هغه ټاکنې چې پلټنې ته یې اړتیا وه' },
        body: [
          {
            en: 'Ghani had given up his United States citizenship to stand in the 2009 presidential election, in which he won about 3 percent of the vote. In 2014 some seven million Afghans voted on 5 April; the final first-round results gave Abdullah Abdullah 45 percent and Ghani more than 31 percent.',
            fa: 'غنی تابعیت ایالات متحده‌اش را رها کرده بود تا در انتخابات ریاست‌جمهوری ۲۰۰۹ نامزد شود، که در آن نزدیک ۳ درصد آرا را برد. در ۲۰۱۴ نزدیک هفت میلیون افغان در ۵ اپریل رأی دادند؛ نتایج نهایی دور نخست عبدالله عبدالله را ۴۵ درصد و غنی را بیش از ۳۱ درصد نشان داد.',
            ps: 'غني خپل د متحده ایالاتو تابعیت پرېښی و چې د ۲۰۰۹ په ولسمشریزو ټاکنو کې ودروي، چې په هغو کې یې نږدې ۳ سلنه رایې وګټلې. په ۲۰۱۴ کې نږدې اووه میلیونه افغانانو د اپریل په ۵مه رایه ورکړه؛ د لومړي پړاو وروستیو پایلو عبدالله عبدالله ته ۴۵ سلنه او غني ته له ۳۱ سلنې ډېرې وښودې.',
          },
          {
            en: 'Both campaigns alleged fraud in the 14 June runoff. In July, US Secretary of State John Kerry negotiated an agreement for a complete audit of the votes; the UN-supervised audit showed Ghani winning with 55 percent. Under a power-sharing deal he took office in September 2014, and Abdullah accepted the newly created post of chief executive. Ghani’s running mate was Abdul Rashid Dostum.',
            fa: 'هر دو ستاد در دور دوم ۱۴ جون ادعای تقلب کردند. در جولای، جان کری، وزیر خارجهٔ امریکا، بر سر بازرسی کامل آرا میانجی‌گری کرد؛ بازرسی زیر نظر سازمان ملل غنی را با ۵۵ درصد برنده نشان داد. بر پایهٔ توافق تقسیم قدرت، او در سپتمبر ۲۰۱۴ به قدرت رسید و عبدالله پست تازه‌ساختهٔ ریاست اجرایی را پذیرفت. معاون انتخاباتی غنی عبدالرشید دوستم بود.',
            ps: 'دواړو کمپاینونو د جون د ۱۴مې په دوهم پړاو کې د درغلۍ ادعا وکړه. په جولای کې، د امریکا د بهرنیو چارو وزیر جان کيري د رایو د بشپړې پلټنې هوکړه منځګړې کړه؛ د ملګرو ملتونو تر څارنې لاندې پلټنې غني په ۵۵ سلنې ګټونکی وښود. د واک وېش د هوکړې له مخې هغه د ۲۰۱۴ په سپټمبر کې واک ته ورسېد او عبدالله د اجرایه ریاست نوی جوړ شوی پوست ومنه. د غني ټاکنیز ملګری عبدالرشید دوستم و.',
          },
        ],
      },
      {
        heading: { en: 'A second term, and a deal made without him', fa: 'دورهٔ دوم، و توافقی بدون او', ps: 'دوهمه دوره، او یوه هوکړه بې له هغه' },
        body: [
          {
            en: 'In the election of 28 September 2019, the election commission declared Ghani the winner on 19 February 2020 with about 51 percent of the vote, with Abdullah at about 40 percent. On 9 March 2020 the two men were sworn in as president in rival ceremonies in Kabul. In May 2020 they reached an agreement under which Ghani kept the presidency and Abdullah became head of the High Council for National Reconciliation.',
            fa: 'در انتخابات ۲۸ سپتمبر ۲۰۱۹، کمیسیون انتخابات در ۱۹ فبروری ۲۰۲۰ غنی را با نزدیک ۵۱ درصد آرا برنده اعلام کرد و عبدالله نزدیک ۴۰ درصد داشت. در ۹ مارچ ۲۰۲۰ هر دو مرد در مراسم‌های رقیب در کابل چون رئیس‌جمهور سوگند خوردند. در می ۲۰۲۰ به توافقی رسیدند که بر پایهٔ آن غنی ریاست‌جمهوری را نگه داشت و عبدالله رئیس شورای عالی مصالحهٔ ملی شد.',
            ps: 'د ۲۰۱۹ د سپټمبر د ۲۸مې په ټاکنو کې، د ټاکنو کمیسیون د ۲۰۲۰ د فبرورۍ په ۱۹مه غني په نږدې ۵۱ سلنه رایو ګټونکی اعلان کړ او عبدالله نږدې ۴۰ سلنه درلودې. د ۲۰۲۰ د مارچ په ۹مه دواړو سړیو په کابل کې په سیالو مراسمو کې د ولسمشر په توګه لوړه وکړه. د ۲۰۲۰ په می کې هوکړې ته ورسېدل چې له مخې یې غني ولسمشري وساتله او عبدالله د ملي پخلاینې د عالي شورا مشر شو.',
          },
          {
            en: 'In February 2020 the United States and the Taliban signed an agreement in Doha that excluded Ghani’s government. On 1 March he objected to its provision for releasing 5,000 Taliban prisoners; on 10 March he ordered 1,500 released, and by early September 2020 all 5,000 had been freed. Intra-Afghan talks began in Doha in mid-September 2020. In April 2021 President Biden confirmed the withdrawal would be completed by 31 August 2021; in early August, province after province fell to the Taliban.',
            fa: 'در فبروری ۲۰۲۰ ایالات متحده و طالبان در دوحه توافقی امضا کردند که حکومت غنی را کنار گذاشت. در ۱ مارچ او به مادهٔ رهایی ۵٬۰۰۰ زندانی طالبان اعتراض کرد؛ در ۱۰ مارچ فرمان رهایی ۱٬۵۰۰ تن را داد و تا اوایل سپتمبر ۲۰۲۰ هر ۵٬۰۰۰ تن آزاد شده بودند. گفتگوهای بین‌الافغانی در میانهٔ سپتمبر ۲۰۲۰ در دوحه آغاز شد. در اپریل ۲۰۲۱ رئیس‌جمهور بایدن تأیید کرد که خروج تا ۳۱ اگست ۲۰۲۱ کامل می‌شود؛ در اوایل اگست، ولایت پی ولایت به دست طالبان افتاد.',
            ps: 'د ۲۰۲۰ په فبرورۍ کې متحده ایالاتو او طالبانو په دوحه کې یوه هوکړه لاسلیک کړه چې د غني حکومت یې له پامه غورځولی و. د مارچ په لومړۍ هغه د ۵٬۰۰۰ طالب بندیانو د خوشې کولو پر ماده اعتراض وکړ؛ د مارچ په ۱۰مه یې د ۱٬۵۰۰ تنو د خوشې کولو امر وکړ او د ۲۰۲۰ د سپټمبر تر لومړیو پورې ټول ۵٬۰۰۰ خوشې شوي وو. بین الافغاني خبرې د ۲۰۲۰ د سپټمبر په نیمایي کې په دوحه کې پیل شوې. د ۲۰۲۱ په اپریل کې ولسمشر بایډن تایید کړه چې وتل به د ۲۰۲۱ د اګست تر ۳۱مې بشپړ شي؛ د اګست په لومړیو کې ولایت پسې ولایت د طالبانو لاس ته ولوېد.',
          },
        ],
      },
      {
        heading: { en: '15 August 2021', fa: '۱۵ اگست ۲۰۲۱', ps: 'د ۲۰۲۱ د اګست ۱۵مه' },
        body: [
          {
            en: 'On 15 August 2021 the Taliban took Kabul, and Ghani fled to the United Arab Emirates. Former Afghan ministers and diplomats criticised the swiftness of his departure; some accused him of stealing 169 million dollars in government funds, which he denied. Ghani himself said he had left because he feared being hanged and wanted to prevent widespread bloodshed in the capital.',
            fa: 'در ۱۵ اگست ۲۰۲۱ طالبان کابل را گرفتند و غنی به امارات متحدهٔ عربی گریخت. وزیران و دیپلمات‌های پیشین افغان از سرعت رفتنش انتقاد کردند؛ برخی او را به دزدیدن ۱۶۹ میلیون دالر از اموال حکومت متهم کردند، که او انکار کرد. خود غنی گفت که رفته بود چون می‌ترسید به دار آویخته شود و می‌خواست از خون‌ریزی گسترده در پایتخت جلوگیری کند.',
            ps: 'د ۲۰۲۱ د اګست په ۱۵مه طالبانو کابل ونیو او غني عربي متحده اماراتو ته وتښتېد. پخوانیو افغان وزیرانو او ډیپلوماټانو د هغه د تلو پر چټکتیا نیوکه وکړه؛ ځینو هغه د حکومت له پیسو څخه د ۱۶۹ میلیونه ډالرو په غلا تورن کړ، چې هغه رد کړه. غني پخپله وویل چې ځکه تللی و چې وېرېده ځوړند به شي او غوښتل یې په پلازمېنه کې د پراخې وینې تویېدنې مخه ونیسي.',
          },
          {
            en: 'In February 2022 the United Nations removed Ghani from its list of heads of state.',
            fa: 'در فبروری ۲۰۲۲ سازمان ملل غنی را از فهرست سران دولت‌هایش حذف کرد.',
            ps: 'د ۲۰۲۲ په فبرورۍ کې ملګرو ملتونو غني د دولتونو د مشرانو له نوملړ څخه لرې کړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Ghani served as finance minister from June 2002 to December 2004; Emerging Markets magazine named him Best Finance Minister of Asia for 2003.', fa: 'غنی از جون ۲۰۰۲ تا دسمبر ۲۰۰۴ وزیر مالیه بود؛ مجلهٔ ایمرجینگ مارکتس او را بهترین وزیر مالیهٔ آسیا در ۲۰۰۳ نامید.', ps: 'غني د ۲۰۰۲ له جون څخه د ۲۰۰۴ تر ډسمبر پورې د مالیې وزیر و؛ د ایمرجنګ مارکېټس مجلې هغه په ۲۰۰۳ کې د اسیا تر ټولو ښه د مالیې وزیر ونوماوه.' },
        source: 'EBSCO Research Starters — “Ashraf Ghani”',
      },
      {
        text: { en: 'The UN-supervised audit of the disputed 2014 runoff showed Ghani winning with 55 percent; he took office in September 2014 under a power-sharing deal.', fa: 'بازرسی زیر نظر سازمان ملل از دور دوم مورد مناقشهٔ ۲۰۱۴ غنی را با ۵۵ درصد برنده نشان داد؛ او در سپتمبر ۲۰۱۴ بر پایهٔ توافق تقسیم قدرت به قدرت رسید.', ps: 'د ملګرو ملتونو تر څارنې لاندې د ۲۰۱۴ د شخړه‌ییز دوهم پړاو پلټنې غني په ۵۵ سلنې ګټونکی وښود؛ هغه د ۲۰۱۴ په سپټمبر کې د واک وېش د هوکړې له مخې واک ته ورسېد.' },
        source: 'EBSCO Research Starters — “Ashraf Ghani”',
      },
      {
        text: { en: 'On 15 August 2021 Ghani left Kabul for the United Arab Emirates as the Taliban took the city; in February 2022 the UN removed him from its list of heads of state.', fa: 'در ۱۵ اگست ۲۰۲۱ غنی چون طالبان شهر را گرفتند، کابل را به سوی امارات متحدهٔ عربی ترک کرد؛ در فبروری ۲۰۲۲ سازمان ملل او را از فهرست سران دولت‌هایش حذف کرد.', ps: 'د ۲۰۲۱ د اګست په ۱۵مه غني، کله چې طالبانو ښار ونیو، کابل د عربي متحده اماراتو پر لور پرېښود؛ د ۲۰۲۲ په فبرورۍ کې ملګرو ملتونو هغه د دولتونو د مشرانو له نوملړ څخه لرې کړ.' },
        source: 'EBSCO Research Starters — “Ashraf Ghani”',
      },
    ],
    sources: [
      { label: 'EBSCO Research Starters — Ashraf Ghani (biography)' },
      { label: 'RFE/RL — “‘Tremendous Uncertainty’ As Competing Presidential Oaths Plunge Afghanistan Deeper Into Crisis” (9 March 2020)', url: 'https://www.ecoi.net/en/document/2026284.html' },
      { label: 'Encyclopaedia Britannica — Hamid Karzai (biography)' },
    ],
    credits: [
      'Hero portrait (Ashraf Ghani at the Munich Security Conference, 2017): Mueller / MSC — CC BY 3.0 de — via Wikimedia Commons.',
    ],
    related: ['hamid-karzai', 'abdullah-abdullah', 'abdul-rashid-dostum'],
  },
  {
    slug: 'hamid-karzai',
    sections: [
      {
        heading: { en: 'The Popalzai chief’s son', fa: 'پسر رئیس پوپلزی', ps: 'د پوپلزیو د مشر زوی' },
        body: [
          {
            en: 'Hamid Karzai was born on 24 December 1957 in Kandahar, the son of the chief of the Popalzai Pashtuns; his father and grandfather had served under King Zahir Shah. He took a master’s degree in political science at Himachal Pradesh University in India in 1982.',
            fa: 'حامد کرزی در ۲۴ دسمبر ۱۹۵۷ در قندهار زاده شد، پسر رئیس پشتون‌های پوپلزی؛ پدر و پدربزرگش زیر شاه ظاهر شاه خدمت کرده بودند. او در ۱۹۸۲ از پوهنتون هیماچال پرادش هند در علوم سیاسی ماستری گرفت.',
            ps: 'حامد کرزی د ۱۹۵۷ د ډسمبر په ۲۴مه په کندهار کې وزېږېد، د پوپلزیو پښتنو د مشر زوی؛ پلار او نیکه یې د پاچا ظاهر شاه په دوره کې خدمت کړی و. هغه په ۱۹۸۲ کې د هند د هیماچل پردېش له پوهنتون څخه په سیاسي علومو کې ماسټري واخیسته.',
          },
          {
            en: 'When a Soviet-imposed regime took power, the family left Afghanistan in the 1980s and settled in Pakistan. Karzai worked with the mujahideen during the war and travelled often to the United States to seek support for them.',
            fa: 'چون رژیمی تحمیل‌شده از شوروی به قدرت رسید، خانواده در دههٔ ۱۹۸۰ افغانستان را ترک کرد و در پاکستان جاگزین شد. کرزی در جنگ با مجاهدین کار کرد و بارها برای جلب حمایت از آنان به ایالات متحده سفر کرد.',
            ps: 'کله چې د شوروي له خوا تحمیل شوی رژیم واک ته ورسېد، کورنۍ په ۱۹۸۰مو کلونو کې افغانستان پرېښود او په پاکستان کې مېشته شوه. کرزی په جګړه کې له مجاهدینو سره کار وکړ او د هغوی د ملاتړ لپاره یې ډېر ځله متحده ایالاتو ته سفرونه وکړل.',
          },
        ],
      },
      {
        heading: { en: 'Minister, exile, and a father’s assassination', fa: 'وزیر، تبعید و ترور پدر', ps: 'وزیر، جلاوطني او د پلار وژنه' },
        body: [
          {
            en: 'In the mujahideen coalition government of 1992 Karzai served as deputy foreign minister; he resigned in 1994 amid infighting. He was at first supportive of the Taliban movement, then came to oppose it, and lived in exile in Pakistan.',
            fa: 'در حکومت ائتلافی مجاهدین در ۱۹۹۲ کرزی معاون وزارت خارجه بود؛ در ۱۹۹۴ در میانهٔ نزاع‌های داخلی استعفا داد. نخست از جنبش طالبان حمایت می‌کرد، سپس مخالفش شد و در پاکستان در تبعید زیست.',
            ps: 'د ۱۹۹۲ د مجاهدینو په ائتلافي حکومت کې کرزی د بهرنیو چارو مرستیال وزیر و؛ په ۱۹۹۴ کې یې د کورنیو شخړو په مینځ کې استعفا ورکړه. لومړی یې د طالبانو له خوځښت ملاتړ کاوه، بیا یې مخالف شو او په پاکستان کې یې په جلاوطنۍ کې ژوند کاوه.',
          },
          {
            en: 'In July 1999 his father was assassinated — an act Karzai blamed on the Taliban — and the leadership of the Popalzai passed to him.',
            fa: 'در جولای ۱۹۹۹ پدرش ترور شد — کاری که کرزی طالبان را مسئولش دانست — و رهبری پوپلزی به او رسید.',
            ps: 'د ۱۹۹۹ په جولای کې یې پلار ووژل شو — هغه کار چې کرزی یې طالبان پړ وبلل — او د پوپلزیو مشري هغه ته ورسېده.',
          },
        ],
      },
      {
        heading: { en: 'December 2001: chairman of the interim administration', fa: 'دسمبر ۲۰۰۱: رئیس ادارهٔ موقت', ps: 'ډسمبر ۲۰۰۱: د موقتې ادارې مشر' },
        body: [
          {
            en: 'After the attacks of 11 September 2001, Karzai returned to Afghanistan to rally support for the US-led mission. The Taliban regime collapsed by mid-November 2001; Karzai was named chair of the interim administration and sworn in late that December.',
            fa: 'پس از حملات ۱۱ سپتمبر ۲۰۰۱، کرزی به افغانستان بازگشت تا برای مأموریت به رهبری امریکا حمایت گرد آورد. رژیم طالبان تا میانهٔ نومبر ۲۰۰۱ فروپاشید؛ کرزی رئیس ادارهٔ موقت نامیده شد و در اواخر همان دسمبر سوگند خورد.',
            ps: 'د ۲۰۰۱ د سپټمبر له ۱۱مې بریدونو وروسته، کرزی افغانستان ته راستون شو چې د امریکا په مشرۍ ماموریت لپاره ملاتړ راټول کړي. د طالبانو رژیم د ۲۰۰۱ د نومبر تر نیمایي ولوېد؛ کرزی د موقتې ادارې مشر ونومول شو او د هماغه ډسمبر په پای کې یې لوړه وکړه.',
          },
          {
            en: 'In June 2002 a Loya Jirga chose him president of the transitional government. A new constitution was approved in January 2004, and that year he won Afghanistan’s first direct presidential election.',
            fa: 'در جون ۲۰۰۲ لویه جرگه او را رئیس‌جمهور حکومت انتقالی برگزید. قانون اساسی تازه در جنوری ۲۰۰۴ تصویب شد و همان سال او نخستین انتخابات مستقیم ریاست‌جمهوری افغانستان را برد.',
            ps: 'د ۲۰۰۲ په جون کې یوې لویې جرګې هغه د انتقالي حکومت ولسمشر وټاکه. نوی اساسي قانون د ۲۰۰۴ په جنورۍ کې تصویب شو او هماغه کال هغه د افغانستان لومړۍ مستقیمې ولسمشریزې ټاکنې وګټلې.',
          },
        ],
        image: {
          src: worldMedia('hamid-karzai/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Hamid_Karzai_became_winner_at_the_2002_Loya_Jirga.jpg'),
          caption: {
            en: 'Karzai surrounded by supporters after winning the vote at the Loya Jirga, Kabul, June 2002.',
            fa: 'کرزی در میان هوادارانش پس از بردن رأی در لویه جرگه، کابل، جون ۲۰۰۲.',
            ps: 'کرزی د خپلو ملاتړو په مینځ کې په لویه جرګه کې د رایو له ګټلو وروسته، کابل، جون ۲۰۰۲.',
          },
        },
      },
      {
        heading: { en: 'The second term: an audit, a surge, a refused signature', fa: 'دورهٔ دوم: بازرسی، افزایش نیرو، امضای ناکرده', ps: 'دوهمه دوره: پلټنه، د ځواکونو زیاتوالی، نه لاسلیک شوې هوکړه' },
        body: [
          {
            en: 'Britannica records the charges that gathered around his government: allegations of corruption, a record opium harvest in 2007, a resurgent Taliban, and attempts on his own life. In the 2009 election, an audit by the Electoral Complaints Commission invalidated votes from more than 200 polling stations — nearly a third of Karzai’s votes — and his share fell to 49.7 percent, making a runoff necessary. He conceded to the runoff on 20 October; Abdullah Abdullah then withdrew, the runoff was cancelled, and Karzai was inaugurated for a second term.',
            fa: 'بریتانیکا اتهام‌هایی را که گرد حکومتش جمع شد ثبت می‌کند: ادعاهای فساد، برداشت رکوردی تریاک در ۲۰۰۷، طالبان دوباره‌جان‌گرفته و سوءقصدها به جان خودش. در انتخابات ۲۰۰۹، بازرسی کمیسیون شکایات انتخاباتی آرای بیش از ۲۰۰ مرکز رأی‌گیری را باطل کرد — نزدیک یک‌سوم آرای کرزی — و سهمش به ۴۹٫۷ درصد افتاد و دور دوم لازم شد. او در ۲۰ اکتبر دور دوم را پذیرفت؛ سپس عبدالله عبدالله کنار کشید، دور دوم لغو شد و کرزی برای دورهٔ دوم سوگند خورد.',
            ps: 'بریتانیکا هغه تورونه ثبتوي چې د هغه د حکومت په شاوخوا کې راټول شول: د فساد ادعاوې، په ۲۰۰۷ کې د اپینو رېکارډ حاصلات، بیا راژوندي شوي طالبان او پر خپل ژوند یې بریدونه. د ۲۰۰۹ په ټاکنو کې، د ټاکنیزو شکایتونو کمیسیون پلټنې د ۲۰۰ څخه د ډېرو رایو مرکزونو رایې باطلې کړې — د کرزی نږدې درېیمه برخه رایې — او د هغه برخه ۴۹٫۷ سلنې ته راټیټه شوه او دوهم پړاو اړین شو. هغه د اکتوبر په ۲۰مه دوهم پړاو ومنه؛ بیا عبدالله عبدالله شا شو، دوهم پړاو لغوه شو او کرزی د دوهمې دورې لپاره لوړه وکړه.',
          },
          {
            en: 'Foreign troops in Afghanistan rose to about 150,000 by 2010. Karzai criticised US troops over civilian casualties and US diplomats over Pakistan. In 2013–14 he refused to sign the agreement that would authorise US troops to remain beyond 2014; his successor, Ashraf Ghani, signed it days after taking office in September 2014.',
            fa: 'نیروهای خارجی در افغانستان تا ۲۰۱۰ به نزدیک ۱۵۰٬۰۰۰ تن رسیدند. کرزی از نیروهای امریکایی بر سر تلفات غیرنظامیان و از دیپلمات‌های امریکایی بر سر پاکستان انتقاد کرد. در ۲۰۱۳–۱۴ او از امضای توافقی که ماندن نیروهای امریکایی را پس از ۲۰۱۴ مجاز می‌کرد، خودداری کرد؛ جانشینش، اشرف غنی، چند روز پس از به قدرت رسیدن در سپتمبر ۲۰۱۴ آن را امضا کرد.',
            ps: 'په افغانستان کې بهرني ځواکونه تر ۲۰۱۰ پورې نږدې ۱۵۰۰۰۰ ته ورسېدل. کرزی د ملکي تلفاتو له امله پر امریکایي ځواکونو او د پاکستان له امله پر امریکایي ډیپلوماټانو نیوکه وکړه. په ۲۰۱۳–۱۴ کې هغه د هغې هوکړې له لاسلیک کولو ډډه وکړه چې له ۲۰۱۴ وروسته به یې د امریکایي ځواکونو پاتې کېدل مجاز کول؛ ځایناستي یې، اشرف غني، د ۲۰۱۴ په سپټمبر کې له واک ته رسېدو څو ورځې وروسته هغه لاسلیک کړه.',
          },
        ],
      },
      {
        heading: { en: 'After the palace', fa: 'پس از قصر', ps: 'له ماڼۍ وروسته' },
        body: [
          {
            en: 'Out of office, Karzai remained in Kabul, a critic of American involvement and a supporter, as a private citizen, of a peaceful arrangement with the Taliban. In 2021, after Ghani fled the country, Karzai and Abdullah took a leading role in negotiations with the Taliban.',
            fa: 'بیرون از قدرت، کرزی در کابل ماند، منتقد حضور امریکا و، چون شهروندی عادی، پشتیبان سازشی مسالمت‌آمیز با طالبان. در ۲۰۲۱، پس از آن که غنی از کشور گریخت، کرزی و عبدالله در مذاکرات با طالبان نقشی پیشرو گرفتند.',
            ps: 'له واکه بهر، کرزی په کابل کې پاتې شو، د امریکا د ښکېلتیا نیوکه کوونکی او، د یوه عادي ښاریز په توګه، له طالبانو سره د سوله‌ییز جوړجاړي ملاتړی. په ۲۰۲۱ کې، وروسته له هغه چې غني له هېواد څخه وتښتېد، کرزی او عبدالله له طالبانو سره په خبرو کې مخکښ رول واخیست.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Karzai was sworn in as chair of the interim administration in late December 2001, weeks after the Taliban regime collapsed.', fa: 'کرزی در اواخر دسمبر ۲۰۰۱، هفته‌ها پس از فروپاشی رژیم طالبان، چون رئیس ادارهٔ موقت سوگند خورد.', ps: 'کرزی د ۲۰۰۱ د ډسمبر په پای کې، د طالبانو د رژیم له لوېدو اوونۍ وروسته، د موقتې ادارې د مشر په توګه لوړه وکړه.' },
        source: 'Encyclopaedia Britannica — “Hamid Karzai”',
      },
      {
        text: { en: 'In 2009 an Electoral Complaints Commission audit cut Karzai’s vote share to 49.7 percent; the runoff was cancelled after Abdullah Abdullah withdrew, and Karzai began a second term.', fa: 'در ۲۰۰۹ بازرسی کمیسیون شکایات انتخاباتی سهم آرای کرزی را به ۴۹٫۷ درصد رساند؛ دور دوم پس از کناره‌گیری عبدالله عبدالله لغو شد و کرزی دورهٔ دوم را آغاز کرد.', ps: 'په ۲۰۰۹ کې د ټاکنیزو شکایتونو کمیسیون پلټنې د کرزی د رایو برخه ۴۹٫۷ سلنې ته راوسته؛ دوهم پړاو د عبدالله عبدالله له شا کېدو وروسته لغوه شو او کرزی دوهمه دوره پیل کړه.' },
        source: 'Encyclopaedia Britannica — “Hamid Karzai”',
      },
      {
        text: { en: 'Karzai refused to sign the agreement authorising US troops beyond 2014; Ashraf Ghani signed it days after taking office in September 2014.', fa: 'کرزی از امضای توافق ماندن نیروهای امریکایی پس از ۲۰۱۴ خودداری کرد؛ اشرف غنی چند روز پس از به قدرت رسیدن در سپتمبر ۲۰۱۴ آن را امضا کرد.', ps: 'کرزی له ۲۰۱۴ وروسته د امریکایي ځواکونو د پاتې کېدو د هوکړې له لاسلیک کولو ډډه وکړه؛ اشرف غني د ۲۰۱۴ په سپټمبر کې له واک ته رسېدو څو ورځې وروسته هغه لاسلیک کړه.' },
        source: 'Encyclopaedia Britannica — “Hamid Karzai”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hamid Karzai (biography)' },
    ],
    credits: [
      'Hero portrait (Hamid Karzai listening to President Barack Obama, Kabul, 2012): Pete Souza — Public domain — via Wikimedia Commons.',
      'Section photograph (Karzai at the Loya Jirga, June 2002): Unknown author — Public domain — via Wikimedia Commons.',
    ],
    related: ['ashraf-ghani', 'abdullah-abdullah', 'burhanuddin-rabbani'],
  },
  {
    slug: 'burhanuddin-rabbani',
    sections: [
      {
        heading: { en: 'A scholar at the head of Jamiat', fa: 'دانشمندی در رأس جمعیت', ps: 'یو عالم د جمعیت په سر کې' },
        body: [
          {
            en: 'Burhanuddin Rabbani led Jamiat-e Islami, one of the mujahideen parties that fought the Soviet-backed government through the 1980s. When that government fell in April 1992, the mujahideen parties divided power under a sharing agreement.',
            fa: 'برهان‌الدین ربانی جمعیت اسلامی را رهبری می‌کرد، یکی از حزب‌های مجاهدین که در دههٔ ۱۹۸۰ با حکومت پشتیبانی‌شده از شوروی جنگیدند. چون آن حکومت در اپریل ۱۹۹۲ سقوط کرد، حزب‌های مجاهدین قدرت را بر پایهٔ توافقی تقسیم کردند.',
            ps: 'برهان الدین رباني د جمعیت اسلامي مشري کوله، د مجاهدینو له ګوندونو څخه یو چې په ۱۹۸۰مو کلونو کې یې د شوروي په ملاتړ حکومت سره جګړه وکړه. کله چې هغه حکومت د ۱۹۹۲ په اپریل کې ولوېد، د مجاهدینو ګوندونو واک د یوې هوکړې له مخې ووېشه.',
          },
        ],
      },
      {
        heading: { en: 'President, June 1992', fa: 'رئیس‌جمهور، جون ۱۹۹۲', ps: 'ولسمشر، جون ۱۹۹۲' },
        body: [
          {
            en: 'After Sibghatullah Mujaddedi’s two months as interim president, the presidency passed to Rabbani in June 1992. In mid-December 1992 an assembly of some 1,400 representatives in Kabul voted — 916 to 59, with 366 abstentions — to elect him to a full two-year term, the Library of Congress records.',
            fa: 'پس از دو ماه ریاست موقت صبغت‌الله مجددی، ریاست‌جمهوری در جون ۱۹۹۲ به ربانی رسید. در میانهٔ دسمبر ۱۹۹۲ مجلسی از نزدیک ۱٬۴۰۰ نماینده در کابل رأی داد — ۹۱۶ در برابر ۵۹، با ۳۶۶ ممتنع — که او را برای دوره‌ای کامل دوساله برگزیند، چنان که کتابخانهٔ کنگره ثبت می‌کند.',
            ps: 'د صبغت الله مجددي له دوو میاشتو موقتې ولسمشرۍ وروسته، ولسمشري د ۱۹۹۲ په جون کې رباني ته ورسېده. د ۱۹۹۲ د ډسمبر په نیمایي کې په کابل کې د نږدې ۱٬۴۰۰ استازو یوې غونډې رایه ورکړه — ۹۱۶ د ۵۹ پر وړاندې، له ۳۶۶ ممتنعو سره — چې هغه د بشپړې دوه کلنې دورې لپاره وټاکي، لکه څنګه چې د کانګرس کتابتون ثبتوي.',
          },
        ],
      },
      {
        heading: { en: 'The term that did not end', fa: 'دوره‌ای که پایان نیافت', ps: 'هغه دوره چې پای ته ونه رسېده' },
        body: [
          {
            en: 'When his two-year term expired, Rabbani refused to relinquish power to a successor. Over the following three years, Britannica records, rocket attacks by opposition forces — primarily those of Gulbuddin Hekmatyar — caused severe damage to large sections of Kabul.',
            fa: 'چون دورهٔ دوساله‌اش پایان یافت، ربانی از واگذاری قدرت به جانشین خودداری کرد. در سه سال پس از آن، چنان که بریتانیکا ثبت می‌کند، حملات راکتی نیروهای مخالف — بیشتر نیروهای گلبدین حکمتیار — بخش‌های بزرگی از کابل را سخت ویران کرد.',
            ps: 'کله چې یې دوه کلنه دوره پای ته ورسېده، رباني ځایناستي ته د واک له سپارلو ډډه وکړه. په راتلونکو درېیو کلونو کې، لکه څنګه چې بریتانیکا ثبتوي، د مخالفو ځواکونو — ډېری د ګلبدین حکمتیار — راکټي بریدونو د کابل لویې برخې سختې ویجاړې کړې.',
          },
        ],
      },
      {
        heading: { en: 'Exile, recognition, and a brief return', fa: 'تبعید، رسمیت و بازگشتی کوتاه', ps: 'جلاوطني، رسمیت او لنډ راستنېدنه' },
        body: [
          {
            en: 'In September 1996 the Taliban took Kabul and Rabbani fled. His government nevertheless remained the one recognised internationally, and its representatives kept Afghanistan’s seat abroad through the Taliban years.',
            fa: 'در سپتمبر ۱۹۹۶ طالبان کابل را گرفتند و ربانی گریخت. با این همه، حکومتش همان حکومتی ماند که جهان به رسمیت می‌شناخت و نمایندگانش در سال‌های طالبان کرسی افغانستان را در بیرون نگه داشتند.',
            ps: 'د ۱۹۹۶ په سپټمبر کې طالبانو کابل ونیو او رباني وتښتېد. سره له دې، د هغه حکومت هماغه پاتې شو چې نړۍ په رسمیت پېژنده او استازو یې د طالبانو په کلونو کې په بهر کې د افغانستان څوکۍ وساتله.',
          },
          {
            en: 'In November 2001, as the Taliban fell, Rabbani returned as temporary president, and in December he handed power to Hamid Karzai’s interim administration.',
            fa: 'در نومبر ۲۰۰۱، چون طالبان سقوط می‌کردند، ربانی چون رئیس‌جمهور موقت بازگشت و در دسمبر قدرت را به ادارهٔ موقت حامد کرزی سپرد.',
            ps: 'د ۲۰۰۱ په نومبر کې، کله چې طالبان لوېدل، رباني د موقت ولسمشر په توګه راستون شو او په ډسمبر کې یې واک د حامد کرزی موقتې ادارې ته وسپاره.',
          },
        ],
      },
      {
        heading: { en: 'The peace council, and 20 September 2011', fa: 'شورای صلح، و ۲۰ سپتمبر ۲۰۱۱', ps: 'د سولې شورا، او د ۲۰۱۱ د سپټمبر ۲۰مه' },
        body: [
          {
            en: 'In October 2010 President Karzai appointed Rabbani head of the 68-member High Peace Council, charged with opening talks with the Taliban. On 20 September 2011 he was killed at his home in Kabul in an apparent suicide attack, as he was meeting members of the Taliban in a bid to bring about a rapprochement; the UN Secretary-General Ban Ki-moon and the UN mission in Afghanistan condemned the killing.',
            fa: 'در اکتبر ۲۰۱۰ رئیس‌جمهور کرزی ربانی را رئیس شورای عالی صلح ۶۸ عضوی کرد، که مأمور گشودن گفتگو با طالبان بود. در ۲۰ سپتمبر ۲۰۱۱ او در خانه‌اش در کابل، در حمله‌ای که انتحاری به نظر می‌رسید، کشته شد، در حالی که با اعضای طالبان برای نزدیک‌سازی دیدار می‌کرد؛ بان کی‌مون، سرمنشی سازمان ملل، و هیئت سازمان ملل در افغانستان این کشتن را محکوم کردند.',
            ps: 'د ۲۰۱۰ په اکتوبر کې ولسمشر کرزی رباني د سولې د ۶۸ کسیزې عالي شورا مشر کړ، چې له طالبانو سره د خبرو پرانیستلو دنده یې درلوده. د ۲۰۱۱ د سپټمبر په ۲۰مه هغه په کابل کې په خپل کور کې، په یوه برید کې چې ځانمرګی ښکارېده، ووژل شو، په داسې حال کې چې د نږدې کېدو لپاره یې د طالبانو له غړو سره لیدل؛ د ملګرو ملتونو سرمنشي بان کی مون او په افغانستان کې د ملګرو ملتونو ماموریت دا وژنه وغندله.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'In December 1992 a Kabul assembly of some 1,400 representatives elected Rabbani to a full two-year term by 916 votes to 59.', fa: 'در دسمبر ۱۹۹۲ مجلسی از نزدیک ۱٬۴۰۰ نماینده در کابل ربانی را با ۹۱۶ رأی در برابر ۵۹ برای دوره‌ای کامل دوساله برگزید.', ps: 'د ۱۹۹۲ په ډسمبر کې په کابل کې د نږدې ۱٬۴۰۰ استازو غونډې رباني په ۹۱۶ رایو د ۵۹ پر وړاندې د بشپړې دوه کلنې دورې لپاره وټاکه.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 127',
      },
      {
        text: { en: 'Rabbani refused to relinquish power when his two-year term expired; the Taliban took Kabul in September 1996 and he fled.', fa: 'ربانی چون دورهٔ دوساله‌اش پایان یافت، از واگذاری قدرت خودداری کرد؛ طالبان در سپتمبر ۱۹۹۶ کابل را گرفتند و او گریخت.', ps: 'رباني کله چې یې دوه کلنه دوره پای ته ورسېده، د واک له سپارلو ډډه وکړه؛ طالبانو د ۱۹۹۶ په سپټمبر کې کابل ونیو او هغه وتښتېد.' },
        source: 'Encyclopaedia Britannica — Afghanistan, the civil war years',
      },
      {
        text: { en: 'Rabbani was killed on 20 September 2011 at his Kabul home in an apparent suicide attack while meeting Taliban members in a bid for rapprochement.', fa: 'ربانی در ۲۰ سپتمبر ۲۰۱۱ در خانه‌اش در کابل، در حمله‌ای که انتحاری به نظر می‌رسید، هنگامی که برای نزدیک‌سازی با اعضای طالبان دیدار می‌کرد، کشته شد.', ps: 'رباني د ۲۰۱۱ د سپټمبر په ۲۰مه په کابل کې په خپل کور کې، په یوه برید کې چې ځانمرګی ښکارېده، ووژل شو، په داسې حال کې چې د نږدې کېدو لپاره یې د طالبانو له غړو سره لیدل.' },
        source: 'UN News — 20 September 2011',
      },
    ],
    sources: [
      { label: 'UN News — Rabbani assassination report, 20 September 2011' },
      { label: 'Library of Congress — Afghanistan Country Study, ch. 127–128' },
      { label: 'Encyclopaedia Britannica — Afghanistan, the civil war years' },
    ],
    credits: [
      'Hero portrait (Burhanuddin Rabbani at a peace conference in Nangarhar, 21 December 2010): Combined Joint Task Force 101 (DVIDS) — Public domain — via Wikimedia Commons.',
    ],
    related: ['sibghatullah-mujaddedi', 'gulbuddin-hekmatyar', 'hamid-karzai'],
  },
  {
    slug: 'sibghatullah-mujaddedi',
    sections: [
      {
        heading: { en: 'A mujahideen leader of the National Liberation Front', fa: 'رهبر مجاهدین جبههٔ نجات ملی', ps: 'د ملي نجات د جبهې مجاهد مشر' },
        body: [
          {
            en: 'Sibghatullah Mujaddedi, an ethnic Pashtun, led the Afghan National Liberation Front, one of the mujahideen factions that fought the Soviet occupation through the 1980s.',
            fa: 'صبغت‌الله مجددی، پشتونی، جبههٔ نجات ملی افغانستان را رهبری می‌کرد، یکی از جناح‌های مجاهدین که در دههٔ ۱۹۸۰ با اشغال شوروی جنگیدند.',
            ps: 'صبغت الله مجددي، یوه پښتون، د افغانستان د ملي نجات جبهې مشري کوله، د مجاهدینو له ډلو څخه یوه چې په ۱۹۸۰مو کلونو کې یې د شوروي له اشغال سره جګړه وکړه.',
          },
        ],
      },
      {
        heading: { en: 'Two months as interim president', fa: 'دو ماه رئیس‌جمهور موقت', ps: 'دوه میاشتې موقت ولسمشر' },
        body: [
          {
            en: 'When the communist regime collapsed in April 1992, mujahideen leaders struck a power-sharing deal, and Mujaddedi was chosen as interim president. He had, the Library of Congress records, little chance to organise a government in two months.',
            fa: 'چون رژیم کمونیستی در اپریل ۱۹۹۲ فروپاشید، رهبران مجاهدین بر سر تقسیم قدرت توافق کردند و مجددی رئیس‌جمهور موقت برگزیده شد. کتابخانهٔ کنگره ثبت می‌کند که او در دو ماه فرصت چندانی برای سامان‌دادن حکومت نداشت.',
            ps: 'کله چې کمونیسټ رژیم د ۱۹۹۲ په اپریل کې ولوېد، د مجاهدینو مشرانو د واک وېش هوکړه وکړه او مجددي موقت ولسمشر وټاکل شو. د کانګرس کتابتون ثبتوي چې هغه په دوو میاشتو کې د حکومت د سمبالولو ډېر فرصت نه درلود.',
          },
          {
            en: 'In those weeks he was nearly killed when his plane was hit by a rocket fired by Hekmatyar’s Hezb party, and he raised the militia commander Abdul Rashid Dostum’s rank from militia chief to senior army general. He attempted to extend his short term but lacked the leverage to do so.',
            fa: 'در همان هفته‌ها نزدیک بود کشته شود، چون طیاره‌اش را راکتی از حزب اسلامی حکمتیار زد، و او رتبهٔ فرماندهٔ ملیشیا عبدالرشید دوستم را از رئیس ملیشیا به جنرال ارشد اردو بلند کرد. او کوشید دورهٔ کوتاهش را تمدید کند، اما اهرم آن را نداشت.',
            ps: 'په هماغو اوونیو کې نږدې و چې ووژل شي، ځکه الوتکه یې د حکمتیار د حزب راکټ ووهله، او هغه د ملیشې قومندان عبدالرشید دوستم رتبه له ملیشه مشر څخه د اردو لوړ جنرال ته لوړه کړه. هغه هڅه وکړه خپله لنډه دوره وغځوي، خو د هغه وس یې نه درلود.',
          },
        ],
      },
      {
        heading: { en: 'The handover to Rabbani', fa: 'واگذاری به ربانی', ps: 'رباني ته سپارنه' },
        body: [
          {
            en: 'After two months, in June 1992, the presidency passed from interim president Mujaddedi to Burhanuddin Rabbani — the handover the power-sharing deal had set out.',
            fa: 'پس از دو ماه، در جون ۱۹۹۲، ریاست‌جمهوری از رئیس‌جمهور موقت مجددی به برهان‌الدین ربانی گذشت — واگذاری‌ای که توافق تقسیم قدرت مقرر کرده بود.',
            ps: 'له دوو میاشتو وروسته، د ۱۹۹۲ په جون کې، ولسمشري له موقت ولسمشر مجددي څخه برهان الدین رباني ته تېره شوه — هغه سپارنه چې د واک وېش هوکړې ټاکلې وه.',
          },
        ],
      },
      {
        heading: { en: 'Elder statesman of the republic', fa: 'بزرگ دولتمرد جمهوری', ps: 'د جمهوریت مشر دولتي سړی' },
        body: [
          {
            en: 'After 2001 Mujaddedi returned to public life at the head of the new order’s institutions: he chaired the Loya Jirga that approved the new constitution, and in December 2005 he was elected head of the 102-seat upper house, the Meshrano Jirga. In 2013 he chaired a gathering of tribal elders that endorsed a deal allowing US troops to remain in Afghanistan.',
            fa: 'پس از ۲۰۰۱ مجددی در رأس نهادهای نظم تازه به زندگی عمومی بازگشت: او لویه جرگه‌ای را که قانون اساسی تازه را تصویب کرد، ریاست کرد و در دسمبر ۲۰۰۵ رئیس مجلس سنا، مشرانو جرگهٔ ۱۰۲ کرسی، برگزیده شد. در ۲۰۱۳ او گردهمایی بزرگان قبیله‌ای را ریاست کرد که توافقی را تأیید کرد که ماندن نیروهای امریکایی را در افغانستان مجاز می‌کرد.',
            ps: 'له ۲۰۰۱ وروسته مجددي د نوي نظم د بنسټونو په سر کې عامه ژوند ته راستون شو: هغه یې لویه جرګه مشري وکړه چې نوی اساسي قانون یې تصویب کړ او د ۲۰۰۵ په ډسمبر کې د ۱۰۲ څوکیو مشرانو جرګې مشر وټاکل شو. په ۲۰۱۳ کې هغه د قومي مشرانو یوې غونډې مشري وکړه چې هغه هوکړه یې تایید کړه چې په افغانستان کې د امریکایي ځواکونو پاتې کېدل یې مجاز کول.',
          },
          {
            en: 'He died late on 11 February 2019 in a hospital in Kabul, aged 93.',
            fa: 'او در اواخر ۱۱ فبروری ۲۰۱۹ در شفاخانه‌ای در کابل، در ۹۳ سالگی، درگذشت.',
            ps: 'هغه د ۲۰۱۹ د فبرورۍ د ۱۱مې په ناوخته په کابل کې په یوه روغتون کې، د ۹۳ کلونو په عمر، ومړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mujaddedi served as interim president for two months in 1992 under the mujahideen power-sharing deal, then handed the presidency to Burhanuddin Rabbani.', fa: 'مجددی در ۱۹۹۲ بر پایهٔ توافق تقسیم قدرت مجاهدین دو ماه رئیس‌جمهور موقت بود، سپس ریاست‌جمهوری را به برهان‌الدین ربانی سپرد.', ps: 'مجددي په ۱۹۹۲ کې د مجاهدینو د واک وېش هوکړې له مخې دوه میاشتې موقت ولسمشر و، بیا یې ولسمشري برهان الدین رباني ته وسپارله.' },
        source: 'Encyclopaedia Britannica — Afghanistan, the civil war years; RFE/RL obituary, February 2019',
      },
      {
        text: { en: 'As interim president he was nearly killed when his plane was hit by a rocket of Hekmatyar’s Hezb party.', fa: 'چون رئیس‌جمهور موقت نزدیک بود کشته شود، چون طیاره‌اش را راکت حزب حکمتیار زد.', ps: 'د موقت ولسمشر په توګه نږدې و چې ووژل شي، ځکه الوتکه یې د حکمتیار د حزب راکټ ووهله.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 127',
      },
      {
        text: { en: 'Mujaddedi died on 11 February 2019 in a Kabul hospital, aged 93.', fa: 'مجددی در ۱۱ فبروری ۲۰۱۹ در شفاخانه‌ای در کابل، در ۹۳ سالگی، درگذشت.', ps: 'مجددي د ۲۰۱۹ د فبرورۍ په ۱۱مه په کابل کې په یوه روغتون کې، د ۹۳ کلونو په عمر، ومړ.' },
        source: 'RFE/RL — obituary, February 2019',
      },
    ],
    sources: [
      { label: 'RFE/RL — obituary of Sibghatullah Mujaddedi, February 2019' },
      { label: 'Library of Congress — Afghanistan Country Study, ch. 127' },
      { label: 'Encyclopaedia Britannica — Afghanistan, the civil war years' },
    ],
    credits: [
      'Hero image: no verified free photograph of Sibghatullah Mujaddedi is held on Wikimedia Commons; the hero shows the Gardens of Babur in Kabul, the city where he held the interim presidency (USAID Afghanistan — Public domain — via Wikimedia Commons).',
    ],
    related: ['burhanuddin-rabbani', 'mohammad-najibullah', 'gulbuddin-hekmatyar'],
  },
  {
    slug: 'mohammad-najibullah',
    sections: [
      {
        heading: { en: 'A doctor who never practised', fa: 'داکتری که هرگز طبابت نکرد', ps: 'یو ډاکټر چې هېڅکله یې طبابت ونه کړ' },
        body: [
          {
            en: 'Mohammad Najibullah was born in 1947 in Gardez, in Paktia Province, into a prominent Pashtun family. He studied at Habibia High School in Kabul and read medicine at Kabul University from 1964, taking his degree in 1975; he never practised medicine.',
            fa: 'محمد نجیب‌الله در ۱۹۴۷ در گردیز، ولایت پکتیا، در خانواده‌ای نامور پشتون زاده شد. در لیسهٔ حبیبیهٔ کابل درس خواند و از ۱۹۶۴ در پوهنتون کابل طب خواند و در ۱۹۷۵ درجه‌اش را گرفت؛ هرگز طبابت نکرد.',
            ps: 'محمد نجیب‌الله په ۱۹۴۷ کې د پکتیا په ګردېز کې، په یوه نامتو پښتنه کورنۍ کې وزېږېد. د کابل په حبیبیه لېسه کې یې زده کړې وکړې او له ۱۹۶۴ څخه یې د کابل په پوهنتون کې طب ولوست او په ۱۹۷۵ کې یې درجه واخیسته؛ هېڅکله یې طبابت ونه کړ.',
          },
          {
            en: 'As a student he joined the Parcham faction of the People’s Democratic Party of Afghanistan in 1965, and he was twice imprisoned for political activity under King Zahir Shah.',
            fa: 'چون محصل در ۱۹۶۵ به جناح پرچم حزب دموکراتیک خلق افغانستان پیوست و زیر شاه ظاهر شاه دوبار به خاطر فعالیت سیاسی زندانی شد.',
            ps: 'د زده کوونکي په توګه هغه په ۱۹۶۵ کې د افغانستان د خلق ډیموکراټیک ګوند له پرچم ډلې سره یوځای شو او د پاچا ظاهر شاه په دوره کې دوه ځله د سیاسي فعالیت له امله بندي شو.',
          },
        ],
      },
      {
        heading: { en: 'Ambassador, exile, and the KhAD', fa: 'سفیر، تبعید و خاد', ps: 'سفیر، جلاوطني او خاد' },
        body: [
          {
            en: 'After the coup of April 1978 he was named ambassador to Iran, but within months he was dismissed, accused of plotting against the Khalq-led government, and he lived in exile in eastern Europe until December 1979. In 1980 he was appointed head of the State Information Service, the KhAD, which he led until 1985.',
            fa: 'پس از کودتای اپریل ۱۹۷۸ او سفیر ایران نامیده شد، اما در چند ماه برکنار شد، متهم به توطئه بر ضد حکومت به رهبری خلق، و تا دسمبر ۱۹۷۹ در اروپای شرقی در تبعید زیست. در ۱۹۸۰ رئیس خدمات اطلاعات دولت، خاد، گماشته شد و تا ۱۹۸۵ آن را رهبری کرد.',
            ps: 'د ۱۹۷۸ د اپریل له کودتا وروسته هغه د ایران سفیر ونومول شو، خو په څو میاشتو کې لرې کړ شو، د خلق په مشرۍ حکومت پر ضد په توطئه تورن شو، او د ۱۹۷۹ تر ډسمبر پورې یې په ختیځه اروپا کې په جلاوطنۍ کې ژوند وکړ. په ۱۹۸۰ کې د دولت د اطلاعاتو خدمت، خاد، مشر وټاکل شو او تر ۱۹۸۵ پورې یې مشري وکړه.',
          },
          {
            en: 'Under his leadership the KhAD grew into one of the country’s most powerful institutions and worked closely with the Soviet KGB; human rights organisations widely accused it of arbitrary arrests, torture and extrajudicial killings.',
            fa: 'زیر رهبری او خاد به یکی از نیرومندترین نهادهای کشور بدل شد و با کی‌جی‌بی شوروی نزدیک کار کرد؛ سازمان‌های حقوق بشر به‌گستردگی آن را به بازداشت‌های خودسرانه، شکنجه و کشتارهای فراقضایی متهم کردند.',
            ps: 'د هغه تر مشرۍ لاندې خاد د هېواد په تر ټولو ځواکمنو بنسټونو بدل شو او د شوروي له کې جي بي سره یې نږدې کار وکړ؛ د بشري حقونو سازمانونو په پراخه کچه هغه په خپل سري نیونو، شکنجې او له قضا بهر وژنو تورن کړ.',
          },
        ],
      },
      {
        heading: { en: 'President, and “national reconciliation”', fa: 'رئیس‌جمهور، و «مصالحهٔ ملی»', ps: 'ولسمشر، او «ملي پخلاینه»' },
        body: [
          {
            en: 'In May 1986 Najibullah succeeded Babrak Karmal as general secretary of the ruling party, and in 1987 he became president, chosen by the PDPA with strong Soviet backing. His policy of “national reconciliation” offered negotiation and ceasefire to the mujahideen, alongside economic and political reforms.',
            fa: 'در می ۱۹۸۶ نجیب‌الله جانشین ببرک کارمل در دبیرکلی حزب حاکم شد و در ۱۹۸۷ رئیس‌جمهور شد، برگزیدهٔ حزب دموکراتیک خلق با پشتیبانی نیرومند شوروی. سیاست «مصالحهٔ ملی» او به مجاهدین مذاکره و آتش‌بس پیش نهاد، همراه با اصلاحات اقتصادی و سیاسی.',
            ps: 'د ۱۹۸۶ په می کې نجیب‌الله د واکمن ګوند په عمومي منشیتوب کې د ببرک کارمل ځایناستی شو او په ۱۹۸۷ کې ولسمشر شو، د شوروي په کلک ملاتړ د خلق ډیموکراټیک ګوند له خوا ټاکل شوی. د هغه «ملي پخلاینې» سیاست مجاهدینو ته خبرې او اوربند وړاندې کړل، له اقتصادي او سیاسي اصلاحاتو سره.',
          },
          {
            en: 'The Soviet withdrawal was completed in 1989 under the Geneva Accords of 1988. His government survived three more years on Soviet assistance; when the Soviet Union collapsed and the aid ended — and key commanders defected — he was forced from office in April 1992 as the mujahideen reached Kabul.',
            fa: 'خروج شوروی در ۱۹۸۹ زیر توافق‌های ژنو ۱۹۸۸ کامل شد. حکومتش سه سال دیگر با کمک شوروی دوام آورد؛ چون اتحاد شوروی فروپاشید و کمک پایان یافت — و فرماندهان کلیدی جدا شدند — او در اپریل ۱۹۹۲، چون مجاهدین به کابل رسیدند، از قدرت کنار زده شد.',
            ps: 'د شوروي وتل په ۱۹۸۹ کې د ۱۹۸۸ د جنیوا هوکړو لاندې بشپړ شول. د هغه حکومت درې کاله نور د شوروي په مرسته وپایېد؛ کله چې شوروي اتحاد ولوېد او مرسته پای ته ورسېده — او کلیدي قومندانان بېل شول — هغه د ۱۹۹۲ په اپریل کې، کله چې مجاهدین کابل ته ورسېدل، له واکه لرې شو.',
          },
        ],
      },
      {
        heading: { en: 'Four years in a UN compound', fa: 'چهار سال در محوطهٔ سازمان ملل', ps: 'څلور کاله د ملګرو ملتونو په انګړ کې' },
        body: [
          {
            en: 'Blocked from leaving the country, Najibullah lived for four years in a United Nations compound in Kabul. When the Taliban captured Kabul in September 1996, they seized him from the compound and summarily executed him; Britannica’s account adds that he was tortured before he was killed. He died on 27 September 1996.',
            fa: 'نجیب‌الله، که از ترک کشور بازداشته شده بود، چهار سال در محوطهٔ سازمان ملل در کابل زیست. چون طالبان در سپتمبر ۱۹۹۶ کابل را گرفتند، او را از آن محوطه گرفتند و بی‌درنگ اعدام کردند؛ روایت بریتانیکا می‌افزاید که پیش از کشته‌شدن شکنجه شده بود. او در ۲۷ سپتمبر ۱۹۹۶ درگذشت.',
            ps: 'نجیب‌الله، چې له هېواده له وتلو منع شوی و، څلور کاله په کابل کې د ملګرو ملتونو په انګړ کې واوسېد. کله چې طالبانو د ۱۹۹۶ په سپټمبر کې کابل ونیو، هغه یې له انګړ څخه ونیو او بې له ځنډه یې اعدام کړ؛ د بریتانیکا روایت زیاتوي چې تر وژل کېدو مخکې شکنجه شوی و. هغه د ۱۹۹۶ د سپټمبر په ۲۷مه ومړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Najibullah headed the KhAD state security service from 1980 to 1985; human rights organisations accused it of arbitrary arrests, torture and extrajudicial killings.', fa: 'نجیب‌الله از ۱۹۸۰ تا ۱۹۸۵ ریاست خدمات امنیت دولتی خاد را داشت؛ سازمان‌های حقوق بشر آن را به بازداشت‌های خودسرانه، شکنجه و کشتارهای فراقضایی متهم کردند.', ps: 'نجیب‌الله له ۱۹۸۰ تر ۱۹۸۵ پورې د خاد دولتي امنیتي خدمت مشري وکړه؛ د بشري حقونو سازمانونو هغه په خپل سري نیونو، شکنجې او له قضا بهر وژنو تورن کړ.' },
        source: 'Encyclopaedia Britannica — “Najibullah”',
      },
      {
        text: { en: 'He became president in 1987 and held power for three years after the Soviet withdrawal was completed in 1989, falling in April 1992.', fa: 'او در ۱۹۸۷ رئیس‌جمهور شد و سه سال پس از کامل‌شدن خروج شوروی در ۱۹۸۹ قدرت را نگه داشت و در اپریل ۱۹۹۲ سقوط کرد.', ps: 'هغه په ۱۹۸۷ کې ولسمشر شو او د شوروي له وتلو وروسته چې په ۱۹۸۹ کې بشپړ شول درې کاله واک وساته او د ۱۹۹۲ په اپریل کې ولوېد.' },
        source: 'Encyclopaedia Britannica — “Najibullah”',
      },
      {
        text: { en: 'Seized from a UN compound when the Taliban took Kabul, Najibullah was summarily executed on 27 September 1996.', fa: 'نجیب‌الله، که چون طالبان کابل را گرفتند از محوطهٔ سازمان ملل گرفته شد، در ۲۷ سپتمبر ۱۹۹۶ بی‌درنگ اعدام شد.', ps: 'نجیب‌الله، چې کله طالبانو کابل ونیو له ملګرو ملتونو انګړ څخه ونیول شو، د ۱۹۹۶ د سپټمبر په ۲۷مه بې له ځنډه اعدام شو.' },
        source: 'Encyclopaedia Britannica — “Najibullah”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Najibullah (biography)', url: 'http://www.britannica.com/biography/Mohammad-Najibullah' },
    ],
    credits: [
      'Hero portrait (Najibullah giving decorations, 1986): Alexandr Graschenkov / RIA Novosti — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['babrak-karmal', 'sibghatullah-mujaddedi', 'daoud-khan'],
  },
  {
    slug: 'babrak-karmal',
    sections: [
      {
        heading: { en: 'A general’s son in student politics', fa: 'پسر جنرال در سیاست محصلان', ps: 'د جنرال زوی په زده کوونکي سیاست کې' },
        body: [
          {
            en: 'Babrak Karmal was born on 6 January 1929 near Kabul, the son of a well-connected army general. At Kabul University in the 1950s he took part in Marxist student politics and was imprisoned for five years; he later served in the army and took a law degree.',
            fa: 'ببرک کارمل در ۶ جنوری ۱۹۲۹ نزدیک کابل زاده شد، پسر جنرالی بانفوذ در اردو. در دههٔ ۱۹۵۰ در پوهنتون کابل در سیاست مارکسیستی محصلان شرکت کرد و پنج سال زندانی شد؛ بعداً در اردو خدمت کرد و درجهٔ حقوق گرفت.',
            ps: 'ببرک کارمل د ۱۹۲۹ د جنورۍ په ۶مه کابل ته نږدې وزېږېد، د یوه بانفوذه اردو جنرال زوی. په ۱۹۵۰مو کلونو کې یې د کابل په پوهنتون کې په مارکسیسټي زده کوونکي سیاست کې برخه واخیسته او پنځه کاله بندي شو؛ وروسته یې په اردو کې خدمت وکړ او د قانون درجه یې واخیسته.',
          },
        ],
      },
      {
        heading: { en: 'Parcham: the Banner faction', fa: 'پرچم: جناح بیرق', ps: 'پرچم: د بیرغ ډله' },
        body: [
          {
            en: 'Karmal was a founding member of the People’s Democratic Party of Afghanistan in 1965 and sat in the National Assembly from 1965 to 1973. When the party split in 1967, he led the more moderate, pro-Soviet Parcham — “Banner” — faction. Parcham supported Sardar Daoud after his coup of 1973, and the factions reunited in 1977.',
            fa: 'کارمل در ۱۹۶۵ از بنیان‌گذاران حزب دموکراتیک خلق افغانستان بود و از ۱۹۶۵ تا ۱۹۷۳ در مجلس ملی نشست. چون حزب در ۱۹۶۷ دوپاره شد، او جناح معتدل‌تر و شوروی‌گرای پرچم را رهبری کرد. پرچم پس از کودتای ۱۹۷۳ از سردار داوود حمایت کرد و جناح‌ها در ۱۹۷۷ دوباره یکی شدند.',
            ps: 'کارمل په ۱۹۶۵ کې د افغانستان د خلق ډیموکراټیک ګوند له بنسټګرو څخه و او له ۱۹۶۵ تر ۱۹۷۳ پورې په ملي شورا کې ناست و. کله چې ګوند په ۱۹۶۷ کې دوه ټوټې شو، هغه د معتدلې، شوروي پلوي پرچم ډلې مشري وکړه. پرچم د ۱۹۷۳ له کودتا وروسته د سردار داود ملاتړ وکړ او ډلې په ۱۹۷۷ کې بیا یو شوې.',
          },
        ],
      },
      {
        heading: { en: 'Exile in Prague, return with an invasion', fa: 'تبعید در پراگ، بازگشت با یک تهاجم', ps: 'په پراګ کې جلاوطني، له یرغل سره راستنېدنه' },
        body: [
          {
            en: 'In the government formed after the coup of 1978 Karmal was deputy prime minister, but amid the party’s rivalries he was sent away as ambassador to Prague. After Taraki’s death and Amin’s rise — whom the Soviets blamed for the growing rebellion — Soviet troops invaded in December 1979, overthrew Amin, and Karmal was called back to serve as president, taking power on 27 December 1979.',
            fa: 'در حکومتی که پس از کودتای ۱۹۷۸ شکل گرفت، کارمل معاون نخست‌وزیر بود، اما در میانهٔ رقابت‌های حزبی چون سفیر به پراگ فرستاده شد. پس از مرگ تره‌کی و به قدرت رسیدن امین — که شوروی‌ها او را مسئول شورش فزاینده می‌دانستند — نیروهای شوروی در دسمبر ۱۹۷۹ تهاجم کردند، امین را سرنگون کردند و کارمل فراخوانده شد تا رئیس‌جمهور شود و در ۲۷ دسمبر ۱۹۷۹ قدرت را گرفت.',
            ps: 'په هغه حکومت کې چې د ۱۹۷۸ له کودتا وروسته جوړ شو، کارمل د لومړي وزیر مرستیال و، خو د ګوند د سیالیو په مینځ کې د سفیر په توګه پراګ ته ولېږل شو. د ترکي له مړینې او د امین له واک ته رسېدو وروسته — چې شورویانو هغه د مخ پر زیاتېدونکي بغاوت پړ باله — شوروي ځواکونو د ۱۹۷۹ په ډسمبر کې یرغل وکړ، امین یې ړنګ کړ او کارمل راوغوښتل شو چې ولسمشر شي او د ۱۹۷۹ د ډسمبر په ۲۷مه یې واک واخیست.',
          },
        ],
      },
      {
        heading: { en: 'The presidency that could not end the war', fa: 'ریاست‌جمهوری‌ای که جنگ را پایان نتوانست', ps: 'هغه ولسمشري چې جګړه یې پای ته نه شوه رسولای' },
        body: [
          {
            en: 'Despite Karmal’s attempts at conciliation, the mujahideen insurgency persisted, aided particularly by the United States. In time the Soviet Union came to consider Karmal a burden and publicly blamed him for the country’s problems.',
            fa: 'با وجود کوشش‌های کارمل برای سازش، شورش مجاهدین، به‌ویژه با کمک ایالات متحده، ادامه یافت. با گذشت زمان اتحاد شوروی کارمل را باری دانست و آشکارا او را مسئول مشکلات کشور خواند.',
            ps: 'د کارمل د جوړجاړي له هڅو سره سره، د مجاهدینو بغاوت، په ځانګړي ډول د متحده ایالاتو په مرسته، دوام وکړ. د وخت په تېرېدو شوروي اتحاد کارمل یو بار وباله او په ښکاره یې هغه د هېواد د ستونزو پړ وباله.',
          },
          {
            en: 'In November 1986 he resigned, claiming poor health, and was replaced by Mohammad Najibullah. Karmal moved to Moscow and lived there for the remainder of his days, dying on 3 December 1996.',
            fa: 'در نومبر ۱۹۸۶ او به بهانهٔ بیماری استعفا داد و محمد نجیب‌الله جانشینش شد. کارمل به مسکو رفت و باقی عمرش را آنجا زیست و در ۳ دسمبر ۱۹۹۶ درگذشت.',
            ps: 'د ۱۹۸۶ په نومبر کې هغه د ناروغۍ په پلمه استعفا ورکړه او محمد نجیب‌الله یې ځایناستی شو. کارمل ماسکو ته لاړ او د ژوند پاتې برخه یې هلته تېره کړه او د ۱۹۹۶ د ډسمبر په ۳مه ومړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Karmal led the Parcham faction of the PDPA after the party split in 1967, and sat in the National Assembly from 1965 to 1973.', fa: 'کارمل پس از دوپاره‌شدن حزب در ۱۹۶۷ جناح پرچم حزب دموکراتیک خلق را رهبری کرد و از ۱۹۶۵ تا ۱۹۷۳ در مجلس ملی نشست.', ps: 'کارمل د ۱۹۶۷ د ګوند له دوه ټوټې کېدو وروسته د خلق ډیموکراټیک ګوند د پرچم ډلې مشري وکړه او له ۱۹۶۵ تر ۱۹۷۳ پورې په ملي شورا کې ناست و.' },
        source: 'Encyclopaedia Britannica — “Babrak Karmal”',
      },
      {
        text: { en: 'Karmal took power on 27 December 1979, as Soviet troops invaded and overthrew Hafizullah Amin.', fa: 'کارمل در ۲۷ دسمبر ۱۹۷۹ قدرت را گرفت، چون نیروهای شوروی تهاجم کردند و حفیظ‌الله امین را سرنگون کردند.', ps: 'کارمل د ۱۹۷۹ د ډسمبر په ۲۷مه واک واخیست، کله چې شوروي ځواکونو یرغل وکړ او حفیظ الله امین یې ړنګ کړ.' },
        source: 'Encyclopaedia Britannica — “Babrak Karmal”',
      },
      {
        text: { en: 'He resigned in November 1986, claiming poor health, was replaced by Najibullah, and died in Moscow on 3 December 1996.', fa: 'او در نومبر ۱۹۸۶ به بهانهٔ بیماری استعفا داد، نجیب‌الله جانشینش شد و در ۳ دسمبر ۱۹۹۶ در مسکو درگذشت.', ps: 'هغه د ۱۹۸۶ په نومبر کې د ناروغۍ په پلمه استعفا ورکړه، نجیب‌الله یې ځایناستی شو او د ۱۹۹۶ د ډسمبر په ۳مه په ماسکو کې ومړ.' },
        source: 'Encyclopaedia Britannica — “Babrak Karmal”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Babrak Karmal (biography)' },
    ],
    credits: [
      'Hero portrait (Babrak Karmal at a photocall in Kabul, 28 January 1980): United Press International — Public domain — via Wikimedia Commons.',
    ],
    related: ['mohammad-najibullah', 'hafizullah-amin', 'nur-mohammad-taraki'],
  },

  {
    slug: 'hafizullah-amin',
    sections: [
      {
        heading: { en: 'A teacher from Paghman', fa: 'معلمی از پغمان', ps: 'له پغمان څخه یو ښوونکی' },
        body: [
          {
            en: 'Hafizullah Amin was born on 1 August 1929 in Paghman, into a Ghilzay Pashtun family. A graduate of Kabul University, he did graduate study at Columbia University in New York, and worked as a teacher and then as principal of a teacher-training college. He was a member of the Awakened Youth movement and joined the People’s Democratic Party of Afghanistan in 1963.',
            fa: 'حفیظ‌الله امین در ۱ اگست ۱۹۲۹ در پغمان، در خانواده‌ای پشتون غلزی زاده شد. فارغ‌التحصیل پوهنتون کابل، تحصیلات تکمیلی را در پوهنتون کلمبیای نیویورک انجام داد و چون معلم و سپس مدیر دارالمعلمین کار کرد. عضو جنبش بیداری جوانان بود و در ۱۹۶۳ به حزب دموکراتیک خلق افغانستان پیوست.',
            ps: 'حفیظ الله امین د ۱۹۲۹ د اګست په لومړۍ په پغمان کې، په یوه غلزي پښتنه کورنۍ کې وزېږېد. د کابل پوهنتون فارغ، په نیویارک کې یې د کولمبیا په پوهنتون کې لوړې زده کړې وکړې او د ښوونکي او بیا د دارالمعلمین د مدیر په توګه یې کار وکړ. د ویښو ځوانانو د خوځښت غړی و او په ۱۹۶۳ کې د افغانستان له خلق ډیموکراټیک ګوند سره یوځای شو.',
          },
        ],
      },
      {
        heading: { en: 'The strongman of the Saur coup', fa: 'مرد نیرومند کودتای ثور', ps: 'د ثور د کودتا ځواکمن سړی' },
        body: [
          {
            en: 'Britannica calls Amin the party’s “strongman” who engineered the coup of 27 April 1978 that toppled Sardar Daoud. In the government that followed, Nur Mohammad Taraki was president and prime minister and Amin his deputy; together they removed members of the rival Parcham faction from real power.',
            fa: 'بریتانیکا امین را «مرد نیرومند» حزب می‌خواند که کودتای ۲۷ اپریل ۱۹۷۸ را که سردار داوود را سرنگون کرد، مهندسی کرد. در حکومتی که پس از آن آمد، نورمحمد تره‌کی رئیس‌جمهور و نخست‌وزیر بود و امین معاونش؛ آنان با هم اعضای جناح رقیب پرچم را از قدرت واقعی کنار زدند.',
            ps: 'بریتانیکا امین د ګوند «ځواکمن سړی» بولي چې د ۱۹۷۸ د اپریل د ۲۷مې کودتا یې چې سردار داود یې ړنګ کړ، انجینیري کړه. په هغه حکومت کې چې وروسته راغی، نور محمد تره کی ولسمشر او لومړی وزیر و او امین یې مرستیال؛ دوی په ګډه د سیالې پرچم ډلې غړي له رښتیني واک څخه لرې کړل.',
          },
          {
            en: 'On 27 March 1979 Amin claimed the prime ministership, leaving Taraki the presidency. Protests were growing against the government’s Marxist reforms, which many Afghans saw as undermining traditional Islamic culture.',
            fa: 'در ۲۷ مارچ ۱۹۷۹ امین نخست‌وزیری را گرفت و ریاست‌جمهوری برای تره‌کی ماند. اعتراض‌ها بر ضد اصلاحات مارکسیستی حکومت رو به رشد بود، اصلاحاتی که بسیاری از افغان‌ها آن را تضعیف‌کنندهٔ فرهنگ سنتی اسلامی می‌دیدند.',
            ps: 'د ۱۹۷۹ د مارچ په ۲۷مه امین لومړی وزارت واخیست او ولسمشري ترکي ته پاتې شوه. د حکومت د مارکسیسټي اصلاحاتو پر ضد اعتراضونه مخ په ډېرېدو وو، هغه اصلاحات چې ډېرو افغانانو د دودیز اسلامي کلتور کمزوري کوونکي بلل.',
          },
        ],
      },
      {
        heading: { en: 'September 1979: Amin takes the presidency', fa: 'سپتمبر ۱۹۷۹: امین ریاست‌جمهوری را می‌گیرد', ps: 'سپټمبر ۱۹۷۹: امین ولسمشري اخلي' },
        body: [
          {
            en: 'In September 1979 Taraki, returning from a summit in Havana by way of Moscow, is believed to have been advised by the Soviet leader Brezhnev to eliminate Amin. Taraki’s attempt to have Amin assassinated failed. On 14 September 1979 Amin overthrew Taraki and declared himself president; Taraki was killed in the violence that followed.',
            fa: 'در سپتمبر ۱۹۷۹ تره‌کی، که از نشستی در هاوانا از راه مسکو بازمی‌گشت، باور بر این است که از برژنف، رهبر شوروی، مشورت گرفته بود که امین را از میان بردارد. کوشش تره‌کی برای ترور امین ناکام ماند. در ۱۴ سپتمبر ۱۹۷۹ امین تره‌کی را سرنگون کرد و خود را رئیس‌جمهور اعلام کرد؛ تره‌کی در خشونتی که پس از آن آمد، کشته شد.',
            ps: 'د ۱۹۷۹ په سپټمبر کې تره کی، چې له هاوانا څخه د یوې غونډې له لارې د ماسکو له لارې راستنېده، باور کېږي چې د شوروي مشر برېژنف هغه ته مشوره ورکړې وه چې امین له منځه یوسي. د امین د وژلو لپاره د ترکي هڅه ناکامه شوه. د ۱۹۷۹ د سپټمبر په ۱۴مه امین تره کی ړنګ کړ او ځان یې ولسمشر اعلان کړ؛ تره کی په هغه تاوتریخوالي کې ووژل شو چې وروسته راغی.',
          },
        ],
      },
      {
        heading: { en: '27 December 1979', fa: '۲۷ دسمبر ۱۹۷۹', ps: 'د ۱۹۷۹ د ډسمبر ۲۷مه' },
        body: [
          {
            en: 'Amin’s nationalist views and his attempts to improve relations with Pakistan and the United States drew Soviet mistrust. The Soviet Union invaded on 24 December 1979; Amin was killed on 27 December, and Babrak Karmal was installed as president in his place.',
            fa: 'دیدگاه‌های ملی‌گرایانهٔ امین و کوشش‌هایش برای بهبود روابط با پاکستان و ایالات متحده بی‌اعتمادی شوروی را برانگیخت. اتحاد شوروی در ۲۴ دسمبر ۱۹۷۹ تهاجم کرد؛ امین در ۲۷ دسمبر کشته شد و ببرک کارمل به جایش رئیس‌جمهور گماشته شد.',
            ps: 'د امین ملي پالو نظریو او له پاکستان او متحده ایالاتو سره د اړیکو د ښه کولو هڅو د شوروي بې باوري راوپاروله. شوروي اتحاد د ۱۹۷۹ د ډسمبر په ۲۴مه یرغل وکړ؛ امین د ډسمبر په ۲۷مه ووژل شو او ببرک کارمل د هغه پر ځای ولسمشر وټاکل شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Britannica calls Amin the PDPA strongman who engineered the coup of 27 April 1978 that toppled Daoud.', fa: 'بریتانیکا امین را مرد نیرومند حزب دموکراتیک خلق می‌خواند که کودتای ۲۷ اپریل ۱۹۷۸ را که داوود را سرنگون کرد، مهندسی کرد.', ps: 'بریتانیکا امین د خلق ډیموکراټیک ګوند ځواکمن سړی بولي چې د ۱۹۷۸ د اپریل د ۲۷مې کودتا یې چې داود یې ړنګ کړ، انجینیري کړه.' },
        source: 'Encyclopaedia Britannica — “Hafizullah Amin”',
      },
      {
        text: { en: 'Amin overthrew Taraki on 14 September 1979 and declared himself president.', fa: 'امین در ۱۴ سپتمبر ۱۹۷۹ تره‌کی را سرنگون کرد و خود را رئیس‌جمهور اعلام کرد.', ps: 'امین د ۱۹۷۹ د سپټمبر په ۱۴مه تره کی ړنګ کړ او ځان یې ولسمشر اعلان کړ.' },
        source: 'Encyclopaedia Britannica — “Hafizullah Amin”',
      },
      {
        text: { en: 'Amin was killed on 27 December 1979, three days after the Soviet invasion began, and Karmal was installed as president.', fa: 'امین در ۲۷ دسمبر ۱۹۷۹، سه روز پس از آغاز تهاجم شوروی، کشته شد و کارمل رئیس‌جمهور گماشته شد.', ps: 'امین د ۱۹۷۹ د ډسمبر په ۲۷مه، د شوروي له یرغل درې ورځې وروسته، ووژل شو او کارمل ولسمشر وټاکل شو.' },
        source: 'Encyclopaedia Britannica — “Hafizullah Amin”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hafizullah Amin (biography)' },
      { label: 'Encyclopaedia Britannica — Nur Mohammad Taraki (biography)' },
    ],
    credits: [
      'Hero portrait (Hafizullah Amin): The Associated Press — Public domain — via Wikimedia Commons.',
    ],
    related: ['nur-mohammad-taraki', 'babrak-karmal', 'daoud-khan'],
  },
  {
    slug: 'nur-mohammad-taraki',
    sections: [
      {
        heading: { en: 'Night school in Bombay, a desk in Washington', fa: 'مکتب شبانه در بمبئی، میزی در واشنگتن', ps: 'په بمبۍ کې شپنی ښوونځی، په واشنګټن کې یو مېز' },
        body: [
          {
            en: 'Nur Mohammad Taraki was born on 15 July 1917 in Ghazni Province, into a rural Pashtun family. While working as a clerk in Bombay he attended night school and learned English. In the late 1940s he worked in the Afghan government’s press department, and in 1953 he served as an attaché at the Afghan embassy in Washington, D.C.',
            fa: 'نورمحمد تره‌کی در ۱۵ جولای ۱۹۱۷ در ولایت غزنی، در خانواده‌ای روستایی پشتون زاده شد. هنگامی که در بمبئی منشی بود، به مکتب شبانه رفت و انگلیسی آموخت. در اواخر دههٔ ۱۹۴۰ در ادارهٔ مطبوعات حکومت افغانستان کار کرد و در ۱۹۵۳ اتشهٔ سفارت افغانستان در واشنگتن دی‌سی بود.',
            ps: 'نور محمد تره کی د ۱۹۱۷ د جولای په ۱۵مه د غزني په ولایت کې، په یوه کلیواله پښتنه کورنۍ کې وزېږېد. کله چې په بمبۍ کې منشي و، شپني ښوونځي ته لاړ او انګلیسي یې زده کړه. د ۱۹۴۰مو کلونو په پای کې یې د افغانستان حکومت د مطبوعاتو په اداره کې کار وکړ او په ۱۹۵۳ کې په واشنګټن ډي سي کې د افغانستان د سفارت اتشه و.',
          },
          {
            en: 'Back in Kabul he ran a translation business whose clients included the US embassy.',
            fa: 'در بازگشت به کابل، او دفتر ترجمه‌ای داشت که مشتریانش سفارت امریکا را نیز در بر می‌گرفت.',
            ps: 'کابل ته په راستنېدو، هغه د ژباړې یوه سوداګري درلوده چې پېرودونکي یې د امریکا سفارت هم و.',
          },
        ],
      },
      {
        heading: { en: 'Founder of the PDPA, head of Khalq', fa: 'بنیان‌گذار حزب دموکراتیک خلق، رهبر خلق', ps: 'د خلق ډیموکراټیک ګوند بنسټګر، د خلق مشر' },
        body: [
          {
            en: 'Taraki helped found the People’s Democratic Party of Afghanistan and became its general secretary. In 1967 the party split: the Parcham (“Banner”) faction followed his deputy, Babrak Karmal, while the Khalq (“People’s”) faction followed Taraki. Parcham supported Daoud’s government after 1973; the factions reunited in 1977, possibly under Soviet pressure, with Taraki again general secretary.',
            fa: 'تره‌کی در بنیان‌گذاری حزب دموکراتیک خلق افغانستان کمک کرد و دبیرکلش شد. در ۱۹۶۷ حزب دوپاره شد: جناح پرچم از معاونش، ببرک کارمل، پیروی کرد و جناح خلق از تره‌کی. پرچم پس از ۱۹۷۳ از حکومت داوود حمایت کرد؛ جناح‌ها در ۱۹۷۷، شاید زیر فشار شوروی، دوباره یکی شدند و تره‌کی باز دبیرکل بود.',
            ps: 'تره کی د افغانستان د خلق ډیموکراټیک ګوند په بنسټ اېښودو کې مرسته وکړه او عمومي منشي یې شو. په ۱۹۶۷ کې ګوند دوه ټوټې شو: د پرچم ډلې د هغه له مرستیال، ببرک کارمل، پیروي وکړه او د خلق ډلې د ترکي. پرچم له ۱۹۷۳ وروسته د داود د حکومت ملاتړ وکړ؛ ډلې په ۱۹۷۷ کې، ښايي د شوروي تر فشار لاندې، بیا یو شوې او تره کی بیا عمومي منشي و.',
          },
        ],
      },
      {
        heading: { en: 'President of the Democratic Republic', fa: 'رئیس‌جمهور جمهوری دموکراتیک', ps: 'د ډیموکراټیک جمهوریت ولسمشر' },
        body: [
          {
            en: 'In 1978 Taraki, with Soviet-trained army units, helped overthrow Sardar Daoud, and became both president and prime minister of the new Democratic Republic of Afghanistan. His government’s Marxist land and social reforms led to violent demonstrations and unrest across the country, and he turned to the Soviet Union for assistance.',
            fa: 'در ۱۹۷۸ تره‌کی، با واحدهای اردوی آموزش‌دیدهٔ شوروی، در سرنگونی سردار داوود کمک کرد و هم رئیس‌جمهور و هم نخست‌وزیر جمهوری دموکراتیک تازهٔ افغانستان شد. اصلاحات مارکسیستی ارضی و اجتماعی حکومتش به تظاهرات و ناآرامی خشونت‌بار در سراسر کشور انجامید و او برای کمک به اتحاد شوروی رو آورد.',
            ps: 'په ۱۹۷۸ کې تره کی، د شوروي په روزل شویو اردو واحدونو سره، د سردار داود په ړنګولو کې مرسته وکړه او د افغانستان د نوي ډیموکراټیک جمهوریت هم ولسمشر او هم لومړی وزیر شو. د هغه د حکومت مارکسیسټي ځمکني او ټولنیز اصلاحات په ټول هېواد کې تاوتریخوالي لاریونونو او ناکراریو ته لاره هواره کړه او هغه د مرستې لپاره شوروي اتحاد ته مخ کړ.',
          },
        ],
      },
      {
        heading: { en: 'The struggle with Amin', fa: 'کشمکش با امین', ps: 'له امین سره کشمکش' },
        body: [
          {
            en: 'A power struggle opened between Taraki and his fellow Khalq leader Hafizullah Amin, his deputy prime minister. In March 1979 Taraki was forced to name Amin prime minister, while keeping the presidency and the party general secretaryship himself.',
            fa: 'میان تره‌کی و رهبر هم‌جناحش حفیظ‌الله امین، معاون نخست‌وزیرش، کشمکش قدرت گشوده شد. در مارچ ۱۹۷۹ تره‌کی ناچار شد امین را نخست‌وزیر کند و ریاست‌جمهوری و دبیرکلی حزب را برای خود نگه داشت.',
            ps: 'د ترکي او د هغه د هم ډلې مشر حفیظ الله امین، د هغه د لومړي وزیر مرستیال، ترمنځ د واک کشمکش پرانیستل شو. د ۱۹۷۹ په مارچ کې تره کی اړ شو امین لومړی وزیر کړي او ولسمشري او د ګوند عمومي منشیتوب یې ځان ته وساتل.',
          },
          {
            en: 'In early September 1979 Taraki travelled to Havana for a summit of nonaligned nations. Returning by way of Moscow, he is believed to have been advised by Brezhnev to eliminate Amin. His attempt to have Amin assassinated failed; Amin seized power on 14 September 1979, and Taraki was killed. Britannica records conflicting reports on the date of his death, which was announced on 9 October 1979.',
            fa: 'در اوایل سپتمبر ۱۹۷۹ تره‌کی برای نشست کشورهای غیرمتعهد به هاوانا سفر کرد. در بازگشت از راه مسکو، باور بر این است که برژنف به او مشورت داده بود امین را از میان بردارد. کوشش او برای ترور امین ناکام ماند؛ امین در ۱۴ سپتمبر ۱۹۷۹ قدرت را گرفت و تره‌کی کشته شد. بریتانیکا گزارش‌های متضادی را دربارهٔ تاریخ مرگش ثبت می‌کند، که در ۹ اکتبر ۱۹۷۹ اعلام شد.',
            ps: 'د ۱۹۷۹ د سپټمبر په لومړیو کې تره کی د نااړخیزو هېوادونو یوې غونډې ته هاوانا ته سفر وکړ. د ماسکو له لارې په راستنېدو، باور کېږي چې برېژنف هغه ته مشوره ورکړې وه چې امین له منځه یوسي. د امین د وژلو هڅه یې ناکامه شوه؛ امین د ۱۹۷۹ د سپټمبر په ۱۴مه واک واخیست او تره کی ووژل شو. بریتانیکا د هغه د مړینې د نېټې په اړه متضاد راپورونه ثبتوي، چې د ۱۹۷۹ د اکتوبر په ۹مه اعلان شوه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Taraki co-founded the PDPA and led its Khalq faction after the party split in 1967.', fa: 'تره‌کی از بنیان‌گذاران حزب دموکراتیک خلق بود و پس از دوپاره‌شدن حزب در ۱۹۶۷ جناح خلق را رهبری کرد.', ps: 'تره کی د خلق ډیموکراټیک ګوند له بنسټګرو څخه و او د ۱۹۶۷ د ګوند له دوه ټوټې کېدو وروسته یې د خلق ډلې مشري وکړه.' },
        source: 'Encyclopaedia Britannica — “Nur Mohammad Taraki”',
      },
      {
        text: { en: 'After the 1978 coup Taraki became president and prime minister; his Marxist land and social reforms met violent unrest.', fa: 'پس از کودتای ۱۹۷۸ تره‌کی رئیس‌جمهور و نخست‌وزیر شد؛ اصلاحات مارکسیستی ارضی و اجتماعی‌اش با ناآرامی خشونت‌بار روبه‌رو شد.', ps: 'د ۱۹۷۸ له کودتا وروسته تره کی ولسمشر او لومړی وزیر شو؛ مارکسیسټي ځمکني او ټولنیز اصلاحات یې له تاوتریخوالي ناکرارۍ سره مخ شول.' },
        source: 'Encyclopaedia Britannica — “Nur Mohammad Taraki”',
      },
      {
        text: { en: 'Amin seized power on 14 September 1979 and Taraki was killed; Britannica records conflicting reports on the date of his death, announced on 9 October.', fa: 'امین در ۱۴ سپتمبر ۱۹۷۹ قدرت را گرفت و تره‌کی کشته شد؛ بریتانیکا گزارش‌های متضادی دربارهٔ تاریخ مرگش ثبت می‌کند، که در ۹ اکتبر اعلام شد.', ps: 'امین د ۱۹۷۹ د سپټمبر په ۱۴مه واک واخیست او تره کی ووژل شو؛ بریتانیکا د هغه د مړینې د نېټې په اړه متضاد راپورونه ثبتوي، چې د اکتوبر په ۹مه اعلان شوه.' },
        source: 'Encyclopaedia Britannica — “Nur Mohammad Taraki”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Nur Mohammad Taraki (biography)' },
    ],
    credits: [
      'Hero portrait (official portrait of Nur Mohammad Taraki, published in Zhwandoon magazine in the 1970s): Government of the Democratic Republic of Afghanistan — Public domain — via Wikimedia Commons.',
    ],
    related: ['hafizullah-amin', 'babrak-karmal', 'daoud-khan'],
  },
  {
    slug: 'mullah-omar',
    sections: [
      {
        heading: { en: 'A life the record barely holds', fa: 'زندگی‌ای که سند به‌سختی نگهش می‌دارد', ps: 'یو ژوند چې سند یې په سختۍ ساتي' },
        body: [
          {
            en: 'Mullah Mohammed Omar was born near Kandahar, into the Ghilzay branch of the Pashtuns. Britannica notes that biographical details of his life are sparse and conflicting, and reference works do not agree even on his birth year. He had minimal schooling beyond religious education in a madrasah, which the Soviet invasion of 1979 interrupted.',
            fa: 'ملا محمد عمر نزدیک قندهار، در شاخهٔ غلزی پشتون‌ها زاده شد. بریتانیکا یادآور می‌شود که جزئیات زندگی‌اش اندک و متضاد است و منابع حتی بر سر سال تولدش توافق ندارند. او فراتر از آموزش دینی در مدرسه‌ای تحصیل چندانی نداشت، که تهاجم شوروی در ۱۹۷۹ آن را برید.',
            ps: 'ملا محمد عمر کندهار ته نږدې، د پښتنو په غلزي څانګه کې وزېږېد. بریتانیکا یادونه کوي چې د هغه د ژوند جزئیات لږ او متضاد دي او سرچینې حتی د هغه د زېږېدو پر کال هم هوکړه نه لري. هغه په یوه مدرسه کې له دیني زده کړې پرته ډېره زده کړه نه درلوده، چې د ۱۹۷۹ شوروي یرغل هغه پرې کړه.',
          },
          {
            en: 'He fought with the mujahideen against the Soviet forces and lost his right eye in an explosion. After the Soviet withdrawal he taught at a small village madrasah in Kandahar Province.',
            fa: 'او با مجاهدین بر ضد نیروهای شوروی جنگید و چشم راستش را در انفجاری از دست داد. پس از خروج شوروی در مدرسهٔ خورد روستایی در ولایت قندهار تدریس کرد.',
            ps: 'هغه له مجاهدینو سره د شوروي ځواکونو پر ضد وجنګېد او راسته سترګه یې په یوه چاودنه کې له لاسه ورکړه. د شوروي له وتلو وروسته یې د کندهار په ولایت کې په یوه کوچنۍ کلي مدرسه کې تدریس وکړ.',
          },
        ],
      },
      {
        heading: { en: 'The students take Kandahar, then the country', fa: 'طالبان قندهار را می‌گیرند، سپس کشور را', ps: 'طالبان کندهار نیسي، بیا هېواد' },
        body: [
          {
            en: 'Claiming a vision instructing him to restore peace, Omar led students of the madrasas in the mid-1990s in a movement that took Kandahar, Herat, Kabul and Mazar-e Sharif. Britannica records that the takeover was believed to be funded at least in part by Osama bin Laden.',
            fa: 'عمر، با ادعای رؤیایی که او را به بازگرداندن صلح فرمان می‌داد، در میانهٔ دههٔ ۱۹۹۰ طلاب مدرسه‌ها را در جنبشی رهبری کرد که قندهار، هرات، کابل و مزار شریف را گرفت. بریتانیکا ثبت می‌کند که باور بر این بود این تصرف دست‌کم بخشی از سوی اسامه بن لادن تأمین مالی شده است.',
            ps: 'عمر، د هغه لید په ادعا چې هغه ته یې د سولې د راستنولو امر کاوه، د ۱۹۹۰مو کلونو په نیمایي کې د مدرسو طالبان په یوه خوځښت کې رهبري کړل چې کندهار، هرات، کابل او مزار شریف یې ونیول. بریتانیکا ثبتوي چې باور کېده دا نیول لږترلږه په برخه کې د اسامه بن لادن له خوا تمویل شوي وو.',
          },
        ],
      },
      {
        heading: { en: 'Amir al-mu’minin, 1996', fa: 'امیرالمؤمنین، ۱۹۹۶', ps: 'امیرالمؤمنین، ۱۹۹۶' },
        body: [
          {
            en: 'In 1996 a shura of religious scholars recognised Omar as amir al-mu’minin — “commander of the faithful” — a title that had fallen out of use with the abolition of the caliphate in 1924, making him emir of Afghanistan. He marked the moment by taking the cloak of the Prophet Muhammad from its shrine in Kandahar and putting it on. From October 1997 the state was known as the Islamic Emirate of Afghanistan.',
            fa: 'در ۱۹۹۶ شورای علمای دین عمر را امیرالمؤمنین — «فرماندهٔ مؤمنان» — شناخت، عنوانی که با برافتادن خلافت در ۱۹۲۴ از کار افتاده بود، و او امیر افغانستان شد. او این لحظه را با گرفتن خرقهٔ پیامبر محمد از زیارتش در قندهار و پوشیدنش نشاندار کرد. از اکتبر ۱۹۹۷ دولت به نام امارت اسلامی افغانستان شناخته شد.',
            ps: 'په ۱۹۹۶ کې د دیني عالمانو یوې شورا عمر امیرالمؤمنین — «د مؤمنانو قومندان» — وپېژانده، هغه لقب چې په ۱۹۲۴ کې د خلافت له ختمېدو سره له کاره لوېدلی و، او هغه د افغانستان امیر شو. هغه دا شېبه په کندهار کې د حضرت محمد له زیارت څخه د خرقې په اخیستلو او اغوستلو نښانه کړه. د ۱۹۹۷ له اکتوبر څخه دولت د افغانستان اسلامي امارت په نوم پېژندل کېده.',
          },
          {
            en: 'Under his leadership, Britannica records, Pashtun social codes were paramount and strict Islamic principles were enforced: education and employment for women all but ceased, capital punishment was imposed for specified transgressions, and music, television and other entertainment were prohibited. In March 2001, on his orders, the Bamiyan Buddhas were demolished.',
            fa: 'زیر رهبری او، چنان که بریتانیکا ثبت می‌کند، آیین‌های اجتماعی پشتون برتر بود و اصول سخت اسلامی اجرا می‌شد: آموزش و کار زنان تقریباً پایان یافت، برای تخلف‌های معین اعدام مقرر شد و موسیقی، تلویزیون و دیگر سرگرمی‌ها ممنوع شد. در مارچ ۲۰۰۱، به فرمان او، بوداهای بامیان ویران شدند.',
            ps: 'د هغه تر مشرۍ لاندې، لکه څنګه چې بریتانیکا ثبتوي، پښتني ټولنیز دودونه مخکښ وو او سخت اسلامي اصول پلي کېدل: د ښځو زده کړه او کار نږدې پای ته ورسېدل، د ټاکلو سرغړونو لپاره اعدام مقرر شو او موسیقي، ټلویزیون او نورې تفریح منع شوې. د ۲۰۰۱ په مارچ کې، د هغه په فرمان، د بامیانو بوداګان ویجاړ شول.',
          },
        ],
      },
      {
        heading: { en: 'Flight, and a death announced two years late', fa: 'گریز، و مرگی که دو سال دیر اعلام شد', ps: 'تېښته، او یوه مړینه چې دوه کاله ناوخته اعلان شوه' },
        body: [
          {
            en: 'After the attacks of 11 September 2001, Omar’s refusal to extradite bin Laden prompted US military operations against Afghanistan. The Taliban government was overthrown and Omar fled; where he went was never determined. He was notoriously reclusive — meetings with non-Muslims and Westerners were almost never granted — and Britannica records that it was unclear whether any photographs purporting to depict him were authentic.',
            fa: 'پس از حملات ۱۱ سپتمبر ۲۰۰۱، خودداری عمر از تسلیم‌دادن بن لادن عملیات نظامی امریکا را بر ضد افغانستان برانگیخت. حکومت طالبان سرنگون شد و عمر گریخت؛ کجا رفتنش هرگز معلوم نشد. او به گوشه‌گیری بدنام بود — دیدار با غیرمسلمانان و غربی‌ها تقریباً هرگز داده نمی‌شد — و بریتانیکا ثبت می‌کند که روشن نبود هیچ عکسی که ادعا می‌شد او را نشان می‌دهد، اصیل است یا نه.',
            ps: 'د ۲۰۰۱ د سپټمبر له ۱۱مې بریدونو وروسته، د بن لادن له سپارلو د عمر ډډې د افغانستان پر ضد امریکایي پوځي عملیات راوپارول. د طالبانو حکومت ړنګ شو او عمر وتښتېد؛ چېرته لاړ هېڅکله معلوم نه شو. هغه په ګوښه کېدو بدنام و — له نامسلمانانو او لویدیځوالو سره لیدنې نږدې هېڅکله نه ورکول کېدې — او بریتانیکا ثبتوي چې څرګنده نه وه چې کوم عکس چې د هغه د ښودلو ادعا یې کوله، رښتینی و که نه.',
          },
          {
            en: 'On 29 July 2015 the Afghan government announced that its intelligence service had learned Omar had died in April 2013, in Pakistan. A Taliban representative confirmed the death the next day. Leadership of the movement passed to Akhtar Mansour and later to Hibatullah Akhundzada.',
            fa: 'در ۲۹ جولای ۲۰۱۵ حکومت افغانستان اعلام کرد که خدمات استخباراتش دریافته است عمر در اپریل ۲۰۱۳، در پاکستان، مرده است. نمایندهٔ طالبان روز بعد مرگ را تأیید کرد. رهبری جنبش به اختر منصور و بعداً به هبت‌الله آخندزاده گذشت.',
            ps: 'د ۲۰۱۵ د جولای په ۲۹مه د افغانستان حکومت اعلان وکړ چې استخباراتي خدمت یې موندلې چې عمر د ۲۰۱۳ په اپریل کې، په پاکستان کې، مړ شوی و. د طالبانو استازي بله ورځ مړینه تایید کړه. د خوځښت مشري اختر منصور او وروسته هبت الله اخونزاده ته تېره شوه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'In 1996 a shura recognised Omar as amir al-mu’minin, making him emir of Afghanistan; the state took the name Islamic Emirate in October 1997.', fa: 'در ۱۹۹۶ شورایی عمر را امیرالمؤمنین شناخت و او امیر افغانستان شد؛ دولت در اکتبر ۱۹۹۷ نام امارت اسلامی را گرفت.', ps: 'په ۱۹۹۶ کې یوې شورا عمر امیرالمؤمنین وپېژانده او هغه د افغانستان امیر شو؛ دولت د ۱۹۹۷ په اکتوبر کې د اسلامي امارت نوم واخیست.' },
        source: 'Encyclopaedia Britannica — “Mullah Omar”',
      },
      {
        text: { en: 'Britannica records that it was unclear whether any photographs purporting to depict Omar were authentic — no verified portrait of him exists.', fa: 'بریتانیکا ثبت می‌کند که روشن نبود هیچ عکسی که ادعا می‌شد عمر را نشان می‌دهد اصیل است یا نه — هیچ پرترهٔ تأییدشده‌ای از او وجود ندارد.', ps: 'بریتانیکا ثبتوي چې څرګنده نه وه چې کوم عکس چې د عمر د ښودلو ادعا یې کوله رښتینی و که نه — د هغه هېڅ تایید شوی انځور نشته.' },
        source: 'Encyclopaedia Britannica — “Mullah Omar”',
      },
      {
        text: { en: 'The Afghan government announced on 29 July 2015 that Omar had died in April 2013 in Pakistan; the Taliban confirmed it the next day.', fa: 'حکومت افغانستان در ۲۹ جولای ۲۰۱۵ اعلام کرد که عمر در اپریل ۲۰۱۳ در پاکستان مرده است؛ طالبان روز بعد آن را تأیید کردند.', ps: 'د افغانستان حکومت د ۲۰۱۵ د جولای په ۲۹مه اعلان وکړ چې عمر د ۲۰۱۳ په اپریل کې په پاکستان کې مړ شوی و؛ طالبانو بله ورځ هغه تایید کړه.' },
        source: 'Encyclopaedia Britannica — “Mullah Omar”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Mullah Omar (biography)' },
    ],
    credits: [
      'Hero image: no verified free photograph of Mullah Omar exists — Britannica records that the authenticity of photographs said to depict him is unclear. The hero shows the Kherqa Sharif shrine in Kandahar, keeper of the Cloak of the Prophet, which Omar took out and wore in 1996 (Library of Congress — CC BY-SA 4.0 — via Wikimedia Commons).',
    ],
    related: ['bamiyan', 'hamid-karzai', 'gulbuddin-hekmatyar'],
  },
  {
    slug: 'abdullah-abdullah',
    sections: [
      {
        heading: { en: 'The eye doctor of Karte Parwan', fa: 'چشم‌پزشک کارته پروان', ps: 'د کارته پروان سترګو ډاکټر' },
        body: [
          {
            en: 'Abdullah Abdullah was born in 1960 in Kabul. He studied medicine at Kabul University, taking his M.D. in 1983 with a specialisation in ophthalmology, and worked as a resident ophthalmologist at the NOOR eye hospital in Kabul before moving to Pakistan, where he treated Afghan refugees at an eye hospital in Peshawar.',
            fa: 'عبدالله عبدالله در ۱۹۶۰ در کابل زاده شد. در پوهنتون کابل طب خواند و در ۱۹۸۳ با تخصص چشم‌پزشکی دکتورایش را گرفت و چون چشم‌پزشک مقیم در شفاخانهٔ چشم نور در کابل کار کرد، پیش از آن که به پاکستان برود و در شفاخانهٔ چشمی در پشاور مهاجران افغان را درمان کند.',
            ps: 'عبدالله عبدالله په ۱۹۶۰ کې په کابل کې وزېږېد. د کابل په پوهنتون کې یې طب ولوست او په ۱۹۸۳ کې یې د سترګو په تخصص سره ډاکټري واخیسته او په کابل کې د نور سترګو په روغتون کې د مقیم سترګو ډاکټر په توګه یې کار وکړ، مخکې له هغه چې پاکستان ته لاړ شي او په پېښور کې یې په یوه سترګو روغتون کې افغان کډوال ودرمل کړل.',
          },
        ],
      },
      {
        heading: { en: 'Panjshir: doctor, then Massoud’s advisor', fa: 'پنجشیر: داکتر، سپس مشاور مسعود', ps: 'پنجشیر: ډاکټر، بیا د مسعود سلاکار' },
        body: [
          {
            en: 'In 1985 Abdullah joined the resistance in the Panjshir Valley, running health services for the front, and became a close advisor to the commander Ahmad Shah Massoud. Through the 1990s he served the Islamic State of Afghanistan as a defence ministry spokesman and then as deputy and acting foreign minister of the government the world still recognised while the Taliban held Kabul.',
            fa: 'در ۱۹۸۵ عبدالله به مقاومت در درهٔ پنجشیر پیوست، خدمات صحی جبهه را اداره کرد و مشاور نزدیک فرمانده احمد شاه مسعود شد. در دههٔ ۱۹۹۰ او چون سخنگوی وزارت دفاع و سپس معاون و سرپرست وزارت خارجهٔ دولت اسلامی افغانستان خدمت کرد، حکومتی که جهان هنوز به رسمیت می‌شناخت، در حالی که طالبان کابل را داشتند.',
            ps: 'په ۱۹۸۵ کې عبدالله د پنجشیر په دره کې له مقاومت سره یوځای شو، د جبهې روغتیایي خدمتونه یې سمبال کړل او د قومندان احمد شاه مسعود نږدې سلاکار شو. په ۱۹۹۰مو کلونو کې هغه د افغانستان اسلامي دولت ته د دفاع وزارت د ویاند او بیا د بهرنیو چارو د مرستیال او سرپرست وزیر په توګه خدمت وکړ، هغه حکومت چې نړۍ یې لا په رسمیت پېژنده، په داسې حال کې چې طالبانو کابل درلود.',
          },
        ],
      },
      {
        heading: { en: 'Foreign minister of the new republic', fa: 'وزیر خارجهٔ جمهوری تازه', ps: 'د نوي جمهوریت د بهرنیو چارو وزیر' },
        body: [
          {
            en: 'After the Taliban fell, Abdullah became foreign minister in the interim administration of Hamid Karzai in December 2001, and held the post until April 2005. In the presidential election of 2009 he was Karzai’s closest challenger: after the audit that cut Karzai’s share below half, a runoff was scheduled, and Abdullah withdrew from it; the runoff was cancelled and Karzai was inaugurated.',
            fa: 'پس از سقوط طالبان، عبدالله در دسمبر ۲۰۰۱ وزیر خارجهٔ ادارهٔ موقت حامد کرزی شد و تا اپریل ۲۰۰۵ آن پست را داشت. در انتخابات ریاست‌جمهوری ۲۰۰۹ او نزدیک‌ترین رقیب کرزی بود: پس از بازرسی‌ای که سهم کرزی را به زیر نصف رساند، دور دوم مقرر شد و عبدالله از آن کنار کشید؛ دور دوم لغو شد و کرزی سوگند خورد.',
            ps: 'د طالبانو له لوېدو وروسته، عبدالله د ۲۰۰۱ په ډسمبر کې د حامد کرزی په موقته اداره کې د بهرنیو چارو وزیر شو او تر ۲۰۰۵ اپریل پورې یې هغه پوست درلود. د ۲۰۰۹ په ولسمشریزو ټاکنو کې هغه د کرزی تر ټولو نږدې سیال و: له هغې پلټنې وروسته چې د کرزی برخه یې تر نیمایي ټیټه کړه، دوهم پړاو وټاکل شو او عبدالله ترې شا شو؛ دوهم پړاو لغوه شو او کرزی لوړه وکړه.',
          },
        ],
      },
      {
        heading: { en: 'Chief executive: the other half of the palace', fa: 'رئیس اجرایی: نیمهٔ دیگر قصر', ps: 'اجرایه رئیس: د ماڼۍ بله نیمایي' },
        body: [
          {
            en: 'In 2014, after another disputed election and a UN-supervised audit, Abdullah accepted the newly created post of chief executive of Afghanistan under a power-sharing deal with Ashraf Ghani, and held it from 2014 to 2020. In the 2019 election he ran again; the commission declared Ghani the winner, and on 9 March 2020 the two men held rival inaugurations. Under the agreement of May 2020, Abdullah became head of the High Council for National Reconciliation, the body charged with peace negotiations with the Taliban, which he led until August 2021.',
            fa: 'در ۲۰۱۴، پس از انتخاباتی دیگر مورد مناقشه و بازرسی زیر نظر سازمان ملل، عبدالله پست تازه‌ساختهٔ ریاست اجرایی افغانستان را بر پایهٔ توافق تقسیم قدرت با اشرف غنی پذیرفت و از ۲۰۱۴ تا ۲۰۲۰ آن را داشت. در انتخابات ۲۰۱۹ او باز نامزد شد؛ کمیسیون غنی را برنده اعلام کرد و در ۹ مارچ ۲۰۲۰ هر دو مرد مراسم سوگند رقیب برگزار کردند. بر پایهٔ توافق می ۲۰۲۰، عبدالله رئیس شورای عالی مصالحهٔ ملی شد، نهادی که مأمور گفتگوهای صلح با طالبان بود و او تا اگست ۲۰۲۱ آن را رهبری کرد.',
            ps: 'په ۲۰۱۴ کې، له نورو شخړه‌ییزو ټاکنو او د ملګرو ملتونو تر څارنې لاندې پلټنې وروسته، عبدالله له اشرف غني سره د واک وېش هوکړې له مخې د افغانستان د اجرایه ریاست نوی جوړ شوی پوست ومنه او له ۲۰۱۴ تر ۲۰۲۰ پورې یې درلود. د ۲۰۱۹ په ټاکنو کې هغه بیا نوماند شو؛ کمیسیون غني ګټونکی اعلان کړ او د ۲۰۲۰ د مارچ په ۹مه دواړو سړیو سیالې لوړې وکړې. د ۲۰۲۰ د می د هوکړې له مخې، عبدالله د ملي پخلاینې د عالي شورا مشر شو، هغه بنسټ چې له طالبانو سره د سولې خبرو دنده یې درلوده او هغه تر ۲۰۲۱ اګست پورې مشري وکړه.',
          },
          {
            en: 'In August 2021, after Ghani left the country, Abdullah and Karzai took a leading role in negotiations with the Taliban in Kabul.',
            fa: 'در اگست ۲۰۲۱، پس از آن که غنی کشور را ترک کرد، عبدالله و کرزی در مذاکرات با طالبان در کابل نقشی پیشرو گرفتند.',
            ps: 'د ۲۰۲۱ په اګست کې، وروسته له هغه چې غني هېواد پرېښود، عبدالله او کرزی په کابل کې له طالبانو سره په خبرو کې مخکښ رول واخیست.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Abdullah trained as an ophthalmologist, taking his M.D. at Kabul University in 1983, and became a close advisor to Ahmad Shah Massoud in the Panjshir resistance.', fa: 'عبدالله چشم‌پزشک آموزش دید و در ۱۹۸۳ از پوهنتون کابل دکتورای طب گرفت و در مقاومت پنجشیر مشاور نزدیک احمد شاه مسعود شد.', ps: 'عبدالله د سترګو ډاکټر وروزل شو او په ۱۹۸۳ کې یې د کابل له پوهنتون څخه د طب ډاکټري واخیسته او د پنجشیر په مقاومت کې د احمد شاه مسعود نږدې سلاکار شو.' },
        source: 'EBSCO Research Starters — “Abdullah Abdullah”',
      },
      {
        text: { en: 'He served as foreign minister under Karzai from November 2001 to April 2005.', fa: 'او از نومبر ۲۰۰۱ تا اپریل ۲۰۰۵ زیر کرزی وزیر خارجه بود.', ps: 'هغه د ۲۰۰۱ له نومبر څخه د ۲۰۰۵ تر اپریل پورې د کرزی لاندې د بهرنیو چارو وزیر و.' },
        source: 'EBSCO Research Starters — “Abdullah Abdullah”',
      },
      {
        text: { en: 'Abdullah was chief executive of Afghanistan from 2014 to 2020, then head of the High Council for National Reconciliation from 2020 to 2021.', fa: 'عبدالله از ۲۰۱۴ تا ۲۰۲۰ رئیس اجرایی افغانستان بود، سپس از ۲۰۲۰ تا ۲۰۲۱ رئیس شورای عالی مصالحهٔ ملی.', ps: 'عبدالله له ۲۰۱۴ تر ۲۰۲۰ پورې د افغانستان اجرایه رئیس و، بیا له ۲۰۲۰ تر ۲۰۲۱ پورې د ملي پخلاینې د عالي شورا مشر.' },
        source: 'EBSCO Research Starters — “Abdullah Abdullah”',
      },
    ],
    sources: [
      { label: 'EBSCO Research Starters — Abdullah Abdullah (biography)', url: 'https://www.ebsco.com/research-starters/biography/abdullah-abdullah/' },
      { label: 'Encyclopaedia Britannica — Hamid Karzai (biography)' },
      { label: 'RFE/RL — “‘Tremendous Uncertainty’ As Competing Presidential Oaths Plunge Afghanistan Deeper Into Crisis” (9 March 2020)', url: 'https://www.ecoi.net/en/document/2026284.html' },
    ],
    credits: [
      'Hero portrait (Abdullah Abdullah with President Ghani at the Brussels Conference, 2016): U.S. Department of State — Public domain — via Wikimedia Commons.',
    ],
    related: ['ashraf-ghani', 'hamid-karzai', 'ahmad-shah-massoud'],
  },
  {
    slug: 'gulbuddin-hekmatyar',
    sections: [
      {
        heading: { en: 'Leader of Hezb-e Islami', fa: 'رهبر حزب اسلامی', ps: 'د حزب اسلامي مشر' },
        body: [
          {
            en: 'Gulbuddin Hekmatyar led Hezb-e Islami, the Islamic Party, one of the mujahideen parties that fought the Soviet-backed government of Afghanistan through the 1980s.',
            fa: 'گلبدین حکمتیار حزب اسلامی را رهبری می‌کرد، یکی از حزب‌های مجاهدین که در دههٔ ۱۹۸۰ با حکومت پشتیبانی‌شده از شوروی افغانستان جنگیدند.',
            ps: 'ګلبدین حکمتیار د حزب اسلامي مشري کوله، د مجاهدینو له ګوندونو څخه یو چې په ۱۹۸۰مو کلونو کې یې د افغانستان د شوروي په ملاتړ حکومت سره جګړه وکړه.',
          },
        ],
      },
      {
        heading: { en: 'The rockets of August 1992', fa: 'راکت‌های اگست ۱۹۹۲', ps: 'د ۱۹۹۲ د اګست راکټونه' },
        body: [
          {
            en: 'After the communist government fell in April 1992, the mujahideen parties fought over Kabul. The Library of Congress records that Hekmatyar’s first major rocket attack on the capital came in August 1992, and that he refused to enter Kabul, preferring the command centre he had created at Charasyab, south of the city.',
            fa: 'پس از آن که حکومت کمونیستی در اپریل ۱۹۹۲ سقوط کرد، حزب‌های مجاهدین بر سر کابل جنگیدند. کتابخانهٔ کنگره ثبت می‌کند که نخستین حملهٔ بزرگ راکتی حکمتیار بر پایتخت در اگست ۱۹۹۲ آمد و او از ورود به کابل خودداری کرد و مرکز فرمانی را که در چارآسیاب، جنوب شهر، ساخته بود، ترجیح داد.',
            ps: 'وروسته له هغه چې کمونیسټ حکومت د ۱۹۹۲ په اپریل کې ولوېد، د مجاهدینو ګوندونو پر کابل وجنګېدل. د کانګرس کتابتون ثبتوي چې پر پلازمېنې د حکمتیار لومړی لوی راکټي برید د ۱۹۹۲ په اګست کې راغی او هغه کابل ته له ننوتلو ډډه وکړه او هغه قومنداني مرکز یې غوره کړ چې په چاراسیاب، د ښار سویل، کې یې جوړ کړی و.',
          },
        ],
      },
      {
        heading: { en: 'Prime minister on paper: the accords of 1993', fa: 'نخست‌وزیر بر کاغذ: توافق‌های ۱۹۹۳', ps: 'پر کاغذ لومړی وزیر: د ۱۹۹۳ هوکړې' },
        body: [
          {
            en: 'Under the Islamabad Accord of 7 March 1993 — reached under pressure from Pakistan, Saudi Arabia and Iran and endorsed by the Organisation of the Islamic Conference — Burhanuddin Rabbani was to continue as president until June 1994 and Hekmatyar was to resume the prime ministership. Fighting negated the accord, and the Jalalabad Accord of 18 May 1993 essentially reinstated the same arrangement.',
            fa: 'بر پایهٔ توافق اسلام‌آباد ۷ مارچ ۱۹۹۳ — که زیر فشار پاکستان، عربستان سعودی و ایران به دست آمد و سازمان کنفرانس اسلامی آن را تأیید کرد — برهان‌الدین ربانی باید تا جون ۱۹۹۴ رئیس‌جمهور می‌ماند و حکمتیار نخست‌وزیری را از سر می‌گرفت. جنگ توافق را بی‌اثر کرد و توافق جلال‌آباد ۱۸ می ۱۹۹۳ در اصل همان ترتیب را بازگرداند.',
            ps: 'د ۱۹۹۳ د مارچ د ۷مې د اسلام اباد هوکړې له مخې — چې د پاکستان، سعودي عربستان او ایران تر فشار لاندې وشوه او د اسلامي کنفرانس سازمان تایید کړه — برهان الدین رباني باید تر ۱۹۹۴ جون پورې ولسمشر پاتې شوی وای او حکمتیار باید لومړی وزارت بیا اخیستی وای. جګړې هوکړه بې اغېزې کړه او د ۱۹۹۳ د می د ۱۸مې د جلال اباد هوکړې په اصل کې هماغه ترتیب بېرته راوست.',
          },
        ],
      },
      {
        heading: { en: '1994: the joint assault on Kabul', fa: '۱۹۹۴: حملهٔ مشترک بر کابل', ps: '۱۹۹۴: پر کابل ګډ برید' },
        body: [
          {
            en: 'In the new year of 1994, Hekmatyar and Abdul Rashid Dostum mounted a joint assault on Kabul and on Ahmad Shah Massoud’s position in the northeast; the government’s defences held through five months of fighting, the Library of Congress records. Britannica records that over three years, rocket attacks by opposition forces — primarily Hekmatyar’s — caused severe damage to large sections of Kabul.',
            fa: 'در سال تازهٔ ۱۹۹۴، حکمتیار و عبدالرشید دوستم حمله‌ای مشترک بر کابل و بر موضع احمد شاه مسعود در شمال‌شرق کردند؛ دفاع حکومت در پنج ماه جنگ ایستاد، چنان که کتابخانهٔ کنگره ثبت می‌کند. بریتانیکا ثبت می‌کند که در سه سال، حملات راکتی نیروهای مخالف — بیشتر از حکمتیار — بخش‌های بزرگی از کابل را سخت ویران کرد.',
            ps: 'د ۱۹۹۴ په نوي کال کې، حکمتیار او عبدالرشید دوستم پر کابل او په شمال ختیځ کې د احمد شاه مسعود پر دریځ ګډ برید وکړ؛ د حکومت دفاع د پنځو میاشتو جګړې په اوږدو کې ودرېده، لکه څنګه چې د کانګرس کتابتون ثبتوي. بریتانیکا ثبتوي چې په درېیو کلونو کې، د مخالفو ځواکونو — ډېری د حکمتیار — راکټي بریدونو د کابل لویې برخې سختې ویجاړې کړې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Hekmatyar led Hezb-e Islami, one of the mujahideen parties of the 1980s war.', fa: 'حکمتیار حزب اسلامی را رهبری می‌کرد، یکی از حزب‌های مجاهدین جنگ دههٔ ۱۹۸۰.', ps: 'حکمتیار د حزب اسلامي مشري کوله، د ۱۹۸۰مو کلونو د جګړې د مجاهدینو له ګوندونو څخه یو.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 127',
      },
      {
        text: { en: 'His first major rocket attack on Kabul came in August 1992; he commanded from Charasyab rather than entering the capital.', fa: 'نخستین حملهٔ بزرگ راکتی او بر کابل در اگست ۱۹۹۲ آمد؛ او به جای ورود به پایتخت از چارآسیاب فرمان می‌داد.', ps: 'پر کابل یې لومړی لوی راکټي برید د ۱۹۹۲ په اګست کې راغی؛ هغه پلازمېنې ته د ننوتلو پر ځای له چاراسیاب څخه قومنده کوله.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 127',
      },
      {
        text: { en: 'Under the Islamabad Accord of 7 March 1993, Hekmatyar was to resume the prime ministership while Rabbani remained president until June 1994.', fa: 'بر پایهٔ توافق اسلام‌آباد ۷ مارچ ۱۹۹۳، حکمتیار باید نخست‌وزیری را از سر می‌گرفت، در حالی که ربانی تا جون ۱۹۹۴ رئیس‌جمهور می‌ماند.', ps: 'د ۱۹۹۳ د مارچ د ۷مې د اسلام اباد هوکړې له مخې، حکمتیار باید لومړی وزارت بیا اخیستی وای، په داسې حال کې چې رباني تر ۱۹۹۴ جون پورې ولسمشر پاتې کېده.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 127',
      },
    ],
    sources: [
      { label: 'Library of Congress — Afghanistan Country Study, ch. 127–128' },
      { label: 'Encyclopaedia Britannica — Afghanistan, the civil war years' },
    ],
    credits: [
      'Hero portrait (Gulbuddin Hekmatyar during an interview with Radio Azadi in Kabul): Tameem Akhgar / Radio Azadi — Public domain — via Wikimedia Commons.',
    ],
    related: ['burhanuddin-rabbani', 'abdul-rashid-dostum', 'ahmad-shah-massoud'],
  },
  {
    slug: 'abdul-rashid-dostum',
    sections: [
      {
        heading: { en: 'From the Sheberghan gas fields', fa: 'از میدان‌های گاز شبرغان', ps: 'د شبرغان له ګازي ډګرونو څخه' },
        body: [
          {
            en: 'Abdul Rashid Dostum was born in 1954 in Khwaja Du Koh, in Jawzjan Province, into an ethnic Uzbek peasant family. From 1970 he worked in the gas fields at Sheberghan. He joined the People’s Democratic Party as a teenager and then enlisted in the Afghan Army.',
            fa: 'عبدالرشید دوستم در ۱۹۵۴ در خواجه دوکوه، ولایت جوزجان، در خانواده‌ای دهقان ازبک زاده شد. از ۱۹۷۰ در میدان‌های گاز شبرغان کار کرد. در نوجوانی به حزب دموکراتیک خلق پیوست و سپس به اردوی افغانستان داخل شد.',
            ps: 'عبدالرشید دوستم په ۱۹۵۴ کې د جوزجان په خواجه دو کوه کې، په یوه ازبکه بزګره کورنۍ کې وزېږېد. له ۱۹۷۰ څخه یې د شبرغان په ګازي ډګرونو کې کار وکړ. په ځوانۍ کې د خلق ډیموکراټیک ګوند سره یوځای شو او بیا د افغانستان اردو ته داخل شو.',
          },
        ],
      },
      {
        heading: { en: 'A militia of 20,000 in the north', fa: 'ملیشیای ۲۰٬۰۰۰ نفری در شمال', ps: 'په شمال کې ۲۰٬۰۰۰ کسیزه ملیشه' },
        body: [
          {
            en: 'By the mid-1980s Dostum commanded a militia force in northern Afghanistan reported at about 20,000 men, later formalised as the army’s 53rd Division. He founded and led the National Islamic Movement of Afghanistan, Junbish-e Milli.',
            fa: 'تا میانهٔ دههٔ ۱۹۸۰ دوستم نیروی ملیشیایی در شمال افغانستان را فرماندهی می‌کرد که نزدیک ۲۰٬۰۰۰ مرد گزارش شده است، و بعداً چون فرقهٔ ۵۳ اردو رسمیت یافت. او جنبش ملی اسلامی افغانستان، جنبش ملی، را بنیان گذاشت و رهبری کرد.',
            ps: 'د ۱۹۸۰مو کلونو تر نیمایي پورې دوستم په شمالي افغانستان کې یو ملیشه ځواک قومنده کاوه چې نږدې ۲۰٬۰۰۰ سړي راپور شوي، او وروسته د اردو د ۵۳مې فرقې په توګه رسمي شو. هغه د افغانستان ملي اسلامي خوځښت، جنبش ملي، بنسټ کېښود او مشري یې وکړه.',
          },
        ],
      },
      {
        heading: { en: '1992: the turn against Najibullah', fa: '۱۹۹۲: چرخش بر ضد نجیب‌الله', ps: '۱۹۹۲: د نجیب‌الله پر ضد تاوېدنه' },
        body: [
          {
            en: 'In 1992 Dostum defected from President Najibullah’s government and, with Ahmad Shah Massoud and Sayed Jafar Naderi, took part in the capture of Kabul. The interim president, Sibghatullah Mujaddedi, raised his rank from militia chief to senior army general. In 1994 Dostum and Gulbuddin Hekmatyar mounted a joint assault on Kabul, which the government’s defences held through five months of fighting.',
            fa: 'در ۱۹۹۲ دوستم از حکومت رئیس‌جمهور نجیب‌الله جدا شد و با احمد شاه مسعود و سید جعفر نادری در گرفتن کابل شرکت کرد. رئیس‌جمهور موقت، صبغت‌الله مجددی، رتبه‌اش را از رئیس ملیشیا به جنرال ارشد اردو بلند کرد. در ۱۹۹۴ دوستم و گلبدین حکمتیار حمله‌ای مشترک بر کابل کردند، که دفاع حکومت در پنج ماه جنگ آن را نگه داشت.',
            ps: 'په ۱۹۹۲ کې دوستم د ولسمشر نجیب‌الله له حکومت څخه بېل شو او له احمد شاه مسعود او سید جعفر نادري سره یې د کابل په نیولو کې برخه واخیسته. موقت ولسمشر، صبغت الله مجددي، د هغه رتبه له ملیشه مشر څخه د اردو لوړ جنرال ته لوړه کړه. په ۱۹۹۴ کې دوستم او ګلبدین حکمتیار پر کابل ګډ برید وکړ، چې د حکومت دفاع د پنځو میاشتو جګړې په اوږدو کې هغه وساته.',
          },
        ],
      },
      {
        heading: { en: 'First Vice President, 2014–2020', fa: 'معاون اول رئیس‌جمهور، ۲۰۱۴–۲۰۲۰', ps: 'لومړی مرستیال ولسمشر، ۲۰۱۴–۲۰۲۰' },
        body: [
          {
            en: 'In the election of 2014 Dostum was Ashraf Ghani’s running mate. When Ghani took office on 29 September 2014, Dostum became First Vice President of Afghanistan, a post he held until 19 February 2020.',
            fa: 'در انتخابات ۲۰۱۴ دوستم معاون انتخاباتی اشرف غنی بود. چون غنی در ۲۹ سپتمبر ۲۰۱۴ به قدرت رسید، دوستم معاون اول رئیس‌جمهور افغانستان شد، پستی که تا ۱۹ فبروری ۲۰۲۰ داشت.',
            ps: 'د ۲۰۱۴ په ټاکنو کې دوستم د اشرف غني ټاکنیز ملګری و. کله چې غني د ۲۰۱۴ د سپټمبر په ۲۹مه واک واخیست، دوستم د افغانستان لومړی مرستیال ولسمشر شو، هغه پوست چې تر ۲۰۲۰ د فبرورۍ تر ۱۹مې یې درلود.',
          },
          {
            en: 'On 11 August 2021, as the Taliban advanced, Dostum left Afghanistan across the Hairatan crossing into Uzbekistan. He subsequently resided in exile in Turkey.',
            fa: 'در ۱۱ اگست ۲۰۲۱، چون طالبان پیش می‌آمدند، دوستم از گذرگاه حیرتان به ازبکستان افغانستان را ترک کرد. پس از آن در ترکیه در تبعید زیست.',
            ps: 'د ۲۰۲۱ د اګست په ۱۱مه، کله چې طالبان پرمخ تلل، دوستم د حیرتان له لارې ازبکستان ته افغانستان پرېښود. له هغه وروسته هغه په ترکیه کې په جلاوطنۍ کې اوسېده.',
          },
        ],
        image: {
          src: worldMedia('abdul-rashid-dostum/s1.webp'),
          credit: P('U.S. Department of State', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Bilateral_Security_Agreement_(BSA)_signing_ceremony-6.jpg'),
          caption: {
            en: 'Dostum (second from right) at the signing of the Bilateral Security Agreement, Kabul, 30 September 2014.',
            fa: 'دوستم (دوم از راست) در امضای توافق‌نامهٔ امنیتی دوجانبه، کابل، ۳۰ سپتمبر ۲۰۱۴.',
            ps: 'دوستم (له ښي اړخه دوهم) د دوه اړخیز امنیتي هوکړې په لاسلیک کې، کابل، د ۲۰۱۴ د سپټمبر ۳۰مه.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'By the mid-1980s Dostum commanded a northern militia reported at about 20,000 men, later formalised as the 53rd Division.', fa: 'تا میانهٔ دههٔ ۱۹۸۰ دوستم ملیشیای شمالی‌ای را فرماندهی می‌کرد که نزدیک ۲۰٬۰۰۰ مرد گزارش شده و بعداً فرقهٔ ۵۳ شد.', ps: 'د ۱۹۸۰مو کلونو تر نیمایي پورې دوستم یوه شمالي ملیشه قومنده کوله چې نږدې ۲۰٬۰۰۰ سړي راپور شوي او وروسته ۵۳مه فرقه شوه.' },
        source: 'Reference biography and Tribal Analysis Center study, as gathered in the RAAH research bank',
      },
      {
        text: { en: 'Dostum defected from Najibullah’s government in 1992 and took part in the capture of Kabul.', fa: 'دوستم در ۱۹۹۲ از حکومت نجیب‌الله جدا شد و در گرفتن کابل شرکت کرد.', ps: 'دوستم په ۱۹۹۲ کې د نجیب‌الله له حکومت څخه بېل شو او د کابل په نیولو کې یې برخه واخیسته.' },
        source: 'Reference biography, as gathered in the RAAH research bank; Library of Congress ch. 127 records his central place in the north',
      },
      {
        text: { en: 'Dostum served as First Vice President of Afghanistan from 29 September 2014 to 19 February 2020.', fa: 'دوستم از ۲۹ سپتمبر ۲۰۱۴ تا ۱۹ فبروری ۲۰۲۰ معاون اول رئیس‌جمهور افغانستان بود.', ps: 'دوستم د ۲۰۱۴ د سپټمبر له ۲۹مې څخه د ۲۰۲۰ د فبرورۍ تر ۱۹مې پورې د افغانستان لومړی مرستیال ولسمشر و.' },
        source: 'Reference biography, as gathered in the RAAH research bank; EBSCO records him as Ghani’s 2014 running mate',
      },
    ],
    sources: [
      { label: 'Library of Congress — Afghanistan Country Study, ch. 127–128' },
      { label: 'EBSCO Research Starters — Ashraf Ghani (for the 2014 ticket)' },
    ],
    credits: [
      'Hero portrait (Abdul Rashid Dostum at the Bilateral Security Agreement signing, Kabul, September 2014): U.S. Department of State — Public domain — via Wikimedia Commons.',
      'Section photograph (the BSA signing ceremony, Kabul, 30 September 2014): U.S. Department of State — Public domain — via Wikimedia Commons.',
    ],
    related: ['ashraf-ghani', 'gulbuddin-hekmatyar', 'mohammad-najibullah'],
  },

  {
    slug: 'habibullah-khan',
    sections: [
      {
        heading: { en: 'The peaceful succession of 1901', fa: 'جانشینی آرام ۱۹۰۱', ps: 'د ۱۹۰۱ ارامه ځایناستي' },
        body: [
          {
            en: 'Habibullah Khan, the son of the emir Abdur Rahman, succeeded his father in October 1901. The succession was peaceful — a rarity in the Afghan record of the century before him, in which the throne had so often been taken by the sword.',
            fa: 'حبیب‌الله خان، پسر امیر عبدالرحمن، در اکتبر ۱۹۰۱ جانشین پدرش شد. این جانشینی آرام بود — نادره‌ای در سند افغانستان قرن پیش از او، که در آن تخت بارها با شمشیر گرفته شده بود.',
            ps: 'حبیب الله خان، د امیر عبدالرحمن زوی، د ۱۹۰۱ په اکتوبر کې د خپل پلار ځایناستی شو. دا ځایناستي ارامه وه — د هغه څخه مخکې پېړۍ د افغانستان په سند کې یو نادره کار، چې په هغه کې تخت ډېر ځله په توره نیول شوی و.',
          },
        ],
      },
      {
        heading: { en: 'Neutral through the Great War', fa: 'بی‌طرف در جنگ بزرگ', ps: 'په لویه جګړه کې بې پرې' },
        body: [
          {
            en: 'During the First World War there was widespread support in Afghanistan for Ottoman Turkey against the British. Habibullah nevertheless maintained a policy of noninvolvement throughout the war, and Afghanistan stayed out of the fighting.',
            fa: 'در جنگ جهانی اول در افغانستان پشتیبانی گسترده‌ای از ترکیهٔ عثمانی بر ضد بریتانیا بود. با این همه، حبیب‌الله در سراسر جنگ سیاست عدم مداخله را نگه داشت و افغانستان از نبرد بیرون ماند.',
            ps: 'په لومړۍ نړیواله جګړه کې په افغانستان کې د بریتانیا پر ضد د عثماني ترکیې پراخ ملاتړ و. سره له دې، حبیب الله په ټوله جګړه کې د نه ښکېلتیا سیاست وساته او افغانستان له جګړې بهر پاتې شو.',
          },
        ],
      },
      {
        heading: { en: 'Assassinated, 20 February 1919', fa: 'ترورشده، ۲۰ فبروری ۱۹۱۹', ps: 'ووژل شو، د ۱۹۱۹ د فبرورۍ ۲۰مه' },
        body: [
          {
            en: 'On 20 February 1919 Habibullah was assassinated while on a hunting trip in Laghman. Britannica records that he was killed by persons associated with the anti-British movement. His son Amanullah took the throne, and within months led Afghanistan into the third Anglo-Afghan war and to full independence.',
            fa: 'در ۲۰ فبروری ۱۹۱۹ حبیب‌الله در سفر شکار در لغمان ترور شد. بریتانیکا ثبت می‌کند که او به دست اشخاص وابسته به جنبش ضد بریتانیا کشته شد. پسرش امان‌الله تخت را گرفت و در چند ماه افغانستان را به جنگ سوم انگلیس و افغان و به استقلال کامل رهبری کرد.',
            ps: 'د ۱۹۱۹ د فبرورۍ په ۲۰مه حبیب الله په لغمان کې د ښکار په سفر کې ووژل شو. بریتانیکا ثبتوي چې هغه د بریتانیا ضد خوځښت اړوندو اشخاصو ووژل شو. زوی یې امان‌الله تخت واخیست او په څو میاشتو کې یې افغانستان درېیمې انګلیس-افغان جګړې او بشپړې خپلواکۍ ته رهبري کړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Habibullah succeeded his father Abdur Rahman peacefully in October 1901 and reigned until 1919.', fa: 'حبیب‌الله در اکتبر ۱۹۰۱ به‌آرامی جانشین پدرش عبدالرحمن شد و تا ۱۹۱۹ فرمان راند.', ps: 'حبیب الله د ۱۹۰۱ په اکتوبر کې په ارامۍ د خپل پلار عبدالرحمن ځایناستی شو او تر ۱۹۱۹ پورې یې واکمني وکړه.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars; RAAH research bank canon (Iranica frame)',
      },
      {
        text: { en: 'Through the First World War, despite widespread Afghan support for Ottoman Turkey, Habibullah kept Afghanistan out of the war.', fa: 'در سراسر جنگ جهانی اول، با وجود پشتیبانی گستردهٔ افغان‌ها از ترکیهٔ عثمانی، حبیب‌الله افغانستان را از جنگ بیرون نگه داشت.', ps: 'په ټوله لومړۍ نړیواله جګړه کې، د عثماني ترکیې له پراخ افغان ملاتړ سره سره، حبیب الله افغانستان له جګړې بهر وساته.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
      {
        text: { en: 'Habibullah was assassinated on 20 February 1919 by persons associated with the anti-British movement, and his son Amanullah succeeded him.', fa: 'حبیب‌الله در ۲۰ فبروری ۱۹۱۹ به دست اشخاص وابسته به جنبش ضد بریتانیا ترور شد و پسرش امان‌الله جانشینش شد.', ps: 'حبیب الله د ۱۹۱۹ د فبرورۍ په ۲۰مه د بریتانیا ضد خوځښت اړوندو اشخاصو ووژل شو او زوی یې امان‌الله یې ځایناستی شو.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — The Anglo-Afghan Wars' },
      { label: 'Encyclopaedia Iranica — Durrani / Barakzai frame, via the RAAH research bank' },
    ],
    credits: [
      'Hero portrait (Emir Habibullah Khan, printed in The Tacoma Times, 1904): Unknown author — Public domain — via Wikimedia Commons.',
    ],
    related: ['abdur-rahman', 'amanullah', 'sher-ali-khan'],
  },
  {
    slug: 'sher-ali-khan',
    sections: [
      {
        heading: { en: 'Dost Mohammad’s third son', fa: 'پسر سوم دوست‌محمد', ps: 'د دوست محمد درېیم زوی' },
        body: [
          {
            en: 'Sher Ali Khan, born in 1825, was the third son of Dost Mohammad Khan, the founder of the Barakzai line of emirs. When his father died in 1863, Sher Ali succeeded him as emir.',
            fa: 'شیرعلی خان، زادهٔ ۱۸۲۵، پسر سوم دوست‌محمد خان، بنیان‌گذار سلسلهٔ امیران بارکزی، بود. چون پدرش در ۱۸۶۳ درگذشت، شیرعلی چون امیر جانشینش شد.',
            ps: 'شېر علي خان، په ۱۸۲۵ کې زېږېدلی، د دوست محمد خان، د بارکزیو امیرانو د لړۍ بنسټګر، درېیم زوی و. کله چې یې پلار په ۱۸۶۳ کې ومړ، شېر علي د امیر په توګه د هغه ځایناستی شو.',
          },
          {
            en: 'His brothers contested the throne, and in the civil war that followed he was driven from power in 1866. By 1868 he had fought his way back, and he ruled for a second time until 1879.',
            fa: 'برادرانش تخت را به چالش کشیدند و در جنگ داخلی‌ای که پس از آن آمد، او در ۱۸۶۶ از قدرت رانده شد. تا ۱۸۶۸ او راه بازگشت را جنگیده بود و بار دوم تا ۱۸۷۹ فرمان راند.',
            ps: 'وروڼو یې تخت وګواښه او په هغه کورنۍ جګړه کې چې وروسته راغله هغه په ۱۸۶۶ کې له واکه وشړل شو. تر ۱۸۶۸ پورې هغه د بېرته راتلو لاره جنګولې وه او دوهم ځل یې تر ۱۸۷۹ پورې واکمني وکړه.',
          },
        ],
      },
      {
        heading: { en: 'Two empires at the door', fa: 'دو امپراتوری بر در', ps: 'دوه سترواکۍ پر دروازه' },
        body: [
          {
            en: 'Sher Ali’s Afghanistan stood between British India and an expanding Russia. In 1878 a Russian mission under General Stolietov was admitted to Kabul, while the British viceroy Lord Lytton’s envoy, Sir Neville Chamberlain, was turned back at the border by Afghan troops. Sher Ali had refused Lytton permission for the British “mission” to enter Kabul.',
            fa: 'افغانستان شیرعلی میان هند بریتانیا و روسیهٔ در حال گسترش ایستاده بود. در ۱۸۷۸ هیئتی روسی زیر جنرال استولیتوف به کابل راه یافت، در حالی که فرستادهٔ نایب‌السلطنه بریتانیا لرد لیتن، سر نویل چمبرلین، در مرز به دست نیروهای افغان بازگردانده شد. شیرعلی به لیتن اجازهٔ ورود «هیئت» بریتانیا را به کابل نداده بود.',
            ps: 'د شېر علي افغانستان د بریتانوي هند او د پراخېدونکي روسیې ترمنځ ولاړ و. په ۱۸۷۸ کې د جنرال سټولیټوف تر مشرۍ لاندې یو روسي پلاوی کابل ته پرېښودل شو، په داسې حال کې چې د بریتانیا د نایب السلطنه لارډ لیټن استازی، سر نیویل چمبرلین، پر پوله د افغان ځواکونو له خوا بېرته وګرځول شو. شېر علي لیټن ته کابل ته د بریتانوي «پلاوي» د ننوتلو اجازه نه وه ورکړې.',
          },
        ],
      },
      {
        heading: { en: 'War, flight, and death in exile', fa: 'جنگ، گریز و مرگ در تبعید', ps: 'جګړه، تېښته او په جلاوطنۍ کې مړینه' },
        body: [
          {
            en: 'Lytton launched the Second Anglo-Afghan War on 21 November 1878. Sher Ali fled his capital and his country, and died in exile near Balkh in February 1879. His son Mohammad Yaqub Khan became emir in his place.',
            fa: 'لیتن در ۲۱ نومبر ۱۸۷۸ جنگ دوم انگلیس و افغان را آغاز کرد. شیرعلی از پایتخت و کشورش گریخت و در فبروری ۱۸۷۹ در تبعید نزدیک بلخ درگذشت. پسرش محمد یعقوب خان به جایش امیر شد.',
            ps: 'لیټن د ۱۸۷۸ د نومبر په ۲۱مه دوهمه انګلیس-افغان جګړه پیل کړه. شېر علي له پلازمېنې او هېواده وتښتېد او د ۱۸۷۹ په فبرورۍ کې یې په جلاوطنۍ کې بلخ ته نږدې ومړ. زوی یې محمد یعقوب خان د هغه پر ځای امیر شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Sher Ali succeeded his father Dost Mohammad in 1863, was driven out in 1866, and ruled again from 1868 to 1879.', fa: 'شیرعلی در ۱۸۶۳ جانشین پدرش دوست‌محمد شد، در ۱۸۶۶ رانده شد و از ۱۸۶۸ تا ۱۸۷۹ دوباره فرمان راند.', ps: 'شېر علي په ۱۸۶۳ کې د خپل پلار دوست محمد ځایناستی شو، په ۱۸۶۶ کې وشړل شو او له ۱۸۶۸ تر ۱۸۷۹ پورې یې بیا واکمني وکړه.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars; RAAH research bank canon',
      },
      {
        text: { en: 'In 1878 Sher Ali admitted a Russian mission to Kabul while a British envoy was turned back at the border.', fa: 'در ۱۸۷۸ شیرعلی هیئتی روسی را به کابل راه داد، در حالی که فرستادهٔ بریتانیا در مرز بازگردانده شد.', ps: 'په ۱۸۷۸ کې شېر علي یو روسي پلاوی کابل ته پرېښود، په داسې حال کې چې یو بریتانوي استازی پر پوله بېرته وګرځول شو.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
      {
        text: { en: 'Sher Ali fled before the British invasion of November 1878 and died in exile near Balkh in February 1879.', fa: 'شیرعلی پیش از تهاجم بریتانیا در نومبر ۱۸۷۸ گریخت و در فبروری ۱۸۷۹ در تبعید نزدیک بلخ درگذشت.', ps: 'شېر علي د ۱۸۷۸ د نومبر د بریتانوي یرغل څخه مخکې وتښتېد او د ۱۸۷۹ په فبرورۍ کې یې په جلاوطنۍ کې بلخ ته نږدې ومړ.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — The Anglo-Afghan Wars' },
      { label: 'Encyclopaedia Iranica — Gandomak (Treaty of Gandamak), via the RAAH research bank' },
    ],
    credits: [
      'Hero portrait (Emir Sher Ali Khan, photographed by John Burke at the Ambala Durbar, 1869): Public domain — via Wikimedia Commons.',
    ],
    related: ['dost-mohammad', 'mohammad-yaqub-khan', 'gandamak-and-cavagnari'],
  },
  {
    slug: 'mohammad-yaqub-khan',
    sections: [
      {
        heading: { en: 'Emir in his father’s place', fa: 'امیر به جای پدر', ps: 'د پلار پر ځای امیر' },
        body: [
          {
            en: 'Mohammad Yaqub Khan, born in 1849, was the son of Sher Ali Khan. When his father fled Kabul before the British invasion and died in exile in February 1879, Yaqub became emir of Afghanistan.',
            fa: 'محمد یعقوب خان، زادهٔ ۱۸۴۹، پسر شیرعلی خان بود. چون پدرش پیش از تهاجم بریتانیا از کابل گریخت و در فبروری ۱۸۷۹ در تبعید درگذشت، یعقوب امیر افغانستان شد.',
            ps: 'محمد یعقوب خان، په ۱۸۴۹ کې زېږېدلی، د شېر علي خان زوی و. کله چې یې پلار د بریتانوي یرغل څخه مخکې له کابله وتښتېد او د ۱۸۷۹ په فبرورۍ کې په جلاوطنۍ کې ومړ، یعقوب د افغانستان امیر شو.',
          },
        ],
      },
      {
        heading: { en: 'The Treaty of Gandamak, 26 May 1879', fa: 'معاهدهٔ گندمک، ۲۶ می ۱۸۷۹', ps: 'د ګندمک هوکړه، د ۱۸۷۹ د می ۲۶مه' },
        body: [
          {
            en: 'On 26 May 1879, at Gandamak, Yaqub signed the treaty that recognised him as emir. Under it he agreed to receive a permanent British embassy at Kabul, headed by Sir Louis Cavagnari, and to conduct Afghanistan’s foreign relations in accordance with “the wishes and advice” of the British government.',
            fa: 'در ۲۶ می ۱۸۷۹، در گندمک، یعقوب معاهده‌ای را امضا کرد که او را امیر شناخت. بر پایهٔ آن او پذیرفت سفارت دائمی بریتانیا را در کابل، به ریاست سر لویی کاوانیاری، بپذیرد و روابط خارجی افغانستان را بر وفق «خواست و مشورت» حکومت بریتانیا اداره کند.',
            ps: 'د ۱۸۷۹ د می په ۲۶مه، په ګندمک کې، یعقوب هغه هوکړه لاسلیک کړه چې هغه یې امیر وپېژانده. د هغې له مخې هغه ومنله چې په کابل کې د بریتانیا دایمي سفارت، د سر لویي کاواګناري په مشرۍ، ومني او د افغانستان بهرنۍ اړیکې د بریتانوي حکومت د «هیلو او مشورې» سره سم سمبال کړي.',
          },
          {
            en: 'The historian Hasan Kakar, quoted by Encyclopaedia Iranica, called Gandamak “the most humiliating [treaty] ever signed by an Afghan ruler”.',
            fa: 'تاریخ‌نگار حسن کاکر، چنان که دانشنامهٔ ایرانیکا نقل می‌کند، گندمک را «تحقیرآمیزترین [معاهده‌ای] خواند که هرگز فرمانروای افغان امضا کرده باشد».',
            ps: 'تاریخ لیکونکی حسن کاکړ، لکه څنګه چې د ایرانیکا پوهنغونډ نقلوي، ګندمک «تر ټولو سپکاوی کوونکې [هوکړه] وباله چې کوم افغان واکمن لاسلیک کړې وي».',
          },
        ],
      },
      {
        heading: { en: 'September 1879: the embassy destroyed', fa: 'سپتمبر ۱۸۷۹: سفارت ویران می‌شود', ps: 'سپټمبر ۱۸۷۹: سفارت ویجاړېږي' },
        body: [
          {
            en: 'On 3 September 1879 Cavagnari and his escort were murdered in Kabul. British forces reoccupied the capital by the end of October. Yaqub abdicated, and the throne of Afghanistan stood vacant until July 1880, when Abdur Rahman was recognised as emir. Yaqub lived on until 1923.',
            fa: 'در ۳ سپتمبر ۱۸۷۹ کاوانیاری و همراهانش در کابل کشته شدند. نیروهای بریتانیا تا پایان اکتبر پایتخت را دوباره اشغال کردند. یعقوب کناره گرفت و تخت افغانستان تا جولای ۱۸۸۰ خالی ماند، چون عبدالرحمن امیر شناخته شد. یعقوب تا ۱۹۲۳ زیست.',
            ps: 'د ۱۸۷۹ د سپټمبر په ۳مه کاواګناري او ملګري یې په کابل کې ووژل شول. بریتانوي ځواکونو د اکتوبر تر پایه پلازمېنه بیا ونیوله. یعقوب استعفا ورکړه او د افغانستان تخت تر ۱۸۸۰ جولای پورې تش پاتې شو، کله چې عبدالرحمن امیر وپېژندل شو. یعقوب تر ۱۹۲۳ پورې ژوندی و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Treaty of Gandamak of 26 May 1879 recognised Yaqub as emir and placed a permanent British embassy in Kabul.', fa: 'معاهدهٔ گندمک ۲۶ می ۱۸۷۹ یعقوب را امیر شناخت و سفارت دائمی بریتانیا را در کابل گذاشت.', ps: 'د ۱۸۷۹ د می د ۲۶مې د ګندمک هوکړې یعقوب امیر وپېژانده او د بریتانیا دایمي سفارت یې په کابل کې کېښود.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
      {
        text: { en: 'Under Gandamak, Afghanistan’s foreign relations were to be conducted with “the wishes and advice” of the British government.', fa: 'بر پایهٔ گندمک، روابط خارجی افغانستان باید با «خواست و مشورت» حکومت بریتانیا اداره می‌شد.', ps: 'د ګندمک له مخې، د افغانستان بهرنۍ اړیکې باید د بریتانوي حکومت په «هیلو او مشوره» سمبال شوې وای.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
      {
        text: { en: 'After Cavagnari’s murder on 3 September 1879 and the British reoccupation of Kabul, Yaqub abdicated; the throne stood vacant until July 1880.', fa: 'پس از قتل کاوانیاری در ۳ سپتمبر ۱۸۷۹ و اشغال دوبارهٔ کابل از سوی بریتانیا، یعقوب کناره گرفت؛ تخت تا جولای ۱۸۸۰ خالی ماند.', ps: 'د ۱۸۷۹ د سپټمبر په ۳مه د کاواګناري له وژنې او د بریتانیا له خوا د کابل له بیا نیولو وروسته، یعقوب استعفا ورکړه؛ تخت تر ۱۸۸۰ جولای پورې تش پاتې شو.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — The Anglo-Afghan Wars' },
      { label: 'Encyclopaedia Iranica — Gandomak (Treaty of Gandamak), via the RAAH research bank' },
    ],
    credits: [
      'Hero photograph (the Treaty of Gandamak gathering, photographed by John Burke, May 1879): Public domain — via Wikimedia Commons.',
    ],
    related: ['sher-ali-khan', 'gandamak-and-cavagnari', 'abdur-rahman'],
  },
  {
    slug: 'shah-shujah',
    sections: [
      {
        heading: { en: 'Shah at eighteen, exile for thirty years', fa: 'شاه در هجده‌سالگی، تبعیدی سی‌ساله', ps: 'په اتلس کلنۍ کې پاچا، دېرش کاله جلاوطني' },
        body: [
          {
            en: 'Shah Shujah, born in 1785, was a son of Timur Shah and a grandson of Ahmad Shah Durrani. He reigned as shah from 1803 to 1809, receiving at his court the first British mission to Afghanistan, Mountstuart Elphinstone’s embassy of 1808–09. Deposed in 1809, he spent the following decades in exile in India, mounting repeated expeditions to regain the throne without success.',
            fa: 'شاه شجاع، زادهٔ ۱۷۸۵، پسر تیمور شاه و نوادهٔ احمد شاه درانی بود. او از ۱۸۰۳ تا ۱۸۰۹ شاه بود و در دربارش نخستین هیئت بریتانیا به افغانستان، سفارت مونت‌استوارت الفینستون در ۱۸۰۸–۰۹، را پذیرفت. در ۱۸۰۹ برکنار شد و دهه‌های پس از آن را در تبعید در هند گذراند و بارها برای بازپس‌گیری تخت لشکر کشید، بی‌نتیجه.',
            ps: 'شاه شجاع، په ۱۷۸۵ کې زېږېدلی، د تیمور شاه زوی او د احمد شاه دراني لمسی و. هغه له ۱۸۰۳ تر ۱۸۰۹ پورې پاچا و او په دربار کې یې افغانستان ته لومړی بریتانوي پلاوی، په ۱۸۰۸–۰۹ کې د مونټسټوارټ ایلفینسټون سفارت، ومنه. په ۱۸۰۹ کې لرې شو او راتلونکې لسیزې یې په هند کې په جلاوطنۍ کې تېرې کړې او د تخت د بېرته اخیستلو لپاره یې په تکرار لښکر کشي وکړه، بې پایلې.',
          },
        ],
      },
      {
        heading: { en: 'The Simla Manifesto and the march of 1838–39', fa: 'مانیفست سیملا و لشکرکشی ۱۸۳۸–۳۹', ps: 'د سیملا اعلامیه او د ۱۸۳۸–۳۹ لښکر کشي' },
        body: [
          {
            en: 'Fearing Russian influence in Persia and Central Asia, British officials in India decided to restore Shujah by force. The Simla Manifesto of October 1838 set out the British case. The Library of Congress records that the British pretense — that their troops merely supported Shuja’s own small army in retaking his throne — “fooled no one”: his rule would depend entirely on British arms and British funds.',
            fa: 'مقام‌های بریتانیا در هند، از نفوذ روسیه در فارس و آسیای میانه بیمناک، تصمیم گرفتند شجاع را به زور بازگردانند. مانیفست سیملا در اکتبر ۱۸۳۸ دلیل بریتانیا را بیان کرد. کتابخانهٔ کنگره ثبت می‌کند که بهانهٔ بریتانیا — که نیروهایش تنها از اردوی خورد خود شجاع در بازپس‌گیری تختش حمایت می‌کنند — «هیچ‌کس را نفریفت»: فرمانروایی او کاملاً به سلاح و پول بریتانیا وابسته می‌بود.',
            ps: 'په هند کې بریتانوي چارواکو، په فارس او منځنۍ اسیا کې د روسیې له نفوذ څخه په وېره کې، پرېکړه وکړه چې شجاع په زور بېرته راولي. د ۱۸۳۸ د اکتوبر د سیملا اعلامیې د بریتانیا دلیل بیان کړ. د کانګرس کتابتون ثبتوي چې د بریتانیا بهانه — چې ځواکونه یې یوازې د شجاع له خپل کوچني لښکر څخه د تخت په بېرته اخیستلو کې ملاتړ کوي — «هېڅوک ونه غولول»: د هغه واکمني به په بشپړه توګه په بریتانوي وسلو او پیسو ولاړه وای.',
          },
          {
            en: 'A British and Indian army set out in December 1838, reached Quetta late in March 1839, and took Kandahar in April without a battle. In July 1839 Ghazni fell after a decisive victory over the troops of Dost Mohammad, led by one of his sons.',
            fa: 'اردوی بریتانیا و هند در دسمبر ۱۸۳۸ حرکت کرد، در اواخر مارچ ۱۸۳۹ به کویته رسید و در اپریل قندهار را بی‌جنگ گرفت. در جولای ۱۸۳۹ غزنی پس از پیروزی‌ای قاطع بر نیروهای دوست‌محمد، به رهبری یکی از پسرانش، سقوط کرد.',
            ps: 'د بریتانیا او هند لښکر د ۱۸۳۸ په ډسمبر کې حرکت وکړ، د ۱۸۳۹ د مارچ په پای کې کوټې ته ورسېد او په اپریل کې یې کندهار بې له جګړې ونیو. د ۱۸۳۹ په جولای کې غزني د دوست محمد د ځواکونو پر وړاندې، د هغه د یوه زوی په مشرۍ، له یوه قاطع بري وروسته ولوېد.',
          },
        ],
      },
      {
        heading: { en: 'Enthroned again, August 1839', fa: 'دوباره بر تخت، اگست ۱۸۳۹', ps: 'بیا پر تخت، اګست ۱۸۳۹' },
        body: [
          {
            en: 'In August 1839, after almost thirty years, Shuja was again enthroned in Kabul. Dost Mohammad fled to Bamiyan and then to Bukhara; late in 1840 he surrendered and was exiled in India. But Shujah’s throne rested on the British garrison, and by October 1841 the tribes were flocking to Dost Mohammad’s son Mohammad Akbar.',
            fa: 'در اگست ۱۸۳۹، پس از نزدیک سی سال، شجاع دوباره در کابل بر تخت نشست. دوست‌محمد به بامیان و سپس به بخارا گریخت؛ در اواخر ۱۸۴۰ او تسلیم شد و در هند تبعید شد. اما تخت شجاع بر پادگان بریتانیا تکیه داشت و تا اکتبر ۱۸۴۱ قبیله‌ها به سوی پسر دوست‌محمد، محمد اکبر، می‌شتافتند.',
            ps: 'د ۱۸۳۹ په اګست کې، له نږدې دېرشو کلونو وروسته، شجاع بیا په کابل کې پر تخت کېناست. دوست محمد بامیان او بیا بخارا ته وتښتېد؛ د ۱۸۴۰ په پای کې هغه تسلیم شو او په هند کې جلاوطن شو. خو د شجاع تخت پر بریتانوي ګارنیزون ولاړ و او تر ۱۸۴۱ اکتوبر پورې قبیلې د دوست محمد زوی محمد اکبر لور ته ورتلې.',
          },
        ],
      },
      {
        heading: { en: 'April 1842', fa: 'اپریل ۱۸۴۲', ps: 'اپریل ۱۸۴۲' },
        body: [
          {
            en: 'An agreement of 1 January 1842 provided for the British exodus from Kabul; the retreating column of more than 16,000 people — about 4,500 soldiers and up to 12,000 camp followers — was destroyed in the passes. Shujah remained in power only a few months after his protectors left, and in April 1842 he was assassinated.',
            fa: 'توافقی در ۱ جنوری ۱۸۴۲ خروج بریتانیا از کابل را مقرر کرد؛ ستون عقب‌نشین بیش از ۱۶٬۰۰۰ تن — نزدیک ۴٬۵۰۰ سرباز و تا ۱۲٬۰۰۰ همراه اردو — در گردنه‌ها نابود شد. شجاع تنها چند ماه پس از رفتن حامیانش در قدرت ماند و در اپریل ۱۸۴۲ ترور شد.',
            ps: 'د ۱۸۴۲ د جنورۍ د لومړۍ هوکړې له کابل څخه د بریتانیا وتل مقرر کړل؛ د شا تګ ستنه چې له ۱۶٬۰۰۰ څخه ډېر خلک — نږدې ۴٬۵۰۰ سرتېري او تر ۱۲٬۰۰۰ پورې د لښکر ملګري — په درو کې ویجاړه شوه. شجاع د خپلو ملاتړو له تلو وروسته یوازې څو میاشتې په واک کې پاتې شو او د ۱۸۴۲ په اپریل کې ووژل شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Shujah reigned from 1803 to 1809, was deposed, and spent almost thirty years in exile before his restoration in 1839.', fa: 'شجاع از ۱۸۰۳ تا ۱۸۰۹ فرمان راند، برکنار شد و نزدیک سی سال در تبعید بود، پیش از بازگرداندنش در ۱۸۳۹.', ps: 'شجاع له ۱۸۰۳ تر ۱۸۰۹ پورې واکمني وکړه، لرې شو او نږدې دېرش کاله په جلاوطنۍ کې و، مخکې له هغه چې په ۱۸۳۹ کې بېرته راوستل شو.' },
        source: 'Encyclopaedia Britannica — the Anglo-Afghan Wars; Encyclopedia.com — “Durrani Dynasty”',
      },
      {
        text: { en: 'The Library of Congress records that Shujah’s restored rule depended entirely on British arms and British funds.', fa: 'کتابخانهٔ کنگره ثبت می‌کند که فرمانروایی بازگرداندهٔ شجاع کاملاً به سلاح و پول بریتانیا وابسته بود.', ps: 'د کانګرس کتابتون ثبتوي چې د شجاع بېرته راوستل شوې واکمني په بشپړه توګه په بریتانوي وسلو او پیسو ولاړه وه.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 13 (First Anglo-Afghan War)',
      },
      {
        text: { en: 'Shujah was assassinated in April 1842, a few months after the British garrison left Kabul.', fa: 'شجاع در اپریل ۱۸۴۲ ترور شد، چند ماه پس از آن که پادگان بریتانیا کابل را ترک کرد.', ps: 'شجاع د ۱۸۴۲ په اپریل کې ووژل شو، څو میاشتې وروسته له هغه چې بریتانوي ګارنیزون کابل پرېښود.' },
        source: 'Library of Congress — Afghanistan Country Study, ch. 13',
      },
    ],
    sources: [
      { label: 'Library of Congress — Afghanistan Country Study, ch. 13 (First Anglo-Afghan War)' },
      { label: 'Encyclopaedia Britannica — The Anglo-Afghan Wars' },
      { label: 'Encyclopedia.com — “Durrani Dynasty”', url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/durrani-dynasty' },
    ],
    credits: [
      'Hero portrait (Shah Shujah, lithograph by Lowes Cato Dickinson after Vincent Eyre, 1843): Public domain — via Wikimedia Commons.',
    ],
    related: ['timur-shah', 'zaman-shah', 'dost-mohammad'],
  },
  {
    slug: 'timur-shah',
    sections: [
      {
        heading: { en: 'The eldest son succeeds, 1772', fa: 'پسر بزرگ جانشین می‌شود، ۱۷۷۲', ps: 'مشتر زوی ځایناستی کېږي، ۱۷۷۲' },
        body: [
          {
            en: 'When Ahmad Shah Durrani died in 1772, two of his four sons emerged as contenders for the throne; their conflict was quickly resolved in favour of the eldest, Timur Shah, who ruled until 1793.',
            fa: 'چون احمد شاه درانی در ۱۷۷۲ درگذشت، دو تن از چهار پسرش رقیب تخت شدند؛ نزاعشان زود به سود پسر بزرگ، تیمور شاه، پایان یافت، که تا ۱۷۹۳ فرمان راند.',
            ps: 'کله چې احمد شاه دراني په ۱۷۷۲ کې ومړ، د هغه له څلورو زامنو څخه دوه د تخت سیالان شول؛ شخړه یې ژر د مشر، تیمور شاه، په ګټه پای ته ورسېده، چې تر ۱۷۹۳ پورې یې واکمني وکړه.',
          },
        ],
      },
      {
        heading: { en: 'The capital moves to Kabul', fa: 'پایتخت به کابل می‌رود', ps: 'پلازمېنه کابل ته ځي' },
        body: [
          {
            en: 'Ahmad Shah’s empire had been built on conquest and on the privileges of the Durrani clans. Timur, who fought only defensive wars, rarely called the clans to action. To reduce the power of his ministers he moved the capital from Kandahar, the heartland of the Pashtuns, to Kabul, a predominantly Persian-speaking city, and made Peshawar the winter capital. He created new offices and filled them with non-Durranis who owed their loyalty to his own person.',
            fa: 'امپراتوری احمد شاه بر فتح و امتیازهای قبیله‌های درانی ساخته شده بود. تیمور، که تنها جنگ‌های دفاعی کرد، قبیله‌ها را کمتر به کار فراخواند. برای کاستن از قدرت وزیرانش پایتخت را از قندهار، قلب سرزمین پشتون‌ها، به کابل، شهری بیشتر فارسی‌زبان، برد و پشاور را پایتخت زمستانی کرد. او منصب‌های تازه ساخت و آن‌ها را با غیردرانی‌هایی پر کرد که وفاداری‌شان را به شخص او بدهکار بودند.',
            ps: 'د احمد شاه سترواکي پر فتح او د دراني قبیلو پر امتیازونو جوړه شوې وه. تیمور، چې یوازې دفاعي جګړې یې وکړې، قبیلې یې لږ کار ته راوبللې. د خپلو وزیرانو د واک کمولو لپاره هغه پلازمېنه له کندهار، د پښتنو له زړه خاورې، څخه کابل ته، یوه ډېری فارسي ویونکي ښار ته، یوړه او پېښور یې ژمنۍ پلازمېنه کړه. هغه نوي منصبونه جوړ کړل او هغه یې له نادرانيانو ډک کړل چې وفاداري یې د هغه خپل شخص ته وه.',
          },
        ],
      },
      {
        heading: { en: 'Twenty-one years, then the struggle of his sons', fa: 'بیست‌ویک سال، سپس کشمکش پسرانش', ps: 'یویشت کاله، بیا د زامنو کشمکش یې' },
        body: [
          {
            en: 'Timur Shah died in 1793. The struggle among his numerous sons — three of whom, Zaman, Mahmud and Shujah, became rulers in turn — became a permanent feature of the dynasty’s politics and led in time to its collapse.',
            fa: 'تیمور شاه در ۱۷۹۳ درگذشت. کشمکش میان پسران بسیارش — که سه تنشان، زمان، محمود و شجاع، به نوبت فرمانروا شدند — به ویژگی همیشگی سیاست سلسله بدل شد و با گذشت زمان به فروپاشی‌اش انجامید.',
            ps: 'تیمور شاه په ۱۷۹۳ کې ومړ. د هغه د ډېرو زامنو ترمنځ کشمکش — چې درې یې، زمان، محمود او شجاع، په وار سره واکمنان شول — د لړۍ د سیاست دایمي ځانګړتیا شوه او د وخت په تېرېدو یې د هغې لوېدو ته لاره هواره کړه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Timur Shah, Ahmad Shah’s eldest son, succeeded in 1772 after a quickly resolved contest with his brother, and ruled to 1793.', fa: 'تیمور شاه، پسر بزرگ احمد شاه، در ۱۷۷۲ پس از رقابتی که زود پایان یافت با برادرش، جانشین شد و تا ۱۷۹۳ فرمان راند.', ps: 'تیمور شاه، د احمد شاه مشر زوی، په ۱۷۷۲ کې له خپل ورور سره له ژر پای ته رسېدلې سیالۍ وروسته ځایناستی شو او تر ۱۷۹۳ پورې یې واکمني وکړه.' },
        source: 'Encyclopedia.com — “Durrani Dynasty”',
      },
      {
        text: { en: 'Timur Shah moved the capital from Kandahar to Kabul and made Peshawar the winter capital.', fa: 'تیمور شاه پایتخت را از قندهار به کابل برد و پشاور را پایتخت زمستانی کرد.', ps: 'تیمور شاه پلازمېنه له کندهار څخه کابل ته یوړه او پېښور یې ژمنۍ پلازمېنه کړه.' },
        source: 'Encyclopedia.com — “Durrani Dynasty”; RAAH research bank canon',
      },
      {
        text: { en: 'Timur fought only defensive wars and rarely called the Durrani clans to action.', fa: 'تیمور تنها جنگ‌های دفاعی کرد و قبیله‌های درانی را کمتر به کار فراخواند.', ps: 'تیمور یوازې دفاعي جګړې وکړې او دراني قبیلې یې لږ کار ته راوبللې.' },
        source: 'Encyclopedia.com — “Durrani Dynasty”',
      },
    ],
    sources: [
      { label: 'Encyclopedia.com — “Durrani Dynasty”', url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/durrani-dynasty' },
      { label: 'Encyclopaedia Iranica — Durrani frame, via the RAAH research bank' },
    ],
    credits: [
      'Hero image: no verified free portrait of Timur Shah is held — later paintings of him carry unconfirmed rights, so none is hosted. The hero shows the Bala Hissar above Kabul in an 1842 print (Louis Haghe after James Atkinson — Public domain — via Wikimedia Commons) — the fortress of the capital he made.',
    ],
    related: ['ahmad-shah-baba', 'zaman-shah', 'shah-shujah'],
  },
  {
    slug: 'zaman-shah',
    sections: [
      {
        heading: { en: 'The son who held the capital', fa: 'پسری که پایتخت را داشت', ps: 'هغه زوی چې پلازمېنه یې درلوده' },
        body: [
          {
            en: 'Zaman Shah, a son of Timur Shah, was governor of Kabul when his father died in 1793. Holding the capital, he held the field in the succession struggle among Timur’s many sons, and became shah at about twenty-three years of age.',
            fa: 'زمان شاه، پسر تیمور شاه، چون پدرش در ۱۷۹۳ درگذشت، والی کابل بود. او که پایتخت را داشت، در کشمکش جانشینی میان پسران بسیار تیمور میدان را نگه داشت و در نزدیک بیست‌وسه‌سالگی شاه شد.',
            ps: 'زمان شاه، د تیمور شاه زوی، کله چې یې پلار په ۱۷۹۳ کې ومړ، د کابل والي و. هغه چې پلازمېنه یې درلوده، د تیمور د ډېرو زامنو ترمنځ د ځایناستۍ په کشمکش کې ډګر وساته او په نږدې درویشت کلنۍ کې پاچا شو.',
          },
        ],
      },
      {
        heading: { en: 'Punjab campaigns, and new powers at the border', fa: 'لشکرکشی‌های پنجاب، و قدرت‌های تازه بر مرز', ps: 'د پنجاب لښکر کشۍ، او پر پوله نوي ځواکونه' },
        body: [
          {
            en: 'Zaman Shah campaigned repeatedly toward the Punjab, the eastern marches of his grandfather’s empire. His diplomacy — with Tipu Sultan of Mysore, who sought an ally against the British, and with Britain itself — opened the long Anglo-Afghan story that would define the next century.',
            fa: 'زمان شاه بارها به سوی پنجاب، مرزهای شرقی امپراتوری پدربزرگش، لشکر کشید. دیپلماسی او — با تیپو سلطان میسور، که بر ضد بریتانیا متحدی می‌جست، و با خود بریتانیا — داستان دراز انگلیس و افغان را گشود که قرن آینده را تعریف می‌کرد.',
            ps: 'زمان شاه په تکرار د پنجاب لور ته، د خپل نیکه د سترواکۍ ختیځو پولو ته، لښکر کشي وکړه. د هغه ډیپلوماسۍ — د میسور له ټیپو سلطان سره، چې د بریتانیا پر ضد یې متحد لټوه، او له خپلې بریتانیا سره — هغه اوږده انګلیس-افغان کیسه پرانیسته چې راتلونکې پېړۍ یې تعریفوله.',
          },
        ],
      },
      {
        heading: { en: 'Deposed and blinded, 1800', fa: 'برکنار و کور شده، ۱۸۰۰', ps: 'لرې او ړوند شو، ۱۸۰۰' },
        body: [
          {
            en: 'The concessions the warring princes of the dynasty had made to their nobles weakened the crown until ministers could depose rulers at will. In 1800 Zaman Shah was deposed and blinded — the standard disqualification of a rival king in the politics of the age. His brother Mahmud took the throne. Zaman Shah lived on until 1844.',
            fa: 'امتیازهایی که شاهزادگان جنگندهٔ سلسله به بزرگانشان داده بودند، تاج را چنان ناتوان کرد که وزیران می‌توانستند فرمانروایان را به دلخواه برکنار کنند. در ۱۸۰۰ زمان شاه برکنار و کور شد — محرومیت معیاری شاه رقیب در سیاست آن عصر. برادرش محمود تخت را گرفت. زمان شاه تا ۱۸۴۴ زیست.',
            ps: 'هغه امتیازونه چې د لړۍ جنګېدونکو شاهزادګانو خپلو مشرانو ته ورکړي وو، تاج دومره کمزوری کړ چې وزیرانو کولای شول واکمنان په خپله خوښه لرې کړي. په ۱۸۰۰ کې زمان شاه لرې او ړوند شو — په هغه عصر سیاست کې د سیال پاچا معیاري محرومیت. ورور یې محمود تخت واخیست. زمان شاه تر ۱۸۴۴ پورې ژوندی و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Zaman Shah, Timur Shah’s son and governor of Kabul, took the throne in 1793 because he held the capital.', fa: 'زمان شاه، پسر تیمور شاه و والی کابل، در ۱۷۹۳ تخت را گرفت چون پایتخت را داشت.', ps: 'زمان شاه، د تیمور شاه زوی او د کابل والي، په ۱۷۹۳ کې تخت واخیست ځکه پلازمېنه یې درلوده.' },
        source: 'RAAH research bank canon (Iranica Durrani frame)',
      },
      {
        text: { en: 'He reigned from 1793 to 1800, one of three sons of Timur Shah who ruled in turn.', fa: 'او از ۱۷۹۳ تا ۱۸۰۰ فرمان راند، یکی از سه پسر تیمور شاه که به نوبت فرمان راندند.', ps: 'هغه له ۱۷۹۳ تر ۱۸۰۰ پورې واکمني وکړه، د تیمور شاه له درېیو زامنو څخه یو چې په وار یې واکمني وکړه.' },
        source: 'Encyclopedia.com — “Durrani Dynasty”',
      },
      {
        text: { en: 'Zaman Shah was deposed and blinded in 1800 and lived until 1844.', fa: 'زمان شاه در ۱۸۰۰ برکنار و کور شد و تا ۱۸۴۴ زیست.', ps: 'زمان شاه په ۱۸۰۰ کې لرې او ړوند شو او تر ۱۸۴۴ پورې ژوندی و.' },
        source: 'RAAH research bank canon (Iranica Durrani frame)',
      },
    ],
    sources: [
      { label: 'Encyclopedia.com — “Durrani Dynasty”', url: 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/durrani-dynasty' },
      { label: 'Encyclopaedia Iranica — Durrani frame, via the RAAH research bank' },
    ],
    credits: [
      'Hero image: no verified free portrait of Zaman Shah is held — only later imaginings, so none is hosted. The hero shows the Upper Bala Hissar of Kabul, photographed by John Burke in 1879 (Public domain — via Wikimedia Commons) — the citadel of the capital he held at his succession.',
    ],
    related: ['timur-shah', 'shah-shujah', 'ahmad-shah-baba'],
  },
{
    slug: 'nuristan-conversion',
    sections: [
      {
        heading: { en: 'The land the maps called Kafiristan', fa: 'سرزمینی که نقشه‌ها کافرستانش می‌خواندند', ps: 'هغه خاوره چې نقشو کافرستان بلله' },
        body: [
          {
            en: 'High in the eastern Hindu Kush, where steep valleys cut the mountains into separate worlds, a cluster of peoples lived for centuries outside the faiths around them. They worshipped a crowded pantheon headed by the creator god Imra, kept temples and wooden effigies of gods and ancestors, and held great feasts of merit at which a man’s standing was counted in what he had given away.',
            fa: 'در بلندای هندوکش شرقی، جایی که دره‌های پرشیب کوه‌ها را به جهان‌های جدا بریده‌اند، گروهی از مردمان سده‌ها بیرون از دین‌های پیرامون‌شان زیستند. آن‌ها مجموعه‌ای شلوغ از خدایان را می‌پرستیدند که در رأسش ایم‌را، خدای آفریننده، بود، پرستشگاه‌ها و پیکره‌های چوبی خدایان و نیاکان را نگه می‌داشتند، و جشن‌های بزرگ شایستگی برپا می‌کردند که در آن‌ها جایگاه مرد با آنچه بخشیده بود سنجیده می‌شد.',
            ps: 'د ختیځ هندوکش په لوړو کې، چېرته چې ګړنګ درې غرونه په جلا نړیو کې پرې کوي، یوې ډلې خلکو پېړۍ پېړۍ له شاوخوا دینونو څخه بهر ژوند کاوه. دوی د خدایانو یوه ګڼه ټولګه عبادت کوله چې په سر کې یې امرا، خالق خدای، و، د خدایانو او نیکونو عبادتځایونه او لرګینې مجسمې یې ساتلې، او د وړتیا سترې مېلمستیاوې یې کولې چې پکې د سړي ځای په هغه څه شمېرل کېده چې هغه بښلي وو.',
          },
          {
            en: 'Their isolation protected them. Encyclopaedia Iranica’s account stresses how the old culture survived in these valleys because of their inaccessibility — and because of the fearsome reputation of their people, whose raids and feuds made the valleys a place armies thought twice about entering. Muslim neighbours called the land Kafiristan, the land of the unbelievers.',
            fa: 'انزوای‌شان از آن‌ها نگهبانی کرد. گزارش دانشنامهٔ ایرانیکا تأکید می‌کند که فرهنگ کهن در این دره‌ها به‌خاطر دسترس‌ناپذیری‌شان زنده ماند — و به‌خاطر شهرت هراس‌انگیز مردمانش، که تاخت‌وتازها و دشمنی‌های‌شان دره‌ها را جایی کرده بود که لشکرها برای ورود به آن دو بار فکر می‌کردند. همسایگان مسلمان آن سرزمین را کافرستان می‌خواندند، سرزمین کافران.',
            ps: 'ګوښه‌توب یې ساتنه کوله. د ایرانیکا راپور ټینګار کوي چې زوړ کلتور په دې درو کې د هغو د نه‌رسېدو له امله ژوندی پاتې شو — او د خلکو د وېرونکي شهرت له امله، چې بریدونو او دښمنیو یې درې هغه ځای ګرځولی و چې لښکرې ورننوتلو ته دوه ځله فکر کاوه. مسلمانو ګاونډیانو هغه خاوره کافرستان بلله، د کافرانو خاوره.',
          },
        ],
        image: {
          src: worldMedia('nuristan-conversion/s1.webp'),
          credit: P('Babak Fakhamzadeh', 'CC BY 2.0', ''),
          caption: {
            en: 'The head of a Kafir wooden figure, in the National Museum, Kabul — the carving style of the world that ended in 1896.',
            fa: 'سر پیکره‌ای چوبی از کافران، در موزیم ملی کابل — سبک تراش جهانی که در ۱۸۹۶ پایان یافت.',
            ps: 'د یوه کافر لرګینې څېرې سر، د کابل په ملي موزیم کې — د هغه نړۍ د توږلو سبک چې په ۱۸۹۶ کې پای ته ورسېد.',
          },
        },
      },
      {
        heading: { en: 'The last eyewitness', fa: 'واپسین شاهد عینی', ps: 'وروستی عیني شاهد' },
        body: [
          {
            en: 'Almost everything the outside world knows of that culture at first hand comes from one man. George Scott Robertson, a British surgeon, lived in the Kamdesh valley through 1890–91 — the only European to reside among the Kafirs — and his 1896 book, The Kafirs of the Hindu-Kush, remains, in Iranica’s words, the only detailed eyewitness account of the culture before its end.',
            fa: 'تقریباً همهٔ آنچه جهان بیرون از آن فرهنگ از نزدیک می‌داند از یک مرد می‌آید. جورج اسکات رابرتسون، جراح بریتانیایی، در ۱۸۹۰–۹۱ در درهٔ کامدیش زیست — تنها اروپایی‌ای که میان کافران اقامت کرد — و کتاب ۱۸۹۶ او، «کافران هندوکش»، به گفتهٔ ایرانیکا، تنها گزارش مشروح عینی از آن فرهنگ پیش از پایانش مانده است.',
            ps: 'نږدې هر هغه څه چې بهرنۍ نړۍ له هغه کلتور څخه له نږدې پېژني له یوه سړي څخه راځي. جورج سکاټ رابرټسون، یو برتانوي جراح، په ۱۸۹۰–۹۱ کې د کامدېش په دره کې واوسېد — یوازینی اروپایي چې د کافرانو په منځ کې یې استوګنه وکړه — او د ۱۸۹۶ کتاب یې، «د هندوکش کافران»، د ایرانیکا په وینا، د هغه کلتور تر پایه وړاندې یوازینی تفصیلي عیني راپور پاتې دی.',
          },
          {
            en: 'Robertson wrote of feasts and funerals, of carved chairs of honour and triumphal posts, of priests, slaves, goatherds and raiders — a complete society, recorded in its final years by a guest who knew he was watching something the world would not see again.',
            fa: 'رابرتسون از جشن‌ها و تشییع‌ها نوشت، از کرسی‌های افتخار تراشیده و ستون‌های پیروزی، از کاهنان، بردگان، چوپانان و تاخت‌آوران — جامعه‌ای کامل، که در واپسین سال‌هایش مهمانی ثبت کرد که می‌دانست چیزی را می‌بیند که جهان دیگر نخواهد دید.',
            ps: 'رابرټسون له مېلمستیاوو او جنازو څخه ولیکل، د ویاړ له توږل شوو څوکیو او بریا ستنو څخه، له کاهنانو، غلامانو، شپنو او بریدګرو څخه — یوه بشپړه ټولنه، چې په وروستیو کلونو کې یې یوه مېلمه ثبت کړه چې پوهېده هغه څه ویني چې نړۍ به یې بیا ونه ویني.',
          },
        ],
      },
      {
        heading: { en: 'Winter 1895–96', fa: 'زمستان ۱۸۹۵–۹۶', ps: 'ژمی ۱۸۹۵–۹۶' },
        body: [
          {
            en: 'The end came with the state. Amir Abdur Rahman Khan, having bound the rest of Afghanistan under Kabul’s rule, sent his armies into the valleys, and through the winter of 1895–96 the conquest was completed and Islam enforced — Iranica’s word is “enforced Islamization”. The temples and effigies were burned; the old religion, which had outlasted empires, ended in a single season.',
            fa: 'پایان با دولت آمد. امیر عبدالرحمن خان، پس از آن‌که باقی افغانستان را زیر فرمان کابل بست، لشکرهایش را به دره‌ها فرستاد، و در زمستان ۱۸۹۵–۹۶ فتح کامل شد و اسلام تحمیل گردید — واژهٔ ایرانیکا «اسلامی‌سازی تحمیلی» است. پرستشگاه‌ها و پیکره‌ها سوزانده شدند؛ دین کهن، که از امپراتوری‌ها جان به در برده بود، در یک فصل پایان یافت.',
            ps: 'پای له دولت سره راغی. امیر عبدالرحمن خان، وروسته له دې چې پاتې افغانستان یې د کابل تر واک لاندې وتاړه، خپل لښکر درې ته ولېږل، او د ۱۸۹۵–۹۶ په ژمي کې فتح بشپړ شو او اسلام وتپل شو — د ایرانیکا ټکی «تپل شوی اسلامي کېدل» دی. عبادتځایونه او مجسمې وسوځول شوې؛ زوړ دین، چې له سترواکیو څخه ژوندی وتلی و، په یوه موسم کې پای ته ورسېد.',
          },
          {
            en: 'With the new faith came a new name. Kafiristan, the land of the unbelievers, was renamed Nuristan — the Land of Light, in the words of the scholar Max Klimburg, marking the region’s enforced Islamisation at the end of the 19th century. The name on every map today is the record of that winter.',
            fa: 'با ایمان نو نامی نو آمد. کافرستان، سرزمین کافران، نورستان نام گرفت — سرزمین نور، به گفتهٔ دانشور ماکس کلیمبورگ، نشان‌دهندهٔ اسلامی‌سازی تحمیلی منطقه در پایان قرن نوزدهم. نامی که امروز بر هر نقشه است سابقهٔ همان زمستان است.',
            ps: 'له نوي ایمان سره نوی نوم راغی. کافرستان، د کافرانو خاوره، نورستان ونومول شو — د رڼا خاوره، د پوه ماکس کلیمبورګ په وینا، د نولسمې پېړۍ په پای کې د سیمې د تپل شوي اسلامي کېدو نښه. هغه نوم چې نن پر هره نقشه دی د هماغه ژمي رېکارډ دی.',
          },
        ],
      },
      {
        heading: { en: 'What was carried away', fa: 'آنچه برده شد', ps: 'هغه څه چې یوړل شول' },
        body: [
          {
            en: 'Not everything burned. More than thirty wooden figures from the old temples and cemeteries were carried to Kabul; fourteen of them are in the National Museum of Afghanistan today, and others reached the Musée Guimet and the Musée de l’Homme in Paris. In the valleys themselves, the carved inheritance scattered — sold off to antique dealers over the following decades, or discarded. The companion story of Nuristan’s carved houses tells what the valleys kept, and what they lost.',
            fa: 'همه چیز نسوخت. بیش از سی پیکرهٔ چوبی از پرستشگاه‌ها و گورستان‌های کهن به کابل برده شد؛ چهارده تای آن‌ها امروز در موزیم ملی افغانستان است، و دیگران به موزیم گیمه و موزیم انسان در پاریس رسیدند. در خود دره‌ها، میراث تراشیده پراکنده شد — در دهه‌های بعد به عتیقه‌فروشان فروخته شد، یا دور انداخته شد. داستان همراهِ خانه‌های کنده‌کاری نورستان می‌گوید دره‌ها چه را نگه داشتند و چه را از دست دادند.',
            ps: 'هر څه ونه سوځېدل. له زړو عبادتځایونو او هدیرو څخه له دېرشو څخه زیاتې لرګینې څېرې کابل ته یوړل شوې؛ څوارلس یې نن د افغانستان په ملي موزیم کې دي، او نورې په پاریس کې ګیمه موزیم او د انسان موزیم ته ورسېدې. پخپله په درو کې، توږل شوی میراث خپور شو — په ورپسې لسیزو کې عتیقه پلورونکو ته وپلورل شو، یا وغورځول شو. د نورستان د کنده‌کاري کورونو ملګرې کیسه وايي چې درو څه وساتل او څه یې له لاسه ورکړل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Through the winter of 1895–96, Abdur Rahman’s conquest brought the enforced Islamization of Kafiristan; the old culture had survived there until that winter.', fa: 'در زمستان ۱۸۹۵–۹۶، فتح عبدالرحمن اسلامی‌سازی تحمیلی کافرستان را آورد؛ فرهنگ کهن تا همان زمستان در آنجا زنده مانده بود.', ps: 'د ۱۸۹۵–۹۶ په ژمي کې، د عبدالرحمن فتح د کافرستان تپل شوی اسلامي کېدل راوستل؛ زوړ کلتور تر هماغه ژمي پورې هلته ژوندی و.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
      {
        text: { en: 'Robertson’s The Kafirs of the Hindu-Kush (1896) is the only detailed eyewitness account of the old culture, from his residence in Kamdesh in 1890–91.', fa: '«کافران هندوکش» رابرتسون (۱۸۹۶) تنها گزارش مشروح عینی از فرهنگ کهن است، از اقامتش در کامدیش در ۱۸۹۰–۹۱.', ps: 'د رابرټسون «د هندوکش کافران» (۱۸۹۶) د زاړه کلتور یوازینی تفصیلي عیني راپور دی، په ۱۸۹۰–۹۱ کې په کامدېش کې د هغه له استوګنې څخه.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
      {
        text: { en: 'More than 30 wooden figures were taken to Kabul; 14 are in the National Museum, others in the Musée Guimet and Musée de l’Homme.', fa: 'بیش از ۳۰ پیکرهٔ چوبی به کابل برده شد؛ ۱۴ تا در موزیم ملی است و دیگران در موزیم گیمه و موزیم انسان.', ps: 'له ۳۰ څخه زیاتې لرګینې څېرې کابل ته یوړل شوې؛ ۱۴ په ملي موزیم کې دي، نورې په ګیمه موزیم او د انسان په موزیم کې.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)', url: 'https://www.iranicaonline.org/articles/nuristan/' },
      { label: 'Klimburg — The “Enclaved” Culture of Parun, ASIEN 104 (2007)', url: 'https://asienforschung.de/img/2007/07/asien-104-Th-Klimburg.pdf' },
    ],
    credits: [
      'Hero photograph (wooden equestrian ancestor figure from Kafiristan, National Museum of Afghanistan): Ninara — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (head of a Kafir figure, National Museum, Kabul): Babak Fakhamzadeh — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['nuristan-carved-houses', 'nuristan-national-park', 'abdur-rahman'],
  },
{
    slug: 'sophytos',
    sections: [
      {
        heading: { en: 'A stone that speaks in the first person', fa: 'سنگی که به اول‌شخص سخن می‌گوید', ps: 'یوه ډبره چې په لومړي شخص غږېږي' },
        body: [
          {
            en: 'In the Greek city Alexander founded at Kandahar — Alexandria Arachosia — a merchant set up a limestone plaque and let it speak for him. The text is a poem: ten elegiac couplets, twenty verses of careful Greek, in which Sophytos tells his own life. And the poem hides a signature. Read only the first letters of the twenty verses, top to bottom, and they spell out the acrostic: “through the efforts of Sophytos son of Naratos.”',
            fa: 'در شهر یونانی‌ای که اسکندر در قندهار بنیاد کرد — اسکندریهٔ اراکوزیا — تاجری لوحی از سنگ آهک برپا کرد و گذاشت به جایش سخن بگوید. متن شعری است: ده دوبیتی مرثیه‌ای، بیست بیت از یونانی دقیق، که در آن سوفیتوس زندگی خودش را می‌گوید. و شعر امضایی را پنهان می‌کند. تنها حروف نخست بیست بیت را، از بالا تا پایین، بخوانید، و آن‌ها آکروستیک را می‌سازند: «به کوشش سوفیتوس پسر ناراتوس».',
            ps: 'په هغه یوناني ښار کې چې سکندر په کندهار کې جوړ کړ — د اراکوزیا سکندریه — یوه سوداګر د چونې ډبرې لوح ودراوه او پرېښوده چې د هغه پر ځای وغږېږي. متن یو شعر دی: لس مرثیه‌یي دوبیتۍ، د دقیقې یوناني شل بیتونه، چې پکې سوفیتوس خپل ژوند وايي. او شعر یو لاسلیک پټوي. یوازې د شلو بیتونو لومړي توري، له پورته تر ښکته، ولولئ، او هغه اکروسټیک جوړوي: «د ناراټوس د زوی سوفیتوس په هڅو».',
          },
        ],
      },
      {
        heading: { en: '“Fruit-bearing money”, honestly told', fa: '«پول میوه‌آور»، صادقانه گفته‌شده', ps: '«مېوه ورکوونکې پیسې»، په رښتینې توګه ویل شوې' },
        body: [
          {
            en: 'The life the verses tell is a merchant’s confession. Sophytos says his family’s house had fallen and its fortune was gone. So he resolved to rebuild it the trader’s way: he borrowed capital — the poem’s own phrase for the loan is “fruit-bearing money”, money that must grow — sailed away to trade, prospered, and came home rich. Then he restored his house, and set up this stone to say so. It is less a boast than a balance sheet in verse: ruin, debt, voyage, return.',
            fa: 'زندگی‌ای که بیت‌ها می‌گویند اعتراف یک تاجر است. سوفیتوس می‌گوید خانهٔ خانواده‌اش فرو افتاده بود و ثروتش رفته بود. پس عزم کرد آن را به شیوهٔ تاجر از نو بسازد: سرمایه قرض گرفت — تعبیر خود شعر برای وام «پول میوه‌آور» است، پولی که باید بروید — برای تجارت به دریا رفت، کامیاب شد، و ثروتمند به خانه بازگشت. سپس خانه‌اش را بازسازی کرد، و این سنگ را برپا کرد تا همان را بگوید. آن کمتر لاف است تا ترازنامه‌ای در شعر: ویرانی، بدهی، سفر، بازگشت.',
            ps: 'هغه ژوند چې بیتونه یې وايي د یوه سوداګر اعتراف دی. سوفیتوس وايي د کورنۍ کور یې ړنګ شوی و او شتمني یې تللې وه. نو هغه هوډ وکړ چې هغه د سوداګر په لاره بیا جوړ کړي: پانګه یې پور کړه — د پور لپاره د شعر خپله وینا «مېوه ورکوونکې پیسې» ده، هغه پیسې چې باید وده وکړي — د سوداګرۍ لپاره یې سفر وکړ، بریالی شو، او شتمن کور ته راستون شو. بیا یې خپل کور ورغاوه، او دا ډبره یې ودروله چې هماغه ووايي. هغه له لاف څخه لږ او په شعر کې یو بیلانس دی: وراني، پور، سفر، راستنېدل.',
          },
        ],
      },
      {
        heading: { en: 'Greek verse, Indian names, no findspot', fa: 'شعر یونانی، نام‌های هندی، بی‌جای‌یافت', ps: 'یوناني شعر، هندي نومونه، بې له موندنځای' },
        body: [
          {
            en: 'The names give the man away. Sophytos and Naratos are not Greek names; scholarship reads them as Greek spellings of Indian names — possibly Subhūti and Nārada. Here, on the road between Persia and India, an Indian merchant’s son composed flawless Greek elegiacs to celebrate a fortune made in trade: the whole mixed world of Arachosia stands in one inscription.',
            fa: 'نام‌ها آن مرد را لو می‌دهند. سوفیتوس و ناراتوس نام‌های یونانی نیستند؛ پژوهش آن‌ها را املای یونانی نام‌های هندی می‌خواند — شاید سوبهتی و نارادا. اینجا، بر راه میان فارس و هند، پسر تاجری هندی مرثیه‌های یونانی بی‌نقص سرود تا ثروتی را که در تجارت ساخته بود جشن بگیرد: تمام جهان آمیختهٔ اراکوزیا در یک کتیبه ایستاده است.',
            ps: 'نومونه هغه سړی په ډاګه کوي. سوفیتوس او ناراټوس یوناني نومونه نه دي؛ څېړنه هغه د هندي نومونو یوناني املا بولي — ښايي سوبهتي او نارادا. دلته، د فارس او هند ترمنځ پر لاره، د یوه هندي سوداګر زوی بې‌عیبه یوناني مرثیې وویلې چې هغه شتمني ولمانځي چې په سوداګرۍ کې یې جوړه کړې وه: د اراکوزیا ټوله ګډه نړۍ په یوه لیکنه کې ولاړه ده.',
          },
          {
            en: 'Two cautions belong on the record, and this page keeps both. The plaque is usually dated to the 2nd century BC — a scholarly dating, printed here as one. And the stone has no excavated home: it surfaced through the antiquities market, and its Kandahar origin is deduced from its text and letter-forms, not proven by a dig. The poem is genuine evidence; its journey to us is partly dark, and the darkness is part of the record.',
            fa: 'دو احتیاط به سند تعلق دارد، و این صفحه هر دو را نگه می‌دارد. لوح معمولاً به قرن ۲ پیش از میلاد تاریخ می‌خورد — تاریخ‌گذاری‌ای علمی، که اینجا همان‌گونه چاپ شده است. و سنگ هیچ خانهٔ کاوش‌شده‌ای ندارد: از راه بازار عتیقه‌ها پدیدار شد، و ریشهٔ قندهاری‌اش از متن و شکل حروفش استنتاج می‌شود، نه با کاوشی ثابت. شعر سندی راستین است؛ سفرش تا ما تا اندازه‌ای تاریک است، و آن تاریکی بخشی از سند است.',
            ps: 'دوه احتیاطونه په سند پورې اړه لري، او دا پاڼه دواړه ساتي. لوح معمولاً له میلاد مخکې دویمې پېړۍ ته نېټه ورکول کېږي — یوه علمي نېټه، چې دلته هماغسې چاپ شوې ده. او ډبره هېڅ کېندل شوی کور نه لري: هغه د لرغونو بازار له لارې راڅرګنده شوه، او کندهارۍ ریښه یې له متن او تورو بڼو څخه اټکل کېږي، نه په کېندنې ثابته شوې. شعر رښتینی سند دی؛ موږ ته یې سفر تر یوې اندازې تیاره دی، او هغه تیاره د سند برخه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Sophytos inscription is a limestone plaque from Alexandria Arachosia (Kandahar): ten elegiac couplets whose twenty verses’ first letters spell “through the efforts of Sophytos son of Naratos”.', fa: 'کتیبهٔ سوفیتوس لوحی از سنگ آهک از اسکندریهٔ اراکوزیا (قندهار) است: ده دوبیتی مرثیه‌ای که حروف نخست بیست بیتش «به کوشش سوفیتوس پسر ناراتوس» را می‌سازد.', ps: 'د سوفیتوس لیکنه د اراکوزیا له سکندریې (کندهار) څخه د چونې ډبرې لوح دی: لس مرثیه‌یي دوبیتۍ چې د شلو بیتونو لومړي توري یې «د ناراټوس د زوی سوفیتوس په هڅو» جوړوي.' },
        source: 'Bryn Mawr Classical Review 2009.11.24 — review of SEG LIV, lemma 1568',
      },
      {
        text: { en: 'The names Sophytos and Naratos are not Greek; scholarship reads them as Greek transcriptions of Indian names, possibly Subhūti and Nārada.', fa: 'نام‌های سوفیتوس و ناراتوس یونانی نیستند؛ پژوهش آن‌ها را برگردان یونانی نام‌های هندی می‌خواند، شاید سوبهتی و نارادا.', ps: 'سوفیتوس او ناراټوس نومونه یوناني نه دي؛ څېړنه هغه د هندي نومونو یوناني ژباړه بولي، ښايي سوبهتي او نارادا.' },
        source: 'Bryn Mawr Classical Review 2009.11.24',
      },
      {
        text: { en: 'The plaque, usually dated to the 2nd century BC, surfaced via the antiquities market without a secure findspot; its Kandahar origin is deduced, not excavated.', fa: 'لوح، که معمولاً به قرن ۲ پیش از میلاد تاریخ می‌خورد، از راه بازار عتیقه‌ها بی‌جای‌یافتی مطمئن پدیدار شد؛ ریشهٔ قندهاری‌اش استنتاجی است، نه کاوش‌شده.', ps: 'لوح، چې معمولاً له میلاد مخکې دویمې پېړۍ ته نېټه ورکول کېږي، د لرغونو بازار له لارې بې له ډاډمن موندنځای څخه راڅرګند شو؛ کندهارۍ ریښه یې اټکلي ده، نه کېندل شوې.' },
        source: 'Bryn Mawr Classical Review 2009.11.24; Kandahar Sophytos Inscription — reference article',
      },
    ],
    sources: [
      { label: 'Bryn Mawr Classical Review 2009.11.24 — the Sophytos inscription (SEG LIV 1568)', url: 'https://bmcr.brynmawr.edu/2009/2009.11.24/' },
      { label: 'Kandahar Sophytos Inscription — reference article', url: 'https://en.wikipedia.org/wiki/Kandahar_Sophytos_Inscription' },
    ],
    credits: [
      'Hero photograph (the Sophytos inscription itself): Unknown photographer — Public domain — via Wikimedia Commons.',
    ],
    related: ['kandahar-three-foundings', 'ai-khanoum', 'alexanders-bactrian-war'],
  },
  {
    slug: 'hazara-hazarajat',
    sections: [
      {
        heading: { en: 'A people and a homeland', fa: 'یک قوم و یک زادگاه', ps: 'یو قوم او یو ټاټوبی' },
        body: [
          {
            en: 'The Hazara are the people of Afghanistan’s central highlands: Persian-speaking — their own dialect is Hazaragi — predominantly Twelver Shia in a mostly Sunni country, and rooted for centuries in the mountain country they call the Hazarajat, «the land of the Hazara». The photograph on this page, taken by Benjamin Simpson in 1878–1880, is among the earliest ever made of them: a people already long at home in these valleys when the camera arrived.',
            fa: 'هزاره‌ها قوم بلندی‌های مرکزی افغانستان‌اند: فارسی‌زبان — گویش خودشان هزارگی است — بیشتر شیعهٔ دوازده‌امامی در کشوری بیشتر سنی، و سده‌ها ریشه‌دار در کشور کوهستانی که هزاره‌جات می‌خوانندش، «سرزمین هزاره». عکس این صفحه، گرفتهٔ بنجامین سیمپسون در ۱۸۷۸–۱۸۸۰، از نخستین عکس‌هایی است که هرگز از آنان گرفته شد: قومی که وقتی دوربین رسید از دیرباز در این دره‌ها خانه داشت.',
            ps: 'هزاره د افغانستان د مرکزي لوړو سیمو خلک دي: فارسي ویونکي — خپله لهجه یې هزارګي ده — ډېری دولس امامي شیعه په یوه ډېری سني هېواد کې، او پېړۍ پېړۍ په هغه غرني هېواد کې ریښې لري چې هزاره‌جات یې بولي، «د هزاره‌وو خاوره». د دې پاڼې انځور، د بنجامین سمپسون له خوا په ۱۸۷۸–۱۸۸۰ کې اخیستل شوی، د هغوی له لومړیو انځورونو څخه دی: یو قوم چې کله کمره راورسېده له پخوا په دې وادیو کې کور درلود.',
          },
          {
            en: 'Where the Hazara came from is a question scholars answer carefully. The Encyclopaedia Iranica treats their formation as a long mixing in these mountains — Mongol-era soldiers and settlers among them, layered over older local peoples — rather than a single arrival. What is not in doubt is the result: a distinct people, with their own dialect, dress, embroidery and memory, holding the high, hard centre of the country.',
            fa: 'این‌که هزاره‌ها از کجا آمدند پرسشی است که دانشمندان با احتیاط پاسخش می‌دهند. ایرانیکا شکل‌گیری‌شان را آمیزشی دراز در این کوه‌ها می‌داند — سربازان و نشیمن‌گران دورهٔ مغول از جملهٔ آنان، لایه‌شده بر اقوام محلی کهن‌تر — نه یک آمدن واحد. آنچه در تردید نیست نتیجه است: قومی متمایز، با گویش، پوشاک، گلدوزی و حافظهٔ خودش، که مرکز بلند و سخت کشور را نگه داشته است.',
            ps: 'دا چې هزاره له کومه راغلل یوه پوښتنه ده چې پوهان یې په احتیاط ځوابوي. ایرانیکا د هغوی جوړېدل په دې غرونو کې یو اوږد ګډېدل ګڼي — د مغول دورې سرتېري او مېشتېدونکي په کې، پر زړو سیمه‌ییزو قومونو طبقې شوي — نه یو واحد راتګ. هغه څه چې په شک کې نه دي پایله ده: یو بېل قوم، په خپلې لهجې، جامو، ګلدوزۍ او حافظې سره، د هېواد لوړ او سخت مرکز نیسي.',
          },
        ],
      },
      {
        heading: { en: 'The catastrophe of the 1890s', fa: 'فاجعهٔ دههٔ ۱۸۹۰', ps: 'د ۱۸۹۰ کلونو ناورین' },
        body: [
          {
            en: 'In 1891–93 the Emir Abdur Rahman, building a centralised state, made war on the Hazarajat. The campaign ended in catastrophe: Uruzgan, the last Hazara stronghold, fell in August 1892, and the conquest brought mass killing, enslavement, the seizure of Hazara lands and pastures, and flight on a great scale — to Quetta, to Mashhad, to Iraq — planting the Hazara diaspora that exists to this day. The old order of independent Hazara mirs was broken, and the Hazarajat was opened to settlement by others.',
            fa: 'در ۱۸۹۱–۹۳ امیر عبدالرحمن، در ساختن دولتی متمرکز، بر هزاره‌جات جنگ آورد. لشکرکشی به فاجعه انجامید: ارزگان، آخرین دژ هزاره‌ها، در اگست ۱۸۹۲ سقوط کرد، و فتح کشتار گسترده، برده‌گیری، گرفتن زمین‌ها و چراگاه‌های هزاره، و گریزی در مقیاسی بزرگ آورد — به کویته، به مشهد، به عراق — و پراکندگی هزاره‌ای را کاشت که تا امروز هست. نظم کهن میران مستقل هزاره شکسته شد، و هزاره‌جات بر نشیمن دیگران گشوده شد.',
            ps: 'په ۱۸۹۱–۹۳ کې امیر عبدالرحمن، د یوه مرکزي دولت په جوړولو کې، پر هزاره‌جات جګړه راوسته. لښکرکښي په ناورین پای ته ورسېده: ارزګان، د هزاره‌وو وروستی سنګر، په اګست ۱۸۹۲ کې رالوېد، او فتح پراخه وژنه، مرییتوب، د هزاره ځمکو او څړځایونو نیول، او په لویه کچه تېښته راوسته — کویټې ته، مشهد ته، عراق ته — او هغه هزاره پراکندګي یې وکره چې تر نن ورځې شته. د خپلواکو هزاره میرانو زوړ نظم مات شو، او هزاره‌جات د نورو پر مېشتېدو پرانستل شو.',
          },
          {
            en: 'How many died is a question this page answers the way the scholarship does — with the caution attached. A widely cited estimate, Mousavi’s, speaks of more than half of the Hazara population killed, enslaved or driven out. The Encyclopaedia Iranica prints that estimate and warns in the same breath that figures for the catastrophe are difficult to verify. Both halves of that sentence stand here: the scale of the disaster is not doubted; its exact arithmetic cannot honestly be given.',
            fa: 'چند تن مردند پرسشی است که این صفحه چنان پاسخش می‌دهد که دانش می‌دهد — با احتیاط پیوسته‌اش. برآوردی پر استناد، از موسوی، از بیش از نیمی از جمعیت هزاره می‌گوید که کشته، برده یا رانده شدند. ایرانیکا آن برآورد را چاپ می‌کند و در همان نفس هشدار می‌دهد که ارقام این فاجعه دشوار راست‌آزمایی می‌شوند. هر دو نیمهٔ آن جمله اینجا می‌ایستد: مقیاس فاجعه در تردید نیست؛ حساب دقیقش را نمی‌توان راستگویانه داد.',
            ps: 'څومره مړه شول یوه پوښتنه ده چې دا پاڼه یې لکه پوهه ځوابوي — په تړلي احتیاط سره. یو پراخه نقل شوی اټکل، د موسوي، د هزاره نفوس له نیمایي څخه د زیاتو وژل شویو، مرییانو شویو یا شړل شویو خبره کوي. ایرانیکا هغه اټکل چاپوي او په هماغه ساه کې خبرداری ورکوي چې د ناورین ارقام ستونزمن تاییدېږي. د هغې جملې دواړه نیمې دلته ولاړې دي: د ناورین کچه په شک کې نه ده؛ کره حساب یې په رښتینولۍ نه شي ورکول کېدلی.',
          },
        ],
      },
      {
        heading: { en: 'The homeland today', fa: 'زادگاه امروز', ps: 'ټاټوبی نن' },
        body: [
          {
            en: 'The Hazarajat today is the provinces of Bamiyan and Daikundi and Hazara districts across Uruzgan, Ghazni, Wardak and beyond — high valleys of apricot and almond, famous in recent decades for something the 1890s tried to erase: schools. Hazara families’ hunger for education, girls’ schooling above all, became the homeland’s modern signature, and its public firsts — a woman governing Bamiyan province in 2005, a woman mayoring Nili in 2008 — have their own pages in this library. The people of the split rock and the red spring, of the wooden skis and the almond blossom, are this region’s Hazara; this wave of the library is largely their country.',
            fa: 'هزاره‌جات امروز ولایت‌های بامیان و دایکندی و ولسوالی‌های هزاره در ارزگان، غزنی، وردک و فراتر است — دره‌های بلندی از زردآلو و بادام، نامدار در دهه‌های اخیر به چیزی که دههٔ ۱۸۹۰ کوشید بزدایدش: مکتب‌ها. گرسنگی خانواده‌های هزاره برای آموزش، و بیش از همه مکتب دختران، امضای نوین زادگاه شد، و نخستین‌های عمومی‌اش — زنی حاکم بر ولایت بامیان در ۲۰۰۵، زنی شاروال نیلی در ۲۰۰۸ — صفحه‌های خودشان را در این کتابخانه دارند. مردم سنگ شکافته و چشمهٔ سرخ، اسکی‌های چوبی و شکوفهٔ بادام، هزاره‌های این منطقه‌اند؛ این موج کتابخانه بیشتر کشور آنان است.',
            ps: 'هزاره‌جات نن د بامیان او دایکندي ولایتونه او په ارزګان، غزني، وردک او هاخوا کې هزاره ولسوالۍ دي — د زردالو او بادامو لوړې وادۍ، په وروستیو لسیزو کې په هغه څه مشهورې چې ۱۸۹۰ کلونو هڅه وکړه هغه له منځه یوسي: مکتبونه. د هزاره کورنیو د زده کړې تنده، تر ټولو زیات د نجونو مکتب، د ټاټوبي نوې نښه شوه، او عامه لومړیتوبونه یې — یوه ښځه په ۲۰۰۵ کې پر بامیان ولایت واکمنه، یوه ښځه په ۲۰۰۸ کې د نیلي ښارواله — په دې کتابتون کې خپلې پاڼې لري. د څیرل شوې ډبرې او سرې چینې، د لرګینو سکي‌ګانو او بادامو ګلانو خلک، د دې سیمې هزاره دي؛ د کتابتون دا څپه ډېری د هغوی هېواد دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Hazara are a Persian-speaking, predominantly Twelver Shia people whose homeland, the Hazarajat, covers the central highlands.',
          fa: 'هزاره‌ها قومی فارسی‌زبان و بیشتر شیعهٔ دوازده‌امامی‌اند که زادگاهشان، هزاره‌جات، بلندی‌های مرکزی را می‌پوشاند.',
          ps: 'هزاره یو فارسي ویونکی، ډېری دولس امامي شیعه قوم دی چې ټاټوبی یې، هزاره‌جات، مرکزي لوړې سیمې پوښي.',
        },
        source: 'Encyclopaedia Iranica — HAZĀRA',
      },
      {
        text: {
          en: 'Uruzgan, the last Hazara stronghold, fell in August 1892 during Abdur Rahman’s campaign against the Hazarajat.',
          fa: 'ارزگان، آخرین دژ هزاره‌ها، در اگست ۱۸۹۲ در لشکرکشی عبدالرحمن بر هزاره‌جات سقوط کرد.',
          ps: 'ارزګان، د هزاره‌وو وروستی سنګر، په اګست ۱۸۹۲ کې د عبدالرحمن په هزاره‌جات لښکرکښۍ کې رالوېد.',
        },
        source: 'Encyclopaedia Iranica — HAZĀRA',
      },
      {
        text: {
          en: 'Iranica prints the estimate that more than half the Hazara were killed, enslaved or displaced in the 1890s — and warns that such figures are difficult to verify.',
          fa: 'ایرانیکا این برآورد را چاپ می‌کند که بیش از نیمی از هزاره‌ها در دههٔ ۱۸۹۰ کشته، برده یا آواره شدند — و هشدار می‌دهد چنین ارقامی دشوار راست‌آزمایی می‌شوند.',
          ps: 'ایرانیکا دا اټکل چاپوي چې په ۱۸۹۰ کلونو کې د هزاره‌وو له نیمایي زیات ووژل شول، مرییان شول یا بېځایه شول — او خبرداری ورکوي چې دا ډول ارقام ستونزمن تاییدېږي.',
        },
        source: 'Encyclopaedia Iranica — HAZĀRA (citing Mousavi, with the caution)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — HAZĀRA', url: 'http://web.archive.org/web/20261101194205/https://www.iranicaonline.org/articles/hazara/' },
      { label: 'Encyclopaedia Iranica — HAZĀRAJĀT' },
    ],
    credits: [
      'Hero photograph (a group of Hazara men, 1878–1880): Benjamin Simpson — Public domain — via Wikimedia Commons.',
    ],
    related: ['habiba-sarabi', 'daikundi-province-split', 'afghan-ski-challenge'],
  },
  {
    slug: 'perahan-tunban',
    sections: [
      {
        heading: { en: 'One garment, one country', fa: 'یک پوشش، یک کشور', ps: 'یو لباس، یو هېواد' },
        body: [
          {
            en: 'Ask what an Afghan man wears and the answer is one outfit: the perahan tunban — a long tunic over loose trousers, called shalwar kameez in its Urdu name. The HERA Atlas of Afghan heritage states its reach plainly: the garment is universal, worn by men across the whole country, in cotton for the summer and in heavier cloth against the mountain winters.',
            fa: 'بپرسید مرد افغان چه می‌پوشد و پاسخ یک پوشش است: پیراهن‌تنبان — تونیک دراز بر شلوار گشاد، به نام اردویش شلوار قمیض. اطلس میراث هِرا دامنه‌اش را آشکارا می‌گوید: این پوشش همگانی است، پوشیده از سوی مردان در سراسر کشور، نخی برای تابستان و از پارچهٔ سنگین‌تر در برابر زمستان‌های کوهستان.',
            ps: 'وپوښتئ افغان سړی څه اغوندي او ځواب یو لباس دی: پېراهن تنبان — اوږد تونیک پر پراخو پتلون، په اردو نوم یې شلوار قمیض. د هېرا میراث اطلس یې پراخوالی په ښکاره وايي: دا لباس نړیوال دی، د ټول هېواد سړو اغوستی، په مالوچ کې د اوړي لپاره او په درانه ټوکې کې د غرونو ژمي پر وړاندې.',
          },
          {
            en: 'Universality is not uniformity. The tunic’s cut, cloth and embroidery shift with region and means, and over it men layer the waistcoat, the shawl, the coat — the chapan story in this library is the formal layer of this same dress. The base never changes; everything above it speaks.',
            fa: 'همگانی‌بودن یکسانی نیست. برش، پارچه و گلدوزی تونیک با منطقه و توان عوض می‌شود، و بر آن مردان واسکت، شال، پوشاک را لایه می‌گذارند — داستان چپن این کتابخانه لایهٔ رسمی همین پوشش است. پایه هرگز عوض نمی‌شود؛ هرچه بر آن است سخن می‌گوید.',
            ps: 'نړیوالتوب یو شان والي نه دی. د تونیک پرېکړه، ټوکی او ګلدوزي په سیمه او وس بدلېږي، او پر هغه سړي واسکټ، شال، کوټ طبقه کوي — د دې کتابتون چپن کیسه د همدې لباس رسمي طبقه ده. بنسټ هېڅکله نه بدلېږي؛ هر څه چې پر هغه دي خبرې کوي.',
          },
        ],
      },
      {
        heading: { en: 'The headwear map', fa: 'نقشهٔ سرپوش‌ها', ps: 'د سرپوښونو نقشه' },
        body: [
          {
            en: 'If the tunic is the country, the head is the province. The lungee — the turban — is wound differently in Kandahar than in Kabul, and a practised eye reads the winding. The pakol, the soft round cap of Nuristan and the north-east, became inseparable from one image above all: Ahmad Shah Massoud, whose portrait in this library wears it.',
            fa: 'اگر تونیک کشور است، سر ولایت است. لنگی — دستار — در قندهار دیگرگونه از کابل پیچیده می‌شود، و چشم آزموده پیچش را می‌خواند. پکول، کلاه نرم گرد نورستان و شمال‌شرق، از یک تصویر بیش از همه جدایی‌ناپذیر شد: احمد شاه مسعود، که پرتره‌اش در این کتابخانه آن را بر سر دارد.',
            ps: 'که تونیک هېواد وي، سر ولایت دی. لنګۍ — پګړۍ — په کندهار کې بل ډول له کابل تاوېږي، او روزل شوې سترګه تاوېدنه لولي. پکول، د نورستان او شمال ختیځ نرمه ګرده خولۍ، له یوه انځور تر ټولو بېل نه شوې: احمد شاه مسعود، چې په دې کتابتون کې یې انځور هغه پر سر لري.',
          },
          {
            en: 'And at the formal end of the map stands the karakul cap — the tight-curled lambskin hat of officials and authority, the same karakul whose sheep, markets and hard honesty fill the land story in this wave. Turban, pakol, karakul: three sentences of headwear, and a stranger can be placed before he speaks.',
            fa: 'و در سر رسمی نقشه کلاه قراقل می‌ایستد — کلاه پوست برهٔ فرخوردهٔ مقامات و اقتدار، همان قراقلی که گوسفند، بازارها و صداقت سختش داستان سرزمین این موج را پر می‌کند. دستار، پکول، قراقل: سه جملهٔ سرپوش، و یک بیگانه پیش از سخن گفتن جای‌شناسی می‌شود.',
            ps: 'او د نقشې په رسمي سر کې قراقل خولۍ ولاړه ده — د چارواکو او واک کلکه کونډه پسه‌پوست خولۍ، هماغه قراقل چې پسه، بازارونه او سخت رښتینوالی یې د دې څپې د خاورې کیسه ډکوي. پګړۍ، پکول، قراقل: د سرپوښ درې جملې، او یو پردی له خبرو مخکې ځای پېژندل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'The women’s mirror-work', fa: 'آینه‌کاری زنان', ps: 'د ښځو هینداره‌کاري' },
        body: [
          {
            en: 'Women’s dress carries its own geography of craft. Kuchi women’s dresses are known for mirror-work — small mirrors sewn into the cloth, flashing as the wearer moves — and the khamak embroidery of Kandahar works its fine patterns into dresses and veils alike; this library tells khamak’s own story in the hands door.',
            fa: 'پوشاک زنان جغرافیای هنر خودش را می‌برد. پیراهن‌های زنان کوچی برای آینه‌کاری شناخته‌اند — آینه‌های کوچک دوخته در پارچه، درخشان با حرکت پوشنده — و گلدوزی خامک قندهار نقش‌های ظریفش را در پیراهن‌ها و چادرها یکسان می‌دوزد؛ این کتابخانه داستان خود خامک را در دروازهٔ دست‌ها می‌گوید.',
            ps: 'د ښځو لباس د هنر خپله جغرافیه وړي. د کوچي ښځو جامې په هینداره‌کاري پېژندل شوې — کوچنۍ هیندارې په ټوکې کې ګنډل شوې، د اغوستونکې په خوځښت ځلېږي — او د کندهار خامک ګلدوزي خپلې نرۍ نقشې په جامو او پوړنو کې یو شان ګنډي؛ دا کتابتون د خامک خپله کیسه د لاسونو په دروازه کې وايي.',
          },
          {
            en: 'So the everyday dress is a readable surface end to end: the universal tunic below, the regional head above, the mirror-work and embroidery carrying the maker’s valley with her. Clothing in Afghanistan is not decoration on identity. It is identity, worn.',
            fa: 'پس پوشاک هر روزه از سر تا پا سطحی خواناست: تونیک همگانی در زیر، سر منطقه‌ای در بالا، آینه‌کاری و گلدوزی برندهٔ درهٔ سازنده با او. پوشاک در افغانستان آرایه بر هویت نیست. خود هویت است، پوشیده.',
            ps: 'نو ورځنی لباس له سره تر پښو لوستونکی مخ دی: نړیوال تونیک لاندې، سیمه‌ییز سر پورته، هینداره‌کاري او ګلدوزي د جوړوونکې وادي له هغې سره وړي. په افغانستان کې لباس پر هویت سینګار نه دی. پخپله هویت دی، اغوستل شوی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The perahan tunban is universal — worn by men across Afghanistan, in cotton for summer and heavier cloth for mountain winters.',
          fa: 'پیراهن‌تنبان همگانی است — پوشیده از سوی مردان در سراسر افغانستان، نخی برای تابستان و از پارچهٔ سنگین‌تر برای زمستان‌های کوهستان.',
          ps: 'پېراهن تنبان نړیوال دی — د ټول افغانستان سړو اغوستی، په مالوچ کې د اوړي لپاره او په درانه ټوکې کې د غرونو ژمي لپاره.',
        },
        source: 'HERA Atlas — Afghanistan: National Dress',
      },
      {
        text: {
          en: 'The lungee (turban) is wound differently in Kandahar than in Kabul; the pakol comes from Nuristan and the north-east.',
          fa: 'لنگی (دستار) در قندهار دیگرگونه از کابل پیچیده می‌شود؛ پکول از نورستان و شمال‌شرق می‌آید.',
          ps: 'لنګۍ (پګړۍ) په کندهار کې بل ډول له کابل تاوېږي؛ پکول له نورستان او شمال ختیځ راځي.',
        },
        source: 'HERA Atlas — Afghanistan: National Dress; Afghan clothing — Wikipedia',
      },
      {
        text: {
          en: 'Kuchi women’s dresses carry mirror-work; Kandahar’s khamak embroidery works dresses and veils.',
          fa: 'پیراهن‌های زنان کوچی آینه‌کاری دارند؛ گلدوزی خامک قندهار پیراهن‌ها و چادرها را می‌دوزد.',
          ps: 'د کوچي ښځو جامې هینداره‌کاري لري؛ د کندهار خامک ګلدوزي جامې او پوړنې ګنډي.',
        },
        source: 'Afghan clothing — Wikipedia',
      },
    ],
    sources: [
      { label: 'HERA Atlas — Afghanistan: National Dress', url: 'https://hera.masegoinc.com/dashboard/country/AFG/atlas' },
      { label: 'Afghan clothing — Wikipedia', url: 'https://en.wikipedia.org/wiki/Afghan_clothing' },
    ],
    credits: [
      'Hero photograph (a young man in perahan, pakol and a camel-wool shawl): Mostafameraji — CC0 — via Wikimedia Commons.',
    ],
    related: ['the-chapan', 'karakul', 'khamak-embroidery'],
  },  // ---- Wave 11: Culture II — Codes, Faith & Scripts ----
  {
    slug: 'jirga-loya-jirga',
    sections: [
      {
        heading: { en: 'An assembly, not a court', fa: 'مجلس‌ای، نه محکمه‌ای', ps: 'یوه غونډه، نه محکمه' },
        body: [
          {
            en: 'A jirga is an assembly of leaders that makes decisions by consensus, according to Pashtunwali, the Pashtun social code. It settles disputes among Pashtuns — and it is also used by other ethnic groups who have come under the code’s influence. There is no judge in the circle, and no verdict: the circle talks until it agrees.',
            fa: 'جرگه مجلسی از رهبران است که با اتفاق آرا تصمیم می‌گیرد، بر بنیاد پشتونوالی، آیین اجتماعی پشتون‌ها. منازعات میان پشتون‌ها را حل می‌کند — و همچنان گروه‌های قومی دیگر که زیر تأثیر آن آیین آمده‌اند به کارش می‌برند. در حلقه هیچ قاضی‌ای نیست، و هیچ حکمی: حلقه گفت‌وگو می‌کند تا به توافق رسد.',
            ps: 'جرګه د مشرانو یوه غونډه ده چې په ګډه پرېکړې کوي، د پښتونولي، د پښتنو ټولنیز قانون، له مخې. د پښتنو ترمنځ شخړې حل کوي — او نور قومونه هم چې د دې قانون تر اغېز لاندې راغلي کار ترې اخلي. په کړۍ کې هېڅ قاضي نشته، او هېڅ حکم نشته: کړۍ خبرې کوي تر څو موافقې ته ورسېږي.',
          },
          {
            en: 'Britannica’s account gives the jirga’s daily work: tribal councils settle disputes over property and injuries, to prevent blood feuds between families and clans. Who may sit is not open to all comers — kinship and genealogy determine participation, as they determine inheritance rights and land use.',
            fa: 'شرح بریتانیکا کار روزانهٔ جرگه را می‌دهد: شوراهای قبیله‌ای منازعات بر سر ملک و آسیب‌ها را حل می‌کنند، تا از دشمنی‌های خونی میان خانواده‌ها و قبیله‌ها جلوگیری شود. نشستن برای هر تازه‌واردی باز نیست — خویشاوندی و نسب‌نامه شرکت را تعیین می‌کند، چنان‌که حقوق میراث و کاربرد زمین را تعیین می‌کند.',
            ps: 'د بریتانیکا شرح د جرګې ورځنی کار ورکوي: قبایلي شوراګانې د ملکیت او ټپونو شخړې حل کوي، ترڅو د کورنیو او قبیلو ترمنځ د وینې دښمنۍ مخه ونیسي. ناسته هر نوي راتلونکي ته خلاصه نه ده — خپلوي او نسب‌نامه ګډون ټاکي، لکه څنګه چې د میراث حقونه او د ځمکې کارول ټاکي.',
          },
        ],
      },
      {
        heading: { en: 'The code around it', fa: 'آیین پیرامونش', ps: 'شاوخوا یې قانون' },
        body: [
          {
            en: 'Pashtunwali’s named duties stand around the circle: melmastia, hospitality to the guest; nanawatai, sanctuary for the one who asks it; and badal — reciprocity, which in its hard form means revenge. The jirga is the institution that keeps those duties from becoming endless feud.',
            fa: 'تکالیف نام‌دار پشتونوالی پیرامون حلقه ایستاده‌اند: ملمستیا، مهمان‌نوازی از مهمان؛ ننواتی، پناه برای آن‌که آن را می‌خواهد؛ و بدل — مقابله‌به‌مثل، که در شکل سختش یعنی انتقام. جرگه نهادی است که آن تکالیف را از دشمنی بی‌پایان شدن نگه می‌دارد.',
            ps: 'د پښتونولي نومول شوي دندې د کړۍ شاوخوا ولاړې دي: مېلمستیا، مېلمه ته مېلمه‌پالنه؛ ننواتی، هغه چا ته پناه چې غواړي یې؛ او بدل — متقابله، چې په خپل سخت ډول کې غچ اخیستل دي. جرګه هغه بنسټ دی چې دا دندې له بې‌پایه دښمنۍ کېدو ساتي.',
          },
          {
            en: 'This page does not romanticise the code. The same code that protects a guest also obliges revenge, and the jirga exists in part to stop that cycle — to convert badal owed into settlement accepted. Honour and harm are written in the same short list of duties, and the circle’s work is to keep the second from following the first.',
            fa: 'این صفحه آیین را رمانتیک نمی‌کند. همان آیینی که از مهمانی پاسداری می‌کند انتقام را نیز واجب می‌کند، و جرگه تا اندازه‌ای هست تا آن چرخه را بایستاند — تا بدلِ بدهکار را به سازشِ پذیرفته بدل کند. عزت و آسیب در یک فهرست کوتاه از تکالیف نوشته شده‌اند، و کار حلقه این است که دومی را از پی اولی آمدن بازدارد.',
            ps: 'دا پاڼه قانون رومانتيک نه کوي. هماغه قانون چې له مېلمه ساتنه کوي غچ هم واجبوي، او جرګه تر یوه حده شته چې دا څرخ ودروي — چې پور بدل په منل شوي جوړجاړي واړوي. عزت او زیان په یوه لنډ دندو لړ کې لیکل شوي، او د کړۍ کار دا دی چې دویم له لومړي پسې له راتلو منع کړي.',
          },
        ],
      },
      {
        heading: { en: 'From tribe to nation', fa: 'از قبیله تا ملت', ps: 'له قبیلې تر ملته' },
        body: [
          {
            en: 'A loya jirga — “great council” — is the circle widened to the nation: a grand assembly convened to elect a new head of state, approve a constitution or resolve critical national issues. Britannica describes it as a specially convened national assembly with power to amend and interpret the constitution, declare war and decide the most critical national issues.',
            fa: 'لویه‌جرگه — «شورای بزرگ» — حلقه‌ای است گشوده تا ملت: مجلسی بزرگ گردآمده تا رییس دولت تازه‌ای برگزیند، قانون اساسی‌ای تصویب کند یا مسائل حیاتی ملی را حل کند. بریتانیکا آن را مجلسی ملی با گردهمایی ویژه وصف می‌کند با قدرت اصلاح و تفسیر قانون اساسی، اعلام جنگ و تصمیم بر حیاتی‌ترین مسائل ملی.',
            ps: 'لویه جرګه — «لویه شورا» — هغه کړۍ ده چې تر ملته پراخه شوې: یوه لویه غونډه رابلل شوې چې نوی دولت مشر وټاکي، اساسي قانون تصویب کړي یا حیاتي ملي مسئلې حل کړي. بریتانیکا یې یوه ځانګړې رابلل شوې ملي غونډه بولي چې د اساسي قانون د اصلاح او تفسیر، د جګړې د اعلان او د تر ټولو حیاتي ملي مسئلو د پرېکړې واک لري.',
          },
          {
            en: 'In July 1747, Pashtun chiefs assembled in Kandahar to elect a new king, and chose the 25-year-old Ahmad Shah Durrani — the founding act, by this institution, of the modern Afghan state. King Amanullah Khan later institutionalised the jirga; from his reign through those of Zahir Shah and Daoud Khan it was recognised as a common meeting of regional leaders, and loya jirgas have reportedly been organised since the rise of the Hotak dynasty in the early 18th century.',
            fa: 'در جولای ۱۷۴۷، سران پشتون در قندهار گرد آمدند تا پادشاه تازه‌ای برگزینند، و احمد شاه درانی ۲۵ساله را برگزیدند — کنش بنیادگذار، به دست این نهاد، دولت مدرن افغان. شاه امان‌الله خان بعدها جرگه را نهادینه کرد؛ از سلطنت او تا سلطنت‌های ظاهر شاه و داوود خان آن چون نشست مشترک رهبران منطقه‌ای شناخته می‌شد، و گفته می‌شود لویه‌جرگه‌ها از خیزش دودمان هوتک در اوایل سدهٔ هجدهم برگزار شده‌اند.',
            ps: 'په ۱۷۴۷ جولای کې، پښتنو مشرانو په کندهار کې راټول شول چې نوی پاچا وټاکي، او ۲۵ کلن احمد شاه دراني یې وټاکه — د دې بنسټ په لاس د مدرن افغان دولت بنسټیز کار. پاچا امان‌الله خان وروسته جرګه بنسټیزه کړه؛ د هغه له واکمنۍ د ظاهر شاه او داوود خان تر واکمنیو دا د سیمه‌ییزو مشرانو ګډه غونډه پېژندل کېده، او ویل کېږي لویې جرګې د اتلسمې پېړۍ په پیل کې د هوتک کورنۍ له راپورته کېدو راهیسې جوړې شوې دي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'A jirga is an assembly of leaders that decides by consensus under Pashtunwali; tribal jirgas settle disputes over property and injuries to prevent blood feuds.',
          fa: 'جرگه مجلسی از رهبران است که با اتفاق آرا بر بنیاد پشتونوالی تصمیم می‌گیرد؛ جرگه‌های قبیله‌ای منازعات بر سر ملک و آسیب‌ها را حل می‌کنند تا از دشمنی‌های خونی جلوگیری شود.',
          ps: 'جرګه د مشرانو غونډه ده چې د پښتونولي له مخې په ګډه پرېکړه کوي؛ قبایلي جرګې د ملکیت او ټپونو شخړې حل کوي ترڅو د وینې دښمنۍ مخه ونیسي.',
        },
        source: 'Encyclopaedia Britannica — Pashtun people FAQ',
      },
      {
        text: {
          en: 'The Loya Jirga is a specially convened national assembly with power to amend and interpret the constitution, declare war and decide the most critical national issues.',
          fa: 'لویه‌جرگه مجلسی ملی با گردهمایی ویژه است با قدرت اصلاح و تفسیر قانون اساسی، اعلام جنگ و تصمیم بر حیاتی‌ترین مسائل ملی.',
          ps: 'لویه جرګه یوه ځانګړې رابلل شوې ملي غونډه ده چې د اساسي قانون د اصلاح او تفسیر، د جګړې د اعلان او د تر ټولو حیاتي ملي مسئلو د پرېکړې واک لري.',
        },
        source: 'Encyclopaedia Britannica — Pashtun people FAQ',
      },
      {
        text: {
          en: 'In July 1747 a jirga of Pashtun chiefs at Kandahar elected the 25-year-old Ahmad Shah Durrani king.',
          fa: 'در جولای ۱۷۴۷ جرگه‌ای از سران پشتون در قندهار احمد شاه درانی ۲۵ساله را پادشاه برگزید.',
          ps: 'په ۱۷۴۷ جولای کې په کندهار کې د پښتنو مشرانو جرګې ۲۵ کلن احمد شاه دراني پاچا وټاکه.',
        },
        source: 'Jirga — reference article, read in full',
      },
    ],
    sources: [
      { label: 'Jirga — Wikipedia, read in full', url: 'https://en.wikipedia.org/wiki/jerga' },
      { label: 'Encyclopaedia Britannica — Pashto language (Pashtun FAQ)', url: 'http://www.britannica.com/topic/Pashto-language' },
      { label: 'HERA Atlas — Afghanistan', url: 'https://hera.masegoinc.com/dashboard/country/AFG/atlas' },
    ],
    credits: [
      'Hero photograph (delegates at the 2002 Emergency Loya Jirga, Kabul): Unknown author — Public domain — via Wikimedia Commons.',
    ],
    related: ['ahmad-shah-baba', 'amanullah', 'pashto-the-language'],
  },

  {
    slug: 'pashto-the-language',
    sections: [
      {
        heading: { en: 'An Iranian language at a crossroads', fa: 'زبانی ایرانی بر چهارراهی', ps: 'یوه ایراني ژبه پر څلورلارې' },
        body: [
          {
            en: 'Pashto belongs to the Iranian division of the Indo-Iranian language family — but its home sat in a contested part of the ancient world, and the language carries the marks of everyone who passed through it. Britannica’s account lists its early borrowings: from Greek, from Saka, from Parthian, and from Persian.',
            fa: 'پشتو از شاخهٔ ایرانی خانوادهٔ زبان‌های هندوایرانی است — اما خانه‌اش در بخشی منازعه‌خیز از جهان باستان نشسته بود، و زبان نشان‌های هر که را از آن گذشت با خود دارد. شرح بریتانیکا وام‌گیری‌های نخستینش را برمی‌شمرد: از یونانی، از سکایی، از پارتی، و از فارسی.',
            ps: 'پښتو د هندو-ایراني ژبو کورنۍ له ایراني څانګې ده — خو کور یې د لرغوني نړۍ په یوه شخړه‌ییزه برخه کې و، او ژبه د هر هغه چا نښې له ځان سره لري چې ترې تېر شوی. د بریتانیکا شرح یې لومړني پورونه شمېري: له یوناني، له سکایي، له پارتې، او له فارسې.',
          },
          {
            en: 'From the northwestern Indian languages — the Prakrits, Balochi, Sindhi — Pashto acquired its retroflex sounds, made with the tongue curled against the roof of the mouth, and approximately 5,550 loanwords, by Britannica’s count. The figure is printed here as Britannica gives it: a count with a name on it, not a round claim.',
            fa: 'از زبان‌های شمال‌باختری هند — پراکریت‌ها، بلوچی، سندی — پشتو آواهای پس‌کامی‌اش را گرفت، ساخته با زبان خمیده بر سقف دهان، و تقریباً ۵٬۵۵۰ واژهٔ وام‌گرفته، به شمار بریتانیکا. این عدد این‌جا چنان چاپ می‌شود که بریتانیکا می‌دهد: شماری با نامی بر آن، نه ادعایی گِرد.',
            ps: 'د هند له شمال‌لوېدیځو ژبو — پراکریتونو، بلوچي، سندي — پښتو خپل شاته‌تاوېدونکي غږونه واخیستل، په خوله کې په تاو شوې ژبه جوړېږي، او شاوخوا ۵٬۵۵۰ پور ټکي، د بریتانیکا په شمېر. دا شمېر دلته هغسې چاپېږي لکه بریتانیکا چې ورکوي: یو شمېر چې نوم پرې دی، نه یوه ګرده ادعا.',
          },
        ],
      },
      {
        heading: { en: 'Two voices, one script', fa: 'دو آوا، یک خط', ps: 'دوه غږونه، یوه کرښه' },
        body: [
          {
            en: 'Its dialects fall into two main divisions. The southern preserves the ancient /sh/ and /zh/ sounds; the northern uses /kh/ and /gh/ in their place — which is why the language’s own name is heard in the country as both “Pashto” and “Pukhto,” each speaker naming it in their own voice.',
            fa: 'گویش‌هایش در دو بخش بنیادین می‌افتند. جنوبی آواهای کهن /ش/ و /ژ/ را نگه می‌دارد؛ شمالی به جایشان /خ/ و /غ/ به کار می‌برد — و از این روست که نام خود زبان در کشور هم «پشتو» شنیده می‌شود و هم «پختو»، هر گوینده آن را با آوای خود نام می‌برد.',
            ps: 'ژبې یې په دوو بنسټیزو برخو وېشل کېږي. سویلي لرغوني /ش/ او /ژ/ غږونه ساتي؛ شمالي یې پر ځای /خ/ او /غ/ کاروي — او له همدې امله د ژبې خپل نوم په هېواد کې هم «پښتو» اورېدل کېږي هم «پختو»، هر ویونکی یې په خپل غږ نوموي.',
          },
          {
            en: 'Pashto is written with a modified Arabic alphabet, extended for sounds Arabic does not have. Its earliest literary form is poetry, and its national poet is Khushhal Khan Khatak (1613–94), considered the father of Pashto poetry — a warrior who wrote, as this library’s own story of him tells.',
            fa: 'پشتو با خطی عربی و دگرگون‌شده نوشته می‌شود، گسترش‌یافته برای آواهایی که عربی ندارد. نخستین شکل ادبی‌اش شعر است، و شاعر ملی‌اش خوشحال خان ختک (۱۶۱۳–۹۴) است، پدر شعر پشتو دانسته‌شده — جنگجویی که می‌نوشت، چنان‌که داستان خود این کتابخانه از او می‌گوید.',
            ps: 'پښتو په یوه بدل شوي عربي الفبا لیکل کېږي، د هغو غږونو لپاره پراخه شوې چې عربي یې نه لري. لومړنۍ ادبي بڼه یې شعر دی، او ملي شاعر یې خوشحال خان خټک (۱۶۱۳–۹۴) دی، د پښتو شعر پلار ګڼل شوی — یو جنګیالی چې لیکل یې کول، لکه د دې کتابتون خپله کیسه چې ترې وايي.',
          },
        ],
      },
      {
        heading: { en: '1936 — a language made national', fa: '۱۹۳۶ — زبانی ملی‌شده', ps: '۱۹۳۶ — یوه ژبه ملي شوه' },
        body: [
          {
            en: 'One book needs careful handling. Britannica describes Mohammad Hotak’s Pata Khazana (1728–29, “The Hidden Treasure”) as a collection of Pashto poetry from the 8th century onward. This page prints that as Britannica’s description of the book — the anthology’s earliest attributions are contested in scholarship, and no 8th-century poem is printed here as settled fact.',
            fa: 'یک کتاب به دقت نیاز دارد. بریتانیکا پته خزانهٔ محمد هوتک (۱۷۲۸–۲۹، «گنج پنهان») را مجموعه‌ای از شعر پشتو از سدهٔ هشتم به بعد وصف می‌کند. این صفحه آن را چون وصف بریتانیکا از کتاب چاپ می‌کند — نسبت‌های نخستین این جنگ در پژوهش محل منازعه است، و هیچ شعر سدهٔ هشتمی این‌جا چون واقعیت مسلم چاپ نمی‌شود.',
            ps: 'یو کتاب احتیاط غواړي. بریتانیکا د محمد هوتک پټه خزانه (۱۷۲۸–۲۹، «پټه خزانه») د اتمې پېړۍ راهیسې د پښتو شعر ټولګه بولي. دا پاڼه هغه د کتاب په اړه د بریتانیکا شرح چاپوي — د دې ټولګې لومړني نسبتونه په څېړنه کې شخړه‌ییز دي، او هېڅ اتمې پېړۍ شعر دلته د ثابت حقیقت په توګه نه چاپېږي.',
          },
          {
            en: 'In 1936, Pashto became the national language of Afghanistan by royal decree. The promotion had machinery: a Pashto Society, the Pashto Anjuman, founded in 1931, and the Pashto Academy, the Pashto Tolana, formed in 1937; in 1964 the constitutional assembly reaffirmed Pashto’s official status alongside Dari. Today the language has more than 35 million speakers, most in Afghanistan and Pakistan, and stands as one of Afghanistan’s two official languages.',
            fa: 'در ۱۹۳۶، پشتو با فرمانی شاهانه زبان ملی افغانستان شد. این ترفیع دستگاه داشت: انجمن پشتو، پشتو انجمن، بنیادشده در ۱۹۳۱، و اکادمی پشتو، پشتو ټولنه، ساخته‌شده در ۱۹۳۷؛ در ۱۹۶۴ مجلس مؤسسان جایگاه رسمی پشتو را در کنار دری دوباره تأیید کرد. امروز این زبان بیش از ۳۵ میلیون گوینده دارد، بیشتر در افغانستان و پاکستان، و یکی از دو زبان رسمی افغانستان است.',
            ps: 'په ۱۹۳۶ کې، پښتو په یوه شاهي فرمان د افغانستان ملي ژبه شوه. دې ترفیع دستګاه لرله: د پښتو انجمن، په ۱۹۳۱ کې جوړ شوی، او د پښتو اکاډمۍ، پښتو ټولنه، په ۱۹۳۷ کې جوړه شوې؛ په ۱۹۶۴ کې مؤسسانې جرګې د پښتو رسمي دریځ له دري سره بیا تایید کړ. نن دا ژبه له ۳۵ میلیونو ډېر ویونکي لري، ډېری په افغانستان او پاکستان کې، او د افغانستان له دوو رسمي ژبو یوه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'By Britannica’s count, Pashto acquired approximately 5,550 loanwords from the northwestern Indian languages, along with its retroflex sounds.',
          fa: 'به شمار بریتانیکا، پشتو تقریباً ۵٬۵۵۰ واژهٔ وام‌گرفته از زبان‌های شمال‌باختری هند گرفت، همراه با آواهای پس‌کامی‌اش.',
          ps: 'د بریتانیکا په شمېر، پښتو شاوخوا ۵٬۵۵۰ پور ټکي د هند له شمال‌لوېدیځو ژبو واخیستل، له خپلو شاته‌تاوېدونکو غږونو سره.',
        },
        source: 'Encyclopaedia Britannica — Pashto language',
      },
      {
        text: {
          en: 'Pashto became the national language of Afghanistan in 1936 by royal decree; its official status was reaffirmed in 1964 alongside Dari.',
          fa: 'پشتو در ۱۹۳۶ با فرمانی شاهانه زبان ملی افغانستان شد؛ جایگاه رسمی‌اش در ۱۹۶۴ در کنار دری دوباره تأیید شد.',
          ps: 'پښتو په ۱۹۳۶ کې په شاهي فرمان د افغانستان ملي ژبه شوه؛ رسمي دریځ یې په ۱۹۶۴ کې له دري سره بیا تایید شو.',
        },
        source: 'Encyclopaedia Britannica — Pashto language',
      },
      {
        text: {
          en: 'Pashto has more than 35 million speakers, most in Afghanistan and Pakistan, and is one of Afghanistan’s two official languages, with Dari.',
          fa: 'پشتو بیش از ۳۵ میلیون گوینده دارد، بیشتر در افغانستان و پاکستان، و یکی از دو زبان رسمی افغانستان است، با دری.',
          ps: 'پښتو له ۳۵ میلیونو ډېر ویونکي لري، ډېری په افغانستان او پاکستان کې، او د افغانستان له دوو رسمي ژبو یوه ده، له دري سره.',
        },
        source: 'Encyclopaedia Britannica — Pashto language',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Pashto language', url: 'http://www.britannica.com/topic/Pashto-language' },
      { label: 'Pashto — Wikipedia, read in extract', url: 'https://en.wikipedia.org/wiki/Pashto' },
    ],
    credits: [
      'Hero photograph (folios of a Pata Khazana manuscript copy, Quetta, 1886): scribed by Muhammad Abbas Kasi — Public domain — via Wikimedia Commons.',
    ],
    related: ['khushal-khan', 'rahman-baba', 'nuristani-languages'],
  },

  // ── Wave 14 — Economy & Craft (bank 32 §6) ────────────────────────────────
  {
    slug: 'the-carpet-trade',
    sections: [
      {
        heading: { en: 'The looms cross the border', fa: 'دارها از مرز می‌گذرند', ps: 'اوبدونکي له پولې اوړي' },
        body: [
          {
            en: 'After 1979 the Afghan carpet trade picked up its looms and walked. Weavers and carpet businessmen set up across the border in Peshawar and Lahore, and the knot-counting continued in exile: when UNHCR registered refugees in 2006–07, it estimated some 20,000 Afghan carpet weavers working in Pakistan — a whole industry counted by its hands.',
            fa: 'پس از ۱۹۷۹ تجارت قالین افغان دارهایش را برداشت و راه افتاد. بافندگان و تاجران قالین آن سوی مرز در پیشاور و لاهور جا گرفتند، و گره‌شماری در تبعید ادامه یافت: وقتی UNHCR در ۲۰۰۶–۰۷ پناهندگان را ثبت کرد، حدود ۲۰٬۰۰۰ بافندهٔ قالین افغان را در پاکستان برآورد کرد — صنعتی کامل، شمرده‌شده با دست‌هایش.',
            ps: 'له ۱۹۷۹ وروسته د افغان غالیو سوداګرۍ خپل اوبدځایونه پورته کړل او لاړه. اوبدونکي او غالۍ سوداګر له پولې پورې په پېښور او لاهور کې مېشت شول، او غوټه شمېرنه په جلاوطنۍ کې روانه وه: کله چې UNHCR په ۲۰۰۶–۰۷ کې کډوال ثبت کړل، په پاکستان کې یې شاوخوا ۲۰٬۰۰۰ افغان غالۍ اوبدونکي اټکل کړل — یو بشپړ صنعت، په خپلو لاسونو شمېرل شوی.',
          },
          {
            en: 'The carpets kept their knots, their wool and their designs; what changed was the label. Woven by Afghans, finished and shipped from Pakistan, they entered the world’s shops as products of the country that hosted the loom, not the country that taught the hands.',
            fa: 'قالین‌ها گره، پشم و نقششان را نگه داشتند؛ آنچه عوض شد برچسب بود. بافته‌شده به دست افغان‌ها، تمام و فرستاده‌شده از پاکستان، به دکان‌های جهان چون محصول کشوری درآمدند که دار را میزبانی می‌کرد، نه کشوری که دست‌ها را آموخته بود.',
            ps: 'غالیو خپلې غوټې، وړۍ او نقشې وساتلې؛ هغه چې بدل شو ټاپه وه. د افغانانو په لاس اوبدل شوې، په پاکستان کې بشپړې او لېږل شوې، د نړۍ دوکانونو ته د هغه هېواد د محصول په توګه ننوتې چې اوبدځای یې کوربه و، نه هغه هېواد چې لاسونه یې روزلي وو.',
          },
        ],
      },
      {
        heading: { en: 'Haji Nasim’s ten thousand', fa: 'ده هزار حاجی نسیم', ps: 'د حاجي نسیم لس زره' },
        body: [
          {
            en: 'UNHCR’s profile of the trade is a biography. Haji Nasim, an ethnic Uzbek from Faryab, opened a Lahore showroom in the mid-1980s, began manufacturing in 1996 and registered his company in 2000; at its peak his business employed over 10,000 people, exporting some US$3 million of carpets a year, around 90% of them to the United States — every one labelled Made in Pakistan.',
            fa: 'پروندهٔ UNHCR از این تجارت یک زندگی‌نامه است. حاجی نسیم، ازبک‌تبار از فاریاب، در میانهٔ دههٔ ۱۹۸۰ نمایشگاهی در لاهور گشود، در ۱۹۹۶ تولید را آغاز کرد و در ۲۰۰۰ شرکتش را ثبت نمود؛ کسبش در اوج بیش از ۱۰٬۰۰۰ نفر را به کار گرفته بود و سالانه حدود ۳ میلیون دالر قالین صادر می‌کرد، نزدیک ۹۰٪ آن به ایالات متحده — همه با برچسب ساختهٔ پاکستان.',
            ps: 'د دې سوداګرۍ په اړه د UNHCR پرونده یو ژوندلیک دی. حاجي نسیم، له فاریابه اوزبک، د ۱۹۸۰ لسیزې په منځ کې په لاهور کې نندارتون پرانیست، په ۱۹۹۶ کې یې تولید پیل کړ او په ۲۰۰۰ کې یې خپل شرکت ثبت کړ؛ کاروبار یې په اوج کې تر ۱۰٬۰۰۰ زیات کسان ګومارلي وو او په کال کې یې شاوخوا ۳ میلیونه ډالره غالۍ صادرولې، شاوخوا ۹۰٪ یې متحده ایالاتو ته — ټولې د پاکستان جوړ ټاپې سره.',
          },
          {
            en: 'Behind every such showroom stands the arithmetic of the loom: a carpet of 3 by 4 metres, UNHCR notes, can take five people two months to make. Multiply by twenty thousand weavers and the exile industry stops being a footnote to the refugee story — it is one of its biggest employers.',
            fa: 'پشت هر نمایشگاه چون آن، حساب دار ایستاده: قالینی ۳ در ۴ متر، چنان‌که UNHCR یاد می‌کند، می‌تواند پنج نفر را دو ماه بگیرد. آن را در بیست هزار بافنده ضرب کن و صنعت تبعید از حاشیهٔ داستان پناهندگی بیرون می‌آید — یکی از بزرگ‌ترین کارفرمایانش است.',
            ps: 'د هر داسې نندارتون شاته د اوبدځای حساب ولاړ دی: یوه ۳ په ۴ متره غالۍ، لکه چې UNHCR یادوي، پنځه کسان دوه میاشتې نیولی شي. هغه په شل زره اوبدونکو کې ضرب کړه او د جلاوطنۍ صنعت د کډوالۍ کیسې له څنډې راوځي — د هغې له لویو ګومارونکو څخه دی.',
          },
        ],
        image: {
          src: worldMedia('the-carpet-trade/s1.webp'),
          credit: P('Carl Montgomery', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Kabul_carpet_seller_2.jpg'),
          caption: {
            en: 'Carpets stacked for sale in Kabul — the trade’s home showroom, photographed in 2008.',
            fa: 'قالین‌های انباشته برای فروش در کابل — نمایشگاه خانگی تجارت، عکس‌گرفته در ۲۰۰۸.',
            ps: 'په کابل کې د پلور لپاره انبار شوې غالۍ — د سوداګرۍ کورنی نندارتون، په ۲۰۰۸ کې انځور شوی.',
          },
        },
      },
      {
        heading: { en: 'The walk home', fa: 'بازگشت پیاده', ps: 'کور ته پلي تګ' },
        body: [
          {
            en: 'In 2002 the looms began the return journey. Among the more than 1.5 million Afghans repatriated that year were, in UNHCR’s account, a substantial portion of the carpet weavers — and as the hands went home, carpet output in Peshawar plummeted.',
            fa: 'در ۲۰۰۲ دارها سفر بازگشت را آغاز کردند. میان بیش از ۱٫۵ میلیون افغان که آن سال بازگردانده شدند، به روایت UNHCR، بخش چشمگیری از بافندگان قالین بودند — و چون دست‌ها به خانه رفتند، تولید قالین در پیشاور سخت فروافتاد.',
            ps: 'په ۲۰۰۲ کې اوبدځایونو د راستنېدو سفر پیل کړ. د هغو تر ۱٫۵ میلیونو زیاتو افغانانو په منځ کې چې هغه کال راستانه شول، د UNHCR په روایت، د غالیو اوبدونکو د پام وړ برخه وه — او کله چې لاسونه کور ته لاړل، په پېښور کې د غالیو تولید سخت ولوېد.',
          },
          {
            en: 'The trade that came home was a split one. Weaving settled back into Afghan homes, while the washing and pile-trimming that give a carpet its finish stayed for years in Peshawar — and prices on both sides of the border were still struck in Pakistani rupees, as UNHCR recorded in 2004. The carpet crossed the border twice more after its weavers did.',
            fa: 'تجارتی که به خانه آمد دوپاره بود. بافندگی به خانه‌های افغان بازگشت، در حالی که شست‌وشو و پرداخت پرز که قالین را تمام می‌کند سال‌ها در پیشاور ماند — و نرخ‌ها در دو سوی مرز هنوز به روپیهٔ پاکستانی بسته می‌شد، چنان‌که UNHCR در ۲۰۰۴ ثبت کرد. قالین دو بار دیگر پس از بافندگانش از مرز گذشت.',
            ps: 'هغه سوداګري چې کور ته راغله دوه ټوټې وه. اوبدل بېرته افغان کورونو ته مېشت شو، په داسې حال کې چې وینځل او وړۍ پرې کول چې غالۍ بشپړوي کلونه په پېښور کې پاتې شول — او د پولې په دواړو خواوو کې نرخونه لا په پاکستاني روپیو ټاکل کېدل، لکه چې UNHCR په ۲۰۰۴ کې ثبت کړل. غالۍ له خپلو اوبدونکو وروسته دوه ځله نور له پولې واوښته.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'UNHCR estimated some 20,000 Afghan carpet weavers working in Pakistan, from its 2006–07 refugee registration.',
          fa: 'UNHCR حدود ۲۰٬۰۰۰ بافندهٔ قالین افغان شاغل در پاکستان را، از ثبت پناهندگان ۲۰۰۶–۰۷ خود، برآورد کرد.',
          ps: 'UNHCR شاوخوا ۲۰٬۰۰۰ افغان غالۍ اوبدونکي په پاکستان کې کار کوونکي اټکل کړل، د خپل ۲۰۰۶–۰۷ کډوالو ثبت څخه.',
        },
        source: 'UNHCR — profile of Haji Nasim, Afghan carpet exporter',
      },
      {
        text: {
          en: 'Haji Nasim’s Lahore-based business employed over 10,000 people at its peak and exported about US$3 million of carpets a year, some 90% to the United States (UNHCR).',
          fa: 'کسب حاجی نسیم در لاهور در اوج بیش از ۱۰٬۰۰۰ نفر را به کار گرفت و سالانه حدود ۳ میلیون دالر قالین صادر کرد، نزدیک ۹۰٪ آن به ایالات متحده (UNHCR).',
          ps: 'د حاجي نسیم لاهور مېشت کاروبار په اوج کې تر ۱۰٬۰۰۰ زیات کسان وګومارل او په کال کې یې شاوخوا ۳ میلیونه ډالره غالۍ صادر کړې، شاوخوا ۹۰٪ یې متحده ایالاتو ته (UNHCR).',
        },
        source: 'UNHCR — profile of Haji Nasim, Afghan carpet exporter',
      },
      {
        text: {
          en: 'A carpet of 3 by 4 metres can take five people two months to make (UNHCR).',
          fa: 'قالینی ۳ در ۴ متر می‌تواند پنج نفر را دو ماه بگیرد (UNHCR).',
          ps: 'یوه ۳ په ۴ متره غالۍ پنځه کسان دوه میاشتې نیولی شي (UNHCR).',
        },
        source: 'UNHCR — Afghan crafts (12 March 2004)',
      },
    ],
    sources: [
      { label: 'UNHCR — Haji Nasim, from rags to riches', url: 'https://www.unhcr.org/news/stories/haji-nasim-rags-riches-afghan-carpet-man' },
      { label: 'UNHCR News — Afghan crafts (12 March 2004)', url: 'https://www.unhcr.org/news/stories/afghan-crafts-get-big-boost-swiss-development-project' },
    ],
    credits: [
      'Hero photograph: Carl Montgomery — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Carl Montgomery — CC BY 3.0 — via Wikimedia Commons.',
    ],
    related: ['the-bazaars', 'silk-road-entrepots', 'the-lapis-trade'],
  },

  {
    slug: 'freshta-kohistani',
    sections: [
      {
        heading: { en: 'A daughter of Kohistan', fa: 'دختری از کوهستان', ps: 'د کوهستان لور' },
        body: [
          {
            en: 'Freshta Kohistani was 29, a women’s-rights advocate from Kohistan district in Kapisa, the green valleys north-east of Kabul. She had served as a provincial advisor, and her work took her far beyond her own valley.',
            fa: 'فرشته کوهستانی ۲۹ ساله بود، فعال حقوق زنان از ولسوالی کوهستان کاپیسا، دره‌های سبز شمال‌شرق کابل. مشاور ولایتی بود و کارش او را بسی فراتر از درهٔ خودش می‌برد.',
            ps: 'فرشته کوهستانۍ ۲۹ کلنه وه، د کاپیسا د کوهستان ولسوالۍ د ښځو د حقونو فعاله، د کابل شمال ختیځ ته شنې درې. ولایتي سلاکاره وه او کار یې له خپلې درې ډېر لرې وړه.',
          },
          {
            en: 'In Kabul she organised civil-society events, and in the election of 2019 she campaigned publicly. She was, in the phrase of those who reported her death, a voice that would not lower itself — speaking for women in a province where few women’s voices carried.',
            fa: 'در کابل رویدادهای جامعهٔ مدنی را سازمان می‌داد، و در انتخابات ۲۰۱۹ آشکارا کارزار کرد. به گفتهٔ آنان که مرگش را گزارش دادند، صدایی بود که خود را پایین نمی‌آورد — برای زنان سخن می‌گفت در ولایتی که صدای زنان اندک آنجا می‌رسید.',
            ps: 'په کابل کې یې د مدني ټولنې غونډې جوړولې، او د ۲۰۱۹ په ټاکنو کې یې ښکاره کمپاین وکړ. د هغو په وینا چې د هغې مرګ یې راپور کړ، هغه غږ و چې ځان یې نه ټیټاوه — د ښځو لپاره یې خبرې کولې په هغه ولایت کې چې د ښځو غږونه لږ پکې رسېدل.',
          },
        ],
      },
      {
        heading: { en: 'She had asked for protection', fa: 'او پناه خواسته بود', ps: 'هغې ساتنه غوښتې وه' },
        body: [
          {
            en: 'Before the end, she said so herself: Freshta Kohistani had publicly stated that she feared for her life, and had asked for protection. The warning stands in the reporting of her death — she knew the risk her voice carried, and kept speaking.',
            fa: 'پیش از پایان، خودش چنین گفته بود: فرشته کوهستانی آشکارا گفته بود که بر جانش می‌ترسد و پناه خواسته بود. این هشدار در گزارش‌های مرگش ایستاده است — او خطر صدایش را می‌دانست و باز سخن می‌گفت.',
            ps: 'تر پایه وړاندې، هغې پخپله ویلي وو: فرشته کوهستانۍ ښکاره ویلي وو چې پر خپل ژوند وېرېږي او ساتنه یې غوښتې وه. دا خبرداری د هغې د مرګ په راپورونو کې ولاړ دی — هغې د خپل غږ خطر پېژانده او بیا هم خبرې کولې.',
          },
          {
            en: 'On 24 December 2020, gunmen on motorbikes shot her near her home in Kapisa. Her brother Shahram Kohistani was killed with her. The killers were never named in the record that followed.',
            fa: 'در ۲۴ دسمبر ۲۰۲۰، مردان مسلح بر موترسایکل او را نزدیک خانه‌اش در کاپیسا گلوله‌باران کردند. برادرش شهرام کوهستانی با او کشته شد. قاتلان در ثبت پس از آن هرگز نام برده نشدند.',
            ps: 'د ۲۰۲۰ د ډسمبر پر ۲۴، پر موټرسایکل وسله‌والو هغه کاپیسا کې خپل کور ته نږدې په ډزو ووژله. ورور یې شهرام کوهستانۍ ورسره ووژل شو. وژونکي په ورپسې ثبت کې هېڅکله ونه نومول شول.',
          },
        ],
      },
      {
        heading: { en: 'The appeal', fa: 'فراخوان', ps: 'غوښتنه' },
        body: [
          {
            en: 'On 4 March 2021 the Observatory for the Protection of Human Rights Defenders — the joint programme of FIDH and OMCT — issued an urgent appeal on her case. Her killing took its place in the international record of what it cost, in those years, to defend human rights in Afghanistan.',
            fa: 'در ۴ مارچ ۲۰۲۱، رصدخانهٔ حمایت از مدافعان حقوق بشر — برنامهٔ مشترک FIDH و OMCT — در قضیهٔ او فراخوانی فوری صادر کرد. قتل او جای خود را در ثبت جهانی گرفت از آنچه در آن سال‌ها دفاع از حقوق بشر در افغانستان هزینه داشت.',
            ps: 'د ۲۰۲۱ د مارچ پر ۴، د بشري حقونو د مدافعانو د ساتنې څارنځي — د FIDH او OMCT ګډ پروګرام — د هغې په قضیه کې یوه بېړنۍ غوښتنه خپره کړه. د هغې وژنې په نړیوال ثبت کې خپل ځای واخیست چې په هغو کلونو کې په افغانستان کې د بشري حقونو دفاع څومره بیه درلوده.',
          },
          {
            en: 'Kapisa keeps many stories — a wine in a grammar book, a seedless pomegranate, a pilgrim’s count of monasteries. Freshta Kohistani is its modern one: a daughter of Kohistan who spoke for women across the whole country, and whose warning was heard only after it came true.',
            fa: 'کاپیسا داستان‌های بسیار دارد — شرابی در کتاب دستور، اناری بی‌تخم، شمار صومعه‌ها نزد یک زائر. فرشته کوهستانی داستان نوین آن است: دختری از کوهستان که برای زنان سراسر کشور سخن گفت و هشدارش تنها پس از آن شنیده شد که به حقیقت پیوست.',
            ps: 'کاپیسا ډېرې کیسې لري — په ګرامر کتاب کې یو شراب، یو بې‌زړی انار، د یوه زیارت کوونکي د خانقاهونو شمېر. فرشته کوهستانۍ یې عصري کیسه ده: د کوهستان هغه لور چې د ټول هېواد د ښځو لپاره یې خبرې وکړې او خبرداری یې یوازې هغه وخت واورېدل شو چې رښتیا شو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Freshta Kohistani, 29, of Kohistan district, Kapisa, was a women’s-rights advocate and a former provincial advisor.', fa: 'فرشته کوهستانی، ۲۹ ساله، از ولسوالی کوهستان کاپیسا، فعال حقوق زنان و مشاور پیشین ولایتی بود.', ps: 'فرشته کوهستانۍ، ۲۹ کلنه، د کاپیسا د کوهستان ولسوالۍ، د ښځو د حقونو فعاله او پخوانۍ ولایتي سلاکاره وه.' }, source: 'FIDH/OMCT Observatory statement, 4 March 2021; Al Jazeera, 24 December 2020' },
      { text: { en: 'She had publicly said she feared for her life and asked for protection, before gunmen killed her on 24 December 2020.', fa: 'او آشکارا گفته بود که بر جانش می‌ترسد و پناه خواسته بود، پیش از آن‌که مردان مسلح او را در ۲۴ دسمبر ۲۰۲۰ بکشند.', ps: 'هغې ښکاره ویلي وو چې پر خپل ژوند وېرېږي او ساتنه یې غوښتې وه، مخکې له دې چې وسله‌والو هغه د ۲۰۲۰ د ډسمبر پر ۲۴ ووژني.' }, source: 'Al Jazeera, 24 December 2020' },
      { text: { en: 'Her brother Shahram Kohistani was killed with her, near her home in Kapisa.', fa: 'برادرش شهرام کوهستانی با او، نزدیک خانه‌اش در کاپیسا، کشته شد.', ps: 'ورور یې شهرام کوهستانۍ ورسره، کاپیسا کې خپل کور ته نږدې، ووژل شو.' }, source: 'FIDH/OMCT Observatory statement, 4 March 2021' },
    ],
    sources: [
      { label: 'FIDH/OMCT Observatory — urgent appeal on the killing of Freshta Kohistani (4 March 2021)' },
      { label: 'Al Jazeera — Afghan women’s rights activist shot dead (24 December 2020)' },
    ],
    credits: [
      'Hero photograph: Staff Sgt. Samuel Morse (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['habiba-sarabi', 'kapisa-wine', 'xuanzang-in-kapisa'],
  },

  {
    slug: 'gardezi-historian',
    sections: [
      {
        heading: { en: 'The name is the biography', fa: 'نام خود زندگی‌نامه است', ps: 'نوم پخپله ژوندلیک دی' },
        body: [
          {
            en: 'Almost everything known of this man is in his name: Abu Sa‘id Abd-al-Hayy b. Zahhak b. Mahmud Gardizi — Gardizi, “of Gardiz”. A Persian historian of the early eleventh century, his birth and death dates are unknown, and his life, in the Encyclopaedia Iranica’s words, is “almost wholly obscure”. The town named him; the book is all the rest we have.',
            fa: 'تقریباً همهٔ آنچه از این مرد دانسته است در نامش است: ابو سعید عبدالحی بن ضحاک بن محمود گردیزی — گردیزی، «از گردیز». تاریخ‌نگاری پارسی در آغاز قرن یازدهم، که تاریخ زادن و مردنش ناشناخته است و زندگی‌اش، به گفتهٔ ایرانیکا، «تقریباً سراسر پنهان» است. شهر او را نامید؛ کتاب همهٔ باقی است که داریم.',
            ps: 'نږدې ټول هغه څه چې د دې سړي په اړه معلوم دي په نوم کې یې دي: ابو سعید عبدالحي بن ضحاک بن محمود ګردېزي — ګردېزي، «د ګردېز». د یوولسمې پېړۍ په پیل کې یو پارسي تاریخ لیکونکی، چې د زېږون او مرګ نېټې یې نامعلومې دي او ژوند یې، د ایرانیکا په وینا، «نږدې ټول پټ» دی. ښار هغه ونوماوه؛ کتاب ټول پاتې دی چې لرو یې.',
          },
          {
            en: 'What kind of man writes a history and leaves no life behind? The book itself gives the temperament away — but first, the book.',
            fa: 'چه مردی تاریخی می‌نویسد و هیچ زندگی‌ای پشت سر نمی‌گذارد؟ خود کتاب خلق‌وخو را لو می‌دهد — اما نخست، کتاب.',
            ps: 'کوم سړی تاریخ لیکي او هېڅ ژوند شاته نه پرېږدي؟ پخپله کتاب مزاج ښکاره کوي — خو لومړی، کتاب.',
          },
        ],
      },
      {
        heading: { en: 'The Ornament of Histories', fa: 'زینت تاریخ‌ها', ps: 'د تاریخونو ښکلا' },
        body: [
          {
            en: 'His work is the Zayn al-akhbar — the Ornament of Histories — dedicated to the Ghaznavid Sultan Abd-al-Rashid b. Mahmud, who reigned 1049–52, and probably written when its author was already an old man. It begins with the ancient kings of Persia, passes through the Prophet and the caliphs, and grows rich and detailed on the governors and dynasties of Khorasan — above all on the fall of the Samanids, where Gardizi preserves precious material drawn from a lost source, al-Sallami’s history of the governors of Khorasan.',
            fa: 'کارش زین‌الاخبار است — «زینت تاریخ‌ها» — اهداشده به سلطان غزنوی عبدالرشید بن محمود، که ۱۰۴۹–۵۲ فرمان راند، و احتمالاً وقتی نوشته شد که نویسنده‌اش پیش‌تر پیرمردی بود. از پادشاهان باستان پارس آغاز می‌شود، از پیامبر و خلیفه‌ها می‌گذرد، و بر والیان و دودمان‌های خراسان غنی و پرجزئیات می‌شود — بیش از همه بر سقوط سامانیان، آنجا که گردیزی مطالب گران‌بهایی را نگه داشته که از منبعی گمشده گرفته شده، تاریخ والیان خراسانِ سلّامی.',
            ps: 'د هغه کار زین الاخبار دی — «د تاریخونو ښکلا» — غزنوي سلطان عبدالرشید بن محمود ته ډالۍ شوی، چې ۱۰۴۹–۵۲ یې واک چلاوه، او کېدای شي هغه وخت لیکل شوی وي چې لیکوال یې دمخه بوډا و. د پارس له پخوانیو پاچاهانو پیلېږي، له پېغمبر او خلیفه‌ګانو تېرېږي، او د خراسان پر والیانو او کورنیو بډای او مفصل کېږي — تر ټولو ډېر د سامانیانو پر لوېدو، هلته چې ګردېزي قیمتي مواد ساتلي چې له یوې ورکې سرچینې اخیستل شوي، د سلامي د خراسان د والیانو تاریخ.',
          },
          {
            en: 'Only part of the book survives, and by a thread: two late manuscripts, one at King’s College, Cambridge, and one at Oxford that seems to have been copied from the first. Iranica’s judgement on what remains is high — “of the highest value for the Islamic history of eastern Persia”, with detail on the Saffarids’ rise found nowhere else.',
            fa: 'تنها بخشی از کتاب مانده است، و به مویی بسته: دو نسخهٔ متأخر، یکی در کینگز کالج کمبریج و یکی در آکسفورد که گویا از نخستین رونویسی شده است. داوری ایرانیکا دربارهٔ آنچه مانده بلند است — «از بالاترین ارزش برای تاریخ اسلامی شرق پارس»، با جزئیاتی از برآمدن صفاریان که هیچ جای دیگر یافت نمی‌شود.',
            ps: 'د کتاب یوازې یوه برخه پاتې ده، او په یوه تار: دوه وروستي نسخې، یوه د کمبریج په کینګز کالج کې او یوه په اکسفورډ کې چې ښکاري له لومړۍ نقل شوې وي. د ایرانیکا پرېکړه د پاتې په اړه لوړه ده — «د ختیځ پارس د اسلامي تاریخ لپاره له تر ټولو لوړ ارزښت څخه»، د صفاریانو د راپورته کېدو په جزئیاتو چې بل هېڅ ځای نه موندل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'Neither flattery nor fury', fa: 'نه چاپلوسی، نه خشم', ps: 'نه چاپلوسي، نه غوسه' },
        body: [
          {
            en: 'The quality historians prize in him is temper: Gardizi is, in Iranica’s phrase, “dispassionate for his time; thus he is neither adulatory of Sultan Mahmud nor savagely condemnatory of the incoming Saljuqs”. A small town’s son, writing empire without flattery — the rarest voice a court age produces.',
            fa: 'خوبی‌ای که تاریخ‌نگاران در او می‌ستایند خلق است: گردیزی، به گفتهٔ ایرانیکا، «برای روزگارش بی‌طرف است؛ پس نه چاپلوس سلطان محمود است و نه به‌طرز وحشیانه نکوهشگر سلجوقیان آینده». پسر شهری کوچک، که امپراتوری را بی‌چاپلوسی می‌نویسد — کمیاب‌ترین صدایی که عصر درباری می‌سازد.',
            ps: 'هغه ښه والي چې تاریخ لیکونکي یې په هغه کې ستايي مزاج دی: ګردېزي، د ایرانیکا په وینا، «د خپل وخت لپاره بې طرفه دی؛ نو نه د سلطان محمود چاپلوس دی او نه د راتلونکو سلجوقیانو په وحشي توګه غندونکی». د کوچني ښار زوی، چې امپراتوري بې چاپلوسۍ لیکي — تر ټولو نادره غږ چې درباري پېر یې جوړوي.',
          },
          {
            en: 'And the loop closes at home: it is Gardizi’s own book that records his town’s surrender of 870, when Abu Mansur Aflah yielded Gardez to Ya‘qub the Saffarid. Gardez’s oldest surviving voice is its historian — the town that gave him his name got its memory back from him.',
            fa: 'و حلقه در خانه بسته می‌شود: خود کتاب گردیزی است که تسلیم ۸۷۰ شهرش را ثبت می‌کند، وقتی ابو منصور افلح گردیز را به یعقوب صفاری داد. کهن‌ترین صدای بازماندهٔ گردیز تاریخ‌نگارش است — شهری که نامش را به او داد خاطره‌اش را از او باز گرفت.',
            ps: 'او کړۍ په کور کې تړل کېږي: پخپله د ګردېزي کتاب دی چې د خپل ښار د ۸۷۰ تسلیمېدنه ثبت کوي، کله چې ابو منصور افلح ګردېز صفاري یعقوب ته ورکړ. د ګردېز تر ټولو زوړ پاتې غږ یې تاریخ لیکونکی دی — هغه ښار چې نوم یې ورکړ خپله خاطره یې ترې بېرته واخیسته.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Gardizi’s life is “almost wholly obscure” — his dates are unknown; his nisba, “of Gardiz”, is the biography.', fa: 'زندگی گردیزی «تقریباً سراسر پنهان» است — تاریخ‌هایش ناشناخته‌اند؛ نسبت‌اش، «از گردیز»، زندگی‌نامه است.', ps: 'د ګردېزي ژوند «نږدې ټول پټ» دی — نېټې یې نامعلومې دي؛ نسبت یې، «د ګردېز»، ژوندلیک دی.' }, source: 'Encyclopaedia Iranica, “Gardīzī”, by C.E. Bosworth' },
      { text: { en: 'The Zayn al-akhbar was dedicated to Sultan Abd-al-Rashid (r. 1049–52) and survives in part, in two late manuscripts at Cambridge and Oxford.', fa: 'زین‌الاخبار به سلطان عبدالرشید (فرمانروایی ۱۰۴۹–۵۲) اهدا شد و بخشی از آن مانده است، در دو نسخهٔ متأخر در کمبریج و آکسفورد.', ps: 'زین الاخبار سلطان عبدالرشید (واکمني ۱۰۴۹–۵۲) ته ډالۍ شو او یوه برخه یې پاتې ده، په کمبریج او اکسفورډ کې په دوو وروستیو نسخو کې.' }, source: 'Encyclopaedia Iranica, “Gardīzī”, by C.E. Bosworth' },
      { text: { en: 'Iranica calls him “dispassionate for his time” — neither adulatory of Mahmud nor savagely condemnatory of the Saljuqs.', fa: 'ایرانیکا او را «برای روزگارش بی‌طرف» می‌خواند — نه چاپلوس محمود و نه به‌طرز وحشیانه نکوهشگر سلجوقیان.', ps: 'ایرانیکا هغه «د خپل وخت لپاره بې طرفه» بولي — نه د محمود چاپلوس او نه د سلجوقیانو په وحشي توګه غندونکی.' }, source: 'Encyclopaedia Iranica, “Gardīzī”, by C.E. Bosworth' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Gardīzī, Abū Saʿīd ʿAbd-al-Ḥayy (Bosworth)', url: 'https://www.iranicaonline.org/articles/gardizi/' },
    ],
    credits: [
      'Hero photograph: Sgt. Ken Scar (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['gardez-fortress', 'gardez-ganesha', 'al-biruni'],
  },

  {
    slug: 'farahi-poet',
    sections: [
      {
        heading: { en: 'Blind from birth, they say', fa: 'نابینا از زادن، می‌گویند', ps: 'له زېږېدو ړوند، وايي' },
        body: [
          {
            en: 'Next to nothing is known of Abu Nasr Farahi\'s life. He came from Farah — then counted part of Sistan — and he was, Iranica reports with a hedge this page keeps, reportedly blind from birth. What the sources praise instead of a biography is a mind: great sagacity, intellectual dexterity, intuition, and a retentive memory that carried a whole language in verse.',
            fa: 'از زندگی ابونصر فراهی تقریباً هیچ دانسته نیست. او از فراه بود — که آن روزگار بخشی از سیستان شمرده می‌شد — و، ایرانیکا با احتیاطی که این صفحه نگهش می‌دارد گزارش می‌کند، گفته می‌شود از زادن نابینا بود. آنچه منابع به جای زندگینامه می‌ستایند ذهنی است: فراست بزرگ، چالاکی فکری، شهود، و حافظه‌ای نگه‌دارنده که زبانی تمام را در شعر حمل می‌کرد.',
            ps: 'د ابو نصر فراهي له ژوند څخه نږدې هېڅ نه دي معلوم. هغه له فراه څخه و — چې هغه مهال د سیستان برخه بلل کېده — او، ایرانیکا په احتیاط سره چې دا پاڼه یې ساتي راپور ورکوي، ویل کېږي له زېږېدو ړوند و. هغه څه چې سرچینې د ژوندلیک پر ځای ستايي یو ذهن دی: لوی فراست، فکري چالاکي، شهود، او یوه ساتونکې حافظه چې ټوله ژبه یې په شعر کې وړله.',
          },
          {
            en: 'No portrait of him exists, and none is invented here: his card carries the designed plate this site uses when a face may not be shown.',
            fa: 'هیچ پرتره‌ای از او نیست، و اینجا هیچ ساخته نمی‌شود: کارتش همان تابلوی طراحی‌شده‌ای را دارد که این سایت وقتی چهره‌ای را نمی‌توان نشان داد به کار می‌برد.',
            ps: 'د هغه هېڅ انځور نشته، او دلته هېڅ نه جوړېږي: کارت یې هماغه ډیزاین شوې ټابلو لري چې دا سایټ یې هغه مهال کاروي چې څېره نه شي ښودل کېدای.',
          },
        ],
      },
      {
        heading: { en: '200 verses for children', fa: '۲۰۰ بیت برای کودکان', ps: 'د ماشومانو لپاره ۲۰۰ بیتونه' },
        body: [
          {
            en: 'His fame is one short book: the Nesab al-sebyan, a versified Arabic–Persian vocabulary in 200 distiches and 40 fragments, in a variety of metres — Arabic words with their Persian meanings, rhymed so schoolchildren could carry them in memory, with the fundamentals of prosody taught along the way.',
            fa: 'شهرتش یک کتاب کوتاه است: نصاب‌الصبیان، واژگان منظوم عربی–فارسی در ۲۰۰ بیت و ۴۰ قطعه، در وزن‌های گوناگون — واژه‌های عربی با معناهای فارسی‌شان، قافیه‌بسته تا کودکان مدرسه در حافظه حملشان کنند، و بنیادهای عروض در راه آموخته شود.',
            ps: 'نوم یې یو لنډ کتاب دی: نصاب الصبیان، په ۲۰۰ بیتونو او ۴۰ ټوټو کې یو منظوم عربي–فارسي لغت، په بېلابېلو وزنو کې — عربي ټکي له خپلو فارسي ماناوو سره، قافیه شوي تر څو د ښوونځي ماشومان یې په حافظه کې وړي، او د عروضو بنسټونه په لار کې وروښودل شي.',
          },
          {
            en: 'The title is a pun the commentators explain: nesab is also the minimum wealth — 200 dirhams — on which the zakat tax falls due. Two hundred verses, two hundred dirhams: a child who memorised the book held the threshold of a fortune in words.',
            fa: 'عنوان بازی‌ای با واژه است که شارحان توضیحش می‌دهند: نصاب همچنین کمترین ثروت — ۲۰۰ درهم — است که زکات بر آن واجب می‌شود. دویست بیت، دویست درهم: کودکی که کتاب را از بر می‌کرد آستانهٔ ثروتی از واژه‌ها را در دست داشت.',
            ps: 'سرلیک د ټکي یو لوب دی چې شارحان یې تشریح کوي: نصاب هم هغه لږه شتمني ده — ۲۰۰ درهمه — چې زکات پرې واجبېږي. دوه سوه بیتونه، دوه سوه درهمه: هغه ماشوم چې کتاب یې په یاد زده کاوه د ټکو د یوې شتمنۍ درشل یې په لاس کې درلود.',
          },
        ],
      },
      {
        heading: { en: 'Memorised for seven centuries', fa: 'هفت قرن از بر شده', ps: 'اوه پېړۍ په یاد زده شوی' },
        body: [
          {
            en: 'The manual\'s reach is the marvel: until some forty years before Iranica\'s account, students of Arabic still memorised the Nesab entire. Commentaries and imitations multiplied around it — among them Ibn Husam\'s Riyad al-fityan, which also preserves a small human detail: Farahi\'s tomb, in the village of Raj near Farah.',
            fa: 'دامنهٔ کتاب شگفت است: تا حدود چهل سال پیش از گزارش ایرانیکا، دانش‌آموزان عربی هنوز نصاب را یکسره از بر می‌کردند. شرح‌ها و تقلیدها پیرامونش فزونی گرفتند — از جمله ریاض‌الفتیان ابن حسام، که جزئی انسانی کوچکی را نیز نگه می‌دارد: آرامگاه فراهی، در روستای رج نزدیک فراه.',
            ps: 'د کتاب رسېدل حیرانونکي دي: د ایرانیکا له راپور څخه شاوخوا څلوېښت کاله مخکې پورې، د عربي زده کوونکو لا نصاب ټول په یاد زده کاوه. شرحې او تقلیدونه یې شاوخوا ډېر شول — په هغو کې د ابن حسام ریاض الفتیان، چې یو کوچنی انساني جز هم ساتي: د فراهي مقبره، فراه ته نږدې د رج په کلي کې.',
          },
          {
            en: 'His second work shows the scholar behind the schoolbook: the Lama\'at al-badr, a versified commentary on a classic of Hanafi law, which he completed on 17 August 1220. Kashf al-zunun gives his death as 640/1242 — a blind poet from a desert town, teaching children Arabic for the next seven hundred years.',
            fa: 'کار دومش دانشور پشت کتاب درسی را نشان می‌دهد: لمعات‌البدر، شرحی منظوم بر کلاسیکی از فقه حنفی، که در ۱۷ اگست ۱۲۲۰ به پایانش رساند. کشف‌الظنون مرگش را ۶۴۰/۱۲۴۲ می‌دهد — شاعری نابینا از شهری بیابانی، که هفتصد سال بعد کودکان را عربی می‌آموزاند.',
            ps: 'دویم کار یې د درسي کتاب تر شا عالم ښيي: لمعات البدر، د حنفي فقهې پر یوه کلاسیک منظوم شرح، چې د ۱۲۲۰ د اګسټ په ۱۷ یې پای ته ورساوه. کشف الظنون یې مړینه ۶۴۰/۱۲۴۲ ورکوي — له یوه دښتي ښار څخه یو ړوند شاعر، چې اووه سوه کاله وروسته ماشومانو ته عربي ورښيي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Farahi, from Farah in Sistan, was reportedly blind from birth and famed for sagacity and retentive memory.',
          fa: 'فراهی، از فراه سیستان، گفته می‌شود از زادن نابینا بود و به فراست و حافظهٔ نگه‌دارنده نامدار.',
          ps: 'فراهي، د سیستان له فراه څخه، ویل کېږي له زېږېدو ړوند و او په فراست او ساتونکې حافظه نوموړی.',
        },
        source: 'Encyclopaedia Iranica — “FARĀHĪ, Abū Naṣr” (Dabirsiyaqi)',
      },
      {
        text: {
          en: 'The Nesab al-sebyan is a versified Arabic–Persian vocabulary of 200 distiches in 40 fragments, memorised entire by students of Arabic until about forty years before Iranica\'s account.',
          fa: 'نصاب‌الصبیان واژگان منظوم عربی–فارسی ۲۰۰ بیت در ۴۰ قطعه است، که دانش‌آموزان عربی تا حدود چهل سال پیش از گزارش ایرانیکا یکسره از برش می‌کردند.',
          ps: 'نصاب الصبیان په ۴۰ ټوټو کې د ۲۰۰ بیتونو منظوم عربي–فارسي لغت دی، چې د عربي زده کوونکو د ایرانیکا له راپور څخه شاوخوا څلوېښت کاله مخکې پورې ټول په یاد زده کاوه.',
        },
        source: 'Encyclopaedia Iranica — “FARĀHĪ, Abū Naṣr” (Dabirsiyaqi)',
      },
      {
        text: {
          en: 'He completed the Lama\'at al-badr on 17 August 1220 and died in 640/1242, by Kashf al-zunun\'s record.',
          fa: 'لمعات‌البدر را در ۱۷ اگست ۱۲۲۰ به پایان رساند و به ثبت کشف‌الظنون در ۶۴۰/۱۲۴۲ درگذشت.',
          ps: 'لمعات البدر یې د ۱۲۲۰ د اګسټ په ۱۷ پای ته ورساوه او د کشف الظنون په ثبت په ۶۴۰/۱۲۴۲ کې مړ شو.',
        },
        source: 'Encyclopaedia Iranica — “FARĀHĪ, Abū Naṣr” (Dabirsiyaqi)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “FARĀHĪ, Abū Naṣr” (Dabirsiyaqi)', url: 'https://www.iranicaonline.org/articles/farahi/' },
    ],
    credits: [
      'No photograph: no portrait of Farahi exists. The card and hero carry a designed plate, as this site does when a face may not be shown.',
    ],
    related: ['farah-phrada', 'gardezi-historian', 'lampaka-kingdom'],
  },
  {
    slug: 'aqcha-merchants',
    sections: [
      {
        heading: { en: 'A small town, three continents', fa: 'شهری کوچک، سه قاره', ps: 'یو کوچنی ښار، درې وچې' },
        body: [
          {
            en: 'Aqcha is a district town in Jowzjan, better known for carpets than commerce. Yet a Cambridge University Press study of Eurasian trade geography found its merchants everywhere: running supermarket chains inside Afghanistan stocked with goods imported from Yiwu, China\'s great wholesale city.',
            fa: 'آقچه شهر ولسوالی‌ای در جوزجان است، نامدارتر به قالی تا بازرگانی. اما پژوهشی از انتشارات پوهنتون کمبریج در جغرافیای بازرگانی اوراسیا بازرگانانش را همه‌جا یافت: سوپرمارکیت‌های زنجیره‌ای درون افغانستان را می‌گردانند پر از کالاهای واردشده از یی‌وو، شهر بزرگ عمده‌فروشی چین.',
            ps: 'اقچه په جوزجان کې یو ولسوالي ښار دی، د سوداګرۍ په پرتله په غالۍ ډېر نوموړی. خو د کمبریج پوهنتون خپرونو یوې څېړنې د اوراسیا سوداګرۍ په جغرافیه کې د هغه سوداګر هر چېرته وموندل: د افغانستان دننه سوپرمارکېټ لړۍ چلوي چې د یی‌وو څخه په وارد شوو توکو ډکې دي، د چین لوی عمده پلور ښار.',
          },
          {
            en: 'The same study places Aqcha traders in Istanbul\'s Grand Bazaar, selling Afghan carpets, and gives them a visible presence in the bazaars of Jeddah and Dubai. One small town\'s networks span the continent\'s trade routes end to end.',
            fa: 'همان پژوهش بازرگانان آقچه را در بازار بزرگ استانبول می‌نشاند، قالی افغان می‌فروشند، و حضوری آشکار در بازارهای جده و دوبی به آن‌ها می‌دهد. شبکه‌های شهری کوچک راه‌های بازرگانی قاره را سرتاسر می‌پیمایند.',
            ps: 'هماغه څېړنه د اقچې سوداګر د استانبول په لوی بازار کې کېنوي، افغان غالۍ پلوري، او په جده او دوبۍ بازارونو کې هغوی ته ښکاره شتون ورکوي. د یوه کوچني ښار شبکې د وچې سوداګریزې لارې سر تر سره ګرځي.',
          },
        ],
      },
      {
        heading: { en: 'Carpets out, goods in', fa: 'قالی بیرون، کالا درون', ps: 'غالۍ بهر، توکي دننه' },
        body: [
          {
            en: 'The pattern is an old one reversed. Aqcha\'s carpets have travelled outward for generations; what is new is the return flow — container goods from Yiwu on the shelves of Afghan supermarkets, moved by the same families who sell the carpets abroad.',
            fa: 'الگو کهنه‌ای وارونه است. قالی‌های آقچه نسل‌ها بیرون سفر کرده‌اند؛ آنچه تازه است جریان بازگشت است — کالاهای کانتینری یی‌وو بر طاقچه‌های سوپرمارکیت‌های افغان، جابه‌جا به دست همان خانواده‌هایی که قالی‌ها را بیرون می‌فروشند.',
            ps: 'بېلګه یوه زړه برعکس شوې ده. د اقچې غالۍ نسلونه بهر ته تللې دي؛ هغه څه چې نوي دي بېرته راتګ بهیر دی — د یی‌وو کانټینري توکي د افغان سوپرمارکېټونو پر تاقچو، د هماغو کورنیو په لاس خوځېږي چې غالۍ بهر پلوري.',
          },
          {
            en: 'A project account adds a home-front detail: Ersari carpets have been woven in Aqcha since 2004 under the Barakat Ersari Project. The attribution is the project\'s own, and it is printed as such — the Cambridge study carries the trade geography; the weaving claim stays with its source.',
            fa: 'گزارش پروژه‌ای جزئی از جبههٔ خانه می‌افزاید: قالی‌های ارساری از ۲۰۰۴ در آقچه زیر پروژهٔ برکات ارساری بافته می‌شوند. این نسبت از آنِ خود پروژه است و همان‌گونه چاپ می‌شود — پژوهش کمبریج جغرافیای بازرگانی را بر دوش دارد؛ ادعای بافندگی نزد منبعش می‌ماند.',
            ps: 'د یوې پروژې راپور د کور جبهې یو جز زیاتوي: ارساري غالۍ له ۲۰۰۴ راهیسې په اقچه کې د برکت ارساري پروژې لاندې اوبدل کېږي. دا نسبت د پروژې خپل دی او هماغسې چاپېږي — د کمبریج څېړنه د سوداګرۍ جغرافیه پر اوږو وړي؛ د اوبدلو ادعا له خپلې سرچینې سره پاتې کېږي.',
          },
        ],
      },
      {
        heading: { en: 'Why Aqcha', fa: 'چرا آقچه', ps: 'ولې اقچه' },
        body: [
          {
            en: 'The study\'s point is that Eurasia\'s trade does not only run through capitals and ports. A town on the northern plain, with kin and credit in the right bazaars, can hold a line from Yiwu to Istanbul — and Aqcha, improbably, does.',
            fa: 'نکتهٔ پژوهش این است که بازرگانی اوراسیا تنها از پایتخت‌ها و بندرها نمی‌گذرد. شهری بر دشت شمالی، با خویش و اعتبار در بازارهای درست، می‌تواند خطی از یی‌وو تا استانبول نگه دارد — و آقچه، به‌گونه‌ای نامحتمل، نگهش می‌دارد.',
            ps: 'د څېړنې ټکی دا دی چې د اوراسیا سوداګري یوازې له پلازمېنو او بندرونو نه تېرېږي. په شمالي ډاګ کې یو ښار، په سمو بازارونو کې له خپلوانو او باور سره، له یی‌وو څخه تر استانبول پورې یوه کرښه ساتلای شي — او اقچه، په نامحتمل ډول، ساتي یې.',
          },
          {
            en: 'No photograph of Aqcha itself is freely licensed; the hero shows a well in Sheberghan, its provincial neighbour, and the caption says so. The merchants, as usual, are elsewhere — at work.',
            fa: 'هیچ عکس آزادی از خود آقچه در دسترس نیست؛ عکس اصلی چاهی در شبرغان، همسایهٔ ولایتی‌اش، را نشان می‌دهد و زیرنویس همان را می‌گوید. بازرگانان، چون همیشه، جای دیگرند — در کار.',
            ps: 'د اقچې خپله هېڅ وړیا انځور نشته؛ اصلي انځور په شبرغان کې یوه څاه ښيي، ولایتي ګاونډی یې، او سرلیک هماغه وايي. سوداګر، لکه تل، بل چېرته دي — په کار کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Aqcha merchants run supermarket chains in Afghanistan selling goods imported from Yiwu.',
          fa: 'بازرگانان آقچه سوپرمارکیت‌های زنجیره‌ای در افغانستان می‌گردانند که کالاهای واردشده از یی‌وو می‌فروشند.',
          ps: 'د اقچې سوداګر په افغانستان کې سوپرمارکېټ لړۍ چلوي چې له یی‌وو څخه وارد شوي توکي پلوري.',
        },
        source: 'Cambridge University Press — “An Alternative Eurasian Economic Geography”',
      },
      {
        text: {
          en: 'Aqcha traders sell Afghan carpets in Istanbul\'s Grand Bazaar and are present in the bazaars of Jeddah and Dubai.',
          fa: 'بازرگانان آقچه در بازار بزرگ استانبول قالی افغان می‌فروشند و در بازارهای جده و دوبی حضور دارند.',
          ps: 'د اقچې سوداګر د استانبول په لوی بازار کې افغان غالۍ پلوري او د جدې او دوبۍ په بازارونو کې شته.',
        },
        source: 'Cambridge University Press — “An Alternative Eurasian Economic Geography”',
      },
      {
        text: {
          en: 'Ersari carpets have been woven in Aqcha since 2004, by the Barakat Ersari Project\'s account.',
          fa: 'قالی‌های ارساری از ۲۰۰۴ در آقچه بافته می‌شوند، به گزارش پروژهٔ برکات ارساری.',
          ps: 'ارساري غالۍ له ۲۰۰۴ راهیسې په اقچه کې اوبدل کېږي، د برکت ارساري پروژې په راپور.',
        },
        source: 'Barakat Ersari Project — project account',
      },
    ],
    sources: [
      { label: 'Cambridge University Press — “An Alternative Eurasian Economic Geography”' },
      { label: 'Barakat Ersari Project — project account' },
    ],
    credits: [
      'Hero photograph: Marek Bero — CC BY-SA 3.0 pl — via Wikimedia Commons. A well in Sheberghan; no photograph of Aqcha itself is freely licensed.',
    ],
    related: ['andkhoy', 'sheberghan-gas', 'guzgan-farighunids'],
  },
  {
    slug: 'division-five-to-world-cup',
    sections: [
      {
        heading: { en: 'A ball made of cloth', fa: 'توپی از پارچه', ps: 'له ټوټو جوړ توپ' },
        body: [
          {
            en: 'Nowroz Mangal first learned to play cricket in a refugee camp in Pakistan. He had no equipment: the ball he played with was one he made himself, from cloth, and the only stumps he had were his own shoes. That is where Afghanistan’s favourite game begins — not in a stadium, but in exile, with almost nothing.',
            fa: 'نوروز منگل نخست کرکت را در اردوگاه مهاجران در پاکستان آموخت. هیچ وسیله‌ای نداشت: توپی که با آن بازی می‌کرد خودش از پارچه ساخته بود، و تنها چوب‌هایی که داشت کفش‌های خودش بود. بازی محبوب افغانستان از آنجا آغاز می‌شود — نه در ورزشگاه، بلکه در تبعید، با تقریباً هیچ.',
            ps: 'نوروز منګل لومړی کرکټ په پاکستان کې د مهاجرو په یوه کمپ کې زده کړ. هېڅ وسایل یې نه درلودل: هغه توپ چې لوبه یې پرې کوله پخپله یې له ټوټو جوړ کړی و، او یوازېني سټمپونه یې خپل بوټان وو. د افغانستان د خوښې لوبه له همدې ځایه پیلېږي — نه په لوبغالي کې، بلکې په جلاوطنۍ کې، په نږدې هېڅ سره.',
          },
          {
            en: 'Mangal was one of thousands. In the years after the Soviet invasion, Afghans exiled to Pakistan imitated their Pakistani neighbours and took up cricket, using concrete strips in the refugee camps as pitches. A generation of Afghan boys learned the game the same way — wherever there was a strip of ground and something that could pass for a ball.',
            fa: 'منگل یکی از هزاران بود. در سال‌های پس از تهاجم شوروی، افغان‌های تبعیدی به پاکستان از همسایگان پاکستانی‌شان تقلید کردند و کرکت را گرفتند، و نوارهای بتنی اردوگاه‌ها را زمین بازی کردند. نسلی از پسران افغان بازی را همین‌گونه آموخت — هرجا نواری از زمین بود و چیزی که توپ شود.',
            ps: 'منګل له زرګونو څخه یو و. د شوروي له یرغل وروسته کلونو کې، پاکستان ته جلاوطنو افغانانو له خپلو پاکستاني ګاونډیانو څخه تقلید وکړ او کرکټ یې واخیست، او د کمپونو کانکریټي پټۍ یې لوبغالي کړې. د افغان هلکانو یوه نسل لوبه همداسې زده کړه — چېرته چې د ځمکې یوه پټۍ وه او یو څه چې توپ شي.',
          },
        ],
      },
      {
        heading: { en: 'The game travels home', fa: 'بازی به خانه برمی‌گردد', ps: 'لوبه کور ته راځي' },
        body: [
          {
            en: 'When the refugees went home, the game went with them. Returnees carried cricket back across the border, and through the 1990s it became popular among Afghans in the camps and the villages alike. Laureus, recording the team’s story, notes that the majority of its players were young Afghans from poor families who had grown up in refugee camps and small villages.',
            fa: 'وقتی مهاجران به خانه برگشتند، بازی هم با آن‌ها رفت. بازگشتگان کرکت را از مرز به این سو آوردند، و در طول دههٔ ۱۹۹۰ هم در اردوگاه‌ها محبوب شد و هم در روستاها. لورئوس، در ثبت داستان تیم، می‌نویسد بیشتر بازیکنانش افغان‌های جوانی از خانواده‌های فقیر بودند که در اردوگاه‌های مهاجران و روستاهای کوچک بزرگ شده بودند.',
            ps: 'کله چې مهاجر کور ته راستانه شول، لوبه هم ورسره لاړه. راستنېدونکو کرکټ له پولې دېخوا راوړ، او د ۱۹۹۰ په لسیزه کې هم په کمپونو کې مشهور شو هم په کلیو کې. لورئوس، د لوبډلې د کیسې په ثبت کې، لیکي چې د هغې ډېری لوبغاړي ځوان افغانان له بېوزلو کورنیو څخه وو چې د مهاجرو په کمپونو او کوچنیو کلیو کې لوی شوي وو.',
          },
          {
            en: 'Then the climb entered the record books. In 2008 Afghanistan was playing in ICC World Cricket League Division Five — the bottom rung of the world game’s ladder. By 2010 the team had qualified for the ICC World Twenty20, and it qualified again in 2012: a side formed in exile, arriving at world tournaments.',
            fa: 'سپس صعود وارد کتاب‌های ثبت شد. در ۲۰۰۸ افغانستان در دستهٔ پنجم لیگ جهانی کرکت ICC بازی می‌کرد — پایین‌ترین پلهٔ نردبان بازی جهان. تا ۲۰۱۰ تیم به بیست‌بیست جهانی ICC راه یافته بود، و در ۲۰۱۲ باز راه یافت: تیمی شکل‌گرفته در تبعید، رسیده به مسابقات جهانی.',
            ps: 'بیا پورته کېدل د ثبت کتابونو ته ننوتل. په ۲۰۰۸ کې افغانستان د ICC د نړیوال کرکټ لیګ په پنځمه ډله کې لوبېده — د نړۍ د لوبې د پوړۍ تر ټولو ښکته پله. تر ۲۰۱۰ پورې لوبډله د ICC شل‌اوریز نړیوال جام ته رسېدلې وه، او په ۲۰۱۲ کې بیا ورسېده: په جلاوطنۍ کې جوړه شوې ډله، نړیوالو سیالیو ته رسېدلې.',
          },
        ],
      },
      {
        heading: { en: 'Sharjah, then Canberra', fa: 'شارجه، سپس کانبرا', ps: 'شارجه، بیا کانبرا' },
        body: [
          {
            en: 'On 4 October 2013, in Sharjah, Afghanistan beat Kenya by seven wickets and qualified for the ICC Cricket World Cup 2015 — the country’s first World Cup. The captain that day was Nowroz Mangal: the boy who had learned the game with a cloth ball and his own shoes for stumps, leading his country into the world game’s biggest room.',
            fa: 'در ۴ اکتبر ۲۰۱۳، در شارجه، افغانستان کنیا را با هفت ویکت شکست داد و به جام جهانی کرکت ICC ۲۰۱۵ راه یافت — نخستین جام جهانی کشور. کاپیتان آن روز نوروز منگل بود: پسری که بازی را با توپی پارچه‌ای و کفش‌های خودش به جای چوب آموخته بود، و حالا کشورش را به بزرگ‌ترین اتاق بازی جهان می‌برد.',
            ps: 'د ۲۰۱۳ د اکتوبر په ۴مه، په شارجه کې، افغانستان کینیا ته په اوو ویکټو ماتې ورکړه او د ICC کرکټ ۲۰۱۵ نړیوال جام ته ورسېد — د هېواد لومړی نړیوال جام. د هغې ورځې لوبډلمشر نوروز منګل و: هغه هلک چې لوبه یې په ټوټو توپ او خپلو بوټانو د سټمپونو پر ځای زده کړې وه، او اوس خپل هېواد د نړۍ د لوبې تر ټولو لویې خونې ته بیولي.',
          },
          {
            en: 'In March 2014, Laureus gave the team its Spirit of Sport Award. And on 18 February 2015, in Canberra, Afghanistan played its first World Cup match, against Bangladesh. From a concrete strip in a refugee camp to the World Cup had taken one generation — the generation that learned the game with nothing.',
            fa: 'در مارچ ۲۰۱۴، لورئوس جایزهٔ روح ورزش خود را به تیم داد. و در ۱۸ فوریهٔ ۲۰۱۵، در کانبرا، افغانستان نخستین بازی جام جهانی‌اش را بازی کرد، برابر بنگلادش. از نواری بتنی در اردوگاه مهاجران تا جام جهانی یک نسل طول کشیده بود — نسلی که بازی را با هیچ آموخت.',
            ps: 'د ۲۰۱۴ په مارچ کې، لورئوس لوبډلې ته خپله د ورزش روح جایزه ورکړه. او د ۲۰۱۵ د فبرورۍ په ۱۸مه، په کانبرا کې، افغانستان خپله لومړۍ نړیوال جام لوبه وکړه، د بنګله دېش پر وړاندې. د مهاجرو په کمپ کې له یوې کانکریټي پټۍ څخه تر نړیوال جامه یو نسل وخت ونیو — هغه نسل چې لوبه یې په هېڅ سره زده کړه.',
          },
        ],
        image: {
          src: worldMedia('division-five-to-world-cup/s1.webp'),
          credit: P('Bubun96', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kabul_International_Cricket_Stadium.jpg'),
          caption: {
            en: 'Kabul International Cricket Stadium on a match day — the game the camps taught, played at home.',
            fa: 'ورزشگاه بین‌المللی کرکت کابل در روز بازی — بازی‌ای که اردوگاه‌ها آموختند، در خانه بازی می‌شود.',
            ps: 'د کابل نړیوال کرکټ لوبغالی د لوبې په ورځ — هغه لوبه چې کمپونو وښوده، په کور کې لوبېږي.',
          },
        },
      },
    ],
    facts: [
      {
        text: {
          en: 'Nowroz Mangal first learned cricket in a refugee camp in Pakistan, with a ball he made from cloth and his own shoes for stumps.',
          fa: 'نوروز منگل نخست کرکت را در اردوگاه مهاجران در پاکستان آموخت، با توپی که از پارچه ساخته بود و کفش‌های خودش به جای چوب.',
          ps: 'نوروز منګل لومړی کرکټ په پاکستان کې د مهاجرو په یوه کمپ کې زده کړ، په هغه توپ سره چې له ټوټو یې جوړ کړی و او خپلو بوټانو سره د سټمپونو پر ځای.',
        },
        source: 'Laureus — “From refugee camp to World Cup: The Afghanistan cricket story” (8 October 2013)',
      },
      {
        text: {
          en: 'Afghanistan played ICC World Cricket League Division Five in 2008; on 4 October 2013 it beat Kenya by seven wickets in Sharjah to qualify for its first World Cup.',
          fa: 'افغانستان در ۲۰۰۸ در دستهٔ پنجم لیگ جهانی کرکت ICC بازی کرد؛ در ۴ اکتبر ۲۰۱۳ کنیا را در شارجه با هفت ویکت شکست داد و به نخستین جام جهانی‌اش راه یافت.',
          ps: 'افغانستان په ۲۰۰۸ کې د ICC د نړیوال کرکټ لیګ په پنځمه ډله کې ولوبېد؛ د ۲۰۱۳ د اکتوبر په ۴مه یې په شارجه کې کینیا ته په اوو ویکټو ماتې ورکړه او خپل لومړي نړیوال جام ته ورسېد.',
        },
        source: 'ICC — “Afghanistan qualifies for ICC Cricket World Cup 2015” (4 October 2013)',
      },
      {
        text: {
          en: 'Afghanistan’s first World Cup match was against Bangladesh in Canberra, on 18 February 2015.',
          fa: 'نخستین بازی افغانستان در جام جهانی برابر بنگلادش در کانبرا بود، در ۱۸ فوریهٔ ۲۰۱۵.',
          ps: 'د افغانستان لومړۍ نړیوال جام لوبه د بنګله دېش پر وړاندې په کانبرا کې وه، د ۲۰۱۵ د فبرورۍ په ۱۸مه.',
        },
        source: 'ICC — “Afghanistan qualifies for ICC Cricket World Cup 2015” (4 October 2013)',
      },
    ],
    sources: [
      { label: 'ICC — “Afghanistan qualifies for ICC Cricket World Cup 2015” (4 October 2013)', url: 'https://www.icc-cricket.com/news/afghanistan-qualifies-for-icc-cricket-world-cup-2015' },
      { label: 'Laureus — “From refugee camp to World Cup: The Afghanistan cricket story” (8 October 2013)', url: 'https://www.laureus.com/news/from-refugee-camp-to-world-cup-the-afghanistan-cricket-story' },
      { label: 'Laureus — “Afghanistan Cricket Team wins Spirit of Sport Award” (26 March 2014)', url: 'https://www.laureus.com/news/afghanistan-cricket-team-wins-spirit-of-sport-award' },
    ],
    credits: [
      'Hero photograph (the Afghanistan team leaves the field at Rotterdam, World Cricket League Division One, 3 July 2010): Harrias — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (Kabul International Cricket Stadium on a match day): Bubun96 — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['mohammad-nabi', 'khalida-popal', 'afghan-ski-challenge'],
  },
  {
    slug: 'rahimi-and-hashimi',
    sections: [
      {
        heading: { en: 'Rahimi: Kabul to the Goncourt', fa: 'رحیمی: از کابل تا گنکور', ps: 'رحیمي: له کابله تر ګونکوره' },
        body: [
          {
            en: 'Atiq Rahimi was born in Kabul in 1962 and found refuge in France. His first book, Earth and Ashes — a short, spare novella written in Dari — appeared in 2000 and made his name.',
            fa: 'عتیق رحیمی در ۱۹۶۲ در کابل زاده شد و در فرانسه پناه یافت. نخستین کتابش، «خاک و خاکستر» — نوولایی کوتاه و خلوت نوشته‌شده به دری — در ۲۰۰۰ درآمد و نامش را ساخت.',
            ps: 'عتیق رحیمي په ۱۹۶۲ کې په کابل کې وزېږېد او په فرانسه کې یې پناه وموندله. لومړی کتاب یې، «خاوره او ایرې» — په دري لیکل شوې لنډه او سپېڅلې ناوله — په ۲۰۰۰ کې راووت او نوم یې جوړ کړ.',
          },
          {
            en: 'He filmed it himself: Earth and Ashes screened at Cannes in 2004 in Un Certain Regard, and Berlin’s festival biography records that it won the Prix du Regard vers l’Avenir there. In 2008 his novel Syngué Sabour — The Patience Stone — won the Prix Goncourt, France’s highest literary honour. His books, published by P.O.L in Paris, have been translated into more than twenty languages.',
            fa: 'خودش فیلمش کرد: «خاک و خاکستر» در ۲۰۰۴ در کن در بخش «نوعی نگاه» نمایش یافت و زندگی‌نامهٔ جشنوارهٔ برلین ثبت می‌کند که آن‌جا جایزهٔ نگاه به سوی آینده را برد. در ۲۰۰۸ رمانش «سنگ صبور» جایزهٔ گنکور، بزرگ‌ترین افتخار ادبی فرانسه، را برد. کتاب‌هایش، منتشرشده از سوی پ.او.ال در پاریس، به بیش از بیست زبان برگردانده شده‌اند.',
            ps: 'خپله یې فلم کړ: «خاوره او ایرې» په ۲۰۰۴ کې په کان کې د «یو ډول نظر» په برخه کې وښودل شو او د برلین جشنوارې ژوندلیک ثبتوي چې هلته یې د راتلونکي لور ته د نظر جایزه وګټله. په ۲۰۰۸ کې یې ناول «سنګ صبور» د ګونکور جایزه، د فرانسې تر ټولو لوی ادبي ویاړ، وګاټه. کتابونه یې، په پاریس کې د P.O.L له خوا خپاره شوي، په څه باندې شلو ژبو ژباړل شوي دي.',
          },
        ],
      },
      {
        heading: { en: 'Hashimi: New Jersey to Kabul, on paper', fa: 'هاشمی: از نیوجرسی تا کابل، روی کاغذ', ps: 'هاشمي: له نیوجرسي تر کابله، پر کاغذ' },
        body: [
          {
            en: 'Nadia Hashimi is a paediatrician in America — born and raised in New York and New Jersey, the daughter of parents who left Afghanistan in the early 1970s, before the wars. She first saw her parents’ country in 2002.',
            fa: 'نادیا هاشمی پزشکی کودکان در امریکاست — زاده و بزرگ‌شدهٔ نیویارک و نیوجرسی، دختر پدر و مادری که در اوایل دههٔ ۱۹۷۰، پیش از جنگ‌ها، افغانستان را ترک کردند. او کشور پدر و مادرش را نخست در ۲۰۰۲ دید.',
            ps: 'نادیا هاشمي په امریکا کې د ماشومانو ډاکټره ده — په نیویارک او نیوجرسي کې زېږېدلې او لویه شوې، د هغو مور او پلار لور چې د ۱۹۷۰ لسیزې په پیل کې، له جګړو مخکې، افغانستان پرېښود. هغې د خپل مور او پلار هېواد لومړی ځل په ۲۰۰۲ کې ولید.',
          },
          {
            en: 'Her debut novel, The Pearl That Broke Its Shell, was published by William Morrow in New York on 6 May 2014. Set in Kabul in 2007, it follows Rahima, a girl dressed as a boy — a bacha posh — and her ancestor Shekiba, who wore the same disguise a century before.',
            fa: 'نخستین رمانش، «مرواریدی که صدفش را شکست»، در ۶ مه ۲۰۱۴ از سوی ویلیام مورو در نیویارک منتشر شد. داستان در کابل ۲۰۰۷ می‌گذرد و رحیمه را دنبال می‌کند، دختری که پسر پوشیده است — بچه‌پوش — و نیای او شکیبا را، که یک سده پیش همان پوشش را پوشید.',
            ps: 'لومړی ناول یې، «هغه ملغلره چې خپله چوپړۍ یې ماته کړه»، د ۲۰۱۴ د مې په ۶مه په نیویارک کې د ویلیم مورو له خوا خپور شو. کیسه په ۲۰۰۷ کابل کې تېرېږي او رحیمه تعقیبوي، هغه نجلۍ چې هلک ګرځېدلې — بچه پوش — او د هغې نیا شکیبا، چې یوه پېړۍ مخکې یې هماغه جامه اغوستې وه.',
          },
        ],
      },
      {
        heading: { en: 'Two shelves of exile', fa: 'دو قفسهٔ تبعید', ps: 'د جلاوطنۍ دوه المارۍ' },
        body: [
          {
            en: 'The two writers never shared a country of residence, a language of composition or a publisher. Rahimi writes from inside the exile of his generation; Hashimi writes from the second generation’s distance — the Afghanistan of family memory, researched and imagined.',
            fa: 'این دو نویسنده هرگز کشور اقامت، زبان نگارش یا ناشری مشترک نداشتند. رحیمی از درون تبعید نسل خودش می‌نویسد؛ هاشمی از فاصلهٔ نسل دوم — افغانستانی از حافظهٔ خانواده، پژوهش‌شده و خیال‌شده.',
            ps: 'دې دوو لیکوالانو هېڅکله د اوسېدو هېواد، د لیکلو ژبه یا خپرونکی ګډ نه درلود. رحیمي د خپل نسل د جلاوطنۍ له دننه لیکي؛ هاشمي د دویم نسل له واټنه — د کورنۍ د حافظې افغانستان، څېړل شوی او انځور شوی.',
          },
          {
            en: 'Together their books mark the moment Afghan stories stopped needing a foreign traveller to carry them out. The carriers now are Afghans — one who left, one who was born away — and the shelves they fill are in Paris and New York.',
            fa: 'با هم کتاب‌هایشان لحظه‌ای را نشانه می‌گذارند که داستان‌های افغان دیگر به مسافر بیگانه نیاز نداشتند تا بیرونشان ببرد. برنده‌ها اکنون افغان‌اند — یکی رفته، یکی دور زاده شده — و قفسه‌هایی که پر می‌کنند در پاریس و نیویارک است.',
            ps: 'په ګډه یې کتابونه هغه شېبه نښه کوي چې افغان کیسې نور بهرني مسافر ته اړتیا نه درلوده چې بهر یې یوسي. وړونکي اوس افغانان دي — یو تللی، یو لرې زېږېدلی — او هغه المارۍ چې ډکوي یې په پاریس او نیویارک کې دي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Atiq Rahimi, born in Kabul in 1962, took refuge in France; his first book, Earth and Ashes (2000), was written in Dari.',
          fa: 'عتیق رحیمی، زادهٔ کابل در ۱۹۶۲، در فرانسه پناه گرفت؛ نخستین کتابش «خاک و خاکستر» (۲۰۰۰) به دری نوشته شده بود.',
          ps: 'عتیق رحیمي، په ۱۹۶۲ کې په کابل کې زېږېدلی، په فرانسه کې پناه وموندله؛ لومړی کتاب یې «خاوره او ایرې» (۲۰۰۰) په دري لیکل شوی و.',
        },
        source: 'Festival de Cannes — artist biography',
      },
      {
        text: {
          en: 'Rahimi’s Syngué Sabour won the Prix Goncourt in 2008; his books have been translated into more than twenty languages.',
          fa: '«سنگ صبور» رحیمی در ۲۰۰۸ جایزهٔ گنکور را برد؛ کتاب‌هایش به بیش از بیست زبان برگردانده شده‌اند.',
          ps: 'د رحیمي «سنګ صبور» په ۲۰۰۸ کې د ګونکور جایزه وګټله؛ کتابونه یې په څه باندې شلو ژبو ژباړل شوي دي.',
        },
        source: 'Festival de Cannes — artist biography',
      },
      {
        text: {
          en: 'Nadia Hashimi, an Afghan-American paediatrician, published her debut, The Pearl That Broke Its Shell, with William Morrow on 6 May 2014.',
          fa: 'نادیا هاشمی، پزشک افغان-امریکایی، نخستین رمانش «مرواریدی که صدفش را شکست» را در ۶ مه ۲۰۱۴ با ویلیام مورو منتشر کرد.',
          ps: 'نادیا هاشمي، افغان-امریکایي ډاکټرې، خپل لومړی ناول «هغه ملغلره چې خپله چوپړۍ یې ماته کړه» د ۲۰۱۴ د مې په ۶مه له ویلیم مورو سره خپور کړ.',
        },
        source: 'HarperCollins (publisher)',
      },
    ],
    sources: [
      { label: 'Festival de Cannes — Atiq Rahimi, artist biography', url: 'https://www.festival-cannes.com/en/p/atiq-rahimi-3/' },
      { label: 'Berlinale — Atiq Rahimi biography (Earth and Ashes, Cannes 2004)', url: 'https://www.berlinale.de/en/festival/profile/biography-detail_15621.html' },
      { label: 'HarperCollins — Nadia Hashimi, author biography' },
    ],
    credits: ['Photo: Atiq Rahimi at the Lire en Poche festival, Gradignan, France, 2024 — ActuaLitté, CC BY-SA 2.0, via Wikimedia Commons.'],
    related: ['khushal-khan', 'rahman-baba', 'one-in-six'],
  },
  {
    slug: 'three-pilgrims',
    sections: [
      {
        heading: { en: 'Faxian and the skull bone', fa: 'فاکسیان و استخوان جمجمه', ps: 'فاشیان او د کوپړۍ هډوکی' },
        body: [
          {
            en: 'Around 400 CE the Chinese monk Faxian reached Nagarahara, in today’s east, and came to Hadda, where the bone relic of the Buddha — a flat bone of the skull — was kept inside a shrine and brought out during the day for public display (Oxford’s Gandhāra research).',
            fa: 'حدود ۴۰۰ میلادی راهب چینی فاکسیان به ناگاراهارا، در شرق امروز، رسید و به هده آمد، جایی که یادگار استخوان بودا — استخوانی پهن از جمجمه — در زیارتگاهی نگهداری می‌شد و روزها برای نمایش همگانی بیرون آورده می‌شد (پژوهش گندهارهٔ آکسفورد).',
            ps: 'شاوخوا ۴۰۰ میلادي چینایي راهب فاشیان ناګاراهارا ته، په ننني ختیځ کې، ورسېد او هډې ته راغی، چېرته چې د بودا د هډوکي یادګار — د کوپړۍ یو هوار هډوکی — په یوه زیارت کې ساتل کېده او د ورځې له خوا د عامه نندارې لپاره راایستل کېده (د آکسفورډ ګندهارا څېړنه).',
          },
          {
            en: 'Hadda was a pilgrimage centre of the Buddhist world: relics of the Buddha’s body and belongings — a tooth, a staff, a robe — were preserved at Nagarahara and drew monks across Asia (the University of Vienna’s Hadda project). Faxian’s notebook is the first of three that describe this land.',
            fa: 'هده مرکز زیارت جهان بودایی بود: یادگارهای تن و وسایل بودا — دندان، عصا، ردا — در ناگاراهارا نگهداری می‌شد و راهبان را از سراسر آسیا می‌کشید (پروژهٔ هدهٔ پوهنتون وین). دفتر فاکسیان نخستین از سه دفتری است که این سرزمین را توصیف می‌کنند.',
            ps: 'هډه د بودایي نړۍ د زیارت مرکز و: د بودا د تن او شیانو یادګارونه — غاښ، امسا، چپنه — په ناګاراهارا کې ساتل کېدل او له ټولې آسیا یې راهبان راکاږل (د وین پوهنتون د هډې پروژه). د فاشیان کتابچه د هغو درېیو لومړۍ ده چې دا خاوره تشریح کوي.',
          },
        ],
      },
      {
        heading: { en: 'Xuanzang measures a giant', fa: 'شوان‌تسانگ غولی را اندازه می‌گیرد', ps: 'شوان‌څانګ یو دیو اندازه کوي' },
        body: [
          {
            en: 'Two centuries later Xuanzang crossed the same land on his journey of 629–645: Balkh’s great monastery, Kapisi’s hundred monasteries, and religious centres at Hadda, Ghazna, Kondoz, Shotorak and Begram that have since been excavated (Encyclopaedia Britannica).',
            fa: 'دو سده بعد شوان‌تسانگ در سفر ۶۲۹–۶۴۵ خود از همان سرزمین گذشت: خانقاه بزرگ بلخ، صد خانقاه کاپیسی، و مراکز دینی هده، غزنه، قندوز، شترک و بگرام که از آن پس کاوش شده‌اند (دانشنامهٔ بریتانیکا).',
            ps: 'دوه پېړۍ وروسته شوان‌څانګ په خپل ۶۲۹–۶۴۵ سفر کې له هماغې خاورې تېر شو: د بلخ لوی خانقاه، د کاپیسي سل خانقاوې، او د هډې، غزني، کندوز، شترک او بګرام دیني مرکزونه چې له هغه وروسته کېندل شوي دي (بریتانیکا پوهنغونډ).',
          },
          {
            en: 'At Bamiyan he wrote the valley’s most famous measurement, in his own words: a stone figure of Buddha standing “in height 140 or 150 feet,” dazzling with gold, and to the east a reclining Buddha in a convent — with ten convents and about a thousand priests in the valley.',
            fa: 'در بامیان مشهورترین اندازهٔ دره را به واژه‌های خودش نوشت: پیکره‌ای سنگی از بودا ایستاده «به بلندی ۱۴۰ یا ۱۵۰ فوت»، درخشان از طلا، و در شرق بودایی خفته در خانقاهی — با ده خانقاه و حدود هزار کاهن در دره.',
            ps: 'په بامیان کې یې د درې تر ټولو مشهور اندازه په خپلو خبرو ولیکله: د بودا یوه ډبرینه څېره ولاړه «۱۴۰ یا ۱۵۰ فوټه لوړه»، په سرو زرو ځلېدونکې، او ختیځ ته یو څملاستلی بودا په یوه خانقاه کې — په دره کې له لسو خانقاوو او شاوخوا زرو کاهنانو سره.',
          },
        ],
      },
      {
        heading: { en: 'Hyecho, the Korean witness', fa: 'هیه‌چو، شاهد کره‌ای', ps: 'هيه‌چو، کوریایي شاهد' },
        body: [
          {
            en: 'In 721 the Korean monk Hyecho walked in. His journal (the University of Michigan’s Hyecho project) remembers Bamiyan’s snow and cold, a king, chiefs and commoners who “all greatly revere the Three Jewels,” and monasteries where both Mahayana and Hinayana were practised.',
            fa: 'در ۷۲۱ راهب کره‌ای هیه‌چو گام نهاد. دفترش (پروژهٔ هیه‌چوی پوهنتون میشیگان) برف و سرمای بامیان را به یاد دارد، پادشاه و رئیسان و مردمی که «همه سه گوهر را بسیار بزرگ می‌دارند»، و خانقاه‌هایی که هر دو راه ماهایانا و هینایانا در آن‌ها روان بود.',
            ps: 'په ۷۲۱ کې کوریایي راهب هيه‌چو ګام کېښود. د هغه ژورنال (د میشیګان پوهنتون د هيه‌چو پروژه) د بامیان واوره او یخني یادوي، یو پاچا، مشران او ولس چې «ټول درې ګوهرونه ډېر درنوي»، او خانقاوې چې دواړه ماهایانا او هینایانا پکې روان وو.',
          },
          {
            en: 'His memoir survived by chance: it was found by Paul Pelliot in the Library Cave at Dunhuang in 1908. It is the last of the three notebooks — and its evidence that Buddhism was still thriving in this land well into the eighth century (UNESCO).',
            fa: 'یادداشت‌هایش به تصادف ماند: پل پلیو آن را در ۱۹۰۸ در غار کتابخانهٔ دونهوانگ یافت. این واپسین از سه دفتر است — و گواهش که بودایی‌گری تا سدهٔ هشتم نیز در این سرزمین زنده بود (یونسکو).',
            ps: 'د هغه یادښتونه په تصادف پاتې شول: پال پېلیو هغه په ۱۹۰۸ کې د دونهوانګ په کتابتون غار کې وموند. دا د درېیو کتابچو وروستۍ ده — او شاهدي یې چې بودایي دین تر اتمې پېړۍ پورې هم په دې خاوره کې ژوندی و (یونسکو).',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Faxian (c. 400 CE) records the Buddha’s skull-bone relic displayed daily at Hadda.',
          fa: 'فاکسیان (حدود ۴۰۰ میلادی) یادگار استخوان جمجمهٔ بودا را ثبت می‌کند که هر روز در هده نمایش داده می‌شد.',
          ps: 'فاشیان (شاوخوا ۴۰۰ میلادي) د بودا د کوپړۍ هډوکي یادګار ثبتوي چې هره ورځ په هډه کې ښودل کېده.',
        },
        source: 'Oxford University — Gandhāra Connections',
      },
      {
        text: {
          en: 'Xuanzang measured Bamiyan’s standing Buddha at 140–150 feet and counted ten convents and about 1,000 priests.',
          fa: 'شوان‌تسانگ بودای ایستادهٔ بامیان را ۱۴۰ تا ۱۵۰ فوت اندازه گرفت و ده خانقاه و حدود ۱٬۰۰۰ کاهن شمرد.',
          ps: 'شوان‌څانګ د بامیان ولاړ بودا ۱۴۰ تر ۱۵۰ فوټو اندازه کړ او لس خانقاوې او شاوخوا ۱٬۰۰۰ کاهنان یې وشمېرل.',
        },
        source: 'Xuanzang — Travels in the Western Regions',
      },
      {
        text: {
          en: 'Hyecho’s 721 memoir of Bamiyan was rediscovered in the Dunhuang Library Cave in 1908.',
          fa: 'یادداشت ۷۲۱ هیه‌چو از بامیان در ۱۹۰۸ در غار کتابخانهٔ دونهوانگ دوباره یافت شد.',
          ps: 'د هيه‌چو د ۷۲۱ کال د بامیان یادښت په ۱۹۰۸ کې د دونهوانګ په کتابتون غار کې بیا وموندل شو.',
        },
        source: 'University of Michigan — Hyecho’s Journey',
      },
    ],
    sources: [
      { label: 'Oxford University (CARC) — “Problems of Chronology in Gandhāran Art”: Faxian at Hadda', url: 'https://www.carc.ox.ac.uk/PublicFiles/media/Problems%20of%20chron%20indiv%20chapters/Rienjang.pdf' },
      { label: 'University of Michigan — Hyecho’s Journey: Bamiyan', url: 'https://hyecho-buddhist-pilgrim.asian.lsa.umich.edu/bamiyan.php' },
      { label: 'UNESCO World Heritage Centre — Hyecho at Bamiyan', url: 'https://WHC.UNESCO.ORG/en/news/1098' },
    ],
    credits: ['Photo: the Bamiyan cliff and the great Buddha’s empty niche above the town — Roland Lin, CC BY-SA 3.0 IGO, via Wikimedia Commons.'],
    related: ['bamiyan-cave-murals', 'lampaka-kingdom', 'ibn-battuta-and-marco-polo'],
  },
  {
    slug: 'ibn-battuta-and-marco-polo',
    sections: [
      {
        heading: { en: 'Ibn Battuta names the mountains', fa: 'ابن بطوطه کوه‌ها را نام می‌دهد', ps: 'ابن بطوطه غرونه نوموي' },
        body: [
          {
            en: 'In 1333 the Moroccan traveller Ibn Battuta crossed Khwarizm and Bokhara, came through Khorasan and Kabul, and went over the Hindu Kush — the name’s first occurrence in print is his (Encyclopaedia Britannica, 1911). He reached the Indus, by his own statement, in September 1333.',
            fa: 'در ۱۳۳۳ مسافر مراکشی ابن بطوطه از خوارزم و بخارا گذشت، از خراسان و کابل آمد و از هندوکش عبور کرد — نخستین کاربرد این نام در چاپ از اوست (دانشنامهٔ بریتانیکا، ۱۹۱۱). به گفتهٔ خودش، در سپتامبر ۱۳۳۳ به سند رسید.',
            ps: 'په ۱۳۳۳ کې مراکشي مسافر ابن بطوطه له خوارزم او بخارا تېر شو، له خراسان او کابله راغی او له هندوکش واوښت — په چاپ کې د دې نوم لومړۍ کارونه د هغه ده (بریتانیکا پوهنغونډ، ۱۹۱۱). د هغه په خپله وینا، د ۱۳۳۳ په سپټمبر کې سند ته ورسېد.',
          },
          {
            en: 'His Kabul is a traveller’s snapshot, quoted as his and not as census: “Kabul was in former times a great city, and on its site there is now a village inhabited by a tribe of Persians called al-Afghan.” And of the pass: a mountain “called Hindukush, which means ‘the slayer of the Hindus.’”',
            fa: 'کابل او تصویری مسافرانه است، به نقل از خودش و نه سرشماری: «کابل در روزگاران پیش شهری بزرگ بود، و بر جایش اکنون روستایی است که قبیله‌ای از پارسیان به نام افغان در آن نشسته‌اند.» و از گردنه: کوهی «به نام هندوکش، یعنی کشندهٔ هندوان».',
            ps: 'د هغه کابل د یوه مسافر انځور دی، د هغه په حواله او نه د سرشمارۍ په توګه: «کابل په پخوانیو وختونو کې لوی ښار و، او پر ځای یې اوس یو کلی دی چې د افغان په نوم د پارسیانو یوه قبیله پکې اوسېږي.» او د غاښي په اړه: یو غر «هندوکش نومېږي، یعني د هندوانو وژونکی».',
          },
        ],
      },
      {
        heading: { en: 'Marco Polo rides the high road', fa: 'مارکو پولو راه بلند را می‌پیماید', ps: 'مارکو پولو لوړه لار وهي' },
        body: [
          {
            en: 'A generation earlier, Marco Polo took the other road. From Badakhshan he travelled twelve days up a river valley to Wakhan, then three days climbing north-east “through mountains all the time, climbing so high that this is said to be the highest place in the world” (his Travels, as quoted in the WCS Wakhan survey).',
            fa: 'یک نسل پیش‌تر، مارکو پولو راه دیگر را گرفت. از بدخشان دوازده روز در درهٔ رودی بالا رفت تا واخان، بعد سه روز شمال‌شرق بالا رفت «همه‌راه در کوه‌ها، چنان بلند که گفته می‌شود بلندترین جای جهان است» (سفرهای او، به نقل از بررسی واخان WCS).',
            ps: 'یو نسل مخکې مارکو پولو بله لار ونیوه. له بدخشانه دولس ورځې د یوه سیند په دره کې پورته لاړ تر واخانه، بیا درې ورځې شمال‌ختیځ وخوت «ټوله لار په غرونو کې، دومره لوړ چې ویل کېږي دا د نړۍ تر ټولو لوړ ځای دی» (د هغه سفرونه، د WCS د واخان په سروې کې راخیستل شوي).',
          },
          {
            en: 'He praised what he found: “Here is the best pasturage in the world; for a lean beast grows fat in ten days… There are great quantities of wild sheep of huge size. Their horns grow as much as six palms in length.”',
            fa: 'آنچه یافت ستود: «این‌جا بهترین چراگاه جهان است؛ که حیوان لاغر در ده روز چاق می‌شود… گوسفندان وحشی بسیار بزرگی هست. شاخ‌هاشان تا شش کف دست می‌رسد.»',
            ps: 'هغه څه چې وموندل وستایل: «دلته د نړۍ تر ټولو ښه څړځای دی؛ ځکه ډنګر څاروی په لسو ورځو کې غوړېږي… ډېر لوی وحشي پسونه شته. ښکرونه یې تر شپږو ورغوو پورې رسېږي.»',
          },
        ],
      },
      {
        heading: { en: 'A sheep carries his name', fa: 'گوسفندی نام او را می‌برد', ps: 'یو پسه د هغه نوم وړي' },
        body: [
          {
            en: 'The great sheep of Wakhan entered science in 1841, when the zoologist Edward Blyth described it as Ovis ammon polii — the Marco Polo sheep, named for the traveller because his book had described the animal five and a half centuries before.',
            fa: 'گوسفند بزرگ واخان در ۱۸۴۱ وارد علم شد، وقتی جانورشناس ادوارد بلایت آن را اویس آمون پولیی توصیف کرد — گوسفند مارکو پولو، نام‌گرفته از مسافر، چون کتابش پنج سده و نیم پیش‌تر آن حیوان را توصیف کرده بود.',
            ps: 'د واخان لوی پسه په ۱۸۴۱ کې علم ته ننوت، کله چې ژوپوه اډوارډ بلایت هغه اویس امون پوليي تشریح کړ — د مارکو پولو پسه، د مسافر په نوم نومول شوی، ځکه د هغه کتاب پنځه نیمې پېړۍ مخکې هغه څاروی تشریح کړی و.',
          },
          {
            en: 'The two men never met, and read different centuries of the same mountains: a Moroccan scholar-judge travelling south toward India, a Venetian merchant travelling east toward China. Afghanistan was the corridor both had to cross — and both wrote it down.',
            fa: 'این دو مرد هرگز دیدار نکردند، و سده‌های متفاوتی از همان کوه‌ها را خواندند: دانشمند-قاضی مراکشی که جنوب سوی هند می‌رفت، بازرگان ونیزی که شرق سوی چین می‌رفت. افغانستان دهلیزی بود که هر دو باید می‌گذشتند — و هر دو آن را نوشتند.',
            ps: 'دې دوو سړیو هېڅکله ونه لیدل، او د هماغو غرونو بېلابېلې پېړۍ یې ولوستې: یو مراکشي عالم-قاضي چې سوېل لور هند ته تله، یو وېنیسي سوداګر چې ختیځ لور چین ته تله. افغانستان هغه دهلېز و چې دواړه باید ترې تېر شوي وای — او دواړو ولیکه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Ibn Battuta reached the Indus in September 1333, after crossing Kabul and the Hindu Kush.',
          fa: 'ابن بطوطه در سپتامبر ۱۳۳۳، پس از گذشتن از کابل و هندوکش، به سند رسید.',
          ps: 'ابن بطوطه د ۱۳۳۳ په سپټمبر کې، له کابل او هندوکش له تېرېدو وروسته، سند ته ورسېد.',
        },
        source: 'Encyclopaedia Britannica (11th edition, 1911)',
      },
      {
        text: {
          en: 'Marco Polo described Wakhan’s pastures and its giant wild sheep in his Travels.',
          fa: 'مارکو پولو چراگاه‌های واخان و گوسفندان وحشی غول‌پیکرش را در سفرهایش توصیف کرد.',
          ps: 'مارکو پولو د واخان څړځایونه او لوی وحشي پسونه په خپلو سفرونو کې تشریح کړل.',
        },
        source: 'WCS — Wakhan survey report (2006)',
      },
      {
        text: {
          en: 'The Marco Polo sheep, Ovis ammon polii, was described by Edward Blyth in 1841 and named for Polo’s account.',
          fa: 'گوسفند مارکو پولو، اویس آمون پولیی، در ۱۸۴۱ از سوی ادوارد بلایت توصیف شد و به حساب پولو نام گرفت.',
          ps: 'د مارکو پولو پسه، اویس امون پوليي، په ۱۸۴۱ کې د اډوارډ بلایت له خوا تشریح شو او د پولو د حساب په نوم ونومول شو.',
        },
        source: 'Species description — Blyth, 1841',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica (11th ed., 1911) — “Ibn Batuta”', url: 'https://beta.studylight.org/encyclopedias/eng/bri/i/ibn-batuta.html' },
      { label: 'WCS/USAID — “Status of Large Mammals in Proposed Big Pamir Wildlife Reserve, Wakhan” (2006), quoting Polo', url: 'https://test.linneenne-lyon.org/api/articles/file/10912.pdf' },
      { label: 'The Travels of Ibn Battuta — Kabul and Hindu Kush excerpt (Gibb translation tradition)', url: 'https://kalampedia.org/2021/08/28/what-ibn-battutah-saw-in-afghanistan-pakistan-and-india/' },
    ],
    credits: ['Photo: a Marco Polo sheep ram on the snow — Fábio Olmos, CC BY 4.0, via Wikimedia Commons.'],
    related: ['three-pilgrims', 'wakhan-corridor', 'robert-byron'],
  },
  {
    slug: 'robert-byron',
    sections: [
      {
        heading: { en: '1933: hunting Timurid towers', fa: '۱۹۳۳: در پی برج‌های تیموری', ps: '۱۹۳۳: د تیموري برجونو په لټه' },
        body: [
          {
            en: 'In 1933 the young English art historian Robert Byron set out with Christopher Sykes on a ten-month journey to Iran and Afghanistan. In those two countries, his publisher records, he found the subject round which he forged his style of modern travel writing.',
            fa: 'در ۱۹۳۳ مورخ جوان هنر انگلیسی رابرت بایرن با کریستوفر سایکس سفری ده‌ماهه به ایران و افغانستان آغاز کرد. در آن دو کشور، ناشرش ثبت می‌کند، او موضوعی را یافت که گرد آن سبک سفرنامه‌نویسی مدرنش را ساخت.',
            ps: 'په ۱۹۳۳ کې ځوان انګلیسي هنر تاریخپوه رابرټ بایرن له کریسټوفر سایکس سره ایران او افغانستان ته لس میاشتنی سفر پیل کړ. په هغو دوو هېوادونو کې، خپرونکی یې ثبتوي، هغه هغه موضوع ومونده چې پر چاپېر یې خپل د نوي سفرلیک سبک جوړ کړ.',
          },
          {
            en: 'The quarry was architecture — above all the Timurid buildings of Herat, which Byron measured, praised and mourned in the same breath. The diary he kept became a baseline record: some of what he described has since been damaged or lost.',
            fa: 'شکار، معماری بود — بیش از همه ساختمان‌های تیموری هرات، که بایرن در یک نفس اندازه گرفت، ستود و بر آن‌ها سوگواری کرد. دفتری که نگه داشت سندی پایه شد: برخی از آنچه توصیف کرد از آن پس آسیب دیده یا از دست رفته است.',
            ps: 'ښکار معماري وه — تر ټولو ډېر د هرات تیموري ودانۍ، چې بایرن په یوه ساه اندازه کړې، وستایلې او پرې وژړېد. هغه یادښت چې وساته بنسټیز سند شو: ځینې هغه څه چې تشریح کړل یې له هغه وروسته زیانمن شوي یا ورک شوي دي.',
          },
        ],
      },
      {
        heading: { en: 'The northern road', fa: 'راه شمال', ps: 'شمالي لار' },
        body: [
          {
            en: 'His Afghan itinerary, from the book’s own table of contents, runs like a caravan route: Herat · Karokh · Kala Nao · Laman · Bala Murghab · Maimena · Andkhoi · Mazar-i-Sherif · Kunduz · Khanabad.',
            fa: 'مسیر افغانش، از فهرست خود کتاب، چون راه کاروانی می‌دود: هرات · کاروخ · قلعه‌نو · لامان · بالامرغاب · میمنه · اندخوی · مزار شریف · قندوز · خان‌آباد.',
            ps: 'د هغه افغان مسیر، د کتاب له خپل فهرسته، د کاروان لارې غوندې ځغلي: هرات · کاروخ · قلعه‌نو · لامان · بالامرغاب · میمنه · اندخوی · مزار شریف · کندوز · خان‌آباد.',
          },
          {
            en: 'Few Englishmen had driven that country. Byron’s eye was exact and his judgements were sharp — he came to grade buildings, and Herat’s minarets passed with the highest marks he gave anywhere.',
            fa: 'کمتر انگلیسی آن سرزمین را رانده بود. چشم بایرن دقیق بود و داوری‌هایش تیز — آمده بود ساختمان‌ها را درجه دهد، و مناره‌های هرات با بلندترین نمره‌هایی که هر جا داد گذشتند.',
            ps: 'لږو انګلیسانو هغه خاوره چلولې وه. د بایرن سترګه کره وه او قضاوتونه یې تېز وو — هغه راغلی و ودانۍ درجه کړي، او د هرات منارونه په تر ټولو لوړو نمرو تېر شول چې هغه هر چېرې ورکړې.',
          },
        ],
      },
      {
        heading: { en: 'Bamian to Ghazni, and the book', fa: 'از بامیان تا غزنی، و کتاب', ps: 'له بامیانه تر غزني، او کتاب' },
        body: [
          {
            en: 'The diary closes its Afghan arc through Bamian, the Shibar pass, Charikar, Kabul and Ghazni, and out toward Peshawar — the same road the pilgrims and Polo had walked, now done by motor car.',
            fa: 'دفتر، کمان افغانش را از بامیان، گردنهٔ شیبر، چاریکار، کابل و غزنی می‌بندد و سوی پیشاور بیرون می‌رود — همان راهی که زائران و پولو پیاده رفته بودند، اکنون با موتر.',
            ps: 'یادښت خپل افغان کمان له بامیان، شیبر غاښي، چاریکار، کابل او غزني تړي او پېښور لور وځي — هماغه لار چې زیارت کوونکو او پولو پلي وهلې وه، اوس په موټر.',
          },
          {
            en: 'The Road to Oxiana was published in 1937. Travel writers still measure themselves against it — and for this library it is a time capsule: Afghanistan’s monuments as one exact eye saw them in 1933–34.',
            fa: '«راه اکسیانا» در ۱۹۳۷ منتشر شد. سفرنامه‌نویسان هنوز خود را با آن می‌سنجند — و برای این کتابخانه کپسول زمان است: بناهای افغانستان چنان‌که یک چشم دقیق در ۱۹۳۳–۳۴ دید.',
            ps: '«د اکسیانا لار» په ۱۹۳۷ کې خپور شو. سفرلیک لیکوالان لا هم ځان پرې تولوي — او دې کتابتون ته د وخت کپسول دی: د افغانستان بناوې لکه څنګه چې یوې کره سترګې په ۱۹۳۳–۳۴ کې ولیدې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Byron’s journey to Iran and Afghanistan with Christopher Sykes lasted ten months, in 1933–34.',
          fa: 'سفر بایرن به ایران و افغانستان با کریستوفر سایکس ده ماه کشید، در ۱۹۳۳–۳۴.',
          ps: 'د بایرن سفر ایران او افغانستان ته له کریسټوفر سایکس سره لس میاشتې ونیوې، په ۱۹۳۳–۳۴ کې.',
        },
        source: 'The Road to Oxiana — publisher’s record',
      },
      {
        text: {
          en: 'The Road to Oxiana was first published in 1937.',
          fa: '«راه اکسیانا» نخست در ۱۹۳۷ منتشر شد.',
          ps: '«د اکسیانا لار» لومړی په ۱۹۳۷ کې خپور شو.',
        },
        source: 'The Road to Oxiana — publisher’s record',
      },
      {
        text: {
          en: 'His Afghan route ran from Herat across the north to Mazar-i-Sharif and Kunduz, then Bamian, Kabul and Ghazni.',
          fa: 'مسیر افغان او از هرات در سراسر شمال تا مزار شریف و قندوز رفت، بعد بامیان، کابل و غزنی.',
          ps: 'د هغه افغان مسیر له هراته د شمال په اوږدو کې تر مزار شریف او کندوزه لاړ، بیا بامیان، کابل او غزني.',
        },
        source: 'The Road to Oxiana — table of contents',
      },
    ],
    sources: [
      { label: 'The Road to Oxiana — publisher’s/Google Books edition record', url: 'https://books.google.com/books?id=xo-MDAAAQBAJ' },
      { label: 'The Road to Oxiana — table of contents (Ingram, via Miami University)', url: 'https://campusstore.miamioh.edu/road-oxiana-revised-byron-robert-stewart/bk/9780195325607' },
    ],
    credits: ['Photo: the Musalla minarets of Herat from the road — Koldo Hormaza, CC BY-SA 2.0, via Wikimedia Commons.'],
    related: ['ibn-battuta-and-marco-polo', 'maillart-and-schwarzenbach', 'newby-and-thesiger'],
  },
  {
    slug: 'maillart-and-schwarzenbach',
    sections: [
      {
        heading: { en: 'June 1939: two writers, one Ford', fa: 'ژوئن ۱۹۳۹: دو نویسنده، یک فورد', ps: 'جون ۱۹۳۹: دوه لیکوالې، یو فورډ' },
        body: [
          {
            en: 'In the summer of 1939 the Swiss writer and photographer Ella Maillart drove from Geneva to Kabul in a brand-new Ford. Travelling with her was her friend and fellow writer Annemarie Schwarzenbach (the Photo Elysée exhibition record, via e-flux).',
            fa: 'در تابستان ۱۹۳۹ نویسنده و عکاس سوئیسی الا مایار با یک فورد نوساز از ژنو تا کابل راند. همراهش دوست و همکار نویسنده‌اش آنه‌ماری شوارتسنباخ بود (سند نمایشگاه فوتو الیزه، از راه ای-فلاکس).',
            ps: 'د ۱۹۳۹ په اوړي کې سویسي لیکواله او انځورګره اېلا مایار په یوه نوي فورډ کې له ژنوه تر کابله وچلوله. ملګرې یې د هغې ملګرې او لیکواله انماري شوارڅنباخ وه (د فوټو اېلیزې نندارتون سند، د ای-فلکس له لارې).',
          },
          {
            en: 'They set out from the Engadine heading for Kabul — via Istanbul, Trabzon and Tehran — weeks before the world war began (Crossroads, a journal of English studies). Two women, alone, driving to Afghanistan in 1939.',
            fa: 'از انگادین سوی کابل راه افتادند — از استانبول، ترابزون و تهران — هفته‌ها پیش از آغاز جنگ جهانی (کراس‌رودز، مجلهٔ مطالعات انگلیسی). دو زن، تنها، در ۱۹۳۹ سوی افغانستان می‌راندند.',
            ps: 'له انګاډین څخه د کابل لور روانې شوې — له استانبول، ترابزون او تهرانه — اونۍ مخکې تر دې چې نړیواله جګړه پیل شي (کراسروډز، د انګلیسي مطالعاتو مجله). دوه ښځې، یوازې، په ۱۹۳۹ کې افغانستان ته چلول.',
          },
        ],
      },
      {
        heading: { en: 'The northern route', fa: 'راه شمال', ps: 'شمالي لار' },
        body: [
          {
            en: 'Inside Afghanistan they took the northern route from Herat to Kabul — the hard way, over the mountains, in a small car (the travellers’ biographical record; the memoirs themselves are the anchor).',
            fa: 'درون افغانستان راه شمال را از هرات تا کابل گرفتند — راه سخت، بر کوه‌ها، با یک موتر کوچک (سند زندگی‌نامهٔ مسافران؛ خود خاطرات لنگر است).',
            ps: 'د افغانستان دننه یې شمالي لار له هراته تر کابله ونیوه — سخته لار، پر غرونو، په یوه کوچني موټر کې (د مسافرو ژوندلیک سند؛ خپل یادښتونه لنګر دي).',
          },
          {
            en: 'They were in Kabul when World War II broke out in September 1939. There, in a capital suddenly cut off from Europe, the two travellers parted — each to write the journey her own way.',
            fa: 'وقتی جنگ جهانی دوم در سپتامبر ۱۹۳۹ آغاز شد، در کابل بودند. آن‌جا، در پایتختی که ناگهان از اروپا بریده بود، دو مسافر از هم جدا شدند — هر یک تا سفر را به شیوهٔ خود بنویسد.',
            ps: 'کله چې دویمه نړیواله جګړه د ۱۹۳۹ په سپټمبر کې پیل شوه، په کابل کې وې. هلته، په یوه پلازمېنه کې چې ناڅاپه له اروپا پرې شوې وه، دوه مسافرې بېلې شوې — هره یوه چې سفر په خپله طریقه ولیکي.',
          },
        ],
      },
      {
        heading: { en: 'Two books, one journey', fa: 'دو کتاب، یک سفر', ps: 'دوه کتابونه، یو سفر' },
        body: [
          {
            en: 'Maillart’s account, The Cruel Way, appeared in 1947. Schwarzenbach’s account, All the Roads Are Open, was published in 2008 — the same roads, written twice, sixty years apart (e-flux).',
            fa: 'روایت مایار، «راه بی‌رحم»، در ۱۹۴۷ درآمد. روایت شوارتسنباخ، «همهٔ راه‌ها باز است»، در ۲۰۰۸ منتشر شد — همان راه‌ها، دو بار نوشته‌شده، با شصت سال فاصله (ای-فلاکس).',
            ps: 'د مایار روایت، «بې رحمه لار»، په ۱۹۴۷ کې راووت. د شوارڅنباخ روایت، «ټولې لارې پرانیستې دي»، په ۲۰۰۸ کې خپور شو — هماغه لارې، دوه ځله لیکل شوې، شپېته کاله واټن (ای-فلکس).',
          },
          {
            en: 'The journey’s paper trail is honoured at the highest level: Maillart’s archives — including her Afghan photographs — and Schwarzenbach’s archives have both been added to UNESCO’s Memory of the World register.',
            fa: 'رد کاغذی سفر در بلندترین سطح گرامی داشته شده است: بایگانی مایار — با عکس‌های افغانش — و بایگانی شوارتسنباخ هر دو به فهرست حافظهٔ جهانی یونسکو افزوده شده‌اند.',
            ps: 'د سفر کاغذي نښه په لوړه کچه ستایل شوې ده: د مایار آرشیف — د هغې له افغان انځورونو سره — او د شوارڅنباخ آرشیف دواړه د یونسکو د نړۍ حافظې نوملړ ته ورزیات شوي دي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Maillart and Schwarzenbach drove from Geneva to Kabul in a Ford in the summer of 1939.',
          fa: 'مایار و شوارتسنباخ در تابستان ۱۹۳۹ با یک فورد از ژنو تا کابل راندند.',
          ps: 'مایار او شوارڅنباخ د ۱۹۳۹ په اوړي کې په یوه فورډ کې له ژنوه تر کابله وچلوله.',
        },
        source: 'e-flux — Photo Elysée exhibition record',
      },
      {
        text: {
          en: 'In Afghanistan they took the northern route from Herat to Kabul, and were in Kabul when the Second World War broke out.',
          fa: 'در افغانستان راه شمال را از هرات تا کابل گرفتند و وقتی جنگ جهانی دوم آغاز شد در کابل بودند.',
          ps: 'په افغانستان کې یې شمالي لار له هراته تر کابله ونیوه او کله چې دویمه نړیواله جګړه پیل شوه په کابل کې وې.',
        },
        source: 'Maillart & Schwarzenbach — biographical record',
      },
      {
        text: {
          en: 'The Cruel Way (1947) and All the Roads Are Open (2008) are the journey’s two books; both writers’ archives sit on UNESCO’s Memory of the World register.',
          fa: '«راه بی‌رحم» (۱۹۴۷) و «همهٔ راه‌ها باز است» (۲۰۰۸) دو کتاب این سفرند؛ بایگانی هر دو نویسنده در فهرست حافظهٔ جهانی یونسکو است.',
          ps: '«بې رحمه لار» (۱۹۴۷) او «ټولې لارې پرانیستې دي» (۲۰۰۸) د سفر دوه کتابونه دي؛ د دواړو لیکوالو آرشیفونه د یونسکو د نړۍ حافظې په نوملړ کې دي.',
        },
        source: 'e-flux — Photo Elysée exhibition record',
      },
    ],
    sources: [
      { label: 'e-flux — Ella Maillart’s photographic récits (Photo Elysée exhibition)', url: 'https://www.e-flux.com/criticism/6782474/ella-maillart-s-r-cits-photographiques' },
      { label: 'Crossroads: A Journal of English Studies 39 (2022) — the 1939 journey', url: 'https://czasopisma.filologia.uwb.edu.pl/index.php/c/en/article/download/1956/1492/2798' },
    ],
    credits: ['Photo: Herat’s citadel, Qala Ikhtiyaruddin — the gate of the northern route — Darafsh, public domain, via Wikimedia Commons.'],
    related: ['robert-byron', 'newby-and-thesiger', 'rory-stewart'],
  },
  {
    slug: 'newby-and-thesiger',
    sections: [
      {
        heading: { en: 'The cable', fa: 'تلگرام', ps: 'ټلګرام' },
        body: [
          {
            en: 'In 1956 Eric Newby was earning an improbable living in the chaotic family business of London haute couture. Pining for adventure, he sent his friend Hugh Carless the now-famous cable — CAN YOU TRAVEL NURISTAN JUNE? — and set a legendary journey in motion (HarperCollins).',
            fa: 'در ۱۹۵۶ اریک نیوبی در کسب‌وکار خانوادگی آشفتهٔ مد بلند لندن زندگی ناممکنی می‌گذراند. تشنهٔ ماجراجویی، به دوستش هیو کارلس آن تلگرام مشهور را فرستاد — می‌توانی ژوئن به نورستان سفر کنی؟ — و سفری افسانه‌ای را به راه انداخت (هارپرکالینز).',
            ps: 'په ۱۹۵۶ کې اېریک نیوبي د لندن د لوړې فېشن په ګډوډه کورنۍ سوداګرۍ کې ناممکن ژوند کاوه. ماجراجویۍ ته تږي، خپل ملګري هیو کارلس ته یې هغه مشهور ټلګرام ولېږه — جون کې نورستان ته سفر کولی شې؟ — او یو افسانوي سفر یې روان کړ (هارپرکالینز).',
          },
          {
            en: 'With almost no mountaineering behind them, the two went anyway: up the Panjshir valley and into the Hindu Kush, attempting Mir Samir — the amateur’s expedition, told ever since as the funniest in the mountains’ literature.',
            fa: 'با تقریباً هیچ کوهنوردی پشت سر، این دو با این همه رفتند: درهٔ پنجشیر بالا و به هندوکش، در تلاش میر سمیر — سفر آماتور، که از آن پس خنده‌دارترین سفر ادبیات کوه خوانده شده است.',
            ps: 'له نږدې هېڅ غرختنې شاته سره، دواړه بیا هم لاړل: د پنجشېر دره پورته او هندوکش ته، د میر سمیر په هڅه — د شوقي سفر، چې له هغه راهیسې د غرونو په ادب کې تر ټولو خندوونکی بلل شوی.',
          },
        ],
      },
      {
        heading: { en: 'The meeting in the wilds', fa: 'دیدار در وحش', ps: 'په ځنګلونو کې لیدنه' },
        body: [
          {
            en: 'Deep in the mountains, Newby’s party ran into Wilfred Thesiger. Newby’s words for him became famous: “a great, long-striding crag of a man… forty-five years old and as hard as nails” — the meeting, a contemporary wrote, of the two extremes of English traveller (The National).',
            fa: 'در ژرفای کوه‌ها، گروه نیوبی به ویلفرد تسیجر برخورد. واژه‌های نیوبی برای او مشهور شد: «مردی چون صخره‌ای بزرگ و بلندگام… چهل‌وپنج‌ساله و سخت چون میخ» — دیدار، به نوشتهٔ یک هم‌عصر، دو قطب مسافر انگلیسی (نشنال).',
            ps: 'د غرونو په ژورو کې د نیوبي ډله له ویلفرېډ تېسیجر سره مخامخ شوه. د نیوبي خبرې ورته مشهورې شوې: «یو لوی، اوږد ګام اخیستونکی ډبرین سړی… پنځه څلوېښت کلن او د مېخ غوندې کلک» — لیدنه، د یوه هم‌عصر په لیک، د انګلیسي مسافر د دوو قطبونو (نشنل).',
          },
          {
            en: 'Thesiger had come the other way: after leaving the Iraqi marshes in 1956 he headed for Kabul and mounted an expedition to Nuristan, and in the early 1960s he made an extensive trip through the region and revisited Nuristan (the New York Times obituary reporting).',
            fa: 'تسیجر از راه دیگر آمده بود: پس از ترک باتلاق‌های عراق در ۱۹۵۶ سوی کابل رفت و سفری به نورستان برپا کرد، و در اوایل دههٔ ۱۹۶۰ سفری گسترده در منطقه کرد و دوباره به نورستان آمد (گزارش آگهی ترحیم نیویارک تایمز).',
            ps: 'تېسیجر له بلې لارې راغلی و: په ۱۹۵۶ کې د عراق له جبړو له پرېښودو وروسته کابل ته لاړ او نورستان ته یې سفر جوړ کړ، او د ۱۹۶۰ لسیزې په پیل کې یې په سیمه کې پراخ سفر وکړ او بیا نورستان ته راغی (د نیویارک ټایمز د مړینې رپوټ).',
          },
        ],
      },
      {
        heading: { en: 'Two books, two Englands', fa: 'دو کتاب، دو انگلستان', ps: 'دوه کتابونه، دوه انګلستانونه' },
        body: [
          {
            en: 'Newby’s book, A Short Walk in the Hindu Kush, was first published by Secker & Warburg in 1958 and became a classic — the amateur’s account, all appetite and accident.',
            fa: 'کتاب نیوبی، «پیاده‌روی کوتاه در هندوکش»، نخست در ۱۹۵۸ از سوی سکر و واربورگ منتشر شد و کلاسیک شد — روایت آماتور، همه اشتیاق و تصادف.',
            ps: 'د نیوبي کتاب، «په هندوکش کې لنډ پلی سفر»، لومړی په ۱۹۵۸ کې د سېکر او واربورګ له خوا خپور شو او کلاسیک شو — د شوقي روایت، ټول اشتیاق او تصادف.',
          },
          {
            en: 'Thesiger’s Afghan journeys live inside Among the Mountains (1998) — edited journals of his travels through the mountains of Afghanistan, Pakistan and Kurdistan between 1952 and 1965. He wrote no standalone book about Afghanistan, and this library does not invent one; his 38,000 negatives were donated to the Pitt Rivers Museum in Oxford.',
            fa: 'سفرهای افغان تسیجر درون «میان کوه‌ها» (۱۹۹۸) زندگی می‌کنند — دفترهای ویراستهٔ سفرهایش در کوه‌های افغانستان، پاکستان و کردستان میان ۱۹۵۲ و ۱۹۶۵. او کتاب مستقلی دربارهٔ افغانستان ننوشت، و این کتابخانه یکی اختراع نمی‌کند؛ ۳۸٬۰۰۰ نگاتیوش به موزیم پیت ریورز در آکسفورد داده شد.',
            ps: 'د تېسیجر افغان سفرونه د «غرونو په منځ کې» (۱۹۹۸) دننه ژوند کوي — د ۱۹۵۲ او ۱۹۶۵ ترمنځ د افغانستان، پاکستان او کردستان په غرونو کې د هغه د سفرونو سم شوي ژورنالونه. هغه د افغانستان په اړه خپلواک کتاب ونه لیکه، او دا کتابتون یو نه اختراع کوي؛ د هغه ۳۸٬۰۰۰ نېګاتیوونه په آکسفورډ کې پېټ ریورز موزیم ته ورکړل شول.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Newby’s 1956 cable to Hugh Carless — “CAN YOU TRAVEL NURISTAN JUNE?” — set the journey in motion.',
          fa: 'تلگرام ۱۹۵۶ نیوبی به هیو کارلس — «می‌توانی ژوئن به نورستان سفر کنی؟» — سفر را به راه انداخت.',
          ps: 'د نیوبي ۱۹۵۶ ټلګرام هیو کارلس ته — «جون کې نورستان ته سفر کولی شې؟» — سفر روان کړ.',
        },
        source: 'HarperCollins (publisher)',
      },
      {
        text: {
          en: 'A Short Walk in the Hindu Kush was first published by Secker & Warburg in 1958.',
          fa: '«پیاده‌روی کوتاه در هندوکش» نخست در ۱۹۵۸ از سوی سکر و واربورگ منتشر شد.',
          ps: '«په هندوکش کې لنډ پلی سفر» لومړی په ۱۹۵۸ کې د سېکر او واربورګ له خوا خپور شو.',
        },
        source: 'HarperCollins (publisher)',
      },
      {
        text: {
          en: 'Thesiger’s Afghan travels of 1952–65 were published inside Among the Mountains (1998); he wrote no standalone Afghanistan book.',
          fa: 'سفرهای افغان تسیجر در ۱۹۵۲–۶۵ درون «میان کوه‌ها» (۱۹۹۸) منتشر شد؛ او کتاب مستقلی دربارهٔ افغانستان ننوشت.',
          ps: 'د تېسیجر افغان سفرونه ۱۹۵۲–۶۵ د «غرونو په منځ کې» (۱۹۹۸) دننه خپاره شول؛ هغه د افغانستان خپلواک کتاب ونه لیکه.',
        },
        source: 'Wilfred Thesiger — bibliography record',
      },
    ],
    sources: [
      { label: 'HarperCollins — A Short Walk in the Hindu Kush (publisher’s description, via Google Books)', url: 'https://www.google.fr/books/edition/A_Short_Walk_in_the_Hindu_Kush/O5kkppun_RkC' },
      { label: 'The National — “A compass all his own” (the Newby–Thesiger meeting)', url: 'https://www.thenationalnews.com/lifestyle/travel/a-compass-all-his-own-1.560082' },
      { label: 'New York Times — Thesiger obituary reporting (via Litkicks archive)', url: 'https://litkicks.com/message/?message=506602' },
    ],
    credits: ['Photo: the Sewketra valley in Waygal, Nuristan, at sunset — Nuristani.com (Nuristaniofficial), CC BY 4.0, via Wikimedia Commons.'],
    related: ['kiplings-kafiristan', 'nuristan-conversion', 'robert-byron'],
  },
  {
    slug: 'rory-stewart',
    sections: [
      {
        heading: { en: 'January 2002: a Scot starts walking', fa: 'ژانویهٔ ۲۰۰۲: یک اسکاتلندی راه می‌افتد', ps: 'جنوري ۲۰۰۲: یو سکاټلنډی روانېږي' },
        body: [
          {
            en: 'Rory Stewart arrived in Afghanistan in January 2002, weeks after the Taliban fell, and began his journey in Herat — proceeding on foot to Kabul, in winter, the length of the country’s mountainous middle (the book’s record).',
            fa: 'روری استوارت در ژانویهٔ ۲۰۰۲، هفته‌ها پس از سقوط طالبان، به افغانستان رسید و سفرش را در هرات آغاز کرد — پیاده سوی کابل، در زمستان، در سراسر میانهٔ کوهستانی کشور (سند کتاب).',
            ps: 'روري سټیوارټ د ۲۰۰۲ په جنورۍ کې، د طالبانو له لوېدو اونۍ وروسته، افغانستان ته ورسېد او خپل سفر یې په هرات کې پیل کړ — پلی د کابل لور، په ژمي کې، د هېواد د غرني منځ په اوږدو کې (د کتاب سند).',
          },
          {
            en: 'He travelled without human company for most of the walk, accompanied only by his dog, Babur — named for the emperor whose footsteps the walker meant to follow.',
            fa: 'بیشتر راه را بی‌همراه انسانی پیمود، تنها با سگش بابر — نام‌گرفته از امپراتوری که پیاده‌رو می‌خواست رد پایش را دنبال کند.',
            ps: 'ډېره لار یې بې انساني ملګري ووهله، یوازې له خپل سپي بابر سره — د هغه امپراتور په نوم چې پلي یې غوښتل پلونه تعقیب کړي.',
          },
        ],
      },
      {
        heading: { en: 'In Babur’s footsteps', fa: 'در رد پای بابر', ps: 'د بابر په پلونو' },
        body: [
          {
            en: 'His own framing is plain: “I am following in the footsteps of Babur, the first emperor of Mughal India. I want to get away from the roads.” (an excerpt published by Smithsonian Magazine).',
            fa: 'چارچوب خودش ساده است: «من رد پای بابر، نخستین امپراتور هند مغولی، را دنبال می‌کنم. می‌خواهم از جاده‌ها دور شوم.» (گزیده‌ای منتشرشده از سوی مجلهٔ اسمیتسونین).',
            ps: 'د هغه خپل چوکاټ ساده دی: «زه د بابر، د مغولي هند لومړي امپراتور، په پلونو روان یم. غواړم له سړکونو لرې شم.» (د سمیټسونین مجلې خپور شوی ګوښت).',
          },
          {
            en: 'So the walk went village to village across the central highlands — hospitality as infrastructure: roofs, bread, escorts — through Chaghcharan in Ghor, halfway along the road that is not a road.',
            fa: 'پس راه روستا به روستا در بلندی‌های مرکزی رفت — مهمان‌نوازی چون زیرساخت: بام‌ها، نان، همراهان — از چغچران غور، نیمهٔ راهی که راه نیست.',
            ps: 'نو لار کلي په کلي د مرکزي لوړو په اوږدو کې لاړه — مېلمستیا د زېربنا په توګه: بامونه، ډوډۍ، ملګري — د غور له چغچرانه، د هغې لارې نیمایي چې لار نه ده.',
          },
        ],
      },
      {
        heading: { en: 'The book of the walk', fa: 'کتاب راه', ps: 'د لارې کتاب' },
        body: [
          {
            en: 'Picador published The Places in Between on 4 June 2004; the American edition followed in 2006 (Kirkus Reviews). The walk it records covered about 800 kilometres from Herat to Kabul (RFE/RL).',
            fa: 'پیکادور «جاهای میان راه» را در ۴ ژوئن ۲۰۰۴ منتشر کرد؛ چاپ امریکایی در ۲۰۰۶ پی آمد (کرکس ریویوز). راهی که ثبت می‌کند حدود ۸۰۰ کیلومتر از هرات تا کابل بود (رادیو آزادی).',
            ps: 'پیکاډور «د لارې منځ ځایونه» د ۲۰۰۴ د جون په ۴مه خپور کړ؛ امریکایي چاپ په ۲۰۰۶ کې پسې راغی (کرکس ریویوز). هغه لار چې ثبتوي یې شاوخوا ۸۰۰ کیلومتره له هراته تر کابله وه (ازادي راډیو).',
          },
          {
            en: 'The journey had a second life: Stewart later founded the Turquoise Mountain foundation in Kabul, turning the walker’s debts of hospitality into workshops, restoration and craft — the road, repaid.',
            fa: 'سفر زندگی دومی داشت: استوارت بعدها بنیاد کوه فیروزه را در کابل بنیان گذاشت، و بدهی‌های مهمان‌نوازی پیاده‌رو را به کارگاه‌ها، مرمت و صنایع دستی بدل کرد — راه، بازپرداخته.',
            ps: 'سفر دویم ژوند درلود: سټیوارټ وروسته په کابل کې د فیروزې غره بنسټ جوړ کړ، او د پلي د مېلمستیا پورونه یې په ورکشاپونو، بیا رغونه او لاسي صنایعو بدل کړل — لار، بېرته ورکړل شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Stewart walked from Herat to Kabul in early 2002, mostly alone, accompanied by his dog Babur.',
          fa: 'استوارت در اوایل ۲۰۰۲ از هرات تا کابل پیاده رفت، بیشتر تنها، با سگش بابر.',
          ps: 'سټیوارټ د ۲۰۰۲ په پیل کې له هراته تر کابله پلی لاړ، ډېر یوازې، له خپل سپي بابر سره.',
        },
        source: 'The Places in Between — book record',
      },
      {
        text: {
          en: 'The Places in Between was first published by Picador on 4 June 2004.',
          fa: '«جاهای میان راه» نخست در ۴ ژوئن ۲۰۰۴ از سوی پیکادور منتشر شد.',
          ps: '«د لارې منځ ځایونه» لومړی د ۲۰۰۴ د جون په ۴مه د پیکاډور له خوا خپور شو.',
        },
        source: 'The Places in Between — book record',
      },
      {
        text: {
          en: 'The walk covered about 800 kilometres, from Herat to Kabul.',
          fa: 'راه حدود ۸۰۰ کیلومتر بود، از هرات تا کابل.',
          ps: 'لار شاوخوا ۸۰۰ کیلومتره وه، له هراته تر کابله.',
        },
        source: 'RFE/RL — interview (2006)',
      },
    ],
    sources: [
      { label: 'Kirkus Reviews — The Places in Between', url: 'https://www.kirkusreviews.com/book-reviews/rory-stewart/the-places-in-between/' },
      { label: 'Smithsonian Magazine — excerpt, “The New Civil Service”', url: 'https://www.smithsonianmag.com/arts-culture/the-new-civil-service-162694979/' },
      { label: 'RFE/RL — interview with Rory Stewart (2006), via the author’s site', url: 'https://www.rorystewart.co.uk/2006/08/' },
    ],
    credits: ['Photo: storm light over the hills and a small village in Ghor province, on the middle road of the Herat–Kabul walk — Afghanistan Matters, CC BY 2.0, via Wikimedia Commons.'],
    related: ['maillart-and-schwarzenbach', 'robert-byron', 'ibn-battuta-and-marco-polo'],
  },

];
