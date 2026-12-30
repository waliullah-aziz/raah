// «About Afghanistan» — story bodies, Hands door (craft, music, table).
// Facts verified in library-research/03-handicrafts.md,
// 07-land-nature.md, 08-food.md and 10-music-arts.md; the recordings
// are from the SAFE list of 13-media-books.md (public domain).
import type { StoryBody } from './types';
import { worldMedia } from './config';
import { QASIM_TRACKS } from './media';

const P = (author: string, license: string, page: string) => ({ author, license, page });

export const HANDS_STORIES: StoryBody[] = [
  {
    slug: 'herat-glassblowing',
    sections: [
      {
        heading: { en: 'One family, one furnace', fa: 'یک خانواده، یک کوره', ps: 'یوه کورنۍ، یوه بټۍ' },
        body: [
          {
            en: 'In a mud-walled workshop near Herat’s citadel, Ghulam Sakhi Saifi blows glass the way his family has for roughly 200–300 years — eight generations, father to son. He was handed his first blowpipe at the age of seven.',
            fa: 'در کارگاهی گلی نزدیک ارگ هرات، غلام سخی صیفی شیشه را چنان می‌دمد که خانواده‌اش نزدیک به ۲۰۰ تا ۳۰۰ سال دمیده است — هشت نسل، پدر به پسر. نخستین لولهٔ دمیدنش را در هفت‌سالگی به دستش دادند.',
            ps: 'د هرات ارګ ته نږدې په یوه خټینه کارګاه کې، غلام سخي صیفي ښیښه هغسې پوکوي لکه کورنۍ یې چې نږدې ۲۰۰ تر ۳۰۰ کلونو پورې پوکولې ده — اته نسلونه، پلار تر زوی. لومړی پوکولو نل یې په اووه کلنۍ کې په لاس ورکړل شو.',
          },
          {
            en: 'There is no machinery: an iron blowpipe, a flat steel slab, simple tools, and breath. The Corning Museum of Glass recorded the old recipe — river pebbles melted with the ash of a desert plant.',
            fa: 'هیچ ماشینی نیست: لولهٔ آهنی دمیدن، تختهٔ فولادی تخت، ابزار ساده و نفَس. موزیم شیشهٔ کورنینگ دستور کهن را ثبت کرده است — سنگ‌ریزه‌های رود که با خاکستر گیاهی بیابانی ذوب می‌شد.',
            ps: 'هېڅ ماشین نشته: د پوکولو اوسپنیز نل، یو هموار فولادي تخت، ساده وسایل او ساه. د کورنینګ د ښیښې موزیم پخوانی ترکیب ثبت کړی دی — د سیند تیږې چې د دښتې د یوه بوټي په ایرو کې ویلې کېدلې.',
          },
        ],
        image: {
          src: worldMedia('herat-glassblowing/s2.webp'),
          credit: P('Herbert Maeder', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_Glasbl%C3%A4ser_in_Herat_-_KB-019854.tif'),
          caption: {
            en: 'A glassblower at work in Herat, 1968 — one of the few photographs of the craft in its home city.',
            fa: 'شیشه‌گری در حال کار در هرات، ۱۹۶۸ — از اندک عکس‌های این پیشه در شهر خودش.',
            ps: 'په هرات کې یو ښیښه جوړوونکی په کار کې، ۱۹۶۸ — په خپل ښار کې د دې کسب له لږو عکسونو څخه یو.',
          },
        },
      },
      {
        heading: { en: 'Blue and green, from old bottles', fa: 'آبی و سبز، از شیشه‌های کهنه', ps: 'آبي او شنه، له زړو بوتلونو' },
        body: [
          {
            en: 'Today the furnace mostly eats recycled bottles and window glass, tinted blue and green with copper or iron. Out come bubbled cups, vases and candle-holders in Herat’s deep colours — sold for a few dollars each.',
            fa: 'امروز کوره بیشتر شیشه‌های بازیافتی و شیشهٔ کلکین می‌خورد، که با مس یا آهن آبی و سبز می‌شود. بیرون می‌آیند پیاله‌های حباب‌دار، گلدان‌ها و شمعدان‌هایی در رنگ‌های ژرف هرات — هر یک به چند دالر فروخته می‌شود.',
            ps: 'نن بټۍ ډېری بیا کارول شوي بوتلونه او د کړکۍ ښیښې خوري، چې په مسو یا اوسپنې آبي او شنې کېږي. راوځي حباب لرونکي پیالې، ګلدانۍ او شمعدانونه د هرات په ژورو رنګونو کې — هر یو په څو ډالرو پلورل کېږي.',
          },
        ],
        image: {
          src: worldMedia('herat-glassblowing/s1.webp'),
          credit: P('Herbert Maeder (via Kantonsbibliothek Appenzell Ausserrhoden)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_Glasbl%C3%A4ser_in_Herat_-_KB-022141.tif'),
          caption: {
            en: 'Blowing glass the old way, Herat.',
            fa: 'دمیدن شیشه به شیوهٔ کهن، هرات.',
            ps: 'په پخواني ډول د ښیښې پوکول، هرات.',
          },
        },
      },
      {
        heading: { en: 'The last of its kind', fa: 'آخرین در نوع خود', ps: 'د خپل ډول وروستی' },
        body: [
          {
            en: 'Only two family furnaces remain in Herat, lit perhaps once a month. Decades of war broke the markets the glassblowers lived by — cheap imports did the rest.',
            fa: 'تنها دو کورهٔ خانوادگی در هرات مانده است، شاید ماهی یک بار روشن می‌شوند. دهه‌ها جنگ بازارهایی را شکست که شیشه‌گران با آن می‌زیستند — و واردات ارزان کار را به پایان رساند.',
            ps: 'په هرات کې یوازې دوې کورنۍ بټۍ پاتې دي، کېدای شي په میاشت کې یو ځل بلې شي. د جګړې لسیزو هغه بازارونه مات کړل چې ښیښه پوکونکي پرې ژوند کول — او ارزانه وارداتو پاتې کار بشپړ کړ.',
          },
          {
            en: 'Yet the furnace still lights, and a father still teaches a son. It may be Afghanistan’s most fragile living craft — one family’s breath, shaping glass the same way for up to three centuries.',
            fa: 'با این همه کوره هنوز روشن می‌شود و پدری هنوز پسری را می‌آموزد. شاید شکننده‌ترین پیشهٔ زندهٔ افغانستان باشد — نفَس یک خانواده، که تا سه قرن شیشه را به یک شیوه شکل داده است.',
            ps: 'سره له دې بټۍ لا هم بلېږي او یو پلار لا هم زوی ته ور زده کوي. کېدای شي دا د افغانستان تر ټولو نازک ژوندی کسب وي — د یوې کورنۍ ساه، چې تر دریو پېړیو پورې ښیښه په یوه ډول جوړوي.',
          },
        ],
        image: {
          src: worldMedia('herat-glassblowing/s3.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: the last glassblowing furnace of Herat. Only three photographs of Herat glassblowing exist, and the other frames stand in this story; this artwork was made for this page.',
            fa: 'تصویرسازی: واپسین کورهٔ شیشه‌گری هرات. تنها سه عکس از شیشه‌گری هرات هست و قاب‌های دیگر در همین داستان ایستاده‌اند؛ این اثر برای همین صفحه ساخته شده است.',
            ps: 'انځورګري: د هرات وروستۍ د ښیښې پوکولو بټۍ. د هرات له ښیښه جوړونې یوازې درې عکسونه شته او نور چوکاټونه په همدې کیسه کې ولاړ دي؛ دا اثر د همدې پاڼې لپاره جوړ شوی دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('herat-glassblowing/closer.webp'),
      credit: P('Herbert Maeder (via Kantonsbibliothek Appenzell Ausserrhoden)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_Glasbl%C3%A4ser_in_Herat_-_KB-017585.tif'),
      caption: {
        en: 'The glassblower at his furnace. The bubbles in Herati glass are not flaws — they are the signature of breath and hand.',
        fa: 'شیشه‌گر پشت کوره‌اش. حباب‌های شیشهٔ هراتی عیب نیستند — امضای نفَس و دست‌اند.',
        ps: 'ښیښه پوکونکی تر خپلې بټۍ شا. د هراتي ښیښې حبابونه نیمګړتیا نه دي — د ساه او لاس نښه ده.',
      },
    },
    facts: [
      {
        text: { en: 'One family has blown glass in Herat for roughly 200–300 years — eight generations, father to son.', fa: 'یک خانواده نزدیک به ۲۰۰ تا ۳۰۰ سال است در هرات شیشه می‌دمد — هشت نسل، پدر به پسر.', ps: 'یوې کورنۍ نږدې ۲۰۰ تر ۳۰۰ کلونو راهیسې په هرات کې ښیښه پوکولې ده — اته نسلونه، پلار تر زوی.' },
        source: 'AFP / Roads & Kingdoms — The Last Glassblowers of Herat',
      },
      {
        text: { en: 'The old recipe melted quartz pebbles with ishkar plant ash in a wood-fired mud furnace.', fa: 'دستور کهن سنگ کوارتز را با خاکستر گیاه اشخار در کورهٔ گلی چوب‌سوز ذوب می‌کرد.', ps: 'پخواني ترکیب کوارټز تیږې د اشخار د بوټي په ایرو کې په لرګي سوځېدونکې خټینه بټۍ کې ویلې کولې.' },
        source: 'Corning Museum of Glass, via Aseel',
      },
      {
        text: { en: 'Only two family furnaces remain in Herat, lit perhaps once a month.', fa: 'تنها دو کورهٔ خانوادگی در هرات مانده، شاید ماهی یک بار روشن می‌شوند.', ps: 'په هرات کې یوازې دوې کورنۍ بټۍ پاتې دي، کېدای شي په میاشت کې یو ځل بلې شي.' },
        source: 'The Hindu / AFP reporting on Herat glassblowing',
      },
    ],
    sources: [
      { label: 'Roads & Kingdoms — The Last Glass Blowers of Herat', url: 'https://roadsandkingdoms.com/2018/the-last-glass-blowers-of-herat/' },
      { label: 'Aseel — Herati Glass: Afghan Glassblowing', url: 'https://aseelapp.com/stories/herati-glass-afghan-glassblowing' },
      { label: 'The Hindu — Afghanistan’s glassblowing craft', url: 'https://www.thehindu.com/entertainment/art/decades-of-war-has-shattered-afghanistans-glassblowing-craft/article25313617.ece' },
    ],
    credits: [
      'Photographs: Herbert Maeder (via Kantonsbibliothek Appenzell Ausserrhoden) — CC BY-SA 4.0 — via Wikimedia Commons (JPG derivatives of the library scans).',
      'The last section carries an illustration made for this page (Nano Banana Pro) — only three photographs of Herat glassblowing exist, and the other frames stand in this story.',
    ],
    related: ['herat-citadel', 'herat-saffron', 'lapis-lazuli'],
  },
  {
    slug: 'lapis-lazuli',
    sections: [
      {
        heading: { en: 'One valley, six thousand years', fa: 'یک دره، شش هزار سال', ps: 'یوه دره، شپږ زره کاله' },
        body: [
          {
            en: 'In the Kokcha valley of Badakhshan, at Sar-e Sang, miners have dug the same deep-blue stone since the 7th millennium BC — among the oldest mines on Earth still being worked. The traditional method is fire and water: heat the rock, throw cold water on it, and let the shock split the stone.',
            fa: 'در درهٔ کوکچهٔ بدخشان، در سر سنگ، معدنچیان از هزارهٔ هفتم پیش از میلاد همان سنگ آبی ژرف را می‌کنند — از کهن‌ترین معادن زمین که هنوز کار می‌کند. شیوهٔ سنتی آتش و آب است: سنگ را گرم کن، آب سرد بر آن بریز و بگذار شوک آن را بشکافد.',
            ps: 'د بدخشان د کوکچې په دره کې، په سر سنګ کې، کان کېندونکو له اوومې مخزېږد زریزې راهیسې هماغه ژوره آبي ډبره کېندلې ده — د ځمکې له تر ټولو پخوانیو کانونو څخه چې لا هم کار کوي. دودیز ډول اور او اوبه دي: ډبره ګرمه کړه، سړې اوبه پرې واچوه او پرېږده چې ټکان هغه مات کړي.',
          },
        ],
        image: {
          src: worldMedia('lapis-lazuli/s2.webp'),
          credit: P('Julian-G. Albert', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:River_in_Badakhshan_province_of_Afghanistan.jpg'),
          caption: {
            en: 'The Kokcha River in Badakhshan, 2010 — the river of the valley where the Sar-e Sang lapis mines sit. The mine workings themselves have never been photographed for Commons.',
            fa: 'رود کوکچه در بدخشان، ۲۰۱۰ — رود دره‌ای که معادن لاجورد سر سنگ در آن‌اند. خود معدن‌ها هرگز برای کامنز عکس گرفته نشده‌اند.',
            ps: 'په بدخشان کې د کوکچې سیند، ۲۰۱۰ — د هغې درې سیند چې د سر سنګ د لاجوردو کانونه پکې دي. پخپله کانونه هېڅکله د کامنز لپاره نه دي عکس شوي.',
          },
        },
      },
      {
        heading: { en: 'The blue of pharaohs', fa: 'آبی فرعون‌ها', ps: 'د فرعونانو آبي' },
        body: [
          {
            en: 'Caravans carried Afghan lapis thousands of kilometres. It shines in the treasures of Queen Puabi at Ur, around 2500 BC, and in the funeral mask of Tutankhamun. For the ancient world, blue itself came from this one valley.',
            fa: 'کاروان‌ها لاجورد افغان را هزاران کیلومتر بردند. در گنجینه‌های ملکه پوآبی در اور، نزدیک ۲۵۰۰ پیش از میلاد، و در نقاب خاکسپاری توت‌عنخ‌آمون می‌درخشد. برای جهان باستان، خود آبی از همین یک دره می‌آمد.',
            ps: 'کاروانونو افغان لاجورد زرګونه کیلومتره یوړل. هغه د اور د ملکې پوآبی په خزانو کې، شاوخوا ۲۵۰۰ مخزېږد، او د توت‌عنخ‌آمون په ښخولو نقاب کې ځلېږي. د لرغونې نړۍ لپاره، پخپله آبي له همدې یوې درې څخه راتله.',
          },
        ],
        image: {
          src: worldMedia('lapis-lazuli/s1.webp'),
          credit: P('Hannes Grobe', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Lapis-lazuli_hg.jpg'),
          caption: {
            en: 'Lapis lazuli, rough stone — lazurite flecked with golden pyrite.',
            fa: 'لاجورد، سنگ خام — لازوریت با رگه‌های طلایی پیریت.',
            ps: 'لاجورد، اومه ډبره — لازوریت د سرو زرو په ډوله پیریټ سره.',
          },
        },
      },
      {
        heading: { en: 'The most precious blue in painting', fa: 'گران‌ترین آبی در نقاشی', ps: 'په نقاشۍ کې تر ټولو ګران آبي' },
        body: [
          {
            en: 'Ground to powder, lapis became ultramarine — “from beyond the sea” — the most precious blue of Renaissance painters, dearer than gold and saved for the robe of the Virgin Mary. Michelangelo’s blues began in Badakhshan.',
            fa: 'لاجورد که پودر شد، اولترامارین شد — «از آن سوی دریا» — گران‌ترین آبی نقاشان رنسانس، عزیزتر از طلا و نگه‌داشته‌شده برای جامهٔ مریم مقدس. آبی‌های میکل‌آنژ از بدخشان آغاز شد.',
            ps: 'لاجورد چې پوډر شو، الټرامارین شو — «له سمندر هاخوا» — د رنسانس د نقاشانو تر ټولو ګران آبي، تر سرو زرو ګران او د مقدسې مریم د جامې لپاره ساتل شوی. د میکل‌آنژ آبي له بدخشان څخه پیل شول.',
          },
          {
            en: 'And the mines still work. The same mountain that coloured Egypt’s treasures and Europe’s greatest paintings is dug today, by hand, in the same narrow valley.',
            fa: 'و معادن هنوز کار می‌کنند. همان کوهی که گنجینه‌های مصر و بزرگ‌ترین نقاشی‌های اروپا را رنگ زد، امروز با دست در همان درهٔ باریک کنده می‌شود.',
            ps: 'او کانونه لا هم کار کوي. هماغه غر چې د مصر خزانې او د اروپا لوی نقاشۍ یې رنګ کړې، نن په لاس په هماغه تنګه دره کې کېندل کېږي.',
          },
        ],
        image: {
          src: worldMedia('lapis-lazuli/s3.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Natural_ultramarine_pigment.jpg'),
          caption: {
            en: 'Natural ultramarine pigment — lapis ground to powder: the blue Renaissance painters saved for the Virgin\'s robe.',
            fa: 'رنگدانهٔ طبیعی اولترامارین — لاجورد ساییده به پودر: آبی‌ای که نقاشان رنسانس برای جامهٔ مریم نگه می‌داشتند.',
            ps: 'طبیعي اولټرامارین رنګ — میده شوی لاجورد: هغه آبي چې د رنسانس نقاشانو د مریم د جامې لپاره ساته.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('lapis-lazuli/closer.webp'),
      credit: P('Hannes Grobe', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Lapis-lazuli_hg.jpg'),
      caption: {
        en: 'Lazurite up close: the deep blue is a mineral, the gold flecks are pyrite — fool’s gold riding in the world’s most serious blue.',
        fa: 'لازوریت از نزدیک: آبی ژرف یک کانی است و رگه‌های طلایی پیریت‌اند — طلای ابلهان سوار بر جدی‌ترین آبی جهان.',
        ps: 'لازوریت له نږدې: ژور آبي یو کان دی او طلایي ټوټې پیریټ دي — د احمقانو سره زر د نړۍ په تر ټولو جدي آبي کې سپاره.',
      },
    },
    facts: [
      {
        text: { en: 'Sar-e Sang has been mined since the 7th millennium BC — more than 6,000 years, among the oldest mines on Earth.', fa: 'سر سنگ از هزارهٔ هفتم پیش از میلاد کنده می‌شود — بیش از ۶٬۰۰۰ سال، از کهن‌ترین معادن زمین.', ps: 'سر سنګ له اوومې مخزېږد زریزې راهیسې کېندل کېږي — له ۶٬۰۰۰ کلونو ډېر، د ځمکې له تر ټولو پخوانیو کانونو څخه.' },
        source: 'Encyclopaedia Britannica / British Museum',
      },
      {
        text: { en: 'Afghan lapis was inlaid in Tutankhamun’s funeral mask and the royal treasures of Ur.', fa: 'لاجورد افغان در نقاب خاکسپاری توت‌عنخ‌آمون و گنجینه‌های شاهی اور نشانده شده بود.', ps: 'افغان لاجورد د توت‌عنخ‌آمون په ښخولو نقاب او د اور په شاهي خزانو کې ناست وو.' },
        source: 'National Gallery, London — A Closer Look: Colour',
      },
      {
        text: { en: 'Ground lapis became ultramarine, the most precious blue of Renaissance painting.', fa: 'لاجورد آسیاب‌شده اولترامارین شد، گران‌ترین آبی نقاشی رنسانس.', ps: 'مېده شوی لاجورد الټرامارین شو، د رنسانس د نقاشۍ تر ټولو ګران آبي.' },
        source: 'National Gallery, London — A Closer Look: Colour',
      },
    ],
    sources: [
      { label: 'Wikipedia — Lapis lazuli (citing National Gallery, London)', url: 'https://en.wikipedia.org/wiki/Lapis_lazuli' },
      { label: 'ISHKAR — True Blue: the history of lapis lazuli', url: 'https://www.ishkar.com/blogs/journal/true-blue-the-history-of-lapis-lazuli-jewellery' },
    ],
    credits: [
      'Hero photograph (lazurite from Sar-e Sang): James St. John — CC BY 2.0 — via Wikimedia Commons.',
      'Detail and section photographs (rough lapis): Hannes Grobe — CC BY-SA 2.5 — via Wikimedia Commons.',
      'Section photographs: Julian-G. Albert — CC BY 2.0; natural ultramarine pigment — public domain — via Wikimedia Commons.',
    ],
    related: ['herat-glassblowing', 'tillya-tepe', 'wakhan-kyrgyz'],
  },
  {
    slug: 'herat-saffron',
    sections: [
      {
        heading: { en: 'Three threads in every flower', fa: 'سه رشته در هر گل', ps: 'په هر ګل کې درې تارونه' },
        body: [
          {
            en: 'Each autumn, fields around Herat turn violet with crocus flowers. At dawn — mostly women — pick them by hand before the sun can spoil the harvest. Inside every flower sit just three red threads: saffron, the most precious spice on Earth.',
            fa: 'هر پاییز، کشتزارهای گرد هرات با گل‌های زعفران بنفش می‌شوند. در سپیده‌دم — بیشتر زنان — آن‌ها را با دست می‌چینند پیش از آن که آفتاب برداشت را تباه کند. در هر گل تنها سه رشتهٔ سرخ نشسته است: زعفران، گران‌ترین ادویهٔ زمین.',
            ps: 'هر مني، د هرات په شاوخوا کې پټي د زعفرانو په ګلونو بنفش کېږي. په سبا — ډېری ښځې — هغه په لاس راټولوي مخکې له دې چې لمر حاصل خراب کړي. په هر ګل کې یوازې درې سره تارونه ناست دي: زعفران، د ځمکې تر ټولو ګران مساله.',
          },
          {
            en: 'It takes roughly 150,000 flowers to make a single kilogram — every thread picked, separated and dried by hand.',
            fa: 'نزدیک به ۱۵۰٬۰۰۰ گل لازم است تا یک کیلوگرم ساخته شود — هر رشته با دست چیده، جدا و خشک می‌شود.',
            ps: 'شاوخوا ۱۵۰٬۰۰۰ ګلونه په کار دي چې یو کیلوګرام جوړ شي — هر تار په لاس راټولېږي، بېلېږي او وچېږي.',
          },
        ],
        image: {
          src: worldMedia('herat-saffron/s2.webp'),
          credit: P('Emilie40', 'CC0', 'https://commons.wikimedia.org/wiki/File:Crocus_sativus,_saffron_(4).jpg'),
          caption: {
            en: 'Saffron\'s three red threads, lifted from the crocus flower — the same flower Herat grows; these threads were photographed in France, not in a Herat field.',
            fa: 'سه رشتهٔ سرخ زعفران، برگرفته از گل بنفشه — همان گلی که هرات می‌رویاند؛ این رشته‌ها در فرانسه عکس گرفته شده‌اند، نه در کشتزار هرات.',
            ps: 'د زعفرانو درې سرې تارونه، د ارغواني ګل څخه اخیستل شوي — هماغه ګل چې هرات یې کري؛ دا تارونه په فرانسه کې انځور شوي، د هرات په پټي کې نه.',
          },
        },
      },
      {
        heading: { en: 'The world’s finest, ten years running', fa: 'بهترین جهان، ده سال پیاپی', ps: 'د نړۍ غوره، لس کاله پرله پسې' },
        body: [
          {
            en: 'Herat grows the great majority of Afghanistan’s saffron, and its quality is no boast: the International Taste Institute in Brussels has ranked Herat saffron the world’s highest-quality saffron for ten consecutive years — ahead of Iran, Spain and Greece.',
            fa: 'هرات بخش بزرگ زعفران افغانستان را می‌رویاند و کیفیتش لاف نیست: انستیتوت بین‌المللی مزه در بروکسل زعفران هرات را ده سال پیاپی باکیفیت‌ترین زعفران جهان رتبه داده است — پیش از ایران، اسپانیا و یونان.',
            ps: 'هرات د افغانستان د زعفرانو لویه برخه کري او کیفیت یې لاف نه دی: په بروکسل کې د نړیوال ذوق انسټیټیوټ د هرات زعفران لس کاله پرله پسې د نړۍ تر ټولو لوړ کیفیت زعفران بللي دي — له ایران، اسپانیا او یونان څخه مخکې.',
          },
        ],
        image: {
          src: worldMedia('herat-saffron/s1.webp'),
          credit: P('Todd Huffman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Friday_Mosque_of_Herat_01.jpg'),
          caption: {
            en: 'Herat — the Friday Mosque of the city whose fields grow the red gold.',
            fa: 'هرات — مسجد جامع شهری که کشتزارهایش طلای سرخ می‌رویاند.',
            ps: 'هرات — د هغه ښار جامع جومات چې پټي یې سره زر کري.',
          },
        },
      },
      {
        heading: { en: 'Fields that changed', fa: 'کشتزارهایی که دگرگون شدند', ps: 'هغه پټي چې بدل شول' },
        body: [
          {
            en: 'Across Herat province, saffron has replaced poppy fields — a crop that asks for patience instead of fear, and pays farming families in the open. The red gold is Herat’s second harvest of fame: the first was art, eight centuries ago; this one you can taste.',
            fa: 'در سراسر ولایت هرات، زعفران جای کشتزارهای خشخاش را گرفته است — کشتی که به جای ترس صبر می‌طلبد و به خانواده‌های دهقان آشکارا مزد می‌دهد. طلای سرخ دومین برداشت نام‌آوری هرات است: نخستین هنر بود، هشت قرن پیش؛ این یکی را می‌توان چشید.',
            ps: 'د هرات په ټول ولایت کې، زعفرانو د کوکنارو د پټیو ځای نیولی دی — هغه کرنه چې د وېرې پر ځای صبر غواړي او کرونکو کورنیو ته په ښکاره مزد ورکوي. سره زر د هرات د شهرت دوهم حاصل دی: لومړی هنر و، اته پېړۍ دمخه؛ دا یو یې څکلی شئ.',
          },
        ],
        image: {
          src: worldMedia('herat-saffron/s3.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: a Herat saffron harvest. No freely licensed photograph of an Afghan saffron field could be found; this artwork was made for this page.',
            fa: 'تصویرسازی: برداشت زعفران هرات. هیچ عکس آزادمجوزی از مزرعهٔ زعفران افغانستان یافت نشد؛ این اثر هنری برای همین صفحه ساخته شده است.',
            ps: 'انځورګري: د هرات د زعفرانو لو. د افغانستان د زعفرانو د پټي هېڅ ازاد جواز لرونکی عکس ونه موندل شو؛ دا اثر د همدې پاڼې لپاره جوړ شوی دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('herat-saffron/closer.webp'),
      credit: P('USAID Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_Saffron.jpg'),
      caption: {
        en: 'Saffron packed for sale in ribbon-tied glass jars. Worth more than its weight in silver — and every thread passed through human fingers.',
        fa: 'زعفران بسته‌بندی‌شده برای فروش در شیشه‌های روبان‌بسته. گران‌بهاتر از هم‌وزنش نقره — و هر رشته از میان انگشتان انسان گذشته است.',
        ps: 'زعفران د پلور لپاره په ربن تړلو ښیښه‌یي بوتلونو کې بسته شوی. له خپل وزن له سپینو زرو څخه ډېر ارزښتناک — او هر تار د انسان له ګوتو تېر شوی.',
      },
    },
    facts: [
      {
        text: { en: 'The International Taste Institute in Brussels has ranked Herat saffron the world’s best for ten consecutive years.', fa: 'انستیتوت بین‌المللی مزه در بروکسل زعفران هرات را ده سال پیاپی بهترین جهان رتبه داده است.', ps: 'په بروکسل کې د نړیوال ذوق انسټیټیوټ د هرات زعفران لس کاله پرله پسې د نړۍ غوره بللي دي.' },
        source: 'International Taste Institute, via TOLOnews',
      },
      {
        text: { en: 'About 150,000 hand-picked flowers make one kilogram of saffron.', fa: 'نزدیک به ۱۵۰٬۰۰۰ گل دست‌چین یک کیلوگرم زعفران می‌سازد.', ps: 'شاوخوا ۱۵۰٬۰۰۰ په لاس راټول شوي ګلونه یو کیلوګرام زعفران جوړوي.' },
        source: 'TOLOnews — Herat saffron reporting',
      },
      {
        text: { en: 'Each crocus flower gives exactly three saffron threads.', fa: 'هر گل زعفران دقیقاً سه رشتهٔ زعفران می‌دهد.', ps: 'هر د زعفرانو ګل کره درې د زعفرانو تارونه ورکوي.' },
        source: 'Arab News — Afghan saffron reporting',
      },
    ],
    sources: [
      { label: 'TOLOnews — Herat saffron, world’s best', url: 'https://www.tolonews.com/business-197393' },
      { label: 'Arab News — Afghan saffron', url: 'https://www.arabnews.com/node/1602281/amp' },
    ],
    credits: [
      'Hero and detail photographs (saffron): USAID Afghanistan — Public domain — via Wikimedia Commons.',
      'Section photograph (Friday Mosque of Herat): Todd Huffman — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Emilie40 — CC0 — via Wikimedia Commons.',
      'The fields section carries an illustration made for this page (Nano Banana Pro) — no freely licensed photograph of an Afghan saffron field could be found.',
    ],
    related: ['herat-glassblowing', 'herat-citadel', 'rubab'],
  },
  {
    slug: 'rubab',
    sections: [
      {
        heading: { en: 'The lion of instruments', fa: 'شیر سازها', ps: 'د سازونو زمری' },
        body: [
          {
            en: 'Afghans call the rubab the lion of instruments. Its body is carved and hollowed from a single block of dried mulberry wood, its face is stretched goatskin, and its fingerboard is inlaid with mother-of-pearl — carpentry, carving, marquetry and inlay in one craft.',
            fa: 'افغان‌ها رباب را شیر سازها می‌خوانند. بدنه‌اش از یک قطعه چوب توت خشک تراشیده و خالی می‌شود، رویه‌اش پوست کشیدهٔ بز است و صفحهٔ انگشتش با صدف نشانده شده — نجاری، کنده‌کاری، معرق و خاتم در یک پیشه.',
            ps: 'افغانان رباب د سازونو زمری بولي. تنه یې د وچ توت د لرګي له یوې ټوټې تراشل شوې او تشه شوې ده، مخ یې غځول شوی د وزې پوستکی دی او د ګوتو تخت یې په صدف ناست دی — ترکاڼي، کنده‌کاري، معرق او خاتم په یوه کسب کې.',
          },
          {
            en: 'Three melody strings carry the tune; a shimmer of sympathetic strings hums along on its own. Masters spend years learning its fast, percussive plucking.',
            fa: 'سه سیم ملودی آهنگ را می‌برند؛ موجی از سیم‌های هم‌نوا خودشان هم‌صدا می‌شوند. استادان سال‌ها صرف آموختن زخمهٔ تند و ضرب‌دار آن می‌کنند.',
            ps: 'درې د ملودي تارونه سندره وړي؛ د هم‌غږو تارونو څپه پخپله غږ کوي. استادان کلونه د هغه د تېز، ضرب لرونکي غږولو په زده کولو تېروي.',
          },
        ],
        image: {
          src: worldMedia('rubab/s2.webp'),
          credit: P('Naveed.yzi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centries_old_heritage,_Rubab.JPG'),
          caption: {
            en: 'A Kabuli rubab — the instrument its players call the lion of instruments. The photograph names the instrument, not a place.',
            fa: 'رباب کابلی — سازی که نوازندگانش شیر سازها می‌خوانندش. عکس ساز را نام می‌برد، نه جایی را.',
            ps: 'یو کابلي رباب — هغه اله چې غږوونکي یې د سازونو زمری بولي. عکس اله نوموي، نه یو ځای.',
          },
        },
      },
      {
        heading: { en: 'Kharabat — the quarter of masters', fa: 'خرابات — محلهٔ استادان', ps: 'خرابات — د استادانو کوڅه' },
        body: [
          {
            en: 'In Kabul’s old city lies Kharabat, a lane of hereditary musician families founded in the 1860s, when Indian masters were brought to the royal court and settled there. For generations, fathers taught sons the raga and the ghazal; the greatest earned the title Ustad — master.',
            fa: 'در شهر کهنهٔ کابل خرابات است، کوچه‌ای از خانواده‌های موروثی موسیقی‌دان که در دههٔ ۱۸۶۰ بنیان شد، وقتی استادان هندی به دربار شاهی آورده و آنجا ساکن شدند. نسل‌ها پدران به پسران راگا و غزل آموختند؛ بزرگ‌ترین‌ها لقب استاد گرفتند.',
            ps: 'د کابل په زاړه ښار کې خرابات دی، د میراثي موسیقي کورنیو یوه کوڅه چې په ۱۸۶۰مو کلونو کې بنسټ شوه، کله چې هندي استادان شاهي دربار ته راوړل شول او هلته مېشت شول. نسلونو پلرونو زامنو ته راګا او غزل ور زده کړل؛ تر ټولو لویو د استاد لقب ترلاسه کړ.',
          },
          {
            en: 'Among Kharabat’s heirs stands Ustad Qasim (1878–1957) — singer, composer and rubab master, the most famous Afghan musician of his age. Below, you can hear him: three of his recordings, in the public domain, kept by Wikimedia Commons.',
            fa: 'در میان وارثان خرابات استاد قاسم (۱۸۷۸–۱۹۵۷) ایستاده است — خواننده، آهنگساز و استاد رباب، مشهورترین موسیقی‌دان افغان عصر خود. در زیر می‌توانید صدایش را بشنوید: سه آهنگ از او، در مالکیت عمومی، نگه‌داشته‌شده در ویکی‌مدیا کامنز.',
            ps: 'د خرابات په وارثانو کې استاد قاسم (۱۸۷۸–۱۹۵۷) ولاړ دی — سندرغاړی، کمپوزر او د رباب استاد، د خپل وخت تر ټولو مشهور افغان موسیقار. لاندې یې اورېدلی شئ: د هغه درې ثبتونه، په عامه مالکیت کې، د ویکیمیډیا کامنز لخوا ساتل شوي.',
          },
        ],
        image: {
          src: worldMedia('rubab/s1.webp'),
          credit: P('Rylan K. Albright (U.S. armed forces)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Afghan_rubab.jpg'),
          caption: {
            en: 'A rubab in Farah province.',
            fa: 'ربابی در ولایت فراه.',
            ps: 'په فراه ولایت کې یو رباب.',
          },
        },
      },
      {
        heading: { en: 'Heritage of humanity, 2024', fa: 'میراث بشریت، ۲۰۲۴', ps: 'د بشریت میراث، ۲۰۲۴' },
        body: [
          {
            en: 'In December 2024, UNESCO inscribed the art of crafting and playing the rubab on its Representative List of the Intangible Cultural Heritage of Humanity — nominated jointly by Afghanistan, Iran, Tajikistan and Uzbekistan. One instrument, four nations, no borders in the wood.',
            fa: 'در دسمبر ۲۰۲۴، یونسکو هنر ساختن و نواختن رباب را در فهرست نمایندگی میراث فرهنگی ناملموس بشریت نوشت — با نامزدی مشترک افغانستان، ایران، تاجیکستان و ازبکستان. یک ساز، چهار ملت، بدون مرز در چوب.',
            ps: 'د ۲۰۲۴ په ډسمبر کې، یونسکو د رباب د جوړولو او غږولو هنر د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ولیکه — د افغانستان، ایران، تاجیکستان او ازبکستان په ګډه نومونه. یو ساز، څلور ملتونه، په لرګي کې پولې نشته.',
          },
          {
            en: 'Music itself has had hard years in Afghanistan — public performance is restricted today, and this world writes that plainly. The craft lives on in homes and workshops, and in recordings like Qasim’s, which no silence can reach.',
            fa: 'خود موسیقی در افغانستان سال‌های سختی داشته است — اجرای عمومی امروز محدود است و این جهان آن را آشکار می‌نویسد. پیشه در خانه‌ها و کارگاه‌ها زنده است، و در آهنگ‌هایی چون آهنگ‌های قاسم، که هیچ سکوتی به آن‌ها نمی‌رسد.',
            ps: 'پخپله موسیقۍ په افغانستان کې سخت کلونه تېر کړي دي — عامه غږول نن محدود دي او دا نړۍ هغه په ښکاره لیکي. کسب په کورونو او کارګاهونو کې ژوندی دی، او په هغو ثبتونو کې لکه د قاسم، چې هېڅ چوپتیا ورته نه رسېږي.',
          },
        ],
        image: {
          src: worldMedia('rubab/s3.webp'),
          credit: P('Herbert Maeder', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_Afghanischer_Rubabspieler_-_KB-033359.tif'),
          caption: {
            en: 'A rubab maker plucking his instrument, photographed in 1967–70 — the craft-and-playing lineage UNESCO inscribed in 2024, half a century before the honour. This is not a photograph of that inscription.',
            fa: 'رباب‌سازی که سازش را می‌نوازد، عکس‌گرفته‌شده در ۱۹۶۷–۷۰ — دودمان ساخت و نواختن که یونسکو در ۲۰۲۴ ثبت کرد، نیم قرن پیش از آن افتخار. این عکس آن ثبت نیست.',
            ps: 'یو رباب جوړوونکی خپله اله غږوي، عکس په ۱۹۶۷–۷۰ کې اخیستل شوی — د جوړولو او غږولو هغه دود چې یونسکو په ۲۰۲۴ کې ثبت کړ، له هغه ویاړ نیم پېړۍ دمخه. دا د هغه ثبت عکس نه دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('rubab/closer.webp'),
      credit: P('Ninaras', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Rubab_Player.jpg'),
      caption: {
        en: 'A rubab player with his instrument. Fifteen strings may ring on a master\'s rubab — three for the melody, the rest pure shimmer.',
        fa: 'نوازندهٔ رباب با سازش. پانزده تار می‌تواند بر رباب استاد بنوازد — سه تار برای نغمه، و باقی همه درخشش.',
        ps: 'یو رباب غږوونکی له خپل ساز سره. د استاد پر رباب پنځلس تارونه غږېدلی شي — درې د نغمې لپاره، پاتې ټول ځلا.',
      },
    },
    facts: [
      {
        text: { en: 'UNESCO inscribed the art of crafting and playing the rubab in December 2024 — jointly for Afghanistan, Iran, Tajikistan and Uzbekistan.', fa: 'یونسکو در دسمبر ۲۰۲۴ هنر ساختن و نواختن رباب را نوشت — مشترک برای افغانستان، ایران، تاجیکستان و ازبکستان.', ps: 'یونسکو د ۲۰۲۴ په ډسمبر کې د رباب د جوړولو او غږولو هنر ولیکه — په ګډه د افغانستان، ایران، تاجیکستان او ازبکستان لپاره.' },
        source: 'UNESCO Intangible Cultural Heritage (element 02143)',
      },
      {
        text: { en: 'A rubab is carved from a single block of mulberry wood, faced with goatskin and inlaid with mother-of-pearl.', fa: 'رباب از یک قطعه چوب توت تراشیده می‌شود، با رویهٔ پوست بز و نشانه‌هایی از صدف.', ps: 'رباب د توت د لرګي له یوې ټوټې تراشل کېږي، مخ یې د وزې پوستکی او نښې یې صدف دي.' },
        source: 'UNESCO (element 02143) — craft description',
      },
      {
        text: { en: 'Ustad Qasim (1878–1957) was the most famous Afghan musician of his age; his recordings are public domain today.', fa: 'استاد قاسم (۱۸۷۸–۱۹۵۷) مشهورترین موسیقی‌دان افغان عصر خود بود؛ آهنگ‌هایش امروز در مالکیت عمومی‌اند.', ps: 'استاد قاسم (۱۸۷۸–۱۹۵۷) د خپل وخت تر ټولو مشهور افغان موسیقار و؛ ثبتونه یې نن په عامه مالکیت کې دي.' },
        source: 'Wikimedia Commons — Ustad Qasim recordings (PD-old-60)',
      },
    ],
    sources: [
      { label: 'UNESCO — Art of crafting and playing rubab/rabab', url: 'https://ich.unesco.org/en/RL/art-of-crafting-and-playing-rubab-rabab-02143' },
      { label: 'Smithsonian Folkways — Ustad Mohammad Omar, Master of Afghan Classical Music', url: 'https://folkways.si.edu/ustad-mohammad-omar-master-afghan-classical/central-asia-world/music/article/smithsonian' },
      { label: 'Wikipedia — Kharabat (Kabul)', url: 'https://en.wikipedia.org/wiki/Kharabat_(Kabul)' },
    ],
    credits: [
      'Hero and detail photographs (rubab player): Ninaras — CC BY 4.0 — via Wikimedia Commons.',
      'Section photograph: Rylan K. Albright (U.S. armed forces) — CC BY 2.0 — via Wikimedia Commons.',
      'Recordings: Ustad Qasim (1878–1957) — Public domain (author died 1957; life + 60 years) — via Wikimedia Commons; transcoded to MP3 for the web.',
      'Section photographs: Naveed.yzi — CC BY-SA 4.0; Herbert Maeder — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    audio: QASIM_TRACKS,
    related: ['herat-saffron', 'nowruz', 'buzkashi'],
  },
  {
    slug: 'afghan-carpets',
    sections: [
      {
        heading: { en: 'A million knots', fa: 'یک میلیون گره', ps: 'یو میلیون غوټې' },
        body: [
          {
            en: 'An Afghan carpet is not printed, woven by machine or hurried. It is knotted — one knot at a time, by hand, in wool. A fine carpet holds hundreds of thousands of knots; a great one, a million and more. The knot Afghan weavers use is the asymmetric knot, and its slight irregularities are the signature of a human hand.',
            fa: 'فرش افغان چاپی نیست، ماشینی نیست و شتابی نیست. گره‌به‌گره بافته می‌شود — هر گره با دست، در پشم. فرشی نیکو صدها هزار گره دارد؛ فرشی کلان، یک میلیون و بیشتر. گرهی که بافندگان افغان می‌زنند گرهٔ نامتقارن است و ناهمواری اندکش امضای دست انسان است.',
            ps: 'افغان غالۍ چاپ نه دی، په ماشین نه اوبدل کېږي او بیړه پکې نشته. غوټه په غوټه اوبدل کېږي — هره غوټه په لاس، په وړیو کې. ښه غالۍ سلګونه زره غوټې لري؛ لوی یې، یو میلیون او ډېر. هغه غوټه چې افغان اوبدونکي کاروي نامتناسبه غوټه ده او لږ ناهمواري یې د انسان د لاس نښه ده.',
          },
          {
            en: 'The work is slow beyond most imagining: a weaver may spend months on a single carpet, often working at home, the loom part of the household. Whole families — and in many regions, above all, women — carry the craft.',
            fa: 'کار فراتر از بیشتر تصورها آهسته است: بافنده‌ای شاید ماه‌ها بر یک فرش کار کند، بیشتر در خانه، و دستگاه بافندگی بخشی از خانه است. خانواده‌های کامل — و در بسیاری منطقه‌ها، بیش از همه زنان — این پیشه را بر دوش دارند.',
            ps: 'کار له ډېرو تصورونو وړاندې ورو دی: یو اوبدونکی ښايي میاشتې پر یوه غالۍ کار وکړي، ډېری وخت په کور کې، او اوبدن د کورنۍ برخه وي. بشپړې کورنۍ — او په ډېرو سیمو کې، تر هر څه ډېر، ښځې — دا کسب پر مخ وړي.',
          },
        ],
        image: {
          src: worldMedia('afghan-carpets/s1.webp'),
          credit: P('Sgt. Ken Scar (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Arzu_Studio_Hope_creates_oasis_of_opportunity_for_Afghan_women_120620-A-ZU930-029.jpg'),
          caption: {
            en: 'At the loom — the second of two photographs of Afghan weavers at work, taken in 2012.',
            fa: 'پای دستگاه — دومین از دو عکس بافندگان افغان در کار، گرفته‌شده در ۲۰۱۲.',
            ps: 'په اوبدن کې — د افغان اوبدونکو د کار له دوو انځورونو دوهم، په ۲۰۱۲ کې اخیستل شوی.',
          },
        },
      },
      {
        heading: { en: 'The gul signs its maker', fa: 'گُل سازنده‌اش را امضا می‌کند', ps: 'ګل خپل جوړوونکی لاسلیک کوي' },
        body: [
          {
            en: 'Across the deep red field of a Turkmen-style carpet march rows of medallions — the gul. The gul is not mere decoration: each people, each clan of weavers, keeps its own design, handed down loom to loom. Read the gul and you can say who wove the carpet, and roughly where.',
            fa: 'بر میدان سرخ عمیق فرشی ترکمنی، ردیف‌های مدالیون گام می‌زنند — گُل. گُل زینت صرف نیست: هر مردم و هر طایفهٔ بافنده نقش خودش را دارد، دستگاه‌به‌دستگاه رسیده. گُل را بخوانید و می‌توانید بگویید چه کسی فرش را بافته و تقریباً کجا.',
            ps: 'د ترکمني غالۍ پر ژور سور ډګر د مدالیونونو کتارونه ګام اخلي — ګل. ګل یوازې سینګار نه دی: هر ولس، د اوبدونکو هره ټولنه، خپل نقش لري، اوبدن په اوبدن رسېدلی. ګل ولولئ نو ویلی شئ چا غالۍ اوبدلې او نږدې چېرته.',
          },
          {
            en: 'The colours are a landscape in wool: madder reds, indigo blues, undyed browns and creams. Synthetic dyes came, as everywhere — but the carpets the world prizes are still the ones whose reds came from roots.',
            fa: 'رنگ‌ها چشم‌اندازی در پشمان‌اند: سرخ‌های روناس، آبی‌های نیل، قهوه‌ای‌ها و کرم‌های بی‌رنگ. رنگ‌های مصنوعی آمدند، چون همه‌جا — اما فرش‌هایی که جهان قدر می‌نهد هنوز آن‌هایند که سرخشان از ریشه آمده است.',
            ps: 'رنګونه په وړیو کې یوه منظره ده: د روناس سره، د نیل شنه، بې رنګه نسواري او کریم. مصنوعي رنګونه راغلل، لکه هر چېرته — خو هغه غالۍ چې نړۍ یې قدر کوي اوس هم هغه دي چې سره یې له ریښو راغلي.',
          },
        ],
        image: {
          src: worldMedia('afghan-carpets/s2.webp'),
          credit: P('Cleveland Museum of Art', 'CC0', 'https://commons.wikimedia.org/wiki/File:Turkmenistan_or_Afghanistan,_Saryk_tribe,_19th_century_-_Turkmen_Main_Carpet_-_2006.201_-_Cleveland_Museum_of_Art.tif'),
          caption: {
            en: 'A 19th-century Turkmen main carpet (Cleveland Museum of Art): its main gul — the lobed medallion — was the Salor tribe\'s hallmark, copied by other tribes.',
            fa: 'قالی اصلی ترکمنی از قرن نوزدهم (موزیم هنر کلیولند): گُل اصلی‌اش — مدالیون لوب‌دار — نشانهٔ قبیلهٔ سالور بود که قبایل دیگر از آن تقلید کردند.',
            ps: 'د نولسمې پېړۍ یو ترکمني اصلي غالۍ (د کلیولنډ د هنر موزیم): اصلي ګل یې — لوب لرونکی مدالیون — د سالور قبیلې نښه وه چې نورو قبیلو یې نقل کاوه.',
          },
        },
      },
      {
        heading: { en: 'First place in Istanbul', fa: 'مقام اول در استانبول', ps: 'په استانبول کې لومړی مقام' },
        body: [
          {
            en: 'In January 2026, at Domotex in Istanbul — the carpet trade’s great international fair — an Afghan carpet by the Sediq Qureshi Company took first place for design. Xinhua, China’s state news agency, reported it to the world.',
            fa: 'در جنوری ۲۰۲۶، در دوموتکس استانبول — نمایشگاه بزرگ بین‌المللی صنعت فرش — فرشی افغان از شرکت صدیق قریشی مقام اول طراحی را گرفت. شین‌هوا، خبرگزاری دولتی چین، آن را به جهان گزارش کرد.',
            ps: 'د ۲۰۲۶ په جنورۍ کې، په استانبول ډوموټکس کې — د غالیو د صنعت په لوی نړیوال نندارتون کې — د صدیق قریشي شرکت یوه افغان غالۍ د ډیزاین لومړی مقام وګاټه. شینهوا، د چین دولتي خبري اژانس، هغه نړۍ ته راپور کړه.',
          },
          {
            en: 'It was not the carpet’s first century of fame — Afghan carpets have been prized in the world’s markets for generations. But a first place, in the open, in 2026, belongs in this country’s record books, and it is there in this world too.',
            fa: 'این نخستین قرن شهرت فرش نبود — فرش‌های افغان نسل‌هاست در بازارهای جهان قدر دارند. اما مقام اولی، در آشکارا، در ۲۰۲۶، در کتاب رکوردهای این کشور جا دارد و در این جهان نیز هست.',
            ps: 'دا د غالۍ د شهرت لومړۍ پېړۍ نه وه — افغان غالۍ نسلونه د نړۍ په بازارونو کې قدر لري. خو لومړی مقام، په ښکاره، په ۲۰۲۶ کې، د دې هېواد په رېکارډ کتاب کې ځای لري او په دې نړۍ کې هم شته.',
          },
        ],
        image: {
          src: worldMedia('afghan-carpets/s3.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: an Afghan carpet at a great exhibition. No photograph of the Istanbul prize exists; this artwork was made for this page.',
            fa: 'تصویرسازی: قالی افغان در نمایشگاهی بزرگ. هیچ عکسی از جایزهٔ استانبول نیست؛ این اثر برای همین صفحه ساخته شده است.',
            ps: 'انځورګري: یوه افغان غالۍ په یوه لوی نندارتون کې. د استانبول له جایزې هېڅ عکس نشته؛ دا اثر د همدې پاڼې لپاره جوړ شوی دی.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('afghan-carpets/closer.webp'),
      credit: P('Sgt. Ken Scar (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Arzu_Studio_Hope_creates_oasis_of_opportunity_for_Afghan_women_120620-A-ZU930-002.jpg'),
      caption: {
        en: 'Hands at the loom: every knot one decision, repeated a million times.',
        fa: 'دست‌ها پای دستگاه: هر گره یک تصمیم، که یک میلیون بار تکرار می‌شود.',
        ps: 'لاسونه په اوبدن کې: هره غوټه یوه پرېکړه، یو میلیون ځله تکرار شوې.',
      },
    },
    facts: [
      {
        text: { en: 'Afghan carpets are knotted by hand with the asymmetric knot; a fine carpet can hold a million knots.', fa: 'فرش‌های افغان با دست و با گرهٔ نامتقارن بافته می‌شوند؛ فرشی نیکو می‌تواند یک میلیون گره داشته باشد.', ps: 'افغان غالۍ په لاس په نامتناسبه غوټه اوبدل کېږي؛ ښه غالۍ یو میلیون غوټې درلودلی شي.' },
        source: 'Research bank — Handicrafts (file 03)',
      },
      {
        text: { en: 'The gul medallion is a clan signature: each weaving people keeps its own design.', fa: 'مدالیون گُل امضای طایفه است: هر مردم بافنده نقش خودش را نگه می‌دارد.', ps: 'د ګل مدالیون د ټولنې لاسلیک دی: هر اوبدونکی ولس خپل نقش ساتي.' },
        source: 'Research bank — Handicrafts (file 03)',
      },
      {
        text: { en: 'An Afghan carpet by the Sediq Qureshi Company won first place for design at Domotex Istanbul in January 2026.', fa: 'فرشی افغان از شرکت صدیق قریشی در جنوری ۲۰۲۶ در دوموتکس استانبول مقام اول طراحی را برد.', ps: 'د صدیق قریشي شرکت یوه افغان غالۍ د ۲۰۲۶ په جنورۍ کې په استانبول ډوموټکس کې د ډیزاین لومړی مقام وګاټه.' },
        source: 'Xinhua (english.news.cn) — Domotex Istanbul, January 2026',
      },
    ],
    sources: [
      { label: 'Xinhua — english.news.cn', url: 'https://english.news.cn/' },
    ],
    credits: [
      'Hero and closer photographs: Sgt. Ken Scar (U.S. Army) — Public domain — via Wikimedia Commons.',
      'Section photograph: Sgt. Ken Scar (U.S. Army) — Public domain — via Wikimedia Commons.',
      'Section photograph: Cleveland Museum of Art — CC0 — via Wikimedia Commons.',
      'The Istanbul section carries an illustration made for this page (Nano Banana Pro) — no photograph of the prize event exists.',
    ],
    related: ['herat-saffron', 'lapis-lazuli', 'istalif-pottery'],
  },
  {
    slug: 'istalif-pottery',
    sections: [
      {
        heading: { en: 'The village of potters', fa: 'روستای کوزه‌گران', ps: 'د کولالانو کلی' },
        body: [
          {
            en: 'Istalif sits in green hills an hour north of Kabul, and for some four hundred years its name has meant pottery. Generations of potters have dug the same clay, thrown the same bowls and plates, and fired them in the same kind of kiln.',
            fa: 'استالف در تپه‌های سبز یک ساعت شمال کابل نشسته است و نزدیک چهارصد سال است که نامش به معنای کوزه‌گری است. نسل‌های کوزه‌گران همان خاک را کنده‌اند، همان کاسه‌ها و بشقاب‌ها را ساخته‌اند و در همان‌گونه کوره پخته‌اند.',
            ps: 'استالف د کابل شمال ته په یوه ساعت کې په شنو غونډیو کې پروت دی او شاوخوا څلور سوه کاله کېږي چې نوم یې د کولالۍ معنا لري. د کولالانو نسلونو هماغه خاوره کېندلې، هماغه کاسې او قابونه یې جوړ کړي او په هماغه ډول بټۍ کې یې پاخه کړي دي.',
          },
          {
            en: 'The master’s name travels with the craft: Ustad Abdul Matin Malekzada is counted among the keepers of the Istalif tradition — a potter whose work carries the village’s blue around the world.',
            fa: 'نام استاد با این پیشه سفر می‌کند: استاد عبدالمتین ملک‌زاده از نگهبانان سنت استالف شمرده می‌شود — کوزه‌گری که کارش آبی این روستا را به جهان می‌برد.',
            ps: 'د استاد نوم له دې کسب سره سفر کوي: استاد عبدالمتین ملک زاده د استالف د دود له ساتونکو څخه شمېرل کېږي — یو کولال چې کار یې د کلي شین رنګ نړۍ ته وړي.',
          },
        ],
        image: {
          src: worldMedia('istalif-pottery/s1.webp'),
          credit: P('Annemarie Schwarzenbach', 'Public domain', 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Jstalif_(Istalif)-_Geb%C3%A4ude_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-21-026.jpg'),
          caption: {
            en: 'Istalif in 1939, photographed by the Swiss traveller Annemarie Schwarzenbach — the potters were already old then.',
            fa: 'استالف در ۱۹۳۹، با عکس مسافر سوئیسی آنه‌ماری شوارتسنباخ — کوزه‌گران آن زمان هم کهن بودند.',
            ps: 'استالف په ۱۹۳۹ کې، د سویسي مسافرې انه ماري شوارڅنباخ په انځور کې — کولالان هغه وخت هم زاړه وو.',
          },
        },
      },
      {
        heading: { en: 'Ishkar — the ash that makes the blue', fa: 'اشکار — خاکستری که آبی می‌سازد', ps: 'اشکار — هغه ایره چې شین جوړوي' },
        body: [
          {
            en: 'The famous turquoise-blue of Istalif comes from ishkar, a plant that grows in the desert. Making the glaze is a craft inside the craft: the plant is burned for eighteen to twenty hours, and the ash is worked and prepared for about two weeks before it can touch a pot.',
            fa: 'آبی فیروزه‌ای مشهور استالف از اشکار می‌آید، گیاهی که در صحرا می‌روید. ساختن لعاب خود پیشه‌ای در دل پیشه است: گیاه هجده تا بیست ساعت سوزانده می‌شود و خاکسترش نزدیک دو هفته کار و آماده می‌شود تا بتواند به کوزه‌ای برسد.',
            ps: 'د استالف مشهور فیروزي شین له اشکار څخه راځي، یو بوټی چې په دښته کې راټوکېږي. د رنګ جوړول پخپله په کسب کې یو کسب دی: بوټی اتلس تر شلو ساعتونو سوځول کېږي او ایره یې شاوخوا دوه اونۍ کار او چمتو کېږي تر څو لوښي ته ورسېږي.',
          },
          {
            en: 'Chemical glazes are cheaper and faster, and many pots use them. But a bowl glazed with true ishkar costs about ten times more — and potters and buyers both say the blue is different: deeper, alive, impossible to copy exactly.',
            fa: 'لعاب‌های شیمیایی ارزان‌تر و سریع‌ترند و بسیاری کوزه‌ها از آن‌ها استفاده می‌کنند. اما کاسه‌ای با اشکار راستین نزدیک ده برابر گران‌تر است — و کوزه‌گران و خریداران هر دو می‌گویند آبی‌اش فرق دارد: عمیق‌تر، زنده، و ناممکن برای کپی دقیق.',
            ps: 'کیمیاوي رنګونه ارزانه او ګړندي دي او ډېر لوښي هغه کاروي. خو په رښتیني اشکار رنګ شوې کاسه شاوخوا لس چنده ګرانه ده — او کولالان او پیرودونکي دواړه وايي شین یې توپیر لري: ژور، ژوندی، او کره کاپي یې ناممکنه ده.',
          },
        ],
        image: {
          src: worldMedia('istalif-pottery/s2.webp'),
          credit: P('Herbert Maeder', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_T%C3%B6pferei_in_Istalif_-_KB-019889.tif'),
          caption: {
            en: 'A pottery workshop in Istalif, 1968 — the village potters at work. The ishkar ash itself is burned elsewhere in the process; this is the workshop, not that moment.',
            fa: 'کارگاه سفالگری در استالف، ۱۹۶۸ — سفالگران دهکده در حال کار. خود خاکستر ایشکار در جای دیگری از فرایند سوزانده می‌شود؛ این کارگاه است، نه آن لحظه.',
            ps: 'په استالف کې د خټینو لوښو کارګاه، ۱۹۶۸ — د کلي کولالان په کار کې. پخپله د ایشکار ایره د بهیر په بله برخه کې سوځول کېږي؛ دا کارګاه ده، نه هغه شېبه.',
          },
        },
      },
      {
        heading: { en: 'Why it survives', fa: 'چرا زنده مانده است', ps: 'ولې ژوندی پاتې دی' },
        body: [
          {
            en: 'Istalif’s pots survive because they are useful and beautiful at once — bowls and plates made for the table, not the shelf. Kabul families still drive up to the village for them, and a piece of Istalif on a table is a small piece of the hills it came from.',
            fa: 'کوزه‌های استالف زنده مانده‌اند چون هم سودمندند و هم زیبا — کاسه‌ها و بشقاب‌هایی برای سفره، نه طاقچه. خانواده‌های کابل هنوز برایشان به روستا می‌روند و قطعه‌ای از استالف بر سفره، قطعهٔ خوردی از تپه‌هایی است که از آن آمده است.',
            ps: 'د استالف لوښي ژوندي پاتې دي ځکه په یوه وخت کې هم ګټور دي او هم ښکلي — کاسې او قابونه د دسترخوان لپاره، نه د طاقچې لپاره. د کابل کورنۍ اوس هم د هغو لپاره کلي ته ځي او پر دسترخوان د استالف یوه ټوټه د هغو غونډیو کوچنۍ ټوټه ده چې ترې راغلې.',
          },
        ],
        image: {
          src: worldMedia('istalif-pottery/s3.webp'),
          credit: P('Iain Cochrane (Afghanistan Matters)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Pottery_Merchant_(4311459614).jpg'),
          caption: {
            en: 'A pottery merchant with his ware in Istalif — the village\'s pottery, still sold in the village.',
            fa: 'سفال‌فروشی با کالایش در استالف — سفال دهکده، که هنوز در خود دهکده فروخته می‌شود.',
            ps: 'په استالف کې یو د لوښو پلورونکی له خپل مال سره — د کلي لوښي، چې اوس هم په پخپله کلي کې پلورل کېږي.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('istalif-pottery/closer.webp'),
      credit: P('Tigerlily143', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Istalif-shop-pottery.jpg'),
      caption: {
        en: 'A pottery shop\'s shelves in Istalif — ishkar blues and greens over the village\'s clay.',
        fa: 'قفسه‌های دکان سفال‌فروشی در استالیف — آبی‌ها و سبزهای اشکار بر گل روستا.',
        ps: 'په استالیف کې د لوښو د پلورنځي تاخچې — د کلي پر خټو د اشکار شین او زرغون رنګونه.',
      },
    },
    facts: [
      {
        text: { en: 'Istalif’s pottery tradition is about 400 years old.', fa: 'سنت کوزه‌گری استالف نزدیک ۴۰۰ سال قدمت دارد.', ps: 'د استالف د کولالۍ دود شاوخوا ۴۰۰ کاله زوړ دی.' },
        source: 'Research bank — Handicrafts (file 03)',
      },
      {
        text: { en: 'The ishkar glaze takes about two weeks to prepare, including 18–20 hours of burning the desert plant.', fa: 'آماده‌سازی لعاب اشکار نزدیک دو هفته می‌برد، از جمله ۱۸ تا ۲۰ ساعت سوزاندن گیاه صحرایی.', ps: 'د اشکار رنګ چمتو کول شاوخوا دوه اونۍ وخت نیسي، په کې د دښتي بوټي ۱۸–۲۰ ساعته سوځول هم دي.' },
        source: 'Research bank — Handicrafts (file 03)',
      },
      {
        text: { en: 'A bowl glazed with true ishkar costs about ten times a chemically glazed one.', fa: 'کاسه‌ای با اشکار راستین نزدیک ده برابر کاسهٔ لعاب شیمیایی می‌ارزد.', ps: 'په رښتیني اشکار رنګ شوې کاسه د کیمیاوي رنګ شوې شاوخوا لس چنده بیه لري.' },
        source: 'Research bank — Handicrafts (file 03)',
      },
    ],
    sources: [
      { label: 'Wikipedia — Istalif District', url: 'https://en.wikipedia.org/wiki/Istalif_District' },
    ],
    credits: [
      'Hero photograph: Tigerlily143 — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (Istalif, 1939): Annemarie Schwarzenbach — Public domain — via Wikimedia Commons.',
      'Section photographs: Herbert Maeder — CC BY-SA 4.0; Iain Cochrane (Afghanistan Matters) — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['afghan-carpets', 'herat-glassblowing', 'lapis-lazuli'],
  },
  {
    slug: 'ahmad-zahir',
    sections: [
      {
        heading: { en: 'Twenty albums in a decade', fa: 'بیست آلبوم در یک دهه', ps: 'په یوه لسیزه کې شل البومونه' },
        body: [
          {
            en: 'Ahmad Zahir was born in Kabul in 1946, the son of a prime minister, and chose music over every safer road. In roughly one decade of recording he made more than twenty albums — an output few singers anywhere have matched — singing mostly in Dari and Pashto, and sometimes in other languages too.',
            fa: 'احمد ظاهر در ۱۹۴۶ در کابل زاده شد، پسر یک نخست‌وزیر، و موسیقی را بر هر راه امن‌تر برگزید. در نزدیک یک دهه ضبط، بیش از بیست آلبوم ساخت — بروندادی که اندک خوانندگانی در جهان به آن رسیده‌اند — و بیشتر به دری و پشتو خواند، و گاه به زبان‌های دیگر نیز.',
            ps: 'احمد ظاهر په ۱۹۴۶ کې په کابل کې وزېږېد، د یوه لومړي وزیر زوی، او موسیقي یې تر هر خوندي لارې غوره کړه. په نږدې یوه لسیزه ثبت کې یې له شلو ډېر البومونه جوړ کړل — یو تولید چې د نړۍ لږ سندرغاړي ورته رسېدلي — او ډېری یې په دري او پښتو وویل، او کله کله په نورو ژبو هم.',
          },
          {
            en: 'His sound joined Afghan melody to the instruments of the world — guitar, accordion, organ — and to the polish of a radio studio. To older Afghans he is simply "the voice"; to the young, he is the singer their grandparents play them.',
            fa: 'صدایش ملودی افغان را به سازهای جهان پیوست — گیتار، آکاردئون، ارگ — و به جلای استودیوی رادیو. برای افغان‌های بزرگ‌تر او به‌سادگی «صدا» است؛ برای جوانان، خواننده‌ای است که پدربزرگ و مادربزرگ‌هایشان برایشان پخش می‌کنند.',
            ps: 'غږ یې افغان ملودي د نړۍ له سازونو سره وتړله — ګیتار، اکارډیون، ارګ — او د راډیو سټوډیو له ځلا سره. زړو افغانانو ته هغه په ساده توګه «غږ» دی؛ ځوانانو ته، هغه سندرغاړی دی چې نیکونه یې ورته غږوي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-zahir/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:1950s_Afghanistan_-_Radio_Kabul_control_room.jpg'),
          caption: {
            en: 'The control room of Radio Kabul in the 1950s — the national studio world of Zahir\'s recording generation. The singer is not in this photograph.',
            fa: 'اتاق کنترل رادیو کابل در دههٔ ۱۹۵۰ — جهان استودیوی ملی نسل ضبط ظاهر. خواننده در این عکس نیست.',
            ps: 'د ۱۹۵۰مو کلونو د کابل راډیو د کنټرول خونه — د ظاهر د ثبت د نسل ملي سټوډیو نړۍ. سندرغاړی په دې عکس کې نشته.',
          },
        },
        image2: {
          src: worldMedia('ahmad-zahir/s4.webp'),
          credit: P('Masiaziz', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Group_photo_with_Ahmad_Zahir_and_Ustad_Nangyalai.jpg'),
          caption: {
            en: 'Ahmad Zahir (centre) with Ustad Nangyalai and fellow musicians, 1978.',
            fa: 'احمد ظاهر (در میان) با استاد ننگیالی و همکاران موسیقی‌دان، ۱۹۷۸.',
            ps: 'احمد ظاهر (په منځ کې) له استاد ننګیالي او موسیقار ملګرو سره، ۱۹۷۸.',
          },
        },
      },
      {
        heading: { en: 'The fiftieth voice', fa: 'پنجاهمین صدا', ps: 'پنځوسم غږ' },
        body: [
          {
            en: 'In 2010, America’s NPR — compiling its "50 Great Voices" of the recorded age — placed Ahmad Zahir among them, in the company of the century’s most famous singers. The citation travelled the world; in Afghanistan it surprised no one.',
            fa: 'در ۲۰۱۰، NPR امریکا — در گردآوری «۵۰ صدای بزرگ» عصر ضبط — احمد ظاهر را در میان آن‌ها جای داد، در کنار مشهورترین خوانندگان قرن. آن نام‌بردن به جهان سفر کرد؛ در افغانستان هیچ‌کس را شگفت‌زده نکرد.',
            ps: 'په ۲۰۱۰ کې، د امریکا NPR — د ثبت د عصر د «۵۰ لویو غږونو» په راټولولو کې — احمد ظاهر په هغو کې ځای کړ، د پېړۍ د مشهورو سندرغاړو په کتار کې. هغه یادونه نړۍ ته سفر وکړ؛ په افغانستان کې یې هېڅوک حیران نه کړل.',
          },
          {
            en: 'He is often called the Elvis of Afghanistan abroad. At home the comparison runs the other way: he needs no foreign name to explain him.',
            fa: 'در بیرون او را بیشتر «الویس افغانستان» می‌خوانند. در خانه مقایسه برعکس است: او برای فهمیده‌شدن به هیچ نام خارجی نیاز ندارد.',
            ps: 'په بهر کې هغه ډېری وخت «د افغانستان الویس» بلل کېږي. په کور کې پرتله برعکس ده: هغه د پوهېدو لپاره هېڅ بهرني نوم ته اړتیا نه لري.',
          },
        ],
        image: {
          src: worldMedia('ahmad-zahir/s2.webp'),
          credit: P('Geezer83', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Chicken_Street,_Kabul,_Afghanistan.jpg'),
          caption: {
            en: 'Chicken Street, Kabul, in November 1975 — Zahir\'s Kabul at the height of his fame. He is not pictured here.',
            fa: 'خیابان چکن، کابل، در نومبر ۱۹۷۵ — کابل ظاهر در اوج شهرتش. او در این عکس نیست.',
            ps: 'چکن سړک، کابل، د ۱۹۷۵ په نومبر کې — د ظاهر کابل د هغه د شهرت په اوج کې. هغه په دې عکس کې نشته.',
          },
        },
      },
      {
        heading: { en: 'Died on his birthday', fa: 'در روز تولدش درگذشت', ps: 'په خپله کلیزه مړ شو' },
        body: [
          {
            en: 'Ahmad Zahir died on 14 June 1979 — his thirty-third birthday — near the Salang Tunnel. His death was reported as a car accident; many Afghans have always believed he was killed, because his songs had criticised the government of the day. The truth was never settled, and this page prints both, as they stand.',
            fa: 'احمد ظاهر در ۱۴ جون ۱۹۷۹ — روز تولد سی‌وسه‌سالگی‌اش — نزدیک تونل سالنگ درگذشت. مرگش حادثهٔ ترافیکی گزارش شد؛ بسیاری افغان‌ها همیشه باور داشته‌اند که کشته شد، چون آهنگ‌هایش از حکومت روز انتقاد کرده بود. حقیقت هرگز روشن نشد و این صفحه هر دو را، چنان‌که هستند، چاپ می‌کند.',
            ps: 'احمد ظاهر د ۱۹۷۹ د جون په ۱۴مه — د خپل دري دېرشم کلیزې په ورځ — د سالنګ تونل ته نږدې مړ شو. مړینه یې د موټر ټکر راپور شوه؛ ډېرو افغانانو تل باور کړی چې هغه ووژل شو، ځکه سندرو یې د ورځې پر حکومت نیوکه کړې وه. حقیقت هېڅکله روښانه نه شو او دا پاڼه دواړه، لکه څنګه چې دي، چاپوي.',
          },
          {
            en: 'He was thirty-three, and he had already recorded the songs Afghanistan would sing for the next half-century.',
            fa: 'سی‌وسه ساله بود و تا آن زمان آهنگ‌هایی را ضبط کرده بود که افغانستان نیم قرن بعد را با آن‌ها خواهد خواند.',
            ps: 'دري دېرش کلن و، او تر هغه وخته یې هغه سندرې ثبت کړې وې چې افغانستان به راتلونکې نیمه پېړۍ پرې وايي.',
          },
          {
            en: 'His recordings belong to his estate, and this world hosts none of them — no song of his is played here, out of respect for that ownership. What this page can do is point: his family’s official channel keeps the music alive, and the link below opens it.',
            fa: 'ضبط‌هایش از آن املاک اوست و این جهان هیچ‌یک را میزبانی نمی‌کند — هیچ آهنگی از او اینجا پخش نمی‌شود، از احترام به آن مالکیت. کاری که این صفحه می‌تواند بکند اشاره است: کانال رسمی خانواده‌اش موسیقی را زنده نگه می‌دارد و پیوند زیر آن را می‌گشاید.',
            ps: 'ثبتونه یې د هغه د میراث دي او دا نړۍ هېڅ یو یې نه کوربه کوي — دلته د هغه هېڅ سندره نه غږېږي، د هغه مالکیت ته د درناوي له امله. هغه څه چې دا پاڼه یې کولی شي اشاره ده: د کورنۍ رسمي چینل یې موسیقي ژوندۍ ساتي او لاندې لینک هغه پرانیزي.',
          },
        ],
        image: {
          src: worldMedia('ahmad-zahir/s3.webp'),
          credit: P('Herbert Maeder', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH-KBAR_-_Einfahrt_zum_Salang-Tunnel_-_KB-019904.tif'),
          caption: {
            en: 'The entrance to the Salang Tunnel in 1968 — the pass near which Zahir died on 14 June 1979. The photograph predates his death by eleven years: it shows the place, not the event.',
            fa: 'ورودی تونل سالنگ در ۱۹۶۸ — گذرگاهی که ظاهر در ۱۴ جون ۱۹۷۹ نزدیکش درگذشت. عکس یازده سال پیش از مرگ اوست: مکان را نشان می‌دهد، نه رویداد را.',
            ps: 'د سالنګ تونل دروازه په ۱۹۶۸ کې — هغه تنګی چې ظاهر د ۱۹۷۹ د جون په ۱۴مه ورته نږدې مړ شو. عکس له مړینې یوولس کاله پخوانی دی: ځای ښيي، نه پېښه.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('ahmad-zahir/closer.webp'),
      credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Milk_bar_in_Afghanistan.jpg'),
      caption: {
        en: 'A Kabul tea house of the kind where his songs still play — the chaikhana is his concert hall now.',
        fa: 'چایخانه‌ای کابلی از آن دست که آهنگ‌هایش هنوز در آن پخش می‌شود — چایخانه اکنون تالار کنسرت اوست.',
        ps: 'د کابل یوه چای خانه له هغو څخه چې سندرې یې اوس هم پکې غږېږي — چای خانه اوس د هغه د کنسرټ تالار دی.',
      },
    },
    facts: [
      {
        text: { en: 'NPR included Ahmad Zahir in its "50 Great Voices" series in 2010.', fa: 'NPR در ۲۰۱۰ احمد ظاهر را در سلسلهٔ «۵۰ صدای بزرگ» خود جای داد.', ps: 'NPR په ۲۰۱۰ کې احمد ظاهر په خپله «۵۰ لوی غږونه» لړۍ کې ځای کړ.' },
        source: 'NPR — 50 Great Voices',
      },
      {
        text: { en: 'He died on 14 June 1979, his 33rd birthday, near the Salang Tunnel; his death was reported as a car accident and has been disputed ever since.', fa: 'او در ۱۴ جون ۱۹۷۹، روز تولد ۳۳سالگی‌اش، نزدیک تونل سالنگ درگذشت؛ مرگش حادثهٔ ترافیکی گزارش شد و از آن زمان مورد اختلاف است.', ps: 'هغه د ۱۹۷۹ د جون په ۱۴مه، د خپل ۳۳م کلیزې په ورځ، د سالنګ تونل ته نږدې مړ شو؛ مړینه یې د موټر ټکر راپور شوه او له هغه وخت راهیسې پرې اختلاف دی.' },
        source: 'Wikipedia — Ahmad Zahir',
      },
      {
        text: { en: 'He recorded more than twenty albums in about a decade, in five languages.', fa: 'او در نزدیک یک دهه، در پنج زبان، بیش از بیست آلبوم ضبط کرد.', ps: 'هغه په نږدې یوه لسیزه کې، په پنځو ژبو، له شلو ډېر البومونه ثبت کړل.' },
        source: 'Research bank — Music & Arts (file 10), citing Red Bull Music Academy',
      },
    ],
    sources: [
      { label: 'Wikipedia — Ahmad Zahir', url: 'https://en.wikipedia.org/wiki/Ahmad_Zahir' },
      { label: 'NPR — 50 Great Voices: Ahmad Zahir, the Voice of the Golden Years', url: 'https://www.northcountrypublicradio.org/news/npr/123137188/ahmad-zahir-the-voice-of-the-golden-years' },
    ],
    credits: [
      'Photographs of Ahmad Zahir (in concert, 1979; group portrait, 1978): Masiaziz — CC BY 4.0 — via Wikimedia Commons.',
      'Section photographs: Radio Kabul control room — public domain; Geezer83 — CC BY 4.0; Herbert Maeder — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Closer photograph (a Kabul tea house): Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons. No recording of Ahmad Zahir is hosted here; his recordings belong to his estate.',
    ],
    linkCard: {
      label: { en: 'Listen on his official channel', fa: 'در کانال رسمی او بشنوید', ps: 'په رسمي چینل یې واورئ' },
      url: 'https://www.youtube.com/channel/UC8x6meLf2PHuhH3ZUrVylTg',
      note: {
        en: 'The Ahmad Zahir estate’s official YouTube channel — his songs, kept by his family.',
        fa: 'کانال رسمی یوتیوب املاک احمد ظاهر — آهنگ‌هایش، نگه داشته‌شده توسط خانواده‌اش.',
        ps: 'د احمد ظاهر د میراث رسمي یوټیوب چینل — سندرې یې، د کورنۍ لخوا ساتل شوې.',
      },
    },
    related: ['rubab', 'the-national-anthem', 'herat-saffron'],
  },
  {
    slug: 'qabuli-palaw',
    sections: [
      {
        heading: { en: 'Not from Kabul at all', fa: 'اصلاً از کابل نیست', ps: 'هېڅ له کابله نه دی' },
        body: [
          {
            en: 'The world’s most famous Afghan dish carries a misleading name. Qabuli palaw most likely did not begin in Kabul: it comes from the north, toward the Uzbek border, and its name is read from the Persian word qabil — “worthy”, “capable” — the rice that is worthy of guests.',
            fa: 'نامدارترین خوراک افغان جهان نامی گمراه‌کننده دارد. قابلی پلو به احتمال بسیار از کابل آغاز نشده است: از شمال می‌آید، از سوی مرز ازبکستان، و نامش از واژهٔ پارسی «قابل» خوانده می‌شود — «شایسته» — برنجی که شایستهٔ مهمانان است.',
            ps: 'د نړۍ تر ټولو نامتو افغان خواړه یو ګمراه کوونکی نوم لري. قابلي پلاو په ډېر احتمال له کابله پیل شوی نه دی: له شماله راځي، د ازبک پولې په لور، او نوم یې له پارسي ټکي «قابل» څخه لوستل کېږي — «وړ» — هغه وریجې چې د مېلمنو وړ دي.',
          },
          {
            en: 'It is old on paper, too: the first written Qabili pilaf recipes appear in the Kar-nama of 1521, the oldest cookbook in the Persian language.',
            fa: 'بر کاغذ نیز کهن است: نخستین دستورهای نوشته‌شدهٔ قابلی پلو در «کارنامه» ۱۵۲۱ می‌آید، کهن‌ترین کتاب آشپزی به زبان پارسی.',
            ps: 'پر کاغذ هم لرغونی دی: د قابلي پلاو لومړي لیکل شوي ترکیبونه د ۱۵۲۱ په «کارنامه» کې راځي، په پارسي ژبه تر ټولو لرغونی د پخلي کتاب.',
          },
        ],
        image: {
          src: worldMedia('qabuli-palaw/s1.webp'),
          credit: P('Miansari66', 'CC0', 'https://commons.wikimedia.org/wiki/File:Kabuli_Pulao.JPG'),
          caption: {
            en: 'A plate of qabuli palaw — the rice with its carrot and raisins folded through.',
            fa: 'یک بشقاب قابلی پلو — برنج با زردک و کشمش درهم‌آمیخته.',
            ps: 'یو غاب قابلي پلاو — وریجې له ګازرو او کشمشو سره ګډې.',
          },
        },
      },
      {
        heading: { en: 'How the crown is built', fa: 'تاج چگونه ساخته می‌شود', ps: 'تاج څنګه جوړېږي' },
        body: [
          {
            en: 'Long-grain rice is steamed until each grain stands apart — in the Uzbek manner of the north, the dampokht way, sealed and slow. Over it goes the crown: carrot strips caramelised to bronze, raisins plumped in the pan, slivers of almond and pistachio, and beneath, marinated meat. Saffron sometimes gilds the rice itself.',
            fa: 'برنج دانه‌بلند بخارپز می‌شود تا هر دانه جدا بایستد — به شیوهٔ ازبکی شمال، دم‌پخت، سربسته و آرام. بر آن تاج می‌نشیند: نوارهای زردک کاراملی‌شده تا برنز، کشمش‌های پف‌کرده در تابه، خلال بادام و پسته، و در زیر، گوشت مزه‌دارشده. زعفران گاه خود برنج را طلایی می‌کند.',
            ps: 'اوږدې دانې وریجې بخارېږي تر څو چې هره دانه جلا ودرېږي — د شمال په ازبکي ډول، دم‌پخت، تړلی او ورو. پر هغه تاج کېني: د ګازرو پټۍ تر برونزو کاراملي شوې، په تابه کې پړسېدلي کشمش، د بادامو او پستې ټوټې، او لاندې، مساله شوې غوښه. زعفران کله پخپله وریجې زرينوي.',
          },
          {
            en: 'The platter arrives whole, a small architecture: white rice, bronze carrots, dark raisins, pale nuts. To serve it broken would be to serve the occasion broken.',
            fa: 'دیس کامل می‌رسد، معماری خوردی: برنج سفید، زردک برنزی، کشمش تیره، مغزهای کمرنگ. شکسته سروکردنش یعنی شکستن خود مناسبت.',
            ps: 'غاب بشپړ راځي، یوه کوچنۍ معماري: سپینې وریجې، برونزي ګازرې، تیاره کشمش، ژیړ مغزونه. مات یې وړاندې کول یعنې پخپله مناسبت ماتول.',
          },
        ],
      },
      {
        heading: { en: 'The dish of guests', fa: 'خوراک مهمانان', ps: 'د مېلمنو خواړه' },
        body: [
          {
            en: 'Qabuli palaw is the plate of honour: weddings, feasts, the honoured guest’s place at the dastarkhan. Abroad it has become the dish the world means when it says Afghan food — often called, simply, the national dish of Afghanistan.',
            fa: 'قابلی پلو خوراک احترام است: عروسی‌ها، مهمانی‌ها، جای مهمان گرامی بر دسترخوان. در بیرون از کشور، خوراکی شده است که جهان وقتی «خوراک افغان» می‌گوید همان را می‌خواهد — و اغلب ساده «خوراک ملی افغانستان» خوانده می‌شود.',
            ps: 'قابلي پلاو د درناوي خواړه دي: ودونه، مېلمستیاوې، پر دسترخوان د ګران مېلمه ځای. له هېواده بهر هغه خواړه ګرځېدلي چې نړۍ یې کله «افغان خواړه» وايي هماغه غواړي — او اکثر په ساده ډول «د افغانستان ملي خواړه» بلل کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The name reads from qabil, “worthy” — the dish most likely began in the north, not in Kabul.', fa: 'نام از «قابل»، «شایسته»، خوانده می‌شود — خوراک به احتمال بسیار از شمال آغاز شده است، نه از کابل.', ps: 'نوم له «قابل»، «وړ»، څخه لوستل کېږي — خواړه په ډېر احتمال له شماله پیل شوي، نه له کابله.' },
        source: 'Wikipedia — Kabuli pulaw',
      },
      {
        text: { en: 'The first written Qabili pilaf recipes appear in the Kar-nama of 1521, the oldest cookbook in Persian.', fa: 'نخستین دستورهای نوشته‌شدهٔ قابلی پلو در «کارنامه» ۱۵۲۱، کهن‌ترین کتاب آشپزی پارسی، می‌آید.', ps: 'د قابلي پلاو لومړي لیکل شوي ترکیبونه د ۱۵۲۱ په «کارنامه»، تر ټولو لرغوني پارسي پخلي کتاب، کې راځي.' },
        source: 'Wikipedia — Kabuli pulaw',
      },
      {
        text: { en: 'Its build: steamed rice, caramelised carrots, raisins and marinated meat, garnished with almonds and pistachios.', fa: 'ساختارش: برنج بخارپز، زردک کاراملی، کشمش و گوشت مزه‌دار، آراسته با بادام و پسته.', ps: 'جوړښت یې: بخار شوې وریجې، کاراملي ګازرې، کشمش او مساله شوې غوښه، په بادامو او پستې ښکلي شوې.' },
        source: 'Wikipedia — Kabuli pulaw',
      },
    ],
    sources: [
      { label: 'Wikipedia — Kabuli pulaw', url: 'https://en.wikipedia.org/wiki/Kabuli_pulaw' },
    ],
    credits: [
      'Hero photograph: ANBI — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph: Miansari66 — CC0 — via Wikimedia Commons.',
    ],
    related: ['mantu', 'the-chaikhana', 'nowruz'],
  },
  {
    slug: 'mantu',
    sections: [
      {
        heading: { en: 'A hundred small parcels', fa: 'صد بستهٔ خورد', ps: 'سل کوچنۍ بقچې' },
        body: [
          {
            en: 'Mantu are made by many hands at one table: circles of thin dough, a spoon of minced meat and onion on each, the edges pinched shut into parcels no bigger than a mouthful. A family’s worth of folding goes into a single steamer.',
            fa: 'منتو را دست‌های بسیار بر یک سفره می‌سازند: دایره‌های خمیر نازک، قاشقی گوشت چرخ‌کرده و پیاز بر هر یک، و لبه‌هایی که به هم فشرده می‌شوند تا بسته‌هایی به اندازهٔ یک لقمه شوند. یک خانواده به اندازهٔ یک بخارپز تا می‌کند.',
            ps: 'منتو ډېر لاسونه پر یوه دسترخوان جوړوي: د نرۍ ډوډۍ کړۍ، پر هره یوه یوه قاشوغه میده غوښه او پیاز، او څنډې یې سره نښلول کېږي تر څو د یوې خولې هومره بقچې شي. د یوې کورنۍ هومره تاوول په یوه بخارپز کې ځي.',
          },
          {
            en: 'They steam, they do not boil — rising soft and pale in stacked trays, the way dumplings travelled the Silk Road into Afghan kitchens and stayed.',
            fa: 'بخارپز می‌شوند، نمی‌جوشند — در سینی‌های روی هم نرم و کمرنگ برمی‌خیزند، همان‌گونه که خمیربسته‌ها از جادهٔ ابریشم به آشپزخانه‌های افغان سفر کردند و ماندند.',
            ps: 'هغه بخارېږي، نه اېشېږي — په پرله پسې ټریونو کې نرم او ژیړ راپورته کېږي، هماغسې لکه بقچې ډوډۍ چې د ورېښمو لارې څخه افغان پخلنځیو ته سفر وکړ او پاتې شوې.',
          },
        ],
        image: {
          src: worldMedia('mantu/s1.webp'),
          credit: P('Kent Wang', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Mantu_(4415169109).jpg'),
          caption: {
            en: 'Mantu under their sauces — yoghurt, tomato and sautéed vegetables.',
            fa: 'منتو زیر سس‌هایشان — ماست، بادنجان رومی و سبزی‌های تفت‌داده.',
            ps: 'منتو تر خپلو ساسونو لاندې — مستې، روميان او تفت شوي سبزي.',
          },
        },
      },
      {
        heading: { en: 'Two sauces, one rule', fa: 'دو سس، یک قاعده', ps: 'دوه ساسونه، یو قاعده' },
        body: [
          {
            en: 'The steamed parcels are dressed twice: a garlic yoghurt — in older kitchens made from qoroot, dried yoghurt reawakened with water and salt — and a warm sauce of tomato with split peas. Cool white under hot red: the mantu wears both.',
            fa: 'بسته‌های بخارپز دو بار آراسته می‌شوند: ماستی سیر‌دار — در آشپزخانه‌های کهن از قروت، ماست خشکی که با آب و نمک بیدار می‌شود — و سسی گرم از بادنجان رومی با لپه. سفید خنک زیر سرخ گرم: منتو هر دو را می‌پوشد.',
            ps: 'بخار شوې بقچې دوه ځله ښکلې کېږي: هوږه لرونکې مستې — په پخوانیو پخلنځیو کې له قروت، وچې مستې چې په اوبو او مالګې بېرته ژوندۍ کېږي — او یو ګرم ساس له رومیانو سره له دال سره. یخ سپین تر ګرم سور لاندې: منتو دواړه اغوندي.',
          },
          {
            en: 'Mantu is celebration food — made when there is time, help and someone to honour. Nobody folds a hundred parcels for an ordinary Tuesday.',
            fa: 'منتو خوراک جشن است — ساخته می‌شود وقتی وقت هست، کمک هست و کسی هست که گرامی داشته شود. هیچ‌کس برای یک سه‌شنبهٔ معمولی صد بسته نمی‌پیچد.',
            ps: 'منتو د جشن خواړه دي — جوړېږي کله چې وخت وي، مرسته وي او یو څوک وي چې درناوی یې وشي. هیڅوک د یوې عادي سه‌شنبې لپاره سل بقچې نه تاوي.',
          },
        ],
      },
      {
        heading: { en: 'Aushak, the green sister', fa: 'آشک، خواهر سبز', ps: 'اشک، شنه خور' },
        body: [
          {
            en: 'Mantu has a sister: aushak. The same thin dough trades its meat for a green filling, and where mantu steams, aushak is boiled — then dressed in the same garlic yoghurt. Two dumplings, one table, opposite tempers: the meat one for feasts, the green one for spring.',
            fa: 'منتو خواهری دارد: آشک. همان خمیر نازک گوشتش را با پرکردنی سبز عوض می‌کند، و جایی که منتو بخارپز می‌شود، آشک جوشانده می‌شود — سپس با همان ماست سیردار آراسته می‌شود. دو خمیربسته، یک سفره، دو خوی مخالف: گوشتی برای جشن‌ها، سبز برای بهار.',
            ps: 'منتو یوه خور لري: اشک. هماغه نرۍ ډوډۍ خپله غوښه په یوه شنه ډکولو بدلوي، او هلته چې منتو بخارېږي، اشک اېشول کېږي — بیا په هماغو هوږه لرونکو مستو ښکلی کېږي. دوې بقچې ډوډۍ، یو دسترخوان، دوه مخالف خویونه: غوښینه د جشنونو لپاره، شنه د پسرلي لپاره.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Mantu are steamed, never boiled — thin dough parcels of minced meat and onion.', fa: 'منتو بخارپز می‌شود، هرگز جوشانده نه — بسته‌های خمیر نازک با گوشت چرخ‌کرده و پیاز.', ps: 'منتو بخارېږي، هېڅکله نه اېشېږي — د نرۍ ډوډۍ بقچې له میدې غوښې او پیازو سره.' },
        source: 'Wikipedia — Manti (food)',
      },
      {
        text: { en: 'The classic dressings are garlic yoghurt and a tomato sauce with split peas.', fa: 'آرایه‌های کلاسیک آن ماست سیر‌دار و سس بادنجان رومی با لپه است.', ps: 'کلاسیکې ښکلاوې یې هوږه لرونکې مستې او له رومیانو جوړ ساس له دال سره دي.' },
        source: 'Wikipedia — Manti (food)',
      },
      {
        text: { en: 'In older kitchens the yoghurt sauce began as qoroot — dried yoghurt brought back with water and salt.', fa: 'در آشپزخانه‌های کهن سس ماست از قروت آغاز می‌شد — ماست خشکی که با آب و نمک بازمی‌گشت.', ps: 'په پخوانیو پخلنځیو کې د مستو ساس له قروت پیلېده — وچې مستې چې په اوبو او مالګې بېرته راګرځېدې.' },
        source: 'Afghan kitchen tradition',
      },
    ],
    sources: [
      { label: 'Wikipedia — Manti (food)', url: 'https://en.wikipedia.org/wiki/Manti_(food)' },
    ],
    credits: [
      'Hero photograph: Grueslayer — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Kent Wang — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['qabuli-palaw', 'the-chaikhana', 'kandahar-pomegranates'],
  },
  {
    slug: 'kandahar-pomegranates',
    sections: [
      {
        heading: { en: 'The fruit began here', fa: 'میوه از اینجا آغاز شد', ps: 'مېوه له همدې ځایه پیل شوه' },
        body: [
          {
            en: 'Some leading botanists believe Afghanistan is the cradle of the world’s pomegranate growing — the place the fruit’s long cultivation began. The country is said to hold more pomegranate varieties than anywhere else on Earth.',
            fa: 'برخی گیاه‌شناسان پیشرو باور دارند افغانستان گهوارهٔ پرورش انار جهان است — جایی که کشت دیرینهٔ این میوه آغاز شد. گفته می‌شود این کشور بیش از هر جای دیگر زمین گونه‌های انار دارد.',
            ps: 'ځینې مخکښ نباتپوهان باور لري چې افغانستان د نړۍ د انارو روزنې زانګو ده — هغه ځای چې د دې مېوې اوږده کرنه پیل شوه. ویل کېږي چې دا هېواد تر ځمکې هر بل ځای ډېر ډولونه انار لري.',
          },
          {
            en: 'If that is so, every pomegranate in every market on Earth is, at root, an Afghan emigrant.',
            fa: 'اگر چنین باشد، هر اناری در هر بازاری بر زمین، در ریشه، مهاجری افغان است.',
            ps: 'که داسې وي، هر انار په ځمکه هر بازار کې، په ریښه کې، یو افغان مهاجر دی.',
          },
        ],
        image: {
          src: worldMedia('kandahar-pomegranates/s1.webp'),
          credit: P('USAID Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_pomegranate_processing.jpg'),
          caption: {
            en: 'Grading the harvest — pomegranates sorted for market, most of them bound abroad.',
            fa: 'درجه‌بندی برداشت — انارها برای بازار جدا می‌شوند، بیشترشان راهی بیرون از کشور.',
            ps: 'د حاصلاتو درجه بندي — انار بازار ته جلا کېږي، ډېری یې له هېواده بهر ځي.',
          },
        },
      },
      {
        heading: { en: 'Kandahar’s rubies', fa: 'یاقوت‌های قندهار', ps: 'د کندهار یاقوتونه' },
        body: [
          {
            en: 'The famous ground is Kandahar province, with some 15,000 hectares under pomegranate. Its named treasure is the Kandahari — jumbo, ruby-red, the fruit other countries ask for by name. Beside it grows the Badana, a seedless variety: all juice, no crunch.',
            fa: 'سرزمین نامدار ولایت قندهار است، با نزدیک ۱۵٬۰۰۰ هکتار زیر کشت انار. گنج نامدارش «قندهاری» است — درشت، یاقوت‌سرخ، میوه‌ای که کشورهای دیگر به نام می‌خواهندش. کنارش «بدانه» می‌روید، گونه‌ای بی‌دانه: همه آب، بی‌خش‌خش.',
            ps: 'نامتو ځمکه کندهار ولایت دی، چې شاوخوا ۱۵٬۰۰۰ هکتاره ځمکه تر انارو لاندې لري. نوموتی خزانه یې «کندهاري» دی — لوی، یاقوتي سور، هغه مېوه چې نور هېوادونه یې په نوم غواړي. تر څنګ یې «بدانه» راټوکېږي، یو بې دانې ډول: ټول اوبه، بې کرنچ.',
          },
          {
            en: 'The harvest runs from the end of September into November — orchards in the Arghandab valley turning red in rows, crates stacking at the roadside, the autumn air smelling faintly of juice and dust.',
            fa: 'برداشت از پایان سپتمبر تا نومبر می‌رود — باغ‌های درهٔ ارغنداب ردیف‌ردیف سرخ می‌شوند، صندوق‌ها کنار جاده چیده می‌شوند، و هوای پاییز بوی خفیف آب‌میوه و خاک می‌دهد.',
            ps: 'حاصلات د سپتمبر له پای څخه تر نوامبر پورې ځي — د ارغنداب درې باغونه په قطارونو کې سره کېږي، صندوقونه د سړک غاړې ته انبارېږي، او د مني هوا د جوسو او خاورو لږ بوی لري.',
          },
        ],
      },
      {
        heading: { en: 'Fifty thousand tons', fa: 'پنجاه هزار تن', ps: 'پنځوس زره ټنه' },
        body: [
          {
            en: 'In 2009 Afghanistan exported some 50,000 tons of pomegranates. The fruit that began here now flies out by the crate to Gulf and South Asian markets — and at home it is squeezed at juice stalls, scattered over palaw, and opened at the autumn table like a box of garnets.',
            fa: 'در ۲۰۰۹ افغانستان نزدیک ۵۰٬۰۰۰ تن انار صادر کرد. میوه‌ای که از اینجا آغاز شد اکنون صندوق‌صندوق به بازارهای خلیج و جنوب آسیا پرواز می‌کند — و در خانه در دکه‌های آب‌میوه فشرده می‌شود، بر پلو پاشیده می‌شود، و سر سفرهٔ پاییز چون جعبه‌ای از لعل باز می‌شود.',
            ps: 'په ۲۰۰۹ کې افغانستان شاوخوا ۵۰٬۰۰۰ ټنه انار صادر کړل. هغه مېوه چې له همدې ځایه پیل شوه اوس صندوق په صندوق د خلیج او سویلي اسیا بازارونو ته الوزي — او په کور کې د جوسو په دوکانونو کې نچوړل کېږي، پر پلاو شیندل کېږي، او د مني پر دسترخوان د یاقوتو د صندوق په څېر پرانستل کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Leading botanists believe Afghanistan is the cradle of world pomegranate production, with more varieties than anywhere else.', fa: 'گیاه‌شناسان پیشرو باور دارند افغانستان گهوارهٔ تولید انار جهان است، با گونه‌هایی بیش از هر جای دیگر.', ps: 'مخکښ نباتپوهان باور لري چې افغانستان د نړۍ د انارو تولید زانګو ده، تر هر بل ځای ډېر ډولونه لري.' },
        source: 'Wikipedia — Pomegranate production in Afghanistan',
      },
      {
        text: { en: 'Kandahar province holds some 15,000 hectares of pomegranates; the jumbo ruby Kandahari and the seedless Badana are its named varieties.', fa: 'ولایت قندهار نزدیک ۱۵٬۰۰۰ هکتار انار دارد؛ قندهاری درشت یاقوتی و بدانهٔ بی‌دانه گونه‌های نامدارش‌اند.', ps: 'کندهار ولایت شاوخوا ۱۵٬۰۰۰ هکتاره انار لري؛ لوی یاقوتي کندهاري او بې دانې بدانه یې نوموتي ډولونه دي.' },
        source: 'Wikipedia — Pomegranate production in Afghanistan',
      },
      {
        text: { en: 'The harvest runs from late September to November; in 2009 the country exported some 50,000 tons.', fa: 'برداشت از اواخر سپتمبر تا نومبر است؛ در ۲۰۰۹ کشور نزدیک ۵۰٬۰۰۰ تن صادر کرد.', ps: 'حاصلات د سپتمبر له وروستیو تر نوامبر پورې دي؛ په ۲۰۰۹ کې هېواد شاوخوا ۵۰٬۰۰۰ ټنه صادر کړل.' },
        source: 'Wikipedia — Pomegranate production in Afghanistan',
      },
    ],
    sources: [
      { label: 'Wikipedia — Pomegranate production in Afghanistan', url: 'https://en.wikipedia.org/wiki/Pomegranate_production_in_Afghanistan' },
    ],
    credits: [
      'Hero photograph: pomegranates in Kandahar — public domain (via USAID Afghanistan) — via Wikimedia Commons.',
      'Section photograph: USAID Afghanistan — public domain — via Wikimedia Commons.',
    ],
    related: ['herat-saffron', 'qabuli-palaw', 'the-chaikhana'],
  },
  {
    slug: 'the-chaikhana',
    sections: [
      {
        heading: { en: 'The road’s guest house', fa: 'مهمان‌خانهٔ جاده', ps: 'د سړک د ناستې خونه' },
        body: [
          {
            en: 'Every bazaar and bus stop in Afghanistan keeps a chaikhana — a tea house where the samovar never cools. Drivers, merchants, travellers and idlers take the same low benches; news arrives with the trucks and leaves with the tea.',
            fa: 'هر بازار و ایستگاه اتوبوسی در افغانستان چایخانه‌ای دارد — خانهٔ چایی که سماورش هرگز سرد نمی‌شود. رانندگان، بازرگانان، مسافران و بیکاران بر همان نیمکت‌های کوتاه می‌نشینند؛ خبر با کامیون‌ها می‌رسد و با چای می‌رود.',
            ps: 'په افغانستان کې هر بازار او د بس تمځای یوه چایخانه لري — د چای کور چې سماوار یې هېڅکله نه سړېږي. موټرچلوونکي، سوداګر، مسافر او وزګار پر هماغو ټیټو چوکیو کېني؛ خبر له ټرکونو سره راځي او له چای سره ځي.',
          },
          {
            en: 'A chaikhana sells almost nothing but tea, and gives away almost everything else: warmth, floor space, the day’s prices, the state of the road ahead. It is the country’s oldest information network, poured in glass cups.',
            fa: 'چایخانه تقریباً هیچ نمی‌فروشد جز چای، و تقریباً هر چیز دیگر را رایگان می‌دهد: گرما، جای نشستن، نرخ‌های روز، حال جادهٔ پیش رو. کهن‌ترین شبکهٔ اطلاع‌رسانی کشور است، ریخته در استکان‌های شیشه‌ای.',
            ps: 'چایخانه نږدې هیڅ نه پلوري پرته له چای، او نږدې هر بل څه وړیا ورکوي: تودوخه، د ناستې ځای، د ورځې نرخونه، د مخکې سړک حال. دا د هېواد تر ټولو لرغونی معلوماتي جال دی، په شیشه‌یي پیالو کې اچول شوی.',
          },
        ],
        image: {
          src: worldMedia('the-chaikhana/s1.webp'),
          credit: P('Peretz Partensky', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Milk_bar_in_Afghanistan.jpg'),
          caption: {
            en: 'At the counter of a chaikhana — tea, all day, for everyone.',
            fa: 'پای پیشخوان چایخانه — چای، تمام روز، برای همه.',
            ps: 'د چایخانې کاونټر ته — چای، ټوله ورځ، د ټولو لپاره.',
          },
        },
      },
      {
        heading: { en: 'Green in the morning', fa: 'سبز در صبح', ps: 'په سهار کې شین' },
        body: [
          {
            en: 'The everyday teas are two: green tea, often perfumed with cardamom, and black tea — poured strong, sweetened hard, and refilled without ceremony. In Afghanistan, everyday tea is not usually drunk with milk; the pot simply never leaves the table.',
            fa: 'چای‌های روزمره دوتاست: چای سبز، اغلب معطر با هل، و چای سیاه — پررنگ ریخته، سخت شیرین‌شده، و بی‌تشریفات دوباره پرشده. در افغانستان چای روزمره معمولاً با شیر خورده نمی‌شود؛ قوری ساده از روی سفره نمی‌رود.',
            ps: 'ورځني چای دوه دي: شین چای، اکثر په هل سره خوشبویه، او تور چای — کلک اچول شوی، سخت خوږ شوی، او بې تشریفاتو بېرته ډکېږي. په افغانستان کې ورځنی چای معمولاً په شیدو نه څښل کېږي؛ چایجوش په ساده ډول له دسترخوانه نه ځي.',
          },
        ],
      },
      {
        heading: { en: 'The pink tea of weddings', fa: 'چای صورتی عروسی‌ها', ps: 'د ودونو ګلآبی چای' },
        body: [
          {
            en: 'For weddings and engagements there is another tea entirely: qymaq chai, Afghanistan’s sheer chai. Green tea is boiled hard with a pinch of bicarbonate of soda and beaten with air until it turns deep red; milk is added, and the pot blooms rose-pink.',
            fa: 'برای عروسی‌ها و نامزدی‌ها چای دیگری هست: قیماق‌چای، شیرچای افغانستان. چای سبز با نوک قاشقی جوش شیرین سخت جوشانده و با هوا زده می‌شود تا سرخ ژرف شود؛ شیر افزوده می‌شود و قوری گلگون می‌شکوفد.',
            ps: 'د ودونو او کوژدنو لپاره بیخي بل چای شته: قیماق چای، د افغانستان شیر چای. شین چای په یوه چټکي سوډا سره سخت اېشول کېږي او په هوا وهل کېږي تر څو چې ژور سور شي؛ شیدې ور اضافه کېږي او چایجوش ګلآبی غوړېږي.',
          },
          {
            en: 'Cardamom perfumes it, and on top floats a spoon of qymaq — thick clotted cream. Afghan families compare the colour to dawn light on the mountains, and the cream to the snow on their peaks: a cup of the country’s own landscape, served to honoured guests.',
            fa: 'هل معطرش می‌کند و بر رویش قاشقی قیماق شناور است — خامهٔ غلیظ بسته. خانواده‌های افغان رنگش را به نور سپیده بر کوه‌ها تشبیه می‌کنند و خامه را به برف قله‌ها: پیاله‌ای از چشم‌انداز خود کشور، پیشکش مهمانان گرامی.',
            ps: 'هل یې خوشبویوي، او پر سر یې یوه قاشوغه قیماق لامبو وهي — غلیظ کلټ شوی کریم. افغان کورنۍ یې رنګ پر غرونو د سپېدو رڼا ته ورته بولي، او کریم یې د څوکو واورې ته: د هېواد د خپلې منظرې یوه پیاله، ګرانو مېلمنو ته وړاندې شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Qymaq chai turns pink by chemistry: green tea boiled with bicarbonate turns deep red, and milk blooms it rose.', fa: 'قیماق‌چای با شیمی صورتی می‌شود: چای سبزی که با جوش شیرین جوشیده سرخ ژرف می‌شود و شیر آن را گلگون می‌کند.', ps: 'قیماق چای په کیمیا ګلآبی کېږي: شین چای چې په سوډا اېشېدلی ژور سور کېږي او شیدې یې ګلآبی کوي.' },
        source: 'Wikipedia — Noon chai; Afghan Culture Unveiled',
      },
      {
        text: { en: 'Sheer chai is a formal-occasion tea — weddings and engagements — not an everyday drink.', fa: 'شیرچای چای مجالس رسمی است — عروسی‌ها و نامزدی‌ها — نه نوشیدنی روزمره.', ps: 'شیر چای د رسمي مراسمو چای دی — ودونه او کوژدنې — نه ورځنی څښاک.' },
        source: 'Afghan Culture Unveiled — sheer chai',
      },
      {
        text: { en: 'Everyday Afghan tea is green or black, and is not usually taken with milk.', fa: 'چای روزمرهٔ افغان سبز یا سیاه است و معمولاً با شیر خورده نمی‌شود.', ps: 'ورځنی افغان چای شین یا تور دی، او معمولاً په شیدو نه څښل کېږي.' },
        source: 'Afghan Culture Unveiled — sheer chai',
      },
    ],
    sources: [
      { label: 'Afghan Culture Unveiled — Sheer Chai (Qymaq Chai)', url: 'https://www.afghancultureunveiled.com' },
      { label: 'Wikipedia — Noon chai', url: 'https://en.wikipedia.org/wiki/Noon_chai' },
    ],
    credits: [
      'Hero photograph: wilford peloquin — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Peretz Partensky — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['qabuli-palaw', 'mantu', 'kandahar-pomegranates'],
  },
// Wave 3 — Hands bodies (appended to HANDS_STORIES by assemble_wave3.py).
  {
    slug: 'the-oxus-treasure',
    sections: [
      {
        heading: { en: 'Gold by the river', fa: 'طلا کنار رود', ps: 'د سیند تر څنګ سره زر' },
        body: [
          {
            en: 'Some time around 1877–1880, near the great river the Greeks called the Oxus and Afghans call the Amu Darya, a hoard of ancient gold and silver came out of the ground: about 180 objects — armlets, plaques, vessels, a model chariot. The British Museum’s own technical bulletin calls it “the most important surviving assemblage of Achaemenid metalwork in gold and silver”.',
            fa: 'جایی در حدود ۱۸۷۷–۱۸۸۰، نزدیک رود بزرگی که یونانیان اکوسوس و افغان‌ها آمودریا می‌نامندش، گنجینه‌ای از طلا و نقرهٔ باستانی از خاک بیرون آمد: نزدیک ۱۸۰ شیء — بازوبندها، لوح‌ها، ظرف‌ها و ارابه‌ای نمونه. بولتن فنی خود موزیم بریتانیا آن را «مهم‌ترین مجموعهٔ بازماندهٔ فلزکاری هخامنشی در طلا و نقره» می‌خواند. جهان آن را گنجینه آمو می‌نامد.',
            ps: 'شاوخوا ۱۸۷۷–۱۸۸۰ کې، هغه لوی سیند ته نږدې چې یونانیانو اکوسوس او افغانان یې آمودریا بولي، د لرغونو سرو او سپینو زرو یوه خزانه له خاورې راووته: شاوخوا ۱۸۰ شیان — بازوبندونه، لوحې، لوښي او یوه نمونه ګاډۍ. د بریتانیا موزیم خپل تخنیکي بولټین هغه «په سرو او سپینو زرو کې د هخامنشي فلزکارۍ تر ټولو مهم پاتې ټولګه» بولي.',
          },
        ],
      },
      {
        heading: { en: 'What the gold shows', fa: 'طلا چه نشان می‌دهد', ps: 'سره زر څه ښيي' },
        body: [
          {
            en: 'The masterpiece is small enough to hold: a gold model chariot, about 19.5 centimetres long, drawn by four horses, carrying a driver and a seated figure in Median dress. Beside it in fame stand the armlets ending in winged griffins — one in the British Museum, its pair in the Victoria and Albert Museum — and 51 thin gold plaques stamped with figures in Persian dress.',
            fa: 'شاهکارش آن‌قدر خورد است که در دست جا می‌شود: ارابه‌ای نمونه از طلا، نزدیک ۱۹٫۵ سانتی‌متر، با چهار اسب و راننده‌ای و نشسته‌ای در جامهٔ مادی. کنارش در آوازه بازوبندهایی ایستاده‌اند با سرهای شیر دال بالدار — یکی در موزیم بریتانیا و جفتش در موزیم ویکتوریا و آلبرت — و ۵۱ لوح نازک طلا با پیکره‌هایی در جامهٔ پارسی.',
            ps: 'شاهکار یې دومره کوچنی دی چې په لاس کې ځایېږي: له سرو زرو یوه نمونه ګاډۍ، شاوخوا ۱۹٫۵ سانتي متره اوږده، په څلورو اسونو کش کېږي، چلوونکی او په مادي جامه کې ناست کس لري. تر څنګ یې په شهرت کې هغه بازوبندونه دي چې په وزر لرونکو ګریفینونو پای ته رسېږي — یو په بریتانیا موزیم او جوړه یې د ویکتوریا او آلبرت په موزیم کې — او ۵۱ نرې د سرو زرو لوحې په فارسي جامه کې په بڼو سره.',
          },
        ],
        image: {
          src: worldMedia('the-oxus-treasure/s1.webp'),
          credit: P('Marie-Lan Nguyen', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Chariot_model_from_the_Oxus_Treasure_1897.12-31.7.jpg'),
          caption: {
            en: 'The gold model chariot, about 19.5 cm long — the treasure’s most famous piece, in the British Museum.',
            fa: 'ارابهٔ نمونهٔ طلا، نزدیک ۱۹٫۵ سانتی‌متر — نام‌آورترین قطعهٔ گنجینه، در موزیم بریتانیا.',
            ps: 'د سرو زرو نمونه ګاډۍ، شاوخوا ۱۹٫۵ سانتي متره — د خزانې تر ټولو مشهوره ټوټه، په بریتانیا موزیم کې.',
          },
        },
      },
      {
        heading: { en: 'A temple’s treasury, not a king’s tomb', fa: 'خزانهٔ معبد، نه گور شاه', ps: 'د معبد خزانه، نه د پاچا قبر' },
        body: [
          {
            en: 'What was it for? John Curtis of the British Museum reads the plaques as votive offerings — gifts pinned up in a temple by worshippers — and the whole hoard as a temple’s accumulated treasury rather than one king’s burial goods. A shrine’s savings, gathered over generations, then hidden or lost by the river.',
            fa: 'برای چه بود؟ جان کرتیس از موزیم بریتانیا لوح‌ها را نذری می‌خواند — هدیه‌هایی که پرستندگان در معبدی آویخته بودند — و کل گنجینه را خزانهٔ انباشتهٔ یک معبد می‌داند، نه کالای گور یک شاه. پس‌انداز یک زیارتگاه، گردآمده در نسل‌ها، سپس کنار رود پنهان‌شده یا گم‌شده.',
            ps: 'د څه لپاره و؟ د بریتانیا موزیم جان کرټس لوحې نذري بولي — هغه ډالۍ چې عبادت کوونکو په معبد کې ځړولې وې — او ټوله خزانه د یوه معبد راټوله شوې خزانه بولي، نه د یوه پاچا د قبر توکي. د یوه زیارت سپما، په نسلونو کې راټوله شوې، بیا د سیند تر څنګ پټه یا ورکه شوې.',
          },
        ],
      },
      {
        heading: { en: 'The findspot with a question mark', fa: 'محل یافتن با علامت سؤال', ps: 'د موندنې ځای له پوښتنې نښې سره' },
        body: [
          {
            en: 'Where exactly was it found? Here this page prints the dispute, not a tidy answer. The British Museum catalogues the great armlet’s findspot as “Takht-i Kuwad (?)” — with the museum’s own question mark — while its technical bulletin describes the discovery area more loosely, near Kobadian, in today’s Tajikistan, close to where the Vakhsh meets the Oxus. Both wordings are the museum’s. The ground itself has never confirmed either.',
            fa: 'دقیقاً کجا یافته شد؟ اینجا این صفحه اختلاف را چاپ می‌کند، نه پاسخی آراسته را. موزیم بریتانیا محل یافتن بازوبند بزرگ را «تختِ کواد (؟)» ثبت کرده است — با علامت سؤال خود موزیم — در حالی که بولتن فنی‌اش ناحیهٔ کشف را گشاده‌تر وصف می‌کند، نزدیک قبادیان در تاجیکستان امروزی، جایی که وخش به آمو می‌پیوندد. هر دو عبارت از آنِ موزیم است. خود زمین هیچ‌یک را تأیید نکرده است.',
            ps: 'دقیقاً چېرته وموندل شو؟ دلته دا پاڼه اختلاف چاپوي، نه سمبال شوی ځواب. بریتانیا موزیم د لوی بازوبند ځای «تخت کواد (؟)» ثبت کړی — د موزیم په خپله پوښتنې نښه — خو تخنیکي بولټن یې د موندنې سیمه پراخه بیانوي، د ننني تاجکستان قبادیان ته نږدې، هلته چې وخش له آمو سره ګډېږي. دواړه وینا د موزیم دي. خپلې ځمکې هېڅ یو نه دی تایید کړی.',
          },
        ],
      },
      {
        heading: { en: 'The journey out', fa: 'سفر بیرون‌شدن', ps: 'بهر ته سفر' },
        body: [
          {
            en: 'The museum’s account tells of the treasure being carried toward India by merchants, robbed on the Kabul–Peshawar road, and rescued by a British officer, Captain Burton, who bought it back from the robbers. In 1897 the great collector Augustus Wollaston Franks bequeathed it to the British Museum — the bequest that fixed its modern home.',
            fa: 'روایت موزیم از گنجینه‌ای می‌گوید که بازرگانان به سوی هند می‌بردندش، در راه کابل‌پیشاور دزدیده شد و افسری بریتانیایی، کپتن برتن، نجاتش داد و از دزدان بازخریدش کرد. در ۱۸۹۷ گردآورندهٔ بزرگ، اگستوس ولاستون فرانکس، آن را به موزیم بریتانیا بخشید — بخششی که خانهٔ امروزی‌اش را ثابت کرد.',
            ps: 'د موزیم روایت له هغې خزانې وايي چې سوداګرو هند ته وړله، د کابل  پېښور په لاره ولوټل شوه او یوه بریتانوي افسر، کپټن برټن، وژغورله او له لوټمارو یې بېرته واخیسته. په ۱۸۹۷ کې لوی راټولوونکي اګسټس ولاسټن فرانکس هغه بریتانیا موزیم ته وبخښله — هغه بښنه چې نننی کور یې وټاکه.',
          },
        ],
      },
      {
        heading: { en: 'The argument', fa: 'بحث', ps: 'بحث' },
        body: [
          {
            en: 'Is all of it genuine, and is it one hoard at all? In 2003 the scholar Oscar White Muscarella challenged parts of the treasure’s story; Curtis answered in 2004, and the field’s working consensus still treats the group as Achaemenid-period goldwork of the 5th–4th centuries BC. This page prints the argument as an argument: the gold is real, the gold is old — and its biography is still being fought over, in print, by name.',
            fa: 'آیا همه‌اش اصل است و آیا اصلاً یک گنجینه است؟ در ۲۰۰۳ پژوهشگر اسکار وایت موسکارلا بخش‌هایی از داستان گنجینه را به چالش کشید؛ کرتیس در ۲۰۰۴ پاسخ داد و اجماع کاری این رشته هنوز گروه را زرگری هخامنشی سده‌های پنجم و چهارم پیش از میلاد می‌داند. این صفحه بحث را چون بحث چاپ می‌کند: طلا واقعی است، طلا کهن است — و زندگینامه‌اش هنوز در چاپ، با نام و نشان، بر سرش دعواست.',
            ps: 'ایا ټول اصلي دی او ایا په رښتیا یوه خزانه ده؟ په ۲۰۰۳ کې څېړونکي اسکار وایټ موسکاریلا د خزانې د کیسې برخې وننګولې؛ کرټس په ۲۰۰۴ کې ځواب ورکړ او د دې برخې کاري اجماع لا هم ټولګه له میلاد مخکې د پنځمې او څلورمې پېړۍ هخامنشي زرګري بولي. دا پاڼه بحث د بحث په توګه چاپوي: سره زر رښتیني دي، سره زر زاړه دي — او ژوندلیک یې لا هم په چاپ کې، په نومونو، جګړه پرې کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Oxus Treasure is a group of about 180 gold and silver objects, dated by the British Museum to the 5th–4th centuries BC.',
          fa: 'گنجینهٔ آمو گروهی نزدیک ۱۸۰ شیء طلا و نقره است که موزیم بریتانیا آن را به سده‌های پنجم و چهارم پیش از میلاد تاریخ می‌دهد.',
          ps: 'د آمو خزانه شاوخوا ۱۸۰ د سرو او سپینو زرو شیانو ټولګه ده چې بریتانیا موزیم یې له میلاد مخکې پنځمې او څلورمې پېړۍ ته نېټه ورکوي.',
        },
        source: 'British Museum Technical Research Bulletin (2010)',
      },
      {
        text: {
          en: 'The British Museum catalogues the great griffin armlet’s findspot as “Takht-i Kuwad (?)” — question mark included.',
          fa: 'موزیم بریتانیا محل یافتن بازوبند بزرگ گریفین‌دار را «تختِ کواد (؟)» ثبت کرده است — با علامت سؤالش.',
          ps: 'بریتانیا موزیم د لوی ګریفین بازوبند ځای «تخت کواد (؟)» ثبت کړی — له پوښتنې نښې سره.',
        },
        source: 'British Museum Collections Online, object 1897.12-31.116',
      },
      {
        text: {
          en: 'The treasure reached the British Museum through the 1897 bequest of Augustus Wollaston Franks.',
          fa: 'گنجینه از راه بخشش ۱۸۹۷ اگستوس ولاستون فرانکس به موزیم بریتانیا رسید.',
          ps: 'خزانه د اګسټس ولاسټن فرانکس د ۱۸۹۷ کال په بښنه بریتانیا موزیم ته ورسېده.',
        },
        source: 'British Museum',
      },
    ],
    sources: [
      { label: 'British Museum Technical Research Bulletin (2010) — The Oxus Treasure' },
      { label: 'British Museum Collections Online — the Oxus Treasure objects' },
      { label: 'John Curtis (2004) — The Oxus Treasure in the British Museum' },
    ],
    credits: ['Marie-Lan Nguyen, Public domain, via Wikimedia Commons'],
    related: ['tillya-tepe', 'the-achaemenid-satrapies', 'begram'],
  },
  {
    slug: 'gandharan-art',
    sections: [
      {
        heading: { en: 'One art world, a modern border', fa: 'یک جهان هنر، یک مرز امروزی', ps: 'د هنر یوه نړۍ، یوه نننۍ پوله' },
        body: [
          {
            en: 'Gandhara was never a province on a modern map. It was a cultural world straddling today’s border — eastern Afghanistan and the Peshawar vale — where the roads from India, Iran and Central Asia crossed, and where, under the Kushans, Buddhist art found one of its great workshops.',
            fa: 'گندهارا هرگز ولایتی بر نقشهٔ امروزی نبود. جهانی فرهنگی بود پهن‌شده بر مرز امروز — افغانستان شرقی و درهٔ پیشاور — جایی که راه‌های هند، ایران و آسیای میانه به هم می‌رسیدند و هنر بودایی در عصر کوشانی یکی از کارگاه‌های بزرگش را یافت.',
            ps: 'ګندهارا هېڅکله پر نننۍ نقشه ولایت نه و. هغه کلتوري نړۍ وه چې پر نننۍ پوله غځېدلې وه — ختیځ افغانستان او د پېښور دره — هلته چې د هند، ایران او منځنۍ آسیا لارې سره ګډېدې او بودایي هنر د کوشانیانو په دور کې خپل یو لوی کارځای وموند.',
          },
        ],
      },
      {
        heading: { en: 'Stone first, then clay', fa: 'نخست سنگ، سپس گل', ps: 'لومړی ډبره، بیا خاوره' },
        body: [
          {
            en: 'The early Gandharan sculptors carved in grey schist, a stone that takes a chisel like wood. Later workshops turned to stucco — plaster modelled by hand over a core — which worked faster and let faces soften into something startling: portraits that seem to breathe.',
            fa: 'پیکرتراشان نخستین گندهارا در شیست خاکستری می‌تراشیدند، سنگی که تیشه را چون چوب می‌پذیرد. کارگاه‌های پسین به گچ روی آوردند — گچبری‌ای با دست بر مغزی ساخته‌شده — که تندتر کار می‌کرد و می‌گذاشت چهره‌ها به چیزی شگفت نرم شوند: پرتره‌هایی که گویی نفس می‌کشند.',
            ps: 'د ګندهارا لومړیو مجسمه جوړونکو په خړ شیست کې تراشل، هغه ډبره چې ټېشه لکه لرګی مني. وروستیو کارځایونو ګچ ته مخه کړه — په لاس پر مغز جوړ شوی ګچ — چې ګړندی کار یې کاوه او مخونو ته یې اجازه ورکړه چې په حیرانوونکي ډول نرم شي: داسې انځورونه چې ګواکې ساه اخلي.',
          },
        ],
      },
      {
        heading: { en: 'Hadda', fa: 'هده', ps: 'هده' },
        body: [
          {
            en: 'South of Jalalabad stood Hadda, a city of monasteries whose stucco heads are the most lifelike sculpture of the ancient Afghan world: monks and devotees with individual faces, eyelids lowered, each one a person. The head on this page — a monk of the 3rd–5th century, now in the British Museum — is Hadda’s handwriting.',
            fa: 'در جنوب جلال‌آباد هده ایستاده بود، شهری از صومعه‌ها که سرهای گچی‌اش زنده‌نما ترین پیکره‌های جهان باستانی افغانستان‌اند: راهبان و نیایشگرانی با چهره‌های جداگانه، پلک‌های فرودآمده، هر یک یک انسان. سری که در این صفحه است — راهبی از سدهٔ سوم تا پنجم، اکنون در موزیم بریتانیا — دست‌خط هده است.',
            ps: 'د جلال آباد جنوب ته هده ولاړه وه، د خانقاوو ښار چې ګچي سرونه یې د لرغوني افغان نړۍ تر ټولو ژوندي مجسمې دي: راهبان او عبادت کوونکي په جلا مخونو، ښکته سترګو، هر یو یو انسان. هغه سر چې په دې پاڼه کې دی — له درېیمې تر پنځمې پېړۍ راهب، اوس په بریتانیا موزیم کې — د هدې لاس لیک دی.',
          },
        ],
      },
      {
        heading: { en: 'The Met’s witnesses', fa: 'شاهدان موزیم مت', ps: 'د مېټ شاهدان' },
        body: [
          {
            en: 'In New York, the Metropolitan Museum keeps Gandhara’s Afghan half in objects: a stucco Head of Buddha of the 5th–6th century, 19.1 centimetres high and probably from Hadda; a schist Buddha preaching in a palace; and a great lunette carved with scenes of the Buddha’s life, which the museum calls one of only two complete examples known.',
            fa: 'در نیویورک، موزیم متروپولیتن نیمهٔ افغان گندهارا را در اشیا نگه می‌دارد: سری گچی از بودا از سدهٔ پنجم‌ششم، ۱۹٫۱ سانتی‌متر بلندا و احتمالاً از هده؛ بودایی از شیست در کاخی موعظه‌کنان؛ و هلالی بزرگی تراشیده با صحنه‌هایی از زندگی بودا که موزیم آن را یکی از تنها دو نمونهٔ کامل شناخته‌شده می‌خواند.',
            ps: 'په نیویارک کې، مېټروپولیټن موزیم د ګندهارا افغان نیمایي په شیانو کې ساتي: د بودا ګچي سر له پنځمې  شپږمې پېړۍ، ۱۹٫۱ سانتي متره لوړ او شاید له هدې څخه؛ په ماڼۍ کې وعظ کوونکی بودا له شیست څخه؛ او لویه تراشل شوې هلالي ډبره د بودا د ژوند په صحنو سره چې موزیم یې د یوازې دوو پېژندل شویو بشپړو نمونو څخه یو بولي.',
          },
        ],
      },
      {
        heading: { en: 'Destruction and diaspora', fa: 'ویرانی و پراکندگی', ps: 'ویجاړتیا او خپرېدنه' },
        body: [
          {
            en: 'Hadda’s monasteries were destroyed in the fighting of the late 1980s, and Gandhara’s art is now a diaspora: Kabul’s National Museum, the British Museum, the Met, the Guimet. What war scattered, catalogues slowly reassemble — object by object, photograph by photograph.',
            fa: 'صومعه‌های هده در جنگ‌های اواخر دههٔ ۱۹۸۰ ویران شدند و هنر گندهارا امروز پراکنده است: موزیم ملی کابل، موزیم بریتانیا، مت، گیمه. آنچه را جنگ پراکند، فهرست‌ها آهسته بازمی‌سازند — شیء به شیء، عکس به عکس.',
            ps: 'د هدې خانقاوې د ۱۹۸۰ کلونو په وروستیو کې په جګړو کې ویجاړې شوې او د ګندهارا هنر نن خپور دی: د کابل ملي موزیم، بریتانیا موزیم، مېټ، ګیمه. هغه چې جګړې خپاره کړل، لړلیکونه یې ورو ورو بېرته راټولوي — شی په شی، عکس په عکس.',
          },
        ],
      },
      {
        heading: { en: 'Among the first faces', fa: 'از نخستین چهره‌ها', ps: 'له لومړیو مخونو څخه' },
        body: [
          {
            en: 'Gandhara is often called the first art to give the Buddha a human face. The honest version is narrower and stronger: its sculptors were among the first, and whether Gandhara or Mathura in India came first is still debated by specialists. What no one debates is the result — a Buddha with a face like a living man, looking out from Afghan stone and stucco at the whole of Asia.',
            fa: 'گندهارا را اغلب نخستین هنری می‌خوانند که به بودا چهرهٔ انسانی داد. روایت صادقانه باریک‌تر و نیرومندتر است: پیکرتراشانش از نخستینان بودند و اینکه گندهارا پیش بود یا ماتورا در هند، هنوز میان متخصصان بحث است. آنچه هیچ‌کس بر سرش بحث ندارد نتیجه است — بودایی با چهره‌ای چون مردی زنده، از سنگ و گچ افغانستان به سراسر آسیا نگران.',
            ps: 'ګندهارا ډېر ځله لومړی هنر بلل کېږي چې بودا ته یې انساني مخ ورکړ. رښتینی روایت نری او ځواکمن دی: مجسمه جوړونکي یې له لومړیو څخه وو او دا چې ګندهارا مخکې وه که په هند کې ماتورا، لا هم د متخصصانو ترمنځ بحث دی. هغه چې هېڅوک پرې بحث نه کوي پایله ده — بودا د ژوندي سړي په څېر مخ سره، د افغانستان له ډبرې او ګچ څخه ټولې آسیا ته ګوري.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Metropolitan Museum’s stucco Head of Buddha, dated to the 5th–6th century and probably from Hadda, is 19.1 cm high.',
          fa: 'سر گچی بودا در موزیم متروپولیتن، تاریخ‌خورده به سدهٔ پنجم‌ششم و احتمالاً از هده، ۱۹٫۱ سانتی‌متر بلندا دارد.',
          ps: 'په مېټروپولیټن موزیم کې د بودا ګچي سر، پنځمې  شپږمې پېړۍ ته نېټه ورکړل شوی او شاید له هدې څخه، ۱۹٫۱ سانتي متره لوړ دی.',
        },
        source: 'The Metropolitan Museum of Art, object 30.32.5',
      },
      {
        text: {
          en: 'The Met describes its Gandharan lunette with scenes of the Buddha’s life as one of only two complete examples known.',
          fa: 'مت هلال گندهارایی‌اش با صحنه‌هایی از زندگی بودا را یکی از تنها دو نمونهٔ کامل شناخته‌شده وصف می‌کند.',
          ps: 'مېټ خپله ګندهارایي هلالي ډبره د بودا د ژوند په صحنو سره د یوازې دوو پېژندل شویو بشپړو نمونو څخه یو بولي.',
        },
        source: 'The Metropolitan Museum of Art, object 2005.314',
      },
      {
        text: {
          en: 'Hadda’s monasteries were destroyed in the fighting of the late 1980s.',
          fa: 'صومعه‌های هده در جنگ‌های اواخر دههٔ ۱۹۸۰ ویران شدند.',
          ps: 'د هدې خانقاوې د ۱۹۸۰ کلونو په وروستیو کې په جګړو کې ویجاړې شوې.',
        },
        source: 'The Metropolitan Museum of Art — Hadda',
      },
    ],
    sources: [
      { label: 'The Metropolitan Museum of Art — Gandhara collection (objects 30.32.5, 2005.314, 31.82.5)' },
      { label: 'Encyclopaedia Britannica — Gandhara art' },
    ],
    credits: ['SpeakingArch, CC BY-SA 4.0, via Wikimedia Commons'],
    related: ['bamiyan', 'kanishka', 'begram'],
  },
  {
    slug: 'andkhoy',
    sections: [
      {
        heading: { en: 'Where the caravans gathered', fa: 'جایی که کاروان‌ها گرد می‌آمدند', ps: 'هغه ځای چې کاروانونه به راټولېدل' },
        body: [
          {
            en: 'Donald Wilber’s Encyclopaedia Iranica entry fixes Andkhoy on the map with a surveyor’s economy: a town at 330 metres, some 30 kilometres south of the Amu Darya, standing where the farmland gives out at the edge of the Qara Qum desert. That edge was its fortune. Andkhoy was an assembly point — the ground where caravans formed up for the road to Bukhara, and where goods coming down from Bukhara were broken, sorted and sold.',
            fa: 'مدخل دانشنامهٔ ایرانیکای دونالد ویلبر اندخوی را با صرفه‌جویی نقشه‌بردار بر نقشه می‌نشاند: شهری در ۳۳۰ متری، حدود ۳۰ کیلومتر جنوب آمودریا، ایستاده جایی که کشتزار در لبهٔ بیابان قره‌قوم پایان می‌یابد. آن لبه بختش بود. اندخوی نقطهٔ گردهمایی بود — زمینی که کاروان‌ها برای راه بخارا در آن شکل می‌گرفتند و کالاهای فرودآمده از بخارا در آن شکسته، دسته‌بندی و فروخته می‌شد.',
            ps: 'د ډونالډ ویلبر د ایرانیکا ثبت اندخوی د نقشه اخیستونکي په سپما پر نقشه کښېنوي: یو ښار په ۳۳۰ مترو کې، د امو سیند سویل ته شاوخوا ۳۰ کیلومتره، ولاړ هلته چې کرنیزه ځمکه د قره قوم دښتې پر څنډه پای ته رسېږي. هغه څنډه یې بخت و. اندخوی د راټولېدو ځای و — هغه ځمکه چې کاروانونه به د بخارا لارې لپاره په کې جوړېدل، او له بخارا راغلي توکي به په کې ماتېدل، وېشل کېدل او پلورل کېدل.',
          },
        ],
      },
      {
        heading: { en: 'Rugs, skins and silk', fa: 'فرش، پوست و ابریشم', ps: 'غالۍ، پوستکي او ورېښم' },
        body: [
          {
            en: 'The entry names the town’s trade like a merchant’s ledger. Andkhoy was a market for the rugs the Turkmen wove — sold onward as “Bukhara” rugs — and for Karakul skins, wool and hides from the flocks of the northern steppe. It was a minor silk-weaving centre too: not the loom of legend, but working looms, in a town whose wealth walked in on four legs and walked out on camel-back.',
            fa: 'مدخل تجارت شهر را چون دفتری بازرگانی نام می‌برد. اندخوی بازاری بود برای فرش‌هایی که ترکمن‌ها می‌بافتند — که با نام فرش «بخارا» به پیش فروخته می‌شدند — و برای پوست‌های قره‌قل، پشم و چرم از گله‌های استپ شمالی. مرکز خورد بافت ابریشم نیز بود: نه کارگاه افسانه، بلکه کارگاه‌های کاری، در شهری که ثروتش بر چهار پا وارد می‌شد و بر پشت شتر بیرون می‌رفت.',
            ps: 'ثبت د ښار سوداګري د سوداګر د دفتر په څېر نوموي. اندخوی د هغو غالیو بازار و چې ترکمنانو به اوبدلې — چې د «بخارا» غالیو په نوم وړاندې پلورل کېدې — او د قره‌قل پوستکو، وړیو او څرمنو لپاره د شمالي ډاګ له رمو څخه. د ورېښمو اوبدلو کوچنی مرکز هم و: نه د افسانې اوبدنه، بلکې کاري اوبدنځایونه، په یوه ښار کې چې شتمني یې پر څلورو پښو ننوته او د اوښ پر شا وته.',
          },
        ],
      },
      {
        heading: { en: 'The karakul season', fa: 'فصل قره‌قل', ps: 'د قره‌قل موسم' },
        body: [
          {
            en: 'The trade kept a calendar. Wilber records the town’s Karakul plant — where the lamb skins were fleshed, dried and baled for export — working its season from mid-March to mid-June, the spring weeks when the new lambs’ tight-curled pelts were at their most valuable. For those three months Andkhoy smelled of salt and wool and worked at full stretch; then the desert summer closed over the town until the caravans’ year began again.',
            fa: 'تجارت تقویمی نگه می‌داشت. ویلبر کارخانهٔ قره‌قل شهر را ثبت می‌کند — جایی که پوست‌های بره برای صادرات گوشت‌گیری، خشک و عدل‌بندی می‌شد — که فصلش از میانهٔ مارچ تا میانهٔ جون کار می‌کرد، هفته‌های بهاری که پوست‌های تنگ‌فر بره‌های نو ارزشمندترین بودند. آن سه ماه اندخوی بوی نمک و پشم می‌داد و با همهٔ توان کار می‌کرد؛ سپس تابستان بیابان شهر را می‌پوشاند تا سال کاروان‌ها دوباره آغاز شود.',
            ps: 'سوداګرۍ یو کالنی ساته. ویلبر د ښار د قره‌قل کارخانه ثبتوي — چېرته چې د وري پوستکي د صادراتو لپاره غوښه ترې لرې کېده، وچېده او ګنډل کېده — چې موسم یې د مارچ له منځه د جون تر منځه کار کاوه، هغه پسرلني اونۍ چې د نویو وریو تنګ تاو پوستکي تر ټولو ارزښتناک وو. هغه درې میاشتې اندخوی د مالګې او وړیو بوی کاوه او په پوره ځواک یې کار کاوه؛ بیا د دښتې اوړی پر ښار راخور شو ترڅو د کاروانونو کال بیا پیل شي.',
          },
        ],
        image: {
          src: worldMedia('andkhoy/s1.webp'),
          credit: P('OmidGul', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Andkhoy_Mosque.jpg'),
          caption: {
            en: 'Andkhoy’s congregational mosque today — the caravan town Wilber described, still standing at the desert’s edge.',
            fa: 'مسجد جامع اندخوی امروز — شهر کاروانی که ویلبر شرحش داد، هنوز در لبهٔ بیابان برپا.',
            ps: 'نن د اندخوی جامع جومات — هغه کاروان ښار چې ویلبر یې بیان کړی و، لا هم د دښتې پر څنډه ولاړ.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Andkhoy stands at 330 metres, about 30 km from the Amu Darya, at the edge of the Qara Qum desert.', fa: 'اندخوی در ۳۳۰ متری، حدود ۳۰ کیلومتر از آمودریا، در لبهٔ بیابان قره‌قوم ایستاده است.', ps: 'اندخوی په ۳۳۰ مترو کې، له امو سیند څخه شاوخوا ۳۰ کیلومتره، د قره قوم دښتې پر څنډه ولاړ دی.' },
        source: 'Encyclopaedia Iranica, “Andḵūy” (Donald Wilber)',
      },
      {
        text: { en: 'It was a caravan assembly point for Bukhara and a market for Turkmen rugs, Karakul skins, wool and hides.', fa: 'نقطهٔ گردهمایی کاروان‌های بخارا و بازاری برای فرش ترکمن، پوست قره‌قل، پشم و چرم بود.', ps: 'دا د بخارا د کاروانونو د راټولېدو ځای او د ترکمن غالیو، قره‌قل پوستکو، وړیو او څرمنو بازار و.' },
        source: 'Encyclopaedia Iranica, “Andḵūy”',
      },
      {
        text: { en: 'Its Karakul fleshing, drying and baling plant worked a season from mid-March to mid-June.', fa: 'کارخانهٔ گوشت‌گیری، خشک‌کردن و عدل‌بندی قره‌قل آن فصلی از میانهٔ مارچ تا میانهٔ جون کار می‌کرد.', ps: 'د قره‌قل د غوښې لرې کولو، وچولو او ګنډلو کارخانه یې له مارچ منځه تر جون منځه موسم کار کاوه.' },
        source: 'Encyclopaedia Iranica, “Andḵūy”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “Andḵūy” (Donald Wilber)', url: 'https://www.iranicaonline.org/articles/andkuy-a-commercial-town-in-northwestern-afghanistan-3556-north-latitude-and-6508-east-longitude/' },
    ],
    credits: [
      'Hero photograph: Annemarie Schwarzenbach (1939), Swiss National Library, public domain (Wikimedia Commons) — men resting in Andkhoy in 1939',
      'Mosque photograph: OmidGul, CC BY-SA 4.0 (Wikimedia Commons)',
    ],
    related: ['maymana-khanate', 'hairatan', 'parsa-shrine'],
  },
{
    slug: 'nuristan-carved-houses',
    sections: [
      {
        heading: { en: 'Villages that climb', fa: 'روستاهایی که بالا می‌روند', ps: 'هغه کلي چې خېژي' },
        body: [
          {
            en: 'In Nuristan, land flat enough to farm is too precious to build on. So the villages climb: Encyclopaedia Iranica describes them laid out step-like on the steep slopes above the fields, tier over tier of flat roofs, each roof the terrace of the house above. From across the valley a Nuristani village looks less built than grown — a staircase of timber and stone fitted to the mountain.',
            fa: 'در نورستان، زمینی هموار که برای کشت بس باشد گرانبهاتر از آن است که بر آن خانه بسازند. پس روستاها بالا می‌روند: دانشنامهٔ ایرانیکا آن‌ها را پله‌مانند بر دامنه‌های پرشیب بالای کشتزارها وصف می‌کند، ردیف بر ردیف بام‌های هموار، که هر بام تراس خانهٔ بالایی است. از آن سوی دره، روستای نورستانی کمتر ساخته‌شده می‌نماید تا روییده — پلکانی از چوب و سنگ برازندهٔ کوه.',
            ps: 'په نورستان کې، هواره ځمکه چې د کرنې لپاره بس وي تر دې ګرانه ده چې پرې کور جوړ شي. نو کلي خېژي: ایرانیکا هغوی د کرنو د پاسه پر ګړنګو لمنو زینه‌ډوله بیانوي، کتار پر کتار هوار بامونه، چې هر بام د پورته کور چتر دی. د درې له هغې خوا څخه، یو نورستاني کلی لږ جوړ شوی ښکاري او ډېر راټوکېدلی — د لرګیو او ډبرو زینه چې غره ته برابره ده.',
          },
          {
            en: 'The classic house is square and single-roomed, with a cellar beneath and a frame of Himalaya cedar — the deodar of the eastern forests. Iranica notes the frames are bolted together in a scaffold-like construction, a joinery that flexes rather than breaks — well suited, the article observes, to a land of earthquakes.',
            fa: 'خانهٔ کلاسیک چهارگوش و یک‌اتاقه است، با زیرزمینی در زیر و اسکلتی از سرو هیمالیا — دیودار جنگل‌های شرق. ایرانیکا یادآور می‌شود که اسکلت‌ها با ساختاری داربست‌مانند به هم پیچ‌ومهره شده‌اند، نجاری‌ای که به‌جای شکستن خم می‌شود — و چنان‌که مقاله می‌گوید، برازندهٔ سرزمین زلزله‌ها.',
            ps: 'کلاسیک کور څلورګوټی او یوه خونه دی، تر لاندې یوه تهکوي او د همالیا سرو چوکاټ لري — د ختیځو ځنګلونو دیودار. ایرانیکا یادوي چې چوکاټونه په داربست‌ډوله جوړښت کې سره تړل شوي، یوه نجاري چې د ماتېدو پر ځای کږېږي — او لکه څنګه چې مقاله وايي، د زلزلو خاورې ته برابره.',
          },
        ],
        image: {
          src: worldMedia('nuristan-carved-houses/s1.webp'),
          credit: P('U.S. Army', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Village_of_Aranas,_Nuristan_province.jpg'),
          caption: {
            en: 'Aranas village in 2006, photographed on a patrol — a soldier stands in the foreground of a stepped hillside village.',
            fa: 'روستای آراناس در ۲۰۰۶، عکاسی‌شده در یک گشت — سربازی در پیش‌زمینهٔ روستایی پلکانی بر دامنه ایستاده است.',
            ps: 'د اراناس کلی په ۲۰۰۶ کې، په یوه ګزمه کې اخیستل شوی — یو سرتېری د زینه‌ډوله غونډۍ کلي په مخکینۍ برخه کې ولاړ دی.',
          },
        },
      },
      {
        heading: { en: 'Honour, carved in wood', fa: 'افتخار، تراشیده در چوب', ps: 'ویاړ، په لرګیو کې توږل شوی' },
        body: [
          {
            en: 'In the old Kafir world, a house front was a public statement. Among the Waigal and Ashkun peoples, successful “big men” — hosts of the great feasts of merit — announced themselves in timber: Iranica records their tree-high triumphal posts, called däl, topped with a human figure, with pegs driven in to count the enemies a man had killed. Status was not whispered in Nuristan; it was carved and raised where everyone could read it.',
            fa: 'در جهان کهن کافر، نمای خانه بیانیه‌ای عمومی بود. میان مردمان وایگل و اشکون، «بزرگان» کامیاب — میزبانان جشن‌های بزرگ شایستگی — خود را با چوب اعلام می‌کردند: ایرانیکا ستون‌های پیروزی درخت‌بلندشان را ثبت می‌کند، به نام دال، با پیکری انسانی بر فراز، و میخ‌هایی کوبیده برای شمردن دشمنانی که مردی کشته بود. مقام در نورستان زمزمه نمی‌شد؛ تراشیده و برافراشته می‌شد جایی که همه بتوانند بخوانندش.',
            ps: 'په زاړه کافر نړۍ کې، د کور مخ عامه بیانیه وه. د وایګل او اشکون خلکو په منځ کې، بریالي «لویان» — د وړتیا د سترو مېلمستیاوو کوربانه — ځانونه په لرګیو اعلانول: ایرانیکا د دوی ونې‌لوړې بریا ستنې ثبتوي، دال نومېږي، پر سر یې انساني څېره، او میخونه پکې وهل شوي چې هغه دښمنان وشمېري چې یوه سړي وژلي وو. په نورستان کې مقام نه پسپسېده؛ توږل کېده او پورته کېده چېرته چې ټول یې لوستلی شي.',
          },
          {
            en: 'The carving went indoors too: chairs of honour with twin backrests, made for men who had earned them, and in Kati country house fronts woven with interlaced carved ornament, while life-sized ancestor figures stood mute by the cemeteries. The Prasun valley went furthest — its people carved figures of their own deities, bowls and pitchers, and famously kept out the specialist craftsmen of other valleys, holding their touch impure.',
            fa: 'تراش به درون خانه نیز می‌رفت: کرسی‌های افتخار با پشتی‌های دوقلو، ساخته‌شده برای مردانی که سزاوارش شده بودند، و در سرزمین کاتی نماهای خانه با زینت تراشیدهٔ درهم‌بافته، درحالی‌که پیکره‌های نیاکان در اندازهٔ طبیعی خاموش کنار گورستان‌ها ایستاده بودند. درهٔ پراسون از همه فراتر رفت — مردمانش پیکره‌های خدایان خود، کاسه‌ها و کوزه‌ها را می‌تراشیدند، و به شهرت، صنعتگران متخصص دره‌های دیگر را بیرون نگه می‌داشتند و تماس‌شان را ناپاک می‌دانستند.',
            ps: 'توږنه د کور دننه هم تله: د ویاړ څوکۍ په دوه‌ګونو شاتړونو، د هغو سړو لپاره جوړې شوې چې وړ یې وو، او د کاټي په خاوره کې د کور مخونه په ګډوډ توږل شوي ښکلا سره، په داسې حال کې چې د نیکونو طبیعي اندازې څېرې د هدیرو تر څنګ چوپ ولاړې وې. د پراسون دره تر ټولو وړاندې لاړه — خلکو یې د خپلو خدایانو څېرې، کاسې او منګي توږل، او په شهرت سره یې د نورو درو متخصص صنعتګران بهر ساتل او لمس یې ناپاک ګاڼه.',
          },
        ],
      },
      {
        heading: { en: 'What the valleys kept', fa: 'آنچه دره‌ها نگه داشتند', ps: 'هغه څه چې درو وساتل' },
        body: [
          {
            en: 'After the conversion of 1896, the carving lost its world. Iranica’s account is unsparing: alongside the deliberate destruction came decades of sales to antique dealers and the discarding of the old house posts, until little of the carved inheritance survived in place. What stands in Nuristan today is mostly the architecture — the stepped villages, the cedar frames — with the ornament that once covered them largely gone.',
            fa: 'پس از گرویدن ۱۸۹۶، تراش جهانش را از دست داد. گزارش ایرانیکا بی‌پرده است: در کنار ویرانی عمدی، دهه‌ها فروش به عتیقه‌فروشان و دور انداختن ستون‌های کهن خانه آمد، تا آن‌که از میراث تراشیده در جایش اندکی ماند. آنچه امروز در نورستان ایستاده است بیشتر معماری است — روستاهای پلکانی، اسکلت‌های سرو — و زینتی که روزگاری آن‌ها را می‌پوشاند بیشتر رفته است.',
            ps: 'له ۱۸۹۶ بدلون وروسته، توږنې خپل نړۍ له لاسه ورکړه. د ایرانیکا راپور بې‌پردې دی: د قصدي ورانۍ تر څنګ، عتیقه پلورونکو ته د پلور لسیزې او د کور د زړو ستنو غورځول راغلل، تر دې چې له توږل شوي میراث څخه په خپل ځای کې لږ پاتې شو. هغه څه چې نن په نورستان کې ولاړ دي ډېر معماري ده — زینه‌ډوله کلي، د سرو چوکاټونه — او هغه ښکلا چې یو وخت یې پوښل ډېره تللې ده.',
          },
          {
            en: 'And yet the villages still climb their slopes exactly as they did, tier on tier above the fields — the largest carved work of Nuristan was never a post or a chair. It was the village itself, fitted to the mountain by hand.',
            fa: 'و با این همه روستاها هنوز دقیقاً همان‌گونه از دامنه‌های‌شان بالا می‌روند، ردیف بر ردیف بالای کشتزارها — کلان‌ترین اثر تراشیدهٔ نورستان هرگز ستون یا کرسی نبود. خود روستا بود، با دست برازندهٔ کوه شده.',
            ps: 'او بیا هم کلي لا هماغسې له خپلو لمنو خېژي، کتار پر کتار د کرنو د پاسه — د نورستان تر ټولو لوی توږل شوی کار هېڅکله ستن یا څوکۍ نه وه. پخپله کلی و، په لاس غره ته برابر شوی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Nuristan’s villages are laid out step-like on steep slopes to spare farmland; houses are square, one-roomed, with cellars and cedar frames bolted in a scaffold-like construction.', fa: 'روستاهای نورستان پله‌مانند بر دامنه‌های پرشیب ساخته شده‌اند تا زمین کشت را نگه دارند؛ خانه‌ها چهارگوش و یک‌اتاقه‌اند، با زیرزمین و اسکلت سرو که داربست‌مانند پیچ‌ومهره شده است.', ps: 'د نورستان کلي پر ګړنګو لمنو زینه‌ډوله جوړ شوي چې کرنیزه ځمکه وساتي؛ کورونه څلورګوټي او یوه خونه دي، په تهکویو او داربست‌ډوله تړل شوو سرو چوکاټونو سره.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
      {
        text: { en: 'Waigal and Ashkun “big men” raised tree-high triumphal posts (däl) topped with a human figure, pegged to count enemies killed.', fa: '«بزرگان» وایگل و اشکون ستون‌های پیروزی درخت‌بلند (دال) برمی‌افراشتند با پیکری انسانی بر فراز، میخ‌خورده برای شمردن دشمنان کشته‌شده.', ps: 'د وایګل او اشکون «لویانو» ونې‌لوړې بریا ستنې (دال) پورته کولې پر سر یې انساني څېره، میخ‌وهلې چې وژل شوي دښمنان وشمېري.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
      {
        text: { en: 'After 1896, destruction and decades of sales to antique dealers left little of the carved inheritance in place.', fa: 'پس از ۱۸۹۶، ویرانی و دهه‌ها فروش به عتیقه‌فروشان از میراث تراشیده در جایش اندکی باقی گذاشت.', ps: 'له ۱۸۹۶ وروسته، ورانۍ او عتیقه پلورونکو ته د پلور لسیزو له توږل شوي میراث څخه په خپل ځای کې لږ پرېښودل.' },
        source: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — NURISTAN (Max Klimburg)', url: 'https://www.iranicaonline.org/articles/nuristan/' },
    ],
    credits: [
      'Hero photograph (Chitraas village, Wama, Nuristan): Abdul Qahar Nuristani — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (Aranas village, 2006 patrol photograph): U.S. Army — public domain — via Wikimedia Commons.',
    ],
    related: ['nuristan-conversion', 'nuristan-national-park', 'kunar-deodar'],
  },
{
    slug: 'khamak-embroidery',
    sections: [
      {
        heading: { en: 'White on white, counted', fa: 'سفید بر سفید، شمرده', ps: 'سپین پر سپین، شمېرل شوی' },
        body: [
          {
            en: 'Kandahar’s embroidery is a quiet art: no bright colours shout from it. Khamak — the word also simply means “sewing” — is detailed counted-thread work in which silk thread disappears into cloth of nearly the same tone, and the pattern appears only when the light moves. MADE51, the UN refugee agency’s craft platform, describes it as the detailed embroidery of Kandahar province, worked with a thin needle, its geometric shapes opening into flowers, leaves, trees, birds and mountains.',
            fa: 'گلدوزی قندهار هنری آرام است: هیچ رنگ درخشانی از آن فریاد نمی‌زند. خامک — واژه‌ای که به‌سادگی «دوخت» نیز معنی می‌دهد — کار دقیق شمارشی‌ای است که در آن نخ ابریشم در پارچه‌ای تقریباً هم‌رنگ ناپدید می‌شود، و نقش تنها هنگامی پدیدار می‌شود که نور حرکت کند. MADE51، سکوی صنایع دستی آژانس پناهندگان سازمان ملل، آن را گلدوزی دقیق ولایت قندهار توصیف می‌کند، کارشده با سوزنی باریک، که شکل‌های هندسی‌اش به گل‌ها، برگ‌ها، درختان، پرندگان و کوه‌ها باز می‌شوند.',
            ps: 'د کندهار ګنډل یو ارام هنر دی: هېڅ روښانه رنګ ترې چیغې نه وهي. خامک — هغه ټکی چې په ساده توګه «ګنډل» هم معنی لري — دقیق شمېرل شوی کار دی چې پکې د ورېښمو تار په نږدې هم‌رنګه ټوکر کې ورکېږي، او نقش یوازې هغه وخت راڅرګندېږي چې رڼا وخوځېږي. MADE۵۱، د ملګرو ملتونو د کډوالو ادارې د لاسي صنایعو سکو، هغه د کندهار ولایت دقیق ګنډل بیانوي، په نري ستنه کار شوی، چې هندسي بڼې یې په ګلونو، پاڼو، ونو، مارغانو او غرونو کې پرانیستل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'How the counting works', fa: 'شمردن چگونه کار می‌کند', ps: 'شمېرل څنګه کار کوي' },
        body: [
          {
            en: 'There is no drawing to follow. Kandahar Treasure, the women’s cooperative that carries the craft, describes the method its embroiderers use: the pattern is never sketched first. The worker begins at a midpoint and counts — thread by thread — building outward diagonally until a framework of diamonds stands, and only then fills the geometry with its flowers and birds. The design lives in the counting, not on paper.',
            fa: 'هیچ طرحی برای پیروی نیست. تعاونی زنان «گنجینهٔ قندهار» که این هنر را بر دوش دارد، شیوه‌ای را که گلدوزانش به کار می‌برند توصیف می‌کند: نقش هرگز نخست کشیده نمی‌شود. کارگر از نقطه‌ای میانی آغاز می‌کند و می‌شمارد — نخ به نخ — و به‌سوی بیرون به‌صورت مورب می‌سازد تا چارچوبی از لوزی‌ها برپا شود، و تنها آنگاه هندسه را با گل‌ها و پرندگانش پر می‌کند. طرح در شمردن زندگی می‌کند، نه بر کاغذ.',
            ps: 'هېڅ کښل شوې طرحه د پیروۍ لپاره نشته. د ښځو تعاوني «د کندهار خزانه» چې دا هنر پر اوږو وړي، هغه طریقه بیانوي چې ګنډونکې یې کاروي: نقش هېڅکله لومړی نه کښل کېږي. کارګره له یوه منځني ټکي څخه پیل کوي او شمېري — تار په تار — او په مورب توګه بهر ته جوړوي تر هغه چې د الماسونو چوکاټ ودرېږي، او یوازې هغه وخت هندسه په خپلو ګلونو او مارغانو ډکوي. طرحه په شمېرلو کې ژوند کوي، نه پر کاغذ.',
          },
          {
            en: 'The Textile Research Centre in Leiden, describing Kandahari whitework, adds the second discipline: satin stitch worked on fine cotton with white silk, and worked from the reverse — so the embroidery reads the same from the front and from the back. A khamak cloth has no wrong side. The same tradition, Kandahar Treasure notes, covers the long white shawls men wear, their chests dense with counted geometry.',
            fa: 'مرکز پژوهش نساجی در لیدن، در توصیف سفیدکاری قندهاری، انضباط دوم را می‌افزاید: دوخت ساتن بر پنبهٔ ظریف با ابریشم سفید، و کارشده از پشت — چنان‌که گلدوزی از رو و از پشت یکسان خوانده می‌شود. پارچهٔ خامک هیچ روی نادرستی ندارد. همان سنت، چنان‌که گنجینهٔ قندهار یادآور می‌شود، شال‌های سفید درازی را که مردان می‌پوشند می‌پوشاند، که سینه‌هایشان از هندسهٔ شمرده متراکم است.',
            ps: 'په لیډن کې د نساجۍ څېړنیز مرکز، د کندهاري سپین‌کارۍ په بیانولو کې، دویم انضباط ورزیاتوي: پر نازک مالوچو په سپینو ورېښمو کار شوی ساټن ګنډل، او له شا څخه کار شوی — داسې چې ګنډل له مخ او له شا څخه یو شان لوستل کېږي. خامک ټوکر هېڅ ناسمه خوا نه لري. هماغه دود، لکه څنګه چې د کندهار خزانه یادونه کوي، هغه اوږدې سپینې شالونه پوښي چې سړي یې اغوندي، سینې یې له شمېرل شوې هندسې ډکې دي.',
          },
        ],
        image: {
          src: worldMedia('khamak-embroidery/s1.webp'),
          credit: P('Ian Alexander', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Afghanistan_Smock_detail.jpg'),
          caption: {
            en: 'Detail of a man’s white embroidered smock from Afghanistan, mid-20th century — white thread counted on white cloth.',
            fa: 'جزئیات پیراهن سفید گلدوزی‌شدهٔ مردانه از افغانستان، میانهٔ قرن ۲۰ — نخ سفید شمرده‌شده بر پارچهٔ سفید.',
            ps: 'له افغانستان څخه د یوه سړي د سپین ګنډل شوي کمیس جزئیات، د ۲۰مې پېړۍ منځ — سپین تار پر سپین ټوکر شمېرل شوی.',
          },
        },
      },
      {
        heading: { en: 'The women who carry it', fa: 'زنانی که آن را بر دوش دارند', ps: 'هغه ښځې چې هغه پر اوږو وړي' },
        body: [
          {
            en: 'Khamak is women’s work, done at home, in the hours a household allows — which is why the wider world nearly missed it. The record of it now travels in two directions. MADE51 carries Kandahar’s khamak to buyers abroad as refugee and artisan craft. And in Santa Fe, New Mexico, the Museum of International Folk Art keeps a khamak sampler made about 2016 by the Master Artists of the Kandahar Treasure cooperative: gold thread on gold cloth, counted stitch by counted stitch, 23 by 54 inches — a Kandahar woman’s arithmetic, preserved in a museum drawer an ocean away.',
            fa: 'خامک کار زنان است، در خانه انجام‌شده، در ساعت‌هایی که خانواده اجازه می‌دهد — و از همین رو جهان گسترده‌تر تقریباً از دستش داد. سند آن اکنون در دو سو سفر می‌کند. MADE51 خامک قندهار را چون صنایع دستی پناهندگان و پیشه‌وران به خریداران بیرون می‌رساند. و در سانتافه، نیومکزیکو، موزیم بین‌المللی هنر مردمی نمونه‌ای از خامک را نگه می‌دارد که حدود ۲۰۱۶ توسط استادان هنرمند تعاونی گنجینهٔ قندهار ساخته شده است: نخ طلا بر پارچهٔ طلا، دوخت شمرده به دوخت شمرده، ۲۳ در ۵۴ اینچ — حساب یک زن قندهاری، نگه‌داشته‌شده در کشوی موزیمی یک اقیانوس دورتر.',
            ps: 'خامک د ښځو کار دی، په کور کې ترسره کېږي، په هغو ساعتونو کې چې کورنۍ یې اجازه ورکوي — او له همدې امله پراخې نړۍ نږدې له لاسه ورکړ. د هغه سند اوس په دوو لورو سفر کوي. MADE۵۱ د کندهار خامک بهرنیو پېرودونکو ته د کډوالو او کسبګرو د لاسي کار په توګه رسوي. او په سانټا فې، نیو مکسیکو کې، د ولسي هنر نړیوال موزیم یو خامک نمونه ساتي چې شاوخوا ۲۰۱۶ کې د کندهار خزانې تعاوني د استادو هنرمندانو لخوا جوړه شوې: طلایي تار پر طلایي ټوکر، ګنډل په ګنډل شمېرل شوی، ۲۳ په ۵۴ انچه — د یوې کندهارۍ ښځې حساب، د یوه سمندر هاخوا د موزیم په دراز کې ساتل شوی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'MADE51 (the UNHCR craft platform) describes khamak as Kandahar province’s detailed embroidery, worked with a thin needle — geometric shapes opening into flowers, leaves, trees, birds and mountains.', fa: 'MADE51 (سکوی صنایع دستی UNHCR) خامک را گلدوزی دقیق ولایت قندهار توصیف می‌کند، کارشده با سوزنی باریک — شکل‌های هندسی که به گل‌ها، برگ‌ها، درختان، پرندگان و کوه‌ها باز می‌شوند.', ps: 'MADE۵۱ (د UNHCR د لاسي صنایعو سکو) خامک د کندهار ولایت دقیق ګنډل بیانوي، په نري ستنه کار شوی — هندسي بڼې چې په ګلونو، پاڼو، ونو، مارغانو او غرونو کې پرانیستل کېږي.' },
        source: 'MADE51 — Afghanistan',
      },
      {
        text: { en: 'Kandahar Treasure’s embroiderers never sketch the pattern first: they count thread by thread from a midpoint, working diagonally to build a framework of diamonds.', fa: 'گلدوزان گنجینهٔ قندهار نقش را هرگز نخست نمی‌کشند: از نقطه‌ای میانی نخ به نخ می‌شمارند، و مورب کار می‌کنند تا چارچوبی از لوزی‌ها بسازند.', ps: 'د کندهار خزانې ګنډونکې نقش هېڅکله لومړی نه کښي: له یوه منځني ټکي څخه تار په تار شمېري، او په مورب توګه کار کوي چې د الماسونو چوکاټ جوړ کړي.' },
        source: 'Kandahar Treasure, via the Aseel guide to Afghan clothing',
      },
      {
        text: { en: 'A khamak sampler by the Master Artists of Kandahar Treasure (c. 2016, gold on gold, 23 × 54 in.) is held by the Museum of International Folk Art, Santa Fe (object A.2024.9.3).', fa: 'نمونه‌ای از خامک از استادان هنرمند گنجینهٔ قندهار (حدود ۲۰۱۶، طلا بر طلا، ۲۳ × ۵۴ اینچ) در موزیم بین‌المللی هنر مردمی، سانتافه نگه داشته می‌شود (شیء A.2024.9.3).', ps: 'د کندهار خزانې د استادو هنرمندانو یو خامک نمونه (شاوخوا ۲۰۱۶، طلا پر طلا، ۲۳ × ۵۴ انچه) د ولسي هنر په نړیوال موزیم، سانټا فې کې ساتل کېږي (شی A.2024.9.3).' },
        source: 'Museum of International Folk Art — eMuseum, object A.2024.9.3',
      },
    ],
    sources: [
      { label: 'MADE51 (UNHCR) — Afghanistan', url: 'https://made51.org' },
      { label: 'Museum of International Folk Art — eMuseum object A.2024.9.3', url: 'https://www.internationalfolkart.org' },
    ],
    credits: [
      'Hero photograph (khamak counted-thread embroidery on a man’s shirt front): Rubinastan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (detail of a man’s white embroidered smock, mid-20th century): Ian Alexander — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['kandahar-three-foundings', 'shrine-of-the-cloak', 'qala-e-bost'],
  },
  {
    slug: 'herati-pattern',
    sections: [
      {
        heading: { en: 'A fish around a leaf', fa: 'ماهی‌ای گرد یک برگ', ps: 'یو ماهی د یوې پاڼې په چاپېر' },
        body: [
          {
            en: 'Look at the carpet on this page and find the smallest repeating unit: a leaf — or a rosette, a small rose of petals — with fish curving around it, head to tail, in a ring. That unit is the Herati pattern, the mahi pattern, the fish pattern: one of the most travelled designs in the carpet world, knotted into rugs from Herat to Tabriz to the workshops of India, repeated a thousand times across a single carpet’s field.',
            fa: 'به قالین این صفحه بنگرید و کوچک‌ترین واحد تکرارشونده را بیابید: برگی — یا گل‌برگی، رز کوچکی از گلبرگ‌ها — با ماهی‌هایی که گرد آن خمیده‌اند، سر به دم، در حلقه‌ای. آن واحد نقش هراتی است، نقش ماهی: از سفرکرده‌ترین طرح‌ها در جهان قالین، بافته‌شده در قالین‌ها از هرات تا تبریز تا کارگاه‌های هند، هزار بار تکرارشده در میدان یک قالین واحد.',
            ps: 'د دې پاڼې غالي ته وګورئ او تر ټولو کوچنی تکرارېدونکی واحد ومومئ: یوه پاڼه — یا یوه ګل پاڼه، د پاڼو یو کوچنی ګلاب — په ماهیانو سره چې په چاپېر یې کاږه دي، سر تر لکۍ، په یوه کړۍ کې. هغه واحد هراتي نقش دی، د ماهی نقش: د غالیو په نړۍ کې له تر ټولو سفر کړو طرحو څخه، له هرات تر تبریز تر د هند کارګاهونو په غالیو کې اوبدل شوی، د یوه واحد غالي په ډګر کې زر ځله تکرار شوی.',
          },
          {
            en: 'The design is a small ecology: the fish in water, the leaf on the surface, the garden pond of Persian art reduced to four curves and a flower. In the repeating fields of Herat’s carpets it becomes a lake seen from above — hundreds of fish circling hundreds of leaves, an all-over pattern with no centre and no edge, made to be walked on.',
            fa: 'این طرح بوم‌شناسی کوچکی است: ماهی در آب، برگ بر سطح، حوض باغ هنر فارسی فروکاسته به چهار خم و یک گل. در میدان‌های تکرارشوندهٔ قالین‌های هرات به دریاچه‌ای از بالا بدل می‌شود — صدها ماهی گرد صدها برگ، نقشی سرتاسری بی‌مرکز و بی‌لبه، ساخته‌شده برای قدم‌زدن بر آن.',
            ps: 'دا طرح یوه کوچنۍ ایکولوژي ده: ماهی په اوبو کې، پاڼه پر سطحه، د فارسي هنر باغ حوض په څلورو کاږو او یوه ګل راکم شوی. د هرات غالیو په تکرارېدونکو ډګرونو کې هغه له پورته لیدل شوی جهیل کېږي — سلګونه ماهیان د سلګونو پاڼو په چاپېر، یو ټول‌پوښ نقش بې مرکزه او بې څنډې، پرې د ګرځېدو لپاره جوړ شوی.',
          },
        ],
      },
      {
        heading: { en: 'Named for a city — with a caution', fa: 'نام‌گرفته از یک شهر — با یک احتیاط', ps: 'د یوه ښار په نوم — په یوه احتیاط سره' },
        body: [
          {
            en: 'The pattern carries Herat’s name, and the scholarship carries a hedge that this page prints in full, because the hedge is the honest part: the Encyclopaedia Iranica describes the Herati pattern as named for the city in which it was formerly thought to have been developed. Formerly thought. The design’s true birthplace is not documented; what is documented is that the carpet world, centuries ago, looked at this fish-and-leaf and thought of Herat — the Timurid and Safavid city whose carpets were already famous — and the name stuck.',
            fa: 'این نقش نام هرات را بر خود دارد، و دانش احتیاطی دارد که این صفحه به تمامی چاپش می‌کند، چون احتیاط بخش راستین است: ایرانیکا نقش هراتی را نام‌گرفته از شهری وصف می‌کند که «پیش‌تر پنداشته می‌شد در آن پدید آمده است». پیش‌تر پنداشته می‌شد. زادگاه واقعی این طرح مستند نیست؛ آنچه مستند است این است که جهان قالین، سده‌ها پیش، به این ماهی و برگ نگریست و هرات را به یاد آورد — شهر تیموری و صفوی که قالین‌هایش از پیش نامدار بودند — و نام ماند.',
            ps: 'دا نقش د هرات نوم پر ځان لري، او پوهه یو احتیاط لري چې دا پاڼه یې په بشپړ ډول چاپوي، ځکه چې احتیاط رښتینې برخه ده: ایرانیکا هراتي نقش د هغه ښار په نوم بیانوي چې «پخوا ګومان کېده په کې جوړ شوی دی». پخوا ګومان کېده. د دې طرحې رښتینی زېږځای مستند نه دی؛ هغه څه چې مستند دي دا دي چې د غالیو نړۍ، پېړۍ پخوا، دې ماهی او پاڼې ته وکتل او هرات یې په یاد شو — هغه تیموري او صفوي ښار چې غالۍ یې له مخکې مشهورې وې — او نوم پاتې شو.',
          },
          {
            en: 'Herat earned the association honestly. Its carpets were court art in the age of the Timurids — the city of Behzad’s miniatures was also a city of looms — and the great surviving Herat-attributed carpets of the 16th and 17th centuries, in museums from Vienna to New York, carry fields of exactly this scrolling vine, palmette and fish. The rug on this page is one of them: a Safavid Herat carpet, its spiral vines turning around palmettes in the pattern’s extended family.',
            fa: 'هرات آن پیوند را راستگویانه به دست آورد. قالین‌هایش در عصر تیموریان هنر دربار بودند — شهر مینیاتورهای بهزاد شهر دارها هم بود — و قالین‌های بزرگ بازماندهٔ منسوب به هرات از سده‌های ۱۶ و ۱۷، در موزه‌ها از وین تا نیویورک، میدان‌هایی از همین پیچک غلتان، پالمیت و ماهی دارند. قالین این صفحه یکی از آن‌هاست: قالین هرات صفوی، که پیچک‌های مارپیچش گرد پالمیت‌ها در خانوادهٔ گستردهٔ این نقش می‌چرخند.',
            ps: 'هرات هغه اړیکه په رښتینولۍ وګټله. غالۍ یې د تیموریانو په پېر کې درباري هنر وې — د بهزاد مینیاتورونو ښار د دارونو ښار هم و — او د ۱۶ او ۱۷ پېړیو لوی پاتې هرات ته منسوب غالۍ، له وین تر نیویارک په موزیمونو کې، د همدې څرخېدونکي انګور، پالمیت او ماهی ډګرونه لري. د دې پاڼې غالی یو له هغو دی: یو صفوي هراتي غالی، چې څرخېدونکي انګور یې د دې نقش په پراخه کورنۍ کې د پالمیتونو په چاپېر تاوېږي.',
          },
        ],
      },
      {
        heading: { en: 'The carpet in New York', fa: 'قالین در نیویورک', ps: 'په نیویارک کې غالی' },
        body: [
          {
            en: 'One measure of the pattern’s home city: the Metropolitan Museum of Art in New York holds a carpet attributed to Herat, dated to the 17th century — wool, and enormous, 764.9 by 312.7 centimetres, a room-sized field of the Herati design. It came to the museum in 1951 as the gift of Mrs. Carll Tucker, and it sits in the Met’s Islamic wing as object 51.177.1: Herat’s name, woven in wool, holding a gallery floor on the other side of the world.',
            fa: 'یک سنجهٔ شهر خانگی این نقش: موزهٔ هنر متروپولیتن در نیویورک قالینی منسوب به هرات دارد، تاریخ‌دار به سدهٔ ۱۷ — پشمی، و عظیم، ۷۶۴٫۹ در ۳۱۲٫۷ سانتی‌متر، میدانی به اندازهٔ یک اتاق از طرح هراتی. در ۱۹۵۱ چون هدیهٔ خانم کارل تاکر به موزه آمد، و در بال اسلامی مت چون شیء ۵۱٫۱۷۷٫۱ می‌نشیند: نام هرات، بافته در پشم، که کف یک گالری را در آن سوی جهان نگه داشته است.',
            ps: 'د دې نقش د کور ښار یوه کچه: په نیویارک کې د هنر میټروپولیټن موزیم یو غالی لري چې هرات ته منسوب دی، ۱۷ پېړۍ ته تاریخ لري — وړۍ، او ستر، ۷۶۴٫۹ په ۳۱۲٫۷ سانتي متره، د هراتي طرحې د یوې کوټې په اندازه ډګر. په ۱۹۵۱ کې د میرمن کارل ټکر په ډالۍ موزیم ته راغی، او د میټ په اسلامي څانګه کې د ۵۱٫۱۷۷٫۱ شي په توګه ناست دی: د هرات نوم، په وړیو اوبدل شوی، د نړۍ په بل اړخ کې د یوې ګالرۍ پوړ نیسي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Herati pattern sets a leaf or rosette at the centre, encircled by fish.',
          fa: 'نقش هراتی برگ یا گل‌برگی را در مرکز می‌گذارد، با ماهی‌هایی در گرد آن.',
          ps: 'هراتي نقش یوه پاڼه یا ګل پاڼه په مرکز کې ږدي، په چاپېر کې یې ماهیان.',
        },
        source: 'Encyclopaedia Iranica — carpet entries (the Herati pattern)',
      },
      {
        text: {
          en: 'Iranica describes the pattern as named for the city in which it was formerly thought to have been developed — the hedge is printed, not dropped.',
          fa: 'ایرانیکا این نقش را نام‌گرفته از شهری وصف می‌کند که پیش‌تر پنداشته می‌شد در آن پدید آمده است — احتیاط چاپ می‌شود، حذف نمی‌شود.',
          ps: 'ایرانیکا دا نقش د هغه ښار په نوم بیانوي چې پخوا ګومان کېده په کې جوړ شوی دی — احتیاط چاپېږي، نه غورځول کېږي.',
        },
        source: 'Encyclopaedia Iranica',
      },
      {
        text: {
          en: 'The Met’s Herat-attributed carpet is 17th-century, wool, 764.9 × 312.7 cm, the gift of Mrs. Carll Tucker (1951).',
          fa: 'قالین منسوب به هرات مت از سدهٔ ۱۷ است، پشمی، ۷۶۴٫۹ × ۳۱۲٫۷ سانتی‌متر، هدیهٔ خانم کارل تاکر (۱۹۵۱).',
          ps: 'د میټ هرات ته منسوب غالی له ۱۷ پېړۍ دی، وړۍ، ۷۶۴٫۹ × ۳۱۲٫۷ سانتي متره، د میرمن کارل ټکر ډالۍ (۱۹۵۱).',
        },
        source: 'Metropolitan Museum of Art — object 51.177.1',
      },
    ],
    sources: [
      { label: 'Metropolitan Museum of Art — Carpet attributed to Herat, object 51.177.1', url: 'https://www.metmuseum.org/art/collection/search/451059' },
      { label: 'Encyclopaedia Iranica — the Herati pattern' },
    ],
    credits: [
      'Hero photograph (a Safavid Herat spiral-vine rug): Unknown artist — Public domain — via Wikimedia Commons.',
    ],
    related: ['afghan-carpets', 'herat-glassblowing', 'gazurgah'],
  },
  {
    slug: 'daikundi-almonds',
    sections: [
      {
        heading: { en: 'Blossom first', fa: 'نخست شکوفه', ps: 'لومړی ګلان' },
        body: [
          {
            en: 'Daikundi’s year turns on a flower. In spring the almond trees of its high valleys — Nili’s slopes, Shahristan, Miramor — come into blossom before their leaves, and the province celebrates the fact about itself that it loves most: it holds an Almond Blossom Festival in Nili, documented since 2013, when the trees are white and the harvest is still only a promise. The photograph on this page shows the same spring in Zabul, and is captioned as Zabul — the blossom weeks of the two provinces are one season.',
            fa: 'سال دایکندی بر یک گل می‌چرخد. در بهار درختان بادام دره‌های بلندش — دامنه‌های نیلی، شهرستان، میرامور — پیش از برگ‌هایشان به شکوفه می‌آیند، و ولایت آن واقعیت دربارهٔ خودش را که بیش از همه دوست دارد جشن می‌گیرد: جشن شکوفهٔ بادام را در نیلی برگزار می‌کند، مستند از ۲۰۱۳، وقتی درختان سفیدند و برداشت هنوز تنها وعده‌ای است. عکس این صفحه همان بهار را در زابل نشان می‌دهد، و چون زابل نام خورده است — هفته‌های شکوفهٔ دو ولایت یک فصل است.',
            ps: 'د دایکندي کال پر یوه ګل تاوېږي. په پسرلي کې د لوړو وادیو بادام ونې — د نیلي لمنې، شهرستان، میرامور — له پاڼو مخکې ګل کېږي، او ولایت هغه واقعیت چې د ځان په اړه یې تر ټولو خوښوي لمانځي: په نیلي کې د بادامو ګلانو جشن نیسي، له ۲۰۱۳ راهیسې مستند، کله چې ونې سپینې وي او حاصلات لا یوازې یوه ژمنه وي. د دې پاڼې انځور هماغه پسرلی په زابل کې ښيي، او د زابل په نوم نومول شوی — د دوو ولایتونو ګل اونۍ یو موسم دی.',
          },
          {
            en: 'Almonds suit this country as few crops do: deep roots for dry slopes, blossom early enough to race the last frosts, a harvest that stores and travels. In Daikundi’s villages the trees line the valley floors and terrace edges, and the crop — eaten at home, sold into the bazaars of Kabul and beyond — is one of the province’s few cash harvests.',
            fa: 'بادام چنان به این سرزمین می‌خورد که کم محصولی می‌خورد: ریشه‌های عمیق برای دامنه‌های خشک، شکوفه‌ای چنان زود که با آخرین یخبندان‌ها مسابقه دهد، برداشتی که انبار و سفر می‌کند. در روستاهای دایکندی درختان کف دره‌ها و لبه‌های تراس‌ها را ردیف می‌کنند، و محصول — خورده‌شده در خانه، فروخته‌شده به بازارهای کابل و فراتر — از معدود برداشت‌های نقدی این ولایت است.',
            ps: 'بادام دې خاورې ته داسې برابر دي لکه لږ محصولات: ژورې ریښې د وچو لمنو لپاره، ګلان دومره وختي چې له وروستیو یخونو سره سیالي وکړي، یو حاصل چې ساتل کېږي او سفر کوي. د دایکندي په کلیو کې ونې د وادیو پوړونه او تراس څنډې په لیکه کوي، او حاصل — په کور کې خوړل شوی، د کابل او هاخوا بازارونو ته پلورل شوی — د دې ولایت له لږو نغدو حاصلاتو څخه دی.',
          },
        ],
      },
      {
        heading: { en: 'The numbers, with their years on', fa: 'ارقام، با سال‌هایشان بر آن‌ها', ps: 'ارقام، په خپلو کلونو سره' },
        body: [
          {
            en: 'This library prints crop figures with their dates attached, and Daikundi’s almonds show why. In 2012 the Ministry of Agriculture’s figure, carried in the reporting of the blossom festival, put the province’s almond harvest at about 5,500 tonnes a year — some 11 percent of the whole country’s production, from one small highland province. That was 2012’s number, and it is printed here as 2012’s number.',
            fa: 'این کتابخانه ارقام محصولات را با تاریخ‌هایشان چسبیده چاپ می‌کند، و بادام دایکندی نشان می‌دهد چرا. در ۲۰۱۲ رقم وزارت زراعت، آورده‌شده در گزارش جشن شکوفه، برداشت بادام این ولایت را حدود ۵٬۵۰۰ تن در سال گذاشت — حدود ۱۱ درصد تولید کل کشور، از یک ولایت کوچک بلند. آن رقم ۲۰۱۲ بود، و اینجا چون رقم ۲۰۱۲ چاپ می‌شود.',
            ps: 'دا کتابتون د حاصلاتو ارقام په خپلو نېټو پورې نښتي چاپوي، او د دایکندي بادام ښيي چې ولې. په ۲۰۱۲ کې د کرنې وزارت رقم، د ګل جشن په راپور کې راوړل شوی، د دې ولایت بادام حاصلات په کال کې شاوخوا ۵٬۵۰۰ ټنه کېښودل — د ټول هېواد د تولید شاوخوا ۱۱ سلنه، له یوه کوچني لوړ ولایت څخه. هغه د ۲۰۱۲ رقم و، او دلته د ۲۰۱۲ رقم په توګه چاپېږي.',
          },
          {
            en: 'A decade on, the orchards had grown. In 2025 the provincial agriculture directorate told Pajhwok Afghan News that Daikundi’s almond gardens covered some 15,000 hectares and yielded about 23,300 tonnes. The two figures do not fight: they are two dated readings of a growing crop, thirteen years apart — which is exactly how this page leaves them, years showing.',
            fa: 'یک دهه بعد، باغ‌ها رشد کرده بودند. در ۲۰۲۵ ادارهٔ زراعت ولایتی به پژواک افغان نیوز گفت باغ‌های بادام دایکندی حدود ۱۵٬۰۰۰ هکتار را می‌پوشانند و حدود ۲۳٬۳۰۰ تن محصول می‌دهند. دو رقم با هم نمی‌جنگند: دو خوانش تاریخ‌دار از محصولی رو به رشدند، سیزده سال از هم دور — و این صفحه دقیقاً همان‌گونه می‌گذاردشان، با سال‌های نمایان.',
            ps: 'یوه لسیزه وروسته، باغونه وده کړې وه. په ۲۰۲۵ کې ولایتي کرنې ادارې پژواک افغان نیوز ته وویل چې د دایکندي بادام باغونه شاوخوا ۱۵٬۰۰۰ هکتاره پوښي او شاوخوا ۲۳٬۳۰۰ ټنه حاصلات ورکوي. دواړه ارقام نه جنګېږي: دا د یوه وده کوونکي حاصل دوه نېټه لرونکي لوستل دي، دیارلس کاله لرې — او دا پاڼه یې دقیقاً هماغسې پرېږدي، په ښکاره کلونو سره.',
          },
        ],
        image: {
          src: worldMedia('daikundi-almonds/s1.webp'),
          credit: P('Ahmed-Najib-Biabani-Ibrahimkhel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Afghan-Almonds.jpg'),
          caption: {
            en: 'Afghan almonds from Paghman, Kabul province — the harvest Daikundi’s valleys gather each autumn.',
            fa: 'بادام افغان از پغمان، ولایت کابل — برداشتی که دره‌های دایکندی هر خزان گرد می‌آورند.',
            ps: 'له پغمان، کابل ولایت څخه افغان بادام — هغه حاصلات چې د دایکندي وادۍ هر مني راټولوي.',
          },
        },
      },
      {
        heading: { en: 'Why a blossom festival matters', fa: 'چرا جشن شکوفه مهم است', ps: 'ولې د ګلانو جشن مهم دی' },
        body: [
          {
            en: 'A province drawn on the map only in 2004 — its own story stands beside this one — chose the almond as its emblem: the festival in Nili is Daikundi introducing itself, blossom first. In a hard climate and a harder economy, the trees are patient capital: planted by one generation, harvested by the next, and celebrated every spring by a province that measures its wealth in white hillsides.',
            fa: 'ولایتی که تنها در ۲۰۰۴ بر نقشه کشیده شد — داستان خودش در کنار این یکی ایستاده است — بادام را نشان خودش برگزید: جشن نیلی دایکندی است که خودش را معرفی می‌کند، نخست شکوفه. در اقلیمی سخت و اقتصادی سخت‌تر، درختان سرمایه‌ای صبورند: کاشتهٔ یک نسل، برداشت نسل بعد، و هر بهار جشن‌گرفتهٔ ولایتی که ثروتش را با دامنه‌های سفید می‌سنجد.',
            ps: 'هغه ولایت چې یوازې په ۲۰۰۴ کې پر نقشه رسم شو — خپله کیسه یې د دې تر څنګ ولاړه ده — بادام خپل نښان وټاکه: په نیلي کې جشن دایکندي دی چې ځان معرفي کوي، لومړی ګلان. په سخت اقلیم او سختتر اقتصاد کې، ونې صبرناکه پانګه دي: د یوه نسل کرل شوې، د بل نسل راټول شوې، او هر پسرلی د هغه ولایت له خوا لمانځل شوې چې خپله شتمني په سپینو لمنو سنجوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Daikundi holds an Almond Blossom Festival in Nili, documented since 2013.',
          fa: 'دایکندی جشن شکوفهٔ بادام را در نیلی برگزار می‌کند، مستند از ۲۰۱۳.',
          ps: 'دایکندي په نیلي کې د بادامو ګلانو جشن نیسي، له ۲۰۱۳ راهیسې مستند.',
        },
        source: 'Xinhua photo record (2013); festival reporting (2022)',
      },
      {
        text: {
          en: 'In 2012 the Ministry of Agriculture put Daikundi’s almond harvest at about 5,500 tonnes a year — some 11 percent of national production.',
          fa: 'در ۲۰۱۲ وزارت زراعت برداشت بادام دایکندی را حدود ۵٬۵۰۰ تن در سال گذاشت — حدود ۱۱ درصد تولید ملی.',
          ps: 'په ۲۰۱۲ کې د کرنې وزارت د دایکندي بادام حاصلات په کال کې شاوخوا ۵٬۵۰۰ ټنه کېښودل — د ملي تولید شاوخوا ۱۱ سلنه.',
        },
        source: 'Ministry of Agriculture figure (2012), via blossom-festival reporting',
      },
      {
        text: {
          en: 'In 2025 the provincial agriculture directorate reported some 15,000 hectares of almond gardens yielding about 23,300 tonnes.',
          fa: 'در ۲۰۲۵ ادارهٔ زراعت ولایتی حدود ۱۵٬۰۰۰ هکتار باغ بادام با حدود ۲۳٬۳۰۰ تن محصول گزارش کرد.',
          ps: 'په ۲۰۲۵ کې ولایتي کرنې ادارې شاوخوا ۱۵٬۰۰۰ هکتاره بادام باغونه د شاوخوا ۲۳٬۳۰۰ ټنو حاصلاتو سره راپور کړل.',
        },
        source: 'Pajhwok Afghan News (2025)',
      },
    ],
    sources: [
      { label: 'Pajhwok Afghan News — Daikundi almond harvest (2025)', url: 'https://pajhwok.com' },
      { label: 'Xinhua — Daikundi almond blossom, Nili (2013 photo record)' },
    ],
    credits: [
      'Hero photograph (almond blossom in Zabul province — captioned as Zabul; the closest licence-verified blossom photograph): Staff Sgt. Brian Ferguson, U.S. Air Force — Public domain — via Wikimedia Commons.',
      'Section photograph (almonds from Paghman, Kabul province): Ahmed-Najib-Biabani-Ibrahimkhel — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['daikundi-province-split', 'hazara-hazarajat', 'herat-saffron'],
  },
  {
    slug: 'aush',
    sections: [
      {
        heading: { en: 'A word that just means soup', fa: 'واژه‌ای که فقط یعنی سوپ', ps: 'یوه کلمه چې یوازې سوپ معنا لري' },
        body: [
          {
            en: 'In Persian and Dari, āsh — aush — is simply the general word for a thick soup. Afghanistan took the word and made a dish of its own from it: flat wheat noodles, made by hand, swimming in a tomato-based broth with beans and greens. It is served hot, and it is not a starter. A bowl of aush is the meal.',
            fa: 'در فارسی و دری، «آش» واژهٔ عام برای سوپ غلیظ است. افغانستان آن واژه را گرفت و از آن خوراکی از آنِ خود ساخت: رشتهٔ پهن گندم، ساختهٔ دست، شناگر در آبِ بادنجان رومی با لوبیا و سبزی. گرم خورده می‌شود، و پیش‌غذا نیست. یک کاسه آش خودِ غذاست.',
            ps: 'په فارسي او دري کې «آش» د ګاڼ سوپ لپاره عامه کلمه ده. افغانستان هغه کلمه واخیسته او له هغې یې خپل خواړه جوړ کړل: پاست غنمین نودلونه، په لاس جوړ شوي، د رومیانو په شوروا کې له لوبیا او شنو سره لمبېږي. ګرم خوړل کېږي، او پیل‌خواړه نه دی. یوه کاسه آش پخپله خواړه دي.',
          },
          {
            en: 'The body of the soup is generous: chickpeas and kidney beans among the noodles, vegetables and herbs — dill, mint, coriander — and turmeric in the broth, with meat in some houses and none in others. A survey of the world’s soups counts dozens of aush recipes, traditionally with long flat noodles, potatoes and fresh herbs, served with naan as a cold-weather soup.',
            fa: 'بدن این سوپ سخاوتمند است: نخود و لوبیا میان رشته‌ها، سبزیجات و گیاهان — شوید، نعنا، گشنیز — و زردچوبه در آبِ آن، با گوشت در برخی خانه‌ها و بی‌گوشت در برخی دیگر. یک بررسی سوپ‌های جهان ده‌ها دستور آش می‌شمارد، به رسم با رشته‌های پهن دراز، کچالو و سبزی تازه، خورده‌شده با نان چون سوپ فصل سرد.',
            ps: 'د دې سوپ بدن سخي دی: نخود او لوبیا د نودلونو په منځ کې، سبزي او بوټي — شوید، نعنا، دڼیا — او کرکم په شوروا کې، په ځینو کورونو کې غوښه او په ځینو کې بې غوښې. د نړۍ د سوپونو یو سروې په لسګونو آش ترکیبونه شمېري، په دود سره په اوږدو پاستو نودلونو، کچالو او تازه شنو سره، له ډوډۍ سره د ساړه موسم سوپ په توګه خوړل شوی.',
          },
        ],
      },
      {
        heading: { en: 'The white crown', fa: 'تاج سفید', ps: 'سپین تاج' },
        body: [
          {
            en: 'What makes the Afghan bowl itself is the finish. Over the noodles goes chaka — yoghurt strained thick — then fried garlic, then dried mint crushed over the top. The white crown sits on the red broth, and the spoon breaks it in. Sour, hot, herbal, rich: the whole soup is in that first spoonful.',
            fa: 'آنچه کاسهٔ افغان را از آنِ خود می‌کند پایان‌بندی است. بر رشته‌ها چکه می‌آید — ماست صاف‌شدهٔ غلیظ — سپس سیر سرخ‌شده، سپس نعنای خشک کوبیده بر رو. تاج سفید بر آبِ سرخ می‌نشیند، و قاشق آن را می‌شکند. ترش، گرم، گیاهی، پرمایه: تمام سوپ در همان قاشق نخست است.',
            ps: 'هغه څه چې افغان کاسه خپله کوي پای دی. پر نودلونو چکه راځي — ګاڼې صاف شوې مستې — بیا سره شوي هوږه، بیا وچه میده شوې نعنا پر سر. سپین تاج پر سره شوروا ناست دی، او قاشوغه یې ماتوي. تروش، ګرم، بوټي‌لرونکی، بډای: ټول سوپ په هغه لومړۍ قاشوغه کې دی.',
          },
          {
            en: 'The family has range. Aush-e serka is the vinegar cousin — a flat-noodle soup built on vinegar’s sharpness instead of tomato’s warmth — and beyond it the variations run household by household and valley by valley. There is no single canonical recipe for aush, and this page does not invent one: every house has its own, and that is the dish.',
            fa: 'این خانواده دامنه دارد. آش سرکه پسرعموی سرکه‌ای است — سوپ رشتهٔ پهنی بر تندی سرکه ساخته‌شده، نه بر گرمای بادنجان رومی — و فراتر از آن، گونه‌ها خانه به خانه و دره به دره می‌روند. هیچ دستور یگانهٔ رسمی برای آش نیست، و این صفحه یکی نمی‌سازد: هر خانه آش خودش را دارد، و خودِ خوراک همین است.',
            ps: 'دا کورنۍ پراخه ده. آش سرکه د سرکې ترخې خپلوان دی — یو پاست نودل سوپ چې د سرکې پر تېزۍ جوړ شوی، نه د رومیانو پر تودوخه — او له هغه هاخوا، ډولونه کور په کور او وادي په وادي ځي. د آش لپاره کوم یو رسمي ترکیب نشته، او دا پاڼه یو نه جوړوي: هر کور خپل آش لري، او خواړه همدا دي.',
          },
        ],
      },
      {
        heading: { en: 'A soup with a hundred households', fa: 'سوپی با صد خانه', ps: 'یو سوپ په سلو کورونو کې' },
        body: [
          {
            en: 'Aush belongs to the shared Persian-speaking kitchen — the word and the soup travel from Kabul to Tehran — but the Afghan bowl keeps its own signature: the tomato broth, the chaka crown, the fried garlic. It is winter food and gathering food at once, the pot a household makes when the cold comes and the table fills.',
            fa: 'آش از آنِ آشپزخانهٔ مشترک فارسی‌زبان است — واژه و سوپ از کابل تا تهران سفر می‌کنند — اما کاسهٔ افغان امضای خودش را نگه می‌دارد: آبِ بادنجان رومی، تاج چکه، سیر سرخ‌شده. هم خوراک زمستان است و هم خوراک گردهمایی، دیگی که خانه وقتی سرما می‌آید و سفره پر می‌شود می‌پزد.',
            ps: 'آش د ګډ فارسي‌ژبي پخلنځي دی — کلمه او سوپ له کابل تر تهران سفر کوي — خو افغان کاسه خپل لاسلیک ساتي: د رومیانو شوروا، د چکې تاج، سره شوي هوږه. هم د ژمي خواړه دي او هم د غونډې، هغه دېګ چې کور یې کله چې ساړه راځي او دسترخوان ډکېږي پخوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Aush is a thick soup of Iranian and Afghan cuisine built on flat wheat noodles, legumes (chickpeas, kidney beans) and herbs (dill, mint, coriander).',
          fa: 'آش سوپ غلیظ آشپزی ایرانی و افغان است بر رشتهٔ پهن گندم، حبوبات (نخود و لوبیا) و گیاهان (شوید، نعنا، گشنیز).',
          ps: 'آش د ایراني او افغان پخلنځي ګاڼ سوپ دی پر پاستو غنمینو نودلونو، دانو (نخود او لوبیا) او بوټو (شوید، نعنا، دڼیا).',
        },
        source: 'Aush — Wikipedia',
      },
      {
        text: {
          en: 'The Afghan version is usually made with noodles and vegetables in a tomato-based broth, topped with chaka (yoghurt sauce), fried garlic and dried, crushed mint.',
          fa: 'گونهٔ افغان آن بیشتر با رشته و سبزیجات در آبِ بادنجان رومی ساخته می‌شود، با چکه (سس ماست)، سیر سرخ‌شده و نعنای خشک کوبیده بر رو.',
          ps: 'افغان ډول یې ډېر وخت له نودلونو او سبزیو سره د رومیانو په شوروا کې جوړېږي، په چکه (د مستو سس)، سره شوي هوږه او وچه میده شوې نعنا پر سر.',
        },
        source: 'Aush — Wikipedia',
      },
      {
        text: {
          en: 'Aush-e serka, a vinegar-based flat-noodle soup, stands in the same family in the Afghan cuisine reference.',
          fa: 'آش سرکه، سوپ رشتهٔ پهن بر پایهٔ سرکه، در همان خانواده در مرجع آشپزی افغان می‌ایستد.',
          ps: 'آش سرکه، پر سرکه جوړ شوی پاست نودل سوپ، په افغان پخلنځي مرجع کې په هماغه کورنۍ کې ولاړ دی.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
    ],
    sources: [
      { label: 'Aush — Wikipedia', url: 'https://en.wikipedia.org/wiki/Aush' },
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
      { label: 'The Daily Meal — 12 Stops for Soup Around the World', url: 'https://www.thedailymeal.com/travel/12-stops-soup-around-world-slideshow/' },
    ],
    credits: [
      'Hero photograph (a bowl of the noodle soup — flat noodles, chickpeas, kidney beans and herbs; the photograph shows the soup’s Iranian-side bowl, ash reshteh, and is captioned as such): AilinParsa — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['mantu', 'qabuli-palaw', 'shorwa'],
  },
  {
    slug: 'qormah',
    sections: [
      {
        heading: { en: 'First, the onions', fa: 'نخست، پیاز', ps: 'لومړی، پیاز' },
        body: [
          {
            en: 'Every qormah begins the same way, and the beginning is the dish. Onion is caramelised — cooked down until the stew takes its rich, deep colour from it. Only then does tomato go in. The base is built before anything it will carry: qormah is a method first, and a recipe second.',
            fa: 'هر قورمه به یک سان آغاز می‌شود، و آغاز خودِ خوراک است. پیاز کاراملی می‌شود — چنان پخته که خورش رنگ عمیق و پرمایه‌اش را از آن می‌گیرد. تنها آن‌گاه بادنجان رومی می‌آید. پایه پیش از هرچه بر آن سوار شود ساخته می‌شود: قورمه نخست یک روش است، بعد یک دستور.',
            ps: 'هره قورمه په یو ډول پیلېږي، او پیل پخپله خواړه دي. پیاز کاراملي کېږي — دومره پخېږي چې خورش خپل ژور، بډای رنګ ترې واخلي. یوازې بیا رومیان راځي. بنسټ له هر هغه څه مخکې جوړېږي چې هغه به وړي: قورمه لومړی یوه طریقه ده، بیا ترکیب.',
          },
          {
            en: 'After tomato, the house decides. Fruits, spices and vegetables go in — and the main ingredient, meat or vegetable, is added last of all, into a sauce that already knows what it is. Change what goes in last and the colour of the base, and you have changed the qormah entirely, without changing the method at all.',
            fa: 'پس از بادنجان رومی، خانه تصمیم می‌گیرد. میوه‌ها، ادویه و سبزیجات می‌آیند — و مادهٔ اصلی، گوشت یا سبزی، در پایان همه می‌آید، در سسی که از پیش می‌داند چیست. آنچه را در پایان می‌آید و رنگ پایه را عوض کنید، قورمه را به تمامی عوض کرده‌اید، بی‌آنکه روش را هیچ عوض کنید.',
            ps: 'له رومیانو وروسته، کور پرېکړه کوي. مېوې، مسالې او سبزي راځي — او اصلي توکی، غوښه یا سبزي، د ټولو په پای کې راځي، په یوه سس کې چې له مخکې پوهېږي چې څه دی. هغه څه چې په پای کې راځي او د بنسټ رنګ بدل کړئ، قورمه مو په بشپړه توګه بدله کړه، بې له دې چې طریقه مو هېڅ بدله کړې وي.',
          },
        ],
      },
      {
        heading: { en: 'A census of qormahs', fa: 'سرشماری قورمه‌ها', ps: 'د قورمو سرشمېرنه' },
        body: [
          {
            en: 'How many qormahs are there? The Afghan cuisine reference answers in its own words: “There are hundreds of different types of qormahs.” Hundreds is the source’s word, and this page prints it as the source’s word — a measure of the method’s reach, not a count this library has made.',
            fa: 'چند قورمه هست؟ مرجع آشپزی افغان با واژه‌های خودش پاسخ می‌دهد: «صدها نوع مختلف قورمه هست.» صدها واژهٔ منبع است، و این صفحه آن را چون واژهٔ منبع چاپ می‌کند — سنجه‌ای از دامنهٔ روش، نه شماری که این کتابخانه کرده باشد.',
            ps: 'څو قورمې شته؟ د افغان پخلنځي مرجع په خپلو کلمو ځواب ورکوي: «په سلګونو بېلابېل ډوله قورمې شته.» سلګونه د سرچینې کلمه ده، او دا پاڼه یې د سرچینې د کلمې په توګه چاپوي — د طریقې د پراخوالي کچه، نه هغه شمېر چې دې کتابتون کړی وي.',
          },
          {
            en: 'The named family shows the range: qormah-e gosht, the meat qormah; alou bokhara, with sour plums, lentils and cardamom; nadroo, with yoghurt and lotus root; lawand, with yoghurt, turmeric and cilantro; sabzi, spinach and greens; shalgham, turnip, sweet-and-sour. One base, endlessly re-decided — sour, green, white, red.',
            fa: 'خانوادهٔ نام‌دار دامنه را نشان می‌دهد: قورمهٔ گوشت؛ آلو بخارا، با آلوی ترش، عدس و هل؛ نادرو، با ماست و ریشهٔ نیلوفر؛ لوند، با ماست، زردچوبه و گشنیز؛ سبزی، اسفناج و سبزیجات؛ شلغم، ترپ، ترش و شیرین. یک پایه، بی‌پایان از نو تصمیم‌گرفته — ترش، سبز، سفید، سرخ.',
            ps: 'نومول شوې کورنۍ پراخوالی ښيي: د غوښې قورمه؛ آلو بخارا، په تروشو آلو، عدسو او هېل سره؛ نادرو، په مستو او د نیلوفر په ریښه سره؛ لوند، په مستو، کرکم او دڼیا سره؛ سبزي، پالک او شنې؛ شلغم، ټېپر، تروش او خوږ. یو بنسټ، بې پایه له سره پرېکړه شوی — تروش، شین، سپین، سور.',
          },
        ],
      },
      {
        heading: { en: 'Challow is its partner', fa: 'چلو یار آن است', ps: 'چلو یې ملګری دی' },
        body: [
          {
            en: 'A qormah rarely travels alone. It is usually served with challow — plain white rice, cooked to stand grain by grain beside the stew’s richness. And when the house gathers, qormah-e gosht is the dish that comes with palaw: the meat qormah at the centre of the table, the method at its most generous.',
            fa: 'قورمه به ندرت تنها سفر می‌کند. بیشتر با چلو خورده می‌شود — برنج سفید ساده، پخته تا دانه به دانه در کنار پرمایگی خورش بایستد. و وقتی خانه گرد می‌آید، قورمهٔ گوشت خوراکی است که با پلو می‌آید: قورمهٔ گوشت در مرکز سفره، روش در سخاوتمندترین حالتش.',
            ps: 'قورمه په ندرت یوازې سفر کوي. ډېر وخت له چلو سره خوړل کېږي — ساده سپینې وریجې، پخې شوې چې دانه په دانه د خورش د بډایۍ څنګ ته ودرېږي. او کله چې کور راټولېږي، د غوښې قورمه هغه خواړه دي چې له پلاو سره راځي: د غوښې قورمه د دسترخوان په منځ کې، طریقه په خپل تر ټولو سخي حال کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Every qormah begins with caramelised onion, for a richly coloured stew; tomato is added next, and the main ingredient last.',
          fa: 'هر قورمه با پیاز کاراملی آغاز می‌شود، برای خورشی پررنگ؛ بادنجان رومی بعد می‌آید، و مادهٔ اصلی در پایان.',
          ps: 'هره قورمه په کاراملي پیاز پیلېږي، د بډای رنګ خورش لپاره؛ رومیان وروسته راځي، او اصلي توکی په پای کې.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'The reference counts “hundreds of different types of qormahs” — its word, printed here as its word — naming gosht, alou bokhara, nadroo, lawand, sabzi and shalgham among them.',
          fa: 'مرجع «صدها نوع مختلف قورمه» می‌شمارد — واژهٔ خودش، اینجا چون واژهٔ خودش چاپ‌شده — و گوشت، آلو بخارا، نادرو، لوند، سبزی و شلغم را میان آن‌ها نام می‌برد.',
          ps: 'مرجع «په سلګونو بېلابېل ډوله قورمې» شمېري — خپله کلمه یې، دلته د خپلې کلمې په توګه چاپ شوې — او غوښه، آلو بخارا، نادرو، لوند، سبزي او شلغم په کې نوموي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Qormah is usually served with challow, plain white rice.',
          fa: 'قورمه بیشتر با چلو، برنج سفید ساده، خورده می‌شود.',
          ps: 'قورمه ډېر وخت له چلو، ساده سپینو وریجو، سره خوړل کېږي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
    ],
    credits: [
      'Hero photograph (a meat qormah in its onion-and-tomato sauce): Miansari66 — Public domain — via Wikimedia Commons.',
    ],
    related: ['qabuli-palaw', 'aush', 'shorwa'],
  },
  {
    slug: 'kebab-family',
    sections: [
      {
        heading: { en: 'Fire at the street corner', fa: 'آتش در کنار خیابان', ps: 'اور د سړک په غاړه' },
        body: [
          {
            en: 'Afghan kebab lives outdoors: at vendor stalls on street corners and in restaurants, over charcoal, most often lamb. It is fast food and feast food at once — skewers turning in smoke while the bread warms. In Kapisa, in the photograph on this page, a cook fans the fire with a woven mat, the way it is done at a thousand stalls.',
            fa: 'کباب افغان در فضای باز زندگی می‌کند: در دکان‌های کنار خیابان و در رستوران‌ها، بر زغال، بیشتر گوشت بره. هم غذای تند است و هم غذای جشن — سیخ‌ها در دود می‌چرخند وقتی نان گرم می‌شود. در کاپیسا، در عکس این صفحه، آشپزی آتش را با بوریا باد می‌زند، چنان‌که در هزار دکان می‌شود.',
            ps: 'افغان کباب په ازاده فضا کې ژوند کوي: د سړک غاړې دوکانونو او رستورانونو کې، پر سکروټو، ډېر وخت د پسه غوښه. هم تېز خواړه دي او هم د جشن — سیخونه په لوګي کې تاوېږي کله چې ډوډۍ تودېږي. په کاپیسا کې، د دې پاڼې په انځور کې، یو اشپز اور په بوریا پوکی کوي، لکه په زرو دوکانونو کې چې کېږي.',
          },
          {
            en: 'Two rules travel with it. Kebab is served with naan — rice is the exception, not the partner. And over the finished meat the diner sprinkles the sour dusting: sumac, or ghore angoor, dried ground sour grapes, cutting the fat with acid at the table itself.',
            fa: 'دو قانون با آن سفر می‌کند. کباب با نان خورده می‌شود — برنج استثناست، نه یار. و بر گوشت آماده خورنده ترشی می‌پاشد: سماق، یا غورهٔ انگور، انگور ترش خشک کوبیده، که چربی را سر سفره با اسید می‌بُرد.',
            ps: 'دوه قانونونه له هغه سره سفر کوي. کباب له ډوډۍ سره خوړل کېږي — وریجې استثنا ده، نه ملګری. او پر چمتو غوښه خوړونکی تروش پوډر شیندي: سماق، یا غوره انګور، وچ ځمکني تروش انګور، چې په دسترخوان کې غوړ په تېزاب پرې کوي.',
          },
        ],
      },
      {
        heading: { en: 'The secret ingredient', fa: 'مادهٔ راز', ps: 'پټ توکی' },
        body: [
          {
            en: 'Ask a kebab cook what makes it Afghan and he may point at the skewer itself: jijeq — pieces of fat from the sheep’s tail, threaded between the meat, melting into it over the fire. The fat-tail is the flavour engine of the grill, basting every piece from inside the skewer.',
            fa: 'از آشپز کباب بپرسید چه آن را افغان می‌کند و شاید به خود سیخ اشاره کند: جیجق — تکه‌های دنبهٔ گوسفند، نخ‌شده میان گوشت، ذوب‌شونده در آن بر آتش. دنبه موتور طعم کباب است، هر تکه را از درون سیخ چرب می‌کند.',
            ps: 'له کباب اشپز وپوښتئ چې څه هغه افغان کوي او ښايي پخپله سیخ ته اشاره وکړي: جیجق — د پسه د لم غوړ ټوټې، د غوښې په منځ کې تار شوې، پر اور په کې ویلې کېږي. لم د کباب د خوند ماشین دی، هره ټوټه د سیخ له دننه غوړوي.',
          },
          {
            en: 'The family around the fire is wide: lamb chops and ribs on the bone; kofta, ground beef formed on the skewer; chicken, marinaded with onion juice, lemon, yoghurt and black pepper, sometimes saffron; and chopan kebab — skewered lamb chops named for the shepherd, the chopan, whose food it was first.',
            fa: 'خانواده گرد آتش گسترده است: دنده و بره بر استخوان؛ کوفته، گوشت گاو چرخ‌کرده شکل‌گرفته بر سیخ؛ مرغ، خوابانده در آب پیاز، لیمو، ماست و مرچ سیاه، گاه زعفران؛ و چوپان کباب — دنده‌های برهٔ سیخ‌شده نام‌گرفته از چوپان، که نخست خوراک او بود.',
            ps: 'د اور په چاپېر کورنۍ پراخه ده: پسه او پښتۍ پر هډوکي؛ کوفته، ځمکنۍ غوښه پر سیخ جوړه شوې؛ چرګ، د پیاز په اوبو، لیمو، مستو او تور مرچ کې خیس شوی، کله زعفران؛ او چوپان کباب — سیخ شوې د پسه پښتۍ د شپون په نوم، چې لومړی یې خواړه و.',
          },
        ],
        image: {
          src: worldMedia('kebab-family/s1.webp'),
          credit: P('Murcotipton', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chapli_Kebab.jpg'),
          caption: {
            en: 'Chapli kebab — the flat minced-beef patty of the east, fried with its tomato on top.',
            fa: 'چپلی کباب — کباب تخت گوشت چرخ‌کردهٔ شرق، سرخ‌شده با بادنجان رومی‌اش بر رو.',
            ps: 'چپلي کباب — د ختیځ تخت ځمکنۍ غوښې کباب، په رومیانو پر سر سره شوی.',
          },
        },
      },
      {
        heading: { en: 'From maximal seasoning to none', fa: 'از بیشترین ادویه تا هیچ', ps: 'له ډېرې مسالې تر هېڅ' },
        body: [
          {
            en: 'The east adds its own member: chapli kebab, the flat, round minced-beef patty that is a speciality of eastern Afghanistan — its fuller story is banked elsewhere in this library’s research, and this page keeps to its place in the family. Pashtun cooking stretches the family to both extremes at once.',
            fa: 'شرق عضو خودش را می‌افزاید: چپلی کباب، کباب تخت و گرد گوشت چرخ‌کرده که ویژهٔ شرق افغانستان است — داستان کامل‌ترش در پژوهش این کتابخانه در جای دیگر نگه داشته شده، و این صفحه به جایش در خانواده بسنده می‌کند. آشپزی پشتون خانواده را به هر دو سر هم‌زمان می‌کشاند.',
            ps: 'ختیځ خپل غړی زیاتوي: چپلي کباب، تخت، ګرد ځمکنۍ غوښې کباب چې د ختیځ افغانستان ځانګړی دی — بشپړه کیسه یې د دې کتابتون په څېړنه کې بل ځای ساتل شوې، او دا پاڼه په کورنۍ کې د هغه په ځای بس کوي. پښتون پخلنځی کورنۍ دواړو سرونو ته یوځای غځوي.',
          },
          {
            en: 'At one end, sajji — lamb skewered whole-style — and khaddi kebab, grilled on a spit over open fire. At the other end, rosh: lamb cooked with no spices at all. Fire and meat, seasoned to the maximum or not at all — the kebab family holds both, and the naan waits under all of it.',
            fa: 'در یک سر، سجی — برهٔ سیخ‌شده به شیوهٔ کامل — و خدی کباب، کباب‌شده بر سیخ گردان بر آتش باز. در سر دیگر، روش: بره پخته با هیچ ادویه‌ای. آتش و گوشت، ادویه‌دار تا نهایت یا هیچ — خانوادهٔ کباب هر دو را نگه می‌دارد، و نان زیر همهٔ آن‌ها منتظر است.',
            ps: 'په یوه سر کې، سجي — په بشپړ ډول سیخ شوی پسه — او خدي کباب، پر څرخېدونکي سیخ پر ښکاره اور کباب شوی. په بل سر کې، روش: پسه بې له هېڅ مسالې پخ شوی. اور او غوښه، تر پایه مساله‌دار یا هېڅ — د کباب کورنۍ دواړه ساتي، او ډوډۍ د ټولو لاندې منتظره ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Afghan kebab is served with naan; rice is the exception.',
          fa: 'کباب افغان با نان خورده می‌شود؛ برنج استثناست.',
          ps: 'افغان کباب له ډوډۍ سره خوړل کېږي؛ وریجې استثنا ده.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Jijeq — pieces of fat from the sheep’s tail — are threaded onto the skewers for flavour; diners sprinkle sumac or ghore angoor (dried ground sour grapes) over the meat.',
          fa: 'جیجق — تکه‌های دنبهٔ گوسفند — برای طعم بر سیخ‌ها نخ می‌شود؛ خورندگان سماق یا غورهٔ انگور (انگور ترش خشک کوبیده) بر گوشت می‌پاشند.',
          ps: 'جیجق — د پسه د لم غوړ ټوټې — د خوند لپاره پر سیخونو تار کېږي؛ خوړونکي سماق یا غوره انګور (وچ ځمکني تروش انګور) پر غوښه شیندي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Rosh is lamb cooked with no spices at all; khaddi kebab is grilled on a spit over open fire.',
          fa: 'روش بره‌ای است پخته با هیچ ادویه‌ای؛ خدی کباب بر سیخ گردان بر آتش باز کباب می‌شود.',
          ps: 'روش پسه دی بې له هېڅ مسالې پخ شوی؛ خدي کباب پر څرخېدونکي سیخ پر ښکاره اور کبابېږي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia (Pashtun cuisine)',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
    ],
    credits: [
      'Hero photograph (a cook grilling kebab skewers over charcoal in Kapisa province): Staff Sgt. Kyle Brasier, U.S. Air Force — Public domain — via Wikimedia Commons.',
      'Section photograph (chapli kebab): Murcotipton — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['qabuli-palaw', 'naan-varieties', 'shorwa'],
  },
  {
    slug: 'naan-varieties',
    sections: [
      {
        heading: { en: 'Slapped on a wall', fa: 'کوبیده بر دیوار', ps: 'پر دېوال وهل شوې' },
        body: [
          {
            en: 'Afghan bread is flat, and it is baked on a wall. The tanoor — a vertical ground clay oven — heats until its inner wall is fierce, and the baker slaps the wet dough straight onto that wall, where it blisters and browns in minutes. Not every bread takes the wall: tabakhai is cooked instead on a flat, upside-down pan.',
            fa: 'نان افغان پهن است، و بر دیوار پخته می‌شود. تنور — تنور عمودی گلی زمینی — چنان گرم می‌شود که دیوار درونش آتشین است، و نانوا خمیر تر را راست بر همان دیوار می‌کوبد، جایی که در دقیقه‌ها تاول می‌زند و برشته می‌شود. هر نان دیوار را نمی‌گیرد: طبخی در عوض بر تاوهٔ پهن و وارونه پخته می‌شود.',
            ps: 'افغان ډوډۍ تخته ده، او پر دېوال پخېږي. تنور — یو عمودي خټین ځمکنی تنور — دومره تودېږي چې دننه دېوال یې اورین شي، او ډوډۍ پخوونکی لوند خمیر سم پر هغه دېوال وهي، چیرته چې په دقیقو کې پوټکی کوي او نسواري کېږي. هره ډوډۍ دېوال نه نیسي: طبخي په عوض پر یوه تخته، اپوټه تابه پخېږي.',
          },
          {
            en: 'Bread follows the land’s tools. Where there is no tanoor, nomads cook their dough on a convex iron griddle over an open fire; where there are home kitchens, chapati — the thin unleavened griddle bread — is the daily round. The oven changes; the bread does not stop.',
            fa: 'نان از ابزار سرزمین پیروی می‌کند. جایی که تنور نیست، کوچیان خمیرشان را بر تاوهٔ آهنی محدب بر آتش باز می‌پزند؛ جایی که آشپزخانه‌های خانگی‌اند، چپاتی — نان پهن بی‌خمیرمایهٔ تاوه‌ای — دور روزانه است. تنور عوض می‌شود؛ نان نمی‌ایستد.',
            ps: 'ډوډۍ د خاورې له وسایلو پیروي کوي. چیرته چې تنور نشته، کوچیان خپل خمیر پر یوه محدب اوسپنیز ګرډل پر ښکاره اور پخوي؛ چیرته چې کورني پخلنځي دي، چپاتي — نری بې خمیرې ګرډل ډوډۍ — ورځنی ګرد دی. تنور بدلېږي؛ ډوډۍ نه درېږي.',
          },
        ],
        image: {
          src: worldMedia('naan-varieties/s1.webp'),
          credit: P('Miansari66', 'CC0', 'https://commons.wikimedia.org/wiki/File:Afghani_Shorba_with_Kandahari_Naan.JPG'),
          caption: {
            en: 'Kandahari naan beside a bowl of shorba — the bread torn in, as the soup story on this site tells it.',
            fa: 'نان قندهاری در کنار کاسهٔ شوربا — نان تکه‌شده در آن، چنان‌که داستان سوپ این سایت می‌گوید.',
            ps: 'کندهاري ډوډۍ د شوروا کاسې څنګ ته — ډوډۍ په کې ټوټه شوې، لکه د دې سایټ د سوپ کیسه چې وايي.',
          },
        },
      },
      {
        heading: { en: 'The varieties', fa: 'گونه‌ها', ps: 'ډولونه' },
        body: [
          {
            en: 'Naan-e Uzbeki is the northern style — the dough enriched with a little milk and oil before the tandoor. Naan-e Roghani is “oily bread”: brushed with oil or ghee, softer and richer, kept for guests, celebrations and Fridays. Lawash goes the other way — paper-thin and crisp, all crackle.',
            fa: 'نان ازبکی شیوهٔ شمال است — خمیر پیش از تنور با اندکی شیر و روغن پرمایه‌شده. نان روغنی «نان چرب» است: مالیده با روغن یا غی، نرم‌تر و پرمایه‌تر، نگه‌داشته برای مهمانان، جشن‌ها و جمعه‌ها. لواش راه دیگر می‌رود — کاغذنازک و ترد، سراسر تردی.',
            ps: 'ازبکي ډوډۍ د شمال ډول دی — خمیر له تنور مخکې په لږو شیدو او غوړو بډای شوی. روغني ډوډۍ «غوړه ډوډۍ» ده: په غوړو یا غي مالل شوې، نرمه او بډایه، د مېلمنو، لمانځنو او جمعو لپاره ساتل شوې. لواش بل لور ته ځي — کاغذنری او کرکړی، ټول کرکړی.',
          },
          {
            en: 'And the flour itself changes with the land: breads are baked from wheat, barley, maize and other flours, in many shapes and sizes. Encyclopaedia Iranica’s summary, quoted in the bread references, is the floor under all of it: the daily food of most Afghans consists mainly of bread and generous amounts of tea — leavened or unleavened, the bread is the day.',
            fa: 'و خود آرد با سرزمین عوض می‌شود: نان‌ها از گندم، جو، جواری و آردهای دیگر پخته می‌شوند، در شکل‌ها و اندازه‌های بسیار. جمع‌بندی ایرانیکا، آورده‌شده در مراجع نان، کف زیر همهٔ آن است: خوراک روزانهٔ بیشتر افغان‌ها بیشتر نان و مقدار سخاوتمندانهٔ چای است — خمیردار یا بی‌خمیر، نان خودِ روز است.',
            ps: 'او اوړه پخپله له خاورې سره بدلېږي: ډوډۍ له غنمو، اوربشو، جوارو او نورو اوړو پخېږي، په ډېرو شکلونو او کچو. د ایرانیکا لنډیز، د ډوډۍ په مراجعو کې راوړل شوی، د ټولو لاندې بنسټ دی: د ډېرو افغانانو ورځنی خواړه ډېر ډوډۍ او سخي چای دي — خمیر لرونکې یا بې خمیره، ډوډۍ پخپله ورځ ده.',
          },
        ],
      },
      {
        heading: { en: 'Two sources, two shapes', fa: 'دو منبع، دو شکل', ps: 'دوه سرچینې، دوه شکلونه' },
        body: [
          {
            en: 'One honest disagreement stands in the references, and this page prints it rather than settling it. Kabuli.org describes the Uzbeki loaf as oblong, with parallel grooves. The Shun Culture bread survey describes the Uzbek loaf as round and decorated. Both descriptions stand here, side by side: regional loaves differ, and neither shape is printed as the single form of the northern bread.',
            fa: 'یک اختلاف صادقانه در مراجع هست، و این صفحه آن را چاپ می‌کند به جای آنکه فیصله‌اش کند. کابلی‌دات‌ارگ نان ازبکی را دراز، با شیارهای موازی وصف می‌کند. بررسی نان شون‌کالچر نان ازبک را گرد و آراسته وصف می‌کند. هر دو وصف اینجا، پهلو به پهلو می‌ایستند: نان‌های منطقه‌ای فرق می‌کنند، و هیچ‌یک از دو شکل چون شکل یگانهٔ نان شمال چاپ نمی‌شود.',
            ps: 'یو رښتینی اختلاف په مراجعو کې شته، او دا پاڼه هغه چاپوي د دې پر ځای چې پرېکړه یې وکړي. کابلي.ارګ ازبکي ډوډۍ اوږده، په موازي نښو سره بیانوي. د شون کلچر ډوډۍ سروې ازبک ډوډۍ ګرده او سینګار شوې بیانوي. دواړه بیانوونه دلته، څنګ په څنګ ولاړ دي: سیمه‌ییزې ډوډۍ توپیر لري، او هېڅ یو شکل د شمالي ډوډۍ د یوازیني شکل په توګه نه چاپېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Afghan bread is flat, baked in a tanoor — a vertical ground clay oven — the dough slapped onto the hot wall.',
          fa: 'نان افغان پهن است، پخته در تنور — تنور عمودی گلی زمینی — خمیر کوبیده بر دیوار داغ.',
          ps: 'افغان ډوډۍ تخته ده، په تنور کې پخه شوې — یو عمودي خټین ځمکنی تنور — خمیر پر تاوده دېوال وهل شوی.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Naan-e Roghani, “oily bread,” is brushed with oil or ghee — a bread for guests, celebrations and Fridays.',
          fa: 'نان روغنی، «نان چرب»، با روغن یا غی مالیده می‌شود — نانی برای مهمانان، جشن‌ها و جمعه‌ها.',
          ps: 'روغني ډوډۍ، «غوړه ډوډۍ»، په غوړو یا غي مالل کېږي — د مېلمنو، لمانځنو او جمعو لپاره ډوډۍ.',
        },
        source: 'Kabuli.org — Afghan Bread',
      },
      {
        text: {
          en: 'The two bread references describe the Uzbeki loaf differently — oblong with parallel grooves; round and decorated — and this page prints both, settling neither.',
          fa: 'دو مرجع نان نان ازبکی را متفاوت وصف می‌کنند — دراز با شیارهای موازی؛ گرد و آراسته — و این صفحه هر دو را چاپ می‌کند، هیچ‌یک را فیصله نمی‌کند.',
          ps: 'د ډوډۍ دوه مراجع ازبکي ډوډۍ بېل بیانوي — اوږده په موازي نښو؛ ګرده او سینګار شوې — او دا پاڼه دواړه چاپوي، هېڅ یو نه پرېکړه کوي.',
        },
        source: 'Kabuli.org — Afghan Bread; Shun Culture — Naan',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
      { label: 'Kabuli.org — Afghan Bread: Why Naan Is the Heart of Every Meal', url: 'https://www.kabuli.org/blog/2026-03-27-afghan-bread-the-heart-of-every-meal/' },
      { label: 'Shun Culture — Naan: Afghanistan’s staple (quoting Encyclopaedia Iranica)', url: 'https://shunculture.com/dish/naan' },
    ],
    credits: [
      'Hero photograph (a tandoor-baked Afghan naan): Kskhh — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (Kandahari naan with a bowl of shorba): Miansari66 — CC0 — via Wikimedia Commons.',
    ],
    related: ['shorwa', 'qabuli-palaw', 'the-chaikhana'],
  },
  {
    slug: 'the-chapan',
    sections: [
      {
        heading: { en: 'A coat worn like a cape', fa: 'پوشاکی چون شنل پوشیده', ps: 'یو کوټ لکه چپنه اغوستل شوی' },
        body: [
          {
            en: 'Above the perahan tunban, formality has a layer of its own: the chapan, a long coat of Central Asian origin, draped over the shoulders like a cape, or worn over a waistcoat. It is not shrugged into like a jacket; it is placed — the garment a man puts on when the occasion matters.',
            fa: 'بر پیراهن‌تنبان، رسمیت لایهٔ خودش را دارد: چپن، پوشاک دراز با خاستگاه آسیای میانه، انداخته بر شانه‌ها چون شنل، یا پوشیده بر واسکت. چون جاکت شانه‌بالاانداخته نمی‌شود؛ گذاشته می‌شود — پوشاکی که مرد وقتی مناسبت مهم است بر تن می‌کند.',
            ps: 'پر پېراهن تنبان، رسمیت خپله طبقه لري: چپن، یو اوږد کوټ د مرکزي آسیا په اصل، پر اوږو لکه چپنه اچول شوی، یا پر واسکټ اغوستل شوی. لکه جاکټ نه اغوستل کېږي؛ کېښودل کېږي — هغه لباس چې سړی یې کله چې مناسبت مهم وي اغوندي.',
          },
          {
            en: 'The classic chapan is striped silk, and it works: the long coat gives real warmth in winter. Silk, stripes, and the drape over the shoulders — the silhouette is recognised across Central Asia before a word is said.',
            fa: 'چپن کلاسیک ابریشم راه‌راه است، و کار می‌کند: پوشاک دراز در زمستان گرمای واقعی می‌دهد. ابریشم، راه‌راه، و افتادن بر شانه‌ها — سیلوئت آن در سراسر آسیای میانه پیش از هر سخن شناخته می‌شود.',
            ps: 'کلاسیک چپن پټه‌لرونکی ورېښم دی، او کار کوي: اوږد کوټ په ژمي کې رښتینې تودوخه ورکوي. ورېښم، پټې، او پر اوږو غوړېدنه — سیلوېټ یې په ټوله مرکزي آسیا کې له هرې خبرې مخکې پېژندل کېږي.',
          },
        ],
        image: {
          src: worldMedia('the-chapan/s1.webp'),
          credit: P('Ayqironlik', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapan.jpg'),
          caption: {
            en: 'A chapan worn — blue ikat silk, with the tubeteika cap.',
            fa: 'چپنی پوشیده — ابریشم ایکات آبی، با کلاه توبیتایکا.',
            ps: 'اغوستل شوی چپن — شین ایکات ورېښم، د توبیتایکا خولۍ سره.',
          },
        },
      },
      {
        heading: { en: 'The Karzai effect', fa: 'اثر کرزی', ps: 'د کرزی اغېز' },
        body: [
          {
            en: 'In the 2000s the chapan walked onto the world’s front pages, because one man always wore it: President Hamid Karzai, in a green chapan, paired with a karakul hat. News photographs carried the striped silk into every capital — the coat became, for a decade of cameras, Afghanistan’s silhouette.',
            fa: 'در دههٔ ۲۰۰۰ چپن به صفحه‌های نخست جهان راه یافت، چون یک مرد همیشه آن را می‌پوشید: رییس‌جمهور حامد کرزی، در چپن سبز، جفت با کلاه قراقل. عکس‌های خبری ابریشم راه‌راه را به هر پایتخت بردند — آن پوشاک، برای یک دههٔ دوربین‌ها، سیلوئت افغانستان شد.',
            ps: 'په ۲۰۰۰ کلونو کې چپن د نړۍ لومړیو پاڼو ته راغی، ځکه یوه سړي هغه تل اغوسته: ولسمشر حامد کرزی، په شنه چپن کې، د قراقل خولۍ سره جوړه. خبري انځورونو پټه‌لرونکی ورېښم هرې پلازمېنې ته یووړ — هغه کوټ، د کامرو د یوې لسیزې لپاره، د افغانستان سیلوېټ شو.',
          },
          {
            en: 'The outfit was a map worn deliberately. His chapan reflects the traditions of northern Afghanistan; his perahan tunban beneath it reflects the dress of the south. North over south, silk over cotton — one man’s dress carrying two regions of his country into every room.',
            fa: 'آن پوشش نقشه‌ای بود پوشیده به عمد. چپنش بازتاب سنت‌های شمال افغانستان است؛ پیراهن‌تنبانش در زیر آن بازتاب پوشاک جنوب. شمال بر جنوب، ابریشم بر پنبه — پوشاک یک مرد که دو منطقهٔ کشورش را به هر اتاق می‌برد.',
            ps: 'هغه لباس په قصد اغوستل شوې نقشه وه. چپن یې د شمالي افغانستان دودونه منعکس کوي؛ پېراهن تنبان یې تر لاندې د سویل لباس منعکس کوي. شمال پر سویل، ورېښم پر مالوچ — د یوه سړي لباس چې د خپل هېواد دوې سیمې هرې کوټې ته وړي.',
          },
        ],
      },
      {
        heading: { en: 'Silk with a record', fa: 'ابریشم با یک رکورد', ps: 'ورېښم په یوه رېکارډ سره' },
        body: [
          {
            en: 'The chapan’s silk has its own standing in this library: sericulture and the traditional production of silk for weaving were inscribed by UNESCO in 2022, and that record already stands in the Records of this site. The coat on a president’s shoulders is the far end of a thread that begins with silkworms and mulberry leaves — the craft story is told there, and this page only follows the thread to the coat.',
            fa: 'ابریشم چپن جایگاه خودش را در این کتابخانه دارد: پرورش کرم ابریشم و تولید سنتی ابریشم برای بافندگی در ۲۰۲۲ از سوی یونسکو ثبت شد، و آن رکورد از پیش در رکوردهای این سایت ایستاده است. پوشاک بر شانه‌های یک رییس‌جمهور سر دیگر رشته‌ای است که با کرم‌های ابریشم و برگ‌های توت آغاز می‌شود — داستان هنر آنجا گفته شده، و این صفحه تنها رشته را تا پوشاک دنبال می‌کند.',
            ps: 'د چپن ورېښم په دې کتابتون کې خپل ځای لري: د ورېښمو چینجي روزنه او د اوبدلو لپاره د ورېښمو دودیز تولید په ۲۰۲۲ کې یونسکو ثبت کړ، او هغه رېکارډ له مخکې د دې سایټ په رېکارډونو کې ولاړ دی. د ولسمشر پر اوږو کوټ د هغه تار بل سر دی چې د ورېښمو چینجیانو او توت پاڼو څخه پیلېږي — د هنر کیسه هلته ویل شوې، او دا پاڼه یوازې تار تر کوټه تعقیبوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The chapan is a long coat of Central Asian origin, formally draped over the shoulders above the perahan tunban.',
          fa: 'چپن پوشاکی دراز با خاستگاه آسیای میانه است، به رسمیت انداخته بر شانه‌ها بر پیراهن‌تنبان.',
          ps: 'چپن یو اوږد کوټ دی د مرکزي آسیا په اصل، په رسمي ډول پر اوږو اچول شوی پر پېراهن تنبان.',
        },
        source: 'HERA Atlas — Afghanistan: National Dress',
      },
      {
        text: {
          en: 'Chapans gained international recognition in the 2000s because President Hamid Karzai always wore a green one, paired with a karakul hat.',
          fa: 'چپن‌ها در دههٔ ۲۰۰۰ شناخت جهانی یافتند چون رییس‌جمهور حامد کرزی همیشه یکی سبز می‌پوشید، جفت با کلاه قراقل.',
          ps: 'چپنونو په ۲۰۰۰ کلونو کې نړیوال پېژندنه ومونده ځکه ولسمشر حامد کرزی تل یو شین اغوسته، د قراقل خولۍ سره جوړه.',
        },
        source: 'Afghan clothing — Wikipedia',
      },
      {
        text: {
          en: 'Karzai’s chapan reflects traditions of northern Afghanistan, while his perahan tunban reflects the dress of the south.',
          fa: 'چپن کرزی بازتاب سنت‌های شمال افغانستان است، در حالی که پیراهن‌تنبانش بازتاب پوشاک جنوب است.',
          ps: 'د کرزی چپن د شمالي افغانستان دودونه منعکس کوي، په داسې حال کې چې پېراهن تنبان یې د سویل لباس منعکس کوي.',
        },
        source: 'Hürriyet Daily News — “Modern or traditional?”',
      },
    ],
    sources: [
      { label: 'HERA Atlas — Afghanistan: National Dress', url: 'https://hera.masegoinc.com/dashboard/country/AFG/atlas' },
      { label: 'Afghan clothing — Wikipedia', url: 'https://en.wikipedia.org/wiki/Afghan_clothing' },
      { label: 'Hürriyet Daily News — “Modern or traditional?”', url: 'https://www.hurriyetdailynews.com/modern-or-traditional-7169' },
    ],
    credits: [
      'Hero photograph (President Hamid Karzai in his green chapan and karakul cap, Kabul, 2012): Pete Souza — Public domain — via Wikimedia Commons.',
      'Section photograph (a chapan worn, blue ikat silk): Ayqironlik — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['perahan-tunban', 'karakul', 'afghan-carpets'],
  },  // ---- Wave 11: Culture II — Codes, Faith & Scripts ----
  {
    slug: 'calligraphy-of-herat',
    sections: [
      {
        heading: { en: 'The prince who wrote', fa: 'شاهزاده‌ای که می‌نوشت', ps: 'هغه شهزاده چې لیکل یې کول' },
        body: [
          {
            en: 'Baysunghur (1397–1433), a Timurid prince ruling in Herat, was himself a fine calligrapher — and a patron whose imperial workshop produced luxurious manuscripts now scattered among the world’s museums. In his Herat, the written page was the court’s highest art object, and the prince judged it with a practitioner’s eye.',
            fa: 'بایسنقر (۱۳۹۷–۱۴۳۳)، شاهزاده‌ای تیموری فرمانروا در هرات، خود خوشنویسی خوب بود — و پشتیبانی که کارگاه شاهانه‌اش نسخه‌های خطی مجللی ساخت که اکنون در موزیم‌های جهان پراکنده‌اند. در هرات او، صفحهٔ نوشته‌شده بلندترین شیء هنری دربار بود، و شاهزاده آن را با چشم اهل فن داوری می‌کرد.',
            ps: 'بایسنقر (۱۳۹۷–۱۴۳۳)، په هرات کې یو تیموري شهزاده واکمن، پخپله ښه خطاط و — او یو ملاتړی چې شاهي کارګاه یې هغه مجلل لاسکښلي جوړ کړل چې نن د نړۍ په موزیمونو کې خپاره دي. د هغه په هرات کې، لیکل شوې پاڼه د دربار تر ټولو لوړ هنري څیز و، او شهزاده هغه د اهل فن په سترګه څارله.',
          },
          {
            en: 'In AH 830 / AD 1427, Sa’di’s Gulistan was copied for Baysunghur in Herat, its calligraphy by Ja’far, head of the prince’s atelier. Ja’far’s own workshop report of about 1430 describes how such a book was made — the calligrapher, the illuminator and the painter working one page between them.',
            fa: 'در ۸۳۰ هجری / ۱۴۲۷ میلادی، گلستان سعدی برای بایسنقر در هرات نسخه‌برداری شد، خوشنویسی‌اش از جعفر، رییس کارگاه شاهزاده. گزارش کارگاه خود جعفر از حدود ۱۴۳۰ شرح می‌دهد چنین کتابی چگونه ساخته می‌شد — خوشنویس، مذهب و نقاش یک صفحه را میان خود کار می‌کردند.',
            ps: 'په ۸۳۰ هجري / ۱۴۲۷ میلادي کې، د سعدي ګلستان د بایسنقر لپاره په هرات کې نقل شو، خطاطي یې د جعفر، د شهزاده د کارګاه مشر. د جعفر خپل کارګاه راپور له شاوخوا ۱۴۳۰ شرح کوي چې داسې کتاب څنګه جوړېده — خطاط، مذهب او نقاش یوه پاڼه په خپل منځ کې کار کاوه.',
          },
        ],
        image: {
          src: worldMedia('calligraphy-of-herat/s1.webp'),
          credit: P('Amir Khalil / Jafar Tabrizi', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_rescue_at_sea._From_Prince_Baysunghur%27s_Rose_Garden_(Gulistan)_(CBL_Per_119,_f.15v).jpg'),
          caption: {
            en: 'A folio of Baysunghur’s Gulistan (Herat, 1427): Ja’far’s calligraphy above Amir Khalil’s painting of a rescue at sea.',
            fa: 'برگی از گلستان بایسنقر (هرات، ۱۴۲۷): خوشنویسی جعفر بر فراز نقاشی امیر خلیل از نجاتی در دریا.',
            ps: 'د بایسنقر د ګلستان یوه پاڼه (هرات، ۱۴۲۷): د جعفر خطاطي د امیر خلیل د سمندر د ژغورنې نقاشۍ له پاسه.',
          },
        },
      },
      {
        heading: { en: 'The scribes of Herat', fa: 'کاتب‌های هرات', ps: 'د هرات کاتبان' },
        body: [
          {
            en: 'Shams al-Din Muhammad al-Harawi, called Shams Baysunghuri, calligraphed a Humay u Humayun at Baysunghur’s workshop in Herat, dated AH 831 / 1427–28 — its text in nasta’liq, its headings in white or gold thuluth. Two scripts on one page, each given its rank.',
            fa: 'شمس‌الدین محمد الهراوی، شمس بایسنقری نامیده، همای و همایونی را در کارگاه بایسنقر در هرات خوشنویسی کرد، تاریخ‌خوردهٔ ۸۳۱ هجری / ۱۴۲۷–۲۸ — متنش به نستعلیق، عنوان‌هایش به ثلث سفید یا طلایی. دو خط بر یک صفحه، هر یک رتبه‌اش داده‌شده.',
            ps: 'شمس‌الدین محمد الهراوي، شمس بایسنقري بلل شوی، همای او همایون د بایسنقر په کارګاه کې په هرات کې خطاطي کړ، ۸۳۱ هجري / ۱۴۲۷–۲۸ نېټه — متن یې په نستعلیق، سرلیکونه یې په سپین یا طلایي ثلث. پر یوه پاڼه دوه کرښې، هرې ته یې رتبه ورکړل شوې.',
          },
          {
            en: 'A generation later, Sultan ‘Ali Mashhadi was a favoured calligrapher of Sultan Husayn Bayqara (r. 1470–1506), Herat’s last Timurid ruler. His copy of the Sultan’s Divan, dated 905 AH / 1500 CE and made in Herat — the opening photographed at this page’s head — is written on coloured papers in stencilled, painted margins: the writing framed like a garden wall around a garden.',
            fa: 'یک نسل بعد، سلطان‌علی مشهدی خوشنویس محبوب سلطان حسین بایقرا (حکومت ۱۴۷۰–۱۵۰۶)، واپسین فرمانروای تیموری هرات، بود. نسخه‌اش از دیوان سلطان، تاریخ‌خوردهٔ ۹۰۵ هجری / ۱۵۰۰ میلادی و ساخته در هرات — گشایش عکس‌گرفته در سر این صفحه — بر کاغذهای رنگی در حاشیه‌های شابلونی و نقاشی‌شده نوشته شده است: نوشتن قاب‌شده چون دیوار باغی پیرامون باغی.',
            ps: 'یو نسل وروسته، سلطان علي مشهدي د سلطان حسین بایقرا (واکمني ۱۴۷۰–۱۵۰۶)، د هرات وروستی تیموري واکمن، خوښ خطاط و. د سلطان د دیوان نقل یې، ۹۰۵ هجري / ۱۵۰۰ میلادي نېټه او په هرات کې جوړ شوی — هغه پرانیسته چې د دې پاڼې په سر کې انځور شوې — پر رنګه کاغذونو په شابلوني، نقاشي شویو څنډو کې لیکل شوی: لیکنه د باغ دیوال په څېر د باغ شاوخوا قاب شوې.',
          },
        ],
      },
      {
        heading: { en: 'Writing without ink', fa: 'نوشتن بی‌جوهر', ps: 'بې رنګه لیکنه' },
        body: [
          {
            en: 'In late-15th-century Herat, calligraphers also wrote without ink: in the technique called qat’ or qata’i, each letter was cut out of coloured paper with a knife and pasted onto a contrasting sheet. The Smithsonian states it plainly: the art of decoupage originated in late-fifteenth-century Herat. A folio of Husayn Mirza’s Divan, made in Herat about 1490, survives in white nasta’liq executed this way — writing as cut paper, letter by letter.',
            fa: 'در اواخر سدهٔ پانزدهم در هرات، خوشنویسان بی‌جوهر نیز می‌نوشتند: در فنّی به نام قطع یا قطاعی، هر حرف با چاقو از کاغذ رنگی بریده و بر برگی متضاد چسبانده می‌شد. اسمیتسونیان آن را آشکارا می‌گوید: هنر دکوپاژ در اواخر سدهٔ پانزدهم در هرات پدید آمد. برگی از دیوان حسین میرزا، ساخته در هرات حدود ۱۴۹۰، به نستعلیق سفید اجراشده با همین شیوه مانده است — نوشتن چون کاغذ بریده، حرف‌به‌حرف.',
            ps: 'د پنځلسمې پېړۍ په وروستیو کې په هرات کې، خطاطانو بې له رنګه هم لیکل کول: په هغه فن کې چې قطع یا قطاعی بلل کېږي، هر توری په چاقو له رنګه کاغذه پرې کېده او پر یوه مخالف پاڼه سرېښ کېده. سمیتسونین یې په ښکاره وايي: د دېکوپاژ هنر د پنځلسمې پېړۍ په وروستیو کې په هرات کې پیدا شو. د حسین میرزا د دیوان یوه پاڼه، په هرات کې شاوخوا ۱۴۹۰ جوړه شوې، په سپین نستعلیق په همدې ډول اجرا شوې پاتې ده — لیکنه لکه پرې شوی کاغذ، توری په توری.',
          },
          {
            en: 'Herat’s calligraphy is the script-side of the same court culture as Behzad’s miniature style, inscribed by UNESCO in 2025 and kept in this library’s Records: the Timurid page was built by calligrapher, illuminator and painter together, and in Herat all three reached their height in the same rooms.',
            fa: 'خوشنویسی هرات سوی خطی همان فرهنگ درباری است که سبک مینیاتور بهزاد، ثبت‌شده از سوی یونسکو در ۲۰۲۵ و نگه‌داشته در اسناد این کتابخانه: صفحهٔ تیموری از سوی خوشنویس، مذهب و نقاش با هم ساخته می‌شد، و در هرات هر سه در همان اتاق‌ها به اوجشان رسیدند.',
            ps: 'د هرات خطاطي د هماغه درباري کلتور کرښه‌خوا ده لکه د بهزاد مینیاتور ډول، په ۲۰۲۵ کې د یونسکو له خوا ثبت شوی او د دې کتابتون په رېکارډونو کې ساتل شوی: تیموري پاڼه د خطاط، مذهب او نقاش په ګډه جوړېده، او په هرات کې درې واړه په هماغو خونو کې خپل اوج ته ورسېدل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Sa’di’s Gulistan was copied for Prince Baysunghur in Herat in AH 830 / AD 1427, its calligraphy by Ja’far, head of the prince’s atelier.',
          fa: 'گلستان سعدی برای شاهزاده بایسنقر در هرات در ۸۳۰ هجری / ۱۴۲۷ میلادی نسخه‌برداری شد، خوشنویسی‌اش از جعفر، رییس کارگاه شاهزاده.',
          ps: 'د سعدي ګلستان د شهزاده بایسنقر لپاره په هرات کې په ۸۳۰ هجري / ۱۴۲۷ میلادي کې نقل شو، خطاطي یې د جعفر، د شهزاده د کارګاه مشر.',
        },
        source: 'Chester Beatty Library — via Museum With No Frontiers',
      },
      {
        text: {
          en: 'Sultan ‘Ali Mashhadi’s copy of the Divan of Sultan Husayn Baiqara, dated 905 AH / 1500 CE and made in Herat, is written on coloured papers in stencilled, painted margins.',
          fa: 'نسخهٔ سلطان‌علی مشهدی از دیوان سلطان حسین بایقرا، تاریخ‌خوردهٔ ۹۰۵ هجری / ۱۵۰۰ میلادی و ساخته در هرات، بر کاغذهای رنگی در حاشیه‌های شابلونی و نقاشی‌شده نوشته شده است.',
          ps: 'د سلطان علي مشهدي نقل د سلطان حسین بایقرا له دیوانه، ۹۰۵ هجري / ۱۵۰۰ میلادي نېټه او په هرات کې جوړ شوی، پر رنګه کاغذونو په شابلوني، نقاشي شویو څنډو کې لیکل شوی.',
        },
        source: 'The Metropolitan Museum of Art — object 1982.120.1',
      },
      {
        text: {
          en: 'The Smithsonian records that the art of decoupage — qata’i, letters cut from coloured paper — originated in late-fifteenth-century Herat.',
          fa: 'اسمیتسونیان ثبت می‌کند که هنر دکوپاژ — قطاعی، حروف بریده از کاغذ رنگی — در اواخر سدهٔ پانزدهم در هرات پدید آمد.',
          ps: 'سمیتسونین ثبتوي چې د دېکوپاژ هنر — قطاعی، له رنګه کاغذه پرې شوي توري — د پنځلسمې پېړۍ په وروستیو کې په هرات کې پیدا شو.',
        },
        source: 'Smithsonian National Museum of Asian Art — object F1929.66',
      },
    ],
    sources: [
      { label: 'Chester Beatty — Prince Baysunghur’s Gulistan (MWNF)', url: 'https://islamicart.museumwnf.org/database_item.php?id=object;EPM;ir;Mus21;21;en' },
      { label: 'The Met — Divan of Sultan Husayn Baiqara, 1982.120.1', url: 'http://www.metmuseum.org/art/collection/search/453164?img=11' },
      { label: 'Smithsonian NMAA — Divan folio in qata’i, F1929.66', url: 'https://asia.si.edu/explore-art-culture/collections/search/edanmdm:fsg_F1929.66/' },
      { label: 'Austrian National Library — Humay u Humayun (MWNF)', url: 'https://islamicart.museumwnf.org/database_item.php?id=object;EPM;at;Mus24;4;en' },
    ],
    credits: [
      'Hero photograph (opening of the Divan of Sultan Husayn Baiqara, Herat, 1500): calligraphy by Sultan Ali Mashhadi — CC0, The Metropolitan Museum of Art (Open Access) — via Wikimedia Commons.',
      'Section miniature (folio of Baysunghur’s Gulistan, Herat, 1427): Amir Khalil / Jafar Tabrizi — Public domain — via Wikimedia Commons.',
    ],
    related: ['behzad', 'sultan-ali-mashhadi', 'timurid-herat-gawhar-shad'],
  },

  // ── Wave 14 — Economy & Craft (bank 32 §7) ────────────────────────────────
  {
    slug: 'raisin-houses',
    sections: [
      {
        heading: { en: 'Two ways to dry a grape', fa: 'دو راه خشکاندن انگور', ps: 'د انګورو وچولو دوه لارې' },
        body: [
          {
            en: 'Afghanistan’s oldest factory has no machines: a mud-brick house about three metres wide, its walls pierced for air. Inside it, green kishmish grapes dry slowly in the shade and moving air — the method the USDA’s 1970 survey of the trade describes — keeping their pale gold colour instead of the sun’s dark red.',
            fa: 'کهن‌ترین کارخانهٔ افغانستان ماشینی ندارد: خانه‌ای خشتی نزدیک سه متر پهنا، با دیوارهای سوراخ‌دار برای هوا. درونش، انگور کشمش سبز آرام در سایه و هوای روان خشک می‌شود — روشی که پیمایش ۱۹۷۰ USDA از این تجارت وصف می‌کند — و رنگ طلایی کمرنگش را نگه می‌دارد، نه سرخ تیرهٔ آفتاب را.',
            ps: 'د افغانستان تر ټولو پخوانۍ فابریکه ماشین نه لري: یو خټین کور شاوخوا درې متره پلن، دېوالونه یې د هوا لپاره سوري شوي. دننه یې، شنه کشمش انګور په سیوري او روانه هوا کې ورو وچېږي — هغه طریقه چې د سوداګرۍ په اړه د USDA ۱۹۷۰ سروې بیانوي — او خپل زېړ طلایي رنګ ساتي، د لمر تیاره سور نه.',
          },
          {
            en: 'The other way is the sun’s: red aftabi raisins, dried in the open on roofs and ground. Two buildings of knowledge, then — the shaded house and the open sky — and between them, in the valleys the 1970 account names around Kabul and the Koh-i-Daman, a harvest measured in hundreds of thousands of tons.',
            fa: 'راه دیگر از آن آفتاب است: کشمش سرخ آفتابی، خشک‌شده در فضای باز بر بام‌ها و زمین. پس دو بنای دانش — خانهٔ سایه‌دار و آسمان باز — و میانشان، در دره‌هایی که روایت ۱۹۷۰ پیرامون کابل و کوه‌دامن نام می‌برد، برداشتی به صدها هزار تن.',
            ps: 'بله لار د لمر ده: سره افتابي ممیز، په خلاصه هوا پر بامونو او ځمکه وچ شوي. نو دوه د پوهې ودانۍ — سیوري لرونکی کور او خلاص اسمان — او ترمنځ یې، په هغو درو کې چې ۱۹۷۰ روایت یې د کابل او کوه‌دامان چاپېر نومونه اخلي، په سلګونو زره ټنه لو.',
          },
        ],
      },
      {
        heading: { en: 'The 1970 ledger', fa: 'دفتر ۱۹۷۰', ps: 'د ۱۹۷۰ دفتر' },
        body: [
          {
            en: 'The numbers that survive are dated, and this page keeps their date on them. The USDA’s Foreign Agriculture of 23 March 1970 counted fresh and dried fruit exports rising from US$14.4 million in 1963 to US$30 million in 1969 — fruit was the young export economy’s first earner.',
            fa: 'ارقامی که مانده‌اند تاریخ‌دارند، و این صفحه تاریخشان را بر آن‌ها نگه می‌دارد. «کشاورزی خارجی» USDA در ۲۳ مارچ ۱۹۷۰ صادرات میوهٔ تازه و خشک را از ۱۴٫۴ میلیون دالر در ۱۹۶۳ تا ۳۰ میلیون دالر در ۱۹۶۹ شمرد — میوه نخستین درآمدزای اقتصاد صادراتی جوان بود.',
            ps: 'هغه شمېرې چې پاتې دي نېټه لري، او دا پاڼه یې نېټه پرې ساتي. د USDA «بهرنۍ کرنه» د ۱۹۷۰ د مارچ په ۲۳مه د تازه او وچو مېوو صادرات له ۱۴٫۴ میلیونه ډالرو په ۱۹۶۳ کې تر ۳۰ میلیونه ډالرو په ۱۹۶۹ کې وشمېرل — مېوه د ځوان صادراتي اقتصاد لومړۍ ګټونکې وه.',
          },
          {
            en: 'For 1969 the same account gives about 200,000 tons of grapes harvested, mostly the Kishmish variety, and about 130,000 tons of grapes turned into some 34,000 tons of raisins — most of them exported, with India and the Soviet Union the leading markets. Read those as a photograph of 1970, not a claim about today.',
            fa: 'برای ۱۹۶۹ همان روایت حدود ۲۰۰٬۰۰۰ تن انگور برداشت‌شده می‌دهد، بیشتر از نوع کشمش، و حدود ۱۳۰٬۰۰۰ تن انگور بدل‌شده به نزدیک ۳۴٬۰۰۰ تن کشمش — بیشترش صادرشده، با هند و اتحاد شوروی بازارهای پیشرو. این‌ها را عکس ۱۹۷۰ بخوان، نه ادعایی دربارهٔ امروز.',
            ps: 'د ۱۹۶۹ لپاره هماغه روایت شاوخوا ۲۰۰٬۰۰۰ ټنه راټول شوي انګور ورکوي، زیاتره د کشمش ډول، او شاوخوا ۱۳۰٬۰۰۰ ټنه انګور په شاوخوا ۳۴٬۰۰۰ ټنه ممیزو بدل شوي — ډېری یې صادر شوي، په هند او شوروي اتحاد سره مخکښ بازارونه. دا د ۱۹۷۰ انځور ولوله، د نن په اړه دعوه نه.',
          },
        ],
      },
      {
        heading: { en: 'The trade today', fa: 'تجارت امروز', ps: 'نن ورځ سوداګري' },
        body: [
          {
            en: 'The buyers’ names outlasted the century. A 2020 study of the grape and raisin trade, working from FAO and ITC figures for 2006–2018, finds India, Russia and Pakistan still the stable markets — the same geography the 1970 ledger knew, in new flags.',
            fa: 'نام خریداران از سده بیشتر زیست. مطالعهٔ ۲۰۲۰ تجارت انگور و کشمش، کارکرده با ارقام FAO و ITC برای ۲۰۰۶–۲۰۱۸، هند، روسیه و پاکستان را هنوز بازارهای پایدار می‌یابد — همان جغرافیای دفتر ۱۹۷۰، با پرچم‌های نو.',
            ps: 'د پېرودونکو نومونه له پېړۍ زیات وژوندېدل. د انګورو او ممیزو سوداګرۍ ۲۰۲۰ څېړنه، د ۲۰۰۶–۲۰۱۸ لپاره د FAO او ITC شمېرو سره کار کوونکې، هند، روسیه او پاکستان لا هم باثباته بازارونه مومي — هماغه جغرافیه چې ۱۹۷۰ دفتر پېژانده، په نویو بېرغونو کې.',
          },
          {
            en: 'And the work is still hands: sorting, as in this page’s photograph from Kandahar in 2010, berry by berry. The raisin houses themselves still stand in the northern valleys — this library holds no licence-clean photograph of one, so it shows the sorting instead, and says so.',
            fa: 'و کار هنوز دست است: پاک‌کردن، چون در عکس این صفحه از قندهار در ۲۰۱۰، دانه به دانه. خود کشمش‌خانه‌ها هنوز در دره‌های شمالی ایستاده‌اند — این کتابخانه عکس آزاد از نظر مجوزی از هیچ‌یک ندارد، پس به جایش پاک‌کردن را نشان می‌دهد، و همین را می‌گوید.',
            ps: 'او کار لا هم لاسونه دي: پاکول، لکه د دې پاڼې په انځور کې له کندهاره په ۲۰۱۰ کې، دانه په دانه. خپله کشمش خانې لا هم په شمالي درو کې ولاړې دي — دا کتابتون د هېڅ یوې جواز‌پاک انځور نه لري، نو پر ځای یې پاکول ښيي، او همدا وايي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Green kishmish is shade-dried in ventilated mud-brick raisin houses (kishmishkhana) about three metres wide; red aftabi is sun-dried (USDA, 1970).',
          fa: 'کشمش سبز در کشمش‌خانه‌های خشتی هوادار نزدیک سه متر پهنا در سایه خشک می‌شود؛ آفتابی سرخ در آفتاب (USDA، ۱۹۷۰).',
          ps: 'شنه کشمش په هوا لرونکو خټینو کشمش خانو کې شاوخوا درې متره پلنو کې په سیوري کې وچېږي؛ سره افتابي په لمر کې (USDA، ۱۹۷۰).',
        },
        source: 'USDA — Foreign Agriculture (23 March 1970)',
      },
      {
        text: {
          en: 'The 1970 USDA account counts about 130,000 tons of grapes made into some 34,000 tons of raisins in 1969, most of them exported.',
          fa: 'روایت ۱۹۷۰ USDA حدود ۱۳۰٬۰۰۰ تن انگور را بدل‌شده به نزدیک ۳۴٬۰۰۰ تن کشمش در ۱۹۶۹ می‌شمارد، بیشترش صادرشده.',
          ps: 'د USDA ۱۹۷۰ روایت شاوخوا ۱۳۰٬۰۰۰ ټنه انګور په ۱۹۶۹ کې په شاوخوا ۳۴٬۰۰۰ ټنه ممیزو بدل شوي شمېري، ډېری یې صادر شوي.',
        },
        source: 'USDA — Foreign Agriculture (23 March 1970)',
      },
      {
        text: {
          en: 'A 2020 study (FAO/ITC data, 2006–2018) finds India, Russia and Pakistan the stable markets for Afghan grapes and raisins.',
          fa: 'مطالعهٔ ۲۰۲۰ (داده‌های FAO/ITC، ۲۰۰۶–۲۰۱۸) هند، روسیه و پاکستان را بازارهای پایدار انگور و کشمش افغان می‌یابد.',
          ps: '۲۰۲۰ څېړنه (د FAO/ITC ډیټا، ۲۰۰۶–۲۰۱۸) هند، روسیه او پاکستان د افغان انګورو او ممیزو باثباته بازارونه مومي.',
        },
        source: 'Journal of Eastern Mediterranean Studies — Afghan grape & raisin trade (2020)',
      },
    ],
    sources: [
      { label: 'USDA — Foreign Agriculture, 23 March 1970 (Google Books)' },
      { label: 'JEMT — Afghan grape & raisin trade study (2020)', url: 'https://jemt.az/en/article/view/63' },
    ],
    credits: [
      'Hero photograph: SSGT Sarah Brown / NATO Training Mission-Afghanistan — public domain — via Wikimedia Commons.',
    ],
    related: ['kandahar-pomegranates', 'the-bazaars', 'the-saffron-trade'],
  },

  {
    slug: 'kapisa-wine',
    sections: [
      {
        heading: { en: 'A name inside a grammar', fa: 'نامی در دل یک دستور زبان', ps: 'په یوه ګرامر کې یو نوم' },
        body: [
          {
            en: 'The oldest grammar of Sanskrit, Pāṇini’s Aṣṭādhyāyī, was composed around the fourth century BCE. In its fourth book, a rule forms adjectives from place-names — and among the words it builds stands kāpiśāyana, from Kapiśa, which the commentarial tradition explains as that country’s wine.',
            fa: 'کهن‌ترین دستور زبان سانسکریت، اشتهادیاییِ پانینی، حدود قرن چهارم پیش از میلاد نوشته شد. در کتاب چهارم‌اش، قاعده‌ای از نام جاها صفت می‌سازد — و در میان واژه‌هایی که می‌سازد کاپیشایانه ایستاده است، از کاپیشه، که سنت شرح‌نویسی آن را شراب آن سرزمین می‌داند.',
            ps: 'د سانسکریټ تر ټولو پخوانی ګرامر، د پانيني اشټادیایي، شاوخوا څلورمه پېړۍ مخزېږد لیکل شوی دی. په څلورم کتاب کې یې یو قاعده له ځای‌نومونو صفتونه جوړوي — او په جوړو شویو کلمو کې کاپیشایانه ولاړه ده، له کاپیشې څخه، چې د شرحې دود یې د هغه هېواد شراب بولي.',
          },
          {
            en: 'The scholar V. S. Agrawala, whose India as Known to Pāṇini reads the grammar as a gazetteer of the ancient world, records the word plainly: kāpiśāyana was a wine, and it carried the name of the land that made it. A drink enters a grammar only when travellers have carried its name a long way.',
            fa: 'دانشمند و. س. اگراوالا، که کتاب «هندِ شناخته‌شده نزد پانینی» او دستور را چون جغرافیای جهان باستان می‌خواند، این واژه را روشن ثبت کرده است: کاپیشایانه شرابی بود و نام سرزمینی را داشت که آن را می‌ساخت. نوشیدنی تنها آن‌گاه به دستور زبان راه می‌یابد که مسافران نامش را راهی دراز برده باشند.',
            ps: 'پوه و. س. اګراوالا، چې کتاب یې «پانيني ته پېژندل شوی هند» ګرامر د لرغونې نړۍ د جغرافیې په توګه لولي، دا کلمه روښانه ثبت کړې ده: کاپیشایانه یو شراب و او د هغه هېواد نوم یې درلود چې جوړ یې کړی و. یو څښاک یوازې هغه وخت ګرامر ته ننوځي چې مسافرو یې نوم اوږده لار وړی وي.',
          },
        ],
      },
      {
        heading: { en: 'The land behind the name', fa: 'سرزمین پشت نام', ps: 'د نوم شاته ځمکه' },
        body: [
          {
            en: 'Kapiśa was a real kingdom, set in the valleys north of Kabul where the Hindu Kush foothills break toward the Kohistan plain. Its capital — a city Greek and Chinese writers also knew — is placed by archaeologists at Begram, in what is today Parwan province.',
            fa: 'کاپیشه پادشاهی‌ای واقعی بود، در دره‌های شمال کابل، آنجا که دامنه‌های هندوکش به سوی جلگهٔ کوهستان می‌شکنند. پایتخت‌اش — شهری که نویسندگان یونانی و چینی نیز می‌شناختند — باستان‌شناسان آن را در بگرام می‌دانند، در ولایت پروانِ امروز.',
            ps: 'کاپیشه یوه رښتینې پاچاهي وه، د کابل شمال په درو کې، هلته چې د هندوکش لمنې د کوهستان دښتې ته ماتېږي. پلازمېنه یې — هغه ښار چې یوناني او چینایي لیکوالو هم پېژانده — لرغونپوهان یې په بګرام کې بولي، د نن په پروان ولایت کې.',
          },
          {
            en: 'That placement is worth stating plainly: the modern province of Kapisa, north-east of Kabul, carries the old kingdom’s name and its eastern valleys, while the capital itself stood just over the modern line in Parwan. The name travelled down the centuries; the map moved underneath it.',
            fa: 'این جای‌شناسی را باید روشن گفت: ولایت کاپیسای امروز، در شمال‌شرق کابل، نام پادشاهی کهن و دره‌های شرقی‌اش را دارد، و پایتخت خود درست آن‌سوی خط امروز در پروان ایستاده بود. نام از قرن‌ها گذشت؛ نقشه در زیر آن جابه‌جا شد.',
            ps: 'دا ځای‌پېژندنه باید روښانه وویل شي: د نن کاپیسا ولایت، د کابل شمال ختیځ ته، د زړې پاچاهۍ نوم او ختیځې درې لري، او پلازمېنه پخپله د نن کرښې هغه غاړې ته په پروان کې ولاړه وه. نوم له پېړیو تېر شو؛ نقشه یې لاندې وخوځېده.',
          },
        ],
      },
      {
        heading: { en: 'What survives of the wine', fa: 'از شراب چه مانده است', ps: 'له شرابو څه پاتې دي' },
        body: [
          {
            en: 'No vineyard in today’s Kapisa claims descent from the wine Pāṇini’s readers knew, and no press, cellar or cup of it survives. What survives is the word — a place so known for one product that the product took the place’s name.',
            fa: 'هیچ تاکستانی در کاپیسای امروز ادعای پیوند با شرابی را ندارد که خوانندگان پانینی می‌شناختند، و هیچ دستگاه فشردن، سرداب یا جامی از آن نمانده است. آنچه مانده خود واژه است — جایی چندان شناخته به یک محصول که محصول نام جا را گرفت.',
            ps: 'د نن په کاپیسا کې هېڅ انګور باغ له هغه شرابو سره د تړاو ادعا نه کوي چې د پانيني لوستونکو پېژندل، او هېڅ یې فشاري آله، زیرزمیني یا جام نه دی پاتې. پاتې پخپله کلمه ده — یو ځای په یوه محصول دومره پېژندل شوی چې محصول د ځای نوم واخیست.',
          },
          {
            en: 'Kapisa’s valleys still grow grapes among their orchards, as the Kohistan country always has. The grammar’s small adjective is the receipt: some twenty-three centuries ago, this province’s wine was famous enough to become a dictionary word.',
            fa: 'دره‌های کاپیسا هنوز در میان باغ‌های‌شان انگور می‌پرورند، چنان‌که سرزمین کوهستان همیشه پرورده است. آن صفت کوچک در دستور، رسید است: حدود بیست‌وسه قرن پیش، شراب این ولایت چندان نام‌آور بود که واژه‌ای در فرهنگ شود.',
            ps: 'د کاپیسا درې اوس هم په باغونو کې انګور روزي، لکه د کوهستان ځمکې چې تل روزلي دي. په ګرامر کې هغه کوچنی صفت رسید دی: شاوخوا درویشت پېړۍ پخوا، د دې ولایت شراب دومره مشهور و چې د قاموس کلمه شو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Pāṇini’s Aṣṭādhyāyī (IV.2.99) forms kāpiśāyana from Kapiśa, and the commentarial tradition glosses it as Kapisa’s wine.', fa: 'اشتهادیاییِ پانینی (IV.2.99) کاپیشایانه را از کاپیشه می‌سازد و سنت شرح‌نویسی آن را شراب کاپیسا می‌داند.', ps: 'د پانيني اشټادیایي (IV.2.99) کاپیشایانه له کاپیشې جوړوي او د شرحې دود یې د کاپیسا شراب بولي.' }, source: 'V.S. Agrawala, India as Known to Pāṇini (1953)' },
      { text: { en: 'The ancient capital of Kapiśa is placed at Begram, in modern Parwan; today’s Kapisa keeps the name and the eastern valleys.', fa: 'پایتخت باستانی کاپیشه در بگرام، در پروانِ امروز، دانسته می‌شود؛ کاپیسای امروز نام و دره‌های شرقی را نگه داشته است.', ps: 'د کاپیشې لرغونې پلازمېنه په بګرام کې، د نن په پروان کې، بلل کېږي؛ د نن کاپیسا نوم او ختیځې درې ساتلي دي.' }, source: 'Archaeological Gazetteer of Afghanistan' },
      { text: { en: 'The hero photograph shows a road at Farruhk Shah in Kapisa in August 2009; no image of the ancient vineyards exists.', fa: 'عکس اصلی راهی را در فرخ‌شاه کاپیسا در اگست ۲۰۰۹ نشان می‌دهد؛ هیچ تصویری از تاکستان‌های باستانی وجود ندارد.', ps: 'اصلي انځور د ۲۰۰۹ په اګست کې د کاپیسا په فرخ شاه کې یوه لار ښيي؛ د لرغونو انګورو باغونو کوم انځور نه شته.' }, source: 'Wikimedia Commons file record' },
    ],
    sources: [
      { label: 'V.S. Agrawala — India as Known to Pāṇini (on Aṣṭādhyāyī IV.2.99)' },
      { label: 'Pāṇini — Aṣṭādhyāyī, book IV' },
    ],
    credits: [
      'Hero photograph: Sgt. Teddy Wade (U.S. Army) — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['kapisa-kingdom', 'xuanzang-in-kapisa', 'tagab-bedana'],
  },
  {
    slug: 'tagab-bedana',
    sections: [
      {
        heading: { en: 'A fruit you eat like a grape', fa: 'میوه‌ای که چون انگور خورده می‌شود', ps: 'هغه مېوه چې د انګورو په څېر خوړل کېږي' },
        body: [
          {
            en: 'Most pomegranates make the eater work: the sweet arils come packed around hard seeds. The Bedana of Tagab district grows differently — its seeds stay so small and soft they almost vanish, so the fruit can be eaten fresh, almost like a grape.',
            fa: 'بیشتر انارها خورنده را به کار می‌اندازند: دانه‌های شیرین گرد تخم‌های سخت چیده شده‌اند. بدانۀ ولسوالی تگاب دیگرگونه می‌روید — تخم‌هایش چندان کوچک و نرم می‌مانند که تقریباً ناپدید می‌شوند، چنان‌که میوه را می‌توان تازه خورد، تقریباً چون انگور.',
            ps: 'ډېری انار خوړونکی په کار اچوي: خواږه دانې د سختو زړو شاوخوا تړلې وي. د تګاب ولسوالۍ بدانه بل ډول راټوکېږي — زړي یې دومره کوچني او نرم پاتې کېږي چې نږدې ورکېږي، دومره چې مېوه تازه خوړل کېدای شي، نږدې د انګورو په څېر.',
          },
          {
            en: 'Afghanistan grows 79 named pomegranate varieties, and judges of the fruit rate Bedana the best of them all for eating fresh. It grows almost nowhere else: the horticultural record places it in Tagab district, Kapisa, at 1,000 to 1,300 metres, on about 350 hectares of orchard.',
            fa: 'افغانستان ۷۹ رقم نام‌دار انار می‌پرورد، و داوران این میوه بدانه را برای تازه‌خوردن بهترین همه می‌دانند. تقریباً هیچ جای دیگر نمی‌روید: ثبت باغداری آن را در ولسوالی تگاب کاپیسا می‌داند، در ارتفاع ۱٬۰۰۰ تا ۱٬۳۰۰ متر، بر حدود ۳۵۰ هکتار باغ.',
            ps: 'افغانستان ۷۹ نومول شوي د انارو ډولونه روزي، او د مېوې قاضیان بدانه د تازه خوړلو لپاره تر ټولو غوره بولي. نږدې هېڅ بل ځای نه راټوکېږي: د بڼوالۍ ثبت یې د کاپیسا په تګاب ولسوالۍ کې بولي، په ۱٬۰۰۰ تر ۱٬۳۰۰ متره لوړوالي، پر شاوخوا ۳۵۰ هکټاره باغ.',
          },
        ],
        image: {
          src: worldMedia('tagab-bedana/s1.webp'),
          caption: { en: 'Pomegranates being processed in Afghanistan — the Bedana’s soft seeds are why buyers pay for Tagab’s fruit.', fa: 'فرآوری انار در افغانستان — تخم‌های نرم بدانه است که خریداران برای میوهٔ تگاب پول می‌دهند.', ps: 'په افغانستان کې د انارو پروسس — د بدانې نرم زړي دي چې پېرودونکي د تګاب مېوې ته پیسې ورکوي.' },
          credit: P('USAID Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghan_pomegranate_processing.jpg'),
        },
      },
      {
        heading: { en: 'Five times the price', fa: 'پنج برابر قیمت', ps: 'پنځه چنده بیه' },
        body: [
          {
            en: 'The fruit’s fame is commercial as much as local. A United States diplomatic cable from Kabul in 2009, reporting on the pomegranate trade, noted that Tagab’s rare seedless fruit was offered at up to five times the traditional rate — and that a cooperative backed by the provincial reconstruction team, “Operation Red”, was trying to get it to market.',
            fa: 'نام‌آوری این میوه به اندازهٔ محلی‌بودن‌اش بازرگانی است. کابل‌نویسی دیپلوماتیک آمریکا در ۲۰۰۹، در گزارشی از تجارت انار، نوشت که میوهٔ کمیاب بی‌تخم تگاب تا پنج برابر نرخ سنتی عرضه می‌شد — و کوپراتیفی با پشتیبانی تیم بازسازی ولایتی، «عملیات سرخ»، می‌کوشید آن را به بازار برساند.',
            ps: 'د دې مېوې شهرت هومره سوداګریز دی لکه ځایي. په ۲۰۰۹ کې له کابل څخه یوې امریکایي دیپلوماټیکې لیکلې، د انارو د سوداګرۍ په راپور کې، ولیکل چې د تګاب نادره بې‌زړې مېوه تر پنځه چنده دودیز نرخ وړاندې کېده — او یو کوپراتیف چې د ولایتي بیارغونې ټیم یې ملاتړ کاوه، «سور عملیات»، هڅه کوله بازار ته یې ورسوي.',
          },
          {
            en: 'The men and women behind that work were growers first. Roots of Peace, the demining-and-agriculture organisation whose Afghan horticulture handbook describes the Bedana in detail, worked the same ground — clearing mines, grading fruit and connecting a landlocked valley to buyers who had never heard its name.',
            fa: 'زنان و مردان پشت آن کار نخست باغدار بودند. «ریشه‌های صلح»، سازمان ماین‌پاکی و زراعت که راهنمای باغداری افغانستان‌اش بدانه را به تفصیل شرح می‌دهد، در همان زمین کار می‌کرد — ماین پاک می‌کرد، میوه درجه‌بندی می‌کرد و دره‌ای محصور در خشکه را به خریدارانی می‌رساند که نامش را هرگز نشنیده بودند.',
            ps: 'د هغه کار شاته ښځې او سړي لومړی بڼوال وو. «د سولې ریښې»، د ماین پاکولو او کرنې سازمان چې د افغانستان د بڼوالۍ لارښود یې بدانه په تفصیل شرح کوي، په هماغه ځمکه کار کاوه — ماینونه یې پاکول، مېوه یې درجه بندي کوله او د وچې تړلې دره یې هغو پېرودونکو ته رسوله چې نوم یې هېڅکله نه و اورېدلی.',
          },
        ],
      },
      {
        heading: { en: 'One valley, one variety', fa: 'یک دره، یک رقم', ps: 'یوه دره، یو ډول' },
        body: [
          {
            en: 'Tagab is old country — its valley road runs south from the Kohistan hills toward the Kabul plain, and its orchards line the river as they have for centuries. What is new is the paperwork of fame: cultivar lists, export grades and a price quoted far from the trees.',
            fa: 'تگاب سرزمینی کهن است — راه دره‌اش از تپه‌های کوهستان به سوی جلگهٔ کابل می‌رود، و باغ‌هایش در امتداد رود صف کشیده‌اند، چنان‌که قرن‌هاست. آنچه نو است کاغذبازی نام‌آوری است: فهرست رقم‌ها، درجه‌بندی صادرات و قیمتی که دور از درختان گفته می‌شود.',
            ps: 'تګاب زړه ځمکه ده — د درې لار یې د کوهستان له غونډیو د کابل دښتې ته ځي، او باغونه یې د سیند په غاړه ولاړ دي، لکه له پېړیو راهیسې. نوی شی د شهرت کاغذونه دي: د ډولونو لېست، د صادراتو درجه او هغه بیه چې له ونو لرې ویل کېږي.',
          },
          {
            en: 'One valley, one variety, one flavour nobody else can copy — that is the Bedana’s whole defence. Like the wine of ancient Kapisa, the name now travels further than the fruit itself.',
            fa: 'یک دره، یک رقم، یک مزه که هیچ‌کس دیگر نمی‌تواند تقلید کند — این تمام دفاع بدانه است. چون شراب کاپیسای باستان، نام اکنون از خود میوه دورتر سفر می‌کند.',
            ps: 'یوه دره، یو ډول، یو خوند چې هېڅوک یې نقل نه شي کولای — دا د بدانې ټول دفاع ده. د لرغونې کاپیسا د شرابو په څېر، نوم اوس پخپله له مېوې ډېر لرې سفر کوي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Afghanistan grows 79 named pomegranate varieties; the Bedana is rated the best of them for eating fresh.', fa: 'افغانستان ۷۹ رقم نام‌دار انار می‌پرورد؛ بدانه برای تازه‌خوردن بهترین همه دانسته می‌شود.', ps: 'افغانستان ۷۹ نومول شوي د انارو ډولونه روزي؛ بدانه د تازه خوړلو لپاره تر ټولو غوره بلل کېږي.' }, source: 'Advances in Horticultural Science 30(4), 2016' },
      { text: { en: 'The Bedana grows almost exclusively in Tagab district, Kapisa, at 1,000–1,300 metres, on about 350 hectares.', fa: 'بدانه تقریباً تنها در ولسوالی تگاب کاپیسا می‌روید، در ارتفاع ۱٬۰۰۰–۱٬۳۰۰ متر، بر حدود ۳۵۰ هکتار.', ps: 'بدانه نږدې یوازې د کاپیسا په تګاب ولسوالۍ کې راټوکېږي، په ۱٬۰۰۰–۱٬۳۰۰ متره لوړوالي، پر شاوخوا ۳۵۰ هکټاره.' }, source: 'Roots of Peace, Best Practices for Pomegranate Production in Afghanistan (USAID CHAMP, 2016)' },
      { text: { en: 'In 2009 Tagab’s seedless fruit was offered at up to five times the traditional rate, and a PRT-backed cooperative, “Operation Red”, tried to market it.', fa: 'در ۲۰۰۹ میوهٔ بی‌تخم تگاب تا پنج برابر نرخ سنتی عرضه شد و کوپراتیف «عملیات سرخ» با پشتیبانی تیم بازسازی کوشید آن را بازاریابی کند.', ps: 'په ۲۰۰۹ کې د تګاب بې‌زړې مېوه تر پنځه چنده دودیز نرخ وړاندې شوه او د «سور عملیات» کوپراتیف د بیارغونې ټیم په ملاتړ هڅه وکړه بازار یې کړي.' }, source: 'U.S. Embassy Kabul cable 09KABUL3798 (2009)' },
    ],
    sources: [
      { label: 'Roots of Peace — Best Practices for Pomegranate Production and Marketing in Afghanistan (USAID CHAMP, 2016)' },
      { label: 'Advances in Horticultural Science 30(4) — Afghan pomegranate cultivars (2016)' },
      { label: 'U.S. Embassy Kabul cable 09KABUL3798 (2009)' },
    ],
    credits: [
      'Hero photograph: Petty Officer 1st Class Mark O’Donald (U.S. Navy) — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: USAID Afghanistan — public domain — via Wikimedia Commons.',
    ],
    related: ['kapisa-wine', 'chilgoza-forests', 'kandahar-pomegranates'],
  },
  {
    slug: 'spinzar-cotton',
    sections: [
      {
        heading: { en: 'White gold', fa: 'طلای سفید', ps: 'سپین زر' },
        body: [
          {
            en: 'Spinzar means “white gold” in Pashto — and for a generation, cotton really was Kunduz’s gold. The Spinzar company grew into one of the largest industrial operations in Afghanistan: its gins cleaned the northern plain’s cotton and fed an international cotton market.',
            fa: 'سپین‌زر در پشتو یعنی «طلای سفید» — و برای یک نسل، پنبه براستی طلای کندز بود. شرکت سپین‌زر به یکی از بزرگ‌ترین عملیات صنعتی افغانستان بدل شد: دستگاه‌های پنبه‌پاک‌کنی‌اش پنبهٔ جلگهٔ شمال را پاک می‌کرد و بازار جهانی پنبه را تغذیه می‌نمود.',
            ps: 'سپین‌زر په پښتو کې یعنې «سپین زر» — او د یوه نسل لپاره، پنبه رښتیا د کندوز زر وو. د سپین‌زر شرکت د افغانستان له لویو صنعتي عملیاتو څخه شو: د پنبې پاکولو ماشینونو یې د شمال د دښتې پنبه پاکوله او د پنبې نړیوال بازار یې تغذیه کاوه.',
          },
          {
            en: 'The spin-offs built an economy around the plant. Cottonseed became oil, soap and animal feed, and the company’s facilities spread across Kunduz, Baghlan and beyond — a whole chain of work hanging from one white harvest.',
            fa: 'محصولات جانبی اقتصادی پیرامون کارخانه ساختند. تخم پنبه روغن، صابون و خوراک دام شد، و تأسیسات شرکت در کندز، بغلان و فراتر از آن پخش شد — زنجیره‌ای کامل از کار که از یک محصول سفید آویخته بود.',
            ps: 'اړخیزو محصولاتو د فابریکې شاوخوا اقتصاد جوړ کړ. د پنبې زړي غوړ، صابون او د څارویو خواړه شول، او د شرکت تاسیسات په کندوز، بغلان او ور هاخوا خپاره شول — د کار یو بشپړ ځنځیر چې په یوه سپین حاصل پورې تړلی و.',
          },
        ],
      },
      {
        heading: { en: 'The founder and the verdict', fa: 'بنیان‌گذار و داوری', ps: 'بنسټګر او پرېکړه' },
        body: [
          {
            en: 'The company’s founding is credited — in the embassy record’s own careful word, “reportedly” — to Sher Khan Nasher, the merchant-prince of the north. The border port on the Oxus still carries his name: Sher Khan Bandar, Sher Khan’s Port, where the plain’s goods cross into Central Asia.',
            fa: 'بنیان‌گذاری شرکت — با واژهٔ محتاط خود ثبت سفارت، «گفته می‌شود» — به شیرخان ناشر، شاهزادهٔ بازرگان شمال، نسبت داده می‌شود. بندر مرزی بر آمو هنوز نام او را دارد: شیرخان‌بندر، بندر شیرخان، آنجا که کالای جلگه به آسیای میانه می‌گذرد.',
            ps: 'د شرکت بنسټ — د سفارت د ثبت په خپله احتیاطي کلمه، «ویل کېږي» — شیرخان ناشر ته، د شمال سوداګر شهزاده ته، منسوبېږي. پر آمو سرحدي بندر اوس هم د هغه نوم لري: شیرخان بندر، د شیرخان بندر، هلته چې د دښتې توکي منځنۍ آسیا ته اوړي.',
          },
          {
            en: 'The verdict of the United States embassy’s 2007 assessment is unusually plain for a diplomatic cable: Spinzar “was largely responsible for the modernisation of Kunduz” itself. A company, in other words, had built a city’s modern form.',
            fa: 'داوری ارزیابی ۲۰۰۷ سفارت آمریکا برای یک کابل دیپلوماتیک به‌طرز نامعمولی روشن است: سپین‌زر «تا حد زیادی مسؤول نوسازی خود کندز» بود. به سخن دیگر، شرکتی شکل نوین شهری را ساخته بود.',
            ps: 'د امریکا د سفارت د ۲۰۰۷ ارزونې پرېکړه د یوه دیپلوماټیک لیک لپاره په غیرعادي توګه روښانه ده: سپین‌زر «تر ډېره پخپله د کندوز د عصري کېدو مسؤول و». په بله وینا، یوه شرکت د یوه ښار عصري بڼه جوړه کړې وه.',
          },
        ],
      },
      {
        heading: { en: 'What the wars left', fa: 'جنگ‌ها چه بر جای گذاشتند', ps: 'جګړو څه پرېښودل' },
        body: [
          {
            en: 'The wars spared only fragments. Of all Spinzar’s plants, the 2007 cable records, only Kunduz and Mazar-i-Sharif escaped total destruction — the rest of the chain the company had built across the north was broken link by link.',
            fa: 'جنگ‌ها تنها پاره‌هایی را امان دادند. از همهٔ کارخانه‌های سپین‌زر، کابل‌نویس ۲۰۰۷ ثبت می‌کند، تنها کندز و مزار شریف از ویرانی کامل رستند — باقی زنجیره‌ای که شرکت در شمال ساخته بود حلقه‌به‌حلقه گسست.',
            ps: 'جګړو یوازې ټوټې وساتلې. د سپین‌زر له ټولو فابریکو څخه، د ۲۰۰۷ لیک ثبت کوي، یوازې کندوز او مزار شریف له بشپړې ویجاړۍ وژغورل شول — د ځنځیر پاتې برخه چې شرکت په شمال کې جوړه کړې وه کړۍ په کړۍ وشلېده.',
          },
          {
            en: 'Since late 2004 the French-Afghan venture NAPCOD has rented Spinzar’s facilities to gin cotton again — a tenant, not a rebirth. The cable reports the venture’s own measure of the gap: the cotton grown was under one-tenth of pre-war amounts. The white gold endures as a name, a port and a standing plant, waiting on the plain’s recovery.',
            fa: 'از اواخر ۲۰۰۴، مؤسسهٔ مشترک فرانسوی–افغانی نپکاد تأسیسات سپین‌زر را اجاره کرده است تا دوباره پنبه پاک کند — مستأجر، نه تولدی دوباره. کابل‌نویس سنجش خود مؤسسه از این فاصله را گزارش می‌دهد: پنبهٔ کشت‌شده کمتر از یک‌دهم مقدار پیش از جنگ بود. طلای سفید چون نام، بندر و کارخانه‌ای برپا مانده است، در انتظار بازیابی جلگه.',
            ps: 'د ۲۰۰۴ له وروستیو راهیسې فرانسوي–افغان ګډ شرکت نپکاډ د سپین‌زر تاسیسات په کرایه اخیستي چې بیا پنبه پاکه کړي — کرایه‌دار، نه بیا زېږون. لیک د شرکت خپله کچه د دې واټن راپور ورکوي: کرل شوې پنبه د جګړې دمخه مقدار له لسمې برخې کمه وه. سپین زر د نوم، بندر او ولاړې فابریکې په توګه پاتې دي، د دښتې د بیارغونې په تمه.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Spinzar means “white gold”; the company grew into one of the largest industrial operations in Afghanistan.', fa: 'سپین‌زر یعنی «طلای سفید»؛ شرکت به یکی از بزرگ‌ترین عملیات صنعتی افغانستان بدل شد.', ps: 'سپین‌زر یعنې «سپین زر»؛ شرکت د افغانستان له لویو صنعتي عملیاتو څخه شو.' }, source: 'U.S. Embassy Kabul cable 07KABUL195 (2007)' },
      { text: { en: 'The embassy’s verdict: Spinzar “was largely responsible for the modernisation of Kunduz”.', fa: 'داوری سفارت: سپین‌زر «تا حد زیادی مسؤول نوسازی کندز» بود.', ps: 'د سفارت پرېکړه: سپین‌زر «تر ډېره د کندوز د عصري کېدو مسؤول و».' }, source: 'U.S. Embassy Kabul cable 07KABUL195 (2007)' },
      { text: { en: 'Of Spinzar’s plants, only Kunduz and Mazar-i-Sharif escaped total destruction in the wars; since late 2004 NAPCOD has rented the facilities to gin cotton again.', fa: 'از کارخانه‌های سپین‌زر، تنها کندز و مزار شریف از ویرانی کامل در جنگ‌ها رستند؛ از اواخر ۲۰۰۴ نپکاد تأسیسات را برای پنبه‌پاک‌کنی دوباره اجاره کرده است.', ps: 'د سپین‌زر له فابریکو څخه، یوازې کندوز او مزار شریف په جګړو کې له بشپړې ویجاړۍ وژغورل شول؛ د ۲۰۰۴ له وروستیو راهیسې نپکاډ تاسیسات د پنبې پاکولو لپاره بیا په کرایه اخیستي دي.' }, source: 'U.S. Embassy Kabul cable 07KABUL195 (2007)' },
    ],
    sources: [
      { label: 'U.S. Embassy Kabul cable 07KABUL195 — the Spinzar company (2007)', url: 'https://wikileaks.org/plusd/cables/07KABUL195_a.html' },
    ],
    credits: [
      'Hero photograph: M. Michael — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['sher-khan-bandar-bridge', 'drapsaka-to-qataghan', 'andkhoy'],
  },

  {
    slug: 'baghlan-sugar',
    sections: [
      {
        heading: { en: 'A swamp, a century ago', fa: 'مردابی، یک قرن پیش', ps: 'یو ډنډ، یوه پېړۍ پخوا' },
        body: [
          {
            en: 'A century ago the Baghlan basin was swamp — malaria country, thinly farmed, its rivers spreading into marsh at the foot of the Hindu Kush. The transformation of that swamp into farmland is one of the great, quiet engineering stories of the Afghan monarchy.',
            fa: 'یک قرن پیش حوضهٔ بغلان مرداب بود — سرزمین مالاریا، کم‌کشت، که رودهایش در پای هندوکش به باتلاق پخش می‌شدند. دگرگونی آن مرداب به کشتزار یکی از داستان‌های بزرگ و خاموش مهندسی سلطنت افغانستان است.',
            ps: 'یوه پېړۍ پخوا د بغلان حوزه ډنډ وه — د ملاریا ځمکه، لږ کرل شوې، چې سیندونه یې د هندوکش په لمن کې په جبه کې خپرېدل. د هغه ډنډ بدلون په کرنیزه ځمکه د افغانستان د سلطنت له لویو، غلیو انجینري کیسو څخه یوه ده.',
          },
          {
            en: 'Afghan kings, with German planners and engineers, drained and converted the basin in the first half of the twentieth century into what the geographers Kreutzmann and Schütte call a “modern” agricultural production zone — canals, fields, factories, and whole new towns to run them.',
            fa: 'شاهان افغان، با برنامه‌ریزان و مهندسان آلمانی، حوضه را در نیمهٔ نخست قرن بیستم خشکاندند و بدل کردند به آنچه جغرافی‌دانان کرویتسمان و شوته ناحیهٔ تولید کشاورزی «مدرن» می‌خوانند — کانال‌ها، کشتزارها، کارخانه‌ها، و شهرهای کاملاً نو برای چرخاندن‌شان.',
            ps: 'افغان پاچاهانو، د جرمني پروګرام جوړونکو او انجینرانو سره، حوزه د شلمې پېړۍ په لومړۍ نیمایي کې وچه کړه او بدله یې کړه په هغه څه چې جغرافیه پوهان کرویتسمان او شوته یې د کرنې «عصري» تولید سیمه بولي — کانالونه، پټي، فابریکې، او بشپړ نوي ښارونه د هغو چلولو لپاره.',
          },
        ],
      },
      {
        heading: { en: 'A division of labour', fa: 'تقسیم کاری', ps: 'د کار وېش' },
        body: [
          {
            en: 'The planners divided Qataghan by crop. Khanabad became the rice bowl. Kunduz took cotton, introduced in the early 1930s. And Pul-i-Khumri, with Baghlan town, took cotton and sugar beet — Baghlan becoming the centre of the country’s sugar beet cultivation and processing.',
            fa: 'برنامه‌ریزان قطغن را بر حسب کشت تقسیم کردند. خان‌آباد کاسهٔ برنج شد. کندز پنبه را گرفت، که در آغاز دههٔ ۱۹۳۰ آورده شد. و پلخمری، با شهر بغلان، پنبه و چغندر قند را گرفتند — بغلان مرکز کشت و پروسس چغندر قند کشور شد.',
            ps: 'پروګرام جوړونکو قطغن د فصل په حساب ووېشه. خان آباد د وریجو کاسه شو. کندوز پنبه واخیسته، چې د ۱۹۳۰ لسیزې په پیل کې راوړل شوه. او پلخمري، د بغلان ښار سره، پنبه او د بورې چغندر واخیستل — بغلان د هېواد د بورې چغندر د کر او پروسس مرکز شو.',
          },
          {
            en: 'The scale, in the geographers’ accounting: the region produced about one-third of Afghanistan’s cotton and all of its sugar beet; its sugar equalled one-third of the country’s sugar imports; and more than two-thirds of the country’s cotton processing happened here, in the drained swamp.',
            fa: 'مقیاس، در حساب جغرافی‌دانان: ناحیه نزدیک یک سوم پنبهٔ افغانستان و همهٔ چغندر قندش را می‌ساخت؛ شکرش برابر یک سوم واردات شکر کشور بود؛ و بیش از دو سوم پروسس پنبهٔ کشور اینجا رخ می‌داد، در مرداب خشک‌شده.',
            ps: 'کچه، د جغرافیه پوهانو په حساب کې: ناحیې د افغانستان نږدې یو درېیمه پنبه او ټول د بورې چغندر جوړول؛ بوره یې د هېواد د بورې د وارداتو له یوې درېیمې سره برابره وه؛ او د هېواد د پنبې پروسس له دوو درېیمو ډېر دلته کېده، په وچ شوي ډنډ کې.',
          },
        ],
      },
      {
        heading: { en: 'Berlin, August 1939', fa: 'برلین، اگست ۱۹۳۹', ps: 'برلین، اګست ۱۹۳۹' },
        body: [
          {
            en: 'The machinery of it was contractual. A programme negotiated from 1935 was finalised as an agreement in Berlin in August 1939 — 55 million Reichsmark. The Baghlan Sugar Factory was formed through Bank-i-Melli in 1936/37. The Pul-e Khumri textile mill rose between 1938 and 1945 with Siemens technology.',
            fa: 'ماشین‌اش قراردادی بود. برنامه‌ای که از ۱۹۳۵ مذاکره می‌شد در اگست ۱۹۳۹ در برلین چون توافق نهایی شد — ۵۵ میلیون رایش‌مارک. کارخانهٔ قند بغلان از راه بانک ملی در ۱۹۳۶/۳۷ تشکیل شد. کارخانهٔ نساجی پلخمری میان ۱۹۳۸ و ۱۹۴۵ با فناوری زیمنس برآمد.',
            ps: 'ماشین یې قراردادي و. هغه پروګرام چې له ۱۹۳۵ څخه پرې خبرې کېدې د ۱۹۳۹ په اګست کې په برلین کې د تړون په توګه وروستی شو — ۵۵ میلیونه رایش مارک. د بغلان د بورې فابریکه د بانک ملي له لارې په ۱۹۳۶/۳۷ کې جوړه شوه. د پلخمري د اوبدلو فابریکه د ۱۹۳۸ او ۱۹۴۵ ترمنځ د زیمنس په ټکنالوژۍ پورته شوه.',
          },
          {
            en: 'Those are the scholarly dates, and they are the ones this page prints; the later news variants of the factory’s life live in the quarantine of the research bank until a primary source carries them. What is not in dispute: Afghanistan’s sweetest industry began as a drained swamp and a Berlin contract.',
            fa: 'اینان تاریخ‌های دانشمندانه‌اند، و همانان‌اند که این صفحه چاپ می‌کند؛ گونه‌های خبری بعدی زندگی کارخانه در قرنطینهٔ بانک پژوهشی می‌زیند تا منبعی اصلی آنان را ببرد. آنچه در بحث نیست: شیرین‌ترین صنعت افغانستان چون مردابی خشک‌شده و قراردادی برلینی آغاز شد.',
            ps: 'دا علمي نېټې دي، او همدا دي چې دا پاڼه یې چاپوي؛ د فابریکې د ژوند وروستي خبري ډولونه د څېړنې بانک په قرنطین کې ژوند کوي تر هغو چې لومړنۍ سرچینه هغه یوسي. هغه څه چې په بحث کې نه دي: د افغانستان تر ټولو خوږ صنعت د وچ شوي ډنډ او برلیني تړون په توګه پیل شو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The Baghlan basin was drained from malarial swamp into a modern production zone in the first half of the 20th century.', fa: 'حوضهٔ بغلان از مرداب مالاریایی در نیمهٔ نخست قرن بیستم به ناحیهٔ تولید مدرن خشک شد.', ps: 'د بغلان حوزه له ملاریایي ډنډ څخه د شلمې پېړۍ په لومړۍ نیمایي کې په عصري تولید سیمه وچه شوه.' }, source: 'Kreutzmann & Schütte, “The Baghlan Oasis in Transition” (Springer, 2017)' },
      { text: { en: 'The region produced about one-third of Afghanistan’s cotton and all of its sugar beet; its sugar equalled one-third of sugar imports.', fa: 'ناحیه نزدیک یک سوم پنبهٔ افغانستان و همهٔ چغندر قندش را می‌ساخت؛ شکرش برابر یک سوم واردات شکر بود.', ps: 'ناحیې د افغانستان نږدې یو درېیمه پنبه او ټول د بورې چغندر جوړول؛ بوره یې د بورې له وارداتو سره یو درېیمه برابره وه.' }, source: 'Kreutzmann & Schütte, “The Baghlan Oasis in Transition” (Springer, 2017)' },
      { text: { en: 'The Berlin agreement of August 1939 was worth 55 million Reichsmark; the sugar company was formed in 1936/37 through Bank-i-Melli.', fa: 'توافق برلین اگست ۱۹۳۹ ۵۵ میلیون رایش‌مارک ارزش داشت؛ شرکت قند در ۱۹۳۶/۳۷ از راه بانک ملی تشکیل شد.', ps: 'د ۱۹۳۹ اګست برلین تړون ۵۵ میلیونه رایش مارک ارزښت درلود؛ د بورې شرکت په ۱۹۳۶/۳۷ کې د بانک ملي له لارې جوړ شو.' }, source: 'Kreutzmann & Schütte, “The Baghlan Oasis in Transition” (Springer, 2017)' },
    ],
    sources: [
      { label: 'Kreutzmann & Schütte — The Baghlan Oasis in Transition (in Oases and Globalization, Springer, 2017)' },
    ],
    credits: [
      'Hero photograph: Marek Bero — CC BY-SA 3.0 pl — via Wikimedia Commons.',
    ],
    related: ['spinzar-cotton', 'surkh-kotal', 'drapsaka-to-qataghan'],
  },
  {
    slug: 'andarab-silver',
    sections: [
      {
        heading: { en: 'The end of a working day', fa: 'پایان یک روز کاری', ps: 'د یوه کاري ورځ پای' },
        body: [
          {
            en: 'North of the Hindu Kush passes, the Andarab valley — a district of today’s Baghlan — held silver mines famous across the medieval Islamic world. The tenth-century writer Hamdani describes the end of a working day at the Andarab mine, and the description is a small constitution.',
            fa: 'شمال گذرگاه‌های هندوکش، درهٔ اندراب — ولسوالی‌ای از بغلان امروز — کان‌های نقره‌ای داشت نام‌آور در سراسر جهان اسلامی قرون وسطی. نویسندهٔ قرن دهم، همدانی، پایان یک روز کاری را در کان اندراب توصیف می‌کند، و توصیف قانون اساسی کوچکی است.',
            ps: 'د هندوکش د کوتلونو شمال ته، د اندراب دره — د نن د بغلان یوه ولسوالي — د سپینو زرو کانې درلودې چې په ټوله منځنیو پېړیو اسلامي نړۍ کې مشهورې وې. د لسمې پېړۍ لیکوال همداني په اندراب کان کې د یوې کاري ورځې پای بیانوي، او بیان یو کوچنی اساسي قانون دی.',
          },
          {
            en: 'When the day’s silver was brought in, it was divided into three equal shares. One third went to the government — to be stored, or minted into dirhams. One third went to the town. And one third went to the miners who had dug it.',
            fa: 'وقتی نقرهٔ روز آورده می‌شد، به سه سهم برابر تقسیم می‌شد. یک سوم به دولت می‌رفت — تا نگه داشته شود، یا به درهم ضرب شود. یک سوم به شهر می‌رفت. و یک سوم به کان‌کنانی می‌رفت که کنده بودندش.',
            ps: 'کله چې د ورځې سپین زر راوړل شول، په درېو برابر برخو ووېشل شول. یو درېیمه دولت ته تلله — چې وساتل شي، یا په درهمو ټک ووهل شي. یو درېیمه ښار ته تلله. او یو درېیمه هغو کان کېندونکو ته تلله چې کېندلي یې وو.',
          },
        ],
      },
      {
        heading: { en: 'Silver that travelled', fa: 'نقره‌ای که سفر کرد', ps: 'هغه سپین زر چې سفر یې وکړ' },
        body: [
          {
            en: 'The metal did not stay in the valley. The Encyclopaedia Iranica records that the great mint of Balkh received un-minted silver from Andarab’s mines — bullion carried down from the mountains to be coined in the city the Arabs called the Mother of Cities.',
            fa: 'فلز در دره نمی‌ماند. دایرةالمعارف ایرانیکا ثبت می‌کند که ضرابخانهٔ بزرگ بلخ نقرهٔ ضرب‌نشده از کان‌های اندراب می‌گرفت — شمشی که از کوه‌ها پایین آورده می‌شد تا در شهری سکه شود که عرب‌ها مادر شهرها می‌خواندندش.',
            ps: 'فلز په دره کې نه پاتې کېده. ایرانیکا انسایکلوپیډیا ثبت کوي چې د بلخ لوی ټک وهنه ځای له اندراب کانونو نه ټک وهل شوي سپین زر اخیستل — شمش چې له غرونو ښکته راوړل کېده چې په هغه ښار کې سکه شي چې عربانو د ښارونو مور بلله.',
          },
          {
            en: 'And the coins travelled further than the bullion. The ninth-edition Britannica, in its Hindu Kush article, notes that early Muslim coins bear the mint marks of Panjhir and Andarab — two mountain valleys signing their silver, their names struck into currency that circulated across the Islamic world.',
            fa: 'و سکه‌ها دورتر از شمش سفر کردند. بریتانیکای چاپ نهم، در مقالهٔ هندوکش‌اش، یاد می‌کند که سکه‌های نخستین مسلمان نشان‌های ضراب پنجشیر و اندراب را دارند — دو درهٔ کوهستانی که نقره‌شان را امضا می‌کنند، نام‌هایشان در پولی ضرب‌شده که در سراسر جهان اسلام می‌چرخید.',
            ps: 'او سکې له شمش څخه لرې سفر وکړ. د بریتانیکا نهم چاپ، د هندوکش په مقاله کې، یادوي چې لومړنۍ مسلمان سکې د پنجشېر او اندراب د ټک نښې لري — دوې غرنۍ درې چې خپل سپین زر لاسلیک کوي، نومونه یې په هغه پیسو کې ټک وهل شوي چې په ټوله اسلامي نړۍ کې ګرځېدلې.',
          },
        ],
      },
      {
        heading: { en: 'A cooperative, a thousand years early', fa: 'تعاونی‌ای، هزار سال زود', ps: 'یوه کوپراتیفي، زر کاله دمخه' },
        body: [
          {
            en: 'Read the three-way split again: state, town, miners — the crown taking exactly what the diggers took, no more. It is not a modern idea projected backwards; it is Hamdani’s report of how this valley actually divided its wealth, written down while the mines were working.',
            fa: 'تقسیم سه‌گانه را باز بخوانید: دولت، شهر، کان‌کنان — تاج دقیقاً همان را می‌گیرد که کَنندگان گرفتند، نه بیش. اندیشهٔ مدرنی نیست که به گذشته افکنده شود؛ گزارش همدانی است از این‌که این دره در واقع ثروتش را چگونه تقسیم می‌کرد، نوشته‌شده وقتی کان‌ها کار می‌کردند.',
            ps: 'درې اړخیز وېش بیا ولولئ: دولت، ښار، کان کیندونکي — تاج کره هغه اخلي چې کېندونکو واخیستل، ډېر نه. دا عصري اندېښنه نه ده چې شاته وغورځول شي؛ دا د همداني راپور دی چې دې درې په حقیقت کې خپله شتمني څنګه وېشله، هغه وخت لیکل شوی چې کانې کار کول.',
          },
          {
            en: 'Andarab today is a quiet district of orchards and villages at the head of its valley, its canton once subject to Kunduz. The mines are a memory in two encyclopaedias. But for a few medieval centuries, this valley ran its silver on a rule any modern cooperative would recognise — and be proud to sign.',
            fa: 'اندراب امروز ولسوالی آرامی از باغ‌ها و روستاهاست در سر دره‌اش، ناحیه‌اش که روزگاری تابع کندز بود. کان‌ها خاطره‌ای در دو دایرةالمعارف‌اند. اما چند قرن قرون‌وسطایی، این دره نقره‌اش را بر قانونی چرخاند که هر تعاونی مدرن بازمی‌شناسد — و به امضایش افتخار می‌کند.',
            ps: 'اندراب نن د خپلې درې په سر کې د باغونو او کلیو یوه ارامه ولسوالي ده، ناحیه یې چې یو وخت د کندوز تابع وه. کانې په دوو انسایکلوپیډیاوو کې یوه خاطره دي. خو څو منځنۍ پېړۍ، دې درې خپل سپین زر په هغه قانون چلول چې هر عصري کوپراتیف یې پېژني — او په لاسلیک یې ویاړي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Hamdani describes Andarab’s silver divided in three equal shares: government, town and miners.', fa: 'همدانی نقرهٔ اندراب را تقسیم‌شده به سه سهم برابر توصیف می‌کند: دولت، شهر و کان‌کنان.', ps: 'همداني د اندراب سپین زر په درېو برابر برخو وېشل شوي بیانوي: دولت، ښار او کان کیندونکي.' }, source: 'Encyclopaedia Iranica, “Silver”' },
      { text: { en: 'The Balkh mint received un-minted silver from Andarab’s mines.', fa: 'ضرابخانهٔ بلخ نقرهٔ ضرب‌نشده از کان‌های اندراب می‌گرفت.', ps: 'د بلخ ټک وهنه ځای له اندراب کانونو نه ټک وهل شوي سپین زر اخیستل.' }, source: 'Encyclopaedia Iranica, “Silver”' },
      { text: { en: 'Early Muslim coins bear the mint marks of Panjhir and Andarab (Britannica, 9th edition).', fa: 'سکه‌های نخستین مسلمان نشان‌های ضراب پنجشیر و اندراب را دارند (بریتانیکا، چاپ نهم).', ps: 'لومړنۍ مسلمان سکې د پنجشېر او اندراب د ټک نښې لري (بریتانیکا، نهم چاپ).' }, source: 'Encyclopaedia Britannica, 9th edition, “Hindu Kush”, p. 839' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Silver', url: 'https://www.iranicaonline.org/articles/silver/' },
      { label: 'Encyclopaedia Britannica, 9th edition — “Hindu Kush” (via Wikisource)', url: 'https://en.wikisource.org/wiki/Encyclop%C3%A6dia_Britannica,_Ninth_Edition/Hindu_Kush' },
    ],
    credits: [
      'Hero photograph: Sgt. Katryn Tuton (U.S. Army) — public domain — via Wikimedia Commons (Baghlan countryside; no freely licensed photograph of the Andarab workings exists).',
    ],
    related: ['panjshir-silver', 'baghlan-sugar', 'khawak-pass'],
  },

  {
    slug: 'uruzgan-almonds',
    sections: [
      {
        heading: { en: 'The farmer’s first choice', fa: 'نخستین انتخاب کشاورز', ps: 'د بزګر لومړی ټاکنه' },
        body: [
          {
            en: 'The FAO’s survey of Afghanistan’s horticulture sector — 1,805 villages across 327 districts — gives Uruzgan its orchard verdict in one quoted line: almond is “the fruit tree farmer’s first choice in Uruzgan Province”. Not the ministry’s choice, not a donor’s: the farmer’s.',
            fa: 'بررسی FAO از بخش باغداری افغانستان — ۱٬۸۰۵ روستا در سراسر ۳۲۷ ولسوالی — به ارزگان داوری باغی‌اش را در یک سطر نقل‌شده می‌دهد: بادام «نخستین انتخاب کشاورز درخت میوه در ولایت ارزگان» است. نه انتخاب وزارت، نه اهداکننده‌ای: از کشاورز.',
            ps: 'د افغانستان د باغدارۍ برخې د FAO سروې — په ۳۲۷ ولسوالیو کې ۱٬۸۰۵ کلي — ارزګان ته یې باغ پرېکړه په یوه نقل شوې کرښه کې ورکوي: بادام «په ارزګان ولایت کې د میوه ونې بزګر لومړی ټاکنه» ده. نه د وزارت ټاکنه، نه د بسپنه ورکوونکي: د بزګر.',
          },
          {
            en: 'The same survey maps the country’s almond belt: production “mainly concentrated in Uruzgan, Kunduz, Balkh, Saripul and Kandahar”. Five provinces grow the nation’s almonds, and this dry, river-crossed province is first among them in its farmers’ affections.',
            fa: 'همان بررسی کمربند بادام کشور را نقشه می‌کند: تولید «بیشتر متمرکز در ارزگان، کندز، بلخ، سرپل و قندهار». پنج ولایت بادام ملت را می‌رویاند، و این ولایت خشک و رودگذر در مهر کشاورزانش نخست در میان‌شان است.',
            ps: 'هماغه سروې د هېواد د بادامو کمربند نقشه کوي: تولید «ډېر په ارزګان، کندوز، بلخ، سرپل او کندهار کې متمرکز». پنځه ولایتونه د ملت بادام کروي، او دا وچ، سیند تېر شوی ولایت د بزګرانو په مینه کې په هغو کې لومړی دی.',
          },
        ],
      },
      {
        heading: { en: '100,000 trees', fa: '۱۰۰٬۰۰۰ درخت', ps: '۱۰۰٬۰۰۰ ونې' },
        body: [
          {
            en: 'In 2008 the bet was scaled. More than 100,000 cherry, almond and apricot trees from the Kabul region were planted in Uruzgan, distributed by Afghan NGOs to some 10,000 families and 500–600 businesses — an orchard programme meant, in the Dutch foreign ministry’s words, to give farmers an alternative to poppy growing.',
            fa: 'در ۲۰۰۸ شرط بزرگ شد. بیش از ۱۰۰٬۰۰۰ درخت گیلاس، بادام و زردآلو از ناحیهٔ کابل در ارزگان کاشته شدند، پخش‌شده از سوی سازمان‌های غیردولتی افغان به نزدیک ۱۰٬۰۰۰ خانواده و ۵۰۰–۶۰۰ کسب‌وکار — برنامهٔ باغی که، به گفتهٔ وزارت خارجهٔ هالند، قرار بود به کشاورزان بدیلی برای کشت کوکنار دهد.',
            ps: 'په ۲۰۰۸ کې شرط لوی شو. له ۱۰۰٬۰۰۰ ډېرې د ګیلاس، بادام او زردالو ونې د کابل له ناحیې په ارزګان کې کېنول شوې، د افغان نادولتي بنسټونو له خوا نږدې ۱۰٬۰۰۰ کورنیو او ۵۰۰–۶۰۰ سوداګریو ته ووېشل شوې — هغه باغ پروګرام چې، د هالنډ د بهرنیو چارو وزارت په وینا، بزګرانو ته د کوکنارو د کر بدیل ورکړي.',
          },
          {
            en: 'The Dutch Ministry of Foreign Affairs contributed €1.4 million to the programme. And the year before, saffron had been introduced to the province — the orchard bet and the spice bet, laid on the same fields in consecutive seasons.',
            fa: 'وزارت خارجهٔ هالند ۱٫۴ میلیون یورو به برنامه کمک کرد. و سال پیش از آن، زعفران به ولایت آورده شده بود — شرط باغ و شرط ادویه، بر همان کشتزارها در فصل‌های پیاپی نهاده.',
            ps: 'د هالنډ د بهرنیو چارو وزارت پروګرام ته ۱٫۴ میلیونه یورو ورکړل. او تر هغه یو کال دمخه، زعفران ولایت ته راوړل شوی و — د باغ شرط او د مصالحې شرط، پر هماغو پټیو په پرله پسې موسمونو کې ایښودل شوي.',
          },
        ],
      },
      {
        heading: { en: 'A slow promise', fa: 'وعده‌ای آهسته', ps: 'یو ورو ژمنه' },
        body: [
          {
            en: 'An orchard is a slow promise: a tree planted in 2008 gives its first full harvest years later, and its best harvests a decade on. The families who took the trees were betting on a future the programme could not photograph — only plant.',
            fa: 'باغ وعده‌ای آهسته است: درختی کاشته در ۲۰۰۸ نخستین برداشت کامل‌اش را سال‌ها بعد می‌دهد، و بهترین برداشت‌هایش را یک دهه بعد. خانواده‌هایی که درخت‌ها را گرفتند بر آینده‌ای شرط می‌بستند که برنامه نمی‌توانست عکس بگیرد — تنها بکارد.',
            ps: 'باغ یوه ورو ژمنه ده: په ۲۰۰۸ کې کېنول شوې ونه خپل لومړی بشپړ حاصل کلونه وروسته ورکوي، او غوره حاصلونه یې یوه لسیزه وروسته. هغه کورنۍ چې ونې یې واخیستې پر هغه راتلونکي شرط لګاوه چې پروګرام یې عکس نه شوای اخیستلای — یوازې کېنولای شو.',
          },
          {
            en: 'That is the honest shape of Uruzgan’s almond story: a farmer’s first choice, a hundred thousand trees, and a harvest that arrives on tree time, not on project time.',
            fa: 'این شکل صادقانهٔ داستان بادام ارزگان است: نخستین انتخاب کشاورز، صد هزار درخت، و برداشتی که در زمان درخت می‌رسد، نه در زمان پروژه.',
            ps: 'دا د ارزګان د بادامو کیسې رښتینی ډول دی: د بزګر لومړی ټاکنه، سل زره ونې، او هغه حاصل چې د ونې په وخت رسېږي، نه د پروژې په وخت.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'FAO: almond is “the fruit tree farmer’s first choice in Uruzgan Province”.', fa: 'FAO: بادام «نخستین انتخاب کشاورز درخت میوه در ولایت ارزگان» است.', ps: 'FAO: بادام «په ارزګان ولایت کې د میوه ونې بزګر لومړی ټاکنه» ده.' }, source: 'FAO — Afghanistan: Survey of the horticulture sector 2003' },
      { text: { en: 'Almond production is mainly concentrated in Uruzgan, Kunduz, Balkh, Saripul and Kandahar (FAO).', fa: 'تولید بادام بیشتر متمرکز در ارزگان، کندز، بلخ، سرپل و قندهار است (FAO).', ps: 'د بادامو تولید ډېر په ارزګان، کندوز، بلخ، سرپل او کندهار کې متمرکز دی (FAO).' }, source: 'FAO — Afghanistan: Survey of the horticulture sector 2003' },
      { text: { en: 'In 2008 over 100,000 fruit trees went to ~10,000 families and 500–600 businesses in Uruzgan; the Dutch MFA contributed €1.4 million.', fa: 'در ۲۰۰۸ بیش از ۱۰۰٬۰۰۰ درخت میوه به نزدیک ۱۰٬۰۰۰ خانواده و ۵۰۰–۶۰۰ کسب‌وکار در ارزگان رفت؛ وزارت خارجهٔ هالند ۱٫۴ میلیون یورو کمک کرد.', ps: 'په ۲۰۰۸ کې له ۱۰۰٬۰۰۰ ډېرې میوه ونې نږدې ۱۰٬۰۰۰ کورنیو او ۵۰۰–۶۰۰ سوداګریو ته په ارزګان کې لاړې؛ د هالنډ بهرنیو چارو وزارت ۱٫۴ میلیونه یورو ورکړل.' }, source: 'Dutch Ministry of Foreign Affairs, via ReliefWeb (7 Apr 2008)' },
    ],
    sources: [
      { label: 'FAO — Afghanistan: Survey of the horticulture sector 2003', url: 'https://www.fao.org/4/y5163e/y5163e08.htm' },
      { label: 'Dutch Ministry of Foreign Affairs — Fruit trees a new source of income in Uruzgan (via ReliefWeb, 2008)', url: 'https://reliefweb.int/report/afghanistan/afghanistan-fruit-trees-new-source-income-uruzgan' },
    ],
    credits: [
      'Hero photograph: SuSanA Secretariat — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['deh-rawood-rivers', 'zabul-orchards', 'spinzar-cotton'],
  },
  {
    slug: 'zabul-orchards',
    sections: [
      {
        heading: { en: '“Once famous”', fa: '«روزگاری نام‌آور»', ps: '«یو وخت مشهور»' },
        body: [
          {
            en: 'The provincial profile of Zabul carries one elegiac line, and this story is built around it: the province “was once famous for its almonds and dried apricots”. Once famous — the profile does not say the orchards are gone, only that the fame is past tense. This page keeps the tense, and asks what it would take to change it.',
            fa: 'گزارش ولایتی زابل یک سطر مرثیه‌ای دارد، و این داستان پیرامون آن ساخته شده: ولایت «روزگاری به بادام و زردآلوی خشک‌اش نام‌آور بود». روزگاری نام‌آور — گزارش نمی‌گوید باغ‌ها رفته‌اند، تنها که شهرت زمان گذشته است. این صفحه زمان را نگه می‌دارد، و می‌پرسد چه می‌خواهد تا عوض شود.',
            ps: 'د زابل ولایتي راپور یوه ویر کرښه لري، او دا کیسه د هغې شاوخوا جوړه شوې ده: ولایت «یو وخت په بادامو او وچو زردالو مشهور و». یو وخت مشهور — راپور نه وايي چې باغونه تللي دي، یوازې چې شهرت تېر وخت دی. دا پاڼه وخت ساتي، او پوښتي چې بدلولو ته یې څه په کار دي.',
          },
          {
            en: 'The orchards are not a remnant: they are 20 to 30 percent of the province’s agriculture. Almonds first; grapes dried into kishmish raisins; apricots dried into kishta — the dried apricot that gives this story its second name.',
            fa: 'باغ‌ها بازمانده نیستند: ۲۰ تا ۳۰ درصد کشاورزی ولایت‌اند. بادام نخست؛ انگور خشک‌شده به کشمش؛ زردآلو خشک‌شده به کشته — زردآلوی خشکی که به این داستان نام دومش را می‌دهد.',
            ps: 'باغونه پاتې شوني نه دي: هغه د ولایت د کرنې ۲۰ تر ۳۰ سلنه دي. بادام لومړی؛ انګور په کشمش وچ شوي؛ زردالو په کشته وچ شوي — هغه وچ زردالو چې دې کیسې ته یې دوهم نوم ورکوي.',
          },
        ],
      },
      {
        heading: { en: 'Wheat, melons, markets', fa: 'گندم، خربزه، بازارها', ps: 'غنم، خټکي، بازارونه' },
        body: [
          {
            en: 'Around the orchards, the working province: wheat is the main crop, and the FAO’s horticulture survey notes the honeydew melon is “very common in Farah, Zabul, Uruzgan and Baghlan” — Zabul named in a four-province melon belt.',
            fa: 'پیرامون باغ‌ها، ولایت کاری: گندم کشت اصلی است، و بررسی باغداری FAO یاد می‌کند که خربزهٔ عسلک «در فراه، زابل، ارزگان و بغلان بسیار رایج است» — زابل نام‌برده در کمربند چهارولایتی خربزه.',
            ps: 'د باغونو شاوخوا، کاري ولایت: غنم اصلي فصل دی، او د FAO د باغدارۍ سروې یادوي چې د شاتو خټکی «په فراه، زابل، ارزګان او بغلان کې ډېر عام دی» — زابل په څلور ولایتي خټکي کمربند کې نومول شوی.',
          },
          {
            en: 'The markets tell where the value flows: Kandahar, Ghazni, Kabul and Pakistan, in the profile’s listing. Zabul’s almonds travel in every direction the roads run — the same roads the Kuchi herds once walked, in this library’s neighbouring story.',
            fa: 'بازارها می‌گویند ارزش کجا می‌دود: قندهار، غزنی، کابل و پاکستان، در فهرست گزارش. بادام زابل در هر سو می‌رود که راه‌ها می‌دوند — همان راه‌هایی که گله‌های کوچی روزگاری پیمودند، در داستان همسایهٔ این کتابخانه.',
            ps: 'بازارونه وايي ارزښت چېرته ځي: کندهار، غزني، کابل او پاکستان، د راپور په لېست کې. د زابل بادام په هر لور ځي چې لارې ځي — هماغه لارې چې کوچي رمو یو وخت وهلې، د دې کتابتون په ګاونډۍ کیسه کې.',
          },
        ],
      },
      {
        heading: { en: 'Famous again?', fa: 'باز نام‌آور؟', ps: 'بیا مشهور؟' },
        body: [
          {
            en: '“Once famous” is a challenge, not just a memory. The trees are still there — a fifth to a third of the province’s farming — the drying craft is still there in the kishmish and the kishta, and the markets are still named. What fame needs is the rest of the chain: roads, cold stores, and years of peace to ripen in.',
            fa: '«روزگاری نام‌آور» چالشی است، نه تنها خاطره‌ای. درخت‌ها هنوز آنجایند — پنجمی تا سومی از کشت ولایت — پیشهٔ خشک‌کردن هنوز آنجاست در کشمش و کشته، و بازارها هنوز نام‌برده‌اند. آنچه شهرت نیاز دارد باقی زنجیره است: راه‌ها، سردخانه‌ها، و سال‌های صلح برای رسیدن.',
            ps: '«یو وخت مشهور» یوه ننګونه ده، نه یوازې خاطره. ونې لا هلته دي — د ولایت د کرنې پنځمه تر درېیمه — د وچولو کسب لا هلته دی په کشمش او کشته کې، او بازارونه لا نومول شوي دي. هغه څه چې شهرت ورته اړتیا لري د ځنځیر پاتې دی: لارې، سړې خونې، او د سولې کلونه چې پکې پوخ شي.',
          },
          {
            en: 'Until then, the photograph on this page is the province’s own evidence: almond blossom at Daychopan in the spring of 2011 — the fame, still flowering.',
            fa: 'تا آن هنگام، عکس این صفحه گواه خود ولایت است: گل بادام در دایچوپان در بهار ۲۰۱۱ — شهرت، هنوز در گل.',
            ps: 'تر هغه وخته، د دې پاڼې عکس د ولایت خپل ثبوت دی: په دایچوپان کې د بادام ګل د ۲۰۱۱ په پسرلي کې — شهرت، لا په ګل کې.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Zabul “was once famous for its almonds and dried apricots” (MRRD provincial profile).', fa: 'زابل «روزگاری به بادام و زردآلوی خشک‌اش نام‌آور بود» (گزارش ولایتی MRRD).', ps: 'زابل «یو وخت په بادامو او وچو زردالو مشهور و» (د MRRD ولایتي راپور).' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
      { text: { en: 'Orchards are 20–30% of Zabul’s agriculture: almonds, grapes for kishmish, apricots dried as kishta.', fa: 'باغ‌ها ۲۰–۳۰٪ کشاورزی زابل‌اند: بادام، انگور برای کشمش، زردآلو خشک‌شده چون کشته.', ps: 'باغونه د زابل د کرنې ۲۰–۳۰٪ دي: بادام، انګور د کشمش لپاره، زردالو د کشتې په توګه وچ شوي.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
      { text: { en: 'Honeydew melon is “very common in Farah, Zabul, Uruzgan and Baghlan” (FAO, 2003).', fa: 'خربزهٔ عسلک «در فراه، زابل، ارزگان و بغلان بسیار رایج است» (FAO، ۲۰۰۳).', ps: 'د شاتو خټکی «په فراه، زابل، ارزګان او بغلان کې ډېر عام دی» (FAO، ۲۰۰۳).' }, source: 'FAO — Afghanistan: Survey of the horticulture sector 2003' },
    ],
    sources: [
      { label: 'MRRD / RRERS-GRM — Provincial Profile for Zabul Province', url: 'https://www.ecoi.net/en/file/local/1057952/1222_1197555566_zabul-provincial-profile.pdf' },
      { label: 'FAO — Afghanistan: Survey of the horticulture sector 2003', url: 'https://www.fao.org/4/y5163e/y5163e08.htm' },
    ],
    credits: [
      'Hero photograph: Staff Sgt. Brian Ferguson (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['uruzgan-almonds', 'tarnak-river', 'zabul-karez'],
  },
  {
    slug: 'logar-onions',
    sections: [
      {
        heading: { en: 'Six onion provinces', fa: 'شش ولایت پیاز', ps: 'شپږ د پیازو ولایتونه' },
        body: [
          {
            en: 'The FAO’s horticulture survey lists the country’s onion ground in one line: onions are “largely grown in Kapisa, Nangarhar, Kunar, Badakhsan, Logar and Kandahar”. Six provinces feed Afghanistan its onions — and Logar is the one that grows them an hour from the capital’s tables.',
            fa: 'بررسی باغداری FAO زمین پیاز کشور را در یک سطر فهرست می‌کند: پیاز «بیشتر در کاپیسا، ننگرهار، کنر، بدخشان، لوگر و قندهار کشت می‌شود». شش ولایت پیاز افغانستان را سیر می‌کنند — و لوگر آن است که آنان را یک ساعت از سفره‌های پایتخت می‌رویاند.',
            ps: 'د FAO د باغدارۍ سروې د هېواد د پیازو ځمکه په یوه کرښه کې لېست کوي: پیاز «ډېر په کاپیسا، ننګرهار، کونړ، بدخشان، لوګر او کندهار کې کرل کېږي». شپږ ولایتونه د افغانستان پیاز مړوي — او لوګر هغه دی چې هغه د پلازمېنې له دسترخوانونو یو ساعت کروي.',
          },
          {
            en: 'Onions are not glamorous, and that is the point of this story: a staple crop, grown at scale, in the valley that the ATIS account describes as Kabul’s long-standing supplier of fresh produce.',
            fa: 'پیاز پرزرق‌وبرق نیست، و نکتهٔ این داستان همان است: کشتی اساسی، در مقیاس کشت‌شده، در دره‌ای که گزارش ATIS آن را رسانندهٔ دیرینهٔ محصولات تازهٔ کابل توصیف می‌کند.',
            ps: 'پیاز ښکلي نه دي، او د دې کیسې ټکی همدا دی: یو اساسي فصل، په کچه کرل شوی، په هغه دره کې چې د ATIS راپور یې د کابل د تازه محصولاتو اوږدمهاله رسوونکې بیانوي.',
          },
        ],
        image: {
          src: worldMedia('logar-onions/s1.webp'),
          caption: { en: 'A watermill in Logar, 1976 — water-powered milling in the valley within living memory.', fa: 'آسیاب آبی در لوگر، ۱۹۷۶ — آسیاب آبی‌ران در دره در خاطرهٔ زنده.', ps: 'په لوګر کې یوه اوبو ژرنده، ۱۹۷۶ — په دره کې په ژوندۍ خاطره کې په اوبو چلېدونکې ژرنده.' },
          credit: P('Marek Gawęcki', 'CC BY-SA 3.0 pl', 'https://commons.wikimedia.org/wiki/File:M%C5%82yn_wodny_-_Logar_-_001656s.jpg'),
        },
      },
      {
        heading: { en: 'The shortest farm run', fa: 'کوتاه‌ترین دویدن کشت', ps: 'د کر تر ټولو لنډ ځغل' },
        body: [
          {
            en: 'Pul-i-Alam sits about 65 kilometres — roughly an hour — from Kabul on the Kabul–Gardez highway (ATIS, re-read for this build). No other province in this harvest runs its produce to the capital so fast: the shortest farm-to-capital run in the bank.',
            fa: 'پل‌علم نزدیک ۶۵ کیلومتر — تقریباً یک ساعت — از کابل بر شاهراه کابل–گردیز نشسته است (ATIS، بازخوانده برای این ساخت). هیچ ولایت دیگر در این برداشت محصولاتش را این‌قدر تند به پایتخت نمی‌راند: کوتاه‌ترین دویدن کشت-به-پایتخت در بانک.',
            ps: 'پل علم نږدې ۶۵ کیلومتره — تقریبا یو ساعت — له کابل څخه د کابل-ګردېز پر لویه لار ناست دی (ATIS، د دې جوړونې لپاره بیا لوستل شوی). په دې حاصل کې هېڅ بل ولایت خپل محصولات پلازمېنې ته دومره ژر نه رسوي: په بانک کې د کر-تر-پلازمېنې تر ټولو لنډ ځغل.',
          },
          {
            en: 'The valley’s orchards ride the same road — apples, apricots, grapes and mulberries in the ATIS account of its fields — so the onion trucks share the highway with the fruit of the same farms.',
            fa: 'باغ‌های دره همان راه را می‌رانند — سیب، زردآلو، انگور و توت در گزارش ATIS از کشتزارهایش — پس کامیون‌های پیاز شاهراه را با میوهٔ همان کشتزارها شریک‌اند.',
            ps: 'د درې باغونه هماغه لار وهي — مڼې، زردالو، انګور او توت د ATIS په راپور کې د هغې د پټیو — نو د پیازو لارۍ لویه لار د هماغو کروندو له میوې سره شریکوي.',
          },
        ],
      },
      {
        heading: { en: 'Kabul’s kitchen garden', fa: 'باغچهٔ آشپزخانهٔ کابل', ps: 'د کابل د پخلنځي باغچه' },
        body: [
          {
            en: 'The watermill in this page’s photograph ground the valley’s grain in 1976, photographed by a Polish ethnographer whose archive keeps Logar’s farming seventies. Mills, onions, orchards: the crafts of feeding a city are mostly this — water, wheels and work.',
            fa: 'آسیاب آبی در عکس این صفحه غلهٔ دره را در ۱۹۷۶ می‌سایید، عکس‌گرفته از سوی مردم‌نگاری پولندی که آرشیف‌اش هفتادهای کشت لوگر را نگه می‌دارد. آسیاب‌ها، پیاز، باغ‌ها: پیشه‌های سیرکردن شهری بیشتر همین‌اند — آب، چرخ و کار.',
            ps: 'په دې پاڼه عکس کې اوبو ژرندې په ۱۹۷۶ کې د درې غله میده کول، د یوه پولنډي توکمپوه له خوا عکس اخیستل شوی چې ارشیف یې د لوګر د کر اویایمې لسیزې ساتي. ژرندې، پیاز، باغونه: د یوه ښار د مړولو کسبونه ډېر همدا دي — اوبه، څرخ او کار.',
          },
          {
            en: 'Logar’s river story stands beside this one in the library. Together they make the province’s whole portrait: a green valley, an hour south, that Kabul has eaten from for centuries — onions included.',
            fa: 'داستان رود لوگر کنار این یکی در کتابخانه ایستاده است. با هم پرترهٔ کامل ولایت را می‌سازند: دره‌ای سبز، یک ساعت جنوب، که کابل قرن‌ها از آن خورده است — پیاز شامل.',
            ps: 'د لوګر د سیند کیسه د دې څنګ ته په کتابتون کې ولاړه ده. په ګډه هغه د ولایت بشپړ انځور جوړوي: یوه شنه دره، یو ساعت سوېل، چې کابل ترې پېړۍ خوړلي دي — پیاز پکې شامل.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Onions are “largely grown in Kapisa, Nangarhar, Kunar, Badakhsan, Logar and Kandahar” (FAO, 2003).', fa: 'پیاز «بیشتر در کاپیسا، ننگرهار، کنر، بدخشان، لوگر و قندهار کشت می‌شود» (FAO، ۲۰۰۳).', ps: 'پیاز «ډېر په کاپیسا، ننګرهار، کونړ، بدخشان، لوګر او کندهار کې کرل کېږي» (FAO، ۲۰۰۳).' }, source: 'FAO — Afghanistan: Survey of the horticulture sector 2003' },
      { text: { en: 'Pul-i-Alam is about 65 km, roughly an hour, from Kabul on the Kabul–Gardez highway (ATIS).', fa: 'پل‌علم نزدیک ۶۵ کیلومتر، تقریباً یک ساعت، از کابل بر شاهراه کابل–گردیز است (ATIS).', ps: 'پل علم نږدې ۶۵ کیلومتره، تقریبا یو ساعت، له کابل څخه د کابل-ګردېز پر لویه لار دی (ATIS).' }, source: 'ATIS — Logar province page (atis.af/en/logar)' },
    ],
    sources: [
      { label: 'FAO — Afghanistan: Survey of the horticulture sector 2003', url: 'https://www.fao.org/4/y5163e/y5163e08.htm' },
      { label: 'ATIS — Logar province', url: 'https://atis.af/en/logar' },
    ],
    credits: [
      'Hero photograph: Pfc. Donald Watkins (U.S. Army) — public domain — via Wikimedia Commons.',
      'Section photograph: Marek Gawęcki — CC BY-SA 3.0 pl — via Wikimedia Commons.',
    ],
    related: ['logar-river', 'kapisa-wine', 'tagab-bedana'],
  },
  {
    slug: 'jalrez-apples',
    sections: [
      {
        heading: { en: 'The most cultivated crop', fa: 'کشت‌شده‌ترین کشت', ps: 'تر ټولو ډېر کرل شوی فصل' },
        body: [
          {
            en: 'The FAO’s horticulture survey gives Wardak its orchard standing in one line: “Apple is the most cultivated crop in Wardak as well as in four other provinces.” In a country of famous fruit, Wardak’s fame is a single fruit, grown more than any other.',
            fa: 'بررسی باغداری FAO به وردک جایگاه باغی‌اش را در یک سطر می‌دهد: «سیب کشت‌شده‌ترین کشت در وردک است و نیز در چهار ولایت دیگر.» در کشوری از میوهٔ نام‌آور، شهرت وردک یک میوه است، بیش از هر دیگر کشت‌شده.',
            ps: 'د FAO د باغدارۍ سروې وردګو ته یې باغ ځای په یوه کرښه کې ورکوي: «مڼه په وردګو کې او په څلورو نورو ولایتونو کې تر ټولو ډېر کرل شوی فصل دی.» د مشهورې میوې په هېواد کې، د وردګو شهرت یوه میوه ده، له هر بل څخه ډېره کرل شوې.',
          },
          {
            en: 'Within the province, one valley owns the fame outright. ATIS’s Maidan Wardak account — opened in full for the research behind this library — says of the Jalrez valley that it is “known across the country for its apples”.',
            fa: 'درون ولایت، یک دره شهرت را یکسره دارد. گزارش میدان وردک ATIS — که برای پژوهش پشت این کتابخانه کامل گشوده شد — از درهٔ جلریز می‌گوید که «در سراسر کشور به سیب‌هایش شناخته می‌شود».',
            ps: 'د ولایت دننه، یوه دره شهرت بشپړ لري. د ATIS د میدان وردګو راپور — چې د دې کتابتون شاته څېړنې لپاره بشپړ پرانیستل شو — د جلریز درې په اړه وايي چې هغه «په ټول هېواد کې په مڼو پېژندل شوې ده».',
          },
        ],
      },
      {
        heading: { en: 'The market at Maidan Shahr', fa: 'بازار در میدان‌شهر', ps: 'په میدان ښار کې بازار' },
        body: [
          {
            en: 'The apples travel the short road east. ATIS’s town account of Maidan Shahr — re-read for this build — describes a market “busy with apples, apricots and walnuts in season”, the produce of Jalrez and the surrounding valleys piled on stalls and carts at harvest.',
            fa: 'سیب‌ها راه کوتاه شرق را می‌رانند. گزارش شهری ATIS از میدان‌شهر — بازخوانده برای این ساخت — بازاری را توصیف می‌کند «در فصل شلوغ با سیب، زردآلو و گردو»، محصولات جلریز و دره‌های پیرامون بر بساط‌ها و گاری‌ها در برداشت انباشته.',
            ps: 'مڼې لنډه ختیځه لار وهي. د ATIS د میدان ښار ښاري راپور — د دې جوړونې لپاره بیا لوستل شوی — یو بازار بیانوي «په موسم کې په مڼو، زردالو او غوزانو بوخت»، د جلریز او شاوخوا درو محصولات په حاصل کې پر دوکانونو او ګاډو انبار شوي.',
          },
          {
            en: 'From Maidan Shahr the highway runs the apples into Kabul in about an hour. A traveller crossing Wardak in that hour sees a province of trucks and orchards — and remembers, if anything, the apples.',
            fa: 'از میدان‌شهر شاهراه سیب‌ها را در نزدیک یک ساعت به کابل می‌راند. مسافری که وردک را در آن ساعت می‌گذرد ولایتی از کامیون‌ها و باغ‌ها می‌بیند — و اگر چیزی به یاد آورد، سیب‌هاست.',
            ps: 'له میدان ښار څخه لویه لار مڼې په نږدې یو ساعت کې کابل ته وړي. هغه مسافر چې وردګ په هغه ساعت کې اوړي د لاریو او باغونو ولایت ویني — او که څه په یاد راوړي، مڼې دي.',
          },
        ],
      },
      {
        heading: { en: 'What a province is remembered by', fa: 'ولایت به چه به یاد می‌آید', ps: 'ولایت په څه یادېږي' },
        body: [
          {
            en: 'Every province in this library is remembered by something: Balkh by a shrine, Bamyan by a valley of statues, Kandahar by pomegranates. Wardak, crossed by everyone and stopped in by few, is remembered by an apple — and by the valley, Jalrez, that grows the country’s idea of one.',
            fa: 'هر ولایت در این کتابخانه به چیزی به یاد می‌آید: بلخ به زیارتی، بامیان به دره‌ای از پیکره‌ها، قندهار به انار. وردک، که همه می‌گذرند و اندکی می‌ایستند، به سیبی به یاد می‌آید — و به دره‌ای، جلریز، که اندیشهٔ کشور از یکی را می‌رویاند.',
            ps: 'په دې کتابتون کې هر ولایت په څه یادېږي: بلخ په یوه زیارت، بامیان د مجسمو په دره، کندهار په انارو. وردګ، چې ټول ترې اوړي او لږ پکې درېږي، په یوه مڼه یادېږي — او په هغه دره، جلریز، چې د هېواد د یوې اندېښنه کروي.',
          },
          {
            en: 'The photograph on this page is the valley’s children, not its orchards — no photograph of the Jalrez orchards themselves is freely licensed, and this library prints the honest picture rather than a borrowed one.',
            fa: 'عکس این صفحه کودکان دره است، نه باغ‌هایش — هیچ عکس خود باغ‌های جلریز آزادانه مجوز ندارد، و این کتابخانه عکس صادقانه را چاپ می‌کند نه عاریتی را.',
            ps: 'د دې پاڼې عکس د درې ماشومان دي، نه باغونه یې — پخپله د جلریز د باغونو هېڅ عکس ازاد جواز نه لري، او دا کتابتون رښتینی انځور چاپوي نه پور شوی.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: '“Apple is the most cultivated crop in Wardak as well as in four other provinces” (FAO, 2003).', fa: '«سیب کشت‌شده‌ترین کشت در وردک است و نیز در چهار ولایت دیگر» (FAO، ۲۰۰۳).', ps: '«مڼه په وردګو کې او په څلورو نورو ولایتونو کې تر ټولو ډېر کرل شوی فصل دی» (FAO، ۲۰۰۳).' }, source: 'FAO — Afghanistan: Survey of the horticulture sector 2003' },
      { text: { en: 'The Jalrez valley is “known across the country for its apples” (ATIS, Maidan Wardak).', fa: 'درهٔ جلریز «در سراسر کشور به سیب‌هایش شناخته می‌شود» (ATIS، میدان وردک).', ps: 'د جلریز دره «په ټول هېواد کې په مڼو پېژندل شوې ده» (ATIS، میدان وردګ).' }, source: 'ATIS — Maidan Wardak province page' },
    ],
    sources: [
      { label: 'FAO — Afghanistan: Survey of the horticulture sector 2003', url: 'https://www.fao.org/4/y5163e/y5163e08.htm' },
      { label: 'ATIS — Maidan Wardak province', url: 'https://atis.af/en/maidan-wardak' },
    ],
    credits: [
      'Hero photograph: Fred W. Baker III (U.S. Department of Defense) — public domain — via Wikimedia Commons (children in the Jalrez valley; no freely licensed photograph of the orchards exists).',
    ],
    related: ['maidan-shahr', 'kabul-river-source', 'kandahar-pomegranates'],
  },
  {
    slug: 'behsud-wool',
    sections: [
      {
        heading: { en: 'Two altitudes, one province', fa: 'دو ارتفاع، یک ولایت', ps: 'دوه لوړوالي، یو ولایت' },
        body: [
          {
            en: 'West of Wardak’s highway districts, the province rises into the Behsud highlands — Hazara country of open uplands, where ATIS’s province account finds a different economy from the orchards below: wool, woven by women, and a pantry built for winter.',
            fa: 'غرب ولسوالی‌های شاهراهی وردک، ولایت به بلندی‌های بهسود برمی‌خیزد — سرزمین هزاره از بلندی‌های باز، آنجا که گزارش ولایتی ATIS اقتصادی متفاوت از باغ‌های زیر می‌یابد: پشم، بافته از سوی زنان، و انباری ساخته برای زمستان.',
            ps: 'د وردګو د لویې لارې ولسوالیو لوېدیځ ته، ولایت د بهسود لوړو ځمکو ته پورته کېږي — د پرانیستو لوړو ځمکو هزاره ځمکه، هلته چې د ATIS ولایتي راپور له لاندې باغونو بېل اقتصاد مومي: وړۍ، د ښځو له خوا اوبدل شوې، او د ژمي لپاره جوړه شوې خوراک خونه.',
          },
          {
            en: 'The weaving is named cloth by cloth: woollen textiles including kilims, and barak — the coarse woollen cloth made into coats and blankets, the highland uniform against a winter at altitude.',
            fa: 'بافتن پارچه به پارچه نام برده می‌شود: منسوجات پشمی شامل گلیم‌ها، و برک — پارچهٔ پشم زبری که به پالتو و کمپل ساخته می‌شود، یونیفرم بلندی در برابر زمستانی در ارتفاع.',
            ps: 'اوبدل ټوکر په ټوکر نومول کېږي: وړۍ ټوکرونه ګلیمونه شامل، او برک — هغه زګ وړۍ ټوکر چې کوټونه او کمبلونه ترې جوړېږي، په لوړوالي کې د ژمي پر وړاندې د لوړو ځمکو یونیفورم.',
          },
        ],
      },
      {
        heading: { en: 'The winter pantry', fa: 'انبار زمستانی', ps: 'ژمنۍ خوراک خونه' },
        body: [
          {
            en: 'The highland foods are a technology of keeping: yoghurt; qurut, the dried yoghurt balls that store a summer’s milk for a winter’s soup; ghee; and landi — dried salted mutton, prepared in autumn and eaten in winter stews. Nothing in the list is fresh, and that is its genius: it is summer, preserved.',
            fa: 'خوراک‌های بلندی فناوری نگه‌داشتن‌اند: ماست؛ قروت، گلوله‌های ماست خشک که شیر تابستانی را برای سوپ زمستانی نگه می‌دارند؛ روغن حیوانی؛ و لندی — گوشت گوسفند خشک نمکین، که در پاییز آماده و در خورش‌های زمستانی خورده می‌شود. هیچ چیز در فهرست تازه نیست، و نبوغ‌اش همان است: تابستان است، نگه‌داشته.',
            ps: 'د لوړو ځمکو خواړه د ساتلو ټکنالوژي ده: مستې؛ قروت، هغه وچ شوي مستې ګولۍ چې د اوړي شیدې د ژمي شوروا لپاره ساتي؛ غوړ؛ او لندی — وچ مالګین د پسه غوښه، چې په مني کې چمتو کېږي او په ژمنیو شورواګانو کې خوړل کېږي. په لېست کې هېڅ شی تازه نه دی، او نبوغ یې همدا دی: هغه اوړی دی، ساتل شوی.',
          },
          {
            en: 'ATIS adds that Behsud’s woollen goods — kilims, saddlebags, lengths of barak cloth — sometimes reach the market at Maidan Shahr: the highlands’ winter craft, sold in the highway town an hour from Kabul.',
            fa: 'ATIS می‌افزاید که کالاهای پشمی بهسود — گلیم‌ها، خورجین‌ها، طول‌های پارچهٔ برک — گاهی به بازار میدان‌شهر می‌رسند: پیشهٔ زمستانی بلندی‌ها، فروخته در شهر شاهراهی یک ساعت از کابل.',
            ps: 'ATIS زیاتوي چې د بهسود وړۍ توکي — ګلیمونه، خورجینونه، د برک ټوکر اوږدوالي — کله د میدان ښار بازار ته رسېږي: د لوړو ځمکو ژمنی کسب، د کابل یو ساعت لویې لارې ښار کې پلورل شوی.',
          },
        ],
      },
      {
        heading: { en: 'The context, attributed', fa: 'زمینه، نسبت‌داده‌شده', ps: 'شالید، منسوب شوی' },
        body: [
          {
            en: 'One piece of context belongs on this page, printed as its source prints it: ATIS records long-running Kuchi–Hazara pasture disputes in Behsud, with grazing-rights claims dating to the Abdur Rahman Khan era and clashes since 2007. It is context for the highlands’ grazing economy — attributed to ATIS, and not this item’s subject.',
            fa: 'یک تکه زمینه بر این صفحه تعلق دارد، چاپ‌شده چنان‌که منبع‌اش چاپ می‌کند: ATIS نزاع‌های دیرینهٔ چراگاه کوچی–هزاره را در بهسود ثبت می‌کند، با ادعاهای حق چرا از عصر عبدالرحمن خان و درگیری‌ها از ۲۰۰۷. زمینه‌ای است برای اقتصاد چرای بلندی‌ها — نسبت‌داده به ATIS، و موضوع این مطلب نیست.',
            ps: 'د شالید یوه ټوټه په دې پاڼه پورې اړه لري، لکه سرچینه یې چې چاپوي چاپ شوې: ATIS په بهسود کې اوږدمهاله کوچي-هزاره څړځای شخړې ثبت کوي، د عبدالرحمن خان له پېر څخه د څړ حق ادعاوو او له ۲۰۰۷ راهیسې نښتو سره. هغه د لوړو ځمکو د څړ اقتصاد لپاره شالید دی — ATIS ته منسوب، او د دې مطلب موضوع نه ده.',
          },
          {
            en: 'The province of two altitudes closes the Wardak shelf: highway orchards below, wool and winter stores above — one province, two ways of surviving the year.',
            fa: 'ولایت دو ارتفاع قفسهٔ وردک را می‌بندد: باغ‌های شاهراهی زیر، پشم و ذخیره‌های زمستانی بالا — یک ولایت، دو شیوهٔ زیستن سال.',
            ps: 'د دوو لوړوالیو ولایت د وردګو المارۍ تړي: لاندې د لویې لارې باغونه، پورته وړۍ او ژمنۍ زېرمه — یو ولایت، د کال د ژوندي پاتې کېدو دوې لارې.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'In the Behsud, women weave woollen textiles including kilims and barak, the coarse cloth of coats and blankets (ATIS).', fa: 'در بهسود، زنان منسوجات پشمی می‌بافند شامل گلیم‌ها و برک، پارچهٔ زبر پالتو و کمپل (ATIS).', ps: 'په بهسود کې، ښځې وړۍ ټوکرونه اوبوي ګلیمونه او برک شامل، د کوټونو او کمبلونو زګ ټوکر (ATIS).' }, source: 'ATIS — Maidan Wardak province page' },
      { text: { en: 'The highland pantry: yoghurt, dried qurut, ghee and landi — dried salted mutton prepared in autumn for winter stews (ATIS).', fa: 'انبار بلندی: ماست، قروت خشک، روغن حیوانی و لندی — گوشت گوسفند خشک نمکین آماده در پاییز برای خورش‌های زمستانی (ATIS).', ps: 'د لوړو ځمکو خوراک خونه: مستې، وچ قروت، غوړ او لندی — وچ مالګین د پسه غوښه په مني کې د ژمنیو شورواګانو لپاره چمتو شوې (ATIS).' }, source: 'ATIS — Maidan Wardak province page' },
    ],
    sources: [
      { label: 'ATIS — Maidan Wardak province', url: 'https://atis.af/en/maidan-wardak' },
    ],
    credits: [
      'Hero photograph: Sgt. Russell Gilchrest (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['jalrez-apples', 'maidan-shahr', 'khamak-embroidery'],
  },
  {
    slug: 'the-helmand-restaurants',
    sections: [
      {
        heading: { en: 'A river for a name', fa: 'نام یک رود', ps: 'د یوه سیند نوم' },
        body: [
          {
            en: 'The Karzai siblings fled Afghanistan after the Soviet invasion of 1979, crossing to Pakistan and then to Washington, DC. In America they went into the restaurant trade — and named their dining rooms for the Helmand, the great river of the south-west they had left behind.',
            fa: 'خواهر و برادران کرزی پس از تهاجم شوروی در ۱۹۷۹ از افغانستان گریختند، از پاکستان گذشتند و به واشنگتن دی‌سی رفتند. در امریکا به کار رستوران رفتند — و سالن‌های غذایشان را به نام هلمند کردند، رود بزرگ جنوب‌غرب که پشت سر گذاشته بودند.',
            ps: 'د کرزی خویندې او وروڼه له ۱۹۷۹ د شوروي له یرغل وروسته له افغانستانه وتښتېدل، له پاکستانه تېر شول او واشنګټن ډي سي ته لاړل. په امریکا کې د رستورانت کار ته لاړل — او د خوړو خونو ته یې د هلمند نوم ورکړ، د سویل لوېدیځ هغه لوی سیند چې شاته یې پرېښی و.',
          },
          {
            en: 'The first Helmand opened in Baltimore in the late 1980s. Mahmood Karzai led the venture; the family carried the name on to San Francisco, and by the late 1990s there was a Helmand in Cambridge, Massachusetts, beside Kendall Square.',
            fa: 'نخستین هلمند در اواخر دههٔ ۱۹۸۰ در بالتیمور گشوده شد. محمود کرزی این کار را رهبری کرد؛ خانواده نام را به سان‌فرانسیسکو برد و تا اواخر دههٔ ۱۹۹۰ هلمندی در کمبریج ماساچوست، کنار میدان کندال، بود.',
            ps: 'لومړی هلمند د ۱۹۸۰ لسیزې په وروستیو کې په بالتیمور کې پرانستل شو. محمود کرزی دا کار رهبري کړ؛ کورنۍ نوم سان فرانسیسکو ته یووړ او د ۱۹۹۰ لسیزې تر وروستیو په کیمبرج، ماساچوسټس کې، د کینډال چوک تر څنګ، یو هلمند و.',
          },
        ],
      },
      {
        heading: { en: 'What Baltimore learned to eat', fa: 'آنچه بالتیمور خوردن آموخت', ps: 'هغه څه چې بالتیمور یې خوړل زده کړل' },
        body: [
          {
            en: 'For many American diners the Helmands were the first Afghan table they ever sat at. The menu taught the canon: kaddo, the sweet baked pumpkin, under yogurt and meat sauce; aushak, leek dumplings; sauces of yogurt, garlic and mint.',
            fa: 'برای بسیاری از خورندگان امریکایی هلمندها نخستین میز افغان بود که هرگز بر سرش نشستند. منو قانون را آموخت: کدو، کدوی شیرین پخته، زیر ماست و ساس گوشت؛ آشک، خمیری‌های تره؛ و ساس‌های ماست، سیر و نعنا.',
            ps: 'د ډېرو امریکایي خورونکو لپاره هلمندونه لومړی افغان مېز و چې هېڅکله پرې کښېناستل. مینو قانون ورزده کړ: کدو، خوږ پخ شوی کدو، د مستو او غوښې ساس لاندې؛ اشک، د ګندنې ټوټې؛ او د مستو، هوږې او پودینې ساسونه.',
          },
          {
            en: 'Harvard Magazine’s reviewer, tasting the Cambridge cooking in 1997, praised the pumpkin, the dumplings and the balance of the yogurt sauces — a Kabul kitchen, reviewed like any serious restaurant in town.',
            fa: 'بازبین مجلهٔ هاروارد، که در ۱۹۹۷ آشپزی کمبریج را چشید، کدو، آشک و توازن ساس‌های ماست را ستود — یک آشپزخانهٔ کابل، بازبینی‌شده چون هر رستوران جدی شهر.',
            ps: 'د هاروارډ مجلې کتونکي، چې په ۱۹۹۷ کې یې د کیمبرج پخلی وڅکه، کدو، اشک او د مستو ساسونو انډول وستایه — د کابل یو پخلنځی، د ښار د هر جدي رستورانت په څېر کتل شوی.',
          },
        ],
      },
      {
        heading: { en: 'The dining room as embassy', fa: 'سالن غذا، سفارت', ps: 'د خوړو خونه د سفارت په توګه' },
        body: [
          {
            en: 'The family kept cooking through every headline the next decades brought. When Afghanistan filled American news, the Helmands were where many Americans met the country the other way — not as a war, but as a host.',
            fa: 'خانواده در همهٔ تیترهایی که دهه‌های بعد آوردند به پختن ادامه داد. وقتی افغانستان خبرهای امریکا را پر کرد، هلمندها جایی بودند که بسیاری از امریکایی‌ها کشور را از راه دیگر شناختند — نه چون جنگ، بلکه چون میزبان.',
            ps: 'کورنۍ په ټولو هغو سرلیکونو کې چې وروستیو لسیزو راوړل پخولو ته دوام ورکړ. کله چې افغانستان د امریکا خبرونه ډک کړل، هلمندونه هغه ځای و چې ډېرو امریکایانو هېواد له بلې لارې وپېژانده — نه د جګړې په توګه، بلکې د کوربه په توګه.',
          },
          {
            en: 'That is the diaspora’s quietest craft: a recipe carried across an ocean, cooked nightly for strangers, until a foreign cuisine becomes a neighbourhood institution — and a river in Helmand lends its name to Baltimore.',
            fa: 'این خاموش‌ترین پیشهٔ تبعید است: دستور پختی که از اقیانوس گذشته، هر شب برای بیگانگان پخته می‌شود، تا آشپزی بیگانه نهادی محلی شود — و رودی در هلمند نامش را به بالتیمور وام دهد.',
            ps: 'دا د جلاوطنۍ تر ټولو خاموش کسب دی: یو پخلی چې له سمندره تېر شوی، هره شپه د پردیو لپاره پخېږي، تر څو پردی پخلی سیمه‌ییز بنسټ شي — او په هلمند کې یو سیند خپل نوم بالتیمور ته پور ورکړي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Karzai siblings fled Afghanistan via Pakistan to Washington, DC after 1979 and entered the restaurant trade.',
          fa: 'خواهر و برادران کرزی پس از ۱۹۷۹ از راه پاکستان به واشنگتن دی‌سی گریختند و به کار رستوران رفتند.',
          ps: 'د کرزی خویندې او وروڼه له ۱۹۷۹ وروسته له پاکستان له لارې واشنګټن ډي سي ته وتښتېدل او د رستورانت کار ته لاړل.',
        },
        source: 'The Harvard Crimson, 2002',
      },
      {
        text: {
          en: 'The first Helmand opened in Baltimore in the late 1980s; a Cambridge location followed, five years old when the Crimson visited in 2002.',
          fa: 'نخستین هلمند در اواخر دههٔ ۱۹۸۰ در بالتیمور گشوده شد؛ مکان کمبریج بعد آمد، پنج‌ساله وقتی کریمسون در ۲۰۰۲ سر زد.',
          ps: 'لومړی هلمند د ۱۹۸۰ لسیزې په وروستیو کې په بالتیمور کې پرانستل شو؛ د کیمبرج ځای وروسته راغی، پنځه کلن کله چې کریمسن په ۲۰۰۲ کې ورغی.',
        },
        source: 'The Harvard Crimson, 2002',
      },
      {
        text: {
          en: 'A 1997 Harvard Magazine review praised the Helmand canon: kaddo (baked pumpkin), aushak (leek dumplings) and yogurt-garlic-mint sauces.',
          fa: 'بازبینی مجلهٔ هاروارد در ۱۹۹۷ قانون هلمند را ستود: کدو (کدوی پخته)، آشک (خمیری تره) و ساس‌های ماست-سیر-نعنا.',
          ps: 'د هاروارډ مجلې ۱۹۹۷ کتنې د هلمند قانون وستایه: کدو (پخ شوی کدو)، اشک (د ګندنې ټوټې) او د مستو-هوږې-پودینې ساسونه.',
        },
        source: 'Harvard Magazine, 1997',
      },
    ],
    sources: [
      { label: 'The Harvard Crimson — “The Helmand” (2002)' },
      { label: 'Boston Magazine — “Brothers in Arms” (2006)' },
      { label: 'Harvard Magazine — restaurant review (1997)' },
    ],
    credits: ['Photo: aushak at Panjshir Restaurant, Falls Church, Virginia — Ser Amantio di Nicolao, CC BY-SA 3.0, via Wikimedia Commons.'],
    related: ['shorwa', 'one-in-six', 'fremont-little-kabul'],
  },

];
