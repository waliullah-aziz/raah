// «About Afghanistan» — story bodies, Places door.
// Facts verified in library-research/01-history-events.md and
// 02-monuments.md; every story ends in its sources, as the law requires.
import type { StoryBody } from './types';
import { worldMedia } from './config';

const P = (author: string, license: string, page: string) => ({ author, license, page });

export const PLACES_STORIES: StoryBody[] = [
  {
    slug: 'minaret-of-jam',
    sections: [
      {
        heading: { en: 'A tower at the end of the world', fa: 'برجی در پایان جهان', ps: 'د نړۍ په پای کې یو څلی' },
        body: [
          {
            en: 'Where the Jam river cuts into the Hari Rud, in a gorge of Ghor that few travellers ever reach, a tower of baked brick rises 65 metres into the sky. There is no city around it now — only river, rock and wind.',
            fa: 'جایی که رود جام به هری‌رود می‌پیوندد، در تنگه‌ای از غور که کمتر مسافری به آن می‌رسد، برجی از خشت پخته ۶۵ متر به آسمان برافراشته است. امروز شهری گرد آن نیست — تنها رود است و سنگ و باد.',
            ps: 'هلته چې د جام سیند هري رود ته ورګډېږي، د غور په یوه تنګي کې چې لږ مسافر ورته رسېږي، د پخو خښتو یو څلی ۶۵ متره اسمان ته پورته شوی دی. نن یې په شاوخوا کې ښار نشته — یوازې سیند، ډبره او باد دی.',
          },
          {
            en: 'Sultan Ghiyas-od-din of the Ghurid empire raised it in 1194. Scholars believe it marked Firuzkuh, the Ghurids’ summer capital — a rich city the Mongols destroyed a generation later, and the world then forgot.',
            fa: 'سلطان غیاث‌الدینِ امپراتوری غوری آن را در ۱۱۹۴ برافراشت. پژوهشگران باور دارند که نشانهٔ فیروزکوه بود، پایتخت تابستانی غوریان — شهری ثروتمند که مغولان یک نسل بعد ویرانش کردند و جهان از یادش برد.',
            ps: 'د غوري امپراتورۍ سلطان غیاث الدین هغه په ۱۱۹۴ کې پورته کړ. څېړونکي باور لري چې هغه د فیروزکوه نښه وه، د غوریانو اوړي پلازمېنه — یو شتمن ښار چې مغولو یو نسل وروسته ویجاړ کړ او نړۍ یې هېر کړ.',
          },
        ],
        image: {
          src: worldMedia('minaret-of-jam/s2.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minar_jam_ghor_province_Afghanistan.jpg'),
          caption: {
            en: 'The minaret alone in its gorge in Ghor, where the Jam river meets the Hari Rud.',
            fa: 'منار تنها در تنگه‌اش در غور، جایی که رود جام به هری‌رود می‌رسد.',
            ps: 'څلی یوازې په خپل تنګي کې په غور کې، هلته چې د جام سیند له هري رود سره ګډېږي.',
          },
        },
      },
      {
        heading: { en: 'Written in brick', fa: 'نوشته‌شده با خشت', ps: 'په خښتو لیکل شوی' },
        body: [
          {
            en: 'Every surface of the tower is patterned: braided brickwork, turquoise tile inlay, and long carved bands of Qur’an verses running up its shaft like writing on a page.',
            fa: 'تمام سطح برج نقش‌دار است: خشت‌کاری بافته، کاشی‌های فیروزه‌ای نشانده‌شده و نوارهای بلندی از آیات قرآن که چون نوشته‌ای بر صفحه، بر بدنه‌اش بالا رفته‌اند.',
            ps: 'د څلي ټوله سطحه نقش لري: اوبدل شوې خښتې، ناست فیروزه‌یي ټایلونه او د قرآن د آیتونو اوږدې کنده شوې پټۍ چې لکه پر پاڼه لیکل یې پر تنه پورته شوې دي.',
          },
          {
            en: 'One band carries the whole of Surah Maryam — the Qur’an’s chapter of Mary — wrapped around the tower in fired brick. It is scripture you can read from the riverbank, eight centuries on.',
            fa: 'یک نوار تمام سورهٔ مریم را بر خود دارد — فصل مریم قرآن — که در خشت پخته گرد برج پیچیده است. کلامی است که پس از هشت قرن هنوز از کرانهٔ رود خوانده می‌شود.',
            ps: 'یوه پټۍ ټول سورت مریم لري — د قرآن د مریم څپرکی — چې په پخو خښتو کې د څلي په شاوخوا کې تاو شوی دی. دا هغه کلام دی چې له اتو پېړیو وروسته لا هم د سیند له غاړې لوستل کېږي.',
          },
        ],
        image: {
          src: worldMedia('minaret-of-jam/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minaret_Jam_ghor_Afghanistan.jpg'),
          caption: {
            en: 'The minaret in its valley, where two rivers meet.',
            fa: 'منار در دره‌اش، جایی که دو رود به هم می‌رسند.',
            ps: 'څلی په خپله دره کې، هلته چې دوه سیندونه ګډېږي.',
          },
        },
      },
      {
        heading: { en: 'Forgotten, then found', fa: 'فراموش‌شده، سپس یافته‌شده', ps: 'هېر شوی، بیا موندل شوی' },
        body: [
          {
            en: 'Local people always knew the tower. The outside world did not: a British officer noted it in 1886, and French archaeologists surveyed it properly only in 1957 — seven centuries after it was built.',
            fa: 'مردم محل همیشه برج را می‌شناختند. جهان بیرون نمی‌شناخت: افسری بریتانیایی در ۱۸۸۶ آن را یادداشت کرد و باستان‌شناسان فرانسوی تازه در ۱۹۵۷ — هفت قرن پس از ساختش — آن را درست بررسی کردند.',
            ps: 'ځایي خلکو څلی تل پېژانده. بهرنۍ نړۍ یې نه پېژانده: یوه بریتانوي افسر په ۱۸۸۶ کې هغه یاد کړ او فرانسوي لرغونپوهانو یوازې په ۱۹۵۷ کې — له جوړېدو اووه پېړۍ وروسته — هغه سم وڅېړه.',
          },
          {
            en: 'Its design did not stay in the gorge. Delhi’s Qutb Minar, begun a few years later, rose in the same tradition — Jam is the elder tower, and by many accounts the inspiration.',
            fa: 'طرحش در تنگه نماند. قطب منار دهلی، که چند سال بعد آغاز شد، در همان سنت برافراشت — جام برج بزرگ‌تر است و به روایت بسیاری، الهام‌بخش آن.',
            ps: 'ډیزاین یې په تنګي کې پاتې نه شو. د ډیلي قطب منار، چې څو کاله وروسته پیل شو، په هماغه دود پورته شو — جام مشر څلی دی او د ډېرو په وینا یې الهام.',
          },
        ],
        image: {
          src: worldMedia('minaret-of-jam/s3.webp'),
          credit: P('Aivaras Ramanauskas', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Minaret_of_Jam_in_2008.jpg'),
          caption: {
            en: 'The minaret in 2008. The outside world forgot it for centuries; it was surveyed properly only in 1957.',
            fa: 'منار در ۲۰۰۸. جهان بیرون قرن‌ها از یادش برده بود؛ تازه در ۱۹۵۷ درست بررسی شد.',
            ps: 'څلی په ۲۰۰۸ کې. بهرنۍ نړۍ هغه پېړۍ هېر کړی و؛ یوازې په ۱۹۵۷ کې سم وڅېړل شو.',
          },
        },
      },
      {
        heading: { en: 'Standing guard today', fa: 'امروز بر پاس ایستاده', ps: 'نن پر څار ولاړ' },
        body: [
          {
            en: 'In 2002 the minaret became Afghanistan’s first UNESCO World Heritage Site — and was placed on the Danger list the same year, because the rivers that guard it also eat at its foundations.',
            fa: 'در ۲۰۰۲ منار نخستین میراث جهانی یونسکوی افغانستان شد — و در همان سال در فهرست میراث در خطر جای گرفت، زیرا رودهایی که نگهبانش‌اند، بنیانش را هم می‌خورند.',
            ps: 'په ۲۰۰۲ کې څلی د افغانستان لومړی د یونسکو نړیوال میراث شو — او په هماغه کال د خطر په نوملړ کې کېښودل شو، ځکه هغه سیندونه چې ساتي یې، بنسټ یې هم خوري.',
          },
          {
            en: 'It is the second-tallest brick minaret in the world. Eight hundred and thirty years after a sultan’s builders left the gorge, the tower still stands watch over a city that no longer exists.',
            fa: 'دومین منار خشتین بلند جهان است. هشتصد و سی سال پس از آن که سازندگان سلطان تنگه را ترک کردند، برج هنوز بر شهری که دیگر وجود ندارد نگهبانی می‌دهد.',
            ps: 'دا د نړۍ دوهم تر ټولو لوړ خښتین منار دی. له هغه وخته چې د سلطان جوړوونکو تنګی پرېښود اته سوه دېرش کاله وروسته، څلی لا هم پر هغه ښار څارنه کوي چې نور نشته.',
          },
        ],
        image: {
          src: worldMedia('minaret-of-jam/s4.webp'),
          credit: P('David C. Thomas', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Jam_Qasr_Zarafshan.jpg'),
          caption: {
            en: 'The minaret watches over Qasr Zarafshan, the ruined fortress of Firuzkuh, the lost Ghurid capital beside the Hari Rud.',
            fa: 'منار بر قصر زرفشان نگهبانی می‌دهد، دژ ویرانهٔ فیروزکوه، پایتخت گمشدهٔ غوریان در کنار هری‌رود.',
            ps: 'څلی پر قصر زرفشان څارنه کوي، د فیروزکوه ویجاړه کلا، د غوریانو ورکه پلازمېنه د هري رود په غاړه.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('minaret-of-jam/closer.webp'),
      credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jam_minaret_ghor_province_Afghanistan.jpg'),
      caption: {
        en: 'The minaret from across its valley — woven brick, a band of turquoise tile and carved calligraphy, still standing after 830 years.',
        fa: 'منار از آن سوی دره‌اش — خشت بافته، نواری از کاشی فیروزه‌ای و خطاطی کنده‌کاری‌شده، که پس از ۸۳۰ سال هنوز پابرجاست.',
        ps: 'څلی د خپلې درې له هغې خوا — اوبدل شوې خښتې، د فیروزه‌یي ټایل یوه پټۍ او کنده شوې خطاطي، چې له ۸۳۰ کلونو وروسته لا هم ولاړ دی.',
      },
    },
    /* Sticky-graphic stepper (editorial-magazines brief, item 1;
       run 37): eight centuries in five steps. Every date is
       verified against the story's own text + Wikipedia's
       Minaret of Jam (opened 2026-12-01): inscription 1193/4,
       Firuzkuh destroyed by the Mongols 1222 (Juzjani), Holdich
       reports it 1886, Maricq & Wiet survey it 1957, UNESCO
       lists it — first Afghan site, Danger the same year — 2002. */
    stepper: {
      title: { en: 'Eight centuries in five steps', fa: 'هشت قرن در پنج گام', ps: 'اته پېړۍ په پنځو ګامونو کې' },
      steps: [
        {
          year: '1194',
          text: {
            en: 'Sultan Ghiyas-ud-din raises the tower — 65 metres of baked brick, patterned with Kufic bands and turquoise tile, above Firuzkuh, the Ghurids’ summer capital.',
            fa: 'سلطان غیاث‌الدین برج را برمی‌افرازد — ۶۵ متر خشت پخته، آراسته به نوارهای کوفی و کاشی فیروزه‌ای، بر فراز فیروزکوه، پایتخت تابستانی غوریان.',
            ps: 'سلطان غیاث الدین څلی پورته کوي — ۶۵ متره پخې خښتې، په کوفي پټیو او فیروزه‌یي ټایلونو سینګار شوی، د فیروزکوه پر سر، د غوریانو اوړي پلازمېنه.',
          },
        },
        {
          year: '1222',
          text: {
            en: 'A generation later the Mongols destroy Firuzkuh. The city is lost — the tower stands alone in the gorge.',
            fa: 'یک نسل بعد مغولان فیروزکوه را ویران می‌کنند. شهر از میان می‌رود — برج تنها در تنگه می‌ایستد.',
            ps: 'یو نسل وروسته مغول فیروزکوه ویجاړوي. ښار ورکېږي — څلی یوازې په تنګي کې ولاړ پاتې کېږي.',
          },
        },
        {
          year: '1886',
          text: {
            en: 'Sir Thomas Holdich, surveying for the Afghan Boundary Commission, reports the tower to the outside world.',
            fa: 'سر توماس هولدیچ، که برای کمیسیون مرزی افغانستان نقشه‌برداری می‌کرد، برج را به جهان بیرون گزارش می‌دهد.',
            ps: 'سر توماس هولډیچ، چې د افغانستان د پولې کمیسیون لپاره سروې کوله، څلی بهرنۍ نړۍ ته راپور کړ.',
          },
        },
        {
          year: '1957',
          text: {
            en: 'French archaeologists André Maricq and Gaston Wiet survey the tower properly — seven centuries after it was built, its story is finally studied.',
            fa: 'باستان‌شناسان فرانسوی آندره ماریک و گاستون ویه برج را درست بررسی می‌کنند — هفت قرن پس از ساخت، داستانش سرانجام بررسی می‌شود.',
            ps: 'فرانسوي لرغونپوهانو آندره ماریک او ګاستون ویه څلی سم وڅېړه — له جوړېدو اووه پېړۍ وروسته، کیسه یې په پای کې وڅېړل شوه.',
          },
        },
        {
          year: '2002',
          text: {
            en: 'UNESCO lists Jam as Afghanistan’s first World Heritage site — and puts it on the Danger list the same year, where it remains.',
            fa: 'یونسکو جام را به‌عنوان نخستین میراث جهانی افغانستان ثبت می‌کند — و در همان سال آن را در فهرست میراث در خطر می‌گذارد، جایی که هنوز هم هست.',
            ps: 'یونسکو جام د افغانستان د لومړي نړیوال میراث په توګه ثبت کړ — او په هماغه کال یې د خطر په نوملړ کې واچاوه، چېرې چې لا هم دی.',
          },
        },
      ],
    },
    /* Photo essay (photos-media brief, run 38; built run 47):
       the stepper's five years as five photographs. Stops 2–5
       reuse the sections' own verified captions; stop 1's caption
       is the story's own opening sentence. Stop 4 keeps its whole
       verified caption (two sentences — the NYT grammar allows
       1–3, and the first sentence is what dates the 2008
       photograph against the 1957 survey). No quote: the record
       holds no real voice for Jam, so none is printed. */
    essay: {
      title: { en: 'The tower in five photographs', fa: 'برج در پنج عکس', ps: 'څلی په پنځو انځورونو کې' },
      stops: [
        {
          src: worldMedia('minaret-of-jam/hero.webp'),
          placeDate: { en: 'Ghor — 1194', fa: 'غور — ۱۱۹۴', ps: 'غور — ۱۱۹۴' },
          caption: {
            en: 'Where the Jam river cuts into the Hari Rud, in a gorge of Ghor that few travellers ever reach, a tower of baked brick rises 65 metres into the sky.',
            fa: 'جایی که رود جام به هری‌رود می‌پیوندد، در تنگه‌ای از غور که کمتر مسافری به آن می‌رسد، برجی از خشت پخته ۶۵ متر به آسمان برافراشته است.',
            ps: 'هلته چې د جام سیند هري رود ته ورګډېږي، د غور په یوه تنګي کې چې لږ مسافر ورته رسېږي، د پخو خښتو یو څلی ۶۵ متره اسمان ته پورته شوی دی.',
          },
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minar_jam_ghor_province_Afghanistan.jpg'),
        },
        {
          src: worldMedia('minaret-of-jam/s2.webp'),
          placeDate: { en: 'Firuzkuh, Ghor — 1222', fa: 'فیروزکوه، غور — ۱۲۲۲', ps: 'فیروزکوه، غور — ۱۲۲۲' },
          caption: {
            en: 'The minaret alone in its gorge in Ghor, where the Jam river meets the Hari Rud.',
            fa: 'منار تنها در تنگه‌اش در غور، جایی که رود جام به هری‌رود می‌رسد.',
            ps: 'څلی یوازې په خپل تنګي کې په غور کې، هلته چې د جام سیند له هري رود سره ګډېږي.',
          },
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minar_jam_ghor_province_Afghanistan.jpg'),
        },
        {
          src: worldMedia('minaret-of-jam/s1.webp'),
          placeDate: { en: 'The Hari Rud valley — 1886', fa: 'درهٔ هری‌رود — ۱۸۸۶', ps: 'د هري رود دره — ۱۸۸۶' },
          caption: {
            en: 'The minaret in its valley, where two rivers meet.',
            fa: 'منار در دره‌اش، جایی که دو رود به هم می‌رسند.',
            ps: 'څلی په خپله دره کې، هلته چې دوه سیندونه ګډېږي.',
          },
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minaret_Jam_ghor_Afghanistan.jpg'),
        },
        {
          src: worldMedia('minaret-of-jam/s3.webp'),
          placeDate: { en: 'Ghor — 1957', fa: 'غور — ۱۹۵۷', ps: 'غور — ۱۹۵۷' },
          caption: {
            en: 'The minaret in 2008. The outside world forgot it for centuries; it was surveyed properly only in 1957.',
            fa: 'منار در ۲۰۰۸. جهان بیرون قرن‌ها از یادش برده بود؛ تازه در ۱۹۵۷ درست بررسی شد.',
            ps: 'څلی په ۲۰۰۸ کې. بهرنۍ نړۍ هغه پېړۍ هېر کړی و؛ یوازې په ۱۹۵۷ کې سم وڅېړل شو.',
          },
          credit: P('Aivaras Ramanauskas', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Minaret_of_Jam_in_2008.jpg'),
        },
        {
          src: worldMedia('minaret-of-jam/s4.webp'),
          placeDate: { en: 'Qasr Zarafshan, Ghor — 2002', fa: 'قصر زرفشان، غور — ۲۰۰۲', ps: 'قصر زرفشان، غور — ۲۰۰۲' },
          caption: {
            en: 'The minaret watches over Qasr Zarafshan, the ruined fortress of Firuzkuh, the lost Ghurid capital beside the Hari Rud.',
            fa: 'منار بر قصر زرفشان نگهبانی می‌دهد، دژ ویرانهٔ فیروزکوه، پایتخت گمشدهٔ غوریان در کنار هری‌رود.',
            ps: 'څلی پر قصر زرفشان څارنه کوي، د فیروزکوه ویجاړه کلا، د غوریانو ورکه پلازمېنه د هري رود په غاړه.',
          },
          credit: P('David C. Thomas', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Jam_Qasr_Zarafshan.jpg'),
        },
      ],
    },
    facts: [
      {
        text: { en: 'At 65 metres, Jam is the second-tallest brick minaret in the world.', fa: 'جام با ۶۵ متر، دومین منار خشتین بلند جهان است.', ps: 'جام په ۶۵ مترو سره د نړۍ دوهم تر ټولو لوړ خښتین منار دی.' },
        source: 'UNESCO World Heritage Centre (list 211)',
      },
      {
        text: { en: 'Its carved bands carry the entire text of Surah Maryam, the Qur’an’s 19th chapter.', fa: 'نوارهای کنده‌کاری‌شده‌اش تمام متن سورهٔ مریم، فصل نوزدهم قرآن، را بر خود دارد.', ps: 'کنده شوې پټۍ یې ټول سورت مریم لري، د قرآن ۱۹م څپرکی.' },
        source: 'UNESCO World Heritage Centre (list 211)',
      },
      {
        text: { en: 'In 2002 it became Afghanistan’s first UNESCO World Heritage Site — and joined the Danger list the same year.', fa: 'در ۲۰۰۲ نخستین میراث جهانی یونسکوی افغانستان شد — و در همان سال به فهرست خطر پیوست.', ps: 'په ۲۰۰۲ کې د افغانستان لومړی د یونسکو نړیوال میراث شو — او په هماغه کال د خطر نوملړ ته لاړ.' },
        source: 'UNESCO World Heritage Centre (list 211)',
      },
    ],
    sources: [
      { label: 'UNESCO — Minaret and Archaeological Remains of Jam', url: 'https://whc.unesco.org/en/list/211/' },
      { label: 'Wikipedia — Minaret of Jam', url: 'https://en.wikipedia.org/wiki/Minaret_of_Jam' },
    ],
    credits: [
      'Photographs: AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photographs: Aivaras Ramanauskas — CC BY 2.0; David C. Thomas — CC BY-SA 2.5 — via Wikimedia Commons.',
    ],
    related: ['bamiyan', 'ai-khanoum', 'herat-citadel'],
  },
  {
    slug: 'ghor',
    sections: [
      {
        heading: { en: 'The summer capital of an empire', fa: 'پایتخت تابستانی یک امپراتوری', ps: 'د یوې امپراتورۍ اوړنۍ پلازمېنه' },
        body: [
          {
            en: 'Eight centuries ago, these bare central mountains held a capital. Firozkoh — “Turquoise Mountain” — was the summer home of the Ghurid sultans, who moved up into Ghor’s cool high valleys when the lowlands heated, and ruled an empire from here.',
            fa: 'هشت قرن پیش، این کوه‌های لختِ میانی پایتختی را در خود داشتند. فیروزکوه — «کوه فیروزه‌ای» — خانهٔ تابستانی سلطانان غوری بود؛ آنان وقتی دشت‌ها گرم می‌شد به دره‌های خنک و بلند غور می‌آمدند و از همین‌جا بر امپراتوری‌ای حکم می‌راندند.',
            ps: 'اته پېړۍ مخکې، دې لوڅو منځنیو غرونو یوه پلازمېنه درلوده. فیروزکوه — «فیروزه‌یي غر» — د غوري سلطانانو اوړنی کور و؛ کله به چې دښتې ګرمې شوې دوی به د غور یخو لوړو درو ته راتلل او له همدې ځایه یې پر یوې امپراتورۍ حکومت کاوه.',
          },
          {
            en: 'Two brothers shared that empire. Ghiyath al-Din, the elder, ruled the west from Firozkoh; his brother Muhammad of Ghor campaigned east, across the Indus into India. Between them, at its height in the early 1200s, Ghurid power ran from eastern Iran to Bengal.',
            fa: 'دو برادر آن امپراتوری را شریک بودند. غیاث‌الدین، برادر بزرگ‌تر، از فیروزکوه بر باختر حکم می‌راند؛ برادرش محمد غوری به خاور لشکر کشید، از سند گذشت و به هند رسید. در اوجش در آغاز سدهٔ سیزدهم، قدرت غوریان از خاور ایران تا بنگال می‌رسید.',
            ps: 'دوه وروڼو هغه امپراتوري شریکه کړې وه. غیاث الدین، مشر ورور، له فیروزکوه څخه پر لوېدیځ حکومت کاوه؛ ورور یې محمد غوري ختیځ ته لښکر وېست، له سند څخه تېر شو او هند ته ورسېد. د دیارلسمې پېړۍ په پیل کې یې په اوج کې د غوریانو ځواک له ختیځ ایران څخه تر بنګال پورې رسېده.',
          },
          {
            en: 'The one building of that world the traveller can still stand before is the Minaret of Jam, raised by Ghiyath al-Din in 1194 in a gorge west of the capital — this library gives the tower its own story.',
            fa: 'یگانه بنای آن جهان که مسافر هنوز می‌تواند برابرش بایستد منار جام است، که غیاث‌الدین در ۱۱۹۴ در تنگه‌ای باختر پایتخت برافراشت — این کتابخانه به برج داستانی جدا داده است.',
            ps: 'د هغه نړۍ یوازینۍ ودانۍ چې مسافر لا هم ورته درېدلی شي د جام څلی دی، چې غیاث الدین په ۱۱۹۴ کې د پلازمېنې لوېدیځ په یوه تنګي کې پورته کړ — دې کتابتون څلي ته خپله جلا کیسه ورکړې ده.',
          },
        ],
      },
      {
        heading: { en: 'The city the Mongols erased', fa: 'شهری که مغولان محوش کردند', ps: 'هغه ښار چې مغولو له منځه یوړ' },
        body: [
          {
            en: 'In 1222 the Mongol armies came into the mountains. Firozkoh was sacked and destroyed, its people scattered, and the Ghurid world — already broken since Muhammad of Ghor’s assassination in 1206 and the dynasty’s end by 1215 — vanished with it.',
            fa: 'در ۱۲۲۲ لشکر مغول به کوه‌ها آمد. فیروزکوه غارت و ویران شد، مردمش پراکنده شدند و جهان غوریان — که از ترور محمد غوری در ۱۲۰۶ و پایان دودمان تا ۱۲۱۵ از هم پاشیده بود — با آن ناپدید شد.',
            ps: 'په ۱۲۲۲ کې د مغولو لښکر غرونو ته راغی. فیروزکوه لوټ او ویجاړ شو، خلک یې تیت پرک شول او د غوریانو نړۍ — چې د محمد غوري له وژنې په ۱۲۰۶ او تر ۱۲۱۵ پورې د دود له پای څخه ړنګه شوې وه — ورسره ورکه شوه.',
          },
          {
            en: 'The minaret survived, forgotten by the outside world in its gorge. Scholars believe it marks the lost capital’s site — UNESCO’s listing says its emplacement “probably marks the site of the ancient city of Firuzkuh”. The city itself was never rebuilt.',
            fa: 'منار در تنگه‌اش ماند و جهان بیرون از یادش برد. پژوهشگران باور دارند که جای پایتخت گمشده را نشان می‌دهد — در فهرست یونسکو آمده که جایگاهش «احتمالاً محل شهر باستانی فیروزکوه را نشان می‌دهد». خود شهر هرگز بازساخته نشد.',
            ps: 'څلی په خپل تنګي کې پاتې شو او بهرنۍ نړۍ هېر کړ. څېړونکي باور لري چې د ورکې پلازمېنې ځای ښيي — د یونسکو په نوملړ کې راغلي چې ځای یې «احتمالاً د فیروزکوه د لرغوني ښار ځای ښيي». پخپله ښار هېڅکله بیا جوړ نه شو.',
          },
        ],
      },
      {
        heading: { en: 'A river is born here', fa: 'رودی اینجا زاده می‌شود', ps: 'یو سیند دلته زېږي' },
        body: [
          {
            en: 'Ghor is the roof of the west. The Hari Rud — the river of Herat — rises in these mountains and flows some 1,100 kilometres west, past Jam and Herat, toward Iran and Turkmenistan. In summer the high valleys turn green along its banks while the hills stay gold and red.',
            fa: 'غور بام باختر است. هری‌رود — رود هرات — از این کوه‌ها سرچشمه می‌گیرد و نزدیک ۱٬۱۰۰ کیلومتر به سوی باختر می‌رود، از جام و هرات می‌گذرد و به سوی ایران و ترکمنستان می‌رسد. در تابستان دره‌های بلند در کنارش سبز می‌شوند و تپه‌ها طلایی و سرخ می‌مانند.',
            ps: 'غور د لوېدیځ بام دی. هري رود — د هرات سیند — له دې غرونو څخه سرچینه اخلي او شاوخوا ۱٬۱۰۰ کیلومتره لوېدیځ ته بهېږي، له جام او هرات څخه تېرېږي او د ایران او ترکمنستان لور ته ځي. په دوبي کې لوړې درې یې په غاړو شنې کېږي او غونډۍ طلایي او سرې پاتې کېږي.',
          },
          {
            en: 'The province is farming and herding country: wheat and orchards in the valleys, flocks on the high pastures, winters long and hard enough to close the roads. Its largest people are the Aimaq — Persian-speaking highlanders whose four historic tribes, the Chahar Aimaq, include one named for this very capital: the Firuzkuhi, “the people of Firozkoh”. Tajiks and Hazaras share the province with them.',
            fa: 'ولایت سرزمین کشت و دامداری است: گندم و باغ‌ها در دره‌ها، گله‌ها در چراگاه‌های بلند، و زمستان‌هایی چنان سخت و دراز که راه‌ها را می‌بندند. کلان‌ترین مردمش ایماق‌اند — بلندی‌نشینان فارسی‌زبان که چهار قبیلهٔ تاریخی‌شان، چهارایماق، یکی را به نام همین پایتخت دارد: فیروزکوهی‌ها، «مردم فیروزکوه». تاجیک‌ها و هزاره‌ها ولایت را با آنان شریک‌اند.',
            ps: 'ولایت د کرنې او مالدارۍ ځمکه ده: په درو کې غنم او باغونه، په لوړو څړونو کې رمې، او ژمي دومره سخت او اوږده چې لارې تړي. تر ټولو لوی خلک یې ایماق دي — فارسي ژبي لوړوالي مېشتي چې څلور تاریخي قومونه یې، څلور ایماق، یو یې د همدې پلازمېنې په نوم دی: فیروزکوهي، «د فیروزکوه خلک». تاجکان او هزاره‌ګان ولایت ورسره شریکوي.',
          },
        ],
      },
      {
        heading: { en: 'A capital renamed for a lost one', fa: 'پایتختی به نام پایتختی گمشده', ps: 'یوه پلازمېنه د ورکې پلازمېنې په نوم' },
        body: [
          {
            en: 'Today’s capital stands on the south bank of the Hari Rud at 2,230 metres, some 380 kilometres of mountain highway west of Herat and about 450 east of Kabul — a journey winter snow can still cut off. Agriculture is its life, as it was in the sultans’ day.',
            fa: 'پایتخت امروز بر کرانهٔ جنوبی هری‌رود در بلندی ۲٬۲۳۰ متر ایستاده است، نزدیک ۳۸۰ کیلومتر راه کوهستانی تا هرات در باختر و نزدیک ۴۵۰ کیلومتر تا کابل در خاور — سفری که برف زمستان هنوز می‌تواند قطعش کند. کشاورزی زندگی‌اش است، چنان‌که در روزگار سلطانان بود.',
            ps: 'نننۍ پلازمېنه د هري رود پر جنوبي غاړه په ۲٬۲۳۰ متره لوړوالي ولاړه ده، شاوخوا ۳۸۰ کیلومتره غرنۍ لار تر هرات پورې لوېدیځ ته او شاوخوا ۴۵۰ ختیځ ته تر کابل پورې — یو سفر چې د ژمي واوره لا هم پرې کولی شي. کرنه یې ژوند دی، لکه د سلطانانو په ورځو کې چې وه.',
          },
          {
            en: 'For centuries the town was called Chaghcharan. In 2014 the government renamed it Firozkoh — reaching back eight hundred years to give the modern town the lost capital’s name, and its people the memory of what these mountains once ruled.',
            fa: 'سده‌ها شهر چغچران نام داشت. در ۲۰۱۴ دولت نامش را فیروزکوه گذاشت — هشتصد سال به عقب دست برد تا به شهر امروز نام پایتخت گمشده را بدهد و به مردمش یاد آن را که این کوه‌ها روزگاری بر چه حکم می‌راندند.',
            ps: 'پېړۍ پېړۍ ښار چغچران بلل کېده. په ۲۰۱۴ کې حکومت یې نوم فیروزکوه کېښود — اته سوه کاله شاته یې لاس وغځاوه چې ننني ښار ته د ورکې پلازمېنې نوم ورکړي او خلکو ته یې د هغه یاد چې دې غرونو یو وخت پر څه حکومت کاوه.',
          },
        ],
        image: {
          src: worldMedia('ghor/s1.webp'),
          credit: P('David Adamec', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Chaghcharan_bridge.jpg'),
          caption: {
            en: 'The old bridge over the Hari Rud at the capital, photographed in 2006 — when the city was still called Chaghcharan.',
            fa: 'پل کهنه بر هری‌رود در پایتخت، در عکسی از ۲۰۰۶ — وقتی شهر هنوز چغچران نام داشت.',
            ps: 'د پلازمېنې پر هري رود زوړ پل، په ۲۰۰۶ کې اخیستل شوی انځور — کله چې ښار لا هم چغچران بلل کېده.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'At its height in the early 1200s, the Ghurid empire ran from eastern Iran to Bengal, ruled from these mountains.', fa: 'در اوجش در آغاز سدهٔ سیزدهم، امپراتوری غوری از خاور ایران تا بنگال می‌رسید و از این کوه‌ها اداره می‌شد.', ps: 'د دیارلسمې پېړۍ په پیل کې یې په اوج کې غوري امپراتوري له ختیځ ایران څخه تر بنګال پورې رسېده او له دې غرونو څخه اداره کېده.' },
        source: 'Wikipedia — Ghor Province · Ghurid dynasty',
      },
      {
        text: { en: 'In 2014 the provincial capital, long called Chaghcharan, was renamed Firozkoh after the lost Ghurid capital.', fa: 'در ۲۰۱۴ پایتخت ولایت، که دیرگاهی چغچران نام داشت، به نام پایتخت گمشدهٔ غوریان فیروزکوه نام گرفت.', ps: 'په ۲۰۱۴ کې د ولایت پلازمېنه، چې له ډېر وخته چغچران بلل کېده، د غوریانو د ورکې پلازمېنې په نوم فیروزکوه ونومول شوه.' },
        source: 'Wikipedia — Firuzkoh',
      },
      {
        text: { en: 'The national statistics office estimated Ghor’s people at about 764,000 in 2020 — an estimate, in a country with no full census since 1979.', fa: 'ادارهٔ ملی آمار مردم غور را در ۲۰۲۰ نزدیک ۷۶۴٬۰۰۰ برآورد کرد — برآوردی، در کشوری که از ۱۹۷۹ سرشماری کامل نداشته است.', ps: 'د احصایې ملي ادارې د غور خلک په ۲۰۲۰ کې شاوخوا ۷۶۴٬۰۰۰ اټکل کړل — یو اټکل، په هغه هېواد کې چې له ۱۹۷۹ راهیسې بشپړه سرشمېرنه نه لري.' },
        source: 'National Statistics and Information Authority (2020), via Wikipedia — Ghor Province',
      },
    ],
    sources: [
      { label: 'UNESCO — Minaret and Archaeological Remains of Jam', url: 'https://whc.unesco.org/en/list/211/' },
      { label: 'Wikipedia — Ghor Province', url: 'https://en.wikipedia.org/wiki/Ghor_Province' },
      { label: 'Wikipedia — Firuzkoh', url: 'https://en.wikipedia.org/wiki/Firuzkoh' },
    ],
    credits: [
      'Photographs: ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: David Adamec — Public domain — via Wikimedia Commons.',
    ],
    related: ['minaret-of-jam', 'herat-friday-mosque', 'musalla-minarets'],
  },
  {
    slug: 'bamiyan',
    sections: [
      {
        heading: { en: 'Two giants in the cliff', fa: 'دو غول در صخره', ps: 'په ډبره کې دوه لویان' },
        body: [
          {
            en: 'For some 1,400 years, two Buddhas stood in niches cut into this cliff: one 38 metres tall, carved in the 6th century, and one 55 metres — then the tallest standing Buddha in the world. Their robes were painted; the taller wore deep red.',
            fa: 'نزدیک به ۱٬۴۰۰ سال، دو بودا در طاقچه‌هایی تراشیده در این صخره ایستادند: یکی ۳۸ متر، تراشیده در قرن ششم، و دیگری ۵۵ متر — آن زمان بلندترین بودای ایستادهٔ جهان. جامه‌هایشان رنگ‌شده بود؛ بلندتر سرخ ژرف می‌پوشید.',
            ps: 'نږدې ۱٬۴۰۰ کاله، دوه بوداګان په دې ډبره کې په تراشل شویو طاقچو کې ولاړ وو: یو ۳۸ متره، په شپږمه پېړۍ کې تراشل شوی، او بل ۵۵ متره — هغه وخت د نړۍ تر ټولو لوړ ولاړ بودا. جامې یې رنګ شوې وې؛ لوړ یې ژور سور اغوست.',
          },
          {
            en: 'The Chinese pilgrim Xuanzang passed in AD 630 and wrote of a valley with more than ten monasteries and a thousand monks, and a statue that shone like gold. Bamiyan was a crossroads where the art of India, Greece, Rome and Persia met.',
            fa: 'زائر چینی شوان‌زانگ در ۶۳۰ میلادی گذشت و از دره‌ای نوشت با بیش از ده صومعه و هزار راهب، و پیکری که چون طلا می‌درخشید. بامیان چهارراهی بود که هنر هند، یونان، روم و فارس در آن به هم می‌رسید.',
            ps: 'چینایي زیارت کوونکی شوان‌زانګ په ۶۳۰ میلادي کې تېر شو او د یوې درې په اړه یې ولیکل چې له لسو ډېرې خانقاوې او زر راهبان پکې وو، او یوه مجسمه چې لکه سره زر ځلېده. بامیان هغه څلورلاری و چې د هند، یونان، روم او فارس هنر پکې سره ګډېده.',
          },
        ],
        image: {
          src: worldMedia('bamiyan/s1.webp'),
          credit: P('Afghanistan Matters', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:In_the_Shadow_of_the_Colossus_(4292980537).jpg'),
          caption: {
            en: 'Farms in the Bamiyan valley, in the shadow of the colossus.',
            fa: 'مزرعه‌های درهٔ بامیان، در سایهٔ پیکر عظیم.',
            ps: 'د بامیانو په دره کې پټي، د لویې مجسمې په سیوري کې.',
          },
        },
      },
      {
        heading: { en: 'The first oil paintings on Earth', fa: 'نخستین نقاشی‌های روغنی زمین', ps: 'د ځمکې لومړنۍ تېلي نقاشۍ' },
        body: [
          {
            en: 'Behind the statues, monks lived in hundreds of painted caves. Everyone learns that oil painting began in Renaissance Europe. It did not: Bamiyan’s artists were painting with oil in the middle of the 7th century — centuries earlier.',
            fa: 'پشت پیکرها، راهبان در صدها غار نقاشی‌شده می‌زیستند. همه می‌آموزند که نقاشی روغنی در اروپای رنسانس آغاز شد. چنین نیست: هنرمندان بامیان در میانهٔ قرن هفتم با رنگ روغن می‌کشیدند — قرن‌ها زودتر.',
            ps: 'د مجسمو شاته، راهبان په سلګونو نقاشي شویو سمڅو کې اوسېدل. هر څوک زده کوي چې تېلي نقاشي د رنسانس په اروپا کې پیل شوه. داسې نه ده: د بامیانو هنرمندانو د اوومې پېړۍ په نیمایي کې په تېلي رنګ نقاشي کوله — پېړۍ دمخه.',
          },
          {
            en: 'In 2008, scientists aimed a particle accelerator — the ESRF synchrotron in Grenoble — at tiny flakes of the murals. The paint held drying oils from walnut and poppy seeds. The lead researcher called them the earliest clear example of oil painting in the world.',
            fa: 'در ۲۰۰۸، دانشمندان شتاب‌دهندهٔ ذرات — سینکروترون ESRF در گرنوبل — را بر تکه‌های ریز نقاشی‌ها گرفتند. رنگ، روغن‌های خشک‌شونده از گردو و دانهٔ خشخاش داشت. پژوهشگر ارشد آن‌ها را کهن‌ترین نمونهٔ روشن نقاشی روغنی در جهان خواند.',
            ps: 'په ۲۰۰۸ کې، ساینسپوهانو د ذرو ګړندي کوونکی — په ګرنوبل کې د ESRF سینکروټرون — د نقاشیو پر وړو ټوټو ونیوه. رنګ د غوزانو او کوکنارو له دانو څخه وچېدونکي تېل لرل. مشر څېړونکي هغه د نړۍ د تېلي نقاشۍ تر ټولو پخوانی روښانه بېلګه وبلله.',
          },
        ],
        image: {
          src: worldMedia('bamiyan/s2.webp'),
          credit: P('Bamiyan cave painters, 6th–7th century', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Bodhisattva_Maitreya,_ceiling_of_the_cave_E,_late_7th_early_8th_century,_Bamiyan.jpg'),
          caption: {
            en: 'A Bodhisattva on the ceiling of cave E, late 7th–early 8th century — one of the murals of the age the synchrotron dated; not itself the tested flake.',
            fa: 'بوداسفی بر سقف غار E، اواخر قرن هفتم یا آغاز قرن هشتم — از نقاشی‌های همان عصری که سینکروترون تاریخش را یافت؛ خودِ تکهٔ آزمایش‌شده نیست.',
            ps: 'یو بوداستوا د E سمڅې پر چت، د اوومې پېړۍ پای یا د اتمې پیل — د هماغه عصر له نقاشیو څخه چې سینکروټرون یې نېټه ومونده؛ پخپله ازمېل شوې ټوټه نه ده.',
          },
        },
      },
      {
        heading: { en: 'March 2001', fa: 'مارچ ۲۰۰۱', ps: 'مارچ ۲۰۰۱' },
        body: [
          {
            en: 'In March 2001, the Taliban dynamited both statues. The world watched two giants that had survived fourteen centuries of weather, war and empire fall in a matter of days.',
            fa: 'در مارچ ۲۰۰۱، طالبان هر دو پیکر را منفجر کردند. جهان تماشا کرد که دو غول، که چهارده قرن از هوا، جنگ و امپراتوری‌ها جان به در برده بودند، در چند روز فرو ریختند.',
            ps: 'د ۲۰۰۱ په مارچ کې، طالبانو دواړې مجسمې په چاودنه ویجاړې کړې. نړۍ ولیدل چې دوه لویان، چې څوارلس پېړۍ له هوا، جګړې او امپراتوریو ژوندي پاتې شوي وو، په څو ورځو کې ولوېدل.',
          },
          {
            en: 'What stands in the niches now is absence — and it has become a memorial the whole world recognises, protected in law as part of a World Heritage cultural landscape.',
            fa: 'آنچه امروز در طاقچه‌ها برجاست، نبودن است — و به یادمانی بدل شده که همهٔ جهان می‌شناسد و قانون از آن به‌صورت بخشی از یک چشم‌انداز فرهنگی میراث جهانی نگهبانی می‌کند.',
            ps: 'هغه څه چې نن په طاقچو کې پاتې دي، نشتوالی دی — او په هغه یادګار بدل شوی چې ټوله نړۍ یې پېژني او قانون یې د نړیوال میراث د کلتوري منظرې د یوې برخې په توګه ساتي.',
          },
        ],
        image: {
          src: worldMedia('bamiyan/s3.webp'),
          credit: P('Carl Montgomery', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Buddhas_of_Bamiyan4.jpg'),
          caption: {
            en: 'Inside the great Buddha\'s empty niche — the hollow left by the March 2001 dynamiting. No free photograph of the dynamiting itself exists; this is its aftermath.',
            fa: 'درون طاقچهٔ خالی بودای بزرگ — حفره‌ای که از انفجار مارچ ۲۰۰۱ ماند. هیچ عکس آزادی از خود انفجار نیست؛ این پیامد آن است.',
            ps: 'د لوی بودا د تشې طاقچې دننه — هغه تشه چې د ۲۰۰۱ د مارچ له چاودنې پاتې شوه. له چاودنې پخپله هېڅ ازاد عکس نشته؛ دا یې پایله ده.',
          },
        },
      },
      {
        heading: { en: 'What remains', fa: 'آنچه مانده است', ps: 'هغه څه چې پاتې دي' },
        body: [
          {
            en: 'In 2003 UNESCO inscribed the whole valley — cliffs, caves, murals and the fortress ruin of Shahr-e Gholghola — as a World Heritage Site, and placed it on the Danger list so the protection would be real.',
            fa: 'در ۲۰۰۳ یونسکو تمام دره را — صخره‌ها، غارها، نقاشی‌ها و ویرانهٔ دژ شهر غلغله — میراث جهانی نوشت و در فهرست خطر جایش داد تا حفاظت واقعی باشد.',
            ps: 'په ۲۰۰۳ کې یونسکو ټوله دره — ډبرې، سمڅې، نقاشۍ او د شهر غلغله د کلا کنډوالې — نړیوال میراث ولیکه او د خطر په نوملړ کې یې کېښوده تر څو ساتنه رښتینې وي.',
          },
          {
            en: 'The Buddhas are gone. The valley is not: its painted caves still hold the world’s first oil paintings, and its people still farm the green ribbon of land the giants watched for fourteen centuries.',
            fa: 'بوداها رفته‌اند. دره نرفته است: غارهای نقاشی‌شده‌اش هنوز نخستین نقاشی‌های روغنی جهان را در خود دارند و مردمش هنوز نوار سبز زمینی را کشت می‌کنند که غول‌ها چهارده قرن بر آن نگریستند.',
            ps: 'بوداګان تللي دي. دره نه ده تللې: نقاشي شوې سمڅې یې لا هم د نړۍ لومړنۍ تېلي نقاشۍ لري او خلک یې لا هم د ځمکې هغه شنه پټۍ کري چې لویانو څوارلس پېړۍ پرې کتل.',
          },
        ],
        image: {
          src: worldMedia('bamiyan/s4.webp'),
          credit: P('Tracy Hunter', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:City_of_Screams_in_Bamiyan.jpg'),
          caption: {
            en: 'Shahr-e Gholghola, the \'City of Screams\' — the fortress ruin above Bamiyan named in the 2003 UNESCO inscription.',
            fa: 'شهر غلغله، «شهر فریادها» — ویرانهٔ دژی بر فراز بامیان که در ثبت ۲۰۰۳ یونسکو نام برده شد.',
            ps: 'شهر غلغله، «د چیغو ښار» — د بامیانو پر سر د کلا کنډوالې چې د ۲۰۰۳ په یونسکو ثبت کې نومول شوې.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('bamiyan/closer.webp'),
      credit: P('Monikajoannah', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bamyan.jpg'),
      caption: {
        en: 'The empty niche of the great Buddha. The frame of loss is also a frame of protection: the valley guards what remains.',
        fa: 'طاقچهٔ خالی بودای بزرگ. قابِ از دست رفتن، قابِ حفاظت هم هست: دره از آنچه مانده نگهبانی می‌کند.',
        ps: 'د لوی بودا تشه طاقچه. د بایللو چوکاټ د ساتنې چوکاټ هم دی: دره هغه څه ساتي چې پاتې دي.',
      },
    },
    facts: [
      {
        text: { en: 'The taller Buddha stood 55 metres — for some 1,400 years among the tallest standing Buddhas in the world.', fa: 'بودای بلندتر ۵۵ متر بود — نزدیک به ۱٬۴۰۰ سال از بلندترین بوداهای ایستادهٔ جهان.', ps: 'لوړ بودا ۵۵ متره و — نږدې ۱٬۴۰۰ کاله د نړۍ له تر ټولو لوړو ولاړو بوداګانو څخه.' },
        source: 'UNESCO World Heritage Centre (list 208)',
      },
      {
        text: { en: 'In 2008, ESRF synchrotron analysis proved Bamiyan’s murals used drying oils in the mid-7th century — the earliest clear oil paintings known.', fa: 'در ۲۰۰۸، تحلیل سینکروترون ESRF ثابت کرد نقاشی‌های بامیان در میانهٔ قرن هفتم از روغن‌های خشک‌شونده بهره گرفته‌اند — کهن‌ترین نقاشی‌های روغنی روشنِ شناخته‌شده.', ps: 'په ۲۰۰۸ کې، د ESRF سینکروټرون شننې ثابته کړه چې د بامیانو نقاشیو د اوومې پېړۍ په نیمایي کې وچېدونکي تېل کارولي — تر ټولو پخوانۍ روښانه پېژندل شوې تېلي نقاشۍ.' },
        source: 'Journal of Analytical Atomic Spectrometry (2008), via ESRF / ScienceDaily',
      },
      {
        text: { en: 'The pilgrim Xuanzang described the valley in AD 630: more than ten monasteries and a thousand monks.', fa: 'زائر شوان‌زانگ دره را در ۶۳۰ میلادی چنین وصف کرد: بیش از ده صومعه و هزار راهب.', ps: 'زیارت کوونکی شوان‌زانګ دره په ۶۳۰ میلادي کې داسې بیان کړه: له لسو ډېرې خانقاوې او زر راهبان.' },
        source: 'Xuanzang’s travel record, via UNESCO (list 208)',
      },
    ],
    sources: [
      { label: 'UNESCO — Cultural Landscape and Archaeological Remains of the Bamiyan Valley', url: 'https://whc.unesco.org/en/list/208/' },
      { label: 'ScienceDaily — ESRF: earliest oil paintings (2008)', url: 'https://www.sciencedaily.com/releases/2008/04/080422083309.htm' },
      { label: 'Wikipedia — Buddhas of Bamiyan', url: 'https://en.wikipedia.org/wiki/Buddhas_of_Bamiyan' },
    ],
    credits: [
      'Hero and detail photographs: Monikajoannah — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Valley photograph: Afghanistan Matters — CC BY 2.0 — via Wikimedia Commons.',
      'Cave mural: Bamiyan painters, 6th–7th century — public domain. Section photographs: Carl Montgomery — CC BY 2.0; Tracy Hunter — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['minaret-of-jam', 'band-e-amir', 'tillya-tepe'],
  },
  {
    slug: 'ai-khanoum',
    sections: [
      {
        heading: { en: 'A Greek city at the edge of the world', fa: 'شهری یونانی در لبهٔ جهان', ps: 'د نړۍ په څنډه کې یو یوناني ښار' },
        body: [
          {
            en: 'Around 300 BC, where the Oxus meets the Kokcha in today’s Takhar, Greek soldiers and settlers founded a complete Greek city: palace, temples, a gymnasium for athletes, and a theatre for some 6,000 people — larger than Babylon’s.',
            fa: 'حدود ۳۰۰ پیش از میلاد، جایی که آمو به کوکچه می‌رسد در تخار امروز، سربازان و مهاجران یونانی شهری کاملاً یونانی بنیان گذاشتند: کاخ، نیایشگاه‌ها، ورزشگاهی برای ورزشکاران و تئاتری برای نزدیک به ۶٬۰۰۰ تن — بزرگ‌تر از تئاتر بابل.',
            ps: 'شاوخوا ۳۰۰ مخزېږد، هلته چې آمو د نن په تخار کې له کوکچې سره ګډېږي، یوناني سرتېرو او مېشتو خلکو یو بشپړ یوناني ښار بنسټ کېښود: ماڼۍ، معبدونه، د لوبغاړو لپاره ورزشځای او د شاوخوا ۶٬۰۰۰ کسانو لپاره تیاتر — د بابل له تیاتر څخه لوی.',
          },
          {
            en: 'This was no camp. Ai-Khanoum had streets, fountains, a treasury and a hero-shrine — the full furniture of Greek life, planted at the far north-eastern edge of the Greek world.',
            fa: 'اینجا اردوگاه نبود. آی‌خانم خیابان‌ها، فواره‌ها، خزانه و زیارتگاهی برای قهرمان بنیان‌گذار داشت — تمام اسباب زندگی یونانی، نشانده‌شده در دورترین لبهٔ شمال‌شرقی جهان یونانی.',
            ps: 'دا کمپ نه و. ای خانم سړکونه، فوارې، خزانه او د بنسټګر اتل زیارت درلود — د یوناني ژوند ټول سامان، د یوناني نړۍ په تر ټولو لرې شمال ختیځه څنډه کې کېنول شوی.',
          },
        ],
        image: {
          src: worldMedia('ai-khanoum/s2.webp'),
          credit: P('World Imaging', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:AiKhanoumSunDial.jpg'),
          caption: {
            en: 'A sundial from Ai-Khanoum\'s gymnasium, 3rd century BC — a museum piece today, in the Musée Guimet, Paris; not the site itself.',
            fa: 'ساعت آفتابی از ورزشگاه آی‌خانم، قرن سوم پیش از میلاد — امروز شیئی موزیمی است، در موزیم گیمهٔ پاریس؛ خود محوطه نیست.',
            ps: 'د ای خانم له ورزشځای څخه یو لمریز ساعت، درېیمه پېړۍ مخزېږد — نن یو موزیمي شی دی، د پاریس په ګیمه موزیم کې؛ پخپله ځای نه دی.',
          },
        },
      },
      {
        heading: { en: 'Delphi on the Oxus', fa: 'دلفی بر کرانهٔ آمو', ps: 'د آمو پر غاړه ډلفي' },
        body: [
          {
            en: 'In the shrine of Kineas, the city’s founder, stood a stone carved with wise sayings — the maxims of Delphi, copied by the philosopher Clearchus and carried thousands of kilometres from Greece to the Oxus.',
            fa: 'در زیارتگاه کینه‌آس، بنیان‌گذار شهر، سنگی ایستاده بود با گفته‌هایی حکیمانه — اندرزهای دلفی، که فیلسوف کلیرخوس نسخه‌برداری کرده و هزاران کیلومتر از یونان تا آمو آورده بود.',
            ps: 'د ښار د بنسټګر کینیاس په زیارت کې یوه ډبره ولاړه وه چې حکیمانه ویناوې پرې کاږل شوې وې — د ډلفي اندرزونه، چې فیلسوف کلیرخوس کاپي کړي او له یونان څخه زرګونه کیلومتره آمو ته راوړي وو.',
          },
          {
            en: '“Know yourself” was read here, under Central Asian stars. The city’s people spoke Greek, worshipped Greek gods, and buried their dead in Greek style — at the meeting of Persia, India and the steppe.',
            fa: '«خودت را بشناس» اینجا، زیر ستارگان آسیای میانه خوانده می‌شد. مردم شهر یونانی سخن می‌گفتند، خدایان یونانی را می‌پرستیدند و مردگانشان را به شیوهٔ یونانی دفن می‌کردند — در محل تلاقی فارس، هند و استپ.',
            ps: '«ځان وپېژنه» دلته، د منځنۍ آسیا تر ستورو لاندې لوستل کېده. د ښار خلکو یوناني خبرې کولې، یوناني خدایان یې لمانځل او مړي یې په یوناني ډول خښول — د فارس، هند او سټیپ په ګډون ځای کې.',
          },
        ],
        image: {
          src: worldMedia('ai-khanoum/s3.webp'),
          credit: P('World Imaging', 'Public domain', 'https://commons.wikimedia.org/wiki/File:KineasInscriptionSharp.jpg'),
          caption: {
            en: 'The Inscription of Kineas, 2nd century BC: the founder\'s-shrine stone that carried the maxims of Delphi to the Oxus (Musée Guimet, Paris).',
            fa: 'کتیبهٔ کینه‌آس، قرن دوم پیش از میلاد: سنگ زیارتگاه بنیان‌گذار که اندرزهای دلفی را تا آمو آورد (موزیم گیمه، پاریس).',
            ps: 'د کینیاس لیکنه، دوهمه پېړۍ مخزېږد: د بنسټګر د زیارت ډبره چې د ډلفي اندرزونه یې آمو ته راوړل (د پاریس ګیمه موزیم).',
          },
        },
      },
      {
        heading: { en: 'One hundred and fifty years of life', fa: 'صد و پنجاه سال زندگی', ps: 'سل پنځوس کاله ژوند' },
        body: [
          {
            en: 'Ai-Khanoum lived for about a century and a half. Around 145 BC, nomad invasions destroyed it. The plain kept its secret under dust and farmland for two thousand years.',
            fa: 'آی‌خانم نزدیک به یک قرن و نیم زیست. حدود ۱۴۵ پیش از میلاد، هجوم کوچ‌نشینان ویرانش کرد. دشت رازش را دو هزار سال زیر غبار و کشتزار نگه داشت.',
            ps: 'ای خانم نږدې یو نیم قرن ژوند وکړ. شاوخوا ۱۴۵ مخزېږد، د کوچیانو بریدونو هغه ویجاړ کړ. ډاګ یې راز دوه زره کاله تر دوړو او کروندو لاندې وساته.',
          },
          {
            en: 'Its objects tell the city’s reach: an Indian plate carved with a Hindu myth, Greek coins, and stone gargoyles shaped like lions — three worlds in one treasury.',
            fa: 'اشیایش گسترهٔ شهر را بازمی‌گویند: بشقابی هندی با اسطوره‌ای هندو، سکه‌های یونانی و ناودان‌های سنگی به شکل شیر — سه جهان در یک خزانه.',
            ps: 'شیان یې د ښار پراخوالی بیانوي: یو هندي قاب چې هندو افسانه پرې کاږل شوې، یوناني سکې او د زمریانو په ډول ډبرینې ناوې — درې نړۍ په یوه خزانه کې.',
          },
        ],
        image: {
          src: worldMedia('ai-khanoum/s1.webp'),
          credit: P('Unknown author (Wikimedia Commons)', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ai_Khanoum_landscape.jpg'),
          caption: {
            en: 'The plain of Ai-Khanoum today — the city lies between the two rivers.',
            fa: 'دشت آی‌خانم امروز — شهر میان دو رود خفته است.',
            ps: 'د ای خانم ډاګ نن — ښار د دوو سیندونو ترمنځ پروت دی.',
          },
        },
      },
      {
        heading: { en: 'Found by a king’s hunting trip', fa: 'یافته‌شده در شکار یک شاه', ps: 'د یوه پاچا په ښکار کې موندل شوی' },
        body: [
          {
            en: 'In 1961, King Zahir Shah, hunting in the north, was shown ancient remains — and the lost city was found again. French archaeologists under Paul Bernard excavated it from 1964 to 1978.',
            fa: 'در ۱۹۶۱، شاه ظاهرشاه که در شمال شکار می‌کرد، بازمانده‌های باستانی را دید — و شهر گمشده دوباره یافت شد. باستان‌شناسان فرانسوی به سرپرستی پل برنار از ۱۹۶۴ تا ۱۹۷۸ آن را کاویدند.',
            ps: 'په ۱۹۶۱ کې، پاچا ظاهر شاه چې په شمال کې ښکار کاوه، لرغوني پاتې شوني ورته وښودل شول — او ورک ښار بیا وموندل شو. فرانسوي لرغونپوهانو د پول برنار په مشرۍ له ۱۹۶۴ څخه تر ۱۹۷۸ پورې هغه وکینده.',
          },
          {
            en: 'Honesty requires the hard part: after the excavations ended, the site was looted in the war years. What survives in museums — like the gargoyles in Kabul’s National Museum — carries the city’s memory now.',
            fa: 'صداقت بخش سخت را می‌طلبد: پس از پایان کاوش‌ها، محوطه در سال‌های جنگ غارت شد. آنچه در موزیم‌ها مانده — چون ناودان‌هایی در موزیم ملی کابل — امروز حافظهٔ شهر را بر دوش دارد.',
            ps: 'رښتیا سخته برخه غواړي: له کیندنو وروسته، ځای د جګړې په کلونو کې لوټ شو. هغه څه چې په موزیمونو کې پاتې دي — لکه د کابل په ملي موزیم کې ناوې — نن د ښار یاد پر اوږو لري.',
          },
        ],
        image: {
          src: worldMedia('ai-khanoum/s4.webp'),
          credit: P('Marco Prins', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ai_Khanoum_Ostraca_from_the_treasury.jpg'),
          caption: {
            en: 'Treasury ostraca from Ai-Khanoum — inscribed potsherds found in the French excavations of 1964–78, after the 1961 rediscovery. No photograph of the rediscovery itself exists.',
            fa: 'اوستراکاهای خزانه از آی‌خانم — تکه‌های سفال نوشته‌دار که در کاوش‌های فرانسوی ۱۹۶۴–۷۸، پس از یافتن دوبارهٔ ۱۹۶۱، به دست آمدند. هیچ عکسی از خود آن یافتن نیست.',
            ps: 'له ای خانم څخه د خزانې اوستراکاوې — لیکل شوي خټین ټوټې چې د فرانسوي کیندنو په ۱۹۶۴–۷۸ کې، د ۱۹۶۱ له بیا موندلو وروسته، وموندل شوې. له هغې موندنې پخپله هېڅ عکس نشته.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('ai-khanoum/closer.webp'),
      credit: P('Ninara', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Ai-Khanoum_gargoyles,_National_Museum_of_Afghanistan.jpg'),
      caption: {
        en: 'These lion gargoyles drained a palace roof at Ai-Khanoum. Greek hands carved them on the Oxus, 2,300 years ago.',
        fa: 'این ناودان‌های شیری آب بام کاخی در آی‌خانم را می‌بردند. دست‌های یونانی آن‌ها را ۲٬۳۰۰ سال پیش بر کرانهٔ آمو تراشیدند.',
        ps: 'دې زمري ناوو د ای خانم د یوې ماڼۍ له بام څخه اوبه وړې. یوناني لاسونو هغه ۲٬۳۰۰ کاله دمخه د آمو پر غاړه تراشلې.',
      },
    },
    facts: [
      {
        text: { en: 'Its theatre held about 6,000 people — larger than the theatre of Babylon.', fa: 'تئاترش نزدیک به ۶٬۰۰۰ تن را جای می‌داد — بزرگ‌تر از تئاتر بابل.', ps: 'تیاتر یې شاوخوا ۶٬۰۰۰ کسان ځایول — د بابل له تیاتر څخه لوی.' },
        source: 'Encyclopaedia Iranica — Ai Khanum',
      },
      {
        text: { en: 'A stone in the founder’s shrine carried maxims copied from Delphi, thousands of kilometres away.', fa: 'سنگی در زیارتگاه بنیان‌گذار، اندرزهایی را داشت که از دلفی، هزاران کیلومتر دورتر، نسخه‌برداری شده بود.', ps: 'د بنسټګر په زیارت کې یوې ډبرې هغه اندرزونه لرل چې له ډلفي څخه، زرګونه کیلومتره لرې، کاپي شوي وو.' },
        source: 'Encyclopaedia Iranica — Ai Khanum',
      },
      {
        text: { en: 'French archaeologists excavated the city from 1964 to 1978, after its accidental rediscovery in 1961.', fa: 'باستان‌شناسان فرانسوی از ۱۹۶۴ تا ۱۹۷۸ شهر را کاویدند، پس از آن که در ۱۹۶۱ به‌تصادف دوباره یافت شد.', ps: 'فرانسوي لرغونپوهانو له ۱۹۶۴ څخه تر ۱۹۷۸ پورې ښار وکینده، وروسته له هغه چې په ۱۹۶۱ کې په ناڅاپي توګه بیا وموندل شو.' },
        source: 'Encyclopaedia Iranica — Ai Khanum',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Ai Khanum', url: 'https://www.iranicaonline.org/articles/ai-khanum/' },
      { label: 'Wikipedia — Ai-Khanoum', url: 'https://en.wikipedia.org/wiki/Ai_Khanoum' },
    ],
    credits: [
      'Hero and detail photographs (gargoyles, National Museum of Afghanistan): Ninara — CC BY 2.0 — via Wikimedia Commons.',
      'Site photograph: unknown author — CC0 — via Wikimedia Commons.',
      'Section photographs: World Imaging — CC BY-SA 3.0 and public domain; Marco Prins — CC0 — via Wikimedia Commons.',
    ],
    related: ['tillya-tepe', 'minaret-of-jam', 'herat-citadel'],
  },
  {
    slug: 'begram',
    sections: [
      {
        heading: { en: 'A summer capital where the roads met', fa: 'پایتخت تابستانی‌ای که راه‌ها در آن به هم می‌رسیدند', ps: 'اوړي پلازمېنه چې لارې پکې سره ګډېدې' },
        body: [
          {
            en: 'Begram, 80.5 kilometres north of Kabul, is the site of ancient Kāpiśa — the summer capital of the Kushan empire in the first and second centuries AD, set where the roads from India, China and the Roman west crossed.',
            fa: 'بگرام، ۸۰٫۵ کیلومتر شمال کابل، جایگاه کاپیسای باستان است — پایتخت تابستانی امپراتوری کوشان در قرن‌های اول و دوم میلادی، آنجا که راه‌های هند، چین و غرب رومی به هم می‌رسیدند.',
            ps: 'بګرام، د کابل ۸۰٫۵ کیلومتره شمال ته، د لرغوني کاپیسا ځای دی — په لومړۍ او دوهمه میلادي پېړۍ کې د کوشان د امپراتورۍ اوړي پلازمېنه، هلته چې د هند، چین او رومي لوېدیځ لارې سره ګډېدې.',
          },
          {
            en: 'The French archaeologist Joseph Hackin excavated the site in 1936–1940. What he found inside one large Kushan-period building made Begram famous in museums across the world.',
            fa: 'باستان‌شناس فرانسوی، ژوزف هاکن، در ۱۹۳۶–۱۹۴۰ این جایگاه را کاوید. آنچه در یک ساختمان بزرگ دوران کوشان یافت، بگرام را در موزیم‌های سراسر جهان مشهور کرد.',
            ps: 'فرانسوي لرغونپوه جوزیف هاکن په ۱۹۳۶–۱۹۴۰ کې دا ځای وکینده. هغه څه چې یې د کوشان د دورې په یوه لویه ودانۍ کې وموندل، بګرام یې د نړۍ په موزیمونو کې مشهور کړ.',
          },
        ],
        image: {
          src: worldMedia('begram/s1.webp'),
          credit: P('World Imaging', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BegramSerapis.jpg'),
          caption: {
            en: 'A bronze statuette of Serapis from the Begram hoard — an Egyptian god in Roman bronze, buried in Afghanistan. Musée Guimet, Paris.',
            fa: 'پیکرهٔ برنزی سراپیس از گنجینهٔ بگرام — خدایی مصری در برنز رومی، دفن‌شده در افغانستان. موزیم گیمه، پاریس.',
            ps: 'د بګرام له خزانې څخه د سراپیس برونزي بوت — یو مصري خدای په رومي برونزو کې، په افغانستان کې خښ شوی. د ګیمه موزیم، پاریس.',
          },
        },
      },
      {
        heading: { en: 'Two rooms, walled shut', fa: 'دو اتاق، با دیوار بسته‌شده', ps: 'دوه کوټې، په دېوال تړل شوې' },
        body: [
          {
            en: 'In 1937 and again in 1939, the excavators broke into two strong rooms — Rooms 10 and 13 — that had been walled up inside the building and never reopened: a treasure sealed by its owners, and never reclaimed.',
            fa: 'در ۱۹۳۷ و بار دیگر در ۱۹۳۹، کاوشگران دو اتاق گنجینه را گشودند — اتاق‌های ۱۰ و ۱۳ — که درون ساختمان با دیوار بسته شده و هرگز باز نشده بودند: گنجینه‌ای که صاحبانش مهرش کردند و هرگز بازپس نگرفتند.',
            ps: 'په ۱۹۳۷ او بیا په ۱۹۳۹ کې، کېندونکو دوه د خزانې کوټې پرانستې — ۱۰ او ۱۳ کوټې — چې په ودانۍ کې دننه په دېوال تړل شوې وې او هېڅکله نه وې پرانستل شوې: یوه خزانه چې خاوندانو یې مهر کړه او هېڅکله یې بېرته وانخیسته.',
          },
          {
            en: 'Inside lay the whole Silk Road in two rooms: lacquer from Han-dynasty China; ornamental glassware, probably from Roman Alexandria; bronze statuettes; vessels of bronze, porphyry and alabaster; some fifty plaster casts — and more than a thousand carved ivory and bone plaques from India, worked in the styles of Mathurā and Amarāvatī.',
            fa: 'درون آن‌ها تمام راه ابریشم در دو اتاق بود: لاکی از چین دودمان هان؛ شیشه‌های زینتی، احتمالاً از اسکندریهٔ رومی؛ پیکره‌های برنزی؛ ظرف‌هایی از برنز، پورفیری و مرمر سفید؛ نزدیک پنجاه قالب گچی — و بیش از هزار لوح کنده‌کاری‌شده از عاج و استخوان از هند، ساخته‌شده به سبک‌های ماتورا و آماراواتی.',
            ps: 'دننه ټوله د ورېښمو لاره په دوو کوټو کې وه: د هان د دود له چین څخه لاک؛ زینتي ښیښې، شونې ده له رومي سکندریې څخه؛ برونزي بوتان؛ د برونزو، پورفیري او الاباسټر لوښي؛ شاوخوا پنځوس د ګچو قالبونه — او له هند څخه له زرو ډېر کنده شوي عاج او هډوکي تختې، د ماتورا او اماراواتي په سبکونو جوړې شوې.',
          },
        ],
        image: {
          src: worldMedia('begram/s2.webp'),
          credit: P('Vassil', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Europe_Begram_Guimet_18117.jpg'),
          caption: {
            en: 'Enamelled glass from the hoard, painted with Europa and the bull — a Greek myth on Roman glass, buried at Begram. Musée Guimet.',
            fa: 'شیشهٔ میناکاری‌شده از گنجینه، با نقش اروپا و گاو — اسطوره‌ای یونانی بر شیشهٔ رومی، دفن‌شده در بگرام. موزیم گیمه.',
            ps: 'له خزانې څخه مینا کاري شوې ښیښه، د اروپا او غویي په نقش — یو یوناني افسانه پر رومي ښیښه، په بګرام کې خښه شوې. د ګیمه موزیم.',
          },
        },
      },
      {
        heading: { en: 'Divided between Kabul and Paris', fa: 'میان کابل و پاریس تقسیم‌شده', ps: 'د کابل او پاریس تر منځ وېشل شوې' },
        body: [
          {
            en: 'Under the partage of 1922 — the sharing arrangement of the excavation age — the treasure was divided: it is held today largely by the National Museum of Afghanistan in Kabul, with a share at the Musée Guimet in Paris, where the photographs on this page were taken.',
            fa: 'بر پایهٔ پارتاژ ۱۹۲۲ — ترتیب تقسیم دوران کاوش — گنجینه تقسیم شد: امروز بخش بزرگش در موزیم ملی افغانستان در کابل است و سهمی در موزیم گیمه در پاریس، جایی که عکس‌های این صفحه گرفته شده‌اند.',
            ps: 'د ۱۹۲۲ د پارتاژ له مخې — د کېندنې د دورې د وېش ترتیب — خزانه ووېشل شوه: نن یې لویه برخه په کابل کې د افغانستان په ملي موزیم کې ده او یوه برخه یې په پاریس کې د ګیمه په موزیم کې، چېرته چې د دې پاڼې انځورونه اخیستل شوي دي.',
          },
          {
            en: 'Two sealed rooms kept an entire crossroads. China, Rome and India, buried together in one Afghan city — the Silk Road not as a line on a map, but as objects you can still stand in front of.',
            fa: 'دو اتاق مهرشده یک چهارراه کامل را نگه داشتند. چین، روم و هند، با هم در یک شهر افغان دفن‌شده — راه ابریشم نه چون خطی بر نقشه، بلکه چون چیزهایی که هنوز می‌توان برابرشان ایستاد.',
            ps: 'دوه مهر شوې کوټې یوه بشپړه څلورلاره وساتله. چین، روم او هند، په یوه افغان ښار کې سره خښ شوي — د ورېښمو لاره نه د نقشې پر کرښه، بلکې د هغو شیانو په توګه چې اوس هم یې په وړاندې درېدلی شې.',
          },
        ],
      },
      {
        heading: { en: 'The storeroom reading', fa: 'خوانش انبار', ps: 'د زېرمه‌ځي لوست' },
        body: [
          {
            en: 'Read the two rooms again, as a merchant would. Walled up and sealed inside a merchant quarter, holding the goods of three worlds at once, they look less like a king’s treasure vault than like a warehouse — stock in transit at the junction city, waiting out a bad season that, for its owners, never ended.',
            fa: 'دو اتاق را دوباره بخوان، چون تاجری. دیوارگرفته و مهرشده در محلهٔ تاجران، نگهدارندهٔ کالای سه جهان در یک زمان، کمتر به خزانهٔ شاه می‌مانند تا به انبار — جنس در گذر در شهر گره‌گاه، در انتظار فصلی بد که برای صاحبانش هرگز پایان نیافت.',
            ps: 'دوه کوټې بیا ولوله، لکه یو سوداګر. په سوداګریزه محله کې دېوال نیول شوې او مهر شوې، په یو وخت کې د درېیو نړیو توکي ساتونکې، لږ د پاچا خزانې ته ورته دي او زیات یوې زېرمه‌ځي ته — په ګنډ ښار کې په تېرېدو کې توکي، د هغه بد موسم په تمه چې د خاوندانو لپاره یې هېڅکله پای ته ونه رسېد.',
          },
          {
            en: 'That is the reading this library keeps: Begram grew rich on commerce rather than conquest. The city fell; the storeroom outlasted it — and what it stored is now the evidence, in the Lapis Trade and Silk Road Entrepôts stories nearby, that the junction was a business before it was ever a battlefield.',
            fa: 'این خوانشی است که این کتابخانه نگه می‌دارد: بگرام از تجارت ثروتمند شد، نه از فتح. شهر افتاد؛ انبار از آن بیشتر زیست — و آنچه انبار کرد اکنون گواه است، در داستان‌های تجارت لاجورد و گره‌گاه‌های راه ابریشم در همین نزدیکی، که گره‌گاه پیش از آن‌که میدان جنگ باشد کسب‌وکار بود.',
            ps: 'دا هغه لوست دی چې دا کتابتون یې ساتي: بګرام له سوداګرۍ شتمن شو، نه له فتحې. ښار ولوېد؛ زېرمه‌ځای ترې زیات وژوندېد — او هغه چې زېرمه یې کړل اوس ګواه دی، دلته نږدې د لاجوردو سوداګرۍ او د ورېښمو لارې د ګنډ ځایونو په کیسو کې، چې ګنډل مخکې له دې چې د جګړې ډګر وي کاروبار و.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('begram/closer.webp'),
      credit: P('Carole Raddato', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Begram_Treasure,_Afghanistan,_Guimet_Museum,_Paris_(51069300147).jpg'),
      caption: {
        en: 'Painted glass beakers from the Begram hoard at the Musée Guimet — Roman glass that travelled the Silk Road to Afghanistan.',
        fa: 'جام‌های شیشه‌ای نقاشی‌شده از گنجینهٔ بگرام در موزیم گیمه — شیشهٔ رومی که از راه ابریشم به افغانستان سفر کرد.',
        ps: 'د بګرام له خزانې څخه نقاشي شوې ښیښه‌یي جامونه د ګیمه په موزیم کې — رومي ښیښه چې د ورېښمو په لاره افغانستان ته سفر وکړ.',
      },
    },
    facts: [
      {
        text: { en: 'More than 1,000 carved ivory and bone plaques were found in the hoard.', fa: 'بیش از ۱٬۰۰۰ لوح کنده‌کاری‌شده از عاج و استخوان در گنجینه یافت شد.', ps: 'په خزانه کې له ۱٬۰۰۰ ډېر کنده شوي عاج او هډوکي تختې وموندل شوې.' },
        source: 'British Museum — Technical Research Bulletin (2012)',
      },
      {
        text: { en: 'The treasure was found in two walled strong rooms, opened in 1937 and 1939.', fa: 'گنجینه در دو اتاق دیواردار یافت شد که در ۱۹۳۷ و ۱۹۳۹ گشوده شدند.', ps: 'خزانه په دوو دېوال لرونکو کوټو کې وموندل شوه چې په ۱۹۳۷ او ۱۹۳۹ کې پرانستل شوې.' },
        source: 'British Museum — Technical Research Bulletin (2012)',
      },
      {
        text: { en: 'Begram was the Kushan summer capital, 80.5 km north of Kabul.', fa: 'بگرام پایتخت تابستانی کوشان‌ها بود، ۸۰٫۵ کیلومتر شمال کابل.', ps: 'بګرام د کوشانیانو اوړي پلازمېنه وه، د کابل ۸۰٫۵ کیلومتره شمال ته.' },
        source: 'Encyclopaedia Iranica — BEGRĀM',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BEGRĀM', url: 'https://www.iranicaonline.org/articles/begram-the-site-of-ancient-kapisa-is-located-80/' },
      { label: 'Musée Guimet — the Begram treasure', url: 'https://www.guimet.fr/en' },
    ],
    credits: [
      'Photographs: World Imaging — CC BY-SA 3.0; Vassil — public domain; Carole Raddato — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['ai-khanoum', 'tillya-tepe', 'the-lapis-trade', 'silk-road-entrepots'],
  },
  {
    slug: 'herat-citadel',
    sections: [
      {
        heading: { en: 'The oldest address in Herat', fa: 'کهن‌ترین نشانی هرات', ps: 'د هرات تر ټولو پخوانی پته' },
        body: [
          {
            en: 'On a mound above Herat’s old city stands a fortress some 250 metres long. Tradition credits the first citadel on this hill to the age of Alexander the Great, who took the city around 330 BC.',
            fa: 'بر تپه‌ای بالای شهر کهنهٔ هرات، دژی نزدیک به ۲۵۰ متر طول ایستاده است. روایت، نخستین ارگ این تپه را به عصر اسکندر بزرگ می‌رساند، که شهر را حدود ۳۳۰ پیش از میلاد گرفت.',
            ps: 'د هرات د زاړه ښار پر سر پر یوه غونډۍ یوه کلا ولاړه ده چې شاوخوا ۲۵۰ متره اوږده ده. روایت د دې غونډۍ لومړی ارګ د لوی سکندر وخت ته رسوي، چا چې ښار شاوخوا ۳۳۰ مخزېږد ونیوه.',
          },
          {
            en: 'Every power that held Herat held this mound. To lose the citadel was to lose the city — so each conqueror rebuilt it, and each rebuilding left its layer in the walls.',
            fa: 'هر قدرتی که هرات را داشت، این تپه را داشت. از دست دادن ارگ یعنی از دست دادن شهر — پس هر فاتحی بازسازی‌اش کرد و هر بازسازی لایه‌اش را در دیوارها گذاشت.',
            ps: 'هر ځواک چې هرات یې درلود، دا غونډۍ یې درلوده. د ارګ بایلل د ښار بایلل وو — نو هر فاتح هغه بیا جوړ کړ او هرې بیا جوړونې خپل پوړ په دیوالونو کې پرېښود.',
          },
        ],
        image: {
          src: worldMedia('herat-citadel/s2.webp'),
          credit: P('Unknown artist', 'Public domain', 'https://commons.wikimedia.org/wiki/File:1879_Citadel_of_Herat.jpg'),
          caption: {
            en: 'The citadel from the north-east in 1879 — already ancient when this view was made.',
            fa: 'ارگ از شمال‌شرق در ۱۸۷۹ — وقتی این نما ساخته شد، خود کهن بود.',
            ps: 'ارګ له شمال ختیځ څخه په ۱۸۷۹ کې — کله چې دا منظره جوړه شوه، هغه لا له وړاندې پخوانی و.',
          },
        },
      },
      {
        heading: { en: 'Destroyed and reborn', fa: 'ویران‌شده و از نو زاده', ps: 'ویجاړ شوی او له سره زېږېدلی' },
        body: [
          {
            en: 'Genghis Khan smashed the fortress in 1222. The Kart kings rebuilt it from 1245; Timur tore it down again; and after 1415 Shah Rukh, Timur’s son, raised it once more in baked brick — much of what you see today is his.',
            fa: 'چنگیز خان در ۱۲۲۲ دژ را درهم کوبید. شاهان کرت از ۱۲۴۵ بازسازی‌اش کردند؛ تیمور دوباره ویرانش کرد؛ و پس از ۱۴۱۵ شاهرخ، پسر تیمور، آن را با خشت پخته از نو برافراشت — بخش بزرگی از آنچه امروز می‌بینید از اوست.',
            ps: 'چنګیز خان په ۱۲۲۲ کې کلا ماته کړه. د کرت پاچاهانو له ۱۲۴۵ څخه هغه بیا جوړه کړه؛ تیمور یې بیا ویجاړه کړه؛ او له ۱۴۱۵ وروسته شاهرخ، د تیمور زوی، هغه په پخو خښتو له سره پورته کړه — ډېره برخه یې چې نن وینئ د هغه ده.',
          },
        ],
        image: {
          src: worldMedia('herat-citadel/s1.webp'),
          credit: P('Artacoana', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Citadel_of_Alexander_in_Herat.jpg'),
          caption: {
            en: 'The Citadel of Alexander, Herat.',
            fa: 'ارگ اسکندر، هرات.',
            ps: 'د سکندر ارګ، هرات.',
          },
        },
      },
      {
        heading: { en: 'Nearly lost in peacetime', fa: 'تقریباً گمشده در زمان صلح', ps: 'په سوله کې نږدې ورک شوی' },
        body: [
          {
            en: 'The citadel survived conquerors — and nearly fell to a peacetime plan: in the 1950s it faced demolition. The plan was dropped, and the old fortress outlived the drawing boards too.',
            fa: 'ارگ از فاتحان جان به در برد — و نزدیک بود به دست طرحی در زمان صلح بیفتد: در دههٔ ۱۹۵۰ با ویرانی روبه‌رو بود. طرح کنار گذاشته شد و دژ کهن از تخته‌های نقشه‌کشی هم بیشتر عمر کرد.',
            ps: 'ارګ له فاتحانو ژوندی پاتې شو — او نږدې و چې د سولې په یوه پلان کې ولوېږي: په ۱۹۵۰مو کلونو کې له ویجاړولو سره مخ و. پلان پرېښودل شو او زړې کلا تر نقشو هم ډېر ژوند وکړ.',
          },
          {
            en: 'For long stretches it served as barracks and storehouse — useful, guarded, and slowly crumbling, while the city grew around its hill.',
            fa: 'در دوره‌های دراز سربازخانه و انبار بود — سودمند، نگهبانی‌شده و آرام‌آرام فرسورده، در حالی که شهر گرد تپه‌اش می‌رویید.',
            ps: 'په اوږدو وختونو کې هغه پوځي ځای او ګودام و — ګټور، ساتل شوی او ورو ورو نړېدونکی، په داسې حال کې چې ښار یې د غونډۍ په شاوخوا کې وده کوله.',
          },
        ],
        image: {
          src: worldMedia('herat-citadel/s3.webp'),
          credit: P('Koldo Hormaza', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Herat_Citadel.jpg'),
          caption: {
            en: 'The citadel unrestored in September 2005, months before the 2006–2011 restoration began.',
            fa: 'ارگ بازسازی‌نشده در سپتمبر ۲۰۰۵، ماه‌ها پیش از آغاز بازسازی ۲۰۰۶–۲۰۱۱.',
            ps: 'ارګ نا رغول شوی د ۲۰۰۵ په سپتمبر کې، د ۲۰۰۶–۲۰۱۱ له رغونې میاشتې دمخه.',
          },
        },
      },
      {
        heading: { en: 'Restored by Afghan hands', fa: 'بازسازی‌شده با دست‌های افغان', ps: 'په افغان لاسونو بیا جوړ شوی' },
        body: [
          {
            en: 'Between 2006 and 2011, hundreds of Afghan craftsmen restored the citadel by hand, with conservation support from the Aga Khan Trust for Culture — brick by brick, tower by tower.',
            fa: 'میان ۲۰۰۶ و ۲۰۱۱، صدها صنعتگر افغان ارگ را با دست بازسازی کردند، با پشتیبانی حفاظت از سوی بنیاد فرهنگی آقاخان — خشت‌به‌خشت، برج‌به‌برج.',
            ps: 'د ۲۰۰۶ او ۲۰۱۱ ترمنځ، سلګونو افغان کسبګرو ارګ په لاس بیا جوړ کړ، د آغا خان کلتوري بنسټ په ساتنیز ملاتړ — خښته په خښته، برج په برج.',
          },
          {
            en: 'Today it holds the National Museum of Herat, and its towers give the best view in the city — the same view defenders watched from, for two thousand years.',
            fa: 'امروز موزیم ملی هرات را در خود دارد و برج‌هایش بهترین چشم‌انداز شهر را می‌دهند — همان چشم‌اندازی که نگهبانان دو هزار سال از آن نگریستند.',
            ps: 'نن هغه د هرات ملي موزیم لري او برجونه یې د ښار تر ټولو ښه منظره ورکوي — هماغه منظره چې ساتونکو دوه زره کاله ورڅخه کتل.',
          },
        ],
        image: {
          src: worldMedia('herat-citadel/s4.webp'),
          credit: P('MSgt Kevin Wallace (U.S. Air Force)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:A_tower_at_the_Citadel_of_Herat_in_Herat,_Afghanistan,_Dec_111231-F-WU507-159.jpg'),
          caption: {
            en: 'A restored citadel tower in December 2011, the year the site museum opened.',
            fa: 'برجی بازسازی‌شده از ارگ در دسمبر ۲۰۱۱، سالی که موزیم محوطه گشوده شد.',
            ps: 'د ارګ یو رغول شوی برج د ۲۰۱۱ په ډسمبر کې، هغه کال چې د ځای موزیم پرانستل شو.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('herat-citadel/closer.webp'),
      credit: P('S.K. Vemmer (U.S. Department of State)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Citadel_in_Herat_in_2011.jpg'),
      caption: {
        en: 'Baked brick and towers above the old city — restored stone by stone, and reopened in 2011.',
        fa: 'خشت پخته و برج‌ها بر فراز شهر کهنه — سنگ‌به‌سنگ بازسازی‌شده و در ۲۰۱۱ بازگشایی‌شده.',
        ps: 'پخې خښتې او برجونه د زاړه ښار پر سر — ډبره په ډبره بیا جوړ شوي او په ۲۰۱۱ کې پرانستل شوي.',
      },
    },
    facts: [
      {
        text: { en: 'The first citadel on this mound is credited to the age of Alexander the Great, around 330 BC.', fa: 'نخستین ارگ این تپه به عصر اسکندر بزرگ، حدود ۳۳۰ پیش از میلاد، نسبت داده می‌شود.', ps: 'د دې غونډۍ لومړی ارګ د لوی سکندر وخت ته، شاوخوا ۳۳۰ مخزېږد، منسوبېږي.' },
        source: 'Archnet — Qala Ikhtiyaruddin, Herat',
      },
      {
        text: { en: 'Shah Rukh, son of Timur, rebuilt the citadel after 1415 — much of its present form is his.', fa: 'شاهرخ، پسر تیمور، پس از ۱۴۱۵ ارگ را بازسازی کرد — بخش بزرگی از شکل کنونی‌اش از اوست.', ps: 'شاهرخ، د تیمور زوی، له ۱۴۱۵ وروسته ارګ بیا جوړ کړ — ډېره برخه یې د اوسني ډول د هغه ده.' },
        source: 'Archnet — Qala Ikhtiyaruddin, Herat',
      },
      {
        text: { en: 'Afghan craftsmen restored it between 2006 and 2011; it now houses the National Museum of Herat.', fa: 'صنعتگران افغان میان ۲۰۰۶ و ۲۰۱۱ آن را بازسازی کردند؛ اکنون موزیم ملی هرات را در خود دارد.', ps: 'افغان کسبګرو د ۲۰۰۶ او ۲۰۱۱ ترمنځ هغه بیا جوړ کړ؛ اوس د هرات ملي موزیم پکې دی.' },
        source: 'Aga Khan Trust for Culture / Archnet',
      },
    ],
    sources: [
      { label: 'Archnet — Citadel of Herat', url: 'https://www.archnet.org/sites/6834' },
      { label: 'Wikipedia — Herat Citadel', url: 'https://en.wikipedia.org/wiki/Herat_Citadel' },
    ],
    credits: [
      'Hero photograph: Todd Huffman — CC BY 2.0 — via Wikimedia Commons.',
      'Closer photograph: S.K. Vemmer (U.S. Department of State) — Public domain — via Wikimedia Commons.',
      'Section photograph: Artacoana — Public domain — via Wikimedia Commons.',
      'Section photographs: unknown artist, 1879 — public domain; Koldo Hormaza — CC BY-SA 2.0; MSgt Kevin Wallace (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['minaret-of-jam', 'herat-glassblowing', 'ai-khanoum'],
  },
  {
    slug: 'herat-friday-mosque',
    sections: [
      {
        heading: { en: 'Begun in 1200', fa: 'آغاز در ۱۲۰۰', ps: 'په ۱۲۰۰ کې پیل شو' },
        body: [
          {
            en: 'Herat’s Friday Mosque — the Masjid Jami — was begun in the year 1200 by Ghiyath al-Din Muhammad, sultan of the Ghurid dynasty, on ground where mosques had stood for centuries before him.',
            fa: 'مسجد جامع هرات — مسجد جامع — را در سال ۱۲۰۰ غیاث‌الدین محمد، سلطان دودمان غوری، آغاز کرد، بر زمینی که قرن‌ها پیش از او نیز مسجدها بر آن ایستاده بودند.',
            ps: 'د هرات جامع جومات — مسجد جامع — په ۱۲۰۰ کال کې د غوري کورنۍ سلطان غیاث الدین محمد پیل کړ، پر هغه ځمکه چې پېړۍ وړاندې پرې هم جوماتونه ولاړ وو.',
          },
          {
            en: 'Of that first Ghurid mosque, one portal survives — the south-eastern entrance, still carrying its carved stucco. Everything else the eye meets today was built, rebuilt and rebuilt again by the dynasties that followed.',
            fa: 'از آن نخستین مسجد غوری، یک درگاه مانده است — ورودی جنوب‌شرقی، که هنوز گچ‌بری‌هایش را بر خود دارد. هرچه دیگر چشم امروز می‌بیند، دودمان‌های پس از آن ساختند و باز ساختند و باز ساختند.',
            ps: 'له هغه لومړي غوري جومات څخه یو درګاه پاتې ده — سویل ختیځه دروازه، چې اوس هم خپل ګچ کاري لري. هر بل څه چې سترګه نن ویني، ورپسې کورنیو جوړ کړل او بیا یې جوړ کړل او بیا یې جوړ کړل.',
          },
        ],
        image: {
          src: worldMedia('herat-friday-mosque/s1.webp'),
          credit: P('Sven Dirks, Wien', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Herat_Masjidi_Jami_courtyard.jpg'),
          caption: {
            en: 'The great courtyard, where Herat gathers for Friday prayer.',
            fa: 'صحن بزرگ، جایی که هرات برای نماز جمعه گرد می‌آید.',
            ps: 'لوی انګړ، هغه ځای چې هرات د جمعې لمانځه لپاره راټولېږي.',
          },
        },
      },
      {
        heading: { en: 'Kings, and an artist-vizier', fa: 'شاهان و وزیری هنرمند', ps: 'پاچاهان او یو هنرمند وزیر' },
        body: [
          {
            en: 'The Kart kings repaired it; the Timurids raised it higher. Under Shah Rukh in the fifteenth century the mosque took much of the shape it keeps today, and Ali Shir Nava’i — the vizier who was also a poet — restored it again, as he restored so much of Herat.',
            fa: 'شاهان کرت آن را تعمیر کردند؛ تیموریان آن را بلندتر ساختند. در قرن پانزدهم، زیر شاهرخ، مسجد بیشتر شکلی را گرفت که امروز دارد، و علی‌شیر نوایی — وزیر شاعر — آن را دوباره بازسازی کرد، چنان‌که بسیاری از هرات را باز ساخت.',
            ps: 'کرت پاچاهانو هغه ورغاوه؛ تیموریانو هغه لوړ کړ. په پنځلسمه پېړۍ کې، د شاهرخ تر واک لاندې، جومات تر ډېره هغه بڼه واخیسته چې نن یې لري، او علي شېر نوایي — هغه وزیر چې شاعر هم و — هغه بیا ورغاوه، لکه څنګه چې یې د هرات ډېر څه ورغول.',
          },
          {
            en: 'Look closely at the tiles and the building tells on itself: much of the brilliant tilework is not medieval at all, but the work of the twentieth century — a great restoration that kept the mosque alive rather than leaving it a ruin.',
            fa: 'به کاشی‌ها از نزدیک بنگرید تا بنا خودش را لو دهد: بیشتر آن کاشی‌کاری درخشان اصلاً قرون‌وسطایی نیست، بلکه کار قرن بیستم است — بازسازی بزرگی که مسجد را زنده نگه داشت، نه ویرانه.',
            ps: 'ټایلونو ته نږدې وګورئ نو ودانۍ پخپله ځان ښيي: ډېر هغه ځلېدونکي ټایل کار اصلاً منځنیو پېړیو نه دی، بلکې د شلمې پېړۍ کار دی — یو لوی رغونه چې جومات یې ژوندی وساته، نه کنډواله.',
          },
        ],
        image: {
          src: worldMedia('herat-friday-mosque/s2.webp'),
          credit: P('Sven Dirks, Wien', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Herat_Masjidi_Jami_iwan.jpg'),
          caption: {
            en: 'The great iwan of the Friday Mosque — the Timurid-era form the mosque still wears, its tilework much renewed since.',
            fa: 'ایوان بزرگ مسجد جامع — شکل عصر تیموری که مسجد هنوز بر تن دارد، با کاشی‌کاری‌ای که از آن زمان بسیار تازه شده است.',
            ps: 'د جامع جومات لوی ایوان — د تیموري عصر بڼه چې جومات یې اوس هم لري، او ټایل کار یې له هغه وخت راهیسې ډېر نوی شوی دی.',
          },
        },
      },
      {
        heading: { en: 'A mosque that is also a workshop', fa: 'مسجدی که کارگاه هم هست', ps: 'یو جومات چې کارګاه هم ده' },
        body: [
          {
            en: 'Inside the complex works a tile workshop of its own, cutting and firing new pieces in the old patterns, so that when a wall is damaged the repair comes from the mosque itself. Few great monuments anywhere still mend themselves this way.',
            fa: 'در دل مجموعه، کارگاه کاشی خودش کار می‌کند، قطعات تازه را در نقش‌های کهن می‌برد و می‌پزد، تا وقتی دیواری آسیب می‌بیند تعمیرش از خود مسجد بیاید. اندک بناهای بزرگی در جهان هنوز خودشان را این‌گونه مرمت می‌کنند.',
            ps: 'په مجموعه کې دننه خپل د ټایلونو کارګاه کار کوي، په زړو نقشو کې نوي ټوټې پرې کوي او پخوي، نو کله چې دېوال زیانمن شي رغونه یې له جومات څخه پخپله راځي. په نړۍ کې لږ لوی یادګارونه اوس هم ځان په دې ډول رغوي.',
          },
          {
            en: 'And it is not a museum. The Friday Mosque remains what it has been for eight centuries: the working heart of Herat, filling with worshippers every Friday, its courtyard one of the city’s great public rooms.',
            fa: 'و موزه نیست. مسجد جامع همان مانده است که هشت قرن بوده: قلب تپندهٔ هرات، که هر جمعه از نمازگزاران پر می‌شود و صحنش یکی از تالارهای بزرگ عمومی شهر است.',
            ps: 'او موزیم نه دی. جامع جومات هماغه پاتې دی چې اته پېړۍ و: د هرات تپنده زړه، چې هره جمعه له لمونځ کوونکو ډکېږي او انګړ یې د ښار له لویو عامه خونو څخه دی.',
          },
        ],
        image: {
          src: worldMedia('herat-friday-mosque/s3.webp'),
          credit: P('Marius Arnesen', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:2009_Masjid-e_Jami_in_Herat_Afghanistan_4111458733.jpg'),
          caption: {
            en: 'A calligraphy stencil for the mosque\'s mosaic tilework, 2009 — the paper pattern from which the cut tiles are made, inside the Friday Mosque complex.',
            fa: 'شابلون خطاطی برای کاشی معرق مسجد، ۲۰۰۹ — الگوی کاغذی‌ای که کاشی‌های بریده از روی آن ساخته می‌شوند، در دل مجموعهٔ مسجد جامع.',
            ps: 'د جومات د معرق ټایلونو لپاره د خطاطۍ ټاپه، ۲۰۰۹ — هغه کاغذي بېلګه چې پرې شوي ټایلونه ترې جوړېږي، د جامع جومات په ټولګه کې دننه.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('herat-friday-mosque/closer.webp'),
      credit: P('Todd Huffman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Friday_Mosque_of_Herat_01.jpg'),
      caption: {
        en: 'Tile upon tile: the mosque’s blue is a skin laid over brick, renewed piece by piece for eight hundred years.',
        fa: 'کاشی بر کاشی: آبی این مسجد پوستی است بر خشت، که هشتصد سال قطعه‌به‌قطعه نو شده است.',
        ps: 'ټایل پر ټایل: د جومات شین رنګ پر خښتو یو پوست دی، اته سوه کاله ټوټه په ټوټه نوی شوی.',
      },
    },
    facts: [
      {
        text: { en: 'The mosque was begun in 1200 under the Ghurid sultan Ghiyath al-Din Muhammad; its south-eastern portal survives from that first building.', fa: 'مسجد در ۱۲۰۰ زیر سلطان غوری غیاث‌الدین محمد آغاز شد؛ درگاه جنوب‌شرقی‌اش از همان نخستین بنا مانده است.', ps: 'جومات په ۱۲۰۰ کې د غوري سلطان غیاث الدین محمد تر واک لاندې پیل شو؛ سویل ختیځه درګاه یې له هماغه لومړۍ ودانۍ پاتې ده.' },
        source: 'Archnet — Great Mosque of Herat',
      },
      {
        text: { en: 'Much of the tilework visible today is twentieth-century restoration, maintained by the mosque’s own tile workshop.', fa: 'بیشتر کاشی‌کاری امروزین بازسازی قرن بیستم است، که کارگاه کاشی خود مسجد نگهش می‌دارد.', ps: 'ډېر نننی ټایل کار د شلمې پېړۍ رغونه ده، چې د جومات خپله د ټایلونو کارګاه یې ساتي.' },
        source: 'Wikipedia — Great Mosque of Herat; Archnet',
      },
      {
        text: { en: 'Ali Shir Nava’i, the Timurid vizier and poet, restored the mosque in the late fifteenth century.', fa: 'علی‌شیر نوایی، وزیر و شاعر تیموری، در اواخر قرن پانزدهم مسجد را بازسازی کرد.', ps: 'علي شېر نوایي، تیموري وزیر او شاعر، د پنځلسمې پېړۍ په وروستیو کې جومات ورغاوه.' },
        source: 'Archnet — Great Mosque of Herat',
      },
    ],
    sources: [
      { label: 'Archnet — Masjid-i Jami‘ of Herat', url: 'https://next.archnet.org/sites/3931' },
      { label: 'Wikipedia — Great Mosque of Herat', url: 'https://en.wikipedia.org/wiki/Great_Mosque_of_Herat' },
    ],
    credits: [
      'Hero photograph: Todd Huffman — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (courtyard): Sven Dirks, Wien — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (mosaic workshop): Marius Arnesen — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['herat-citadel', 'minaret-of-jam', 'blue-mosque-of-mazar'],
  },
  {
    slug: 'blue-mosque-of-mazar',
    sections: [
      {
        heading: { en: 'The tomb found in a dream', fa: 'مزاری که در خواب یافت شد', ps: 'هغه قبر چې په خوب کې وموندل شو' },
        body: [
          {
            en: 'Local tradition tells it this way: in the twelfth century, a mullah dreamed that Ali ibn Abi Talib — the Prophet Muhammad’s cousin and son-in-law — was buried in a village near Balkh. Digging followed, and a tomb was found.',
            fa: 'سنت محلی چنین می‌گوید: در قرن دوازدهم، ملایی خواب دید که علی بن ابی‌طالب — پسرعمو و داماد پیامبر محمد — در روستایی نزدیک بلخ خفته است. کاوش در پی آمد و مزاری یافت شد.',
            ps: 'سیمه‌ییز روایت داسې وايي: په دولسمه پېړۍ کې، یوه ملا خوب ولید چې علي بن آبي طالب — د پیغمبر محمد تره زوی او زوم — د بلخ نږدې په یوه کلي کې خښ دی. کېندل ورپسې وشول او یو قبر وموندل شو.',
          },
          {
            en: 'Honesty, as this world practises it: this is tradition, not established record. Most of the wider world associates Ali’s tomb with Najaf, in Iraq. The shrine at Mazar is Afghanistan’s own claim, held by centuries of devotion — and it is told here as the tradition it is.',
            fa: 'صداقت، چنان‌که این جهان روا می‌دارد: این سنت است، نه سند ثابت‌شده. بیشتر جهان مزار علی را نجف در عراق می‌داند. زیارت مزار ادعای خود افغانستان است، با قرن‌ها ارادت نگه داشته‌شده — و اینجا همان سنت گفته می‌شود که هست.',
            ps: 'رښتیا، لکه څنګه چې دا نړۍ یې کوي: دا روایت دی، نه ثابت شوی سند. د نړۍ ډېره برخه د علي قبر په عراق کې له نجف سره تړي. په مزار کې زیارت د افغانستان خپله دعوه ده، په پېړیو عقیدې ساتل شوې — او دلته هماغه روایت ویل کېږي چې دی.',
          },
        ],
        image: {
          src: worldMedia('blue-mosque-of-mazar/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rowza_Shrine_Hazrat_Ali_Mazar-e_Sharif_Afghanistan.jpg'),
          caption: {
            en: 'The Rawza — the shrine at the city’s heart.',
            fa: 'روضه — زیارتگاهی در قلب شهر.',
            ps: 'روضه — د ښار په زړه کې زیارت.',
          },
        },
      },
      {
        heading: { en: 'Destroyed, then raised in turquoise', fa: 'ویران شد، سپس فیروزه‌ای برخاست', ps: 'ویجاړ شو، بیا فیروزي پورته شو' },
        body: [
          {
            en: 'The first shrine was built in 1136 under the Seljuk sultan Ahmed Sanjar, after the tomb’s discovery. A century later the armies of Genghis Khan destroyed it, and the site lay quiet for generations.',
            fa: 'نخستین زیارتگاه در ۱۱۳۶ زیر سلطان سلجوقی احمد سنجر، پس از یافتن مزار، ساخته شد. یک قرن بعد سپاه چنگیزخان آن را ویران کرد و آن‌جا نسل‌ها خاموش ماند.',
            ps: 'لومړی زیارت په ۱۱۳۶ کې د سلجوقي سلطان احمد سنجر تر واک لاندې، د قبر له موندلو وروسته، جوړ شو. یوه پېړۍ وروسته د چنګېز خان لښکرو هغه ویجاړ کړ او ځای نسلونه چوپ پاتې شو.',
          },
          {
            en: 'In 1480 the Timurid sultan Husayn Bayqara rebuilt it — and that rebuilding, renewed and re-tiled ever since, is the Blue Mosque the world photographs today: turquoise domes and minarets over white marble, in the middle of the city that grew around it.',
            fa: 'در ۱۴۸۰ سلطان تیموری حسین بایقرا آن را باز ساخت — و همان بازسازی، که از آن زمان نو و کاشی شده، مسجد آبی‌ای است که جهان امروز عکسش را می‌گیرد: گنبدها و مناره‌های فیروزه‌ای بر مرمر سفید، در دل شهری که گرد آن رویید.',
            ps: 'په ۱۴۸۰ کې تیموري سلطان حسین بایقرا هغه بیا جوړ کړ — او هماغه بیا جوړونه، چې له هغه وخت راهیسې نوي او ټایل شوې، هغه شین جومات دی چې نړۍ یې نن انځور اخلي: فیروزي ګنبدونه او منارونه پر سپین مرمر، د هغه ښار په منځ کې چې شاوخوا یې وده وکړه.',
          },
        ],
        image: {
          src: worldMedia('blue-mosque-of-mazar/s2.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rowza_Shrine_Hazrat_Ali_Mazar-e_Sharif_Afghanistan......._front.jpg'),
          caption: {
            en: 'The Rowza front today: Sultan Husayn Bayqara\'s rebuilding of 1480, renewed and re-tiled ever since.',
            fa: 'نمای امروز روضه: بازسازی سلطان حسین بایقرا در ۱۴۸۰، که از آن زمان پیوسته تازه و کاشی‌کاری شده است.',
            ps: 'د روضې نننۍ مخاړه: د سلطان حسین بایقرا د ۱۴۸۰ بیا جوړونه، چې له هغه وخت راهیسې تل تازه او ټایل شوې ده.',
          },
        },
      },
      {
        heading: { en: 'The city that took the shrine’s name', fa: 'شهری که نام زیارتگاه را گرفت', ps: 'هغه ښار چې د زیارت نوم یې واخیست' },
        body: [
          {
            en: 'The city is called Mazar-i-Sharif — “the Noble Shrine”. The shrine came first; the city took its name from it. Pilgrims still fill its courtyards, and its famous white pigeons are said to be pure because of where they live — one grey feather, the saying goes, and the bird is turned away.',
            fa: 'شهر مزار شریف نام دارد — «مزار شریف». زیارتگاه نخست آمد؛ شهر نامش را از آن گرفت. زائران هنوز صحن‌هایش را پر می‌کنند و کبوتران سفید مشهورش گفته می‌شود به‌خاطر جایی که زندگی می‌کنند پاک‌اند — یک پر خاکستری، به گفتهٔ مردم، و پرنده را برمی‌گردانند.',
            ps: 'ښار مزار شریف نومېږي — «سپېڅلی زیارت». زیارت لومړی راغی؛ ښار خپل نوم ترې واخیست. زیارت کوونکي اوس هم انګړونه یې ډکوي او مشهورې سپینې کوترې یې ویل کېږي د هغه ځای له امله پاکې دي چې ژوند پکې کوي — یو خړ بڼکه، وینا ده، او مارغه شړل کېږي.',
          },
          {
            en: 'For the north of Afghanistan, this is the sacred centre — the place its people point to when they say who they are.',
            fa: 'برای شمال افغانستان، این مرکز مقدس است — جایی که مردمش وقتی می‌گویند کیستند، به آن اشاره می‌کنند.',
            ps: 'د افغانستان د شمال لپاره، دا سپېڅلی مرکز دی — هغه ځای چې خلک یې کله چې وايي څوک دي، ورته ګوته نیسي.',
          },
        ],
        image: {
          src: worldMedia('blue-mosque-of-mazar/s3.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rowza_Shrine_Hazrat_Ali_Mazar-e_Sharif_Afghanistan._people.jpg'),
          caption: {
            en: 'The Rawza from across its courtyard, its two tiled minarets over the entrance — the shrine the city of Mazar-i-Sharif took its name from.',
            fa: 'روضه از آن سوی صحنش، با دو منارهٔ کاشی‌کاری‌اش بر فراز دروازه — زیارتگاهی که شهر مزار شریف نامش را از آن گرفت.',
            ps: 'روضه د خپل انګړ له هغې خوا، له دوو ټایل شوو منارونو سره د دروازې پر سر — هغه زیارت چې د مزار شریف ښار خپل نوم ترې واخیست.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('blue-mosque-of-mazar/closer.webp'),
      credit: P('Nasim Fekrat (via Afghanistan Matters)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Mazar-e-Sharif_(4268537856).jpg'),
      caption: {
        en: 'The shrine’s white pigeons — a flock as famous as the domes.',
        fa: 'کبوتران سفید زیارتگاه — گله‌ای به شهرت گنبدها.',
        ps: 'د زیارت سپینې کوترې — یوه رمه د ګنبدونو په څېر مشهوره.',
      },
    },
    facts: [
      {
        text: { en: 'The first shrine was built in 1136 under Sultan Ahmed Sanjar; the present building is the Timurid rebuilding of 1480 under Husayn Bayqara.', fa: 'نخستین زیارتگاه در ۱۱۳۶ زیر سلطان احمد سنجر ساخته شد؛ بنای کنونی بازسازی تیموری ۱۴۸۰ زیر حسین بایقرا است.', ps: 'لومړی زیارت په ۱۱۳۶ کې د سلطان احمد سنجر تر واک لاندې جوړ شو؛ اوسنۍ ودانۍ د ۱۴۸۰ تیموري بیا جوړونه ده د حسین بایقرا تر واک لاندې.' },
        source: 'Wikipedia — Mausoleum of Imam Ali (Hazrat Ali Mazar)',
      },
      {
        text: { en: 'The city of Mazar-i-Sharif — “the Noble Shrine” — is named after the shrine, not the other way round.', fa: 'شهر مزار شریف — «مزار شریف» — نامش را از زیارتگاه گرفته است، نه برعکس.', ps: 'د مزار شریف ښار — «نبیل زیارت» — خپل نوم له زیارت څخه اخیستی، نه برعکس.' },
        source: 'Wikipedia — Mausoleum of Imam Ali (Hazrat Ali Mazar)',
      },
      {
        text: { en: 'The claim that Ali is buried here is local tradition; his tomb is also associated with Najaf in Iraq.', fa: 'ادعای خفته‌بودن علی در اینجا سنت محلی است؛ مزارش با نجف عراق نیز پیوند دارد.', ps: 'دا دعوه چې علي دلته خښ دی سیمه‌ییز روایت دی؛ قبر یې په عراق کې له نجف سره هم تړل کېږي.' },
        source: 'Wikipedia — Mausoleum of Imam Ali (Hazrat Ali Mazar)',
      },
    ],
    sources: [
      { label: 'Wikipedia — Mausoleum of Imam Ali (Hazrat Ali Mazar)', url: 'https://en.wikipedia.org/wiki/Hazrat_Ali_Mazar' },
    ],
    credits: [
      'Hero photograph: ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (the Rawza): AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Closer photograph (pigeons): Nasim Fekrat (via Afghanistan Matters) — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['herat-friday-mosque', 'rumi-of-balkh', 'herat-citadel'],
  },
  {
    slug: 'musalla-minarets',
    sections: [
      {
        heading: { en: 'A queen builds a skyline', fa: 'ملکه‌ای خط آسمانی می‌سازد', ps: 'یوه ملکه اسماني کرښه جوړوي' },
        body: [
          {
            en: 'In 1417 Gawhar Shad — chief consort of Shah Rukh and the great builder-queen of the Timurids — began a complex in Herat to outshine every capital she knew: a mosque, a madrasa, her own mausoleum, and twenty minarets, each 55 metres tall. The architect was Qavam al-Din of Shiraz; her mosque was finished by 1437.',
            fa: 'در ۱۴۱۷ گوهرشاد — همسر ارشد شاهرخ و ملکهٔ بزرگ سازندهٔ تیموریان — مجموعه‌ای در هرات آغاز کرد تا از هر پایتختی که می‌شناخت پیشی گیرد: مسجدی، مدرسه‌ای، آرامگاه خودش، و بیست مناره، هر یک ۵۵ متر. معمارش قوام‌الدین شیرازی بود؛ مسجدش تا ۱۴۳۷ به پایان رسید.',
            ps: 'په ۱۴۱۷ کې ګوهرشاد — د شاه رخ مشرې مېرمنې او د تیموریانو لویې جوړوونکې ملکې — په هرات کې یوه ټولګه پیل کړه چې له هرې پلازمېنې چې پېژندله یې وړاندې شي: یو جومات، یوه مدرسه، خپله مقبره، او شل منارونه، هر یو ۵۵ متره. معمار یې قوام الدین شیرازي و؛ جومات یې تر ۱۴۳۷ پورې بشپړ شو.',
          },
          {
            en: 'For four and a half centuries the Musalla was Herat’s crown — a skyline of glazed tile and brick that travellers crossed Asia to see.',
            fa: 'چهار و نیم قرن مصلی تاج هرات بود — خط آسمانی از کاشی لعابدار و خشت که مسافران آسیا را می‌پیمودند تا ببینندش.',
            ps: 'څلور نیمې پېړۍ مصلی د هرات تاج و — د ښیښه‌یي ټایلونو او خښتو اسماني کرښه چې مسافرو اسیا پرې تېروله چې وویني یې.',
          },
        ],
        image: {
          src: worldMedia('musalla-minarets/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Gawhar_Shad_Mosque,_east_view_1863,_with_remaining_minarets_in_1928._Musalla_complex,_Herat,_Afghanistan.jpg'),
          caption: {
            en: 'The Gawhar Shad Mosque drawn in 1863, with the minarets that remained photographed in 1928 — before and after the fall.',
            fa: 'مسجد گوهرشاد کشیده‌شده در ۱۸۶۳، با مناره‌های بازمانده عکس‌گرفته‌شده در ۱۹۲۸ — پیش و پس از سقوط.',
            ps: 'د ګوهرشاد جومات په ۱۸۶۳ کې رسم شوی، له پاتې منارونو سره چې په ۱۹۲۸ کې عکس اخیستل شوي — له لوېدو مخکې او وروسته.',
          },
        },
      },
      {
        heading: { en: '1885: the year of the hammers', fa: '۱۸۸۵: سال چکش‌ها', ps: '۱۸۸۵: د څټکونو کال' },
        body: [
          {
            en: 'In 1885, in the Panjdeh crisis, British officers and the Emir Abdur Rahman Khan ordered the complex demolished — so that Russian troops, if they came, could not use its walls as cover. Herat’s people petitioned, and the Gawhar Shad Mausoleum and nine minarets were spared. The rest came down.',
            fa: 'در ۱۸۸۵، در بحران پنجده، افسران بریتانیایی و امیر عبدالرحمن‌خان فرمان ویرانی مجموعه را دادند — تا سربازان روس، اگر آمدند، نتوانند از دیوارهایش سنگر سازند. مردم هرات درخواست کردند و آرامگاه گوهرشاد و نه مناره بخشوده شد. باقی فروریخت.',
            ps: 'په ۱۸۸۵ کې، د پنجدې په کړکېچ کې، برتانوي افسرانو او امیر عبد الرحمن خان د ټولګې د ویجاړولو امر وکړ — تر څو چې روسي سرتېري، که راغلل، د هغه دیوالونه د سنګر په توګه ونه کاروي. د هرات خلکو غوښتنه وکړه او د ګوهرشاد مقبره او نهه منارونه وژغورل شول. پاتې ونړېدل.',
          },
          {
            en: 'The Russians never came. The fighting the demolition prepared for never happened — which is why the Musalla’s ruin is remembered not as war damage, but as a wound a city gave itself out of fear.',
            fa: 'روس‌ها هرگز نیامدند. جنگی که ویرانی برایش آماده می‌شد هرگز رخ نداد — از این روست که ویرانهٔ مصلی نه خسارت جنگ، که زخمی به یاد می‌آید که شهری از ترس به خود زد.',
            ps: 'روسان هېڅکله رانغلل. هغه جګړه چې ویجاړونه ورته چمتو شوي وو هېڅکله ونه شوه — له همدې امله د مصلی کنډواله د جګړې زیان نه، بلکې هغه ټپ ګڼل کېږي چې یوه ښار له وېرې ځان ته ورکړ.',
          },
        ],
      },
      {
        heading: { en: 'Five remain', fa: 'پنج تا مانده است', ps: 'پنځه پاتې دي' },
        body: [
          {
            en: 'Earthquakes in 1932 and 1951 felled more towers. By 2021 only five of the twenty minarets still stood — leaning, scarred, some held upright by steel cables. Robert Byron and Annemarie Schwarzenbach photographed the complex in the 1930s, when more of it still lived.',
            fa: 'زمین‌لرزه‌های ۱۹۳۲ و ۱۹۵۱ برج‌های بیشتری انداختند. تا ۲۰۲۱ تنها پنج مناره از بیست مناره هنوز ایستاده بود — خمیده، زخمی، برخی با کابل‌های فولادی راست نگه داشته‌شده. رابرت بایرن و آنه‌ماری شوارتسنباخ در دههٔ ۱۹۳۰ از مجموعه عکس گرفتند، وقتی بخش بیشتری از آن هنوز زنده بود.',
            ps: 'د ۱۹۳۲ او ۱۹۵۱ زلزلو نور برجونه وغورځول. تر ۲۰۲۱ پورې له شلو منارونو یوازې پنځه لا ولاړ وو — کاږه، ټپي، ځینې په فولادي کیبلونو نیغ ساتل شوي. رابرټ بایرن او انه‌ماري شوارڅنباخ په ۱۹۳۰ لسیزه کې له ټولګې عکسونه واخیستل، کله چې ډېره برخه یې لا ژوندۍ وه.',
          },
          {
            en: 'Care continues in small brave pieces: the HALO Trust cleared mines from the site in 2015–2016, and in 2020 the Aga Khan Trust for Culture pledged to save a minaret in danger of falling. The old city of Herat, Musalla in it, has waited on UNESCO’s Tentative List since 2004.',
            fa: 'مراقبت در قطعه‌های خورد و دلیرانه ادامه دارد: هالو تراست در ۲۰۱۵–۲۰۱۶ محوطه را از مین پاک کرد، و در ۲۰۲۰ صندوق فرهنگی آقاخان تعهد داد مناره‌ای در خطر سقوط را نجات دهد. شهر کهن هرات، با مصلی در آن، از ۲۰۰۴ در فهرست آزمایشی یونسکو منتظر است.',
            ps: 'پالنه په کوچنیو زړورو ټوټو کې دوام لري: هالو ټرسټ په ۲۰۱۵–۲۰۱۶ کې ساحه له ماینونو پاکه کړه، او په ۲۰۲۰ کې د اغا خان کلتوري صندوق ژمنه وکړه چې یو منار چې د لوېدو په خطر کې دی وژغوري. د هرات لرغونی ښار، مصلی پکې، له ۲۰۰۴ راهیسې د یونسکو په ازمېښتي نوملړ کې منتظر دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Musalla was begun in 1417 by Gawhar Shad and once carried twenty minarets, each 55 metres tall.', fa: 'مصلی در ۱۴۱۷ به دست گوهرشاد آغاز شد و روزگاری بیست مناره داشت، هر یک ۵۵ متر.', ps: 'مصلی په ۱۴۱۷ کې د ګوهرشاد له خوا پیل شوه او یو وخت یې شل منارونه درلودل، هر یو ۵۵ متره.' },
        source: 'Wikipedia — Musalla complex, Herat',
      },
      {
        text: { en: 'In 1885 the complex was demolished in the Panjdeh crisis to deny cover to Russian troops; the mausoleum and nine minarets were spared.', fa: 'در ۱۸۸۵ مجموعه در بحران پنجده ویران شد تا سنگر سربازان روس نشود؛ آرامگاه و نه مناره بخشوده شد.', ps: 'په ۱۸۸۵ کې ټولګه د پنجدې په کړکېچ کې ویجاړه شوه چې روسي سرتېرو ته سنګر نه شي؛ مقبره او نهه منارونه وژغورل شول.' },
        source: 'Wikipedia — Musalla complex, Herat',
      },
      {
        text: { en: 'Only five of the twenty minarets remained standing in 2021, after the earthquakes of 1932 and 1951.', fa: 'پس از زمین‌لرزه‌های ۱۹۳۲ و ۱۹۵۱، در ۲۰۲۱ تنها پنج مناره از بیست مناره برپا مانده بود.', ps: 'د ۱۹۳۲ او ۱۹۵۱ له زلزلو وروسته، په ۲۰۲۱ کې له شلو منارونو یوازې پنځه ولاړ پاتې وو.' },
        source: 'Wikipedia — Musalla complex, Herat',
      },
    ],
    sources: [
      { label: 'Wikipedia — Musalla complex, Herat', url: 'https://en.wikipedia.org/wiki/Musalla_complex' },
      { label: 'UNESCO Tentative List — City of Herat' },
    ],
    credits: [
      'Hero photograph: Marius Arnesen — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph: unknown author, 1863/1928 — public domain — via Wikimedia Commons.',
    ],
    related: ['herat-friday-mosque', 'herat-citadel', 'behzad'],
  },
  {
    slug: 'bagh-e-babur',
    sections: [
      {
        heading: { en: 'The garden he ordered in 1504', fa: 'باغی که در ۱۵۰۴ فرمانش داد', ps: 'هغه باغ چې په ۱۵۰۴ کې یې امر وکړ' },
        body: [
          {
            en: 'When Babur took Kabul in 1504, the young conqueror did what he did in every city he loved: he ordered a garden. On the slope above the city he laid out an avenue garden of terraces, water and fruit trees, and described it in his memoir, the Baburnama — a book as much about gardens as about battles.',
            fa: 'وقتی بابر در ۱۵۰۴ کابل را گرفت، آن فاتح جوان کاری کرد که در هر شهری که دوست داشت می‌کرد: فرمان باغی داد. بر شیب بالای شهر باغی خیابانی از تراس‌ها، آب و درختان میوه برپا کرد و در خاطراتش، بابرنامه، وصفش کرد — کتابی به همان اندازه در بارهٔ باغ‌ها که در بارهٔ نبردها.',
            ps: 'کله چې بابر په ۱۵۰۴ کې کابل ونیوه، هغه ځوان فاتح هغه کار وکړ چې په هر هغه ښار کې یې کاوه چې خوښ یې و: د یوه باغ امر یې وکړ. د ښار له پاسه پر ځوړ یې د چوترو، اوبو او مېوه لرونکو ونو یو لار باغ جوړ کړ، او په خپلو یادښتونو، بابرنامه، کې یې بیان کړ — یو کتاب هومره د باغونو په اړه لکه د جګړو په اړه.',
          },
          {
            en: 'The garden covers some 11.5 hectares of the hillside — Kabul’s green lung for five centuries, through every change of empire.',
            fa: 'باغ نزدیک ۱۱٫۵ هکتار از دامنه را می‌پوشاند — ریهٔ سبز کابل برای پنج قرن، در هر دگرگونی امپراتوری.',
            ps: 'باغ شاوخوا ۱۱٫۵ هکتاره د غونډۍ لمن پوښي — د کابل شنه سږي د پنځو پېړیو لپاره، د امپراتورۍ په هر بدلون کې.',
          },
        ],
        image: {
          src: worldMedia('bagh-e-babur/s1.webp'),
          credit: P('Ninaras', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Bagh-e_Babur_garden_in_Kabul_02.jpg'),
          caption: {
            en: 'The white marble mosque enclosure inside Babur\'s Garden, Kabul — marble carved in the garden Babur laid out on this hillside.',
            fa: 'محوطهٔ مرمر سفید مسجد در باغ بابر، کابل — مرمر تراشیده در باغی که بابر بر این دامنه برپا کرد.',
            ps: 'د بابر په باغ کې د سپین مرمر جومات انګړ، کابل — په هغه باغ کې تراشل شوی مرمر چې بابر پر دې لمنه جوړ کړ.',
          },
        },
      },
      {
        heading: { en: 'Buried where he asked', fa: 'دفن‌شده جایی که خواست', ps: 'هلته ښخ شوی چې غوښتل یې' },
        body: [
          {
            en: 'Babur went on to conquer an empire in India and died at Agra in 1530. But his will pointed home: his body was carried back to Kabul and buried in his own garden, on the terrace he had chosen — the conqueror of Hindustan resting above the city he actually loved.',
            fa: 'بابر رفت و امپراتوری‌ای در هند فتح کرد و در ۱۵۳۰ در آگرا درگذشت. اما وصیتش به خانه اشاره داشت: پیکرش به کابل بازآورده شد و در باغ خودش دفن شد، بر تراسی که برگزیده بود — فاتح هندوستان آرمیده بر فراز شهری که واقعاً دوستش داشت.',
            ps: 'بابر لاړ او په هند کې یې یوه امپراتوري فتح کړه او په ۱۵۳۰ کې په اګره کې مړ شو. خو وصیت یې کور ته اشاره کوله: بدن یې بېرته کابل ته راوړل شو او په خپل باغ کې ښخ شو، پر هغه چوتره چې غوره کړې یې وه — د هندوستان فاتح د هغه ښار له پاسه پروت دی چې رښتیا یې خوښ و.',
          },
          {
            en: 'His descendants honoured the grave as a shrine of the dynasty: the emperor Jahangir made pilgrimage here in 1607, ordering walls, a prayer platform and an inscribed headstone; Shah Jahan came in 1638 and added the marble screen around the tomb and a mosque on the terrace below.',
            fa: 'نوادگانش گور را زیارتگاه دودمان گرامی داشتند: امپراتور جهانگیر در ۱۶۰۷ به زیارتش آمد و فرمان دیوارها، سکوی نماز و سنگ‌نوشتهٔ سر مزار داد؛ شاه جهان در ۱۶۳۸ آمد و پردهٔ مرمرین گرداگرد آرامگاه و مسجدی بر تراس زیرین افزود.',
            ps: 'د هغه لمسیانو قبر د کورنۍ د زیارت په توګه ولمانځه: امپراتور جهانګیر په ۱۶۰۷ کې دلته زیارت ته راغی، د دیوالونو، د لمونځ ډګر او د قبر لیکل شوې ډبرې امر یې وکړ؛ شاه جهان په ۱۶۳۸ کې راغی او د مقبرې ګردچاپېر یې مرمرین پرده او لاندې چوتره کې یو جومات ور زیات کړ.',
          },
        ],
      },
      {
        heading: { en: 'A million visitors', fa: 'یک میلیون بازدیدکننده', ps: 'یو میلیون لیدونکي' },
        body: [
          {
            en: 'War and neglect thinned the garden in the late twentieth century. From 2002 to 2004 its perimeter walls were repaired and rebuilt — work that itself created nearly 100,000 days of local employment — and since 16 January 2008 the independent Babur Gardens Trust has managed the site.',
            fa: 'جنگ و بی‌توجهی در اواخر سدهٔ بیستم باغ را تنک کرد. از ۲۰۰۲ تا ۲۰۰۴ دیوارهای پیرامونش تعمیر و بازسازی شد — کاری که خود نزدیک ۱۰۰٬۰۰۰ روز کار محلی آفرید — و از ۱۶ جنوری ۲۰۰۸ تراست مستقل باغ بابر محوطه را اداره می‌کند.',
            ps: 'جګړې او بې پامۍ د شلمې پېړۍ په وروستیو کې باغ نری کړ. له ۲۰۰۲ تر ۲۰۰۴ پورې یې چاپېر دیوالونه ورغول شول او بېرته جوړ شول — هغه کار چې پخپله یې نږدې ۱۰۰٬۰۰۰ ورځې سیمه‌ییز کار رامنځته کړ — او د ۲۰۰۸ د جنورۍ له ۱۶مې راهیسې د بابر باغ خپلواک ټرسټ ساحه اداره کوي.',
          },
          {
            en: 'Kabul answered: some 300,000 visitors came in 2008, and by 2016 more than a million a year — families under the pomegranate and cherry trees, in the garden an emperor planted for pleasure and chose for eternity.',
            fa: 'کابل پاسخ داد: نزدیک ۳۰۰٬۰۰۰ بازدیدکننده در ۲۰۰۸ آمدند، و تا ۲۰۱۶ بیش از یک میلیون در سال — خانواده‌ها زیر درختان انار و آلبالو، در باغی که امپراتوری برای لذت کاشت و برای ابدیت برگزید.',
            ps: 'کابل ځواب ورکړ: شاوخوا ۳۰۰٬۰۰۰ لیدونکي په ۲۰۰۸ کې راغلل، او تر ۲۰۱۶ پورې په کال کې تر یو میلیون ډېر — کورنۍ د انارو او چیریو ونو لاندې، په هغه باغ کې چې یوه امپراتور د خوښۍ لپاره کېناوه او د ابدیت لپاره یې غوره کړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Babur ordered the garden when he took Kabul in 1504, and by his own wish he is buried in it.', fa: 'بابر وقتی در ۱۵۰۴ کابل را گرفت فرمان باغ داد، و به خواست خودش در آن دفن است.', ps: 'بابر کله چې په ۱۵۰۴ کې کابل ونیوه د باغ امر وکړ، او په خپله غوښتنه پکې ښخ دی.' },
        source: 'Wikipedia — Gardens of Babur',
      },
      {
        text: { en: 'The terraced garden covers about 11.5 hectares above Kabul.', fa: 'باغ پلکانی نزدیک ۱۱٫۵ هکتار بر فراز کابل را می‌پوشاند.', ps: 'چتره‌یي باغ شاوخوا ۱۱٫۵ هکتاره د کابل له پاسه پوښي.' },
        source: 'Wikipedia — Gardens of Babur',
      },
      {
        text: { en: 'Visitors passed one million a year by 2016 — Kabul’s families made the garden their own again.', fa: 'بازدیدکنندگان تا ۲۰۱۶ از یک میلیون در سال گذشتند — خانواده‌های کابل باغ را دوباره از آن خود کردند.', ps: 'لیدونکي تر ۲۰۱۶ پورې په کال کې له یو میلیون واوښتل — د کابل کورنیو باغ بېرته خپل کړ.' },
        source: 'Wikipedia — Gardens of Babur',
      },
    ],
    sources: [
      { label: 'Wikipedia — Gardens of Babur', url: 'https://en.wikipedia.org/wiki/Gardens_of_Babur' },
      { label: 'The Baburnama — Babur’s own memoir' },
    ],
    credits: [
      'Hero photograph: USAID Afghanistan — public domain — via Wikimedia Commons.',
      'Section photograph: Ninaras — CC BY 4.0 — via Wikimedia Commons.',
    ],
    related: ['musalla-minarets', 'herat-citadel', 'ghazni-minarets'],
  },
  {
    slug: 'ghazni-minarets',
    sections: [
      {
        heading: { en: 'Victory in brick', fa: 'پیروزی در خشت', ps: 'په خښتو کې بریا' },
        body: [
          {
            en: 'On an open plain north-east of Ghazni city stand two towers, 600 metres apart — all that survives of the mosque of Bahram Shah. The older was built under Sultan Mas’ud III, between 1099 and 1115; the second under Bahram Shah, who reigned 1118 to 1157. They are victory towers: empire, written in brick against the sky.',
            fa: 'بر دشتی باز در شمال‌شرق شهر غزنی دو برج ایستاده است، ۶۰۰ متر از هم دور — همهٔ آنچه از مسجد بهرام‌شاه مانده است. کهن‌تر زیر سلطان مسعود سوم ساخته شد، میان ۱۰۹۹ و ۱۱۱۵؛ دومی زیر بهرام‌شاه، که از ۱۱۱۸ تا ۱۱۵۷ فرمان راند. برج‌های پیروزی‌اند: امپراتوری، نوشته‌شده با خشت بر آسمان.',
            ps: 'د غزني ښار په شمال ختیځ کې پر یوه پرانستې دښته دوه برجونه ولاړ دي، ۶۰۰ متره واټن لري — ټول هغه څه چې د بهرام شاه له جوماته پاتې دي. مشر یې د سلطان مسعود درېیم تر واک لاندې جوړ شو، د ۱۰۹۹ او ۱۱۱۵ ترمنځ؛ دویم د بهرام شاه تر واک لاندې، چې له ۱۱۱۸ تر ۱۱۵۷ پورې یې حکومت وکړ. دا د بریا برجونه دي: امپراتوري، په خښتو پر اسمان لیکل شوې.',
          },
        ],
        image: {
          src: worldMedia('ghazni-minarets/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ghazni_minar_ghazni_Afghanistan.jpg'),
          caption: {
            en: 'One of the Ghazni towers whole — star-planned, banded with carved brick, standing alone over the plain.',
            fa: 'یکی از برج‌های غزنی به تمامی — ستاره‌نقش، با نوارهای خشت کنده‌کاری‌شده، تنها بر فراز دشت ایستاده.',
            ps: 'د غزني له برجونو څخه یو بشپړ — ستوري ډوله، په کنده شوو خښتي پټیو بند شوی، پر ډاګ یوازې ولاړ.',
          },
        },
      },
      {
        heading: { en: 'Stars and scripture', fa: 'ستاره‌ها و کتیبه‌ها', ps: 'ستوري او کتیبه' },
        body: [
          {
            en: 'The towers are fired mud brick, their surfaces worked like embroidery: intricate geometric patterns and Quranic verses set in terracotta tiles. The base of Mas’ud III’s minaret is an eight-pointed star, wrapped in eight decorative bands — Kufic and Naskh inscriptions naming the sultan, the Prophet, the caliphs, and panels of the Victory sura.',
            fa: 'برج‌ها از خشت پخته‌اند و سطحشان چون گلدوزی کار شده است: نقش‌های هندسی پیچیده و آیه‌های قرآن در کاشی‌های سفالین. پایهٔ منار مسعود سوم ستاره‌ای هشت‌پر است، پیچیده در هشت نوار آراسته — کتیبه‌های کوفی و نسخ که سلطان، پیامبر و خلیفه‌ها را نام می‌برند و لوح‌هایی از سورهٔ فتح.',
            ps: 'برجونه له پخو خښتو دي، او سطحې یې لکه ګنډل کار شوې دي: پیچلې هندسي نقشې او قراني ایتونه په خټینو ټایلونو کې. د مسعود درېیم د منار بنسټ اته ګوټی ستوری دی، په اتو ښکلو پټیو کې نغښتی — کوفي او نسخ کتیبې چې سلطان، پېغمبر او خلیفه‌ګان نوموي او د فتح سورې لوحې.',
          },
          {
            en: 'Nine centuries of weather have not blurred the lettering. Brick, patiently fired and fitted, outlasted the empire that raised it.',
            fa: 'نه قرن آب‌وهوا خط‌ها را محو نکرده است. خشت، صبورانه پخته و چیده‌شده، از امپراتوری‌ای که برافراشتش بیشتر عمر کرد.',
            ps: 'نهو پېړیو هوا کرښې نه دي ورکې کړې. خښته، په صبر پخه شوې او ایښودل شوې، تر هغې امپراتورۍ ډېر ژوند وکړ چې پورته کړې یې وه.',
          },
        ],
      },
      {
        heading: { en: 'Half lost to one earthquake', fa: 'نیمی از دست‌رفته در یک زلزله', ps: 'نیم په یوه زلزله کې ورک شوی' },
        body: [
          {
            en: 'Each tower once rose at least 44 metres. In the earthquake of 1902 their cylindrical upper halves crumbled — Bahram Shah’s tower now stands about 20 metres, Mas’ud III’s about 21. In the 1960s sheet-metal roofs were fitted over the stumps to keep the rain out.',
            fa: 'هر برج روزگاری دست‌کم ۴۴ متر برمی‌خاست. در زمین‌لرزهٔ ۱۹۰۲ نیمه‌های بالایی استوانه‌ای‌شان فروریخت — برج بهرام‌شاه اکنون نزدیک ۲۰ متر است، برج مسعود سوم نزدیک ۲۱. در دههٔ ۱۹۶۰ سقف‌های حلبی بر کنده‌ها نهاده شد تا باران بیرون بماند.',
            ps: 'هر برج یو وخت لږ تر لږه ۴۴ متره پورته کېده. د ۱۹۰۲ په زلزله کې یې پورتنۍ استوانه‌یي نیمایي ونړېدې — د بهرام شاه برج اوس شاوخوا ۲۰ متره دی، د مسعود درېیم شاوخوا ۲۱. په ۱۹۶۰ لسیزه کې پر پاتې برخو حلبی چتونه کېښودل شول چې باران بهر وساتي.',
          },
          {
            en: 'The danger now is slower: rain, snow and periodic flooding eating the facades year by year. Beside the towers, excavations found the palace of Mas’ud III — a capital’s bones, still half in the ground.',
            fa: 'خطر اکنون کندتر است: باران، برف و سیلاب‌های دوره‌ای که سال‌به‌سال نما را می‌خورند. کنار برج‌ها، کاوش‌ها کاخ مسعود سوم را یافتند — استخوان‌های یک پایتخت، هنوز نیم در خاک.',
            ps: 'خطر اوس ورو دی: باران، واوره او دوره‌یي سېلابونه چې کال په کال مخونه خوري. د برجونو تر څنګ، کیندنو د مسعود درېیم ماڼۍ وموندله — د یوې پلازمېنې هډوکي، لا نیم په خاورو کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The two towers were built under Mas’ud III (1099–1115) and Bahram Shah (reigned 1118–1157), and are all that survives of Bahram Shah’s mosque.', fa: 'دو برج زیر مسعود سوم (۱۰۹۹–۱۱۱۵) و بهرام‌شاه (فرمانروایی ۱۱۱۸–۱۱۵۷) ساخته شدند و همهٔ بازماندهٔ مسجد بهرام‌شاه‌اند.', ps: 'دوه برجونه د مسعود درېیم (۱۰۹۹–۱۱۱۵) او بهرام شاه (واک ۱۱۱۸–۱۱۵۷) تر واک لاندې جوړ شول او د بهرام شاه د جومات ټول پاتې دي.' },
        source: 'Wikipedia — Ghazni Minarets',
      },
      {
        text: { en: 'Once at least 44 metres tall, both towers lost their upper halves in the 1902 earthquake; they now stand about 20 and 21 metres.', fa: 'روزگاری دست‌کم ۴۴ متر، هر دو برج نیمهٔ بالایی‌شان را در زلزلهٔ ۱۹۰۲ از دست دادند؛ اکنون نزدیک ۲۰ و ۲۱ مترند.', ps: 'یو وخت لږ تر لږه ۴۴ متره، دواړو برجونو خپلې پورتنۍ نیمایي د ۱۹۰۲ په زلزله کې له لاسه ورکړې؛ اوس شاوخوا ۲۰ او ۲۱ متره دي.' },
        source: 'Wikipedia — Ghazni Minarets',
      },
      {
        text: { en: 'Mas’ud III’s minaret stands on an eight-pointed star base, banded with Quranic inscriptions in Kufic and Naskh.', fa: 'منار مسعود سوم بر پایه‌ای ستاره‌ای هشت‌پر ایستاده، با نوارهای کتیبهٔ قرآنی به کوفی و نسخ.', ps: 'د مسعود درېیم منار پر اته ګوټي ستوري بنسټ ولاړ دی، په کوفي او نسخ قراني کتیبو پټۍ شوی.' },
        source: 'Wikipedia — Ghazni Minarets',
      },
    ],
    sources: [
      { label: 'Wikipedia — Ghazni Minarets', url: 'https://en.wikipedia.org/wiki/Ghazni_Minarets' },
    ],
    credits: [
      'Hero and section photographs: AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['minaret-of-jam', 'musalla-minarets', 'bagh-e-babur'],
  },
  {
    slug: 'lashkari-bazar',
    sections: [
      {
        heading: { en: 'A camp that became a city', fa: 'اردوگاهی که شهر شد', ps: 'یو کمپ چې ښار شو' },
        body: [
          {
            en: 'On the east bank of the Helmand stood Bust, settled as early as the seventh century BC. In 977 the Ghaznavids made it their winter capital — and six kilometres north, a military campsite grew by the mid-eleventh century into a walled royal suburb. Its name is its own story: Lashkari Bazar, the soldiers’ market.',
            fa: 'بر کرانهٔ خاوری هلمند بُست بود، از قرن هفتم پیش از میلاد مسکون. در ۹۷۷ غزنویان آن را پایتخت زمستانی‌شان کردند — و شش کیلومتر به شمال، اردوگاهی سپاهی تا میانهٔ قرن یازدهم به حومه‌ای شاهی و دیواردار رویید. نامش داستان خودش است: لشکری بازار، بازار سپاهیان.',
            ps: 'د هلمند په ختیځه غاړه بُست و، له میلاد څخه مخکې له اوومې پېړۍ څخه آباد. په ۹۷۷ کې غزنویانو هغه خپله ژمنۍ پلازمېنه کړه — او شپږ کیلومتره شمال ته، یو پوځي کمپ د یوولسمې پېړۍ تر نیمایي پورې په یوه دېوال لرونکي شاهي ښارګوټي بدل شو. نوم یې خپله کیسه ده: لشکري بازار، د سرتېرو بازار.',
          },
          {
            en: 'Archnet’s record of the ruins gives the scale: the remains extend 1.4 kilometres along the river and include hundreds of residential and military structures of mud-brick. Among them stand three large fortified palaces — North, Central and South.',
            fa: 'گزارش آرکنت از ویرانه‌ها مقیاس را می‌دهد: بازمانده‌ها ۱٫۴ کیلومتر در امتداد رود کشیده شده‌اند و صدها سازهٔ مسکونی و سپاهی از خشت خام را دربرمی‌گیرند. در میان‌شان سه قصر بزرگ دژدار ایستاده‌اند — شمالی، مرکزی و جنوبی.',
            ps: 'د کنډوالو په اړه د آرکنټ راپور کچه ورکوي: پاتې شوني د سیند په اوږدو کې ۱٫۴ کیلومتره غځېدلي او سلګونه استوګنیز او پوځي جوړښتونه له اومو خښتو لري. په منځ کې یې درې لویې کلا لرونکې ماڼۍ ولاړې دي — شمالي، مرکزي او جنوبي.',
          },
        ],
      },
      {
        heading: { en: 'Three palaces on a cliff', fa: 'سه قصر بر پرتگاهی', ps: 'په یوه ګړنګ کې درې ماڼۍ' },
        body: [
          {
            en: 'The Central Palace, dating back to Samanid rule, is thought to be the oldest structure in Lashkari Bazar — its walls once rose to about sixteen metres. The palace city was older than the dynasty that made it famous: the Ghaznavids built their winter court on a Samanid skeleton.',
            fa: 'قصر مرکزی، که به فرمانروایی سامانی بازمی‌گردد، کهن‌ترین سازهٔ لشکری بازار دانسته می‌شود — دیوارهایش روزگاری تا نزدیک شانزده متر برمی‌خاستند. شهر قصری از سلسله‌ای که نام‌آورش کرد کهن‌تر بود: غزنویان دربار زمستانی‌شان را بر استخوان‌بندی سامانی ساختند.',
            ps: 'مرکزي ماڼۍ، چې ساماني واکمنۍ ته رسېږي، د لشکري بازار تر ټولو پخوانی جوړښت بلل کېږي — دېوالونه یې یو وخت نږدې شپاړس متره پورته کېدل. ماڼۍ ښار له هغې لړۍ څخه پخوانی و چې مشهور یې کړ: غزنویانو خپل ژمنی دربار په ساماني هډوکي جوړ کړ.',
          },
        ],
      },
      {
        heading: { en: 'The painted guards', fa: 'نگهبانان نقاشی‌شده', ps: 'رنګ شوي ساتونکي' },
        body: [
          {
            en: 'The South Palace was initiated by Mahmud of Ghazni (r. 998–1030) and completed under his successor Mas’ud I (r. 1031–40); Archnet gives its measure at more than 165 by 95 metres. In its audience hall, the walls were painted with a file of royal guardsmen — and a surviving fragment, guardsmen on a background of flowers, fruit trees, birds and gazelles, is displayed today at the Kabul Museum.',
            fa: 'قصر جنوبی را محمود غزنوی (فرمانروایی ۹۹۸–۱۰۳۰) آغاز کرد و زیر جانشینش مسعود یکم (۱۰۳۱–۴۰) به پایان رسید؛ آرکنت اندازه‌اش را بیش از ۱۶۵ در ۹۵ متر می‌دهد. در تالار بارش، دیوارها با ردیفی از نگهبانان شاهی نقاشی شده بودند — و پاره‌ای بازمانده، نگهبانان بر زمینه‌ای از گل‌ها، درختان میوه، پرندگان و غزال‌ها، امروز در موزیم کابل به نمایش است.',
            ps: 'جنوبي ماڼۍ محمود غزنوي (واکمني ۹۹۸–۱۰۳۰) پیل کړه او د هغه ځایناستي مسعود لومړي (۱۰۳۱–۴۰) لاندې بشپړه شوه؛ آرکنټ یې کچه له ۱۶۵ څخه په ۹۵ مترو کې ډېره ورکوي. د هغه د دربار په تالار کې، دېوالونه د شاهي ساتونکو په یوه کتار رنګ شوي وو — او یوه پاتې ټوټه، ساتونکي د ګلونو، مېوه لرونکو ونو، مرغانو او غزالو په شالید کې، نن د کابل په موزیم کې نندارې ته اېښودل شوې ده.',
          },
          {
            en: 'Why paint an army on a wall? The chronicler Juzjani records that Sultan Mahmud had four thousand Turkish slaves who stood on either side of the throne at audiences. Iranica reads the mural as their emblem — painted slave-warriors “guarding” the enthroned image of Mas’ud I, who built the palace. Forty-four of the painted figures survive.',
            fa: 'چرا سپاهی بر دیوار نقاشی شود؟ جزجانی وقایع‌نگار ثبت می‌کند که سلطان محمود چهار هزار بردهٔ ترک داشت که در بارها در دو سوی تخت می‌ایستادند. ایرانیکا نقاشی دیواری را نشان آن‌ها می‌خواند — جنگاوران بردهٔ نقاشی‌شده که از تصویر تخت‌نشستهٔ مسعود یکم، سازندهٔ قصر، «نگهبانی» می‌دهند. چهل‌وچهار تن از پیکره‌های نقاشی‌شده مانده‌اند.',
            ps: 'ولې یو پوځ په دېوال رنګ شي؟ جوزجاني تاریخ لیکونکی ثبتوي چې سلطان محمود څلور زره ترک مریان درلودل چې په بارونو کې د تخت په دواړو خواوو کې درېدل. ایرانیکا دېوالي رنګ د هغوی نښان لولي — رنګ شوي مریي جنګیالي چې د مسعود لومړي، د ماڼۍ جوړوونکي، له تخت ناست انځور څخه «ساتنه» کوي. څلور څلوېښت رنګ شوې څېرې پاتې دي.',
          },
        ],
        image: {
          src: worldMedia('lashkari-bazar/s1.webp'),
          credit: P('Daniel Schlumberger (DAFA excavation)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Painting_from_the_Palace_courtroom,_Lashkari_Bazar.jpg'),
          caption: {
            en: 'A guardsman from the audience-hall paintings, photographed in the French excavations — one of the 44 surviving figures of the painted guard.',
            fa: 'نگهبانی از نقاشی‌های تالار بار، عکس‌گرفته‌شده در کاوش‌های فرانسوی — یکی از ۴۴ پیکرهٔ بازماندهٔ نگهبانان نقاشی‌شده.',
            ps: 'د دربار تالار له رنګونو څخه یو ساتونکی، په فرانسوي کیندنو کې انځور شوی — د رنګ شویو ساتونکو له ۴۴ پاتې څېرو څخه یوه.',
          },
        },
      },
      {
        heading: { en: 'The street that named the city', fa: 'خیابانی که شهر را نام داد', ps: 'هغه واټ چې ښار ته یې نوم ورکړ' },
        body: [
          {
            en: 'Between the palaces ran the bazaar street — four hundred and fifty metres long, with more than a hundred stalls. Archnet’s sentence is the city’s biography in one line: that street “gave its name to the royal suburb.” A carved panel in the palace carried Qur’anic verses from Sura al-Naml, telling of the Queen of Sheba’s visit to King Solomon — scripture set in stone above a soldiers’ market.',
            fa: 'میان قصرها خیابان بازار می‌گذشت — چهارصد و پنجاه متر درازا، با بیش از صد دکان. جملهٔ آرکنت زندگی‌نامهٔ شهر در یک سطر است: آن خیابان «نامش را به حومهٔ شاهی داد». لوحی کنده‌شده در قصر آیه‌هایی از سورهٔ نمل داشت، از دیدار ملکهٔ سبا با سلیمان پادشاه — کتاب آسمانی در سنگ نشانده بر فراز بازار سپاهیان.',
            ps: 'د ماڼیو ترمنځ د بازار واټ تېرېده — څلور سوه پنځوس متره اوږد، له سلو څخه ډېر دوکانونه. د آرکنټ جمله د ښار ژوندلیک په یوه کرښه کې ده: هغه واټ «شاهي ښارګوټي ته یې نوم ورکړ». په ماڼۍ کې یوې کنده شوې تختې د نمل له سورې څخه آیتونه درلودل، د سبا د ملکې د سلیمان پاچا لیدنې په اړه — اسماني کتاب په ډبره کې د سرتېرو بازار پر سر.',
          },
        ],
      },
      {
        heading: { en: 'Fire, twice', fa: 'آتش، دوبار', ps: 'اور، دوه ځله' },
        body: [
          {
            en: 'Lashkari Bazar was burnt about 1150–51, during the Ghurid conquest. The Ghurids restored parts of it — and then Bust and Lashkari Bazar were destroyed in a raid by the Khwarazmshah’s or the Mongols’ army in the early thirteenth century. The palace city slept under its own dust until the French Archaeological Delegation excavated it between 1949 and 1951.',
            fa: 'لشکری بازار حدود ۱۱۵۰–۵۱، در فتح غوری، سوخته شد. غوریان بخش‌هایی را بازساختند — و سپس بُست و لشکری بازار در یورش سپاه خوارزمشاه یا مغولان در آغاز قرن سیزدهم ویران شدند. شهر قصری زیر خاک خودش خفت تا آن‌که هیئت باستان‌شناسی فرانسه میان ۱۹۴۹ و ۱۹۵۱ آن را کاوید.',
            ps: 'لشکري بازار شاوخوا ۱۱۵۰–۵۱ کې، د غوري فتحې په ترڅ کې، وسوځول شو. غوریانو یې برخې بیا جوړې کړې — او بیا بُست او لشکري بازار د دیارلسمې پېړۍ په پیل کې د خوارزمشاه یا مغولو د پوځ په برید کې ویجاړ شول. ماڼۍ ښار تر خپلې خاورې لاندې ویده و تر څو چې فرانسوي لرغونپوهنې پلاوي د ۱۹۴۹ او ۱۹۵۱ ترمنځ هغه وکینده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Bust became the Ghaznavids’ winter capital in 977, and its military camp grew into the royal suburb of Lashkari Bazar.', fa: 'بُست در ۹۷۷ پایتخت زمستانی غزنویان شد، و اردوگاه سپاهی‌اش به حومهٔ شاهی لشکری بازار رویید.', ps: 'بُست په ۹۷۷ کې د غزنویانو ژمنۍ پلازمېنه شو، او پوځي کمپ یې د لشکري بازار په شاهي ښارګوټي بدل شو.' },
        source: 'Archnet — Lashkari Bazar (Aga Khan Trust for Culture)',
      },
      {
        text: { en: 'The South Palace’s audience hall was painted with a file of royal guards; 44 of the figures survive.', fa: 'تالار بار قصر جنوبی با ردیفی از نگهبانان شاهی نقاشی شده بود؛ ۴۴ تن از پیکره‌ها مانده‌اند.', ps: 'د جنوبي ماڼۍ د دربار تالار د شاهي ساتونکو په یوه کتار رنګ شوی و؛ ۴۴ څېرې پاتې دي.' },
        source: 'Encyclopaedia Iranica — Mural Painting; Archnet',
      },
      {
        text: { en: 'Lashkari Bazar was burned in the Ghurid conquest about 1150–51 and destroyed in the early 13th century.', fa: 'لشکری بازار در فتح غوری حدود ۱۱۵۰–۵۱ سوخته شد و در آغاز قرن سیزدهم ویران شد.', ps: 'لشکري بازار په غوري فتحه کې شاوخوا ۱۱۵۰–۵۱ وسوځول شو او د دیارلسمې پېړۍ په پیل کې ویجاړ شو.' },
        source: 'Archnet — Lashkari Bazar',
      },
    ],
    sources: [
      { label: 'Archnet — Lashkari Bazar', url: 'https://www.archnet.org/sites/3922' },
      { label: 'Encyclopaedia Iranica — Mural Painting', url: 'https://www.iranicaonline.org/articles/mural-painting/' },
      { label: 'French Ministry of Culture — Lashkari Bazar (DAFA)', url: 'https://archeologie.culture.gouv.fr/afghanistan/en/a-propos/lashkari-bazar' },
    ],
    credits: [
      'Hero photograph: Petty Officer 1st Class Gino Flores — public domain — via Wikimedia Commons.',
      'Section photograph: Daniel Schlumberger (DAFA) — public domain — via Wikimedia Commons.',
    ],
    related: ['mahmud-of-ghazni', 'ghazni-the-city', 'palace-of-masud-iii'],
  },
  {
    slug: 'ghazni-the-city',
    sections: [
      {
        heading: { en: 'A high-plain city takes an empire', fa: 'شهری بر دشت بلند امپراتوری را می‌گیرد', ps: 'په لوړه ځمکه یو ښار امپراتوري نیسي' },
        body: [
          {
            en: 'Ghazni stands on a high plain on the road between Kabul and Kandahar. In 977 it became the seat of a dynasty founded by Sebuktigin — a Samanid slave-governor who made himself a king. For two centuries the garrison town would be the capital of sultans, and give its name to an empire: Ghaznavid, “of Ghazna.”',
            fa: 'غزنی بر دشتی بلند بر راه میان کابل و قندهار نشسته است. در ۹۷۷ تختگاه سلسله‌ای شد که سبکتگین بنیاد گذاشت — والی بردهٔ سامانی که خود را شاه کرد. دو قرن آن شهر پادگانی پایتخت سلطانان بود، و نامش را به امپراتوری داد: غزنوی، «از غزنه».',
            ps: 'غزني په یوه لوړه ځمکه د کابل او کندهار ترمنځ په لار پروت دی. په ۹۷۷ کې هغه د یوې لړۍ تختګاه شو چې سبکتګین یې بنسټ کړ — یو ساماني مریی والي چې ځان یې پاچا کړ. دوه پېړۍ هغه پوځي ښار د سلطانانو پلازمېنه و، او یوې امپراتورۍ ته یې نوم ورکړ: غزنوي، «د غزني».',
          },
        ],
      },
      {
        heading: { en: '998 — the brother defeated', fa: '۹۹۸ — برادر شکست‌خورده', ps: '۹۹۸ — ورور مات شوی' },
        body: [
          {
            en: 'Iranica’s reign articles give the founding scene its date: in March 998 Mahmud defeated his brother Ismail outside Ghazna and took the throne. Ismail’s reign had lasted seven months. From that March, the empire’s defining reign — and this city’s golden age — begins.',
            fa: 'مقاله‌های فرمانروایی ایرانیکا به صحنهٔ بنیاد تاریخش را می‌دهند: در مارچ ۹۹۸ محمود بیرون غزنه برادرش اسماعیل را شکست داد و تخت را گرفت. فرمانروایی اسماعیل هفت ماه کشیده بود. از آن مارچ، فرمانروایی سرنوشت‌ساز امپراتوری — و عصر طلایی این شهر — آغاز می‌شود.',
            ps: 'د ایرانیکا د واکمنۍ مقالې د بنسټ صحنې ته یې نېټه ورکوي: د ۹۹۸ په مارچ کې محمود د غزني بهر خپل ورور اسماعیل ته ماتې ورکړه او تخت یې ونیو. د اسماعیل واکمني اووه میاشتې وه. له هغه مارچ څخه، د امپراتورۍ برخلیک ټاکونکې واکمني — او د دې ښار طلایي پېړۍ — پیل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'Run in Persian', fa: 'به فارسی رانده‌شده', ps: 'په فارسي چلېدونکی' },
        body: [
          {
            en: 'The empire’s army was Turkic; its paperwork was Persian. Chancery secretaries like Bayhaqi wrote the reigns down from inside the palace, and the city filled with poets, astronomers and copyists. Ghazni’s second conquest was of the Persian language itself — the city became one of its capitals.',
            fa: 'سپاه امپراتوری ترک بود؛ کاغذبازیش فارسی. دبیران دیوانی چون بیهقی فرمانروایی‌ها را از درون قصر نوشتند، و شهر از شاعران، اخترشناسان و نسخه‌برداران پر شد. دومین فتح غزنی خود زبان فارسی بود — شهر یکی از پایتخت‌هایش شد.',
            ps: 'د امپراتورۍ پوځ ترک و؛ کاغذي کار یې فارسي و. دیواني منشیانو لکه بیهقي واکمنۍ د ماڼۍ له دننه ولیکلې، او ښار له شاعرانو، ستورپوهانو او نقل کوونکو ډک شو. د غزني دویمه فتحه پخپله فارسي ژبه وه — ښار د هغې له پلازمېنو څخه یو شو.',
          },
        ],
        image: {
          src: worldMedia('ghazni-the-city/s1.webp'),
          credit: P('Lieutenant James Rattray', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Ghazni_City_during_1839-42.jpg'),
          caption: {
            en: 'Ghazni in 1839–42, drawn by Lieutenant James Rattray — the old imperial city as the British found it, seven centuries after Mahmud.',
            fa: 'غزنی در ۱۸۳۹–۴۲، کشیدهٔ ستوان جیمز راتری — شهر کهن امپراتوری چنان‌که بریتانیایی‌ها یافتندش، هفت قرن پس از محمود.',
            ps: 'غزني په ۱۸۳۹–۴۲ کې، د ستوان جیمز راتري له خوا انځور شوی — زوړ امپراتوري ښار لکه څنګه چې بریتانویانو وموند، له محمود څخه اووه پېړۍ وروسته.',
          },
        },
      },
      {
        heading: { en: 'The long middle', fa: 'میانهٔ دراز', ps: 'اوږده منځنۍ برخه' },
        body: [
          {
            en: 'Empires shrink; Ghazni endured. Under Ibrahim (r. 1059–99) the dynasty rallied, and its heartland settled to Kabul, Ghazna, Zabolestan, Zamin Dawar and Bost, with the Indian possessions beyond. Iranica’s phrase for that smaller empire is worth keeping whole: it was respected “for its comparative antiquity and its wealth.”',
            fa: 'امپراتوری‌ها خورد می‌شوند؛ غزنی ماند. زیر ابراهیم (فرمانروایی ۱۰۵۹–۹۹) سلسله دوباره گرد آمد، و سرزمین اصلی‌اش بر کابل، غزنه، زابلستان، زمین‌داور و بُست نشست، با متصرفات هندی در فراسو. عبارت ایرانیکا برای آن امپراتوری خوردتر ارزش نگاه‌داشتن کامل دارد: برای «قدمت نسبی و ثروتش» محترم بود.',
            ps: 'امپراتورۍ کوچنۍ کېږي؛ غزني پاتې شو. د ابراهیم (واکمني ۱۰۵۹–۹۹) لاندې لړۍ بیا راټوله شوه، او اصلي سیمه یې په کابل، غزنه، زابلستان، زمین داور او بُست کېناسته، له هندي ملکیتونو سره هاخوا. د ایرانیکا عبارت د هغې کوچنۍ امپراتورۍ لپاره د بشپړ ساتلو ارزښت لري: هغه «د خپلې نسبي لرغونتیا او شتمنۍ لپاره» درناوی کېده.',
          },
        ],
      },
      {
        heading: { en: 'The burning and the end', fa: 'سوختن و پایان', ps: 'سوځېدل او پای' },
        body: [
          {
            en: 'In the last years of Bahramshah, the Ghurid Ala al-Din Husayn — Jahansuz, “the world-burner” — devastated Ghazna itself. The dynasty abandoned its founding city for Lahore, and the last Ghaznavid fell in 1186. Iranica closes the account with unusual honesty: the chronology of those last reigns is “confused and uncertain” in the sources. The city outlived its empire — as the citadel above this page still does.',
            fa: 'در سال‌های پایانی بهرام‌شاه، علاءالدین حسین غوری — جهان‌سوز — خود غزنه را ویران کرد. سلسله شهر بنیادش را برای لاهور ترک کرد، و واپسین غزنوی در ۱۱۸۶ افتاد. ایرانیکا گزارش را با راستی‌ای نادر می‌بندد: گاه‌شماری آن فرمانروایی‌های واپسین در منابع «آشفته و نامطمئن» است. شهر از امپراتوری‌اش بیشتر زیست — چنان‌که ارگ بالای این صفحه هنوز هست.',
            ps: 'د بهرام شاه په وروستیو کلونو کې، غوري علاء الدین حسین — جهان‌سوز — پخپله غزنه ویجاړه کړه. لړۍ خپل بنسټ ښار لاهور ته پرېښود، او وروستی غزنوي په ۱۱۸۶ کې ولوېد. ایرانیکا راپور په نادره رښتیا سره بندوي: د هغو وروستیو واکمنیو مهالوېش په سرچینو کې «ګډوډ او ناڅرګند» دی. ښار تر خپلې امپراتورۍ ډېر ژوند وکړ — لکه د دې پاڼې پر سر ارګ چې لا هم شته.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Ghazni became a dynastic seat in 977 under Sebuktigin; Mahmud took its throne in March 998.', fa: 'غزنی در ۹۷۷ زیر سبکتگین تختگاه سلسله‌ای شد؛ محمود در مارچ ۹۹۸ تختش را گرفت.', ps: 'غزني په ۹۷۷ کې د سبکتګین لاندې د یوې لړۍ تختګاه شو؛ محمود د ۹۹۸ په مارچ کې یې تخت ونیو.' },
        source: 'Encyclopaedia Iranica — ESMĀʿĪL b. Seboktegīn',
      },
      {
        text: { en: 'Under Ibrahim (r. 1059–99) the empire’s heartland was Kabul, Ghazna, Zabolestan, Zamin Dawar and Bost, with possessions in India.', fa: 'زیر ابراهیم (فرمانروایی ۱۰۵۹–۹۹) سرزمین اصلی امپراتوری کابل، غزنه، زابلستان، زمین‌داور و بُست بود، با متصرفاتی در هند.', ps: 'د ابراهیم (واکمني ۱۰۵۹–۹۹) لاندې د امپراتورۍ اصلي سیمه کابل، غزنه، زابلستان، زمین داور او بُست وه، په هند کې له ملکیتونو سره.' },
        source: 'Encyclopaedia Iranica — EBRĀHĪM b. MASʿŪD',
      },
      {
        text: { en: 'The dynasty left Ghazna for Lahore, and its last ruler fell in 1186.', fa: 'سلسله غزنه را برای لاهور ترک کرد، و واپسین فرمانروایش در ۱۱۸۶ افتاد.', ps: 'لړۍ غزنه لاهور ته پرېښوده، او وروستی واکمن یې په ۱۱۸۶ کې ولوېد.' },
        source: 'Encyclopaedia Iranica — ḴOSROWŠĀH b. BAHRĀMŠĀH',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ESMĀʿĪL b. Seboktegīn', url: 'https://www.iranicaonline.org/articles/esmail-b-seboktegin/' },
      { label: 'Encyclopaedia Iranica — EBRĀHĪM b. MASʿŪD', url: 'https://www.iranicaonline.org/articles/ebrahim-b-masud/' },
      { label: 'Encyclopaedia Iranica — ḴOSROWŠĀH b. BAHRĀMŠĀH', url: 'https://www.iranicaonline.org/articles/kosrowsah-b-bahramsah/' },
    ],
    credits: [
      'Hero photograph: Ahodges7 — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section image: Lieutenant James Rattray, 1839–42 — public domain — via Wikimedia Commons.',
    ],
    related: ['ghazni-minarets', 'mahmud-of-ghazni', 'palace-of-masud-iii'],
  },
  {
    slug: 'palace-of-masud-iii',
    sections: [
      {
        heading: { en: 'A royal town east of the citadel', fa: 'شهرکی شاهی در خاور ارگ', ps: 'د ارګ په ختیځ کې یو شاهي ښارګوټی' },
        body: [
          {
            en: 'East of Ghazni’s citadel, on the Dasht-e Manara plain, three hundred metres from the minaret of Mas’ud III, stand the remains of his palace. Iranica’s excavators describe not a single building but a real royal town — a palace with its own quarters, laid out to house a court.',
            fa: 'در خاور ارگ غزنی، بر دشت مناره، سیصد متر از منار مسعود سوم، بازمانده‌های قصر او ایستاده‌اند. کاوشگران ایرانیکا نه یک ساختمان تنها، بل شهرکی شاهی را وصف می‌کنند — قصری با محله‌های خودش، چیده‌شده برای جا دادن درباری.',
            ps: 'د غزني د ارګ په ختیځ کې، د منارې په ډاګ کې، د مسعود درېیم له منار څخه درې سوه متره لرې، د هغه د ماڼۍ پاتې شوني ولاړ دي. د ایرانیکا کیندونکي نه یوه یوازېنۍ ودانۍ، بلکې یو رښتینی شاهي ښارګوټی وصفوي — یوه ماڼۍ په خپلو برخو سره، د یوه دربار د ځایولو لپاره جوړه شوې.',
          },
        ],
      },
      {
        heading: { en: 'Dated by its own stones', fa: 'با تاریخ از سنگ‌های خودش', ps: 'په خپلو ډبرو نېټه لرونکې' },
        body: [
          {
            en: 'Most ruins are dated by argument. This one is dated by inscription: a marble element of the palace names its architect and its date — Ramadan 505, March 1112, late in the reign of Mas’ud III (r. 1101–15). The building signs and dates itself.',
            fa: 'بیشتر ویرانه‌ها با استدلال تاریخ می‌گیرند. این یکی با کتیبه تاریخ دارد: لوحی مرمر از قصر نام معمارش و تاریخش را دارد — رمضان ۵۰۵، مارچ ۱۱۱۲، در پایان فرمانروایی مسعود سوم (فرمانروایی ۱۱۰۱–۱۵). ساختمان خودش امضا و تاریخ می‌زند.',
            ps: 'ډېرې کنډوالې په استدلال نېټه اخلي. دا یوه په لیک نېټه لري: د ماڼۍ یوه مرمره ټوټه د خپل معمار نوم او نېټه لري — رمضان ۵۰۵، مارچ ۱۱۱۲، د مسعود درېیم (واکمني ۱۱۰۱–۱۵) د واکمنۍ په پای کې. ودانۍ پخپله لاسلیک او نېټه کوي.',
          },
        ],
      },
      {
        heading: { en: 'Four iwans, many lives', fa: 'چهار ایوان، زندگی‌های بسیار', ps: 'څلور ایوانونه، ډېر ژوندونه' },
        body: [
          {
            en: 'The plan is a four-iwan courtyard in brick — a courtyard opened on four sides by great arched halls. Around it the excavators found mosque, residential, commercial and military quarters, public areas and gardens: a court that prayed, traded, drilled and feasted inside one wall.',
            fa: 'نقشه صحنی چهارایوانی از خشت است — صحنی که از چهار سو با تالارهای بزرگ طاق‌دار گشوده می‌شود. گرد آن کاوشگران مسجد، محله‌های مسکونی، بازرگانی و سپاهی، جاهای عمومی و باغ‌ها یافتند: درباری که در یک دیوار نماز می‌خواند، دادوستد می‌کرد، مشق می‌کرد و جشن می‌گرفت.',
            ps: 'نقشه په خښتو کې یو څلور ایوانه انګړ دی — یو انګړ چې له څلورو خواوو په لویو طاق لرونکو تالارونو پرانستل کېږي. شاوخوا یې کېندونکو جومات، استوګنیزې، سوداګریزې او پوځي برخې، عامه ځایونه او باغونه وموندل: یو دربار چې په یوه دېوال کې لمونځ کاوه، سوداګري یې کوله، تمرین یې کاوه او جشن یې نیوه.',
          },
        ],
      },
      {
        heading: { en: 'Poetry you walk on', fa: 'شعری که بر آن راه می‌روی', ps: 'شعر چې پرې ګرځې' },
        body: [
          {
            en: 'The main court was ringed with marble: more than 510 dado panels once lined it, of which 44 were found in place. Each panel’s top band carries Persian verses carved in foliated Kufic script — among the oldest examples of Persian epigraphy anywhere, Iranica notes. The palace wore poetry at ankle height, where every courtier walked on verse.',
            fa: 'صحن اصلی با مرمر حلقه شده بود: بیش از ۵۱۰ لوح ازاره روزگاری آن را می‌پوشاند، که ۴۴ از آن‌ها در جا یافته شد. نوار بالای هر لوح بیت‌های فارسی دارد کنده‌شده به خط کوفی برگ‌دار — در میان کهن‌ترین نمونه‌های کتیبه‌نگاری فارسی در هر جا، ایرانیکا یاد می‌کند. قصر شعر را در بلندی مچ پا می‌پوشید، جایی که هر درباری بر شعر راه می‌رفت.',
            ps: 'اصلي انګړ په مرمرو چاپېر شوی و: له ۵۱۰ څخه ډېرو ازاره تختو یو وخت هغه پوښلی و، چې ۴۴ یې په ځای کې وموندل شوې. د هرې تختې پورته پټۍ فارسي بیتونه لري په پاڼو لرونکي کوفي خط کنده شوي — په هر ځای کې د فارسي لیک لیکنې له تر ټولو پخوانیو بېلګو څخه، ایرانیکا یادوي. ماڼۍ شعر د پښې په لوړوالي اغوسته، چېرته چې هر درباري په شعر ګرځېده.',
          },
        ],
        image: {
          src: worldMedia('palace-of-masud-iii/s1.webp'),
          credit: P('MM', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:MNAO-GhazniPalMasudIII-Lastra1.jpg'),
          caption: {
            en: 'One of the palace’s marble dado panels, now in Rome’s Museo Nazionale d’Arte Orientale — Ghazni’s carved verses, carried to the museums of three continents.',
            fa: 'یکی از لوح‌های مرمر ازارهٔ قصر، امروز در موزیم ملی هنر شرقی رم — بیت‌های کنده‌شدهٔ غزنی، برده‌شده به موزیم‌های سه قاره.',
            ps: 'د ماڼۍ له مرمر ازاره تختو څخه یوه، نن د رم د ختیځ هنر په ملي موزیم کې — د غزني کنده شوي بیتونه، د درېیو لویو وچو موزیمونو ته وړل شوي.',
          },
        },
      },
      {
        heading: { en: 'Dug up and scattered', fa: 'کاویده و پراکنده', ps: 'کېندل شوی او خپور شوی' },
        body: [
          {
            en: 'The Italian Archaeological Mission excavated at Ghazni from 1957 into the 1960s — the palace campaigns ran 1957–64 — and the finds scattered kindly: panels and fragments now sit in museums from Kabul to Brooklyn to Rome. At home, the finds fed Ghazni’s Rawza Museum of Islamic Art, whose reopening the mission’s own historians describe as in progress; this page prints no reopening date, because none is settled.',
            fa: 'هیئت باستان‌شناسی ایتالیا از ۱۹۵۷ تا درون دههٔ ۱۹۶۰ در غزنی کاوید — کاوش‌های قصر ۱۹۵۷–۶۴ بود — و یافته‌ها به نرمی پراکنده شدند: لوح‌ها و پاره‌ها امروز در موزیم‌هایی از کابل تا بروکلین تا رم نشسته‌اند. در خانه، یافته‌ها موزیم هنر اسلامی روضهٔ غزنی را خوراک دادند، که بازگشایی‌اش را تاریخ‌نگاران خود هیئت در دست انجام وصف می‌کنند؛ این صفحه هیچ تاریخ بازگشایی چاپ نمی‌کند، چون هیچ‌یک استوار نیست.',
            ps: 'ایټالوي لرغونپوهنیز پلاوي له ۱۹۵۷ څخه د ۱۹۶۰مو کلونو دننه په غزني کې وکینده — د ماڼۍ کېندنې ۱۹۵۷–۶۴ وې — او موندنې په نرمۍ خپرې شوې: تختې او ټوټې نن له کابل څخه تر بروکلین تر رم پورې په موزیمونو کې دي. په کور کې، موندنو د غزني د اسلامي هنر روضې موزیم ته خوراک ورکړ، چې بیا پرانستل یې پخپله د پلاوي تاریخ لیکونکي روان بولي؛ دا پاڼه د بیا پرانستلو هېڅ نېټه نه چاپوي، ځکه هېڅ یوه کلکه نه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The palace of Mas’ud III is dated by its own marble inscription to Ramadan 505 / March 1112.', fa: 'قصر مسعود سوم با کتیبهٔ مرمر خودش به رمضان ۵۰۵ / مارچ ۱۱۱۲ تاریخ دارد.', ps: 'د مسعود درېیم ماڼۍ په خپل مرمر لیک رمضان ۵۰۵ / مارچ ۱۱۱۲ ته نېټه لري.' },
        source: 'Encyclopaedia Iranica — ḠAZNĪ ii. Monuments and Inscriptions (Roberta Giunta)',
      },
      {
        text: { en: 'More than 510 marble dado panels once ringed the palace’s main court; 44 were found in place.', fa: 'بیش از ۵۱۰ لوح مرمر ازاره روزگاری صحن اصلی قصر را حلقه می‌کرد؛ ۴۴ در جا یافته شد.', ps: 'له ۵۱۰ څخه ډېرو مرمر ازاره تختو یو وخت د ماڼۍ اصلي انګړ چاپېر کړی و؛ ۴۴ په ځای کې وموندل شوې.' },
        source: 'Encyclopaedia Iranica — ḠAZNĪ ii',
      },
      {
        text: { en: 'The panels’ Persian verse bands, in foliated Kufic, are among the oldest examples of Persian epigraphy.', fa: 'نوارهای بیت فارسی لوح‌ها، به کوفی برگ‌دار، در میان کهن‌ترین نمونه‌های کتیبه‌نگاری فارسی است.', ps: 'د تختو فارسي بیت پټۍ، په پاڼو لرونکي کوفي کې، د فارسي لیک لیکنې له تر ټولو پخوانیو بېلګو څخه دي.' },
        source: 'Encyclopaedia Iranica — ḠAZNĪ ii',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ḠAZNĪ ii. Monuments and Inscriptions', url: 'https://www.iranicaonline.org/articles/%e1%b8%a1azni-ii-monuments-and-inscriptions/' },
      { label: 'Khan Academy / Brooklyn Museum — Dado panel, palace of Mas’ud III', url: 'https://www.khanacademy.org/humanities/art-asia/x97ec695a:untitled-588/afghanistan/a/dado-panel-courtyard-of-the-royal-palace-of-masud-iii' },
    ],
    credits: [
      'Hero photograph: Tech. Sgt. James May, U.S. Air Force — public domain — via Wikimedia Commons.',
      'Section photograph: MM — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['ghazni-minarets', 'ghazni-the-city', 'mahmud-of-ghazni'],
  },
  {
    slug: 'balkh-mother-of-cities',
    sections: [
      {
        heading: { en: 'Mother of Cities', fa: 'مادر شهرها', ps: 'د ښارونو مور' },
        body: [
          {
            en: 'Arab writers called Balkh Umm al-Bilad — Mother of Cities — a traditional name for its antiquity, and this page prints it as tradition. The stones argue the case themselves: the ramparts of the Bala Hissar still rise over twenty metres in places, and the citadel’s circular plan is, in Iranica’s judgement, probably inherited from the Achaemenid period — Balkh was already old when Persia’s first empire mapped it.',
            fa: 'نویسندگان عرب بلخ را ام‌البلاد خواندند — مادر شهرها — نامی سنتی برای کهنگی‌اش، و این صفحه آن را چون سنت چاپ می‌کند. سنگ‌ها خودشان دعوا را پیش می‌برند: باروهای بالاحصار هنوز جاهایی بیش از بیست متر برمی‌خیزند، و نقشهٔ دایره‌ای ارگ، به داوری ایرانیکا، گماناً از عصر هخامنشی به ارث رسیده است — بلخ پیر بود آن‌گاه که نخستین امپراتوری فارس نقشه‌اش را کشید.',
            ps: 'عرب لیکوالانو بلخ ام البلاد باله — د ښارونو مور — د هغه د لرغونتیا لپاره یو دودیز نوم، او دا پاڼه هغه د دود په توګه چاپوي. ډبرې پخپله دعوه وړاندې کوي: د بالاحصار باروګانې لا هم په ځایونو کې له شلو مترو څخه پورته کېږي، او د ارګ ګرده نقشه، د ایرانیکا په پرېکړه، ګومان له هخامنشي وخت څخه په میراث پاتې ده — بلخ زوړ و کله چې د فارس لومړۍ امپراتورۍ یې نقشه وکښله.',
          },
        ],
      },
      {
        heading: { en: 'The wall that stopped a king', fa: 'دیواری که پادشاهی را بازداشت', ps: 'هغه دېوال چې یو پاچا یې ودراوه' },
        body: [
          {
            en: 'Balkh’s massive Greek rampart withstood the Seleucid king Antiochus III in 208–206 BC — a siege the empire could not finish. Beyond the oasis, a sixty-kilometre wall guarded its northern edge against the nomads of the steppe. The city Alexander’s heirs fortified was built to be besieged, and to win.',
            fa: 'باروی عظیم یونانی بلخ در ۲۰۸–۲۰۶ پیش از میلاد در برابر آنتیوخوس سوم پادشاه سلوکی ایستاد — محاصره‌ای که امپراتوری نتوانست به پایانش ببرد. فراتر از واحه، دیواری شصت کیلومتری کرانهٔ شمالی‌اش را در برابر کوچ‌نشینان استپ نگاه می‌داشت. شهری که وارثان اسکندر دژدارش کردند، ساخته شده بود که محاصره شود، و ببرد.',
            ps: 'د بلخ لوی یوناني بارو په ۲۰۸–۲۰۶ مخزېږدي کې د سلوکي پاچا انتیوخوس درېیم په وړاندې ودرېد — یوه محاصره چې امپراتورۍ پای ته ونه شوه رسولای. له واحې هاخوا، یوه شپېته کیلومتره دېوال د هغې شمالي څنډه د سټیپ له کوچیانو څخه ساتله. هغه ښار چې د سکندر وارثانو کلا کړ، جوړ شوی و چې محاصره شي، او وګټي.',
          },
        ],
      },
      {
        heading: { en: 'The Buddhist city', fa: 'شهر بودایی', ps: 'بودایي ښار' },
        body: [
          {
            en: 'Four stupas stood on the outskirts. The greatest, Top-e Rostam, rises from a platform 54 by 54 metres to a dome 47 metres across — some sixty metres in total height as reconstructed. Iranica calls it “the most monumental stūpa witnessed north of the Hindu Kush”; the phrase is a scholar’s judgement, and this page prints it as one, not as a measured record.',
            fa: 'چهار استوپه در پیرامون شهر ایستاده بودند. کلان‌ترین‌شان، تپهٔ رستم، از سکویی ۵۴ در ۵۴ متر به گنبدی ۴۷ متری برمی‌خیزد — نزدیک شصت متر بلندی کلی در بازسازی. ایرانیکا آن را «یادمانی‌ترین استوپهٔ دیده‌شده در شمال هندوکش» می‌خواند؛ عبارت داوری دانشمندی است، و این صفحه آن را همان‌گونه چاپ می‌کند، نه چون رکوردی اندازه‌گرفته.',
            ps: 'څلور ستوپې د ښار په څنډو کې ولاړې وې. تر ټولو لویه یې، تپه رستم، له یوه ۵۴ په ۵۴ متره چوترې څخه یوه ۴۷ متره ګنبد ته پورته کېږي — په بیا جوړونه کې نږدې شپېته متره ټول لوړوالی. ایرانیکا هغه «د هندوکش په شمال کې لیدل شوی تر ټولو لوی ستوپه» بولي؛ عبارت د یوه عالم پرېکړه ده، او دا پاڼه هغه همداسې چاپوي، نه د اندازه شوي رېکارډ په توګه.',
          },
          {
            en: 'West of the city stood Nowbahar — the “New Monastery,” nava-vihāra — described by the Chinese pilgrim Xuanzang in the seventh century. The family who administered it, the Barmakids, carried Balkh’s name to Baghdad, where they became viziers of caliphs. Xuanzang, who visited in 630, counted about a hundred monasteries and three thousand monks — his account’s figures, printed here as his testimony, not as a census.',
            fa: 'در باختر شهر نوبهار بود — «صومعهٔ نو»، نوه‌ویهارا — که زائر چینی شوان‌تسانگ در قرن هفتم وصفش کرد. خانواده‌ای که آن را اداره می‌کرد، برمکیان، نام بلخ را به بغداد بردند، جایی که وزیر خلیفه‌ها شدند. شوان‌تسانگ، که در ۶۳۰ دیدار کرد، نزدیک صد صومعه و سه هزار راهب شمرد — رقم‌های گزارش خودش، اینجا چون گواهی او چاپ‌شده، نه چون سرشماری.',
            ps: 'د ښار په لویدیځ کې نوبهار و — «نوی صومعه»، نوه ویهارا — چې چینایي زیارت کوونکی شوان څانګ په اوومه پېړۍ کې وصف کړ. هغه کورنۍ چې هغه یې اداره کاوه، برمکیان، د بلخ نوم بغداد ته یوړ، چېرته چې هغوی د خلیفه‌ګانو وزیران شول. شوان څانګ، چې په ۶۳۰ کې یې لیدنه وکړه، نږدې سل صومعې او درې زره راهبان یې وشمېرل — د هغه د راپور شمېرې، دلته د هغه د شاهدۍ په توګه چاپ شوې، نه د سرشمارۍ په توګه.',
          },
        ],
      },
      {
        heading: { en: 'Nine domes', fa: 'نه گنبد', ps: 'نهه ګنبدونه' },
        body: [
          {
            en: 'The Islamic city kept building wonders. The Noh Gonbad — the Nine Domes, Haji Piada — sets nine domes on a square of twenty by twenty metres, its carved stucco in the Samarra style. Iranica’s dating is careful: the first half of the ninth century is the most probable. It is among the oldest mosques standing in this land.',
            fa: 'شهر اسلامی به ساختن شگفتی‌ها ادامه داد. نه‌گنبد — حاجی پیاده — نه گنبد را بر مربعی بیست در بیست متر می‌نشاند، با گچ‌بری کنده‌اش به سبک سامرا. تاریخ‌گذاری ایرانیکا پرهیزکار است: نیمهٔ نخست قرن نهم محتمل‌ترین است. در میان کهن‌ترین مسجدهای ایستاده در این سرزمین است.',
            ps: 'اسلامي ښار د حیرانتیاوو جوړولو ته دوام ورکړ. نه ګنبد — حاجي پیاده — نهه ګنبدونه په یوه شل په شلو مترو مربع کې ږدي، په سامرا سبک کې یې کنده شوی ګچ کار. د ایرانیکا نېټه احتیاطي ده: د نهمې پېړۍ لومړۍ نیمایي تر ټولو ګوماني ده. په دې ځمکه کې له ولاړو تر ټولو پخوانیو جوماتونو څخه دی.',
          },
        ],
        image: {
          src: worldMedia('balkh-mother-of-cities/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haji_Piada_no_gunbad_Balkh_Mazar-e_Sharif_Afghanistan.jpg'),
          caption: {
            en: 'The entrance of Haji Piada (Noh Gonbad) at Balkh, with its green grave marker — the nine-domed mosque of carved stucco behind it dates most probably from the first half of the ninth century.',
            fa: 'دروازهٔ حاجی پیاده (نه‌گنبد) در بلخ، با سنگ قبر سبزش — مسجد نه‌گنبد گچ‌بری کنده پشت آن، به احتمال بیشتر از نیمهٔ نخست قرن نهم است.',
            ps: 'په بلخ کې د حاجي پیاده (نه ګنبد) دروازه، له خپل شین قبر ډبرې سره — د کنده شوي ګچ نهه ګنبده جومات یې تر شا، په ډېر ګومان د نهمې پېړۍ له لومړۍ نیمایي څخه دی.',
          },
        },
      },
      {
        heading: { en: 'Destruction, and a late flower', fa: 'ویرانی، و گلی دیررس', ps: 'ویجاړېدل، او یو وروستی ګل' },
        body: [
          {
            en: 'In 1220 Balkh was, in Iranica’s words, “thoroughly destroyed” by the Mongols. The deeper wound was water: with its irrigation system destroyed, the eastern city went marshy, and when the Timurids refortified Balkh they shifted the walls west. The late flower came in 1462–63 — the funerary mosque of Khwaja Abu Nasr Parsa, which Iranica calls “one of the finest examples of late Timurid memorial architecture.” The Mother of Cities was still building, eight centuries after the Arabs named her.',
            fa: 'در ۱۲۲۰ بلخ، به گفتهٔ ایرانیکا، از سوی مغولان «به‌کلی ویران» شد. زخم ژرف‌تر آب بود: با ویرانی شبکهٔ آبیاری‌اش، شهر خاوری باتلاقی شد، و چون تیموریان بلخ را دوباره دژدار کردند، دیوارها را به باختر بردند. گل دیررس در ۱۴۶۲–۶۳ آمد — مسجد آرامگاهی خواجه ابونصر پارسا، که ایرانیکا «یکی از بهترین نمونه‌های معماری یادمانی تیموری پسین» می‌خواندش. مادر شهرها هنوز می‌ساخت، هشت قرن پس از آن‌که عربان نامش دادند.',
            ps: 'په ۱۲۲۰ کې بلخ، د ایرانیکا په وینا، د مغولو له خوا «په بشپړه توګه ویجاړ» شو. ژور ټپ اوبه وو: د هغه د اوبو لګولو شبکې په ویجاړېدو سره، ختیځ ښار ډنډ شو، او کله چې تیموریانو بلخ بیا کلا کړ، دېوالونه یې لویدیځ ته یوړل. وروستی ګل په ۱۴۶۲–۶۳ کې راغی — د خواجه ابو نصر پارسا مقبره‌یي جومات، چې ایرانیکا هغه «د وروستي تیموري یادګاري معمارۍ له غوره بېلګو څخه یو» بولي. د ښارونو مور لا هم جوړوله، اته پېړۍ وروسته له هغه چې عربانو هغه ته نوم ورکړ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Balkh’s circular citadel plan is probably inherited from the Achaemenid period.', fa: 'نقشهٔ دایره‌ای ارگ بلخ گماناً از عصر هخامنشی به ارث رسیده است.', ps: 'د بلخ د ارګ ګرده نقشه ګومان له هخامنشي وخت څخه په میراث پاتې ده.' },
        source: 'Encyclopaedia Iranica — BALḴ vi. Monuments of Balḵ',
      },
      {
        text: { en: 'Iranica calls Top-e Rostam the most monumental stupa witnessed north of the Hindu Kush — a scholarly judgement, printed as one.', fa: 'ایرانیکا تپهٔ رستم را یادمانی‌ترین استوپهٔ دیده‌شده در شمال هندوکش می‌خواند — داوری دانشمندی، چاپ‌شده چون همان.', ps: 'ایرانیکا تپه رستم د هندوکش په شمال کې لیدل شوی تر ټولو لوی ستوپه بولي — د یوه عالم پرېکړه، همداسې چاپ شوې.' },
        source: 'Encyclopaedia Iranica — BALḴ vi',
      },
      {
        text: { en: 'The Noh Gonbad mosque sets nine domes on a 20 × 20 metre square; its most probable date is the first half of the 9th century.', fa: 'مسجد نه‌گنبد نه گنبد را بر مربعی ۲۰ × ۲۰ متر می‌نشاند؛ محتمل‌ترین تاریخش نیمهٔ نخست قرن نهم است.', ps: 'د نه ګنبد جومات نهه ګنبدونه په یوه ۲۰ × ۲۰ متره مربع کې ږدي؛ تر ټولو ګوماني نېټه یې د نهمې پېړۍ لومړۍ نیمایي ده.' },
        source: 'Encyclopaedia Iranica — BALḴ vi',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BALḴ vi. Monuments of Balḵ', url: 'https://www.iranicaonline.org/articles/bal%E1%B8%B5-vi-monuments-of-bal%E1%B8%B5/' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Historical beginnings', url: 'https://www.britannica.com/place/Afghanistan/Historical-beginnings-to-the-7th-century-ce' },
    ],
    credits: [
      'Hero photograph: Jialiang Gao — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['rumi-of-balkh', 'the-samanid-renaissance', 'blue-mosque-of-mazar'],
  },
// Wave 3 — Places bodies (appended to PLACES_STORIES by assemble_wave3.py).
  {
    slug: 'mundigak',
    sections: [
      {
        heading: { en: 'A mound north-west of Kandahar', fa: 'تپه‌ای در شمال‌غرب قندهار', ps: 'د کندهار شمال لوېدیځ کې یوه غونډۍ' },
        body: [
          {
            en: 'Near the village of Shah Maqsud, some 55 kilometres north-west of Kandahar, a low mound holds one of the longest biographies in Afghan archaeology. Between 1951 and 1958 the French archaeologist Jean-Marie Casal dug Mundigak for the French archaeological delegation, DAFA, and read seven main periods in its earth — roughly 3,000 years of people building on the same spot.',
            fa: 'نزدیک روستای شاه مقصود، در حدود ۵۵ کیلومتری شمال‌غرب قندهار، تپه‌ای کوتاه یکی از طولانی‌ترین زندگینامه‌های باستان‌شناسی افغانستان را در خود دارد. میان سال‌های ۱۹۵۱ تا ۱۹۵۸ ژان-ماری کازال، باستان‌شناس فرانسوی، موندیگاک را برای هیئت باستان‌شناسی فرانسه (دافا) کاوش کرد و هفت دورهٔ اصلی را در خاکش خواند — نزدیک به ۳٬۰۰۰ سال مردمی که بر یک جای ساختند.',
            ps: 'د شاه مقصود کلي ته نږدې، د کندهار شاوخوا ۵۵ کیلومتره شمال لوېدیځ کې، یوه ټیټه غونډۍ د افغانستان د لرغونپوهنې له تر ټولو اوږدو ژوندلیکونو څخه یو لري. د ۱۹۵۱ او ۱۹۵۸ کلونو ترمنځ فرانسوي لرغونپوه ژان-ماري کازال موندیګاک د فرانسې د لرغونپوهنې پلاوي (دافا) لپاره وکيند او په خاوره کې یې اووه اصلي دورې ولوستلې — شاوخوا ۳٬۰۰۰ کاله خلک چې پر همدې ځای یې ودانۍ جوړولې.',
          },
          {
            en: 'It began as a farming village. It did not stay one.',
            fa: 'آغازش روستایی دهقانی بود. اما روستا نماند.',
            ps: 'پیل یې یو کرنیز کلی و. خو کلی پاتې نه شو.',
          },
        ],
      },
      {
        heading: { en: 'The village first', fa: 'نخست روستا', ps: 'لومړی کلی' },
        body: [
          {
            en: 'In its early periods Mundigak was a settlement of farmers and craftspeople: houses of mudbrick, painted pottery, and small baked-clay figures of women — the so-called mother goddesses, photographed here from the excavation archive. Casal’s dig found the working quarters too: potters, metalworkers and lapis-workers, a village already plugged into long-distance trade.',
            fa: 'در دوره‌های نخستین، موندیگاک زیستگاه دهقانان و پیشه‌وران بود: خانه‌هایی از خشت خام، سفالینه‌های نقاشی‌شده و پیکره‌های خورد گل پخته از زنان — الهه‌های مادر نامیده‌شده، که عکسشان از آرشیو کاوش اینجا آمده است. کاوش کازال محله‌های کاری را نیز یافت: کوزه‌گران، فلزکاران و لاجوردکاران؛ روستایی که از همان آغاز به تجارت راه دور پیوسته بود.',
            ps: 'په لومړیو دورو کې موندیګاک د بزګرانو او کسبګرو استوګنځی و: د خټو خښتو کورونه، رنګ شوي لوښي او د ښځو کوچني پاخه خټین بوتان — هغه چې مور الهې بلل کېږي او عکس یې دلته د کېندنې له ارشیف څخه دی. د کازال کېندنې کاري محله هم ومونده: کولالان، فلزکاران او لاجورد کاران؛ یو کلی چې له پیل څخه له لرې سوداګرۍ سره تړلی و.',
          },
        ],
        image: {
          src: worldMedia('mundigak/s1.webp'),
          credit: P('Zunkir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coupes_peintes_Mundigak_Guimet.jpg'),
          caption: {
            en: 'Painted cups from Mundigak, now in the Musée Guimet, Paris — the village’s pottery was fine enough to travel.',
            fa: 'جام‌های نقاشی‌شده از موندیگاک، اکنون در موزیم گیمهٔ پاریس — سفال روستا آن‌قدر ظریف بود که سفر کند.',
            ps: 'له موندیګاک څخه رنګ شوي جامونه، اوس د پاریس په ګیمه موزیم کې — د کلي لوښي دومره ښکلي وو چې سفر وکړي.',
          },
        },
      },
      {
        heading: { en: 'The sudden city', fa: 'شهر ناگهانی', ps: 'ناڅاپي ښار' },
        body: [
          {
            en: 'Then, in Period IV — the settlement’s 3rd-millennium-BC flowering — Mundigak changed scale. Planned building spread beyond the mound, and at the centre stood a monumental limestone pedestal, a column base on a civic or ritual scale. A village had become something with a public heart.',
            fa: 'سپس، در دورهٔ چهارم — شکوفایی آبادی در هزارهٔ سوم پیش از میلاد — موندیگاک مقیاس عوض کرد. ساختمان‌سازی برنامه‌ریزی‌شده از تپه فراتر رفت و در مرکز، پایه‌ای یادمانی از سنگ آهک ایستاد، ستون‌پایه‌ای در مقیاس شهری یا آیینی. روستا به چیزی با قلبی عمومی بدل شده بود.',
            ps: 'بیا، په څلورمه دوره کې — له میلاد مخکې د درېیمې زریزې شکوفایي — موندیګاک خپل کچ بدل کړ. پلان شوې ودانۍ له غونډۍ ورهاخوا خپرې شوې او په مرکز کې د چونې ډبرې یوه یادګاري چوتره ودرېده، په ښاري یا مذهبي کچه یوه ستنه. کلی پر هغه څه بدل شوی و چې عامه زړه لري.',
          },
        ],
      },
      {
        heading: { en: 'The palace', fa: 'کاخ', ps: 'ماڼۍ' },
        body: [
          {
            en: 'Period IV also raised a palace: a façade some 35 metres long, lined with engaged columns, finished in white plaster and entered through a red-painted doorway. Nothing else in the region’s 3rd millennium BC is quite like it — architecture meant to be seen from across a courtyard, by people who were meant to be impressed.',
            fa: 'دورهٔ چهارم کاخی نیز برافراشت: نمایی نزدیک به ۳۵ متر با ستون‌های چسبیده به دیوار، پوشیده از گچ سفید، با درگاهی به رنگ سرخ. در هزارهٔ سوم پیش از میلاد این منطقه، چیز دیگری مانند آن نیست — معماری‌ای ساخته‌شده برای دیده‌شدن از آن سوی حیاط، از سوی مردمی که قرار بود تحت تأثیر قرار گیرند.',
            ps: 'څلورمې دورې یوه ماڼۍ هم جوړه کړه: شاوخوا ۳۵ متره اوږده مخینه له دېوال سره په نښتو ستنو، په سپین ګچ پوښلې، له سره رنګ شوې دروازې سره. د دې سیمې له میلاد مخکې په درېیمه زریزه کې بل څه ورته نشته — داسې ودانۍ چې له انګړه دې ولیدل شي، د هغو خلکو له خوا چې باید تر اغېز لاندې راشي.',
          },
        ],
        image: {
          src: worldMedia('mundigak/s2.webp'),
          credit: P('Udimu', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palace_mundigak_IV.1.jpg'),
          caption: {
            en: 'The excavated plan of the Period IV palace: rooms and courtyards around the long columned façade, drawn from Casal’s dig.',
            fa: 'نقشهٔ کاوش‌شدهٔ کاخ دورهٔ چهارم: اتاق‌ها و حیاط‌ها گرد نمای بلند ستون‌دار، برگرفته از کاوش کازال.',
            ps: 'د څلورمې دورې د ماڼۍ کېندل شوی پلان: د اوږدې ستنې لرونکې مخینې په شاوخوا کې کوټې او انګړونه، د کازال له کېندنې څخه اخیستل شوی.',
          },
        },
      },
      {
        heading: { en: 'The temple on the mound', fa: 'معبد بر تپه', ps: 'پر غونډۍ معبد' },
        body: [
          {
            en: 'On Mound G the excavators found a second monument: a buttressed platform temple with altar-like structures, traces of ash, and a clay drain. Casal read it as a place of worship — a reading later scholars repeat cautiously, because ash and altars suggest ritual without proving exactly which one.',
            fa: 'بر تپهٔ «گ» کاوشگران بنای دومی یافتند: معبدی بر سکویی پشت‌بنددار، با سازه‌هایی چون قربانگاه، نشانه‌هایی از خاکستر و آبرویی از گل. کازال آن را جایگاه پرستش خواند — خوانشی که پژوهشگران بعدی با احتیاط تکرارش می‌کنند، زیرا خاکستر و قربانگاه آیین را می‌رسانند بی‌آنکه دقیقاً کدام آیین را ثابت کنند.',
            ps: 'پر «ګ» غونډۍ کېندونکو دویمه ودانۍ ومونده: پر ملاتړ لرونکې چوتره یو معبد، له قربانګاه سره ورته جوړښتونه، د ایرو نښې او د خټو ناله. کازال هغه د عبادت ځای وباله — هغه لوستنه چې وروستي څېړونکي یې په احتیاط تکراروي، ځکه ایره او قربانګاه مذهب ښيي خو دا نه ثابته وي چې کوم یو.',
          },
        ],
      },
      {
        heading: { en: 'A walled square, then silence', fa: 'مربعی بادیوار، سپس سکوت', ps: 'دېوال لرونکی مربع، بیا چوپتیا' },
        body: [
          {
            en: 'Casal estimated that at its height the settlement formed a walled square about a kilometre on each side — his estimate, printed as his. From about 2200 BC the city thinned and faded. Its objects travelled instead: Mundigak’s finds are divided today between the National Museum of Afghanistan in Kabul and the Musée Guimet in Paris, two halves of one village that became a city.',
            fa: 'کازال برآورد کرد که آبادی در اوجش مربعی بادیوار به ضلع نزدیک یک کیلومتر بود — برآورد اوست و به نام او چاپ می‌شود. از حدود ۲۲۰۰ پیش از میلاد شهر کم‌کم خالی و محو شد. اشیایش به جایش سفر کردند: یافته‌های موندیگاک امروز میان موزیم ملی افغانستان در کابل و موزیم گیمه در پاریس تقسیم‌اند، دو نیمهٔ یک روستا که شهر شده بود.',
            ps: 'کازال اټکل وکړ چې استوګنځي په خپل اوج کې دېوال لرونکی مربع و چې هر اړخ یې شاوخوا یو کیلومتر و — دا د هغه اټکل دی او په خپل نوم چاپېږي. له میلاد مخکې له شاوخوا ۲۲۰۰ کال څخه ښار ورو ورو تش او ورک شو. شیانو یې پر ځای سفر وکړ: د موندیګاک موندنې نن د کابل د افغانستان ملي موزیم او د پاریس ګیمه موزیم ترمنځ وېشل شوې دي، د یوه کلي دوه نیمایي چې ښار شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Mundigak was excavated in 1951–1958 by Jean-Marie Casal for the French archaeological delegation (DAFA); its seven main periods span roughly 3,000 years.',
          fa: 'موندیگاک در ۱۹۵۱–۱۹۵۸ از سوی ژان-ماری کازال برای هیئت باستان‌شناسی فرانسه (دافا) کاوش شد؛ هفت دورهٔ اصلی‌اش نزدیک ۳٬۰۰۰ سال را در بر می‌گیرد.',
          ps: 'موندیګاک په ۱۹۵۱–۱۹۵۸ کې ژان-ماري کازال د فرانسې د لرغونپوهنې پلاوي (دافا) لپاره وکيند؛ اووه اصلي دورې یې شاوخوا ۳٬۰۰۰ کاله رانغاړي.',
        },
        source: 'UNESCO, History of Civilizations of Central Asia, vol. I',
      },
      {
        text: {
          en: 'The Period IV palace façade ran about 35 metres, lined with engaged columns, finished in white plaster with a red-painted doorway.',
          fa: 'نمای کاخ دورهٔ چهارم نزدیک ۳۵ متر بود، با ستون‌های چسبیده، گچ سفید و درگاهی سرخ‌رنگ.',
          ps: 'د څلورمې دورې د ماڼۍ مخینه شاوخوا ۳۵ متره وه، په نښتو ستنو، سپین ګچ او سره رنګ شوې دروازه.',
        },
        source: 'UNESCO, History of Civilizations of Central Asia, vol. I',
      },
      {
        text: {
          en: 'Mundigak’s finds are divided between the National Museum of Afghanistan in Kabul and the Musée Guimet in Paris.',
          fa: 'یافته‌های موندیگاک میان موزیم ملی افغانستان در کابل و موزیم گیمه در پاریس تقسیم شده‌اند.',
          ps: 'د موندیګاک موندنې د کابل د افغانستان ملي موزیم او د پاریس ګیمه موزیم ترمنځ وېشل شوې دي.',
        },
        source: 'Casal excavation reports, via Harappa.com',
      },
    ],
    sources: [
      { label: 'UNESCO — History of Civilizations of Central Asia, vol. I: the earliest settlements of the south' },
      { label: 'Harappa.com — Mundigak, from Casal’s excavation reports' },
    ],
    credits: [
      '1951-58 Casal, DAFA - excavations, Public domain, via Wikimedia Commons',
      'Zunkir, CC BY-SA 4.0, via Wikimedia Commons',
      'Udimu, CC BY-SA 4.0, via Wikimedia Commons',
    ],
    related: ['ai-khanoum', 'ancient-balkh', 'tepe-fullol'],
  },
  {
    slug: 'shortughai',
    sections: [
      {
        heading: { en: 'A settlement that does not belong', fa: 'آبادی‌ای که به اینجا تعلق ندارد', ps: 'هغه استوګنځی چې دلته نه ښايي' },
        body: [
          {
            en: 'On the Oxus plain in today’s Takhar province, archaeologists found a settlement that seems to have been posted from another world: Shortughai, a town of Indus — Harappan — type, hundreds of kilometres north of the Indus valley it mirrors. Its pottery, its seals, its very habits of building belong to the cities of the Indus. Its ground is Bactria.',
            fa: 'در جلگهٔ آمو در ولایت تخار امروزی، باستان‌شناسان آبادی‌ای یافتند که گویی از جهانی دیگر فرستاده شده بود: شورتوغای، شهرکی از گونهٔ سندی — هاراپایی — صدها کیلومتر شمال درهٔ سندی که آیینه‌اش بود. سفالش، مهرهایش و حتی شیوهٔ ساختنش به شهرهای سند تعلق دارد. خاکش باختر است.',
            ps: 'د ننني تخار ولایت د آمو پر دښته، لرغونپوهانو داسې استوګنځی وموند چې ګواکې له بلې نړۍ رالېږل شوی وي: شورتوغای، د سند — هاراپایي — ډوله ښارګوټی، د سند له درې څخه سلګونه کیلومتره شمال ته چې هنداره یې وه. لوښي یې، مهرونه یې او حتی د جوړولو عادتونه یې د سند ښارونو دي. خاوره یې باختر ده.',
          },
        ],
      },
      {
        heading: { en: 'The Oxus Civilisation', fa: 'تمدن آمو', ps: 'د آمو تمدن' },
        body: [
          {
            en: 'Shortughai stood inside an older local world: the civilisation archaeologists call the Bactria-Margiana Archaeological Complex (BMAC), or Oxus Civilisation, dated by Bertille Lyonnet and Nadezhda Dubova to about 2250–1700 BC across northern Afghanistan and southern Central Asia. Its towns raised temples and fortified enclosures, worked bronze, and carved seals of stone and metal — a Bronze Age civilisation that textbooks long left out.',
            fa: 'شورتوغای در درون جهانی محلی و کهن‌تر ایستاده بود: تمدنی که باستان‌شناسان آن را مجموعهٔ باستان‌شناختی باختر‌مرو، یا تمدن آمو، می‌نامند و برتیل لیونه و نادژدا دوبووا تاریخش را حدود ۲۲۵۰–۱۷۰۰ پیش از میلاد در شمال افغانستان و جنوب آسیای میانه می‌دانند. شهرهایش معبد و حصار برافراشتند، مفرغ کار کردند و مهرهایی از سنگ و فلز تراشیدند — تمدنی از عصر مفرغ که کتاب‌های درسی دیرزمانی بیرونش گذاشته بودند.',
            ps: 'شورتوغای په یوه زړه سیمه‌ییزه نړۍ کې ولاړ و: هغه تمدن چې لرغونپوهان یې د باختر  مرو لرغونپوهنیز ټولګه، یا د آمو تمدن، بولي او برتیل لیونه او نادژدا دوبووا یې نېټه له میلاد مخکې شاوخوا ۲۲۵۰–۱۷۰۰ د افغانستان په شمال او د منځنۍ آسیا په جنوب کې ښيي. ښارونو یې معبدونه او کلاوې جوړې کړې، برونز یې کارول او د ډبرې او فلز مهرونه یې تراشل — د برونزو د دورې تمدن چې درسي کتابونو ډېر وخت بهر پرې ایښی و.',
          },
        ],
      },
      {
        heading: { en: 'Why come up the Oxus?', fa: 'چرا آمدن به سوی آمو؟', ps: 'ولې آمو ته راتګ؟' },
        body: [
          {
            en: 'The Indus cities of the Mature Harappan age, about 2600–1900 BC, hungered for two things the mountains above the Oxus hold: lapis lazuli, the deep-blue stone of Badakhshan, and tin for bronze. Shortughai sits where those goods come down to the plain. It probably controlled that trade — “probably” is the excavators’ own word, and this page keeps it.',
            fa: 'شهرهای سند در عصر هاراپای بالغ، حدود ۲۶۰۰–۱۹۰۰ پیش از میلاد، تشنهٔ دو چیز بودند که کوه‌های بالای آمو دارند: لاجورد، سنگ آبی ژرف بدخشان، و قلعی برای مفرغ. شورتوغای جایی نشسته است که این کالاها به جلگه فرود می‌آیند. احتمالاً آن تجارت را در دست داشت — «احتمالاً» واژهٔ خود کاوشگران است و این صفحه همان را نگه می‌دارد.',
            ps: 'د سند ښارونه د بالغ هاراپایي په دور کې، له میلاد مخکې شاوخوا ۲۶۰۰–۱۹۰۰، د دوو شیانو تږي وو چې د آمو پورته غرونه لري: لاجورد، د بدخشان ژور شین ډبره، او د برونزو لپاره قلعي. شورتوغای هلته ناست دی چې دا توکي دښتې ته راکوزېږي. شاید هغه سوداګري یې په لاس کې وه — «شاید» د کېندونکو خپله خبره ده او دا پاڼه هم هغه ساتي.',
          },
        ],
      },
      {
        heading: { en: 'Trade ran both ways', fa: 'تجارت دو سو داشت', ps: 'سوداګري دواړو خواوو ته وه' },
        body: [
          {
            en: 'The exchange was not one-way tribute. Indus seals, ivory and beads turn up at Oxus-civilisation sites, while Oxus objects travelled south and west into Baluchistan and Iran. Shortughai was a knot where two Bronze Age worlds — the river cities of the Indus and the oasis towns of the Oxus — tied their trade together.',
            fa: 'این دادوستد خراج یک‌سویه نبود. مهرها، عاج و مهره‌های سندی در محوطه‌های تمدن آمو پیدا می‌شوند و اشیای آمویی به جنوب و غرب، به بلوچستان و ایران، سفر کرده‌اند. شورتوغای گرهی بود که در آن دو جهان عصر مفرغ — شهرهای رودی سند و شهرهای واحه‌ای آمو — تجارتشان را به هم بستند.',
            ps: 'دا راکړه ورکړه یو اړخیز خراج نه و. د سند مهرونه، عاج او مریې د آمو تمدن په ځایونو کې موندل کېږي او د آمو شیان جنوب او لوېدیځ ته، بلوچستان او ایران ته، تللي دي. شورتوغای هغه غوټه وه چې د برونزو د دورې دوو نړیو — د سند سیندي ښارونو او د آمو د واحو ښارونو — خپله سوداګري سره وتړله.',
          },
        ],
      },
      {
        heading: { en: 'Colony, or trading post?', fa: 'مستعمره، یا بازرگانی‌خانه؟', ps: 'مستعمره، که سوداګریز ځای؟' },
        body: [
          {
            en: 'Was Shortughai a colony planted by the Indus cities, or a trading post where Indus merchants lived inside someone else’s land? The evidence does not settle it, and honest accounts leave the question open. What is certain is the plain’s long memory: two thousand years later the same Oxus plain would hold Greek Ai-Khanoum, and the gold the world calls the Oxus Treasure.',
            fa: 'شورتوغای مستعمره‌ای بود که شهرهای سند کاشته بودند، یا بازرگانی‌خانه‌ای که بازرگانان سندی در سرزمین دیگری در آن می‌زیستند؟ شواهد پاسخ را قطعی نمی‌کند و روایت‌های صادقانه پرسش را باز می‌گذارند. آنچه قطعی است حافظهٔ دراز جلگه است: دو هزار سال بعد همان جلگهٔ آمو آی‌خانم یونانی را در خود گرفت، و طلایی را که جهان گنجینهٔ آمو می‌نامد.',
            ps: 'شورتوغای یوه مستعمره وه چې د سند ښارونو کرلې وه، که سوداګریز ځای و چې د سند سوداګر پکې د بل چا په خاوره کې اوسېدل؟ شواهد ځواب نه قطعي کوي او رښتیني روایتونه پوښتنه پرانستې پرېږدي. هغه چې ډاډمن دی د دښتې اوږده حافظه ده: دوه زره کاله وروسته همدې د آمو دښتې یوناني آی خانم ونیوله، او هغه سره زر چې نړۍ یې د آمو خزانه بولي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Oxus Civilisation (the Bactria-Margiana Archaeological Complex, BMAC) is dated to about 2250–1700 BC, with its decline placed around 1700–1500 BC.',
          fa: 'تمدن آمو (مجموعهٔ باستان‌شناختی باختر‌مرو) به حدود ۲۲۵۰–۱۷۰۰ پیش از میلاد تاریخ‌گذاری می‌شود و زوالش حدود ۱۷۰۰–۱۵۰۰ پیش از میلاد دانسته می‌شود.',
          ps: 'د آمو تمدن (د باختر  مرو لرغونپوهنیز ټولګه) له میلاد مخکې شاوخوا ۲۲۵۰–۱۷۰۰ ته نېټه ورکول کېږي او زوال یې شاوخوا ۱۷۰۰–۱۵۰۰ بلل کېږي.',
        },
        source: 'Lyonnet & Dubova (2021), The Oxus Civilization / BMAC synthesis',
      },
      {
        text: {
          en: 'Shortughai is a settlement of Indus (Harappan) type on the Oxus plain in Takhar, far north of the Indus valley.',
          fa: 'شورتوغای آبادی‌ای از گونهٔ سندی (هاراپایی) در جلگهٔ آمو در تخار است، بسیار شمال‌تر از درهٔ سند.',
          ps: 'شورتوغای په تخار کې د آمو پر دښته د سند (هاراپایي) ډوله استوګنځی دی، د سند له درې ډېر شمال ته.',
        },
        source: 'Lyonnet & Dubova (2021)',
      },
      {
        text: {
          en: 'Shortughai probably served the trade in lapis lazuli and tin; “probably” is the specialists’ own word, and the question stays open.',
          fa: 'شورتوغای احتمالاً در خدمت تجارت لاجورد و قلعی بود؛ «احتمالاً» واژهٔ خود متخصصان است و پرسش باز می‌ماند.',
          ps: 'شورتوغای شاید د لاجوردو او قلعي سوداګرۍ ته خدمت کاوه؛ «شاید» د متخصصانو خپله خبره ده او پوښتنه پرانستې پاتې ده.',
        },
        source: 'Lyonnet & Dubova (2021)',
      },
    ],
    sources: [
      { label: 'Lyonnet & Dubova (2021) — The Bactria-Margiana Archaeological Complex / Oxus Civilisation synthesis' },
      { label: 'Indosphere — Shortughai and the BMAC (research summary)' },
    ],
    credits: ['Voltmetro, CC BY 3.0, via Wikimedia Commons'],
    related: ['ai-khanoum', 'mundigak', 'the-oxus-treasure'],
  },
  {
    slug: 'ancient-balkh',
    sections: [
      {
        heading: { en: 'A field of ruins', fa: 'میدانی از ویرانه', ps: 'د کنډوالو ډګر' },
        body: [
          {
            en: 'West of Mazar-i Sharif, about 46 miles south of the Amu Darya, the ground itself is a city: an archaeological field of some 11 square kilometres that UNESCO’s tentative listing calls the ancient city of Balkh. Farmers plough it, villages sit on it, and under the fields lie street plans older than most countries.',
            fa: 'در غرب مزار شریف، حدود ۴۶ مایل جنوب آمودریا، خود زمین یک شهر است: میدان باستان‌شناختی‌ای نزدیک ۱۱ کیلومتر مربع که فهرست آزمایشی یونسکو آن را شهر باستانی بلخ می‌نامد. دهقانان آن را شخم می‌زنند، روستاها بر آن نشسته‌اند و زیر کشتزارها نقشهٔ خیابان‌هایی خفته است کهن‌تر از بیشتر کشورها.',
            ps: 'د مزار شریف لوېدیځ کې، د آمودریا شاوخوا ۴۶ میله جنوب ته، خپله ځمکه یو ښار دی: شاوخوا ۱۱ مربع کیلومتره لرغونپوهنیز ډګر چې د یونسکو آزمایښتي لړ یې د بلخ لرغونی ښار بولي. بزګران یې اړوي، کلي پرې ناست دي او تر کرونو لاندې د کوڅو نقشې پرتې دي چې له ډېرو هېوادونو زړې دي.',
          },
          {
            en: 'This is the deep Balkh — the city beneath the city. Its later centuries, as mother of cities and home of poets, are told in Balkh, Mother of Cities; this page digs under them.',
            fa: 'این بلخ ژرف است — شهر زیر شهر. سده‌های پسینش، چون مادر شهرها و خانهٔ شاعران، در «بلخ، مادر شهرها» آمده است؛ این صفحه زیر آن‌ها را می‌کاود.',
            ps: 'دا ژور بلخ دی — تر ښار لاندې ښار. وروستۍ پېړۍ یې، د ښارونو د مور او د شاعرانو د کور په توګه، په «بلخ، د ښارونو مور» کې راغلې دي؛ دا پاڼه تر هغو لاندې کېندي.',
          },
        ],
      },
      {
        heading: { en: 'The Zoroastrian city', fa: 'شهر زرتشتی', ps: 'زردشتي ښار' },
        body: [
          {
            en: 'Tradition makes Balkh one of the oldest homes of Zoroastrianism, and the tentative listing records its temple of Anahita among the glories of the ancient city. Long before Islam, Balkh was a sacred address: a city whose temples drew pilgrims the way its markets drew caravans.',
            fa: 'روایت، بلخ را از کهن‌ترین خانه‌های آیین زرتشتی می‌داند و فهرست آزمایشی، معبد آناهیتا را در میان شکوه‌های شهر باستانی ثبت کرده است. دیرپیش از اسلام، بلخ نشانی مقدس بود: شهری که معبدهایش زائران را می‌کشیدند چنان‌که بازارهایش کاروان‌ها را.',
            ps: 'روایت بلخ د زردشتي دین له تر ټولو پخوانیو کورونو څخه بولي او آزمایښتي لړ د اناهیتا معبد د لرغوني ښار په ویاړونو کې ثبت کړی دی. له اسلام څخه ډېر مخکې، بلخ مقدس پته وه: هغه ښار چې معبدونو یې زیارت کوونکي راکښل لکه بازارونو یې چې کاروانونه.',
          },
        ],
      },
      {
        heading: { en: 'The Buddhist city', fa: 'شهر بودایی', ps: 'بودایي ښار' },
        body: [
          {
            en: 'By the 7th century AD, travellers described a Balkh of monasteries and stupas, among them the great Nava Vihara — the Naw Bahar of later Persian memory — and the stupa whose remains crown Top-e Rostam south of the walls. That Buddhist layer, and the fire temple beside it, is told in full in Balkh, Mother of Cities; here it is enough to mark how many faiths this one field has held.',
            fa: 'تا سدهٔ هفتم میلادی، مسافران بلخی را وصف کردند پر از صومعه و استوپه، از جمله نوبهار بزرگ — نوبهارِ خاطرهٔ فارسی پسین — و استوپه‌ای که بازمانده‌اش بر توپ رستم در جنوب دیوارها نشسته است. آن لایهٔ بودایی، و آتشکدهٔ کنارش، به تمامی در «بلخ، مادر شهرها» آمده است؛ اینجا همین بس که نشان دهیم این یک میدان چند آیین را در خود داشته است.',
            ps: 'تر اوومې میلادي پېړۍ پورې، مسافرو بلخ د خانقاوو او ستوپو ډک ښار بللی و، په هغو کې لوی نوبهار — د وروستي فارسي یاد نوبهار — او هغه ستوپه چې پاتې شونې یې د دېوالونو جنوب ته پر توپ رستم ناست دي. هغه بودایي پرت، او تر څنګ یې اورتون، په بشپړ ډول په «بلخ، د ښارونو مور» کې راغلي دي؛ دلته همدومره بس ده چې وښیو دې یوه ډګر څو دینونه ساتلي دي.',
          },
        ],
      },
      {
        heading: { en: 'The walled Islamic city', fa: 'شهر اسلامی بادیوار', ps: 'دېوال لرونکی اسلامي ښار' },
        body: [
          {
            en: 'Tenth-century accounts describe a flourishing Balkh inside earthen walls: a citadel, a mosque, six gates, and markets trading as far as India and China. The walls the geographers praised can still be followed on the ground for roughly 10 kilometres, and the citadel mound — the Bala Hissar — still stands over the plain, its circular plan probably inherited from the Achaemenid age.',
            fa: 'روایت‌های سدهٔ دهم بلخی آباد را در درون دیوارهای خاکی وصف می‌کنند: ارگی، مسجدی، شش دروازه و بازارهایی که تا هند و چین تجارت می‌کردند. دیوارهایی را که جغرافیان ستوده بودند هنوز بر زمین می‌توان نزدیک ۱۰ کیلومتر دنبال کرد و تپهٔ ارگ — بالاحصار — هنوز بر جلگه ایستاده است، با نقشهٔ دایره‌ای‌اش که احتمالاً از عصر هخامنشی به ارث رسیده است.',
            ps: 'د لسمې پېړۍ روایتونه یو اباد بلخ د خاورینو دېوالونو دننه بیانوي: یوه کلا، یو جومات، شپږ دروازې او بازارونه چې تر هند او چین پورې یې سوداګري کوله. هغه دېوالونه چې جغرافیه پوهانو ستایلي وو لا هم پر ځمکه شاوخوا ۱۰ کیلومتره تعقیبېدای شي او د کلا غونډۍ — بالاحصار — لا هم پر دښته ولاړه ده، په دایروي نقشه چې شاید له هخامنشي دور څخه په میراث پاتې وي.',
          },
        ],
      },
      {
        heading: { en: 'Destroyed twice, praised still', fa: 'دو بار ویران، هنوز ستوده', ps: 'دوه ځله ویجاړ، لا هم ستایل شوی' },
        body: [
          {
            en: 'In 1220 the Mongols destroyed Balkh; Timur destroyed it again in the 14th century. Yet when Marco Polo passed this way he still called it “a noble city and great” — a ruin with a reputation, on a plain that had already been urban for three thousand years.',
            fa: 'در ۱۲۲۰ مغولان بلخ را ویران کردند؛ تیمور در سدهٔ چهاردهم بار دیگر ویرانش کرد. با این همه، مارکو پولو که از اینجا گذشت هنوز آن را «شهری شریف و بزرگ» خواند — ویرانه‌ای با آوازه، بر جلگه‌ای که سه هزار سال بود شهری بود.',
            ps: 'په ۱۲۲۰ کې مغولو بلخ ویجاړ کړ؛ تیمور په څوارلسمه پېړۍ کې بیا ویجاړ کړ. خو مارکو پولو چې له دې ځایه تېر شو لا هم هغه یې «شریف او لوی ښار» وباله — په شهرت کنډواله، پر هغه دښته چې درې زره کاله ښاري وه.',
          },
        ],
      },
      {
        heading: { en: 'What still stands', fa: 'آنچه هنوز ایستاده است', ps: 'هغه چې لا ولاړ دي' },
        body: [
          {
            en: 'Above the ancient field rises Balkh’s Timurid layer: the turquoise shrine of Khwaja Abu Nasr Parsa, built in 1460–61, and the surviving iwan of Sayyid Sudhan Quli Khan’s madrasa. Below them, the Tepe Zargaran mound holds occupation levels from at least the 2nd century AD, and beyond the walls stand Takht-i Rustam and the Nau Bahar site, with the Haji Piyada mosque some 3 kilometres south. One field, every era of Afghan history stacked in it.',
            fa: 'بر فراز میدان باستانی لایهٔ تیموری بلخ برمی‌خیزد: زیارت فیروزه‌ای خواجه ابونصر پارسا، ساخته‌شده در ۱۴۶۰–۶۱، و ایوان بازماندهٔ مدرسهٔ سید سودان قلی خان. زیر آن‌ها، تپهٔ زرگران لایه‌های سکونت از دست‌کم سدهٔ دوم میلادی را دارد و بیرون دیوارها تخت رستم و محوطهٔ نوبهار ایستاده‌اند، با مسجد حاجی پیاده در نزدیک ۳ کیلومتری جنوب. یک میدان، و هر عصر تاریخ افغانستان در آن بر هم چیده.',
            ps: 'د لرغوني ډګر پورته د بلخ تیموري پرت راپورته کېږي: د خواجه ابونصر پارسا فیروزه‌یي زیارت، په ۱۴۶۰–۶۱ کې جوړ شوی، او د سید سودان قلي خان د مدرسې پاتې ایوان. تر هغو لاندې، د زرګرانو غونډۍ له لږ تر لږه دویمې میلادي پېړۍ څخه د استوګنې پرتونه لري او له دېوالونو بهر تخت رستم او د نوبهار ځای ولاړ دي، د حاجي پیاده جومات سره شاوخوا ۳ کیلومتره جنوب ته. یو ډګر، او د افغانستان د تاریخ هر دور پکې پر یو بل چیده شوی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'UNESCO’s tentative listing describes an archaeological field of about 11 km² at Balkh, some 46 miles south of the Amu Darya.',
          fa: 'فهرست آزمایشی یونسکو میدان باستان‌شناختی‌ای نزدیک ۱۱ کیلومتر مربع را در بلخ وصف می‌کند، حدود ۴۶ مایل جنوب آمودریا.',
          ps: 'د یونسکو آزمایښتي لړ په بلخ کې شاوخوا ۱۱ مربع کیلومتره لرغونپوهنیز ډګر بیانوي، د آمودریا شاوخوا ۴۶ میله جنوب ته.',
        },
        source: 'UNESCO Tentative List — City of Balkh, ref. 1928',
      },
      {
        text: {
          en: 'Balkh was destroyed by the Mongols in 1220 and again under Timur in the 14th century, yet Marco Polo still called it “a noble city and great”.',
          fa: 'بلخ در ۱۲۲۰ به دست مغولان و در سدهٔ چهاردهم بار دیگر زیر تیمور ویران شد، اما مارکو پولو هنوز آن را «شهری شریف و بزرگ» خواند.',
          ps: 'بلخ په ۱۲۲۰ کې د مغولو او په څوارلسمه پېړۍ کې بیا د تیمور لاسه ویجاړ شو، خو مارکو پولو لا هم هغه «شریف او لوی ښار» وباله.',
        },
        source: 'UNESCO Tentative List — City of Balkh, ref. 1928',
      },
      {
        text: {
          en: 'Balkh’s ancient walls can still be traced for about 10 km, and the Tepe Zargaran mound holds occupation levels from at least the 2nd century AD.',
          fa: 'دیوارهای باستانی بلخ هنوز نزدیک ۱۰ کیلومتر دنبال می‌شوند و تپهٔ زرگران لایه‌های سکونت از دست‌کم سدهٔ دوم میلادی را در خود دارد.',
          ps: 'د بلخ لرغوني دېوالونه لا هم شاوخوا ۱۰ کیلومتره تعقیبېږي او د زرګرانو غونډۍ له لږ تر لږه دویمې میلادي پېړۍ څخه د استوګنې پرتونه لري.',
        },
        source: 'UNESCO Tentative List — City of Balkh, ref. 1928',
      },
    ],
    sources: [{ label: 'UNESCO Tentative List — City of Balkh (antique Bactria), ref. 1928', url: 'https://whc.unesco.org/en/tentativelists/1928/' }],
    credits: ['bluuurgh, Public domain, via Wikimedia Commons'],
    related: ['balkh-mother-of-cities', 'the-arab-arrival', 'alexanders-bactrian-war'],
  },
  {
    slug: 'parsa-shrine',
    sections: [
      {
        heading: { en: 'A shrine the size of a mosque', fa: 'زیارتی به بزرگی یک مسجد', ps: 'یو زیارت د جومات په کچه' },
        body: [
          {
            en: 'In Balkh, an immense portal screen rises over a courtyard, its turquoise melon dome behind it and its corners twisted like ropes of tile. Archnet’s survey describes the plan beneath: a domed chamber built on a chamfered square. The building is dated to 1460/1, just after the death in Balkh of Khwaja Abu Nasr Parsa, a leader of the Naqshbandi Sufi order who died in 1459-60.',
            fa: 'در بلخ، سردری عظیم بر فراز صحن برمی‌خیزد، گنبد فیروزه‌ای خربزه‌ای‌اش پشت آن و گوشه‌هایش چون طناب‌های کاشی پیچیده. بررسی آرکنت نقشهٔ زیر آن را چنین شرح می‌دهد: اتاقی گنبددار بر مربعی پخ‌خورده. بنا به ۱۴۶۰/۶۱ تاریخ می‌خورد، درست پس از مرگ خواجه ابونصر پارسا در بلخ، رهبر طریقت صوفی نقشبندیه که در ۱۴۵۹-۶۰ درگذشت.',
            ps: 'په بلخ کې، یوه لویه دروازه پر انګړ راپورته کېږي، شین خټکي ډوله ګنبد یې شاته او ګوټونه یې د خښتو د رسۍ په څېر تاو دي. د آرکنټ سروې یې نقشه داسې بیانوي: پر یوه پخ شوې څلورلارې ګنبد لرونکې خونه. ودانۍ ۱۴۶۰/۶۱ ته رسېږي، د خواجه ابو نصر پارسا له مړینې لږ وروسته — د نقشبندي صوفي طریقې مشر چې په ۱۴۵۹-۶۰ په بلخ کې مړ شو.',
          },
          {
            en: 'Yet for all its size, the building keeps a secret. Archnet records it plainly: no inscription anywhere on the shrine names it as Parsa’s tomb. The link rests on local tradition — and on an unmarked tombstone inside.',
            fa: 'اما با همهٔ بزرگی‌اش، بنا رازی را نگه می‌دارد. آرکنت آن را روشن ثبت می‌کند: هیچ کتیبه‌ای در هیچ جای زیارت آن را آرامگاه پارسا نمی‌نامد. این پیوند بر سنت محلی تکیه دارد — و بر سنگ قبری بی‌نشان در درون.',
            ps: 'خو له دومره لویوالي سره، ودانۍ یو راز ساتي. ارکنېټ یې په څرګنده توګه ثبتوي: هېڅ ډبرلیکنه د زیارت په هېڅ ځای کې دا د پارسا قبر نه بولي. دا تړاو په سیمه‌ییز روایت تکیه لري — او په دننه کې پر یوه بې‌ نښې قبر ډبرې.',
          },
        ],
      },
      {
        heading: { en: 'The inscription that names someone else', fa: 'کتیبه‌ای که نام دیگری را می‌برد', ps: 'هغه ډبرلیکنه چې د بل چا نوم اخلي' },
        body: [
          {
            en: 'The one dated inscription the shrine does carry is from 1597-98 — more than a century later — and it names not a saint but a Shaybanid governor, ‘Abd al-Mu’min, who repaired the building. Archnet adds that a tomb down in the crypt is thought to be the patron’s, whoever he was, and that the shrine’s foundation date is unclear: it may never have been completed.',
            fa: 'تنها کتیبهٔ تاریخ‌دار زیارت از ۱۵۹۷-۹۸ است — بیش از یک سده بعد — و نه نام قدیسی، بلکه نام والی شیبانی، عبدال‌مؤمن، را می‌برد که بنا را تعمیر کرد. آرکنت می‌افزاید که قبری در سردابه گمان می‌رود از آنِ بانی باشد، هر که بوده، و تاریخ بنیاد زیارت نامشخص است: شاید هرگز کامل نشده باشد.',
            ps: 'یوازینۍ نېټه لرونکې ډبرلیکنه د ۱۵۹۷-۹۸ ده — له یوه پېړۍ زیات وروسته — او د کوم بزرګ نوم نه، بلکې د شیباني والي، عبدال‌مؤمن، نوم اخلي چې ودانۍ یې ترمیم کړه. آرکنټ زیاتوي چې په زیرخانه کې یو قبر د باني ګڼل کېږي، څوک چې و، او د زیارت د بنیاد نېټه نامعلومه ده: ښايي هېڅکله بشپړ شوی نه وي.',
          },
        ],
      },
      {
        heading: { en: 'Byron’s photograph, and a rescue', fa: 'عکس بایرن، و یک نجات', ps: 'د بایرن انځور، او یو ژغورنه' },
        body: [
          {
            en: 'In 1934 the traveller Robert Byron photographed the shrine for The Road to Oxiana, its dome already scarred and its tiles falling. UNESCO’s tentative-list entry for Balkh records what saved it: a restoration in 1974-75. The shrine still stands in Balkh today — enormous, turquoise, and officially anonymous.',
            fa: 'در ۱۹۳۴ سیاح رابرت بایرن از زیارت برای کتاب «راه اکسیانا» عکس گرفت، گنبدش از پیش زخمی و کاشی‌هایش در حال ریختن. مدخل فهرست آزمایشی یونسکو برای بلخ آنچه را نجاتش داد ثبت می‌کند: بازسازی در ۱۹۷۴-۷۵. زیارت امروز هم در بلخ برپاست — عظیم، فیروزه‌ای، و رسماً بی‌نام.',
            ps: 'په ۱۹۳۴ کې سیلاني رابرټ بایرن د «اکسیانا ته لار» کتاب لپاره له زیارت څخه انځور واخیست، ګنبد یې له مخکې ټپي او خښتې یې رالوېدونکې وې. د بلخ لپاره د یونیسکو د ازمایښتي نوملړ په ثبت کې هغه څه دي چې دا یې وژغوره: په ۱۹۷۴-۷۵ کې بیارغونه. زیارت نن هم په بلخ کې ولاړ دی — لوی، فیروزي، او په رسمي توګه بې‌نوم.',
          },
        ],
        image: {
          src: worldMedia('parsa-shrine/s1.webp'),
          credit: P('Robert Byron', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Green_Mosque,_Balkh,_Afghanistan_in_1934.jpg'),
          caption: {
            en: 'The same shrine as Robert Byron photographed it in 1934 — more ruined, its tiles falling, four decades before the restoration.',
            fa: 'همان زیارت چنان که رابرت بایرن در ۱۹۳۴ از آن عکس گرفت — ویران‌تر، کاشی‌هایش در حال ریختن، چهار دهه پیش از بازسازی.',
            ps: 'هماغه زیارت لکه څنګه چې رابرټ بایرن په ۱۹۳۴ کې یې انځور اخیستی و — لا وران، خښتې یې رالوېدونکې، له بیارغونې څلور لسیزې مخکې.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'No inscription on the shrine names it as Khwaja Abu Nasr Parsa’s tomb; the link is local tradition and an unmarked tombstone.', fa: 'هیچ کتیبه‌ای بر زیارت آن را آرامگاه خواجه ابونصر پارسا نمی‌نامد؛ این پیوند سنت محلی و سنگ قبری بی‌نشان است.', ps: 'هېڅ ډبرلیکنه پر زیارت دا د خواجه ابو نصر پارسا قبر نه بولي؛ تړاو یې سیمه‌ییز روایت او بې‌نښې قبر ډبره ده.' },
        source: 'Archnet, site 3941',
      },
      {
        text: { en: 'Its one dated inscription, 1597-98, names the Shaybanid governor ‘Abd al-Mu’min, who repaired it.', fa: 'تنها کتیبهٔ تاریخ‌دار آن، ۱۵۹۷-۹۸، نام والی شیبانی عبدال‌مؤمن را می‌برد که آن را تعمیر کرد.', ps: 'یوازینۍ نېټه لرونکې ډبرلیکنه یې، ۱۵۹۷-۹۸، د شیباني والي عبدال‌مؤمن نوم اخلي چې دا یې ترمیم کړ.' },
        source: 'Archnet, site 3941',
      },
      {
        text: { en: 'The shrine was restored in 1974-75.', fa: 'زیارت در ۱۹۷۴-۷۵ بازسازی شد.', ps: 'زیارت په ۱۹۷۴-۷۵ کې ورغول شو.' },
        source: 'UNESCO Tentative List, ref. 1928',
      },
    ],
    sources: [
      { label: 'Archnet — Khwaja Abu Nasr Parsa Shrine, site 3941', url: 'https://www.archnet.org/sites/3941' },
      { label: 'UNESCO Tentative List — City of Balkh, ref. 1928', url: 'https://whc.unesco.org/en/tentativelists/1928/' },
    ],
    credits: [
      'Hero photograph: bluuurgh, public domain (Wikimedia Commons)',
      '1934 photograph: Robert Byron, public domain (Wikimedia Commons)',
    ],
    related: ['ancient-balkh', 'balkh-mother-of-cities', 'blue-mosque-of-mazar'],
  },
  {
    slug: 'panj-bridges',
    sections: [
      {
        heading: { en: 'A river that was a wall', fa: 'دریایی که دیوار بود', ps: 'یو سیند چې دېوال و' },
        body: [
          {
            en: 'The Panj is the young Amu Darya, running cold and grey between Afghanistan’s Badakhshan and Tajikistan. Villages on the two banks share language, faith and family — and for most of history could barely reach each other. In his inauguration speech at Ishkashim in 2006, the Aga Khan described a programme of bridges built to end that separation, a cooperation of the governments of Tajikistan and Afghanistan with his own network.',
            fa: 'پنج، آمودریای جوان است، سرد و خاکستری میان بدخشان افغانستان و تاجیکستان روان. روستاهای دو کناره زبان، ایمان و خانوادهٔ مشترک دارند — و در بیشتر تاریخ به‌سختی به هم می‌رسیدند. آقاخان در سخنرانی افتتاحش در اشکاشم در ۲۰۰۶ از برنامهٔ پل‌هایی گفت که برای پایان این جدایی ساخته شدند، با همکاری حکومت‌های تاجیکستان و افغانستان و شبکهٔ خودش.',
            ps: 'پنج د امو ځوان سیند دی، سړه او خړ رنګه د افغانستان د بدخشان او تاجکستان ترمنځ بهېږي. د دواړو غاړو کلي ګډه ژبه، ایمان او کورنۍ لري — او د تاریخ په ډېره برخه کې یې په سختۍ یو بل ته رسېدل. اغا خان په ۲۰۰۶ کې په اشکاشم کې د پرانیستې په وینا کې د هغو پلونو پروګرام بیان کړ چې د دې بېلتون د پای لپاره جوړ شوي وو، د تاجکستان او افغانستان د حکومتونو او د هغه د خپلې شبکې په همکارۍ.',
          },
          {
            en: 'The bridges at Tem, in Darwaz and at Langar were opened first. Ishkashim, inaugurated on 31 October 2006, was the fourth — a steel span built to carry some 30 tons, joining Afghan Ishkashim to its Tajik namesake across the water.',
            fa: 'پل‌های تم، درواز و لنگر نخست گشوده شدند. اشکاشم، که در ۳۱ اکتبر ۲۰۰۶ افتتاح شد، چهارمی بود — دهانه‌ای فولادی ساخته‌شده برای برداشتن حدود ۳۰ تن، که اشکاشم افغانستان را از روی آب به هم‌نام تاجیکش می‌پیوندد.',
            ps: 'د تم، درواز او لنګر پلونه لومړی پرانیستل شول. اشکاشم، چې د ۲۰۰۶ د اکتوبر په ۳۱مه پرانیستل شو، څلورم و — یوه پولادي څنډه چې د شاوخوا ۳۰ ټنو لپاره جوړه شوې وه، د افغانستان اشکاشم له اوبو پورې خپل تاجک هم‌نوم سره نښلوي.',
          },
        ],
      },
      {
        heading: { en: 'What the bridges carried', fa: 'پل‌ها چه بردند', ps: 'پلونو څه یوړل' },
        body: [
          {
            en: 'The speech put numbers on the change. The Aga Khan Development Network had contributed $1,700,000 to the four bridges. Since the programme began, more than 2,000 tons of wheat, 500 tons of milk and 160 tons of beans had crossed into Afghanistan over them, and the price of tea in Afghan Darwaz had dropped by a third. Salt, he noted, had reached even the remotest villages of Afghan Darwaz — goods moving both ways, to markets on both banks.',
            fa: 'سخنرانی بر تغییر عدد گذاشت. شبکهٔ توسعهٔ آقاخان ۱٬۷۰۰٬۰۰۰ دالر به چهار پل کمک کرده بود. از آغاز برنامه، بیش از ۲٬۰۰۰ تن گندم، ۵۰۰ تن شیر و ۱۶۰ تن لوبیا از روی آن‌ها به افغانستان گذشته بود و بهای چای در درواز افغانستان یک‌سوم پایین آمده بود. او یادآور شد که نمک حتی به دورترین روستاهای درواز افغانستان رسیده بود — کالاها در هر دو سو روان، به سوی بازارهای هر دو کناره.',
            ps: 'وینا پر بدلون شمېرې کېښودې. د اغا خان پرمختیایي شبکې څلورو پلونو ته ۱٬۷۰۰٬۰۰۰ ډالر ورکړي وو. د پروګرام له پیل راهیسې، له ۲٬۰۰۰ ټنو زیات غنم، ۵۰۰ ټنه شیدې او ۱۶۰ ټنه لوبیا پرې افغانستان ته تېر شوي وو، او د افغانستان په درواز کې د چای بیه درېیمه برخه راټیټه شوې وه. هغه یادونه وکړه چې مالګه حتی د افغانستان د درواز تر ټولو لرو کلیو ته رسېدلې وه — توکي په دواړو لورو روان، د دواړو غاړو بازارونو ته.',
          },
          {
            en: 'The crossing was given ground to stand on, too: UNDP’s border-management programme built the market site at Ishkashim and the border posts at Tem and Darwaz, so the bridges end in yards and stalls, not in mud.',
            fa: 'گذرگاه زمینی برای ایستادن هم یافت: برنامهٔ مدیریت مرزی UNDP جایگاه بازار اشکاشم و پاسگاه‌های مرزی تم و درواز را ساخت، تا پل‌ها به حویلی‌ها و دکان‌ها برسند، نه به گل‌ولای.',
            ps: 'لارې ته د درېدو ځای هم ورکړل شو: د UNDP د پولو د مدیریت پروګرام د اشکاشم د بازار ځای او د تم او درواز سرحدي پوستې جوړې کړې، ترڅو پلونه په انګړونو او دوکانونو پای ته ورسېږي، نه په خټو کې.',
          },
        ],
        image: {
          src: worldMedia('panj-bridges/s1.webp'),
          credit: P('Kondephy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ishkashim_Bridge.jpg'),
          caption: {
            en: 'The road at Ishkashim on the Tajik bank, under a sign wishing travellers a safe journey — the far end of the crossing.',
            fa: 'جادهٔ اشکاشم در کنارهٔ تاجیک، زیر تابلویی که برای مسافران سفر خوش آرزو می‌کند — آن سوی گذرگاه.',
            ps: 'د تاجک پر غاړه په اشکاشم کې سړک، تر یوې نښې لاندې چې مسافرو ته خوندي سفر غواړي — د لارې هغه بله غاړه.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The Aga Khan Development Network contributed $1,700,000 to the four Panj bridges.', fa: 'شبکهٔ توسعهٔ آقاخان ۱٬۷۰۰٬۰۰۰ دالر به چهار پل پنج کمک کرد.', ps: 'د اغا خان پرمختیایي شبکې د پنج څلورو پلونو ته ۱٬۷۰۰٬۰۰۰ ډالر ورکړل.' },
        source: 'AKDN, Ishkashim inauguration speech, 2006',
      },
      {
        text: { en: 'The Ishkashim bridge was inaugurated on 31 October 2006, after the bridges at Tem, Darwaz and Langar.', fa: 'پل اشکاشم در ۳۱ اکتبر ۲۰۰۶ افتتاح شد، پس از پل‌های تم، درواز و لنگر.', ps: 'د اشکاشم پل د ۲۰۰۶ د اکتوبر په ۳۱مه پرانیستل شو، د تم، درواز او لنګر له پلونو وروسته.' },
        source: 'AKDN, 2006; Asia-Plus',
      },
      {
        text: { en: 'By 2006 more than 2,000 tons of wheat had crossed the bridges into Afghanistan, and tea in Afghan Darwaz cost a third less.', fa: 'تا ۲۰۰۶ بیش از ۲٬۰۰۰ تن گندم از روی پل‌ها به افغانستان گذشته بود و چای در درواز افغانستان یک‌سوم ارزان‌تر شده بود.', ps: 'تر ۲۰۰۶ پورې له ۲٬۰۰۰ ټنو زیات غنم پر پلونو افغانستان ته تېر شوي وو، او د افغانستان په درواز کې چای درېیمه برخه ارزانه شوی و.' },
        source: 'AKDN, Ishkashim inauguration speech, 2006',
      },
    ],
    sources: [
      { label: 'AKDN — Inauguration of the Ishkashim Bridge, speech of His Highness the Aga Khan (2006)', url: 'https://the.akdn/en/resources-media/resources/speeches/inauguration-ishkashim-bridge-his-highness-the-aga-khan' },
      { label: 'Asia-Plus — report of the Ishkashim inauguration, 2006', url: 'https://asiaplustj.info' },
    ],
    credits: [
      'Hero photograph: Disdero, CC BY-SA 4.0 (Wikimedia Commons)',
      'Road photograph: Kondephy, CC BY-SA 4.0 (Wikimedia Commons)',
    ],
    related: ['hairatan', 'darra-i-kur', 'balas-spinels'],
  },
  {
    slug: 'yahya-shrines',
    sections: [
      {
        heading: { en: 'Two domes in the hills', fa: 'دو گنبد در تپه‌ها', ps: 'په غونډیو کې دوه ګنبدونه' },
        body: [
          {
            en: 'Near Sar-i Pul, in the folded hills south of the northern plain, stand the shrines called Imam-i Khurd, the Lesser Imam, and Imam-i Kalan, the Greater. The historian A. D. H. Bivar, who published them for the Bulletin of the School of Oriental and African Studies, read them as tombs of Yahya ibn Zayd — and as among the earliest surviving domed chambers of the Seljuk age in this region, the smaller one perhaps raised in the mid-11th century.',
            fa: 'نزدیک سرپل، در تپه‌های چین‌خوردهٔ جنوب دشت شمالی، زیارت‌هایی برپاست که امام خورد و امام کلان نامیده می‌شوند. تاریخ‌نگار ا. د. ه. بیور، که آن‌ها را در مجلهٔ مدرسهٔ مطالعات شرقی و آفریقایی منتشر کرد، آن‌ها را آرامگاه‌های یحیی بن زید خواند — و از کهن‌ترین اتاق‌های گنبددار بازماندهٔ عصر سلجوقی در این منطقه، که خوردترش شاید در میانهٔ سدهٔ یازدهم برافراشته شده باشد.',
            ps: 'سرپل ته نږدې، د شمالي میدان په سویلي چین خوړلو غونډیو کې، هغه زیارتونه ولاړ دي چې امام خورد، کوچنی امام، او امام کلان، لوی امام، بلل کېږي. تاریخ لیکوال ا. ډ. ه. بیور، چې دا یې د ختیځو او افریقایي مطالعاتو د ښوونځي په مجله کې خپاره کړل، دا یې د یحیی بن زید قبرونه وګڼل — او په دې سیمه کې د سلجوقي دورې له پاتې شویو تر ټولو پخوانیو ګنبد لرونکو خونو څخه، چې کوچنۍ یې ښايي د یوولسمې پېړۍ په منځ کې جوړه شوې وي.',
          },
        ],
      },
      {
        heading: { en: 'The rebel they remember', fa: 'شورشی که به یادش دارند', ps: 'هغه یاغي چې یادوي یې' },
        body: [
          {
            en: 'Yahya’s story is older than the domes. His father Zayd was killed at Kufa in 122/739-40, and Yahya fled east and hid at Balkh. In 125/742-3 he rose in revolt — a rising Bivar treats as a forerunner of the movement that Abu Muslim would soon lead to revolution. The shrines keep the memory of that flight and that rising, in brick, eight centuries after the Seljuks built over the grave.',
            fa: 'داستان یحیی از گنبدها کهن‌تر است. پدرش زید در ۱۲۲/۷۳۹-۴۰ در کوفه کشته شد و یحیی به شرق گریخت و در بلخ پنهان شد. در ۱۲۵/۷۴۲-۳ قیام کرد — قیامی که بیور آن را پیش‌درآمد جنبشی می‌داند که ابومسلم به‌زودی به انقلاب رساند. زیارت‌ها یاد آن گریز و آن قیام را در خشت نگه می‌دارند، هشت سده پس از آن که سلجوقیان بر آن قبر بنا نهادند.',
            ps: 'د یحیی کیسه له ګنبدونو زړه ده. پلار یې زید په ۱۲۲/۷۳۹-۴۰ کې په کوفه کې ووژل شو او یحیی ختیځ ته وتښتېد او په بلخ کې پټ شو. په ۱۲۵/۷۴۲-۳ کې یې بغاوت وکړ — یو بغاوت چې بیور یې د هغه خوځښت سرچینه ګڼي چې ابو مسلم به ژر انقلاب ته ورسوي. زیارتونه د هغې تېښتې او هغه بغاوت یاد په خښتو کې ساتي، اته پېړۍ وروسته له هغه چې سلجوقیانو پر هغه قبر ودانۍ وکړه.',
          },
        ],
      },
      {
        heading: { en: 'Found while hunting something else', fa: 'یافته‌شده در پیِ چیزی دیگر', ps: 'د بل څه پسې ګرځېدو کې موندل شوي' },
        body: [
          {
            en: 'Bivar came to Sar-i Pul in 1964 on a different hunt: a reported Sasanian rock relief, which he never found. What he found instead were the shrines. On the smaller one he recorded a naskhi inscription dated after 500/1106-7 — among the earliest dated Islamic inscriptions of the whole region. The relief stayed lost; the shrines entered the record.',
            fa: 'بیور در ۱۹۶۴ برای شکار دیگری به سرپل آمد: سنگ‌نگاره‌ای ساسانی که گزارش شده بود و او هرگز نیافت. آنچه به جایش یافت زیارت‌ها بود. بر خوردترشان کتیبه‌ای به خط نسخ ثبت کرد که پس از ۵۰۰/۱۱۰۶-۷ تاریخ می‌خورد — از کهن‌ترین کتیبه‌های تاریخ‌دار اسلامی سراسر منطقه. سنگ‌نگاره گم ماند؛ زیارت‌ها وارد سند شدند.',
            ps: 'بیور په ۱۹۶۴ کې سرپل ته د بل ښکار لپاره راغی: یو راپور شوی ساساني ډبرلیک، چې هېڅکله یې ونه موند. پر ځای یې زیارتونه وموندل. پر کوچني یې یوه نسخ ډبرلیکنه ثبت کړه چې له ۵۰۰/۱۱۰۶-۷ وروسته نېټه لري — د ټولې سیمې له تر ټولو پخوانیو نېټه لرونکو اسلامي ډبرلیکنو څخه. ډبرلیک ورک پاتې شو؛ زیارتونه په سند کې داخل شول.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'A naskhi inscription on the smaller shrine is dated after 500/1106-7 — among the region’s earliest dated Islamic inscriptions.', fa: 'کتیبه‌ای نسخ بر زیارت خوردتر پس از ۵۰۰/۱۱۰۶-۷ تاریخ می‌خورد — از کهن‌ترین کتیبه‌های تاریخ‌دار اسلامی منطقه.', ps: 'پر کوچني زیارت یوه نسخ ډبرلیکنه له ۵۰۰/۱۱۰۶-۷ وروسته نېټه لري — د سیمې له تر ټولو پخوانیو نېټه لرونکو اسلامي ډبرلیکنو څخه.' },
        source: 'Bivar, Bulletin of the School of Oriental and African Studies',
      },
      {
        text: { en: 'Yahya ibn Zayd hid at Balkh and rose in revolt in 125/742-3, a forerunner of Abu Muslim’s movement.', fa: 'یحیی بن زید در بلخ پنهان شد و در ۱۲۵/۷۴۲-۳ قیام کرد، پیش‌درآمد جنبش ابومسلم.', ps: 'یحیی بن زید په بلخ کې پټ شو او په ۱۲۵/۷۴۲-۳ کې یې بغاوت وکړ، د ابو مسلم د خوځښت سرچینه.' },
        source: 'Bivar, BSOAS',
      },
      {
        text: { en: 'Bivar recorded the shrines in 1964 while searching for a reported Sasanian relief he never found.', fa: 'بیور زیارت‌ها را در ۱۹۶۴ ثبت کرد، در حالی که در پی سنگ‌نگاره‌ای ساسانی بود که هرگز نیافت.', ps: 'بیور زیارتونه په ۱۹۶۴ کې ثبت کړل، په داسې حال کې چې د یوه راپور شوي ساساني ډبرلیک پسې و چې هېڅکله یې ونه موند.' },
        source: 'Bivar, BSOAS',
      },
    ],
    sources: [
      { label: 'A. D. H. Bivar — the Yahya ibn Zayd shrines study, Bulletin of the School of Oriental and African Studies (Cambridge)', url: 'https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies' },
    ],
    credits: [
      'Hero photograph: U.S. Geological Survey aerial of the Sar-e Pol mountains, public domain (Wikimedia Commons) — the USGS notes the green and red hints of copper and iron in these ranges',
    ],
    related: ['parsa-shrine', 'ancient-balkh', 'maymana-khanate'],
  },
  {
    slug: 'salang-tunnel',
    sections: [
      {
        heading: { en: 'The journey it replaced', fa: 'سفری که جایش را گرفت', ps: 'هغه سفر چې ځای یې ونیو' },
        body: [
          {
            en: 'Before the tunnel, the road between Kabul and the north climbed the Salang Pass on hairpins, and snow could close it for months. The IRIN news service, reporting the tunnel’s reopening in 2003, gave the old measure of the journey: up to 72 hours. The tunnel cut that to under 10 — the first direct, year-round link between northern and southern Afghanistan.',
            fa: 'پیش از تونل، جادهٔ میان کابل و شمال از پیچ‌های تند گردنهٔ سالنگ بالا می‌رفت و برف می‌توانست ماه‌ها ببنددش. خبرگزاری ایرین، در گزارش گشایش دوبارهٔ تونل در ۲۰۰۳، اندازهٔ کهن سفر را داد: تا ۷۲ ساعت. تونل آن را به زیر ۱۰ ساعت رساند — نخستین پیوند مستقیم و چهارفصل میان شمال و جنوب افغانستان.',
            ps: 'له تونل مخکې، د کابل او شمال ترمنځ سړک د سالنګ په تاوونو خت، او واورې کولای شول میاشتې یې بند کړي. ایرین خبري اژانس، په ۲۰۰۳ کې د تونل د بیا پرانیستې په راپور کې، د سفر زړه کچه ورکړه: تر ۷۲ ساعتونو پورې. تونل هغه تر ۱۰ ساعتونو کمه کړه — د افغانستان د شمال او سویل ترمنځ لومړی مستقیم، ټول کال پرانیستی تړاو.',
          },
        ],
        image: {
          src: worldMedia('salang-tunnel/s1.webp'),
          credit: P('Michal Vogt', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Salang_tunnel_entrance.jpg'),
          caption: {
            en: 'The tunnel’s portal in the snow, with a truck coming out — the single doorway between Kabul and the north.',
            fa: 'دهانهٔ تونل در برف، با کامیونی که بیرون می‌آید — تنها دروازهٔ میان کابل و شمال.',
            ps: 'په واورو کې د تونل خوله، له یوه راوتلونکي لارۍ سره — د کابل او شمال ترمنځ یوازینۍ دروازه.',
          },
        },
      },
      {
        heading: { en: 'A hole through the Hindu Kush, 1964', fa: 'سوراخی در هندوکش، ۱۹۶۴', ps: 'په هندوکش کې یو سوری، ۱۹۶۴' },
        body: [
          {
            en: 'Soviet engineers designed the tunnel in 1958 and built it through the mountain; it opened in 1964. A 2024 engineering study of the tunnel gives its measure: 2,600 metres long, its portals at 3,400 and 3,360 metres, a roadway about 7.2 metres wide. At that height, the study notes, it was the highest road tunnel in the world when it was completed.',
            fa: 'انجینران شوروی تونل را در ۱۹۵۸ طراحی کردند و از دل کوه ساختند؛ در ۱۹۶۴ گشوده شد. مطالعه‌ای انجینیری در ۲۰۲۴ اندازه‌هایش را می‌دهد: ۲٬۶۰۰ متر درازا، دهانه‌هایش در ۳٬۴۰۰ و ۳٬۳۶۰ متر، جاده‌ای حدود ۷٫۲ متر پهنا. مطالعه یادآور می‌شود که در آن بلندی، هنگام تکمیل بلندترین تونل جاده‌ای جهان بود.',
            ps: 'شوروي انجنیرانو تونل په ۱۹۵۸ کې ډیزاین کړ او د غره له زړه یې جوړ کړ؛ په ۱۹۶۴ کې پرانیستل شو. د ۲۰۲۴ یوه انجنیري څېړنه یې کچې ورکوي: ۲٬۶۰۰ متره اوږدوالی، خولې یې په ۳٬۴۰۰ او ۳٬۳۶۰ مترو کې، سړک یې شاوخوا ۷٫۲ متره پلن. څېړنه یادوي چې په هغه لوړوالي کې، د بشپړېدو پر وخت د نړۍ تر ټولو لوړ سړک تونل و.',
          },
        ],
      },
      {
        heading: { en: 'Broken, then cleared by hand', fa: 'شکسته، و سپس با دست پاک‌شده', ps: 'مات شوی، او بیا په لاس پاک شوی' },
        body: [
          {
            en: 'War closed what engineering had opened. Bombing and deterioration shut the tunnel in the mid-1990s, and in 1997-98 its portals, lighting and ventilation were destroyed. The clearing, IRIN reported, was shared work: the aid agency ACTED, the public works ministry, the HALO Trust, Russian engineers and USAID. The tunnel reopened in February 2002.',
            fa: 'جنگ آنچه را انجینیری گشوده بود بست. بمباران و فرسودگی تونل را در میانهٔ دههٔ ۱۹۹۰ بست و در ۱۹۹۷-۹۸ دهانه‌ها، روشنایی و هواکش‌هایش ویران شد. ایرین گزارش داد که پاک‌سازی کاری مشترک بود: نهاد امدادی اکتد، وزارت فواید عامه، هالو ترست، انجینران روس و USAID. تونل در فبروری ۲۰۰۲ دوباره گشوده شد.',
            ps: 'جګړې هغه څه بند کړل چې انجنیرۍ پرانیستي وو. بمبارۍ او زړښت تونل د ۱۹۹۰یمې لسیزې په منځ کې بند کړ، او په ۱۹۹۷-۹۸ کې یې خولې، څراغونه او هواکښونه ویجاړ شول. ایرین راپور ورکړ چې پاکول ګډ کار و: د اکټېډ مرستندویه اداره، د فوایدو عامې وزارت، هالو ټرسټ، روسي انجنیران او USAID. تونل د ۲۰۰۲ په فبرورۍ کې بیا پرانیستل شو.',
          },
          {
            en: 'ACTED’s count for 2003, the year after reopening, shows what the doorway carries: about 1,000 vehicles and 6,000 to 8,000 passengers a day — and more than 70 percent of all the fuel Kabul burned.',
            fa: 'شمار اکتد برای ۲۰۰۳، سال پس از گشایش دوباره، نشان می‌دهد آن دروازه چه می‌برد: حدود ۱٬۰۰۰ موتر و ۶٬۰۰۰ تا ۸٬۰۰۰ مسافر در روز — و بیش از ۷۰ درصد همهٔ سوختی که کابل می‌سوزاند.',
            ps: 'د اکټېډ شمېر د ۲۰۰۳ لپاره، د بیا پرانیستې بل کال، ښيي چې هغه دروازه څه وړي: شاوخوا ۱٬۰۰۰ موټر او ۶٬۰۰۰ تر ۸٬۰۰۰ مسافر په ورځ کې — او د کابل د سوځېدونکي ټول سون له ۷۰ سلنې زیات.',
          },
        ],
        image: {
          src: worldMedia('salang-tunnel/s2.webp'),
          credit: P('USAID Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Inside_the_Salang_Tunnel-November_2013.jpg'),
          caption: {
            en: 'Inside the tunnel in 2013 — one bore, two-way traffic, and a line of lights running 2,600 metres through the mountain.',
            fa: 'درون تونل در ۲۰۱۳ — یک دهانه، رفت‌وآمد دوطرفه، و ردیفی از چراغ‌ها که ۲٬۶۰۰ متر از دل کوه می‌گذرد.',
            ps: 'په ۲۰۱۳ کې د تونل دننه — یوه خوله، دوه اړخیز تګ راتګ، او د څراغونو یوه لیکه چې ۲٬۶۰۰ متره د غره له زړه تېرېږي.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The tunnel is 2,600 metres long, with portals at 3,400 and 3,360 metres.', fa: 'تونل ۲٬۶۰۰ متر دراز است و دهانه‌هایش در ۳٬۴۰۰ و ۳٬۳۶۰ متر قرار دارند.', ps: 'تونل ۲٬۶۰۰ متره اوږد دی او خولې یې په ۳٬۴۰۰ او ۳٬۳۶۰ مترو کې دي.' },
        source: 'Deep Resources Engineering study of the Salang Tunnel, 2024',
      },
      {
        text: { en: 'When it opened in 1964 it was the highest road tunnel in the world.', fa: 'هنگام گشایش در ۱۹۶۴ بلندترین تونل جاده‌ای جهان بود.', ps: 'کله چې په ۱۹۶۴ کې پرانیستل شو، د نړۍ تر ټولو لوړ سړک تونل و.' },
        source: 'Deep Resources Engineering, 2024',
      },
      {
        text: { en: 'It cut the Kabul–north journey from up to 72 hours to under 10, and reopened in February 2002 after wartime closure.', fa: 'سفر کابل–شمال را از تا ۷۲ ساعت به زیر ۱۰ ساعت رساند و پس از بسته‌شدن جنگی در فبروری ۲۰۰۲ دوباره گشوده شد.', ps: 'د کابل–شمال سفر یې له تر ۷۲ ساعتونو څخه تر ۱۰ ساعتونو کم کړ، او له جنګي بندېدو وروسته د ۲۰۰۲ په فبرورۍ کې بیا پرانیستل شو.' },
        source: 'IRIN news report, 17 February 2003',
      },
    ],
    sources: [
      { label: 'IRIN — report on the Salang Tunnel’s reopening, 17 February 2003 (via GlobalSecurity)', url: 'https://www.globalsecurity.org/security/library/news/2003/02/sec-030217-irin02.htm' },
      { label: 'Deep Resources Engineering — study of the Salang Tunnel, 2024', url: 'https://deepresources.org' },
    ],
    credits: [
      'Hero photograph: Scott L. Sorensen, CC BY 3.0 (Wikimedia Commons) — snow over the Salang and its avalanche galleries',
      'Portal photograph: Michal Vogt, CC BY-SA 2.0 (Wikimedia Commons)',
      'Interior photograph: USAID Afghanistan, public domain (Wikimedia Commons)',
    ],
    related: ['hairatan', 'panj-bridges', 'maymana-khanate'],
  },
  {
    slug: 'hairatan',
    sections: [
      {
        heading: { en: 'A bridge built for an army', fa: 'پلی ساخته‌شده برای یک سپاه', ps: 'د یوه لښکر لپاره جوړ پل' },
        body: [
          {
            en: 'At Hairatan in Balkh province, the Amu Darya is the border: Afghanistan on the south bank, Uzbekistan’s Termez on the north. The Australian War Memorial’s record of the crossing states the essentials: the Friendship Bridge connects Hairatan with Termez, it was built by the Soviet Union, and it opened in 1982 to supply Soviet forces then fighting in Afghanistan. More than 800 metres of white steel truss carry both a road and a railway across the river — still the only rail entry into the country.',
            fa: 'در حیرتان ولایت بلخ، آمودریا مرز است: افغانستان در کنارهٔ جنوبی، ترمذ ازبکستان در شمالی. سند موزیم جنگ استرالیا از این گذرگاه اساس را می‌گوید: پل دوستی حیرتان را به ترمذ می‌پیوندد، ساختهٔ اتحاد شوروی بود، و در ۱۹۸۲ گشوده شد تا نیروهای شوروی را که آن هنگام در افغانستان می‌جنگیدند تدارک کند. بیش از ۸۰۰ متر خرپای فولادی سفید هم جاده و هم راه‌آهن را از روی دریا می‌برد — هنوز تنها ورودی ریلی کشور.',
            ps: 'د بلخ ولایت په حیرتان کې، امو سیند پوله ده: افغانستان پر سویلي غاړه، د ازبکستان ترمذ پر شمالي. د اسټرالیا د جګړې د موزیم سند د دې تېرېدنې په اړه اساس وايي: د دوستۍ پل حیرتان له ترمذ سره نښلوي، د شوروي اتحاد جوړ کړی و، او په ۱۹۸۲ کې پرانیستل شو ترڅو هغه شوروي ځواکونه اکمال کړي چې هغه مهال یې په افغانستان کې جګړه کوله. له ۸۰۰ مترو زیات سپین پولادي جوړښت هم سړک او هم رېل له سینده اړوي — لا هم هېواد ته یوازینۍ رېل لاره.',
          },
        ],
      },
      {
        heading: { en: 'Four years shut, one Sunday reopened', fa: 'چهار سال بسته، یک یکشنبه دوباره باز', ps: 'څلور کاله بند، یوه یکشنبه بیا پرانیستل شو' },
        body: [
          {
            en: 'The bridge closed when the Taliban took Mazar-e Sharif — by the UN’s count it stood shut for four years. The UN Office for the Coordination of Humanitarian Affairs, in its Situation Report No. 30 of 10 December 2001, recorded the reopening: on Sunday 9 December 2001 the bridge opened again, and the first train across carried 1,000 tons of food aid for the north.',
            fa: 'پل هنگامی بسته شد که طالبان مزار شریف را گرفتند — به شمار سازمان ملل چهار سال بسته ماند. دفتر هماهنگی امور بشردوستانهٔ سازمان ملل، در گزارش وضعیت شمارهٔ ۳۰ خود به تاریخ ۱۰ دسمبر ۲۰۰۱، بازگشایی را ثبت کرد: یکشنبه ۹ دسمبر ۲۰۰۱ پل دوباره گشوده شد و نخستین قطاری که گذشت ۱٬۰۰۰ تن کمک غذایی برای شمال برد.',
            ps: 'پل هغه مهال بند شو چې طالبانو مزار شریف ونیو — د ملګرو ملتونو په شمېر څلور کاله بند پاتې شو. د ملګرو ملتونو د بشري چارو د همغږۍ دفتر، د ۲۰۰۱ د ډسمبر د ۱۰مې په خپل ۳۰م وضعیت راپور کې، بیا پرانیستنه ثبت کړه: د ۲۰۰۱ د ډسمبر په ۹مه، یکشنبه، پل بیا پرانیستل شو او لومړي رېل چې تېر شو د شمال لپاره یې ۱٬۰۰۰ ټنه خوراکي مرسته یوړه.',
          },
        ],
      },
      {
        heading: { en: 'The railway that followed', fa: 'راه‌آهنی که پس از آن آمد', ps: 'هغه رېل پټلۍ چې پسې راغله' },
        body: [
          {
            en: 'For decades the bridge’s railway ended almost where it began, at Hairatan’s yards. Then the line was pushed south: NATO’s record of the project describes a 75-kilometre railway from Hairatan to Mazar-e-Sharif, built by Uzbek workers and funded by the Asian Development Bank, completed in late 2010 — the first railway line of any length inside Afghanistan, tying the bridge at last to a city.',
            fa: 'دهه‌ها راه‌آهن پل تقریباً همان‌جا که آغاز شده بود پایان می‌یافت، در محوطه‌های حیرتان. سپس خط به سوی جنوب رانده شد: سند ناتو از این پروژه از راه‌آهنی ۷۵ کیلومتری از حیرتان تا مزار شریف می‌گوید، ساختهٔ کارگران ازبک و با بودجهٔ بانک توسعهٔ آسیایی، که در اواخر ۲۰۱۰ تکمیل شد — نخستین خط راه‌آهن با هر درازایی در درون افغانستان، که پل را سرانجام به شهری پیوند داد.',
            ps: 'لسیزې د پل رېل پټلۍ نږدې هماغلته پای ته رسېده چې پیل شوې وه، د حیرتان په انګړونو کې. بیا کرښه سویل ته وغځول شوه: د ناټو سند د دې پروژې په اړه له حیرتان څخه تر مزار شریف پورې د ۷۵ کیلومتره رېل پټلۍ خبره کوي، د ازبک کارګرانو په لاس جوړه او د اسیا پرمختیایي بانک په مالي مرسته، چې د ۲۰۱۰ په وروستیو کې بشپړه شوه — د افغانستان دننه د هر اوږدوالي لومړۍ رېل پټلۍ، چې پل یې په پای کې له یوه ښار سره ونښلاوه.',
          },
        ],
        image: {
          src: worldMedia('hairatan/s1.webp'),
          credit: P('Asian Development Bank', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Hairatan_to_Mazar-e-Sharif_Railway_Project_in_Afghanistan.jpg'),
          caption: {
            en: 'Freight trains at the Mazar-e-Sharif railway terminal in 2014 — the far end of the line that begins on the Hairatan bridge.',
            fa: 'قطارهای باری در پایانهٔ راه‌آهن مزار شریف در ۲۰۱۴ — آن سر خطی که از پل حیرتان آغاز می‌شود.',
            ps: 'په ۲۰۱۴ کې د مزار شریف په رېل تمځای کې بار وړونکي رېلونه — د هغې کرښې هغه بل سر چې د حیرتان له پله پیلېږي.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The Friendship Bridge at Hairatan was built by the Soviet Union and opened in 1982 to supply its forces in Afghanistan.', fa: 'پل دوستی در حیرتان ساختهٔ اتحاد شوروی بود و در ۱۹۸۲ گشوده شد تا نیروهایش را در افغانستان تدارک کند.', ps: 'په حیرتان کې د دوستۍ پل شوروي اتحاد جوړ کړی و او په ۱۹۸۲ کې پرانیستل شو ترڅو خپل ځواکونه په افغانستان کې اکمال کړي.' },
        source: 'Australian War Memorial, collection C2827651',
      },
      {
        text: { en: 'It reopened on Sunday 9 December 2001 after four years closed; the first train carried 1,000 tons of food aid.', fa: 'یکشنبه ۹ دسمبر ۲۰۰۱ پس از چهار سال بسته‌بودن دوباره گشوده شد؛ نخستین قطار ۱٬۰۰۰ تن کمک غذایی برد.', ps: 'د ۲۰۰۱ د ډسمبر په ۹مه، یکشنبه، له څلورو کلونو بندېدو وروسته بیا پرانیستل شو؛ لومړي رېل ۱٬۰۰۰ ټنه خوراکي مرسته یوړه.' },
        source: 'UN OCHA Situation Report No. 30, 10 December 2001',
      },
      {
        text: { en: 'The 75 km Hairatan–Mazar-e-Sharif railway, built by Uzbeks and funded by the Asian Development Bank, was completed in late 2010.', fa: 'راه‌آهن ۷۵ کیلومتری حیرتان–مزار شریف، ساختهٔ ازبک‌ها و با بودجهٔ بانک توسعهٔ آسیایی، در اواخر ۲۰۱۰ تکمیل شد.', ps: 'د حیرتان–مزار شریف ۷۵ کیلومتره رېل پټلۍ، د ازبکانو په لاس جوړه او د اسیا پرمختیایي بانک په مالي مرسته، د ۲۰۱۰ په وروستیو کې بشپړه شوه.' },
        source: 'NATO, 8 November 2011',
      },
    ],
    sources: [
      { label: 'Australian War Memorial — the Friendship Bridge at Hairatan, collection C2827651', url: 'https://www.awm.gov.au/collection/C2827651' },
      { label: 'UN OCHA — Afghanistan Situation Report No. 30, 10 December 2001 (ReliefWeb)', url: 'https://reliefweb.int/report/afghanistan/afghanistan-ocha-situation-report-no-30' },
      { label: 'NATO — the Hairatan to Mazar-e-Sharif railway, 8 November 2011', url: 'https://www.nato.int' },
    ],
    credits: [
      'Hero photograph: Bradley Lail / ISAF Headquarters Public Affairs Office, CC BY 2.0 (Wikimedia Commons)',
      'Terminal photograph: Asian Development Bank, CC BY 2.0 (Wikimedia Commons)',
    ],
    related: ['salang-tunnel', 'panj-bridges', 'andkhoy'],
  },
{
    slug: 'hadda-tapa-shotor',
    sections: [
      {
        heading: { en: 'A plain of monasteries', fa: 'دشتی از صومعه‌ها', ps: 'د خانقاوو ډاګ' },
        body: [
          {
            en: 'Ten kilometres south of Jalalabad, the mounds of Hadda spread across the plain — all that is left of a great complex of Buddhist monasteries and stupas. Excavations in the 1930s and again in the 1970s brought out an astonishing harvest: some 23,000 sculptures in clay and plaster, the largest body of Gandharan art ever found in one place.',
            fa: 'ده کیلومتر در جنوب جلال‌آباد، تپه‌های هده در دشت گسترده‌اند — تنها بازماندهٔ مجموعه‌ای بزرگ از صومعه‌ها و استوپه‌های بودایی. کاوش‌ها در دههٔ ۱۹۳۰ و بار دیگر در دههٔ ۱۹۷۰ محصولی شگفت دادند: حدود ۲۳٬۰۰۰ پیکره از گل و گچ، کلان‌ترین مجموعهٔ هنر گندهارا که هرگز در یک مکان یافته شده است.',
            ps: 'د جلال اباد په سوېل کې لس کیلومتره لرې، د هدې غونډۍ په ډاګ کې خپرې دي — د بودایي خانقاوو او سټوپو له یوه لوی ټولګه څخه یوازینی پاتې شی. په ۱۹۳۰مو او بیا په ۱۹۷۰مو کلونو کې کېندنو حیرانونکی حاصل راوړ: شاوخوا ۲۳٬۰۰۰ له خټو او ګچو جوړې مجسمې، په یوه ځای کې د موندل شوي ګندهارا هنر تر ټولو لوی ټولګه.',
          },
          {
            en: 'The sculptors of Hadda worked in cheap materials — unbaked clay and stucco over armatures — and made them live: monks, donors, demons and Buddhas with faces of startling individuality. What stone Gandhara carved for eternity, Hadda modelled for a generation, and the modelling is often the finer art.',
            fa: 'پیکرتراشان هده با مواد ارزان کار می‌کردند — گل نپخته و گچ بر اسکلت‌های چوبی — و به آن‌ها جان می‌دادند: راهبان، بخشندگان، دیوها و بوداهایی با چهره‌هایی شگفت‌انگیز فردیت‌دار. آنچه گندهارای سنگی برای ابدیت می‌تراشید، هده برای یک نسل می‌ساخت، و آن ساخت‌وپرداخت اغلب هنری ظریف‌تر است.',
            ps: 'د هدې مجسمه‌جوړونکو په ارزانه توکو کار کاوه — ناپخه خټه او ګچ پر چوکاټونو — او هغو ته یې ژوند ورکاوه: راهبان، بښونکي، دېوان او بودایان په حیرانونکي ځانګړي څېرو. هغه څه چې ډبرین ګندهارا د ابدیت لپاره توږل، هدې د یوه نسل لپاره جوړ کړل، او دا جوړونه ډېر ځله ښکلی هنر دی.',
          },
        ],
        image: {
          src: worldMedia('hadda-tapa-shotor/s1.webp'),
          credit: P('Cleveland Museum of Art', 'CC0', 'https://commons.wikimedia.org/wiki/File:Afghanistan,_Gandhara,_Hadda,_late_Kushan_Period_-_Seated_Buddha_-_1967.39_-_Cleveland_Museum_of_Art.jpg'),
          caption: {
            en: 'A seated Buddha from Hadda, in the Cleveland Museum of Art — one of thousands modelled in clay and stucco.',
            fa: 'بودای نشسته‌ای از هده، در موزیم هنر کلیولند — یکی از هزاران پیکرهٔ ساخته‌شده از گل و گچ.',
            ps: 'له هدې څخه یو ناست بودا، د کلیولنډ د هنر په موزیم کې — له خټو او ګچو د جوړو شوو زرګونو څخه یو.',
          },
        },
      },
      {
        heading: { en: 'Tapa Shotor: a Greek at the Buddha’s side', fa: 'تپه شوتور: یونانی‌ای در کنار بودا', ps: 'تپه شوتور: د بودا تر څنګ یو یوناني' },
        body: [
          {
            en: 'The richest of Hadda’s monasteries was Tapa Shotor, founded in the 2nd century CE. In its famous niche, a seated Buddha sits flanked by two figures out of Greek myth: Herakles, carrying the thunderbolt of the Buddha’s guardian Vajrapani, and the goddess Tyche with her cornucopia, shown as the goddess Hariti.',
            fa: 'ثروتمندترین صومعهٔ هده تپه شوتور بود، بنیادشده در قرن دوم میلادی. در طاقچهٔ نامدارش، بودایی نشسته در میان دو پیکر از اسطورهٔ یونان قرار دارد: هراکلس، حامل آذرخش وجراپانی نگهبان بودا، و الههٔ تیکه با شاخ فراوانی‌اش، در نقش الههٔ هاریتی.',
            ps: 'د هدې تر ټولو شتمنه خانقا تپه شوتور وه، په دویمه مېلادي پېړۍ کې جوړه شوې. په نامتو طاقچه کې یې، یو ناست بودا د یوناني افسانې د دوو څېرو په منځ کې دی: هراکلس، د بودا د ساتونکي وجراپاني د برېښنا لرونکی، او تیکه الهه په خپل شاخ سره، د هاریتي الهې په بڼه.',
          },
          {
            en: 'For the archaeologist Raymond Allchin, Gandhara art descended directly from the Hellenistic Greek city of Ai-Khanoum in Bactria; for Zemaryalai Tarzi, who excavated Tapa Shotor, the monastery was the “missing link” between the Greek world and the Buddhist one — the place where the two visibly became one art.',
            fa: 'برای باستان‌شناس ریموند الچین، هنر گندهارا مستقیم از شهر یونانی هلنیستی آی‌خانم در باختر فرود آمده بود؛ و برای زمریالی طرزی، که تپه شوتور را کاوید، این صومعه «حلقهٔ گمشده» میان جهان یونان و جهان بودا بود — جایی که آن دو آشکارا یک هنر شدند.',
            ps: 'د لرغونپوه ریمونډ الچین لپاره، د ګندهارا هنر نېغ په نېغه د باختر له هلنیستي یوناني ښار ای‌خانم څخه راغلی؛ او د زمریالي طرزي لپاره، چې تپه شوتور یې وکېنده، دا خانقا د یوناني نړۍ او بودایي نړۍ ترمنځ «ورکه کړۍ» وه — هغه ځای چې دواړه په ښکاره یو هنر شول.',
          },
        ],
      },
      {
        heading: { en: 'The scrolls, and the fire', fa: 'طومارها، و آتش', ps: 'طومارونه، او اور' },
        body: [
          {
            en: 'The Jalalabad plain holds another treasure. The birch-bark scrolls acquired by the British Library in 1994, written in the Gandhari language, date from the 1st century CE — the oldest known Buddhist manuscripts anywhere, and the oldest Indic manuscripts known to have survived. Richard Salomon of the University of Washington, who leads their study, deduced that they probably came from a jar in a cave near Jalalabad.',
            fa: 'دشت جلال‌آباد گنجی دیگر نیز دارد. طومارهای پوست‌درختی که کتابخانهٔ بریتانیا در ۱۹۹۴ به دست آورد، نوشته‌شده به زبان گندهاری، از قرن اول میلادی‌اند — کهن‌ترین نسخه‌های خطی بودایی شناخته‌شده در هرجا، و کهن‌ترین نسخه‌های هندی بازمانده. ریچارد سالومون از پوهنتون واشنگتن، که پژوهش آن‌ها را رهبری می‌کند، استنتاج کرد که آن‌ها احتمالاً از کوزه‌ای در غاری نزدیک جلال‌آباد آمده‌اند.',
            ps: 'د جلال اباد ډاګ بل خزانه هم لري. هغه د ونې د پوست طومارونه چې برتانوي کتابتون په ۱۹۹۴ کې ترلاسه کړل، په ګندهاري ژبه لیکل شوي، له لومړۍ مېلادي پېړۍ څخه دي — په هر ځای کې تر ټولو زاړه پېژندل شوي بودایي نسخې، او تر ټولو زاړه پاتې هندي نسخې. د واشنګټن پوهنتون ریچارډ سالومون، چې د دوی څېړنه رهبري کوي، اټکل وکړ چې دوی شاید د جلال اباد نږدې په یوه غار کې له یوه منګي څخه راغلي وي.',
          },
          {
            en: 'Almost none of it can be seen in place today. Hadda was nearly entirely destroyed in the civil war, and in 1992 Tapa Shotor itself was looted and burned — its painted niches, excavated and published only years before, went up in smoke. The Buddhas of Hadda survive now mostly in museum cases, far from the plain that made them.',
            fa: 'امروز تقریباً هیچ‌یک از آن را نمی‌توان در جای خودش دید. هده در جنگ داخلی تقریباً به‌کلی ویران شد، و در ۱۹۹۲ خود تپه شوتور غارت و سوزانده شد — طاقچه‌های نقاشی‌شده‌اش، که تنها سال‌هایی پیش کاویده و منتشر شده بودند، دود شدند. بوداهای هده اکنون بیشتر در ویترین موزیم‌ها زنده‌اند، دور از دشتی که آن‌ها را ساخت.',
            ps: 'نن یې نږدې هېڅ په خپل ځای کې نه لیدل کېږي. هده په کورنۍ جګړه کې نږدې بشپړه ورانه شوه، او په ۱۹۹۲ کې پخپله تپه شوتور لوټ او وسوځول شوه — رنګ شوې طاقچې یې، چې یوازې څو کاله وړاندې کېندل شوې او خپرې شوې وې، لوګی شوې. د هدې بودایان اوس ډېر په موزیمونو کې ژوندي دي، له هغه ډاګ څخه لرې چې دوی یې جوړ کړل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Excavations at Hadda in the 1930s and 1970s unearthed some 23,000 clay and plaster sculptures.', fa: 'کاوش‌های هده در دهه‌های ۱۹۳۰ و ۱۹۷۰ حدود ۲۳٬۰۰۰ پیکرهٔ گلی و گچی را بیرون آورد.', ps: 'په هده کې په ۱۹۳۰مو او ۱۹۷۰مو کلونو کې کېندنو شاوخوا ۲۳٬۰۰۰ خټینې او ګچي مجسمې راواېستې.' },
        source: 'Hadda — excavation record, summarised in the Hadda reference article',
      },
      {
        text: { en: 'The British Library’s Gandhari scrolls (1st century CE) are the oldest known Buddhist manuscripts anywhere, and the oldest Indic manuscripts known to have survived.', fa: 'طومارهای گندهاری کتابخانهٔ بریتانیا (قرن اول میلادی) کهن‌ترین نسخه‌های بودایی شناخته‌شده در هرجا و کهن‌ترین نسخه‌های هندی بازمانده‌اند.', ps: 'د برتانوي کتابتون ګندهاري طومارونه (لومړۍ میلادي پېړۍ) په هر ځای کې تر ټولو زاړه پېژندل شوي بودایي نسخې او تر ټولو زاړه پاتې هندي نسخې دي.' },
        source: 'University of Washington / Kenyon — Gandharan Buddhist Manuscripts report',
      },
      {
        text: { en: 'Richard Salomon deduced the scrolls probably came from a jar in a cave near Jalalabad — a deduction, printed here as one.', fa: 'ریچارد سالومون استنتاج کرد که طومارها احتمالاً از کوزه‌ای در غاری نزدیک جلال‌آباد آمده‌اند — استنتاجی، که اینجا نیز همان‌گونه چاپ شده است.', ps: 'ریچارډ سالومون اټکل وکړ چې طومارونه شاید د جلال اباد نږدې په یوه غار کې له یوه منګي څخه راغلي وي — یو اټکل، چې دلته هم هماغسې چاپ شوی.' },
        source: 'University of Washington / Kenyon — Gandharan Buddhist Manuscripts report',
      },
    ],
    sources: [
      { label: 'University of Washington (via Kenyon) — Gandharan Buddhist Manuscripts', url: 'https://www2.kenyon.edu/Depts/Religion/Fac/Adler/Reln260/Gandharan-ms.htm' },
      { label: 'Hadda, Afghanistan — reference article', url: 'https://en.wikipedia.org/wiki/Hadda,_Afghanistan' },
      { label: 'Tapa Shotor — reference article', url: 'https://en.wikipedia.org/wiki/Tapa_Shotor' },
    ],
    credits: [
      'Hero photograph (Tapa Shotor seated Buddha, niche V1): Marek Gawęcki — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (seated Buddha from Hadda): Cleveland Museum of Art — CC0 — via Wikimedia Commons.',
    ],
    related: ['gandharan-art', 'jalalabad-winter-capital', 'mes-aynak'],
  },
  {
    slug: 'jalalabad-winter-capital',
    sections: [
      {
        heading: { en: 'The green door of the east', fa: 'دروازهٔ سبز شرق', ps: 'د ختیځ شنه دروازه' },
        body: [
          {
            en: 'Where the Kabul and Kunar rivers meet, Jalalabad stands guard over the entrances to the Laghman and Kunar valleys, a day’s journey from the Khyber Pass. The Columbia Encyclopedia calls it a leading trading centre with India and Pakistan — and a garden city: oranges, rice and sugarcane grow in the fertile land around it, and the city refines sugar, processes cane and makes paper.',
            fa: 'جایی که رودهای کابل و کنر به هم می‌رسند، جلال‌آباد بر دروازه‌های دره‌های لغمان و کنر نگهبانی می‌دهد، یک روز راه از گذرگاه خیبر. دانشنامهٔ کلمبیا آن را مرکز تجاری پیشرو با هند و پاکستان می‌خواند — و شهری باغی: نارنج، برنج و نیشکر در زمین حاصلخیز پیرامونش می‌روید، و شهر شکر پالایش می‌کند، نیشکر فرآوری می‌کند و کاغذ می‌سازد.',
            ps: 'چېرته چې د کابل او کونړ سیندونه سره یوځای کېږي، جلال اباد د لغمان او کونړ د درې پر دروازو ساتنه کوي، د خیبر له لارې یوه ورځ مزل. د کولمبیا پوهنغونډ هغه له هند او پاکستان سره مخکښ سوداګریز مرکز بولي — او یو باغي ښار: نارنج، وریجې او ګني یې په شاوخوا حاصلخېزه ځمکه کې کرل کېږي، او ښار بوره صافوي، ګني پروسس کوي او کاغذ جوړوي.',
          },
          {
            en: 'In a country of cold high plateaus, Jalalabad is the warm exception — a low, green, well-watered plain where winter arrives gently. Everything in the city’s history follows from that one gift of climate.',
            fa: 'در کشوری از فلات‌های بلند سرد، جلال‌آباد استثنای گرم است — دشتی پست، سبز و پرآب که زمستان در آن به نرمی می‌آید. همهٔ تاریخ شهر از همان یک هدیهٔ اقلیم پیروی می‌کند.',
            ps: 'د سړو لوړو غونډیو په هېواد کې، جلال اباد ګرم استثنا دی — یو ټیټ، شین، اوبه‌لرونکی ډاګ چې ژمی پکې په نرمۍ راځي. د ښار ټول تاریخ له هماغه یوه اقلیمي ډالۍ څخه پیروي کوي.',
          },
        ],
        image: {
          src: worldMedia('jalalabad-winter-capital/s1.webp'),
          credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Farmers_in_Jalalabad,_Afghanistan_2010.jpg'),
          caption: {
            en: 'Loading the harvest in Jalalabad, 2010 — the city still feeds itself from its gardens.',
            fa: 'بارگیری محصول در جلال‌آباد، ۲۰۱۰ — شهر هنوز خود را از باغ‌هایش می‌خوراند.',
            ps: 'په جلال اباد کې د حاصل بارول، ۲۰۱۰ — ښار لا هم ځان له خپلو باغونو څخه خړوبوي.',
          },
        },
      },
      {
        heading: { en: 'Babur’s site, Akbar’s city', fa: 'جای بابُر، شهر اکبر', ps: 'د بابر ځای، د اکبر ښار' },
        body: [
          {
            en: 'The Mughals made the modern city. Babur, founder of the Mughal empire, chose the site himself; the Columbia Encyclopedia records that the present city was built about 1570 by his grandson Akbar — whose name, Jalal-ud-Din, the city still carries. Lonely Planet’s guide puts it plainly: Jalalabad was founded by the Mughals as a winter retreat, in a land with links back to when Afghanistan was a Buddhist country of monasteries and pilgrims.',
            fa: 'مغول‌ها شهر امروزی را ساختند. بابُر، بنیان‌گذار امپراتوری مغول، خود جای آن را برگزید؛ دانشنامهٔ کلمبیا ثبت می‌کند که شهر کنونی حدود ۱۵۷۰ به دست نواسه‌اش اکبر ساخته شد — که نامش، جلال‌الدین، هنوز بر شهر است. راهنمای لونلی پلنت آن را ساده می‌گوید: جلال‌آباد را مغول‌ها به‌عنوان تفرجگاه زمستانی بنیاد نهادند، در سرزمینی با پیوندهایی به زمانی که افغانستان کشوری بودایی از صومعه‌ها و زائران بود.',
            ps: 'مغولو نننی ښار جوړ کړ. بابر، د مغولي سترواکۍ بنسټګر، پخپله یې ځای غوره کړ؛ د کولمبیا پوهنغونډ ثبتوي چې اوسنی ښار شاوخوا ۱۵۷۰ د هغه د لمسي اکبر له خوا جوړ شو — چې نوم یې، جلال‌الدین، لا پر ښار دی. د لونلي پلانټ لارښود یې ساده وايي: جلال اباد مغولو د ژمني تفرجګاه په توګه بنسټ کېښود، په هغه خاوره کې چې له هغه وخت سره اړیکې لري چې افغانستان د خانقاوو او زیارت کوونکو بودایي هېواد و.',
          },
        ],
      },
      {
        heading: { en: 'The winter capital', fa: 'پایتخت زمستانی', ps: 'ژمنۍ پلازمېنه' },
        body: [
          {
            en: 'The retreat became a throne. The Columbia Encyclopedia lists Jalalabad as a winter resort, and the guidebooks note it stayed a popular retreat for Afghan rulers for centuries. Under the Durrani king Timur Shah, the record goes further: Jalalabad served as the Afghan winter capital — the court migrating down from Kabul’s cold to the orange groves each year, in a rhythm the city kept long after.',
            fa: 'تفرجگاه تخت شد. دانشنامهٔ کلمبیا جلال‌آباد را تفرجگاه زمستانی می‌خواند، و کتاب‌های راهنما یادآور می‌شوند که سده‌ها تفرجگاه محبوب فرمانروایان افغان ماند. در زمان تیمور شاه درانی، سابقه فراتر می‌رود: جلال‌آباد پایتخت زمستانی افغانستان بود — دربار هر سال از سرمای کابل به باغ‌های نارنج کوچ می‌کرد، در آهنگی که شهر مدت‌ها پس از آن نیز نگه داشت.',
            ps: 'تفرجګاه تخت شوه. د کولمبیا پوهنغونډ جلال اباد ژمنۍ تفرجګاه بولي، او لارښود کتابونه یادوي چې پېړۍ پېړۍ د افغان واکمنانو محبوبه تفرجګاه پاتې شوه. د دراني پاچا تیمور شاه په وخت کې، رېکارډ لا وړاندې ځي: جلال اباد د افغانستان ژمنۍ پلازمېنه وه — دربار هر کال د کابل له سړې هوا څخه د نارنجو باغونو ته کوچېده، په هغه آهنګ کې چې ښار یې له هغه وروسته هم ډېر وخت وساته.',
          },
          {
            en: 'The warm city was also a fortress. In 1842, during the First Anglo-Afghan War, a British garrison held Jalalabad through a siege by Akbar Khan — the “illustrious defence” that made the city’s name in the military histories of the empire it resisted.',
            fa: 'شهر گرم دژ نیز بود. در ۱۸۴۲، در جنگ اول افغان و انگلیس، پادگانی بریتانیایی جلال‌آباد را در محاصرهٔ اکبر خان نگه داشت — «دفاع باشکوهی» که نام شهر را در تاریخ‌های نظامی امپراتوری‌ای ساخت که در برابرش ایستاده بود.',
            ps: 'ګرم ښار کلا هم وه. په ۱۸۴۲ کې، د لومړۍ افغان-انګلیس جګړې په ترڅ کې، یوه برتانوي ګارنیزون جلال اباد د اکبر خان په محاصره کې وساته — هغه «شان‌داره دفاع» چې د ښار نوم یې د هغې سترواکۍ په نظامي تاریخونو کې جوړ کړ چې ښار یې پر وړاندې درېدلی و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Jalalabad dominates the entrances to the Laghman and Kunar valleys and is a leading trading centre with India and Pakistan; oranges, rice and sugarcane grow around it.', fa: 'جلال‌آباد بر دروازه‌های دره‌های لغمان و کنر چیره است و مرکز تجاری پیشرو با هند و پاکستان است؛ نارنج، برنج و نیشکر پیرامونش می‌روید.', ps: 'جلال اباد د لغمان او کونړ د درې پر دروازو واکمن دی او له هند او پاکستان سره مخکښ سوداګریز مرکز دی؛ نارنج، وریجې او ګني یې شاوخوا کرل کېږي.' },
        source: 'The Columbia Encyclopedia — Jalalabad (via Encyclopedia.com)',
      },
      {
        text: { en: 'Babur chose the site; the modern city was built c. 1570 by his grandson Akbar, and founded by the Mughals as a winter retreat.', fa: 'بابُر جای را برگزید؛ شهر امروزی حدود ۱۵۷۰ به دست نواسه‌اش اکبر ساخته شد، و مغول‌ها آن را تفرجگاه زمستانی بنیاد نهادند.', ps: 'بابر ځای غوره کړ؛ نننی ښار شاوخوا ۱۵۷۰ د هغه لمسي اکبر جوړ کړ، او مغولو د ژمني تفرجګاه په توګه بنسټ کېښود.' },
        source: 'The Columbia Encyclopedia — Jalalabad; Lonely Planet, Afghanistan',
      },
      {
        text: { en: 'Under Timur Shah, Jalalabad served as the Afghan winter capital.', fa: 'در زمان تیمور شاه، جلال‌آباد پایتخت زمستانی افغانستان بود.', ps: 'د تیمور شاه په وخت کې، جلال اباد د افغانستان ژمنۍ پلازمېنه وه.' },
        source: 'Jalalabad — reference article, citing the Durrani-era record',
      },
    ],
    sources: [
      { label: 'The Columbia Encyclopedia — Jalalabad', url: 'https://www.Encyclopedia.com/places/asia/afghanistan-political-geography/jalalabad' },
      { label: 'Jalalabad — reference article', url: 'https://en.wikipedia.org/wiki/Jalalabad,_AF' },
      { label: 'Lonely Planet, Afghanistan — Jalalabad & Eastern Afghanistan (full text)', url: 'https://archive.org/stream/afghanistan-1-mazar-e-sharif-and-neast/afghanistan-1-jalalabad-and-east_djvu.txt' },
    ],
    credits: [
      'Hero photograph (Jalalabad panorama, January 2011): Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph (loading the harvest, 2010): Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['hadda-tapa-shotor', 'bacha-khan', 'mes-aynak'],
  },
  {
    slug: 'mes-aynak',
    sections: [
      {
        heading: { en: 'A city that copper built', fa: 'شهری که مس ساخت', ps: 'هغه ښار چې مسو جوړ کړ' },
        body: [
          {
            en: 'Some 25 miles southeast of Kabul, in Logar province, a bare mountain holds two fortunes at once. Beneath about 400,000 square metres of ground lie the remains of Buddhist monasteries, urban centres and dwellings reaching back 5,000 years and more, ARCH International’s white paper records — and beneath them, copper. The settlement was not here despite the metal, but because of it: copper drew people to Mes Aynak from the Bronze Age to the early Islamic era.',
            fa: 'حدود ۲۵ میل در جنوب‌شرق کابل، در ولایت لوگر، کوهی برهنه دو ثروت را یک‌جا نگه داشته است. زیر حدود ۴۰۰٬۰۰۰ متر مربع زمین، بازماندهٔ صومعه‌های بودایی، مراکز شهری و مسکن‌هایی نهفته است که به ۵٬۰۰۰ سال و بیشتر بازمی‌گردد، چنان‌که سند سفید ARCH International ثبت می‌کند — و زیر آن‌ها، مس. آبادی اینجا نه به‌رغم فلز، که به‌خاطر آن بود: مس مردم را از عصر مفرغ تا اوایل دورهٔ اسلامی به مس عینک کشاند.',
            ps: 'د کابل په سوېل ختیځ کې شاوخوا ۲۵ میله لرې، په لوګر ولایت کې، یو بربنډ غر دوه شتمنۍ یوځای ساتي. د شاوخوا ۴۰۰٬۰۰۰ مربع مترو ځمکې لاندې د بودایي خانقاوو، ښاري مرکزونو او استوګنځیو پاتې شوني پراته دي چې ۵٬۰۰۰ کاله او لا ډېر شاته ځي، لکه څنګه چې د ARCH International سپین سند ثبتوي — او تر هغو لاندې، مس. ابادي دلته د فلز سربېره نه، بلکې د هغه له امله وه: مسو خلک د مفرغ له دورې د اسلامي دورې تر پیل پورې مس عینک ته راوستل.',
          },
          {
            en: 'The name says it in Pashto: Mes Aynak, “little copper well”. There was nothing little about the working. National Geographic’s reporters found colossal heaps of purple, blue and green slag — the waste of smelting — spilling down the slopes: production on a nearly industrial scale, many centuries before industry had a name.',
            fa: 'نامش به پشتو همان را می‌گوید: مس عینک، «چاهک مس». در آن کار هیچ چیز خورد نبود. خبرنگاران نشنال جیوگرافیک توده‌های عظیم سربارهٔ بنفش، آبی و سبز — پسماند ذوب — را یافتند که از دامنه‌ها سرازیر بود: تولیدی در مقیاس تقریباً صنعتی، سده‌ها پیش از آن‌که صنعت نامی داشته باشد.',
            ps: 'نوم یې په پښتو هماغه وايي: مس عینک، «د مسو کوچنی څاه». په هغه کار کې هېڅ شی کوچنی نه و. د نیشنل جیوګرافیک خبریالانو د ارغواني، اسماني او شنه سلګ لویې ډېرۍ وموندلې — د ویلې کېدو پاتې — چې له لمنو څخه بهېدل: په نږدې صنعتي کچه تولید، پېړۍ وړاندې له دې چې صنعت نوم ولري.',
          },
        ],
      },
      {
        heading: { en: 'The Buddhist city', fa: 'شهر بودایی', ps: 'بودایي ښار' },
        body: [
          {
            en: 'On the ridges stand the monasteries — at least seven multistory complexes, with around a hundred stupas, their walls, murals and statues emerging season by season from the dust. In seven years of excavation, teams of Afghan and international archaeologists with up to 650 labourers uncovered thousands of statues, manuscripts and coins, in monasteries dating back to the 3rd century CE.',
            fa: 'بر یال‌ها صومعه‌ها ایستاده‌اند — دست‌کم هفت مجموعهٔ چندطبقه، با حدود صد استوپه، که دیوارها، نقاشی‌ها و پیکره‌های‌شان فصل‌به‌فصل از خاک بیرون می‌آیند. در هفت سال کاوش، تیم‌هایی از باستان‌شناسان افغان و بین‌المللی با تا ۶۵۰ کارگر، هزاران پیکره، نسخهٔ خطی و سکه را در صومعه‌هایی بیرون آوردند که به قرن سوم میلادی بازمی‌گردند.',
            ps: 'پر څوکو خانقاوې ولاړې دي — لږ تر لږه اوه څو پوړیزې ټولګې، له شاوخوا سلو سټوپو سره، چې دېوالونه، انځورونه او مجسمې یې فصل په فصل له خاورو راوځي. په اوو کلونو کېندنه کې، د افغان او نړیوالو لرغونپوهانو ټیمونو له ۶۵۰ کارګرو سره، په هغو خانقاوو کې چې درېیمې مېلادي پېړۍ ته ځي، زرګونه مجسمې، نسخې او سکې راواېستې.',
          },
          {
            en: 'It was, by every account, one of the great rescue excavations of the age — carried out behind more than a hundred checkpoints, guarded in 2015 by some 1,700 police, because everyone knew what the archaeology was racing against.',
            fa: 'آن، به گفتهٔ همه، یکی از بزرگ‌ترین کاوش‌های نجات‌بخش دوران بود — انجام‌شده پشت بیش از صد پاسگاه، و در ۲۰۱۵ زیر نگهبانی حدود ۱٬۷۰۰ پولیس، زیرا همه می‌دانستند باستان‌شناسی با چه چیزی مسابقه می‌دهد.',
            ps: 'هغه، د ټولو په وینا، د دور له سترو ژغورندویو کېندنو څخه وه — له سلو څخه د زیاتو پوستو شاته ترسره شوې، او په ۲۰۱۵ کې د شاوخوا ۱۷۰۰ پولیسو تر ساتنې لاندې، ځکه ټول پوهېدل چې لرغونپوهنه له څه سره سیالي کوي.',
          },
        ],
        image: {
          src: worldMedia('mes-aynak/s1.webp'),
          credit: P('DidierTais', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mes_Aynak_overview.JPG'),
          caption: {
            en: 'Mes Aynak from across the valley — the monastery ruins scattered over the copper mountain.',
            fa: 'مس عینک از آن سوی دره — ویرانه‌های صومعه‌ها پراکنده بر کوه مس.',
            ps: 'مس عینک د درې له هغې خوا څخه — د خانقاوو کنډوالې د مسو پر غره خپرې.',
          },
        },
      },
      {
        heading: { en: 'The lease, and the waiting', fa: 'اجاره، و انتظار', ps: 'اجاره، او انتظار' },
        body: [
          {
            en: 'In 2007 the Chinese company MCC won a 30-year lease on the copper, with a bid worth more than three billion dollars and promises of roads, a railway and a 400-megawatt power plant. The archaeology that followed exists because of that lease — and so does its deadline. Estimates of the copper below vary widely; National Geographic, reporting in 2015, put the deposit at an estimated 12.5 million tons. As of that report, mining had not commenced.',
            fa: 'در ۲۰۰۷ شرکت چینی MCC اجارهٔ سی‌سالهٔ مس را برد، با پیشنهادی به ارزش بیش از سه میلیارد دالر و وعده‌های راه، راه‌آهن و نیروگاه ۴۰۰ مگاواتی. باستان‌شناسی‌ای که پس از آن آمد به‌خاطر همان اجاره وجود دارد — و مهلتش نیز. برآوردها از مس زیرین بسیار متفاوت است؛ نشنال جیوگرافیک، در گزارش ۲۰۱۵، ذخیره را حدود ۱۲٫۵ میلیون تن برآورد کرد. تا آن گزارش، استخراج آغاز نشده بود.',
            ps: 'په ۲۰۰۷ کې چینایي شرکت MCC د مسو دېرش کلنه اجاره وګټله، له درې مليارده ډالرو څخه د زیات ارزښت وړاندیز او د سړکونو، رېل پټلۍ او ۴۰۰ مېګاواټه برېښنا کوټ ژمنو سره. هغه لرغونپوهنه چې ورپسې راغله د هماغې اجارې له امله شته — او نېټه یې هم. د لاندې مسو اټکلونه ډېر توپیر لري؛ نیشنل جیوګرافیک، په ۲۰۱۵ راپور کې، زېرمه شاوخوا ۱۲٫۵ ملیونه ټنه اټکل کړه. تر هغه راپوره، کېندنه نه وه پیل شوې.',
          },
          {
            en: 'So Mes Aynak stands in suspension: a Buddhist city half-lifted from the dust, a fortune half-promised beneath it, and the oldest question in Afghan heritage — what a nation owes its past when its future is buried in the same ground — still unanswered on the mountain.',
            fa: 'پس مس عینک در تعلیق ایستاده است: شهری بودایی نیمه‌برخاسته از خاک، ثروتی نیمه‌وعده‌شده زیر آن، و کهن‌ترین پرسش میراث افغانستان — ملتی چه دینی به گذشته‌اش دارد وقتی آینده‌اش در همان خاک دفن است — هنوز بر کوه بی‌پاسخ.',
            ps: 'نو مس عینک په ځنډ کې ولاړ دی: یو بودایي ښار نیم له خاورو راپورته، یوه نیمه ژمنه شوې شتمني تر لاندې یې، او د افغانستان د میراث تر ټولو زوړ پوښتنه — یو ملت خپل تېر ته څه پور لري کله چې راتلونکی یې په هماغه خاوره کې ښخ وي — لا پر غره بې ځوابه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mes Aynak’s remains cover about 400,000 m², with habitation reaching back 5,000 years and more — drawn there by copper.', fa: 'بازمانده‌های مس عینک حدود ۴۰۰٬۰۰۰ متر مربع را می‌پوشاند، با سکونتی که به ۵٬۰۰۰ سال و بیشتر بازمی‌گردد — کشیده‌شده به آنجا با مس.', ps: 'د مس عینک پاتې شوني شاوخوا ۴۰۰٬۰۰۰ مربع متره پوښي، په مېشتېدنې سره چې ۵٬۰۰۰ کاله او لا ډېر شاته ځي — د مسو له امله هلته راغلې.' },
        source: 'ARCH International — Mes Aynak White Paper, December 2011',
      },
      {
        text: { en: 'In 2007 MCC won a 30-year lease with a bid of more than $3 billion, promising roads, a railway and a 400 MW power plant.', fa: 'در ۲۰۰۷ MCC اجارهٔ سی‌ساله را با پیشنهادی بیش از ۳ میلیارد دالر برد، با وعدهٔ راه، راه‌آهن و نیروگاه ۴۰۰ مگاواتی.', ps: 'په ۲۰۰۷ کې MCC دېرش کلنه اجاره له ۳ مليارده ډالرو څخه په زیات وړاندیز وګټله، د سړکونو، رېل پټلۍ او ۴۰۰ مېګاواټه برېښنا کوټ په ژمنه.' },
        source: 'National Geographic — “Mega Copper Deal in Afghanistan”, September 2015',
      },
      {
        text: { en: 'Seven years of excavation with up to 650 labourers uncovered thousands of statues, manuscripts and coins; as of 2015, mining had not commenced.', fa: 'هفت سال کاوش با تا ۶۵۰ کارگر هزاران پیکره، نسخهٔ خطی و سکه را بیرون آورد؛ تا ۲۰۱۵، استخراج آغاز نشده بود.', ps: 'اووه کاله کېندنې له ۶۵۰ کارګرو سره زرګونه مجسمې، نسخې او سکې راواېستې؛ تر ۲۰۱۵ پورې، کېندنه نه وه پیل شوې.' },
        source: 'National Geographic — “Mega Copper Deal in Afghanistan”, September 2015',
      },
    ],
    sources: [
      { label: 'ARCH International — Mes Aynak White Paper (2011)', url: 'https://arch-library.org/wp-content/uploads/2019/07/white-paper-mes-aynak.pdf' },
      { label: 'National Geographic — Mega Copper Deal in Afghanistan (Sept 2015)', url: 'https://www.nationalgeographic.com/magazine/article/mes-aynak-buddhist-archaeology-afghanistan' },
      { label: 'Mes Aynak — reference article', url: 'https://en.wikipedia.org/wiki/Mes_Aynak' },
    ],
    credits: [
      'Hero photograph (the excavation on the ridge): Jerome Starkey — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph (the site from across the valley): DidierTais — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['hadda-tapa-shotor', 'kapisa-kingdom', 'gandharan-art'],
  },
  {
    slug: 'chak-dam',
    sections: [
      {
        heading: { en: 'The dam UNDP calls the oldest', fa: 'بندی که UNDP آن را کهن‌ترین می‌خواند', ps: 'هغه بند چې UNDP یې تر ټولو زوړ بولي' },
        body: [
          {
            en: 'Near the town of Chak, in Maidan Wardak province southwest of Kabul, a concrete gravity dam closes the valley of the Logar River — the river the valley itself calls the Chak. The UN Development Programme calls Chak-e Wardak a dam "constructed prior to WWI and the oldest dam in Afghanistan" — the title is UNDP\'s, and this page prints it in UNDP\'s name, because the dam\'s exact age is contested and no stronger source settles it.',
            fa: 'نزدیک شهر چک، در ولایت میدان وردک در جنوب‌غرب کابل، بندی بتنی از نوع وزنی درهٔ رود لوگر را می‌بندد — رودی که خود دره آن را چک می‌خواند. برنامهٔ توسعهٔ ملل متحد (UNDP) بند چک وردک را بندی می‌خواند که «پیش از جنگ جهانی اول ساخته شده و کهن‌ترین بند افغانستان است» — این عنوان از آنِ UNDP است و این صفحه آن را به نام UNDP چاپ می‌کند، چون سن دقیق بند محل اختلاف است و منبع استوارتری آن را حل نکرده است.',
            ps: 'د میدان وردګ په ولایت کې د چک ښار ته نږدې، د کابل په سوېل لوېدیځ کې، یو کانکریټي وزني بند د لوګر سیند دره بندوي — هغه سیند چې دره یې پخپله چک بولي. د ملګرو ملتونو پراختیایي پروګرام (UNDP) د چک وردګ بند «له لومړۍ نړیوالې جګړې مخکې جوړ شوی او د افغانستان تر ټولو زوړ بند» بولي — دا لقب د UNDP دی او دا پاڼه یې د UNDP په نوم چاپوي، ځکه د بند کره عمر جنجالي دی او کره نېټه یې تر اوسه نه ده ثابته شوې.',
          },
          {
            en: 'The dam was built to do two quiet jobs: regulate the river’s flow so the Chak valley below could be irrigated in season, and make electricity — power that reached Kabul itself, and parts of Wardak, Logar and Ghazni. For a country then at the very start of electrification, Chak was infrastructure of the first rank.',
            fa: 'بند برای دو کار آرام ساخته شد: جریان رود را تنظیم کند تا درهٔ چک در پایین‌دست در فصل آبیاری شود، و برق بسازد — برقی که به خود کابل رسید، و به بخش‌هایی از وردک، لوگر و غزنی. برای کشوری که آن زمان در آغاز برق‌رسانی بود، چک زیربنایی از رتبهٔ نخست بود.',
            ps: 'بند د دوو ارامو کارونو لپاره جوړ شو: د سیند بهیر تنظیم کړي چې لاندې د چک دره په موسم کې خړوب شي، او برېښنا جوړه کړي — هغه برېښنا چې پخپله کابل ته ورسېده، او د وردګو، لوګر او غزني برخو ته. د یوه هېواد لپاره چې هغه وخت د برېښنا په پیل کې و، چک لومړۍ درجه زېربنا وه.',
          },
        ],
      },
      {
        heading: { en: 'The flood that nearly took it, 2005', fa: 'سیلی که نزدیک بود آن را ببرد، ۲۰۰۵', ps: 'هغه سېلاب چې نږدې یې وړی و، ۲۰۰۵' },
        body: [
          {
            en: 'In the spring of 2005 the heaviest snowmelt in six years came down the valley, and the reservoir rose toward the top of the dam. Below it lay countless villages on the valley floor. The danger was mechanical: after six dry years, the dam’s gates had rusted where they stood — engineers of the ministry, the UN Development Programme and the Afghan emergency task force had to force a controlled release before the water made its own.',
            fa: 'در بهار ۲۰۰۵ سنگین‌ترین ذوب برف شش سال از دره پایین آمد، و مخزن به‌سوی تاج بند بالا رفت. پایین‌تر از آن روستاهای بی‌شمار بر کف دره قرار داشتند. خطر مکانیکی بود: پس از شش سال خشکی، دروازه‌های بند همان‌جا که بودند زنگ زده بودند — انجینیران وزارت، برنامهٔ توسعهٔ ملل متحد و نیروی اضطراری افغان ناچار شدند پیش از آن‌که آب راه خودش را بسازد، رهاسازی کنترول‌شده را به زور انجام دهند.',
            ps: 'د ۲۰۰۵ په پسرلي کې د شپږو کلونو تر ټولو دروند واوره‌ویلې کېدل له درې څخه راښکته شول، او زېرمه د بند تر څوکې پورته شوه. تر هغه لاندې د درې پر غاړه بې شمېره کلي پراته وو. خطر میخانیکي و: له شپږو وچو کلونو وروسته، د بند دروازې په خپل ځای کې زنګ وهلې وې — د وزارت، د ملګرو ملتونو پراختیایي پروګرام او افغان بېړني ځواک انجنیران اړ شول چې مخکې له دې چې اوبه خپله لار جوړه کړي، په زور کنټرول شوی خلاصون وکړي.',
          },
          {
            en: 'The fix was small and urgent — a new ancillary gate, some sixteen metres of steel, for about eighteen thousand dollars, as the project record tells it. The dam held. The episode entered the record as a warning written in rust: The old dam survived its flood, but only just, and only because people climbed down and freed its gates by hand.',
            fa: 'چاره خورد و فوری بود — دروازه‌ای کمکی نو، حدود شانزده متر فولاد، به بهای حدود هژده هزار دالر، چنان‌که سابقهٔ پروژه می‌گوید. بند ایستاد. آن رویداد در سابقه همچون هشداری نوشته‌شده با زنگ ماند: بند کهن از سیلش جان به در برد، اما به‌سختی، و تنها چون مردمی پایین رفتند و دروازه‌هایش را با دست آزاد کردند.',
            ps: 'چاره کوچنۍ او بېړنۍ وه — یوه نوې مرستندویه دروازه، شاوخوا شپاړس متره وسپنه، په شاوخوا اتلس زره ډالرو، لکه څنګه چې د پروژې رېکارډ وايي. بند ودرېد. هغه پېښه په رېکارډ کې د زنګ په لیکل شوي خبرداري په توګه پاتې شوه: زوړ بند له خپل سېلاب څخه ژوندی ووت، خو په سختۍ، او یوازې ځکه چې خلک ښکته شول او دروازې یې په لاس ازادې کړې.',
          },
        ],
        image: {
          src: worldMedia('chak-dam/s1.webp'),
          credit: P('ISAF Headquarters Public Affairs Office', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Crossing_the_Chak_Dam.jpg'),
          caption: {
            en: 'Foreign soldiers on patrol crossing the Chak Dam, May 2011 — the old dam still carrying the valley\'s traffic, and its wars.',
            fa: 'سربازان خارجی در گشت، در حال گذر از بند چک، می ۲۰۱۱ — بند کهن که هنوز آمدوشد دره، و جنگ‌هایش، را بر دوش دارد.',
            ps: 'بهرني سرتېري په ګزمه کې د چک بند څخه تېرېږي، می ۲۰۱۱ — زوړ بند چې لا هم د درې تګ راتګ، او جګړې یې، پر غاړه لري.',
          },
        },
      },
      {
        heading: { en: 'The old dam today', fa: 'بند کهن امروز', ps: 'زوړ بند نن' },
        body: [
          {
            en: 'Chak Dam still stands in its valley, regulating the river and watering the fields below, its power station long past its first youth. The government’s Economic Commission has now ordered the national power utility, DABS, to survey the cost of the dam’s remaining works and report back — a sign that the old dam is being readied, on paper at least, for a second working life. ATIS, the Afghan travel and information service, keeps the quietest line of all: "a small hydroelectric dam was built at Chak" in the 20th century.',
            fa: 'بند چک هنوز در دره‌اش ایستاده است، رود را تنظیم می‌کند و کشتزارهای پایین را آب می‌دهد، و نیروگاهش مدت‌هاست از جوانی نخستش گذشته است. کمیسیون اقتصادی حکومت اکنون به شرکت ملی برق، برشنا، دستور داده است هزینهٔ کارهای باقی‌ماندهٔ بند را بررسی کند و گزارش دهد — نشانه‌ای که بند کهن، دست‌کم بر کاغذ، برای زندگی کاری دوم آماده می‌شود. خدمات سفر و اطلاعات افغان، ATIS، آرام‌ترین سطر را نگه می‌دارد: در سدهٔ بیستم «بندی کوچک برق‌آبی در چک ساخته شد».',
            ps: 'چک بند لا هم په خپله دره کې ولاړ دی، سیند تنظیموي او لاندې پټي خړوبوي، او برېښناکوټ یې له لومړۍ ځوانۍ څخه ډېر تېر شوی. د حکومت اقتصادي کمیسیون اوس د برېښنا ملي شرکت (برېښنا) ته امر کړی چې د بند د پاتې کارونو لګښت وڅېړي او راپور ورکړي — یوه نښه چې زوړ بند، لږ تر لږه پر کاغذ، د دویم کاري ژوند لپاره چمتو کېږي. د افغان سفر او معلوماتو خدمت، ATIS، تر ټولو ارام سطر ساتي: په شلمه پېړۍ کې «په چک کې یو کوچنی اوبو برېښنا بند جوړ شو».',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'UNDP calls the Chak-e Wardak Dam "constructed prior to WWI and the oldest dam in Afghanistan"; its exact age is contested.', fa: 'UNDP بند چک وردک را «پیش از جنگ جهانی اول ساخته‌شده و کهن‌ترین بند افغانستان» می‌خواند؛ سن دقیقش محل اختلاف است.', ps: 'UNDP د چک وردګ بند «له لومړۍ نړیوالې جګړې مخکې جوړ شوی او د افغانستان تر ټولو زوړ بند» بولي؛ کره عمر یې جنجالي دی.' },
        source: 'UNDP / ReliefWeb — Flood prevention at Chak-e Wardak Dam, 2005',
      },
      {
        text: { en: 'ATIS records that a small hydroelectric dam was built at Chak in the 20th century.', fa: 'ATIS ثبت کرده است که در سدهٔ بیستم بندی کوچک برق‌آبی در چک ساخته شد.', ps: 'ATIS ثبت کړې چې په شلمه پېړۍ کې په چک کې یو کوچنی اوبو برېښنا بند جوړ شو.' },
        source: 'ATIS — Maidan Wardak province (atis.af)',
      },
      {
        text: { en: 'In 2005, after six dry years, the dam’s floodgates had remained locked shut as snowmelt filled the reservoir — UNDP assisted the emergency flood prevention.', fa: 'در ۲۰۰۵، پس از شش سال خشکی، دروازه‌های سیلاب بند بسته مانده بودند درحالی‌که ذوب برف مخزن را پر می‌کرد — UNDP در پیشگیری اضطراری از سیلاب کمک کرد.', ps: 'په ۲۰۰۵ کې، له شپږو وچو کلونو وروسته، د بند سېلاب دروازې بندې پاتې وې په داسې حال کې چې واوره‌ویلې کېدو زېرمه ډکه کړه — UNDP د سېلاب په بېړني مخنیوي کې مرسته وکړه.' },
        source: 'UNDP / ReliefWeb — Flood prevention at Chak-e Wardak Dam, 2005',
      },
    ],
    sources: [
      { label: 'UNDP / ReliefWeb — Flood prevention at Chak-e Wardak Dam (2005)', url: 'https://reliefweb.int/report/afghanistan/afghanistan-undp-assists-flood-prevention-chak-e-wardak-dam' },
      { label: 'ATIS — Maidan Wardak province', url: 'https://atis.af/en/maidan-wardak' },
    ],
    credits: [
      'Hero photograph (a Wardak river valley): Liahos Wardak — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (crossing at the Chak Dam, 2011): ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['mes-aynak', 'salang-tunnel', 'band-e-amir'],
  },
{
    slug: 'shrine-of-the-cloak',
    sections: [
      {
        heading: { en: 'A cloak comes from Bukhara', fa: 'خرقه‌ای از بخارا می‌آید', ps: 'له بخارا څخه یو څادر راځي' },
        body: [
          {
            en: 'In the heart of Kandahar stands the Kherqa Sharif — the Shrine of the Cloak — built for a single object: a cloak said to be the mantle of the Prophet Muhammad. Britannica’s wording is careful, and this page keeps it — the shrine is “said to contain” the cloak. Its journey to Kandahar is a matter of record; what the cloak truly is, no one has ever proven.',
            fa: 'در قلب قندهار زیارتگاه خرقهٔ شریف ایستاده است، ساخته‌شده برای یک شیء واحد: خرقه‌ای که گفته می‌شود عبای پیامبر محمد است. واژه‌گزینی بریتانیکا محتاطانه است، و این صفحه همان را نگه می‌دارد — زیارتگاه «گفته می‌شود» که خرقه را در خود دارد. سفرش تا قندهار در اسناد ثبت است؛ اما این‌که خرقه در حقیقت چیست، هرگز کسی ثابت نکرده است.',
            ps: 'د کندهار په زړه کې د خرقې شریف زیارت ولاړ دی، د یوه واحد شي لپاره جوړ شوی: یو څادر چې ویل کېږي د پیغمبر محمد عبا ده. د بریتانیکا ټکي په احتیاط دي، او دا پاڼه هماغه ساتي — زیارت «ویل کېږي» چې څادر پکې دی. کندهار ته یې سفر په اسنادو کې ثبت دی؛ خو دا چې څادر په رښتیا څه دی، هېچا هېڅکله نه دی ثابت کړی.',
          },
          {
            en: 'The cloak reached Kandahar in 1768–69, in the reign of Ahmad Shah Durrani. The accounts agree it came as a gift from Murad Beg of Bukhara, sent to solidify a treaty between the two rulers — a holy object doing the work of diplomacy.',
            fa: 'خرقه در ۱۷۶۸–۶۹، در روزگار احمد شاه درانی، به قندهار رسید. روایت‌ها هم‌داستان‌اند که آن هدیه‌ای از مراد بیگ بخارا بود، فرستاده‌شده برای استوار کردن پیمانی میان دو فرمانروا — شیئی مقدس که کار دیپلماسی می‌کرد.',
            ps: 'څادر په ۱۷۶۸–۶۹ کې، د احمد شاه دراني په وخت کې، کندهار ته راورسېد. روایتونه یوه خوله دي چې هغه د بخارا د مراد بېګ ډالۍ وه، د دوو واکمنانو ترمنځ د یوه تړون د ټینګولو لپاره لېږل شوې — یو سپېڅلی شی چې د ډیپلوماسۍ کار یې کاوه.',
          },
        ],
      },
      {
        heading: { en: 'Meant for a tomb, kept in a shrine', fa: 'برای آرامگاهی بود، در زیارتگاه ماند', ps: 'د مقبرې لپاره و، په زیارت کې پاتې شو' },
        body: [
          {
            en: 'The shrine was built in 1776, beside Ahmad Shah’s own mausoleum. Inside the tomb, the king’s cenotaph stands oddly off-centre — and scholars have suggested the reason: the cloak was first intended to rest in the tomb itself, and the space was left for it. In the end the cloak stayed in its own shrine, and the tomb kept its empty place.',
            fa: 'زیارتگاه در ۱۷۷۶، در کنار آرامگاه خود احمد شاه، ساخته شد. درون آرامگاه، سنگ قبر شاه به‌گونه‌ای شگفت از مرکز بیرون است — و پژوهشگران دلیلی پیشنهاد کرده‌اند: خرقه نخست برای خود آرامگاه در نظر گرفته شده بود، و جایش خالی مانده بود. در پایان خرقه در زیارتگاه خودش ماند، و آرامگاه جای خالی‌اش را نگه داشت.',
            ps: 'زیارت په ۱۷۷۶ کې، د احمد شاه د خپلې مقبرې تر څنګ، جوړ شو. د مقبرې دننه، د پاچا قبر په عجیبه توګه له مرکز څخه وتلی دی — او څېړونکو یو دلیل وړاندې کړی: څادر لومړی د همدې مقبرې لپاره ټاکل شوی و، او ځای یې ورته تش پاتې شوی و. په پای کې څادر په خپل زیارت کې پاتې شو، او مقبرې خپل تش ځای وساته.',
          },
          {
            en: 'Local tradition adds a smaller mystery. The shrine’s great stone slab, the story goes, was borrowed — taken from another holy place and never returned. This page prints that as what it is: a tradition Kandaharis tell, not a documented fact. What the chronicles of the 1800s do record is a belief: that the shrine gave sanctuary, and that no one who reached it could be seized.',
            fa: 'روایت محلی راز کوچکتری می‌افزاید. می‌گویند سنگ بزرگ زیارتگاه امانت گرفته شده بود — از مکان مقدس دیگری آورده و هرگز بازگردانده نشده بود. این صفحه آن را همان‌گونه چاپ می‌کند که هست: روایتی که قندهاری‌ها می‌گویند، نه حقیقتی مستند. آنچه سالنامه‌های سدهٔ ۱۸۰۰ ثبت کرده‌اند باوری است: این‌که زیارتگاه پناه می‌داد، و هر که به آن می‌رسید گرفتار نمی‌شد.',
            ps: 'سیمه‌ییز روایت یو کوچنی راز ورزیاتوي. ویل کېږي د زیارت لویه ډبره په پور اخیستل شوې وه — له یوه بل سپېڅلي ځای څخه راوړل شوې او هېڅکله نه ده بېرته وړل شوې. دا پاڼه هغه هماغسې چاپوي چې ده: یو روایت چې کندهاریان یې وايي، نه مستند حقیقت. هغه څه چې د ۱۸۰۰مو کلونو تاریخونو ثبت کړي یو باور دی: دا چې زیارت پناه ورکوله، او څوک چې وررسېده نه نیول کېده.',
          },
        ],
        image: {
          src: worldMedia('shrine-of-the-cloak/s1.webp'),
          credit: P('Benjamin Simpson', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Photograph_of_the_entrance_to_the_tomb_of_Ahmad_Shah_Abdali_in_Kandahar,_Afghanistan,_by_Benjamin_Simpson,_ca.1880.jpg'),
          caption: {
            en: 'The entrance to Ahmad Shah’s tomb, beside the shrine, c. 1880 — the cloak was first meant for this tomb.',
            fa: 'ورودی آرامگاه احمد شاه، در کنار زیارتگاه، حدود ۱۸۸۰ — خرقه نخست برای این آرامگاه بود.',
            ps: 'د احمد شاه مقبرې ته دروازه، د زیارت تر څنګ، شاوخوا ۱۸۸۰ — څادر لومړی د دې مقبرې لپاره و.',
          },
        },
      },
      {
        heading: { en: 'Guarded, and almost never seen', fa: 'نگهبانی‌شده، و تقریباً هرگز دیده‌نشده', ps: 'ساتل شوی، او نږدې هېڅکله نه لیدل کېږي' },
        body: [
          {
            en: 'The cloak is kept under lock, in the custody of one family — the same family, by the keepers’ own accounts, for more than 250 years. It is almost never brought out. Religious scholars have ruled against moving it and against using it for politics: a fatwa guards the cloak from the very thing it was once used for.',
            fa: 'خرقه زیر قفل نگه داشته می‌شود، در نگهبانی یک خانواده — همان خانواده، به گفتهٔ خود نگهبانان، بیش از ۲۵۰ سال. تقریباً هرگز بیرون آورده نمی‌شود. عالمان دین حکم کرده‌اند که نه جابه‌جا شود و نه برای سیاست به کار رود: فتوایی خرقه را از همان کاری نگه می‌دارد که روزگاری برایش به کار رفته بود.',
            ps: 'څادر تر قلف لاندې ساتل کېږي، د یوې کورنۍ په ساتنه کې — هماغه کورنۍ، د ساتونکو په خپله وینا، له ۲۵۰ کلونو زیات. نږدې هېڅکله نه راوړل کېږي. دیني عالمانو حکم کړی چې نه دې ولېږدول شي او نه دې د سیاست لپاره وکارول شي: یوه فتوا څادر له هماغه کار څخه ساتي چې یو وخت ورته کارول شوی و.',
          },
        ],
      },
      {
        heading: { en: '1996: held before a crowd', fa: '۱۹۹۶: در برابر جمعیت برداشته شد', ps: '۱۹۹۶: د خلکو پر وړاندې ونیول شو' },
        body: [
          {
            en: 'Once in living memory, the cloak came out. In 1996, Mullah Omar, leader of the Taliban, had it brought before a crowd in Kandahar as he claimed the title Commander of the Faithful. What exactly he did with it was disputed from the first day — and here the witnesses matter. The shrine’s keeper, Qari Shawali, later confirmed that Omar viewed the cloak and had it removed from its place. The analyst Waheed Muzhda, who was present in those years, corroborated that Omar held the cloak — and denied that he put it on.',
            fa: 'یک بار در حافظهٔ زنده، خرقه بیرون آمد. در ۱۹۹۶، ملا عمر، رهبر طالبان، آن را در قندهار پیش جمعیت آورد، هنگامی که عنوان امیرالمؤمنین را دعوا می‌کرد. این‌که دقیقاً با آن چه کرد از همان روز نخست محل اختلاف بود — و اینجا شاهدان مهم‌اند. نگهبان زیارتگاه، قاری شوالی، بعداً تأیید کرد که عمر خرقه را دید و آن را از جایش برداشت. تحلیلگر وحید مژده، که در آن سال‌ها حاضر بود، تأیید کرد که عمر خرقه را در دست گرفت — و انکار کرد که آن را پوشیده باشد.',
            ps: 'یو ځل په ژوندۍ حافظه کې، څادر راووت. په ۱۹۹۶ کې، د طالبانو مشر ملا عمر، هغه په کندهار کې د خلکو پر وړاندې راوړ، کله چې هغه د امیرالمؤمنین لقب دعوا کاوه. دا چې هغه کره ورسره څه وکړل له لومړۍ ورځې څخه جنجالي و — او دلته شاهدان مهم دي. د زیارت ساتونکي، قاري شوالي، وروسته تایید کړه چې عمر څادر ولید او له خپل ځای څخه یې راواېست. شنونکي وحید مژده، چې په هغو کلونو کې حاضر و، تایید کړه چې عمر څادر ونیوه — او انکار یې وکړ چې هغه یې اغوستی وي.',
          },
          {
            en: 'So the agreed core is narrow, and this page prints only that: in 1996 the cloak was viewed, taken out, and held before a crowd. That it was worn is not established — the man who kept the shrine and the analyst who watched both stop short of it.',
            fa: 'پس هستهٔ مورد توافق باریک است، و این صفحه تنها همان را چاپ می‌کند: در ۱۹۹۶ خرقه دیده شد، بیرون آورده شد، و در برابر جمعیت در دست گرفته شد. این‌که پوشیده شده باشد ثابت نیست — مردی که زیارتگاه را نگه می‌داشت و تحلیلگری که تماشا می‌کرد، هر دو از آن فراتر نمی‌روند.',
            ps: 'نو هغه ګډ اصل تنګ دی، او دا پاڼه یوازې هماغه چاپوي: په ۱۹۹۶ کې څادر ولیدل شو، راوایستل شو، او د خلکو پر وړاندې ونیول شو. دا چې اغوستل شوی وي ثابت نه دی — هغه سړی چې زیارت یې ساته او هغه شنونکی چې یې کتل، دواړه تر دې نه ورتېرېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Britannica describes the shrine as “said to contain” the Cloak of the Prophet — the cloak’s provenance has never been proven.', fa: 'بریتانیکا زیارتگاه را چنان توصیف می‌کند که «گفته می‌شود» خرقهٔ پیامبر را در خود دارد — اصل خرقه هرگز ثابت نشده است.', ps: 'بریتانیکا زیارت داسې بیانوي چې «ویل کېږي» د پیغمبر څادر پکې دی — د څادر اصل هېڅکله نه دی ثابت شوی.' },
        source: 'Encyclopaedia Britannica — Kandahar',
      },
      {
        text: { en: 'The cloak arrived in Kandahar in 1768–69 as a gift from Murad Beg of Bukhara; the shrine built for it followed in 1776.', fa: 'خرقه در ۱۷۶۸–۶۹ به‌عنوان هدیهٔ مراد بیگ بخارا به قندهار رسید؛ زیارتگاهی که برایش ساخته شد در ۱۷۷۶ برپا شد.', ps: 'څادر په ۱۷۶۸–۶۹ کې د بخارا د مراد بېګ د ډالۍ په توګه کندهار ته راورسېد؛ ورته جوړ شوی زیارت په ۱۷۷۶ کې جوړ شو.' },
        source: 'Impart / IFA — Tomb of Ahmad Shah Durrani, Kandahar; Cloak of Muhammad — reference article',
      },
      {
        text: { en: 'In 1996 the shrine’s keeper confirmed Mullah Omar viewed and removed the cloak; an analyst present corroborated that he held it and denied he wore it.', fa: 'در ۱۹۹۶ نگهبان زیارتگاه تأیید کرد که ملا عمر خرقه را دید و برداشت؛ تحلیلگری حاضر تأیید کرد که آن را در دست گرفت و انکار کرد که پوشیده باشد.', ps: 'په ۱۹۹۶ کې د زیارت ساتونکي تایید کړه چې ملا عمر څادر ولید او راواېست؛ یوه حاضر شنونکي تایید کړه چې هغه یې ونیوه او انکار یې وکړ چې اغوستی یې وي.' },
        source: 'The New York Times, 2001 — keeper Qari Shawali; analyst Waheed Muzhda',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kandahar', url: 'https://www.britannica.com/place/Kandahar' },
      { label: 'Cloak of Muhammad — reference article', url: 'https://en.wikipedia.org/wiki/Cloak_of_Muhammad' },
    ],
    credits: [
      'Hero photograph (the Kherqa Sharif shrine, 1878 print): Library of Congress — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (entrance to Ahmad Shah’s tomb, c. 1880): Benjamin Simpson — Public domain — via Wikimedia Commons.',
    ],
    related: ['ahmad-shah-capital-tomb', 'ahmad-shah-baba', 'kandahar-three-foundings'],
  },
  {
    slug: 'ahmad-shah-capital-tomb',
    sections: [
      {
        heading: { en: 'A rectangle for a capital', fa: 'مستطیلی برای یک پایتخت', ps: 'د یوې پلازمېنې لپاره مستطیل' },
        body: [
          {
            en: 'In 1747, chosen by a jirga near Kandahar, Ahmad Shah Durrani founded an empire — and then did something rarer: he planned its capital. Britannica records the layout he gave the new city: a geometric rectangle, 6,000 by 1,800 feet — about 1,800 by 550 metres — a drawn plan on open ground, not a town that grew by accident.',
            fa: 'در ۱۷۴۷، احمد شاه درانی که جرگه‌ای نزدیک قندهار او را برگزیده بود، امپراتوری‌ای بنیاد کرد — و سپس کاری نادرتر کرد: پایتختش را طراحی کرد. بریتانیکا نقشه‌ای را که او به شهر نو داد ثبت کرده است: مستطیلی هندسی، ۶٬۰۰۰ در ۱٬۸۰۰ فوت — حدود ۱٬۸۰۰ در ۵۵۰ متر — نقشه‌ای کشیده‌شده بر زمین باز، نه شهری که از روی تصادف رشد کرده باشد.',
            ps: 'په ۱۷۴۷ کې، احمد شاه دراني چې کندهار ته نږدې یوې جرګې ټاکلی و، یوه سترواکي جوړه کړه — او بیا یې یو نادر کار وکړ: خپله پلازمېنه یې طرحه کړه. بریتانیکا هغه نقشه ثبت کړې چې هغه نوي ښار ته ورکړه: یو هندسي مستطیل، ۶٬۰۰۰ په ۱٬۸۰۰ فوټه — شاوخوا ۱٬۸۰۰ په ۵۵۰ متره — پر پرانستې ځمکه کښل شوې نقشه، نه هغه ښار چې په تصادف وده کړې وي.',
          },
          {
            en: 'The capital moved on within a generation — his son Timur Shah shifted the seat of power to Kabul — but Kandahar kept the founder. When Ahmad Shah died in 1772, he was buried in the city he had drawn, and his tomb became its heart.',
            fa: 'پایتخت در یک نسل جابه‌جا شد — پسرش تیمور شاه مقر قدرت را به کابل برد — اما قندهار بنیادگذار را نگه داشت. هنگامی که احمد شاه در ۱۷۷۲ درگذشت، در شهری که خود کشیده بود به خاک سپرده شد، و آرامگاهش قلب آن شهر شد.',
            ps: 'پلازمېنه په یوه نسل کې ولېږدېده — زوی یې تیمور شاه د واک مرکز کابل ته یووړ — خو کندهار بنسټګر وساته. کله چې احمد شاه په ۱۷۷۲ کې ومړ، په هغه ښار کې خښ شو چې پخپله یې کښلی و، او مقبره یې د هغه ښار زړه شوه.',
          },
        ],
      },
      {
        heading: { en: 'The tomb at the corner', fa: 'آرامگاه در گوشه', ps: 'په کونج کې مقبره' },
        body: [
          {
            en: 'The mausoleum stands at the north-east corner of the old planned city. Its form is exact: an octagonal chamber carrying a second tier and a dome about 9 metres across, the whole rising some 24 metres, with slender minarets at the eight corners. The building is fired brick and lime plaster, standing on a platform of basalt — the dark volcanic stone of the Kandahar hills.',
            fa: 'آرامگاه در گوشهٔ شمال‌شرقی شهر کهنِ نقشه‌کشیده ایستاده است. شکلش دقیق است: اتاقی هشت‌ضلعی که طبقه‌ای دوم و گنبدی به قطر حدود ۹ متر را بر دوش دارد، و همهٔ بنا حدود ۲۴ متر برمی‌خیزد، با مناره‌های باریک در هشت گوشه. بنا از خشت پخته و گچ آهکی است، بر سکویی از بازالت — سنگ تیرهٔ آتشفشانی تپه‌های قندهار.',
            ps: 'مقبره د زوړ نقشه‌شوي ښار په شمال‌ختیځ کونج کې ولاړه ده. بڼه یې کره ده: یوه اته‌اړخیزه خونه چې دویم پوړ او شاوخوا ۹ متره قطر لرونکی ګنبد پرې بار دی، ټوله ودانۍ شاوخوا ۲۴ متره لوړېږي، په اتو کونجونو کې نري منارونه لري. ودانۍ له پخو خښتو او چونې ګچ څخه ده، د بازالټ پر چوتره ولاړه — د کندهار د غونډیو تیاره اورشیندي ډبره.',
          },
          {
            en: 'Inside, the king rests under a cenotaph of white limestone brought from Maiwand. His helmet, gauntlet and sceptre are kept in a glass case nearby — the tools of the founder, preserved like relics. Below the chamber lie the family graves, and around the tomb stand twelve smaller tombs of his children. The complex was restored between 1960 and 1967, in the last calm years of the monarchy.',
            fa: 'درون، شاه زیر سنگ قبری از سنگ آهک سفیدِ آورده از میوند آرمیده است. کلاه‌خود، دستکش و عصای سلطنتی‌اش در محفظه‌ای شیشه‌ای در نزدیکی نگه داشته می‌شود — ابزار بنیادگذار، نگه‌داشته‌شده چون یادگارهای مقدس. زیر اتاق قبرهای خانواده‌اند، و گرد آرامگاه دوازده آرامگاه کوچکتر فرزندانش ایستاده‌اند. مجموعه میان ۱۹۶۰ و ۱۹۶۷، در واپسین سال‌های آرام سلطنت، بازسازی شد.',
            ps: 'دننه، پاچا د میوند له سپین چونې ډبرې تر قبر لاندې پروت دی. د هغه خولۍ، دستکش او شاهي عصا نږدې په یوه شیشه‌یي صندوق کې ساتل کېږي — د بنسټګر وسایل، د سپېڅلو یادګارونو په څېر ساتل شوي. تر خونې لاندې د کورنۍ قبرونه دي، او د مقبرې شاوخوا د هغه د اولادونو دولس کوچنۍ مقبرې ولاړې دي. ټولګه د ۱۹۶۰ او ۱۹۶۷ ترمنځ، د سلطنت په وروستیو ارامو کلونو کې، ورغول شوه.',
          },
        ],
        image: {
          src: worldMedia('ahmad-shah-capital-tomb/s1.webp'),
          credit: P('Frédéric Gadmer', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_mausol%C3%A9e_d%27Ahmed_Chah_Dourr%C3%A2ni_(1747-1772)_-_A58104S.jpg'),
          caption: {
            en: 'The Friday Mosque beside the mausoleum, from the south, photographed by Frédéric Gadmer in 1928.',
            fa: 'مسجد جامع در کنار آرامگاه، از جنوب، عکاسی‌شده توسط فردریک گادمر در ۱۹۲۸.',
            ps: 'د مقبرې تر څنګ جامع جومات، له سوېل څخه، په ۱۹۲۸ کې د فردریک ګادمر عکس.',
          },
        },
      },
      {
        heading: { en: 'Gilded, or blue?', fa: 'طلایی، یا آبی؟', ps: 'طلایي، که شین؟' },
        body: [
          {
            en: 'Ask two good sources what covers the dome and you get two answers. Britannica calls it a gilded dome. The architectural survey of the tomb describes a blue-tiled dome. Gadmer’s 1928 autochrome — the hero photograph of this page — shows the dome pale, in plain plaster. The disagreement is printed here rather than tidied away, because it is itself the fact: across restorations, including the works of 1960–67, the dome has been re-finished more than once, and each age has described the finish it saw.',
            fa: 'از دو منبع خوب بپرسید گنبد را چه می‌پوشاند، دو پاسخ می‌گیرید. بریتانیکا آن را گنبدی طلایی می‌خواند. بررسی معماری آرامگاه گنبدی کاشی‌آبی را توصیف می‌کند. اوتوکروم ۱۹۲۸ گادمر — عکس اصلی این صفحه — گنبد را کم‌رنگ نشان می‌دهد، با گچ ساده. این اختلاف اینجا چاپ شده است نه این‌که پنهان شود، چون خودش یک حقیقت است: در بازسازی‌ها، از جمله کارهای ۱۹۶۰–۶۷، گنبد بیش از یک بار دوباره پوشانده شده، و هر دوره پوششی را توصیف کرده که دیده است.',
            ps: 'له دوو ښو سرچینو وپوښتئ چې ګنبد څه پوښي، دوه ځوابونه به ترلاسه کړئ. بریتانیکا هغه طلایي ګنبد بولي. د مقبرې معماري څېړنه شین‌کاشي ګنبد بیانوي. د ګادمر ۱۹۲۸ اوټوکروم — د دې پاڼې اصلي عکس — ګنبد په ساده ګچ کې سپین ښيي. دا اختلاف دلته چاپ شوی نه دا چې پټ شي، ځکه هغه پخپله یو حقیقت دی: په رغونو کې، د ۱۹۶۰–۶۷ د کارونو په ګډون، ګنبد له یوه ځل زیات بیا پوښل شوی، او هرې دورې هغه پوښ بیان کړی چې لیدلی یې دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Ahmad Shah’s planned capital was a geometric rectangle of 6,000 × 1,800 feet (about 1,800 × 550 m), with his tomb at its north-east corner.', fa: 'پایتخت نقشه‌کشیدهٔ احمد شاه مستطیلی هندسی به ابعاد ۶٬۰۰۰ × ۱٬۸۰۰ فوت (حدود ۱٬۸۰۰ × ۵۵۰ متر) بود، با آرامگاهش در گوشهٔ شمال‌شرقی.', ps: 'د احمد شاه نقشه شوې پلازمېنه ۶٬۰۰۰ × ۱٬۸۰۰ فوټه (شاوخوا ۱٬۸۰۰ × ۵۵۰ متره) هندسي مستطیل و، مقبره یې په شمال‌ختیځ کونج کې.' },
        source: 'Encyclopaedia Britannica — Kandahar',
      },
      {
        text: { en: 'The tomb’s dome is about 9 m across on a building some 24 m high; the cenotaph is white limestone from Maiwand, and twelve smaller tombs of his children stand around it.', fa: 'گنبد آرامگاه حدود ۹ متر قطر دارد بر بنایی حدود ۲۴ متر بلند؛ سنگ قبر از سنگ آهک سفید میوند است، و دوازده آرامگاه کوچکتر فرزندانش گرد آن ایستاده‌اند.', ps: 'د مقبرې ګنبد شاوخوا ۹ متره قطر لري پر شاوخوا ۲۴ متره لوړه ودانۍ؛ قبر یې د میوند له سپین چونې ډبرې دی، او د اولادونو دولس کوچنۍ مقبرې یې شاوخوا ولاړې دي.' },
        source: 'Impart / IFA — Tomb of Ahmad Shah Durrani, Kandahar',
      },
      {
        text: { en: 'Britannica calls the dome gilded; the architectural survey describes blue tile; the 1928 autochrome shows plain plaster — the finish has changed across restorations.', fa: 'بریتانیکا گنبد را طلایی می‌خواند؛ بررسی معماری کاشی آبی را توصیف می‌کند؛ اوتوکروم ۱۹۲۸ گچ ساده را نشان می‌دهد — پوشش در بازسازی‌ها دگرگون شده است.', ps: 'بریتانیکا ګنبد طلایي بولي؛ معماري څېړنه شین کاشي بیانوي؛ د ۱۹۲۸ اوټوکروم ساده ګچ ښيي — پوښ په رغونو کې بدل شوی دی.' },
        source: 'Encyclopaedia Britannica — Kandahar; Impart / IFA — Tomb of Ahmad Shah Durrani',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kandahar', url: 'https://www.britannica.com/place/Kandahar' },
      { label: 'Kandahar — reference article', url: 'https://en.wikipedia.org/wiki/Kandahar' },
    ],
    credits: [
      'Hero photograph (the mausoleum in 1928, autochrome): Frédéric Gadmer — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (the Friday Mosque beside the mausoleum, 1928): Frédéric Gadmer — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['ahmad-shah-baba', 'shrine-of-the-cloak', 'kandahar-three-foundings'],
  },
  {
    slug: 'chilzina',
    sections: [
      {
        heading: { en: 'Forty steps up the rock', fa: 'چهل پله بر سنگ', ps: 'پر ډبره څلوېښت پوړۍ' },
        body: [
          {
            en: 'Above the ruins of Old Kandahar rises a bare rocky hill, and cut into its north-east face is a staircase that gives the place its name: Chilzina, the Forty Steps. Britannica describes them exactly — forty steps cut in solid limestone, climbing to a dome-roofed niche hollowed from the living rock.',
            fa: 'بر فراز ویرانه‌های قندهار کهنه تپه‌ای سنگی برهنه برمی‌خیزد، و در روی شمال‌شرقی‌اش پلکانی تراشیده شده که نام مکان از آن است: چلزینه، چهل پله. بریتانیکا آن‌ها را دقیق توصیف می‌کند — چهل پله تراشیده در سنگ آهک سخت، بالارونده به سوی طاقچه‌ای گنبددار که از دل سنگ زنده کنده شده است.',
            ps: 'د زوړ کندهار له کنډوالو پورته یوه لوڅه ډبرینه غونډۍ ولاړه ده، او په شمال‌ختیځ مخ کې یې یوه زینه توږل شوې چې ځای ته یې نوم ورکړی: چل زینه، څلوېښت پوړۍ. بریتانیکا هغه کره بیانوي — څلوېښت پوړۍ په کلکه چونه ډبره کې توږل شوې، یوه ګنبدلرونکي طاقچې ته خېژي چې له ژوندۍ ډبرې څخه کندل شوې ده.',
          },
          {
            en: 'Below the hill stood the citadel of Old Kandahar, the city of the plain before the city of today. It was destroyed in 1738, when Nadir Shah of Persia sacked Old Kandahar and founded his own Nadirabad nearby — but the steps in the rock outlasted the city they watched over.',
            fa: 'زیر تپه ارگ قندهار کهنه ایستاده بود، شهر دشت پیش از شهر امروز. در ۱۷۳۸ ویران شد، هنگامی که نادر شاه فارس قندهار کهنه را غارت کرد و نادرآباد خودش را در نزدیکی بنیاد نهاد — اما پله‌های درون سنگ از شهری که بر آن نگاهبانی می‌کردند بیشتر عمر کردند.',
            ps: 'تر غونډۍ لاندې د زوړ کندهار ارګ ولاړ و، د ډاګ ښار د نن له ښار څخه مخکې. هغه په ۱۷۳۸ کې وران شو، کله چې د فارس نادر شاه زوړ کندهار لوټ کړ او خپل نادراباد یې نږدې جوړ کړ — خو په ډبره کې پوړۍ له هغه ښار څخه زیات عمر وکړ چې څارنه یې کوله.',
          },
        ],
      },
      {
        heading: { en: 'Whose hand cut the inscriptions?', fa: 'کتیبه‌ها را دست چه کسی تراشید؟', ps: 'لیکنې د چا لاس توږلې؟' },
        body: [
          {
            en: 'The staircase is Babur’s work: the founder of the Mughal Empire, who took Kandahar in his campaigns, commissioned the steps and the niche as a monument over the conquered city. The rock also carries inscriptions — and here the sources divide, so this page prints both. Britannica attributes inscriptions to Babur himself, and says his grandson, the emperor Akbar, later added one of his own. The reference article on Chil Zena, reading the conquest inscriptions of 1526–1530, says they were apparently carved by Babur’s son Humayun.',
            fa: 'پلکان کار بابر است: بنیادگذار امپراتوری مغول، که قندهار را در لشکرکشی‌هایش گرفت، پله‌ها و طاقچه را به‌عنوان یادمانی بر فراز شهر فتح‌شده سفارش داد. سنگ کتیبه‌هایی نیز دارد — و اینجا منابع دو دسته‌اند، پس این صفحه هر دو را چاپ می‌کند. بریتانیکا کتیبه‌هایی را به خود بابر نسبت می‌دهد، و می‌گوید نواده‌اش، امپراتور اکبر، بعداً یکی از خودش افزود. مقالهٔ مرجع چلزینه، با خواندن کتیبه‌های فتح ۱۵۲۶–۱۵۳۰، می‌گوید آن‌ها ظاهراً توسط پسر بابر، همایون، تراشیده شده‌اند.',
            ps: 'زینه د بابر کار دی: د مغولو سترواکۍ بنسټګر، چې کندهار یې په خپلو لښکرکښیو کې ونیوه، پوړۍ او طاقچه یې د فتح شوي ښار پر سر د یوه یادګار په توګه جوړ کړل. ډبره لیکنې هم لري — او دلته سرچینې دوه ډلې دي، نو دا پاڼه دواړه چاپوي. بریتانیکا لیکنې پخپله بابر ته منسوبوي، او وايي لمسی یې، سترواک اکبر، وروسته یوه خپله ورزیاته کړه. د چلزینې مرجع لیکنه، د ۱۵۲۶–۱۵۳۰ د فتح لیکنو په لوستلو، وايي هغه په ښکاره د بابر زوی همایون توږلې دي.',
          },
          {
            en: 'Father, son, or grandson — the carving hand is disputed. What is not disputed is the dynasty’s habit: three generations of Mughal emperors treated this rock above Kandahar as a page on which to sign their conquest.',
            fa: 'پدر، پسر، یا نواده — دست تراشنده محل اختلاف است. آنچه محل اختلاف نیست عادت آن دودمان است: سه نسل از امپراتوران مغول این سنگ بالای قندهار را صفحه‌ای می‌دانستند که فتحشان را بر آن امضا کنند.',
            ps: 'پلار، زوی، که لمسی — توږونکی لاس جنجالي دی. هغه څه چې جنجالي نه دي د هغې کورنۍ عادت دی: د مغولو سترواکانو درېیو نسلونو دا ډبره د کندهار پر سر د یوې پاڼې په توګه ګڼله چې خپله فتح پرې لاسلیک کړي.',
          },
        ],
      },
      {
        heading: { en: 'An older voice in the same foothills', fa: 'صدایی کهن‌تر در همان دامنه‌ها', ps: 'په هماغو لمنو کې یو زوړ غږ' },
        body: [
          {
            en: 'Babur’s masons were not the first to carve an emperor’s words into Kandahar’s rock. Some eighteen centuries earlier, the Mauryan emperor Ashoka set up edicts here, at the edge of his empire — most famously a bilingual stone, its message cut in Greek on one side and Aramaic on the other, speaking to the mixed peoples of Arachosia in the languages they actually read.',
            fa: 'سنگ‌تراشان بابر نخستین کسانی نبودند که سخن امپراتوری را در سنگ قندهار تراشیدند. حدود هجده قرن پیشتر، اشوکا، امپراتور موریا، اینجا، در لبهٔ امپراتوری‌اش، فرمان‌هایی برپا کرد — نامدارتر از همه سنگی دوزبانه، که پیامش از یک سو به یونانی و از سوی دیگر به آرامی تراشیده شده بود، و با مردمان آمیختهٔ اراکوزیا به زبان‌هایی سخن می‌گفت که واقعاً می‌خواندند.',
            ps: 'د بابر ډبرتوږونکي لومړني نه وو چې د یوه سترواک خبرې یې د کندهار په ډبره کې وتوږلې. شاوخوا اتلس پېړۍ وړاندې، د موریا سترواک اشوکا دلته، د خپلې سترواکۍ په څنډه کې، فرمانونه ودرول — تر ټولو نامتو یې یوه دوه‌ژبۍ ډبره، چې پیغام یې له یوې خوا په یوناني او له بلې خوا په ارامي توږل شوی و، د اراکوزیا له ګډو خلکو سره په هغو ژبو غږېده چې دوی په رښتیا لوستې.',
          },
        ],
        image: {
          src: worldMedia('chilzina/s1.webp'),
          credit: P('Unknown author (Wikimedia Commons)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:AsokaKandahar.jpg'),
          caption: {
            en: 'Ashoka’s bilingual inscription from Kandahar — Greek and Aramaic on one stone (photograph of the stone, once kept in the Kabul Museum).',
            fa: 'کتیبهٔ دوزبانهٔ اشوکا از قندهار — یونانی و آرامی بر یک سنگ (عکس سنگ، که روزگاری در موزیم کابل نگه داشته می‌شد).',
            ps: 'له کندهار څخه د اشوکا دوه‌ژبۍ لیکنه — یوناني او ارامي پر یوه ډبره (د ډبرې عکس، چې یو وخت د کابل په موزیم کې ساتل کېده).',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Chilzina’s forty steps are cut in solid limestone and climb to a dome-roofed niche on the hill’s north-east face, above Old Kandahar.', fa: 'چهل پلهٔ چلزینه در سنگ آهک سخت تراشیده شده‌اند و به طاقچه‌ای گنبددار در روی شمال‌شرقی تپه، بالای قندهار کهنه، می‌رسند.', ps: 'د چل زینې څلوېښت پوړۍ په کلکه چونه ډبره کې توږل شوې او د غونډۍ په شمال‌ختیځ مخ کې یوه ګنبدلرونکي طاقچې ته، د زوړ کندهار پر سر، خېژي.' },
        source: 'Encyclopaedia Britannica — Kandahar',
      },
      {
        text: { en: 'The staircase was commissioned by Babur; Britannica credits inscriptions to Babur and his grandson Akbar, while the Chil Zena article reads the 1526–1530 conquest inscriptions as apparently carved by his son Humayun.', fa: 'پلکان به سفارش بابر ساخته شد؛ بریتانیکا کتیبه‌ها را به بابر و نواده‌اش اکبر نسبت می‌دهد، در حالی که مقالهٔ چلزینه کتیبه‌های فتح ۱۵۲۶–۱۵۳۰ را ظاهراً تراشیدهٔ پسرش همایون می‌خواند.', ps: 'زینه د بابر په امر جوړه شوه؛ بریتانیکا لیکنې بابر او لمسي اکبر ته منسوبوي، خو د چل زینې لیکنه د ۱۵۲۶–۱۵۳۰ د فتح لیکنې په ښکاره د هغه د زوی همایون توږل شوې بولي.' },
        source: 'Encyclopaedia Britannica — Kandahar; Chil Zena — reference article',
      },
      {
        text: { en: 'The citadel of Old Kandahar below the steps was destroyed in Nadir Shah’s sack of 1738.', fa: 'ارگ قندهار کهنه در زیر پله‌ها در غارت ۱۷۳۸ نادر شاه ویران شد.', ps: 'تر پوړیو لاندې د زوړ کندهار ارګ په ۱۷۳۸ کې د نادر شاه په لوټ کې وران شو.' },
        source: 'Encyclopaedia Britannica — Kandahar',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kandahar', url: 'https://www.britannica.com/place/Kandahar' },
      { label: 'Chil Zena — reference article', url: 'https://en.wikipedia.org/wiki/Chil_Zena' },
    ],
    credits: [
      'Hero photograph (Chilzina and its peak in 1881): Sir Benjamin Simpson — Public domain — via Wikimedia Commons.',
      'Section photograph (Ashoka’s bilingual inscription from Kandahar): Unknown author — Public domain — via Wikimedia Commons.',
    ],
    related: ['kandahar-three-foundings', 'bagh-e-babur', 'ai-khanoum'],
  },
  {
    slug: 'qala-e-bost',
    sections: [
      {
        heading: { en: 'Two rivers, one fortress', fa: 'دو رود، یک دژ', ps: 'دوه سیندونه، یوه کلا' },
        body: [
          {
            en: 'South of Lashkar Gah, about six miles from the modern city, the Helmand and Arghandab rivers run together — and on the bluff above their meeting stands Bost. The fortress of Qala-e Bost guarded the crossing of two of the south’s great rivers, at the gate of the rich Helmand valley, and armies and caravans passed under its walls for as long as records run.',
            fa: 'در جنوب لشکرگاه، حدود شش مایل از شهر امروز، رودهای هلمند و ارغنداب به هم می‌رسند — و بر بلندی بالای آن پیوندگاه بُست ایستاده است. دژ قلعهٔ بُست گذرگاه دو رود بزرگ جنوب را نگهبانی می‌کرد، در دروازهٔ درهٔ ثروتمند هلمند، و لشکرها و کاروان‌ها تا آنجا که اسناد می‌رسد از زیر دیوارهایش گذشتند.',
            ps: 'د لښکرګاه په سوېل کې، له نني ښار څخه شاوخوا شپږ میله لرې، د هلمند او ارغنداب سیندونه سره یوځای کېږي — او د هغوی د یوځای کېدو پر بلنده بست ولاړ دی. د قلعه بست کلا د سوېل د دوو لویو سیندونو د تېرېدو ځای ساته، د هلمند د شتمنې درې په دروازه کې، او لښکرې او کاروانونه تر هغه ځایه چې اسناد رسېږي تر دېوالونو لاندې یې تېر شول.',
          },
        ],
        image: {
          src: worldMedia('qala-e-bost/s1.webp'),
          credit: P('Abdul Wali', 'Public domain', 'https://commons.wikimedia.org/wiki/File:AncientBost.JPG'),
          caption: {
            en: 'The fortress of Bost on its bluff above the Helmand River.',
            fa: 'دژ بُست بر بلندی‌اش بالای رود هلمند.',
            ps: 'د بست کلا پر خپلې بلندۍ د هلمند سیند پر سر.',
          },
        },
      },
      {
        heading: { en: 'The arch that outlived its building', fa: 'طاقی که از بنایش بیشتر عمر کرد', ps: 'هغه طاق چې له خپلې ودانۍ یې زیات عمر وکړ' },
        body: [
          {
            en: 'One piece of Bost outlived everything else: a single great pointed arch, some 25 metres tall, standing alone in the ruins. It is built of baked brick carved with geometric patterns, with stucco insets and calligraphic inscriptions worked into its face — the surviving fragment, scholars judge, of the iwan of a religious building, a mosque or madrasa whose walls have otherwise vanished.',
            fa: 'یک پاره از بُست از همه‌چیز بیشتر عمر کرد: طاقی بزرگ و نوک‌تیز، حدود ۲۵ متر بلند، تنها در میان ویرانه‌ها ایستاده. از خشت پخته ساخته شده که با نقش‌های هندسی تراشیده شده، با قطعات گچی و کتیبه‌های خوش‌نویسی در رویه‌اش کار شده — پارهٔ بازمانده، به داوری پژوهشگران، از ایوان بنایی دینی، مسجد یا مدرسه‌ای که دیوارهایش جز آن ناپدید شده‌اند.',
            ps: 'د بست یوه ټوټه له هر څه زیات عمر وکړ: یو لوی نوکدار طاق، شاوخوا ۲۵ متره لوړ، په کنډوالو کې یوازې ولاړ. له پخو خښتو جوړ دی چې په هندسي نقشونو توږل شوې، ګچي ټوټې او خطاطي لیکنې یې په مخ کې کار شوې — پاتې ټوټه، د څېړونکو په قضاوت، د یوه دیني ودانۍ له ایوان څخه، یو جومات یا مدرسه چې دېوالونه یې له هغه پرته ورک شوي دي.',
          },
          {
            en: 'How old is the arch? The sources do not agree, and this page will not pretend they do. The reference article on the fort dates the arch to the 11th century in its text, while its own summary and other architectural sources place it in the Ghurid 12th century. The honest dating is the range: 11th–12th centuries, when Bost flourished under the Ghaznavids and then the Ghurids.',
            fa: 'طاق چند ساله است؟ منابع هم‌داستان نیستند، و این صفحه وانمود نمی‌کند که هستند. مقالهٔ مرجع دژ طاق را در متنش از قرن ۱۱ می‌داند، در حالی که خلاصهٔ خودش و منابع معماری دیگر آن را در قرن ۱۲ غوری می‌گذارند. تاریخ صادقانه همان دامنه است: قرن‌های ۱۱–۱۲، هنگامی که بُست زیر غزنویان و سپس غوریان شکوفا بود.',
            ps: 'طاق څو کلن دی؟ سرچینې یوه خوله نه دي، او دا پاڼه به داسې ونه ښيي چې دي. د کلا مرجع لیکنه طاق په خپل متن کې له ۱۱مې پېړۍ څخه بولي، خو خپل لنډیز یې او نورې معماري سرچینې هغه په غوري ۱۲مه پېړۍ کې ږدي. رښتینې نېټه هماغه لړۍ ده: ۱۱–۱۲ پېړۍ، کله چې بست د غزنویانو او بیا غوریانو تر واک لاندې غوړېده.',
          },
        ],
      },
      {
        heading: { en: 'The shaft, and the banknote', fa: 'چاه، و اسکناس', ps: 'څاه، او بانکنوټ' },
        body: [
          {
            en: 'Bost hides a second wonder underground. Beside the fortress drops a great shaft — described, as of April 2008, as about 20 feet across and 200 feet deep, with side rooms opening off it and a spiral stair winding down its wall. What it was for — well, cistern, or refuge — the record does not settle.',
            fa: 'بُست شگفتی دومی را زیر زمین پنهان می‌کند. در کنار دژ چاهی بزرگ فرو می‌رود — چنان‌که در اپریل ۲۰۰۸ توصیف شده، حدود ۲۰ فوت پهنا و ۲۰۰ فوت ژرفا، با اتاق‌هایی جانبی که از آن باز می‌شوند و پلکانی مارپیچ که بر دیوارش فرو می‌پیچد. این‌که برای چه بود — آب‌انبار، یا پناهگاه — اسناد روشن نمی‌کند.',
            ps: 'بست دویم عجایب تر ځمکې لاندې پټوي. د کلا تر څنګ یوه لویه څاه ښکته ځي — لکه څنګه چې په اپریل ۲۰۰۸ کې بیان شوې، شاوخوا ۲۰ فوټه سور او ۲۰۰ فوټه ژوروالی، اړخیزې خونې ترې پرانیستل کېږي او یوه مارپیچ زینه یې پر دېوال راښکته کېږي. دا چې د څه لپاره وه — څاه، که پناهځای — اسناد نه روښانوي.',
          },
          {
            en: 'For most Afghans, though, Bost is not a ruin to visit but a picture in the pocket: the fortress and its great arch are drawn on the 100-afghani banknote, carried every day by people who may never see the Helmand. Few monuments anywhere are at once so ruined and so familiar.',
            fa: 'اما برای بیشتر افغان‌ها، بُست ویرانه‌ای برای دیدن نیست بل تصویری در جیب است: دژ و طاق بزرگش بر اسکناس ۱۰۰ افغانی کشیده شده‌اند، هر روز توسط مردمی حمل می‌شود که شاید هرگز هلمند را نبینند. کمتر یادمانی در هرجا هم‌زمان این‌قدر ویران و این‌قدر آشناست.',
            ps: 'خو د ډېرو افغانانو لپاره، بست د لیدو کنډواله نه ده بلکې په جیب کې یو انځور دی: کلا او لوی طاق یې پر ۱۰۰ افغانۍ بانکنوټ کښل شوي، هره ورځ د هغو خلکو لخوا وړل کېږي چې ښايي هېڅکله هلمند ونه ویني. لږ یادګارونه په هر ځای کې په یوه وخت کې دومره وران او دومره اشنا دي.',
          },
        ],
        image: {
          src: worldMedia('qala-e-bost/s2.webp'),
          credit: P('Pomor 2000', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fortress_and_arch_of_Qala-e-Bost_on_Afghan_banknote.jpg'),
          caption: {
            en: 'The fortress and its arch, as drawn on the 100-afghani banknote.',
            fa: 'دژ و طاقش، چنان‌که بر اسکناس ۱۰۰ افغانی کشیده شده‌اند.',
            ps: 'کلا او طاق یې، لکه څنګه چې پر ۱۰۰ افغانۍ بانکنوټ کښل شوي دي.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Qala-e Bost stands about six miles south of Lashkar Gah, where the Helmand and Arghandab rivers meet.', fa: 'قلعهٔ بُست حدود شش مایل در جنوب لشکرگاه ایستاده است، جایی که رودهای هلمند و ارغنداب به هم می‌رسند.', ps: 'قلعه بست د لښکرګاه په سوېل کې شاوخوا شپږ میله لرې ولاړه ده، چیرې چې د هلمند او ارغنداب سیندونه سره یوځای کېږي.' },
        source: 'Fort of Bost — reference article',
      },
      {
        text: { en: 'The great arch is about 25 m tall, of baked carved brick with stucco and calligraphy; its dating is disputed between the 11th and the Ghurid 12th century.', fa: 'طاق بزرگ حدود ۲۵ متر بلند است، از خشت پختهٔ تراشیده با گچ و خوش‌نویسی؛ تاریخش میان قرن ۱۱ و قرن ۱۲ غوری محل اختلاف است.', ps: 'لوی طاق شاوخوا ۲۵ متره لوړ دی، له توږل شوو پخو خښتو سره په ګچ او خطاطۍ؛ نېټه یې د ۱۱مې او غوري ۱۲مې پېړۍ ترمنځ جنجالي ده.' },
        source: 'Fort of Bost — reference article (text and summary disagree; both printed)',
      },
      {
        text: { en: 'The fortress and arch of Bost appear on the 100-afghani banknote.', fa: 'دژ و طاق بُست بر اسکناس ۱۰۰ افغانی نقش شده‌اند.', ps: 'د بست کلا او طاق پر ۱۰۰ افغانۍ بانکنوټ انځور شوي دي.' },
        source: 'Fort of Bost — reference article',
      },
    ],
    sources: [
      { label: 'Fort of Bost — reference article', url: 'https://en.wikipedia.org/wiki/Fort_of_Bost' },
    ],
    credits: [
      'Hero photograph (the great arch of Qala-e Bost): Saigonpunkid — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (the fortress above the Helmand): Abdul Wali — Public domain — via Wikimedia Commons.',
      'Section photograph (the fortress and arch on the 100-afghani note): Pomor 2000 — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['lashkari-bazar', 'zunbils-of-zabulistan', 'arghandab-dahla-dam'],
  },
  {
    slug: 'qalat-e-ghilji',
    sections: [
      {
        heading: { en: 'The fortress that names a tribe', fa: 'دژی که قبیله‌ای را نام می‌دهد', ps: 'هغه کلا چې یوې قبیلې ته نوم ورکوي' },
        body: [
          {
            en: 'Halfway along the great road between Kandahar and Ghazni, in the valley of the Tarnak River, a town clusters under an old citadel: Qalat, at about 1,560 metres. Its fuller name is its history in two words — Qalat-e Ghilji, “fortress of the Ghilji”, after the great Pashtun tribal confederation whose heartland this is. The citadel still dominates the town today, as it has for every traveller on the road.',
            fa: 'در نیمهٔ راه بزرگ میان قندهار و غزنی، در درهٔ رود ترنک، شهری زیر ارگی کهن گرد آمده است: قلات، در حدود ۱٬۵۶۰ متر. نام کامل‌ترش تاریخش در دو واژه است — قلات غلجی، «دژ غلجی‌ها»، به نام کنفدراسیون بزرگ قبیله‌ای پشتون که این سرزمین قلب آن است. ارگ امروز نیز بر شهر چیره است، چنان‌که برای هر مسافر آن راه بوده است.',
            ps: 'د کندهار او غزني ترمنځ د لویې لارې په نیمایي کې، د ترنک سیند په دره کې، یو ښار تر یوه زوړ ارګ لاندې راټول شوی: قلات، شاوخوا ۱٬۵۶۰ متره. بشپړ نوم یې په دوو ټکو کې تاریخ دی — قلات غلجي، «د غلجیو کلا»، د پښتنو د لویې قبیلوي ټولنې په نوم چې دا خاوره یې زړه ده. ارګ نن هم پر ښار واکمن دی، لکه څنګه چې د دې لارې هر مسافر لپاره و.',
          },
          {
            en: 'How old the fortress is, nobody honestly knows. The Afghan travel and information service ATIS, describing Qalat, calls its origins old and uncertain — and this page leaves them exactly there. Local tradition goes further and gives the building to Alexander the Great; that is printed here as tradition, the town’s own story about itself, not as history.',
            fa: 'این‌که دژ چند ساله است، هیچ‌کس صادقانه نمی‌داند. خدمات سفر و اطلاعات افغان، ATIS، در توصیف قلات ریشه‌هایش را کهن و نامعلوم می‌خواند — و این صفحه آن‌ها را دقیقاً همان‌جا می‌گذارد. روایت محلی فراتر می‌رود و بنا را به اسکندر بزرگ می‌دهد؛ آن اینجا به‌عنوان روایت چاپ شده است، داستان خود شهر دربارهٔ خودش، نه به‌عنوان تاریخ.',
            ps: 'دا چې کلا څو کلنه ده، هېڅوک په رښتیا نه پوهېږي. د افغان سفر او معلوماتو خدمت، ATIS، د قلات په بیانولو کې یې ریښې زړې او نامعلومې بولي — او دا پاڼه هغه کره همالته پرېږدي. سیمه‌ییز روایت نور هم ځي او ودانۍ سکندر کبیر ته ورکوي؛ هغه دلته د روایت په توګه چاپ شوی، د ښار خپله کیسه د ځان په اړه، نه د تاریخ په توګه.',
          },
        ],
        image: {
          src: worldMedia('qalat-e-ghilji/s1.webp'),
          credit: P('Lt. John Frederick Irwin', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kelat-I-Ghilzai_Fort_-_Views_in_Southern_Afghanistan,_John_Frederick_Irwin.jpg'),
          caption: {
            en: 'The fort of Kelat-i-Ghilzai in a 19th-century view by Lt. John Frederick Irwin.',
            fa: 'دژ قلات غلجی در نمایی از سدهٔ ۱۹، اثر ستوان جان فردریک اروین.',
            ps: 'د قلات غلجي کلا په ۱۹مه پېړۍ کې یوه منظره، د ډګرمن جان فردریک اروین اثر.',
          },
        },
      },
      {
        heading: { en: 'Babur without his armour; Craigie with his medal', fa: 'بابر بی‌زره؛ کریگی با مدالش', ps: 'بابر بې زغرې؛ کریګي په خپل مډال' },
        body: [
          {
            en: 'In 1506 the fortress met Babur. The conqueror’s own memoir, the Baburnama, tells how he attacked Qalati Ghilji on arrival “without having put on armor, or erected any siege engines” — and the garrison, Timurid troops holding the fort for the Arghun rulers, surrendered around the noon (Dhuhr) prayers. Few fortresses in the world keep so precise a memory of the hour they fell.',
            fa: 'در ۱۵۰۶ دژ با بابر روبه‌رو شد. خاطرات خود فاتح، بابرنامه، می‌گوید که او به قلات غلجی هنگام رسیدن حمله کرد «بی‌آن‌که زره پوشیده باشد، یا منجنیق‌هایی برپا کرده باشد» — و پادگان، سربازان تیموری که دژ را برای فرمانروایان ارغون نگه می‌داشتند، حوالی نماز ظهر تسلیم شدند. کمتر دژی در جهان خاطره‌ای این‌قدر دقیق از ساعت سقوطش نگه می‌دارد.',
            ps: 'په ۱۵۰۶ کې کلا له بابر سره مخ شوه. د فاتح خپل یادښت، بابرنامه، وايي چې هغه پر قلات غلجي د رسېدو سره سم برید وکړ «بې له دې چې زغره یې اغوستې وي، یا یې منجنیقونه درولي وي» — او ګارنیزون، تیموري سرتېري چې کلا یې د ارغون واکمنانو لپاره ساتله، د ماسپښین (ظهر) لمانځه شاوخوا تسلیم شو. لږې کلاګانې په نړۍ کې د خپلې سقوط د ساعت دومره کره خاطره ساتي.',
          },
          {
            en: 'In 1842, during the First Anglo-Afghan War, the fort was held for the British by Captain John Halket Craigie and a garrison of sepoys. The defence was remembered in metal: a special medal was struck for Qalat and given to every defender. A generation later the town changed hands in Afghanistan’s own struggles — Sher Ali captured Qalat on 22 January 1867, on his road to the throne.',
            fa: 'در ۱۸۴۲، در جریان جنگ اول افغان و انگلیس، دژ را کاپیتان جان هالکت کریگی و پادگانی از سپاهیان برای بریتانیا نگه داشتند. آن دفاع در فلز به یاد ماند: مدالی ویژه برای قلات ضرب شد و به هر مدافع داده شد. یک نسل بعد شهر در کشمکش‌های خود افغانستان دست‌به‌دست شد — شیر علی در ۲۲ جنوری ۱۸۶۷ قلات را گرفت، در راهش به سوی تخت.',
            ps: 'په ۱۸۴۲ کې، د لومړۍ افغان-انګلیس جګړې په جریان کې، کلا کپتان جان هالکټ کریګي او د سپاهیانو یوه ګارنیزون د برتانیې لپاره وساتله. هغه دفاع په فلز کې یاده شوه: د قلات لپاره یو ځانګړی مډال ووهل شو او هر مدافع ته ورکړل شو. یو نسل وروسته ښار د افغانستان په خپلو شخړو کې لاس په لاس شو — شیر علي په ۲۲ جنوري ۱۸۶۷ کې قلات ونیوه، د تخت پر لار یې.',
          },
        ],
      },
      {
        heading: { en: 'The Khalaj question', fa: 'پرسش خلج', ps: 'د خلج پوښتنه' },
        body: [
          {
            en: 'Behind the town’s name stands an older people. In medieval centuries this region was a heartland of the Khalaj, a people of the steppe who settled these valleys; and the Khalji dynasty that later ruled in Delhi is traced, in the references the Qalat article cites, to an origin in this city. This page prints that with the caution it carries: the Khalaj-to-Khalji line is a scholarly tracing, argued from names and chronicles, not a document signed in Qalat.',
            fa: 'پشت نام شهر مردمی کهن‌تر ایستاده‌اند. در سده‌های میانه این منطقه قلب سرزمین خلج‌ها بود، مردمی از استپ که در این دره‌ها نشستند؛ و دودمان خلجی که بعداً در دهلی فرمان راند، در منابعی که مقالهٔ قلات به آن‌ها استناد می‌کند، به ریشه‌ای در همین شهر بازمی‌گردد. این صفحه آن را با احتیاطی چاپ می‌کند که همراهش است: خط خلج تا خلجی ردیابی‌ای علمی است، استدلال‌شده از نام‌ها و سالنامه‌ها، نه سندی امضاشده در قلات.',
            ps: 'د ښار د نوم تر شا یو زوړ ولس ولاړ دی. په منځنیو پېړیو کې دا سیمه د خلجو زړه وه، د دښتې یو ولس چې په دې درو کې مېشت شو؛ او هغه خلجي کورنۍ چې وروسته یې په ډیلي واکمني وکړه، په هغو سرچینو کې چې د قلات لیکنه یې حواله ورکوي، په همدې ښار کې ریښې ته رسېږي. دا پاڼه هغه په هغه احتیاط چاپوي چې ورسره دی: د خلج تر خلجي کرښه یوه علمي موندنه ده، له نومونو او تاریخونو څخه استدلال شوې، نه په قلات کې لاسلیک شوی سند.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Qalat stands at about 1,560 m in the Tarnak valley, roughly midway between Kandahar and Ghazni; its citadel still dominates the town.', fa: 'قلات در حدود ۱٬۵۶۰ متر در درهٔ ترنک ایستاده است، تقریباً در نیمهٔ راه قندهار و غزنی؛ ارگش هنوز بر شهر چیره است.', ps: 'قلات شاوخوا ۱٬۵۶۰ متره د ترنک په دره کې ولاړ دی، نږدې د کندهار او غزني په نیمایي کې؛ ارګ یې لا هم پر ښار واکمن دی.' },
        source: 'ATIS — Qalat (atis.af)',
      },
      {
        text: { en: 'Babur’s memoir records his 1506 attack on Qalati Ghilji “without having put on armor, or erected any siege engines”; the garrison surrendered at the noon prayers.', fa: 'خاطرات بابر حملهٔ ۱۵۰۶ش به قلات غلجی را ثبت می‌کند «بی‌آن‌که زره پوشیده باشد، یا منجنیق‌هایی برپا کرده باشد»؛ پادگان در نماز ظهر تسلیم شد.', ps: 'د بابر یادښت پر قلات غلجي د ۱۵۰۶ برید ثبتوي «بې له دې چې زغره یې اغوستې وي، یا یې منجنیقونه درولي وي»؛ ګارنیزون د ماسپښین په لمانځه کې تسلیم شو.' },
        source: 'Battle of Qalat-i-Ghilzai — reference article, from the Baburnama',
      },
      {
        text: { en: 'In 1842 Captain John Halket Craigie’s garrison held Qalat, and a special medal was given to every defender.', fa: 'در ۱۸۴۲ پادگان کاپیتان جان هالکت کریگی قلات را نگه داشت، و مدالی ویژه به هر مدافع داده شد.', ps: 'په ۱۸۴۲ کې د کپتان جان هالکټ کریګي ګارنیزون قلات وساته، او یو ځانګړی مډال هر مدافع ته ورکړل شو.' },
        source: 'Qalat, Zabul — reference article, citing the 1911 Encyclopaedia Britannica',
      },
    ],
    sources: [
      { label: 'ATIS — Qalat', url: 'https://atis.af/en/qalat' },
      { label: 'Qalat, Zabul — reference article', url: 'https://en.wikipedia.org/wiki/Qalat,_Zabul' },
      { label: 'Battle of Qalat-i-Ghilzai — reference article', url: 'https://en.wikipedia.org/wiki/Battle_of_Qalat-i-Ghilzai' },
    ],
    credits: [
      'Hero photograph (Qalat and its plain from the old fort, 2010): Staff Sgt. Manuel J. Martinez, U.S. Air Force — Public domain — via Wikimedia Commons.',
      'Section photograph (Kelat-i-Ghilzai fort, 19th-century view): Lt. John Frederick Irwin — Public domain — via Wikimedia Commons.',
    ],
    related: ['zunbils-of-zabulistan', 'ghazni-the-city', 'kandahar-three-foundings'],
  },
  {
    slug: 'farah-citadel',
    sections: [
      {
        heading: { en: 'An earthen fort on the city’s edge', fa: 'دژی خاکی بر لبهٔ شهر', ps: 'د ښار په څنډه کې یوه خاورینه کلا' },
        body: [
          {
            en: 'At the edge of Farah city rises a mound that is also a fortress: an earthen citadel whose walls are reported at 50 feet high, running about a kilometre from corner to corner. Locally it is called Shar-e-Farahdun; the wider world knows it as the Citadel of Alexander. People have occupied this ground, by the account of the citadel’s own reference article, for at least 2,500 years.',
            fa: 'در لبهٔ شهر فراه تپه‌ای برمی‌خیزد که دژ نیز هست: ارگی خاکی که دیوارهایش ۵۰ فوت بلند گزارش شده‌اند، و از گوشه تا گوشه حدود یک کیلومتر می‌دود. محلی‌ها آن را شهر فرهدون می‌خوانند؛ جهان گسترده‌تر آن را ارگ اسکندر می‌شناسد. مردم، به روایت مقالهٔ مرجع خود ارگ، دست‌کم ۲٬۵۰۰ سال بر این زمین نشسته‌اند.',
            ps: 'د فراه ښار په څنډه کې یوه غونډۍ راپورته کېږي چې کلا هم ده: یو خاورین ارګ چې دېوالونه یې ۵۰ فوټه لوړ راپور شوي، له کونج تر کونجه شاوخوا یو کیلومتر اوږدېږي. سیمه‌ییز یې شهر فرهدون بولي؛ پراخه نړۍ یې د سکندر ارګ په نوم پېژني. خلک، د ارګ د خپلې مرجع لیکنې په روایت، لږ تر لږه ۲٬۵۰۰ کاله پر دې ځمکه مېشت دي.',
          },
          {
            en: 'Who built it first is lost — and the claims compete openly. Some say Alexander the Great built the citadel; others give it to Zoroastrian warriors in the time of Darius the Great of Persia (522–486 BC). This page prints both as what they are: claims. The earthwork itself keeps its counsel.',
            fa: 'این‌که نخست چه کسی آن را ساخت گم شده است — و دعواها آشکارا رقابت می‌کنند. برخی می‌گویند اسکندر بزرگ ارگ را ساخت؛ دیگران آن را به جنگاوران زرتشتی در روزگار داریوش بزرگ فارس (۵۲۲–۴۸۶ پیش از میلاد) می‌دهند. این صفحه هر دو را همان‌گونه چاپ می‌کند که هستند: دعوا. خود خاکریز رازش را نگه می‌دارد.',
            ps: 'دا چې لومړی چا جوړ کړ ورک دی — او دعواوې په ښکاره سیالي کوي. ځینې وايي سکندر کبیر ارګ جوړ کړ؛ نور یې د فارس د لوی داریوش (۵۲۲–۴۸۶ له میلاد مخکې) په وخت کې زرتشتي جنګیالیو ته ورکوي. دا پاڼه دواړه هماغسې چاپوي چې دي: دعواوې. خاورین کار پخپله خپل راز ساتي.',
          },
        ],
      },
      {
        heading: { en: 'Phrada becomes Prophthasia', fa: 'فراده «پیش‌بینی» می‌شود', ps: 'فراده «تمه» کېږي' },
        body: [
          {
            en: 'The oldest firm ground under the citadel is a renaming. Alexander reached Drangiana — the region of Farah and the Helmand delta — in November 330 BC, hunting the satrap Barsaentes, who governed both Drangiana and Arachosia. There the Philotas conspiracy was uncovered, and Alexander renamed the capital, Phrada, as Prophthasia: “Anticipation” — the plot foreseen. The renaming belongs to late 330 BC; the citadel’s own article dates the arrival to November, though its summary says October, and this page follows the fuller account.',
            fa: 'کهن‌ترین زمین استوار زیر ارگ نام‌گذاری‌ای دوباره است. اسکندر در نومبر ۳۳۰ پیش از میلاد به درنگیه رسید — منطقهٔ فراه و دلتای هلمند — در پی ساتراپ بارسائنیتس، که هم بر درنگیه و هم بر اراکوزیا فرمان می‌راند. آنجا توطئهٔ فیلوتاس آشکار شد، و اسکندر پایتخت، فراده، را پروفتازیا نامید: «پیش‌بینی» — توطئهٔ از پیش دیده‌شده. نام‌گذاری از اواخر ۳۳۰ پیش از میلاد است؛ مقالهٔ خود ارگ رسیدن را نومبر می‌داند، هرچند خلاصه‌اش اکتوبر می‌گوید، و این صفحه از روایت کامل‌تر پیروی می‌کند.',
            ps: 'د ارګ تر لاندې تر ټولو زوړ ټینګ بنسټ یو بیا نومونه ده. سکندر د ۳۳۰ له میلاد مخکې په نومبر کې درنګیه ته ورسېد — د فراه او هلمند ډیلټا سیمه — د ساتراپ بارساینټس په لټه کې، چې پر درنګیه او اراکوزیا دواړو واکمن و. هلته د فیلوتاس دسیسه ښکاره شوه، او سکندر پلازمېنه، فراده، پروفتازیا ونوموله: «تمه» — له مخکې لیدل شوې دسیسه. نومونه د ۳۳۰ له میلاد مخکې له وروستیو څخه ده؛ د ارګ خپله لیکنه رسېدل نومبر بولي، که څه هم لنډیز یې اکتوبر وايي، او دا پاڼه له بشپړ روایت څخه پیروي کوي.',
          },
          {
            en: 'The renamed city then walks through the ancient geographers. Isidore of Charax, in the 1st century AD, lists its older name, Phra, among the stations of the east; Pliny knows Alexandria Prophthasia; the name Phrada survives in Stephanus and on the Peutinger Map. By the 5th century AD the place was a major stronghold on the Sassanid Empire’s eastern frontier, and the region passed under Muslim rule in 651.',
            fa: 'شهر نام‌گرفته سپس در جغرافی‌دانان باستان قدم می‌زند. ایزیدور خاراکسی، در قرن اول میلادی، نام کهن‌ترش، فرا، را در میان ایستگاه‌های شرق می‌آورد؛ پلینی اسکندریهٔ پروفتازیا را می‌شناسد؛ نام فراده در استفانوس و بر نقشهٔ پوتینگر زنده می‌ماند. تا قرن پنجم میلادی آن مکان دژی بزرگ بر مرز شرقی امپراتوری ساسانی بود، و منطقه در ۶۵۱ زیر فرمان مسلمانان رفت.',
            ps: 'نومول شوی ښار بیا په لرغونو جغرافیه‌پوهانو کې ګرځي. د خاراکس ایزیدور، په لومړۍ میلادي پېړۍ کې، زوړ نوم یې، فرا، د ختیځ د تمځایونو په منځ کې راوړي؛ پلیني سکندریه پروفتازیا پېژني؛ فراده نوم په سټیفانوس او د پوتینګر پر نقشه ژوندی پاتې کېږي. تر پنځمې میلادي پېړۍ پورې هغه ځای د ساساني سترواکۍ پر ختیځه پوله یو لوی سنګر و، او سیمه په ۶۵۱ کې د مسلمانانو تر واک لاندې راغله.',
          },
        ],
      },
      {
        heading: { en: 'A way-station, then a depot', fa: 'ایستگاهی در راه، سپس انباری', ps: 'په لاره کې تمځای، بیا ډیپو' },
        body: [
          {
            en: 'For most of its long life the citadel was not famous at all — a minor way-station on the Silk Road between Persia and India, guarding a crossing of the Farah River, its garrison watching caravans rather than empires. That quiet usefulness is the normal state of such places, and Farah kept it for two thousand years.',
            fa: 'در بیشتر عمر درازش ارگ اصلاً نامدار نبود — ایستگاهی کوچک در راه ابریشم میان فارس و هند، نگهبان گذرگاهی بر رود فراه، که پادگانش بیش از امپراتوری‌ها کاروان‌ها را می‌پایید. آن سودمندی آرام حالت عادی چنین جاهاست، و فراه آن را دو هزار سال نگه داشت.',
            ps: 'په ډېر اوږد عمر کې یې ارګ هېڅ نامتو نه و — د ورېښمو پر لاره د فارس او هند ترمنځ یو کوچنی تمځای، د فراه سیند د یوه تېرېدو ځای ساتونکی، چې ګارنیزون یې له سترواکیو زیات کاروانونه څارل. هغه ارامه ګټورتوب د داسې ځایونو عادي حالت دی، او فراه هغه دوه زره کاله وساته.',
          },
          {
            en: 'The modern chapter is shorter and harder. A guide to the citadel notes that in the 1980s the fort served as an arms depot for mujahideen fighting the Soviet occupation, and warns — without dating the warning — of unexploded ordnance around it. This page repeats that as its source gives it: a statement about the site’s recent past, not a safety judgement for today.',
            fa: 'فصل امروز کوتاه‌تر و سخت‌تر است. راهنمایی دربارهٔ ارگ یادآور می‌شود که در دههٔ ۱۹۸۰ دژ انبار سلاح مجاهدینی بود که با اشغال شوروی می‌جنگیدند، و هشدار می‌دهد — بی‌آن‌که هشدار را تاریخ بزند — از مهمات منفجرنشده در پیرامونش. این صفحه آن را همان‌گونه بازمی‌گوید که منبعش می‌دهد: گفته‌ای دربارهٔ گذشتهٔ نزدیک آن مکان، نه داوری‌ای امنیتی برای امروز.',
            ps: 'نننی څپرکی لنډ او سخت دی. د ارګ په اړه یو لارښود یادونه کوي چې په ۱۹۸۰مو کلونو کې کلا د هغو مجاهدینو د وسلو ډیپو وه چې د شوروي له اشغال سره جنګېدل، او خبرداری ورکوي — بې له دې چې خبرداری په نېټه ووهي — د هغې شاوخوا له ناچاودو وسلو څخه. دا پاڼه هغه هماغسې تکراروي لکه سرچینه یې چې ورکوي: د هغه ځای د نږدې تېر په اړه یوه وینا، نه د نن لپاره امنیتي قضاوت.',
          },
        ],
        image: {
          src: worldMedia('farah-citadel/s1.webp'),
          credit: P('Matt Peterson', 'CC0', 'https://commons.wikimedia.org/wiki/File:CitadelofAlexander2.jpg'),
          caption: {
            en: 'On top of the citadel mound at Farah: Afghan men stand on the later pavilion that crowns it, 2004.',
            fa: 'بر فراز تپهٔ ارگ فراه: مردان افغان بر عمارت بعدی‌ای ایستاده‌اند که تاج آن است، ۲۰۰۴.',
            ps: 'د فراه د ارګ پر غونډۍ: افغان سړي پر هغه وروستۍ ودانۍ ولاړ دي چې تاج یې دی، ۲۰۰۴.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Farah’s citadel is an earthen fort on the city’s edge, its walls reported 50 feet high and about a kilometre from corner to corner; occupation of the site stretches back at least 2,500 years.', fa: 'ارگ فراه دژی خاکی بر لبهٔ شهر است، دیوارهایش ۵۰ فوت بلند و از گوشه تا گوشه حدود یک کیلومتر گزارش شده‌اند؛ سکونت در آن مکان دست‌کم ۲٬۵۰۰ سال به عقب می‌رسد.', ps: 'د فراه ارګ د ښار په څنډه کې یو خاورین سنګر دی، دېوالونه یې ۵۰ فوټه لوړ او له کونج تر کونجه شاوخوا یو کیلومتر راپور شوي؛ په هغه ځای کې مېشتېدنه لږ تر لږه ۲٬۵۰۰ کاله شاته رسېږي.' },
        source: 'Farah Citadel — reference article',
      },
      {
        text: { en: 'Alexander reached Drangiana in November 330 BC; the capital Phrada was renamed Prophthasia, “Anticipation”, after the Philotas conspiracy was uncovered there.', fa: 'اسکندر در نومبر ۳۳۰ پیش از میلاد به درنگیه رسید؛ پایتخت فراده پس از آشکار شدن توطئهٔ فیلوتاس در آنجا، پروفتازیا، «پیش‌بینی»، نام گرفت.', ps: 'سکندر د ۳۳۰ له میلاد مخکې په نومبر کې درنګیه ته ورسېد؛ پلازمېنه فراده وروسته له هغه چې د فیلوتاس دسیسه هلته ښکاره شوه، پروفتازیا، «تمه»، ونومول شوه.' },
        source: 'Farah Citadel — reference article; Farah — reference article',
      },
      {
        text: { en: 'The citadel’s first builder is unknown: some claim Alexander, others Zoroastrian warriors of Darius the Great’s time (522–486 BC) — both are claims, printed as such.', fa: 'نخستین سازندهٔ ارگ ناشناخته است: برخی اسکندر را دعوا می‌کنند، دیگران جنگاوران زرتشتی روزگار داریوش بزرگ (۵۲۲–۴۸۶ پیش از میلاد) را — هر دو دعوایند، و همان‌گونه چاپ شده‌اند.', ps: 'د ارګ لومړی جوړونکی نامعلوم دی: ځینې سکندر دعوا کوي، نور د لوی داریوش (۵۲۲–۴۸۶ له میلاد مخکې) د وخت زرتشتي جنګیالي — دواړه دعواوې دي، او هماغسې چاپ شوې دي.' },
        source: 'Farah Citadel — reference article',
      },
    ],
    sources: [
      { label: 'Farah Citadel — reference article', url: 'https://en.wikipedia.org/wiki/Farah_Citadel' },
      { label: 'Farah — reference article', url: 'https://en.wikipedia.org/wiki/Farah' },
    ],
    credits: [
      'Hero photograph (the citadel mound at Farah, crowned by a later pavilion, 2004): Matt Peterson — CC0 — via Wikimedia Commons.',
      'Section photograph (on the pavilion atop the citadel mound, 2004): Matt Peterson — CC0 — via Wikimedia Commons.',
    ],
    related: ['kandahar-three-foundings', 'alexanders-bactrian-war', 'zaranj-and-yaqub'],
  },
  {
    slug: 'bamiyan-eight-sites',
    sections: [
      {
        heading: { en: 'One property, eight sites', fa: 'یک ملک، هشت محوطه', ps: 'یو ملک، اته ځایونه' },
        body: [
          {
            en: 'Bamiyan’s World Heritage is not one ruin but eight. When UNESCO inscribed the Cultural Landscape and Archaeological Remains of the Bamiyan Valley in 2003 — and placed it on the List of World Heritage in Danger the same year — it registered a single serial property: a band of sites strung along the valley, on the ground about 9.3 kilometres east to west, that together tell the valley’s Buddhist centuries.',
            fa: 'میراث جهانی بامیان یک ویرانه نیست، هشت محوطه است. وقتی یونسکو در ۲۰۰۳ چشم‌انداز فرهنگی و بازمانده‌های باستان‌شناختی درهٔ بامیان را ثبت کرد — و همان سال در فهرست میراث جهانی در خطر گذاشت — یک ملک زنجیره‌ای واحد را ثبت کرد: نواری از محوطه‌ها در امتداد دره، بر زمین حدود ۹٫۳ کیلومتر از شرق تا غرب، که با هم سده‌های بودایی دره را روایت می‌کنند.',
            ps: 'د بامیان نړیوال میراث یوه کنډواله نه ده، اته ځایونه دي. کله چې یونسکو په ۲۰۰۳ کې د بامیان وادي کلتوري منظره او لرغوني پاتې شوني ثبت کړل — او هماغه کال یې د خطر نړیوال میراث په لېست کې کېښودل — یو واحد زنځیري ملک یې ثبت کړ: د وادي په اوږدو کې د ځایونو یوه پټۍ، پر ځمکه شاوخوا ۹٫۳ کیلومتره له ختیځ تر لوېدیځ، چې یو ځای د وادي بودایي پېړۍ بیانوي.',
          },
          {
            en: 'The eight component parts are the two great Buddha niches in the cliff, the caves around them, the Kakrak valley, the Qoul-i Akram and Qoul-i Jeshm valleys, the Kalai Ghamai caves, the fortress of Shahr-e Gholghola, and the fortifications of Qala-e Kaphari and Shahr-e Zuhak. Most of the property’s fabric is Buddhist — stupas, monasteries, cave chapels — with Islamic-period fortresses standing in the same landscape, layers of one valley.',
            fa: 'هشت بخش تشکیل‌دهنده عبارت‌اند از دو طاقچهٔ بزرگ بودا در صخره، غارهای گرد آن‌ها، درهٔ ککرک، دره‌های قول اکرم و قول جشم، غارهای قلعهٔ غمی، دژ شهر غلغله، و استحکامات قلعهٔ کفری و شهر ضحاک. بیشتر سازهٔ این ملک بودایی است — استوپاها، صومعه‌ها، نمازخانه‌های غاری — و دژهای دورهٔ اسلامی در همان چشم‌انداز ایستاده‌اند، لایه‌های یک دره.',
            ps: 'اته جوړوونکې برخې دا دي: په ډبره کې د بودا دوه لویې طاقچې، د هغو چاپېر غارونه، د ککرک وادي، د قول اکرم او قول جشم وادۍ، د قلعه غمي غارونه، د شهر غلغله کلا، او د قلعه کفري او شهر ضحاک استحکامات. د دې ملک ډېر جوړښت بودایي دی — سټوپاګانې، صومعې، غاري عبادتځایونه — او اسلامي دورې کلاوې په هماغه منظره کې ولاړې دي، د یوې وادي طبقات.',
          },
        ],
      },
      {
        heading: { en: 'The city of screams', fa: 'شهر فریادها', ps: 'د چیغو ښار' },
        body: [
          {
            en: 'The fortress-city on the hill south of the river is Shahr-e Gholghola — in local tradition, the City of Screams. UNESCO’s own account is careful and narrower: an original Islamic settlement, a fortress whose standing fabric it dates to the 6th–10th centuries, described as the most representative example of an Islamic town on a hilltop in the valley. What the hill certainly held was a fortified town commanding the valley floor.',
            fa: 'شهر-دژ بر تپهٔ جنوب رود، شهر غلغله است — در روایت محلی، شهر فریادها. روایت خود یونسکو دقیق‌تر و محدودتر است: نشیمنی اصیل اسلامی، دژی که سازهٔ برجایش را از سده‌های ۶ تا ۱۰ می‌داند، و آن را نماینده‌ترین نمونهٔ شهر اسلامی بر فراز تپه در دره می‌خواند. آنچه تپه یقیناً داشت، شهری استحکام‌یافته بود که بر کف دره فرمان می‌راند.',
            ps: 'د سیند سویل ته پر غونډۍ کلا-ښار شهر غلغله دی — په سیمه‌ییز روایت کې، د چیغو ښار. د یونسکو خپل روایت کره او محدود دی: یو اصلي اسلامي مېشتځای، یوه کلا چې ولاړ جوړښت یې له ۶ تر ۱۰ پېړۍ بولي، او هغه په وادي کې پر غونډۍ د اسلامي ښار تر ټولو استازی مثال ګڼي. هغه څه چې غونډۍ یقیناً درلودل، یو استحکام لرونکی ښار و چې د وادي پر پوړ یې واک درلود.',
          },
          {
            en: 'The name and the fall belong to the valley’s memory, and this page prints them as exactly that. Local tradition says the city took its name from the screams of its people in the Mongol catastrophe of 1221, when Bamiyan was destroyed in revenge for the death of Genghis Khan’s grandson. The chronicler Ibn al-Athir records the demolition of Bamiyan in that campaign; the massacre story attached to this hill is the tradition the valley itself keeps — told here as tradition, not as a UNESCO finding.',
            fa: 'نام و سقوط از آن حافظهٔ دره است، و این صفحه آن‌ها را دقیقاً همان‌گونه چاپ می‌کند. روایت محلی می‌گوید شهر نامش را از فریادهای مردمانش در فاجعهٔ مغول در ۱۲۲۱ گرفت، وقتی بامیان در انتقام مرگ نوهٔ چنگیزخان ویران شد. مورخ ابن‌اثیر ویرانی بامیان را در آن لشکرکشی ثبت کرده است؛ داستان کشتارِ پیوسته به این تپه روایتی است که خود دره نگهش می‌دارد — اینجا چون روایت گفته می‌شود، نه چون یافتهٔ یونسکو.',
            ps: 'نوم او سقوط د وادي له حافظې څخه دي، او دا پاڼه یې دقیقاً هماغسې چاپوي. سیمه‌ییز روایت وايي ښار خپل نوم د مغولو په ۱۲۲۱ ناورین کې د خپلو خلکو له چیغو واخیست، کله چې بامیان د چنګیز خان د لمسي د مرګ په غچ کې وران شو. تاریخ لیکونکي ابن الاثیر په هغه لښکرکښۍ کې د بامیان ورانونه ثبت کړي؛ له دې غونډۍ سره تړلې د وژنې کیسه هغه روایت دی چې پخپله وادي یې ساتي — دلته د روایت په توګه ویل کېږي، نه د یونسکو د موندنې په توګه.',
          },
        ],
        image: {
          src: worldMedia('bamiyan-eight-sites/s1.webp'),
          credit: P('WilliamEHenry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Shahr-e-Gholghola.jpg'),
          caption: {
            en: 'Shahr-e Gholghola from across the valley — the fortress hill of the City of Screams.',
            fa: 'شهر غلغله از آن سوی دره — تپهٔ دژ شهر فریادها.',
            ps: 'د وادي له بلې غاړې شهر غلغله — د چیغو ښار د کلا غونډۍ.',
          },
        },
      },
      {
        heading: { en: 'What guards it now', fa: 'اکنون چه از آن نگهبانی می‌کند', ps: 'اوس یې څه ساتي' },
        body: [
          {
            en: 'At inscription the property was already wounded: UNESCO recorded a fragile state of conservation from war, neglect and looting, with dynamite fishing and new construction pressing on the landscape. The Danger listing was the alarm bell — it stays on that list today, which is less an insult than an instrument: danger status is what unlocks the world’s conservation missions.',
            fa: 'هنگام ثبت، این ملک از پیش زخمی بود: یونسکو وضعیت شکنندهٔ حفاظت را از جنگ، بی‌توجهی و غارت ثبت کرد، و ماهی‌گیری با دینامیت و ساخت‌وساز تازه بر چشم‌انداز فشار می‌آورد. فهرست خطر زنگ هشدار بود — امروز هم بر همان فهرست است، که کمتر توهین است و بیشتر ابزار: وضعیت خطر همان است که مأموریت‌های حفاظتی جهان را باز می‌کند.',
            ps: 'د ثبت په وخت کې دا ملک له مخکې ټپي و: یونسکو له جنګ، غفلت او لوټ څخه د ساتنې نازک حالت ثبت کړ، او په ډینامیټ کب نیونه او نوې ودانیو پر منظره فشار راوړ. د خطر لېست د خبرداري زنګ و — نن هم پر هماغه لېست دی، چې له سپکاوي لږ او له وسلې ډېر دی: د خطر حالت هماغه دی چې د نړۍ ساتنیزې مأموریتونه پرانېزي.',
          },
          {
            en: 'The work continues in Afghan hands. In 2023 a technical training mission — ICOMOS, ICCROM and the UNESCO field office, drawing on Iraqi expertise in post-conflict heritage — trained local specialists at Bamiyan itself. Eight sites, one valley: the listing’s promise was that the valley would be read whole, and slowly, stone by stone, it is.',
            fa: 'کار در دست‌های افغان ادامه دارد. در ۲۰۲۳ یک مأموریت آموزشی فنی — ایکوموس، ایکروم و دفتر میدانی یونسکو، با بهره از تجربهٔ عراق در میراث پساجنگ — متخصصان محلی را در خود بامیان آموزش داد. هشت محوطه، یک دره: وعدهٔ ثبت این بود که دره یکجا خوانده شود، و آرام‌آرام، سنگ به سنگ، چنان می‌شود.',
            ps: 'کار په افغان لاسونو کې دوام لري. په ۲۰۲۳ کې یوه فني روزنیزه مأموریت — ایکوموس، ایکروم او د یونسکو میداني دفتر، د جګړې وروسته میراث کې د عراق له تجربې په ګټې — په پخپله بامیان کې سیمه‌ییز متخصصان وروزل. اته ځایونه، یوه وادي: د ثبت ژمنه دا وه چې وادي به ټوله ولوستل شي، او ورو ورو، ډبره په ډبره، هماغسې کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Bamiyan Valley property was inscribed on the World Heritage List in 2003 and placed on the Danger List in the same year.',
          fa: 'ملک درهٔ بامیان در ۲۰۰۳ در فهرست میراث جهانی ثبت شد و همان سال در فهرست خطر قرار گرفت.',
          ps: 'د بامیان وادي ملک په ۲۰۰۳ کې د نړیوال میراث په لېست کې ثبت شو او هماغه کال د خطر په لېست کې کېښودل شو.',
        },
        source: 'UNESCO World Heritage List 208',
      },
      {
        text: {
          en: 'Its eight component parts lie in a band about 9.3 km east–west along the valley.',
          fa: 'هشت بخش آن در نواری حدود ۹٫۳ کیلومتر از شرق تا غرب در امتداد دره قرار دارند.',
          ps: 'اته برخې یې د وادي په اوږدو کې شاوخوا ۹٫۳ کیلومتره له ختیځ تر لوېدیځ په یوه پټۍ کې پرتې دي.',
        },
        source: 'UNESCO listing 208 (map data)',
      },
      {
        text: {
          en: 'UNESCO dates Shahr-e Gholghola’s standing fabric to the 6th–10th centuries and calls it the valley’s most representative hilltop Islamic town.',
          fa: 'یونسکو سازهٔ برجای شهر غلغله را از سده‌های ۶ تا ۱۰ می‌داند و آن را نماینده‌ترین شهر اسلامی فراز تپهٔ دره می‌خواند.',
          ps: 'یونسکو د شهر غلغله ولاړ جوړښت له ۶ تر ۱۰ پېړۍ بولي او هغه د وادي پر غونډۍ تر ټولو استازی اسلامي ښار ګڼي.',
        },
        source: 'UNESCO listing 208',
      },
    ],
    sources: [
      { label: 'UNESCO — Cultural Landscape and Archaeological Remains of the Bamiyan Valley (listing 208)', url: 'https://whc.unesco.org/en/list/208/' },
      { label: 'UNESCO — technical training mission at Bamiyan, 2023', url: 'https://whc.unesco.org/en/news/2569' },
    ],
    credits: [
      'Hero photograph (Shahr-e Gholghola, the City of Screams, above Bamiyan): Tracy Hunter — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (Shahr-e Gholghola across the valley): WilliamEHenry — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['bamiyan', 'bamiyan-cave-murals', 'dragon-valley'],
  },
  {
    slug: 'gazurgah',
    sections: [
      {
        heading: { en: 'The tomb of the Helper', fa: 'آرامگاه یاری‌رسان', ps: 'د مرستندوی مقبره' },
        body: [
          {
            en: 'A few kilometres north-east of Herat’s old city, behind its walls and gardens, lies the tomb of Khwaja Abdullah Ansari (1006–1088) — the Pir of Herat, Sufi master and author of the Munajat, the Intimate Prayers counted among the masterpieces of Persian literature. Herat calls him its patron saint; the shrine village that grew around his grave took its name, Gazurgah, from the fullers — the cloth-bleachers, gazur — who once worked there.',
            fa: 'چند کیلومتر شمال‌شرق شهر کهنهٔ هرات، پشت دیوارها و باغ‌هایش، آرامگاه خواجه عبدالله انصاری (۱۰۰۶–۱۰۸۸) است — پیر هرات، استاد صوفی و نویسندهٔ مناجات، نمازهای صمیمانه‌ای که از شاهکارهای ادبیات فارسی شمرده می‌شوند. هرات او را ولیّ حامی خود می‌خواند؛ روستای زیارتی که گرد قبرش رویید نامش، گازرگاه، را از گازران — سفیدکاران پارچه — گرفت که روزگاری آنجا کار می‌کردند.',
            ps: 'د هرات زاړه ښار څو کیلومتره شمال ختیځ ته، د دېوالونو او باغونو شاته، د خواجه عبدالله انصاري (۱۰۰۶–۱۰۸۸) مقبره ده — د هرات پیر، صوفي استاد او د مناجات لیکوال، هغه نږدې دعاګانې چې د فارسي ادب له شاهکارونو شمېرل کېږي. هرات هغه خپل ساتونکی ولي بولي؛ هغه زیارت کلی چې د هغه قبر په چاپېر راوټوکېد خپل نوم، ګازرګاه، له ګازرانو — ټوکر سپینوونکو — واخیست چې یو وخت یې هلته کار کاوه.',
          },
          {
            en: 'Ansari’s tomb is the heart of a working complex, not a museum piece: shrine, mosque, the madrasa and khanqah of Sultan Husayn Bayqara beside it, and the graves of Heratis who have asked for five centuries to lie near the saint. The Aga Khan Trust for Culture, which restored the complex, counts it among Afghanistan’s most important historic Islamic monuments — and its busiest pilgrimage site.',
            fa: 'آرامگاه انصاری قلب یک مجموعهٔ زنده است، نه شیء موزه‌ای: زیارت، مسجد، مدرسه و خانقاه سلطان حسین بایقرا در کنارش، و قبرهای هراتیانی که پنج سده است خواسته‌اند نزدیک ولیّ بخوابند. بنیاد فرهنگی آقاخان، که این مجموعه را بازسازی کرد، آن را از مهم‌ترین بناهای تاریخی اسلامی افغانستان می‌شمارد — و شلوغ‌ترین زیارتگاهش.',
            ps: 'د انصاري مقبره د یوې ژوندۍ ټولګې زړه دی، نه د موزیم شی: زیارت، جومات، تر څنګ یې د سلطان حسین بایقرا مدرسه او خانقاه، او د هغو هراتیانو قبرونه چې پنځه پېړۍ یې غوښتي د ولي تر څنګ ویده شي. د آغا خان کلتوري بنسټ، چې دا ټولګه یې بیا ورغوله، هغه د افغانستان له مهمو تاریخي اسلامي ودانیو شمېري — او تر ټولو ګڼ زیارتځای یې.',
          },
        ],
      },
      {
        heading: { en: 'Seven pens', fa: 'هفت قلم', ps: 'اوه قلمونه' },
        body: [
          {
            en: 'Gazurgah’s painted gateway carries a second name: Haft Qalam, the Seven Pens. The name is explained by the calligraphers said to have worked on the portal’s inscriptions — Mir Ali, Sultan Ali Mashhadi, Zayn al-Din Mahmud, Kamal al-Din Behzad, Shah Muzaffar, Jamshid and Mawlana Jamal al-Din Muhammad, the summit of Timurid Herat’s art of the pen gathered on one gate. The explanation is tradition’s, and it is printed here as the explanation Herat gives, not as a document.',
            fa: 'دروازهٔ نقاشی‌شدهٔ گازرگاه نام دومی دارد: هفت قلم. این نام با خوشنویسانی توضیح داده می‌شود که گفته می‌شود بر کتیبه‌های دروازه کار کردند — میرعلی، سلطان‌علی مشهدی، زین‌الدین محمود، کمال‌الدین بهزاد، شاه مظفر، جمشید و مولانا جمال‌الدین محمد؛ قلهٔ هنر قلم هرات تیموری گرد یک دروازه. این توضیح از آن روایت است، و اینجا همان‌گونه چاپ می‌شود که هرات می‌گوید، نه چون سند.',
            ps: 'د ګازرګاه انځور شوې دروازه دویم نوم لري: هفت قلم، اوه قلمونه. دا نوم په هغو خطاطانو تشریح کېږي چې ویل کېږي د دروازې په کتیبو یې کار کړی — میر علي، سلطان علي مشهدي، زین الدین محمود، کمال الدین بهزاد، شاه مظفر، جمشید او مولانا جمال الدین محمد؛ د تیموري هرات د قلم هنر څوکه پر یوې دروازې راټوله. دا تشریح د روایت ده، او دلته هماغسې چاپېږي چې هرات یې وايي، نه د سند په توګه.',
          },
          {
            en: 'The Timurid layer is documented more firmly in stone. In 1425 Shah Rukh commissioned the shrine’s enclosure wall and gateway, with a carved marble column set into the portal; a generation later Gawhar Shad raised the marble platform over Ansari’s grave, its floral carving attributed to the school of Behzad. The Aga Khan Trust’s restoration record describes both works — the shrine Herat’s golden age built around its saint.',
            fa: 'لایهٔ تیموری در سنگ استوارتر ثبت شده است. در ۱۴۲۵ شاهرخ دیوار و دروازهٔ زیارت را سفارش داد، با ستونی از مرمر کنده‌کاری‌شده در دروازه؛ یک نسل بعد گوهرشاد سکوی مرمرین بر قبر انصاری را برافراشت، که گل‌کاری‌اش به مکتب بهزاد نسبت داده می‌شود. سند بازسازی بنیاد آقاخان هر دو کار را شرح می‌دهد — زیارتی که عصر طلایی هرات گرد ولیّ‌اش ساخت.',
            ps: 'تیموري طبقه په ډبره کې ټینګه ثبت ده. په ۱۴۲۵ کې شاهرخ د زیارت دیوال او دروازه جوړه کړه، په دروازه کې د مرمرو یو کندل شوی ستن؛ یو نسل وروسته ګوهرشاد د انصاري پر قبر د مرمرو چوتره پورته کړه، چې ګل کاري یې د بهزاد مکتب ته منسوبېږي. د آغا خان بنسټ د بیارغونې سند دواړه کارونه بیانوي — هغه زیارت چې د هرات زرین پېر د خپل ولي په چاپېر جوړ کړ.',
          },
        ],
      },
      {
        heading: { en: 'A living shrine', fa: 'زیارتی زنده', ps: 'یو ژوندی زیارت' },
        body: [
          {
            en: 'Gazurgah never closed. Guidebooks describe worshippers gathering on Thursday evenings and Fridays, the courtyard filling as it has for centuries; the complex underwent conservation completed in 2023 under a UNESCO national project. In a library of ruins, this is the other kind of monument — one that survived by being used every week of its nine hundred years.',
            fa: 'گازرگاه هرگز بسته نشد. راهنماهای سفر گردآمدن نیایشگران را در شام‌های پنجشنبه و جمعه‌ها وصف می‌کنند، و صحن همان‌گونه پر می‌شود که سده‌هاست؛ این مجموعه بازسازی‌ای را پشت سر گذاشت که در ۲۰۲۳ زیر یک پروژهٔ ملی یونسکو کامل شد. در کتابخانه‌ای از ویرانه‌ها، این گونهٔ دیگر بناست — بنایی که با نهصد سال استفادهٔ هر هفته زنده ماند.',
            ps: 'ګازرګاه هېڅکله نه دی تړل شوی. سفر لارښودونه د پنجشنبې ماښامونو او جمعو د عبادت کوونکو راټولېدل بیانوي، او انګړ هماغسې ډکېږي لکه پېړۍ پېړۍ؛ دې ټولګې هغه ساتنه بشپړه کړه چې په ۲۰۲۳ کې د یونسکو تر یوې ملي پروژې لاندې پوره شوه. د کنډوالو په کتابتون کې، دا د ودانۍ بل ډول دی — هغه چې په نهو سوو کلونو کې د هرې اونۍ په کارونې ژوندی پاتې شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Abdullah Ansari (1006–1088) wrote the Munajat, counted among the masterpieces of Persian literature.',
          fa: 'عبدالله انصاری (۱۰۰۶–۱۰۸۸) مناجات را نوشت که از شاهکارهای ادبیات فارسی شمرده می‌شود.',
          ps: 'عبدالله انصاري (۱۰۰۶–۱۰۸۸) مناجات ولیکه چې د فارسي ادب له شاهکارونو شمېرل کېږي.',
        },
        source: 'Encyclopaedia Iranica — ANSĀRĪ, ʿABDALLĀH',
      },
      {
        text: {
          en: 'Shah Rukh commissioned Gazurgah’s enclosure wall and gateway in 1425.',
          fa: 'شاهرخ در ۱۴۲۵ دیوار و دروازهٔ گازرگاه را سفارش داد.',
          ps: 'شاهرخ په ۱۴۲۵ کې د ګازرګاه دیوال او دروازه جوړه کړه.',
        },
        source: 'Aga Khan Trust for Culture — Gazurgah shrine complex',
      },
      {
        text: {
          en: 'The Aga Khan Trust counts Gazurgah among Afghanistan’s most important historic Islamic monuments and its busiest pilgrimage sites.',
          fa: 'بنیاد آقاخان گازرگاه را از مهم‌ترین بناهای تاریخی اسلامی افغانستان و شلوغ‌ترین زیارتگاه‌هایش می‌شمارد.',
          ps: 'د آغا خان بنسټ ګازرګاه د افغانستان له مهمو تاریخي اسلامي ودانیو او تر ټولو ګڼو زیارتځایونو شمېري.',
        },
        source: 'Aga Khan Trust for Culture',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ANSĀRĪ, ʿABDALLĀH', url: 'https://www.iranicaonline.org/articles/abdallah-al-ansari/' },
      { label: 'Aga Khan Trust for Culture — Gazurgah shrine complex' },
      { label: 'Lonely Planet — Afghanistan (Gazurgah entry)' },
    ],
    credits: [
      'Hero photograph (the Gazurgah shrine complex, 1962): František Řiháček — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Card photograph (the entrance portal of the Ansari shrine): Sven Dirks — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['abdullah-ansari', 'jami-of-herat', 'timurid-herat-gawhar-shad'],
  },
  {
    slug: 'yu-aw-synagogue',
    sections: [
      {
        heading: { en: 'A room that kept the Sabbath', fa: 'اتاقی که سبت را نگه داشت', ps: 'یوه کوټه چې سبت یې وساته' },
        body: [
          {
            en: 'In Herat’s old city, down the lanes of the Momanda quarter, stands a small two-storey synagogue: the Yu Aw, named for the man who built it in the late 19th century. Inside, four decorated columns hold up a painted ceiling; Hebrew inscriptions mark the walls; upstairs a balcony behind a grill — probably, the Afghanistan Analysts Network writes, where the women sat — looks down on the prayer hall, the reader’s platform at its centre and the ark holding the Torah scrolls.',
            fa: 'در شهر کهنهٔ هرات، در کوچه‌های محلهٔ مومنده، کنیسه‌ای کوچک و دوطبقه ایستاده است: یو آو، نام‌گرفته از مردی که در اواخر سدهٔ ۱۹ آن را ساخت. درونش، چهار ستون آراسته سقفی نقاشی‌شده را نگه می‌دارند؛ کتیبه‌های عبری دیوارها را نشانه زده‌اند؛ بالا بالکنی پشت شبکه — که شبکهٔ تحلیلگران افغانستان می‌نویسد احتمالاً جای نشستن زنان بود — بر تالار نیایش می‌نگرد، با سکوی قاری در مرکزش و صندوقی که طومارهای تورات را نگه می‌دارد.',
            ps: 'د هرات په زاړه ښار کې، د مومنده محلې په کوڅو کې، یوه کوچنۍ دوه پوړیزه کنیسه ولاړه ده: یو آو، د هغه سړي په نوم چې د ۱۹ پېړۍ په وروستیو کې یې جوړه کړه. دننه، څلور سینګار شوي ستنې یو انځور شوی چت نیسي؛ عبري کتیبې دېوالونه په نښه کوي؛ پورته یوه بالکن د جالۍ شاته — چې د افغانستان تحلیلګرانو شبکه لیکي ښايي د ښځو د ناستې ځای و — د عبادت پر تالار ګوري، په منځ کې یې د لوستونکي چوتره او هغه صندوق چې د تورات طومارونه ساتي.',
          },
          {
            en: 'Nothing about the building shouts. That is the point the restoration teams made when they documented it: a working neighbourhood synagogue of mud-brick and painted plaster, built by a Herati Jewish family for a Herati Jewish congregation, in a city where Jews had lived, traded and been buried for centuries.',
            fa: 'هیچ چیز این بنا فریاد نمی‌زند. همین نکته‌ای است که گروه‌های بازسازی هنگام مستندسازی‌اش گفتند: کنیسه‌ای محله‌ای و کاربردی از خشت و گچ نقاشی‌شده، ساختهٔ یک خانوادهٔ یهودی هراتی برای جماعتی یهودی هراتی، در شهری که یهودیان سده‌ها در آن زیسته، دادوستد کرده و دفن شده بودند.',
            ps: 'دې ودانۍ کې هېڅ شی چیغې نه وهي. همدا هغه ټکی دی چې د بیارغونې ډلو د هغې د مستندولو پر مهال وکړ: له خټو او انځور شوي پلستر څخه یوه ګاونډي کارېدونکې کنیسه، د یوه هراتي یهودي کورنۍ له خوا د یوه هراتي یهودي جماعت لپاره جوړه شوې، په هغه ښار کې چې یهودیانو په کې پېړۍ پېړۍ ژوند، سوداګري کړې او ښخ شوي وو.',
          },
        ],
      },
      {
        heading: { en: 'Herat’s Jewish centuries', fa: 'سده‌های یهودی هرات', ps: 'د هرات یهودي پېړۍ' },
        body: [
          {
            en: 'The community the synagogue served was old and, by the 1940s, still substantial: the Afghanistan Analysts Network counts some 280 Jewish families in Herat in the late 1940s, served by four synagogues, a ritual bath and a cemetery whose older stones are inscribed in Hebrew. Herat’s Jews were merchants and craftsmen of the old city — neighbours in the full sense, woven into its quarters and its trades.',
            fa: 'جامعه‌ای که کنیسه خدمتش می‌کرد کهن بود و تا دههٔ ۱۹۴۰ هنوز چشمگیر: شبکهٔ تحلیلگران افغانستان حدود ۲۸۰ خانوادهٔ یهودی را در هراتِ اواخر دههٔ ۱۹۴۰ می‌شمارد، با چهار کنیسه، یک حمام آیینی و گورستانی که سنگ‌های کهن‌ترش به عبری کنده شده‌اند. یهودیان هرات بازرگانان و پیشه‌وران شهر کهنه بودند — همسایگان به معنای کامل، تافته در محله‌ها و پیشه‌هایش.',
            ps: 'هغه ټولنه چې کنیسې یې خدمت کاوه زړه وه او تر ۱۹۴۰ کلونو لا هم د پام وړ: د افغانستان تحلیلګرانو شبکه د ۱۹۴۰ کلونو په وروستیو کې په هرات کې شاوخوا ۲۸۰ یهودي کورنۍ شمېري، په څلورو کنیسو، یوه اییني حمام او یوه هدیره سره چې زړې ډبرې یې په عبري کندل شوې دي. د هرات یهودیان د زاړه ښار سوداګر او کسبګر وو — په بشپړ معنا ګاونډیان، په محلو او کسبونو کې یې اوبدل شوي.',
          },
          {
            en: 'Then, within a generation, they were gone — to Israel, to America, to memory. Afghanistan’s last self-described Jew, Kabul’s Zablon Simintov, held out alone for years and finally left in 2021. What remains in Herat is the built record: the cemetery, the bath, and this one synagogue, kept standing in an emptying quarter.',
            fa: 'سپس، در یک نسل، رفتند — به اسرائیل، به آمریکا، به خاطره. آخرین یهودی خودخواندهٔ افغانستان، زابلون سیمینتوف کابلی، سال‌ها تنها ماند و سرانجام در ۲۰۲۱ رفت. آنچه در هرات مانده سابقهٔ ساخته‌شده است: گورستان، حمام، و همین یک کنیسه، که در محله‌ای خالی‌شونده برپا نگه داشته شده است.',
            ps: 'بیا، په یوه نسل کې، هغوی لاړل — اسراییلو ته، امریکا ته، حافظې ته. د افغانستان وروستی ځان بلونکی یهودي، د کابل زابلون سیمینتوف، کلونه یوازې پاتې شو او په پای کې په ۲۰۲۱ کې لاړ. هغه څه چې په هرات کې پاتې دي جوړ شوی رېکارډ دی: هدیره، حمام، او همدا یوه کنیسه، په یوه خالي کېدونکې محله کې ولاړه ساتل شوې.',
          },
        ],
      },
      {
        heading: { en: 'Guarded by a neighbour', fa: 'نگهبانی یک همسایه', ps: 'د یوه ګاونډي ساتنه' },
        body: [
          {
            en: 'The synagogue’s keeper is a Muslim Herati, Amir Dado Shah Mohammad, who inherited the duty from his father and told the Afghanistan Analysts Network: «We are all brothers. They are Afghans like us.» The building needed him: floodwater damaged it in 2017. In 2022–23 it was restored with Aga Khan Trust for Culture and Heritage Foundation support, and in 2023 its doors reopened — not to a congregation, for there is none left in Herat, but to the city whose history it carries.',
            fa: 'نگهبان کنیسه یک هراتی مسلمان است، امیردادو شاه محمد، که این وظیفه را از پدرش به ارث برد و به شبکهٔ تحلیلگران افغانستان گفت: «همهٔ ما برادریم. آن‌ها افغان‌اند مثل ما.» بنا به او نیاز داشت: سیلاب در ۲۰۱۷ به آن آسیب زد. در ۲۰۲۲–۲۳ با پشتیبانی بنیاد فرهنگی آقاخان و بنیاد میراث بازسازی شد، و در ۲۰۲۳ درهایش دوباره باز شد — نه بر جماعتی، که دیگر در هرات نمانده است، بلکه بر شهری که تاریخش را بر دوش می‌کشد.',
            ps: 'د کنیسې ساتونکی یو مسلمان هراتي دی، امیردادو شاه محمد، چې دا دنده یې له خپل پلار څخه په میراث واخیسته او د افغانستان تحلیلګرانو شبکې ته یې وویل: «موږ ټول وروڼه یو. هغوی زموږ په څېر افغانان دي.» ودانۍ هغه ته اړتیا درلوده: په ۲۰۱۷ کې سیلاب هغه زیانمنه کړه. په ۲۰۲۲–۲۳ کې د آغا خان کلتوري بنسټ او میراث بنسټ په ملاتړ ورغول شوه، او په ۲۰۲۳ کې یې دروازې بیا پرانستل شوې — نه یو جماعت ته، چې په هرات کې نور پاتې نه دی، بلکې هغه ښار ته چې تاریخ یې پر اوږو وړي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Yu Aw synagogue was built in the late 19th century and named for its builder, Yu Aw.',
          fa: 'کنیسهٔ یو آو در اواخر سدهٔ ۱۹ ساخته شد و به نام سازنده‌اش، یو آو، نام گرفت.',
          ps: 'د یو آو کنیسه د ۱۹ پېړۍ په وروستیو کې جوړه شوه او د جوړوونکي، یو آو، په نوم ونومول شوه.',
        },
        source: 'Global Afghan Community — Yu Aw Synagogue',
      },
      {
        text: {
          en: 'In the late 1940s Herat held some 280 Jewish families, four synagogues, a ritual bath and a cemetery.',
          fa: 'در اواخر دههٔ ۱۹۴۰ هرات حدود ۲۸۰ خانوادهٔ یهودی، چهار کنیسه، یک حمام آیینی و یک گورستان داشت.',
          ps: 'د ۱۹۴۰ کلونو په وروستیو کې هرات شاوخوا ۲۸۰ یهودي کورنۍ، څلور کنیسې، یو اییني حمام او یوه هدیره درلوده.',
        },
        source: 'Afghanistan Analysts Network — The Last Jews of Herat and Kabul (2022)',
      },
      {
        text: {
          en: 'The synagogue was restored with Aga Khan Trust support and reopened in 2023.',
          fa: 'کنیسه با پشتیبانی بنیاد آقاخان بازسازی شد و در ۲۰۲۳ دوباره گشوده شد.',
          ps: 'کنیسه د آغا خان بنسټ په ملاتړ ورغول شوه او په ۲۰۲۳ کې بیا پرانستل شوه.',
        },
        source: 'The Art Newspaper (2023); Global Afghan Community',
      },
    ],
    sources: [
      { label: 'Afghanistan Analysts Network — The Last Jews of Herat and Kabul', url: 'https://www.afghanistan-analysts.org/en/reports/context-culture/the-last-jews-of-herat-and-kabul/' },
      { label: 'The Art Newspaper — Herat’s Yu Aw synagogue restoration (2023)' },
      { label: 'Global Afghan Community — Yu Aw Synagogue', url: 'https://globalafghancommunity.org/yu-aw-synagogue/' },
    ],
    credits: [
      'Hero photograph (Herat’s Jewish cemetery — no licence-free photograph of the synagogue itself could be verified): Hariva — Public domain — via Wikimedia Commons.',
    ],
    related: ['herat-citadel', 'herat-friday-mosque', 'herat-glassblowing'],
  },
  {
    slug: 'pul-e-malan',
    sections: [
      {
        heading: { en: 'The bridge south of Herat', fa: 'پل جنوب هرات', ps: 'د هرات سویل پل' },
        body: [
          {
            en: 'South of Herat, where the old road to Kandahar crosses the Hari Rud, a long brick bridge walks the river on pointed arches: Pul-e Malan. The published guidebook record dates it to the early 12th century, in the Seljuk period — a working bridge of baked brick that has carried the Herat road for the better part of nine centuries, through every empire that taxed the crossing.',
            fa: 'جنوب هرات، جایی که راه کهن قندهار از هری‌رود می‌گذرد، پلی دراز از خشت بر طاق‌های نوک‌تیز رود را قدم می‌زند: پل مالان. سابقهٔ منتشرشدهٔ راهنماها آن را از اوایل سدهٔ ۱۲، در دورهٔ سلجوقی، می‌داند — پلی کاربردی از خشت پخته که نزدیک نه سده راه هرات را برده است، از میان هر امپراتوری که از این گذرگاه باج گرفت.',
            ps: 'د هرات سویل ته، چیرته چې د کندهار زوړ سړک له هریرود څخه تېرېږي، یو اوږد خښتین پل پر تېرو طاقونو سیند ګام اخلي: پول مالان. د لارښودونو خپور شوی رېکارډ هغه د ۱۲ پېړۍ له پیل، سلجوقي دورې، بولي — د پخو خښتو یو کارېدونکی پل چې نږدې نهه پېړۍ یې د هرات سړک وړی دی، د هرې هغې سترواکۍ له منځه چې له دې تېرېدو یې باج اخیستی.',
          },
          {
            en: 'It is not a ruin. Traffic still crosses it, families picnic in its shade, and the river it spans — rising in the central mountains and dying in the Turkmen desert — is the same Hari Rud that waters Herat’s gardens. Bridges that stay useful get rebuilt rather than revered, and Pul-e Malan’s fabric is exactly that: a palimpsest in brick.',
            fa: 'ویرانه نیست. آمدوشد هنوز از آن می‌گذرد، خانواده‌ها در سایه‌اش پیک‌نیک می‌کنند، و رودی که بر آن پل می‌زند — برخاسته از کوه‌های مرکزی و مرده در بیابان ترکمن — همان هری‌رودی است که باغ‌های هرات را سیراب می‌کند. پل‌هایی که سودمند می‌مانند بازسازی می‌شوند نه پرستش، و سازهٔ پل مالان دقیقاً همان است: پالیمپسستی از خشت.',
            ps: 'کنډواله نه دی. تګ راتګ لا هم پرې تېرېږي، کورنۍ یې په سیوري کې مېله کوي، او هغه سیند چې پرې پل ږدي — له مرکزي غرونو راپورته شوی او په ترکمن دښته کې مړ شوی — هماغه هریرود دی چې د هرات باغونه خړوبوي. هغه پلونه چې ګټور پاتې کېږي بیا جوړېږي نه نمانځل کېږي، او د پول مالان جوړښت دقیقاً هماغه دی: له خښتو یو پالیمپسست.',
          },
        ],
      },
      {
        heading: { en: 'Twenty-two arches', fa: 'بیست‌ودو طاق', ps: 'دوه ویشت طاقونه' },
        body: [
          {
            en: 'The Society for the Preservation of Afghanistan’s Cultural Heritage surveyed the bridge in 2000 and counted 22 spans, with triangular cutwaters against the current and watchtowers standing at the eastern end. The same survey is honest about the fabric: the bridge had already been rebuilt many times before the surveyors came. What a traveller photographs today is less a single Seljuk object than nine centuries of repairs holding one line across the river.',
            fa: 'انجمن حفاظت از میراث فرهنگی افغانستان در ۲۰۰۰ این پل را نقشه‌برداری کرد و ۲۲ دهانه شمرد، با آب‌برهای سه‌گوش در برابر جریان و برج‌های دیده‌بانی در انتهای شرقی. همان نقشه‌برداری دربارهٔ سازه راستگوست: پل پیش از آمدن نقشه‌برداران بارها بازسازی شده بود. آنچه مسافر امروز عکس می‌گیرد کمتر یک شیء واحد سلجوقی است و بیشتر نه سده تعمیر است که یک خط را بر رود نگه داشته است.',
            ps: 'د افغانستان د کلتوري میراث ساتنې ټولنې په ۲۰۰۰ کې دا پل نقشه کړ او ۲۲ واټنونه یې وشمېرل، د جریان په وړاندې مثلثي اوبو ماتوونکي او په ختیځ سر کې څار برجونه. هماغه نقشه د جوړښت په اړه رښتینې ده: پل د نقشه کوونکو له راتګ مخکې ډېر ځله بیا جوړ شوی و. هغه څه چې مسافر نن انځوروي له یوه واحد سلجوقي شي څخه لږ او له نهو پېړیو ترمیم څخه ډېر دی چې یو کرښه پر سیند ساتي.',
          },
          {
            en: 'The modern chapter is violent and hopeful in one breath. The guidebook record says the bridge was damaged by bombing in the civil-war years, then rebuilt by the Danish aid agency DACAAR, deliberately retaining its original shape, and reopened in 1995 — the arches in the photograph on this page are that bridge: old in line, renewed in brick.',
            fa: 'فصل نوین در یک نفس خشن و امیدبخش است. سابقهٔ راهنما می‌گوید پل در سال‌های جنگ داخلی از بمباران آسیب دید، سپس سازمان کمک دانمارکی داکار آن را بازسازی کرد، با عمد شکل اصلی‌اش را نگه داشت، و در ۱۹۹۵ دوباره گشوده شد — طاق‌های عکس این صفحه همان پل‌اند: کهن در خط، نو در خشت.',
            ps: 'نوې څپرکی په یوه ساه کې تاوتریخجن او هیله‌من دی. د لارښود رېکارډ وايي پل د کورنۍ جګړې په کلونو کې له بمبارۍ زیانمن شو، بیا د ډنمارک مرستندویه ادارې ډاکار هغه بیا جوړ کړ، په قصد یې اصلي بڼه وساتله، او په ۱۹۹۵ کې بیا پرانستل شو — د دې پاڼې د انځور طاقونه هماغه پل دی: په کرښه کې زوړ، په خښتو کې نوی.',
          },
        ],
      },
      {
        heading: { en: 'Bibi Nur’s eggshells', fa: 'پوست‌تخم‌های بی‌بی نور', ps: 'د بي بي نور هګۍ پوستکي' },
        body: [
          {
            en: 'Herat tells one more story about the bridge, and this page prints it as what it is — a legend. The preservation society’s survey records the folklore: that the bridge was built under a princess, Bibi Nur, and that crushed eggshells were mixed into the lime to strengthen it. No document carries the princess or her eggshells; but a bridge that a city wraps in a princess’s name is a bridge a city loves, and the legend itself is part of the monument.',
            fa: 'هرات داستان دیگری هم دربارهٔ پل می‌گوید، و این صفحه آن را همان‌گونه چاپ می‌کند که هست — افسانه. نقشه‌برداری انجمن حفاظت فولکلور را ثبت کرده است: که پل زیر نظر شاهزاده‌ای، بی‌بی نور، ساخته شد و پوست‌تخم‌های کوبیده در آهک آمیخته شد تا استوارش کند. هیچ سندی شاهزاده یا پوست‌تخم‌هایش را نمی‌آورد؛ اما پلی که شهری در نام شاهزاده‌ای می‌پیچدش پلی است که شهری دوستش دارد، و خود افسانه بخشی از بناست.',
            ps: 'هرات د پل په اړه یوه بله کیسه هم وايي، او دا پاڼه یې هماغسې چاپوي چې ده — افسانه. د ساتنې ټولنې نقشه فولکلور ثبت کړی: چې پل د یوې شهزادګۍ، بي بي نور، تر نظر لاندې جوړ شو او میده شوي هګۍ پوستکي په چونه کې ګډ شول چې ټینګ یې کړي. هېڅ سند شهزادګۍ یا یې پوستکي نه راوړي؛ خو هغه پل چې یو ښار یې د شهزادګۍ په نوم رانغاړي هغه پل دی چې ښار یې خوښوي، او افسانه پخپله د ودانۍ برخه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'A heritage survey in 2000 counted 22 spans on Pul-e Malan, with watchtowers at its eastern end.',
          fa: 'یک نقشه‌برداری میراثی در ۲۰۰۰ بر پل مالان ۲۲ دهانه شمرد، با برج‌های دیده‌بانی در انتهای شرقی‌اش.',
          ps: 'په ۲۰۰۰ کې یوې میراثي نقشې پر پول مالان ۲۲ واټنونه وشمېرل، په ختیځ سر کې یې څار برجونه.',
        },
        source: 'SPACH — Society for the Preservation of Afghanistan’s Cultural Heritage (2000)',
      },
      {
        text: {
          en: 'The guidebook record dates Pul-e Malan to the early 12th century, in the Seljuk period.',
          fa: 'سابقهٔ راهنماها پل مالان را از اوایل سدهٔ ۱۲، در دورهٔ سلجوقی، می‌داند.',
          ps: 'د لارښودونو رېکارډ پول مالان د ۱۲ پېړۍ له پیل، سلجوقي دورې، بولي.',
        },
        source: 'Lonely Planet — Afghanistan guidebook',
      },
      {
        text: {
          en: 'After bombing damage, the bridge was rebuilt retaining its original shape and reopened in 1995.',
          fa: 'پس از آسیب بمباران، پل با نگه‌داشتن شکل اصلی‌اش بازسازی شد و در ۱۹۹۵ دوباره گشوده شد.',
          ps: 'له بمبارۍ زیان وروسته، پل د خپلې اصلي بڼې په ساتلو بیا جوړ شو او په ۱۹۹۵ کې بیا پرانستل شو.',
        },
        source: 'Lonely Planet — Afghanistan guidebook',
      },
    ],
    sources: [
      { label: 'SPACH Newsletter — Pul-e Malan survey (2000), Society for the Preservation of Afghanistan’s Cultural Heritage' },
      { label: 'Lonely Planet — Afghanistan (Pul-e Malan entry)' },
    ],
    credits: [
      'Hero photograph (Pul-e Malan and its watchtowers over the Hari Rud): Françoise Foliot — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['herat-citadel', 'herat-friday-mosque', 'gazurgah'],
  },

  // ── Wave 14 — Economy & Craft (bank 32 §§13–14) ───────────────────────────
  {
    slug: 'the-bazaars',
    sections: [
      {
        heading: { en: 'Chicken Street', fa: 'کوچهٔ مرغ‌ها', ps: 'د چرګانو کوڅه' },
        body: [
          {
            en: 'One Kabul street became the country’s shop window. A 2004 UNHCR account calls Chicken Street “Kabul’s most famous carpet and crafts area” — a lane of carpets, furs, jewellery and antiques in the Shahr-e Naw district, where the photograph on this page was taken in 1975, among the karakul hats and sheepskin coats of its first famous era.',
            fa: 'یک کوچهٔ کابل ویترین کشور شد. روایت ۲۰۰۴ UNHCR کوچهٔ مرغ‌ها را «نام‌آورترین منطقهٔ قالین و صنایع دستی کابل» می‌خواند — گذری از قالین، پوست، زیور و عتیقه در شهر نو، جایی که عکس این صفحه در ۱۹۷۵ گرفته شده، میان کلاه‌های قره‌قل و پالتوهای پوست گوسفند نخستین دورهٔ نام‌آورش.',
            ps: 'د کابل یوه کوڅه د هېواد نندارځای شوه. د UNHCR ۲۰۰۴ روایت د چرګانو کوڅه «د کابل تر ټولو مشهور د غالیو او لاسي صنایعو ځای» بولي — د غالیو، پوستونو، ګاڼو او عتیقو یوه کوڅه په شهر نو کې، چېرته چې د دې پاڼې انځور په ۱۹۷۵ کې اخیستل شوی، د هغې د لومړۍ مشهورې دورې د قراقل خولیو او پسه پوست کوټونو په منځ کې.',
          },
          {
            en: 'The street sold to whoever the decade brought: officials and merchants, then travellers, then the aid-and-embassy city, then travellers again. Its stock never changed its nature — things made by Afghan hands, priced by Afghan haggling, in a lane you can walk in five minutes and browse for a day.',
            fa: 'کوچه به هر که دهه آورد فروخت: مقامات و تاجران، سپس مسافران، سپس شهر کمک و سفارت، سپس باز مسافران. جنسش هرگز سرشتش را عوض نکرد — چیزهای ساختهٔ دست افغان، نرخ‌خورده با چانه‌زنی افغان، در گذری که در پنج دقیقه می‌پیمایی‌اش و یک روز در آن می‌گردی.',
            ps: 'کوڅې پر هر هغه چا پلورل چې لسیزې راوړ: چارواکي او سوداګر، بیا مسافر، بیا د مرستې او سفارت ښار، بیا بیا مسافر. توکو یې هېڅکله خپل سرشت بدل نه کړ — د افغان لاسونو جوړ شوي شیان، په افغان چنو وهلو نرخ شوي، په یوه کوڅه کې چې په پنځو دقیقو کې ترې تېرېږې او یوه ورځ په کې ګرځې.',
          },
        ],
      },
      {
        heading: { en: 'The freak centre', fa: 'مرکز عجیب‌ها', ps: 'د عجیبو مرکز' },
        body: [
          {
            en: 'The street’s second fame arrived on the hippie trail. Tim Bonyhady’s account of the first Lonely Planet guide to Afghanistan, published in 1973, records that it called Chicken Street “the freak centre of Kabul” — the address where the overland generation stopped for coats, carpets and news of the road east.',
            fa: 'نام‌آوری دوم کوچه با راه هیپی رسید. روایت تیم بونیهیدی از نخستین راهنمای لونلی پلنت افغانستان، منتشرشده در ۱۹۷۳، ثبت می‌کند که آن را «مرکز فریک‌های کابل» خوانده بود — نشانی‌ای که نسل زمینی‌رو برای پالتو، قالین و خبر راه شرق در آن می‌ایستاد.',
            ps: 'د کوڅې دوهم شهرت د هیپي پر لار راغی. د افغانستان د لونلي پلانیټ د لومړي لارښود په اړه د ټیم بونیهیډي روایت، په ۱۹۷۳ کې خپور شوی، ثبتوي چې هغې ورته «د کابل فریک مرکز» ویلي وو — هغه پته چې ځمکنی نسل به د کوټونو، غالیو او د ختیځ لارې د خبر لپاره په کې درېده.',
          },
          {
            en: 'The travellers vanished with the wars; the shops did not. The modern photograph in this section shows the same trade in a quieter century — carpets still hung to the light, the lane still doing the job the guidebooks found.',
            fa: 'مسافران با جنگ‌ها ناپدید شدند؛ دکان‌ها نه. عکس مدرن این بخش همان تجارت را در سده‌ای آرام‌تر نشان می‌دهد — قالین‌ها هنوز به نور آویخته، گذر هنوز کاری را می‌کند که راهنماها یافته بودند.',
            ps: 'مسافر له جګړو سره ورک شول؛ دوکانونه نه. د دې برخې عصري انځور هماغه سوداګري په یوه ارامه پېړۍ کې ښيي — غالۍ لا رڼا ته ځړېدلې، کوڅه لا هغه کار کوي چې لارښودونو موندلی و.',
          },
        ],
        image: {
          src: worldMedia('the-bazaars/s1.webp'),
          credit: P('Jeff Rozwadowski', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Chicken_Street_shopping_-_Kabul_-_%DA%A9%D8%A7%D8%A8%D9%84.jpg'),
          caption: {
            en: 'Shopping on Chicken Street today — the carpet and crafts trade the UN called Kabul’s most famous.',
            fa: 'خرید در کوچهٔ مرغ‌ها امروز — تجارت قالین و صنایع دستی که سازمان ملل آن را نام‌آورترین کابل خواند.',
            ps: 'نن د چرګانو په کوڅه کې پېرودنه — د غالیو او لاسي صنایعو سوداګري چې ملګرو ملتونو د کابل تر ټولو مشهوره وبلله.',
          },
        },
      },
      {
        heading: { en: 'Sarai Shahzada — the money court', fa: 'سرای شهزاده — صحن پول', ps: 'شهزاده سرای — د پیسو انګړ' },
        body: [
          {
            en: 'A short walk from the crafts stands the other bazaar: Sarai Shahzada, Kabul’s money market. Fieldwork published in 2022 counts some 400 shops over four floors around an open-air court, entered through a single gate — a courtyard building packed with the changers and dealers whose system the Hawala story in this library follows indoors.',
            fa: 'کوتاه‌پیموده از صنایع دستی، بازار دیگر ایستاده: سرای شهزاده، بازار پول کابل. کار میدانی منتشرشده در ۲۰۲۲ حدود ۴۰۰ دکان را در چهار طبقه پیرامون صحنی روباز می‌شمارد، با ورود از یک دروازه — ساختمانی صحن‌دار انباشته از صراف‌ها و دلالانی که نظامشان را داستان حواله در این کتابخانه به درون می‌برد.',
            ps: 'له لاسي صنایعو لنډ مزل وروسته، بل بازار ولاړ دی: شهزاده سرای، د کابل د پیسو بازار. په ۲۰۲۲ کې خپور شوي میداني کار شاوخوا ۴۰۰ دوکانونه په څلورو پوړونو کې د یوه خلاص انګړ چاپېر شمېري، د یوې دروازې له لارې ننوتل — یو انګړ لرونکی ودانۍ له صرافانو او دلالانو ډکه چې نظام یې د دې کتابتون د حوالې کیسه دننه تعقیبوي.',
          },
          {
            en: 'No licence-clean photograph of the sarai’s court exists for this library, so this page shows the bazaar it can: the craft street outside. The money court keeps its own privacy — one gate, four floors, and the whole country’s exchange rates set in its shade.',
            fa: 'هیچ عکس آزاد از نظر مجوزی از صحن سرای برای این کتابخانه نیست، پس این صفحه بازاری را نشان می‌دهد که می‌تواند: کوچهٔ صنایع دستی بیرون را. صحن پول خلوت خودش را نگه می‌دارد — یک دروازه، چهار طبقه، و نرخ ارز تمام کشور در سایه‌اش تعیین‌شده.',
            ps: 'د سرای د انګړ هېڅ جواز‌پاک انځور دې کتابتون ته نشته، نو دا پاڼه هغه بازار ښيي چې کولی شي: بهر د لاسي صنایعو کوڅه. د پیسو انګړ خپل خلوت ساتي — یوه دروازه، څلور پوړونه، او د ټول هېواد د اسعارو نرخونه یې په سیوري کې ټاکل شوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'A 2004 UNHCR account calls Chicken Street “Kabul’s most famous carpet and crafts area”.',
          fa: 'روایت ۲۰۰۴ UNHCR کوچهٔ مرغ‌ها را «نام‌آورترین منطقهٔ قالین و صنایع دستی کابل» می‌خواند.',
          ps: 'د UNHCR ۲۰۰۴ روایت د چرګانو کوڅه «د کابل تر ټولو مشهور د غالیو او لاسي صنایعو ځای» بولي.',
        },
        source: 'UNHCR News — Afghan crafts (12 March 2004)',
      },
      {
        text: {
          en: 'Sarai Shahzada holds some 400 shops over four floors around an open-air court, entered through a single gate (fieldwork published 2022).',
          fa: 'سرای شهزاده حدود ۴۰۰ دکان در چهار طبقه پیرامون صحنی روباز دارد، با ورود از یک دروازه (کار میدانی منتشرشده در ۲۰۲۲).',
          ps: 'شهزاده سرای شاوخوا ۴۰۰ دوکانونه په څلورو پوړونو کې د یوه خلاص انګړ چاپېر لري، د یوې دروازې له لارې ننوتل (په ۲۰۲۲ کې خپور شوی میداني کار).',
        },
        source: 'N. Choudhury — Life of a Banknote (2022)',
      },
      {
        text: {
          en: 'The first Lonely Planet guide to Afghanistan (1973), as Tim Bonyhady recounts, called Chicken Street “the freak centre of Kabul”.',
          fa: 'نخستین راهنمای لونلی پلنت افغانستان (۱۹۷۳)، چنان‌که تیم بونیهیدی روایت می‌کند، کوچهٔ مرغ‌ها را «مرکز فریک‌های کابل» خوانده بود.',
          ps: 'د افغانستان لومړی لونلي پلانیټ لارښود (۱۹۷۳)، لکه چې ټیم بونیهیډي روایت کوي، د چرګانو کوڅې ته «د کابل فریک مرکز» ویلي وو.',
        },
        source: 'T. Bonyhady — The freak centre of Kabul (ANU Reporter, 2021)',
      },
    ],
    sources: [
      { label: 'UNHCR News — Afghan crafts (12 March 2004)', url: 'https://www.unhcr.org/news/stories/afghan-crafts-get-big-boost-swiss-development-project' },
      { label: 'Choudhury (LSE) — Life of a Banknote (2022)' },
      { label: 'Bonyhady — The freak centre of Kabul (2021)' },
    ],
    credits: [
      'Hero photograph (Chicken Street, 1975): Geezer83 — CC BY 4.0 — via Wikimedia Commons.',
      'Section photograph (Chicken Street today): Jeff Rozwadowski — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['hawala', 'the-carpet-trade', 'the-afghani'],
  },
  {
    slug: 'silk-road-entrepots',
    sections: [
      {
        heading: { en: 'Balkh — the junction plain', fa: 'بلخ — دشت گره‌گاه', ps: 'بلخ — د ګنډلو دښته' },
        body: [
          {
            en: 'Every road system needs a floor, and Afghanistan’s was the northern plain. Balkh — Bactra to the Greeks — stands west of modern Mazar-i Sharif, some 46 miles south of the Amu Darya, where caravans that had crossed the river spread out for Persia, the mountains and India. UNESCO’s Tentative List describes an urban site of about 11 square kilometres, its earthen walls still traceable for some 10 kilometres.',
            fa: 'هر نظام راهی کفی می‌خواهد، و از آن افغانستان دشت شمالی بود. بلخ — باختر نزد یونانیان — باختر مزار شریف امروزی ایستاده، حدود ۴۶ میل جنوب آمودریا، جایی که کاروان‌های گذشته از رود برای فارس، کوه‌ها و هند پخش می‌شدند. فهرست آزمایشی یونسکو محوطهٔ شهری حدود ۱۱ کیلومتر مربع را وصف می‌کند، با دیوارهای خاکی‌اش هنوز تا حدود ۱۰ کیلومتر قابل ردیابی.',
            ps: 'هر سړک نظام یوه تل ته اړتیا لري، او د افغانستان هغه شمالي دښته وه. بلخ — یونانیانو ته باختر — د ننني مزار شریف لویدیځ ته ولاړ دی، د آمو سیند شاوخوا ۴۶ میله سویل ته، چېرته چې له سینده تېر شوي کاروانونه فارس، غرونو او هند ته خپرېدل. د یونسکو آزمېښتي نوملړ یو شاوخوا ۱۱ مربع کیلومتره ښاري ځای بیانوي، خاورین دېوالونه یې لا تر شاوخوا ۱۰ کیلومترو پورې موندل کېږي.',
          },
          {
            en: 'A city like that is not a stop; it is a machine for stopping — warehouses, stables, money changers and shrines in one walled circuit, taxing and feeding everything that passed. Balkh’s own story, as the Mother of Cities, is told elsewhere in this library; here it stands as the junction’s floor.',
            fa: 'شهری چون آن توقفگاه نیست؛ ماشینی است برای توقف — انبارها، اصطبل‌ها، صراف‌ها و زیارتگاه‌ها در یک مدار دیواردار، باج‌گیر و خوراک‌ده هر آنچه می‌گذشت. داستان خود بلخ، چون مادر شهرها، در جای دیگر این کتابخانه گفته شده؛ اینجا چون کف گره‌گاه ایستاده است.',
            ps: 'داسې ښار تمځای نه دی؛ د تمولو ماشین دی — زېرمه‌ځایونه، اسطبلونه، صرافان او زیارتونه په یوه دېوال لرونکي مدار کې، له هر تېرېدونکي باج اخیستونکي او خوړه ورکوونکي. د بلخ خپله کیسه، د ښارونو د مور په توګه، د دې کتابتون په بل ځای کې ویل شوې؛ دلته د ګنډلو د تل په توګه ولاړ دی.',
          },
        ],
      },
      {
        heading: { en: 'Herat — the western gate', fa: 'هرات — دروازهٔ غربی', ps: 'هرات — لویدیځه دروازه' },
        body: [
          {
            en: 'At the country’s other hinge stands Herat. The Aga Khan Trust for Culture’s account places it “on the Silk Route and at the crossroads of regional trade” — the gate between the Iranian plateau and Central Asia. Razed in the Mongol invasions, the city was renowned again under Timur and his descendants, whose era the Trust dates 1370–1507, when the tolls of the junction paid for one of the great courts of Asia.',
            fa: 'در لولای دیگر کشور هرات ایستاده. روایت بنیاد فرهنگی آقاخان آن را «بر راه ابریشم و در چهارراه تجارت منطقه‌ای» می‌گذارد — دروازهٔ میان فلات ایران و آسیای مرکزی. شهر که در هجوم مغولان ویران شد، زیر تیمور و بازماندگانش دوباره نام‌آور شد، دوره‌ای که بنیاد ۱۳۷۰–۱۵۰۷ تاریخ می‌گذارد، وقتی باج گره‌گاه یکی از دربارهای بزرگ آسیا را می‌پرداخت.',
            ps: 'د هېواد په بلې چولۍ کې هرات ولاړ دی. د آغا خان کلتوري بنیاد روایت هغه «پر ورېښمو لار او د سیمه‌ییزې سوداګرۍ په څلور لارې» ږدي — د ایران فلات او منځنۍ آسیا ترمنځ دروازه. ښار چې د مغولو په یرغل کې ونړېده، د تیمور او د هغه د ځای‌ناستو لاندې بیا مشهور شو، هغه دوره چې بنیاد یې ۱۳۷۰–۱۵۰۷ نېټه ږدي، کله چې د ګنډلو باجونو د آسیا یوه لوی دربار لګښت ورکاوه.',
          },
          {
            en: 'West and north, then, the pattern repeats: a walled floor where goods changed hands, animals and languages — Balkh on the river plain, Herat on the plateau road, with Bamiyan’s valley and Kabul’s basin on the mountain crossing between them. The junction made the cities; the cities kept the junction.',
            fa: 'پس غرب و شمال، الگو تکرار می‌شود: کفی دیواردار که کالا در آن دست‌به‌دست شد، حیوان و زبان — بلخ بر دشت رود، هرات بر راه فلات، با درهٔ بامیان و حوضهٔ کابل بر گذرگاه کوه میانشان. گره‌گاه شهرها را ساخت؛ شهرها گره‌گاه را نگه داشتند.',
            ps: 'لویدیځ او شمال ته، بیا، بېلګه تکرارېږي: یو دېوال لرونکی تل چې توکي په کې لاس په لاس شول، څاروي او ژبې — بلخ د سیند په دښته، هرات د فلات پر لار، د بامیان درې او د کابل حوضې سره د غره په تېرېدو کې ترمنځ. ګنډلو ښارونه جوړ کړل؛ ښارونو ګنډل وساته.',
          },
        ],
      },
      {
        heading: { en: 'The sarai — a machine for stopping', fa: 'سرای — ماشینی برای توقف', ps: 'سرای — د تمولو ماشین' },
        body: [
          {
            en: 'The building that ran the junction was the caravanserai: a walled court ringed with rooms and stables, one gate, where a caravan unloaded, fed its animals, slept, paid and reloaded. Herat’s Mukhtarzada Caravanserai, in this page’s photograph, still does the job in modern dress — its forecourt stacked with sacks of goods, its upper rooms looking down on the trade.',
            fa: 'ساختمانی که گره‌گاه را می‌گرداند کاروانسرا بود: صحنی دیواردار حلقه‌شده با اتاق‌ها و اصطبل‌ها، یک دروازه، جایی که کاروان بار خالی می‌کرد، حیواناتش را خوراک می‌داد، می‌خوابید، می‌پرداخت و بار می‌گرفت. کاروانسرای مختارزادهٔ هرات، در عکس این صفحه، هنوز کار را در جامهٔ مدرن می‌کند — پیش‌صحنش انباشته از کیسه‌های کالا، اتاق‌های بالایش نگرنده بر تجارت.',
            ps: 'هغه ودانۍ چې ګنډل یې چلاوه کاروانسرای و: دېوال لرونکی انګړ په کوټو او اسطبلونو چاپېر، یوه دروازه، چېرته چې کاروان بار تشاوه، څارویو ته یې خواړه ورکول، ویده کېده، ورکړه یې کوله او بیا یې باروله. د هرات مختارزاده کاروانسرای، د دې پاڼې په انځور کې، لا کار په عصري جامه کې کوي — مخ‌انګړ یې د توکو په کڅوړو ډک، پورتنۍ کوټې یې پر سوداګرۍ کتونکې.',
          },
          {
            en: 'Smaller sarais stood a day’s march apart on the roads between — like the caravanserai at Moukor in this section’s photograph, a traveller’s frame from the early photographic age. Count the sarais and you have counted the roads; the buildings are the trade routes, drawn in brick.',
            fa: 'سرای‌های کوچک‌تر یک روز راه از هم بر راه‌های میان ایستاده بودند — چون کاروانسرای موکور در عکس این بخش، قابی مسافرانه از عصر نخستین عکاسی. سرای‌ها را بشمار، راه‌ها را شمرده‌ای؛ ساختمان‌ها خود راه‌های تجارت‌اند، کشیده‌شده با خشت.',
            ps: 'کوچني سرایونه د یوې ورځې مزل په واټن د ترمنځ سړکونو پر غاړه ولاړ وو — لکه په دې برخه کې د انځور موکور کاروانسرای، د لومړني عکاسۍ له دورې د یوه مسافر چوکاټ. سرایونه وشمېره، سړکونه دې شمېرلي؛ ودانۍ پخپله سوداګریزې لارې دي، په خښتو رسم شوې.',
          },
        ],
        image: {
          src: worldMedia('silk-road-entrepots/s1.webp'),
          credit: P('Frédéric Gadmer', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Afghanistan,_Moukor,_Le_Caravans%C3%A9rail_-_A57912.jpg'),
          caption: {
            en: 'The caravanserai at Moukor, photographed for the Albert Kahn collection — one of the day’s-march inns that strung the roads together.',
            fa: 'کاروانسرای موکور، عکس‌گرفته برای مجموعهٔ آلبر کان — یکی از مهمان‌خانه‌های یک‌روزه‌راه که راه‌ها را به هم می‌بافت.',
            ps: 'د موکور کاروانسرای، د آلبرټ کان ټولګې لپاره انځور شوی — د یوې ورځې مزل هغو مېلمستونونو څخه چې سړکونه یې سره نښلول.',
          },
        },
      },
    ],
    facts: [
      {
        text: {
          en: 'UNESCO’s Tentative List describes Balkh’s urban site at about 11 square kilometres, its earthen walls traceable for some 10 kilometres.',
          fa: 'فهرست آزمایشی یونسکو محوطهٔ شهری بلخ را حدود ۱۱ کیلومتر مربع وصف می‌کند، با دیوارهای خاکی‌اش تا حدود ۱۰ کیلومتر قابل ردیابی.',
          ps: 'د یونسکو آزمېښتي نوملړ د بلخ ښاري ځای شاوخوا ۱۱ مربع کیلومتره بیانوي، خاورین دېوالونه یې تر شاوخوا ۱۰ کیلومترو پورې موندل کېږي.',
        },
        source: 'UNESCO Tentative List — City of Balkh (Bactra)',
      },
      {
        text: {
          en: 'The Tentative List places Balkh west of Mazar-i Sharif, about 46 miles south of the Amu Darya.',
          fa: 'فهرست آزمایشی بلخ را باختر مزار شریف، حدود ۴۶ میل جنوب آمودریا می‌گذارد.',
          ps: 'آزمېښتي نوملړ بلخ د مزار شریف لویدیځ ته، د آمو سیند شاوخوا ۴۶ میله سویل ته ږدي.',
        },
        source: 'UNESCO Tentative List — City of Balkh (Bactra)',
      },
      {
        text: {
          en: 'The Aga Khan Trust for Culture describes Herat as standing “on the Silk Route and at the crossroads of regional trade”, renowned under Timur and his descendants (1370–1507).',
          fa: 'بنیاد فرهنگی آقاخان هرات را «بر راه ابریشم و در چهارراه تجارت منطقه‌ای» وصف می‌کند، نام‌آور زیر تیمور و بازماندگانش (۱۳۷۰–۱۵۰۷).',
          ps: 'د آغا خان کلتوري بنیاد هرات «پر ورېښمو لار او د سیمه‌ییزې سوداګرۍ په څلور لارې» بیانوي، د تیمور او د هغه د ځای‌ناستو لاندې مشهور (۱۳۷۰–۱۵۰۷).',
        },
        source: 'Aga Khan Trust for Culture — Herat',
      },
    ],
    sources: [
      { label: 'UNESCO Tentative List — City of Balkh (Bactra)', url: 'https://whc.unesco.org/en/tentativelists/1928/' },
      { label: 'Aga Khan Trust for Culture — Herat', url: 'https://the.akdn.org/where-we-work/central-asia/afghanistan/cultural-revitalisation/herat-afghanistan' },
    ],
    credits: [
      'Hero photograph (Mukhtarzada Caravanserai): Jialiang Gao — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (Moukor caravanserai): Frédéric Gadmer — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['begram', 'balkh-mother-of-cities', 'herat-citadel'],
  },
  {
    slug: 'sher-khan-bandar-bridge',
    sections: [
      {
        heading: { en: 'A river for a wall', fa: 'رودی به جای دیوار', ps: 'د دېوال پر ځای یو سیند' },
        body: [
          {
            en: 'For decades the Panj river was a wall. Afghanistan ended at its south bank, Tajikistan began at its north, and the trade of Kunduz crossed by ferry when the water allowed — or waited. The crossing at Sher Khan Bandar was a place of boats, queues and seasons.',
            fa: 'دهه‌ها رود پنج دیوار بود. افغانستان در کرانهٔ جنوبی‌اش پایان می‌یافت، تاجیکستان در شمالی‌اش آغاز می‌شد، و تجارت کندز با کشتی می‌گذشت وقتی آب اجازه می‌داد — یا منتظر می‌ماند. گذرگاه شیرخان‌بندر جای قایق‌ها، صف‌ها و فصل‌ها بود.',
            ps: 'لسیزې د پنج سیند دېوال و. افغانستان یې په سویلي غاړه پای ته رسېده، تاجیکستان یې په شمالي غاړه پیلېده، او د کندوز سوداګري په بېړۍ تېرېده کله چې اوبو اجازه ورکوله — یا انتظار یې کاوه. د شیرخان بندر ګذرګاه د بېړیو، کتارونو او موسمونو ځای و.',
          },
          {
            en: 'Then the engineers came. For nineteen months the Afghan Engineering Division of the United States Army Corps of Engineers built across the current, and on 26 August 2007 the wall became a road.',
            fa: 'سپس مهندسان آمدند. نوزده ماه بخش مهندسی افغانِ سپاه مهندسان اردوی ایالات متحده بر فراز جریان ساخت، و در ۲۶ اگست ۲۰۰۷ دیوار راه شد.',
            ps: 'بیا انجینران راغلل. نولس میاشتې د متحده ایالاتو د اردو د انجینرانو قول افغان انجینري څانګې پر بهیر جوړ کړل، او د ۲۰۰۷ د اګست پر ۲۶ دېوال لار شوه.',
          },
        ],
      },
      {
        heading: { en: '19,100 cubic metres of concrete', fa: '۱۹٬۱۰۰ متر مکعب کانکریت', ps: '۱۹٬۱۰۰ متر مکعب کانکرېټ' },
        body: [
          {
            en: 'The figures come from the embassy cable that reported the opening, and they are a builder’s figures: a span of 673 metres, 19,100 cubic metres of concrete poured, 37 million dollars of United States funding, and a roadway designed to carry a thousand trucks a day.',
            fa: 'ارقام از کابل‌نویس سفارت می‌آید که گشایش را گزارش داد، و ارقام سازنده است: دهانه‌ای ۶۷۳ متر، ۱۹٬۱۰۰ متر مکعب کانکریت ریخته‌شده، ۳۷ میلیون دالر بودجهٔ ایالات متحده، و جاده‌ای طراحی‌شده برای هزار موتر باربری در روز.',
            ps: 'شمېرې د سفارت له هغه لیک څخه دي چې پرانستل یې راپور کړل، او د جوړونکي شمېرې دي: ۶۷۳ متره اوږدوالی، ۱۹٬۱۰۰ متر مکعب اچول شوي کانکرېټ، ۳۷ میلیونه ډالره د متحده ایالاتو بودجه، او یوه لار چې د ورځې د زرو باروړونکو موټرو لپاره ډیزاین شوې وه.',
          },
          {
            en: 'Two presidents cut the ribbon together — Hamid Karzai of Afghanistan and Emomali Rahmon of Tajikistan — with the United States Secretary of Commerce, Carlos Gutierrez, beside them. A renovated spur road ran south from the bridgehead to Kunduz city, tying the crossing into the province’s roads.',
            fa: 'دو رئیس‌جمهور نوار را با هم بریدند — حامد کرزی از افغانستان و امامعلی رحمان از تاجیکستان — و وزیر بازرگانی ایالات متحده، کارلوس گوتیرز، در کنارشان. جاده‌ای بازسازی‌شده از سر پل به سوی جنوب تا شهر کندز می‌رفت و گذرگاه را به راه‌های ولایت می‌پیوست.',
            ps: 'دواړو ولسمشرانو په ګډه پټۍ پرې کړه — د افغانستان حامد کرزی او د تاجیکستان امامعلي رحمان — او د متحده ایالاتو د سوداګرۍ وزیر، کارلوس ګوټیېرز، ورسره. یوه بیا جوړه شوې لار د پل له سره سوېل ته د کندوز تر ښاره تلله او ګذرګاه یې د ولایت له لارو سره نښلوله.',
          },
        ],
        image: {
          src: worldMedia('sher-khan-bandar-bridge/s1.webp'),
          caption: { en: 'Border police at the Sher Khan crossing in 2011 — the bridge’s working years.', fa: 'پولیس مرزی در گذرگاه شیرخان در ۲۰۱۱ — سال‌های کاری پل.', ps: 'په ۲۰۱۱ کې د شیرخان په ګذرګاه کې سرحدي پولیس — د پل کاري کلونه.' },
          credit: P('Spc. Jazz Burney (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_border_crossing_at_Sher_Khan_in_Kunduz_Province-3.jpg'),
        },
      },
      {
        heading: { en: 'The northern gate again', fa: 'دروازهٔ شمال، دوباره', ps: 'د شمال دروازه، بیا' },
        body: [
          {
            en: 'The Panj is the main tributary of the Amu Darya — the Oxus of the old books — and whoever holds this crossing holds the trade of the north. With the bridge open, Kunduz became Afghanistan’s northern gate again, as it had been in the days of the caravans and the cotton steamers of Spinzar.',
            fa: 'پنج شاخهٔ اصلی آمودریاست — آموی کتاب‌های کهن — و هر که این گذرگاه را دارد تجارت شمال را دارد. با گشایش پل، کندز دوباره دروازهٔ شمال افغانستان شد، چنان‌که در روزگار کاروان‌ها و کشتی‌های پنبهٔ سپین‌زر بود.',
            ps: 'پنج د آمو دریا اصلي څانګه ده — د زړو کتابونو آمو — او څوک چې دا ګذرګاه لري د شمال سوداګري لري. د پل په پرانستلو سره، کندوز بیا د افغانستان د شمال دروازه شو، لکه د کاروانونو او د سپین‌زر د پنبې د بېړیو په ورځو کې چې و.',
          },
          {
            en: 'The port below the bridge still carries the name of Sher Khan Nasher, the merchant who reportedly founded the Spinzar company. Port, company and bridge are one story told three ways: a province that lives by what crosses its river.',
            fa: 'بندر زیر پل هنوز نام شیرخان ناشر را دارد، بازرگانی که گفته می‌شود شرکت سپین‌زر را بنیان نهاد. بندر، شرکت و پل یک داستان‌اند به سه روایت: ولایتی که از آنچه از رودش می‌گذرد زنده است.',
            ps: 'د پل لاندې بندر اوس هم د شیرخان ناشر نوم لري، هغه سوداګر چې ویل کېږي د سپین‌زر شرکت بنسټ یې کېښود. بندر، شرکت او پل یوه کیسه ده په دریو روایتونو: هغه ولایت چې له هغه څه ژوند کوي چې له سینده یې اوړي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('sher-khan-bandar-bridge/closer.webp'),
      caption: { en: 'The dedication, 26 August 2007 — two presidents, one ribbon, and a river crossed.', fa: 'گشایش، ۲۶ اگست ۲۰۰۷ — دو رئیس‌جمهور، یک نوار، و رودی که گذر شد.', ps: 'پرانستل، د ۲۰۰۷ د اګست ۲۶ — دوه ولسمشران، یوه پټۍ، او یو اوښتی سیند.' },
      credit: P('Mark W. Rodgers (U.S. Army Corps of Engineers)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Dedication_of_a_bridge_between_Afghanistan_and_Tajikistan_-b.jpg'),
    },
    facts: [
      { text: { en: 'The bridge opened on 26 August 2007: 673 metres long, 19,100 cubic metres of concrete, $37 million of U.S. funding.', fa: 'پل در ۲۶ اگست ۲۰۰۷ گشوده شد: ۶۷۳ متر درازا، ۱۹٬۱۰۰ متر مکعب کانکریت، ۳۷ میلیون دالر بودجهٔ آمریکا.', ps: 'پل د ۲۰۰۷ د اګست پر ۲۶ پرانستل شو: ۶۷۳ متره اوږد، ۱۹٬۱۰۰ متر مکعب کانکرېټ، ۳۷ میلیونه ډالره امریکایي بودجه.' }, source: 'U.S. Embassy Dushanbe cable 07DUSHANBE1255 (2007)' },
      { text: { en: 'It was designed for 1,000 trucks a day and opened by Presidents Karzai and Rahmon with U.S. Commerce Secretary Gutierrez.', fa: 'برای هزار موتر باربری در روز طراحی شد و رئیس‌جمهوران کرزی و رحمان با وزیر بازرگانی آمریکا گوتیرز آن را گشودند.', ps: 'د ورځې د زرو باروړونکو موټرو لپاره ډیزاین شو او ولسمشرانو کرزی او رحمان د امریکا د سوداګرۍ وزیر ګوټیېرز سره پرانست.' }, source: 'U.S. Embassy Dushanbe cable 07DUSHANBE1255 (2007)' },
      { text: { en: 'The Panj is the main tributary of the Amu Darya; a renovated spur road links the bridge to Kunduz city.', fa: 'پنج شاخهٔ اصلی آمودریاست؛ جاده‌ای بازسازی‌شده پل را به شهر کندز می‌پیوندد.', ps: 'پنج د آمو دریا اصلي څانګه ده؛ یوه بیا جوړه شوې لار پل د کندوز له ښار سره نښلوي.' }, source: 'U.S. Embassy Dushanbe cable 07DUSHANBE1255 (2007)' },
    ],
    sources: [
      { label: 'U.S. Embassy Dushanbe cable 07DUSHANBE1255 — the bridge opening (2007)', url: 'https://wikileaks.org/plusd/cables/07DUSHANBE1255_a.html' },
    ],
    credits: [
      'Hero and closer photographs: Mark W. Rodgers (U.S. Army Corps of Engineers) — public domain — via Wikimedia Commons.',
      'Section photograph: Spc. Jazz Burney (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['spinzar-cotton', 'hairatan', 'drapsaka-to-qataghan'],
  },

  {
    slug: 'ashoka-aramaic-laghman',
    sections: [
      {
        heading: { en: 'A stone first read wrong', fa: 'سنگی که نخست نادرست خوانده شد', ps: 'هغه ډبره چې لومړی ناسمه ولوستل شوه' },
        body: [
          {
            en: 'In 1932 the Kabul periodical Kabul printed a photograph of a broken inscribed stone, procured in the neighbourhood of Pul-i Darunta in Laghman and entrusted to the Kabul Museum. It was first described as ancient Sanskrit. It was nothing of the kind: the scholar Morgenstierne recognised the letters as Aramaic, and Birkeland published the text.',
            fa: 'در ۱۹۳۲ نشریهٔ کابل «کابل» عکسی از سنگی شکسته و کتیبه‌دار چاپ کرد که در همسایگی پل درونته در لغمان به دست آمده و به موزیم کابل سپرده شده بود. نخست آن را سانسکریت باستان خواندند. چنین نبود: دانشمند مورگنشترنه حروف را آرامی شناخت و بیرکلند متن را چاپ کرد.',
            ps: 'په ۱۹۳۲ کې د کابل خپرونې «کابل» د یوې ماتې لیکل شوې ډبرې انځور خپور کړ چې د لغمان د پل درونتې په ګاونډ کې ترلاسه شوې او د کابل موزیم ته سپارل شوې وه. لومړی هغه پخوانی سانسکریټ وبلل شو. داسې نه وه: پوه مورګنشټرنه توري ارامي وپېژندل او بیرکلنډ متن خپور کړ.',
          },
          {
            en: 'The reading, set out by W. B. Henning in the Bulletin of the School of Oriental and African Studies, made the stone an edict of Ashoka — the Indian emperor of the third century BCE, whose moral proclamations were carved on rocks and pillars across his empire. This one spoke Aramaic.',
            fa: 'آن خوانش، که و. ب. هنینگ در بولتن مدرسهٔ مطالعات شرقی و آفریقایی شرح داد، سنگ را فرمانی از اشوکا کرد — امپراتور هند در قرن سوم پیش از میلاد، که اعلان‌های اخلاقی‌اش بر سنگ‌ها و ستون‌ها در سراسر امپراتوری‌اش کنده شده بود. این یکی به آرامی سخن می‌گفت.',
            ps: 'هغه لوستنه، چې و. ب. هنینګ د ختیځو او افریقایي مطالعاتو د ښوونځي په بولټن کې شرح کړه، ډبره یې د اشوکا فرمان کړه — د درېیمې پېړۍ مخزېږد هندي امپراتور، چې اخلاقي اعلانونه یې پر ډبرو او ستنو په ټوله امپراتورۍ کې کندل شوي وو. دا یوه په ارامي خبرې کولې.',
          },
        ],
      },
      {
        heading: { en: 'Why Aramaic, here?', fa: 'چرا آرامی، اینجا؟', ps: 'ولې ارامي، دلته؟' },
        body: [
          {
            en: 'Aramaic had been the official written language of the Achaemenid Empire — the Persian empire that ruled these valleys before Alexander. Empires fall; chancery languages linger. At the eastern edge of that old world, Aramaic still served the border populations Ashoka wanted to reach, so the emperor’s words were cut in the script his new subjects could read.',
            fa: 'آرامی زبان رسمی نوشتاری امپراتوری هخامنشی بود — امپراتوری پارسی که پیش از اسکندر بر این دره‌ها فرمان می‌راند. امپراتوری‌ها می‌افتند؛ زبان‌های دیوانی می‌مانند. در لبهٔ شرقی آن جهان کهن، آرامی هنوز به مردم مرزی خدمت می‌کرد که اشوکا می‌خواست به آنان برسد، پس سخنان امپراتور به خطی کنده شد که رعایای نوین‌اش می‌توانستند بخوانند.',
            ps: 'ارامي د هخامنشي امپراتورۍ رسمي لیکلې ژبه وه — هغه پارسي امپراتوري چې له سکندر دمخه یې پر دې درو واک چلاوه. امپراتورۍ لوېږي؛ دیواني ژبې پاتې کېږي. د هغه زاړه نړۍ په ختیځه څنډه کې، ارامي لا هغو سرحدي خلکو ته خدمت کاوه چې اشوکا غوښتل ور ورسېږي، نو د امپراتور خبرې په هغه خط کندل شوې چې نویو رعایاوو یې لوستلای شوې.',
          },
          {
            en: 'The Encyclopaedia Iranica’s survey of Aramaic counts the company this stone keeps: six inscriptions found in Pakistan and Afghanistan — Taxila, Pul-i Darunta, Kandahar I and II, and Laghman itself — mark the eastern limits of Official Aramaic, all dating from Ashoka’s reign. Laghman holds more than one of these frontier texts: in 1970 Dupont-Sommer published a further Aramaic inscription of Ashoka found in the Laghman valley.',
            fa: 'بررسی آرامی در دایرةالمعارف ایرانیکا همراهان این سنگ را می‌شمارد: شش کتیبهٔ یافته در پاکستان و افغانستان — تکسیلا، پل درونته، قندهار I و II، و خود لغمان — لبه‌های شرقی آرامی رسمی را نشان می‌دهند، همه از روزگار اشوکا. لغمان بیش از یکی از این متن‌های مرزی را دارد: در ۱۹۷۰ دوپون-سومر کتیبهٔ آرامی دیگری از اشوکا را که در درهٔ لغمان یافته شده بود چاپ کرد.',
            ps: 'د ایرانیکا په انسایکلوپیډیا کې د ارامي سروې د دې ډبرې ملګري شمېري: په پاکستان او افغانستان کې موندل شوي شپږ ډبرلیکونه — ټکسیلا، پل درونته، کندهار I او II، او پخپله لغمان — د رسمي ارامي ختیځې پولې نښه کوي، ټول د اشوکا له وخته. لغمان له یوه ډېر دا سرحدي متنونه لري: په ۱۹۷۰ کې ډوپون-سومر د اشوکا بل ارامي ډبرلیک خپور کړ چې د لغمان په دره کې موندل شوی و.',
          },
        ],
        image: {
          src: worldMedia('ashoka-aramaic-laghman/s1.webp'),
          caption: { en: 'The Alingar river in Laghman — the valley country of Lampaka, where the edicts were carved.', fa: 'رود الینگار در لغمان — سرزمین دره‌ای لامپاکا، آنجا که فرمان‌ها کنده شدند.', ps: 'په لغمان کې د الینګار سیند — د لامپاکا دره‌یي ځمکه، هلته چې فرمانونه کندل شول.' },
          credit: P('Usman Mansoor Ansari', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:River_in_Alingar_District_of_Laghman_Province%2C_Afghanistan_%D8%AF_%D8%A7%D9%84%DB%8C%D9%86%DA%AB%D8%A7%D8%B1_%D9%88%D9%84%D8%B3%D9%88%D8%A7%D9%84%DB%8D-%D8%8C%D9%84%D8%BA%D9%85%D8%A7%D9%86_%D9%88%D9%84%D8%A7%DB%8C%D8%AA-_%D8%A7%D9%81%D8%BA%D8%A7%D9%86%D8%B3%D8%AA%D8%A7%D9%86.jpg'),
        },
      },
      {
        heading: { en: 'The map it redraws', fa: 'نقشه‌ای که از نو می‌کشد', ps: 'هغه نقشه چې بیا یې کاږي' },
        body: [
          {
            en: 'If the ascription to Ashoka holds — and Henning’s reading is the record this page follows — then Lampaka, and with it Nagarahara, the Jalalabad country, belonged to the Mauryan empire. The older scholarly view had drawn the Greek–Mauryan frontier along the Kunar river; the Laghman stones pull the line east and rewrite the map of Ashoka’s world.',
            fa: 'اگر نسبت‌دادن به اشوکا درست باشد — و خوانش هنینگ ثبتی است که این صفحه پی می‌گیرد — آن‌گاه لامپاکا، و با آن ناگاراهارا، سرزمین جلال‌آباد، به امپراتوری موریا تعلق داشت. دیدگاه کهن‌تر دانشمندان مرز یونانی–موریایی را در امتداد رود کنر کشیده بود؛ سنگ‌های لغمان خط را به شرق می‌کشند و نقشهٔ جهان اشوکا را از نو می‌نویسند.',
            ps: 'که اشوکا ته منسوبول سم وي — او د هنینګ لوستنه هغه ثبت دی چې دا پاڼه یې تعقیبوي — نو لامپاکا، او ورسره ناګاراهارا، د جلال آباد ځمکه، د موریا امپراتورۍ وه. د پوهانو زاړه نظر یوناني–موریایي پوله د کنړ سیند په غاړه کاږلې وه؛ د لغمان ډبرې کرښه ختیځ ته کش کوي او د اشوکا د نړۍ نقشه بیا لیکي.',
          },
          {
            en: 'The honest edge stays in print: the Pul-i Darunta stone is incomplete, and its exact find-spot is uncertain — Darunta is a hamlet on the right bank of the Kabul river, and the precise place the stone came from is unknown. The wonder and the uncertainty travel together, as they should.',
            fa: 'لبهٔ صادقانه در چاپ می‌ماند: سنگ پل درونته ناقص است و جای دقیق یافتن‌اش نامعلوم — درونته دهکده‌ای بر کرانهٔ راست رود کابل است و جای دقیق آمدن سنگ دانسته نیست. شگفتی و نامعلومی با هم سفر می‌کنند، چنان‌که باید.',
            ps: 'رښتینې څنډه په چاپ کې پاتې کېږي: د پل درونتې ډبره نابشپړه ده او د موندلو کره ځای یې نامعلوم دی — درونته د کابل سیند په ښۍ غاړه یو کلی دی او د ډبرې د راتلو کره ځای نه دی معلوم. حیرانتیا او نامعلومي په ګډه سفر کوي، لکه چې باید وي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The Pul-i Darunta stone was photographed for the Kabul periodical in 1932; Morgenstierne recognised its Aramaic letters.', fa: 'سنگ پل درونته در ۱۹۳۲ برای نشریهٔ کابل عکس‌برداری شد؛ مورگنشترنه حروف آرامی‌اش را شناخت.', ps: 'د پل درونتې ډبره په ۱۹۳۲ کې د کابل خپرونې لپاره انځور شوه؛ مورګنشټرنه یې ارامي توري وپېژندل.' }, source: 'W.B. Henning, Bulletin of the School of Oriental and African Studies' },
      { text: { en: 'Six inscriptions — Taxila, Pul-i Darunta, Kandahar I and II, and Laghman among them — mark the eastern limits of Official Aramaic, all from Ashoka’s reign.', fa: 'شش کتیبه — تکسیلا، پل درونته، قندهار I و II و لغمان در میان‌شان — لبه‌های شرقی آرامی رسمی را نشان می‌دهند، همه از روزگار اشوکا.', ps: 'شپږ ډبرلیکونه — ټکسیلا، پل درونته، کندهار I او II او لغمان په منځ کې یې — د رسمي ارامي ختیځې پولې نښه کوي، ټول د اشوکا له وخته.' }, source: 'Encyclopaedia Iranica, “Aramaic i. General”' },
      { text: { en: 'The stone is incomplete and its exact find-spot is unknown — the uncertainty is printed with the wonder.', fa: 'سنگ ناقص است و جای دقیق یافتن‌اش ناشناخته — نامعلومی با شگفتی چاپ می‌شود.', ps: 'ډبره نابشپړه ده او د موندلو کره ځای یې نامعلوم دی — نامعلومي له حیرانتیا سره چاپېږي.' }, source: 'W.B. Henning, Bulletin of the School of Oriental and African Studies' },
    ],
    sources: [
      { label: 'W.B. Henning — The Aramaic Inscription of Asoka found in Lampāka (BSOAS)', url: 'https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies/article/abs/aramaic-inscription-of-asoka-found-in-lampaka/D303BF6480BEA4B3019020B6C4415651' },
      { label: 'Encyclopaedia Iranica — Aramaic i. General', url: 'https://www.iranicaonline.org/articles/aramaic/i-general/' },
    ],
    credits: [
      'Hero photograph: पाटलिपुत्र (Pataliputra) — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Usman Mansoor Ansari — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['lampaka-kingdom', 'kapisa-kingdom', 'xuanzang-in-kapisa'],
  },
  {
    slug: 'gardez-fortress',
    sections: [
      {
        heading: { en: 'A town at 2,300 metres', fa: 'شهری در ۲٬۳۰۰ متر', ps: 'په ۲٬۳۰۰ مترو کې یو ښار' },
        body: [
          {
            en: 'Gardez stands at 2,300 metres in a large depression among the mountains of Paktia, watered by the upper Gardez River, which runs south to the still lake of Ab-e Istada. It is high, cold country — and it sits where two old roads cross.',
            fa: 'گردیز در ۲٬۳۰۰ متر در گودالی بزرگ میان کوه‌های پکتیا ایستاده است، سیراب از بالادست رود گردیز که به سوی جنوب تا دریاچهٔ آرام آب‌ایستاده می‌رود. سرزمینی بلند و سرد است — و آنجا نشسته که دو راه کهن بر هم می‌افتند.',
            ps: 'ګردېز په ۲٬۳۰۰ مترو کې د پکتیا د غرونو په یوه لویه ژوره کې ولاړ دی، د ګردېز سیند په پورتنۍ برخه خړوبېږي چې سوېل ته د اب ایستاده تر ارامه جهیل ځي. لوړه، سړه ځمکه ده — او هلته ناست دی چې دوه زړې لارې ګډېږي.',
          },
          {
            en: 'One road comes from India through the Kurram valley and the Paiwar pass, hard and old, bound for Ghazni. The other is the Kabul–Khost road, through Logar and over the Altimur pass at 2,694 metres. Whoever held Gardez held the junction — the Encyclopaedia Iranica’s geography of the town is a strategist’s geography.',
            fa: 'یک راه از هند از درهٔ کرم و گذرگاه پیوار می‌آید، سخت و کهن، به سوی غزنی. دیگری راه کابل–خوست است، از لوگر و بر گذرگاه التیمور در ۲٬۶۹۴ متر. هر که گردیز را داشت چهارراه را داشت — جغرافیای شهر در ایرانیکا جغرافیای راهبردشناس است.',
            ps: 'یوه لار له هند څخه د کرم درې او پیوار له کوتل راځي، سخته او زړه، د غزني پر لور. بله د کابل–خوست لار ده، له لوګر او پر التیمور کوتل په ۲٬۶۹۴ مترو. چا چې ګردېز درلود څلورلارې یې درلوده — په ایرانیکا کې د ښار جغرافیه د ستراتیژۍ پوه جغرافیه ده.',
          },
        ],
      },
      {
        heading: { en: 'The Bala Hisar and the four quarters', fa: 'بالاحصار و چهار محله', ps: 'بالاحصار او څلور محلې' },
        body: [
          {
            en: 'The hills of the depression are natural fortified positions, and the town began on one of them. The Bala Hesar — the high fortress — still stands on its mound, and at its foot lies the old town in its four quarters, among them the smiths’ quarter, Qarya-ye Ahangaran, where the metalworkers lived by their trade’s name.',
            fa: 'تپه‌های گودال جایگاه‌های دژی طبیعی‌اند و شهر بر یکی از آن‌ها آغاز شد. بالاحصار — دژ بلند — هنوز بر تپه‌اش ایستاده است، و در پایش شهر کهن در چهار محله‌اش خفته، در میان‌شان محلهٔ آهنگران، قریهٔ آهنگران، که فلزکاران با نام پیشه‌شان آنجا می‌زیستند.',
            ps: 'د ژورې غونډۍ طبیعي کلا ځایونه دي او ښار په یوه یې پیل شو. بالاحصار — لوړه کلا — اوس هم پر غونډۍ یې ولاړه ده، او تر پښو لاندې یې زوړ ښار په څلورو محلو کې پروت دی، په منځ کې یې د اهنګرانو محله، قریه اهنګران، چې فلزکاران پکې د خپل کسب په نوم اوسېدل.',
          },
          {
            en: 'Around the town, the ground has given up its deeper layers: coins of Indo-Greek, Hephthalite and Turki Shahi kings, and Hindu marble statues of the seventh and eighth centuries — the finds that tell of the centuries before Islam, told in their own story in this library.',
            fa: 'پیرامون شهر، زمین لایه‌های ژرف‌ترش را داده است: سکه‌های پادشاهان هندو-یونانی، هفتالی و ترکی‌شاهی، و پیکره‌های مرمرین هندو از قرن‌های هفتم و هشتم — یافته‌هایی که از قرن‌های پیش از اسلام می‌گویند و در این کتابخانه داستان خود را دارند.',
            ps: 'د ښار شاوخوا، ځمکې خپلې ژورې طبقې ورکړې دي: د هندو-یوناني، هفتالي او ترکي شاهي پاچاهانو سکې، او د اوومې او اتمې پېړۍ هندو مرمر بوتان — هغه موندنې چې له اسلام دمخه پېړیو وايي او په دې کتابتون کې خپله کیسه لري.',
          },
        ],
      },
      {
        heading: { en: 'Surrenders and sieges', fa: 'تسلیم‌ها و محاصره‌ها', ps: 'تسلیمېدنې او کلابندۍ' },
        body: [
          {
            en: 'For a century and a half Gardez was the centre of a Kharijite petty principality, ruled by the local Aflahid dynasty and tied to the Lawiks of Ghazni. In 870 its ruler, Abu Mansur Aflah, surrendered to Ya‘qub b. Layth, the first Saffarid, and became his vassal — the town chose submission over destruction, and kept its name and its life.',
            fa: 'یک قرن و نیم گردیز مرکز شاهزاده‌نشین کوچکی خوارج بود، زیر دودمان محلی افلاحی و پیوسته با لاویک‌های غزنی. در ۸۷۰ فرمانروایش، ابو منصور افلح، به یعقوب بن لیث، نخستین صفاری، تسلیم شد و دست‌نشانده‌اش گشت — شهر تسلیم را بر ویرانی برگزید و نام و جانش را نگه داشت.',
            ps: 'یو نیم قرن ګردېز د خوارجو د کوچنۍ شاهزاده‌واکمنۍ مرکز و، د سیمه‌ییزې افلاحي کورنۍ لاندې او د غزني له لاویکانو سره تړلی. په ۸۷۰ کې یې واکمن، ابو منصور افلح، لومړي صفاري یعقوب بن لیث ته تسلیم شو او د هغه تابع شو — ښار تسلیمېدنه پر ویجاړۍ غوره کړه او نوم او ژوند یې وساتل.',
          },
          {
            en: 'The later beats are a fortress’s beats: Bilgetigin of Ghazni killed beneath its walls in 974–75; absorption into the Ghaznavid empire; capture for the Ghurids in 1162; and in the sixteenth century a Mughal district headquarters “renowned for its multi-storied houses”, in Babur’s own telling. Through all of it, Iranica notes, the settlement “has retained its name since its appearance in the sources” — Gardez is a name that never changed hands.',
            fa: 'ضرب‌های بعدی ضرب‌های دژی‌اند: بیلگتگینِ غزنی در ۹۷۴–۷۵ زیر دیوارهایش کشته شد؛ جذب در امپراتوری غزنوی؛ گرفتن برای غوریان در ۱۱۶۲؛ و در قرن شانزدهم مرکز یک تومان مغولی «نام‌آور به خانه‌های چندطبقه‌اش»، به روایت خود بابر. در همهٔ این‌ها، ایرانیکا یاد می‌کند، آبادی «نامش را از هنگام پدیدارشدنش در منابع نگه داشته است» — گردیز نامی است که هرگز دست‌به‌دست نشد.',
            ps: 'وروستي ضربونه د کلایي ضربونه دي: د غزني بیلګتګین په ۹۷۴–۷۵ کې تر دېوالونو لاندې یې ووژل شو؛ په غزنوي امپراتورۍ کې جذب؛ په ۱۱۶۲ کې د غوریانو لپاره نیول؛ او په شپاړسمه پېړۍ کې د مغولو د تومان مرکز «په څو پوړیزو کورونو مشهور»، د بابر په خپله وینا. په دې ټولو کې، ایرانیکا یادوي، مېشت ځای «خپل نوم د سرچینو کې د راڅرګندېدو له وخته ساتلی دی» — ګردېز هغه نوم دی چې هېڅکله لاس په لاس نه شو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Gardez stands at 2,300 m, commanding the Kurram–Paiwar road to Ghazni and the Kabul–Khost road over the Altimur pass (2,694 m).', fa: 'گردیز در ۲٬۳۰۰ متر ایستاده است، مسلط بر راه کرم–پیوار به غزنی و راه کابل–خوست بر گذرگاه التیمور (۲٬۶۹۴ متر).', ps: 'ګردېز په ۲٬۳۰۰ مترو کې ولاړ دی، پر کرم–پیوار لار غزني ته او د کابل–خوست لار پر التیمور کوتل (۲٬۶۹۴ متره) واکمن.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
      { text: { en: 'In 870 Abu Mansur Aflah of Gardiz surrendered to Ya‘qub b. Layth, the first Saffarid, and became his vassal.', fa: 'در ۸۷۰ ابو منصور افلحِ گردیز به یعقوب بن لیث، نخستین صفاری، تسلیم شد و دست‌نشانده‌اش گشت.', ps: 'په ۸۷۰ کې د ګردېز ابو منصور افلح لومړي صفاري یعقوب بن لیث ته تسلیم شو او د هغه تابع شو.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
      { text: { en: 'Bilgetigin of Ghazni was killed beneath Gardez’s walls in 974–75; the town was taken for the Ghurids in 1162.', fa: 'بیلگتگینِ غزنی در ۹۷۴–۷۵ زیر دیوارهای گردیز کشته شد؛ شهر در ۱۱۶۲ برای غوریان گرفته شد.', ps: 'د غزني بیلګتګین په ۹۷۴–۷۵ کې د ګردېز تر دېوالونو لاندې ووژل شو؛ ښار په ۱۱۶۲ کې د غوریانو لپاره ونیول شو.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Gardīz i. Geography and History', url: 'https://www.iranicaonline.org/articles/gardiz-i-geography-and-history/' },
    ],
    credits: [
      'Hero photograph: 1st Lt. John Severns (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['gardezi-historian', 'gardez-ganesha', 'paktia-german-years'],
  },
  {
    slug: 'gardez-ganesha',
    sections: [
      {
        heading: { en: 'The surprise in the museum', fa: 'شگفتی در موزیم', ps: 'په موزیم کې حیرانتیا' },
        body: [
          {
            en: 'Among the objects that carry Gardez’s name to the world is one nobody expects at 2,300 metres in the Afghan highlands: a Ganesha in marble — the elephant-headed Hindu god, carved with care and found in the vicinity of the town.',
            fa: 'در میان چیزهایی که نام گردیز را به جهان می‌برند یکی است که هیچ‌کس در ۲٬۳۰۰ متر در بلندی‌های افغانستان انتظارش را ندارد: گانشایی از مرمر — خدای فیل‌سر هندو، با دقت تراشیده و در همسایگی شهر یافته‌شده.',
            ps: 'په هغو شیانو کې چې د ګردېز نوم نړۍ ته وړي یو هغه دی چې هېڅوک یې په ۲٬۳۰۰ مترو کې د افغانستان په لوړو کې تمه نه لري: له مرمرو یو ګنېشا — فیل‌سری هندو خدای، په دقت توږل شوی او د ښار په ګاونډ کې موندل شوی.',
          },
          {
            en: 'The statue is not alone in its layer. The Encyclopaedia Iranica records Hindu marble statues of the seventh and eighth centuries discovered around Gardez, alongside coins of Indo-Greek, Hephthalite and Turki Shahi kings — a whole sequence of the worlds that used this crossroads.',
            fa: 'پیکره در لایه‌اش تنها نیست. دایرةالمعارف ایرانیکا پیکره‌های مرمرین هندو از قرن‌های هفتم و هشتم را ثبت می‌کند که پیرامون گردیز کشف شده‌اند، در کنار سکه‌های پادشاهان هندو-یونانی، هفتالی و ترکی‌شاهی — رشته‌ای کامل از جهان‌هایی که از این چهارراه بهره بردند.',
            ps: 'بوت په خپله طبقه کې یوازې نه دی. ایرانیکا انسایکلوپیډیا د اوومې او اتمې پېړۍ هندو مرمر بوتان ثبت کوي چې د ګردېز شاوخوا کشف شوي دي، د هندو-یوناني، هفتالي او ترکي شاهي پاچاهانو د سکو تر څنګ — د هغو نړیو یوه بشپړه لړۍ چې دا څلورلارې یې کاروله.',
          },
        ],
        image: {
          src: worldMedia('gardez-ganesha/s1.webp'),
          caption: { en: 'The marble Ganesha of Gardez — the elephant-headed god in the high southeast.', fa: 'گانشای مرمرین گردیز — خدای فیل‌سر در جنوب‌شرق بلند.', ps: 'د ګردېز مرمر ګنېشا — په لوړ سوېل ختیځ کې فیل‌سری خدای.' },
          credit: P('ISKapoor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ganesha_from_Gardez.jpg'),
        },
      },
      {
        heading: { en: 'An inscription, read carefully', fa: 'کتیبه‌ای، با دقت خوانده', ps: 'یو ډبرلیک، په دقت لوستل شوی' },
        body: [
          {
            en: 'The statue carries an inscription. A detail photograph of it is catalogued on Wikimedia Commons under a reading of the king it names — “Maharajadhiraja Shri Shahi Kimgalau”, a great king of the Shahi line. This library prints that name as the catalogue’s reading, attributed and no more, until a scholarly edition of the inscription is checked: an honest caption for an object still being read.',
            fa: 'پیکره کتیبه‌ای دارد. عکس جزئیات آن در ویکی‌مدیا کامنز زیر خوانشی از پادشاهی که نام می‌برد کاتالوگ شده است — «ماهاراجادیراجا شری شاهی کیمگالاو»، پادشاه بزرگی از دودمان شاهی. این کتابخانه آن نام را چون خوانش کاتالوگ چاپ می‌کند، با نسبت‌دادن و نه بیشتر، تا ویراست علمی کتیبه بررسی شود: زیرنویسی صادقانه برای چیزی که هنوز خوانده می‌شود.',
            ps: 'بوت یو ډبرلیک لري. د هغه جزئی انځور په ویکیمیډیا کامنز کې د هغه پاچا د لوستنې لاندې کاټالوګ شوی چې نوموي یې — «ماهاراجادیراجا شري شاهي کیمګالاو»، د شاهي کورنۍ یو لوی پاچا. دا کتابتون هغه نوم د کاټالوګ د لوستنې په توګه چاپوي، په منسوبولو او نه ډېر، تر هغه چې د ډبرلیک علمي ویراست وڅېړل شي: د هغه شي لپاره رښتینی شرح چې لا لوستل کېږي.',
          },
          {
            en: 'What is firm is Iranica’s frame: Hindu marble statues of the seventh–eighth centuries, found at Gardez. Before the fortress town of the Islamic centuries, this crossroads had temples too — the Ganesha is their surviving witness.',
            fa: 'آنچه استوار است چارچوب ایرانیکاست: پیکره‌های مرمرین هندو از قرن‌های هفتم–هشتم، یافته در گردیز. پیش از شهر دژی قرن‌های اسلامی، این چهارراه پرستشگاه‌ها نیز داشت — گانشا گواه بازماندهٔ آنان است.',
            ps: 'ټینګ شی د ایرانیکا چوکاټ دی: د اوومې–اتمې پېړۍ هندو مرمر بوتان، په ګردېز کې موندل شوي. د اسلامي پېړیو تر کلا ښار دمخه، دې څلورلارې معبدونه هم درلودل — ګنېشا یې پاتې شاهد دی.',
          },
        ],
      },
      {
        heading: { en: 'A thin, honest layer', fa: 'لایه‌ای نازک و صادقانه', ps: 'یوه نرۍ، رښتینې طبقه' },
        body: [
          {
            en: 'Gardez’s pre-Islamic layer is real but thinly published — a horizon of statues and coins, not a excavated city laid bare. This page prints exactly that: Iranica’s statue horizon and the object’s own photograph, and no more.',
            fa: 'لایهٔ پیشااسلامی گردیز واقعی اما کم‌چاپ‌شده است — افقی از پیکره‌ها و سکه‌ها، نه شهری کاویده و آشکارشده. این صفحه دقیقاً همان را چاپ می‌کند: افق پیکره‌ها نزد ایرانیکا و عکس خود چیز، و نه بیشتر.',
            ps: 'د ګردېز له اسلام دمخه طبقه رښتینې خو لږ خپره شوې ده — د بوتانو او سکو یو افق، نه یو کېندل شوی ښکاره ښار. دا پاڼه کره هماغه چاپوي: د ایرانیکا د بوتانو افق او پخپله د شي انځور، او نه ډېر.',
          },
          {
            en: 'That restraint is the story’s strength. A marble god in the highlands does not need invention around him: the road that carried Hindu kings’ coins into a mountain town carried their gods as well, and one of them is still here to be looked at.',
            fa: 'این خودداری نیرومندی داستان است. خدای مرمرین در بلندی‌ها به اختراع پیرامونش نیاز ندارد: راهی که سکه‌های پادشاهان هندو را به شهر کوهستانی آورد خدایان‌شان را نیز آورد، و یکی از آنان هنوز اینجاست تا دیده شود.',
            ps: 'دا ځان ساتنه د کیسې ځواک دی. په لوړو کې یو مرمر خدای شاوخوا اختراع ته اړتیا نه لري: هغه لار چې د هندو پاچاهانو سکې یې غرني ښار ته راوړې خدایان یې هم راوړل، او یو یې اوس هم دلته دی چې وکتل شي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Hindu marble statues of the 7th–8th centuries have been discovered in Gardez’s vicinity, with Indo-Greek, Hephthalite and Turki Shahi coins.', fa: 'پیکره‌های مرمرین هندو از قرن‌های هفتم–هشتم در همسایگی گردیز کشف شده‌اند، با سکه‌های هندو-یونانی، هفتالی و ترکی‌شاهی.', ps: 'د اوومې–اتمې پېړۍ هندو مرمر بوتان د ګردېز په ګاونډ کې کشف شوي دي، د هندو-یوناني، هفتالي او ترکي شاهي سکو سره.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
      { text: { en: 'The Ganesha carries an inscription; its king’s name is printed here only as the Commons catalogue’s reading, pending a scholarly edition.', fa: 'گانشا کتیبه‌ای دارد؛ نام پادشاهش اینجا تنها چون خوانش کاتالوگ کامنز چاپ می‌شود، در انتظار ویراست علمی.', ps: 'ګنېشا یو ډبرلیک لري؛ د پاچا نوم یې دلته یوازې د کامنز کاټالوګ د لوستنې په توګه چاپېږي، د علمي ویراست په تمه.' }, source: 'Wikimedia Commons, Category: Gardez' },
      { text: { en: 'The hero photograph shows Gardez under snow in February 2012; the statue itself appears inside the story.', fa: 'عکس اصلی گردیز را زیر برف در فبروری ۲۰۱۲ نشان می‌دهد؛ خود پیکره در درون داستان می‌آید.', ps: 'اصلي انځور ګردېز د ۲۰۱۲ په فبرورۍ کې تر واورو لاندې ښيي؛ پخپله بوت د کیسې دننه راځي.' }, source: 'Wikimedia Commons file record' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Gardīz i. Geography and History', url: 'https://www.iranicaonline.org/articles/gardiz-i-geography-and-history/' },
    ],
    credits: [
      'Hero photograph: Spc. Ken Scar (U.S. Army) — public domain — via Wikimedia Commons.',
      'Section photograph: ISKapoor — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['gardez-fortress', 'gardezi-historian', 'zunbils-of-zabulistan'],
  },
  {
    slug: 'paktika-province-birth',
    sections: [
      {
        heading: { en: 'One southern province', fa: 'یک ولایت جنوبی', ps: 'یو سویلي ولایت' },
        body: [
          {
            en: 'Until the 1960s the Afghan southeast was one Southern Province. In the world the Afghanistan Analysts Network maps for 1924, Khost was a district of the Hukumat-e Ala-ye Janubi — the Southern Great-District — and Gardez, Urgun and Katawaz were governed inside the same southern frame.',
            fa: 'تا دههٔ ۱۹۶۰ جنوب‌شرق افغانستان یک ولایت جنوبی بود. در جهانی که شبکهٔ تحلیلگران افغانستان برای ۱۹۲۴ نقشه می‌کشد، خوست ولسوالی‌ای از حکومت اعلای جنوبی بود — ناحیهٔ بزرگ جنوبی — و گردیز، ارگون و کتواز در همان چارچوب جنوبی اداره می‌شدند.',
            ps: 'تر ۱۹۶۰ لسیزې پورې د افغانستان سوېل ختیځ یو سویلي ولایت و. په هغه نړۍ کې چې د افغانستان شنونکو شبکه یې د ۱۹۲۴ لپاره نقشه کوي، خوست د حکومت اعلای جنوبي یوه ولسوالي وه — سویلي لویه ناحیه — او ګردېز، ارګون او کټواز په هماغه سویلي چوکاټ کې اداره کېدل.',
          },
          {
            en: 'Paktika’s story begins inside that frame: the southernmost part of what Afghans call Loya Paktia, Greater Paktia — the old country of Gardez, Khost, Urgun and Katawaz, one region long before it was three provinces.',
            fa: 'داستان پکتیکا در درون آن چارچوب آغاز می‌شود: جنوبی‌ترین بخش آنچه افغان‌ها لویه پکتیا می‌خوانند، پکتیای بزرگ — سرزمین کهن گردیز، خوست، ارگون و کتواز، ناحیه‌ای واحد بسی پیش از آن‌که سه ولایت شود.',
            ps: 'د پکتیکا کیسه په هغه چوکاټ کې دننه پیلېږي: د هغه تر ټولو سویلي برخه چې افغانان یې لویه پکتیا بولي، لویه پکتیا — د ګردېز، خوست، ارګون او کټواز زړه ځمکه، یوه ناحیه تر هغه ډېر دمخه چې درې ولایتونه شي.',
          },
        ],
        image: {
          src: worldMedia('paktika-province-birth/s1.webp'),
          caption: { en: 'Men at the Sharana bazaar in 2010 — the young capital’s market, a generation after the move from Urgun.', fa: 'مردان در بازار شرنه در ۲۰۱۰ — بازار پایتخت جوان، نسلی پس از جابه‌جایی از ارگون.', ps: 'په ۲۰۱۰ کې د شرنې په بازار کې سړي — د ځوانې پلازمېنې بازار، له ارګون څخه د خوځېدو یو نسل وروسته.' },
          credit: P('Spc. Lorenzo Ware (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_men_sit_at_the_Sharana_bazaar_in_western_Paktika_province,_Afghanistan,_Aug._21,_2010_100821-A-OD503-055.jpg'),
        },
      },
      {
        heading: { en: '1964 on paper', fa: '۱۹۶۴ بر کاغذ', ps: '۱۹۶۴ پر کاغذ' },
        body: [
          {
            en: 'The split begins in the reorganisation of the 1960s. The Afghan historian Ghobar, writing in 1967, already speaks of a Paktia province established three years earlier — in 1964, the Afghanistan Analysts Network notes, “when the southern province was split into Paktia and Paktika”. On paper, Paktika exists from 1964.',
            fa: 'تقسیم در بازسازمان‌دهی دههٔ ۱۹۶۰ آغاز می‌شود. تاریخ‌نگار افغان غبار، در نوشتهٔ ۱۹۶۷، از ولایت پکتیا سخن می‌گوید که سه سال پیش‌تر تأسیس شده بود — در ۱۹۶۴، شبکهٔ تحلیلگران افغانستان یاد می‌کند، «وقتی ولایت جنوبی به پکتیا و پکتیکا تقسیم شد». بر کاغذ، پکتیکا از ۱۹۶۴ وجود دارد.',
            ps: 'وېش د ۱۹۶۰ لسیزې په بیا تنظیم کې پیلېږي. افغان تاریخ لیکونکی غبار، په ۱۹۶۷ لیکنه کې، د پکتیا ولایت خبرې کوي چې درې کاله دمخه جوړ شوی و — په ۱۹۶۴ کې، د افغانستان شنونکو شبکه یادوي، «کله چې سویلي ولایت په پکتیا او پکتیکا ووېشل شو». پر کاغذ، پکتیکا له ۱۹۶۴ څخه شته.',
          },
          {
            en: 'But paper is not practice. Through the 1960s and 1970s the Urgun–Katawaz province appears on some maps in draft form — a 1973 University of Nebraska at Omaha map shows a draft “new province of Paktika” — while the territory was in practice run as large districts under Paktia and Ghazni. The reference record is genuinely tangled, and this page says so rather than smoothing it.',
            fa: 'اما کاغذ عمل نیست. در دهه‌های ۱۹۶۰ و ۱۹۷۰ ولایت ارگون–کتواز بر برخی نقشه‌ها به شکل پیش‌نویس می‌آید — نقشهٔ ۱۹۷۳ پوهنتون نبراسکا در اوماها «ولایت نو پکتیکا» را پیش‌نویس نشان می‌دهد — در حالی که سرزمین در عمل چون ولسوالی‌های بزرگ زیر پکتیا و غزنی اداره می‌شد. ثبت مرجع براستی درهم است، و این صفحه چنین می‌گوید نه آن‌که هموارش کند.',
            ps: 'خو کاغذ عمل نه دی. په ۱۹۶۰ او ۱۹۷۰ لسیزو کې د ارګون–کټواز ولایت په ځینو نقشو کې په مسوده بڼه راځي — د نبراسکا پوهنتون د اوماها ۱۹۷۳ نقشه «نوی پکتیکا ولایت» مسوده ښيي — په داسې حال کې چې ځمکه په عمل کې د پکتیا او غزني لاندې د لویو ولسوالیو په توګه اداره کېده. مرجع ثبت رښتیا ګډوډ دی، او دا پاڼه داسې وايي نه دا چې هموار یې کړي.',
          },
        ],
      },
      {
        heading: { en: '1979 in force', fa: '۱۹۷۹ در عمل', ps: '۱۹۷۹ په عمل کې' },
        body: [
          {
            en: 'The capital moved first. In the 1970s the seat of government shifted from Urgun — the old fortress town, hard to reach in the mountains — to Sharana, on the side of the Kabul–Ghazni–Kandahar highway. Administration walked toward the road before the province legally existed.',
            fa: 'پایتخت نخست جابه‌جا شد. در دههٔ ۱۹۷۰ نشستگاه حکومت از ارگون — شهر دژی کهن، دشواررس در کوه‌ها — به شرنه منتقل شد، در سوی شاهراه کابل–غزنی–قندهار. اداره پیش از آن‌که ولایت قانوناً وجود داشته باشد به سوی راه رفت.',
            ps: 'پلازمېنه لومړۍ وخوځېده. په ۱۹۷۰ لسیزه کې د حکومت ځای له ارګون څخه — زوړ کلا ښار، په غرونو کې سخت رسېدونکی — شرنې ته ولېږدېده، د کابل–غزني–کندهار لویې لارې په خوا. اداره مخکې له دې چې ولایت په قانوني توګه وي د لارې پر لور ولاړه.',
          },
          {
            en: 'The formal birth followed in 1979: the modern province of Paktika was established, merging the Large District of Urgun with the Large District of Katawaz. So the province keeps two birthdays — 1964 on paper, 1979 in force — and this library prints both, attributed, and no single bare year. Sharana remains the capital; Urgun remains the largest town: a province whose own documents disagree about its age.',
            fa: 'زادن رسمی در ۱۹۷۹ در پی آمد: ولایت نوین پکتیکا تأسیس شد، با ادغام ولسوالی بزرگ ارگون با ولسوالی بزرگ کتواز. پس ولایت دو زادروز دارد — ۱۹۶۴ بر کاغذ، ۱۹۷۹ در عمل — و این کتابخانه هر دو را چاپ می‌کند، با نسبت‌دادن، و هیچ سال تنهایی را برهنه نه. شرنه پایتخت مانده است؛ ارگون بزرگ‌ترین شهر مانده است: ولایتی که اسناد خودش دربارهٔ عمرش اختلاف دارند.',
            ps: 'رسمي زېږون په ۱۹۷۹ کې ورپسې راغی: د پکتیکا عصري ولایت جوړ شو، د ارګون لویه ولسوالي یې د کټواز له لویې ولسوالۍ سره ګډه کړه. نو ولایت دوه زېږونونه لري — ۱۹۶۴ پر کاغذ، ۱۹۷۹ په عمل کې — او دا کتابتون دواړه چاپوي، په منسوبولو، او هېڅ یوازې کال بربنډ نه. شرنه پلازمېنه پاتې ده؛ ارګون تر ټولو لوی ښار پاتې دی: هغه ولایت چې خپل اسناد یې د عمر په اړه اختلاف لري.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Ghobar, writing in 1967, already speaks of Paktia established in 1964 “when the southern province was split into Paktia and Paktika”.', fa: 'غبار، در نوشتهٔ ۱۹۶۷، از پکتیای تأسیس‌شده در ۱۹۶۴ سخن می‌گوید «وقتی ولایت جنوبی به پکتیا و پکتیکا تقسیم شد».', ps: 'غبار، په ۱۹۶۷ لیکنه کې، د ۱۹۶۴ جوړې شوې پکتیا خبرې کوي «کله چې سویلي ولایت په پکتیا او پکتیکا ووېشل شو».' }, source: 'Ruttig & Noack, Afghanistan Analysts Network (2024), after Ghobar (1967)' },
      { text: { en: 'The modern province was formally established in 1979, merging the large districts of Urgun and Katawaz — the second of its two birthdays.', fa: 'ولایت نوین رسماً در ۱۹۷۹ تأسیس شد، با ادغام ولسوالی‌های بزرگ ارگون و کتواز — دومین از دو زادروزش.', ps: 'عصري ولایت په رسمي توګه په ۱۹۷۹ کې جوړ شو، د ارګون او کټواز لویې ولسوالۍ یې ګډې کړې — د دوو زېږونونو دویم یې.' }, source: 'Paktika administrative-history record (Grade B)' },
      { text: { en: 'In the 1970s the capital moved from Urgun to Sharana, which remains the capital; Urgun remains the largest town.', fa: 'در دههٔ ۱۹۷۰ پایتخت از ارگون به شرنه جابه‌جا شد، که پایتخت مانده است؛ ارگون بزرگ‌ترین شهر مانده است.', ps: 'په ۱۹۷۰ لسیزه کې پلازمېنه له ارګون څخه شرنې ته وخوځېده، چې پلازمېنه پاتې ده؛ ارګون تر ټولو لوی ښار پاتې دی.' }, source: 'Paktika administrative-history record (Grade B)' },
    ],
    sources: [
      { label: 'Ruttig & Noack — The Khost Rebellion of 1924 (Afghanistan Analysts Network, 2024)', url: 'https://www.afghanistan-analysts.org/en/wp-content/uploads/sites/2/2024/12/Khost-Rebellion-of-1924.pdf' },
      { label: 'Paktika — administrative history (reference record)' },
    ],
    credits: [
      'Hero photograph: Spc. Alex Amen (U.S. Army) — public domain — via Wikimedia Commons.',
      'Section photograph: Spc. Lorenzo Ware (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['paktika-herodotus', 'paktika-earthquake', 'khost-rebellion-1924'],
  },

  {
    slug: 'surkh-kotal',
    sections: [
      {
        heading: { en: 'A province named by a temple', fa: 'ولایتی نام‌گرفته از معبدی', ps: 'په یوه معبد نومول شوی ولایت' },
        body: [
          {
            en: 'Start with the province’s own name. Baghlan, the Encyclopaedia Iranica explains, comes from the Bactrian word bagolango — “image-temple”. The word survives because it was carved in stone at Surkh Kotal, in the inscription catalogued as SK4, where the temple names itself.',
            fa: 'با نام خود ولایت آغاز کنید. بغلان، دایرةالمعارف ایرانیکا توضیح می‌دهد، از واژهٔ باختری باگولانگو می‌آید — «بت‌خانه». واژه مانده است چون در سنگ در سرخ‌کوتل کنده شد، در کتیبه‌ای که SK4 فهرست شده، آنجا که معبد خود را نام می‌برد.',
            ps: 'د ولایت په خپل نوم پیل وکړئ. بغلان، ایرانیکا انسایکلوپیډیا تشریح کوي، د باختري کلمې باګولانګو څخه راځي — «بت خونه». کلمه پاتې ده ځکه په سرخ کوتل کې په ډبره کېندل شوې وه، په هغه ډبرلیک کې چې SK4 کټالوګ شوی، هلته چې معبد ځان نوموي.',
          },
          {
            en: 'The complex stands on a hill some 15 kilometres north-west of Pul-i-Khumri, on the road to Balkh: a dynastic fire-temple of the Kushan emperors, whose full name the inscriptions give as Kanēško oanindo bagolango — the Kanishka-Victory-Temple.',
            fa: 'محوطه بر تپه‌ای نزدیک ۱۵ کیلومتر شمال‌غرب پلخمری ایستاده است، بر راه بلخ: آتشکده‌ای دودمانی از امپراتوران کوشانی، که کتیبه‌ها نام کامل‌اش را کانشکو اوانیندو باگولانگو می‌دهند — معبد پیروزی کانیشکا.',
            ps: 'کمپلېکس په یوه غونډۍ ولاړ دی نږدې ۱۵ کیلومتره د پلخمري شمال لوېدیځ، د بلخ پر لار: د کوشاني امپراتورانو یوه کورني اور معبد، چې ډبرلیکونه یې بشپړ نوم کانشکو اوانیندو باګولانګو ورکوي — د کانیشکا د بریا معبد.',
          },
        ],
        image: {
          src: worldMedia('surkh-kotal/s1.webp'),
          caption: { en: 'The emperor’s statue from Surkh Kotal, in the National Museum — photographed in the 1960s.', fa: 'پیکرهٔ امپراتور از سرخ‌کوتل، در موزیم ملی — عکس‌گرفته در دههٔ ۱۹۶۰.', ps: 'د امپراتور مجسمه له سرخ کوتل، په ملي موزیم کې — په ۱۹۶۰ لسیزه کې عکس اخیستل شوې.' },
          credit: P('Afghanistan in the Early 1960s', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Probable_statue_of_Kanishka,_Surkh_Kotal._Kabul_Museum_(2nd_century_CE).jpg'),
        },
      },
      {
        heading: { en: 'Ashes, emperors, inscriptions', fa: 'خاکستر، امپراتوران، کتیبه‌ها', ps: 'ایرې، امپراتوران، ډبرلیکونه' },
        body: [
          {
            en: 'The French archaeological delegation, DAFA, excavated the hill from 1951 to 1963. They found a cella — the temple’s inner sanctuary — a subsidiary fire-temple still holding fine ashes after eighteen centuries, and statues of at least two Kushan emperors, one of them matching a coin portrait of Huvishka.',
            fa: 'هیأت باستان‌شناسی فرانسه، DAFA، تپه را از ۱۹۵۱ تا ۱۹۶۳ کاوش کرد. سلایی یافتند — نیایشگاه درونی معبد — آتشکده‌ای فرعی که هنوز پس از هجده قرن خاکستر نرم داشت، و پیکره‌های دست‌کم دو امپراتور کوشانی، یکی از آنان همانند چهرهٔ سکهٔ هوویشکا.',
            ps: 'فرانسوي لرغونپوهنې پلاوي، DAFA، غونډۍ له ۱۹۵۱ تر ۱۹۶۳ وکیندله. یوه سلا یې وموندله — د معبد دننی عبادتځای — یو فرعي اور معبد چې اتلس پېړۍ وروسته یې لا نرمې ایرې درلودې، او د لږ تر لږه دوو کوشاني امپراتورانو مجسمې، یوه یې د هوویشکا د سکې له انځور سره سمون خوري.',
          },
          {
            en: 'The Archaeology magazine account of the National Museum’s treasures adds the human scale: a statue of Kanishka himself stood here, and the site’s long inscription runs in the Kushan language written in Greek letters — Bactrian, the language that named the temple and, through it, the province.',
            fa: 'گزارش مجلهٔ باستان‌شناسی از گنجینه‌های موزیم ملی مقیاس انسانی را می‌افزاید: پیکرهٔ خود کانیشکا اینجا ایستاده بود، و کتیبهٔ دراز محوطه به زبان کوشانی با حروف یونانی می‌دود — باختری، زبانی که معبد را نامید و، از آن راه، ولایت را.',
            ps: 'د لرغونپوهنې مجلې راپور د ملي موزیم د خزانو انساني کچه زیاتوي: پخپله د کانیشکا مجسمه دلته ولاړه وه، او د ځای اوږد ډبرلیک په کوشاني ژبه په یوناني تورو ځي — باختري، هغه ژبه چې معبد یې ونوماوه او، له هغې لارې، ولایت.',
          },
        ],
      },
      {
        heading: { en: 'The dates, hedged as the source hedges them', fa: 'تاریخ‌ها، با همان احتیاط منبع', ps: 'نېټې، د سرچینې په هماغه احتیاط' },
        body: [
          {
            en: 'When was it built? Iranica’s answer carries its hedges, and this page keeps them: the temple was founded perhaps early in Kanishka’s reign — one inscription (SK2) is dated to year 289 of a probable Greco-Bactrian era beginning about 155 BC, which would put construction around AD 124 — and restored in year 31 of Kanishka’s own era, around AD 156. Perhaps, probable, around: the honesty is part of the exhibit.',
            fa: 'کی ساخته شد؟ پاسخ ایرانیکا احتیاط‌هایش را دارد، و این صفحه آنان را نگه می‌دارد: معبد شاید در آغاز فرمانروایی کانیشکا بنیاد شد — یک کتیبه (SK2) به سال ۲۸۹ از عصری احتمالی یونانی-باختری تاریخ دارد که نزدیک ۱۵۵ پیش از میلاد آغاز می‌شود، که ساخت را نزدیک ۱۲۴ میلادی می‌گذارد — و در سال ۳۱ عصر خود کانیشکا بازسازی شد، نزدیک ۱۵۶ میلادی. شاید، احتمالی، نزدیک: صداقت بخشی از نمایش است.',
            ps: 'کله جوړ شو؟ د ایرانیکا ځواب خپل احتیاطونه لري، او دا پاڼه هغه ساتي: معبد کېدای شي د کانیشکا د واکمنۍ په پیل کې بنسټ شو — یو ډبرلیک (SK2) د یوه احتمالي یوناني-باختري پېر ۲۸۹ کال ته نېټه لري چې نږدې ۱۵۵ مخزېږد پیلېږي، چې جوړونه به یې نږدې ۱۲۴ میلادي کړي — او د کانیشکا د خپل پېر په ۳۱ کال کې بیا جوړ شو، نږدې ۱۵۶ میلادي. کېدای شي، احتمالي، نږدې: رښتینولي د نندارې برخه ده.',
          },
          {
            en: 'In Islamic times the region took another name — Tokharestan — and the temple slept under its hill. But the older word outlived both: every letter addressed to Baghlan today still carries, unknowing, the name of Kanishka’s image-temple.',
            fa: 'در روزگار اسلامی ناحیه نام دیگری گرفت — تخارستان — و معبد زیر تپه‌اش خفت. اما واژهٔ کهن‌تر از هر دو زیست: هر نامه‌ای که امروز به بغلان نشانی می‌شود هنوز، نادانسته، نام بت‌خانهٔ کانیشکا را دارد.',
            ps: 'په اسلامي وختونو کې ناحیې بل نوم واخیست — تخارستان — او معبد د خپلې غونډۍ لاندې ویده شو. خو زړه کلمه له دواړو ژوندۍ پاتې شوه: هر لیک چې نن بغلان ته په نښه کېږي لا، په ناپوهۍ، د کانیشکا د بت خونې نوم لري.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('surkh-kotal/closer.webp'),
      caption: { en: 'The Surkh Kotal inscription stone — Bactrian words in Greek letters, in the National Museum.', fa: 'سنگ کتیبهٔ سرخ‌کوتل — واژه‌های باختری با حروف یونانی، در موزیم ملی.', ps: 'د سرخ کوتل ډبرلیک ډبره — باختري کلمې په یوناني تورو، په ملي موزیم کې.' },
      credit: P('Ninara', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Surkh_Kotal_inscription_in_Bactrian,_National_Museum_of_Afghanistan.jpg'),
    },
    facts: [
      { text: { en: 'Baghlan’s name comes from Bactrian bagolango, “image-temple”, preserved in the Surkh Kotal inscriptions.', fa: 'نام بغلان از باختری باگولانگو، «بت‌خانه»، می‌آید، نگه‌داشته در کتیبه‌های سرخ‌کوتل.', ps: 'د بغلان نوم له باختري باګولانګو، «بت خونه»، راځي، د سرخ کوتل په ډبرلیکونو کې ساتل شوی.' }, source: 'Encyclopaedia Iranica, “Baḡlān i. Kushan period”' },
      { text: { en: 'DAFA excavated Surkh Kotal from 1951 to 1963, finding a cella, a fire-temple with its ashes, and statues of at least two Kushan emperors.', fa: 'DAFA سرخ‌کوتل را از ۱۹۵۱ تا ۱۹۶۳ کاوش کرد، و سلایی، آتشکده‌ای با خاکسترش، و پیکره‌های دست‌کم دو امپراتور کوشانی یافت.', ps: 'DAFA سرخ کوتل له ۱۹۵۱ تر ۱۹۶۳ وکینده، او یوه سلا، یو اور معبد په خپلو ایرو، او د لږ تر لږه دوو کوشاني امپراتورانو مجسمې یې وموندلې.' }, source: 'Encyclopaedia Iranica, “Baḡlān i. Kushan period”' },
      { text: { en: 'The founding date is hedged in the source itself: perhaps around AD 124, restored around AD 156.', fa: 'تاریخ بنیاد در خود منبع با احتیاط است: شاید نزدیک ۱۲۴ میلادی، بازسازی نزدیک ۱۵۶ میلادی.', ps: 'د بنسټ نېټه پخپله سرچینه کې په احتیاط ده: کېدای شي نږدې ۱۲۴ میلادي، بیا جوړونه نږدې ۱۵۶ میلادي.' }, source: 'Encyclopaedia Iranica, “Baḡlān i. Kushan period”' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Baḡlān i. Kushan period', url: 'https://www.iranicaonline.org/articles/baglan-district-and-town-of-afghanistan/ba%e1%b8%a1lan-i-kushan-period/' },
      { label: 'Archaeology magazine (AIA) — Museum Under Siege: Afghanistan’s treasures', url: 'https://archive.archaeology.org/online/features/afghan/list.html' },
    ],
    credits: [
      'Hero photograph: Afghanistan in the Early 1960s — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Section photograph: Afghanistan in the Early 1960s — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Closer photograph: Ninara — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['kunduz-hoard', 'drapsaka-to-qataghan', 'ai-khanoum'],
  },
  {
    slug: 'khawak-pass',
    sections: [
      {
        heading: { en: 'Seven passes, one chief', fa: 'هفت گذرگاه، یک سرور', ps: 'اووه کوتلونه، یو مشر' },
        body: [
          {
            en: 'Seven passes lead out of the Panjhir valley toward Andarab, over the spine of the Hindu Kush. The chief of them, the ninth-edition Encyclopaedia Britannica records, is the Khawak. Whoever held the valley’s road to the north held the Khawak — and for two thousand years, everyone came this way.',
            fa: 'هفت گذرگاه از درهٔ پنجشیر به سوی اندراب می‌روند، بر ستون فقرات هندوکش. سرور آنان، دایرةالمعارف بریتانیکای چاپ نهم ثبت می‌کند، خواک است. هر که راه دره را به شمال داشت خواک را داشت — و دو هزار سال، همه از این راه آمدند.',
            ps: 'اووه کوتلونه د پنجشېر له درې د اندراب خوا ته ځي، د هندوکش پر ملا. مشر یې، د بریتانیکا انسایکلوپیډیا نهم چاپ ثبت کوي، خواک دی. چا چې د درې لار شمال ته درلوده خواک یې درلود — او دوه زره کاله، ټول له دې لارې راغلل.',
          },
          {
            en: 'Below the passes, the valley the road serves: populous and fruitful in Britannica’s description, irrigated orchards and mulberry gardens, where the Panjhir and Ghorband rivers meet near Charikar and the plain opens.',
            fa: 'زیر گذرگاه‌ها، دره‌ای که راه خدمتش می‌کند: پرجمعیت و پربار در توصیف بریتانیکا، باغ‌های آبیاری‌شده و باغ‌های توت، آنجا که رودهای پنجشیر و غوربند نزدیک چاریکار به هم می‌رسند و جلگه باز می‌شود.',
            ps: 'د کوتلونو لاندې، هغه دره چې لار یې خدمت کوي: په وګړو ډکه او حاصلخېزه د بریتانیکا په بیان کې، اوبه شوي باغونه او د توت باغونه، هلته چې د پنجشېر او غوربند سیندونه چاریکار ته نږدې سره یوځای کېږي او دښته پرانیستل کېږي.',
          },
        ],
      },
      {
        heading: { en: '644, 1398, 1838', fa: '۶۴۴، ۱۳۹۸، ۱۸۳۸', ps: '۶۴۴، ۱۳۹۸، ۱۸۳۸' },
        body: [
          {
            en: 'In 644 the Chinese pilgrim Hwen-Tsang — Xuanzang — crossed the Khawak from the south: a Buddhist monk over the roof of the Hindu Kush, on the same journey that took him through Kapisa and Lampaka, whose stories stand elsewhere in this library.',
            fa: 'در ۶۴۴ زائر چینی هوئن-تسانگ — شوان‌تسانگ — از خواک از جنوب گذشت: راهبی بودایی بر بام هندوکش، در همان سفری که او را از کاپیسا و لامپاکا برد، که داستان‌هایشان جای دیگر این کتابخانه ایستاده‌اند.',
            ps: 'په ۶۴۴ کې چینایي زیارت کوونکی هوین-څانګ — شوان‌څانګ — له خواک څخه له سوېل تېر شو: یو بودایي راهب د هندوکش پر بام، په هماغه سفر کې چې هغه یې له کاپیسا او لامپاکا تېر کړ، چې کیسې یې د دې کتابتون بل ځای ولاړې دي.',
          },
          {
            en: 'In 1398 Timur came through the neighbouring Tul Pass on his advance to India. And in 1838 the Scots explorer John Wood crossed the Khawak from the north — nearly twelve hundred years after the monk, on the same road, in the opposite direction.',
            fa: 'در ۱۳۹۸ تیمور از گذرگاه همسایهٔ تول در پیشروی‌اش به هند آمد. و در ۱۸۳۸ کاوشگر اسکاتلندی جان وود از خواک از شمال گذشت — نزدیک دوازده صد سال پس از راهب، بر همان راه، در جهت وارونه.',
            ps: 'په ۱۳۹۸ کې تیمور د ګاونډي تول له کوتل پر هند په خپل وړاندې تګ کې راغی. او په ۱۸۳۸ کې سکاټ کاشف جان ووډ له خواک څخه له شمال تېر شو — نږدې دولس سوه کاله وروسته له راهب، پر هماغه لار، په برعکس لور.',
          },
        ],
      },
      {
        heading: { en: 'The Alexander question, kept a question', fa: 'پرسش اسکندر، پرسش نگه‌داشته', ps: 'د سکندر پوښتنه، پوښتنه ساتل شوې' },
        body: [
          {
            en: 'One more crossing is claimed for this pass, and this page prints it exactly as its source does — as a question. The idea that Alexander the Great crossed here has been argued for centuries; Britannica itself flags it as uncertain, because it depends on identifying Drapsaka, a city of Alexander’s historians, with Andarab — an identification this library’s Kunduz story also prints with its hedge.',
            fa: 'یک گذر دیگر برای این گذرگاه ادعا می‌شود، و این صفحه آن را دقیقاً چنان چاپ می‌کند که منبع‌اش می‌کند — چون پرسش. اندیشهٔ این‌که اسکندر بزرگ از اینجا گذشت قرن‌ها بحث شده است؛ خود بریتانیکا آن را نامطمئن نشانی می‌کند، چون وابسته است به یکی‌دانستن دراپساکا، شهری از تاریخ‌نگاران اسکندر، با اندراب — یکی‌دانستنی که داستان کندز این کتابخانه نیز با احتیاط‌اش چاپ می‌کند.',
            ps: 'یو بل تېرېدنه د دې کوتل لپاره ادعا کېږي، او دا پاڼه هغه کره لکه سرچینه یې چې کوي چاپوي — د پوښتنې په توګه. هغه اندېښنه چې لوی سکندر له دې ځایه تېر شو پېړۍ بحث شوې ده؛ پخپله بریتانیکا هغه ناډاډه نښه کوي، ځکه هغه په دې تړلې ده چې دراپساکا، د سکندر د تاریخ لیکونکو یو ښار، له اندراب سره یو وبلل شي — هغه یو بلل چې د دې کتابتون د کندوز کیسه یې هم په احتیاط چاپوي.',
          },
          {
            en: 'A pass is a fact; a legend is a claim. The Khawak has carried enough verified history — a monk, a conqueror, an explorer — to need no borrowed glory.',
            fa: 'گذرگاهی واقعیتی است؛ افسانه‌ای ادعاست. خواک چندان تاریخ راستین برده است — راهبی، فاتحی، کاوشگری — که به شکوه عاریتی نیاز ندارد.',
            ps: 'کوتل یو حقیقت دی؛ افسانه یوه ادعا ده. خواک هومره تایید شوی تاریخ وړی دی — یو راهب، یو فاتح، یو کاشف — چې پور شوې ښکلا ته اړتیا نه لري.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Of the seven passes from the Panjhir valley to Andarab, the Khawak is the chief (Britannica, 9th edition).', fa: 'از هفت گذرگاه از درهٔ پنجشیر به اندراب، خواک سرور است (بریتانیکا، چاپ نهم).', ps: 'د پنجشېر له درې اندراب ته له اوو کوتلونو، خواک مشر دی (بریتانیکا، نهم چاپ).' }, source: 'Encyclopaedia Britannica, 9th edition, “Hindu Kush”' },
      { text: { en: 'Xuanzang crossed the Khawak from the south in 644; John Wood crossed from the north in 1838.', fa: 'شوان‌تسانگ در ۶۴۴ از خواک از جنوب گذشت؛ جان وود در ۱۸۳۸ از شمال گذشت.', ps: 'شوان‌څانګ په ۶۴۴ کې له خواک څخه له سوېل تېر شو؛ جان ووډ په ۱۸۳۸ کې له شمال تېر شو.' }, source: 'Encyclopaedia Britannica, 9th edition, “Hindu Kush”' },
      { text: { en: 'Britannica flags the Alexander crossing as uncertain — it depends on identifying Drapsaka with Andarab.', fa: 'بریتانیکا گذر اسکندر را نامطمئن نشانی می‌کند — وابسته است به یکی‌دانستن دراپساکا با اندراب.', ps: 'بریتانیکا د سکندر تېرېدنه ناډاډه نښه کوي — هغه په دې تړلې ده چې دراپساکا له اندراب سره یو وبلل شي.' }, source: 'Encyclopaedia Britannica, 9th edition, “Hindu Kush”' },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica, 9th edition — “Hindu Kush” (via Wikisource)', url: 'https://en.wikisource.org/wiki/Encyclop%C3%A6dia_Britannica,_Ninth_Edition/Hindu_Kush' },
    ],
    credits: [
      'Hero photograph: Jim Kelly — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['panjshir-silver', 'panjshir-1982', 'drapsaka-to-qataghan'],
  },

  {
    slug: 'gizab-district',
    sections: [
      {
        heading: { en: 'Moved without moving', fa: 'جابه‌جا بی‌آن‌که بجنبد', ps: 'بې له خوځېدو خوځېدلی' },
        body: [
          {
            en: 'In 2004, when Daykundi province was carved out of northern Uruzgan, the district of Gizab went with it. The Liaison Office’s provincial assessment records the sequel in one sentence: “Gizab was made part of Day Kundi in 2004, it has since been returned to Uruzgan.” A district that changed provinces twice, within living memory, without a single house moving.',
            fa: 'در ۲۰۰۴، وقتی ولایت دایکندی از ارزگان شمالی بریده شد، ولسوالی گیزاب با آن رفت. ارزیابی ولایتی دفتر رابط دنباله را در یک جمله ثبت می‌کند: «گیزاب در ۲۰۰۴ بخشی از دایکندی ساخته شد، از آن پس به ارزگان بازگردانده شده است.» ولسوالی‌ای که دو بار ولایت عوض کرد، در خاطرهٔ زنده، بی آن‌که یک خانه بجنبد.',
            ps: 'په ۲۰۰۴ کې، کله چې دایکندي ولایت له شمالي ارزګان پرې شو، د ګیزاب ولسوالي ورسره لاړه. د اړیکو دفتر ولایتي ارزونه پایله په یوه جمله کې ثبت کوي: «ګیزاب په ۲۰۰۴ کې د دایکندي برخه وګرځول شو، له هغه راهیسې ارزګان ته بېرته ورکړل شوی دی.» هغه ولسوالي چې دوه ځله یې ولایت بدل کړ، په ژوندۍ خاطره کې، بې له دې چې یو کور وخوځېږي.',
          },
          {
            en: 'The TLO assessment, written in 2009, does not give the year of the return — and so this page does not print one. What is documented is the fact and the direction: out in 2004, back by the time the assessors wrote.',
            fa: 'ارزیابی TLO، نوشته در ۲۰۰۹، سال بازگشت را نمی‌دهد — و پس این صفحه هیچ چاپ نمی‌کند. آنچه مستند است واقعیت و جهت است: بیرون در ۲۰۰۴، باز تا وقتی ارزیابان نوشتند.',
            ps: 'د TLO ارزونه، په ۲۰۰۹ کې لیکل شوې، د بېرته کېدو کال نه ورکوي — او نو دا پاڼه هېڅ نه چاپوي. هغه څه چې مستند دي حقیقت او لور دی: په ۲۰۰۴ کې بهر، بېرته تر هغه وخته چې ارزوونکو ولیکل.',
          },
        ],
      },
      {
        heading: { en: 'Why the line mattered', fa: 'چرا خط اهمیت داشت', ps: 'کرښه ولې مهمه وه' },
        body: [
          {
            en: 'The border was not drawn at random. Gizab is one of only two districts of today’s Uruzgan — with Khas Uruzgan — retaining a sizeable Hazara minority, in a province the 2004 split left overwhelmingly Pashtun. The TLO estimates the Hazara share of Uruzgan at about 8 percent, surviving mainly in these two districts.',
            fa: 'مرز تصادفی کشیده نشد. گیزاب یکی از تنها دو ولسوالی ارزگان امروز است — با خاص ارزگان — که اقلیت بزرگ هزاره را نگه می‌دارند، در ولایتی که تقسیم ۲۰۰۴ بیشتر پشتون گذاشت. TLO سهم هزارهٔ ارزگان را نزدیک ۸ درصد برآورد می‌کند، که بیشتر در این دو ولسوالی مانده است.',
            ps: 'پوله په تصادفي ډول نه وه راښکل شوې. ګیزاب د نن د ارزګان له یوازې دوو ولسوالیو څخه دی — له خاص ارزګان سره — چې لویه هزاره لږکۍ ساتي، په هغه ولایت کې چې د ۲۰۰۴ وېش ډېر پښتون پرېښود. TLO د ارزګان هزاره برخه نږدې ۸ سلنه اټکل کوي، چې ډېر په دې دوو ولسوالیو کې پاتې ده.',
          },
          {
            en: 'So Gizab’s double move is the human edge of the province-split story told beside this one: a district assigned to the Hazara province for its people, then returned to the Pashtun province for its geography.',
            fa: 'پس جابه‌جایی دوگانهٔ گیزاب لبهٔ انسانی داستان تقسیم ولایت است که کنار این یکی گفته می‌شود: ولسوالی‌ای که برای مردمش به ولایت هزاره سپرده شد، سپس برای جغرافیایش به ولایت پشتون بازگردانده شد.',
            ps: 'نو د ګیزاب دوه ګونی خوځېدنه د ولایت وېش کیسې انساني څنډه ده چې د دې څنګ ته ویل کېږي: هغه ولسوالي چې د خلکو لپاره یې هزاره ولایت ته وسپارل شوه، بیا د جغرافیې لپاره یې پښتون ولایت ته بېرته ورکړل شوه.',
          },
        ],
      },
      {
        heading: { en: 'Your province, redrawn', fa: 'ولایت شما، بازکشیده', ps: 'ستاسو ولایت، بیا راښکل شوی' },
        body: [
          {
            en: 'The everyday oddity is the story’s close: for the people of Gizab, “your province” turned out to be something a distant office can re-draw — twice — while the fields, the river and the neighbours stay exactly where they were.',
            fa: 'عجایب روزمره پایان داستان است: برای مردم گیزاب، «ولایت شما» چیزی از آب درآمد که دفتری دور می‌تواند باز بکشد — دو بار — در حالی که کشتزارها، رود و همسایگان دقیقاً آنجا می‌مانند که بودند.',
            ps: 'ورځنی عجایب د کیسې پای دی: د ګیزاب خلکو لپاره، «ستاسو ولایت» هغه څه وګرځېده چې لرې دفتر یې بیا راکاږلای شي — دوه ځله — په داسې حال کې چې پټي، سیند او ګاونډیان کره هلته پاتې کېږي چې وو.',
          },
          {
            en: 'The photograph on this page is the provincial capital’s radio voice, not Gizab — no photograph of Gizab itself is freely licensed, and the caption says so on the card. The district that moved twice is, fittingly, a place this library describes but cannot show.',
            fa: 'عکس این صفحه صدای رادیوی مرکز ولایت است، نه گیزاب — هیچ عکس خود گیزاب آزادانه مجوز ندارد، و شرح بر کارت چنین می‌گوید. ولسوالی‌ای که دو بار جابه‌جا شد، برازنده، جایی است که این کتابخانه توصیف می‌کند اما نمی‌تواند نشان دهد.',
            ps: 'د دې پاڼې عکس د ولایت مرکز راډیو غږ دی، نه ګیزاب — پخپله د ګیزاب هېڅ عکس ازاد جواز نه لري، او شرح پر کارت داسې وايي. هغه ولسوالي چې دوه ځله وخوځېده، په مناسبه توګه، هغه ځای دی چې دا کتابتون یې بیانوي خو ښودلای یې نه شي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: '“Gizab was made part of Day Kundi in 2004, it has since been returned to Uruzgan” (TLO, 2009) — no return year is given, and none is printed.', fa: '«گیزاب در ۲۰۰۴ بخشی از دایکندی ساخته شد، از آن پس به ارزگان بازگردانده شده است» (TLO، ۲۰۰۹) — هیچ سال بازگشتی داده نشده، و هیچ چاپ نمی‌شود.', ps: '«ګیزاب په ۲۰۰۴ کې د دایکندي برخه وګرځول شو، له هغه راهیسې ارزګان ته بېرته ورکړل شوی دی» (TLO، ۲۰۰۹) — هېڅ بېرته کال نه دی ورکړل شوی، او هېڅ نه چاپېږي.' }, source: 'The Liaison Office (TLO), Uruzgan assessment (2009)' },
      { text: { en: 'Gizab and Khas Uruzgan are the districts retaining sizeable Hazara minorities; TLO estimates Hazara at about 8% of Uruzgan.', fa: 'گیزاب و خاص ارزگان ولسوالی‌هایی‌اند که اقلیت‌های بزرگ هزاره را نگه می‌دارند؛ TLO هزاره را نزدیک ۸٪ ارزگان برآورد می‌کند.', ps: 'ګیزاب او خاص ارزګان هغه ولسوالۍ دي چې لویې هزاره لږکۍ ساتي؛ TLO هزاره د ارزګان نږدې ۸٪ اټکل کوي.' }, source: 'The Liaison Office (TLO), Uruzgan assessment (2009)' },
    ],
    sources: [
      { label: 'The Liaison Office (TLO) — Three Years Later: Uruzgan Province 2006–2009 (2009)', url: 'https://app.1848.nl/static/pdf/fd/83/fd83e01d4d25692ce10b1582b772dc88d5e7c985.pdf' },
    ],
    credits: [
      'Hero photograph: Cpl Mark Doran (U.S. Marine Corps) — public domain — via Wikimedia Commons (Tarin Kowt radio, the provincial capital; no freely licensed photograph of Gizab exists).',
    ],
    related: ['uruzgan-split', 'deh-rawood-rivers', 'daikundi-province-split'],
  },
  {
    slug: 'kafir-kot',
    sections: [
      {
        heading: { en: 'The fort of the unbelievers', fa: 'دژ کافران', ps: 'د کافرانو کلا' },
        body: [
          {
            en: 'In Kharwar district, some 120 kilometres south-west of Kabul, lie the ruins of Kafir Kot — in Pashto and Dari, “fort of the unbelievers”. The name itself is a memory: a place the Islamic centuries named for the faith that was there before them.',
            fa: 'در ولسوالی خوارور، نزدیک ۱۲۰ کیلومتر جنوب‌غرب کابل، ویرانه‌های کافرکوت خفته‌اند — در پشتو و دری، «دژ کافران». خود نام خاطره‌ای است: جایی که قرن‌های اسلامی برای ایمانی نامیدند که پیش از آنان آنجا بود.',
            ps: 'د خوارور په ولسوالۍ کې، نږدې ۱۲۰ کیلومتره د کابل سوېل لوېدیځ، د کافر کوټ کنډوالې پرتې دي — په پښتو او دري کې، «د کافرانو کلا». پخپله نوم یوه خاطره ده: هغه ځای چې اسلامي پېړیو د هغه ایمان لپاره ونوماوه چې تر دوی دمخه هلته و.',
          },
          {
            en: 'Warwick Ball’s Archaeological Gazetteer of Afghanistan (revised edition, 2018; entry BALL-565, re-read for this build) catalogues Kharwar — Kafir Kot — as “Kushan and Sasanian-Turk ruins of a large town (3,000 ha), with extensive area of Buddhist remains.” Three thousand hectares: a city, not a fort, whatever the name says.',
            fa: 'گزیتیر باستان‌شناسی افغانستان وارویک بال (چاپ بازبینی‌شده، ۲۰۱۸؛ مدخل BALL-565، بازخوانده برای این ساخت) خوارور — کافرکوت — را چون «ویرانه‌های کوشانی و ساسانی-ترک شهری بزرگ (۳٬۰۰۰ هکتار)، با ناحیهٔ گسترده‌ای از بازمانده‌های بودایی» فهرست می‌کند. سه هزار هکتار: شهری، نه دژی، نام هر چه بگوید.',
            ps: 'د وارویک بال د افغانستان لرغونپوهنیز ګزیټیر (بیا کتل شوی چاپ، ۲۰۱۸؛ ننوتنه BALL-565، د دې جوړونې لپاره بیا لوستل شوې) خوارور — کافر کوټ — د «یوه لوی ښار (۳٬۰۰۰ هکټاره) کوشاني او ساساني-ترک کنډوالو، د بودایي پاتې شونو په پراخه سیمه» په توګه کټالوګ کوي. درې زره هکټاره: یو ښار، نه کلا، نوم هر څه چې ووايي.',
          },
        ],
      },
      {
        heading: { en: 'Yamauchi’s belief, printed as belief', fa: 'باور یاماوچی، چون باور چاپ‌شده', ps: 'د یاماوچي باور، د باور په توګه چاپ شوی' },
        body: [
          {
            en: 'In 2003 Japanese archaeologists planned excavations at Kafir Kot. Kazuya Yamauchi of Tokyo’s National Research Institute for Cultural Properties believes — the word is Kyodo News’s, and this page keeps it — that Kafir Kot is the site the Chinese pilgrim Xuanzang described as Fupina, in the state of Gurizistaana, the “highlands”, in his Records of the Western Regions of the Great Tang Dynasty.',
            fa: 'در ۲۰۰۳ باستان‌شناسان جاپانی کاوش‌هایی در کافرکوت برنامه کردند. کازویا یاماوچی از مؤسسهٔ ملی پژوهش اموال فرهنگی توکیو باور دارد — واژه از کیودو نیوز است، و این صفحه نگهش می‌دارد — که کافرکوت همان جایی است که زائر چینی شوان‌تسانگ فوپینا توصیف کرد، در دولت گوریزیستانا، «بلندی‌ها»، در «گزارش‌های نواحی غربی دودمان بزرگ تانگ»اش.',
            ps: 'په ۲۰۰۳ کې جاپاني لرغونپوهانو په کافر کوټ کې کېندنې پلان کړې. د ټوکیو د کلتوري شتمنیو ملي څېړنیز بنسټ کازویا یاماوچي باور لري — کلمه د کیوډو نیوز ده، او دا پاڼه یې ساتي — چې کافر کوټ هغه ځای دی چې چینایي زیارت کوونکي شوان‌څانګ فوپینا بیان کړ، د ګوریزیستانا په دولت کې، «لوړې ځمکې»، د هغه په «د لوی تانګ کورنۍ د لوېدیځو ناحیو راپورونو» کې.',
          },
          {
            en: 'Yamauchi’s team found remains of a Buddhist temple and pieces of a Buddha statue at the site. Kyodo reports the temple’s wood dated to the fourth century — “according to UNESCO”, printed here attributed exactly that way.',
            fa: 'تیم یاماوچی بازمانده‌های معبدی بودایی و تکه‌های پیکرهٔ بودا را در محوطه یافت. کیودو گزارش می‌دهد چوب معبد به قرن چهارم تاریخ داشت — «به گفتهٔ یونسکو»، اینجا دقیقاً همان‌گونه نسبت‌داده چاپ‌شده.',
            ps: 'د یاماوچي ډلې په ځای کې د یوه بودایي معبد پاتې شوني او د بودا مجسمې ټوټې وموندلې. کیوډو راپور ورکوي چې د معبد لرګی څلورمې پېړۍ ته نېټه درلوده — «د یونسکو په وینا»، دلته کره هماغسې منسوب چاپ شوی.',
          },
        ],
      },
      {
        heading: { en: 'The question mark stays', fa: 'علامت سؤال می‌ماند', ps: 'د پوښتنې نښه پاتې کېږي' },
        body: [
          {
            en: 'Xuanzang travelled in 629–645, and his Fupina has been hunted across the map of the Hindu Kush for a century. Is Kafir Kot his city? The identification is Yamauchi’s belief, reported by Kyodo in September 2003 — not settled fact — and the title of this page keeps its question mark for exactly that reason.',
            fa: 'شوان‌تسانگ در ۶۲۹–۶۴۵ سفر کرد، و فوپینای او یک قرن در سراسر نقشهٔ هندوکش شکار شده است. آیا کافرکوت شهر اوست؟ یکی‌دانستن باور یاماوچی است، گزارش‌شده از سوی کیودو در سپتامبر ۲۰۰۳ — نه واقعیتی تثبیت‌شده — و عنوان این صفحه علامت سؤالش را دقیقاً برای همان دلیل نگه می‌دارد.',
            ps: 'شوان‌څانګ په ۶۲۹–۶۴۵ کې سفر وکړ، او د هغه فوپینا یوه پېړۍ د هندوکش په نقشه کې ښکار شوې ده. ایا کافر کوټ د هغه ښار دی؟ یو بلل د یاماوچي باور دی، د کیوډو له خوا په سپټمبر ۲۰۰۳ کې راپور شوی — نه ټینګ شوی حقیقت — او د دې پاڼې سرلیک خپله د پوښتنې نښه کره د همدې دلیل لپاره ساتي.',
          },
          {
            en: 'What needs no question mark: a 3,000-hectare Kushan-age town with Buddhist remains, in a Logar district, that the modern world has barely begun to excavate. The superlatives that circulate about Kharwar are quarantined in this library’s research bank; the gazetteer’s plain sentence is enough.',
            fa: 'آنچه به علامت سؤال نیاز ندارد: شهری ۳٬۰۰۰ هکتاری از عصر کوشانی با بازمانده‌های بودایی، در ولسوالی‌ای از لوگر، که جهان امروزی به سختی آغاز به کاوش‌اش کرده است. اغراق‌هایی که دربارهٔ خوارور می‌چرخند در بانک پژوهشی این کتابخانه قرنطینه‌اند؛ جملهٔ سادهٔ گزیتیر بس است.',
            ps: 'هغه څه چې د پوښتنې نښې ته اړتیا نه لري: یو ۳٬۰۰۰ هکټاره د کوشاني پېر ښار په بودایي پاتې شونو، د لوګر په یوه ولسوالۍ کې، چې عصري نړۍ یې په سختۍ کېندل پیل کړي دي. هغه مبالغې چې د خوارور په اړه ګرځي د دې کتابتون په څېړنیز بانک کې قرنطین دي؛ د ګزیټیر ساده جمله بس ده.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Ball’s gazetteer (BALL-565): Kharwar/Kafir Kot is “Kushan and Sasanian-Turk ruins of a large town (3,000 ha), with extensive area of Buddhist remains”.', fa: 'گزیتیر بال (BALL-565): خوارور/کافرکوت «ویرانه‌های کوشانی و ساسانی-ترک شهری بزرگ (۳٬۰۰۰ هکتار)، با ناحیهٔ گسترده‌ای از بازمانده‌های بودایی» است.', ps: 'د بال ګزیټیر (BALL-565): خوارور/کافر کوټ «د یوه لوی ښار (۳٬۰۰۰ هکټاره) کوشاني او ساساني-ترک کنډوالې دي، د بودایي پاتې شونو په پراخه سیمه».' }, source: 'Warwick Ball, Archaeological Gazetteer of Afghanistan, rev. ed. (2018), entry 565' },
      { text: { en: 'Yamauchi believes Kafir Kot is Xuanzang’s Fupina in Gurizistaana — a belief reported by Kyodo (30 Sept 2003), printed here as belief.', fa: 'یاماوچی باور دارد کافرکوت فوپینای شوان‌تسانگ در گوریزیستاناست — باوری گزارش‌شده از سوی کیودو (۳۰ سپتامبر ۲۰۰۳)، اینجا چون باور چاپ‌شده.', ps: 'یاماوچي باور لري کافر کوټ په ګوریزیستانا کې د شوان‌څانګ فوپینا ده — هغه باور چې کیوډو (د ۲۰۰۳ سپټمبر ۳۰) راپور کړی، دلته د باور په توګه چاپ شوی.' }, source: 'Kyodo News, 30 September 2003' },
      { text: { en: 'The temple wood at the site was dated to the fourth century, “according to UNESCO” (Kyodo).', fa: 'چوب معبد در محوطه به قرن چهارم تاریخ داشت، «به گفتهٔ یونسکو» (کیودو).', ps: 'په ځای کې د معبد لرګی څلورمې پېړۍ ته نېټه درلوده، «د یونسکو په وینا» (کیوډو).' }, source: 'Kyodo News, 30 September 2003' },
    ],
    sources: [
      { label: 'Kyodo News — Japanese plan to excavate relics in Afghanistan (30 Sept 2003)', url: 'https://www.thefreelibrary.com/FOCUS%3a+Japanese+plan+to+excavate+relics+in+Afghanistan.-a0108553553' },
      { label: 'Warwick Ball — Archaeological Gazetteer of Afghanistan, rev. ed. (2018), entry BALL-565 (via Vici.org)', url: 'https://vici.org/vici/89659/?lang=en' },
    ],
    credits: [
      'Hero photograph: S.K. Vemmer (U.S. Department of State) — public domain — via Wikimedia Commons (Logar mountain landscape near Mes Aynak, captioned as such; no freely licensed photograph of Kafir Kot exists).',
    ],
    related: ['charkh-avesta', 'logar-river', 'mes-aynak'],
  },
  {
    slug: 'maidan-shahr',
    sections: [
      {
        heading: { en: 'The town on the plain', fa: 'شهر بر جلگه', ps: 'پر دښته ښار' },
        body: [
          {
            en: 'The capital’s name is its geography: Maidan, “open plain”, plus shahr, “town” — the town on the plain. ATIS’s town account, re-read in full for this build, places it at about 2,230 metres in the Maidan valley, some 40 kilometres south-west of Kabul.',
            fa: 'نام مرکز جغرافیایش است: میدان، «جلگهٔ باز»، به اضافهٔ شهر، «شهر» — شهر بر جلگه. گزارش شهری ATIS، که برای این ساخت کامل بازخوانده شد، آن را در نزدیک ۲٬۲۳۰ متر در درهٔ میدان می‌گذارد، نزدیک ۴۰ کیلومتر جنوب‌غرب کابل.',
            ps: 'د مرکز نوم یې جغرافیه ده: میدان، «پرانیستې دښته»، جمع ښار، «ښار» — پر دښته ښار. د ATIS ښاري راپور، چې د دې جوړونې لپاره بشپړ بیا ولوستل شو، هغه په نږدې ۲٬۲۳۰ مترو کې د میدان په دره کې ږدي، نږدې ۴۰ کیلومتره د کابل سوېل لوېدیځ.',
          },
          {
            en: 'It is a modest capital — a central bazaar strung along the highway, government offices and schools, walled family compounds spreading back toward the orchards — and the upper Kabul River, still a young mountain stream, flows through the valley nearby.',
            fa: 'مرکزی فروتن است — بازاری مرکزی در امتداد شاهراه رشته‌شده، دفاتر حکومتی و مکتب‌ها، محوطه‌های خانوادگی دیواردار که به سوی باغ‌ها پخش می‌شوند — و رود کابل بالا، هنوز جویباری کوهستانی جوان، از درهٔ نزدیک می‌گذرد.',
            ps: 'دا یو عادي مرکز دی — یو مرکزي بازار د لویې لارې په اوږدو کې ځړول شوی، حکومتي دفترونه او ښوونځي، دېوال لرونکي کورني انګړونه چې د باغونو خوا ته خپرېږي — او پورته کابل سیند، لا یو ځوان غرنی بهیر، د نږدې درې له لارې ځي.',
          },
        ],
        image: {
          src: worldMedia('maidan-shahr/s1.webp'),
          caption: { en: 'Dahanah village and its fields, Wardak — the farming country the town serves.', fa: 'روستای دهنه و کشتزارهایش، وردک — سرزمین کشتی که شهر خدمتش می‌کند.', ps: 'د دهنه کلی او پټي یې، وردګ — هغه کرنیزه ځمکه چې ښار یې خدمت کوي.' },
          credit: P('Sgt. Sean Patrick Casey (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Dahanah-village-Wardak.jpg'),
        },
      },
      {
        heading: { en: 'Two roads meet', fa: 'دو راه به هم می‌رسند', ps: 'دوه لارې سره یوځای کېږي' },
        body: [
          {
            en: 'Two roads meet here, and the meeting is the town. The Kabul–Kandahar highway runs through Maidan Shahr and Sayedabad, south to Ghazni and Kandahar. The western road climbs through Jalrez and over the Unai Pass toward Bamyan — about 180 kilometres from Kabul to Bamyan town, in the ATIS province account.',
            fa: 'دو راه اینجا به هم می‌رسند، و رسیدن شهر است. شاهراه کابل–قندهار از میدان‌شهر و سیدآباد می‌گذرد، جنوب به غزنی و قندهار. راه غربی از جلریز بالا می‌رود و از گذرگاه اونای به سوی بامیان — نزدیک ۱۸۰ کیلومتر از کابل تا شهر بامیان، در گزارش ولایتی ATIS.',
            ps: 'دوه لارې دلته سره یوځای کېږي، او یوځای کېدنه ښار دی. د کابل-کندهار لویه لار له میدان ښار او سید آباد تېرېږي، سوېل غزني او کندهار ته. لوېدیځه لار د جلریز له لارې پورته کېږي او د اونای له کوتل بامیان خوا ته — نږدې ۱۸۰ کیلومتره له کابل تر بامیان ښار، د ATIS په ولایتي راپور کې.',
          },
          {
            en: 'The province account adds the frame: the eastern districts — Maidan Shahr, Nerkh, Jalrez, Chak, Sayedabad — sit at about 2,000 to 2,500 metres, and the paved highway through the town was laid in the 1960s. The province itself is named for the Wardak Pashtun tribe.',
            fa: 'گزارش ولایتی قاب را می‌افزاید: ولسوالی‌های شرقی — میدان‌شهر، نرخ، جلریز، چک، سیدآباد — در نزدیک ۲٬۰۰۰ تا ۲٬۵۰۰ متر نشسته‌اند، و شاهراه اسفالتی از شهر در دههٔ ۱۹۶۰ نهاده شد. خود ولایت به نام قبیلهٔ پشتون وردک است.',
            ps: 'ولایتي راپور چوکاټ زیاتوي: ختیځې ولسوالۍ — میدان ښار، نرخ، جلریز، چک، سید آباد — په نږدې ۲٬۰۰۰ تر ۲٬۵۰۰ مترو کې ناستې دي، او له ښار څخه اسفالټ شوې لویه لار په ۱۹۶۰ لسیزه کې کېښودل شوه. پخپله ولایت د وردګ پښتون قوم په نوم دی.',
          },
        ],
      },
      {
        heading: { en: 'Kabul’s front gate', fa: 'دروازهٔ پیشین کابل', ps: 'د کابل مخکنۍ دروازه' },
        body: [
          {
            en: 'Most travellers know Maidan Shahr as a stop — the first town out of Kabul, or the last one in. The town account is fairer: its market, busy with apples, apricots and walnuts in season, is the province’s produce gathered at the junction, an hour from the capital’s tables.',
            fa: 'بیشتر مسافران میدان‌شهر را چون توقفی می‌شناسند — نخستین شهر بیرون از کابل، یا واپسین در راه درون. گزارش شهری منصف‌تر است: بازارش، در فصل شلوغ با سیب، زردآلو و گردو، محصولات ولایت است گردآمده در پیوندگاه، یک ساعت از سفره‌های پایتخت.',
            ps: 'ډېر مسافر میدان ښار د تمځای په توګه پېژني — له کابل څخه لومړی ښار بهر، یا دننه په لار کې وروستی. ښاري راپور عادلانه دی: بازار یې، په موسم کې په مڼو، زردالو او غوزانو بوخت، د ولایت محصولات دي په یوځای کېدنه کې راټول شوي، د پلازمېنې له دسترخوانونو یو ساعت.',
          },
          {
            en: 'A front gate is not a small thing to be. Everything Kabul sends south and west passes this plain — and everything Wardak grows comes to market on it.',
            fa: 'دروازهٔ پیشین بودن چیز کوچکی نیست. هرچه کابل جنوب و غرب می‌فرستد از این جلگه می‌گذرد — و هرچه وردک می‌رویاند بر آن به بازار می‌آید.',
            ps: 'مخکنۍ دروازه کېدل کوچنی کار نه دی. هر څه چې کابل سوېل او لوېدیځ ته لېږي له دې دښتې اوړي — او هر څه چې وردګ کروي پر هغې بازار ته راځي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Maidan Shahr stands at about 2,230 m in the Maidan valley, some 40 km south-west of Kabul (ATIS town page, re-read at build).', fa: 'میدان‌شهر در نزدیک ۲٬۲۳۰ متر در درهٔ میدان ایستاده است، نزدیک ۴۰ کیلومتر جنوب‌غرب کابل (صفحهٔ شهری ATIS، بازخوانده در ساخت).', ps: 'میدان ښار په نږدې ۲٬۲۳۰ مترو کې د میدان په دره کې ولاړ دی، نږدې ۴۰ کیلومتره د کابل سوېل لوېدیځ (د ATIS ښاري پاڼه، په جوړونه کې بیا لوستل شوې).' }, source: 'ATIS — Maidan Shahr town page (atis.af/en/maidan-shahr)' },
      { text: { en: 'The name joins Maidan (“open plain”) and shahr (“town”); the market is busy with apples, apricots and walnuts in season (ATIS).', fa: 'نام میدان («جلگهٔ باز») و شهر («شهر») را می‌پیوندد؛ بازار در فصل با سیب، زردآلو و گردو شلوغ است (ATIS).', ps: 'نوم میدان («پرانیستې دښته») او ښار («ښار») سره نښلوي؛ بازار په موسم کې په مڼو، زردالو او غوزانو بوخت دی (ATIS).' }, source: 'ATIS — Maidan Shahr town page (atis.af/en/maidan-shahr)' },
      { text: { en: 'The paved Kabul–Kandahar highway through Maidan Shahr was laid in the 1960s; the province is named for the Wardak tribe (ATIS).', fa: 'شاهراه اسفالتی کابل–قندهار از میدان‌شهر در دههٔ ۱۹۶۰ نهاده شد؛ ولایت به نام قبیلهٔ وردک است (ATIS).', ps: 'له میدان ښار څخه د کابل-کندهار اسفالټ شوې لویه لار په ۱۹۶۰ لسیزه کې کېښودل شوه؛ ولایت د وردګ قوم په نوم دی (ATIS).' }, source: 'ATIS — Maidan Wardak province page' },
    ],
    sources: [
      { label: 'ATIS — Maidan Shahr town', url: 'https://atis.af/en/maidan-shahr' },
      { label: 'ATIS — Maidan Wardak province', url: 'https://atis.af/en/maidan-wardak' },
    ],
    credits: [
      'Hero photograph: Ahmad Jailan Afghan — CC0 — via Wikimedia Commons (Sayedabad district, on the town’s highway corridor).',
      'Section photograph: Sgt. Sean Patrick Casey (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['jalrez-apples', 'kabul-river-source', 'behsud-wool'],
  },

  {
    slug: 'farah-phrada',
    sections: [
      {
        heading: { en: 'Phrada, usually', fa: 'فرادا، معمولاً', ps: 'فراډا، معمولاً' },
        body: [
          {
            en: 'Reference books usually identify Farah with Phrada, a town of the ancient world — the identification is the standard one, and it is printed here as exactly that: usual, not certain. What is certain is the place itself, a town on the Farah Rud in the west, ringed by desert.',
            fa: 'کتاب‌های مرجع معمولاً فراه را با فرادا، شهری از جهان باستان، یکی می‌دانند — این یکی‌دانستن همان رایج است و اینجا دقیقاً همان‌گونه چاپ می‌شود: رایج، نه قطعی. آنچه قطعی است خود مکان است، شهری بر فراه‌رود در غرب، در حلقهٔ بیابان.',
            ps: 'مرجع کتابونه معمولاً فراه له فراډا سره، د لرغوني نړۍ له یوه ښار سره، یوه بولي — دا یوه بلنه هماغه رایجه ده او دلته دقیقاً هماغسې چاپېږي: رایجه، نه باوري. هغه څه چې باوري دي خپله ځای دی، په لوېدیځ کې د فراه رود پر غاړه یو ښار، د دښتې په کړۍ کې.',
          },
          {
            en: 'Until the Mongol destruction of 1221, Britannica records, Farah was an agricultural and commercial centre. The town revived after the catastrophe — and was sacked again by the Persians in 1837.',
            fa: 'بریتانیکا ثبت می‌کند که فراه تا ویرانی مغول در ۱۲۲۱ مرکز کشاورزی و بازرگانی بود. شهر پس از فاجعه باز زنده شد — و در ۱۸۳۷ بار دیگر پارسیان غارتش کردند.',
            ps: 'برېټانیکا ثبتوي چې فراه د ۱۲۲۱ تر مغولي ویجاړۍ پورې یو کرنیز او سوداګریز مرکز و. ښار له ناورین وروسته بیا ژوندی شو — او په ۱۸۳۷ کې پارسیانو بیا لوټ کړ.',
          },
        ],
      },
      {
        heading: { en: 'The road back', fa: 'راه بازگشت', ps: 'د بېرته راتګ لار' },
        body: [
          {
            en: 'Some importance returned with roads: the Kandahar–Herat road in the 1930s, and a restored bridge over the Farah Rud in 1958, put the town back on the country\'s through-route.',
            fa: 'بخشی از اهمیت با راه‌ها بازگشت: راه قندهار–هرات در دههٔ ۱۹۳۰ و پلی بازسازی‌شده بر فراه‌رود در ۱۹۵۸ شهر را دوباره بر مسیر عبوری کشور نشاند.',
            ps: 'څه اهمیت له لارو سره بېرته راغی: په ۱۹۳۰ لسیزه کې د کندهار–هرات لارې او په ۱۹۵۸ کې د فراه رود پر سر بیا جوړ شوي پول ښار بېرته د هېواد پر عبوري لار کېناوه.',
          },
          {
            en: 'Britannica\'s portrait is of exposure: an isolated desert position, and summers of heat and dust. The town the boy in the hero photograph crosses with his cattle lives with both.',
            fa: 'تصویر بریتانیکا از فراه تصویر برهنگی است: موقعیتی جداافتاده در بیابان و تابستان‌هایی از گرما و غبار. شهری که پسر عکس اصلی با گاوهایش از آن می‌گذرد با هر دو زندگی می‌کند.',
            ps: 'د برېټانیکا انځور د فراه د لوڅوالي دی: په دښته کې یو جلا درېځ او د ګرمۍ او دوړو دوبي. هغه ښار چې د اصلي انځور هلک له خپلو غواوو سره ترې تېرېږي له دواړو سره ژوند کوي.',
          },
        ],
        image: {
          src: worldMedia('farah-phrada/s1.webp'),
          caption: { en: 'The Holy Tomb of Imam Mahdi at Farah.', fa: 'آرامگاه مقدس امام مهدی در فراه.', ps: 'په فراه کې د امام مهدي سپېڅلې مقبره.' },
          credit: P('Sha shiraz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:The_Holy_Tomb_of_Imam_Mahdi_AS_at_Farah,Afghanistan.jpg'),
        },
      },
      {
        heading: { en: 'What the name carries', fa: 'نام چه بر دوش دارد', ps: 'نوم څه پر اوږو وړي' },
        body: [
          {
            en: 'A town destroyed twice and rebuilt twice keeps its ancient name only in books. On the ground it is Farah: a provincial capital of farmers and traders, at the desert\'s edge, on the road between Kandahar and Herat.',
            fa: 'شهری که دو بار ویران و دو بار بازسازی شده نام باستانی‌اش را تنها در کتاب‌ها نگه می‌دارد. بر زمین، فراه است: پایتخت ولایتی از کشاورزان و بازرگانان، بر لبهٔ بیابان، بر راه میان قندهار و هرات.',
            ps: 'هغه ښار چې دوه ځله ویجاړ او دوه ځله بیا جوړ شو خپل لرغونی نوم یوازې په کتابونو کې ساتي. پر ځمکه فراه دی: د کروندګرو او سوداګرو یوه ولایتي پلازمېنه، د دښتې پر څنډه، د کندهار او هرات تر منځ پر لار.',
          },
          {
            en: 'The Phrada identification gives the town a depth its own stones no longer show. It is printed here hedged, the way the reference books print it — and the town\'s documented centuries, 1221 and 1837 and the road years after, need no hedge at all.',
            fa: 'یکی‌دانستن با فرادا به شهر ژرفایی می‌دهد که سنگ‌های خودش دیگر نشان نمی‌دهند. اینجا با احتیاط چاپ می‌شود، همان‌گونه که کتاب‌های مرجع چاپش می‌کنند — و قرن‌های مستند شهر، ۱۲۲۱ و ۱۸۳۷ و سال‌های راه پس از آن، هیچ احتیاطی نمی‌خواهند.',
            ps: 'له فراډا سره یوه بلنه ښار ته هغه ژوروالی ورکوي چې خپلې ډبرې یې نور نه ښيي. دلته په احتیاط چاپېږي، هماغسې لکه مرجع کتابونه یې چاپوي — او د ښار مستندې پېړۍ، ۱۲۲۱ او ۱۸۳۷ او وروسته د لارې کلونه، هېڅ احتیاط نه غواړي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Farah is usually identified with ancient Phrada.',
          fa: 'فراه معمولاً با فرادای باستانی یکی دانسته می‌شود.',
          ps: 'فراه معمولاً له لرغونې فراډا سره یوه بلل کېږي.',
        },
        source: 'Encyclopaedia Britannica — “Farāh”',
      },
      {
        text: {
          en: 'An agricultural and commercial centre until the Mongol destruction of 1221; sacked by the Persians in 1837.',
          fa: 'مرکزی کشاورزی و بازرگانی تا ویرانی مغول در ۱۲۲۱؛ در ۱۸۳۷ پارسیان غارتش کردند.',
          ps: 'یو کرنیز او سوداګریز مرکز د ۱۲۲۱ تر مغولي ویجاړۍ پورې؛ په ۱۸۳۷ کې پارسیانو لوټ کړ.',
        },
        source: 'Encyclopaedia Britannica — “Farāh”',
      },
      {
        text: {
          en: 'The Kandahar–Herat road (1930s) and a restored river bridge (1958) restored some of the town\'s importance.',
          fa: 'راه قندهار–هرات (دههٔ ۱۹۳۰) و پل بازسازی‌شدهٔ رود (۱۹۵۸) بخشی از اهمیت شهر را بازگرداندند.',
          ps: 'د کندهار–هرات لارې (۱۹۳۰ لسیزه) او د سیند بیا جوړ شوي پول (۱۹۵۸) د ښار څه اهمیت بېرته راوست.',
        },
        source: 'Encyclopaedia Britannica — “Farāh”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — “Farāh”' },
    ],
    credits: [
      'Hero photograph: Staff Sgt. Jonathan Lovelady (U.S. Air Force) — Public domain — via Wikimedia Commons.',
      'Section photograph: Sha shiraz — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['farah-rud', 'farahi-poet', 'haetumant-river'],
  },
  {
    slug: 'yemshi-tepe',
    sections: [
      {
        heading: { en: 'The town by the gold hill', fa: 'شهر کنار تپهٔ طلا', ps: 'د سرو زرو غونډۍ ته څېرمه ښار' },
        body: [
          {
            en: 'Five kilometres north-east of modern Sheberghan, on the Aqcha road, stands Yemshi Tepe: a heavily fortified town of the Kushan age. Five hundred metres away lies the necropolis of Tillya Tepe — the hill of gold — where a Soviet–Afghan excavation in 1978 opened six tombs.',
            fa: 'پنج کیلومتر شمال‌شرق شبرغان امروزی، بر راه آقچه، یمشی‌تپه ایستاده است: شهری سخت دژدار از روزگار کوشان. پانصد متر دورتر گورستان تیلیا‌تپه — تپهٔ طلا — است، جایی که کاوش شوروی–افغان در ۱۹۷۸ شش گور را گشود.',
            ps: 'د نني شبرغان پنځه کیلومتره شمال ختیځ ته، د اقچې پر لار، یمشي ټپه ولاړه ده: د کوشان دورې یو کلک کلابند ښار. پنځه سوه متره لرې د ټیلیا ټپې هدیره ده — د سرو زرو غونډۍ — چېرته چې په ۱۹۷۸ کې شوروي–افغان کېندنې شپږ قبرونه پرانیستل.',
          },
          {
            en: 'The town and the tombs belong together: a working, walled settlement of farmers and guards, and the rich burials of the people who ruled its plain. The gold has its own story on this site; this one is the town\'s.',
            fa: 'شهر و گورها به هم تعلق دارند: آبادی‌ای دیواردار و در کار از کشاورزان و نگهبانان، و دفن‌های پرزرق‌وبرق مردمی که بر دشتش فرمان می‌راندند. طلا داستان خودش را در این سایت دارد؛ این یکی از آنِ شهر است.',
            ps: 'ښار او قبرونه یو بل پورې اړه لري: د کروندګرو او ساتونکو یوه دېوال لرونکې روانه آبادي، او د هغو خلکو شتمن ښخېدنې چې پر ډاګ یې واک چلاوه. سره زر په دې سایټ کې خپله کیسه لري؛ دا یوه د ښار ده.',
          },
        ],
      },
      {
        heading: { en: 'A fire temple becomes a cemetery', fa: 'آتشکده گورستان می‌شود', ps: 'اورتون هدیره کېږي' },
        body: [
          {
            en: 'Inside the town stood a fire temple. Long after its fires went out, the ruin was reused as a cemetery — nomad burials in a Zoroastrian shell, the plain\'s peoples layering their dead over one another\'s holy places.',
            fa: 'درون شهر آتشکده‌ای ایستاده بود. دیر پس از خاموشی آتش‌هایش، ویرانه گورستان شد — دفن‌های کوچیان در پوسته‌ای زرتشتی، مردم دشت مردگانشان را بر مکان‌های مقدس یکدیگر لایه‌لایه نهادند.',
            ps: 'د ښار دننه یو اورتون ولاړ و. له هغه ډېر وروسته چې اورونه یې مړه شول، کنډواله هدیره شوه — کوچي ښخېدنې په یوه زردشتي پوښ کې، د ډاګ خلکو خپل مړي د یو بل پر سپېڅلو ځایونو پوړ په پوړ کېښودل.',
          },
          {
            en: 'The six tombs held a warrior and five women, and — in the National Endowment for the Humanities\' count — 20,578 objects. Other counts of the same find run higher; the NEH figure is the one printed here, and it is attributed, not rounded into legend.',
            fa: 'شش گور جنگجویی و پنج زن را در خود داشتند و — به شمارش بنیاد ملی علوم انسانی — ۲۰۵۷۸ شیء. شمارش‌های دیگر همین یافته بالاتر می‌روند؛ رقم بنیاد همان است که اینجا چاپ می‌شود، و منسوب است، نه افسانه‌شده.',
            ps: 'شپږو قبرونو یو جنګیالی او پنځه ښځې درلودې او — د بشري علومو ملي بنسټ په شمېر — ۲۰۵۷۸ توکي. د همدې موندنې نور شمېرونه لوړ ځي؛ د بنسټ شمېر هماغه دی چې دلته چاپېږي، او منسوب دی، افسانه شوی نه دی.',
          },
        ],
        image: {
          src: worldMedia('yemshi-tepe/s1.webp'),
          caption: { en: 'A map placing Yemshi Tepe beside the Tillya Tepe necropolis.', fa: 'نقشه‌ای که یمشی‌تپه را در کنار گورستان تیلیا‌تپه می‌نشاند.', ps: 'یوه نقشه چې یمشي ټپه د ټیلیا ټپې د هدیرې تر څنګ ښيي.' },
          credit: P('U.S. Government', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Yemshi_Tepe_Tillya_Tepe_map.jpg'),
        },
      },
      {
        heading: { en: 'The key holders', fa: 'کلیدداران', ps: 'کيلي ساتونکي' },
        body: [
          {
            en: 'When Kabul\'s central bank vault was reopened in 2003, the Tillya Tepe gold was still there — guarded through the war years by the tahilwidars, the key holders, whose story the NEH tells as the find\'s second miracle.',
            fa: 'وقتی خزانهٔ بانک مرکزی کابل در ۲۰۰۳ بازگشایی شد، طلای تیلیا‌تپه هنوز آنجا بود — در سال‌های جنگ کلیدداران، تحویل‌داران، از آن نگهبانی کرده بودند، که بنیاد ملی علوم انسانی داستانشان را معجزهٔ دوم یافته می‌خواند.',
            ps: 'کله چې په ۲۰۰۳ کې د کابل مرکزي بانک خزانه بیا پرانیستل شوه، د ټیلیا ټپې سره زر لا هلته وو — د جګړې په کلونو کې تحویلدارانو، کيلي ساتونکو، ساتلي وو، چې بشري علومو ملي بنسټ یې کیسه د موندنې دویمه معجزه بولي.',
          },
          {
            en: 'Yemshi Tepe itself asks for a quieter kind of attention: not gold, but walls — a fortified town that fed and guarded the plain, and a fire temple that outlasted its own religion as a graveyard.',
            fa: 'خود یمشی‌تپه توجهی آرام‌تر می‌خواهد: نه طلا، بل دیوارها — شهری دژدار که دشت را خوراک و نگهبانی داد، و آتشکده‌ای که به‌سان گورستان از دین خودش دیرتر زیست.',
            ps: 'یمشي ټپه خپله ارام پام غواړي: نه سره زر، بل دېوالونه — یو کلابند ښار چې ډاګ ته یې خواړه او ساتنه ورکړه، او یو اورتون چې د هدیرې په توګه له خپل دین څخه ډېر واوښت.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Yemshi Tepe is a heavily fortified town about 5 km north-east of Sheberghan, some 500 m from the Tillya Tepe necropolis.',
          fa: 'یمشی‌تپه شهری سخت دژدار حدود ۵ کیلومتر شمال‌شرق شبرغان است، حدود ۵۰۰ متر دور از گورستان تیلیا‌تپه.',
          ps: 'یمشي ټپه یو کلک کلابند ښار دی شاوخوا ۵ کیلومتره د شبرغان شمال ختیځ ته، شاوخوا ۵۰۰ متره د ټیلیا ټپې له هدیرې لرې.',
        },
        source: 'National Endowment for the Humanities — Humanities magazine (2008)',
      },
      {
        text: {
          en: 'Its fire-temple ruin was reused as a nomad cemetery.',
          fa: 'ویرانهٔ آتشکده‌اش گورستان کوچیان شد.',
          ps: 'د اورتون کنډواله یې د کوچیانو هدیره شوه.',
        },
        source: 'National Endowment for the Humanities — Humanities magazine (2008)',
      },
      {
        text: {
          en: 'The 1978 excavation of six tombs recovered 20,578 objects, in the NEH\'s count.',
          fa: 'کاوش ۱۹۷۸ شش گور، به شمارش بنیاد ملی علوم انسانی، ۲۰۵۷۸ شیء به دست داد.',
          ps: 'د ۱۹۷۸ د شپږو قبرونو کېندنې، د بشري علومو ملي بنسټ په شمېر، ۲۰۵۷۸ توکي ترلاسه کړل.',
        },
        source: 'National Endowment for the Humanities — Humanities magazine (2008)',
      },
    ],
    sources: [
      { label: 'National Endowment for the Humanities — Humanities magazine (2008)' },
    ],
    credits: [
      'Hero photograph: Marek Bero — CC BY-SA 3.0 pl — via Wikimedia Commons. Sheberghan, the modern town near Yemshi Tepe.',
      'Section photograph: U.S. Government — Public domain — via Wikimedia Commons.',
    ],
    related: ['tillya-tepe', 'sheberghan-gas', 'guzgan-farighunids'],
  },
  {
    slug: 'takht-e-rostam',
    sections: [
      {
        heading: { en: 'Cut, not built', fa: 'تراشیده، نه ساخته', ps: 'توږل شوی، نه جوړ شوی' },
        body: [
          {
            en: 'Two kilometres south-east of Aybak, by Iranica\'s measure, a monastery and its stupa were not built but cut — carved down into the limestone rock itself. Iranica calls the complex a unique edifice in Afghanistan: nowhere else in the country does a whole Buddhist monastery survive as a single piece of excavated rock.',
            fa: 'دو کیلومتر جنوب‌شرق ایبک، به اندازهٔ ایرانیکا، صومعه‌ای و استوپایش ساخته نشدند بل تراشیده شدند — در دل سنگ آهک خود صخره فرورفتند. ایرانیکا این مجموعه را بنایی یگانه در افغانستان می‌خواند: هیچ جای دیگر کشور صومعه‌ای بودایی یکپارچه از سنگ کنده‌شده برجا نمانده است.',
            ps: 'دوه کیلومتره د ایبک سوېل ختیځ ته، د ایرانیکا په اندازه، یوه خانقاه او سټوپا یې جوړه نه شوه بلکې وتوږل شوه — د چونې ډبرې په زړه کې کښته شوې. ایرانیکا دا ټولګه په افغانستان کې یوه بې سارې ودانۍ بولي: د هېواد هېڅ بل ځای کې یوه ټوله بودایي خانقاه د یوې توږل شوې ډبرې په توګه نه ده پاتې.',
          },
          {
            en: 'The dating is c. 4th–5th century AD — the late Kushan and Hephthalite centuries, when the roads through Samangan carried monks and merchants between Balkh and the Kabul valley.',
            fa: 'تاریخ‌گذاری حدود قرن چهارم–پنجم میلادی است — قرن‌های پایانی کوشان و هفتالی، وقتی راه‌های سمنگان راهبان و بازرگانان را میان بلخ و درهٔ کابل می‌بردند.',
            ps: 'نېټه یې شاوخوا څلورمه–پنځمه میلادي پېړۍ ده — د کوشان او هفتالي وروستۍ پېړۍ، کله چې د سمنګان لارو راهبان او سوداګر د بلخ او کابل درې تر منځ وړل.',
          },
        ],
      },
      {
        heading: { en: 'Xuanzang passes', fa: 'شوان‌تسانگ می‌گذرد', ps: 'شوان ځانګ تېرېږي' },
        body: [
          {
            en: 'Around AD 630 the Chinese pilgrim Xuanzang passed this way and named the place in his record: Sih-min-Kien — Samangan. The monastery in the rock was already old when he saw the valley.',
            fa: 'حدود ۶۳۰ میلادی زائر چینی شوان‌تسانگ از این راه گذشت و مکان را در یادداشتش نام برد: سیه‌مین‌کین — سمنگان. صومعهٔ در سنگ وقتی او دره را دید کهن بود.',
            ps: 'شاوخوا ۶۳۰ میلادي کې چینایي زیارت کوونکی شوان ځانګ له دې لارې تېر شو او ځای یې په خپل یادښت کې ونوماوه: سیه مین کین — سمنګان. په ډبره کې خانقاه هغه مهال زړه وه چې هغه دره ولیده.',
          },
          {
            en: 'The name Takht-e Rostam — the Throne of Rostam — belongs to the later folklore of the valley, which gave the mysterious rock-cut halls a hero from the Shahnameh. The halls themselves are Buddhist: cells, passages and the great stupa, all one stone.',
            fa: 'نام تخت رستم — تخت رستم — از آنِ افسانه‌های بعدی دره است، که به تالارهای رازآلود سنگ‌تراش پهلوانی از شاهنامه بخشید. خود تالارها بودایی‌اند: حجره‌ها، گذرگاه‌ها و استوپای بزرگ، همه یک سنگ.',
            ps: 'د تخت رستم نوم — د رستم تخت — د درې د وروستیو افسانو دی، چې له ډبرې توږل شوو راز لرونکو تالارونو ته یې له شاهنامې یو اتل ورکړ. تالارونه خپله بودایي دي: کوټې، لارې او لویه سټوپا، ټول یوه ډبره.',
          },
        ],
        image: {
          src: worldMedia('takht-e-rostam/s1.webp'),
          caption: { en: 'The cave system of Takht-e Rostam.', fa: 'سامانهٔ غارهای تخت رستم.', ps: 'د تخت رستم د غارونو جوړښت.' },
          credit: P('Michal Hvorecky', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Cave_system,_stupa_and_monastery_at_Samangan.jpg'),
        },
      },
      {
        heading: { en: 'One stone, whole', fa: 'یک سنگ، یکپارچه', ps: 'یوه ډبره، بشپړه' },
        body: [
          {
            en: 'Samangan\'s older harvest on this site was thin — a province crossed by famous roads but rarely stopped in. Takht-e Rostam is the stop the road always deserved: a monastery you enter by descending into the hill it was carved from.',
            fa: 'برداشت کهن‌تر سمنگان در این سایت اندک بود — ولایتی که راه‌های نامدار از آن می‌گذرند اما کمتر کسی در آن می‌ایستد. تخت رستم همان ایستگاهی است که راه همیشه سزاوارش بود: صومعه‌ای که با فرورفتن در تپه‌ای که از آن تراشیده شده واردش می‌شوی.',
            ps: 'په دې سایټ کې د سمنګان زوړ حاصل لږ و — یو ولایت چې نوموړې لارې ترې تېرېږي خو لږ څوک پکې درېږي. تخت رستم هماغه تمځای دی چې لار یې تل وړ وه: یوه خانقاه چې په هغې غونډۍ کې په کښته کېدو ورننوځې چې ترې توږل شوې ده.',
          },
          {
            en: 'It stands with the province\'s other early witness, the Palaeolithic caves of Qara Kamar and Hazar Som — tens of thousands of years of shelter in one small province\'s rocks.',
            fa: 'در کنار شاهد کهن دیگر ولایت می‌ایستد، غارهای پارینه‌سنگی قره‌قمر و هزار سم — ده‌ها هزار سال پناه در سنگ‌های ولایتی کوچک.',
            ps: 'د ولایت د بل لرغوني شاهد تر څنګ ولاړ دی، د قره قمر او هزار سم ډبرینې دورې غارونه — په یوه کوچني ولایت په ډبرو کې لسګونه زره کاله پناه.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('takht-e-rostam/closer.webp'),
      credit: P('Michal Hvorecky', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Monks\'_caves,_stupa_and_monastery_at_Samangan.jpg'),
      caption: {
        en: 'The monks\' caves at Takht-e Rostam.',
        fa: 'غارهای راهبان در تخت رستم.',
        ps: 'په تخت رستم کې د راهبانو غارونه.',
      },
    },
    facts: [
      {
        text: {
          en: 'Takht-e Rostam lies 2 km south-east of Aybak, a cave monastery and stupa cut from limestone, dated c. 4th–5th century AD.',
          fa: 'تخت رستم ۲ کیلومتر جنوب‌شرق ایبک است، صومعه‌ای غاری و استوپایی از سنگ آهک تراشیده، با تاریخ حدود قرن چهارم–پنجم میلادی.',
          ps: 'تخت رستم د ایبک ۲ کیلومتره سوېل ختیځ ته دی، یوه غاري خانقاه او سټوپا له چونې ډبرې توږل شوې، نېټه یې شاوخوا څلورمه–پنځمه میلادي پېړۍ ده.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
      {
        text: {
          en: 'Iranica calls the rock-cut complex a unique edifice in Afghanistan.',
          fa: 'ایرانیکا مجموعهٔ سنگ‌تراش را بنایی یگانه در افغانستان می‌خواند.',
          ps: 'ایرانیکا له ډبرې توږل شوې ټولګه په افغانستان کې یوه بې سارې ودانۍ بولي.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
      {
        text: {
          en: 'Xuanzang, c. AD 630, mentions Sih-min-Kien (Samangan).',
          fa: 'شوان‌تسانگ، حدود ۶۳۰ میلادی، سیه‌مین‌کین (سمنگان) را نام می‌برد.',
          ps: 'شوان ځانګ، شاوخوا ۶۳۰ میلادي، سیه مین کین (سمنګان) نوموي.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “AYBAK” (Dupree)' },
    ],
    credits: [
      'Hero photograph: AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Michal Hvorecky — CC BY 2.0 — via Wikimedia Commons.',
      'Closer photograph: Michal Hvorecky — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['aybak-caravan-town', 'qara-kamar-hazar-som', 'xuanzang-in-kapisa'],
  },
  {
    slug: 'aybak-caravan-town',
    sections: [
      {
        heading: { en: 'The cave dweller\'s town', fa: 'شهر غارنشین', ps: 'د غار اوسېدونکي ښار' },
        body: [
          {
            en: 'Aybak — now officially Samangan, and the province\'s capital — takes its name, Iranica explains, from the Uzbek for "cave dweller": a town named for the hollowed cliffs that Takht-e Rostam made famous.',
            fa: 'ایبک — اکنون رسماً سمنگان، و مرکز ولایت — نامش را، ایرانیکا توضیح می‌دهد، از ازبکی «غارنشین» گرفته است: شهری نامیده به غارهای کنده‌شده‌ای که تخت رستم نامدارشان کرد.',
            ps: 'ایبک — اوس رسماً سمنګان، او د ولایت مرکز — خپل نوم، ایرانیکا تشریح کوي، له اوزبکي «غار اوسېدونکي» څخه اخیستی دی: یو ښار چې د هغو توږل شوو ګټونو په نوم دی چې تخت رستم نوموړي کړل.',
          },
          {
            en: 'The town grew as a caravan stop on the road to Balkh — the great northern city whose markets drew goods over the Hindu Kush passes and down through Samangan\'s valley.',
            fa: 'شهر به‌سان ایستگاه کاروان بر راه بلخ رویید — شهر بزرگ شمالی که بازارهایش کالاها را از گذرگاه‌های هندوکش و از درهٔ سمنگان پایین می‌کشیدند.',
            ps: 'ښار بلخ ته پر لار د کاروان تمځای په توګه وده وکړه — هغه لوی شمالي ښار چې بازارونو یې توکي د هندوکش له کوتلونو او د سمنګان له درې راکښل.',
          },
        ],
      },
      {
        heading: { en: 'Four peoples, one town', fa: 'چهار مردم، یک شهر', ps: 'څلور ولسونه، یو ښار' },
        body: [
          {
            en: 'Iranica\'s modern portrait of Aybak is of a mixed town: Hazara, Uzbek and Tajik communities, and a smattering of Pashtuns — the plain\'s peoples sharing one market town, as they have along this road for centuries.',
            fa: 'تصویر امروزی ایرانیکا از ایبک شهری آمیخته است: جامعه‌های هزاره، ازبک و تاجیک، و اندکی پشتون — مردم دشت یک شهر بازاری را با هم شریک‌اند، چنان‌که قرن‌ها بر این راه بوده‌اند.',
            ps: 'د ایرانیکا نننی انځور د ایبک یو ګډ ښار دی: هزاره، اوزبک او تاجیک ټولنې، او لږ پشتانه — د ډاګ ولسونه یو بازاري ښار سره شریکوي، لکه پېړۍ پېړۍ پر دې لار چې وو.',
          },
          {
            en: 'The caravan town\'s work has changed with the road — trucks now, where camel strings once filed past the cliffs — but the geography that made it has not: a watered valley on the one easy line north.',
            fa: 'کار شهر کاروانی با راه دگرگون شده است — اکنون کامیون‌ها، جایی که رشته‌های شتر روزی از کنار صخره‌ها می‌گذشتند — اما جغرافیایی که آن را ساخت همان است: دره‌ای آب‌دار بر تنها خط آسان شمال.',
            ps: 'د کارواني ښار کار له لارې سره بدل شوی دی — اوس لارۍ، چېرته چې یو وخت د اوښانو لړۍ د ګټونو تر څنګ تېرېدې — خو هغه جغرافیه چې هغه یې جوړ کړ هماغه ده: یو اوبه لرونکې دره د شمال پر یوازېنۍ اسانه کرښه.',
          },
        ],
        image: {
          src: worldMedia('aybak-caravan-town/s1.webp'),
          caption: { en: 'A panorama across Samangan province.', fa: 'پانورامایی بر فراز ولایت سمنگان.', ps: 'د سمنګان ولایت یوه پراخه پانوراما.' },
          credit: P('U.S. Army', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Samangan_Province_panorama_(cropped).jpg'),
        },
      },
      {
        heading: { en: 'Why the road stopped here', fa: 'چرا راه اینجا ایستاد', ps: 'ولې لار دلته ودرېده' },
        body: [
          {
            en: 'Caravan towns are answers to a question of water and distance. Aybak\'s answer held for a thousand years: rest here, below the caves, before Balkh or the passes.',
            fa: 'شهرهای کاروانی پاسخ پرسشی از آب و فاصله‌اند. پاسخ ایبک هزار سال برجا ماند: اینجا، زیر غارها، پیش از بلخ یا گذرگاه‌ها بیاسای.',
            ps: 'کارواني ښارونه د اوبو او واټن د یوې پوښتنې ځوابونه دي. د ایبک ځواب زر کاله پاتې شو: دلته، د غارونو لاندې، له بلخ یا کوتلونو مخکې تم شه.',
          },
          {
            en: 'The name still tells the traveller what the cliffs hold. The caves came first; the town — and then the province that took the town\'s newer name, Samangan — followed the road.',
            fa: 'نام هنوز به مسافر می‌گوید صخره‌ها چه در خود دارند. غارها نخست آمدند؛ شهر — و سپس ولایتی که نام تازه‌تر شهر، سمنگان، را گرفت — راه را دنبال کرد.',
            ps: 'نوم لا مسافر ته وايي ګټونه څه په ځان کې لري. غارونه لومړی راغلل؛ ښار — او بیا هغه ولایت چې د ښار نوی نوم، سمنګان، یې واخیست — لار تعقیب کړه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Aybak, now called Samangan, is the provincial capital; its name is explained as Uzbek for "cave dweller".',
          fa: 'ایبک، که اکنون سمنگان خوانده می‌شود، مرکز ولایت است؛ نامش ازبکی «غارنشین» توضیح داده می‌شود.',
          ps: 'ایبک، چې اوس سمنګان بلل کېږي، د ولایت مرکز دی؛ نوم یې اوزبکي «غار اوسېدونکی» تشریح کېږي.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
      {
        text: {
          en: 'Its modern communities are Hazara, Uzbek and Tajik, with a smattering of Pashtuns.',
          fa: 'جامعه‌های امروزی‌اش هزاره، ازبک و تاجیک‌اند، با اندکی پشتون.',
          ps: 'نننۍ ټولنې یې هزاره، اوزبک او تاجیک دي، له لږو پښتنو سره.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
      {
        text: {
          en: 'Aybak grew as a caravan town on the road to Balkh.',
          fa: 'ایبک شهر کاروانی بر راه بلخ رویید.',
          ps: 'ایبک بلخ ته پر لار یو کارواني ښار وده وکړه.',
        },
        source: 'Encyclopaedia Iranica — “AYBAK” (Dupree)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “AYBAK” (Dupree)' },
    ],
    credits: [
      'Hero photograph: seair21 — CC BY 3.0 — via Wikimedia Commons.',
      'Section photograph: U.S. Army — Public domain — via Wikimedia Commons.',
    ],
    related: ['takht-e-rostam', 'qara-kamar-hazar-som', 'balkh-mother-of-cities'],
  },
  {
    slug: 'nili-capital',
    sections: [
      {
        heading: { en: 'A capital at work', fa: 'پایتختی در کار', ps: 'یوه پلازمېنه په کار کې' },
        body: [
          {
            en: 'Nili is one of the country\'s youngest provincial capitals, and the FAO\'s April 2021 account catches it working: Governor Rashida Shahidi hosting a visiting UN and Swedish mission in the town, and relief being organised from it for the province around it.',
            fa: 'نیلی یکی از جوان‌ترین پایتخت‌های ولایتی کشور است، و گزارش اپریل ۲۰۲۱ فائو آن را در کار می‌گیرد: والی رشیده شهیدی در شهر میزبان هیئت بازدیدکنندهٔ سازمان ملل و سویدن است، و امداد از آنجا برای ولایت پیرامونش سازمان می‌یابد.',
            ps: 'نیلي د هېواد له ځوانو ولایتي پلازمېنو څخه ده، او د فاو د ۲۰۲۱ اپرېل راپور هغه په کار کې نیسي: والي رشیده شهیدي په ښار کې د ملګرو ملتونو او سویډن د لیدونکي پلاوي کوربه ده، او مرستې له هغه ځایه د شاوخوا ولایت لپاره سمبالېږي.',
          },
          {
            en: 'The mission\'s business was food: wheat packages and livestock packages for 8,000 families, in a highland province where a failed season is a hunger season.',
            fa: 'کار هیئت خوراک بود: بسته‌های گندم و بسته‌های دام برای ۸۰۰۰ خانواده، در ولایتی کوهستانی که فصل ناکام در آن فصل گرسنگی است.',
            ps: 'د پلاوي کار خواړه وو: د ۸۰۰۰ کورنیو لپاره د غنمو کڅوړې او د څارویو کڅوړې، په یوه غرني ولایت کې چې ناکام موسم پکې د لوږې موسم دی.',
          },
        ],
      },
      {
        heading: { en: 'Almonds in the governor\'s quote', fa: 'بادام در سخن والی', ps: 'د والي په وینا کې بادام' },
        body: [
          {
            en: 'In the same FAO account, the governor speaks of Daykundi\'s almond potential — the province\'s orchards are the subject of their own story on this site. Here the point is the seat itself: a small mountain town doing a capital\'s work, hosting missions and moving relief.',
            fa: 'در همان گزارش فائو، والی از ظرفیت بادام دایکندی سخن می‌گوید — باغ‌های ولایت موضوع داستان خودشان در این سایت‌اند. اینجا نکته خود کرسی است: شهر کوهستانی کوچکی که کار پایتخت را می‌کند، میزبان هیئت‌هاست و امداد را به حرکت می‌آورد.',
            ps: 'په هماغه فاو راپور کې، والي د دایکندي د بادامو له وړتیا څخه خبرې کوي — د ولایت باغونه په دې سایټ کې د خپلې کیسې موضوع دي. دلته ټکی خپله پلازمېنه ده: یو کوچنی غرنی ښار چې د پلازمېنې کار کوي، پلاوي کوربه کوي او مرستې خوځوي.',
          },
          {
            en: 'Daykundi\'s provincehood is itself recent — its 2004 creation from Uruzgan has a story here too. Nili\'s panel is the present tense of that story: the capital, functioning.',
            fa: 'ولایت‌بودن دایکندی خود تازه است — ساخته‌شدنش در ۲۰۰۴ از ارزگان اینجا نیز داستان دارد. تابلوی نیلی زمان حال آن داستان است: پایتخت، در کار.',
            ps: 'د دایکندي ولایت کېدل خپله تازه دي — په ۲۰۰۴ کې یې له ارزګان څخه جوړېدل دلته هم کیسه لري. د نیلي ټابلو د هغې کیسې اوسنی وخت دی: پلازمېنه، په کار کې.',
          },
        ],
        image: {
          src: worldMedia('nili-capital/s1.webp'),
          caption: { en: 'Sokhtag, in Daykundi.', fa: 'سختگ، در دایکندی.', ps: 'سختګ، په دایکندي کې.' },
          credit: P('Ezatullah Haidari', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sokhtag.jpg'),
        },
      },
      {
        heading: { en: 'The seat and the province', fa: 'کرسی و ولایت', ps: 'پلازمېنه او ولایت' },
        body: [
          {
            en: 'A capital is a promise that the province exists on paper as well as on the ground. Nili keeps that promise modestly: a governor\'s office, a river, a bazaar — and, in 2021, a relief line reaching 8,000 families.',
            fa: 'پایتخت وعده‌ای است که ولایت بر کاغذ نیز همان‌گونه هست که بر زمین. نیلی آن وعده را فروتنانه نگه می‌دارد: دفتر والی، رودی، بازاری — و در ۲۰۲۱، خط امدادی که به ۸۰۰۰ خانواده می‌رسد.',
            ps: 'پلازمېنه یوه ژمنه ده چې ولایت پر کاغذ هم شته لکه پر ځمکه چې دی. نیلي هغه ژمنه په عاجزۍ ساتي: د والي دفتر، یو سیند، یو بازار — او په ۲۰۲۱ کې، د مرستې یوه کرښه چې ۸۰۰۰ کورنیو ته رسېږي.',
          },
          {
            en: 'That is the whole of this panel, and it is enough: a young capital, photographed by its own people, caught in the act of governing.',
            fa: 'همین تمام این تابلوست، و بس است: پایتختی جوان، به عکس مردم خودش، در حال حکمرانی گرفته‌شده.',
            ps: 'همدا د دې ټابلو ټول دی، او بس دی: یوه ځوانه پلازمېنه، د خپلو خلکو په انځور، د حکومت په حال کې نیول شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'In April 2021 Governor Rashida Shahidi hosted a UN and Swedish mission in Nili.',
          fa: 'در اپریل ۲۰۲۱ والی رشیده شهیدی در نیلی میزبان هیئت سازمان ملل و سویدن بود.',
          ps: 'په ۲۰۲۱ اپرېل کې والي رشیده شهیدي په نیلي کې د ملګرو ملتونو او سویډن پلاوي کوربه وه.',
        },
        source: 'FAO — Afghanistan response reporting (13 April 2021)',
      },
      {
        text: {
          en: 'The 2021 response distributed wheat and livestock packages for 8,000 families.',
          fa: 'پاسخ ۲۰۲۱ بسته‌های گندم و دام برای ۸۰۰۰ خانواده توزیع کرد.',
          ps: 'د ۲۰۲۱ ځواب د ۸۰۰۰ کورنیو لپاره د غنمو او څارویو کڅوړې ووېشلې.',
        },
        source: 'FAO — Afghanistan response reporting (13 April 2021)',
      },
    ],
    sources: [
      { label: 'FAO — Afghanistan response reporting (13 April 2021)' },
    ],
    credits: [
      'Hero photograph: Ezatullah Haidari — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Ezatullah Haidari — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['daikundi-almonds', 'daikundi-province-split', 'upper-helmand-daykundi'],
  },
  {
    slug: 'the-national-museum',
    sections: [
      {
        heading: { en: 'A palace of things', fa: 'کاخی از چیزها', ps: 'د شیانو ماڼۍ' },
        body: [
          {
            en: 'The National Museum of Afghanistan was founded in 1919, when a young state decided its past needed a house of its own. In 1931 it moved to Darulaman, across the city from the old centre — a solid, quiet building for fragile things, and there it has stood ever since.',
            fa: 'موزیم ملی افغانستان در ۱۹۱۹ بنیان گذاشته شد، وقتی دولتی جوان تصمیم گرفت گذشته‌اش خانه‌ای از آن خود می‌خواهد. در ۱۹۳۱ به دارالامان رفت، آن سوی شهر از مرکز کهنه — ساختمانی استوار و آرام برای چیزهای شکننده، و از آن پس همان‌جا ایستاده است.',
            ps: 'د افغانستان ملي موزیم په ۱۹۱۹ کې جوړ شو، کله چې یوه ځوان دولت پرېکړه وکړه چې تېر یې خپل کور ته اړتیا لري. په ۱۹۳۱ کې دارالامان ته لاړ، د ښار بلې غاړې ته له زاړه مرکزه — د نازکو شیانو لپاره یوه کلکه، چپه ودانۍ، او له هغه راهیسې همالته ولاړ دی.',
          },
          {
            en: 'Inside gathered the country’s memory in objects: the Greek-age city of Ai-Khanoum, the storerooms of Begram, the Bactrian gold. A face from Ai-Khanoum, photographed here during the museum’s travelling exhibition at the Musée Guimet in Paris in 2007, is one of thousands of pieces the building was made to keep.',
            fa: 'درونش حافظهٔ کشور در اشیا گرد آمد: شهر عصر یونانی آی‌خانم، انبارهای بگرام، طلای باختری. چهره‌ای از آی‌خانم، که اینجا در نمایشگاه سیار موزیم در موزهٔ گیمهٔ پاریس در ۲۰۰۷ عکس گرفته شد، یکی از هزاران قطعه‌ای است که این ساختمان برای نگهداری‌شان ساخته شد.',
            ps: 'دننه یې د هېواد حافظه په شیانو کې راټوله شوه: د یوناني دورې ښار آی خانم، د بګرام زېرمتونونه، باختري سره زر. له آی خانم څخه یو مخ، چې دلته په ۲۰۰۷ کې په پاریس کې د ګیمه په موزیم کې د موزیم په ګرځنده نندارتون کې عکس شو، له هغو زرګونو ټوټو څخه یوه ده چې دا ودانۍ یې د ساتلو لپاره جوړه شوې وه.',
          },
        ],
        image: {
          src: worldMedia('the-national-museum/s1.webp'),
          credit: P('World Imaging', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:FaceAiKhanum.jpg'),
          caption: {
            en: 'A face from Ai-Khanoum, from the National Museum’s collection — photographed at the Musée Guimet, Paris, in 2007, where the museum’s treasures travelled on exhibition.',
            fa: 'چهره‌ای از آی‌خانم، از مجموعهٔ موزیم ملی — عکس‌گرفته‌شده در موزهٔ گیمه، پاریس، در ۲۰۰۷، جایی که گنجینه‌های موزیم به نمایشگاه سفر کرده بودند.',
            ps: 'له آی خانم څخه یو مخ، د ملي موزیم له ټولګې څخه — په ۲۰۰۷ کې په پاریس کې د ګیمه په موزیم کې عکس شوی، چېرته چې د موزیم خزانې نندارتون ته تللې وې.',
          },
        },
      },
      {
        heading: { en: 'The vault and the rockets', fa: 'خزانه و راکت‌ها', ps: 'خزانه او راکټونه' },
        body: [
          {
            en: 'In 1988, as war closed in on Kabul, the museum’s greatest treasure was taken out of the building altogether: the Bactrian gold was hidden in a vault under the presidential palace. There it stayed, out of sight and out of the war, for fifteen years.',
            fa: 'در ۱۹۸۸، وقتی جنگ به کابل نزدیک می‌شد، بزرگ‌ترین گنجینهٔ موزیم را از ساختمان بیرون بردند: طلای باختری در خزانه‌ای زیر کاخ ریاست‌جمهوری پنهان شد. همان‌جا ماند، دور از چشم و دور از جنگ، پانزده سال.',
            ps: 'په ۱۹۸۸ کې، کله چې جګړه کابل ته راټوله شوه، د موزیم تر ټولو لویه خزانه له ودانۍ څخه وایستل شوه: باختري سره زر د ولسمشرۍ ماڼۍ لاندې په یوه خزانه کې پټ شول. همالته پاتې شول، له سترګو او له جګړې لرې، پنځلس کاله.',
          },
          {
            en: 'The building was not so lucky. In May 1993 a rocket attack severely damaged the museum, and in the civil-war years that followed, looters took about three-quarters of its collection — the figure Britannica records. In March 2001, Taliban authorities purged the museum of its remaining pre-Islamic statues and images.',
            fa: 'ساختمان آن بخت را نداشت. در مهٔ ۱۹۹۳ حملهٔ راکتی موزیم را سخت آسیب زد، و در سال‌های جنگ داخلی پس از آن، غارتگران نزدیک به سه‌چهارم مجموعه‌اش را بردند — رقمی که بریتانیکا ثبت کرده است. در مارچ ۲۰۰۱، مقام‌های طالبان موزیم را از مجسمه‌ها و تصاویر پیشااسلامی باقی‌مانده‌اش پاک کردند.',
            ps: 'ودانۍ هغه بخت نه درلود. د ۱۹۹۳ په مې کې یوه راکټي برید موزیم سخت زیانمن کړ، او په ورپسې کورنیو جګړو کلونو کې، لوټمارانو یې نږدې درې پر څلورمه برخه ټولګه یووړه — هغه شمېر چې بریتانیکا یې ثبت کړی دی. د ۲۰۰۱ په مارچ کې، د طالبانو چارواکو موزیم له خپلو پاتې مخ‌اسلامي مجسمو او انځورونو پاک کړ.',
          },
        ],
      },
      {
        heading: { en: 'Standing again', fa: 'باز ایستاده', ps: 'بیا ولاړ' },
        body: [
          {
            en: 'The museum stood in ruins until repairs began in 2003. That same year the palace vault was opened and the hidden gold retrieved; in 2004 the museum itself reopened — a building back at work, with a fraction of what it once held and all of what it meant.',
            fa: 'موزیم ویرانه ماند تا تعمیرات در ۲۰۰۳ آغاز شد. همان سال خزانهٔ کاخ گشوده شد و طلای پنهان بیرون آمد؛ در ۲۰۰۴ خود موزیم باز گشوده شد — ساختمانی بازگشته به کار، با بخشی از آنچه روزی داشت و همهٔ آنچه معنا می‌داد.',
            ps: 'موزیم ویجاړ پاتې شو تر څو چې په ۲۰۰۳ کې یې رغونه پیل شوه. هماغه کال د ماڼۍ خزانه پرانستل شوه او پټ سره زر راوایستل شول؛ په ۲۰۰۴ کې پخپله موزیم بیا پرانستل شو — کار ته ستنه شوې ودانۍ، د هغه څه په یوې برخې سره چې یوه ورځ یې درلودل او د هغه ټول معنا سره چې ورکوله یې.',
          },
          {
            en: 'An expansion of the museum was completed in 2021. That August, as Kabul changed hands, the museum closed again — and later the same year it reopened again. Founded in one century’s hope and tested in another’s wars, the museum’s own survival has become part of the story it keeps.',
            fa: 'گسترش موزیم در ۲۰۲۱ کامل شد. همان اوت، وقتی کابل دست‌به‌دست شد، موزیم باز بسته شد — و بعدتر در همان سال باز گشوده شد. بنیان‌گذاشته در امید یک سده و آزموده در جنگ‌های سده‌ای دیگر، بقای خود موزیم بخشی از داستانی شده است که نگه می‌دارد.',
            ps: 'د موزیم پراختیا په ۲۰۲۱ کې بشپړه شوه. هماغه اګست، کله چې کابل لاس په لاس شو، موزیم بیا وتړل شو — او وروسته په هماغه کال کې بیا پرانستل شو. د یوې پېړۍ په هیله جوړ شوی او د بلې په جګړو کې ازمېل شوی، د موزیم خپل ژوندي پاتې کېدل د هغې کیسې برخه شوه چې ساتي یې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The National Museum of Afghanistan was founded in 1919 and moved to its Darulaman site in 1931.',
          fa: 'موزیم ملی افغانستان در ۱۹۱۹ بنیان گذاشته شد و در ۱۹۳۱ به محوطهٔ دارالامان رفت.',
          ps: 'د افغانستان ملي موزیم په ۱۹۱۹ کې جوړ شو او په ۱۹۳۱ کې د دارالامان ځای ته لاړ.',
        },
        source: 'Encyclopaedia Britannica — “National Museum of Afghanistan”',
      },
      {
        text: {
          en: 'A rocket attack severely damaged the museum in May 1993, and in the civil-war years looters took about three-quarters of its collection — the figure Britannica records.',
          fa: 'حملهٔ راکتی در مهٔ ۱۹۹۳ موزیم را سخت آسیب زد، و در سال‌های جنگ داخلی غارتگران نزدیک به سه‌چهارم مجموعه‌اش را بردند — رقمی که بریتانیکا ثبت کرده است.',
          ps: 'د ۱۹۹۳ په مې کې یوه راکټي برید موزیم سخت زیانمن کړ، او د کورنۍ جګړې په کلونو کې لوټمارانو یې نږدې درې پر څلورمه برخه ټولګه یووړه — هغه شمېر چې بریتانیکا یې ثبت کړی دی.',
        },
        source: 'Encyclopaedia Britannica — “National Museum of Afghanistan”',
      },
      {
        text: {
          en: 'An expansion of the museum was completed in 2021; the museum closed during the August 2021 takeover and reopened later that year.',
          fa: 'گسترش موزیم در ۲۰۲۱ کامل شد؛ موزیم در جریان تصرف اوت ۲۰۲۱ بسته شد و بعدتر در همان سال باز گشوده شد.',
          ps: 'د موزیم پراختیا په ۲۰۲۱ کې بشپړه شوه؛ موزیم د ۲۰۲۱ د اګست د نیولو پر مهال وتړل شو او وروسته په هماغه کال کې بیا پرانستل شو.',
        },
        source: 'Encyclopaedia Britannica — “National Museum of Afghanistan”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — “National Museum of Afghanistan”', url: 'https://www.britannica.com/print/article/1475303' },
    ],
    credits: [
      'Hero photograph (the National Museum at Darulaman, Kabul, in snow): Babak Fakhamzadeh — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (a face from Ai-Khanoum, from the museum’s collection, at the Musée Guimet, 2007): World Imaging — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['tillya-tepe', 'ai-khanoum', 'bamiyan'],
  },
  {
    slug: 'peshawar-second-kabul',
    sections: [
      {
        heading: { en: 'The nearest city', fa: 'نزدیک‌ترین شهر', ps: 'تر ټولو نږدې ښار' },
        body: [
          {
            en: 'Peshawar is the first great city east of the Khyber Pass — Pashto-speaking, centuries old, and closer in language and kin to Kabul and Jalalabad than to Pakistan’s own capital. When war came to Afghanistan after 1979, this is where the road of exile led.',
            fa: 'پیشاور نخستین شهر بزرگ شرق گردنهٔ خیبر است — پشتوزبان، چندصدساله، و از نظر زبان و خویشاوندی به کابل و جلال‌آباد نزدیک‌تر از پایتخت خود پاکستان. وقتی پس از ۱۹۷۹ جنگ به افغانستان آمد، راه تبعید به همین‌جا رسید.',
            ps: 'پېښور د خیبر له غاښي ختیځ ته لومړی لوی ښار دی — پښتو ژبی، څو پېړۍ زوړ، او په ژبه او خپلولۍ کې کابل او جلال‌آباد ته د پاکستان تر خپلې پلازمېنې نږدې. کله چې له ۱۹۷۹ وروسته افغانستان ته جګړه راغله، د جلاوطنۍ لاره همدلته راورسېده.',
          },
          {
            en: 'Through the 1980s the refugees arrived in their millions across Pakistan. Around Peshawar the camps spread across the plain, and the city itself filled with Afghan families, traders, students and patients.',
            fa: 'در دههٔ ۱۹۸۰ مهاجران به میلیون‌ها در سراسر پاکستان رسیدند. گرد پیشاور اردوگاه‌ها بر دشت پهن شدند و خود شهر از خانواده‌ها، بازرگانان، دانشجویان و بیماران افغان پر شد.',
            ps: 'په ۱۹۸۰ لسیزه کې کډوال په میلیونونو په ټول پاکستان کې راورسېدل. د پېښور شاوخوا کمپونه پر میداني خپاره شول او خپله ښار له افغان کورنیو، سوداګرو، زده‌کوونکو او ناروغانو ډک شو.',
          },
        ],
      },
      {
        heading: { en: 'The capital of exile', fa: 'پایتخت تبعید', ps: 'د جلاوطنۍ پلازمېنه' },
        body: [
          {
            en: 'Exile made Peshawar a second Afghan capital. Afghan political parties kept offices there, Afghan newspapers and books were printed there, and clinics served the camps — a whole public life carried on outside the country it belonged to.',
            fa: 'تبعید پیشاور را پایتخت دوم افغان ساخت. حزب‌های سیاسی افغان آن‌جا دفتر داشتند، روزنامه‌ها و کتاب‌های افغان آن‌جا چاپ می‌شد و درمانگاه‌ها به اردوگاه‌ها خدمت می‌کردند — یک زندگی عمومی کامل، بیرون از کشوری که به آن تعلق داشت.',
            ps: 'جلاوطنۍ پېښور د افغانانو دویمه پلازمېنه کړه. افغان سیاسي ګوندونو هلته دفترونه درلودل، افغان ورځپاڼې او کتابونه هلته چاپېدل او کلینیکونو کمپونو ته خدمت کاوه — یو بشپړ عامه ژوند، له هغه هېواده بهر چې ورپورې تړلی و.',
          },
          {
            en: 'For a child born in the camps, Peshawar was not a stop on the way — it was the city: its schools, its hospitals, its Islamia College under the clock tower, its old-city lanes of carved wooden balconies.',
            fa: 'برای کودکی زادهٔ اردوگاه‌ها، پیشاور ایستگاه میان‌راه نبود — خود شهر بود: مکتب‌هایش، شفاخانه‌هایش، کالج اسلامیه‌اش زیر برج ساعت، و کوچه‌های شهر کهنه‌اش با بالکن‌های چوبی کنده‌کاری‌شده.',
            ps: 'په کمپونو کې زېږېدلي ماشوم ته پېښور د لارې تمځای نه و — خپله ښار و: ښوونځي یې، روغتونونه یې، د ساعت برج لاندې اسلامیه کالج یې، او د زاړه ښار کوڅې یې له کنده‌کاري لرګینو بالکونونو سره.',
          },
        ],
        image: {
          src: worldMedia('peshawar-second-kabul/s1.webp'),
          credit: P('Omer Wazir', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Old_Peshawar_City.jpg'),
          caption: {
            en: 'Peshawar’s old city — carved wooden balconies over the bazaar streets.',
            fa: 'شهر کهنهٔ پیشاور — بالکن‌های چوبی کنده‌کاری‌شده بر فراز خیابان‌های بازار.',
            ps: 'د پېښور زوړ ښار — د بازار پر سړکونو کنده‌کاري لرګین بالکونونه.',
          },
        },
      },
      {
        heading: { en: 'Still a second home', fa: 'هنوز خانهٔ دوم', ps: 'لا هم دویم کور' },
        body: [
          {
            en: 'The camps are mostly gone, but the city never emptied. Pakistan hosted about two million refugees and people in refugee-like situations at the end of 2023, most of them Afghans (UNHCR), and Khyber Pakhtunkhwa — the province Peshawar leads — still counts its Afghan residents in the hundreds of thousands.',
            fa: 'اردوگاه‌ها بیشتر رفته‌اند، اما شهر هرگز خالی نشد. پاکستان در پایان ۲۰۲۳ حدود دو میلیون مهاجر و مردمان در وضعیت مهاجرمانند را میزبانی می‌کرد، بیشترشان افغان (UNHCR)، و خیبر پختونخوا — ولایتی که پیشاور مرکزش است — هنوز ساکنان افغانش را به صدها هزار می‌شمارد.',
            ps: 'کمپونه ډېری تللي دي، خو ښار هېڅکله تش نه شو. پاکستان د ۲۰۲۳ په پای کې شاوخوا دوه میلیونه کډوال او په کډوالو غوندې حالت کې خلک کوربه وو، ډېری یې افغانان (UNHCR)، او خیبر پښتونخوا — هغه ولایت چې پېښور یې مرکز دی — لا هم خپل افغان اوسېدونکي په سلګونو زرو کې شمېري.',
          },
          {
            en: 'Returns have thinned the exile since 2023, yet Peshawar remains what it became after 1979: the city where Afghanistan, when it cannot be at home, lives next door.',
            fa: 'بازگشت‌ها از ۲۰۲۳ تبعید را کم‌رنگ کرده‌اند، اما پیشاور همان است که پس از ۱۹۷۹ شد: شهری که افغانستان، وقتی نمی‌تواند در خانه باشد، در همسایگی‌اش زندگی می‌کند.',
            ps: 'له ۲۰۲۳ راهیسې راستنېدنو جلاوطني کمه کړې ده، خو پېښور هماغه دی چې له ۱۹۷۹ وروسته شو: هغه ښار چې افغانستان، کله چې په کور کې نه شي اوسېدلی، په ګاونډ کې یې ژوند کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'At the end of 2023 Pakistan hosted about two million refugees and people in refugee-like situations, mostly Afghans (UNHCR).',
          fa: 'در پایان ۲۰۲۳ پاکستان حدود دو میلیون مهاجر و مردم در وضعیت مهاجرمانند را میزبانی می‌کرد، بیشترشان افغان (UNHCR).',
          ps: 'د ۲۰۲۳ په پای کې پاکستان شاوخوا دوه میلیونه کډوال او په کډوالو غوندې حالت کې خلک کوربه وو، ډېری یې افغانان (UNHCR).',
        },
        source: 'UNHCR, 2023 Asia & the Pacific Regional Trends',
      },
      {
        text: {
          en: 'The 2002 return from Pakistan was the largest repatriation operation UNHCR had run up to that time.',
          fa: 'بازگشت ۲۰۰۲ از پاکستان بزرگ‌ترین عملیات بازگردانی بود که UNHCR تا آن زمان انجام داده بود.',
          ps: 'له پاکستانه د ۲۰۰۲ راستنېدنه د UNHCR تر هغه وخته تر ټولو لویه د راستنولو عملیات وه.',
        },
        source: 'Seattle Journal for Social Justice, Seattle University School of Law',
      },
      {
        text: {
          en: 'By 1982 about 2.8 million Afghan refugees were in Pakistan and 1.5 million in Iran.',
          fa: 'تا ۱۹۸۲ حدود ۲٫۸ میلیون مهاجر افغان در پاکستان و ۱٫۵ میلیون در ایران بودند.',
          ps: 'تر ۱۹۸۲ پورې شاوخوا ۲٫۸ میلیونه افغان کډوال په پاکستان او ۱٫۵ میلیونه په ایران کې وو.',
        },
        source: 'Encyclopaedia Britannica',
      },
    ],
    sources: [
      { label: 'UNHCR — 2023 Asia & the Pacific Regional Trends (Pakistan: ~2 million)', url: 'https://www.unhcr.org/sites/default/files/2024-06/asia-and-the-pacific-regional-trends-forced-displacement-2023.pdf' },
      { label: 'Seattle Journal for Social Justice — repatriation and the camps era' },
    ],
    credits: [
      'Photo: Islamia College, Peshawar — Saadkhan12345, CC0, via Wikimedia Commons.',
      'Photo: Peshawar’s old city — Omer Wazir, CC BY-SA 2.0, via Wikimedia Commons.',
    ],
    related: ['one-in-six', 'rahman-baba', 'khushal-khan'],
  },
  {
    slug: 'hamburg-kabul-of-europe',
    sections: [
      {
        heading: { en: 'Carpets before refugees', fa: 'قالین پیش از مهاجران', ps: 'غالۍ تر کډوالو مخکې' },
        body: [
          {
            en: 'Afghan carpet traders reached Hamburg long before the wars. They settled in St. Georg, the streets behind the main station, and sold Afghan carpets into Europe through the port.',
            fa: 'بازرگانان قالین افغان مدت‌ها پیش از جنگ‌ها به هامبورگ رسیده بودند. آنان در سنت‌گئورگ، خیابان‌های پشت ایستگاه مرکزی، جا گرفتند و قالین افغان را از راه این بندر به اروپا فروختند.',
            ps: 'افغان غالیو سوداګر له جګړو ډېر مخکې هامبورګ ته رسېدلي وو. هغوی په سنت ګئورګ کې، د مرکزي سټېشن شاته کوڅو کې، ځای ونیو او افغان غالۍ یې د دې بندر له لارې اروپا ته وپلورلې.',
          },
          {
            en: 'When the refugee years came, the newcomers found countrymen already there — with warehouses, contacts and addresses. Few European cities offered that head start.',
            fa: 'وقتی سال‌های مهاجرت رسید، تازه‌واردان هم‌وطنانی را یافتند که از پیش آن‌جا بودند — با انبارها، آشنایی‌ها و نشانی‌ها. کمتر شهر اروپایی چنین پیش‌دستی‌ای می‌داد.',
            ps: 'کله چې د کډوالۍ کلونه راغلل، نوي راغلي خپل هېوادوال هلته له مخکې مېشت وموندل — له ګودامونو، پېژندګلو او پتو سره. لږو اروپایي ښارونو داسې مخکښتیا ورکوله.',
          },
        ],
      },
      {
        heading: { en: 'The Kabul of Europe', fa: 'کابل اروپا', ps: 'د اروپا کابل' },
        body: [
          {
            en: 'A Leiden University researcher who did fieldwork in the community in 2003 put the picture in numbers: about 100,000 Afghans then lived in Germany, and nearly a quarter of them — the largest Afghan community in Europe — were in Hamburg. Fellow Afghans, he recorded, called it “the Kabul of Europe”.',
            fa: 'پژوهشگری از پوهنتون لیدن که در ۲۰۰۳ در این جامعه کار میدانی کرد، تصویر را با رقم گذاشت: آن زمان حدود ۱۰۰۰۰۰ افغان در آلمان زندگی می‌کردند و نزدیک یک‌چهارمشان — بزرگ‌ترین جامعهٔ افغان در اروپا — در هامبورگ بودند. او ثبت کرد که افغان‌ها خودشان آن را «کابل اروپا» می‌نامیدند.',
            ps: 'د لیدن پوهنتون یوه څېړونکي چې په ۲۰۰۳ کې یې په دې ټولنه کې میداني کار وکړ، انځور په شمېرو کېښود: هغه وخت شاوخوا ۱۰۰۰۰۰ افغانان په جرمني کې اوسېدل او نږدې څلورمه برخه یې — په اروپا کې تر ټولو لویه افغان ټولنه — په هامبورګ کې وو. هغه ثبت کړه چې افغانانو خپله ورته «د اروپا کابل» ویل.',
          },
          {
            en: 'The name stuck because the city worked like a capital: Afghan shops and services clustered on and around the Steindamm in St. Georg, serving Afghans who travelled in from across Germany and beyond.',
            fa: 'این نام ماند چون شهر چون پایتخت کار می‌کرد: دکان‌ها و خدمات افغان در اشتایندام و گرد آن در سنت‌گئورگ گرد آمدند و به افغان‌هایی خدمت کردند که از سراسر آلمان و فراتر از آن می‌آمدند.',
            ps: 'دا نوم پاتې شو ځکه ښار د پلازمېنې په څېر کار کاوه: افغان دوکانونه او خدمتونه په شټاینډام او شاوخوا یې په سنت ګئورګ کې راټول شول او هغو افغانانو ته یې خدمت کاوه چې له ټول جرمني او ها خوا راتلل.',
          },
        ],
      },
      {
        heading: { en: 'Counting carefully', fa: 'شمارش با دقت', ps: 'په احتیاط شمېرنه' },
        body: [
          {
            en: 'Two decades on, the community is bigger and the counting is harder. A 2024 study by Ullah and Chattoraj counted 271,805 Afghans in Germany at the end of 2020 and put Hamburg’s share at about 40,000 — still among the largest Afghan communities in Europe.',
            fa: 'دو دهه بعد، جامعه بزرگ‌تر است و شمارش دشوارتر. پژوهشی در ۲۰۲۴ از الله و چاتوراج ۲۷۱۸۰۵ افغان را در آلمان در پایان ۲۰۲۰ شمرد و سهم هامبورگ را حدود ۴۰۰۰۰ گذاشت — هنوز از بزرگ‌ترین جوامع افغان در اروپا.',
            ps: 'دوه لسیزې وروسته ټولنه لویه ده او شمېرنه سخته. د ۲۰۲۴ یوه څېړنه د الله او چټوراج له خوا په جرمني کې د ۲۰۲۰ په پای کې ۲۷۱۸۰۵ افغانان وشمېرل او د هامبورګ برخه یې شاوخوا ۴۰۰۰۰ وښودله — لا هم په اروپا کې له لویو افغان ټولنو څخه.',
          },
          {
            en: 'Larger figures for Hamburg circulate in the press, but they are not published counts, and this library does not print them. What is documented is enough: a trading post that became, by exile, a capital.',
            fa: 'ارقام بزرگ‌تری برای هامبورگ در مطبوعات می‌گردد، اما شمارش منتشرشده نیستند و این کتابخانه چاپشان نمی‌کند. آنچه مستند است بس است: یک مرکز تجارت که با تبعید، پایتخت شد.',
            ps: 'د هامبورګ لپاره لویې شمېرې په رسنیو کې ګرځي، خو خپرې شوې شمېرنې نه دي او دا کتابتون یې نه چاپوي. هغه څه چې مستند دي بس دي: د سوداګرۍ یو مرکز چې په جلاوطنۍ پلازمېنه شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Fieldwork in 2003 counted about 100,000 Afghans in Germany, nearly a quarter of them in Hamburg — then the largest Afghan community in Europe.',
          fa: 'کار میدانی در ۲۰۰۳ حدود ۱۰۰۰۰۰ افغان را در آلمان شمرد، نزدیک یک‌چهارمشان در هامبورگ — آن زمان بزرگ‌ترین جامعهٔ افغان در اروپا.',
          ps: 'په ۲۰۰۳ کې میداني کار په جرمني کې شاوخوا ۱۰۰۰۰۰ افغانان وشمېرل، نږدې څلورمه برخه یې په هامبورګ کې — هغه وخت په اروپا کې تر ټولو لویه افغان ټولنه.',
        },
        source: 'Leiden University fieldwork study, 2003',
      },
      {
        text: {
          en: 'Ullah & Chattoraj (2024) counted 271,805 Afghans in Germany at the end of 2020, with about 40,000 in Hamburg.',
          fa: 'الله و چاتوراج (۲۰۲۴) ۲۷۱۸۰۵ افغان را در آلمان در پایان ۲۰۲۰ شمردند، با حدود ۴۰۰۰۰ در هامبورگ.',
          ps: 'الله او چټوراج (۲۰۲۴) په جرمني کې د ۲۰۲۰ په پای کې ۲۷۱۸۰۵ افغانان وشمېرل، شاوخوا ۴۰۰۰۰ په هامبورګ کې.',
        },
        source: 'Ullah & Chattoraj, 2024',
      },
      {
        text: {
          en: 'Afghans in Hamburg gave the city its nickname: “the Kabul of Europe”.',
          fa: 'افغان‌های هامبورگ به شهر لقب دادند: «کابل اروپا».',
          ps: 'د هامبورګ افغانانو ښار ته لقب ورکړ: «د اروپا کابل».',
        },
        source: 'Leiden University fieldwork study, 2003',
      },
    ],
    sources: [
      { label: 'Leiden University — fieldwork among Hamburg’s Afghans, 2003', url: 'https://www.yumpu.com/en/document/view/18869542/the-afghan-diaspora-in-germany' },
      { label: 'Ullah & Chattoraj (2024) — Afghans in Germany, end-2020 counts' },
    ],
    credits: ['Photo: the Steindamm in St. Georg, Hamburg — AltSylt, CC BY-SA 4.0, via Wikimedia Commons.'],
    related: ['one-in-six', 'peshawar-second-kabul', 'far-harbours-canada-australia'],
  },
  {
    slug: 'fremont-little-kabul',
    sections: [
      {
        heading: { en: 'First families', fa: 'نخستین خانواده‌ها', ps: 'لومړنۍ کورنۍ' },
        body: [
          {
            en: 'The Afghan Fremont began small. Reporting by the Washington Post in 2021 traced the first families to 1986 — among them a Farsi-speaking doctor — when the community’s whole infrastructure was a single grocery store.',
            fa: 'فریمانت افغان کوچک آغاز شد. گزارش واشنگتن پست در ۲۰۲۱ نخستین خانواده‌ها را به ۱۹۸۶ رساند — در میانشان یک پزشک فارسی‌زبان — وقتی همهٔ زیرساخت جامعه یک دکان خواربار بود.',
            ps: 'افغان فریمانټ کوچنی پیل شو. په ۲۰۲۱ کې د واشنګټن پوسټ راپور لومړنۍ کورنۍ ۱۹۸۶ ته ورسولې — په منځ کې یې یو فارسي ژبی ډاکټر — کله چې د ټولنې ټول بنسټ یو د خوراکي توکو دوکان و.',
          },
          {
            en: 'They settled in the Centerville district of Fremont, a city between San Francisco and San Jose, and the newcomers kept coming: first the Soviet-war generation, then the families of the decades after.',
            fa: 'آنان در ناحیهٔ سنترویل فریمانت جا گرفتند، شهری میان سان‌فرانسیسکو و سن‌خوزه، و تازه‌واردان پی‌درپی آمدند: نخست نسل جنگ شوروی، بعد خانواده‌های دهه‌های پس از آن.',
            ps: 'هغوی د فریمانټ په سنترویل سیمه کې ځای ونیو، هغه ښار چې د سان فرانسیسکو او سان هوزې په منځ کې دی، او نوي راغلي پرله پسې راتلل: لومړی د شوروي جګړې نسل، بیا د وروستیو لسیزو کورنۍ.',
          },
        ],
      },
      {
        heading: { en: 'The strip', fa: 'خیابان', ps: 'سړک' },
        body: [
          {
            en: 'Along Fremont Boulevard the community built its high street. City Journal’s 2010 portrait lists it plainly: an Afghan grocery, a jeweller’s, a bookstore, clothing shops — and the pakol, the flat woollen hat of the north, sold as everyday dress.',
            fa: 'در امتداد بلوار فریمانت جامعه خیابان اصلی‌اش را ساخت. تصویر مجلهٔ سیتی در ۲۰۱۰ ساده فهرستش می‌کند: یک خواربارفروشی افغان، یک زرگری، یک کتاب‌فروشی، دکان‌های پوشاک — و پکول، کلاه پشمی تخت شمال، که چون پوشاک هرروزه فروخته می‌شد.',
            ps: 'د فریمانټ بلوار په اوږدو کې ټولنې خپل اصلي سړک جوړ کړ. د سیټي ژورنال ۲۰۱۰ انځور یې ساده شمېري: یو افغان خوراکي دوکان، یو زرګري، یو کتاب پلورنځی، د جامو دوکانونه — او پکول، د شمال هواره وړینه خولۍ، چې د ورځني لباس په توګه پلورل کېده.',
          },
          {
            en: 'Around the shops stand the institutions: the Afghan Coalition, founded to serve the community, is based in Fremont, and Harvard’s Pluralism Project describes Fremont’s as the largest Afghan community in America.',
            fa: 'گرد دکان‌ها نهادها ایستاده‌اند: ائتلاف افغان، که برای خدمت به جامعه بنیاد شد، در فریمانت است و پروژهٔ تکثرگرایی هاروارد جامعهٔ فریمانت را بزرگ‌ترین جامعهٔ افغان در امریکا می‌خواند.',
            ps: 'د دوکانونو شاوخوا بنسټونه ولاړ دي: افغان ایتلاف، چې ټولنې ته د خدمت لپاره جوړ شو، په فریمانټ کې دی او د هاروارډ د کثرت پالنې پروژه د فریمانټ ټولنه په امریکا کې تر ټولو لویه افغان ټولنه بولي.',
          },
        ],
      },
      {
        heading: { en: 'Two numbers, one city', fa: 'دو رقم، یک شهر', ps: 'دوه شمېرې، یو ښار' },
        body: [
          {
            en: 'How many Afghans live in Fremont depends on who counts. The census a decade ago counted about 3,400 in the city and 12,000 across the nine-county Bay Area. A California State University instructor who works with the community put northern California’s Afghan refugees alone at about 30,000 — and community estimates for Fremont itself run to 25,000 or 30,000 (2021 reporting).',
            fa: 'چند افغان در فریمانت زندگی می‌کنند بسته به این است که که می‌شمارد. سرشماری یک دهه پیش حدود ۳۴۰۰ را در شهر و ۱۲۰۰۰ را در سراسر ناحیهٔ خلیج نه‌شهری شمرد. استادی در پوهنتون ایالتی کالیفرنیا که با جامعه کار می‌کند، تنها مهاجران افغان شمال کالیفرنیا را حدود ۳۰۰۰۰ گذاشت — و برآوردهای خود جامعه برای خود فریمانت به ۲۵۰۰۰ یا ۳۰۰۰۰ می‌رسد (گزارش ۲۰۲۱).',
            ps: 'په فریمانټ کې څومره افغانان اوسي په دې پورې اړه لري چې څوک شمېري. یوې لسیزې مخکې سرشمارۍ په ښار کې شاوخوا ۳۴۰۰ او د خلیج په نهو ښارونو سیمه کې ۱۲۰۰۰ وشمېرل. د کالیفورنیا ایالتي پوهنتون یوه استاد چې له ټولنې سره کار کوي، یوازې د شمالي کالیفورنیا افغان کډوال شاوخوا ۳۰۰۰۰ وښودل — او د ټولنې خپلې اټکلې د فریمانټ لپاره ۲۵۰۰۰ یا ۳۰۰۰۰ ته رسېږي (د ۲۰۲۱ راپور).',
          },
          {
            en: 'The gap is the story of every diaspora count: censuses miss the unregistered and the newly arrived, and communities count everyone they know. What both numbers agree on is the pressure — the same reporting put one-bedroom rents in Fremont above $2,500 a month.',
            fa: 'این شکاف داستان هر شمارش تبعید است: سرشماری‌ها ثبت‌نشدگان و تازه‌رسیدگان را از دست می‌دهند و جامعه‌ها هر که را می‌شناسند می‌شمارند. هر دو رقم بر فشار توافق دارند — همان گزارش کرایهٔ یک‌خوابه در فریمانت را بیش از ۲۵۰۰ دالر در ماه گذاشت.',
            ps: 'دا واټن د هرې جلاوطنۍ شمېرنې کیسه ده: سرشمارۍ ناثبت شوي او نوي راغلي له لاسه ورکوي او ټولنې هر هغه څوک شمېري چې پېژني یې. دواړه شمېرې پر فشار موافق دي — هماغه راپور په فریمانټ کې د یوې خونې کرایه په میاشت کې له ۲۵۰۰ ډالرو ډېره وښودله.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'City Journal (2010) described Fremont’s Afghan strip: a grocery, a jeweller, a bookstore, clothing shops and pakol hats.',
          fa: 'سیتی ژورنال (۲۰۱۰) نوار افغان فریمانت را وصف کرد: خواربارفروشی، زرگری، کتاب‌فروشی، دکان‌های پوشاک و کلاه‌های پکول.',
          ps: 'سیټي ژورنال (۲۰۱۰) د فریمانټ افغان سړک وستایه: خوراکي دوکان، زرګري، کتاب پلورنځی، د جامو دوکانونه او پکول خولۍ.',
        },
        source: 'City Journal, Judith Miller, Autumn 2010',
      },
      {
        text: {
          en: 'The census counted about 3,400 Afghans in Fremont and 12,000 in the Bay Area; a CSUEB instructor estimated 30,000 Afghan refugees in northern California.',
          fa: 'سرشماری حدود ۳۴۰۰ افغان را در فریمانت و ۱۲۰۰۰ را در ناحیهٔ خلیج شمرد؛ استادی در CSUEB ۳۰۰۰۰ مهاجر افغان را در شمال کالیفرنیا برآورد کرد.',
          ps: 'سرشمارۍ شاوخوا ۳۴۰۰ افغانان په فریمانټ او ۱۲۰۰۰ د خلیج په سیمه کې وشمېرل؛ د CSUEB یوه استاد په شمالي کالیفورنیا کې ۳۰۰۰۰ افغان کډوال اټکل کړل.',
        },
        source: 'City Journal, 2010 (census and instructor figures)',
      },
      {
        text: {
          en: 'The first Afghan families reached Fremont in 1986; community estimates in 2021 put the city’s Afghans at 25,000–30,000.',
          fa: 'نخستین خانواده‌های افغان در ۱۹۸۶ به فریمانت رسیدند؛ برآوردهای جامعه در ۲۰۲۱ افغان‌های شهر را ۲۵۰۰۰ تا ۳۰۰۰۰ گذاشت.',
          ps: 'لومړنۍ افغان کورنۍ په ۱۹۸۶ کې فریمانټ ته ورسېدې؛ په ۲۰۲۱ کې د ټولنې اټکلونو د ښار افغانان ۲۵۰۰۰ تر ۳۰۰۰۰ وښودل.',
        },
        source: 'The Washington Post, via The Indian Express, 2021',
      },
    ],
    sources: [
      { label: 'City Journal — “Little Kabul” (Judith Miller, 2010)' },
      { label: 'Harvard Pluralism Project — Afghan communities in America', url: 'https://pluralism.org/afghan' },
      { label: 'The Washington Post via The Indian Express (2021)' },
    ],
    credits: ['Photo: Mission Peak over Lake Elizabeth, Fremont, California — Oleg Alexandrov, CC BY-SA 3.0, via Wikimedia Commons.'],
    related: ['one-in-six', 'hamburg-kabul-of-europe', 'far-harbours-canada-australia'],
  },
  {
    slug: 'far-harbours-canada-australia',
    sections: [
      {
        heading: { en: 'Canada: a promise counted', fa: 'کانادا: وعده‌ای شمرده‌شده', ps: 'کاناډا: شمېرل شوې ژمنه' },
        body: [
          {
            en: 'Canada’s 2021 census counted 96,810 people of Afghan origin — a community built over decades, with its largest home in Toronto, where 43,075 were counted.',
            fa: 'سرشماری ۲۰۲۱ کانادا ۹۶۸۱۰ تن با تبار افغان شمرد — جامعه‌ای ساخته‌شده در دهه‌ها، با بزرگ‌ترین خانه‌اش در تورنتو، جایی که ۴۳۰۷۵ تن شمرده شدند.',
            ps: 'د کاناډا ۲۰۲۱ سرشمارۍ ۹۶۸۱۰ کسان له افغان ټبره وشمېرل — په لسیزو کې جوړه شوې ټولنه، چې تر ټولو لوی کور یې په ټورنټو کې دی، چېرته چې ۴۳۰۷۵ وشمېرل شول.',
          },
          {
            en: 'After August 2021 the country promised places to at least 40,000 Afghans. By 1 November 2024, Canada’s immigration department counted 55,195 arrivals under all its Afghan streams — a promise not only kept but passed.',
            fa: 'پس از اوت ۲۰۲۱ کشور وعدهٔ جا برای دست‌کم ۴۰۰۰۰ افغان داد. تا ۱ نوامبر ۲۰۲۴ نهاد مهاجرت کانادا ۵۵۱۹۵ رسیدن را زیر همهٔ برنامه‌های افغانش شمرد — وعده‌ای نه‌تنها وفاشده، بلکه فراتررفته.',
            ps: 'له ۲۰۲۱ د اګست وروسته هېواد لږ تر لږه ۴۰۰۰۰ افغانانو ته د ځای ژمنه ورکړه. د ۲۰۲۴ د نومبر تر لومړۍ پورې د کاناډا د کډوالۍ ادارې د خپلو ټولو افغان پروګرامونو لاندې ۵۵۱۹۵ راتګونه وشمېرل — یوه ژمنه چې نه یوازې پوره شوه، بلکې ترې تېره شوه.',
          },
        ],
      },
      {
        heading: { en: 'Australia: the Hazara suburbs', fa: 'استرالیا: حومه‌های هزاره', ps: 'اسټرالیا: د هزاره وو څنډې' },
        body: [
          {
            en: 'Australia’s 2021 census counted 59,797 Afghan-born residents. Victoria held the largest share — 25,432 — ahead of New South Wales (14,623) and South Australia (8,214).',
            fa: 'سرشماری ۲۰۲۱ استرالیا ۵۹۷۹۷ ساکن زادهٔ افغانستان شمرد. ویکتوریا بزرگ‌ترین سهم را داشت — ۲۵۴۳۲ — پیش از نیو ساوت ولز (۱۴۶۲۳) و استرالیای جنوبی (۸۲۱۴).',
            ps: 'د اسټرالیا ۲۰۲۱ سرشمارۍ ۵۹۷۹۷ په افغانستان کې زېږېدلي اوسېدونکي وشمېرل. ویکتوریا تر ټولو لویه برخه درلوده — ۲۵۴۳۲ — تر نیو ساوت ویلز (۱۴۶۲۳) او سویلي اسټرالیا (۸۲۱۴) مخکې.',
          },
          {
            en: 'The census also mapped a newer geography: people of Hazara ancestry numbered 17,622 across greater Melbourne and 6,915 in Sydney, where the Cumberland district — Auburn and Merrylands — alone counted 4,170. Whole suburbs now speak Hazaragi.',
            fa: 'سرشماری جغرافیای تازه‌تری را هم نقشه کرد: مردمان با تبار هزاره در ملبورن بزرگ ۱۷۶۲۲ و در سیدنی ۶۹۱۵ بودند، جایی که ناحیهٔ کمبرلند — آبرن و مری‌لندز — تنها ۴۱۷۰ شمرد. حالا حومه‌های کامل هزارگی سخن می‌گویند.',
            ps: 'سرشمارۍ نوې جغرافیه هم نقشه کړه: له هزاره ټبره خلک په لوی ملبورن کې ۱۷۶۲۲ او په سیډني کې ۶۹۱۵ وو، چېرته چې د کمبرلینډ سیمې — اوبرن او میري‌لینډز — یوازې ۴۱۷۰ وشمېرل. اوس بشپړې څنډې په هزارګي خبرې کوي.',
          },
        ],
      },
      {
        heading: { en: 'What the far harbours share', fa: 'وجه مشترک بندرهای دور', ps: 'د لرې بندرونو ګډ ټکی' },
        body: [
          {
            en: 'Canada and Australia sit at the far end of the refugee map — reached not on foot but by selection, sponsorship and resettlement, a few thousand at a time.',
            fa: 'کانادا و استرالیا در دورترین سر نقشهٔ مهاجران نشسته‌اند — نه با پا، بلکه با گزینش، حمایت و اسکان دوباره رسیده‌شده، چند هزار در هر نوبت.',
            ps: 'کاناډا او اسټرالیا د کډوالو د نقشې په تر ټولو لرې سر کې ناست دي — نه په پښو، بلکې په ټاکنې، ملاتړ او بیا مېشتېدنې رسېدلي، په هر وار څو زره.',
          },
          {
            en: 'That makes their Afghan cities different in kind: smaller than Tehran’s or Peshawar’s millions, but settled for good — citizens, homeowners, and second generations who know Kabul and Kandahar as their parents’ stories.',
            fa: 'این شهرهای افغانشان را از گونه‌ای دیگر می‌سازد: کوچک‌تر از میلیون‌های تهران و پیشاور، اما برای همیشه جاگرفته — شهروندان، خانه‌داران و نسل‌های دومی که کابل و قندهار را چون داستان‌های والدینشان می‌شناسند.',
            ps: 'دا یې افغان ښارونه له بل ډوله جوړوي: د تهران او پېښور تر میلیونونو کوچني، خو د تل لپاره مېشت — ښاریان، د کورونو خاوندان، او دویم نسلونه چې کابل او کندهار د خپلو میندو او پلرونو د کیسو په توګه پېژني.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Canada’s 2021 census counted 96,810 people of Afghan origin; Toronto, with 43,075, held the largest community.',
          fa: 'سرشماری ۲۰۲۱ کانادا ۹۶۸۱۰ تن با تبار افغان شمرد؛ تورنتو با ۴۳۰۷۵ بزرگ‌ترین جامعه را داشت.',
          ps: 'د کاناډا ۲۰۲۱ سرشمارۍ ۹۶۸۱۰ کسان له افغان ټبره وشمېرل؛ ټورنټو له ۴۳۰۷۵ سره تر ټولو لویه ټولنه درلوده.',
        },
        source: 'Statistics Canada, 2021 Census (via Government of Canada)',
      },
      {
        text: {
          en: 'Canada committed to resettle at least 40,000 Afghans after August 2021; IRCC counted 55,195 arrivals under all streams by 1 November 2024.',
          fa: 'کانادا پس از اوت ۲۰۲۱ به اسکان دست‌کم ۴۰۰۰۰ افغان تعهد کرد؛ IRCC تا ۱ نوامبر ۲۰۲۴، ۵۵۱۹۵ رسیدن را زیر همهٔ برنامه‌ها شمرد.',
          ps: 'کاناډا له ۲۰۲۱ اګست وروسته د لږ تر لږه ۴۰۰۰۰ افغانانو د مېشتولو ژمنه وکړه؛ IRCC د ۲۰۲۴ د نومبر تر لومړۍ پورې د ټولو پروګرامونو لاندې ۵۵۱۹۵ راتګونه وشمېرل.',
        },
        source: 'Immigration, Refugees and Citizenship Canada',
      },
      {
        text: {
          en: 'Australia’s 2021 census counted 59,797 Afghan-born residents; Hazara ancestry numbered 17,622 in greater Melbourne and 6,915 in Sydney.',
          fa: 'سرشماری ۲۰۲۱ استرالیا ۵۹۷۹۷ ساکن زادهٔ افغانستان شمرد؛ تبار هزاره در ملبورن بزرگ ۱۷۶۲۲ و در سیدنی ۶۹۱۵ بود.',
          ps: 'د اسټرالیا ۲۰۲۱ سرشمارۍ ۵۹۷۹۷ په افغانستان کې زېږېدلي اوسېدونکي وشمېرل؛ هزاره ټبر په لوی ملبورن کې ۱۷۶۲۲ او په سیډني کې ۶۹۱۵ و.',
        },
        source: 'Australian Bureau of Statistics, 2021 Census',
      },
    ],
    sources: [
      { label: 'Government of Canada — Afghans in Canada (2021 Census profile)', url: 'https://www.canada.ca/en/canadian-heritage/services/how-canada-supports-ukrainians-canadian-society-communities/afghan.html' },
      { label: 'IRCC — Canada’s response: key figures for Afghanistan', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/afghanistan/key-figures.html' },
      { label: 'Australian Bureau of Statistics — 2021 Census, Afghan-born and Hazara ancestry' },
    ],
    credits: ['Photo: Toronto at night, the largest Afghan community in Canada — Martin St-Amant, CC BY-SA 3.0, via Wikimedia Commons.'],
    related: ['one-in-six', 'fremont-little-kabul', 'hamburg-kabul-of-europe'],
  },

];
