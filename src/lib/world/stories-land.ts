// «About Afghanistan» — story bodies, Land door.
// Facts verified in library-research/07-land-nature.md; the film is
// from the SAFE list of 13-media-books.md (CC BY 3.0).
import type { StoryBody } from './types';
import { worldMedia } from './config';
import { HINDU_KUSH_VIDEO } from './media';

const P = (author: string, license: string, page: string) => ({ author, license, page });

export const LAND_STORIES: StoryBody[] = [
  {
    slug: 'band-e-amir',
    sections: [
      {
        heading: { en: 'Lakes of impossible blue', fa: 'دریاچه‌هایی با آبی باورنکردنی', ps: 'په نه منل کېدونکي آبي رنګ جهیلونه' },
        body: [
          {
            en: 'High in the dry mountains of Bamiyan, at about 3,000 metres, six lakes glow in shades of blue that look poured from a bottle: deep sapphire, turquoise, green. Their names are small poems — Haibat, the awe-inspiring; Panir, the cheese; Pudina, the wild mint; Zulfiqar, named for Ali’s sword.',
            fa: 'در کوه‌های خشک بامیان، در بلندای نزدیک به ۳٬۰۰۰ متر، شش دریاچه در رنگ‌هایی از آبی می‌درخشند که گویی از شیشه ریخته شده‌اند: یاقوت ژرف، فیروزه‌ای، سبز. نام‌هایشان شعرهای خوردی است — هیبت، هیبت‌انگیز؛ پنیر؛ پودینه، نعنای وحشی؛ ذوالفقار، به نام شمشیر علی.',
            ps: 'د بامیانو په وچو غرونو کې، د شاوخوا ۳٬۰۰۰ مترو په لوړوالي، شپږ جهیلونه په هغو آبي رنګونو کې ځلېږي چې ګواکې له بوتله اچول شوي وي: ژور یاقوت، فیروزه‌یي، شین. نومونه یې کوچني شعرونه دي — هیبت، وېروونکی؛ پنیر؛ پودینه، وحشي نعنا؛ ذوالفقار، د علي د تورې په نوم.',
          },
          {
            en: 'The deepest, Band-e Haibat, drops about 150 metres. Between the lakes stand pale walls of travertine — and those walls are the wonder.',
            fa: 'ژرف‌ترینشان، بند هیبت، نزدیک به ۱۵۰ متر ژرفا دارد. میان دریاچه‌ها دیوارهای کمرنگ تراورتن ایستاده‌اند — و شگفتی همان دیوارها هستند.',
            ps: 'تر ټولو ژور یې، بند هیبت، شاوخوا ۱۵۰ متره ژور دی. د جهیلونو ترمنځ د تراورټین ژیړ دیوالونه ولاړ دي — او حیرانتیا هماغه دیوالونه دي.',
          },
        ],
        image: {
          src: worldMedia('band-e-amir/s2.webp'),
          credit: P('Wendy Tanner', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Lake_Band-e-Amir_and_the_cliff_amphitheater.jpg'),
          caption: {
            en: 'A Band-e Amir lake and its cliff amphitheatre, photographed in autumn 1974 — the lakes are unchanged; the photograph is fifty years old.',
            fa: 'یکی از دریاچه‌های بند امیر و آمفی‌تئاتر صخره‌ای‌اش، عکس‌گرفته‌شده در پاییز ۱۹۷۴ — دریاچه‌ها تغییر نکرده‌اند؛ عکس پنجاه ساله است.',
            ps: 'د بند امیر یو جهیل او ډبرین امفي تیاتر یې، عکس په مني ۱۹۷۴ کې اخیستل شوی — جهیلونه بدل شوي نه دي؛ عکس پنځوس کلن دی.',
          },
        },
      },
      {
        heading: { en: 'The water builds its own dams', fa: 'آب سدهای خودش را می‌سازد', ps: 'اوبه خپل بندونه پخپله جوړوي' },
        body: [
          {
            en: 'Mineral-rich springs seep from cracks in the rock and lay down travertine, layer upon layer, until the walls grow tall enough to hold back whole lakes. The dams are not found — they are grown, and they are still growing.',
            fa: 'چشمه‌های سرشار از کانی از شکاف‌های سنگ می‌تراوند و تراورتن می‌نشانند، لایه بر لایه، تا دیوارها آن‌قدر بلند شوند که دریاچه‌های کامل را نگه دارند. سدها یافت‌شده نیستند — روییده‌اند، و هنوز می‌رویند.',
            ps: 'له کانونو ډکې چینې د ډبرې له چاکونو راوځي او تراورټین ږدي، پوړ په پوړ، تر څو چې دیوالونه دومره لوړ شي چې بشپړ جهیلونه وساتي. بندونه موندل شوي نه دي — را ټوکېدلي دي، او لا هم ټوکېږي.',
          },
          {
            en: 'The Wildlife Conservation Society, which helped create the park, calls Band-e Amir one of the very few travertine lake systems on Earth.',
            fa: 'انجمن حفاظت از حیات وحش، که در ساختن پارک یاری کرد، بند امیر را از اندک سامانه‌های دریاچه‌ای تراورتنی زمین می‌خواند.',
            ps: 'د وحشي ژوند د ساتنې ټولنه، چې د پارک په جوړولو کې یې مرسته وکړه، بند امیر د ځمکې له خورا لږو تراورټیني جهیل سیسټمونو څخه بولي.',
          },
        ],
        image: {
          src: worldMedia('band-e-amir/s1.webp'),
          credit: P('Danial f4', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:DSC8188-Pano_Band-E_Amir_National_Park.jpg'),
          caption: {
            en: 'Band-e Amir by moonlight — night on the shore of one of the travertine lakes.',
            fa: 'بند امیر در مهتاب — شبی بر کرانهٔ یکی از دریاچه‌های تراورتنی.',
            ps: 'بند امیر د سپوږمۍ په رڼا کې — د ټراورټین جهیلونو له یوه پر غاړه شپه.',
          },
        },
      },
      {
        heading: { en: 'The first national park', fa: 'نخستین پارک ملی', ps: 'لومړی ملي پارک' },
        body: [
          {
            en: 'On 22 May 2009, Band-e Amir was declared Afghanistan’s first national park. A country known to the world for war announced, in law, that its lakes would be protected.',
            fa: 'در ۲۲ می ۲۰۰۹، بند امیر نخستین پارک ملی افغانستان اعلام شد. کشوری که جهان آن را با جنگ می‌شناخت، در قانون اعلام کرد که دریاچه‌هایش حفاظت خواهند شد.',
            ps: 'د ۲۰۰۹ د می په ۲۲مه، بند امیر د افغانستان لومړی ملي پارک اعلان شو. هغه هېواد چې نړۍ یې په جګړه پېژني، په قانون کې اعلان وکړ چې جهیلونه به یې وساتل شي.',
          },
          {
            en: 'The park still draws over 100,000 visitors a year — families picnicking by water of a blue that photographs cannot quite believe.',
            fa: 'پارک هنوز هر سال بیش از ۱۰۰٬۰۰۰ بازدیدکننده می‌کشد — خانواده‌هایی که کنار آبی پیک‌نیک می‌کنند که عکس‌ها به‌سختی باورش می‌کنند.',
            ps: 'پارک لا هم هر کال له ۱۰۰٬۰۰۰ ډېر لیدونکي راجلبوي — کورنۍ چې د هغه آبي تر څنګ مېله کوي چې انځورونه یې په سختۍ باور کوي.',
          },
        ],
        image: {
          src: worldMedia('band-e-amir/s3.webp'),
          credit: P('U.S. Department of State', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Band-e-Amir_National_Park-2.jpg'),
          caption: {
            en: 'The dry valley country around Band-e Amir — the high, empty land the national park protects, declared in 2009.',
            fa: 'دره‌های خشک پیرامون بند امیر — سرزمین بلند و خالی‌ای که پارک ملی از آن نگهبانی می‌کند و در ۲۰۰۹ اعلام شد.',
            ps: 'د بند امیر په شاوخوا کې وچې درې — هغه لوړه، تشه ځمکه چې ملي پارک یې ساتي او په ۲۰۰۹ کې اعلان شو.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('band-e-amir/closer.webp'),
      credit: P('Afghanistan Matters', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Lake_in_Band-e_Amir_National_Park,_March_2008.jpg'),
      caption: {
        en: 'The colour is real: minerals in the spring water, and travertine walls the water built itself, hold the blue in place.',
        fa: 'رنگ واقعی است: کانی‌های آب چشمه و دیوارهای تراورتنی که آب خودش ساخت، آبی را سر جایش نگه می‌دارند.',
        ps: 'رنګ رښتینی دی: د چینې په اوبو کې کانونه او هغه تراورټیني دیوالونه چې اوبو پخپله جوړ کړل، آبي پر خپل ځای ساتي.',
      },
    },
    facts: [
      {
        text: { en: 'Band-e Amir became Afghanistan’s first national park on 22 May 2009.', fa: 'بند امیر در ۲۲ می ۲۰۰۹ نخستین پارک ملی افغانستان شد.', ps: 'بند امیر د ۲۰۰۹ د می په ۲۲مه د افغانستان لومړی ملي پارک شو.' },
        source: 'ScienceDaily / Wildlife Conservation Society (2009)',
      },
      {
        text: { en: 'The lakes sit at about 3,000 metres; the deepest, Band-e Haibat, is about 150 metres deep.', fa: 'دریاچه‌ها در بلندای نزدیک به ۳٬۰۰۰ مترند؛ ژرف‌ترین، بند هیبت، نزدیک به ۱۵۰ متر ژرفا دارد.', ps: 'جهیلونه د شاوخوا ۳٬۰۰۰ مترو په لوړوالي دي؛ تر ټولو ژور، بند هیبت، شاوخوا ۱۵۰ متره ژور دی.' },
        source: 'Wikipedia — Band-e Amir, citing park sources',
      },
      {
        text: { en: 'It is one of the very few travertine lake systems in the world — the water builds its own dams.', fa: 'از اندک سامانه‌های دریاچه‌ای تراورتنی جهان است — آب سدهای خودش را می‌سازد.', ps: 'دا د نړۍ له خورا لږو تراورټیني جهیل سیسټمونو څخه دی — اوبه خپل بندونه پخپله جوړوي.' },
        source: 'Wildlife Conservation Society',
      },
    ],
    sources: [
      { label: 'NASA Earth Observatory — Band-e Amir National Park', url: 'https://science.nasa.gov/earth/earth-observatory/band-e-amir-national-park-afghanistan-38311/' },
      { label: 'ScienceDaily — Afghanistan’s first national park (2009)', url: 'https://www.sciencedaily.com/releases/2009/04/090422085148.htm' },
      { label: 'Wikipedia — Band-e Amir National Park', url: 'https://en.wikipedia.org/wiki/Band-e_Amir_National_Park' },
    ],
    credits: [
      'Hero and detail photographs: Afghanistan Matters — CC BY 2.0 — via Wikimedia Commons.',
      'Panorama photograph: Danial f4 — CC BY 4.0 — via Wikimedia Commons.',
      'Film: “Aerial video of Hindu Kush Range in Afghanistan” — Obakeneko — CC BY 3.0 — via Wikimedia Commons (transcoded to MP4 for browsers).',
      'Section photographs: Wendy Tanner — CC BY 2.0; U.S. Department of State — public domain — via Wikimedia Commons.',
    ],
    video: {
      src: HINDU_KUSH_VIDEO.src,
      poster: HINDU_KUSH_VIDEO.poster,
      duration: HINDU_KUSH_VIDEO.duration,
      caption: {
        en: 'The Hindu Kush from the air — the mountains that guard these lakes.',
        fa: 'هندوکش از هوا — کوه‌هایی که نگهبان این دریاچه‌هایند.',
        ps: 'له هوا څخه هندوکش — هغه غرونه چې د دې جهیلونو ساتنه کوي.',
      },
      twin: {
        en: 'Thirty-three seconds above the Hindu Kush: ridge after ridge of the range that splits Afghanistan’s waters — north to the Oxus, south to the Indus. Band-e Amir’s lakes sleep in these mountains’ western folds.',
        fa: 'سی‌وسه ثانیه بر فراز هندوکش: پشته بر پشته از رشته‌ای که آب‌های افغانستان را دو نیم می‌کند — شمال به سوی آمو، جنوب به سوی سند. دریاچه‌های بند امیر در چین‌های غربی این کوه‌ها خفته‌اند.',
        ps: 'د هندوکش پر سر درې دېرش ثانیې: د هغه لړۍ غر په غر چې د افغانستان اوبه دوه برخې کوي — شمال د آمو په لور، سویل د سند په لور. د بند امیر جهیلونه د دې غرونو په لوېدیځو تاوونو کې ویده دي.',
      },
      rights: HINDU_KUSH_VIDEO.rights,
      credit: HINDU_KUSH_VIDEO.credit,
    },
    related: ['bamiyan', 'wakhan-kyrgyz', 'minaret-of-jam'],
  },
  {
    slug: 'noshaq',
    sections: [
      {
        heading: { en: 'The highest ground in Afghanistan', fa: 'بلندترین زمین افغانستان', ps: 'د افغانستان تر ټولو لوړه ځمکه' },
        body: [
          {
            en: 'Noshaq rises on the border with Pakistan, above the Wakhan corridor in Badakhshan — 7,492 metres in the mountaineering surveys; Encyclopaedia Britannica gives 7,485 metres. This page prints both figures, and settles neither. It is the highest mountain in Afghanistan, the second-highest of the Hindu Kush after Tirich Mir, and the westernmost 7,000-metre peak on Earth.',
            fa: 'نوشاخ بر مرز پاکستان برمی‌خیزد، بر فراز دهلیز واخان در بدخشان — ۷٬۴۹۲ متر در بررسی‌های کوهنوردی؛ دایرةالمعارف بریتانیکا ۷٬۴۸۵ متر می‌دهد. این صفحه هر دو رقم را چاپ می‌کند، و هیچ‌کدام را مسلم نمی‌نشاند. بلندترین کوه افغانستان است، دومین بلند هندوکش پس از تیرچ میر، و غربی‌ترین قلهٔ ۷٬۰۰۰ متری زمین.',
            ps: 'نوشاخ د پاکستان پر پوله پورته کېږي، په بدخشان کې د واخان دهلېز له پاسه — ۷٬۴۹۲ متره د غرختنې په سروې‌ګانو کې؛ د بریتانیکا پوهنغونډ ۷٬۴۸۵ متره ورکوي. دا پاڼه دواړه شمېرې چاپوي، او هېڅ یو ثابت نه بولي. دا د افغانستان تر ټولو لوړ غر دی، د هندوکش دویم تر ټولو لوړ له تیرچ میر وروسته، او د ځمکې تر ټولو لوېدیځ ۷٬۰۰۰ متري څوکه.',
          },
          {
            en: 'From below, the approach is gentle country: the easiest road in runs from Qazideh village, in Wakhan district, to the Qazideh Glacier — and then the mountain stops being gentle all at once.',
            fa: 'از پایین، راه نزدیک‌شدن سرزمین نرمی است: آسان‌ترین راه از روستای قاضیده، در ولسوالی واخان، به یخچال قاضیده می‌رود — و سپس کوه ناگهان از نرمی دست می‌کشد.',
            ps: 'له ښکته، د نږدې کېدو لار نرمه ځمکه ده: تر ټولو اسانه لار د واخان ولسوالۍ له قاضیده کلي څخه د قاضیده کنګل ته ځي — او بیا غر ناڅاپه له نرمۍ لاس اخلي.',
          },
        ],
        image: {
          src: worldMedia('noshaq/s1.webp'),
          credit: P('Hans Birger Nilsen', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Mountains_of_the_Wakhan_Corridor_(6)_(31527976374).jpg'),
          caption: {
            en: 'The mountains of the Wakhan corridor — Noshaq’s country, in Afghanistan’s far north-east.',
            fa: 'کوه‌های دهلیز واخان — سرزمین نوشاخ، در دورترین شمال‌شرق افغانستان.',
            ps: 'د واخان دهلېز غرونه — د نوشاخ هېواد، د افغانستان په تر ټولو لرې شمال ختیځ کې.',
          },
        },
      },
      {
        heading: { en: 'First climbed in 1960', fa: 'نخستین صعود در ۱۹۶۰', ps: 'لومړی ختل په ۱۹۶۰ کې' },
        body: [
          {
            en: 'On 17 August 1960 two Japanese climbers, Toshiaki Sakai and Goro Iwatsubo, stood on the summit — the first ascent of Noshaq, with a Japanese expedition led by Yajiro Sakato, up the West ridge from the Qazideh Glacier.',
            fa: 'در ۱۷ اگست ۱۹۶۰ دو کوهنورد جاپانی، توشیاکی ساکای و گورو ایواتسوبو، بر قله ایستادند — نخستین صعود نوشاخ، با گروهی جاپانی به رهبری یاجیرو ساکاتو، از تیغهٔ غربی از یخچال قاضیده.',
            ps: 'د ۱۹۶۰ د اګست په ۱۷مه دوه جاپاني غرخېژونکي، توشیاکي ساکای او ګورو ایواتسوبو، پر څوکه ودرېدل — د نوشاخ لومړی ختل، د یاجیرو ساکاتو په مشرۍ یوه جاپاني ډله، له قاضیده کنګل څخه په لوېدیځه څنډه.',
          },
        ],
      },
      {
        heading: { en: 'Afghans on their own roof', fa: 'افغان‌ها بر بام خودشان', ps: 'افغانان پر خپل بام' },
        body: [
          {
            en: 'For half a century the summit belonged to foreign expeditions. Then, on 19 July 2009, two men of the Wakhan — Malang Darya and Amruddin Sanjar, climbing with a four-man Afghan team and French guides — stood where no Afghan had stood. “I wanted to make my country proud by raising its flag on Afghanistan’s highest mountain peak,” Amruddin told the press conference in Kabul.',
            fa: 'نیم قرن قله از آن گروه‌های خارجی بود. سپس، در ۱۹ جولای ۲۰۰۹، دو مرد واخان — ملنگ دریا و امرالدین سنجر، صعودکننده با گروهی چهارنفرهٔ افغان و راهنمایان فرانسوی — جایی ایستادند که هیچ افغان نایستاده بود. امرالدین در نشست خبری کابل گفت: «می‌خواستم کشورم را سربلند کنم و پرچمش را بر بلندترین قلهٔ افغانستان برافرازم.»',
            ps: 'نیمه پېړۍ څوکه د بهرنیو ډلو وه. بیا، د ۲۰۰۹ د جولای په ۱۹مه، د واخان دوه سړي — ملنګ دریا او امر الدین سنجر، له یوې څلور کسیزې افغان ډلې او فرانسوي لارښودانو سره ختلي — هلته ودرېدل چې هیڅ افغان نه و درېدلی. امرالدین په کابل کې خبري ناستې ته وویل: «ما غوښتل خپل هېواد وویاړم او بیرغ یې د افغانستان پر تر ټولو لوړه څوکه پورته کړم.»',
          },
          {
            en: 'In August 2018 Hanifa Yousoufi followed them up — the first Afghan woman on the roof of her own country.',
            fa: 'در اگست ۲۰۱۸ حنیفه یوسفی از پی آنان رفت — نخستین زن افغان بر بام کشور خودش.',
            ps: 'د ۲۰۱۸ په اګست کې حنیفه یوسفي ور پسې لاړه — لومړۍ افغان ښځه د خپل هېواد پر بام.',
          },
        ],
      },
      {
        heading: { en: 'The winter no one repeated', fa: 'زمستانی که هیچ‌کس تکرارش نکرد', ps: 'هغه ژمی چې هیچا تکرار نه کړ' },
        body: [
          {
            en: 'On 13 February 1973 the Poles Tadeusz Piotrowski and Andrzej Zawada reached the top in winter — the first winter ascent of any 7,000-metre peak anywhere on Earth. More than fifty years later, it is still the only winter ascent of Noshaq ever made.',
            fa: 'در ۱۳ فبروری ۱۹۷۳ پولندی‌ها تادئوش پیوتروفسکی و آندژی زاوادا در زمستان به قله رسیدند — نخستین صعود زمستانی هر قلهٔ ۷٬۰۰۰ متری در هر جای زمین. بیش از پنجاه سال بعد، هنوز تنها صعود زمستانی نوشاخ است که هرگز انجام شده است.',
            ps: 'د ۱۹۷۳ د فبرورۍ په ۱۳مه پولنډیانو تادېوش پیوتروفسکي او اندرې زاوادا په ژمي کې څوکې ته ورسېدل — د ځمکې په هر ځای کې د هرې ۷٬۰۰۰ متري څوکې لومړی ژمنی ختل. تر پنځوسو کلونو ډېر وروسته، لا هم د نوشاخ یوازینی ژمنی ختل دی چې هېڅکله شوی دی.',
          },
          {
            en: 'The roof of Afghanistan keeps its record the way it keeps its snow: quietly, and against almost everyone.',
            fa: 'بام افغانستان رکوردش را همان‌گونه نگه می‌دارد که برفش را: خاموش، و در برابر تقریباً همه.',
            ps: 'د افغانستان بام خپل رېکارډ هماغسې ساتي لکه خپله واوره: په چوپتیا، او د نږدې ټولو پر وړاندې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Noshaq, Afghanistan’s highest peak and the westernmost 7,000-metre peak in the world, is given as 7,492 m in the mountaineering surveys and 7,485 m by Encyclopaedia Britannica — this library prints both, and settles neither.', fa: 'نوشاخ، بلندترین قلهٔ افغانستان و غربی‌ترین قلهٔ ۷٬۰۰۰ متری جهان، در بررسی‌های کوهنوردی ۷٬۴۹۲ متر و نزد بریتانیکا ۷٬۴۸۵ متر داده شده است — این کتابخانه هر دو را چاپ می‌کند، و هیچ‌کدام را مسلم نمی‌نشاند.', ps: 'نوشاخ، د افغانستان تر ټولو لوړه څوکه او د نړۍ تر ټولو لوېدیځ ۷٬۰۰۰ متري څوکه، د غرختنې په سروې‌ګانو کې ۷٬۴۹۲ متره او د بریتانیکا په نزد ۷٬۴۸۵ متره ورکړل شوې ده — دا کتابتون دواړه چاپوي، او هېڅ یو ثابت نه بولي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush” (variance against the mountaineering surveys)',
      },
      {
        text: { en: 'Malang Darya and Amruddin Sanjar made the first Afghan ascent on 19 July 2009; Hanifa Yousoufi became the first Afghan woman to summit in 2018.', fa: 'ملنگ دریا و امرالدین سنجر در ۱۹ جولای ۲۰۰۹ نخستین صعود افغان را انجام دادند؛ حنیفه یوسفی در ۲۰۱۸ نخستین زن افغان شد که به قله رسید.', ps: 'ملنګ دریا او امر الدین سنجر د ۲۰۰۹ د جولای په ۱۹مه لومړی افغان ختل وکړ؛ حنیفه یوسفي په ۲۰۱۸ کې لومړۍ افغان ښځه شوه چې څوکې ته ورسېده.' },
        source: 'UNAMA — “Making Afghanistan proud” (2009); Asian Alpine News (2020)',
      },
      {
        text: { en: 'Its 1973 Polish winter ascent was the first winter climb of any 7,000-metre peak — and remains Noshaq’s only winter ascent.', fa: 'صعود زمستانی پولندی‌اش در ۱۹۷۳ نخستین صعود زمستانی هر قلهٔ ۷٬۰۰۰ متری بود — و تنها صعود زمستانی نوشاخ مانده است.', ps: 'د هغه ۱۹۷۳ پولنډي ژمنی ختل د هرې ۷٬۰۰۰ متري څوکې لومړی ژمنی ختل و — او د نوشاخ یوازینی ژمنی ختل پاتې دی.' },
        source: 'Wikipedia — Noshaq',
      },
    ],
    sources: [
      { label: 'Wikipedia — Noshaq', url: 'https://en.wikipedia.org/wiki/Noshaq' },
      { label: 'UNAMA — Making Afghanistan proud (3 August 2009)', url: 'https://unama.unmissions.org/en/node/59409' },
    ],
    credits: [
      'Hero photograph: Louis Meunier — CC BY 3.0 — via Wikimedia Commons (Noshaq base camp, July 2009 — the month of the first Afghan ascent).',
      'Section photograph: Hans Birger Nilsen — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['band-e-amir', 'wakhan-kyrgyz', 'minaret-of-jam'],
  },
  {
    slug: 'balas-spinels',
    sections: [
      {
        heading: { en: 'The red stone that was not a ruby', fa: 'سنگ سرخی که یاقوت نبود', ps: 'هغه سور کاڼی چې یاقوت نه و' },
        body: [
          {
            en: 'For most of history, nobody could tell them apart — and nobody needed to. The great red stones dug and traded from the mountains where Afghanistan meets Tajikistan were all called rubies. Gemmology gives a colder answer: they are spinel, a different mineral altogether — magnesium aluminium oxide, where a true ruby is corundum. The Gemological Institute of America’s research on the balas stones explains the confusion’s root: chromium reddens both minerals, so a fine spinel and a fine ruby burn with the same fire.',
            fa: 'در بیشتر تاریخ، هیچ‌کس نمی‌توانست از هم جداشان کند — و نیازی هم نبود. سنگ‌های سرخ کلانی که از کوه‌های محل دیدار افغانستان و تاجیکستان کنده و معامله می‌شدند همه یاقوت خوانده می‌شدند. گوهرشناسی پاسخی سردتر می‌دهد: آن‌ها لعل‌اند، کانی‌ای سراسر دیگر — اکسید آلومینیوم منیزیم، جایی که یاقوت راستین کوروندوم است. پژوهش انستیتوت گوهرشناسی آمریکا دربارهٔ سنگ‌های بالاس ریشهٔ این آشفتگی را شرح می‌دهد: کروم هر دو کانی را سرخ می‌کند، پس لعل ناب و یاقوت ناب با یک آتش می‌سوزند.',
            ps: 'د تاریخ په ډېره برخه کې، هېچا نه شو کولای جلا یې کړي — او اړتیا هم نه وه. هغه لوی سره کاڼي چې د افغانستان او تاجکستان د لیدو د ځای له غرونو کېندل کېدل او سوداګري یې کېده ټول یاقوت بلل کېدل. ګوهر پېژندنه یخ ځواب ورکوي: هغوی لعل دي، یو سراسر بل کاني — مګنیزیم المونیم اکسایډ، چېرته چې رښتینی یاقوت کورنډم دی. د امریکا د ګوهر پېژندنې انستیتوت څېړنه د بالاس کاڼو په اړه د دې ګډوډۍ ریښه بیانوي: کروم دواړه کاني سره کوي، نو ښه لعل او ښه یاقوت په یوه اور سوځي.',
          },
        ],
      },
      {
        heading: { en: 'A name from Balkh', fa: 'نامی از بلخ', ps: 'له بلخ څخه یو نوم' },
        body: [
          {
            en: 'The old trade had its own word for them: balas. The GIA’s researchers record that the name is thought to derive from Balkh — Bactria — the ancient city and region through whose markets the stones of the upper Pyanj reached the world. The word is a map in miniature: whatever cliff the stones came from, they travelled as goods of Badakhshan, down the river roads to Balkh and beyond.',
            fa: 'تجارت کهن برای آن‌ها واژهٔ خود را داشت: بالاس. پژوهشگران GIA ثبت می‌کنند که گمان می‌رود این نام از بلخ آمده باشد — باختر — شهر و منطقهٔ باستانی که سنگ‌های پنج بالا از بازارهایش به جهان می‌رسیدند. واژه نقشه‌ای است در ابعاد خورد: سنگ‌ها از هر پرتگاهی که آمده باشند، چون کالای بدخشان سفر کردند، از راه‌های دریا به بلخ و فراتر.',
            ps: 'پخوانۍ سوداګرۍ د هغوی لپاره خپله کلمه درلوده: بالاس. د GIA څېړونکي ثبتوي چې ګومان کېږي دا نوم له بلخ څخه راغلی وي — باختر — هغه لرغونی ښار او سیمه چې د پورته پنج کاڼي یې له بازارونو نړۍ ته رسېدل. کلمه په کوچني کچه یوه نقشه ده: کاڼي چې له هرې ډبرینې څنډې راغلي وي، د بدخشان د توکو په توګه یې سفر وکړ، د سیند په لارو بلخ او ورهاخوا ته.',
          },
        ],
      },
      {
        heading: { en: 'The mine across the river', fa: 'معدنی آن سوی دریا', ps: 'له سینده پورې کان' },
        body: [
          {
            en: 'Honesty about these stones starts with a map. The historic mine of Kukh-i-Lal, the source tied to the greatest balas spinels, stands on the Tajik bank of the Pyanj — the GIA’s account is explicit — in the same Badakhshan mountain world whose Afghan side faces it across the water. Marco Polo, passing in the 13th century, told of these mines and of a king who kept them as a strict monopoly, letting no stone leave except as his gift or by his licence; the GIA’s reading of the old accounts keeps his story in the record.',
            fa: 'صداقت دربارهٔ این سنگ‌ها با نقشه‌ای آغاز می‌شود. معدن تاریخی کوخ لال، سرچشمهٔ پیوسته به کلان‌ترین لعل‌های بالاس، در کنارهٔ تاجیک پنج ایستاده است — روایت GIA روشن است — در همان جهان کوهستانی بدخشان که سوی افغانش از روی آب روبه‌رویش است. مارکو پولو، که در سدهٔ سیزدهم گذشت، از این معدن‌ها و از پادشاهی گفت که آن‌ها را انحصاری سخت نگه می‌داشت و نمی‌گذاشت سنگی بیرون رود مگر چون هدیهٔ او یا با اجازهٔ او؛ خوانش GIA از روایت‌های کهن داستانش را در سند نگه می‌دارد.',
            ps: 'د دې کاڼو په اړه رښتینولي له یوې نقشې پیلېږي. د کوخ لال تاریخي کان، هغه سرچینه چې له سترو بالاس لعلونو سره تړلې ده، د پنج پر تاجک غاړه ولاړ دی — د GIA روایت څرګند دی — په هماغه بدخشان غرنۍ نړۍ کې چې افغان اړخ یې له اوبو پورې مخامخ دی. مارکو پولو، چې په دیارلسمه پېړۍ کې تېر شو، د دې کانونو او د یوه پاچا خبره وکړه چې هغه یې سخت انحصار ساتلی و او هېڅ کاڼی یې نه پرېښوده چې بهر ولاړ شي مګر د هغه د ډالۍ په توګه یا په اجازه یې؛ د زړو روایتونو د GIA لوستنه د هغه کیسه په سند کې ساتي.',
          },
          {
            en: 'So the stones’ homeland is a frontier, not a flag: the Badakhshan of both banks, Afghan and Tajik, one range of marble and ruby-red spinel split by a river that became a border only in the age of empires.',
            fa: 'پس زادگاه سنگ‌ها مرزی است، نه پرچمی: بدخشان هر دو کناره، افغان و تاجیک، یک رشته‌کوه مرمر و لعل سرخ یاقوتی که دریایی آن را دو نیم کرد که تنها در عصر امپراتوری‌ها مرز شد.',
            ps: 'نو د کاڼو ټاټوبی یوه پوله ده، نه بیرغ: د دواړو غاړو بدخشان، افغان او تاجک، د مرمرو او یاقوتي سرو لعلونو یوه غرنۍ لړۍ چې یوه سیند دوه ټوټې کړه چې یوازې د امپراتوریو په پېر کې پوله شو.',
          },
        ],
        image: {
          src: worldMedia('balas-spinels/s1.webp'),
          credit: P('Cyril Davenport (1919)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:ImperialStateCrown.jpg'),
          caption: {
            en: 'The Imperial State Crown in a 1919 illustration: the great red stone in its cross is the Black Prince’s “Ruby” — a Badakhshan balas spinel.',
            fa: 'تاج سلطنتی در تصویرسازی ۱۹۱۹: سنگ سرخ بزرگ در صلیبش «یاقوت» شاهزادهٔ سیاه است — لعل بالاس بدخشان.',
            ps: 'په یوه ۱۹۱۹ انځور کې شاهي تاج: په صلیب کې یې لوی سور کاڼی د تور شهزاده «یاقوت» دی — د بدخشان یو بالاس لعل.',
          },
        },
      },
      {
        heading: { en: 'Crowns full of spinels', fa: 'تاج‌هایی پر از لعل', ps: 'له لعلونو ډک تاجونه' },
        body: [
          {
            en: 'The frontier’s stones ended up in the world’s crowns, still wearing the wrong name. The Black Prince’s “Ruby” — some 170 carats, set today in Britain’s Imperial State Crown — is a spinel. So is the “Timur Ruby,” 352.54 carats; and even its name is a story, since the scholar Susan Stronge showed in 1996 that its supposed link to Timur himself is a myth the stone outgrew. Only in 1783 did the mineralogist Romé de l’Isle finally separate spinel from ruby on paper — five centuries after the crowns had filled with the wrong stone, beautifully.',
            fa: 'سنگ‌های مرز در تاج‌های جهان پایان یافتند، هنوز با نام نادرست. «یاقوت» شاهزادهٔ سیاه — حدود ۱۷۰ قیراط، که امروز در تاج سلطنتی بریتانیا نشسته — لعل است. «یاقوت تیموری» نیز چنین است، ۳۵۲٫۵۴ قیراط؛ و حتی نامش داستانی است، چون دانشمند سوزان استرانگ در ۱۹۹۶ نشان داد پیوند پنداشته‌اش با خود تیمور افسانه‌ای است که سنگ از آن کلان‌تر شد. تنها در ۱۷۸۳ بود که کانی‌شناس رومه د لیل سرانجام بر کاغذ لعل را از یاقوت جدا کرد — پنج سده پس از آن که تاج‌ها از سنگ نادرست پر شده بودند، به زیبایی.',
            ps: 'د پولې کاڼي د نړۍ په تاجونو کې پای ته ورسېدل، لا هم په ناسم نوم. د تور شهزاده «یاقوت» — شاوخوا ۱۷۰ قیراط، چې نن د بریتانیا په شاهي تاج کې ناست دی — لعل دی. د «تیمور یاقوت» هم داسې دی، ۳۵۲٫۵۴ قیراط؛ او حتی نوم یې یوه کیسه ده، ځکه پوهې سوزان سټرانګ په ۱۹۹۶ کې وښوده چې له تیمور سره یې ګومان شوی تړاو یوه افسانه ده چې کاڼی ترې لوی شو. یوازې په ۱۷۸۳ کې کاني پېژندونکي رومې د لیل په پای کې پر کاغذ لعل له یاقوت څخه جلا کړ — پنځه پېړۍ وروسته له هغه چې تاجونه په ښکلا له ناسم کاڼي ډک شوي وو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Spinel is a different mineral from ruby — magnesium aluminium oxide, not corundum — though chromium reddens both.', fa: 'لعل کانی‌ای دیگر از یاقوت است — اکسید آلومینیوم منیزیم، نه کوروندوم — هرچند کروم هر دو را سرخ می‌کند.', ps: 'لعل له یاقوت څخه بل کاني دی — مګنیزیم المونیم اکسایډ، نه کورنډم — که څه هم کروم دواړه سره کوي.' },
        source: 'Gemological Institute of America (GIA)',
      },
      {
        text: { en: 'The historic Kukh-i-Lal mine stands on the Tajik bank of the Pyanj, in the Badakhshan frontier region.', fa: 'معدن تاریخی کوخ لال در کنارهٔ تاجیک پنج ایستاده است، در منطقهٔ مرزی بدخشان.', ps: 'د کوخ لال تاریخي کان د پنج پر تاجک غاړه ولاړ دی، د بدخشان په سرحدي سیمه کې.' },
        source: 'Gemological Institute of America (GIA)',
      },
      {
        text: { en: 'The Black Prince’s “Ruby” and the 352.54-carat “Timur Ruby” are spinels, not rubies.', fa: '«یاقوت» شاهزادهٔ سیاه و «یاقوت تیموری» ۳۵۲٫۵۴ قیراطی لعل‌اند، نه یاقوت.', ps: 'د تور شهزاده «یاقوت» او ۳۵۲٫۵۴ قیراطه «تیمور یاقوت» لعلونه دي، نه یاقوتونه.' },
        source: 'GIA; Stronge (1996)',
      },
    ],
    sources: [
      { label: 'Gemological Institute of America — research on balas rubies (spinels) and the Kukh-i-Lal mines', url: 'https://www.gia.edu' },
      { label: 'Susan Stronge — “The Myth of the Timur Ruby”, 1996', url: 'https://www.vam.ac.uk' },
    ],
    credits: [
      'Hero photograph: Robert M. Lavinsky, CC BY-SA 3.0 (Wikimedia Commons) — red spinel crystals in marble, of the kind the old trade called balas',
      'Crown illustration: Cyril Davenport, in Younghusband & Davenport, “The Crown Jewels of England” (1919), public domain (Wikimedia Commons)',
    ],
    related: ['lapis-lazuli', 'darra-i-kur', 'panj-bridges'],
  },
{
    slug: 'panjshir-emeralds',
    sections: [
      {
        heading: { en: 'A valley that hid green fire', fa: 'دره‌ای که آتش سبز پنهان کرد', ps: 'هغه دره چې شین اور یې پټ کړ' },
        body: [
          {
            en: 'The Panjshir valley runs northeast from Kabul into the Hindu Kush, a river road of villages under high walls of rock. In the early 1970s, at the Buzmal mine east of the village of Dest-e-Rewat, diggers found what the rock had been hiding: emeralds — crystals, the Gemological Institute of America’s researchers reported, whose finest colours stood comparison with the best of Muzo, Colombia, the most famous emerald ground on earth.',
            fa: 'درهٔ پنجشیر از کابل به شمال‌شرق به‌سوی هندوکش می‌رود، راهی رودکنار از روستاها زیر دیوارهای بلند سنگ. در اوایل دههٔ ۱۹۷۰، در معدن بزمل در شرق روستای دستِ روات، کاوران آنچه را سنگ پنهان کرده بود یافتند: زمرد — بلورهایی که، به گزارش پژوهشگران انستیتوت گوهرشناسی امریکا، بهترین رنگ‌های‌شان با بهترین‌های موزوی کلمبیا، نامدارترین سرزمین زمرد جهان، قابل مقایسه بود.',
            ps: 'د پنجشېر دره له کابل څخه شمال ختیځ ته هندوکش ته ځي، د سیند پر غاړه لار له کلیو سره د ډبرو تر لوړو دېوالونو لاندې. د ۱۹۷۰مو په پیل کې، د دست روات کلي په ختیځ کې د بزمل په کان کې، کېندونکو هغه څه وموندل چې ډبرې پټ کړي وو: زمرد — هغه بلورونه چې، د امریکا د ګوهر پېژندنې انستیتوت څېړونکو راپور ورکړ، غوره رنګونه یې د کولمبیا د موزو له غوره وو سره، د نړۍ تر ټولو نامتو زمرد خاورې سره، پرتله کېدل.',
          },
          {
            en: 'Were they known in antiquity? Theophrastus, writing in 314 BC, and Pliny in 77 AD described smaragdus coming from Bactria — but the Journal of Gemmology’s researchers add the caution plainly: it is uncertain whether those ancient stones were Afghan emeralds at all. The printed record of Panjshir begins in the 1970s; the legend is older, and stays a legend here.',
            fa: 'آیا در باستان شناخته شده بودند؟ تئوفراستوس، نویسنده در ۳۱۴ پیش از میلاد، و پلینی در ۷۷ میلادی از «سماراگدوس» آمده از باختر نوشتند — اما پژوهشگران مجلهٔ گوهرشناسی احتیاط را آشکارا می‌افزایند: نامطمئن است که آن سنگ‌های کهن اصلاً زمرد افغان بوده باشند. سابقهٔ چاپی پنجشیر از دههٔ ۱۹۷۰ آغاز می‌شود؛ افسانه کهن‌تر است، و اینجا افسانه می‌ماند.',
            ps: 'ایا په لرغوني وخت کې پېژندل شوي وو؟ تیوفراستوس، په ۳۱۴ مخزېږد کې لیکونکي، او پلیني په ۷۷ میلادي کې له باختر څخه د راغلي «سماراګدوس» په اړه ولیکل — خو د ګوهر پېژندنې مجلې څېړونکي احتیاط په ښکاره زیاتوي: نامعلومه ده چې هغه لرغونې ډبرې اصلاً افغان زمرد وو که نه. د پنجشېر چاپ شوی رېکارډ له ۱۹۷۰مو پیلېږي؛ افسانه زړه ده، او دلته افسانه پاتې کېږي.',
          },
        ],
        image: {
          src: worldMedia('panjshir-emeralds/s1.webp'),
          credit: P('Master Sgt. Michael O’Connor, U.S. Air Force', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Panjshir_River_Valley_in_May_2011.jpg'),
          caption: {
            en: 'The Panjshir River valley in May 2011 — the mines lie in the high slopes above the river.',
            fa: 'درهٔ رود پنجشیر در می ۲۰۱۱ — معدن‌ها در دامنه‌های بلند بالای رود قرار دارند.',
            ps: 'د پنجشېر سیند دره د ۲۰۱۱ په می کې — کانونه د سیند د پاسه په لوړو لمنو کې پراته دي.',
          },
        },
      },
      {
        heading: { en: 'Tunnels in the limestone', fa: 'تونل‌هایی در آهک', ps: 'په چونډ کې تونلونه' },
        body: [
          {
            en: 'The mining ground, the Journal of Gemmology maps it, runs some 16 kilometres long and 3 wide, northeast from the village of Khenj, at heights between 2,000 and 4,000 metres. The GIA team, visiting in the war years, found more than 5,000 villagers at work: tunnels and shafts driven into limestone, the emerald-bearing quartz and ankerite veins broken out with drills and explosives — hard, dangerous, hand-scale mining, thousands of metres above the valley floor.',
            fa: 'زمین معدن‌کاری، چنان‌که مجلهٔ گوهرشناسی نقشه‌اش می‌کند، حدود ۱۶ کیلومتر درازا و ۳ کیلومتر پهنا دارد، از روستای خنج به شمال‌شرق، در ارتفاع ۲٬۰۰۰ تا ۴٬۰۰۰ متر. تیم GIA، در بازدید سال‌های جنگ، بیش از ۵٬۰۰۰ روستایی را در کار یافت: تونل‌ها و چاه‌هایی کنده‌شده در آهک، و رگه‌های کوارتز و آنکریت زمرددار که با دریل و مواد منفجره شکسته می‌شد — معدن‌کاری سخت، خطرناک و در مقیاس دست، هزاران متر بالای کف دره.',
            ps: 'د کېندنې ځمکه، لکه څنګه چې د ګوهر پېژندنې مجله یې نقشه کوي، شاوخوا ۱۶ کیلومتره اوږده او ۳ کیلومتره سوروره ده، د خنج له کلي څخه شمال ختیځ ته، د ۲٬۰۰۰ او ۴٬۰۰۰ مترو ترمنځ په لوړو کې. د GIA ټیم، د جګړې په کلونو کې په لیدنه کې، له ۵٬۰۰۰ څخه زیات کلیوال په کار وموندل: په چونډ کې کېندل شوي تونلونه او څاګانې، او زمرد لرونکي کوارټز او انکرایټ رګونه په ډریلونو او چاودېدونکو توکو مات شوي — سخته، خطرناکه، لاسي کچه کېندنه، د درې له غاړې زرګونه متره پورته.',
          },
          {
            en: 'It paid, on the record of the time. The GIA researchers recorded a mine commander’s figures putting production at some 10 million dollars in 1990 alone — attributed here to its source and its year, as all wartime numbers must be. And the best stones travelled: in 2015 a 10-carat Afghan emerald sold at Christie’s for 2.275 million dollars — the highest per-carat price then recorded for an emerald not from Colombia.',
            fa: 'درآمد داشت، بر بنیاد سابقهٔ آن زمان. پژوهشگران GIA ارقام فرمانده معدنی را ثبت کردند که تولید را در ۱۹۹۰ به‌تنهایی حدود ۱۰ میلیون دالر می‌گذاشت — اینجا منسوب به منبع و سالش، چنان‌که همهٔ ارقام زمان جنگ باید باشند. و بهترین سنگ‌ها سفر کردند: در ۲۰۱۵ زمرد افغان ۱۰ قیراطی در کریستیز به ۲٫۲۷۵ میلیون دالر فروخته شد — بالاترین بهای هر قیراط ثبت‌شده تا آن زمان برای زمردی که از کلمبیا نباشد.',
            ps: 'عاید یې درلود، د هغه وخت د رېکارډ له مخې. د GIA څېړونکو د یوه کان قومندان ارقام ثبت کړل چې تولید یې یوازې په ۱۹۹۰ کې شاوخوا ۱۰ ملیونه ډالره ایښوده — دلته خپلې سرچینې او کال ته منسوب، لکه څنګه چې د جګړې د وخت ټول شمېر باید وي. او غوره ډبرې سفر وکړ: په ۲۰۱۵ کې یو ۱۰ قیراطه افغان زمرد په کریسټیز کې په ۲٫۲۷۵ ملیونه ډالرو وپلورل شو — تر هغه وخته د یوه داسې زمرد لپاره تر ټولو لوړ ثبت شوی قیراط‌بها چې له کولمبیا څخه نه وي.',
          },
        ],
      },
      {
        heading: { en: 'The name on the label', fa: 'نام روی برچسب', ps: 'پر ټاپه نوم' },
        body: [
          {
            en: 'Since 2017, gemmologists have described a second family of stones — “Panjshir type II” — with a different chemistry from the classic Panjshir material. The Journal of Gemmology’s caution belongs in any honest telling: laboratory work found that stones in this group, sold under the Panjshir name, include material the journal’s authors now believe came from Musakashi in Zambia — a note the authors added in December 2021, printed here as their finding, not this site’s verdict.',
            fa: 'از ۲۰۱۷، گوهرشناسان خانوادهٔ دومی از سنگ‌ها را وصف کرده‌اند — «پنجشیر نوع دوم» — با شیمی متفاوت از مادهٔ کلاسیک پنجشیر. احتیاط مجلهٔ گوهرشناسی در هر روایت صادقانه جا دارد: کار آزمایشگاهی یافت که سنگ‌های این گروه، فروخته‌شده زیر نام پنجشیر، ماده‌ای را دربر می‌گیرد که نویسندگان مجله اکنون باور دارند از موساکاشی در زامبیا آمده است — یادداشتی که نویسندگان در دسمبر ۲۰۲۱ افزودند، اینجا به‌عنوان یافتهٔ آنان چاپ شده است، نه داوری این سایت.',
            ps: 'له ۲۰۱۷ راهیسې، ګوهر پېژندونکو د ډبرو دویمه کورنۍ بیان کړې — «پنجشېر دویم ډول» — د پنجشېر له کلاسیک مادې څخه په بېل کیمیا سره. د ګوهر پېژندنې مجلې احتیاط په هر رښتیني بیان کې ځای لري: لابراتواري کار وموند چې په دې ډله کې ډبرې، د پنجشېر تر نوم لاندې پلورل شوې، هغه ماده رانغاړي چې د مجلې لیکوالان اوس باور لري له زامبیا څخه له موساکاشي راغلې — یو یادښت چې لیکوالانو په ډسمبر ۲۰۲۱ کې زیات کړ، دلته د دوی د موندنې په توګه چاپ شوی، نه د دې سایټ د پرېکړې په توګه.',
          },
          {
            en: 'The classic stones need no borrowed name. True Panjshir emeralds — higher in iron than Colombia’s, the laboratories find — carry their own signature in their chemistry. The lesson of the type II affair is the oldest one in the gem trade: a valley’s name is worth money, and money invites imitation; the stone, tested, tells the truth.',
            fa: 'سنگ‌های کلاسیک به نام عاریتی نیاز ندارند. زمردهای راستین پنجشیر — به یافتهٔ آزمایشگاه‌ها، آهن‌دارتر از کلمبیا — امضای خود را در شیمی‌شان دارند. درس ماجرای نوع دوم کهن‌ترین درس تجارت گوهر است: نام دره‌ای پول می‌ارزد، و پول تقلید را می‌خواند؛ سنگ، آزموده‌شده، راست می‌گوید.',
            ps: 'کلاسیکې ډبرې پور نوم ته اړتیا نه لري. رښتیني پنجشېر زمرد — د لابراتوارونو په موندنه، له کولمبیا څخه ډېر اوسپنه لرونکي — خپل لاسلیک په خپله کیمیا کې لري. د دویم ډول پېښې درس د ګوهر په سوداګرۍ کې تر ټولو زوړ درس دی: د درې نوم پیسې ارزښت لري، او پیسې تقلید رابلي؛ ډبره، ازمویل شوې، رښتیا وايي.',
          },
        ],
        image: {
          src: worldMedia('panjshir-emeralds/s2.webp'),
          credit: P('Paweł Maliszczak', 'CC BY-SA 4.0', ''),
          caption: {
            en: 'Rough emerald crystals — the form in which Panjshir’s green fire leaves the mountain.',
            fa: 'بلورهای نتراشیدهٔ زمرد — شکلی که آتش سبز پنجشیر با آن از کوه بیرون می‌رود.',
            ps: 'ناتوږل شوي زمرد بلورونه — هغه بڼه چې د پنجشېر شین اور پکې له غره څخه وځي.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Emeralds were discovered in the early 1970s at the Buzmal mine east of Dest-e-Rewat; the finest colours were compared by the GIA to Muzo’s best.', fa: 'زمرد در اوایل دههٔ ۱۹۷۰ در معدن بزمل در شرق دستِ روات کشف شد؛ بهترین رنگ‌هایش را GIA با بهترین‌های موزو مقایسه کرد.', ps: 'زمرد د ۱۹۷۰مو په پیل کې د دست روات په ختیځ کې د بزمل په کان کې کشف شول؛ غوره رنګونه یې GIA د موزو له غوره وو سره پرتله کړل.' },
        source: 'GIA, Gems & Gemology — Emeralds from Afghanistan (Spring 1991)',
      },
      {
        text: { en: 'The mining zone runs about 16 km by 3 km northeast of Khenj, at elevations of 2,000–4,000 m.', fa: 'منطقهٔ معدن‌کاری حدود ۱۶ در ۳ کیلومتر در شمال‌شرق خنج گسترده است، در ارتفاع ۲٬۰۰۰–۴٬۰۰۰ متر.', ps: 'د کېندنې سیمه شاوخوا ۱۶ په ۳ کیلومتره د خنج په شمال ختیځ کې ده، د ۲٬۰۰۰–۴٬۰۰۰ مترو په لوړو کې.' },
        source: 'The Journal of Gemmology 37(5), 2021 — Panjshir emeralds',
      },
      {
        text: { en: 'A 10 ct Afghan emerald sold at Christie’s in 2015 for USD 2.275 million — the highest per-carat price then recorded for a non-Colombian emerald.', fa: 'زمرد افغان ۱۰ قیراطی در ۲۰۱۵ در کریستیز به ۲٫۲۷۵ میلیون دالر فروخته شد — بالاترین بهای هر قیراط ثبت‌شده تا آن زمان برای زمرد غیرکلمبیایی.', ps: 'یو ۱۰ قیراطه افغان زمرد په ۲۰۱۵ کې په کریسټیز کې په ۲٫۲۷۵ ملیونه ډالرو وپلورل شو — تر هغه وخته د غیر کولمبیایي زمرد لپاره تر ټولو لوړ ثبت شوی قیراط‌بها.' },
        source: 'The Journal of Gemmology 37(5), 2021 — Panjshir emeralds',
      },
    ],
    sources: [
      { label: 'The Journal of Gemmology 37(5), 2021 — Krzemnicki et al., Panjshir emeralds (PDF)', url: 'https://gem-a.com/images/Documents/JoG/2021/JoG2021_37_5_Krzemnicki-addm.pdf' },
      { label: 'GIA, Gems & Gemology — Emeralds from Afghanistan (Spring 1991)', url: 'https://www.gia.edu/gems-gemology/spring-1991-emeralds-afghanistan-bowersox' },
    ],
    credits: [
      'Hero photograph (emerald crystal on quartz, iRocks specimen photograph): Robert M. Lavinsky — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (the Panjshir River valley, 2011): Master Sgt. Michael O’Connor, U.S. Air Force — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (rough emerald crystals): Paweł Maliszczak — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['ahmad-shah-massoud', 'kapisa-kingdom', 'mes-aynak'],
  },
  {
    slug: 'chilgoza-forests',
    sections: [
      {
        heading: { en: 'The pine that pays in nuts', fa: 'کاجی که با مغز می‌پردازد', ps: 'هغه صنوبر چې په مغزو ورکوي' },
        body: [
          {
            en: 'On the dry mountains of Afghanistan’s southeast grows a pine unlike the timber pines: Pinus gerardiana, the chilgoza, whose wealth is not its wood but its seed — the long, rich pine nut carried in its heavy cones. The FAO’s project record lists the tree as near-threatened on the IUCN Red List, and scattered across eight provinces of the east and southeast: Paktika, Paktia, Khost, Nangarhar, Kunar, Laghman, Logar and Nuristan.',
            fa: 'بر کوه‌های خشک جنوب‌شرق افغانستان کاجی می‌روید ناهمسان با کاج‌های چوبی: پینوس جراردیانا، چلغوزه، که ثروتش نه چوبش که دانه‌اش است — جلغوزهٔ دراز و غنی در مخروط‌های سنگینش. سابقهٔ پروژهٔ FAO درخت را در فهرست سرخ IUCN نزدیک به تهدید می‌خواند، و پراکنده در هشت ولایت شرق و جنوب‌شرق: پکتیکا، پکتیا، خوست، ننگرهار، کنر، لغمان، لوگر و نورستان.',
            ps: 'د افغانستان د سوېل ختیځ پر وچو غرونو یو صنوبر وده کوي چې د لرګیو له صنوبرو څخه بېل دی: پینوس جیرارډیانا، چلغوزه، چې شتمني یې لرګی نه بلکې تخم دی — په درنو مخروطونو کې یې اوږد، شتمن چلغوزه. د FAO پروژې رېکارډ ونه د IUCN په سره نوملړ کې نږدې ګواښل شوې بولي، او د ختیځ او سوېل ختیځ په اتو ولایتونو کې خپره: پکتیکا، پکتیا، خوست، ننګرهار، کونړ، لغمان، لوګر او نورستان.',
          },
          {
            en: 'The forest it belongs to matters beyond itself. The FAO calls the Eastern Forest Complex — the chilgoza’s home range — the last remaining contiguous patches of conifer forest in the whole country: what is lost here is not replaced anywhere else in Afghanistan.',
            fa: 'جنگلی که به آن تعلق دارد فراتر از خودش مهم است. FAO مجتمع جنگلی شرق را — زیستگاه چلغوزه — آخرین قطعه‌های پیوستهٔ بازماندهٔ جنگل سوزنی‌برگ در سراسر کشور می‌خواند: آنچه اینجا از دست برود در هیچ جای دیگر افغانستان جایگزین نمی‌شود.',
            ps: 'هغه ځنګل چې دا ورپورې اړه لري تر خپل ځان هاخوا مهم دی. FAO د ختیځ ځنګل ټولګه — د چلغوزې کور — په ټول هېواد کې د ستن‌برګ ځنګل وروستۍ پاتې پیوستې ټوټې بولي: هغه څه چې دلته له لاسه ورکړل شي په افغانستان کې په بل ځای کې نه جبرانېږي.',
          },
        ],
        image: {
          src: worldMedia('chilgoza-forests/s1.webp'),
          credit: P('Public domain', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Pinus_gerardiana_female_cone.jpg'),
          caption: {
            en: 'A chilgoza cone — inside it, the nuts that make this pine worth more standing than felled.',
            fa: 'مخروط چلغوزه — در درونش، مغزهایی که این کاج را ایستاده گران‌تر از افتاده می‌کند.',
            ps: 'د چلغوزې مخروط — په دننه کې یې، هغه مغزونه چې دا صنوبر ولاړ تر لوېدلي ګرانوي.',
          },
        },
      },
      {
        heading: { en: 'Black gold of the southeast', fa: 'طلای سیاه جنوب‌شرق', ps: 'د سوېل ختیځ تور زر' },
        body: [
          {
            en: 'A 2021 study in the European Journal of Agriculture and Food Sciences measured the southeast’s chilgoza belt: Paktia, Paktika and Khost together hold roughly 86 per cent of the country’s chilgoza forest — some 37,785 hectares — and around 120,600 families benefit from it directly. The researchers call the nut by the name the region gives it: black gold.',
            fa: 'مطالعه‌ای در ۲۰۲۱ در مجلهٔ اروپایی علوم کشاورزی و غذا کمربند چلغوزهٔ جنوب‌شرق را اندازه گرفت: پکتیا، پکتیکا و خوست با هم تقریباً ۸۶ درصد جنگل چلغوزهٔ کشور را دارند — حدود ۳۷٬۷۸۵ هکتار — و حدود ۱۲۰٬۶۰۰ خانواده مستقیم از آن بهره می‌برند. پژوهشگران مغز را به نامی می‌خوانند که منطقه به آن داده است: طلای سیاه.',
            ps: 'په ۲۰۲۱ کې د کرنې او خوړو علومو په اروپایي مجله کې یوې مطالعې د سوېل ختیځ چلغوزه کمربند اندازه کړ: پکتیا، پکتیکا او خوست په ګډه د هېواد د چلغوزه ځنګل شاوخوا ۸۶ سلنه لري — شاوخوا ۳۷٬۷۸۵ هکتاره — او شاوخوا ۱۲۰٬۶۰۰ کورنۍ نېغ په نېغه ترې ګټه اخلي. څېړونکي مغز په هغه نوم بولي چې سیمه یې ورکړی: تور زر.',
          },
          {
            en: 'The tree’s place in the forest is set by altitude. In the WWF’s account of the East Afghan montane conifer forests, the dry belt between 2,100 and 2,500 metres belongs to chilgoza pine and holly oak — below the wetter, taller forest of spruce, blue pine and deodar above it.',
            fa: 'جای درخت در جنگل با ارتفاع تعیین می‌شود. در گزارش WWF از جنگل‌های سوزنی‌برگ کوهستانی شرق افغانستان، کمربند خشک میان ۲٬۱۰۰ و ۲٬۵۰۰ متر از آنِ کاج چلغوزه و بلوط هالی است — پایین‌تر از جنگل مرطوب‌تر و بلندتر نراد، کاج آبی و دیودار در بالای آن.',
            ps: 'په ځنګل کې د ونې ځای په لوړوالي ټاکل کېږي. د ختیځ افغان غرونو ستن‌برګ ځنګلونو په اړه د WWF په راپور کې، د ۲٬۱۰۰ او ۲٬۵۰۰ مترو ترمنځ وچ کمربند د چلغوزه صنوبر او هالي بلوط دی — تر هغه پورته د لوند، لوړ نراد، شین صنوبر او دیودار ځنګل څخه ټیټ.',
          },
        ],
      },
      {
        heading: { en: 'A harvest that can kill the tree', fa: 'برداشتی که می‌تواند درخت را بکشد', ps: 'هغه حاصل چې ونه وژلی شي' },
        body: [
          {
            en: 'The same study that counted the forest’s wealth carried its warning: without intervention against unsustainable harvesting, the researchers wrote, the decline of the chilgoza forests will continue. A nut harvest taken by lopping branches and felling cones’ parent trees eats the next generation’s income — the forest pays best, as the southeast’s families know, when the tree is left standing.',
            fa: 'همان مطالعه‌ای که ثروت جنگل را شمرد هشدارش را نیز آورد: پژوهشگران نوشتند که بدون مداخله در برابر برداشت ناپایدار، زوال جنگل‌های چلغوزه ادامه خواهد یافت. برداشت مغزی که با بریدن شاخه‌ها و انداختن درختان مادر مخروط‌ها گرفته شود، درآمد نسل بعد را می‌خورد — جنگل بهترین پرداخت را، چنان‌که خانواده‌های جنوب‌شرق می‌دانند، وقتی می‌کند که درخت ایستاده بماند.',
            ps: 'هماغې مطالعې چې د ځنګل شتمني یې وشمېرله خبرداری یې هم راوړ: څېړونکو ولیکل چې د ناپایدار حاصل پر وړاندې له مداخلې پرته، د چلغوزه ځنګلونو زوال به دوام وکړي. د مغزو حاصل چې د څانګو په پرې کولو او د مخروطونو د مور ونو په غورځولو اخیستل کېږي، د بل نسل عاید خوري — ځنګل غوره ورکړه، لکه څنګه چې د سوېل ختیځ کورنۍ پوهېږي، هغه وخت کوي چې ونه ولاړه پاتې شي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Chilgoza pine (Pinus gerardiana) is near-threatened on the IUCN Red List, scattered across Paktika, Paktia, Khost, Nangarhar, Kunar, Laghman, Logar and Nuristan.', fa: 'کاج چلغوزه (پینوس جراردیانا) در فهرست سرخ IUCN نزدیک به تهدید است، پراکنده در پکتیکا، پکتیا، خوست، ننگرهار، کنر، لغمان، لوگر و نورستان.', ps: 'چلغوزه صنوبر (پینوس جیرارډیانا) د IUCN په سره نوملړ کې نږدې ګواښل شوی دی، په پکتیکا، پکتیا، خوست، ننګرهار، کونړ، لغمان، لوګر او نورستان کې خپور.' },
        source: 'FAO — GEF Project Document 10169 (Chilgoza pine)',
      },
      {
        text: { en: 'Paktia, Paktika and Khost hold roughly 86% (37,785 ha) of Afghanistan’s chilgoza forest, and some 120,600 families benefit from it directly.', fa: 'پکتیا، پکتیکا و خوست تقریباً ۸۶٪ (۳۷٬۷۸۵ هکتار) جنگل چلغوزهٔ افغانستان را دارند، و حدود ۱۲۰٬۶۰۰ خانواده مستقیم از آن بهره می‌برند.', ps: 'پکتیا، پکتیکا او خوست د افغانستان د چلغوزه ځنګل شاوخوا ۸۶٪ (۳۷٬۷۸۵ هکتاره) لري، او شاوخوا ۱۲۰٬۶۰۰ کورنۍ نېغ په نېغه ترې ګټه اخلي.' },
        source: 'Rahmani, Salari & Wiar (2021) — European Journal of Agriculture and Food Sciences',
      },
      {
        text: { en: 'The Eastern Forest Complex holds the last remaining contiguous patches of conifer forest in Afghanistan.', fa: 'مجتمع جنگلی شرق آخرین قطعه‌های پیوستهٔ بازماندهٔ جنگل سوزنی‌برگ در افغانستان را دارد.', ps: 'د ختیځ ځنګل ټولګه په افغانستان کې د ستن‌برګ ځنګل وروستۍ پاتې پیوستې ټوټې لري.' },
        source: 'FAO — GEF Project Document 10169 (Chilgoza pine)',
      },
    ],
    sources: [
      { label: 'FAO — GEF Project Document 10169: Community-based Chilgoza Pine Forest Conservation (PDF)', url: 'https://openknowledge.fao.org/3/cb2364en/cb2364en.pdf' },
      { label: 'Rahmani, Salari & Wiar (2021) — Chilgoza forest of south-eastern Afghanistan, EJ Food', url: 'https://eu-opensci.org/index.php/ejfood/article/view/20340' },
      { label: 'WWF — East Afghan montane conifer forests (ecoregion account)', url: 'https://www.oneearth.org/ecoregions/east-afghan-montane-conifer-forests/' },
    ],
    credits: [
      'Hero photograph (chilgoza pine forest, Khost): Abdul qayoum — CC BY 3.0 — via Wikimedia Commons.',
      'Section photograph (chilgoza female cone): public domain — via Wikimedia Commons.',
    ],
    related: ['kunar-deodar', 'nuristan-national-park', 'nuristan-carved-houses'],
  },
  {
    slug: 'kunar-deodar',
    sections: [
      {
        heading: { en: 'The wet belt: forest 30 metres tall', fa: 'کمربند مرطوب: جنگلی سی‌متره', ps: 'لوند کمربند: دېرش متره ځنګل' },
        body: [
          {
            en: 'Above the dry chilgoza slopes, the mountains of the east change character. In the WWF’s ecoregion account, the conifer belt runs from 2,000 to 3,300 metres; its wet belt, between 2,500 and 3,100 metres, is dense, closed forest of Himalayan spruce, blue pine, evergreen oak and deodar cedar, standing 15 to 30 metres tall. Above 3,100 metres, juniper takes over toward the treeline.',
            fa: 'بالای دامنه‌های خشک چلغوزه، کوه‌های شرق چهره عوض می‌کنند. در گزارش منطقهٔ بوم‌شناختی WWF، کمربند سوزنی‌برگ از ۲٬۰۰۰ تا ۳٬۳۰۰ متر می‌رود؛ کمربند مرطوبش، میان ۲٬۵۰۰ و ۳٬۱۰۰ متر، جنگلی انبوه و بسته از نراد هیمالیا، کاج آبی، بلوط همیشه‌سبز و سرو دیودار است، با بلندی ۱۵ تا ۳۰ متر. بالای ۳٬۱۰۰ متر، ارس تا خط درخت پیش می‌رود.',
            ps: 'د چلغوزې تر وچو لمنو پورته، د ختیځ غرونه بڼه بدلوي. د WWF د بوم‌سیمې په راپور کې، ستن‌برګ کمربند له ۲٬۰۰۰ څخه تر ۳٬۳۰۰ مترو پورې ځي؛ لوند کمربند یې، د ۲٬۵۰۰ او ۳٬۱۰۰ مترو ترمنځ، د همالیا نراد، شین صنوبر، تل‌شین بلوط او دیودار سرو ګڼ، تړلی ځنګل دی، چې ۱۵ تر ۳۰ مترو لوړ ولاړ دی. تر ۳٬۱۰۰ مترو پورته، ارچه د ونو تر کرښې پورې ځي.',
          },
          {
            en: 'The crown of that forest is the deodar — Cedrus deodara, the Himalaya cedar — which the WWF account calls one of the most important timber species in both Pakistan and Afghanistan. In Kunar, where the rivers run down from the Hindu Kush toward the Kabul River, the deodar forest is the province’s green roof.',
            fa: 'تاج آن جنگل دیودار است — سدروس دیودارا، سرو هیمالیا — که گزارش WWF آن را یکی از مهم‌ترین گونه‌های چوبی در هر دو پاکستان و افغانستان می‌خواند. در کنر، جایی که رودها از هندوکش به‌سوی رود کابل سرازیرند، جنگل دیودار بام سبز ولایت است.',
            ps: 'د هغه ځنګل تاج دیودار دی — سېدروس دیودارا، د همالیا سرو — چې د WWF راپور هغه په پاکستان او افغانستان دواړو کې یو له مهمو لرګینو نوعو څخه بولي. په کونړ کې، چېرته چې سیندونه له هندوکش څخه د کابل سیند ته بهېږي، د دیودار ځنګل د ولایت شین بام دی.',
          },
        ],
        image: {
          src: worldMedia('kunar-deodar/s1.webp'),
          credit: P('monneb afghan', 'CC BY-SA 2.0', ''),
          caption: {
            en: 'A hillside village in the Korengal valley, photographed in 2003 (the frame is date-stamped 23 June 2003): trucks and sawn timber by the road, standing conifer forest on the far ridges, a cleared slope above the houses.',
            fa: 'روستایی بر دامنه در درهٔ کورنگال، عکس‌گرفته‌شده در ۲۰۰۳ (تاریخ ۲۳ جون ۲۰۰۳ بر خود قاب مهر شده است): کامیون‌ها و الوار بریده در کنار جاده، جنگل ایستادهٔ مخروطیان بر تیغه‌های دور، و دامنه‌ای پاک‌شده بالای خانه‌ها.',
            ps: 'د کورنګال په دره کې یو غرنی کلی، په ۲۰۰۳ کې انځور شوی (نېټه ۲۳ جون ۲۰۰۳ پر چوکاټ ټاپه شوې): لارۍ او اره شوي لرګي د سړک په غاړه، پر لرې څوکو ولاړ مخروطي ځنګل، او د کورونو پر سر پاکه شوې لمنه.',
          },
        },
      },
      {
        heading: { en: 'Kunar, the richest of the three', fa: 'کنر، غنی‌ترین از سه', ps: 'کونړ، له درېیو څخه شتمن' },
        body: [
          {
            en: 'Of the three great forest regions of the east — Kunar, Paktia and Nangarhar — the World Conservation Monitoring Centre’s 1997 assessment, carried in the WWF account, gives Kunar the highest diversity and the largest forest area. The same assessment counted 2.2 million hectares of well-preserved coniferous forest across the three regions — a 1997 figure, printed here with its date, because the forest has not stood still since.',
            fa: 'از سه منطقهٔ بزرگ جنگلی شرق — کنر، پکتیا و ننگرهار — ارزیابی ۱۹۹۷ مرکز جهانی پایش حفاظت، نقل‌شده در گزارش WWF، کنر را دارای بالاترین تنوع و کلان‌ترین مساحت جنگل می‌داند. همان ارزیابی ۲٫۲ میلیون هکتار جنگل سوزنی‌برگ خوب‌حفظ‌شده را در هر سه منطقه شمرد — رقمی از ۱۹۹۷، اینجا با تاریخش چاپ‌شده، زیرا جنگل از آن زمان بی‌حرکت نمانده است.',
            ps: 'د ختیځ له درېیو سترو ځنګلي سیمو څخه — کونړ، پکتیا او ننګرهار — د نړیوال ساتنې څار مرکز ۱۹۹۷ ارزونه، د WWF په راپور کې راغلې، کونړ ته تر ټولو لوړ تنوع او تر ټولو لوی ځنګلي مساحت ورکوي. هماغې ارزونې په درېیو سیمو کې ۲٫۲ ملیونه هکتاره ښه ساتل شوی ستن‌برګ ځنګل وشمېره — د ۱۹۹۷ شمېر، دلته په خپلې نېټې سره چاپ شوی، ځکه ځنګل له هغه وخت راهیسې نه دی درېدلی.',
          },
        ],
      },
      {
        heading: { en: 'Thinning', fa: 'کم‌پشت‌شدن', ps: 'لږ کېدل' },
        body: [
          {
            en: 'The account’s verdict on the trend is a single word: thinning. The great conifer forests of the east have been shrinking under the axe for decades — timber is wealth in a poor mountain country, and the deodar’s straight, rot-resistant trunks are the most valuable wood of all. What the 1997 surveyors measured as one of Asia’s fine mountain forests, each following decade has measured smaller.',
            fa: 'داوری گزارش دربارهٔ روند یک واژه است: کم‌پشت‌شدن. جنگل‌های کلان سوزنی‌برگ شرق دهه‌هاست زیر تبر خورد می‌شوند — چوب در کشوری کوهستانی و فقیر ثروت است، و تنه‌های راست و پوسیدگی‌ناپذیر دیودار گران‌ترین چوب از همه است. آنچه نقشه‌برداران ۱۹۹۷ یکی از جنگل‌های کوهستانی نیک آسیا اندازه گرفتند، هر دههٔ پس از آن خوردتر اندازه گرفته است.',
            ps: 'د روند په اړه د راپور پرېکړه یو ټکی دی: لږ کېدل. د ختیځ ستر ستن‌برګ ځنګلونه لسیزې راهیسې تر تبر لاندې راکمېږي — لرګی په یوه غریب غرني هېواد کې شتمني ده، او د دیودار نېغ، نه خوسا کېدونکي تنې تر ټولو ګران لرګی دی. هغه څه چې د ۱۹۹۷ سروې کوونکو د اسیا یو له ښو غرنیو ځنګلونو څخه اندازه کړل، هرې ورپسې لسیزې کوچنی اندازه کړی دی.',
          },
          {
            en: 'The forest’s defenders point to what stands: in Kunar’s high valleys the wet belt still closes over the rivers in places, spruce and cedar together, the same forest the old accounts describe. The belt is wounded, not gone — which is precisely why its measure is worth printing, and printing honestly.',
            fa: 'مدافعان جنگل به آنچه ایستاده است اشاره می‌کنند: در دره‌های بلند کنر کمربند مرطوب هنوز در جاهایی بر رودها بسته می‌شود، نراد و سرو با هم، همان جنگلی که گزارش‌های کهن وصف می‌کنند. کمربند زخمی است، نه رفته — و دقیقاً از همین رو اندازه‌اش ارزش چاپ دارد، و چاپ صادقانه.',
            ps: 'د ځنګل مدافعین هغه څه ته ګوته نیسي چې ولاړ دي: د کونړ په لوړو درو کې لوند کمربند لا په ځینو ځایونو کې پر سیندونو تړل کېږي، نراد او سرو په ګډه، هماغه ځنګل چې زاړه راپورونه یې بیانوي. کمربند ټپي دی، نه تللی — او همدا لامل دی چې اندازه یې د چاپ ارزښت لري، او په رښتینولۍ چاپ.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The East Afghan conifer belt runs 2,000–3,300 m; the wet belt (2,500–3,100 m) is dense forest of spruce, blue pine, oak and deodar, 15–30 m tall.', fa: 'کمربند سوزنی‌برگ شرق افغانستان از ۲٬۰۰۰ تا ۳٬۳۰۰ متر می‌رود؛ کمربند مرطوب (۲٬۵۰۰–۳٬۱۰۰ متر) جنگلی انبوه از نراد، کاج آبی، بلوط و دیودار است، با بلندی ۱۵–۳۰ متر.', ps: 'د ختیځ افغان ستن‌برګ کمربند له ۲٬۰۰۰ تر ۳٬۳۰۰ مترو ځي؛ لوند کمربند (۲٬۵۰۰–۳٬۱۰۰ متر) د نراد، شین صنوبر، بلوط او دیودار ګڼ ځنګل دی، ۱۵–۳۰ متره لوړ.' },
        source: 'WWF — East Afghan montane conifer forests (ecoregion account)',
      },
      {
        text: { en: 'Deodar (Cedrus deodara) is one of the most important timber species in both Pakistan and Afghanistan.', fa: 'دیودار (سدروس دیودارا) یکی از مهم‌ترین گونه‌های چوبی در هر دو پاکستان و افغانستان است.', ps: 'دیودار (سېدروس دیودارا) په پاکستان او افغانستان دواړو کې یو له مهمو لرګینو نوعو څخه دی.' },
        source: 'WWF — East Afghan montane conifer forests (ecoregion account)',
      },
      {
        text: { en: 'Of Kunar, Paktia and Nangarhar, Kunar holds the highest forest diversity and the biggest forest area (WCMC, 1997).', fa: 'از کنر، پکتیا و ننگرهار، کنر بالاترین تنوع جنگلی و کلان‌ترین مساحت جنگل را دارد (WCMC، ۱۹۹۷).', ps: 'له کونړ، پکتیا او ننګرهار څخه، کونړ تر ټولو لوړ ځنګلي تنوع او تر ټولو لوی ځنګلي مساحت لري (WCMC، ۱۹۹۷).' },
        source: 'WWF — East Afghan montane conifer forests, citing WCMC (1997)',
      },
    ],
    sources: [
      { label: 'WWF — East Afghan montane conifer forests (ecoregion account)', url: 'https://www.oneearth.org/ecoregions/east-afghan-montane-conifer-forests/' },
    ],
    credits: [
      'Hero photograph (the Badel valley, Kunar, 2012): Spc. Amber Leach, U.S. Army — public domain — via Wikimedia Commons.',
      'Section photograph (Zuliyal, Korengal valley, 2003): monneb afghan — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['chilgoza-forests', 'nuristan-national-park', 'nuristan-carved-houses'],
  },
  {
    slug: 'nuristan-national-park',
    sections: [
      {
        heading: { en: 'A whole province, declared', fa: 'ولایتی کامل، اعلام‌شده', ps: 'یو بشپړ ولایت، اعلان شوی' },
        body: [
          {
            en: 'On 5 June 2020 — World Environment Day — Afghanistan’s National Environmental Protection Agency announced a new national park in Kabul, and it was like no other: the park is an entire province. Nuristan National Park takes in the whole of Nuristan, the mountain province of the eastern Hindu Kush, making it the country’s third national park after Band-e Amir (2009) and the Wakhan (2014). The idea itself was older — the park was first proposed as long ago as 1981.',
            fa: 'در ۵ جون ۲۰۲۰ — روز جهانی محیط زیست — ادارهٔ ملی حفاظت محیط زیست افغانستان پارک ملی نوی را در کابل اعلام کرد، و آن مانند هیچ دیگری نبود: پارک یک ولایت کامل است. پارک ملی نورستان سراسر نورستان را دربر می‌گیرد، ولایت کوهستانی هندوکش شرقی، و آن را سومین پارک ملی کشور پس از بند امیر (۲۰۰۹) و واخان (۲۰۱۴) می‌کند. خود ایده کهن‌تر بود — پارک نخستین بار در ۱۹۸۱ پیشنهاد شده بود.',
            ps: 'د ۲۰۲۰ د جون په ۵مه — د چاپېریال نړیواله ورځ — د افغانستان د چاپېریال ساتنې ملي ادارې په کابل کې یو نوی ملي پارک اعلان کړ، او هغه له بل هر یوه سره بېل و: پارک یو بشپړ ولایت دی. د نورستان ملي پارک ټول نورستان رانغاړي، د ختیځ هندوکش غرنی ولایت، او هغه د بند امیر (۲۰۰۹) او واخان (۲۰۱۴) څخه وروسته د هېواد درېیم ملي پارک ګرځوي. خپله مفکوره زړه وه — پارک لومړی ځل په ۱۹۸۱ کې وړاندیز شوی و.',
          },
          {
            en: 'A province as a park is a statement about what Nuristan is: steep forested valleys, rivers running cold off the Hindu Kush, and villages fitted to slopes so steep that the land was never easy to take from. Declaring all of it protected was the easy part, as the FAO’s account adds at once — a detailed management plan and formal gazettement were still forthcoming.',
            fa: 'ولایتی به‌مثابه پارک بیانیه‌ای است دربارهٔ اینکه نورستان چیست: دره‌های پرشیب جنگلی، رودهایی سرد روان از هندوکش، و روستاهایی برازندهٔ دامنه‌هایی چنان پرشیب که زمین هرگز آسان گرفته نشد. اعلام حفاظت از همه‌اش بخش آسان بود، چنان‌که گزارش FAO بی‌درنگ می‌افزاید — پلان مدیریت مشروح و ثبت رسمی هنوز در راه بود.',
            ps: 'یو ولایت د پارک په توګه د هغه څه په اړه بیانیه ده چې نورستان دی: ګړنګ ځنګلي درې، له هندوکش څخه بهېدونکي یخ سیندونه، او پر هغو لمنو برابر کلي چې دومره ګړنګې دي چې ځمکه هېڅکله په اسانۍ نه ده اخیستل شوې. د ټولو ساتنه اعلانول اسانه برخه وه، لکه څنګه چې د FAO راپور سمدستي زیاتوي — یو تفصیلي مدیریت پلان او رسمي ثبت لا په لاره وو.',
          },
        ],
        image: {
          src: worldMedia('nuristan-national-park/s1.webp'),
          credit: P('Abdul Qahar Nuristani', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Payngale_(_parun_)_-_panoramio.jpg'),
          caption: {
            en: 'Payngale, Parun, in 2014 — forested slopes over the provincial capital the park now covers.',
            fa: 'پینگاله، پرون، در ۲۰۱۴ — دامنه‌های جنگلی بالای مرکز ولایت که پارک اکنون می‌پوشاند.',
            ps: 'پاینګاله، پرون، په ۲۰۱۴ کې — د ولایت پر مرکز ځنګلي لمنې چې پارک اوس پوښي.',
          },
        },
      },
      {
        heading: { en: 'How big is a province? Two numbers', fa: 'ولایت چقدر کلان است؟ دو رقم', ps: 'یو ولایت څومره لوی دی؟ دوه شمېرې' },
        body: [
          {
            en: 'Ask how large the park is and the record gives two answers, and this library prints both rather than choosing. Afghanistan’s national reporting — the figure carried in the government’s biodiversity strategy reporting — gives 9,225 square kilometres. The World Database on Protected Areas, the global register, outlines the park at 5,733 square kilometres. The gap between them is not a rounding error; it is the distance between a province declared on paper and a boundary surveyed on the ground, and until the gazettement settles it, both numbers stand here with their sources named.',
            fa: 'بپرسید پارک چقدر بزرگ است و سابقه دو پاسخ می‌دهد، و این کتابخانه هر دو را چاپ می‌کند به‌جای برگزیدن یکی. گزارش‌دهی ملی افغانستان — رقمی که در گزارش‌دهی راهبرد تنوع زیستی حکومت آمده است — ۹٬۲۲۵ کیلومتر مربع می‌دهد. پایگاه جهانی مناطق حفاظت‌شده، ثبت جهانی، پارک را ۵٬۷۳۳ کیلومتر مربع ترسیم می‌کند. فاصلهٔ میان آن‌ها خطای گردکردن نیست؛ فاصلهٔ میان ولایتی اعلام‌شده بر کاغذ و مرزی پیموده‌شده بر زمین است، و تا ثبت رسمی آن را حل نکند، هر دو رقم اینجا با منابع نام‌برده‌شان می‌ایستند.',
            ps: 'وپوښتئ پارک څومره لوی دی او رېکارډ دوه ځوابونه ورکوي، او دا کتابتون دواړه چاپوي د یوه غوره کولو پر ځای. د افغانستان ملي راپور ورکونه — هغه شمېر چې د حکومت د ژوند تنوع ستراتیژۍ په راپور کې راغلی — ۹٬۲۲۵ مربع کیلومتره ورکوي. د ساتل شوو سیمو نړیوال ډیټابېس، نړیوال ثبت، پارک ۵٬۷۳۳ مربع کیلومتره انځوروي. د دوی ترمنځ واټن د ګردولو تېروتنه نه ده؛ دا د کاغذ پر مخ اعلان شوي ولایت او پر ځمکه سروې شوې پولې ترمنځ واټن دی، او تر هغه چې رسمي ثبت یې حل نه کړي، دواړه شمېرې دلته په خپلو نومول شوو سرچینو سره ولاړې دي.',
          },
        ],
      },
      {
        heading: { en: 'What the park is protecting', fa: 'پارک از چه نگهبانی می‌کند', ps: 'پارک له څه څخه ساتنه کوي' },
        body: [
          {
            en: 'The Wildlife Conservation Society’s 2008 fieldwork confirmed what the valleys hold: Asiatic black bear and leopard cat, grey wolf, golden jackal, yellow-throated marten and crested porcupine, in forests that survived when others did not. The threat is measured, too: a UNEP assessment found that Nuristan, Laghman and Nangarhar together lost 52 per cent of their forest cover between 1977 and 2002 — attributed here to its source and its years, as a warning from the record, not a slogan.',
            fa: 'کار میدانی ۲۰۰۸ انجمن حفاظت حیات وحش تأیید کرد که دره‌ها چه دارند: خرس سیاه آسیایی و گربهٔ پلنگی، گرگ خاکستری، شغال طلایی، سمور گلوزرد و خارپشت تاج‌دار، در جنگل‌هایی که زنده ماندند وقتی دیگران نماندند. تهدید نیز اندازه گرفته شده است: ارزیابی UNEP یافت که نورستان، لغمان و ننگرهار با هم ۵۲ درصد پوشش جنگلی‌شان را میان ۱۹۷۷ و ۲۰۰۲ از دست دادند — اینجا منسوب به منبع و سال‌هایش، هشداری از سابقه، نه شعار.',
            ps: 'د ځنګلي ژوند ساتنې ټولنې ۲۰۰۸ ساحوي کار هغه څه تایید کړل چې درې یې لري: اسیایي تور اېږ او پړانګ پیشو، خړ لېوه، طلایي سورلڼی، ژېړ ستوني سمور او تاج‌لرونکی سکڼ، په هغو ځنګلونو کې چې ژوندي پاتې شول کله چې نور پاتې نه شول. ګواښ هم اندازه شوی دی: د UNEP ارزونې وموندله چې نورستان، لغمان او ننګرهار په ګډه د ۱۹۷۷ او ۲۰۰۲ ترمنځ خپل ۵۲ سلنه ځنګلي پوښ له لاسه ورکړ — دلته خپلې سرچینې او کلونو ته منسوب، له رېکارډ څخه یو خبرداری، نه شعار.',
          },
          {
            en: 'Whether a line on a map can hold back the axe is the question the park now has to answer. What is certain is the intention it records: that the province which kept its old world longest should keep its forests, too.',
            fa: 'این‌که آیا خطی بر نقشه می‌تواند تبر را نگه دارد پرسشی است که پارک اکنون باید پاسخ دهد. آنچه قطعی است نیتی است که ثبت می‌کند: ولایتی که جهان کهنش را از همه دیرتر نگه داشت، جنگل‌هایش را نیز نگه دارد.',
            ps: 'ایا پر نقشه یوه کرښه تبر نیولی شي هغه پوښتنه ده چې پارک اوس باید ځواب ورکړي. هغه څه چې ډاډمن دي هغه نیت دی چې ثبتوي یې: هغه ولایت چې خپل زوړ نړۍ یې تر ټولو اوږد وساته، خپل ځنګلونه دې هم وساتي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Nuristan National Park was announced on 5 June 2020 by the National Environmental Protection Agency — Afghanistan’s third national park, after Band-e Amir (2009) and Wakhan (2014).', fa: 'پارک ملی نورستان در ۵ جون ۲۰۲۰ از سوی ادارهٔ ملی حفاظت محیط زیست اعلام شد — سومین پارک ملی افغانستان، پس از بند امیر (۲۰۰۹) و واخان (۲۰۱۴).', ps: 'د نورستان ملي پارک د ۲۰۲۰ د جون په ۵مه د چاپېریال ساتنې ملي ادارې له خوا اعلان شو — د افغانستان درېیم ملي پارک، له بند امیر (۲۰۰۹) او واخان (۲۰۱۴) وروسته.' },
        source: 'Nuristan National Park — park record (NEPA announcement, 5 June 2020)',
      },
      {
        text: { en: 'The park’s size is disputed: government reporting gives 9,225 km²; the World Database on Protected Areas outlines 5,733 km².', fa: 'اندازهٔ پارک مورد اختلاف است: گزارش‌دهی حکومت ۹٬۲۲۵ کیلومتر مربع می‌دهد؛ پایگاه جهانی مناطق حفاظت‌شده ۵٬۷۳۳ کیلومتر مربع ترسیم می‌کند.', ps: 'د پارک اندازه اختلافي ده: حکومتي راپور ۹٬۲۲۵ مربع کیلومتره ورکوي؛ د ساتل شوو سیمو نړیوال ډیټابېس ۵٬۷۳۳ مربع کیلومتره انځوروي.' },
        source: 'Afghanistan NBSAP reporting (2023); World Database on Protected Areas (Protected Planet)',
      },
      {
        text: { en: 'WCS fieldwork in 2008 confirmed Asiatic black bear and leopard cat in Nuristan, alongside grey wolf, golden jackal, yellow-throated marten and crested porcupine.', fa: 'کار میدانی WCS در ۲۰۰۸ خرس سیاه آسیایی و گربهٔ پلنگی را در نورستان تأیید کرد، در کنار گرگ خاکستری، شغال طلایی، سمور گلوزرد و خارپشت تاج‌دار.', ps: 'د WCS ساحوي کار په ۲۰۰۸ کې په نورستان کې اسیایي تور اېږ او پړانګ پیشو تایید کړل، د خړ لېوه، طلایي سورلڼي، ژېړ ستوني سمور او تاج‌لرونکي سکڼ تر څنګ.' },
        source: 'Wildlife Conservation Society — Nuristan survey, 2008',
      },
    ],
    sources: [
      { label: 'Nuristan National Park — reference article', url: 'https://en.wikipedia.org/wiki/Nuristan_National_Park' },
      { label: 'Protected Planet — World Database on Protected Areas entry' },
    ],
    credits: [
      'Hero photograph (a river valley in Nuristan): Tech. Sgt. Brian Christiansen, U.S. Air Force — public domain — via Wikimedia Commons.',
      'Section photograph (Payngale, Parun, 2014): Abdul Qahar Nuristani — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['nuristan-conversion', 'nuristan-carved-houses', 'chilgoza-forests'],
  },
{
    slug: 'arghandab-dahla-dam',
    sections: [
      {
        heading: { en: 'The river of Arachosia', fa: 'رود اراکوزیا', ps: 'د اراکوزیا سیند' },
        body: [
          {
            en: 'The Arghandab is the second river of the south. Rising in the highlands, it flows south-west past Kandahar and joins the Helmand below Lashkar Gah — a tributary, but the tributary that waters Afghanistan’s most famous orchards. Its valley was the centre of ancient Arachosia, the satrapy whose capital stood at Kandahar; the pomegranates and grapes of the Arghandab plain have been praised for as long as travellers have written about this country.',
            fa: 'ارغنداب دومین رود جنوب است. از بلندی‌ها برمی‌خیزد، به سوی جنوب‌غرب از کنار قندهار می‌گذرد و در زیر لشکرگاه به هلمند می‌پیوندد — شاخه‌ای، اما شاخه‌ای که نامدارترین باغ‌های افغانستان را سیراب می‌کند. دره‌اش مرکز اراکوزیای باستان بود، ساتراپی‌ای که پایتختش در قندهار ایستاده بود؛ انار و انگور دشت ارغنداب تا آنجا که مسافران دربارهٔ این سرزمین نوشته‌اند ستوده شده‌اند.',
            ps: 'ارغنداب د سوېل دویم سیند دی. له لوړو ځمکو راپورته کېږي، سوېل‌لوېدیځ ته د کندهار تر څنګ تېرېږي او تر لښکرګاه لاندې له هلمند سره یوځای کېږي — یوه څانګه، خو هغه څانګه چې د افغانستان تر ټولو نامتو باغونه خړوبوي. دره یې د لرغونې اراکوزیا مرکز وه، هغه ساتراپي چې پلازمېنه یې په کندهار کې ولاړه وه؛ د ارغنداب د ډاګ انار او انګور تر هغه ځایه ستایل شوي چې مسافرو د دې خاورې په اړه لیکلي دي.',
          },
        ],
      },
      {
        heading: { en: 'The dam of 1952', fa: 'بند ۱۹۵۲', ps: 'د ۱۹۵۲ بند' },
        body: [
          {
            en: 'In 1952, engineers closed the river north of Kandahar behind the Dahla Dam: an earthen dam, funded by the United States and built by Afghan labour, holding back — at its building — some 83 billion gallons of Arghandab water. It was one of the first great modern works of the south, older than the republic, older than most of the roads that now serve it.',
            fa: 'در ۱۹۵۲، انجینیران رود را در شمال قندهار پشت بند دهله بستند: بندی خاکی، با بودجهٔ ایالات متحده و ساخته‌شده با کار افغان، که — هنگام ساختنش — حدود ۸۳ میلیارد گالن آب ارغنداب را نگه می‌داشت. آن یکی از نخستین کارهای بزرگ امروزین جنوب بود، کهن‌تر از جمهوری، کهن‌تر از بیشتر راه‌هایی که اکنون به آن خدمت می‌کنند.',
            ps: 'په ۱۹۵۲ کې، انجنیرانو سیند د کندهار په شمال کې د دهله بند تر شا وتړه: یو خاورین بند، د امریکا په بودیجه او د افغان په کار جوړ شوی، چې — د جوړولو پر وخت یې — یې شاوخوا ۸۳ مليارده ګالنه د ارغنداب اوبه ساتلې. هغه د سوېل له لومړیو لویو نننیو کارونو څخه یو و، له جمهوریت څخه زوړ، له ډېرو هغو لارو څخه زوړ چې اوس ورته خدمت کوي.',
          },
          {
            en: 'A river of silt taxes its dam. The reservoir has been filling with the Arghandab’s own sediment ever since, and the engineers’ estimates — as reported by the U.S. Army Corps of Engineers in 2014 — put the loss at between one-third and one-half of the dam’s original capacity. The lake in the hero photograph is smaller than the lake of 1952, and shrinking is the slow price of holding a mountain river.',
            fa: 'رودی از رسوب از بندش مالیات می‌گیرد. مخزن از آن هنگام با رسوب خود ارغنداب پر می‌شده است، و برآورد انجینیران — چنان‌که سپاه انجینیران ارتش ایالات متحده در ۲۰۱۴ گزارش داد — زیان را میان یک‌سوم و یک‌دوم ظرفیت اصلی بند می‌گذارد. دریاچه در عکس اصلی کوچک‌تر از دریاچهٔ ۱۹۵۲ است، و کوچک‌شدن بهای آهستهٔ نگه‌داشتن رودی کوهستانی است.',
            ps: 'د خټو سیند له خپل بند څخه مالیه اخلي. زېرمه له هغه وخت راهیسې د ارغنداب په خپلو خټو ډکېږي، او د انجنیرانو اټکلونه — لکه څنګه چې د امریکا د پوځ انجنیري قول اردو په ۲۰۱۴ کې راپور ورکړ — زیان د بند د اصلي ظرفیت له درېیمې او نیمایي ترمنځ ږدي. په اصلي عکس کې جهیل د ۱۹۵۲ له جهیل څخه کوچنی دی، او کوچنی کېدل د یوه غرني سیند د ساتلو ورو بیه ده.',
          },
        ],
        image: {
          src: worldMedia('arghandab-dahla-dam/s1.webp'),
          credit: P('Mark Ray (U.S. Army Corps of Engineers)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Dahla_Dam-2012.jpg'),
          caption: {
            en: 'Dahla Dam in 2012 — the earthen wall of 1952, still holding the Arghandab.',
            fa: 'بند دهله در ۲۰۱۲ — دیوار خاکی ۱۹۵۲، هنوز ارغنداب را نگه می‌دارد.',
            ps: 'دهله بند په ۲۰۱۲ کې — د ۱۹۵۲ خاورین دېوال، لا هم ارغنداب ساتي.',
          },
        },
      },
      {
        heading: { en: '55 streams, twice over', fa: '۵۵ جوی، دو بار', ps: '۵۵ ویالې، دوه ځله' },
        body: [
          {
            en: 'What the dam feeds is best told in the numbers the Helmand and Arghandab Valley Authority and the U.S. Army Corps of Engineers set down in 2014 — dated figures, printed here with their date on them. The Arghandab runs about 250 miles. Below the dam its water divides into 55 streams, and the canals divide again into 55 more. In 2014 the system irrigated some 98,000 acres, and the authorities hoped that raising the dam by about 25 feet would carry the water to 150,000 acres. Up to two million people, the engineers reckoned, live within the reach of that water — farmers of the orchard plain whose whole calendar is written by the river and the dam that holds it.',
            fa: 'آنچه بند سیراب می‌کند بهترین در اعدادی گفته می‌شود که ادارهٔ درهٔ هلمند و ارغنداب و سپاه انجینیران ارتش ایالات متحده در ۲۰۱۴ ثبت کردند — اعداد تاریخ‌دار، که اینجا با تاریخشان چاپ شده‌اند. ارغنداب حدود ۲۵۰ مایل می‌دود. زیر بند آبش به ۵۵ جوی بخش می‌شود، و کانال‌ها باز به ۵۵ جوی دیگر. در ۲۰۱۴ سیستم حدود ۹۸٬۰۰۰ جریب را آبیاری می‌کرد، و مقامات امید داشتند که بالا بردن بند به اندازهٔ حدود ۲۵ فوت آب را به ۱۵۰٬۰۰۰ جریب برساند. تا دو میلیون نفر، به حساب انجینیران، در دسترس آن آب زندگی می‌کنند — کشاورزان دشت باغ‌ها که تمام تقویمشان را رود و بندی که آن را نگه می‌دارد می‌نویسد.',
            ps: 'هغه څه چې بند خړوبوي تر ټولو ښه په هغو شمېرو کې ویل کېږي چې د هلمند او ارغنداب درې ادارې او د امریکا د پوځ انجنیري قول اردو په ۲۰۱۴ کې ثبت کړل — نېټه لرونکې شمېرې، چې دلته په خپلې نېټې چاپ شوې دي. ارغنداب شاوخوا ۲۵۰ میله بهېږي. تر بند لاندې یې اوبه پر ۵۵ ویالو وېشل کېږي، او کانالونه بیا پر ۵۵ نورو وېشل کېږي. په ۲۰۱۴ کې سیستم شاوخوا ۹۸٬۰۰۰ جریبه خړوبول، او چارواکو هیله درلوده چې د بند شاوخوا ۲۵ فوټه لوړول به اوبه ۱۵۰٬۰۰۰ جریبو ته ورسوي. تر دوو میلیونو پورې خلک، د انجنیرانو په حساب، د هغو اوبو په لاسرسي کې ژوند کوي — د باغونو د ډاګ کروندګر چې ټول کال یې سیند او هغه بند لیکي چې هغه ساتي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Dahla Dam, on the Arghandab north of Kandahar, was completed in 1952 — U.S.-funded and Afghan-built, an earthen dam originally holding some 83 billion gallons.', fa: 'بند دهله، بر ارغنداب در شمال قندهار، در ۱۹۵۲ کامل شد — با بودجهٔ آمریکا و ساختهٔ افغان، بندی خاکی که در اصل حدود ۸۳ میلیارد گالن نگه می‌داشت.', ps: 'دهله بند، پر ارغنداب د کندهار په شمال کې، په ۱۹۵۲ کې بشپړ شو — د امریکا په بودیجه او د افغان په لاس جوړ، یو خاورین بند چې په اصل کې یې شاوخوا ۸۳ مليارده ګالنه ساتل.' },
        source: 'U.S. Army — Corps of Engineers report on Dahla Dam, 8 April 2014',
      },
      {
        text: { en: 'Sediment has cut Dahla’s capacity by an estimated one-third to one-half since 1952 (estimates reported in 2014).', fa: 'رسوب ظرفیت دهله را از ۱۹۵۲ به این سو به برآورد یک‌سوم تا یک‌دوم کاسته است (برآوردهای گزارش‌شده در ۲۰۱۴).', ps: 'خټو د دهله ظرفیت له ۱۹۵۲ راهیسې په اټکل له درېیمې تر نیمایي پورې کم کړی دی (په ۲۰۱۴ کې راپور شوي اټکلونه).' },
        source: 'U.S. Army — Corps of Engineers report on Dahla Dam, 8 April 2014',
      },
      {
        text: { en: 'As stated by HAVA and USACE in 2014: the Arghandab runs about 250 miles and divides into 55 streams and 55 further canals, irrigating some 98,000 acres, with up to two million people in its reach.', fa: 'چنان‌که HAVA و USACE در ۲۰۱۴ گفتند: ارغنداب حدود ۲۵۰ مایل می‌دود و به ۵۵ جوی و ۵۵ کانال دیگر بخش می‌شود، حدود ۹۸٬۰۰۰ جریب را آبیاری می‌کند، و تا دو میلیون نفر در دسترس آن‌اند.', ps: 'لکه څنګه چې HAVA او USACE په ۲۰۱۴ کې وویل: ارغنداب شاوخوا ۲۵۰ میله بهېږي او پر ۵۵ ویالو او ۵۵ نورو کانالونو وېشل کېږي، شاوخوا ۹۸٬۰۰۰ جریبه خړوبوي، او تر دوو میلیونو پورې خلک یې په لاسرسي کې دي.' },
        source: 'U.S. Army — Corps of Engineers report on Dahla Dam, 8 April 2014',
      },
    ],
    sources: [
      { label: 'U.S. Army — Corps of Engineers to raise Dahla Dam (8 April 2014)', url: 'https://www.army.mil/article/123474' },
    ],
    credits: [
      'Hero photograph (Dahla Dam and its reservoir from the air): Mark Ray, U.S. Army Corps of Engineers — Public domain — via Wikimedia Commons.',
      'Section photograph (Dahla Dam in 2012): Mark Ray, U.S. Army Corps of Engineers — Public domain — via Wikimedia Commons.',
    ],
    related: ['kamal-khan-dam', 'qala-e-bost', 'kandahar-pomegranates'],
  },
  {
    slug: 'kamal-khan-dam',
    sections: [
      {
        heading: { en: 'The river at the end of its road', fa: 'رود در پایان راهش', ps: 'سیند د خپلې لارې په پای کې' },
        body: [
          {
            en: 'The Helmand is Afghanistan’s longest river, and it ends in the desert of Nimruz, spreading into the Hamun lakes on the Iranian border. Near the end of that long road, in Chahar Burjak District some 95 kilometres south-east of Zaranj, the Kamal Khan Dam — a gravity dam of concrete — now stands across it, built to hold the river’s spring flood and release it onto the dry farmland of Nimruz through the year.',
            fa: 'هلمند درازترین رود افغانستان است، و در بیابان نیمروز پایان می‌یابد، و در دریاچه‌های هامون بر مرز ایران پخش می‌شود. نزدیک پایان آن راه دراز، در ولسوالی چهاربرجک حدود ۹۵ کیلومتر در جنوب‌شرق زرنج، بند کمال خان — بندی وزنی از کانکریت — اکنون بر آن ایستاده است، ساخته‌شده تا سیلاب بهاری رود را نگه دارد و در سراسر سال بر زمین‌های خشک نیمروز رها کند.',
            ps: 'هلمند د افغانستان تر ټولو اوږد سیند دی، او د نیمروز په دښته کې پای ته رسېږي، د ایران پر پوله د هامون په جهیلونو کې خپرېږي. د هغې اوږدې لارې پای ته نږدې، په چهاربرجک ولسوالۍ کې د زرنج په سوېل‌ختیځ کې شاوخوا ۹۵ کیلومتره لرې، کمال خان بند — له کانکریټ څخه یو وزني بند — اوس پر هغه ولاړ دی، جوړ شوی چې د سیند پسرلنی سېلاب وساتي او د کال په اوږدو کې یې د نیمروز پر وچو ځمکو خوشې کړي.',
          },
        ],
        image: {
          src: worldMedia('kamal-khan-dam/s1.webp'),
          credit: P('U.S. Military', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Overview_of_Helmand_River.jpg'),
          caption: {
            en: 'The Helmand River in its middle course — the river Kamal Khan Dam holds back near Zaranj.',
            fa: 'رود هلمند در مسیر میانی‌اش — رودی که بند کمال خان نزدیک زرنج نگهش می‌دارد.',
            ps: 'هلمند سیند په خپل منځني بهیر کې — هغه سیند چې کمال خان بند یې زرنج ته نږدې ساتي.',
          },
        },
      },
      {
        heading: { en: '47 years to finish', fa: '۴۷ سال تا پایان', ps: '۴۷ کاله تر بشپړېدو' },
        body: [
          {
            en: 'Few dams carry their country’s history the way this one does. Work on Kamal Khan began in 1974, in the last years of the old order. Then came the Saur Revolution of 1978, and the half-built dam was abandoned to the desert for a generation — through invasion, civil war and drought. Work resumed only in 2017. On 24 March 2021, forty-seven years after the first surveyors, President Ashraf Ghani inaugurated the completed dam; the government of the day called it, in the inauguration reporting, a symbol of the people’s national will. A third phase of the project was inaugurated in February 2025.',
            fa: 'کمتر بندی تاریخ کشورش را چنان بر دوش دارد که این یکی دارد. کار بر کمال خان در ۱۹۷۴ آغاز شد، در واپسین سال‌های نظم کهن. سپس انقلاب ثور ۱۹۷۸ آمد، و بند نیم‌ساخته یک نسل به بیابان رها شد — در میان تهاجم، جنگ داخلی و خشکسالی. کار تنها در ۲۰۱۷ از سر گرفته شد. در ۲۴ مارچ ۲۰۲۱، چهل‌وهفت سال پس از نخستین نقشه‌برداران، رئیس‌جمهور اشرف غنی بند کامل‌شده را گشود؛ حکومت آن روز در گزارش‌های گشایش آن را نماد ارادهٔ ملی مردم خواند. فاز سوم پروژه در فبروری ۲۰۲۵ گشوده شد.',
            ps: 'لږ بندونه د خپل هېواد تاریخ لکه دا یو پر اوږو وړي. پر کمال خان کار په ۱۹۷۴ کې پیل شو، د زوړ نظم په وروستیو کلونو کې. بیا د ۱۹۷۸ د ثور انقلاب راغی، او نیم‌جوړ بند یو نسل دښتې ته پرېښودل شو — د یرغل، کورنۍ جګړې او وچکالۍ په منځ کې. کار یوازې په ۲۰۱۷ کې بیا پیل شو. په ۲۴ مارچ ۲۰۲۱ کې، له لومړیو سروې کوونکو څخه اووه څلوېښت کاله وروسته، ولسمشر اشرف غني بشپړ شوی بند پرانیست؛ د هغې ورځې حکومت هغه په پرانیستو راپورونو کې د خلکو د ملي ارادې نښه وبلله. د پروژې درېیم پړاو په فبروري ۲۰۲۵ کې پرانیستل شو.',
          },
        ],
      },
      {
        heading: { en: 'One number agreed, one argued', fa: 'یک عدد مورد توافق، یکی محل جدل', ps: 'یوه ګډه شمېره، یوه جنجالي' },
        body: [
          {
            en: 'About this dam, the sources agree on one figure and quarrel over another — and this page prints them exactly that way. The agreed figure is the reservoir: 52 million cubic metres of storage, stated both in the Kabul Times’ inauguration report and in the water ministry’s February 2025 reporting. The quarrelled figure is the land the water will green. The official inauguration page contradicts itself, promising in one place “more than 3,000 hectares” and in another “more than 174 thousand hectares”; other claims run higher still, past 180,000. No one of those numbers is printed here as settled, because none of them is. What is settled is simpler: after 47 years, the Helmand has a gate at Kamal Khan, and Nimruz has a reservoir.',
            fa: 'دربارهٔ این بند، منابع بر یک رقم هم‌داستان‌اند و بر دیگری جدل دارند — و این صفحه آن‌ها را دقیقاً همان‌گونه چاپ می‌کند. رقم مورد توافق مخزن است: ۵۲ میلیون متر مکعب ذخیره، گفته‌شده هم در گزارش گشایش کابل تایمز و هم در گزارش فبروری ۲۰۲۵ وزارت آب. رقم محل جدل زمینی است که آب سبز خواهد کرد. صفحهٔ رسمی گشایش با خودش تناقض دارد، در جایی «بیش از ۳٬۰۰۰ هکتار» و در جایی دیگر «بیش از ۱۷۴ هزار هکتار» وعده می‌دهد؛ دعواهای دیگر باز بالاتر می‌روند، از ۱۸۰٬۰۰۰ گذشته. هیچ‌یک از آن اعداد اینجا چون قطعی چاپ نشده است، چون هیچ‌یک نیست. آنچه قطعی است ساده‌تر است: پس از ۴۷ سال، هلمند در کمال خان دروازه‌ای دارد، و نیمروز مخزنی.',
            ps: 'د دې بند په اړه، سرچینې پر یوې شمېرې یوه خوله دي او پر بلې جنجال کوي — او دا پاڼه هغه کره هماغسې چاپوي. ګډه شمېره زېرمه ده: ۵۲ میلیونه متر مکعب زېرمه، هم د کابل ټایمز په پرانیستو راپور کې ویل شوې او هم د اوبو وزارت په فبروري ۲۰۲۵ راپور کې. جنجالي شمېره هغه ځمکه ده چې اوبه به یې شنې کړي. د پرانیستو رسمي پاڼه له ځان سره تناقض لري، په یوه ځای کې «له ۳٬۰۰۰ هکتارو زیات» او په بل ځای کې «له ۱۷۴ زره هکتارو زیات» ژمنه کوي؛ نورې دعواوې لا لوړې ځي، له ۱۸۰٬۰۰۰ څخه تېرېږي. هېڅ یوه له هغو شمېرو دلته د قطعي په توګه نه ده چاپ شوې، ځکه هېڅ یوه نه ده. هغه څه چې قطعي دي ساده دي: له ۴۷ کلونو وروسته، هلمند په کمال خان کې یوه دروازه لري، او نیمروز یوه زېرمه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Kamal Khan Dam, a gravity dam on the Helmand in Chahar Burjak District, about 95 km south-east of Zaranj, was begun in 1974, abandoned after 1978, resumed in 2017 and inaugurated on 24 March 2021.', fa: 'بند کمال خان، بندی وزنی بر هلمند در ولسوالی چهاربرجک، حدود ۹۵ کیلومتر در جنوب‌شرق زرنج، در ۱۹۷۴ آغاز شد، پس از ۱۹۷۸ رها شد، در ۲۰۱۷ از سر گرفته شد و در ۲۴ مارچ ۲۰۲۱ گشوده شد.', ps: 'کمال خان بند، پر هلمند په چهاربرجک ولسوالۍ کې یو وزني بند، د زرنج په سوېل‌ختیځ کې شاوخوا ۹۵ کیلومتره لرې، په ۱۹۷۴ کې پیل شو، له ۱۹۷۸ وروسته پرېښودل شو، په ۲۰۱۷ کې بیا پیل شو او په ۲۴ مارچ ۲۰۲۱ کې پرانیستل شو.' },
        source: 'Kamal Khan Dam — reference article',
      },
      {
        text: { en: 'The dam’s storage is 52 million cubic metres — the figure stated by both the Kabul Times inauguration report and the February 2025 ministry reporting.', fa: 'ذخیرهٔ بند ۵۲ میلیون متر مکعب است — رقمی که هم گزارش گشایش کابل تایمز و هم گزارش فبروری ۲۰۲۵ وزارت گفته‌اند.', ps: 'د بند زېرمه ۵۲ میلیونه متر مکعب ده — هغه شمېره چې هم د کابل ټایمز پرانیستو راپور او هم د فبروري ۲۰۲۵ وزارت راپور ویلي دي.' },
        source: 'Kamal Khan Dam — reference article (inauguration and 2025 reports)',
      },
      {
        text: { en: 'The irrigated area is disputed in the sources themselves: the official inauguration page gives both “more than 3,000 hectares” and “more than 174 thousand hectares”, with other claims past 180,000 — none is printed as settled.', fa: 'مساحت آبیاری در خود منابع محل اختلاف است: صفحهٔ رسمی گشایش هم «بیش از ۳٬۰۰۰ هکتار» و هم «بیش از ۱۷۴ هزار هکتار» می‌دهد، با دعواهایی دیگر از ۱۸۰٬۰۰۰ گذشته — هیچ‌یک چون قطعی چاپ نشده است.', ps: 'خړوبېدونکې ساحه پخپله په سرچینو کې جنجالي ده: د پرانیستو رسمي پاڼه هم «له ۳٬۰۰۰ هکتارو زیات» او هم «له ۱۷۴ زره هکتارو زیات» ورکوي، په نورو دعواوو سره له ۱۸۰٬۰۰۰ څخه تېرې — هېڅ یوه د قطعي په توګه نه ده چاپ شوې.' },
        source: 'Kamal Khan Dam — reference article (the contradiction is in the official page)',
      },
    ],
    sources: [
      { label: 'Kamal Khan Dam — reference article', url: 'https://en.wikipedia.org/wiki/Kamal_Khan_Dam' },
    ],
    credits: [
      'No verified free photograph of Kamal Khan Dam itself is published here; the photographs show the Helmand River, which the dam holds back.',
      'Hero photograph (the Helmand River at Gereshk, from the air, 2011): Karla Marshall, U.S. Army Corps of Engineers — Public domain — via Wikimedia Commons.',
      'Section photograph (the Helmand River in its middle course): U.S. Military — Public domain — via Wikimedia Commons.',
    ],
    related: ['arghandab-dahla-dam', 'zaranj-and-yaqub', 'chak-dam'],
  },
  {
    slug: 'badghis-pistachios',
    sections: [
      {
        heading: { en: 'The wild orchard', fa: 'باغ وحشی', ps: 'وحشي باغ' },
        body: [
          {
            en: 'Badghis’s hills carry an orchard nobody planted. Across the province’s northern and eastern districts, wild pistachio trees — Pistacia vera in its natural state — stand in open woodlands on the dry slopes, gnarled, slow-growing, and old beyond anyone’s counting. These are the wild kin of the pistachio the world eats: botanists place the species’ homeland in these Central Asian hills, and Badghis holds some of its great surviving natural stands.',
            fa: 'تپه‌های بادغیس باغی را بر خود دارند که هیچ‌کس نکاشت. در سراسر ولسوالی‌های شمالی و شرقی این ولایت، درختان پستهٔ وحشی — پیستاسیا ورا در حالت طبیعی‌اش — در جنگل‌های باز بر دامنه‌های خشک ایستاده‌اند، گره‌دار، کندرو، و کهن‌تر از شمارش هر کس. این‌ها خویشاوندان وحشی پسته‌ای هستند که جهان می‌خورد: گیاه‌شناسان زادگاه این گونه را در همین تپه‌های آسیای مرکزی می‌گذارند، و بادغیس برخی از توده‌های طبیعی بزرگ بازمانده‌اش را نگه می‌دارد.',
            ps: 'د بادغیس غونډۍ یو باغ پر ځان لري چې هېچا نه دی کرلی. د دې ولایت په شمالي او ختیځو ولسوالیو کې، وحشي پسته ونې — پیسټاسیا ویرا په طبیعي حالت کې — په وچو لمنو کې په خلاصو ځنګلونو کې ولاړې دي، غوټه لرونکې، ورو وده کوونکې، او د هر چا له شمېر څخه زړې. دا د هغې پستې وحشي خپلوان دي چې نړۍ یې خوري: نباتپوهان د دې نوع زېږځای په همدې منځنۍ آسیا غونډیو کې ږدي، او بادغیس یې ځینې لوی پاتې طبیعي ډلې ساتي.',
          },
          {
            en: 'No size figure is printed for these woodlands, deliberately: the estimates in circulation conflict, and this library does not publish numbers it cannot stand behind. What travellers and surveyors agree on is simpler — whole hillsides of pistachio, a green-grey sea of trees in a province better known for wind, and a harvest that has fed Badghis families for as long as anyone remembers.',
            fa: 'هیچ رقم اندازه‌ای برای این جنگل‌ها چاپ نمی‌شود، به عمد: برآوردهای در گردش با هم ناسازگارند، و این کتابخانه ارقامی را که نمی‌تواند پشتشان بایستد چاپ نمی‌کند. آنچه مسافران و نقشه‌برداران بر آن توافق دارند ساده‌تر است — دامنه‌هایی سراسر از پسته، دریایی سبز-خاکستری از درختان در ولایتی که بیشتر به باد شهره است، و برداشتی که تا آنجا که هر کس به یاد دارد خانواده‌های بادغیس را سیر کرده است.',
            ps: 'د دې ځنګلونو لپاره هېڅ اندازه رقم نه چاپېږي، په قصد: په ګردش کې اټکلونه سره ناسازګار دي، او دا کتابتون هغه ارقام نه چاپوي چې شاته یې نه شي درېدلی. هغه څه چې مسافران او نقشه کوونکي پرې موافق دي ساده دي — ټولې لمنې له پستو، په هغه ولایت کې چې په باد ډېر مشهور دی د ونو شین-خړ سمندر، او یو حاصل چې تر هغه ځایه چې هر څوک په یاد لري د بادغیس کورنۍ یې مړې کړې دي.',
          },
        ],
      },
      {
        heading: { en: 'A herder’s economy', fa: 'اقتصاد یک چوپان', ps: 'د یوه شپون اقتصاد' },
        body: [
          {
            en: 'Badghis is herder country. Its pastures drew the French traveller Joseph-Pierre Ferrier, crossing in 1845, to call them among the finest in Asia — the judgement of a man who had ridden half the continent. Kuchi nomads still pitch their black tents in these valleys, as the photograph below shows at Muqur, and settled villages farm the valley floors between the pistachio hills: a pastoral economy in which the wild trees are the orchard on the roof of the farm.',
            fa: 'بادغیس کشور چوپانان است. چراگاه‌هایش مسافر فرانسوی ژوزف-پیر فریه را، در گذر ۱۸۴۵، کشاند که آن‌ها را از بهترین‌های آسیا بخواند — داوری مردی که نیمی از قاره را سواره پیموده بود. کوچی‌ها هنوز خیمه‌های سیاهشان را در این دره‌ها برپا می‌کنند، چنان‌که عکس زیر در مقر نشان می‌دهد، و روستاهای نشیمن کف دره‌ها را میان تپه‌های پسته کشت می‌کنند: اقتصادی چوپانی که در آن درختان وحشی باغ بر بام مزرعه‌اند.',
            ps: 'بادغیس د شپونکو هېواد دی. څړځایونو یې فرانسوي مسافر جوزیف پېر فریه، په ۱۸۴۵ کې په تېرېدو، دې ته راوست چې هغه د آسیا له غوره‌وو وګڼي — د هغه سړي قضاوت چې د لویې وچې نیمایي یې په سپرلۍ وهلې وه. کوچیان لا هم په دې وادیو کې خپلې تورې خېمې دروي، لکه لاندې انځور په مقر کې ښيي، او مېشت کلي د پسته غونډیو ترمنځ د وادیو پوړونه کري: یو شپنی اقتصاد چې وحشي ونې په کې د کرنې پر بام باغ دی.',
          },
        ],
        image: {
          src: worldMedia('badghis-pistachios/s1.webp'),
          credit: P('Petty Officer 1st Class Mark O’Donald, U.S. Armed Forces', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Nomads_in_Badghis_Province.jpg'),
          caption: {
            en: 'Kuchi tents at Muqur, Badghis — the herding life of the pistachio province.',
            fa: 'خیمه‌های کوچی در مقر، بادغیس — زندگی چوپانی ولایت پسته.',
            ps: 'په مقر، بادغیس کې کوچي خېمې — د پسته ولایت شپنی ژوند.',
          },
        },
      },
      {
        heading: { en: 'The autumn gathering', fa: 'گردآوری خزانی', ps: 'د مني راټولونه' },
        body: [
          {
            en: 'In autumn the woodlands fill with people. Families go up into the hills to gather the wild nuts — shaken and picked from the branches, dried, cracked and sorted — and the harvest moves by donkey and truck to traders bound for Qala-i-Naw and Herat. In one of Afghanistan’s poorest provinces, the wild orchard pays a wage no one planted: which is why Badghis guards its trees, and why this library gives the forest a page of its own beside the province’s name.',
            fa: 'در خزان جنگل‌ها از مردم پر می‌شوند. خانواده‌ها به تپه‌ها می‌روند تا مغزهای وحشی را گرد آورند — تکانده و چیده از شاخه‌ها، خشک‌کرده، شکسته و دسته‌بندی‌شده — و برداشت با خر و کامیون به بازرگانان روانهٔ قلعه‌نو و هرات می‌رسد. در یکی از فقیرترین ولایت‌های افغانستان، باغ وحشی مزدی می‌پردازد که هیچ‌کس نکاشت: به همین سبب بادغیس درختانش را نگهبانی می‌کند، و به همین سبب این کتابخانه به جنگل صفحه‌ای از آن خودش می‌دهد در کنار نام این ولایت.',
            ps: 'په مني کې ځنګلونه له خلکو ډکېږي. کورنۍ غونډیو ته ځي چې وحشي مغزونه راټول کړي — له څانګو ښورول شوي او راټول شوي، وچ شوي، مات شوي او ډلبندي شوي — او حاصل په خرو او لاریو سوداګرو ته ځي چې قلعه نو او هرات ته روان دي. د افغانستان په یوه تر ټولو بېوزله ولایت کې، وحشي باغ هغه مزد ورکوي چې هېچا نه دی کرلی: همدا لامل دی چې بادغیس خپلې ونې ساتي، او همدا لامل دی چې دا کتابتون ځنګل ته د دې ولایت د نوم تر څنګ خپله پاڼه ورکوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Badghis holds natural woodlands of wild pistachio (Pistacia vera) across its northern hills.',
          fa: 'بادغیس جنگل‌های طبیعی پستهٔ وحشی (پیستاسیا ورا) را در سراسر تپه‌های شمالی‌اش نگه می‌دارد.',
          ps: 'بادغیس په خپلو شمالي غونډیو کې د وحشي پستې (پیسټاسیا ویرا) طبیعي ځنګلونه لري.',
        },
        source: 'Encyclopaedia Iranica — BĀDḠĪS',
      },
      {
        text: {
          en: 'Travelling through in 1845, Ferrier praised Badghis’s pastures as among the finest in Asia.',
          fa: 'فریه در گذر ۱۸۴۵، چراگاه‌های بادغیس را از بهترین‌های آسیا ستود.',
          ps: 'فریه په ۱۸۴۵ کې په تېرېدو، د بادغیس څړځایونه د آسیا له غوره‌وو وستایل.',
        },
        source: 'Ferrier — Caravan Journeys and Wanderings in Persia, Afghanistan, Turkistan (1857)',
      },
      {
        text: {
          en: 'Wild pistachios are gathered by Badghis families each autumn and sold into the Qala-i-Naw and Herat trade.',
          fa: 'پسته‌های وحشی هر خزان از سوی خانواده‌های بادغیس گردآوری و به تجارت قلعه‌نو و هرات فروخته می‌شوند.',
          ps: 'وحشي پستې هر مني د بادغیس کورنیو له خوا راټولېږي او د قلعه نو او هرات سوداګرۍ ته پلورل کېږي.',
        },
        source: 'Badghis harvest reporting (Pajhwok Afghan News)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BĀDḠĪS', url: 'https://www.iranicaonline.org/articles/badgis-region/ba%e1%b8%8f%e1%b8%a1is-i-general-and-the-early-period/' },
      { label: 'Ferrier — Caravan Journeys and Wanderings in Persia, Afghanistan, Turkistan (1857)' },
    ],
    credits: [
      'Hero photograph (the Murghab valley in Badghis): Spanish Army / U.S. Department of Defense — Public domain — via Wikimedia Commons.',
      'Section photograph (Kuchi tents at Muqur, Badghis, 2010): Petty Officer 1st Class Mark O’Donald, U.S. Armed Forces — Public domain — via Wikimedia Commons.',
    ],
    related: ['badghis-name', 'herat-saffron', 'daikundi-almonds'],
  },

  {
    slug: 'karakul',
    sections: [
      {
        heading: { en: 'A breed named for a lake', fa: 'نژادی نام‌گرفته از یک دریاچه', ps: 'یو نسل د یوه جهیل په نوم' },
        body: [
          {
            en: 'The karakul is a breed of sheep named for Lake Kara Kul, and raised in Afghanistan and Namibia. It is a pasture animal of dry country — hardy, wide-tailed, kept where grass is thin. The CAMEO materials glossary at the Museum of Fine Arts, Boston keeps the breed’s definition, and this page follows it.',
            fa: 'قراقل نژادی از گوسفند است نام‌گرفته از دریاچهٔ قره‌کول، و پرورده در افغانستان و نامیبیا. حیوان چراگاه سرزمین خشک است — سخت‌جان، پهن‌دم، نگه‌داشته جایی که علف کم است. واژه‌نامهٔ مواد کامئو در موزیم هنرهای زیبای بوستون تعریف این نژاد را نگه می‌دارد، و این صفحه از آن پیروی می‌کند.',
            ps: 'قراقل د پسه یو نسل دی د قره کول جهیل په نوم نومول شوی، او په افغانستان او نامیبیا کې روزل شوی. د وچې خاورې څړځای څاروی دی — کلک، پراخ لکۍ، ساتل شوی چیرته چې واښه کم دي. په بوسټن کې د ښکلو هنرونو موزیم کامئو موادو قاموس د دې نسل تعریف ساتي، او دا پاڼه هغه تعقیبوي.',
          },
          {
            en: 'What the breed is kept for is written on the lamb. Newborn karakul lambs carry a dense, tightly curled black fleece — the astrakhan of the fur trade. As the animal grows the curl opens and coarsens, and the older wool goes to carpets and blankets. One flock, two harvests, nothing wasted.',
            fa: 'آنچه نژاد برایش نگه داشته می‌شود بر بره نوشته است. بره‌های نوزاد قراقل پشمی انبوه، سخت‌فردار و سیاه می‌برند — آستراخان تجارت پوست. با رشد حیوان فر باز و زبر می‌شود، و پشم کهنه‌تر به قالین و کمپل می‌رود. یک گله، دو برداشت، هیچ‌چیز هدررفته.',
            ps: 'هغه څه چې نسل یې لپاره ساتل کېږي پر وري لیکل شوی دی. نوي زېږېدلي قراقل وري ګاڼ، کلک کونډ تور وړۍ وړي — د پوست سوداګرۍ آستراخان. په وده سره کونډ خلاصېږي او زیږېږي، او زړه وړۍ غالیو او کمپلو ته ځي. یوه رمه، دوه حاصلات، هېڅ ضایع نه.',
          },
        ],
      },
      {
        heading: { en: 'The hard sentence', fa: 'جملهٔ سخت', ps: 'سخته جمله' },
        body: [
          {
            en: 'This library prints the trade’s hard fact plainly, in the words of the House of World Cultures’ own karakul history: to obtain the much sought-after curly and glossy pelts, the lambs are slaughtered within days of birth. The curl that makes the hat exists only in those first days; the trade is built on that timing, and this page does not soften it.',
            fa: 'این کتابخانه واقعیت سخت این تجارت را آشکارا چاپ می‌کند، با واژه‌های تاریخ خود قراقل خانهٔ فرهنگ‌های جهان: برای به دست آوردن پوست‌های فردار و براق بسیار خواسته‌شده، بره‌ها در چند روز نخست پس از تولد ذبح می‌شوند. فری که کلاه را می‌سازد تنها در همان روزهای نخست هست؛ تجارت بر آن زمان‌بندی ساخته شده، و این صفحه آن را نرم نمی‌کند.',
            ps: 'دا کتابتون د دې سوداګرۍ سخت حقیقت په ښکاره چاپوي، د نړۍ کلتورونو کور د قراقل تاریخ په خپلو کلمو: د ډېر غوښتل شوي کونډ او ځلېدونکي پوست ترلاسه کولو لپاره، وري د زېږېدنې په لومړیو ورځو کې حلالېږي. هغه کونډ چې خولۍ جوړوي یوازې په هغو لومړیو ورځو کې شته؛ سوداګري پر هغه وخت جوړه شوې، او دا پاڼه هغه نه نرموي.',
          },
          {
            en: 'The pelts travelled. Karakul reached the Bukhara market through Turkmen pastoralists and itinerant traders, and from Central Asia the fur went out to the world — after 1850, karakul became a high fashion material in Europe and America, sold as “Persian lamb” or “Astrakhan fur,” the Afghan and Central Asian origin folded into a trade name.',
            fa: 'پوست‌ها سفر کردند. قراقل از راه شبانان ترکمن و تاجران دوره‌گرد به بازار بخارا رسید، و از آسیای میانه آن پوست به جهان رفت — پس از ۱۸۵۰، قراقل مادهٔ مد بلند در اروپا و امریکا شد، فروخته چون «برهٔ پارسی» یا «پوست آستراخان»، خاستگاه افغان و آسیای میانه تاخورده در یک نام تجاری.',
            ps: 'پوستونو سفر وکړ. قراقل د ترکمن شپنو او ګرځنده سوداګرو له لارې د بخارا بازار ته ورسېد، او له مرکزي آسیا هغه پوست نړۍ ته لاړ — له ۱۸۵۰ وروسته، قراقل په اروپا او امریکا کې د لوړ فیشن ماده شو، د «فارسي وري» یا «آستراخان پوست» په توګه پلورل شوی، افغان او مرکزي آسیايي اصل په یوه سوداګریز نوم کې تاو شوی.',
          },
        ],
      },
      {
        heading: { en: 'Eighty pelts for a queen', fa: 'هشتاد پوست برای یک ملکه', ps: 'اتیا پوستونه د یوې ملکې لپاره' },
        body: [
          {
            en: 'One gift carries the whole trade in miniature. In 1895, the Afghan emir’s second son presented Queen Victoria with eighty karakul pelts, in London. Eighty newborn fleeces as a diplomatic gift — the breed of the northern pastures laid at the feet of the century’s greatest throne, valued precisely because the world’s fashion had learned to want it.',
            fa: 'یک هدیه تمام تجارت را در خُرد نگه می‌دارد. در ۱۸۹۵، پسر دوم امیر افغان هشتاد پوست قراقل، در لندن، به ملکه ویکتوریا پیشکش کرد. هشتاد پشم نوزاد چون هدیهٔ دیپلماتیک — نژاد چراگاه‌های شمال نهاده بر پای بزرگ‌ترین تخت سده، ارجمند دقیقاً چون مد جهان خواستنش را آموخته بود.',
            ps: 'یوه ډالۍ ټوله سوداګري په وړوکي کې ساتي. په ۱۸۹۵ کې، د افغان امیر دویم زوی اتیا قراقل پوستونه، په لندن کې، ملکې ویکټوریا ته وړاندې کړل. اتیا نوي وړۍ د ډیپلوماټیکې ډالۍ په توګه — د شمالي څړځایونو نسل د پېړۍ تر ټولو لوی تخت په پښو کې ایښودل شوی، ارزښتناک دقیقاً ځکه چې د نړۍ فیشن یې غوښتنه زده کړې وه.',
          },
          {
            en: 'And back home, the same pelt made the hat. Karakul caps became the headwear of men of authority — officials, elders, a president — the third sentence of the headwear map told in the people story of this wave. The sheep behind the hat still grazes the dry pastures; the hat still sits in the official photograph.',
            fa: 'و در خانه، همان پوست کلاه را ساخت. کلاه‌های قراقل سرپوش مردان اقتدار شدند — مقامات، بزرگان، یک رییس‌جمهور — جملهٔ سوم نقشهٔ سرپوش که در داستان مردم این موج گفته شد. گوسفند پشت کلاه هنوز در چراگاه‌های خشک می‌چرد؛ کلاه هنوز در عکس رسمی می‌نشیند.',
            ps: 'او په کور کې، هماغه پوست خولۍ جوړه کړه. قراقل خولۍ د واک سړو سرپوښ شوې — چارواکي، مشران، یو ولسمشر — د سرپوښ نقشې درېیمه جمله چې د دې څپې د خلکو په کیسه کې وویل شوه. د خولۍ شاته پسه لا هم په وچو څړځایونو څرېږي؛ خولۍ لا هم په رسمي انځور کې ناسته ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The karakul is a breed of sheep named for Lake Kara Kul, raised in Afghanistan and Namibia; the newborn lambs’ dense curly black fleece is the astrakhan of the fur trade.',
          fa: 'قراقل نژادی از گوسفند است نام‌گرفته از دریاچهٔ قره‌کول، پرورده در افغانستان و نامیبیا؛ پشم انبوه فردار سیاه بره‌های نوزاد آستراخان تجارت پوست است.',
          ps: 'قراقل د پسه یو نسل دی د قره کول جهیل په نوم، په افغانستان او نامیبیا کې روزل شوی؛ د نویو ورو ګاڼ کونډ تور وړۍ د پوست سوداګرۍ آستراخان دی.',
        },
        source: 'CAMEO — Materials database, Museum of Fine Arts, Boston',
      },
      {
        text: {
          en: 'To obtain the sought-after curly, glossy pelts, the lambs are slaughtered within days of birth.',
          fa: 'برای به دست آوردن پوست‌های فردار و براق خواسته‌شده، بره‌ها در چند روز نخست پس از تولد ذبح می‌شوند.',
          ps: 'د غوښتل شوي کونډ، ځلېدونکي پوست ترلاسه کولو لپاره، وري د زېږېدنې په لومړیو ورځو کې حلالېږي.',
        },
        source: 'Haus der Kulturen der Welt (HKW) — The Whole Life: Karakul',
      },
      {
        text: {
          en: 'In 1895 the Afghan emir’s second son presented Queen Victoria with eighty karakul pelts in London.',
          fa: 'در ۱۸۹۵ پسر دوم امیر افغان هشتاد پوست قراقل در لندن به ملکه ویکتوریا پیشکش کرد.',
          ps: 'په ۱۸۹۵ کې د افغان امیر دویم زوی اتیا قراقل پوستونه په لندن کې ملکې ویکټوریا ته وړاندې کړل.',
        },
        source: 'Haus der Kulturen der Welt (HKW) — The Whole Life: Karakul',
      },
    ],
    sources: [
      { label: 'CAMEO — Karakul (Materials database, MFA Boston)', url: 'https://cameo.mfa.org/wiki/Karakul' },
      { label: 'Haus der Kulturen der Welt — The Whole Life: Karakul' },
      { label: 'Afghan clothing — Wikipedia', url: 'https://en.wikipedia.org/wiki/Afghan_clothing' },
    ],
    credits: [
      'Hero photograph (Afghan karakul pelts, pearl-beige dyed, 2017): Kürschner — Public domain — via Wikimedia Commons.',
    ],
    related: ['perahan-tunban', 'the-chapan', 'afghan-carpets'],
  },  // ---- Wave 11: Culture II — Codes, Faith & Scripts ----
  {
    slug: 'nuristani-languages',
    sections: [
      {
        heading: { en: 'A third branch', fa: 'شاخه‌ای سوم', ps: 'درېیمه څانګه' },
        body: [
          {
            en: 'The Nuristani languages form their own subgroup of the Indo-Iranian language family — neither Iranian nor Indo-Aryan, but a small family standing beside both. Encyclopaedia Iranica’s account, on which this page rests, treats them as a third branch of the family, preserved in one of the steepest corners of the Hindu Kush.',
            fa: 'زبان‌های نورستانی زیرگروه خودشان را در خانوادهٔ زبان‌های هندوایرانی می‌سازند — نه ایرانی، نه هندوآریایی، بل خانواده‌ای کوچک ایستاده کنار هر دو. شرح دایرةالمعارف ایرانیکا، که این صفحه بر آن تکیه دارد، آنان را شاخه‌ای سوم از خانواده می‌داند، نگه‌داشته در یکی از پرشیب‌ترین گوشه‌های هندوکش.',
            ps: 'نورستاني ژبې د هندو-ایراني ژبو کورنۍ خپله فرعي ډله جوړوي — نه ایراني، نه هندو-آریایي، بلکې یوه کوچنۍ کورنۍ چې د دواړو تر څنګ ولاړه ده. د ایرانیکا پوهنغونډ شرح، چې دا پاڼه پرې تکیه کوي، دوی د کورنۍ درېیمه څانګه بولي، د هندوکش په یوه تر ټولو ولاړه کونج کې ساتل شوې.',
          },
          {
            en: 'Iranica counts approximately 130,000 speakers — the figure is printed with its name on it — inhabiting Nurestan Province in northeastern Afghanistan and a few adjacent valleys of Pakistan’s Chitral District, in country drained by the Alingar, Pech and Landay Sin rivers. Other counts differ; this page uses Iranica’s, attributed.',
            fa: 'ایرانیکا تقریباً ۱۳۰٬۰۰۰ گوینده می‌شمارد — این عدد با نامش بر آن چاپ می‌شود — ساکن ولایت نورستان در شمال‌شرق افغانستان و چند درهٔ همجوار در ناحیهٔ چترال پاکستان، در سرزمینی که رودهای الینگار، پیچ و لندی سین آن را آبیاری می‌کنند. شمارهای دیگر فرق می‌کنند؛ این صفحه شمار ایرانیکا را به کار می‌برد، نسبت‌داده.',
            ps: 'ایرانیکا شاوخوا ۱۳۰٬۰۰۰ ویونکي شمېري — دا شمېر له خپل نوم سره چاپېږي — د افغانستان په شمال‌ختیځ کې د نورستان ولایت او د پاکستان د چترال ولسوالۍ په څو ګاونډیو درو کې مېشت، په هغه خاوره کې چې د الینګار، پېچ او لنډي سین سیندونه یې خړوبوي. نور شمېرونه توپیر لري؛ دا پاڼه د ایرانیکا شمېر کاروي، نسبت ورکړل شوی.',
          },
        ],
      },
      {
        heading: { en: 'Five, or six', fa: 'پنج، یا شش', ps: 'پنځه، یا شپږ' },
        body: [
          {
            en: 'How many languages? The references divide, and this page prints the division rather than hiding it. Encyclopaedia Iranica counts five. Encyclopaedia Britannica counts six, splitting Kati and Kamviri into two. Neither count is printed here as the settled one, because neither is.',
            fa: 'چند زبان؟ منابع تقسیم می‌شوند، و این صفحه آن تقسیم را چاپ می‌کند نه آن‌که پنهانش کند. دایرةالمعارف ایرانیکا پنج می‌شمارد. دایرةالمعارف بریتانیکا شش می‌شمارد، کاتی و کامویری را دو کرده. هیچ‌یک از دو شمار این‌جا چون شمار مسلم چاپ نمی‌شود، چون هیچ‌یک نیست.',
            ps: 'څو ژبې؟ سرچینې وېشل کېږي، او دا پاڼه هغه وېش چاپوي نه دا چې پټ یې کړي. د ایرانیکا پوهنغونډ پنځه شمېري. د بریتانیکا پوهنغونډ شپږ شمېري، کاتي او کامویري دوه کوي. هېڅ یو شمېر دلته د ثابت په توګه نه چاپېږي، ځکه چې هېڅ یو نه دی.',
          },
          {
            en: 'Iranica’s five, north to south: Vâs’i-vari, called Prasun, in the Pârun Valley; Kâmk’ata-Mumkṣt’a-vari — Kati, or Bashgali — across the breadth of Nurestan; Âṣkuṇu, Ashkun; Kalaṣa-alâ, Waigali; and Tregâmi, spoken in just three villages — Gambir, Kaṭâr and Devoz. A whole language, in three villages: that is the scale of this family.',
            fa: 'پنج‌تای ایرانیکا، از شمال به جنوب: واسی‌واری، پراسون نامیده، در درهٔ پارون؛ کامکاتا-مومکشتا‌واری — کاتی، یا باشگالی — در پهنای نورستان؛ آشکونو، اشکون؛ کالاشا‌آلا، وایگالی؛ و ترگامی، گفته‌شده در تنها سه روستا — گمبیر، کاتار و دیوز. یک زبان کامل، در سه روستا: مقیاس این خانواده همین است.',
            ps: 'د ایرانیکا پنځه، له شماله تر سویله: واسي‌واري، پراسون بلل شوې، د پارون په دره کې؛ کامکاتا-مومکښتا‌واري — کاتي، یا باشګالي — د نورستان په پراخه کې؛ آښکونو، اشکون؛ کلاشا‌آلا، وایګالي؛ او ترګامي، یوازې په درې کلیو کې ویل کېږي — ګمبیر، کاټار او دېوز. یوه بشپړه ژبه، په درې کلیو کې: د دې کورنۍ کچه همدا ده.',
          },
        ],
        image: {
          src: worldMedia('nuristani-languages/s1.webp'),
          credit: P('Georg Morgenstierne', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nuristan_Map_(Nuristan_Kart).gif'),
          caption: {
            en: 'Georg Morgenstierne’s map of the languages of Nuristan — Kati, Prasun, Ashkun and Waigali lettered across their valleys.',
            fa: 'نقشهٔ گئورگ مورگنشترنه از زبان‌های نورستان — کاتی، پراسون، اشکون و وایگالی نوشته بر دره‌هایشان.',
            ps: 'د نورستان د ژبو په اړه د ګئورګ مورګنشټرنه نقشه — کاتي، پراسون، اشکون او وایګالي پر خپلو درو لیکل شوي.',
          },
        },
      },
      {
        heading: { en: 'Carried in memory', fa: 'حمل‌شده در حافظه', ps: 'په حافظه کې وړل شوې' },
        body: [
          {
            en: 'The Nuristani languages have no tradition of writing. Everything — law, story, song — was carried in memory, from speaker to speaker, in valleys a day’s walk apart that nonetheless kept different tongues.',
            fa: 'زبان‌های نورستانی هیچ سنت نوشتنی ندارند. همه چیز — قانون، داستان، ترانه — در حافظه حمل می‌شد، از گوینده‌ای به گوینده‌ای، در دره‌هایی یک روز پیاده‌روی از هم دور که با این همه زبان‌های گوناگون نگه داشتند.',
            ps: 'نورستاني ژبې د لیکلو هېڅ دود نه لري. هر څه — قانون، کیسه، سندره — په حافظه کې وړل کېدل، له ویونکي تر ویونکي، په هغو درو کې چې یوه ورځ پلي تګ لرې وې خو بیا هم بېلې ژبې یې وساتلې.',
          },
          {
            en: 'Their counting runs by twenties: the number systems are vigesimal rather than decimal. And their grammar marks family in every sentence — kinship nouns must carry a possessor marker, so “brother” cannot be said bare. It is always someone’s brother.',
            fa: 'شمارششان بر بیست‌ها می‌گردد: نظام‌های عددی بیست‌گانی‌اند نه ده‌دهی. و دستورشان خانواده را در هر جمله نشان می‌کند — نام‌های خویشاوندی باید نشان مالک داشته باشند، پس «برادر» را نمی‌توان لخت گفت. همیشه برادر کسی است.',
            ps: 'شمېر یې په شلو ګرځي: عددي نظامونه شلګوني دي نه لسګوني. او ګرامر یې په هره جمله کې کورنۍ په نښه کوي — د خپلوانو نومونه باید د خاوند نښه ولري، نو «ورور» تش نه شي ویل کېدای. دا تل د چا ورور دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Nuristani languages are their own subgroup of Indo-Iranian — neither Iranian nor Indo-Aryan; Encyclopaedia Iranica counts five of them and approximately 130,000 speakers.',
          fa: 'زبان‌های نورستانی زیرگروه خودشان در هندوایرانی‌اند — نه ایرانی، نه هندوآریایی؛ دایرةالمعارف ایرانیکا پنج از آنان و تقریباً ۱۳۰٬۰۰۰ گوینده می‌شمارد.',
          ps: 'نورستاني ژبې په هندو-ایراني کې خپله فرعي ډله ده — نه ایراني، نه هندو-آریایي؛ د ایرانیکا پوهنغونډ ترې پنځه او شاوخوا ۱۳۰٬۰۰۰ ویونکي شمېري.',
        },
        source: 'Encyclopaedia Iranica — “Nurestâni Languages” (R. F. Strand)',
      },
      {
        text: {
          en: 'Encyclopaedia Britannica counts six Nuristani languages, splitting Kati and Kamviri — a stated disagreement with Iranica’s five, printed here unsettled.',
          fa: 'دایرةالمعارف بریتانیکا شش زبان نورستانی می‌شمارد، کاتی و کامویری را جدا کرده — اختلافی گفته‌شده با پنج ایرانیکا، این‌جا حل‌نشده چاپ‌شده.',
          ps: 'د بریتانیکا پوهنغونډ شپږ نورستاني ژبې شمېري، کاتي او کامویري جلا کوي — له ایرانیکا له پنځو سره یو ویل شوی اختلاف، دلته ناحل شوی چاپ شوی.',
        },
        source: 'Encyclopaedia Britannica — “Nuristani languages”',
      },
      {
        text: {
          en: 'The Nuristani languages have no tradition of writing; their number systems are vigesimal (base-20), and kinship nouns must carry a possessor marker.',
          fa: 'زبان‌های نورستانی هیچ سنت نوشتنی ندارند؛ نظام‌های عددیشان بیست‌گانی است (بر بنیاد ۲۰)، و نام‌های خویشاوندی باید نشان مالک داشته باشند.',
          ps: 'نورستاني ژبې د لیکلو هېڅ دود نه لري؛ عددي نظامونه یې شلګوني دي (پر ۲۰ بنسټ)، او د خپلوانو نومونه باید د خاوند نښه ولري.',
        },
        source: 'Encyclopaedia Iranica — “Nurestâni Languages” (R. F. Strand)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Nurestâni Languages', url: 'https://www.iranicaonline.org/articles/nurestani-languages-archive/' },
      { label: 'Encyclopaedia Britannica — Nuristani languages', url: 'https://WWW.Britannica.com/print/article/422635' },
    ],
    credits: [
      'Hero photograph (the Waigal valley under snow, Nuristan): Abdul Qahar Nuristan — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section map (the languages of Nuristan): Georg Morgenstierne — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['nuristan-national-park', 'pashto-the-language', 'nuristan-conversion'],
  },

  {
    slug: 'the-helmand',
    sections: [
      {
        heading: { en: 'Born west of Kabul', fa: 'زاده در باختر کابل', ps: 'د کابل لویدیځ ته زېږېدلی' },
        body: [
          {
            en: 'The Helmand rises in the Bābā Range of the Hindu Kush, some 40 kilometres west of Kabul, and crosses more than half the country on its way southwest — through Uruzgan, Helmand and Nimruz, gathering the Arghandāb and the Tarnak on the way.',
            fa: 'هلمند در رشتهٔ بابا از هندوکش، نزدیک به ۴۰ کیلومتر باختر کابل، سرچشمه می‌گیرد و بیش از نیمهٔ کشور را در راهش به جنوب‌غرب می‌پیماید — از ارزگان، هلمند و نیمروز گذشته، ارغنداب و ترنک را در راه گرد می‌آورد.',
            ps: 'هلمند د هندوکش په بابا غرونو کې، د کابل شاوخوا ۴۰ کیلومتره لویدیځ ته، سرچینه اخلي او د هېواد له نیمایي ډېر په خپل سویل لویدیځ سفر کې وهي — له ارزګان، هلمند او نیمروزه تېرېږي، ارغنداب او ترنک په لاره کې راټولوي.',
          },
          {
            en: 'It is the longest river in Afghanistan — on the rank, both great references agree. On the length, they do not: Encyclopaedia Britannica gives about 1,150 km (715 miles); Encyclopaedia Iranica gives approximately 1,300 km. This page prints both, and settles neither.',
            fa: 'درازترین رود افغانستان است — بر سر رتبه، هر دو مرجع بزرگ همداستان‌اند. بر سر درازی، نه: دایرةالمعارف بریتانیکا نزدیک به ۱٬۱۵۰ کیلومتر (۷۱۵ مایل) می‌دهد؛ دایرةالمعارف ایرانیکا تقریباً ۱٬۳۰۰ کیلومتر. این صفحه هر دو را چاپ می‌کند، و هیچ‌کدام را مسلم نمی‌نشاند.',
            ps: 'دا د افغانستان تر ټولو اوږد سیند دی — په رتبه کې دواړه لوی مراجع یوه خوله دي. په اوږدوالي کې، نه: د بریتانیکا پوهنغونډ شاوخوا ۱٬۱۵۰ کیلومتره (۷۱۵ میله) ورکوي؛ د ایرانیکا پوهنغونډ شاوخوا ۱٬۳۰۰ کیلومتره. دا پاڼه دواړه چاپوي، او هېڅ یو ثابت نه بولي.',
          },
        ],
        image: {
          src: worldMedia('the-helmand/s1.webp'),
          credit: P('Pmtlgdm', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Helmand_River_Basin_Topo.png'),
          caption: {
            en: 'A map of the Helmand basin — the river and its tributaries draining the southwest.',
            fa: 'نقشهٔ حوضهٔ هلمند — رود و شاخه‌هایش که جنوب‌غرب را آبیاری می‌کنند.',
            ps: 'د هلمند حوزې نقشه — سیند او څانګې یې چې سویل لویدیځ خړوبوي.',
          },
        },
      },
      {
        heading: { en: 'A basin that feeds millions', fa: 'حوضه‌ای که میلیون‌ها را می‌پرورد', ps: 'هغه حوزه چې میلیونونه خړوبوي' },
        body: [
          {
            en: 'The river collects water from more than 100,000 square miles — about 260,000 square kilometres — and its basin accounts for about one-third of the country’s irrigated land. Millions of people rely on it for agriculture and drinking water.',
            fa: 'رود آب بیش از ۱۰۰٬۰۰۰ مایل مربع — نزدیک به ۲۶۰٬۰۰۰ کیلومتر مربع — را گرد می‌آورد و حوضه‌اش نزدیک به یک‌سوم زمین‌های آبیاری‌شدهٔ کشور را دربر می‌گیرد. میلیون‌ها تن برای کشاورزی و آب آشامیدنی بر آن تکیه دارند.',
            ps: 'سیند له ۱۰۰٬۰۰۰ مربع میلو ډېرې — شاوخوا ۲۶۰٬۰۰۰ مربع کیلومتره — اوبه راټولوي او حوزه یې د هېواد د خړوبېدونکو ځمکو شاوخوا درېیمه برخه جوړوي. میلیونونه خلک د کرنې او څښاک اوبو لپاره پرې تکیه کوي.',
          },
          {
            en: 'The river is older than the country. In the Avesta, the sacred book of Zoroastrianism, it was known as Haetumant — and it has sustained the cultures of the region for thousands of years.',
            fa: 'رود از کشور کهن‌تر است. در اوستا، کتاب مقدس زرتشتی، هئتومنت نام داشت — و هزاران سال است که فرهنگ‌های منطقه را پرورده است.',
            ps: 'سیند له هېواده زوړ دی. په اوستا، د زرتشتیانو په سپېڅلي کتاب کې، هئتومنت بلل کېده — او زرګونه کلونه یې د سیمې کلتورونه پاللي دي.',
          },
        ],
      },
      {
        heading: { en: 'The river that ends in lakes', fa: 'رودی که در دریاچه‌ها پایان می‌یابد', ps: 'هغه سیند چې په جهیلونو کې پای ته رسېږي' },
        body: [
          {
            en: 'The Helmand never reaches the sea. South of Zaranj it forms the Afghan–Persian border for some 55 kilometres, then empties into the lakes and marshes of the Sīstān basin on the Iranian border — a river’s whole life, from glacier-fed heights to desert lake, inside one land.',
            fa: 'هلمند هرگز به دریا نمی‌رسد. جنوب زرنج، نزدیک به ۵۵ کیلومتر مرز افغانستان و پارس را می‌سازد، سپس در دریاچه‌ها و مرداب‌های حوضهٔ سیستان بر مرز ایران می‌ریزد — زندگی کامل یک رود، از بلندی‌های یخچال‌خورده تا دریاچهٔ بیابان، در یک سرزمین.',
            ps: 'هلمند هېڅکله سمندر ته نه رسېږي. د زرنج سویل ته، شاوخوا ۵۵ کیلومتره د افغانستان او پارس پوله جوړوي، بیا د ایران پر پوله د سیستان حوزې په جهیلونو او جبو کې تویېږي — د یوه سیند بشپړ ژوند، له یخچال‌خوړلو لوړو تر د دښتې جهیله، په یوه خاوره کې.',
          },
          {
            en: 'In the 1950s the Afghan government, with United States support, set up the Helmand Valley Authority to modernise the valley’s irrigation; its Kajakī Dam was built in the early 1950s. In 1973 Afghanistan and Iran signed a water-sharing treaty guaranteeing Iran roughly 22 cubic metres per second from the river. Largely because of the region’s political upheavals, it was never fully implemented.',
            fa: 'در دههٔ ۱۹۵۰ حکومت افغانستان، با پشتیبانی ایالات متحده، ادارهٔ وادی هلمند را برای نوین‌سازی آبیاری وادی بنیاد نهاد؛ سد کجکی‌اش در اوایل دههٔ ۱۹۵۰ ساخته شد. در ۱۹۷۳ افغانستان و ایران پیمان تقسیم آب را امضا کردند که برای ایران نزدیک به ۲۲ متر مکعب در ثانیه از رود را تضمین می‌کرد. بیشتر به سبب آشوب‌های سیاسی منطقه، هرگز به‌تمامی اجرا نشد.',
            ps: 'په ۱۹۵۰ لسیزه کې د افغانستان حکومت، د متحده ایالاتو په ملاتړ، د هلمند وادي اداره د وادي د خړوبولو د نوي کولو لپاره جوړه کړه؛ د کجکي بند یې د ۱۹۵۰ لسیزې په پیل کې جوړ شو. په ۱۹۷۳ کې افغانستان او ایران د اوبو وېش تړون لاسلیک کړ چې ایران ته یې له سینده په ثانیه کې شاوخوا ۲۲ متر مکعب تضمینول. تر ډېره د سیمې د سیاسي ګډوډیو له امله، هېڅکله بشپړ پلی نه شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Helmand is the longest river in Afghanistan; its length prints as a sourced range — about 1,150 km (Britannica) to approximately 1,300 km (Encyclopaedia Iranica).', fa: 'هلمند درازترین رود افغانستان است؛ درازی‌اش چون بازه‌ای منبع‌دار چاپ می‌شود — نزدیک به ۱٬۱۵۰ کیلومتر (بریتانیکا) تا تقریباً ۱٬۳۰۰ کیلومتر (ایرانیکا).', ps: 'هلمند د افغانستان تر ټولو اوږد سیند دی؛ اوږدوالی یې د سرچینې لرونکې بازې په توګه چاپېږي — شاوخوا ۱٬۱۵۰ کیلومتره (بریتانیکا) تر شاوخوا ۱٬۳۰۰ کیلومترو (ایرانیکا).' },
        source: 'Encyclopaedia Britannica — “Helmand River”; Encyclopaedia Iranica — “Helmand River i. Geography”',
      },
      {
        text: { en: 'Its basin covers more than 100,000 square miles (about 260,000 sq km) and accounts for about one-third of the country’s irrigated land.', fa: 'حوضه‌اش بیش از ۱۰۰٬۰۰۰ مایل مربع (نزدیک به ۲۶۰٬۰۰۰ کیلومتر مربع) را می‌پوشاند و نزدیک به یک‌سوم زمین‌های آبیاری‌شدهٔ کشور را دربر می‌گیرد.', ps: 'حوزه یې له ۱۰۰٬۰۰۰ مربع میلو ډېر (شاوخوا ۲۶۰٬۰۰۰ مربع کیلومتره) پوښي او د هېواد د خړوبېدونکو ځمکو شاوخوا درېیمه برخه جوړوي.' },
        source: 'Encyclopaedia Britannica — “Helmand River”',
      },
      {
        text: { en: 'The 1973 treaty guaranteed Iran roughly 22 m³/s from the Helmand; it was never fully implemented.', fa: 'پیمان ۱۹۷۳ برای ایران نزدیک به ۲۲ متر مکعب در ثانیه از هلمند را تضمین کرد؛ هرگز به‌تمامی اجرا نشد.', ps: 'د ۱۹۷۳ تړون ایران ته له هلمنده په ثانیه کې شاوخوا ۲۲ متر مکعب تضمین کړل؛ هېڅکله بشپړ پلی نه شو.' },
        source: 'Encyclopaedia Britannica — “Helmand River”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Helmand River', url: 'https://www.britannica.com/place/Helmand-River' },
      { label: 'Encyclopaedia Iranica — Helmand River i. Geography', url: 'http://web.archive.org/web/20260723080909/https://www.iranicaonline.org/articles/helmand-river-i/' },
    ],
    credits: [
      'Hero photograph (the Helmand at Gereshk, aerial, 2011): Karla Marshall, U.S. Army Corps of Engineers — public domain — via Wikimedia Commons.',
      'Section map (the Helmand basin): Pmtlgdm — public domain — via Wikimedia Commons.',
    ],
    related: ['the-hamun-lakes', 'kamal-khan-dam', 'arghandab-dahla-dam'],
  },
  {
    slug: 'the-amu-darya',
    sections: [
      {
        heading: { en: 'Two rivers become one', fa: 'دو رود یکی می‌شوند', ps: 'دوه سیندونه یو کېږي' },
        body: [
          {
            en: 'High in the Pamirs, two rivers meet: the Vakhsh and the Panj. From their confluence, the water takes a new name — the Amu Darya, one of the famous rivers of the world.',
            fa: 'بلند در پامیر، دو رود به هم می‌رسند: وخْش و پنج. از پیوندشان، آب نامی تازه می‌گیرد — آمودریا، یکی از رودهای نام‌آور جهان.',
            ps: 'د پامیر په لوړو کې دوه سیندونه سره یوځای کېږي: وخْش او پنج. له یوځای کېدو یې اوبه نوی نوم اخلي — امو دریا، د نړۍ له نامتو سیندونو څخه.',
          },
          {
            en: 'Encyclopaedia Britannica measures it at 1,415 km (879 miles) from that meeting — but 2,540 km (1,578 miles) if measured from the sources of its headstream, the Panj River, in the Pamirs. Both figures are printed with their measure named, because a river’s length depends on where you start counting.',
            fa: 'دایرةالمعارف بریتانیکا آن را از آن پیوندگاه ۱٬۴۱۵ کیلومتر (۸۷۹ مایل) می‌سنجد — اما ۲٬۵۴۰ کیلومتر (۱٬۵۷۸ مایل) اگر از سرچشمه‌های شاخهٔ اصلی‌اش، رود پنج، در پامیر سنجیده شود. هر دو عدد با سنجه‌شان نام‌برده چاپ می‌شوند، چون درازی یک رود بستگی دارد به این‌که شمارش را از کجا آغاز کنی.',
            ps: 'د بریتانیکا پوهنغونډ یې له هغه یوځای کېدو ۱٬۴۱۵ کیلومتره (۸۷۹ میله) شمېري — خو ۲٬۵۴۰ کیلومتره (۱٬۵۷۸ میله) که د اصلي څانګې، پنج سیند، له سرچینو په پامیر کې وشمېرل شي. دواړه شمېرې له خپلې سنجه سره چاپېږي، ځکه د سیند اوږدوالی په دې پورې اړه لري چې شمېر له کومه پیل کړې.',
          },
        ],
        image: {
          src: worldMedia('the-amu-darya/s1.webp'),
          credit: P('Earth Science and Remote Sensing Unit, NASA Johnson Space Center', 'Public domain', 'https://commons.wikimedia.org/wiki/File:ISS060-E-80913_-_View_of_Pakistan_and_Afghanistan_-_Pamir_-_Panj_Valley_-_Ishkashim_-_Hindu_Kush_-_Udren_Zom_-_Kohe_Shakawr_-_Koh-e_Keshni_Khan_-_Saraghrar_I_-_Languta-e_Barfi_-_Shah_Dhar_(cropped).jpg'),
          caption: {
            en: 'The Panj valley photographed from the International Space Station — the headstream winding between the Pamir and the Hindu Kush.',
            fa: 'درهٔ پنج از ایستگاه فضایی بین‌المللی عکس‌گرفته‌شده — شاخهٔ اصلی که میان پامیر و هندوکش می‌پیچد.',
            ps: 'د پنج دره له نړیوال فضايي تمځایه انځور شوې — اصلي څانګه چې د پامیر او هندوکش ترمنځ تاوېږي.',
          },
        },
      },
      {
        heading: { en: 'A border with three countries', fa: 'مرزی با سه کشور', ps: 'له درې هېوادونو سره پوله' },
        body: [
          {
            en: 'Along its upper course the river is Afghanistan’s whole northern frontier, facing Tajikistan, Uzbekistan and Turkmenistan across one water. Stand on its Afghan bank and three countries are in view.',
            fa: 'در مسیر بالایی‌اش، رود تمام مرز شمالی افغانستان است، رویارو با تاجیکستان، ازبکستان و ترکمنستان در فراسوی یک آب. بر کرانهٔ افغانش بایست و سه کشور در دید است.',
            ps: 'په خپل پورتني بهیر کې سیند د افغانستان ټوله شمالي پوله ده، د یوه اوبو په بله غاړه له تاجیکستان، ازبکستان او ترکمنستان سره مخامخ. پر افغان غاړه یې ودرېږه او درې هېوادونه په سترګو کې دي.',
          },
          {
            en: 'The Greeks and Romans called it the Oxus; the Arabs called it Jayḥūn. It has been famous since antiquity — yet the first relatively authentic map of it dates only to 1734.',
            fa: 'یونانیان و رومیان اوکسوسش خواندند؛ عربان جیحون. از روزگار باستان نام‌آور بوده — با این همه نخستین نقشهٔ به‌نسبت راستینش تنها به ۱۷۳۴ بازمی‌گردد.',
            ps: 'یونانیانو او رومیانو اوکسوس باله؛ عربانو جیحون. له لرغوني وخته نامتو دی — خو بیا هم لومړنۍ په نسبي توګه کره نقشه یې یوازې ۱۷۳۴ ته رسېږي.',
          },
        ],
      },
      {
        heading: { en: 'The sea it no longer reaches', fa: 'دریایی که دیگر بدان نمی‌رسد', ps: 'هغه سمندر چې نور ورته نه رسېږي' },
        body: [
          {
            en: 'For most of its history the river ended in the Aral Sea. From the 1950s, Soviet-era diversion for agriculture — the Karakum Canal’s main section was completed in the 1960s — took so much of its water that the sea shrank, and the river no longer reaches its historic terminus.',
            fa: 'در بیشتر تاریخش، رود در دریای آرال پایان می‌یافت. از دههٔ ۱۹۵۰، برگرداندن آب در روزگار شوروی برای کشاورزی — بخش اصلی کانال قراقوم در دههٔ ۱۹۶۰ به پایان رسید — چندان از آبش گرفت که دریا پس نشست، و رود دیگر به پایان تاریخی‌اش نمی‌رسد.',
            ps: 'د تاریخ په ډېره برخه کې سیند په ارال سمندرګي کې پای ته رسېده. له ۱۹۵۰ لسیزې، د شوروي دورې د اوبو اړونه د کرنې لپاره — د قراقوم کانال اصلي برخه په ۱۹۶۰ لسیزه کې بشپړه شوه — دومره اوبه ترې واخیستې چې سمندرګی ورو شو، او سیند نور خپل تاریخي پای ته نه رسېږي.',
          },
          {
            en: 'The river still lives by the mountains’ calendar: its flow swells from March into summer with snow and glacier melt, and in winter, ice jams can burst catastrophically. Its basin covers 465,500 square kilometres.',
            fa: 'رود هنوز بر تقویم کوهستان می‌زید: جریانش از مارس تا تابستان با آب‌شدن برف و یخچال می‌افزاید، و زمستان، بندهای یخ می‌توانند فاجعه‌بار بشکنند. حوضه‌اش ۴۶۵٬۵۰۰ کیلومتر مربع را می‌پوشاند.',
            ps: 'سیند لا هم د غرونو په جنتري ژوند کوي: بهیر یې له مارچه تر دوبي د واورې او یخچال په ویلې کېدو ډېرېږي، او په ژمي کې د یخ بندونه ناورین‌ناک ماتېدای شي. حوزه یې ۴۶۵٬۵۰۰ مربع کیلومتره پوښي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Amu Darya is formed by the confluence of the Vakhsh and the Panj; measured from the Panj’s Pamir sources it runs 2,540 km.', fa: 'آمودریا از پیوند وخْش و پنج ساخته می‌شود؛ سنجیده از سرچشمه‌های پنج در پامیر، ۲٬۵۴۰ کیلومتر می‌رود.', ps: 'امو دریا د وخْش او پنج له یوځای کېدو جوړېږي؛ د پنج له پامیري سرچینو شمېرل شوې، ۲٬۵۴۰ کیلومتره ځي.' },
        source: 'Encyclopaedia Britannica — “Amu Darya”',
      },
      {
        text: { en: 'Traditionally the Oxus of Greek and Roman times, and Jayḥūn to the Arabs; its first relatively authentic map dates to 1734.', fa: 'به سنت، اوکسوس روزگار یونان و روم، و جیحون نزد عربان؛ نخستین نقشهٔ به‌نسبت راستینش به ۱۷۳۴ بازمی‌گردد.', ps: 'په دود، د یونان او روم د وختونو اوکسوس، او عربانو ته جیحون؛ لومړنۍ په نسبي توګه کره نقشه یې ۱۷۳۴ ته رسېږي.' },
        source: 'Encyclopaedia Britannica — “Amu Darya”',
      },
      {
        text: { en: 'Diversion for agriculture from the 1950s contributed to the shrinking of the Aral Sea and ensured the river no longer reaches its historic terminus.', fa: 'برگرداندن آب برای کشاورزی از دههٔ ۱۹۵۰ به پس‌نشینی دریای آرال یاری کرد و چنین شد که رود دیگر به پایان تاریخی‌اش نمی‌رسد.', ps: 'له ۱۹۵۰ لسیزې د کرنې لپاره د اوبو اړونې د ارال سمندرګي په ورو کېدو کې مرسته وکړه او داسې شوه چې سیند نور خپل تاریخي پای ته نه رسېږي.' },
        source: 'Encyclopaedia Britannica — “Amu Darya”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Amu Darya', url: 'https://www.britannica.com/place/Amu-Darya' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Drainage', url: 'https://www.britannica.com/place/Afghanistan/Drainage' },
    ],
    credits: [
      'Hero photograph (the Panj river in its high valley): Benoît Vicart — CC0 — via Wikimedia Commons.',
      'Section photograph (the Panj valley from the International Space Station): NASA Johnson Space Center — public domain — via Wikimedia Commons.',
    ],
    related: ['the-oxus-treasure', 'the-greco-bactrian-kingdom', 'wakhan-kyrgyz'],
  },
  {
    slug: 'the-kabul-river',
    sections: [
      {
        heading: { en: 'A landlocked country’s escape', fa: 'گریزگاهی برای کشوری محصور در خشکی', ps: 'د وچ‌محصور هېواد وتون‌لار' },
        body: [
          {
            en: 'Practically the entire drainage system of Afghanistan is enclosed within the country — its rivers end in lakes, marshes and desert sand. Only the rivers of the east, draining some 83,000 square kilometres, reach the sea.',
            fa: 'به‌عملی‌تمام، سراسر سامانهٔ زهکشی افغانستان در درون کشور بسته است — رودهایش در دریاچه‌ها، مرداب‌ها و شن بیابان پایان می‌یابند. تنها رودهای خاور، که نزدیک به ۸۳٬۰۰۰ کیلومتر مربع را زهکشی می‌کنند، به دریا می‌رسند.',
            ps: 'په عملي توګه، د افغانستان ټول د اوبو وېش سیسټم په هېواد کې دننه بند دی — سیندونه یې په جهیلونو، جبو او د دښتې په شګو کې پای ته رسېږي. یوازې د ختیځ سیندونه، چې شاوخوا ۸۳٬۰۰۰ مربع کیلومتره اوبه کوي، سمندر ته رسېږي.',
          },
          {
            en: 'Chief among them is this one. Encyclopaedia Iranica calls the Kabul River the only Afghan river that flows, as a tributary of the Indus, into the sea.',
            fa: 'سرکردهٔ آنان همین است. دایرةالمعارف ایرانیکا رود کابل را تنها رود افغان می‌خواند که، چون شاخه‌ای از سند، به دریا می‌ریزد.',
            ps: 'د هغوی مشر همدا دی. د ایرانیکا پوهنغونډ د کابل سیند یوازینی افغان سیند بولي چې، د سند د څانګې په توګه، سمندر ته تویېږي.',
          },
        ],
      },
      {
        heading: { en: 'Fed by lions and snow', fa: 'پرورده از شیران و برف', ps: 'د زمریانو او واورې په اوبو' },
        body: [
          {
            en: 'The river rises on the Paghmān slopes and runs eastward past the capital that carries its name. On the way it is joined by the Panjshir — the valley of the Five Lions — and by the Ghorband, the Logar and the Kunar, each bringing mountain water down.',
            fa: 'رود از دامنه‌های پغمان برمی‌خیزد و به سوی خاور، از کنار پایتختی که نامش را دارد، می‌رود. در راه، پنجشیر — درهٔ پنج شیر — و غوربند، لوگر و کنر بدو می‌پیوندند، هر یک آب کوهستان را فرود آورده.',
            ps: 'سیند د پغمان له لمنو راپاڅېږي او ختیځ ته، د هغې پلازمېنې تر څنګ چې نوم یې لري، ځي. په لاره کې پنجشیر — د پنځو زمریانو دره — او غوربند، لوګر او کونړ ورسره یوځای کېږي، هر یو د غره اوبه راوړي.',
          },
          {
            en: 'How long is it? Published lengths conflict sharply, depending on what is counted as the river — a full system, or only the Afghan course. So this page prints no bare length: a number without its scope would be a small lie.',
            fa: 'درازی‌اش چقدر است؟ درازی‌های چاپ‌شده به‌تیزی ناسازگارند، بسته به این‌که چه چیز رود شمرده شود — سامانه‌ای کامل، یا تنها مسیر افغان. پس این صفحه هیچ عدد لختی چاپ نمی‌کند: عددی بی قلمروش دروغی کوچک خواهد بود.',
            ps: 'اوږدوالی یې څومره دی؟ چاپ شوي اوږدوالي په تېزۍ ناسازګار دي، په دې پورې اړه لري چې څه سیند وشمېرل شي — بشپړ سیسټم، یا یوازې افغان بهیر. نو دا پاڼه هېڅ تش شمېر نه چاپوي: له قلمرو پرته شمېر به کوچنی دروغ وي.',
          },
        ],
      },
      {
        heading: { en: 'Through the Safed Koh to Attock', fa: 'از میان سفیدکوه تا اتک', ps: 'د سپین غره له منځه تر اټکه' },
        body: [
          {
            en: 'Near Dakka the river turns, and breaks north of the Khyber Pass through the Safēd Kōh — the White Mountains — and enters Pakistan. It does not use the famous pass; it cuts its own way through the range beside it.',
            fa: 'نزدیک دکه رود می‌پیچد، و شمال گذر خیبر از میان سفیدکوه — کوهستان سفید — می‌شکافد و به پاکستان درمی‌آید. از گذر نام‌آور نمی‌گذرد؛ راه خودش را از میان رشته در کنارش می‌بُرد.',
            ps: 'ډکې ته نږدې سیند تاوېږي، او د خیبر کوتل شمال ته د سپین غره — سپینو غرونو — له منځه ماتېږي او پاکستان ته ننوځي. له نامتو کوتل نه تېرېږي؛ خپله لار د غره له منځه په څنګ کې پرې کوي.',
          },
          {
            en: 'West of Attock it joins the Indus — and so its water, alone among Afghan rivers, completes the journey to the Arabian Sea.',
            fa: 'باختر اتک به سند می‌پیوندد — و چنین آبش، تنها در میان رودهای افغان، سفر را تا دریای عرب به پایان می‌رساند.',
            ps: 'د اټک لویدیځ ته له سند سره یوځای کېږي — او داسې یې اوبه، یوازې د افغان سیندونو په منځ کې، تر عرب سمندره سفر بشپړوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Kabul River is the only Afghan river that flows, as a tributary of the Indus, into the sea.', fa: 'رود کابل تنها رود افغان است که، چون شاخه‌ای از سند، به دریا می‌ریزد.', ps: 'د کابل سیند یوازینی افغان سیند دی چې، د سند د څانګې په توګه، سمندر ته تویېږي.' },
        source: 'Encyclopaedia Iranica — “Kabul River”',
      },
      {
        text: { en: 'Practically all of Afghanistan’s drainage is enclosed; only the eastern rivers, draining about 83,000 sq km, reach the sea.', fa: 'به‌عملی‌تمام، همهٔ زهکشی افغانستان بسته است؛ تنها رودهای خاور، که نزدیک به ۸۳٬۰۰۰ کیلومتر مربع را زهکشی می‌کنند، به دریا می‌رسند.', ps: 'په عملي توګه، د افغانستان ټولې اوبه بندې دي؛ یوازې د ختیځ سیندونه، چې شاوخوا ۸۳٬۰۰۰ مربع کیلومتره اوبه کوي، سمندر ته رسېږي.' },
        source: 'Encyclopaedia Britannica — “Afghanistan: Drainage”',
      },
      {
        text: { en: 'Near Dakka the river breaks north of the Khyber Pass through the Safed Koh, and joins the Indus west of Attock.', fa: 'نزدیک دکه رود شمال گذر خیبر از میان سفیدکوه می‌شکافد، و باختر اتک به سند می‌پیوندد.', ps: 'ډکې ته نږدې سیند د خیبر کوتل شمال ته د سپین غره له منځه ماتېږي، او د اټک لویدیځ ته له سند سره یوځای کېږي.' },
        source: 'Encyclopaedia Iranica — “Kabul River”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Kabul River', url: 'https://www.iranicaonline.org/articles/kabul-river/' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Drainage', url: 'https://www.britannica.com/place/Afghanistan/Drainage' },
    ],
    credits: [
      'Hero photograph (the Kabul River flood-plain east of Kabul): philmofresh — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['panjshir-emeralds', 'the-other-ranges', 'the-hindu-kush-system'],
  },
  {
    slug: 'the-hari-rud',
    sections: [
      {
        heading: { en: 'Rising in the Koh-e Baba', fa: 'برخاسته از کوه بابا', ps: 'له کوه بابا راپاڅېدلی' },
        body: [
          {
            en: 'The Hari Rud rises on the western slopes of the rugged Selseleh-ye Kūh-e Bābā range in central Afghanistan, at a source elevation of about 2,750 metres, and flows west past Chaghcharān.',
            fa: 'هریرود بر دامنه‌های باختری رشتهٔ ناهموار سلسلهٔ کوه بابا در مرکز افغانستان، از سرچشمه‌ای در بلندای نزدیک به ۲٬۷۵۰ متر، برمی‌خیزد و به سوی باختر از کنار چغچران می‌گذرد.',
            ps: 'هریرود د افغانستان په منځ کې د کوه بابا د ناهموارې لړۍ پر لویدیځو لمنو، د شاوخوا ۲٬۷۵۰ مترو په لوړوالي سرچینه اخلي، او لویدیځ ته د چغچران تر څنګ تېرېږي.',
          },
          {
            en: 'It is the river of Ghor and Herat — but this page follows the water only; the province of Ghor has its own stories elsewhere in the library.',
            fa: 'رود غور و هرات است — اما این صفحه تنها آب را دنبال می‌کند؛ ولایت غور داستان‌های خودش را در جای دیگر کتابخانه دارد.',
            ps: 'دا د غور او هرات سیند دی — خو دا پاڼه یوازې اوبه څاري؛ د غور ولایت خپلې کیسې د کتابتون په بل ځای کې لري.',
          },
        ],
      },
      {
        heading: { en: 'The river that names a city', fa: 'رودی که شهری را نام می‌دهد', ps: 'هغه سیند چې ښار ته نوم ورکوي' },
        body: [
          {
            en: 'Flowing west, it passes the ancient city of Herāt — whence its name is derived — and spreads into the oasis, among the most productive farmland in Afghanistan.',
            fa: 'در جریان به سوی باختر، از کنار شهر باستانی هرات می‌گذرد — که نامش از آن گرفته شده — و در واحه پهن می‌شود، از بارورترین کشتزارهای افغانستان.',
            ps: 'لویدیځ ته په بهیر کې، د هرات له لرغوني ښاره تېرېږي — چې نوم یې ترې اخیستل شوی — او په واحه کې خپرېږي، د افغانستان له تر ټولو حاصلخېزو کرنیزو ځمکو څخه.',
          },
          {
            en: 'About 130 kilometres west of Herat it turns north, and for some 105 kilometres it forms the border between Afghanistan and Iran.',
            fa: 'نزدیک به ۱۳۰ کیلومتر باختر هرات، به سوی شمال می‌پیچد، و نزدیک به ۱۰۵ کیلومتر مرز میان افغانستان و ایران را می‌سازد.',
            ps: 'د هرات شاوخوا ۱۳۰ کیلومتره لویدیځ ته، شمال ته تاوېږي، او شاوخوا ۱۰۵ کیلومتره د افغانستان او ایران ترمنځ پوله جوړوي.',
          },
        ],
      },
      {
        heading: { en: 'Tejen, then nothing', fa: 'تجن، سپس هیچ', ps: 'تجن، بیا هېڅ' },
        body: [
          {
            en: 'Northward it becomes a border river a second time — now between Iran and Turkmenistan. A river that has marked two frontiers is already unusual; what it does next is rarer.',
            fa: 'به سوی شمال، بار دوم رود مرز می‌شود — این بار میان ایران و ترکمنستان. رودی که دو مرز را نشان کرده باشد خود کم‌نظیر است؛ آن‌چه پس از آن می‌کند نایاب‌تر است.',
            ps: 'شمال ته، دویم ځل پوله‌سیند کېږي — دا ځل د ایران او ترکمنستان ترمنځ. هغه سیند چې دوه پولې یې په نښه کړې وي پخپله کم‌ساری دی؛ هغه څه چې بیا کوي تر دې هم نایاب دي.',
          },
          {
            en: 'After crossing into Turkmenistan, where it is called the Tejen, the river disappears into the wastes of the Karakum Desert. Encyclopaedia Britannica gives its estimated length as 700 miles — about 1,100 kilometres — from the Koh-e Baba to the sand.',
            fa: 'پس از گذشتن به ترکمنستان، جایی که تجن نام دارد، رود در بیابان‌های دشت قراقوم ناپدید می‌شود. دایرةالمعارف بریتانیکا درازی برآوردی‌اش را ۷۰۰ مایل — نزدیک به ۱٬۱۰۰ کیلومتر — از کوه بابا تا شن می‌دهد.',
            ps: 'ترکمنستان ته له تېرېدو وروسته، چیرته چې تجن بلل کېږي، سیند د قراقوم دښتې په شګو کې ورکېږي. د بریتانیکا پوهنغونډ یې اټکلی اوږدوالی ۷۰۰ میله — شاوخوا ۱٬۱۰۰ کیلومتره — له کوه بابا تر شګو ورکوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Hari Rud rises on the western slopes of the Koh-e Baba range; its source stands at about 2,750 metres.', fa: 'هریرود بر دامنه‌های باختری رشتهٔ کوه بابا برمی‌خیزد؛ سرچشمه‌اش در نزدیک به ۲٬۷۵۰ متر می‌ایستد.', ps: 'هریرود د کوه بابا لړۍ پر لویدیځو لمنو راپاڅېږي؛ سرچینه یې شاوخوا ۲٬۷۵۰ متره لوړه ده.' },
        source: 'Encyclopaedia Britannica — “Harīrūd”; “Afghanistan: Drainage”',
      },
      {
        text: { en: 'It is a border river twice: first between Afghanistan and Iran, then between Iran and Turkmenistan.', fa: 'دو بار رود مرز است: نخست میان افغانستان و ایران، سپس میان ایران و ترکمنستان.', ps: 'دوه ځله پوله‌سیند دی: لومړی د افغانستان او ایران ترمنځ، بیا د ایران او ترکمنستان ترمنځ.' },
        source: 'Encyclopaedia Britannica — “Harīrūd”',
      },
      {
        text: { en: 'Under the name Tejen it disappears into the Karakum Desert; Britannica’s estimated length is about 1,100 km.', fa: 'با نام تجن در بیابان قراقوم ناپدید می‌شود؛ درازی برآوردی بریتانیکا نزدیک به ۱٬۱۰۰ کیلومتر است.', ps: 'د تجن په نوم د قراقوم په دښته کې ورکېږي؛ د بریتانیکا اټکلی اوږدوالی شاوخوا ۱٬۱۰۰ کیلومتره دی.' },
        source: 'Encyclopaedia Britannica — “Harīrūd”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Harīrūd', url: 'https://www.britannica.com/place/Harirud' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Drainage', url: 'https://www.britannica.com/place/Afghanistan/Drainage' },
    ],
    credits: [
      'Hero photograph (the Hari Rud from a bridge near Herat): Sven Dirks — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['the-murghab', 'the-other-ranges', 'the-helmand'],
  },
  {
    slug: 'the-murghab',
    sections: [
      {
        heading: { en: 'A plateau among three ranges', fa: 'فلاتی میان سه رشته', ps: 'د درې لړیو ترمنځ هسکه' },
        body: [
          {
            en: 'The Murghab rises in northwestern Afghanistan, among the chains of the Paropamisus, Gharjistan and Band-i Turkestan, at an origin some 2,600 metres up. A basin survey of Central Asia (CAREC, 2019) records that it is fed mainly by snow and rain in its Afghan upper catchment.',
            fa: 'مرغاب در شمال‌غرب افغانستان، میان زنجیره‌های پاروپامیسوس، غرجستان و بند ترکستان، از سرچشمه‌ای نزدیک به ۲٬۶۰۰ متر برمی‌خیزد. بررسی حوضه‌های آسیای مرکزی (CAREC، ۲۰۱۹) ثبت می‌کند که بیشتر از برف و باران در آبگیر بالایی افغانش خوراک می‌گیرد.',
            ps: 'مرغاب د افغانستان په شمال لویدیځ کې، د پاروپامیسوس، غرجستان او بند ترکستان د لړیو په منځ کې، له شاوخوا ۲٬۶۰۰ متره لوړې سرچینې راپاڅېږي. د منځنۍ اسیا د حوزو یوه سروې (CAREC، ۲۰۱۹) ثبتوي چې تر ډېره په خپل افغان پورتني اوبګیر کې له واورې او بارانه خواړه اخلي.',
          },
          {
            en: 'Its upper valley is a gorge — narrow, steep, in places less than a kilometre wide — before the river opens toward the plains of Badghis.',
            fa: 'درهٔ بالایی‌اش تنگه‌ای است — باریک، پرشیب، جاهایی کمتر از یک کیلومتر پهنا — پیش از آن‌که رود به سوی دشت‌های بادغیس گشوده شود.',
            ps: 'پورتنۍ دره یې تنګی دی — تنګ، ولاړ، ځایونه له یوه کیلومتره هم لږ پراخ — مخکې له دې چې سیند د بادغیس دښتو ته پرانستل شي.',
          },
        ],
      },
      {
        heading: { en: 'Bala Murghab and the border', fa: 'بالامرغاب و مرز', ps: 'بالامرغاب او پوله' },
        body: [
          {
            en: 'It flows west, then north, past Bala Morghāb — the town that shares its name — where a stone bridge carries the road over the brown water.',
            fa: 'به سوی باختر می‌رود، سپس شمال، از کنار بالامرغاب گذشته — شهرکی که نامش را شریک است — جایی که پلی سنگی راه را بر آب گل‌آلود می‌گذراند.',
            ps: 'لویدیځ ته ځي، بیا شمال ته، د بالامرغاب تر څنګ — هغه ښارګوټی چې نوم یې شریک دی — چیرته چې یو ډبرین پل لار پر خړو اوبو اړوي.',
          },
          {
            en: 'For 16 kilometres (10 miles) the river itself is the Afghan–Turkmen border, and on the way it is joined by the Kushk river.',
            fa: 'برای ۱۶ کیلومتر (۱۰ مایل) خود رود مرز افغانستان و ترکمنستان است، و در راه رود کشک بدو می‌پیوندد.',
            ps: 'د ۱۶ کیلومترو (۱۰ میلو) لپاره خپله سیند د افغانستان او ترکمنستان پوله دی، او په لاره کې د کشک سیند ورسره یوځای کېږي.',
          },
        ],
      },
      {
        heading: { en: 'The oasis of Mary', fa: 'واحهٔ مرو', ps: 'د مرو واحه' },
        body: [
          {
            en: 'North of Mary, in the Karakum, the Murghab mingles with the Karakum Canal — a diversion of the Amu Darya — and disappears into the desert: one Afghan river absorbed by another river’s stolen water.',
            fa: 'شمال مرو، در قراقوم، مرغاب با کانال قراقوم درمی‌آمیزد — برگردانی از آمودریا — و در بیابان ناپدید می‌شود: رودی افغان که در آب دزدیدهٔ رودی دیگر جذب شده.',
            ps: 'د مرو شمال ته، په قراقوم کې، مرغاب د قراقوم له کانال سره ګډېږي — د امو دریا یوه اړونه — او په دښته کې ورکېږي: یو افغان سیند چې د بل سیند په غلا شوو اوبو کې جذب شو.',
          },
          {
            en: 'How long is it? The sources divide, and both are printed: “some 600 miles (970 km)” in Encyclopaedia Britannica; a total length of 850 km in the CAREC basin survey, 350 of them in Turkmenistan, draining 48,700 square kilometres. And a warning the map demands: a different Murghab river flows in the Pamirs, in the Bartang system. This is not that river.',
            fa: 'درازی‌اش چقدر است؟ منابع دو دسته‌اند، و هر دو چاپ می‌شوند: «نزدیک به ۶۰۰ مایل (۹۷۰ کیلومتر)» در دایرةالمعارف بریتانیکا؛ درازی کلی ۸۵۰ کیلومتر در بررسی حوضهٔ CAREC، ۳۵۰ از آن در ترکمنستان، با زهکشی ۴۸٬۷۰۰ کیلومتر مربع. و هشداری که نقشه می‌طلبد: رود مرغاب دیگری در پامیر، در سامانهٔ برتنگ، جاری است. این آن رود نیست.',
            ps: 'اوږدوالی یې څومره دی؟ سرچینې وېشل شوې دي، او دواړه چاپېږي: «شاوخوا ۶۰۰ میله (۹۷۰ کیلومتره)» د بریتانیکا په پوهنغونډ کې؛ ټول اوږدوالی ۸۵۰ کیلومتره د CAREC حوزې په سروې کې، ۳۵۰ یې په ترکمنستان کې، له ۴۸٬۷۰۰ مربع کیلومترو اوبو سره. او یو خبرداری چې نقشه یې غواړي: بل مرغاب سیند په پامیر کې، د برتنګ په سیسټم کې، بهېږي. دا هغه سیند نه دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Murghab’s length prints as an attributed range: about 850 km (CAREC basin survey, 2019) to some 970 km (Encyclopaedia Britannica).', fa: 'درازی مرغاب چون بازه‌ای نسبت‌داده چاپ می‌شود: نزدیک به ۸۵۰ کیلومتر (بررسی حوضهٔ CAREC، ۲۰۱۹) تا نزدیک به ۹۷۰ کیلومتر (دایرةالمعارف بریتانیکا).', ps: 'د مرغاب اوږدوالی د نسبت ورکړل شوې بازې په توګه چاپېږي: شاوخوا ۸۵۰ کیلومتره (د CAREC حوزې سروې، ۲۰۱۹) تر شاوخوا ۹۷۰ کیلومترو (د بریتانیکا پوهنغونډ).' },
        source: 'Encyclopaedia Britannica — “Morghāb River”; CAREC — Climate & Hydrology of Central Asian Basins (2019)',
      },
      {
        text: { en: 'It forms the Afghan–Turkmen border for 16 km and is joined by the Kushk before vanishing into the Karakum north of Mary.', fa: '۱۶ کیلومتر مرز افغانستان و ترکمنستان را می‌سازد و کشک بدو می‌پیوندد، پیش از آن‌که شمال مرو در قراقوم ناپدید شود.', ps: '۱۶ کیلومتره د افغانستان او ترکمنستان پوله جوړوي او کشک ورسره یوځای کېږي، مخکې له دې چې د مرو شمال ته په قراقوم کې ورک شي.' },
        source: 'Encyclopaedia Britannica — “Morghāb River”',
      },
      {
        text: { en: 'It rises at about 2,600 metres, fed mainly by snow and rain in its Afghan upper catchment.', fa: 'نزدیک به ۲٬۶۰۰ متر برمی‌خیزد، بیشتر از برف و باران در آبگیر بالایی افغانش خوراک‌گیر.', ps: 'شاوخوا ۲٬۶۰۰ متره راپاڅېږي، تر ډېره په خپل افغان پورتني اوبګیر کې له واورې او بارانه خواړه اخلي.' },
        source: 'CAREC — Climate & Hydrology of Central Asian Basins (2019)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Morghāb River', url: 'https://www.britannica.com/place/Morghab-River' },
      { label: 'CAREC — Climate & Hydrology of Central Asian Basins (2019)', url: 'https://zoinet.org/wp-content/uploads/2018/01/Climate-Hydrology-CA-Final-WEB.pdf' },
    ],
    credits: [
      'Hero photograph (the stone bridge over the Murghab at Bala Murghab): František Řiháček — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['the-hari-rud', 'badghis-pistachios', 'the-amu-darya'],
  },
  {
    slug: 'the-hindu-kush-system',
    sections: [
      {
        heading: { en: 'Five hundred miles of stone', fa: 'پانصد مایل سنگ', ps: 'پنځه سوه میله ډبره' },
        body: [
          {
            en: 'The Hindu Kush runs some 500 miles — about 800 kilometres — across the country, and as much as 150 miles (240 km) wide. Encyclopaedia Britannica calls it one of the great watersheds of Central Asia: it divides the valley of the Amu Darya to the north from the Indus River valley to the south.',
            fa: 'هندوکش نزدیک به ۵۰۰ مایل — نزدیک به ۸۰۰ کیلومتر — در سراسر کشور می‌دود، و تا ۱۵۰ مایل (۲۴۰ کیلومتر) پهنا دارد. دایرةالمعارف بریتانیکا آن را از آب‌پخشان‌های بزرگ آسیای مرکزی می‌خواند: درهٔ آمودریا را در شمال از درهٔ رود سند در جنوب جدا می‌کند.',
            ps: 'هندوکش شاوخوا ۵۰۰ میله — شاوخوا ۸۰۰ کیلومتره — په ټول هېواد کې غځېږي، او تر ۱۵۰ میلو (۲۴۰ کیلومترو) پراخ دی. د بریتانیکا پوهنغونډ یې د منځنۍ اسیا له لویو اوبوېشونکو څخه بولي: د امو دریا دره په شمال کې د سند سیند له درې په سویل کې بېلوي.',
          },
          {
            en: 'Every river in this library is decided here. Water that falls on the northern slopes runs to the Amu Darya; water on the southern slopes runs to the Indus — or dies trying, in the enclosed basins between.',
            fa: 'هر رود در این کتابخانه این‌جا تعیین می‌شود. آبی که بر دامنه‌های شمالی می‌بارد به سوی آمودریا می‌رود؛ آب دامنه‌های جنوبی به سوی سند — یا در کوشش، در حوضه‌های بستهٔ میان راه می‌میرد.',
            ps: 'په دې کتابتون کې هر سیند دلته ټاکل کېږي. هغه اوبه چې پر شمالي لمنو ورېږي امو دریا ته ځي؛ د سویلي لمنو اوبه سند ته — یا په هڅه کې، په منځ کې په تړلو حوزو کې مري.',
          },
        ],
        image: {
          src: worldMedia('the-hindu-kush-system/s1.webp'),
          credit: P('Obakeneko', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Hindu_Kush_Range_in_Afghanistan.jpg'),
          caption: {
            en: 'The Hindu Kush from the air — ridge after ridge of dry stone running to the horizon.',
            fa: 'هندوکش از هوا — رشته بر رشته سنگ خشک تا افق دویده.',
            ps: 'هندوکش له هوا — ډبرینې لړۍ پر لړۍ تر افقه غځېدلې.',
          },
        },
      },
      {
        heading: { en: 'Two dozen giants', fa: 'دو دوجین غول', ps: 'دوه درجن دیوان' },
        body: [
          {
            en: 'Within a space of about 100 miles (160 km) in its eastern reaches stand roughly two dozen summits of more than 7,000 metres. The range falls into three sections — eastern, central, and western, the western being the Bābā Mountains.',
            fa: 'در فضایی نزدیک به ۱۰۰ مایل (۱۶۰ کیلومتر) در بخش خاوری‌اش، نزدیک به دو دوجین قلهٔ بیش از ۷٬۰۰۰ متر می‌ایستند. رشته به سه بخش می‌افتد — خاوری، مرکزی، و باختری، که باختری کوهستان بابا است.',
            ps: 'په ختیځو برخو کې یې د شاوخوا ۱۰۰ میلو (۱۶۰ کیلومترو) په فضا کې شاوخوا دوه درجن څوکې له ۷٬۰۰۰ مترو لوړې ولاړې دي. لړۍ په درې برخو وېشل کېږي — ختیځه، منځنۍ، او لویدیځه، چې لویدیځه یې بابا غرونه دي.',
          },
          {
            en: 'Its highest peak, Tirich Mir at 7,690 metres, stands on the Pakistan side of the line — this page does not borrow it. The range’s high pastures and crags hold Siberian ibex, markhor, Marco Polo sheep and urial, and its eastern and central spurs carry forests of deodar cedar and blue pine.',
            fa: 'بلندترین قله‌اش، تیرچ میر با ۷٬۶۹۰ متر، در سوی پاکستانی خط می‌ایستد — این صفحه آن را وام نمی‌گیرد. چراگاه‌های بلند و صخره‌های رشته بز کوهی سیبری، مارخور، گوسفند مارکوپولو و اوریال را نگه می‌دارند، و شاخه‌های خاوری و مرکزی‌اش جنگل‌های سدر دیودار و کاج آبی دارند.',
            ps: 'تر ټولو لوړه څوکه یې، تیرچ میر په ۷٬۶۹۰ متره، د کرښې په پاکستاني اړخ ولاړه ده — دا پاڼه یې پور نه اخلي. د لړۍ لوړ څړځایونه او ډبرې سیبریايي ایبکس، مارخور، مارکوپولو پسونه او اوریال ساتي، او ختیځې او منځنۍ څانګې یې د دیودار سدر او آبي صنوبر ځنګلونه لري.',
          },
        ],
      },
      {
        heading: { en: 'The passes of conquerors', fa: 'گذرهای فاتحان', ps: 'د فاتحانو کوتلونه' },
        body: [
          {
            en: 'Alexander, Genghis Khan, Timur and Bābur all came through its passes. The range was a buffer between empires, rarely a frontier itself — a wall everyone had to cross and no one could hold.',
            fa: 'اسکندر، چنگیز خان، تیمور و بابر همه از گذرهایش آمدند. رشته میان امپراتوری‌ها حایل بود، به‌ندرت خود مرز — دیواری که همه باید از آن می‌گذشتند و هیچ‌کس نمی‌توانست نگهش دارد.',
            ps: 'سکندر، چنګیز خان، تیمور او بابر ټول د دې له کوتلونو راغلل. لړۍ د امپراتوریو ترمنځ حایل وه، په ندرت خپله پوله — یو دیوال چې هر څوک باید ترې تېر شوی وای او هېڅوک یې نه شو ساتلای.',
          },
          {
            en: 'The name itself is old: the earliest known usage of “Hindu Kush” occurs on a map published about 1000 CE — a thousand years of travellers naming the same wall.',
            fa: 'خود نام کهن است: کهن‌ترین کاربرد شناخته‌شدهٔ «هندوکش» بر نقشه‌ای است که نزدیک به سال ۱۰۰۰ میلادی چاپ شد — هزار سال مسافران که همان دیوار را نام می‌دهند.',
            ps: 'نوم خپله زوړ دی: د «هندوکش» تر ټولو پخوانی پېژندل شوی کارول پر هغه نقشه دي چې شاوخوا ۱۰۰۰ میلادي کې خپره شوه — زر کاله مسافرین چې هماغه دیوال نوموي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Hindu Kush runs about 800 km long and up to 240 km wide, dividing the Amu Darya valley from the Indus valley.', fa: 'هندوکش نزدیک به ۸۰۰ کیلومتر دراز و تا ۲۴۰ کیلومتر پهن است، درهٔ آمودریا را از درهٔ سند جدا کرده.', ps: 'هندوکش شاوخوا ۸۰۰ کیلومتره اوږد او تر ۲۴۰ کیلومترو پراخ دی، د امو دریا دره د سند له درې بېلوي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
      {
        text: { en: 'Within about 160 km of its eastern reaches stand roughly two dozen summits above 7,000 metres.', fa: 'در نزدیک به ۱۶۰ کیلومتر از بخش خاوری‌اش، نزدیک به دو دوجین قلهٔ بالای ۷٬۰۰۰ متر می‌ایستند.', ps: 'د ختیځو برخو په شاوخوا ۱۶۰ کیلومترو کې یې شاوخوا دوه درجن څوکې له ۷٬۰۰۰ مترو لوړې ولاړې دي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
      {
        text: { en: 'The earliest known use of the name Hindu Kush occurs on a map published about 1000 CE.', fa: 'کهن‌ترین کاربرد شناخته‌شدهٔ نام هندوکش بر نقشه‌ای است که نزدیک به سال ۱۰۰۰ میلادی چاپ شد.', ps: 'د هندوکش نوم تر ټولو پخوانی پېژندل شوی کارول پر هغه نقشه دی چې شاوخوا ۱۰۰۰ میلادي کې خپره شوه.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hindu Kush', url: 'https://www.britannica.com/place/Hindu-Kush' },
    ],
    credits: [
      'Hero image (the Hindu Kush in snow, satellite view by NASA’s MODIS): Jeff Schmaltz, MODIS Land Rapid Response Team, NASA GSFC — public domain — via Wikimedia Commons.',
      'Section photograph (the range from the air): Obakeneko — CC BY 3.0 — via Wikimedia Commons.',
    ],
    related: ['noshaq', 'band-e-amir', 'the-other-ranges'],
  },
  {
    slug: 'the-other-ranges',
    sections: [
      {
        heading: { en: 'The Baba Mountains', fa: 'کوهستان بابا', ps: 'بابا غرونه' },
        body: [
          {
            en: 'Westward, the Hindu Kush changes its name: its western section is also known as the Bābā Mountains, the Kūh-e Bābā. Two of this library’s rivers are born there — the Helmand and the Hari Rud both rise in the Baba range.',
            fa: 'به سوی باختر، هندوکش نامش را دگر می‌کند: بخش باختری‌اش کوهستان بابا، کوه بابا، نیز شناخته می‌شود. دو رود این کتابخانه آن‌جا زاده می‌شوند — هلمند و هریرود هر دو در رشتهٔ بابا سرچشمه می‌گیرند.',
            ps: 'لویدیځ ته، هندوکش خپل نوم بدلوي: لویدیځه برخه یې بابا غرونه، کوه بابا، هم پېژندل کېږي. د دې کتابتون دوه سیندونه هلته زېږېږي — هلمند او هریرود دواړه په بابا لړۍ کې سرچینه اخلي.',
          },
          {
            en: 'Beyond them the system declines into hills toward Herat. The Shebar Pass road crosses the range at 9,800 feet — 2,987 metres — the low door between the centre and the north.',
            fa: 'فراتر از آنان، سامانه به سوی هرات در تپه‌ها فرو می‌نشیند. راه گذر شیبر در ۹٬۸۰۰ پا — ۲٬۹۸۷ متر — از رشته می‌گذرد، درگاه فرود میان مرکز و شمال.',
            ps: 'له هغوی اخوا، سیسټم د هرات پر لور په غونډیو کې ښکته کېږي. د شېبر کوتل لار په ۹٬۸۰۰ پښو — ۲٬۹۸۷ متره — له لړۍ تېرېږي، د منځ او شمال ترمنځ ټیټه دروازه.',
          },
        ],
        image: {
          src: worldMedia('the-other-ranges/s1.webp'),
          credit: P('Hamid Reza Rahmani', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kohi_Baba.jpg'),
          caption: {
            en: 'The jagged crest of the Koh-e Baba — the western Hindu Kush under a summer sky.',
            fa: 'ستیغ دندانه‌دار کوه بابا — هندوکش باختری زیر آسمانی تابستانی.',
            ps: 'د کوه بابا غاښ‌لرونکی ستیغ — لویدیځ هندوکش د اوړي تر اسمان لاندې.',
          },
        },
      },
      {
        heading: { en: 'Spin Ghar, the White Mountains', fa: 'سپین‌غر، کوهستان سفید', ps: 'سپین غر، سپین غرونه' },
        body: [
          {
            en: 'In the east, the range the Pashto speakers call Spin Ghar and Persian speakers Safed Koh — both names mean the White Mountains — carries the border on its crest, south of the Dorāh Pass.',
            fa: 'در خاور، رشته‌ای که پشتوزبانان سپین‌غر و فارسی‌زبانان سفیدکوهش می‌خوانند — هر دو نام یعنی کوهستان سفید — مرز را بر ستیغش، جنوب گذر دوراه، حمل می‌کند.',
            ps: 'په ختیځ کې، هغه لړۍ چې پښتانه یې سپین غر او پارسي ویونکي یې سپین کوه بولي — دواړه نومونه سپین غرونه مانا لري — پوله پر خپل ستیغ، د دوراه کوتل سویل ته، وړي.',
          },
          {
            en: 'And here is the correction every school map invites: the Khyber Pass is cut through the Spin Ghar, not through the Hindu Kush. The famous pass belongs to the white range.',
            fa: 'و این‌جا اصلاحی است که هر نقشهٔ مدرسه‌ای می‌طلبد: گذر خیبر از میان سپین‌غر بریده شده، نه از میان هندوکش. گذر نام‌آور از آنِ رشتهٔ سفید است.',
            ps: 'او دلته هغه سمون دی چې هر ښوونځي نقشه یې غواړي: د خیبر کوتل د سپین غره له منځه پرې شوی، نه د هندوکش. نامتو کوتل د سپینې لړۍ دی.',
          },
        ],
      },
      {
        heading: { en: 'The Pamir knot', fa: 'گره پامیر', ps: 'د پامیر غوټه' },
        body: [
          {
            en: 'Far to the east, the Hindu Kush buttresses the Pamir range near the point where the borders of China, Pakistani-administered Kashmir and Afghanistan meet — the knot where three of Asia’s great ranges tie together.',
            fa: 'دور در خاور، هندوکش رشتهٔ پامیر را نزدیک نقطه‌ای تکیه می‌دهد که مرزهای چین، کشمیر زیر ادارهٔ پاکستان و افغانستان به هم می‌رسند — گرهی که سه رشتهٔ بزرگ آسیا در آن به هم گره می‌خورند.',
            ps: 'لرې ختیځ ته، هندوکش د پامیر لړۍ ته نږدې هغه ټکي ته ډډه ورکوي چې د چین، د پاکستان تر ادارې لاندې کشمیر او افغانستان پولې سره یوځای کېږي — هغه غوټه چې د اسیا درې لویې لړۍ په کې سره تړل کېږي.',
          },
          {
            en: 'Every range in this story is introduced by the river it feeds: Baba by the Helmand, Spin Ghar by the Kabul River that breaks through it, the Pamirs by the Panj. In this country, the mountains are read by their water.',
            fa: 'هر رشته در این داستان با رودی که می‌پرورد معرفی می‌شود: بابا با هلمند، سپین‌غر با رود کابل که از میانش می‌شکافد، پامیر با پنج. در این کشور، کوهستان را با آبش می‌خوانند.',
            ps: 'په دې کیسه کې هره لړۍ د هغه سیند په واسطه معرفي کېږي چې خړوبوي یې: بابا په هلمند، سپین غر د کابل په سیند چې له منځه یې ماتېږي، پامیر په پنج. په دې هېواد کې، غرونه په اوبو لوستل کېږي.',
          },
        ],
        image: {
          src: worldMedia('the-other-ranges/s2.webp'),
          credit: P('Crimefighter123', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pamir_Mountains_near_Wakhjir_Pass.jpg'),
          caption: {
            en: 'The Pamirs near the Wakhjir Pass, at the corridor’s far end — snow peaks over a high, empty plain.',
            fa: 'پامیر نزدیک گذر واخجیر، در پایان دور کریدور — قله‌های برفی بر فراز دشتی بلند و خالی.',
            ps: 'د واخجیر کوتل ته نږدې پامیر، د دهلیز په لرې پای کې — واورینې څوکې پر لوړه، تشه دښته.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The western Hindu Kush is also known as the Bābā Mountains; both the Helmand and the Hari Rud rise there.', fa: 'هندوکش باختری کوهستان بابا نیز شناخته می‌شود؛ هلمند و هریرود هر دو آن‌جا سرچشمه می‌گیرند.', ps: 'لویدیځ هندوکش بابا غرونه هم پېژندل کېږي؛ هلمند او هریرود دواړه هلته سرچینه اخلي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”; “Helmand River”; “Harīrūd”',
      },
      {
        text: { en: 'The Khyber Pass is cut through the Spin Ghar, not through the Hindu Kush.', fa: 'گذر خیبر از میان سپین‌غر بریده شده، نه از میان هندوکش.', ps: 'د خیبر کوتل د سپین غره له منځه پرې شوی، نه د هندوکش.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
      {
        text: { en: 'The Shebar Pass crosses the western range at 2,987 metres (9,800 feet).', fa: 'گذر شیبر در ۲٬۹۸۷ متر (۹٬۸۰۰ پا) از رشتهٔ باختری می‌گذرد.', ps: 'د شېبر کوتل په ۲٬۹۸۷ متره (۹٬۸۰۰ پښې) له لویدیځې لړۍ تېرېږي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hindu Kush', url: 'https://www.britannica.com/place/Hindu-Kush' },
    ],
    credits: [
      'Hero photograph (Spin Ghar under snow): Jon Rasmussen, U.S. Navy — public domain — via Wikimedia Commons.',
      'Section photograph (the Koh-e Baba crest): Hamid Reza Rahmani — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (the Pamirs near Wakhjir Pass): Crimefighter123 — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['the-hindu-kush-system', 'the-helmand', 'the-hari-rud'],
  },
  {
    slug: 'the-hamun-lakes',
    sections: [
      {
        heading: { en: 'Three sibling lakes', fa: 'سه دریاچهٔ هم‌خون', ps: 'درې وروڼه جهیلونه' },
        body: [
          {
            en: 'At the end of the Helmand, the water spreads into three sibling lakes: Hamun-e Puzak, lying mostly in Afghanistan; Hamun-e Saberi, shared; and Hamun-e Helmand, in Iran — one wetland complex in a closed basin, filled in a chain, Puzak first, then Saberi, then Helmand.',
            fa: 'در پایان هلمند، آب در سه دریاچهٔ هم‌خون پهن می‌شود: هامون پوزک، که بیشترش در افغانستان است؛ هامون صابری، مشترک؛ و هامون هلمند، در ایران — یک مجموعهٔ مردابی در حوضه‌ای بسته، پرشده در زنجیره‌ای، نخست پوزک، سپس صابری، سپس هلمند.',
            ps: 'د هلمند په پای کې اوبه په درې وروڼو جهیلونو کې خپرېږي: هامون پوزک، چې ډېره برخه یې په افغانستان کې ده؛ هامون صابري، ګډ؛ او هامون هلمند، په ایران کې — په یوه تړلې حوزه کې یو جبېز کمپلکس، په زنځیر ډکېږي، لومړی پوزک، بیا صابري، بیا هلمند.',
          },
          {
            en: 'At peak flooding the whole complex can cover over 200,000 hectares. Around the lakes stand thickets of reed and rush three to five metres high, which local people use as fodder, building material, mats and fuel — and the rushes are worked into boats.',
            fa: 'در اوج سیلاب، سراسر مجموعه می‌تواند بیش از ۲۰۰٬۰۰۰ هکتار را بپوشاند. پیرامون دریاچه‌ها بیشه‌های نی و جگن سه تا پنج متر بلند می‌ایستند، که مردم محل چون علوفه، مصالح ساختمان، حصیر و سوخت به کار می‌برند — و از جگن‌ها قایق ساخته می‌شود.',
            ps: 'د سیلاب په اوج کې ټول کمپلکس له ۲۰۰٬۰۰۰ هکتارو ډېر پوښلای شي. د جهیلونو په شاوخوا کې د نی او لوخو بوټي درې تر پنځو مترو لوړ ولاړ دي، چې ځایی خلک یې د واښو، ودانیزو توکو، بوریو او سون په توګه کاروي — او له لوخو کښتۍ جوړېږي.',
          },
        ],
      },
      {
        heading: { en: 'A Ramsar site — on the Iranian side', fa: 'سایتی رامسری — در سوی ایران', ps: 'یو رامسر سایټ — د ایران پر اړخ' },
        body: [
          {
            en: 'On 23 June 1975, Hamun-e-Saberi & Hamun-e-Helmand were designated a Ramsar site — no. 42, 50,000 hectares. Read the listing honestly: the country of listing is Iran. A second site, no. 44, covers the Iranian portion of Hamun-e-Puzak’s south end — a lake whose majority lies in Afghanistan. The designations are Iran’s, for a shared wetland; Afghanistan is not the listing party, and this page does not borrow the title.',
            fa: 'در ۲۳ ژوئن ۱۹۷۵، هامون صابری و هامون هلمند سایت رامسر نام گرفتند — شمارهٔ ۴۲، ۵۰٬۰۰۰ هکتار. فهرست را صادقانه بخوان: کشور فهرست‌کننده ایران است. سایت دومی، شمارهٔ ۴۴، بخش ایرانی پایان جنوبی هامون پوزک را می‌پوشاند — دریاچه‌ای که بیشترش در افغانستان است. نام‌گذاری‌ها از آن ایران‌اند، برای مردابی مشترک؛ افغانستان طرف فهرست‌کننده نیست، و این صفحه آن عنوان را وام نمی‌گیرد.',
            ps: 'د ۱۹۷۵ د جون په ۲۳مه، هامون صابري او هامون هلمند د رامسر سایټ ونومول شول — ۴۲ شمېره، ۵۰٬۰۰۰ هکتاره. نوملړ په رښتیا ولوله: نوملړ کوونکی هېواد ایران دی. دویم سایټ، ۴۴ شمېره، د هامون پوزک د سویلي پای ایرانۍ برخه پوښي — هغه جهیل چې ډېره برخه یې په افغانستان کې ده. نومونې د ایران دي، د ګډې جبې لپاره؛ افغانستان نوملړ کوونکی اړخ نه دی، او دا پاڼه هغه لقب پور نه اخلي.',
          },
          {
            en: 'In 1990 the site was added to the Montreux Record — the register of wetlands in trouble — because, in the Ramsar service’s own words, water levels were critically affected by drought and by “dam construction and water diversion schemes on the Helmand River in Afghanistan”. The listing names the upstream works plainly.',
            fa: 'در ۱۹۹۰ سایت به سند مونترو افزوده شد — فهرست مرداب‌های در خطر — چون، به سخن خود خدمات رامسر، سطح آب به‌گونهٔ بحرانی از خشکسالی و از «ساختن سدها و طرح‌های برگرداندن آب بر رود هلمند در افغانستان» اثر پذیرفته بود. فهرست کارهای بالادست را آشکارا نام می‌برد.',
            ps: 'په ۱۹۹۰ کې سایټ د مونترو په سند کې ورګډ شو — د خطر کې جبېو نوملړ — ځکه چې، د رامسر خدماتو په خپلو ټکو، د اوبو کچه په بحراني توګه له وچکالۍ او «په افغانستان کې د هلمند پر سیند د بندونو جوړولو او د اوبو اړولو طرحو» اغېزمنه شوې وه. نوملړ پورتني کارونه په ښکاره نوموي.',
          },
        ],
        image: {
          src: worldMedia('the-hamun-lakes/s1.webp'),
          credit: P('Solmaz Daryani', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Hamun_Wetlands_Iran_Afghanistan_border.jpg'),
          caption: {
            en: 'The Hamun gone dry — a donkey crosses the white lake bed on the Iran–Afghanistan border.',
            fa: 'هامون خشک‌شده — خری از بستر سفید دریاچه بر مرز ایران و افغانستان می‌گذرد.',
            ps: 'وچ شوی هامون — یو خر د ایران او افغانستان پر پوله د جهیل له سپینې تلې تېرېږي.',
          },
        },
      },
      {
        heading: { en: 'When the lakes dried', fa: 'آن‌گاه که دریاچه‌ها خشکیدند', ps: 'کله چې جهیلونه وچ شول' },
        body: [
          {
            en: 'Between 1999 and 2001, in one of the worst droughts ever witnessed in Central Asia, the Hamun all but disappeared. NASA’s Earth Observatory records the lakebed dry for long stretches again in 2001, 2002, 2004, 2018, 2021 and 2022 — the sea that comes and goes, going.',
            fa: 'میان ۱۹۹۹ و ۲۰۰۱، در یکی از بدترین خشکسالی‌هایی که آسیای مرکزی هرگز دیده، هامون تقریباً ناپدید شد. رصدخانهٔ زمین ناسا بستر دریاچه را در ۲۰۰۱، ۲۰۰۲، ۲۰۰۴، ۲۰۱۸، ۲۰۲۱ و ۲۰۲۲ نیز در بازه‌های دراز خشک ثبت می‌کند — دریایی که می‌آید و می‌رود، در رفتن.',
            ps: 'د ۱۹۹۹ او ۲۰۰۱ ترمنځ، په یوه تر ټولو بده وچکالۍ کې چې منځنۍ اسیا یې هېڅکله لیدلې، هامون نږدې ورک شو. د ناسا ځمکې څارنه د جهیل تله په ۲۰۰۱، ۲۰۰۲، ۲۰۰۴، ۲۰۱۸، ۲۰۲۱ او ۲۰۲۲ کې هم په اوږدو بازو کې وچه ثبتوي — هغه سمندرګی چې راځي او ځي، په تلو کې.',
          },
          {
            en: 'A dry Hamun does not stay quiet. Its bed of fine silt becomes a source of the dust that the Wind of 120 Days lifts and carries across the whole region — the lakes and the desert wind are one story, told in two places in this library.',
            fa: 'هامون خشک آرام نمی‌ماند. بسترش از لای نرم سرچشمهٔ غباری می‌شود که باد ۱۲۰ روزه برمی‌دارد و در سراسر منطقه می‌برد — دریاچه‌ها و باد بیابان یک داستان‌اند، در دو جای این کتابخانه گفته‌شده.',
            ps: 'وچ هامون ارام نه پاتې کېږي. تله یې له نرۍ خټې د هغې دوړې سرچینه کېږي چې د ۱۲۰ ورځو باد یې پورته کوي او په ټوله سیمه کې یې وړي — جهیلونه او د دښتې باد یوه کیسه ده، د دې کتابتون په دوو ځایونو کې ویل شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Hamun-e-Saberi & Hamun-e-Helmand were designated Ramsar site no. 42 on 23 June 1975 — listed under Iran, for a wetland complex shared with Afghanistan.', fa: 'هامون صابری و هامون هلمند در ۲۳ ژوئن ۱۹۷۵ سایت رامسر شمارهٔ ۴۲ نام گرفتند — زیر نام ایران فهرست‌شده، برای مجموعهٔ مردابی مشترک با افغانستان.', ps: 'هامون صابري او هامون هلمند د ۱۹۷۵ د جون په ۲۳مه د رامسر ۴۲ شمېره سایټ ونومول شول — د ایران تر نوم لاندې نوملړ شوي، د افغانستان سره د ګډ جبېز کمپلکس لپاره.' },
        source: 'Ramsar Sites Information Service — site 42',
      },
      {
        text: { en: 'The site has stood on the Montreux Record since 1990, with Helmand dam and diversion works in Afghanistan named among the causes.', fa: 'سایت از ۱۹۹۰ در سند مونترو ایستاده، با سدها و کارهای برگرداندن آب هلمند در افغانستان در شمار علل نام‌برده.', ps: 'سایټ له ۱۹۹۰ راهیسې د مونترو په سند کې دی، په افغانستان کې د هلمند بندونه او اړونې په لاملونو کې نومول شوي.' },
        source: 'Ramsar Sites Information Service — site 42',
      },
      {
        text: { en: 'Between 1999 and 2001 the Hamun all but disappeared in drought; NASA’s Earth Observatory records the bed dry for long stretches in several later years too.', fa: 'میان ۱۹۹۹ و ۲۰۰۱ هامون در خشکسالی تقریباً ناپدید شد؛ رصدخانهٔ زمین ناسا بستر را در چند سال پسین نیز در بازه‌های دراز خشک ثبت می‌کند.', ps: 'د ۱۹۹۹ او ۲۰۰۱ ترمنځ هامون په وچکالۍ کې نږدې ورک شو؛ د ناسا ځمکې څارنه تله په څو وروستیو کلونو کې هم په اوږدو بازو کې وچه ثبتوي.' },
        source: 'NASA Earth Observatory — “A Dry Lake Hamun Means More Dust Storms” (2023)',
      },
    ],
    sources: [
      { label: 'Ramsar Sites Information Service — site 42, Hamun-e-Saberi & Hamun-e-Helmand', url: 'https://rsis.ramsar.org/ris/42' },
      { label: 'Encyclopaedia Iranica — Hāmun, Daryāča-ye i. Geography', url: 'https://www.iranicaonline.org/articles/hamun-daryaca-ye-i/' },
      { label: 'NASA Earth Observatory — A Dry Lake Hamun Means More Dust Storms', url: 'https://science.nasa.gov/earth/earth-observatory/a-dry-lake-hamun-means-more-dust-storms-150941/' },
    ],
    credits: [
      'Hero photograph (a fisherman wading the flooded Hamun wetland, 2020): Mostafa Hamzeii — CC BY 4.0 — via Wikimedia Commons.',
      'Section photograph (the dried Hamun bed at the border): Solmaz Daryani — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['the-helmand', 'registan-and-margo', 'ab-i-estada'],
  },
  {
    slug: 'registan-and-margo',
    sections: [
      {
        heading: { en: 'The country of sand', fa: 'سرزمین شن', ps: 'د شګو هېواد' },
        body: [
          {
            en: 'Rīgestān — “country of sand” — is an arid plateau in the south, an eastward continuation of the Iranian deserts: largely red sand, blown into high ridges and hills, some of them half-covered by sand. A caravan crossing it in 1969 looked much as caravans had for centuries — the desert does not hurry.',
            fa: 'ریگستان — «سرزمین شن» — فلاتی خشک در جنوب است، ادامهٔ خاوری بیابان‌های ایران: بیشتر شن سرخ، بادخورده به ستیغ‌ها و تپه‌های بلند، برخی نیم‌پوشیده از شن. کاروانی که در ۱۹۶۹ از آن می‌گذشت بسیار چون کاروان‌های سده‌ها می‌نمود — بیابان شتاب ندارد.',
            ps: 'ریګستان — «د شګو هېواد» — په سویل کې یوه وچه هسکه ده، د ایران د دښتو ختیځ دوام: ډېره سره شګه، په لوړو ستیغونو او غونډیو باد شوې، ځینې یې په شګو نیم پوښلې. هغه کاروان چې په ۱۹۶۹ کې ترې تېرېده ډېر د پېړیو کاروانونو غوندې ښکارېده — دښته بیړه نه لري.',
          },
          {
            en: 'And here, honestly: you will find a confident figure for this desert’s size in old references. This page will not print it. The measurement behind it could not be verified against a source we trust, so the Registan stays unmeasured here — vast, and allowed to be vast without a number.',
            fa: 'و این‌جا، صادقانه: در ارجاع‌های کهن رقمی مطمئن برای اندازهٔ این بیابان خواهی یافت. این صفحه آن را چاپ نخواهد کرد. اندازه‌گیری پشت آن در برابر منبعی که بدو اعتماد داریم تایید نتوانست شود، پس ریگستان این‌جا بی‌اندازه می‌ماند — پهناور، و روا که بی‌عدد پهناور باشد.',
            ps: 'او دلته، په رښتیا: په زړو ماخذونو کې به د دې دښتې د کچې لپاره ډاډمن شمېر ومومې. دا پاڼه به یې چاپ نه کړي. تر شا یې کچه د هغه سرچینې پر وړاندې چې باور پرې لرو نه شوه تاییدېدای، نو ریګستان دلته بې‌کچې پاتې کېږي — پراخ، او روا ده چې بې‌شمېره پراخ وي.',
          },
        ],
      },
      {
        heading: { en: 'The Desert of Death', fa: 'دشت مرگ', ps: 'د مرګ دښته' },
        body: [
          {
            en: 'West of the Registan lies Dasht-e Margo — the Desert of Death — a gravel and salt plain in the Sistan depression, 450 to 520 metres above the sea. For its size this page likewise prints no figure: none could be verified, and a desert named Death does not need one.',
            fa: 'باختر ریگستان دشت مارگو است — دشت مرگ — دشتی از ریگ و نمک در فرورفتگی سیستان، ۴۵۰ تا ۵۲۰ متر بالای دریا. برای اندازه‌اش این صفحه نیز رقمی چاپ نمی‌کند: هیچ‌یک تایید نتوانست شود، و بیابانی به نام مرگ نیازی بدو ندارد.',
            ps: 'د ریګستان لویدیځ ته دښت مارګو ده — د مرګ دښته — د سیستان په ژوره کې د ډبرو او مالګې دښته، له سمندره ۴۵۰ تر ۵۲۰ متره لوړه. د دې د کچې لپاره هم دا پاڼه شمېر نه چاپوي: هېڅ یو نه شو تاییدېدای، او هغه دښته چې مرګ نومېږي ورته اړتیا نه لري.',
          },
          {
            en: 'It is among the driest ground in the country: less than 100 millimetres of rain in a year. The Sistan depression it lies in is a closed basin — what water arrives here never reaches any sea.',
            fa: 'از خشک‌ترین زمین‌های کشور است: کمتر از ۱۰۰ میلی‌متر باران در سال. فرورفتگی سیستانی که در آن است حوضه‌ای بسته است — آبی که این‌جا می‌رسد هرگز به هیچ دریایی نمی‌رسد.',
            ps: 'د هېواد له تر ټولو وچو ځمکو څخه ده: په کال کې له ۱۰۰ میلیمترو لږ باران. هغه سیستان ژوره چې په کې ده یوه تړلې حوزه ده — هغه اوبه چې دلته رسېږي هېڅکله هېڅ سمندر ته نه رسېږي.',
          },
        ],
      },
      {
        heading: { en: 'The Wind of 120 Days', fa: 'باد ۱۲۰ روزه', ps: 'د ۱۲۰ ورځو باد' },
        body: [
          {
            en: 'Every summer the basin is ruled by the Wind of 120 Days. Encyclopaedia Britannica: in the Sīstān basin it “blows unceasingly from the north during the summer season, sometimes reaching speeds of 160 km (100 miles) per hour”, and it carries enough sand to build dunes where it slows.',
            fa: 'هر تابستان حوضه زیر فرمان باد ۱۲۰ روزه است. دایرةالمعارف بریتانیکا: در حوضهٔ سیستان «در فصل تابستان بی‌وقفه از شمال می‌وزد، گاه به تندی ۱۶۰ کیلومتر (۱۰۰ مایل) در ساعت می‌رسد»، و شن کافی حمل می‌کند تا جایی که کند شود تپه‌های شنی بسازد.',
            ps: 'هر اوړی حوزه د ۱۲۰ ورځو باد تر واک لاندې ده. د بریتانیکا پوهنغونډ: د سیستان په حوزه کې «په اوړي کې بې‌درېغه له شماله لګېږي، کله په ساعت کې ۱۶۰ کیلومترو (۱۰۰ میلو) ته رسېږي»، او دومره شګه وړي چې چیرته ورو شي شګلنې غونډۍ جوړې کړي.',
          },
          {
            en: 'The wind is an architect and an enemy. It buries fields and roads, and the people of Sistan have answered it for centuries: the Encyclopaedia Iranica describes houses in the villages turned against it, behind a “Wall of God” — Dīvāl-e Khodāydād — and windmills that grind with the same force that destroys. When the Hamun lakes dry, the wind takes their bed too, and the dust crosses borders.',
            fa: 'باد معمار است و دشمن. کشتزارها و راه‌ها را دفن می‌کند، و مردم سیستان سده‌هاست پاسخش داده‌اند: دایرةالمعارف ایرانیکا خانه‌های روستاها را وصف می‌کند که روی از آن برگردانده‌اند، پشت «دیوار خدا» — دیوال خدایداد — و آسیاب‌های بادی که با همان نیرویی می‌چرخند که ویران می‌کند. چون دریاچه‌های هامون خشک شوند، باد بسترشان را نیز می‌گیرد، و غبار از مرزها می‌گذرد.',
            ps: 'باد معمار دی او دښمن. کرنې او لارې ښخوي، او د سیستان خلکو یې پېړۍ ځواب ورکړی: د ایرانیکا پوهنغونډ د کلیو کورونه بیانوي چې مخ یې ترې اړولی، د «خدای دیوال» — دیوال خدایداد — تر شا، او بادې ژرندې چې په هماغه ځواک څرخي چې ورانوي. کله چې د هامون جهیلونه وچ شي، باد یې تله هم اخلي، او دوړه له پولو تېرېږي.',
          },
        ],
        image: {
          src: worldMedia('registan-and-margo/s1.webp'),
          credit: P('NASA Earth Science and Remote Sensing Unit', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Registan_ast_2000233_lrg.jpg'),
          caption: {
            en: 'The Registan from orbit (NASA’s ASTER instrument) — dark gravel plains cut by pale, wind combed dune fields.',
            fa: 'ریگستان از مدار (ابزار آستر ناسا) — دشت‌های تیرهٔ ریگی بریده‌شده با میدان‌های روشن تپه‌های شنی بادشانه‌کرده.',
            ps: 'ریګستان له مداره (د ناسا اسټر اله) — تیاره ډبرینې دښتې د باد‌ځپلو شګلنو غونډیو په سپینو ډګرونو پرې شوې.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Rīgestān means “country of sand” — an arid plateau of red sand ridges continuing the Iranian deserts eastward.', fa: 'ریگستان یعنی «سرزمین شن» — فلاتی خشک از ستیغ‌های شن سرخ، ادامهٔ بیابان‌های ایران به سوی خاور.', ps: 'ریګستان یانې «د شګو هېواد» — د سرو شګو ستیغونو وچه هسکه، د ایران دښتو ته ختیځ دوام.' },
        source: 'Encyclopaedia Britannica — “Registan”',
      },
      {
        text: { en: 'Dasht-e Margo, the Desert of Death, lies in the Sistan depression at 450–520 metres, in a basin with under 100 mm of rain a year.', fa: 'دشت مارگو، دشت مرگ، در فرورفتگی سیستان در ۴۵۰ تا ۵۲۰ متر می‌خوابد، در حوضه‌ای با کمتر از ۱۰۰ میلی‌متر باران سالانه.', ps: 'دښت مارګو، د مرګ دښته، د سیستان په ژوره کې په ۴۵۰ تر ۵۲۰ متره کې ده، په هغه حوزه کې چې په کال کې له ۱۰۰ میلیمترو لږ باران لري.' },
        source: 'Encyclopaedia Britannica — “Sīstān”',
      },
      {
        text: { en: 'The Wind of 120 Days blows unceasingly from the north through the Sistan summer, sometimes reaching 160 km/h.', fa: 'باد ۱۲۰ روزه در سراسر تابستان سیستان بی‌وقفه از شمال می‌وزد، گاه به ۱۶۰ کیلومتر در ساعت می‌رسد.', ps: 'د ۱۲۰ ورځو باد د سیستان په ټول اوړي کې بې‌درېغه له شماله لګېږي، کله په ساعت کې ۱۶۰ کیلومترو ته رسېږي.' },
        source: 'Encyclopaedia Britannica — “Sīstān”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Registan', url: 'https://www.britannica.com/place/Registan' },
      { label: 'Encyclopaedia Britannica — Sīstān', url: 'https://www.britannica.com/place/Sistan-region-Afghanistan-Iran' },
      { label: 'Encyclopaedia Iranica — Bād-e Ṣad-o-Bist Rūza (the 120-Day Wind)' },
      { label: 'Middleton (2018) — The Earth’s desert wind systems, Dryland Ecohydrology' },
    ],
    credits: [
      'Hero photograph (a camel caravan crossing the Registan, 1969): Mouliric — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section image (the Registan from orbit, NASA ASTER): NASA Earth Science and Remote Sensing Unit — public domain — via Wikimedia Commons.',
    ],
    related: ['the-hamun-lakes', 'the-helmand', 'kamal-khan-dam'],
  },
  {
    slug: 'kol-e-hashmat-khan',
    sections: [
      {
        heading: { en: 'The last of the Kabul marshes', fa: 'واپسین مرداب‌های کابل', ps: 'د کابل وروستۍ جبې' },
        body: [
          {
            en: 'At the south-eastern edge of Kabul, where the city thins into villages, a shallow lake still holds water in the capital’s bowl. Kol-e Hashmat Khan — named for a khan of the old city — is the last of the marshes that once fringed Kabul, an L-shaped sheet about 2.5 kilometres long and 300 to 1,000 metres wide, nowhere deeper than about a metre and a half.',
            fa: 'در لبهٔ جنوب‌خاوری کابل، جایی که شهر به روستاها باریک می‌شود، دریاچه‌ای کم‌ژرفا هنوز در کاسهٔ پایتخت آب نگه می‌دارد. کول حشمت خان — نام‌گرفته از خانی از شهر کهن — واپسین مرداب‌هایی است که زمانی کابل را حاشیه می‌دادند، پهنه‌ای L‌گون نزدیک به ۲٫۵ کیلومتر دراز و ۳۰۰ تا ۱٬۰۰۰ متر پهن، هیچ‌جا ژرف‌تر از نزدیک به یک‌ونیم متر.',
            ps: 'د کابل په سویل ختیځ څنډه کې، چیرته چې ښار په کلیو نری کېږي، یو کم ژور جهیل لا هم د پلازمېنې په کاسه کې اوبه ساتي. کول حشمت خان — د زاړه ښار د یوه خان په نوم — د هغو جبو وروستی دی چې یو وخت یې کابل چاپېر کړی و، د L په بڼه پاڼه شاوخوا ۲٫۵ کیلومتره اوږده او ۳۰۰ تر ۱٬۰۰۰ متره پراخه، هېڅ ځای له شاوخوا یو نیم متره ژوره نه.',
          },
          {
            en: 'For two or three months of the year it freezes over. The rest of the year it belongs to reeds, grazing cattle at its edges, and birds — always, the birds.',
            fa: 'دو یا سه ماه سال یخ می‌بندد. باقی سال از آن نیزارهاست، گاوان چرا‌کننده در کناره‌هایش، و مرغان — همیشه، مرغان.',
            ps: 'د کال دوه یا درې میاشتې کنګل کېږي. پاتې کال د نیو دی، په څنډو کې یې څرېدونکي غواګانې، او مرغان — تل، مرغان.',
          },
        ],
      },
      {
        heading: { en: 'A staging post for wings', fa: 'منزلگاهی برای بال‌ها', ps: 'د وزرونو لپاره تمځای' },
        body: [
          {
            en: 'Kol-e Hashmat Khan is an important staging post for waterbirds migrating between their breeding grounds in Central Asia and Siberia and their wintering grounds in Pakistan and India — a rest stop on one of the great flyways of the world, inside a capital city.',
            fa: 'کول حشمت خان منزلگاهی مهم است برای مرغان آبی مهاجر میان زادگاه‌هایشان در آسیای مرکزی و سیبری و زمستان‌گاه‌هایشان در پاکستان و هند — ایستگاهی در یکی از بزرگ‌ترین راه‌های پرواز جهان، درون یک پایتخت.',
            ps: 'کول حشمت خان د هغو اوبو مرغانو لپاره مهم تمځای دی چې د منځنۍ اسیا او سیبریا د زېږون ځایونو او د پاکستان او هند د ژمي ځایونو ترمنځ کډه کوي — د نړۍ پر یوه لوی الوت لار تمځای، د پلازمېنې په دننه کې.',
          },
          {
            en: 'BirdLife International’s Key Biodiversity Areas factsheet records at least 157 bird species here. In a dry country of famous deserts, the capital’s own wetland quietly holds one of its richest bird lists.',
            fa: 'برگهٔ داده‌های مناطق کلیدی تنوع زیستی BirdLife International دست‌کم ۱۵۷ گونهٔ مرغ این‌جا ثبت می‌کند. در کشوری خشک با بیابان‌های نام‌آور، مرداب خود پایتخت خاموشانه یکی از غنی‌ترین فهرست‌های مرغانش را نگه می‌دارد.',
            ps: 'د BirdLife International د مهمو حیاتي تنوع سیمو معلوماتپاڼه دلته لږترلږه ۱۵۷ ډوله مرغان ثبتوي. په وچ هېواد کې چې دښتې یې نامتو دي، د پلازمېنې خپله جبه په چوپتیا د مرغانو یوه تر ټولو شتمنه نوملړ ساتي.',
          },
        ],
      },
      {
        heading: { en: 'Hunting preserve to protected lake', fa: 'از شکارگاه شاهی تا دریاچهٔ حفاظت‌شده', ps: 'له شاهي ښکارځایه تر خوندي جهیله' },
        body: [
          {
            en: 'The lake was once a royal hunting preserve. In the 1930s, under King Zahir Shah, it was declared a reserve for waterfowl — among the earliest conservation acts in the country’s modern history.',
            fa: 'دریاچه زمانی شکارگاه شاهی بود. در دههٔ ۱۹۳۰، در زمان شاه ظاهر شاه، ذخیره‌گاه مرغان آبی اعلام شد — از نخستین کنش‌های حفاظت در تاریخ نوین کشور.',
            ps: 'جهیل یو وخت شاهي ښکارځای و. په ۱۹۳۰مه لسیزه کې، د ظاهر شاه په وخت کې، د اوبو مرغانو زېرمه اعلان شو — د هېواد په نوي تاریخ کې د ساتنې له لومړنیو ګامونو څخه.',
          },
          {
            en: 'The Republican Guard held it until the civil wars; in 1999 the lake dried out, and Kabul’s last marsh became dust and grazing ground. Then, in 2017, the government announced Kol-e Hashmat Khan as the country’s newest protected area, with UN Environment’s support — the marsh protected again, on paper and, slowly, in fact.',
            fa: 'گارد جمهوری تا جنگ‌های داخلی نگهش داشت؛ در ۱۹۹۹ دریاچه خشکید، و واپسین مرداب کابل غبار و چراگاه شد. سپس، در ۲۰۱۷، دولت کول حشمت خان را با پشتیبانی برنامهٔ محیط زیست سازمان ملل تازه‌ترین منطقهٔ حفاظت‌شدهٔ کشور اعلام کرد — مرداب دوباره حفاظت‌شده، بر کاغذ و، آهسته، در واقع.',
            ps: 'جمهوري ګارډ یې تر کورنیو جګړو وساته؛ په ۱۹۹۹ کې جهیل وچ شو، او د کابل وروستۍ جبه دوړه او څړځای شوه. بیا، په ۲۰۱۷ کې، حکومت کول حشمت خان د ملګرو ملتونو د چاپېریال پروګرام په ملاتړ د هېواد تر ټولو نوې خوندي سیمه اعلان کړه — جبه بیا خوندي، پر کاغذ او، ورو ورو، په واقعیت کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'At least 157 bird species are recorded at Kol-e Hashmat Khan, a staging post between Siberia and the subcontinent.', fa: 'دست‌کم ۱۵۷ گونهٔ مرغ در کول حشمت خان ثبت شده، منزلگاهی میان سیبری و شبه‌قاره.', ps: 'لږترلږه ۱۵۷ ډوله مرغان په کول حشمت خان کې ثبت شوي، د سیبریا او نیمه وچې ترمنځ تمځای.' },
        source: 'BirdLife International — Key Biodiversity Areas factsheet: Kol-e Hashmat Khan',
      },
      {
        text: { en: 'The shallow lake is about 2.5 km long and 300–1,000 m wide, no more than about 1.5 m deep, and freezes for two to three months a year.', fa: 'دریاچهٔ کم‌ژرفا نزدیک به ۲٫۵ کیلومتر دراز و ۳۰۰ تا ۱٬۰۰۰ متر پهن است، بیش از نزدیک به ۱٫۵ متر ژرفا ندارد، و دو تا سه ماه سال یخ می‌بندد.', ps: 'کم ژور جهیل شاوخوا ۲٫۵ کیلومتره اوږد او ۳۰۰ تر ۱٬۰۰۰ متره پراخ دی، له شاوخوا ۱٫۵ متره ژور نه، او د کال دوه تر درې میاشتې کنګل کېږي.' },
        source: 'BirdLife International — Key Biodiversity Areas factsheet: Kol-e Hashmat Khan',
      },
      {
        text: { en: 'In 2017 the government announced the lake as the country’s newest protected area, with UN Environment support.', fa: 'در ۲۰۱۷ دولت دریاچه را با پشتیبانی برنامهٔ محیط زیست سازمان ملل تازه‌ترین منطقهٔ حفاظت‌شدهٔ کشور اعلام کرد.', ps: 'په ۲۰۱۷ کې حکومت جهیل د ملګرو ملتونو د چاپېریال په ملاتړ د هېواد تر ټولو نوې خوندي سیمه اعلان کړه.' },
        source: 'UN Environment Programme — “Kabul wetland declared new protected area for migrating birds” (2017)',
      },
    ],
    sources: [
      { label: 'BirdLife International — KBA factsheet: Kol-e Hashmat Khan', url: 'https://www.keybiodiversityareas.org/site/factsheet/8205' },
      { label: 'Khan (2006) — A survey of the wetland and waterbird resources of Kol-e Hashmat Khan, Kabul', url: 'https://www.researchgate.net/publication/322676430_A_survey_of_the_wetland_and_waterbird_resources_of_Kol-e_Hashmat_Khan_Kabul_Afghanistan' },
      { label: 'UN Environment Programme — Kabul wetland declared new protected area for migrating birds (2017)', url: 'https://www.unep.org/news-and-stories/story/kabul-wetland-declared-new-protected-area-migrating-birds' },
    ],
    credits: [
      'Hero photograph (Qargha reservoir, Kabul — shown in place of the lake itself, as captioned): Jawid Rezaie — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['ab-i-estada', 'the-hamun-lakes', 'the-kabul-river'],
  },
  {
    slug: 'ab-i-estada',
    sections: [
      {
        heading: { en: 'The standing water', fa: 'آب ایستاده', ps: 'ولاړې اوبه' },
        body: [
          {
            en: 'Ab-i Estada means “standing water”, and the name is the whole geography: a large saline lake in the Nawa district of Ghazni, some 2,000 metres up and about 250 kilometres from Kabul, in an enclosed basin with no outlet. The Ghazni and Gardez rivers run into it, groundwater feeds it, and nothing runs out.',
            fa: 'آب ایستاده یعنی «آب ایستاده»، و نام سراسر جغرافیاست: دریاچه‌ای بزرگ و شور در ولسوالی ناوهٔ غزنی، نزدیک به ۲٬۰۰۰ متر بلندا و نزدیک به ۲۵۰ کیلومتر از کابل، در حوضه‌ای بسته بی‌هیچ خروجی. رودهای غزنی و گردیز در آن می‌ریزند، آب زیرزمینی خوراکش می‌دهد، و هیچ چیز بیرون نمی‌رود.',
            ps: 'اب ایستاده یانې «ولاړې اوبه»، او نوم ټول جغرافیه ده: د غزني په ناوه ولسوالۍ کې یو لوی مالګین جهیل، شاوخوا ۲٬۰۰۰ متره لوړ او له کابله شاوخوا ۲۵۰ کیلومتره، په یوه تړلې حوزه کې بې له هېڅ وتلو. د غزني او ګردیز سیندونه په کې ورځي، تر ځمکې لاندې اوبه یې خړوبوي، او هېڅ شی نه وځي.',
          },
          {
            en: 'A salt lake that never drains keeps everything it is given — which is why its birds matter, and why its drying matters more.',
            fa: 'دریاچهٔ شوری که هرگز تخلیه نمی‌شود هرچه بدو داده شود نگه می‌دارد — از همین رو مرغانش مهم‌اند، و خشکیدنش مهم‌تر.',
            ps: 'مالګین جهیل چې هېڅکله نه وځي هر څه چې ورکړل شي ساتي — له همدې امله یې مرغان مهم دي، او وچېدل یې لا مهم دي.',
          },
        ],
      },
      {
        heading: { en: 'Babur’s flamingos', fa: 'فلامینگوهای بابر', ps: 'د بابر فلامینګوګان' },
        body: [
          {
            en: 'In 1504 the emperor Babur, passing this way, recorded flocks of greater flamingos on the lake. The birds were still coming five centuries later: the FAO’s 1979 survey recorded flamingos breeding here in numbers up to 10,000.',
            fa: 'در ۱۵۰۴ امپراتور بابر، در گذر از این راه، گله‌های فلامینگوی بزرگ را بر دریاچه ثبت کرد. مرغان پنج سده پس از آن هنوز می‌آمدند: بررسی FAO در ۱۹۷۹ فلامینگوهایی را این‌جا زادآور ثبت کرد تا ۱۰٬۰۰۰.',
            ps: 'په ۱۵۰۴ کې امپراتور بابر، په دې لاره تېرېدونکی، پر جهیل د لویو فلامینګوګانو رمه ثبت کړې. مرغان پنځه پېړۍ وروسته هم راتلل: د FAO ۱۹۷۹ سروې دلته زېږېدونکي فلامینګوګان تر ۱۰٬۰۰۰ ثبت کړل.',
          },
          {
            en: 'In recent decades the counts swing wildly — from none at all to 9,000 — as the lake itself swells and shrinks with the water it is given.',
            fa: 'در دهه‌های پسین شمارها به‌شدت نوسان می‌کنند — از هیچ تا ۹٬۰۰۰ — چون خود دریاچه با آبی که بدو داده می‌شود پهن و جمع می‌شود.',
            ps: 'په وروستیو لسیزو کې شمېرې سختې نوسان کوي — له هېڅه تر ۹٬۰۰۰ — ځکه خپله جهیل په هغو اوبو چې ورکول کېږي پراخېږي او راټولېږي.',
          },
        ],
        image: {
          src: worldMedia('ab-i-estada/s1.webp'),
          credit: P('Charles J. Sharp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Greater_flamingos_(Phoenicopterus_roseus)_resting.jpg'),
          caption: {
            en: 'Greater flamingos resting — the species Babur recorded on this lake in 1504; no licence-clean photograph of the lake’s own flocks could be verified, so the birds are shown, not the shore.',
            fa: 'فلامینگوهای بزرگ در استراحت — گونه‌ای که بابر در ۱۵۰۴ بر این دریاچه ثبت کرد؛ هیچ عکس آزادمجوزی از گله‌های خود دریاچه تایید نتوانست شود، پس مرغان نشان داده می‌شوند، نه کرانه.',
            ps: 'لوی فلامینګوګان په استراحت کې — هغه ډول چې بابر په ۱۵۰۴ کې پر دې جهیل ثبت کړ؛ د جهیل د خپلو رمو هېڅ آزاد جواز لرونکی انځور نه شو تاییدېدای، نو مرغان ښودل کېږي، نه غاړه.',
          },
        },
      },
      {
        heading: { en: 'The cranes that stopped coming', fa: 'درناهایی که دیگر نیامدند', ps: 'هغه کلنګان چې راتلل ودرېدل' },
        body: [
          {
            en: 'The lake was declared a waterfowl sanctuary in 1974. Among its visitors were Siberian cranes of the western population — about forty birds in the FAO’s count — the rarest of sights on this flyway. None has been sighted here since 1986.',
            fa: 'دریاچه در ۱۹۷۴ پناهگاه مرغان آبی اعلام شد. از دیدارکنندگانش درناهای سیبری جمعیت باختری بودند — نزدیک به چهل مرغ در شمار FAO — نادرترین دیدنی‌های این راه پرواز. از ۱۹۸۶ هیچ‌یک این‌جا دیده نشده.',
            ps: 'جهیل په ۱۹۷۴ کې د اوبو مرغانو پناهځای اعلان شو. د لیدونکو په منځ کې یې د لویدیځې ډلې سیبریايي کلنګان وو — د FAO په شمېر شاوخوا څلوېښت مرغان — په دې الوت لار تر ټولو نادر لیدل کېدونکي. له ۱۹۸۶ راهیسې هېڅ یو دلته نه دی لیدل شوی.',
          },
          {
            en: 'BirdLife International lists the lake as an Important Bird Area of 27,000 hectares. And in January 2026, an Afghanistan Analysts Network and Re:wild survey of the dry lake bed was reported — scientists walking the bed of a sanctuary, in a drought, looking for what the water left behind.',
            fa: 'BirdLife International دریاچه را منطقهٔ مهم مرغان با ۲۷٬۰۰۰ هکتار فهرست می‌کند. و در ژانویهٔ ۲۰۲۶، بررسی شبکهٔ تحلیلگران افغانستان و Re:wild از بستر خشک دریاچه گزارش شد — دانشمندانی که در خشکسالی بر بستر یک پناهگاه می‌رفتند، در پی آنچه آب برجا گذاشته.',
            ps: 'BirdLife International جهیل د ۲۷٬۰۰۰ هکتارو د مرغانو مهمه سیمه نوملړ کوي. او د ۲۰۲۶ په جنورۍ کې، د افغانستان شنونکو شبکې او Re:wild د جهیل د وچې تلې سروې راپور شوه — ساینسپوهان چې په وچکالۍ کې د پناهځای پر تله ګرځېدل، د هغه څه په لټه کې چې اوبو پرېښي وو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Ab-i Estada is a saline, endorheic lake at about 2,000 m in Ghazni’s Nawa district, fed by the Ghazni and Gardez rivers and groundwater, with no outlet.', fa: 'آب ایستاده دریاچه‌ای شور و درون‌ریز در نزدیک به ۲٬۰۰۰ متر در ولسوالی ناوهٔ غزنی است، خوراک‌گیر از رودهای غزنی و گردیز و آب زیرزمینی، بی‌خروجی.', ps: 'اب ایستاده په غزني ناوه کې شاوخوا ۲٬۰۰۰ متره مالګین، دننه بهېدونکی جهیل دی، د غزني او ګردیز سیندونو او تر ځمکې لاندې اوبو خوراک اخلي، بې له وتلو.' },
        source: 'UNEP — Afghanistan: Post-Conflict Environmental Assessment (2003); FAO wetland survey (1979)',
      },
      {
        text: { en: 'Babur recorded greater flamingos here in 1504; an FAO survey in 1979 recorded up to 10,000 breeding, and recent decades have swung between 0 and 9,000.', fa: 'بابر در ۱۵۰۴ فلامینگوهای بزرگ را این‌جا ثبت کرد؛ بررسی FAO در ۱۹۷۹ تا ۱۰٬۰۰۰ زادآور ثبت کرد، و دهه‌های پسین میان ۰ و ۹٬۰۰۰ نوسان کرده‌اند.', ps: 'بابر په ۱۵۰۴ کې دلته لوی فلامینګوګان ثبت کړل؛ د FAO ۱۹۷۹ سروې تر ۱۰٬۰۰۰ زېږېدونکي ثبت کړل، او وروستۍ لسیزې د ۰ او ۹٬۰۰۰ ترمنځ نوسان کړی.' },
        source: 'IUCN — Directory of South Asian Protected Areas (1990); FAO (1979)',
      },
      {
        text: { en: 'Declared a waterfowl sanctuary in 1974, the lake’s Siberian cranes — about 40 birds of the western population — have not been sighted since 1986.', fa: 'در ۱۹۷۴ پناهگاه مرغان آبی اعلام‌شده، درناهای سیبری دریاچه — نزدیک به ۴۰ مرغ از جمعیت باختری — از ۱۹۸۶ دیده نشده‌اند.', ps: 'په ۱۹۷۴ کې د اوبو مرغانو پناهځای اعلان شوی، د جهیل سیبریايي کلنګان — د لویدیځې ډلې شاوخوا ۴۰ مرغان — له ۱۹۸۶ راهیسې نه دي لیدل شوي.' },
        source: 'FAO (1979); BirdLife International — IBA factsheet: Ab-i Estada',
      },
    ],
    sources: [
      { label: 'BirdLife International — IBA factsheet: Ab-i Estada' },
    ],
    credits: [
      'Hero image (Ab-i Estada from orbit, astronaut photograph, November 1996): NASA Johnson Space Center — public domain — via Wikimedia Commons.',
      'Section photograph (greater flamingos resting, the species Babur recorded here): Charles J. Sharp — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['kol-e-hashmat-khan', 'the-hamun-lakes', 'band-e-amir'],
  },
  // ---- Wave 13: Land II — The High Country & the Shaking Ground (9) ----
  {
    slug: 'snow-leopards-wakhan',
    sections: [
      {
        heading: { en: 'The cat nobody sees', fa: 'گربه‌ای که هیچ‌کس نمی‌بیند', ps: 'هغه پړانګ چې څوک یې نه ویني' },
        body: [
          {
            en: 'The snow leopard is the Wakhan’s ghost: a big cat of the high Pamir and Hindu Kush, listed as Vulnerable on the IUCN Red List with its numbers decreasing worldwide. In Afghanistan it is so rarely seen that for decades its presence rested on skins, tracks and herders’ reports.',
            fa: 'پلنگ برفی روح واخان است: گربه‌ای بزرگ از بلندی‌های پامیر و هندوکش، در فهرست سرخ IUCN آسیب‌پذیر ثبت‌شده و شمارش در سراسر جهان رو به کاهش. در افغانستان چنان کم دیده می‌شود که دهه‌ها حضورش تنها بر پوست‌ها، ردپاها و گزارش چوپانان استوار بود.',
            ps: 'واوره پړانګ د واخان روح دی: د پامیر او هندوکش د لوړو لوی پیشو، د IUCN په سره نوملړ کې زیان‌منونکی ثبت شوی او شمېر یې په ټوله نړۍ کې کمېږي. په افغانستان کې دومره لږ لیدل کېږي چې لسیزې یې شتون یوازې پر پوستکو، نښو او د شپونکو په رپوټونو ولاړ و.',
          },
          {
            en: 'That changed with the camera trap. Community rangers trained by the Wildlife Conservation Society set cameras across the Wakhan and recorded snow leopards at 16 different locations — the first camera-trap records of the species in Afghanistan.',
            fa: 'این با دوربین تله‌ای دگرگون شد. محیط‌بانان محلی آموزش‌دیده از سوی انجمن حفاظت حیات وحش در سراسر واخان دوربین نشاندند و پلنگ‌های برفی را در ۱۶ جای گوناگون ثبت کردند — نخستین ثبت‌های دوربینی این گونه در افغانستان.',
            ps: 'دا هر څه د پټو کمرو په برکت بدل شو. د وحشي ژوند د ساتنې ټولنې روزلو سیمه‌ییزو ساتونکو په ټول واخان کې کمرې کېښودې او واوره پړانګان یې په ۱۶ بېلابېلو ځایونو کې ثبت کړل — په افغانستان کې د دې ډول لومړي د کمرو ثبتونه.',
          },
        ],
      },
      {
        heading: { en: 'Fifty to one hundred', fa: 'پنجاه تا صد', ps: 'پنځوس تر سلو' },
        body: [
          {
            en: 'How many are there? The researchers who ran the study give one careful answer: the Wildlife Conservation Society estimates the Wakhan population at somewhere between 50 and 100 individuals (Moheb and Paley, 2016). It is a Wakhan figure — this page prints no national total, because no study has counted the whole country.',
            fa: 'چند تا هستند؟ پژوهشگرانی که این بررسی را راندند یک پاسخ محتاط می‌دهند: انجمن حفاظت حیات وحش جمعیت واخان را جایی میان ۵۰ و ۱۰۰ فرد برآورد می‌کند (موهب و پېلی، ۲۰۱۶). این رقم واخان است — این صفحه هیچ مجموع ملی چاپ نمی‌کند، چون هیچ بررسی‌ای سراسر کشور را نشمرده است.',
            ps: 'څو دي؟ هغه څېړونکي چې دا سروې یې وکړه یو احتیاطي ځواب ورکوي: د وحشي ژوند د ساتنې ټولنه د واخان شمېر چېرته د ۵۰ او ۱۰۰ ترمنځ اټکلوي (موهب او پېلي، ۲۰۱۶). دا د واخان شمېر دی — دا پاڼه هېڅ ملي ټولګه نه چاپوي، ځکه هېڅ سروې ټول هېواد نه دی شمېرلی.',
          },
          {
            en: 'The Wakhan is the core of the country’s snow leopards; their presence is also confirmed elsewhere in Badakhshan and in neighbouring Nuristan.',
            fa: 'واخان هستهٔ پلنگ‌های برفی کشور است؛ حضورشان در جاهای دیگر بدخشان و در نورستان همسایه نیز تأیید شده است.',
            ps: 'واخان د هېواد د واوره پړانګانو هسته ده؛ شتون یې د بدخشان په نورو ځایونو او په ګاونډي نورستان کې هم تایید شوی دی.',
          },
        ],
      },
      {
        heading: { en: 'Prey means protection', fa: 'شکار یعنی حفاظت', ps: 'ښکار یعني ساتنه' },
        body: [
          {
            en: 'The cats endure because their prey endures: healthy numbers of ibex and marmots feed them, and the same community rangers who run the cameras now monitor the prey as carefully as the predator.',
            fa: 'گربه‌ها می‌مانند چون شکارشان می‌ماند: شمار سالم بز کوهی و موش‌خرماها خوراکشان است، و همان محیط‌بانان محلی که دوربین‌ها را می‌رانند اکنون شکار را به همان دقت شکارچی زیر نظر دارند.',
            ps: 'پړانګان پاتې دي ځکه ښکار یې پاتې دی: د غره وزو او مرمټانو سالم شمېر یې خواړه دي، او هماغه سیمه‌ییز ساتونکي چې کمرې چلوي اوس ښکار هم د ښکارکوونکي په دقت څاري.',
          },
          {
            en: 'And the guarding seems to work: a later camera-trap study comparing the 2012–13 and 2017–19 surveys found the leopards’ density in Wakhan National Park apparently increasing — a population holding on, where it is watched over by its own neighbours.',
            fa: 'و این پاسداری گویی کار می‌کند: بررسی دوربینی پسین‌تری که سروهای ۲۰۱۲–۱۳ و ۲۰۱۷–۱۹ را سنجید، تراکم پلنگ‌ها را در پارک ملی واخان ظاهراً رو به افزایش یافت — جمعیتی که می‌ماند، جایی که همسایگان خودش از آن پاسداری می‌کنند.',
            ps: 'او دا ساتنه ګواکې کار کوي: د کمرو وروستۍ سروې چې ۲۰۱۲–۱۳ او ۲۰۱۷–۱۹ یې سره پرتله کړل، په واخان ملي پارک کې د پړانګانو ګڼوالی ظاهراً مخ پر ډېرېدو وموند — یو شمېر چې پاتې کېږي، چېرته چې خپل ګاونډیان یې ساتنه کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Community rangers trained by WCS recorded snow leopards at 16 locations across the Wakhan — the first camera-trap records of the species in Afghanistan.', fa: 'محیط‌بانان محلی آموزش‌دیده از سوی WCS پلنگ‌های برفی را در ۱۶ جای واخان ثبت کردند — نخستین ثبت‌های دوربینی این گونه در افغانستان.', ps: 'د WCS روزلو سیمه‌ییزو ساتونکو واوره پړانګان د واخان په ۱۶ ځایونو کې ثبت کړل — په افغانستان کې د دې ډول لومړي د کمرو ثبتونه.' },
        source: 'Simms, Moheb et al. (2011), via WCS / Snow Leopard Network',
      },
      {
        text: { en: 'The Wakhan population is estimated at 50–100 individuals (WCS; Moheb & Paley 2016) — a Wakhan figure, not a national one.', fa: 'جمعیت واخان ۵۰–۱۰۰ فرد برآورد شده است (WCS؛ موهب و پېلی ۲۰۱۶) — رقمی برای واخان، نه برای سراسر کشور.', ps: 'د واخان شمېر ۵۰–۱۰۰ اټکل شوی دی (WCS؛ موهب او پېلي ۲۰۱۶) — د واخان شمېر دی، د ټول هېواد نه.' },
        source: 'Bedunah et al. — “From Buffer Zone to National Park” (Springer, 2020)',
      },
      {
        text: { en: 'The snow leopard is listed Vulnerable on the IUCN Red List, with a decreasing global trend (assessed 2016, published 2017).', fa: 'پلنگ برفی در فهرست سرخ IUCN آسیب‌پذیر است و روندی جهانی رو به کاهش دارد (ارزیابی ۲۰۱۶، نشر ۲۰۱۷).', ps: 'واوره پړانګ د IUCN په سره نوملړ کې زیان‌منونکی دی او نړیوال بهیر یې مخ پر کمېدو دی (ارزونه ۲۰۱۶، خپرونه ۲۰۱۷).' },
        source: 'IUCN Red List — Panthera uncia',
      },
    ],
    sources: [
      { label: 'WCS release via Snow Leopard Network — first camera-trap records, Afghanistan', url: 'https://snowleopardnetwork.org/tag/afghanistan/' },
      { label: 'IUCN Red List — Panthera uncia', url: 'https://www.iucnredlist.org/species/22732/50664030' },
    ],
    credits: [
      'Hero photograph (a snow leopard at Karlsruhe Zoo, Germany): H. Zell — CC BY-SA 3.0 — via Wikimedia Commons. A declared stand-in: no free photograph of a wild Afghan snow leopard exists; the Wakhan cats are known from WCS camera traps whose images are not free to publish.',
    ],
    related: ['wakhan-national-park', 'marco-polo-sheep', 'wakhan-corridor'],
  },
  {
    slug: 'marco-polo-sheep',
    sections: [
      {
        heading: { en: 'The sheep that carries a traveller’s name', fa: 'گوسفندی که نام یک مسافر را دارد', ps: 'هغه پسه چې د یوه مسافر نوم لري' },
        body: [
          {
            en: 'Seven and a half centuries ago Marco Polo crossed the Pamirs and described a wild sheep with enormous horns. The animal carries his name still: the Marco Polo sheep, the Pamir argali.',
            fa: 'هفت‌ونیم قرن پیش مارکو پولو از پامیر گذشت و گوسفند وحشی‌ای را با شاخ‌های عظیم وصف کرد. آن جانور هنوز نام او را دارد: گوسفند مارکو پولو، ارگالی پامیر.',
            ps: 'اوه‌نیم پېړۍ وړاندې مارکو پولو له پامیره تېر شو او یو وحشي پسه یې په سترو ښکرونو وصف کړ. هغه ژوی لا هم د هغه نوم لري: د مارکو پولو پسه، د پامیر ارګالي.',
          },
          {
            en: 'It is a record-holder by birth: the argali is the largest wild sheep in the world, and the Marco Polo sheep is the largest subspecies of the argali — in the Wildlife Conservation Society’s exact framing.',
            fa: 'از زادن رکورددار است: ارگالی بزرگ‌ترین گوسفند وحشی جهان است، و گوسفند مارکو پولو بزرگ‌ترین زیرگونهٔ ارگالی — به بیان دقیق انجمن حفاظت حیات وحش.',
            ps: 'له زوکړې رکارد لرونکی دی: ارګالي د نړۍ تر ټولو لوی وحشي پسه دی، او د مارکو پولو پسه د ارګالي تر ټولو لویه فرعي نوعه ده — د وحشي ژوند د ساتنې ټولنې په کره وینا.',
          },
        ],
        image: {
          src: worldMedia('marco-polo-sheep/s1.webp'),
          credit: P('Gustave Mützel', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Marco_polo_sheep_line_drawing.jpg'),
          caption: {
            en: 'The Marco Polo sheep as European natural history drew it — an engraving by Gustave Mützel for Brehm’s Animal Life (1883).',
            fa: 'گوسفند مارکو پولو چنان‌که تاریخ طبیعی اروپا کشیدش — حکاکی گوستاو موتزل برای «زندگی جانوران» برهم (۱۸۸۳).',
            ps: 'د مارکو پولو پسه لکه څنګه چې اروپایي طبیعي تاریخ وکاږه — د ګوستاو موټزل حکاکي د برهم د «ژوو ژوند» لپاره (۱۸۸۳).',
          },
        },
      },
      {
        heading: { en: 'Six feet of horn — measured two ways', fa: 'شش پا شاخ — به دو اندازه', ps: 'شپږ فوټه ښکر — په دوو اندازو' },
        body: [
          {
            en: 'A large male may have curling horns that reach six feet just from tip to tip, the Wildlife Conservation Society writes — a span measured across both horns, from one tip to the other.',
            fa: 'نر بزرگ شاخ‌های تاب‌خورده‌ای دارد که از نوک تا نوک به شش پا می‌رسند، انجمن حفاظت حیات وحش می‌نویسد — پهنایی سنجیده در سراسر هر دو شاخ، از یک نوک تا نوک دیگر.',
            ps: 'لوی نر تاب خوړلي ښکرونه لري چې له نوکې تر نوکې شپږ فوټو ته رسېږي، د وحشي ژوند د ساتنې ټولنه لیکي — یو پراخوالی چې په دواړو ښکرونو کې له یوې نوکې تر بلې سنجول کېږي.',
          },
          {
            en: 'A different measure travels with the animal: horns measured along the curve run 140 to 160 centimetres, as Pajhwok reported in 2011, quoting the provincial environment chief and WCS. A span and a curve are different numbers, and this page keeps them apart.',
            fa: 'اندازه‌ای دیگر با این جانور سفر می‌کند: شاخ‌های سنجیده در امتداد خم ۱۴۰ تا ۱۶۰ سانتی‌مترند، چنان‌که پژواک در ۲۰۱۱ گزارش داد، به نقل از رئیس محیط زیست ولایت و WCS. پهنا و خم دو عدد متفاوت‌اند، و این صفحه آن‌ها را جدا نگه می‌دارد.',
            ps: 'بله اندازه له دې ژوي سره سفر کوي: په کږوالي سنجول شوي ښکرونه ۱۴۰ تر ۱۶۰ سانتي‌مترو دي، لکه پژواک چې په ۲۰۱۱ کې رپوټ ورکړ، د ولایت د چاپېریال د مشر او WCS په حواله. پراخوالی او کږوالی دوه جلا شمېرې دي، او دا پاڼه یې جلا ساتي.',
          },
        ],
      },
      {
        heading: { en: 'Sheep without borders', fa: 'گوسفندانی بی‌مرز', ps: 'بې پولې پسونه' },
        body: [
          {
            en: 'The sheep ignore the map. Genetic work by WCS — DNA taken from droppings of 172 individual sheep across five areas — showed the Afghan Pamir’s Marco Polo sheep are connected to the populations of Tajikistan and China: one population wearing three flags.',
            fa: 'گوسفندان نقشه را نادیده می‌گیرند. کار ژنتیکی WCS — DNA گرفته‌شده از فضولات ۱۷۲ گوسفند در پنج منطقه — نشان داد گوسفندان مارکو پولوی پامیر افغان به جمعیت‌های تاجیکستان و چین پیوسته‌اند: یک جمعیت با سه پرچم.',
            ps: 'پسونه نقشه له پامه غورځوي. د WCS جینیټیکي کار — له ۱۷۲ پسونو څخه په پنځو سیمو کې اخیستل شوی DNA — وښودله چې د افغان پامیر د مارکو پولو پسونه د تاجکستان او چین له شمېرونو سره تړلي دي: یو شمېر په درې بیرغونو.',
          },
          {
            en: 'The monarchs share their heights with urial at lower ground and ibex on the crags — and with the markhor, whose presence in Afghanistan WCS field surveys confirmed for the first time since the 1970s. But the pressure is real: a 2007 WCS report estimated just over 200 Marco Polo sheep in the Big Pamir, down from some 500 in the 1980s.',
            fa: 'این شهریاران بلندی‌هایشان را با اوریال در زمین‌های پایین‌تر و بز کوهی بر صخره‌ها شریک‌اند — و با مارخور، که حضورش در افغانستان را بررسی‌های میدانی WCS برای نخستین بار از دههٔ ۱۹۷۰ تأیید کردند. اما فشار واقعی است: گزارش ۲۰۰۷ WCS کمی بیش از ۲۰۰ گوسفند مارکو پولو در پامیر بزرگ برآورد کرد، کاهیده از نزدیک به ۵۰۰ در دههٔ ۱۹۸۰.',
            ps: 'دا پاچاهان خپلې لوړې له اوریال سره په ټیټو ځمکو او له غره وزو سره پر ګټونو شریکوي — او له مارخور سره، چې په افغانستان کې یې شتون د WCS میداني سروې‌ګانو له ۱۹۷۰ لسیزې راهیسې لومړی ځل تایید کړ. خو فشار ریښتینی دی: د WCS ۲۰۰۷ رپوټ په لوی پامیر کې له ۲۰۰ ډېر لږ مارکو پولو پسونه اټکل کړل، له ۱۹۸۰ لسیزې له شاوخوا ۵۰۰ راټیټ شوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The argali is the world’s largest wild sheep and the Marco Polo its largest subspecies; a large male’s horns reach six feet tip to tip.', fa: 'ارگالی بزرگ‌ترین گوسفند وحشی جهان است و مارکو پولو بزرگ‌ترین زیرگونه‌اش؛ شاخ‌های نر بزرگ از نوک تا نوک شش پا می‌شوند.', ps: 'ارګالي د نړۍ تر ټولو لوی وحشي پسه دی او مارکو پولو یې تر ټولو لویه فرعي نوعه؛ د لوی نر ښکرونه له نوکې تر نوکې شپږ فوټه کېږي.' },
        source: 'Wildlife Conservation Society — “Mountain Monarchs”',
      },
      {
        text: { en: 'A 2007 WCS report estimated just over 200 Marco Polo sheep in the Big Pamir, down from an estimated 500 in the 1980s.', fa: 'گزارش ۲۰۰۷ WCS کمی بیش از ۲۰۰ گوسفند مارکو پولو در پامیر بزرگ برآورد کرد، کاهیده از نزدیک به ۵۰۰ برآوردشده در دههٔ ۱۹۸۰.', ps: 'د WCS ۲۰۰۷ رپوټ په لوی پامیر کې له ۲۰۰ ډېر لږ مارکو پولو پسونه اټکل کړل، د ۱۹۸۰ لسیزې له اټکل شویو شاوخوا ۵۰۰ راټیټ.' },
        source: 'Pajhwok Afghan News (2011), quoting the provincial environment chief and WCS',
      },
      {
        text: { en: 'DNA from the droppings of 172 sheep in five areas showed the Afghan Pamir population is genetically connected to those of Tajikistan and China.', fa: 'DNA از فضولات ۱۷۲ گوسفند در پنج منطقه نشان داد جمعیت پامیر افغان از نگاه ژنتیکی به جمعیت‌های تاجیکستان و چین پیوسته است.', ps: 'په پنځو سیمو کې د ۱۷۲ پسونو له فضولو DNA وښودله چې د افغان پامیر شمېر له جینیټیکي پلوه د تاجکستان او چین له شمېرونو سره تړلی دی.' },
        source: 'WCS / USAID study (2011), via Phys.org',
      },
    ],
    sources: [
      { label: 'Wildlife Conservation Society — Mountain Monarchs', url: 'https://www.wcs.org/our-work/species/mountain-monarchs' },
      { label: 'Pajhwok Afghan News — Marco Polo sheep threatened by Tajik hunters (2011)', url: 'https://pajhwok.com/2011/07/24/marco-polo-sheep-threatened-tajik-hunters/' },
    ],
    credits: [
      'Hero photograph (a Marco Polo ram’s trophy head at Baltit Fort, Pakistan): Maria Ly — CC BY 2.0 — via Wikimedia Commons. Shown for the horns that give the animal its fame; the sheep itself ranges the Afghan Pamir.',
      'Section engraving (the Marco Polo sheep, 1883): Gustave Mützel for Brehm’s Animal Life — public domain — via Wikimedia Commons.',
    ],
    related: ['snow-leopards-wakhan', 'wakhan-national-park', 'wakhan-kyrgyz'],
  },
  {
    slug: 'bactrian-deer-darqad',
    sections: [
      {
        heading: { en: 'A deer of the river forests', fa: 'آهویی از جنگل‌های رودخانه‌ای', ps: 'د سیند ځنګلونو هوسۍ' },
        body: [
          {
            en: 'The Bactrian deer — the Bukhara deer — lives only in the tugai floodplain forests of the Amu Darya and Syr Darya systems: dense thickets on land the great rivers flood and feed.',
            fa: 'آهوی باختری — آهوی بخارا — تنها در جنگل‌های سیلابی توغای در امتداد آمودریا و سیردریا می‌زید: بیشه‌های انبوه بر زمینی که رودهای بزرگ سیلابش می‌کنند و می‌پرورندش.',
            ps: 'باختري هوسۍ — د بخارا هوسۍ — یوازې د امو دریا او سیر دریا په توغای سیلابي ځنګلونو کې ژوند کوي: ګڼې ځنګلې پر هغې ځمکه چې لوی سیندونه یې ډوبوي او خړوبوي.',
          },
          {
            en: 'In northern Afghanistan the greatest of these floodplains is Darqad, a district of Takhar on the Panj River — the biggest floodplain on the Panj in the country, where a protected area was proposed as long ago as the 1970s.',
            fa: 'در شمال افغانستان بزرگ‌ترین این دشت‌های سیلابی درقد است، ولسوالی‌ای از تخار بر رود پنج — بزرگ‌ترین دشت سیلابی پنج در کشور، جایی که از همان دههٔ ۱۹۷۰ منطقهٔ حفاظت‌شده پیشنهاد شده بود.',
            ps: 'د افغانستان په شمال کې د دې سیلابي دښتو تر ټولو لویه درقد ده، د تخار یوه ولسوالي پر پنج سیند — په هېواد کې د پنج تر ټولو لویه سیلابي دښته، چېرته چې له ۱۹۷۰ لسیزې راهیسې ساتل شوې سیمه وړاندیز شوې وه.',
          },
        ],
      },
      {
        heading: { en: 'Forty years of silence', fa: 'چهل سال سکوت', ps: 'څلوېښت کاله چوپتیا' },
        body: [
          {
            en: 'Then the record goes quiet. For over four decades no documented record of the deer came out of Afghanistan — through war and the collapse of every survey programme, the animal vanished from the paperwork.',
            fa: 'سپس سند خاموش می‌شود. بیش از چهار دهه هیچ ثبت مستندی از این آهو از افغانستان بیرون نیامد — در جنگ و فروپاشی هر برنامهٔ بررسی، جانور از کاغذها ناپدید شد.',
            ps: 'بیا سند چوپ کېږي. له څلورو لسیزو ډېر له افغانستانه د دې هوسۍ هېڅ مستند ثبت راونه‌وت — په جګړه او د هرې سروې پروګرام په ړنګېدو کې، ژوی له کاغذونو ورک شو.',
          },
          {
            en: 'In November–December 2013 a field survey went into Darqad and found the deer still there: one live animal seen, tracks and signs on the ground, and local people reporting resident deer in the district’s north.',
            fa: 'در نوامبر–دسامبر ۲۰۱۳ یک بررسی میدانی به درقد رفت و آهو را هنوز آن‌جا یافت: یک جانور زنده دیده شد، ردپا و نشانه‌ها بر زمین، و مردم محل از آهوان ساکن در شمال ولسوالی گزارش دادند.',
            ps: 'په ۲۰۱۳ نومبر–ډسمبر کې یوې میداني سروې درقد ته لاړه او هوسۍ یې لا هلته وموندله: یو ژوندی ژوی ولیدل شو، پر ځمکه نښې او نښانې، او ځایي خلکو د ولسوالۍ په شمال کې د مېشتو هوسيو رپوټ ورکړ.',
          },
        ],
      },
      {
        heading: { en: 'A global recovery, a local emergency', fa: 'بهبود جهانی، اضطرار محلی', ps: 'نړیواله ښه کېدنه، سیمه‌ییز بېړنی حالت' },
        body: [
          {
            en: 'Worldwide, the Bukhara deer is a conservation success: from 350–400 animals in the 1960s it recovered to about 1,900 free-ranging deer by 2011, under an international agreement — the CMS memorandum on the Bukhara deer, signed in 2002, whose signatories recognised Afghanistan as an additional range state in 2011.',
            fa: 'در سراسر جهان، آهوی بخارا کامیابی حفاظت است: از ۳۵۰–۴۰۰ جانور در دههٔ ۱۹۶۰ تا نزدیک به ۱٬۹۰۰ آهوی آزاد تا ۲۰۱۱ بهبود یافت، زیر یک توافق بین‌المللی — یادداشت تفاهم CMS دربارهٔ آهوی بخارا، امضاشده در ۲۰۰۲، که امضاکنندگانش در ۲۰۱۱ افغانستان را کشور دامنهٔ اضافی شناختند.',
            ps: 'په ټوله نړۍ کې، د بخارا هوسۍ د ساتنې بریا ده: د ۱۹۶۰ لسیزې له ۳۵۰–۴۰۰ ژوو څخه تر ۲۰۱۱ شاوخوا ۱٬۹۰۰ ازادو هوسيو ته ښه شوه، د یوه نړیوال تړون لاندې — د بخارا هوسۍ په اړه د CMS یادښت، په ۲۰۰۲ کې لاسلیک شوی، چې لاسلیک کوونکو یې په ۲۰۱۱ کې افغانستان د اضافي خپرېدو هېواد په توګه وپېژانده.',
          },
          {
            en: 'In Afghanistan the direction is opposite. The researchers who confirmed the Darqad deer found it still declining and, in their words, “in urgent need of conservation” — a survivor holding one floodplain.',
            fa: 'در افغانستان جهت وارونه است. پژوهشگرانی که آهوی درقد را تأیید کردند آن را هنوز رو به کاهش یافتند و، به گفتهٔ خودشان، «نیازمند حفاظت فوری» — بازمانده‌ای که یک دشت سیلابی را نگه داشته است.',
            ps: 'په افغانستان کې لوری برعکس دی. هغو څېړونکو چې د درقد هوسۍ یې تایید کړه هغه یې لا مخ پر کمېدو وموندله او، په خپلو ټکو، «بېړنۍ ساتنې ته اړتیا لري» — یو پاتې شوی چې یوه سیلابي دښته یې نیولې ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'A November–December 2013 survey confirmed Bactrian deer still live in Darqad: one animal seen, tracks and signs found, resident deer reported by local people.', fa: 'بررسی نوامبر–دسامبر ۲۰۱۳ تأیید کرد آهوی باختری هنوز در درقد می‌زید: یک جانور دیده شد، ردپا و نشانه‌ها یافت شد، و مردم محل از آهوان ساکن گزارش دادند.', ps: 'د ۲۰۱۳ نومبر–ډسمبر سروې تایید کړه چې باختري هوسۍ لا په درقد کې ژوند کوي: یو ژوی ولیدل شو، نښې وموندل شوې، او ځایي خلکو د مېشتو هوسيو رپوټ ورکړ.' },
        source: 'Moheb et al. (2016) — IUCN Deer Specialist Group Newsletter No. 28',
      },
      {
        text: { en: 'Worldwide the deer recovered from 350–400 animals in the 1960s to about 1,900 free-ranging by 2011; in Afghanistan it is still declining.', fa: 'در جهان آهو از ۳۵۰–۴۰۰ جانور در دههٔ ۱۹۶۰ تا نزدیک به ۱٬۹۰۰ آزاد تا ۲۰۱۱ بهبود یافت؛ در افغانستان هنوز رو به کاهش است.', ps: 'په نړۍ کې هوسۍ د ۱۹۶۰ لسیزې له ۳۵۰–۴۰۰ ژوو تر ۲۰۱۱ شاوخوا ۱٬۹۰۰ ازادو ته ښه شوه؛ په افغانستان کې لا مخ پر کمېدو ده.' },
        source: 'Moheb et al. (2016) — IUCN Deer Specialist Group Newsletter No. 28',
      },
      {
        text: { en: 'The CMS Bukhara Deer memorandum was signed in 2002; in 2011 its signatories recognised Afghanistan as an additional range state.', fa: 'یادداشت تفاهم CMS دربارهٔ آهوی بخارا در ۲۰۰۲ امضا شد؛ در ۲۰۱۱ امضاکنندگانش افغانستان را کشور دامنهٔ اضافی شناختند.', ps: 'د بخارا هوسۍ په اړه د CMS یادښت په ۲۰۰۲ کې لاسلیک شو؛ په ۲۰۱۱ کې یې لاسلیک کوونکو افغانستان د اضافي خپرېدو هېواد په توګه وپېژانده.' },
        source: 'UNEP/CMS — Bukhara Deer MoU Overview Report',
      },
    ],
    sources: [
      { label: 'Moheb et al. (2016) — “Bactrian deer still exist in Afghanistan”, IUCN DSG Newsletter 28', url: 'https://www.researchgate.net/publication/304325931_Bactrian_deer_Cervus_elaphus_bactrianus_still_exist_in_Afghanistan' },
      { label: 'UNEP/CMS — Bukhara Deer MoU Overview Report', url: 'https://www.cms.int/saiga/sites/default/files/document/cms_bkd-mos3_doc.3_bukhara-deer-overview-report_e.pdf' },
    ],
    credits: [
      'Hero photograph (a Bactrian deer stag and young deer at Opel-Zoo, Germany): Geoprofi Lars — CC BY-SA 4.0 — via Wikimedia Commons. A declared stand-in: no free photograph of the wild Darqad herd exists.',
    ],
    related: ['the-amu-darya', 'wakhan-national-park', 'snow-leopards-wakhan'],
  },
  {
    slug: 'wakhan-corridor',
    sections: [
      {
        heading: { en: 'A panhandle on the map', fa: 'دسته‌تابه‌ای بر نقشه', ps: 'پر نقشه یوه تنګه پټۍ' },
        body: [
          {
            en: 'Look at a map of Afghanistan and one feature looks drawn with a ruler: a narrow strip of territory reaching east between Tajikistan, Pakistan and China — the Wakhan Corridor, a panhandle at the roof of the country.',
            fa: 'به نقشهٔ افغانستان نگاه کنید و یک ویژگی گویی با خط‌کش کشیده شده است: نواری باریک از سرزمین که به شرق می‌رسد میان تاجیکستان، پاکستان و چین — کریدور واخان، دسته‌تابه‌ای بر بام کشور.',
            ps: 'د افغانستان نقشې ته وګورئ او یوه نښه ګواکې په خطکش کاږل شوې ده: د خاورې تنګه پټۍ چې ختیځ ته د تاجکستان، پاکستان او چین ترمنځ رسېږي — د واخان دهلېز، د هېواد پر بام یوه تنګه پټۍ.',
          },
          {
            en: 'Above its western end rises Noshaq, Afghanistan’s highest mountain — 7,492 metres in the mountaineering surveys; Encyclopaedia Britannica gives 7,485 metres. This page prints both figures, and settles neither.',
            fa: 'بر فراز پایان باختری‌اش نوشاخ برمی‌خیزد، بلندترین کوه افغانستان — ۷٬۴۹۲ متر در بررسی‌های کوهنوردی؛ دایرةالمعارف بریتانیکا ۷٬۴۸۵ متر می‌دهد. این صفحه هر دو رقم را چاپ می‌کند، و هیچ‌کدام را مسلم نمی‌نشاند.',
            ps: 'د لویدیځ پای پر سر یې نوشاخ راپورته کېږي، د افغانستان تر ټولو لوړ غر — ۷٬۴۹۲ متره د غرختنې په سروې‌ګانو کې؛ د بریتانیکا پوهنغونډ ۷٬۴۸۵ متره ورکوي. دا پاڼه دواړه شمېرې چاپوي، او هېڅ یو ثابت نه بولي.',
          },
        ],
      },
      {
        heading: { en: 'Drawn so empires would not touch', fa: 'کشیده‌شده تا امپراتوری‌ها به هم نرسند', ps: 'کاږل شوی چې امپراتورۍ سره ونه لګېږي' },
        body: [
          {
            en: 'The corridor was made, not born. Britannica calls it “a panhandle of Afghan territory designed to act as a buffer between British India and tsarist Russia” — created in the late 19th century so the two empires would never share a border.',
            fa: 'کریدور ساخته شد، زاده نشد. بریتانیکا آن را «دسته‌تابه‌ای از سرزمین افغان [می‌خواند] که طراحی شده بود سپر میان هند بریتانیا و روسیهٔ تزاری باشد» — در اواخر قرن نوزدهم ساخته شد تا دو امپراتوری هرگز مرزی مشترک نداشته باشند.',
            ps: 'دهلېز جوړ شو، ونه زېږېده. بریتانیکا هغه «د افغان خاورې تنګه پټۍ بولي چې د برتانوي هند او تزاري روسیې ترمنځ د سپر په توګه ډیزاین شوې وه» — د نولسمې پېړۍ په پای کې جوړ شو چې دواړه امپراتورۍ هېڅکله ګډه پوله ونه لري.',
          },
          {
            en: 'The settlement was sealed in the 1890s — the same season that drew the Durand Line in the south, named for the British negotiator Sir Mortimer Durand. The corridor was assigned to Afghanistan as a buffer, and in Britannica’s words it stands “as yet unchanged”.',
            fa: 'این سازش در دههٔ ۱۸۹۰ بسته شد — همان فصلی که خط دیورند را در جنوب کشید، به نام مذاکره‌کنندهٔ بریتانیایی سر مورتیمر دیورند. کریدور چون سپر به افغانستان سپرده شد، و به گفتهٔ بریتانیکا «تاکنون دگرگون‌نشده» ایستاده است.',
            ps: 'دا جوړجاړی په ۱۸۹۰ لسیزه کې وتړل شو — هماغه فصل چې په سویل کې یې د ډیورنډ کرښه وکاږله، د برتانوي مذاکره‌کوونکي سر مورټیمر ډیورنډ په نوم. دهلېز د سپر په توګه افغانستان ته وسپارل شو، او د بریتانیکا په ټکو «تر اوسه نه دی بدل شوی».',
          },
        ],
      },
      {
        heading: { en: 'The roof it guards', fa: 'بامی که نگهبانی‌اش می‌کند', ps: 'هغه بام چې ساتنه یې کوي' },
        body: [
          {
            en: 'The strip is the meeting place of three great ranges — Hindu Kush, Pamir and Karakoram — and of the peoples who live beneath them: Wakhi farmers in the valleys, Kyrgyz herders on the high pastures.',
            fa: 'این نوار جای برخورد سه رشتهٔ بزرگ است — هندوکش، پامیر و قراقرم — و مردمانی که زیرشان می‌زیند: کشاورزان واخی در دره‌ها، چوپانان قرقیز بر چراگاه‌های بلند.',
            ps: 'دا پټۍ د درې سترو غرونو د لګېدو ځای دی — هندوکش، پامیر او قراقرم — او د هغو خلکو چې تر لاندې یې ژوند کوي: واخي بزګران په دره‌وو کې، قرغز شپونکي پر لوړو څړځایونو.',
          },
          {
            en: 'In 2014 the buffer became a national park, the whole corridor protected at once. The line the empires drew to keep themselves apart now stands guard over snow leopards instead.',
            fa: 'در ۲۰۱۴ آن سپر پارک ملی شد، سراسر کریدور یک‌باره زیر حفاظت. خطی که امپراتوری‌ها کشیدند تا از هم دور بمانند اکنون به جایش از پلنگ‌های برفی نگهبانی می‌کند.',
            ps: 'په ۲۰۱۴ کې هغه سپر ملي پارک شو، ټول دهلېز په یوه ځل تر ساتنې لاندې راغی. هغه کرښه چې امپراتوریو وکاږله چې له یو بل لرې پاتې شي اوس یې پر ځای واوره پړانګان ساتي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Wakhan is “a panhandle of Afghan territory designed to act as a buffer between British India and tsarist Russia”, and it stands “as yet unchanged”.', fa: 'واخان «دسته‌تابه‌ای از سرزمین افغان است که طراحی شده بود سپر میان هند بریتانیا و روسیهٔ تزاری باشد»، و «تاکنون دگرگون‌نشده» ایستاده است.', ps: 'واخان «د افغان خاورې تنګه پټۍ ده چې د برتانوي هند او تزاري روسیې ترمنځ د سپر په توګه ډیزاین شوې وه»، او «تر اوسه نه دی بدل شوی».' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
      {
        text: { en: 'Noshaq, Afghanistan’s highest peak, is given as 7,492 m in the mountaineering surveys and 7,485 m by Encyclopaedia Britannica — this library prints both, and settles neither.', fa: 'نوشاخ، بلندترین قلهٔ افغانستان، در بررسی‌های کوهنوردی ۷٬۴۹۲ متر و نزد بریتانیکا ۷٬۴۸۵ متر داده شده است — این کتابخانه هر دو را چاپ می‌کند، و هیچ‌کدام را مسلم نمی‌نشاند.', ps: 'نوشاخ، د افغانستان تر ټولو لوړه څوکه، د غرختنې په سروې‌ګانو کې ۷٬۴۹۲ متره او د بریتانیکا په نزد ۷٬۴۸۵ متره ورکړل شوې ده — دا کتابتون دواړه چاپوي، او هېڅ یو ثابت نه بولي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush” (variance against the mountaineering surveys)',
      },
      {
        text: { en: 'The Durand Line takes its name from Sir Mortimer Durand, the British negotiator of the 1893 settlement.', fa: 'خط دیورند نامش را از سر مورتیمر دیورند می‌گیرد، مذاکره‌کنندهٔ بریتانیایی سازش ۱۸۹۳.', ps: 'د ډیورنډ کرښه خپل نوم له سر مورټیمر ډیورنډ څخه اخلي، د ۱۸۹۳ جوړجاړي برتانوي مذاکره‌کوونکي.' },
        source: 'Encyclopaedia Britannica — “Hindu Kush”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hindu Kush', url: 'https://www.britannica.com/place/Hindu-Kush' },
    ],
    credits: [
      'Hero photograph (the Wakhan Corridor from the International Space Station, astronaut photograph, 5 June 2016): NASA Earth Science and Remote Sensing Unit — public domain — via Wikimedia Commons.',
    ],
    related: ['the-wakhi', 'wakhan-national-park', 'noshaq'],
  },
  {
    slug: 'the-wakhi',
    sections: [
      {
        heading: { en: 'X̌ik — the people who name themselves', fa: 'خیک — مردمی که خود را نام می‌نهند', ps: 'خیک — هغه خلک چې ځان نوموي' },
        body: [
          {
            en: '“Wakhi” is the neighbours’ word. The people of the Wakhan call themselves X̌ik, from Wux̌ — the old name of Wakhan itself, which Encyclopaedia Iranica traces to an ancient river name, Old Iranian *Wahwī, “good, beneficent”.',
            fa: '«واخی» واژهٔ همسایگان است. مردم واخان خود را خیک می‌نامند، از ووخ — نام کهن خود واخان، که ایرانیکا آن را تا نام باستانی یک رود می‌رساند، ایرانی کهن *وهوی، «نیک، بخشنده».',
            ps: '«واخي» د ګاونډیانو ټکی دی. د واخان خلک ځان خیک بولي، له ووخ څخه — د واخان خپل پخوانی نوم، چې ایرانیکا یې د یوه پخواني سیند نوم ته رسوي، پخوانی ایراني *وهوي، «ښه، بخښونکی».',
          },
          {
            en: 'Their valley — historical Wakhan — runs along the Wakhandarya between the Pamir and Hindu Kush ranges, at 2,500 to 3,000 metres above the sea.',
            fa: 'درهٔ آنان — واخان تاریخی — در امتداد واخان‌دریا میان رشته‌های پامیر و هندوکش می‌رود، در بلندای ۲٬۵۰۰ تا ۳٬۰۰۰ متر از سطح دریا.',
            ps: 'د هغوی دره — تاریخي واخان — د واخان دریا په اوږدو کې د پامیر او هندوکش غرونو ترمنځ ځي، د سمندر له کچې ۲٬۵۰۰ تر ۳٬۰۰۰ مترو لوړه.',
          },
        ],
      },
      {
        heading: { en: 'A language from the age of the Saka', fa: 'زبانی از عصر سکه‌ها', ps: 'د ساکا له عصر څخه یوه ژبه' },
        body: [
          {
            en: 'Wakhi is an Eastern Iranian language of the Pamirs. It shares features with ancient Khotanese yet is more archaic than it — a living relative of the tongues the Saka peoples spoke two thousand years ago, in Iranica’s account.',
            fa: 'واخی زبانی ایرانی شرقی از پامیر است. با ختنی باستان ویژگی‌هایی شریک دارد اما از آن کهن‌تر است — خویشاوند زندهٔ زبان‌هایی که مردمان سکه دو هزار سال پیش سخن می‌گفتند، به روایت ایرانیکا.',
            ps: 'واخي د پامیر یوه ختیځه ایراني ژبه ده. له پخواني خوتني سره ځانګړتیاوې شریکوي خو تر هغه لا پخوانۍ ده — د هغو ژبو ژوندۍ خپلوانه چې ساکا خلکو دوه زره کاله وړاندې پرې خبرې کولې، د ایرانیکا په روایت.',
          },
          {
            en: 'It is written three ways — in the Arabic script, in Cyrillic and in Latin letters — depending on which side of which border a Wakhi child goes to school.',
            fa: 'به سه گونه نوشته می‌شود — به خط عربی، به سیریلیک و به حروف لاتین — بسته به این‌که کودک واخی در کدام سوی کدام مرز به مکتب می‌رود.',
            ps: 'په درې ډوله لیکل کېږي — په عربي لیک، په سیریلیک او په لاتیني تورو — په دې پورې اړه لري چې واخي ماشوم د کومې پولې په کومه خوا ښوونځي ته ځي.',
          },
        ],
      },
      {
        heading: { en: 'One people, four countries', fa: 'یک مردم، چهار کشور', ps: 'یو ولس، څلور هېوادونه' },
        body: [
          {
            en: 'The borders the corridor was drawn to create divided the Wakhi among four countries — Afghanistan, Tajikistan, Pakistan and China. The language and the valley are older than all four frontiers.',
            fa: 'مرزهایی که کریدور برای ساختنشان کشیده شد واخی‌ها را میان چهار کشور بخش کرد — افغانستان، تاجیکستان، پاکستان و چین. زبان و دره از هر چهار مرز کهن‌ترند.',
            ps: 'هغه پولې چې دهلېز یې د جوړولو لپاره وکاږل شو واخیان یې په څلورو هېوادونو ووېشل — افغانستان، تاجکستان، پاکستان او چین. ژبه او دره له څلورو پولېو پخوانۍ دي.',
          },
          {
            en: 'In the corridor’s lower valleys the Wakhi farm, at heights where little else ripens; the high pastures above the fields belong to their Kyrgyz neighbours — the corridor’s other half.',
            fa: 'در دره‌های پایین کریدور واخی‌ها کشاورزی می‌کنند، در بلندی‌هایی که چیز کمی جز آن می‌رسد؛ چراگاه‌های بلند بالای کشتزارها از آن همسایگان قرقیزشان است — نیمهٔ دیگر کریدور.',
            ps: 'د دهلېز په ټیټو دره‌وو کې واخیان کرنه کوي، په هغو لوړو کې چې لږ بل څه په کې رسېږي؛ د کروندو پر سر لوړ څړځایونه د هغوی د قرغز ګاونډیانو دي — د دهلېز بله نیمه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Wakhi call themselves X̌ik, from Wux̌, the old name of Wakhan — traced to Old Iranian *Wahwī, “good, beneficent”, an ancient river name.', fa: 'واخی‌ها خود را خیک می‌نامند، از ووخ، نام کهن واخان — رسیده تا ایرانی کهن *وهوی، «نیک، بخشنده»، نام باستانی یک رود.', ps: 'واخیان ځان خیک بولي، له ووخ څخه، د واخان پخوانی نوم — پخواني ایراني *وهوي ته رسېږي، «ښه، بخښونکی»، د یوه پخواني سیند نوم.' },
        source: 'Encyclopaedia Iranica — “Central Asia xiii. Iranian Languages” (Steblin-Kamenskij)',
      },
      {
        text: { en: 'Wakhi shares isoglosses with Khotanese but is more archaic than that Middle Iranian language.', fa: 'واخی با ختنی هم‌ویژگی‌هایی دارد اما از آن زبان ایرانی میانه کهن‌تر است.', ps: 'واخي له خوتني سره ګډې ژبنیزې نښې لري خو له هغې منځنۍ ایراني ژبې پخوانۍ ده.' },
        source: 'Encyclopaedia Iranica — “Central Asia xiii. Iranian Languages”',
      },
      {
        text: { en: 'Historical Wakhan lies between the Pamir and Hindu Kush at 2,500–3,000 m; Wakhi communities span the Pamirs of Afghanistan, Pakistan, China and Tajikistan.', fa: 'واخان تاریخی میان پامیر و هندوکش در ۲٬۵۰۰–۳٬۰۰۰ متر است؛ جوامع واخی پامیرهای افغانستان، پاکستان، چین و تاجیکستان را دربر می‌گیرند.', ps: 'تاریخي واخان د پامیر او هندوکش ترمنځ په ۲٬۵۰۰–۳٬۰۰۰ مترو کې دی؛ واخي ټولنې د افغانستان، پاکستان، چین او تاجکستان پامیرونه پوښي.' },
        source: '“Wakhi Language” — Circle of Ancient Iranian Studies (SOAS)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Central Asia xiii. Iranian Languages', url: 'https://www.iranicaonline.org/articles/central-asia-xiii/' },
      { label: 'Wakhi Language — Circle of Ancient Iranian Studies (SOAS)', url: 'https://www.cais-soas.com/CAIS/Languages/wakhi.htm' },
    ],
    credits: [
      'Hero photograph (the roof oculus of a traditional Pamir house in the Wakhan Corridor): Benoît Vicart — CC0 — via Wikimedia Commons.',
    ],
    related: ['wakhan-corridor', 'wakhan-kyrgyz', 'nuristani-languages'],
  },
  {
    slug: 'wakhan-national-park',
    sections: [
      {
        heading: { en: '30 March 2014', fa: '۳۰ مارچ ۲۰۱۴', ps: 'د ۲۰۱۴ د مارچ ۳۰مه' },
        body: [
          {
            en: 'On 30 March 2014 Afghanistan declared the entire Wakhan District its second national park — 10,950.66 square kilometres of corridor, peaks and pasture brought under one protected name in a single day.',
            fa: 'در ۳۰ مارچ ۲۰۱۴ افغانستان سراسر ولسوالی واخان را دومین پارک ملی‌اش اعلام کرد — ۱۰٬۹۵۰٫۶۶ کیلومتر مربع کریدور، قله و چراگاه در یک روز زیر یک نام حفاظت‌شده آمد.',
            ps: 'د ۲۰۱۴ د مارچ په ۳۰مه افغانستان ټوله واخان ولسوالي خپل دویم ملي پارک اعلان کړه — ۱۰٬۹۵۰٫۶۶ مربع کیلومتره دهلېز، څوکې او څړځای په یوه ورځ تر یوه ساتل شوي نوم لاندې راغلل.',
          },
          {
            en: 'At that size the park is larger than Yellowstone National Park in the United States — and inside its borders sit two stricter reserves: the Big Pamir Wildlife Reserve (577 km²) and the Teggermansu Wildlife Reserve (169.5 km²).',
            fa: 'با این اندازه پارک از پارک ملی یلوستون در ایالات متحده بزرگ‌تر است — و درون مرزهایش دو ذخیره‌گاه سخت‌گیرتر نشسته‌اند: ذخیره‌گاه حیات وحش پامیر بزرگ (۵۷۷ کیلومتر مربع) و ذخیره‌گاه حیات وحش تگرمنسو (۱۶۹٫۵ کیلومتر مربع).',
            ps: 'په دې اندازه پارک د متحده ایالاتو له یلوسټون ملي پارک څخه لوی دی — او په پولو کې یې دوه لا سخت زېرمه‌ځایونه ناست دي: د لوی پامیر د وحشي ژوند زېرمه‌ځای (۵۷۷ مربع کیلومتره) او د ټګرمنسو د وحشي ژوند زېرمه‌ځای (۱۶۹٫۵ مربع کیلومتره).',
          },
        ],
      },
      {
        heading: { en: 'Declared, not yet finished', fa: 'اعلام‌شده، هنوز ناتمام', ps: 'اعلان شوی، لا نابشپړ' },
        body: [
          {
            en: 'A declaration is a beginning, not a fence. There were ceremonies in 2014, but the park has not been officially gazetted, and how it will be managed was still an open question in the scholarly record.',
            fa: 'اعلام آغاز است، نه حصار. در ۲۰۱۴ مراسم‌هایی بود، اما پارک هنوز رسماً در جریده ثبت نشده است، و چگونگی اداره‌اش در سند علمی هنوز پرسشی باز بود.',
            ps: 'اعلان پیل دی، کټاره نه. په ۲۰۱۴ کې مراسم وشول، خو پارک لا په رسمي جریده کې نه دی ثبت شوی، او څنګه به اداره کېږي په علمي سند کې لا پرانستی پوښتنه وه.',
          },
          {
            en: 'Protection, though, did not wait for the paperwork: work in the Wakhan has run since 2008 with the technical and financial help of the Wildlife Conservation Society, and the park is patrolled by community rangers — local people contracted to guard their own valleys, alongside government rangers.',
            fa: 'اما حفاظت منتظر کاغذها نماند: کار در واخان از ۲۰۰۸ با کمک فنی و مالی انجمن حفاظت حیات وحش روان است، و پارک را محیط‌بانان محلی گشت می‌زنند — مردم محل که قرارداد بسته‌اند دره‌های خودشان را نگهبانی کنند، در کنار محیط‌بانان دولتی.',
            ps: 'خو ساتنه کاغذونو ته ونه درېده: په واخان کې کار له ۲۰۰۸ راهیسې د وحشي ژوند د ساتنې ټولنې په تخنیکي او مالي مرسته روان دی، او پارک سیمه‌ییز ساتونکي ګزمه کوي — ځایي خلک چې قرارداد لري خپلې درې وساتي، د دولتي ساتونکو تر څنګ.',
          },
        ],
      },
      {
        heading: { en: 'A park that is also a homeland', fa: 'پارکی که میهن هم است', ps: 'یو پارک چې ټاټوبی هم دی' },
        body: [
          {
            en: 'Some 17,000 people live inside the park — Wakhi farmers and Kyrgyz herders whose homeland the boundary happens to enclose. This is a protected area with villages in it, not an empty wilderness.',
            fa: 'نزدیک به ۱۷٬۰۰۰ تن درون پارک می‌زیند — کشاورزان واخی و چوپانان قرقیز که مرز میهنشان را دربر گرفته است. این منطقهٔ حفاظت‌شده‌ای با روستاهاست، نه بیابانی خالی.',
            ps: 'شاوخوا ۱۷٬۰۰۰ خلک په پارک کې دننه ژوند کوي — واخي بزګران او قرغز شپونکي چې پوله یې ټاټوبی راګیر کړی دی. دا ساتل شوې سیمه په کلیو سره ده، خالي دښته نه.',
          },
          {
            en: 'What it protects is the roof’s whole household: snow leopards and Marco Polo sheep, ibex and high pasture — a buffer drawn for empires, kept now for its animals and its people.',
            fa: 'آنچه نگه می‌دارد سراسر خانوادهٔ بام است: پلنگ‌های برفی و گوسفندان مارکو پولو، بز کوهی و چراگاه بلند — سپری که برای امپراتوری‌ها کشیده شد، اکنون برای جانوران و مردمش نگه داشته می‌شود.',
            ps: 'هغه څه چې ساتي یې د بام ټوله کورنۍ ده: واوره پړانګان او د مارکو پولو پسونه، غره وزې او لوړ څړځای — یو سپر چې د امپراتوریو لپاره وکاږل شو، اوس د خپلو ژوو او خلکو لپاره ساتل کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'On 30 March 2014 the entire Wakhan District — 10,950.66 km² — was declared a national park, Afghanistan’s second.', fa: 'در ۳۰ مارچ ۲۰۱۴ سراسر ولسوالی واخان — ۱۰٬۹۵۰٫۶۶ کیلومتر مربع — پارک ملی اعلام شد، دومین پارک ملی افغانستان.', ps: 'د ۲۰۱۴ د مارچ په ۳۰مه ټوله واخان ولسوالي — ۱۰٬۹۵۰٫۶۶ مربع کیلومتره — ملي پارک اعلان شوه، د افغانستان دویم.' },
        source: 'GSLEP — Afghanistan country update (2020)',
      },
      {
        text: { en: 'The park is larger than Yellowstone and is home to some 17,000 people.', fa: 'پارک از یلوستون بزرگ‌تر است و خانهٔ نزدیک به ۱۷٬۰۰۰ تن است.', ps: 'پارک له یلوسټون څخه لوی دی او د شاوخوا ۱۷٬۰۰۰ خلکو کور دی.' },
        source: 'Bedunah et al. — “From Buffer Zone to National Park” (Springer, 2020)',
      },
      {
        text: { en: 'The park has not been officially gazetted; protection has run since 2008 with WCS assistance, and community rangers patrol it.', fa: 'پارک هنوز رسماً در جریده ثبت نشده است؛ حفاظت از ۲۰۰۸ با کمک WCS روان است، و محیط‌بانان محلی آن را گشت می‌زنند.', ps: 'پارک لا په رسمي جریده کې نه دی ثبت شوی؛ ساتنه له ۲۰۰۸ راهیسې د WCS په مرسته روانه ده، او سیمه‌ییز ساتونکي یې ګزمه کوي.' },
        source: 'Bedunah et al. — “From Buffer Zone to National Park” (Springer, 2020)',
      },
    ],
    sources: [
      { label: 'Bedunah et al. — “From Buffer Zone to National Park”, Springer (2020)', url: 'https://link.springer.com/chapter/10.1007/978-3-030-18991-4_10' },
      { label: 'GSLEP — Afghanistan country update (2020)', url: 'https://globalsnowleopard.org/afghanistan-3/' },
    ],
    credits: [
      'Hero photograph (the Sarhad plain in the Wakhan, inside the national park district): Benoît Vicart — CC0 — via Wikimedia Commons.',
    ],
    related: ['snow-leopards-wakhan', 'marco-polo-sheep', 'nuristan-national-park'],
  },
  {
    slug: 'hindu-kush-seismic-zone',
    sections: [
      {
        heading: { en: 'Two plates, one collision', fa: 'دو صفحه، یک برخورد', ps: 'دوه تختې، یو ټکر' },
        body: [
          {
            en: 'Afghanistan shakes because two pieces of the Earth’s crust are colliding beneath it: the Indian subcontinent drives northward into Eurasia at about 37 millimetres a year, and the crumpling raises the Hindu Kush, the Pamir, the Karakoram and the Himalaya.',
            fa: 'افغانستان می‌لرزد چون دو پاره از پوستهٔ زمین زیرش به هم می‌خورند: شبه‌قارهٔ هند با نزدیک به ۳۷ میلی‌متر در سال به شمال به سوی اوراسیا می‌راند، و آن چروک‌خوردن هندوکش، پامیر، قراقرم و هیمالیا را برمی‌افرازد.',
            ps: 'افغانستان لړزېږي ځکه د ځمکې د قشر دوه ټوټې تر لاندې یې ټکر کوي: د هند نیمې وچې په کال کې شاوخوا ۳۷ ملي‌متره شمال ته د اوراسیا پر لور ځي، او هغه ګونځې کېدنه هندوکش، پامیر، قراقرم او همالیا راپورته کوي.',
          },
          {
            en: 'The mountains are still rising. The strain that lifts them, stored slowly in the rock, is the same strain that lets go in seconds — as an earthquake.',
            fa: 'کوه‌ها هنوز برمی‌خیزند. فشاری که آن‌ها را بلند می‌کند، آهسته در سنگ انباشته، همان فشاری است که در ثانیه‌ها رها می‌شود — چون زلزله.',
            ps: 'غرونه لا راپورته کېږي. هغه فشار چې هغوی پورته کوي، ورو په ګټ کې راټول شوی، هماغه فشار دی چې په ثانیو کې خلاصېږي — د زلزلې په توګه.',
          },
        ],
      },
      {
        heading: { en: 'The deep earthquakes', fa: 'زلزله‌های ژرف', ps: 'ژورې زلزلې' },
        body: [
          {
            en: 'Beneath the Hindu Kush, earthquakes strike at depths no other continental region matches: events with focal depths between 70 and 300 kilometres are common here, and earthquakes have been reliably located to depths of just over 300 kilometres — among the deepest continental quakes on Earth.',
            fa: 'زیر هندوکش، زلزله‌ها در ژرفاهایی می‌زنند که هیچ منطقهٔ قاره‌ای دیگر همتایش نیست: رویدادهای با ژرفای کانونی میان ۷۰ و ۳۰۰ کیلومتر این‌جا عادی‌اند، و زلزله‌ها به‌درستی تا کمی بیش از ۳۰۰ کیلومتر ژرفا جایابی شده‌اند — از ژرف‌ترین زلزله‌های قاره‌ای زمین.',
            ps: 'تر هندوکش لاندې، زلزلې په هغو ژورو کې وهي چې هېڅ بله لویه وچه سیمه یې سیال نه لري: له ۷۰ تر ۳۰۰ کیلومترو ژورو پېښې دلته عادي دي، او زلزلې په کره توګه تر ۳۰۰ کیلومترو لږ ډېر ژورو پورې موندل شوې دي — د ځمکې له ژورو لویو وچو زلزلو څخه.',
          },
          {
            en: 'On 26 October 2015 a magnitude 7.5 earthquake struck at about 210 kilometres beneath the range, the result of reverse faulting at intermediate depth. Seven other magnitude-7-or-greater earthquakes had occurred within 250 kilometres of it over the preceding century.',
            fa: 'در ۲۶ اکتوبر ۲۰۱۵ زلزله‌ای با بزرگی ۷٫۵ در نزدیک به ۲۱۰ کیلومتر زیر رشته زد، پیامد گسلش معکوس در ژرفای میانی. هفت زلزلهٔ دیگر با بزرگی ۷ یا بیشتر در ۲۵۰ کیلومتری آن در قرن پیش از آن رخ داده بود.',
            ps: 'د ۲۰۱۵ د اکتوبر په ۲۶مه د ۷٫۵ درجې زلزله د غرونو تر لاندې شاوخوا ۲۱۰ کیلومتره ژوره ووهله، په منځنۍ ژورا کې د برعکس ګسل پایله. اووه نورې د ۷ یا ډېرې درجې زلزلې په تېره پېړۍ کې د هغې په ۲۵۰ کیلومترۍ کې شوې وې.',
          },
        ],
      },
      {
        heading: { en: 'Why depth decides', fa: 'چرا ژرفا سرنوشت می‌سازد', ps: 'ولې ژورا پرېکړه کوي' },
        body: [
          {
            en: 'Depth is mercy. A great earthquake 210 kilometres down must spend its energy through a vast body of rock before it reaches the villages above; the shaking arrives spread out, weakened by the journey.',
            fa: 'ژرفا رحمت است. زلزلهٔ بزرگی در ۲۱۰ کیلومتر ژرفا باید انرژی‌اش را از پیکر عظیمی از سنگ بگذراند پیش از آن‌که به روستاهای بالا برسد؛ لرزش پراکنده می‌رسد، از سفر ناتوان‌شده.',
            ps: 'ژورتیا رحمت دی. لویه زلزله په ۲۱۰ کیلومتره ژورا کې باید خپله انرژي د ګټ له ستری کتلې تېره کړي مخکې له دې چې پورته کلیو ته ورسېږي؛ لړزه خپره رسېږي، له سفره کمزورې شوې.',
          },
          {
            en: 'The killers are the shallow ones — the same magnitude at 10 kilometres’ depth, directly beneath mud-brick houses. Afghanistan has met both kinds, and their records are told on the earthquakes page.',
            fa: 'قاتلان آن‌های کم‌ژرفایند — همان بزرگی در ژرفای ۱۰ کیلومتر، درست زیر خانه‌های خشتی. افغانستان هر دو گونه را دیده است، و سندهایشان در صفحهٔ زلزله‌ها گفته می‌شود.',
            ps: 'وژونکي کم‌ژور دي — هماغه درجه په ۱۰ کیلومتره ژورا کې، سم تر خټینو کورونو لاندې. افغانستان دواړه ډولونه لیدلي دي، او سندونه یې د زلزلو په پاڼه کې ویل کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The India subcontinent moves northward and collides with Eurasia at about 37 mm a year.', fa: 'شبه‌قارهٔ هند به شمال می‌رود و با نزدیک به ۳۷ میلی‌متر در سال با اوراسیا برخورد می‌کند.', ps: 'د هند نیمې وچه شمال ته ځي او په کال کې شاوخوا ۳۷ ملي‌متره له اوراسیا سره ټکر کوي.' },
        source: 'USGS — Tectonic Summary, 26 Oct 2015 M7.5 event',
      },
      {
        text: { en: 'Earthquakes beneath the Hindu Kush have been reliably located to depths of just over 300 km — among the deepest continental quakes on Earth.', fa: 'زلزله‌ها زیر هندوکش به‌درستی تا کمی بیش از ۳۰۰ کیلومتر ژرفا جایابی شده‌اند — از ژرف‌ترین زلزله‌های قاره‌ای زمین.', ps: 'تر هندوکش لاندې زلزلې په کره توګه تر ۳۰۰ کیلومترو لږ ډېر ژورو پورې موندل شوې دي — د ځمکې له ژورو لویو وچو زلزلو څخه.' },
        source: 'USGS — Tectonic Summary, 26 Oct 2015 M7.5 event',
      },
      {
        text: { en: 'The 26 October 2015 magnitude 7.5 quake struck about 210 km beneath the Hindu Kush; seven other M7+ events occurred within 250 km of it in the preceding century.', fa: 'زلزلهٔ ۷٫۵ در ۲۶ اکتوبر ۲۰۱۵ نزدیک به ۲۱۰ کیلومتر زیر هندوکش زد؛ هفت رویداد دیگر M7+ در ۲۵۰ کیلومتری آن در قرن پیش از آن رخ داده بود.', ps: 'د ۲۰۱۵ د اکتوبر ۲۶مې ۷٫۵ زلزله شاوخوا ۲۱۰ کیلومتره تر هندوکش لاندې ووهله؛ اووه نورې M7+ پېښې په تېره پېړۍ کې د هغې په ۲۵۰ کیلومترۍ کې شوې وې.' },
        source: 'USGS — Tectonic Summary, 26 Oct 2015 M7.5 event',
      },
    ],
    sources: [
      { label: 'USGS — Tectonic Summary, M7.5 Hindu Kush, 26 Oct 2015', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us10003re5/executive' },
    ],
    credits: [
      'Hero photograph (the Hindu Raj and Broghil Pass from the International Space Station, astronaut photograph, June 2016): NASA Earth Science and Remote Sensing Unit — public domain — via Wikimedia Commons.',
    ],
    related: ['earthquakes-khost-herat', 'the-hindu-kush-system', 'climate-and-glaciers'],
  },
  {
    slug: 'earthquakes-khost-herat',
    sections: [
      {
        heading: { en: 'Khost, 22 June 2022', fa: 'خوست، ۲۲ جون ۲۰۲۲', ps: 'خوست، د ۲۰۲۲ د جون ۲۲مه' },
        body: [
          {
            en: 'The Khost earthquake came at 1:24 in the morning of 22 June 2022: a magnitude 5.9 earthquake struck about 46 kilometres southwest of Khost city — at only 10 kilometres’ depth, from strike-slip faulting in the plate boundary zone between the Eurasia and India plates.',
            fa: 'زلزلهٔ خوست در ساعت ۱:۲۴ بامداد ۲۲ جون ۲۰۲۲ آمد: زلزله‌ای با بزرگی ۵٫۹ نزدیک به ۴۶ کیلومتر جنوب‌غرب شهر خوست زد — در تنها ۱۰ کیلومتر ژرفا، از گسلش لغزشی در زون مرزی صفحه‌ها میان اوراسیا و هند.',
            ps: 'د خوست زلزله د ۲۰۲۲ د جون په ۲۲مه د شپې په ۱:۲۴ راغله: یوې ۵٫۹ درجې زلزلې د خوست ښار شاوخوا ۴۶ کیلومتره سویل لویدیځ ووهله — یوازې په ۱۰ کیلومتره ژورا کې، د اوراسیا او هند تختو تر پوله په ښوېدونکي ګسل کې.',
          },
          {
            en: 'In the steep villages of Khost and Paktika, built of mud brick and stone, the shallowness was everything. The U.S. Geological Survey reported the news counts of the time: over 1,000 fatalities.',
            fa: 'در روستاهای پرشیب خوست و پکتیکا، ساخته از خشت و سنگ، کم‌ژرفایی همه‌چیز بود. سازمان زمین‌شناسی ایالات متحده شمارهای خبری آن زمان را گزارش داد: بیش از ۱٬۰۰۰ کشته.',
            ps: 'د خوست او پکتیکا په لوړو کلیو کې، له خټو او ډبرو جوړو، کم‌ژورتیا هر څه وه. د متحده ایالاتو جیولوجیکي سروې د هغه وخت خبري شمېرې رپوټ کړې: له ۱٬۰۰۰ ډېر وژل شوي.',
          },
        ],
        image: {
          src: worldMedia('earthquakes-khost-herat/s1.webp'),
          credit: P('U.S. Geological Survey', 'Public domain', 'https://commons.wikimedia.org/wiki/File:2023-10-15_Herat,_Afghanistan_M6.3_earthquake_shakemap_(USGS).jpg'),
          caption: {
            en: 'The USGS ShakeMap for the fourth Herat shock, 15 October 2023 — the coloured bands are measured shaking intensity.',
            fa: 'نقشهٔ لرزش USGS برای چهارمین تکان هرات، ۱۵ اکتوبر ۲۰۲۳ — نوارهای رنگی شدت لرزش سنجیده‌شده‌اند.',
            ps: 'د USGS د لړزې نقشه د هرات د څلورم ټکان لپاره، د ۲۰۲۳ د اکتوبر ۱۵مه — رنګینې پټۍ د لړزې سنجول شوی شدت دی.',
          },
        },
      },
      {
        heading: { en: 'Herat, October 2023', fa: 'هرات، اکتوبر ۲۰۲۳', ps: 'هرات، د ۲۰۲۳ اکتوبر' },
        body: [
          {
            en: 'Sixteen months later the west shook: the Herat earthquakes. Four magnitude 6.3 earthquakes struck in nine days — two on 7 October, then on 11 and 15 October 2023 — shallow thrust-faulting quakes about 14 kilometres deep, with epicentres near Zinda Jan, northwest of Herat city.',
            fa: 'شانزده ماه بعد باختر لرزید: زلزله‌های هرات. چهار زلزله با بزرگی ۶٫۳ در نه روز زدند — دو در ۷ اکتوبر، سپس در ۱۱ و ۱۵ اکتوبر ۲۰۲۳ — زلزله‌های کم‌ژرفای گسلش فشاری در نزدیک به ۱۴ کیلومتر ژرفا، با کانون‌هایی نزدیک زنده‌جان، شمال‌غرب شهر هرات.',
            ps: 'شپاړس میاشتې وروسته لویدیځ ولړزېده: د هرات زلزلې. څلور ۶٫۳ درجې زلزلې په نهو ورځو کې ووهلې — دوه د اکتوبر په ۷مه، بیا په ۱۱مه او ۱۵مه ۲۰۲۳ — کم‌ژورې فشاري ګسل زلزلې شاوخوا ۱۴ کیلومتره ژورې، مرکزونه یې زنده‌جان ته نږدې، د هرات ښار شمال لویدیځ.',
          },
          {
            en: 'How many died is a question the sources answer differently: later compilations range from about 1,500 to about 2,400 dead. This page prints the disagreement rather than a single number — where the counters cannot agree, the honest figure is the range.',
            fa: 'چند تن مردند پرسشی است که منابع به گونه‌های متفاوت پاسخش می‌دهند: گردآوری‌های پسین از نزدیک به ۱٬۵۰۰ تا نزدیک به ۲٬۴۰۰ کشته می‌روند. این صفحه اختلاف را چاپ می‌کند نه یک عدد تنها را — جایی که شمارندگان همداستان نیستند، رقم صادقانه همان بازه است.',
            ps: 'څو مړه شول هغه پوښتنه ده چې سرچینې یې بېلابېل ځوابوي: وروستۍ راټولونې له شاوخوا ۱٬۵۰۰ تر شاوخوا ۲٬۴۰۰ مړو ځي. دا پاڼه اختلاف چاپوي نه یوازې یو شمېر — چېرته چې شمېرونکي یوه خوله نه دي، رښتینی شمېر هماغه بازه ده.',
          },
        ],
      },
      {
        heading: { en: 'The lesson of the depths', fa: 'درس ژرفاها', ps: 'د ژورو درس' },
        body: [
          {
            en: 'Set the records side by side: magnitude 7.5 at 210 kilometres deep in 2015; magnitudes 5.9 and 6.3 at 10 to 14 kilometres in 2022 and 2023. The smaller numbers struck just beneath the houses — that is the whole lesson of Afghanistan’s earthquake record.',
            fa: 'سندها را کنار هم بگذارید: بزرگی ۷٫۵ در ۲۱۰ کیلومتر ژرفا در ۲۰۱۵؛ بزرگی‌های ۵٫۹ و ۶٫۳ در ۱۰ تا ۱۴ کیلومتر در ۲۰۲۲ و ۲۰۲۳. عددهای کوچک‌تر درست زیر خانه‌ها زدند — همین تمام درس سند زلزلهٔ افغانستان است.',
            ps: 'سندونه څنګ پر څنګ کېږدئ: ۷٫۵ درجه په ۲۱۰ کیلومتره ژورا کې په ۲۰۱۵؛ ۵٫۹ او ۶٫۳ درجې په ۱۰ تر ۱۴ کیلومترو کې په ۲۰۲۲ او ۲۰۲۳. کوچني شمېرونه سم تر کورونو لاندې ووهل — همدا د افغانستان د زلزلې د سند ټول درس دی.',
          },
          {
            en: 'The villages on this ground are built by their own families, of mud brick and stone, over some of the most active earth on the planet. The science can name the faults and measure the depths; the rebuilding is the country’s own long work.',
            fa: 'روستاهای این زمین را خانواده‌های خودشان ساخته‌اند، از خشت و سنگ، بر برخی از فعال‌ترین زمین‌های سیاره. علم می‌تواند گسل‌ها را نام ببرد و ژرفاها را بسنجد؛ بازسازی کار دراز خود کشور است.',
            ps: 'د دې ځمکې کلي خپلو کورنیو جوړ کړي دي، له خټو او ډبرو، د سیارې پر ځینو تر ټولو فعالو ځمکو. علم ګسلونه نومولی او ژورې سنجولی شي؛ بیا جوړونه د هېواد خپل اوږد کار دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Khost, 22 June 2022: magnitude 5.9 at 10 km depth, about 46 km southwest of Khost; the USGS reported news counts of over 1,000 fatalities.', fa: 'خوست، ۲۲ جون ۲۰۲۲: بزرگی ۵٫۹ در ۱۰ کیلومتر ژرفا، نزدیک به ۴۶ کیلومتر جنوب‌غرب خوست؛ USGS شمارهای خبری بیش از ۱٬۰۰۰ کشته را گزارش داد.', ps: 'خوست، د ۲۰۲۲ د جون ۲۲مه: ۵٫۹ درجه په ۱۰ کیلومتره ژورا کې، د خوست شاوخوا ۴۶ کیلومتره سویل لویدیځ؛ USGS له ۱٬۰۰۰ ډېرو وژل شویو خبري شمېرې رپوټ کړې.' },
        source: 'USGS — featured story, M5.9 Khost (2022)',
      },
      {
        text: { en: 'Herat, October 2023: four magnitude 6.3 earthquakes in nine days (7, 7, 11, 15 October), shallow thrust faulting near Zinda Jan.', fa: 'هرات، اکتوبر ۲۰۲۳: چهار زلزله با بزرگی ۶٫۳ در نه روز (۷، ۷، ۱۱، ۱۵ اکتوبر)، گسلش فشاری کم‌ژرفا نزدیک زنده‌جان.', ps: 'هرات، د ۲۰۲۳ اکتوبر: څلور ۶٫۳ درجې زلزلې په نهو ورځو کې (۷، ۷، ۱۱، ۱۵ اکتوبر)، کم‌ژور فشاري ګسل زنده‌جان ته نږدې.' },
        source: 'USGS event data, via WHO EMRO Health Situation Report No. 1 (2023)',
      },
      {
        text: { en: 'Herat casualty totals conflict across sources — about 1,500 to about 2,400 dead in later compilations — so no single total is printed as fact.', fa: 'مجموع تلفات هرات میان منابع ناسازگار است — نزدیک به ۱٬۵۰۰ تا نزدیک به ۲٬۴۰۰ کشته در گردآوری‌های پسین — پس هیچ مجموع تنهایی چون حقیقت چاپ نمی‌شود.', ps: 'د هرات د تلفاتو ټولګې په سرچینو کې ناسازې دي — په وروستیو راټولونو کې شاوخوا ۱٬۵۰۰ تر شاوخوا ۲٬۴۰۰ مړه — نو هېڅ یوازې ټولګه د حقیقت په توګه نه چاپېږي.' },
        source: 'Later compilations compared in the research bank (bank 31, item 19)',
      },
    ],
    sources: [
      { label: 'USGS — Magnitude 5.9 earthquake in Khost, Afghanistan (2022)', url: 'https://www.usgs.gov/news/featured-story/magnitude-59-earthquake-khost-afghanistan' },
      { label: 'USGS — Tectonic Summary, M7.5 Hindu Kush, 26 Oct 2015 (regional seismicity record)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us10003re5/executive' },
    ],
    credits: [
      'Hero image (USGS ShakeMap of the first Herat M6.3 shock, 7 October 2023): U.S. Geological Survey — public domain — via Wikimedia Commons.',
      'Section image (USGS ShakeMap of the 15 October 2023 Herat shock): U.S. Geological Survey — public domain — via Wikimedia Commons.',
    ],
    related: ['hindu-kush-seismic-zone', 'the-hari-rud', 'the-hindu-kush-system'],
  },
  {
    slug: 'climate-and-glaciers',
    sections: [
      {
        heading: { en: 'The Third Pole’s western gate', fa: 'دروازهٔ باختری قطب سوم', ps: 'د درېیم قطب لویدیځه دروازه' },
        body: [
          {
            en: 'The Hindu Kush Himalaya stretches 3,500 kilometres from Afghanistan to Myanmar and holds the largest store of ice on Earth outside the polar regions. Its western gate stands over Afghanistan.',
            fa: 'هندوکش هیمالیا ۳٬۵۰۰ کیلومتر از افغانستان تا میانمار می‌کشد و بزرگ‌ترین انبار یخ زمین بیرون از منطقه‌های قطبی را دارد. دروازهٔ باختری‌اش بر فراز افغانستان ایستاده است.',
            ps: 'هندوکش همالیا ۳٬۵۰۰ کیلومتره له افغانستانه تر میانماره غځېږي او د قطبي سیمو بهر د ځمکې تر ټولو لویه کنګل زېرمه لري. لویدیځه دروازه یې پر افغانستان ولاړه ده.',
          },
          {
            en: 'Its ice and snow feed 12 rivers that carry freshwater to 2 billion people in 16 countries — 240 million of them in the mountains themselves and a further 1.65 billion downstream. The Amu Darya and the Helmand are among those twelve.',
            fa: 'یخ و برفش ۱۲ رود را می‌پرورد که آب شیرین را به ۲ میلیارد تن در ۱۶ کشور می‌رسانند — ۲۴۰ میلیونشان در خود کوه‌ها و ۱٫۶۵ میلیارد دیگر در پایین‌دست. آمودریا و هلمند از آن دوازده‌تایند.',
            ps: 'کنګل او واوره یې ۱۲ سیندونه خړوبوي چې خوږې اوبه ۱۶ هېوادونو کې ۲ میلیارده خلکو ته رسوي — ۲۴۰ میلیونه یې په خپلو غرونو کې او ۱٫۶۵ میلیارده نور ښکته لور ته. امو دریا او هلمند له هغو دولسو څخه دي.',
          },
        ],
      },
      {
        heading: { en: 'Melting faster', fa: 'تندتر آب‌شدن', ps: 'ګړندی ویلې کېدل' },
        body: [
          {
            en: 'The ice is going, and going faster. ICIMOD’s HI-WISE assessment found that glaciers across the region disappeared 65% faster in the 2010s than in the decade before.',
            fa: 'یخ می‌رود، و تندتر می‌رود. ارزیابی HI-WISE ایکیمود یافت که یخچال‌های سراسر منطقه در دههٔ ۲۰۱۰، ۶۵٪ تندتر از دههٔ پیش از آن ناپدید شدند.',
            ps: 'کنګل ځي، او ګړندی ځي. د ایکیموډ HI-WISE ارزونې وموندله چې د سیمې کنګلونه په ۲۰۱۰ لسیزه کې ۶۵٪ ګړندي ورک شول تر تېرې لسیزې.',
          },
          {
            en: 'The water follows a curve the assessment calls peak water: availability is expected to peak around mid-century and then decline, and snow cover is projected to fall by up to a quarter. These are projections — a modelled future, printed here with its dates.',
            fa: 'آب از خمی پیروی می‌کند که ارزیابی «اوج آب» می‌نامدش: انتظار می‌رود دسترسی نزدیک میانهٔ قرن به اوج برسد و سپس بکاهد، و پوشش برف پیش‌بینی شده تا یک‌چهارم بیفتد. این‌ها پیش‌بینی‌اند — آینده‌ای مدل‌شده، این‌جا با تاریخ‌هایش چاپ‌شده.',
            ps: 'اوبه له یوه کږلېچ څخه ځي چې ارزونه یې «د اوبو اوج» بولي: تمه ده چې شتون د پېړۍ په منځ کې اوج ته ورسېږي او بیا کم شي، او د واورې پوښ اټکل شوی چې تر څلورمې برخې ولوېږي. دا اټکلونه دي — یوه موډل شوې راتلونکې، دلته په خپلو نېټو چاپ شوې.',
          },
        ],
      },
      {
        heading: { en: 'Up to 80% by 2100', fa: 'تا ۸۰٪ تا ۲۱۰۰', ps: 'تر ۲۱۰۰ پورې تر ۸۰٪' },
        body: [
          {
            en: 'On current emissions pathways, the same assessment projects, up to 80% of the Hindu Kush Himalaya’s glacier volume could be gone by 2100 — a projection, not a measurement, and printed as one.',
            fa: 'بر مسیرهای کنونی انتشار، همان ارزیابی پیش‌بینی می‌کند، تا ۸۰٪ از حجم یخچال‌های هندوکش هیمالیا تا ۲۱۰۰ می‌تواند رفته باشد — پیش‌بینی‌ای، نه سنجشی، و چون همان چاپ شده است.',
            ps: 'په اوسنیو خپرېدو لارو، هماغه ارزونه اټکلوي، د هندوکش همالیا د کنګل تر ۸۰٪ حجم تر ۲۱۰۰ پورې ورک کېدلی شي — یو اټکل، سنجونه نه، او د هماغه په توګه چاپ شوی.',
          },
          {
            en: 'Every river in this library begins in that ice or beneath it. The long shadow of the melting roof falls on the Helmand’s fields, the Amu’s floodplains and the Hamun lakes alike.',
            fa: 'هر رود این کتابخانه در آن یخ یا زیر آن آغاز می‌شود. سایهٔ دراز بام آب‌شونده بر کشتزارهای هلمند، دشت‌های سیلابی آمو و دریاچه‌های هامون یکسان می‌افتد.',
            ps: 'د دې کتابتون هر سیند په هغه کنګل کې یا تر لاندې یې پیلېږي. د ویلې کېدونکي بام اوږد سیوری د هلمند پر کروندو، د امو پر سیلابي دښتو او د هامون پر جهیلونو یو شان لوېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Hindu Kush Himalaya stretches 3,500 km from Afghanistan to Myanmar and holds the largest volume of ice on Earth outside the polar regions.', fa: 'هندوکش هیمالیا ۳٬۵۰۰ کیلومتر از افغانستان تا میانمار می‌کشد و بزرگ‌ترین حجم یخ زمین بیرون از منطقه‌های قطبی را دارد.', ps: 'هندوکش همالیا ۳٬۵۰۰ کیلومتره له افغانستانه تر میانماره غځېږي او د قطبي سیمو بهر د ځمکې تر ټولو لوی کنګل حجم لري.' },
        source: 'ICIMOD — HI-WISE assessment (2023)',
      },
      {
        text: { en: 'Glaciers in the region disappeared 65% faster in the 2010s than in the previous decade.', fa: 'یخچال‌های منطقه در دههٔ ۲۰۱۰، ۶۵٪ تندتر از دههٔ پیش ناپدید شدند.', ps: 'د سیمې کنګلونه په ۲۰۱۰ لسیزه کې ۶۵٪ ګړندي ورک شول تر تېرې لسیزې.' },
        source: 'ICIMOD — HI-WISE assessment (2023)',
      },
      {
        text: { en: 'Projection: on current emissions pathways, up to 80% of the region’s glacier volume could be gone by 2100, and water availability is expected to peak around mid-century.', fa: 'پیش‌بینی: بر مسیرهای کنونی انتشار، تا ۸۰٪ از حجم یخچال‌های منطقه تا ۲۱۰۰ می‌تواند رفته باشد، و انتظار می‌رود دسترسی به آب نزدیک میانهٔ قرن به اوج برسد.', ps: 'اټکل: په اوسنیو خپرېدو لارو، د سیمې د کنګل تر ۸۰٪ حجم تر ۲۱۰۰ پورې ورک کېدلی شي، او تمه ده چې د اوبو شتون د پېړۍ په منځ کې اوج ته ورسېږي.' },
        source: 'ICIMOD — HI-WISE assessment (2023) — projection',
      },
    ],
    sources: [
      { label: 'ICIMOD — HI-WISE: Water, Ice, Society, and Ecosystems in the Hindu Kush Himalaya (2023)', url: 'https://hkh.icimod.org/hi-wise/' },
    ],
    credits: [
      'Hero photograph (the Hindu Kush from the International Space Station — the Panj valley, the Atrak Glacier and the high peaks, astronaut photograph): NASA Earth Science and Remote Sensing Unit — public domain — via Wikimedia Commons.',
    ],
    related: ['the-helmand', 'the-amu-darya', 'hindu-kush-seismic-zone'],
  },

  // ── Wave 14 — Economy & Craft (bank 32 §12) ───────────────────────────────
  {
    slug: 'hajigak-iron',
    sections: [
      {
        heading: { en: 'The measured mountain', fa: 'کوه سنجیده‌شده', ps: 'اندازه شوی غر' },
        body: [
          {
            en: 'In Bamyan’s hills, near the pass whose valley this page shows, the surveys found iron on a scale that fills a table rather than a sentence. The joint table of the US Geological Survey and the Afghanistan Geological Survey — published in the World Bank’s 2011 account of Afghan extractives — lists the Hajigak deposit at 2,261,200,000 tons of ore at more than 62% iron.',
            fa: 'در تپه‌های بامیان، نزدیک گذرگاهی که دره‌اش را این صفحه نشان می‌دهد، پیمایش‌ها آهن را در مقیاسی یافتند که جدول را پر می‌کند نه جمله را. جدول مشترک سازمان زمین‌شناسی آمریکا و سازمان زمین‌شناسی افغانستان — منتشرشده در روایت ۲۰۱۱ بانک جهانی از استخراجی‌های افغان — ذخیرهٔ حاجی‌گک را ۲٬۲۶۱٬۲۰۰٬۰۰۰ تن سنگ معدن با بیش از ۶۲٪ آهن فهرست می‌کند.',
            ps: 'د بامیان په غونډیو کې، هغه کوتل ته نږدې چې دره یې دا پاڼه ښيي، سروې‌ګانو اوسپنه په هغه کچه ومونده چې جدول ډکوي نه جمله. د امریکا جیولوجیکي سروې او د افغانستان جیولوجیکي سروې ګډ جدول — د نړیوال بانک په ۲۰۱۱ روایت کې د افغان استخراجي سرچینو په اړه خپور شوی — د حاجي ګک زېرمه ۲٬۲۶۱٬۲۰۰٬۰۰۰ ټنه کاني ډبره په تر ۶۲٪ زیاته اوسپنه سره فهرستوي.',
          },
          {
            en: 'Those are the figures, with their owners named — this page prints no larger claim. Booster phrases travel with deposits like this one, pinned on in a hundred retellings — and not one of them appears in the survey documents the library holds. What the table says is enough: it is one of the great unmined iron deposits of its region, stated in tons and grade.',
            fa: 'این‌ها ارقام‌اند، با نام صاحبانشان — این صفحه ادعای بزرگ‌تری چاپ نمی‌کند. عبارت‌های تبلیغی با ذخایری چون این سفر می‌کنند، در صد بازگو بر آن چسبانده‌شده — و هیچ‌یک از آن‌ها در اسناد پیمایشی کتابخانه نیست. آنچه جدول می‌گوید کافی است: یکی از ذخایر بزرگ آهن استخراج‌نشدهٔ منطقه‌اش است، گفته‌شده به تن و درجه.',
            ps: 'دا شمېرې دي، د خاوندانو په نومونو — دا پاڼه لویه دعوه نه چاپوي. تبلیغاتي عبارتونه له داسې زېرمو سره سفر کوي، په سلګونو بیا ویلو کې پرې لګول شوي — او هېڅ یو یې د کتابتون په سروې اسنادو کې نشته. هغه چې جدول وايي بس دی: دا د خپلې سیمې له لویو نه‌ایستل شویو اوسپنیزو زېرمو څخه ده، په ټنونو او درجې ویل شوې.',
          },
        ],
      },
      {
        heading: { en: 'Why it still sleeps', fa: 'چرا هنوز خفته است', ps: 'ولې لا ویده دی' },
        body: [
          {
            en: 'The World Bank’s account is clear about what stands between the table and a mine: not the geology, but everything around it. The wealth, in its framing, stays “locked in the ground pending development of supporting infrastructure” — roads, power and a railway that do not yet reach the pass.',
            fa: 'روایت بانک جهانی روشن است که چه میان جدول و معدن ایستاده: نه زمین‌شناسی، بلکه هر چیز پیرامونش. ثروت، در چارچوب آن، «در زمین قفل می‌ماند تا زیرساخت پشتیبان ساخته شود» — راه‌ها، برق و راه‌آهنی که هنوز به گذرگاه نمی‌رسند.',
            ps: 'د نړیوال بانک روایت روښانه دی چې څه د جدول او کان ترمنځ ولاړ دي: جیولوجي نه، بلکې هر څه ترې چاپېر. شتمني، د هغې په چوکاټ کې، «په ځمکه کې بنده پاتې کېږي تر څو ملاتړی زیربنا جوړه شي» — سړکونه، برېښنا او هغه اورګاډي کرښه چې لا کوتل ته نه رسېږي.',
          },
          {
            en: 'So Hajigak’s modern history is a history of paper: surveys, tables, tender documents — and a valley that herds its animals under the deposit as it always has. The same survey table lists the country’s other giant, the Aynak copper deposit at 12,340,600 tons of copper, whose own story is told elsewhere in this library.',
            fa: 'پس تاریخ مدرن حاجی‌گک تاریخ کاغذ است: پیمایش‌ها، جدول‌ها، اسناد مناقصه — و دره‌ای که حیواناتش را زیر ذخیره می‌چراند چنان‌که همیشه کرده. همان جدول پیمایش غول دیگر کشور را نیز فهرست می‌کند: ذخیرهٔ مس آینک با ۱۲٬۳۴۰٬۶۰۰ تن مس، که داستان خودش در جای دیگر این کتابخانه گفته شده.',
            ps: 'نو د حاجي ګک عصري تاریخ د کاغذ تاریخ دی: سروې‌ګانې، جدولونه، د ټینډر اسناد — او هغه دره چې خپل څاروي تر زېرمې لاندې څروي لکه تل یې چې کړي. هماغه سروې جدول د هېواد بل لوی هم فهرستوي: د آینک مسو زېرمه په ۱۲٬۳۴۰٬۶۰۰ ټنه مسو سره، چې خپله کیسه یې د دې کتابتون په بل ځای کې ویل شوې.',
          },
        ],
      },
      {
        heading: { en: 'The valley today', fa: 'دره امروز', ps: 'نن ورځ دره' },
        body: [
          {
            en: 'The photograph on this page was taken at the Hajigak Pass in 2006: brown hills, a thread of road, a village in the valley floor. Nothing in it is a mine, because there is no mine to photograph — no pit, no plant, no railway. The deposit’s whole industry, so far, is measurement.',
            fa: 'عکس این صفحه در گذرگاه حاجی‌گک در ۲۰۰۶ گرفته شده: تپه‌های قهوه‌ای، رشته‌ای از راه، دهکده‌ای در کف دره. هیچ‌چیز در آن معدن نیست، چون معدنی برای عکس گرفتن نیست — نه گودالی، نه کارخانه‌ای، نه راه‌آهنی. تمام صنعت ذخیره، تا اینجا، سنجش است.',
            ps: 'د دې پاڼې انځور په ۲۰۰۶ کې د حاجي ګک په کوتل کې اخیستل شوی: نسواري غونډۍ، د سړک یو تار، د درې په تل کې یو کلی. په کې هېڅ شی کان نه دی، ځکه د انځور اخیستو لپاره کان نشته — نه کندې، نه فابریکه، نه اورګاډي کرښه. د زېرمې ټول صنعت، تر اوسه، اندازه کول دي.',
          },
          {
            en: 'That is the honest Hajigak story this library can tell: a mountain measured to the ton by two national surveys, waiting on roads that exist, so far, only in the documents that describe them.',
            fa: 'این داستان صادقانهٔ حاجی‌گک است که این کتابخانه می‌تواند بگوید: کوهی که دو پیمایش ملی تا تن سنجیده‌اندش، در انتظار راه‌هایی که، تا اینجا، فقط در اسنادی هستند که وصفشان می‌کنند.',
            ps: 'دا هغه رښتینې د حاجي ګک کیسه ده چې دا کتابتون یې ویلی شي: یو غر چې دوو ملي سروې‌ګانو تر ټنه پورې اندازه کړی، د هغو سړکونو په تمه چې، تر اوسه، یوازې په هغو اسنادو کې شته چې بیانوي یې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The USGS–AGS resource table, published via the World Bank’s 2011 account, lists Hajigak at 2,261,200,000 tons of ore at more than 62% iron.',
          fa: 'جدول منابع USGS–AGS، منتشرشده از راه روایت ۲۰۱۱ بانک جهانی، حاجی‌گک را ۲٬۲۶۱٬۲۰۰٬۰۰۰ تن سنگ معدن با بیش از ۶۲٪ آهن فهرست می‌کند.',
          ps: 'د USGS–AGS سرچینو جدول، د نړیوال بانک د ۲۰۱۱ روایت له لارې خپور شوی، حاجي ګک ۲٬۲۶۱٬۲۰۰٬۰۰۰ ټنه کاني ډبره په تر ۶۲٪ زیاته اوسپنه سره فهرستوي.',
        },
        source: 'USGS–AGS resource table, via World Bank — Afghanistan extractives account (25 Nov 2011)',
      },
      {
        text: {
          en: 'The World Bank frames such deposits as wealth “locked in the ground pending development of supporting infrastructure”.',
          fa: 'بانک جهانی چنین ذخایری را ثروتی می‌خواند «در زمین قفل‌مانده تا زیرساخت پشتیبان ساخته شود».',
          ps: 'نړیوال بانک داسې زېرمې هغه شتمني بولي چې «په ځمکه کې بنده ده تر څو ملاتړی زیربنا جوړه شي».',
        },
        source: 'World Bank — Afghanistan extractives account (25 Nov 2011)',
      },
      {
        text: {
          en: 'The same USGS–AGS table lists the Aynak copper deposit at 12,340,600 tons of copper.',
          fa: 'همان جدول USGS–AGS ذخیرهٔ مس آینک را ۱۲٬۳۴۰٬۶۰۰ تن مس فهرست می‌کند.',
          ps: 'هماغه USGS–AGS جدول د آینک مسو زېرمه ۱۲٬۳۴۰٬۶۰۰ ټنه مس فهرستوي.',
        },
        source: 'USGS–AGS resource table, via World Bank (2011)',
      },
    ],
    sources: [
      { label: 'World Bank — Afghanistan Economic Update / extractives (25 Nov 2011)' },
    ],
    credits: [
      'Hero photograph (the Hajigak Pass): Hadi1121 — public domain — via Wikimedia Commons.',
    ],
    related: ['mes-aynak', 'the-hindu-kush-system', 'the-other-ranges'],
  },
  {
    slug: 'drapsaka-to-qataghan',
    sections: [
      {
        heading: { en: 'Drapsaka', fa: 'دراپسکه', ps: 'دراپسکه' },
        body: [
          {
            en: 'The historians who marched with Alexander name a Bactrian city: Drapsaka. The Encyclopaedia Iranica, weighing the itineraries, says Drapsaka is “usually identified” with Kondūz — Kunduz. “Usually” is the honest word, and Iranica adds the reason for care: excavations there have yet to begin.',
            fa: 'تاریخ‌نگارانی که با اسکندر راه رفتند شهری باختری را نام می‌برند: دراپسکه. دایرةالمعارف ایرانیکا، با سنجیدن مسیرها، می‌گوید دراپسکه «معمولاً» با کندز یکی دانسته می‌شود. «معمولاً» واژهٔ صادقانه است، و ایرانیکا دلیل احتیاط را می‌افزاید: کاوش‌ها آنجا هنوز آغاز نشده‌اند.',
            ps: 'هغو تاریخ لیکونکو چې له سکندر سره تللي وو یو باختري ښار نوموي: دراپسکه. ایرانیکا انسایکلوپیډیا، د لارو په کچه کولو، وايي دراپسکه «معمولاً» له کندوز سره یوه بلل کېږي. «معمولاً» رښتینې کلمه ده، او ایرانیکا د احتیاط دلیل زیاتوي: کېندنې هلته لا نه دي پیل شوې.',
          },
          {
            en: 'So the oldest name of Kunduz stands as scholarship holds it — probable, unproven, and very old: a Greek-age city on the plain where the roads from the Oxus crossings meet the roads over the Hindu Kush.',
            fa: 'پس کهن‌ترین نام کندز چنان ایستاده است که دانش آن را نگه می‌دارد — محتمل، ناثابت، و بسیار کهن: شهری از عصر یونانی بر جلگه‌ای که راه‌های گذرگاه‌های آمو با راه‌های هندوکش در آن به هم می‌رسند.',
            ps: 'نو د کندوز تر ټولو زوړ نوم هغسې ولاړ دی لکه پوهه یې ساتي — احتمالي، ناثابت، او ډېر زوړ: د یوناني پېر یو ښار پر هغه دښته چې د آمو د ګذرګاهونو لارې د هندوکش له لارو سره پکې ګډېږي.',
          },
        ],
      },
      {
        heading: { en: 'The chief city returns', fa: 'شهر اصلی بازمی‌گردد', ps: 'اصلي ښار راګرځي' },
        body: [
          {
            en: 'Greek Bactria had another capital of the east — Āy Ḵānom, the planned city on the Oxus that this library tells elsewhere. When Āy Ḵānom fell, Iranica records, the role of chief city of eastern Bactria reverted to Kondūz. The crossroads resumed its rank, and kept it.',
            fa: 'باختر یونانی پایتخت دیگری در شرق داشت — آی‌خانم، شهر نقشه‌کشیده بر آمو که این کتابخانه در جای دیگرش می‌گوید. وقتی آی‌خانم افتاد، ایرانیکا ثبت می‌کند، نقش شهر اصلی باختر شرقی به کندز بازگشت. چهارراه مقامش را از سر گرفت و نگه داشت.',
            ps: 'یوناني باختر په ختیځ کې بله پلازمېنه درلوده — آی خانم، پر آمو هغه نقشه شوی ښار چې دا کتابتون یې بل ځای وايي. کله چې آی خانم ولوېده، ایرانیکا ثبت کوي، د ختیځ باختر د اصلي ښار رول کندوز ته را وګرځېده. څلورلارې خپل مقام بیا واخیست او وساته.',
          },
          {
            en: 'Empires changed the garrisons; geography did not change its mind. A city where the river crossings, the plain’s harvests and the mountain roads all meet does not need a dynasty’s permission to matter.',
            fa: 'امپراتوری‌ها پادگان‌ها را عوض کردند؛ جغرافیا نظرش را عوض نکرد. شهری که گذرگاه‌های رود، محصول جلگه و راه‌های کوهستان همه در آن به هم می‌رسند، برای مهم‌بودن به اجازهٔ دودمانی نیاز ندارد.',
            ps: 'امپراتوریو ګارنیزونونه بدل کړل؛ جغرافیې خپل نظر بدل نه کړ. هغه ښار چې د سیند ګذرګاهونه، د دښتې حاصل او د غرونو لارې ټول پکې ګډېږي، د مهم کېدو لپاره د کورنۍ اجازې ته اړتیا نه لري.',
          },
        ],
      },
      {
        heading: { en: 'Qataghan', fa: 'قطغن', ps: 'قطغن' },
        body: [
          {
            en: 'The region had a name of its own for centuries: Qataghan. On the maps it covered what are today the provinces of Kunduz, Takhar and Baghlan, and it kept that shape until the reorganisation of 1964 divided it into modern provinces.',
            fa: 'این ناحیه قرن‌ها نام خود را داشت: قطغن. بر نقشه‌ها آنچه را می‌پوشاند که امروز ولایت‌های کندز، تخار و بغلان‌اند، و آن شکل را نگه داشت تا بازسازمان‌دهی ۱۹۶۴ آن را به ولایت‌های نوین تقسیم کرد.',
            ps: 'دې ناحیې پېړۍ خپل نوم درلود: قطغن. په نقشو کې یې هغه پوښل چې نن د کندوز، تخار او بغلان ولایتونه دي، او هغه بڼه یې وساتله تر هغه چې د ۱۹۶۴ بیا تنظیم هغه په عصري ولایتونو ووېشله.',
          },
          {
            en: 'In the 1930s and 1940s, Iranica’s survey of Afghan cities records, Qataghan was the most important development region in the country — industrial enterprises at Kondūz, at Pol-e Ḵomrī, at Baḡlān Ṣanʿatī, new cities rising on the sites of decayed older ones. Kunduz is not a new town on an old road; it is the latest layer of the north’s oldest crossroads.',
            fa: 'در دهه‌های ۱۹۳۰ و ۱۹۴۰، بررسی شهرهای افغان در ایرانیکا ثبت می‌کند، قطغن مهم‌ترین ناحیهٔ توسعه در کشور بود — مؤسسات صنعتی در کندز، در پلخمری، در بغلان صنعتی، شهرهای نو بر جای شهرهای کهن فرسوده برمی‌خاستند. کندز شهرکی نو بر راهی کهن نیست؛ تازه‌ترین لایهٔ کهن‌ترین چهارراه شمال است.',
            ps: 'په ۱۹۳۰ او ۱۹۴۰ لسیزو کې، د افغان ښارونو د ایرانیکا سروې ثبت کوي، قطغن په هېواد کې د پراختیا تر ټولو مهمه ناحیه وه — په کندوز، په پلخمري، په بغلان صنعتي کې صنعتي بنسټونه، نوي ښارونه د زړو ورستو ښارونو پر ځای راپورته کېدل. کندوز پر زړې لار نوی ښارګوټی نه دی؛ د شمال د تر ټولو زړې څلورلارې تر ټولو تازه طبقه ده.',
          },
        ],
        image: {
          src: worldMedia('drapsaka-to-qataghan/s1.webp'),
          caption: { en: 'A school building in modern Kunduz — the latest layer of the crossroads city.', fa: 'ساختمان مکتبی در کندز نوین — تازه‌ترین لایهٔ شهر چهارراه.', ps: 'په عصري کندوز کې د ښوونځي ودانۍ — د څلورلارې ښار تر ټولو تازه طبقه.' },
          credit: P('Bastian Kuhl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Afghan_Business_School_Kunduz.jpg'),
        },
      },
    ],
    facts: [
      { text: { en: 'Drapsaka is “usually identified” with Kondūz — and excavations there have yet to begin.', fa: 'دراپسکه «معمولاً» با کندز یکی دانسته می‌شود — و کاوش‌ها آنجا هنوز آغاز نشده‌اند.', ps: 'دراپسکه «معمولاً» له کندوز سره یوه بلل کېږي — او کېندنې هلته لا نه دي پیل شوې.' }, source: 'Encyclopaedia Iranica, “Bactria i”' },
      { text: { en: 'After Āy Ḵānom’s fall, the role of chief city of eastern Bactria reverted to Kondūz.', fa: 'پس از سقوط آی‌خانم، نقش شهر اصلی باختر شرقی به کندز بازگشت.', ps: 'د آی خانم تر لوېدو وروسته، د ختیځ باختر د اصلي ښار رول کندوز ته را وګرځېده.' }, source: 'Encyclopaedia Iranica, “Bactria i”' },
      { text: { en: 'Qataghan covered today’s Kunduz, Takhar and Baghlan provinces until the reorganisation of 1964.', fa: 'قطغن ولایت‌های امروز کندز، تخار و بغلان را می‌پوشاند تا بازسازمان‌دهی ۱۹۶۴.', ps: 'قطغن د نن کندوز، تخار او بغلان ولایتونه پوښل تر د ۱۹۶۴ بیا تنظیم پورې.' }, source: 'S. Bleuer, Journal of Eurasian Studies 3 (2012)' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Bactria i' },
      { label: 'Encyclopaedia Iranica — Cities v (Grötzbach)' },
      { label: 'S. Bleuer — Journal of Eurasian Studies 3 (2012)' },
    ],
    credits: [
      'Hero photograph: Bryan Hong — CC BY-SA 2.5 — via Wikimedia Commons.',
      'Section photograph: Bastian Kuhl — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['ai-khanoum', 'spinzar-cotton', 'sher-khan-bandar-bridge'],
  },

  {
    slug: 'laghman-pegmatites',
    sections: [
      {
        heading: { en: 'Veins in the Alingar country', fa: 'رگ‌ها در سرزمین الینگار', ps: 'په الینګار ځمکه کې رګونه' },
        body: [
          {
            en: 'In 1978 two mineralogists, Pierre Bariand and Jean-François Poullen, published the first scientific account of Laghman’s gem country in The Mineralogical Record. The deposits — Nilaw, Mawi, Kurgal — lie in the Alingar country: the Alingar is Laghman’s most important river, and it joins the Kabul river a few kilometres from Mehtar Lam, the provincial capital.',
            fa: 'در ۱۹۷۸ دو کان‌شناس، پییر باریان و ژان-فرانسوا پولن، نخستین گزارش علمی سرزمین گوهر لغمان را در «دِ مینرالوجیکل رکورد» نشر کردند. کان‌ها — نیلاو، ماوی، کورگال — در سرزمین الینگار خفته‌اند: الینگار مهم‌ترین رود لغمان است و چند کیلومتر از مهترلام، مرکز ولایت، به رود کابل می‌پیوندد.',
            ps: 'په ۱۹۷۸ کې دوو کان پوهانو، پییر باریان او ژان-فرانسوا پولن، د لغمان د ګوهر ځمکې لومړی علمي راپور په «د مینرالوجیکل رېکارډ» کې خپور کړ. کانې — نیلاو، ماوي، کورګال — د الینګار په ځمکه کې پرتې دي: الینګار د لغمان تر ټولو مهم سیند دی او څو کیلومتره له مهترلام، د ولایت مرکز، د کابل له سیند سره یوځای کېږي.',
          },
          {
            en: 'The stones are held in pegmatite veins — slow-cooled pockets of granite rich in the rare elements that make gem crystals. The veins run from 10 centimetres to 40 metres thick and can stretch for kilometres; some, cutting gabbro-diorite rock, run seven kilometres.',
            fa: 'سنگ‌ها در رگ‌های پگماتیتی نگه داشته شده‌اند — جیب‌های آهسته‌سردشدهٔ گرانیت غنی از عناصر نادری که بلورهای گوهر می‌سازند. رگ‌ها از ۱۰ سانتی‌متر تا ۴۰ متر ضخامت دارند و می‌توانند کیلومترها بکشند؛ برخی، که سنگ گابرو-دیوریت را می‌بُرند، هفت کیلومتر می‌دوند.',
            ps: 'ډبرې په پګماتیټي رګونو کې ساتل شوې دي — د ګرانایټ ورو سوړ شوي جیبونه چې په هغو نادرو عناصرو بډای دي چې ګوهر بلورونه جوړوي. رګونه له ۱۰ سانتي مترو تر ۴۰ مترو پنډ دي او کیلومترونه غځېدای شي؛ ځینې، چې ګابرو-ډایورایټ ډبره پرې کوي، اووه کیلومتره ځي.',
          },
        ],
        image: {
          src: worldMedia('laghman-pegmatites/s1.webp'),
          caption: { en: 'The Mawi spodumene — from Laghman’s pegmatites, the 1978 account’s flagship crystal.', fa: 'اسپودومین ماوی — از پگماتیت‌های لغمان، بلور پرچم‌دار گزارش ۱۹۷۸.', ps: 'د ماوي سپوډومین — د لغمان له پګماتیټونو، د ۱۹۷۸ راپور سر بلور.' },
          credit: P('Robert M. Lavinsky', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Spodumene-258285.jpg'),
        },
      },
      {
        heading: { en: 'Two-metre crystals', fa: 'بلورهای دومتری', ps: 'دوه متره بلورونه' },
        body: [
          {
            en: 'At Mawi the spodumene crystals reach two metres long — single crystals taller than the men who dig them — and run the full spodumene palette: green, blue, pink, yellow, colourless. Beside them come beryl in morganite and aquamarine, and tricoloured tourmaline. At Nilaw the prize is kunzite, the lilac-pink spodumene named for the gemologist G.F. Kunz, with multicoloured tourmaline, beryl and the rare mineral pollucite.',
            fa: 'در ماوی بلورهای اسپودومین به دو متر می‌رسند — بلورهای تنهایی بلندتر از مردانی که می‌کَنندشان — و سراسر پالت اسپودومین را می‌دوند: سبز، آبی، صورتی، زرد، بی‌رنگ. کنارشان بریل در مورگانیت و آکوامارین می‌آید، و تورمالین سه‌رنگ. در نیلاو جایزه کونزیت است، اسپودومین یاسی-صورتی نام‌گرفته به نام گوهرشناس جی.اف. کونز، با تورمالین چندرنگ، بریل و کانی نادر پولوسیت.',
            ps: 'په ماوي کې د سپوډومین بلورونه دوو مترو ته رسېږي — یوازې بلورونه تر هغو سړیو اوږده چې کېندي یې — او د سپوډومین ټوله پیلټ چلوي: شین، اسماني، ګلابي، ژېړ، بې رنګه. څنګ ته یې په مورګانایټ او اکوامارین کې بیریل راځي، او درې رنګه ټورمالین. په نیلاو کې جایزه کونزایټ دی، هغه بنفش-ګلابي سپوډومین چې د ګوهر پوه جي.ایف. کونز په نوم نومول شوی، له څو رنګه ټورمالین، بیریل او نادر کاني پولوسایټ سره.',
          },
          {
            en: 'The 1985 GIA account from the other side of the trade confirms the scale: since the early 1970s the Kolum district — a gem region crossing the provinces of Laghman and Kunar — had produced “hundreds of thousands of carats” of tourmaline, together with fine kunzite. This is not a curiosity deposit; it is one of the world’s serious pegmatite fields.',
            fa: 'گزارش ۱۹۸۵ GIA از سوی دیگر تجارت مقیاس را تأیید می‌کند: از آغاز دههٔ ۱۹۷۰ ناحیهٔ کولوم — ناحیهٔ گوهری که از ولایت‌های لغمان و کنر می‌گذرد — «صدها هزار قیراط» تورمالین ساخته بود، همراه با کونزیت نفیس. این کانی کنجکاوی نیست؛ یکی از میدان‌های جدی پگماتیتی جهان است.',
            ps: 'د ۱۹۸۵ د GIA راپور د سوداګرۍ له بلې خوا کچه تاییدوي: د ۱۹۷۰ لسیزې له پیل راهیسې د کولوم ناحیې — هغه ګوهر ناحیه چې د لغمان او کونړ له ولایتونو اوړي — «سلګونه زره کراټ» ټورمالین جوړ کړی و، له نفيس کونزایټ سره. دا د کنجکاوۍ کان نه دی؛ دا د نړۍ له جدي پګماتیټي میدانونو څخه یو دی.',
          },
        ],
      },
      {
        heading: { en: '1973: the first recorded harvest', fa: '۱۹۷۳: نخستین برداشت ثبت‌شده', ps: '۱۹۷۳: لومړی ثبت شوی حاصل' },
        body: [
          {
            en: 'The 1978 account even preserves the first harvest figures: in July 1973 some 420 kilograms of spodumene were taken out, and in October–November another 176 kilograms. Small numbers, hand-dug — but dated, weighed and published: the moment Laghman’s gems entered the written record as an industry.',
            fa: 'گزارش ۱۹۷۸ حتی ارقام نخستین برداشت را نگه داشته است: در جولای ۱۹۷۳ نزدیک ۴۲۰ کیلوگرم اسپودومین بیرون آورده شد، و در اکتبر–نوامبر ۱۷۶ کیلوگرم دیگر. شمارهای کوچک، با دست کنده‌شده — اما تاریخ‌دار، وزن‌شده و نشرشده: لحظه‌ای که گوهرهای لغمان چون صنعت وارد ثبت مکتوب شدند.',
            ps: 'د ۱۹۷۸ راپور ان د لومړي حاصل شمېرې ساتلې دي: د ۱۹۷۳ په جولای کې نږدې ۴۲۰ کیلوګرامه سپوډومین راوویستل شو، او په اکتوبر–نومبر کې ۱۷۶ کیلوګرامه نور. کوچنۍ شمېرې، په لاس کېندل شوې — خو نېټه لرونکې، تلل شوې او خپرې شوې: هغه شېبه چې د لغمان ګوهرونه د صنعت په توګه لیکلي ثبت ته ننوتل.',
          },
          {
            en: 'The same account carries its own quiet scandal, dated 1978 and printed here with its date: Afghan law reserved the exploitation of the deposits to the Ministry of Mines — yet gem hunters were selling Laghman stones in Kabul, in Peshawar, in Gilgit, “and even Tucson”. The stones have always travelled further than the law.',
            fa: 'همان گزارش رسوایی خاموش خودش را دارد، تاریخ‌دار ۱۹۷۸ و اینجا با تاریخ‌اش چاپ‌شده: قانون افغانستان بهره‌برداری از کان‌ها را برای وزارت معادن نگه داشته بود — با این همه شکارچیان گوهر سنگ‌های لغمان را در کابل، در پشاور، در گلگت می‌فروختند، «و حتی توسان». سنگ‌ها همیشه دورتر از قانون سفر کرده‌اند.',
            ps: 'هماغه راپور خپل غلی رسوایي لري، ۱۹۷۸ نېټه لرونکی او دلته په نېټه یې چاپ شوی: د افغانستان قانون د کانونو ګټه اخیستنه د کانونو وزارت ته ساتلې وه — خو بیا هم ګوهر ښکاریانو د لغمان ډبرې په کابل، په پېښور، په ګلګت کې پلورلې، «او ان توسان کې». ډبرې تل له قانون څخه لرې سفر کړی دی.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Mawi’s spodumene crystals reach two metres; the same field carries morganite, aquamarine and tricoloured tourmaline.', fa: 'بلورهای اسپودومین ماوی به دو متر می‌رسند؛ همان میدان مورگانیت، آکوامارین و تورمالین سه‌رنگ دارد.', ps: 'د ماوي د سپوډومین بلورونه دوو مترو ته رسېږي؛ هماغه میدان مورګانایټ، اکوامارین او درې رنګه ټورمالین لري.' }, source: 'Bariand & Poullen, The Mineralogical Record 9(5) (1978)' },
      { text: { en: 'The Kolum gem district, crossing Laghman and Kunar, produced “hundreds of thousands of carats” of tourmaline by the mid-1980s.', fa: 'ناحیهٔ گوهر کولوم، که از لغمان و کنر می‌گذرد، تا میانهٔ دههٔ ۱۹۸۰ «صدها هزار قیراط» تورمالین ساخته بود.', ps: 'د کولوم ګوهر ناحیه، چې له لغمان او کونړ اوړي، د ۱۹۸۰ لسیزې تر منځ «سلګونه زره کراټ» ټورمالین جوړ کړی و.' }, source: 'Gems & Gemology (GIA), Winter 1985' },
      { text: { en: 'In 1973 the recorded harvest was 420 kg of spodumene in July and 176 kg in October–November.', fa: 'در ۱۹۷۳ برداشت ثبت‌شده ۴۲۰ کیلوگرم اسپودومین در جولای و ۱۷۶ کیلوگرم در اکتبر–نوامبر بود.', ps: 'په ۱۹۷۳ کې ثبت شوی حاصل په جولای کې ۴۲۰ کیلوګرامه سپوډومین او په اکتوبر–نومبر کې ۱۷۶ کیلوګرامه و.' }, source: 'Bariand & Poullen, The Mineralogical Record 9(5) (1978)' },
    ],
    sources: [
      { label: 'Bariand & Poullen — The pegmatites of Laghman, Afghanistan (The Mineralogical Record, 1978)' },
      { label: 'Gems & Gemology (GIA) — Winter 1985' },
    ],
    credits: [
      'Hero photograph: Vzb83 — CC BY-SA 3.0 — via Wikimedia Commons (a spodumene crystal; not a Laghman specimen).',
      'Section photograph: Robert M. Lavinsky — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['lampaka-kingdom', 'pech-pegmatites', 'kunar-river'],
  },
  {
    slug: 'paktika-earthquake',
    sections: [
      {
        heading: { en: '1:24 a.m.', fa: '۱:۲۴ بامداد', ps: 'د شپې ۱:۲۴' },
        body: [
          {
            en: 'At 1:24 in the morning of 22 June 2022, the earth moved 10 kilometres beneath the hills southwest of Khost. The United States Geological Survey measured a magnitude 5.9 earthquake, about 46 kilometres southwest of Khost city, a strike-slip rupture in the restless boundary zone where the Indian plate drives into Eurasia.',
            fa: 'در ۱:۲۴ بامداد ۲۲ جون ۲۰۲۲، زمین ۱۰ کیلومتر زیر تپه‌های جنوب‌غرب خوست جنبید. سازمان زمین‌شناسی ایالات متحده زلزله‌ای به بزرگی ۵٫۹ اندازه گرفت، نزدیک ۴۶ کیلومتر جنوب‌غرب شهر خوست، گسلشی لغزشی در ناحیهٔ ناآرام مرزی آنجا که صفحهٔ هند به اوراسیا می‌راند.',
            ps: 'د ۲۰۲۲ د جون ۲۲ د شپې په ۱:۲۴، ځمکه د خوست سوېل لوېدیځ غونډیو لاندې ۱۰ کیلومتره وخوځېده. د متحده ایالاتو ځمکپوهنې ادارې د ۵٫۹ کچې زلزله اندازه کړه، نږدې ۴۶ کیلومتره د خوست ښار سوېل لوېدیځ، په هغه ناکراره سرحدي سیمه کې یو سټرایک-سلپ ماتېدنه چې د هند تخته یوریشیا ته ځي.',
          },
          {
            en: 'It struck the poorest corner of the southeast at the hour when every house was full: mud-brick and stone homes across the border districts of Paktika and Khost, asleep under one roof.',
            fa: 'به فقیرترین گوشهٔ جنوب‌شرق زد در ساعتی که هر خانه پر بود: خانه‌های خشت‌و‌سنگی در سراسر ولسوالی‌های مرزی پکتیکا و خوست، خفته زیر یک بام.',
            ps: 'هغه یې د سوېل ختیځ تر ټولو بېوزله کونج په هغه ساعت وواهه چې هر کور ډک و: د خټو او ډبرو کورونه د پکتیکا او خوست په سرحدي ولسوالیو کې، تر یوه چت لاندې ویده.',
          },
        ],
      },
      {
        heading: { en: 'The toll, date-stamped', fa: 'تلفات، با تاریخ', ps: 'مرګ ژوبله، په نېټه' },
        body: [
          {
            en: 'The numbers that follow are printed with their date and their source, because early counts in any disaster are wrong and this library will not launder them into certainty. The World Health Organization’s Situation Report No. 8 of 3 July 2022, citing the Ministry of Public Health’s figures of 26 June, records 1,036 people dead and 2,949 injured, with some 4,500 houses damaged.',
            fa: 'شمارهای پیش رو با تاریخ و منبع‌شان چاپ می‌شوند، چون شمارهای آغازین در هر فاجعه‌ای نادرست‌اند و این کتابخانه آنان را به یقین نخواهد شست. گزارش وضعیتی شمارهٔ ۸ سازمان جهانی صحت، ۳ جولای ۲۰۲۲، با استناد به ارقام ۲۶ جون وزارت صحت عامه، ۱٬۰۳۶ کشته و ۲٬۹۴۹ زخمی ثبت می‌کند، با نزدیک ۴٬۵۰۰ خانهٔ آسیب‌دیده.',
            ps: 'راتلونکې شمېرې په نېټه او سرچینه یې چاپېږي، ځکه په هر ناورین کې لومړنۍ شمېرې ناسمې وي او دا کتابتون به هغه په یقین بدلې نه کړي. د نړیوال روغتیایي سازمان وضعیتي راپور ګڼه ۸، د ۲۰۲۲ د جولای ۳، د عامه روغتیا وزارت د جون ۲۶ شمېرو ته په استناد، ۱٬۰۳۶ مړه او ۲٬۹۴۹ ټپیان ثبت کوي، له نږدې ۴٬۵۰۰ زیانمنو کورونو سره.',
          },
          {
            en: 'The same report counts 361,634 people across 17 districts in the affected area — in Paktika the districts of Giyan, Barmal, Ziruk and Nika, and in Khost the district of Spera. Giyan, the closest to the epicentre, was the worst struck.',
            fa: 'همان گزارش ۳۶۱٬۶۳۴ تن را در ۱۷ ولسوالی در ناحیهٔ آسیب‌دیده می‌شمارد — در پکتیکا ولسوالی‌های گیان، برمل، زیروک و نیکه، و در خوست ولسوالی سپیره. گیان، نزدیک‌ترین به کانون، بدترین ضربه را خورد.',
            ps: 'هماغه راپور ۳۶۱٬۶۳۴ کسان په زیانمنه سیمه کې په ۱۷ ولسوالیو کې شمېري — په پکتیکا کې د ګیان، برمل، زیړوک او نیکه ولسوالۍ، او په خوست کې د سپیرې ولسوالۍ. ګیان، مرکز ته تر ټولو نږدې، تر ټولو بد ځپل شو.',
          },
        ],
      },
      {
        heading: { en: 'Why this page exists', fa: 'چرا این صفحه هست', ps: 'دا پاڼه ولې شته' },
        body: [
          {
            en: 'Paktika’s other stories in this library are old — a Greek historian’s maybe, a province drawn on maps in living memory. This one is neither old nor maybe. It is the night the province the world least noticed became, for a week, the place the world watched — and then, mostly, stopped watching.',
            fa: 'داستان‌های دیگر پکتیکا در این کتابخانه کهن‌اند — شایدِ تاریخ‌نگاری یونانی، ولایتی که در خاطرهٔ زنده بر نقشه‌ها کشیده شد. این یکی نه کهن است نه شاید. شبی است که ولایتی که جهان کمترین توجه را به آن داشت برای یک هفته جایی شد که جهان می‌دید — و سپس، بیشتر، از دیدن ایستاد.',
            ps: 'د پکتیکا نورې کیسې په دې کتابتون کې زړې دي — د یوناني تاریخ لیکونکي شاید، یو ولایت چې په ژوندۍ خاطره کې پر نقشو راښکل شو. دا یو نه زوړ دی نه شاید. دا هغه شپه ده چې هغه ولایت چې نړۍ ورته لږ پام کاوه د یوې اونۍ لپاره هغه ځای شو چې نړۍ کاته — او بیا، ډېر، له کتلو ودرېده.',
          },
          {
            en: 'The map on this page is the seismologists’ own: the USGS ShakeMap of the event, the instrument record of where the shaking was strongest. The houses that fell were not on any map. That difference — between what instruments record and what villages bury — is the last fact of the story, and it needs no numbers.',
            fa: 'نقشهٔ این صفحه از خود لرزه‌نگاران است: نقشهٔ لرزش USGS از رویداد، ثبت ابزاری آنجا که لرزیدن قوی‌ترین بود. خانه‌هایی که افتادند بر هیچ نقشه‌ای نبودند. آن تفاوت — میان آنچه ابزارها ثبت می‌کنند و آنچه روستاها دفن می‌کنند — واپسین واقعیت داستان است، و به هیچ شماری نیاز ندارد.',
            ps: 'د دې پاڼې نقشه پخپله د زلزله پوهانو ده: د پېښې د USGS شېک مېپ، د هغه ځای ابزاری ثبت چې لړزېدنه پکې تر ټولو پیاوړې وه. هغه کورونه چې ولوېدل پر هېڅ نقشه نه وو. هغه توپیر — د هغه ترمنځ چې وسایل ثبت کوي او هغه چې کلي ښخوي — د کیسې وروستی حقیقت دی، او هېڅ شمېرې ته اړتیا نه لري.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'USGS: magnitude 5.9, 22 June 2022 at 1:24 a.m. local, 10 km deep, about 46 km southwest of Khost.', fa: 'USGS: بزرگی ۵٫۹، ۲۲ جون ۲۰۲۲ در ۱:۲۴ بامداد محلی، ۱۰ کیلومتر ژرفا، نزدیک ۴۶ کیلومتر جنوب‌غرب خوست.', ps: 'USGS: کچه ۵٫۹، د ۲۰۲۲ جون ۲۲ د شپې ۱:۲۴ ځایي، ۱۰ کیلومتره ژوره، نږدې ۴۶ کیلومتره د خوست سوېل لوېدیځ.' }, source: 'United States Geological Survey, event record' },
      { text: { en: 'WHO SitRep No. 8 (3 July 2022), citing MoPH (26 June): 1,036 dead, 2,949 injured, some 4,500 houses damaged.', fa: 'گزارش وضعیتی شمارهٔ ۸ WHO (۳ جولای ۲۰۲۲)، با استناد به وزارت صحت عامه (۲۶ جون): ۱٬۰۳۶ کشته، ۲٬۹۴۹ زخمی، نزدیک ۴٬۵۰۰ خانهٔ آسیب‌دیده.', ps: 'د WHO وضعیتي راپور ګڼه ۸ (د ۲۰۲۲ جولای ۳)، د عامه روغتیا وزارت (جون ۲۶) په استناد: ۱٬۰۳۶ مړه، ۲٬۹۴۹ ټپیان، نږدې ۴٬۵۰۰ زیانمن کورونه.' }, source: 'WHO EMRO, Situation Report No. 8 (3 July 2022)' },
      { text: { en: 'The affected districts named by WHO: Giyan, Barmal, Ziruk and Nika in Paktika; Spera in Khost — 361,634 people in 17 districts.', fa: 'ولسوالی‌های آسیب‌دیده نام‌برده از سوی WHO: گیان، برمل، زیروک و نیکه در پکتیکا؛ سپیره در خوست — ۳۶۱٬۶۳۴ تن در ۱۷ ولسوالی.', ps: 'د WHO نومول شوې زیانمنې ولسوالۍ: ګیان، برمل، زیړوک او نیکه په پکتیکا کې؛ سپیره په خوست کې — ۳۶۱٬۶۳۴ کسان په ۱۷ ولسوالیو کې.' }, source: 'WHO EMRO, Situation Report No. 8 (3 July 2022)' },
    ],
    sources: [
      { label: 'USGS — M 5.9 earthquake, 46 km SW of Khōst, 22 June 2022', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000hqjb/executive' },
      { label: 'WHO EMRO — Afghanistan Earthquake Situation Report No. 8 (3 July 2022)' },
    ],
    credits: [
      'Hero image: United States Geological Survey — public domain — via Wikimedia Commons (ShakeMap of the 22 June 2022 earthquake).',
    ],
    related: ['paktika-herodotus', 'paktika-province-birth', 'khost-rebellion-1924'],
  },
  {
    slug: 'pech-pegmatites',
    sections: [
      {
        heading: { en: 'The Pech valley field', fa: 'میدان درهٔ پیچ', ps: 'د پیچ درې میدان' },
        body: [
          {
            en: 'The Darra-i-Pech — the Pech valley — cuts through Kunar from the Nuristan border down to Asadabad, and its pegmatites are the province’s mineral signature: veins of coarse granite carrying beryl, tourmaline and kunzite, catalogued in the USGS’s world database of gem deposits (Orris & Bliss, Open-File Report 02-110, 2002) and listed locality by locality on Mindat.',
            fa: 'درهٔ پیچ از مرز نورستان تا اسعدآباد کنر را می‌بُرد، و پگماتیت‌هایش امضای کانی ولایت‌اند: رگ‌هایی از گرانیت درشت که بریل، تورمالین و کونزیت دارند، فهرست‌شده در پایگاه دادهٔ جهانی کان‌های گوهر USGS (اوریس و بلیس، گزارش پروندهٔ باز ۰۲-۱۱۰، ۲۰۰۲) و محل به محل در میندات فهرست‌شده.',
            ps: 'د پیچ دره له نورستان پولې تر اسعد آباد پورې کونړ پرې کوي، او پګماتیټونه یې د ولایت کاني لاسلیک دي: د غټ ګرانایټ رګونه چې بیریل، ټورمالین او کونزایټ لري، د USGS د ګوهر کانونو په نړیوال ډیټابیس کې کټالوګ شوي (اوریس او بلیس، پرانیستی راپور ۰۲-۱۱۰، ۲۰۰۲) او ځای په ځای په مینډاټ کې لېست شوي.',
          },
          {
            en: 'The field’s classic description is again Bariand’s, from the same 1978 expedition literature that documented Laghman: at Gur-Salak he records “splendid crystals, especially of beryl” — the mineralogist’s superlative, rationed across a long paper, spent here.',
            fa: 'توصیف کلاسیک میدان باز از باریان است، از همان ادبیات سفر ۱۹۷۸ که لغمان را مستند کرد: در گور-سالاک او «بلورهای باشکوه، به‌ویژه از بریل» ثبت می‌کند — صفت عالی کان‌شناس، که در سراسر مقاله‌ای دراز جیره‌بندی شده، اینجا خرج شده.',
            ps: 'د میدان کلاسیک بیان بیا د باریان دی، له هماغه ۱۹۷۸ سفر ادبیاتو چې لغمان یې مستند کړ: په ګور-سالاک کې هغه «ښکلي بلورونه، په ځانګړي ډول د بیریل» ثبت کوي — د کان پوه تر ټولو لوړ صفت، چې په اوږده مقاله کې جیره شوی، دلته لګول شوی.',
          },
        ],
        image: {
          src: worldMedia('pech-pegmatites/s1.webp'),
          caption: { en: 'Morganite, elbaite, kunzite, albite and quartz — the pegmatite suite the Pech shares with Laghman.', fa: 'مورگانیت، البایت، کونزیت، آلبیت و کوارتز — مجموعهٔ پگماتیتی که پیچ با لغمان شریک است.', ps: 'مورګانایټ، البایټ، کونزایټ، البایټ او کوارټز — هغه پګماتیټي ټولګه چې پیچ یې له لغمان سره شریکوي.' },
          credit: P('Eunostos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A9ryl_morganite,_elba%C3%AFte,_spodum%C3%A8ne_kunzite,_albite_et_quartz.png'),
        },
      },
      {
        heading: { en: 'Kantiwa and the beryllium years', fa: 'کانتیوا و سال‌های بریلیم', ps: 'کانټیوا او د بیریلیم کلونه' },
        body: [
          {
            en: 'Kantiwa, in the same field, yielded tourmaline and kunzite of gem grade. And Kunar’s pegmatites hold a distinction inside the country’s gem story: beryllium was the Kunar field’s only industrial element — the one metal mined here as industry rather than as gems — while across the provincial line, Laghman’s veins were prospected for gems alone.',
            fa: 'کانتیوا، در همان میدان، تورمالین و کونزیت گوهرین داد. و پگماتیت‌های کنر تمایزی در داستان گوهر کشور دارند: بریلیم تنها عنصر صنعتی میدان کنر بود — تنها فلزی که اینجا چون صنعت کنده شد نه چون گوهر — در حالی که آن سوی خط ولایتی، رگ‌های لغمان تنها برای گوهرها کاوش می‌شدند.',
            ps: 'کانټیوا، په هماغه میدان کې، ګوهرین ټورمالین او کونزایټ ورکړل. او د کونړ پګماتیټونه د هېواد په ګوهر کیسه کې یو ځانګړتیا لري: بیریلیم د کونړ د میدان یوازې صنعتي عنصر و — یوازې هغه فلز چې دلته د صنعت په توګه وکېندل شو نه د ګوهر په توګه — په داسې حال کې چې د ولایتي کرښې هاخوا، د لغمان رګونه یوازې د ګوهرونو لپاره څېړل کېدل.',
          },
          {
            en: 'Two neighbouring valleys, one mountain system, two different economies of stone: industry on the Kunar side, jewels on the Laghman side. The mountains did not draw that line — the markets did.',
            fa: 'دو درهٔ همسایه، یک نظام کوهستانی، دو اقتصاد متفاوت سنگ: صنعت در سوی کنر، جواهر در سوی لغمان. کوه‌ها آن خط را نکشیدند — بازارها کشیدند.',
            ps: 'دوه ګاونډۍ درې، یو غرنی نظام، د ډبرو دوه بېل اقتصادونه: صنعت د کونړ په خوا، ګوهرونه د لغمان په خوا. غرونو هغه کرښه ونه کاږله — بازارونو وکاږله.',
          },
        ],
      },
      {
        heading: { en: 'Still being dated', fa: 'هنوز تاریخ‌گذاری می‌شود', ps: 'لا نېټه ورکول کېږي' },
        body: [
          {
            en: 'The field is not a closed book. In 2024, researchers published uranium–lead dating of apatite crystals from Dara-e-Pech (Lai, Xu & Zhao, Crystals 14(1)) — laboratory work pinning ages on the valley’s mineralisation, the newest science on some of the oldest-worked veins in the Hindu Kush.',
            fa: 'میدان کتابی بسته نیست. در ۲۰۲۴ پژوهشگران تاریخ‌گذاری اورانیوم–سرب بلورهای آپاتیت از درهٔ پیچ را نشر کردند (لای، شو و ژائو، کریستالز ۱۴(۱)) — کار آزمایشگاهی که بر کان‌سازی دره عمر می‌گذارد، تازه‌ترین دانش بر برخی از کهن‌ترین رگ‌های کارشدهٔ هندوکش.',
            ps: 'میدان تړلی کتاب نه دی. په ۲۰۲۴ کې څېړونکو له پیچ درې څخه د اپاټایټ بلورونو یورانیم-سرب نېټه ورکول خپاره کړل (لای، شو او ژاو، کرسټالز ۱۴(۱)) — لابراتواري کار چې د درې پر کاني کېدو عمر ږدي، پر ځینو د هندوکش تر ټولو زړو کار شویو رګونو تر ټولو نوی پوهه.',
          },
          {
            en: 'That is the Pech’s honest present tense: a field described by French mineralogists in 1978, catalogued by the USGS in 2002, and still being measured, crystal by crystal, in the journals of the 2020s.',
            fa: 'این زمان حال صادقانهٔ پیچ است: میدانی که کان‌شناسان فرانسوی در ۱۹۷۸ توصیف کردند، USGS در ۲۰۰۲ فهرست کرد، و هنوز بلور به بلور، در مجله‌های دههٔ ۲۰۲۰ اندازه می‌شود.',
            ps: 'دا د پیچ رښتینی اوسنی وخت دی: هغه میدان چې فرانسوي کان پوهانو په ۱۹۷۸ کې بیان کړ، USGS په ۲۰۰۲ کې کټالوګ کړ، او لا بلور په بلور، د ۲۰۲۰ لسیزې په مجلو کې اندازه کېږي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Bariand recorded “splendid crystals, especially of beryl” at Gur-Salak in the Pech field.', fa: 'باریان «بلورهای باشکوه، به‌ویژه از بریل» را در گور-سالاک در میدان پیچ ثبت کرد.', ps: 'باریان په ګور-سالاک کې د پیچ په میدان کې «ښکلي بلورونه، په ځانګړي ډول د بیریل» ثبت کړل.' }, source: 'Bariand & Poullen, The Mineralogical Record 9(5) (1978)' },
      { text: { en: 'Beryllium was the Kunar field’s only industrial element; Laghman’s veins were prospected for gems alone.', fa: 'بریلیم تنها عنصر صنعتی میدان کنر بود؛ رگ‌های لغمان تنها برای گوهرها کاوش می‌شدند.', ps: 'بیریلیم د کونړ د میدان یوازې صنعتي عنصر و؛ د لغمان رګونه یوازې د ګوهرونو لپاره څېړل کېدل.' }, source: 'Bariand & Poullen, The Mineralogical Record 9(5) (1978)' },
      { text: { en: 'The Darra-i-Pech field is catalogued in USGS Open-File Report 02-110 (Orris & Bliss, 2002).', fa: 'میدان درهٔ پیچ در گزارش پروندهٔ باز ۰۲-۱۱۰ USGS فهرست شده است (اوریس و بلیس، ۲۰۰۲).', ps: 'د پیچ درې میدان د USGS په پرانیستي راپور ۰۲-۱۱۰ کې کټالوګ شوی دی (اوریس او بلیس، ۲۰۰۲).' }, source: 'USGS Open-File Report 02-110 (2002)' },
    ],
    sources: [
      { label: 'Bariand & Poullen — The pegmatites of Laghman, Afghanistan (The Mineralogical Record, 1978)' },
      { label: 'Orris & Bliss — Mines and Mineral Occurrences of Afghanistan (USGS Open-File Report 02-110, 2002)', url: 'https://pubs.usgs.gov/of/2002/0110/' },
      { label: 'Lai, Xu & Zhao — U-Pb dating of apatite from Dara-e-Pech (Crystals 14(1), 2024)' },
    ],
    credits: [
      'Hero photograph: Marie-Lan Taÿ Pamart — CC BY 4.0 — via Wikimedia Commons.',
      'Section photograph: Eunostos — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['laghman-pegmatites', 'kunar-river', 'kunar-deodar'],
  },
  {
    slug: 'kunar-river',
    sections: [
      {
        heading: { en: 'Four names, one water', fa: 'چهار نام، یک آب', ps: 'څلور نومونه، یوې اوبه' },
        body: [
          {
            en: 'One river, four names. It is born the Mastuj in the high valleys below the Chiantar glacier in Chitral; it runs south as the Chitral river; at Arandu it crosses into Afghanistan and becomes the Kunar; and far below, past Jalalabad, it gives its water to the Kabul river — which carries it, by Attock, into the Indus.',
            fa: 'یک رود، چهار نام. مستوج زاده می‌شود در دره‌های بلند زیر یخچال چیانتار در چترال؛ چون رود چترال به جنوب می‌دود؛ در ارندو به افغانستان درمی‌آید و کنر می‌شود؛ و بسی پایین‌تر، پس از جلال‌آباد، آبش را به رود کابل می‌دهد — که آن را، از اتک، به سند می‌برد.',
            ps: 'یو سیند، څلور نومونه. هغه مستوج زېږي د چترال په چیانټار کنګل لاندې لوړو درو کې؛ د چترال سیند په توګه سوېل ته ځي؛ په ارندو کې افغانستان ته اوړي او کونړ کېږي؛ او ډېر ښکته، له جلال آباد وروسته، خپلې اوبه د کابل سیند ته ورکوي — چې هغه، له اټک څخه، سند ته وړي.',
          },
          {
            en: 'The Kabul University hydrology study of 2022 (Reshteen and colleagues) states the hierarchy in one line: the Kabul river’s largest tributary is the Kunar. The apprentice outflows the master.',
            fa: 'مطالعهٔ آب‌شناسی پوهنتون کابل ۲۰۲۲ (رشتین و همکاران) سلسله‌مراتب را در یک سطر می‌گوید: بزرگ‌ترین شاخهٔ رود کابل کنر است. شاگرد از استاد بیش آب دارد.',
            ps: 'د کابل پوهنتون د ۲۰۲۲ اوبو پوهنې مطالعه (رشتین او همکاران) درجه په یوه کرښه کې وايي: د کابل سیند تر ټولو لوی مرستیال کونړ دی. شاګرد له استاد ډېرې اوبه لري.',
          },
        ],
      },
      {
        heading: { en: 'The confluences', fa: 'پیوندگاه‌ها', ps: 'یوځای کېدنې' },
        body: [
          {
            en: 'The Kunar is a river of confluences. At Asadabad — the town the older maps call Chaghasarai — the Pech river comes down out of its gem valleys and joins it. The Bashgal river comes down from Nuristan and joins it too. Each junction is a valley civilisation meeting another: Nuristan’s, the Pech’s, Chitral’s.',
            fa: 'کنر رودی از پیوندگاه‌هاست. در اسعدآباد — شهری که نقشه‌های کهن‌تر چغه‌سرای می‌خوانندش — رود پیچ از دره‌های گوهرش پایین می‌آید و به آن می‌پیوندد. رود بشگال از نورستان پایین می‌آید و او نیز می‌پیوندد. هر پیوندگاه برخورد تمدنی دره‌ای با دیگری است: نورستان، پیچ، چترال.',
            ps: 'کونړ د یوځای کېدنو سیند دی. په اسعد آباد کې — هغه ښار چې زړې نقشې یې چغه سرای بولي — د پیچ سیند له خپلو ګوهر درو راښکته کېږي او ورسره یوځای کېږي. د بشګال سیند له نورستان راښکته کېږي او هغه هم یوځای کېږي. هره یوځای کېدنه د یوې درې تمدن له بل سره مخامخېدنه ده: نورستان، پیچ، چترال.',
          },
          {
            en: 'And the road has always followed the water. Before it was a frontier, the Kunar valley was a corridor — the low road between Chitral, the Afghan east and the Kabul basin, walked by traders, armies and pilgrims in both directions for as long as records run.',
            fa: 'و راه همیشه آب را پی گرفته است. پیش از آن‌که مرز باشد، درهٔ کنر گذرگاهی بود — راه پایین میان چترال، شرق افغانستان و حوضهٔ کابل، که تاجران، لشکرها و زائران در هر دو سو پیمودند تا آنجا که ثبت‌ها می‌دوند.',
            ps: 'او لار تل اوبه تعقیب کړې ده. مخکې له دې چې پوله وي، د کونړ دره یوه لار وه — د چترال، د افغانستان ختیځ او د کابل حوزې ترمنځ ټیټه لار، چې سوداګرو، لښکرو او زیارت کوونکو په دواړو لورو وهله تر هغو چې ثبتونه ځي.',
          },
        ],
      },
      {
        heading: { en: 'The honest numbers', fa: 'شمارهای صادقانه', ps: 'رښتینې شمېرې' },
        body: [
          {
            en: 'A note on what this page does not print: the river’s length and discharge are quoted across the web in figures that do not agree, and no surveyed primary source was opened for them in this library’s harvest. So they are not printed. What is printed is the course — glacier to Indus, four names, three confluences — which the sources do agree on.',
            fa: 'یادداشتی بر آنچه این صفحه چاپ نمی‌کند: درازا و آبدهی رود در سراسر وب در ارقامی نقل می‌شوند که با هم نمی‌سازند، و هیچ منبع اصلی پیمایش‌شده‌ای برای آنان در برداشت این کتابخانه گشوده نشد. پس چاپ نمی‌شوند. آنچه چاپ می‌شود مسیر است — یخچال تا سند، چهار نام، سه پیوندگاه — که منابع بر آن هم‌داستان‌اند.',
            ps: 'پر هغه څه یادښت چې دا پاڼه یې نه چاپوي: د سیند اوږدوالی او اوبه په ټول وېب کې په هغو شمېرو نقلېږي چې سره نه جوړېږي، او هېڅ سروې شوې لومړنۍ سرچینه د هغو لپاره د دې کتابتون په حاصل کې نه ده پرانیستل شوې. نو نه چاپېږي. هغه څه چې چاپېږي لار ده — کنګل تر سند، څلور نومونه، درې یوځای کېدنې — چې سرچینې پرې یوه خوله دي.',
          },
          {
            en: 'A river does not need a number to be the spine of a province. Kunar’s towns sit on it, its fields drink from it, its gems wash down it, and its name — the fourth of the river’s names — is the province’s own.',
            fa: 'رودی به شمار نیاز ندارد تا ستون فقرات ولایتی باشد. شهرهای کنر بر آن نشسته‌اند، کشتزارهایش از آن می‌نوشند، گوهرهایش در آن شسته می‌شوند، و نامش — چهارم نام‌های رود — از خود ولایت است.',
            ps: 'یو سیند شمېرې ته اړتیا نه لري چې د ولایت ملا وي. د کونړ ښارونه پرې ناست دي، پټي یې ترې څښي، ګوهرونه یې پکې مینځل کېږي، او نوم یې — د سیند څلورم نوم — پخپله د ولایت دی.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The Kunar is the Kabul river’s largest tributary (Reshteen et al., Kabul University, 2022).', fa: 'کنر بزرگ‌ترین شاخهٔ رود کابل است (رشتین و همکاران، پوهنتون کابل، ۲۰۲۲).', ps: 'کونړ د کابل سیند تر ټولو لوی مرستیال دی (رشتین او همکاران، کابل پوهنتون، ۲۰۲۲).' }, source: 'Reshteen et al., Kabul University (2022)' },
      { text: { en: 'The river runs Mastuj → Chitral → Kunar, entering Afghanistan at Arandu and joining the Kabul near Jalalabad.', fa: 'رود مستوج ← چترال ← کنر می‌دود، در ارندو به افغانستان درمی‌آید و نزدیک جلال‌آباد به کابل می‌پیوندد.', ps: 'سیند مستوج ← چترال ← کونړ ځي، په ارندو کې افغانستان ته ننوځي او جلال آباد ته نږدې له کابل سره یوځای کېږي.' }, source: 'Reshteen et al., Kabul University (2022)' },
      { text: { en: 'The Pech joins the Kunar at Asadabad (historically Chaghasarai); the Bashgal, from Nuristan, joins it as well.', fa: 'پیچ در اسعدآباد (تاریخی چغه‌سرای) به کنر می‌پیوندد؛ بشگال، از نورستان، نیز می‌پیوندد.', ps: 'پیچ په اسعد آباد (تاریخي چغه سرای) کې له کونړ سره یوځای کېږي؛ بشګال، له نورستان، هم یوځای کېږي.' }, source: 'Reshteen et al., Kabul University (2022)' },
    ],
    sources: [
      { label: 'Reshteen et al. — Kunar river hydrology study (Kabul University, 2022)' },
    ],
    credits: [
      'Hero photograph: MSgt Brian Boisvert (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['pech-pegmatites', 'kunar-deodar', 'laghman-pegmatites'],
  },

  {
    slug: 'panjshir-silver',
    sections: [
      {
        heading: { en: 'The older treasure', fa: 'گنج کهن‌تر', ps: 'زړه خزانه' },
        body: [
          {
            en: 'Before Panjshir meant emeralds, and long before it meant resistance, it meant silver. The medieval Islamic world drew its silver from four principal areas, in the classification the Encyclopaedia Iranica takes from Dekowna — and Panjhir was one of them. The verdict is quoted exactly: “the richest mines were those at Panjhir and Ilāk.”',
            fa: 'پیش از آن‌که پنجشیر یعنی زمرد، و بسی پیش از آن‌که یعنی مقاومت، یعنی نقره بود. جهان اسلامی قرون وسطی نقره‌اش را از چهار ناحیهٔ اصلی می‌گرفت، در دسته‌بندی‌ای که دایرةالمعارف ایرانیکا از دکونا می‌گیرد — و پنجشیر یکی از آنان بود. داوری دقیقاً نقل می‌شود: «غنی‌ترین کان‌ها از آن پنجشیر و ایلاک بودند.»',
            ps: 'مخکې له دې چې پنجشېر یعنې زمرد، او ډېر دمخه له دې چې یعنې مقاومت، هغه یعنې سپین زر و. منځنیو پېړیو اسلامي نړۍ خپل سپین زر له څلورو اصلي سیمو اخیستل، په هغه ډلبندۍ کې چې ایرانیکا انسایکلوپیډیا له ډکونا اخلي — او پنجشېر یوه له هغو وه. پرېکړه کره نقلېږي: «تر ټولو بډای کانې د پنجشېر او ایلاک وې.»',
          },
          {
            en: 'The ore was argentiferous lead — galena and cerrusite, lead minerals carrying silver inside them — and because refining had to happen near the digging, mints were established close to the silver sources, Panjhir among them. The valley did not just mine money; it coined it.',
            fa: 'کان‌سنگ سرب نقره‌دار بود — گالن و سروسیت، کانی‌های سربی که نقره در خود دارند — و چون تصفیه باید نزدیک کندن رخ می‌داد، ضرابخانه‌ها نزدیک منابع نقره برپا شدند، پنجشیر در میان‌شان. دره تنها پول نمی‌کند؛ سکه‌اش می‌زد.',
            ps: 'کاني ډبره سپین زر لرونکی سرب و — ګالینا او سیروسایټ، سرب کاني چې سپین زر په ځان کې لري — او ځکه تصفیه باید کېندنې ته نږدې شوې وای، ټک وهنه ځایونه د سپینو زرو سرچینو ته نږدې جوړ شول، پنجشېر په منځ کې یې. درې یوازې پیسې نه کېندلې؛ سکې یې وهلې.',
          },
        ],
        image: {
          src: worldMedia('panjshir-silver/s1.webp'),
          caption: { en: 'Houses above the Panjshir river, Darah district — the valley the mints served.', fa: 'خانه‌ها بر فراز رود پنجشیر، ولسوالی دره — دره‌ای که ضرابخانه‌ها خدمتش می‌کردند.', ps: 'د پنجشېر سیند پر سر کورونه، د درې ولسوالي — هغه دره چې ټک وهنه ځایونو یې خدمت کاوه.' },
          credit: P('Teddy Wade (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Buildings_in_Panjshir_Province,_Afghanistan.JPG'),
        },
      },
      {
        heading: { en: 'The science of separation', fa: 'دانش جداسازی', ps: 'د جلا کولو پوهه' },
        body: [
          {
            en: 'Silver hidden in lead has to be coaxed out, and the craft has a name: cupellation — oxidising the lead away in a fierce draught until the noble metal beads alone. Iranica records that Hamdani gives the earliest known detailed description of the process: the science of the Panjhir refining floor, written down in the tenth century.',
            fa: 'نقرهٔ پنهان در سرب باید بیرون کشانده شود، و پیشه نامی دارد: کوپلاسیون — اکسیدکردن سرب در جریانی سخت تا فلز نجیب تنها دانه شود. ایرانیکا ثبت می‌کند که همدانی کهن‌ترین توصیف دقیق شناخته‌شده از فرآیند را می‌دهد: دانش کف تصفیهٔ پنجشیر، نوشته‌شده در قرن دهم.',
            ps: 'په سرب کې پټ سپین زر باید راوویستل شي، او کسب نوم لري: کوپیلیشن — سرب په سخت بهیر کې اکسایډ کول تر هغو چې شریف فلز یوازې دانه شي. ایرانیکا ثبت کوي چې همداني د پروسې تر ټولو زوړ پېژندل شوی مفصل بیان ورکوي: د پنجشېر د تصفیې د پوړ پوهه، په لسمه پېړۍ کې لیکل شوې.',
          },
          {
            en: 'The nineteenth-century Britannica still knew the valley by its mines: the Panjhir valley “contains silver-mines, worked at an early date” — and its coins, with Andarab’s, carried the valley’s mint mark across the early Muslim world.',
            fa: 'بریتانیکای قرن نوزدهم هنوز دره را به کان‌هایش می‌شناخت: درهٔ پنجشیر «کان‌های نقره دارد، که در روزگاری کهن کار شده‌اند» — و سکه‌هایش، با اندراب، نشان ضراب دره را در سراسر جهان نخستین مسلمان بردند.',
            ps: 'د نولسمې پېړۍ بریتانیکا لا دره په کانونو پېژندله: د پنجشېر دره «د سپینو زرو کانې لري، چې په زاړه وخت کې کار شوې دي» — او سکې یې، د اندراب سره، د درې د ټک نښه په ټوله لومړنۍ مسلمان نړۍ کې یووړه.',
          },
        ],
      },
      {
        heading: { en: 'What faded, what stayed', fa: 'چه محو شد، چه ماند', ps: 'څه ورک شول، څه پاتې شول' },
        body: [
          {
            en: 'Ilāk’s mines faded by the end of the tenth century. Panjhir’s workings faded too, in their turn — the valley’s fame moved on, to emeralds in another age and to other stories in this library. But the name stayed where the valley had put it: on the coins.',
            fa: 'کان‌های ایلاک تا پایان قرن دهم محو شدند. کارهای پنجشیر نیز به نوبت محو شدند — شهرت دره پیش رفت، به زمرد در عصری دیگر و به داستان‌های دیگر در این کتابخانه. اما نام آنجا ماند که دره گذاشته بودش: بر سکه‌ها.',
            ps: 'د ایلاک کانې د لسمې پېړۍ تر پایه ورک شول. د پنجشېر کارونه هم په وار ورک شول — د درې شهرت وړاندې لاړ، په بل پېر کې زمردو ته او په دې کتابتون کې نورو کیسو ته. خو نوم هلته پاتې شو چې درې ایښی و: پر سکو.',
          },
          {
            en: 'Every emerald story told about this valley stands on an older floor: a thousand years ago Panjshir was already a place the world’s money came from. The green stones are the second treasure. The first was silver.',
            fa: 'هر داستان زمردی که از این دره گفته می‌شود بر کفی کهن‌تر می‌ایستد: هزار سال پیش پنجشیر پیش‌تر جایی بود که پول جهان از آن می‌آمد. سنگ‌های سبز گنج دوم‌اند. نخستین نقره بود.',
            ps: 'هره زمردي کیسه چې د دې درې په اړه ویل کېږي پر یوه زاړه پوړ ولاړه ده: زر کاله پخوا پنجشېر دمخه هغه ځای و چې د نړۍ پیسې ترې راتلې. شنه ډبرې دوهمه خزانه ده. لومړۍ سپین زر وو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Of the medieval Islamic world’s four principal silver areas, Panjhir was one — “the richest mines were those at Panjhir and Ilāk”.', fa: 'از چهار ناحیهٔ اصلی نقرهٔ جهان اسلامی قرون وسطی، پنجشیر یکی بود — «غنی‌ترین کان‌ها از آن پنجشیر و ایلاک بودند».', ps: 'د منځنیو پېړیو د اسلامي نړۍ له څلورو اصلي سپینو زرو سیمو، پنجشېر یوه وه — «تر ټولو بډای کانې د پنجشېر او ایلاک وې».' }, source: 'Encyclopaedia Iranica, “Silver” (after Dekowna)' },
      { text: { en: 'The ore was argentiferous lead — galena and cerrusite — and mints stood close to the silver sources, Panjhir among them.', fa: 'کان‌سنگ سرب نقره‌دار بود — گالن و سروسیت — و ضرابخانه‌ها نزدیک منابع نقره ایستاده بودند، پنجشیر در میان‌شان.', ps: 'کاني ډبره سپین زر لرونکی سرب و — ګالینا او سیروسایټ — او ټک وهنه ځایونه د سپینو زرو سرچینو ته نږدې ولاړ وو، پنجشېر په منځ کې یې.' }, source: 'Encyclopaedia Iranica, “Silver”' },
      { text: { en: 'Hamdani gives the earliest known detailed description of cupellation, the refining of silver from lead.', fa: 'همدانی کهن‌ترین توصیف دقیق شناخته‌شده از کوپلاسیون را می‌دهد، تصفیهٔ نقره از سرب.', ps: 'همداني د کوپیلیشن تر ټولو زوړ پېژندل شوی مفصل بیان ورکوي، له سرب څخه د سپینو زرو تصفیه.' }, source: 'Encyclopaedia Iranica, “Silver”' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Silver', url: 'https://www.iranicaonline.org/articles/silver/' },
      { label: 'Encyclopaedia Britannica, 9th edition — “Hindu Kush” (via Wikisource)', url: 'https://en.wikisource.org/wiki/Encyclop%C3%A6dia_Britannica,_Ninth_Edition/Hindu_Kush' },
    ],
    credits: [
      'Hero photograph: Ahmad 5shiry — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph: Teddy Wade (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['andarab-silver', 'panjshir-emeralds', 'khawak-pass'],
  },
  {
    slug: 'panjshir-province',
    sections: [
      {
        heading: { en: '13 April 2004', fa: '۱۳ اپریل ۲۰۰۴', ps: 'د ۲۰۰۴ د اپرېل ۱۳' },
        body: [
          {
            en: 'Every other province in this library is ancient. Panjshir province is younger than some of its readers: it was created on 13 April 2004, carved out of Parwan province, with its capital at Bazarak. The stories are millennia old; the border around them is twenty years old.',
            fa: 'هر ولایت دیگر در این کتابخانه کهن است. ولایت پنجشیر از برخی خوانندگانش جوان‌تر است: در ۱۳ اپریل ۲۰۰۴ ساخته شد، از ولایت پروان بریده، با مرکزش در بازرک. داستان‌ها هزاره‌ها کهن‌اند؛ مرز پیرامون‌شان بیست سال دارد.',
            ps: 'په دې کتابتون کې هر بل ولایت زوړ دی. پنجشېر ولایت له ځینو لوستونکو یې ځوان دی: د ۲۰۰۴ د اپرېل په ۱۳ جوړ شو، د پروان له ولایت څخه پرې شو، په بازرک کې یې مرکز سره. کیسې زریزې زړې دي؛ شاوخوا پوله یې شل کاله لري.',
          },
          {
            en: 'The name, at least, is old, and it is the only part of the legend this page prints as fact: Panjshir — Panjsher — is literally “Five Lions” in Persian. The tale of the five lion-brothers who built a dam is folklore, and it is left to folklore.',
            fa: 'نام، دست‌کم، کهن است، و تنها بخشی از افسانه است که این صفحه چون واقعیت چاپ می‌کند: پنجشیر — پنج‌شیر — در فارسی به معنای واقعی «پنج شیر» است. قصهٔ پنج برادر شیر که بندی ساختند افسانه است، و به افسانه وانهاده می‌شود.',
            ps: 'نوم، لږ تر لږه، زوړ دی، او دا د افسانې یوازې هغه برخه ده چې دا پاڼه یې د حقیقت په توګه چاپوي: پنجشېر — پنج شیر — په پارسي کې کره «پنځه زمریان» دی. د پنځو زمري وروڼو کیسه چې بند یې جوړ کړ افسانه ده، او افسانې ته پرېښودل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'The shape of the place', fa: 'شکل این مکان', ps: 'د ځای ډول' },
        body: [
          {
            en: 'The United States Army’s provincial handbook (CALL Handbook 11-16, 2011) gives the province its measurements: 3,531 square kilometres, of which 91.2 percent is mountainous or semi-mountainous and only 4.4 percent flat; seven districts; and an entire population rural — a province with no city in it at all.',
            fa: 'کتاب راهنمای ولایتی ارتش ایالات متحده (کتاب راهنمای CALL ۱۱-۱۶، ۲۰۱۱) اندازه‌های ولایت را می‌دهد: ۳٬۵۳۱ کیلومتر مربع، که ۹۱٫۲ درصدش کوهستانی یا نیمه‌کوهستانی است و تنها ۴٫۴ درصدش هموار؛ هفت ولسوالی؛ و جمعیتی سراسر روستایی — ولایتی که هیچ شهری در آن نیست.',
            ps: 'د متحده ایالاتو پوځ ولایتي لارښود کتاب (د CALL لارښود ۱۱-۱۶، ۲۰۱۱) ولایت ته یې اندازه ورکوي: ۳٬۵۳۱ مربع کیلومتره، چې ۹۱٫۲ سلنه یې غرني یا نیم غرني دي او یوازې ۴٫۴ سلنه یې هوار دي؛ اووه ولسوالۍ؛ او ټول کلیوال وګړي — هغه ولایت چې هېڅ ښار پکې نشته.',
          },
          {
            en: 'The handbook records one more distinction, in its own wording, and this page prints it as the handbook’s claim: Badakhshan and Panjshir were the only provinces not occupied by the Taliban during their drive to control the country. A valley that armies enter and leave, and a province drawn around the fact.',
            fa: 'کتاب راهنما یک امتیاز دیگر را ثبت می‌کند، با واژگان خودش، و این صفحه آن را چون ادعای کتاب راهنما چاپ می‌کند: بدخشان و پنجشیر تنها ولایت‌هایی بودند که طالبان در راندن‌شان برای کنترل کشور اشغال نکردند. دره‌ای که لشکرها درمی‌آیند و می‌روند، و ولایتی که پیرامون آن واقعیت کشیده شد.',
            ps: 'لارښود یو بل ځانګړتیا ثبت کوي، په خپلو کلمو، او دا پاڼه هغه د لارښود د ادعا په توګه چاپوي: بدخشان او پنجشېر یوازې هغه ولایتونه وو چې طالبانو د هېواد د کنټرول په خپل ځغل کې ونه نیول. یوه دره چې پوځونه ننوځي او وځي، او یو ولایت چې د هغه حقیقت شاوخوا راښکل شو.',
          },
        ],
      },
      {
        heading: { en: 'Young borders, old valley', fa: 'مرزهای جوان، درهٔ کهن', ps: 'ځوانې پولې، زړه دره' },
        body: [
          {
            en: 'So read the province’s stories in this library with the dates straight: the silver is a thousand years old, the pass crossings fourteen centuries deep, the 1982 operation within living memory — and the province itself, the frame holding them all, dates from a spring day in 2004.',
            fa: 'پس داستان‌های ولایت را در این کتابخانه با تاریخ‌های راست بخوانید: نقره هزار سال کهن است، گذرهای گذرگاه چهارده قرن ژرف، عملیات ۱۹۸۲ در خاطرهٔ زنده — و خود ولایت، قابی که همه را نگه می‌دارد، از روزی بهاری در ۲۰۰۴ تاریخ دارد.',
            ps: 'نو د ولایت کیسې په دې کتابتون کې په سمو نېټو ولولئ: سپین زر زر کاله زاړه دي، د کوتل تېرېدنې څوارلس پېړۍ ژورې، د ۱۹۸۲ عملیات په ژوندۍ خاطره کې — او پخپله ولایت، هغه چوکاټ چې ټول ساتي، د ۲۰۰۴ له یوې پسرلنۍ ورځې نېټه لري.',
          },
          {
            en: 'That is not a smallness. It is the normal way of Afghan geography: the valleys are eternal, and the lines around them are drawn, erased and drawn again by every age. Panjshir is simply the newest drawing.',
            fa: 'این کوچکی نیست. شیوهٔ عادی جغرافیای افغان است: دره‌ها ابدی‌اند، و خط‌های پیرامون‌شان هر عصر کشیده، پاک و باز کشیده می‌شوند. پنجشیر تنها تازه‌ترین کشیدن است.',
            ps: 'دا کوچنوالی نه دی. دا د افغان جغرافیې عادي ډول دی: درې ابدي دي، او شاوخوا کرښې یې هر پېر کاږي، پاکوي او بیا کاږي. پنجشېر یوازې تر ټولو نوی راښکل دی.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Panjshir province was created on 13 April 2004 from Parwan, with its capital at Bazarak.', fa: 'ولایت پنجشیر در ۱۳ اپریل ۲۰۰۴ از پروان ساخته شد، با مرکزش در بازرک.', ps: 'پنجشېر ولایت د ۲۰۰۴ د اپرېل په ۱۳ له پروان څخه جوړ شو، په بازرک کې یې مرکز سره.' }, source: 'US Army CALL Handbook 11-16 (2011)' },
      { text: { en: 'The handbook gives 3,531 km², 91.2% mountainous or semi-mountainous, seven districts, and an entirely rural population.', fa: 'کتاب راهنما ۳٬۵۳۱ کیلومتر مربع، ۹۱٫۲٪ کوهستانی یا نیمه‌کوهستانی، هفت ولسوالی، و جمعیتی سراسر روستایی می‌دهد.', ps: 'لارښود ۳٬۵۳۱ مربع کیلومتره، ۹۱٫۲٪ غرني یا نیم غرني، اووه ولسوالۍ، او ټول کلیوال وګړي ورکوي.' }, source: 'US Army CALL Handbook 11-16 (2011)' },
      { text: { en: 'Panjshir literally means “Five Lions” in Persian; the five-brothers dam tale is folklore and is not printed as fact.', fa: 'پنجشیر در فارسی به معنای واقعی «پنج شیر» است؛ قصهٔ بند پنج برادر افسانه است و چون واقعیت چاپ نمی‌شود.', ps: 'پنجشېر په پارسي کې کره «پنځه زمریان» دی؛ د پنځو وروڼو د بند کیسه افسانه ده او د حقیقت په توګه نه چاپېږي.' }, source: 'US Army CALL Handbook 11-16 (2011)' },
    ],
    sources: [
      { label: 'US Army CALL Handbook 11-16 — Afghanistan Provincial Reconstruction Team Handbook (2011)', url: 'https://www.globalsecurity.org/jhtml/jframe.html#https://www.globalsecurity.org/military/library/policy/army/call/11-16/11-16.pdf' },
    ],
    credits: [
      "Hero photograph: MSgt Michael O'Connor (U.S. Air Force) — CC BY 2.0 — via Wikimedia Commons.",
    ],
    related: ['panjshir-1982', 'panjshir-silver', 'khawak-pass'],
  },

  {
    slug: 'deh-rawood-rivers',
    sections: [
      {
        heading: { en: 'A two-river system', fa: 'نظام دو رودی', ps: 'د دوو سیندونو نظام' },
        body: [
          {
            en: 'Read Uruzgan on the map and it is a water problem solved twice. The Liaison Office’s provincial assessment puts it in one sentence: the main water source is a two-river system — the Helmand and the Tirin (Tirin Kot) river — and the two join at Deh Rawood.',
            fa: 'ارزگان را بر نقشه بخوانید و مسئلهٔ آبی است که دو بار حل شده. ارزیابی ولایتی دفتر رابط در یک جمله می‌گذاردش: منبع اصلی آب نظامی دو رودی است — هلمند و رود تیرین (تیرین‌کوت) — و آن دو در دهراوود می‌پیوندند.',
            ps: 'ارزګان پر نقشه ولولئ او هغه د اوبو ستونزه ده چې دوه ځله حل شوې ده. د اړیکو دفتر ولایتي ارزونه هغه په یوه جمله کې ږدي: د اوبو اصلي سرچینه د دوو سیندونو نظام دی — هلمند او د تیرین (تیرین کوټ) سیند — او دواړه په دهراوود کې یوځای کېږي.',
          },
          {
            en: 'Below the meeting, the joined river flows on together toward Kajaki in Helmand. Uruzgan’s water becomes Helmand’s power and irrigation downstream — one province’s rivers are another province’s electricity.',
            fa: 'زیر پیوندگاه، رود پیوسته با هم به سوی کجکی در هلمند می‌دود. آب ارزگان پایین‌دست نیروی و آبیاری هلمند می‌شود — رودهای یک ولایت برق ولایتی دیگرند.',
            ps: 'د یوځای کېدو لاندې، یوځای شوی سیند په ګډه د هلمند کجکي خوا ته ځي. د ارزګان اوبه لاندې د هلمند ځواک او اوبه کېږي — د یوه ولایت سیندونه د بل ولایت برېښنا دي.',
          },
        ],
        image: {
          src: worldMedia('deh-rawood-rivers/s1.webp'),
          caption: { en: 'The Charmestan valley — green side country in the Tirin river system.', fa: 'درهٔ چرمستان — سرزمین سبز کناری در نظام رود تیرین.', ps: 'د چرمستان دره — د تیرین سیند په نظام کې شنه اړخیزه ځمکه.' },
          credit: P('Brenden Conroy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Charmestan_valley_afghanistan.jpg'),
        },
      },
      {
        heading: { en: 'The great river passes through', fa: 'رود بزرگ می‌گذرد', ps: 'لوی سیند تېرېږي' },
        body: [
          {
            en: 'The larger of the two is the country’s great river. The Helmand — some 1,150 kilometres (715 miles) long, the longest river in Afghanistan — rises in the Baba Range and crosses Uruzgan on its long south-western run through Helmand and Nimruz provinces toward the Sistan wetlands.',
            fa: 'بزرگ‌تر از آن دو رود بزرگ کشور است. هلمند — نزدیک ۱٬۱۵۰ کیلومتر (۷۱۵ مایل) دراز، درازترین رود افغانستان — در سلسلهٔ بابا برمی‌خیزد و در دویدن دراز جنوب‌غربی‌اش از ارزگان می‌گذرد از راه ولایت‌های هلمند و نیمروز به سوی تالاب‌های سیستان.',
            ps: 'له دواړو لوی یې د هېواد لوی سیند دی. هلمند — نږدې ۱٬۱۵۰ کیلومتره (۷۱۵ میله) اوږد، د افغانستان تر ټولو اوږد سیند — د بابا په لړۍ کې راپورته کېږي او په خپل اوږد سوېل لوېدیځ ځغل کې له ارزګان اوړي د هلمند او نیمروز ولایتونو له لارې د سیستان جهیلونو خوا ته.',
          },
          {
            en: 'The Tirin is the local partner: a provincial river, gathering the valleys around the capital Tarin Kowt and carrying their water down to the meeting at Deh Rawood. Great river and small river, one system.',
            fa: 'تیرین شریک محلی است: رودی ولایتی، که دره‌های پیرامون مرکز ترین‌کوت را گرد می‌آورد و آب‌شان را پایین به پیوندگاه دهراوود می‌برد. رود بزرگ و رود کوچک، یک نظام.',
            ps: 'تیرین سیمه‌ییز شریک دی: یو ولایتي سیند، چې د مرکز ترینکوټ شاوخوا درې راټولوي او اوبه یې ښکته د دهراوود یوځای کېدو ته وړي. لوی سیند او کوچنی سیند، یو نظام.',
          },
        ],
      },
      {
        heading: { en: 'What the meeting means', fa: 'پیوندگاه چه معنایی دارد', ps: 'یوځای کېدنه څه معنا لري' },
        body: [
          {
            en: 'For a dry, farming province, a confluence is infrastructure older than any ministry: canals take off below the meeting, orchards line the joined banks, and a whole district — Deh Rawood itself — takes its name and its living from the place where the waters marry.',
            fa: 'برای ولایتی خشک و کشتکار، پیوندگاهی زیرساختی کهن‌تر از هر وزارتی است: کانال‌ها زیر پیوندگاه جدا می‌شوند، باغ‌ها کرانه‌های پیوسته را می‌پوشانند، و ولسوالی‌ای کامل — خود دهراوود — نام و روزی‌اش را از جایی می‌گیرد که آب‌ها به هم می‌رسند.',
            ps: 'د یوې وچې، کرونکې ولایت لپاره، یوځای کېدنه له هر وزارت څخه زوړ زیربنا ده: کانالونه د یوځای کېدنې لاندې جلا کېږي، باغونه یوځای شوې غاړې پوښي، او یوه بشپړه ولسوالي — پخپله دهراوود — خپل نوم او روزي له هغه ځایه اخلي چې اوبه سره واده کوي.',
          },
          {
            en: 'Stand at Deh Rawood and the geography of two provinces explains itself: everything Uruzgan grows is watered here, and everything Kajaki generates begins here.',
            fa: 'در دهراوود بایستید و جغرافیای دو ولایت خود را توضیح می‌دهد: هرچه ارزگان می‌رویاند اینجا آبیاری می‌شود، و هرچه کجکی می‌سازد اینجا آغاز می‌شود.',
            ps: 'په دهراوود کې ودرېږئ او د دوو ولایتونو جغرافیه ځان تشریح کوي: هر څه چې ارزګان کروي دلته اوبه کېږي، او هر څه چې کجکي جوړوي دلته پیلېږي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Uruzgan’s main water source is a two-river system — Helmand and Tirin — joining at Deh Rawood and flowing to Kajaki.', fa: 'منبع اصلی آب ارزگان نظامی دو رودی است — هلمند و تیرین — که در دهراوود می‌پیوندند و به کجکی می‌دوند.', ps: 'د ارزګان د اوبو اصلي سرچینه د دوو سیندونو نظام دی — هلمند او تیرین — چې په دهراوود کې یوځای کېږي او کجکي ته ځي.' }, source: 'The Liaison Office (TLO), Uruzgan assessment (2009)' },
      { text: { en: 'The Helmand is about 1,150 km long — Afghanistan’s longest river — rising in the Baba Range and crossing Uruzgan.', fa: 'هلمند نزدیک ۱٬۱۵۰ کیلومتر دراز است — درازترین رود افغانستان — که در سلسلهٔ بابا برمی‌خیزد و از ارزگان می‌گذرد.', ps: 'هلمند نږدې ۱٬۱۵۰ کیلومتره اوږد دی — د افغانستان تر ټولو اوږد سیند — چې د بابا په لړۍ کې راپورته کېږي او له ارزګان اوړي.' }, source: 'Encyclopaedia Britannica, “Helmand River”' },
    ],
    sources: [
      { label: 'The Liaison Office (TLO) — Three Years Later: Uruzgan Province 2006–2009 (2009)', url: 'https://app.1848.nl/static/pdf/fd/83/fd83e01d4d25692ce10b1582b772dc88d5e7c985.pdf' },
      { label: 'Encyclopaedia Britannica — Helmand River', url: 'https://www.britannica.com/place/Helmand-River' },
    ],
    credits: [
      'Hero photograph: Petty Officer 1st Class Matthew Leistikow (U.S. Navy) — public domain — via Wikimedia Commons.',
      'Section photograph: Brenden Conroy — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['uruzgan-almonds', 'uruzgan-split', 'haetumant-river'],
  },
  {
    slug: 'tarnak-river',
    sections: [
      {
        heading: { en: 'Two river systems', fa: 'دو نظام رودی', ps: 'دوه سیندي نظامونه' },
        body: [
          {
            en: 'Zabul is drained by two river systems, the provincial profile of the Ministry of Rural Rehabilitation and Development records: the Arghandab in the north-west, flowing through Arghandab, Daichopan and Shahwalikot — and the Tarnak, running down the province’s spine.',
            fa: 'زابل از دو نظام رودی خشک می‌شود، گزارش ولایتی وزارت احیا و انکشاف دهات ثبت می‌کند: ارغنداب در شمال‌غرب، که از ارغنداب، دایچوپان و شاه‌والی‌کوت می‌گذرد — و ترنک، که در ستون فقرات ولایت پایین می‌دود.',
            ps: 'زابل د دوو سیندي نظامونو له لارې وچېږي، د کلیو د بیا رغونې او پراختیا وزارت ولایتي راپور ثبت کوي: ارغنداب په شمال لوېدیځ کې، چې له ارغنداب، دایچوپان او شاه ولي کوټ تېرېږي — او ترنک، چې د ولایت په ملا ښکته ځي.',
          },
          {
            en: 'This story follows the Tarnak, because Zabul’s towns do. Its course through the province reads like an itinerary: Moqor, Navar, Shahjoy, Qalat, Shahr-i-Safa — and then on, out of the province, to join the Arghandab.',
            fa: 'این داستان ترنک را پی می‌گیرد، چون شهرهای زابل می‌گیرند. مسیرش در سراسر ولایت چون سفری خوانده می‌شود: مقر، ناور، شاه‌جوی، قلات، شهر صفا — و سپس پیش، بیرون از ولایت، تا به ارغنداب بپیوندد.',
            ps: 'دا کیسه ترنک تعقیبوي، ځکه د زابل ښارونه یې تعقیبوي. په ولایت کې یې لار د سفر په څېر لوستل کېږي: مقر، ناور، شاه جوی، قلات، ښار صفا — او بیا وړاندې، له ولایت بهر، چې له ارغنداب سره یوځای شي.',
          },
        ],
        image: {
          src: worldMedia('tarnak-river/s1.webp'),
          caption: { en: 'The Tarnak at Qalat, the provincial capital on its banks, 2011.', fa: 'ترنک در قلات، مرکز ولایت بر کرانه‌هایش، ۲۰۱۱.', ps: 'ترنک په قلات کې، د ولایت مرکز په غاړو یې، ۲۰۱۱.' },
          credit: P('Senior Airman Grovert Fuentes-Contreras (U.S. Air Force)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:PRT_Zabul_patrols_the_Tarnek_River_110825-F-FT240-009.jpg'),
        },
      },
      {
        heading: { en: 'River, road, towns — one line', fa: 'رود، راه، شهرها — یک خط', ps: 'سیند، لار، ښارونه — یوه کرښه' },
        body: [
          {
            en: 'The Kabul–Kandahar highway follows this same valley. River, road and towns are strung on one line through dry country, and Qalat, the capital, sits on the Tarnak itself — a city placed by its river long before it was placed by any ministry.',
            fa: 'شاهراه کابل–قندهار همین دره را پی می‌گیرد. رود، راه و شهرها بر یک خط در سراسر سرزمین خشک رشته شده‌اند، و قلات، مرکز، بر خود ترنک نشسته است — شهری که رودش بسی پیش از هر وزارتی جایش داد.',
            ps: 'د کابل-کندهار لویه لار همدا دره تعقیبوي. سیند، لار او ښارونه په وچه ځمکه کې پر یوه کرښه ځړول شوي دي، او قلات، مرکز، پخپله پر ترنک ناست دی — هغه ښار چې سیند یې له هر وزارت څخه ډېر دمخه ځای کړ.',
          },
          {
            en: 'The profile names the Shahjoy Loy Canal among the province’s biggest canals — the Tarnak’s water, lifted into the fields at the valley’s widest town. Where the river goes, the irrigation follows; where it does not, the land stays dry.',
            fa: 'گزارش کانال لوی شاه‌جوی را در میان بزرگ‌ترین کانال‌های ولایت نام می‌برد — آب ترنک، که در پهن‌ترین شهر دره به کشتزارها برده شده. آنجا که رود می‌رود، آبیاری پی می‌گیرد؛ آنجا که نمی‌رود، زمین خشک می‌ماند.',
            ps: 'راپور د شاه جوی لوی کانال د ولایت په لویو کانالونو کې نوموي — د ترنک اوبه، چې د درې په تر ټولو پراخ ښار کې پټیو ته وړل شوې دي. هلته چې سیند ځي، اوبه ورپسې ځي؛ هلته چې نه ځي، ځمکه وچه پاتې کېږي.',
          },
        ],
      },
      {
        heading: { en: 'A green thread', fa: 'رشته‌ای سبز', ps: 'یو شین تار' },
        body: [
          {
            en: 'Far downstream, the Tarnak’s water joins the Arghandab, and the Arghandab joins the Helmand system — Zabul’s river ends in the same great basin as Uruzgan’s. The southeast’s waters are one family, however the provinces are drawn.',
            fa: 'بسی پایین‌دست، آب ترنک به ارغنداب می‌پیوندد، و ارغنداب به نظام هلمند می‌پیوندد — رود زابل در همان حوضهٔ بزرگ پایان می‌یابد که ارزگان. آب‌های جنوب‌شرق یک خانواده‌اند، ولایت‌ها هر گونه کشیده شوند.',
            ps: 'ډېر لاندې، د ترنک اوبه له ارغنداب سره یوځای کېږي، او ارغنداب د هلمند له نظام سره یوځای کېږي — د زابل سیند په هماغه لویه حوزه کې پای ته رسېږي چې د ارزګان. د سوېل ختیځ اوبه یوه کورنۍ ده، ولایتونه هر ډول چې راښکل شي.',
          },
          {
            en: 'In Zabul, geography is a single green thread through dry country: a river, a road, five towns, and the fields that hang on all four.',
            fa: 'در زابل، جغرافیا رشته‌ای سبز تنها در سراسر سرزمین خشک است: رودی، راهی، پنج شهر، و کشتزارهایی که بر هر چهار آویخته‌اند.',
            ps: 'په زابل کې، جغرافیه په وچه ځمکه کې یوازې یو شین تار دی: یو سیند، یوه لار، پنځه ښارونه، او هغه پټي چې په څلور واړو ځړېږي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The Tarnak runs Moqor → Navar → Shahjoy → Qalat → Shahr-i-Safa, then joins the Arghandab.', fa: 'ترنک مقر ← ناور ← شاه‌جوی ← قلات ← شهر صفا می‌دود، سپس به ارغنداب می‌پیوندد.', ps: 'ترنک مقر ← ناور ← شاه جوی ← قلات ← ښار صفا ځي، بیا له ارغنداب سره یوځای کېږي.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
      { text: { en: 'Qalat, the provincial capital, sits on the Tarnak; the Shahjoy Loy Canal is among the province’s biggest canals.', fa: 'قلات، مرکز ولایت، بر ترنک نشسته است؛ کانال لوی شاه‌جوی در میان بزرگ‌ترین کانال‌های ولایت است.', ps: 'قلات، د ولایت مرکز، پر ترنک ناست دی؛ د شاه جوی لوی کانال د ولایت په لویو کانالونو کې دی.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
      { text: { en: 'The Helmand system receives the Arghandab and the Tarnak among its tributaries.', fa: 'نظام هلمند ارغنداب و ترنک را در میان شاخه‌هایش می‌گیرد.', ps: 'د هلمند نظام ارغنداب او ترنک په خپلو مرستیالانو کې اخلي.' }, source: 'Encyclopaedia Britannica, “Helmand River”' },
    ],
    sources: [
      { label: 'MRRD / RRERS-GRM — Provincial Profile for Zabul Province', url: 'https://www.ecoi.net/en/file/local/1057952/1222_1197555566_zabul-provincial-profile.pdf' },
      { label: 'Encyclopaedia Britannica — Helmand River', url: 'https://www.britannica.com/place/Helmand-River' },
    ],
    credits: [
      'Hero photograph: Staff Sgt. Manuel J. Martinez (U.S. Air Force) — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Senior Airman Grovert Fuentes-Contreras (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['zabul-karez', 'zabul-orchards', 'kuchi-route-zabul'],
  },
  {
    slug: 'zabul-karez',
    sections: [
      {
        heading: { en: 'The invisible infrastructure', fa: 'زیرساخت نادیدنی', ps: 'نه لیدل کېدونکې زیربنا' },
        body: [
          {
            en: 'About 60 percent of Zabul’s agriculture is irrigated — and of that irrigated land, an extraordinary 70 to 75 percent is fed by karezes. The figure is the provincial profile’s, and it makes Zabul one of the most karez-dependent farming provinces in the country.',
            fa: 'نزدیک ۶۰ درصد کشاورزی زابل آبی است — و از آن زمین آبی، ۷۰ تا ۷۵ درصد خارق‌العاده از کاریزها خوراک می‌گیرد. رقم از گزارش ولایتی است، و زابل را یکی از وابسته‌ترین ولایت‌های کشت به کاریز در کشور می‌کند.',
            ps: 'د زابل نږدې ۶۰ سلنه کرنه اوبه شوې ده — او له هغې اوبه شوې ځمکې، حیرانونکي ۷۰ تر ۷۵ سلنه د کارېزونو له لارې خوړېږي. شمېره د ولایتي راپور ده، او زابل په هېواد کې د کرنې له تر ټولو کارېز تړلو ولایتونو څخه کوي.',
          },
          {
            en: 'A karez is a tunnel with manners: a mother well sunk into the water table at the foot of the hills, a gently sloping underground channel that carries the water by gravity alone — no pump, no fuel — and a line of vertical shafts for digging and air, marching across the plain like the stitches of the system.',
            fa: 'کاریز تونلی با آداب است: چاه مادری فروبرده در سفرهٔ آب در پای تپه‌ها، کانالی زیرزمینی با شیب ملایم که آب را تنها با گرانش می‌برد — بی پمپ، بی سوخت — و ردیفی از چاه‌های عمودی برای کندن و هوا، که در سراسر جلگه چون بخیه‌های نظام راه می‌روند.',
            ps: 'کارېز یو تونل دی په آدابو: یوه مور څاه د غونډیو په لمن کې د اوبو په پوړ کې ډوبه شوې، یو لږ خوږ ځوړند تر ځمکې لاندې کانال چې اوبه یوازې په جاذبه وړي — بې پمپ، بې سون — او د کیندلو او هوا لپاره د عمودي څاګانو یوه کرښه، چې په دښته کې د نظام د ګنډلو په څېر ځي.',
          },
        ],
      },
      {
        heading: { en: 'Older than any ministry', fa: 'کهن‌تر از هر وزارت', ps: 'له هر وزارت زوړ' },
        body: [
          {
            en: 'No ministry built this network, and no ministry can rebuild it quickly: a karez is dug by hand, maintained by hand, and owned by the communities whose fields it feeds. The province’s real infrastructure is invisible, underground, and older than the state that profiles it.',
            fa: 'هیچ وزارتی این شبکه را نساخت، و هیچ وزارتی نمی‌تواند شتابان باز بسازدش: کاریز با دست کنده می‌شود، با دست نگه داشته می‌شود، و از آن اجتماعاتی است که کشتزارهایشان را سیر می‌کند. زیرساخت واقعی ولایت نادیدنی است، زیرزمینی، و کهن‌تر از دولتی که گزارش‌اش می‌کند.',
            ps: 'هېڅ وزارت دا شبکه جوړه نه کړه، او هېڅ وزارت یې په چټکۍ بیا نه شي جوړولای: کارېز په لاس کېندل کېږي، په لاس ساتل کېږي، او د هغو ټولنو دی چې پټي یې مړوي. د ولایت رښتینې زیربنا نه لیدل کېږي، تر ځمکې لاندې ده، او له هغه دولت څخه زړه ده چې راپور یې کوي.',
          },
          {
            en: 'The profile records the fragility in the same breath as the dependence: in the drought years, karezes dried out across the province. A water table that falls takes the tunnels with it — the system fails silently, field by field.',
            fa: 'گزارش شکنندگی را در همان نفس وابستگی ثبت می‌کند: در سال‌های خشکسالی، کاریزها در سراسر ولایت خشک شدند. سفرهٔ آبی که می‌افتد تونل‌ها را با خود می‌برد — نظام خاموشانه ناکام می‌شود، کشتزار به کشتزار.',
            ps: 'راپور نازکوالی په هماغه ساه کې ثبت کوي چې تړاو: د وچکالۍ په کلونو کې، کارېزونه په ټول ولایت کې وچ شول. د اوبو پوړ چې لوېږي تونلونه له ځان سره وړي — نظام په غلي توګه ناکامېږي، پټی په پټي.',
          },
        ],
      },
      {
        heading: { en: 'Water that flows uphill in value', fa: 'آبی که در ارزش سربالا می‌دود', ps: 'هغه اوبه چې په ارزښت کې پورته ځي' },
        body: [
          {
            en: 'Why does the karez survive where pumps are cheap? Because it spends nothing: no diesel, no parts, no grid — only gravity and the labour of the villages that clean its shafts each year. In a poor province, free water that never sends a bill is not an antique; it is the economy.',
            fa: 'چرا کاریز آنجا می‌ماند که پمپ‌ها ارزان‌اند؟ چون هیچ خرج نمی‌کند: نه دیزل، نه قطعه، نه شبکه — تنها گرانش و کار روستاهایی که هر سال چاه‌هایش را پاک می‌کنند. در ولایتی فقیر، آب رایگانی که هرگز صورت‌حساب نمی‌فرستد عتیقه نیست؛ اقتصاد است.',
            ps: 'ولې کارېز هلته پاتې کېږي چې پمپونه ارزان دي؟ ځکه هغه هېڅ لګښت نه لري: نه ډیزل، نه برخې، نه شبکه — یوازې جاذبه او د هغو کلیو کار چې هر کال یې څاګانې پاکوي. په یوه بېوزله ولایت کې، وړیا اوبه چې هېڅکله بیل نه لېږي لرغونی نه دی؛ اقتصاد دی.',
          },
          {
            en: 'So the honest portrait of Zabul’s farming is mostly underground: three quarters of its watered fields drinking from tunnels dug by grandfathers, in a province the highways cross in an afternoon.',
            fa: 'پس پرترهٔ صادقانهٔ کشت زابل بیشتر زیرزمینی است: سه چهارم کشتزارهای آبی‌اش از تونل‌هایی می‌نوشند که پدربزرگان کندند، در ولایتی که شاهراه‌ها در یک بعدازظهر می‌گذرند.',
            ps: 'نو د زابل د کرنې رښتینی انځور ډېر تر ځمکې لاندې دی: د اوبه شویو پټیو درې څلورمه له هغو تونلونو څښي چې نیکونو کېندلي، په هغه ولایت کې چې لویې لارې یې په یوه مازدیګر کې اوړي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'About 60% of Zabul’s agriculture is irrigated, and 70–75% of that irrigated land is karez-fed.', fa: 'نزدیک ۶۰٪ کشاورزی زابل آبی است، و ۷۰–۷۵٪ آن زمین آبی از کاریز خوراک می‌گیرد.', ps: 'د زابل نږدې ۶۰٪ کرنه اوبه شوې ده، او د هغې اوبه شوې ځمکې ۷۰–۷۵٪ د کارېز له لارې خوړېږي.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
      { text: { en: 'In the drought years, karezes dried out across Zabul province.', fa: 'در سال‌های خشکسالی، کاریزها در سراسر ولایت زابل خشک شدند.', ps: 'د وچکالۍ په کلونو کې، کارېزونه په ټول زابل ولایت کې وچ شول.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province' },
    ],
    sources: [
      { label: 'MRRD / RRERS-GRM — Provincial Profile for Zabul Province', url: 'https://www.ecoi.net/en/file/local/1057952/1222_1197555566_zabul-provincial-profile.pdf' },
    ],
    credits: [
      'Hero photograph: Staff Sgt. Brian Ferguson (U.S. Air Force) — public domain — via Wikimedia Commons (a well survey at Khwazi; no freely licensed photograph of a Zabul karez exists).',
    ],
    related: ['tarnak-river', 'zabul-orchards', 'kuchi-route-zabul'],
  },
  {
    slug: 'kuchi-route-zabul',
    sections: [
      {
        heading: { en: 'A corridor, not a destination', fa: 'گذرگاهی، نه مقصدی', ps: 'یوه لار، نه منزل' },
        body: [
          {
            en: 'The provincial profile gives Zabul a role most provinces never play, and gives it in the past tense this page keeps: Zabul “used to be [the] main tracking route and station for Kuchi pastoralists”. Not a homeland, not a destination — a road with stations, for the herds of the nomad Kuchis.',
            fa: 'گزارش ولایتی به زابل نقشی می‌دهد که بیشتر ولایت‌ها هرگز بازی نمی‌کنند، و در زمان گذشته می‌دهد که این صفحه نگه می‌دارد: زابل «راه و ایستگاه اصلی کوچ کوچی‌ها بود». نه وطنی، نه مقصدی — راهی با ایستگاه‌ها، برای گله‌های کوچی‌های چادرنشین.',
            ps: 'ولایتي راپور زابل ته هغه رول ورکوي چې ډېر ولایتونه یې هېڅکله نه لوبوي، او په تېر وخت کې یې ورکوي چې دا پاڼه یې ساتي: زابل «د کوچي څارویو پالونکو اصلي لار او تمځای و». نه ټاټوبی، نه منزل — یوه لار په تمځایونو، د کوچیانو د رمو لپاره.',
          },
          {
            en: 'A “station” on a migration route is a working thing: water at the river crossings, grazing on the stubble and the hillsides, markets in the valley towns, rest for animals and families before the next stage. The Tarnak valley and the highway corridor still trace the line the herds walked.',
            fa: '«ایستگاهی» بر راه کوچ چیزی کاری است: آب در گذرگاه‌های رود، چرا بر کاه‌بن و دامنه‌ها، بازارها در شهرهای دره، آسایش برای حیوانات و خانواده‌ها پیش از مرحلهٔ بعد. درهٔ ترنک و گذرگاه شاهراه هنوز خطی را ردیابی می‌کنند که گله‌ها پیمودند.',
            ps: 'پر کوچ لار «تمځای» یو کاري شی دی: د سیند په تېرېدونو کې اوبه، پر بوسو او لمنو څړ، په دره ښارونو کې بازارونه، د بل پړاو دمخه د څارویو او کورنیو لپاره آرام. د ترنک دره او د لویې لارې دهلیز لا هغه کرښه تعقیبوي چې رمو وهله.',
          },
        ],
        image: {
          src: worldMedia('kuchi-route-zabul/s1.webp'),
          caption: { en: 'Qalat city street, 2011 — a station town on the corridor.', fa: 'خیابان شهر قلات، ۲۰۱۱ — شهر ایستگاهی بر گذرگاه.', ps: 'د قلات ښار سړک، ۲۰۱۱ — پر دهلیز یو تمځای ښار.' },
          credit: P('Senior Airman Grovert Fuentes-Contreras (U.S. Air Force)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:PRT_Zabul_visit_Qalat_City_projects_110809-F-FT240-016.jpg'),
        },
      },
      {
        heading: { en: 'The seasonal logic', fa: 'منطق فصلی', ps: 'موسمي منطق' },
        body: [
          {
            en: 'The logic of the route is altitude and season: herds moving between lowland winter ground and highland summer pasture must cross the middle country, and Zabul is the middle country between the Kandahar lowlands and the Ghazni highlands. Twice a year, the province filled with animals — and emptied again.',
            fa: 'منطق راه ارتفاع و فصل است: گله‌هایی که میان زمین زمستانی پست و چراگاه تابستانی بلندی می‌جنبند باید از سرزمین میانی بگذرند، و زابل سرزمین میانی میان پستی‌های قندهار و بلندی‌های غزنی است. دو بار در سال، ولایت از حیوانات پر می‌شد — و باز خالی می‌شد.',
            ps: 'د لارې منطق لوړوالی او موسم دی: هغه رمې چې د ټیټې ژمنۍ ځمکې او لوړ اوړي څړځای ترمنځ خوځي باید له منځنۍ ځمکې تېرې شي، او زابل د کندهار د ټیټو او غزني د لوړو ترمنځ منځنۍ ځمکه ده. په کال کې دوه ځله، ولایت له څارویو ډکېده — او بیا تشېده.',
          },
          {
            en: 'This page frames the story as route-and-memory, exactly as its source does. Whether today’s herds walk the same line in the same numbers is a question the profile, written in its own time, does not answer — and this library does not answer for it.',
            fa: 'این صفحه داستان را چون راه-و-خاطره قاب می‌کند، دقیقاً چنان‌که منبع‌اش می‌کند. آیا گله‌های امروز همان خط را در همان شمار می‌پیمایند پرسشی است که گزارش، نوشته در زمان خودش، پاسخ نمی‌دهد — و این کتابخانه به جای آن پاسخ نمی‌دهد.',
            ps: 'دا پاڼه کیسه د لار-او-خاطرې په توګه چوکاټوي، کره لکه سرچینه یې چې کوي. ایا د نن رمې هماغه کرښه په هماغه شمېر وهي هغه پوښتنه ده چې راپور، په خپل وخت کې لیکل شوی، ځواب نه ورکوي — او دا کتابتون یې ځای ځواب نه ورکوي.',
          },
        ],
      },
      {
        heading: { en: 'The view from the fortress hill', fa: 'نما از تپهٔ دژ', ps: 'د کلا له غونډۍ منظره' },
        body: [
          {
            en: 'From Qalat’s fortress hill the corridor explains itself: the river below, the road beside it, the town between. The U.S. Army’s own caption for the view calls the fortress “Alexander’s castle” — a name printed here as the caption’s, not as history; no Alexander connection is verified for Qalat, and this library prints none.',
            fa: 'از تپهٔ دژ قلات گذرگاه خود را توضیح می‌دهد: رود زیر، راه کنارش، شهر میان. شرح خود ارتش ایالات متحده برای نما دژ را «قلعهٔ اسکندر» می‌خواند — نامی که اینجا چون از شرح چاپ می‌شود، نه چون تاریخ؛ هیچ پیوند اسکندری برای قلات آزموده نشده، و این کتابخانه هیچ چاپ نمی‌کند.',
            ps: 'د قلات د کلا له غونډۍ دهلیز ځان تشریح کوي: لاندې سیند، څنګ ته یې لار، په منځ کې ښار. د متحده ایالاتو پوځ خپل د منظرې شرح کلا «د سکندر کلا» بولي — هغه نوم چې دلته د شرح په توګه چاپېږي، نه د تاریخ په توګه؛ د قلات لپاره هېڅ سکندري تړاو نه دی تایید شوی، او دا کتابتون هېڅ نه چاپوي.',
          },
          {
            en: 'The trucks took the highway; the herds, in their season, walk the land beside it. A province can be a place people live — or a place the living pass through. Zabul, for centuries, was both.',
            fa: 'کامیون‌ها شاهراه را گرفتند؛ گله‌ها، در فصل‌شان، زمین کنارش را می‌پیمایند. ولایتی می‌تواند جایی باشد که مردم می‌زیند — یا جایی که زندگان از آن می‌گذرند. زابل، قرن‌ها، هر دو بود.',
            ps: 'لاریو لویه لار واخیسته؛ رمې، په خپل موسم کې، د هغې څنګ ځمکه وهي. یو ولایت هغه ځای کېدای شي چې خلک پکې اوسي — یا هغه ځای چې ژوندي ترې اوړي. زابل، پېړۍ، دواړه و.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Zabul “used to be [the] main tracking route and station for Kuchi pastoralists” — the profile’s own past tense, kept here.', fa: 'زابل «راه و ایستگاه اصلی کوچ کوچی‌ها بود» — زمان گذشتهٔ خود گزارش، اینجا نگه‌داشته.', ps: 'زابل «د کوچي څارویو پالونکو اصلي لار او تمځای و» — د راپور خپل تېر وخت، دلته ساتل شوی.' }, source: 'MRRD / RRERS-GRM, Provincial Profile for Zabul Province (§3.3)' },
    ],
    sources: [
      { label: 'MRRD / RRERS-GRM — Provincial Profile for Zabul Province', url: 'https://www.ecoi.net/en/file/local/1057952/1222_1197555566_zabul-provincial-profile.pdf' },
    ],
    credits: [
      'Hero photograph: Tech. Sgt. Efren Lopez (U.S. Air Force) — public domain — via Wikimedia Commons.',
      'Section photograph: Senior Airman Grovert Fuentes-Contreras (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['tarnak-river', 'zabul-karez', 'zabul-orchards'],
  },
  {
    slug: 'haetumant-river',
    sections: [
      {
        heading: { en: 'Land eleven of sixteen', fa: 'سرزمین یازدهم از شانزده', ps: 'له شپاړسو یوولسمه ځمکه' },
        body: [
          {
            en: 'The first chapter of the Videvdād, the Avesta’s book of law, lists sixteen good lands created by Ahura Mazda. The eleventh is Haētumant — the Helmand region, in the identification the Encyclopaedia Iranica’s Avestan Geography lays out. The Helmand is one of the few Afghan rivers named in the Avesta at all.',
            fa: 'فصل نخست ویدوداد، کتاب قانون اوستا، شانزده سرزمین نیک آفریدهٔ اهورامزدا را فهرست می‌کند. یازدهم هئتومنت است — ناحیهٔ هلمند، در یکی‌دانستنی که «جغرافیای اوستایی» دایرةالمعارف ایرانیکا می‌نهد. هلمند یکی از معدود رودهای افغان است که در اوستا اصلاً نام برده شده.',
            ps: 'د ویدېوداد لومړی څپرکی، د اوستا د قانون کتاب، د اهورا مزدا شپاړس جوړې شوې ښې ځمکې لېست کوي. یوولسمه هئتومنت ده — د هلمند ناحیه، په هغه یو بللو کې چې د ایرانیکا «اوستایي جغرافیه» یې ږدي. هلمند له هغو لږو افغان سیندونو څخه دی چې په اوستا کې اصلا نومول شوي دي.',
          },
          {
            en: 'Britannica carries the same thread in short form: the river was “known as Haetumant in the Avesta”. A modern atlas name and a sacred name, for one river.',
            fa: 'بریتانیکا همان رشته را در شکل کوتاه دارد: رود «در اوستا هئتومنت شناخته می‌شد». نام اطلس امروزی و نامی مقدس، برای یک رود.',
            ps: 'بریتانیکا هماغه تار په لنډ ډول لري: سیند «په اوستا کې هئتومنت پېژندل کېده». د نن اطلس نوم او یو سپېڅلی نوم، د یوه سیند لپاره.',
          },
        ],
      },
      {
        heading: { en: 'Nine rivers toward a lake', fa: 'نه رود به سوی دریاچه‌ای', ps: 'یوې جهیل ته نهه سیندونه' },
        body: [
          {
            en: 'The Zamyād Yašt, hymn 19 of the Yashts, gives the region its detailed sacred hydrography (verses 66–77): nine rivers named, flowing toward Lake Kasaoya beneath Mount Uši.δām. It is a map in verse — the oldest text that describes this river system from inside its own world.',
            fa: 'زمیاد یشت، سرود ۱۹ یشت‌ها، به ناحیه آب‌نگاری مقدس پرجزئیاتش را می‌دهد (بندهای ۶۶–۷۷): نه رود نام‌برده، که به سوی دریاچهٔ کسویه زیر کوه اوشی‌دام می‌دوند. نقشه‌ای در نظم است — کهن‌ترین متنی که این نظام رودی را از درون جهان خودش توصیف می‌کند.',
            ps: 'زمیاد یشت، د یشتونو ۱۹ سرود، ناحیې ته یې مفصل سپېڅلی اوبلیک ورکوي (۶۶–۷۷ بندونه): نهه نومول شوي سیندونه، چې د اوشي ډام غر لاندې د کسویه جهیل خوا ته ځي. دا په نظم کې نقشه ده — تر ټولو زوړ متن چې دا سیندي نظام د خپلې نړۍ له دننه بیانوي.',
          },
          {
            en: 'Lake Kasaoya is the Hamun — the great wetland where the Helmand still ends, on the Sistan border. The hymn’s geography and the modern map agree on the shape of the water, three thousand years apart.',
            fa: 'دریاچهٔ کسویه هامون است — تالاب بزرگ آنجا که هلمند هنوز پایان می‌یابد، بر مرز سیستان. جغرافیای سرود و نقشهٔ امروزی بر شکل آب هم‌داستان‌اند، سه هزار سال دور از هم.',
            ps: 'د کسویه جهیل هامون دی — هغه لوی لوند ځای چې هلمند لا هلته پای ته رسېږي، د سیستان پر پوله. د سرود جغرافیه او عصري نقشه د اوبو پر ډول یوه خوله دي، درې زره کاله لرې.',
          },
        ],
      },
      {
        heading: { en: 'The dating, debated honestly', fa: 'تاریخ‌گذاری، صادقانه در بحث', ps: 'نېټه ورکول، په رښتینولۍ بحث شوی' },
        body: [
          {
            en: 'How old is the list? Iranica’s Gnoli dates its composition likely to the 9th–7th centuries BC — and the same source notes that scholars disagree. This page prints the debate, not a single date: the honest claim is that the list is ancient, and that its age is argued over by the people who study it.',
            fa: 'فهرست چقدر کهن است؟ گنولی ایرانیکا ترکیبش را احتمالاً به قرن‌های نهم–هفتم پیش از میلاد تاریخ می‌دهد — و همان منبع یاد می‌کند که دانشمندان اختلاف دارند. این صفحه بحث را چاپ می‌کند، نه تاریخی تنها: ادعای صادقانه این است که فهرست کهن است، و عمرش از سوی کسانی که مطالعه‌اش می‌کنند بحث می‌شود.',
            ps: 'لېست څومره زوړ دی؟ د ایرانیکا ګنولي یې جوړونه کېدای شي نهمې–اوومې مخزېږد پېړیو ته نېټه ورکوي — او هماغه سرچینه یادوي چې پوهان اختلاف لري. دا پاڼه بحث چاپوي، نه یوازې نېټه: رښتینې ادعا دا ده چې لېست زوړ دی، او عمر یې د هغو له خوا بحث کېږي چې څېړي یې.',
          },
          {
            en: 'The modern river’s own story — its course, its dam, its delta — stands elsewhere in this library. This page is only the sacred layer: the discovery that Afghanistan’s longest river was already holy geography when the hymns were young.',
            fa: 'داستان خود رود امروزی — مسیرش، بندش، دلتایش — جای دیگر این کتابخانه ایستاده است. این صفحه تنها لایهٔ مقدس است: کشفی که درازترین رود افغانستان پیش‌تر جغرافیای مقدس بود وقتی سرودها جوان بودند.',
            ps: 'د عصري سیند خپله کیسه — لار یې، بند یې، ډیلټا یې — د دې کتابتون بل ځای ولاړه ده. دا پاڼه یوازې سپېڅلی پوړ دی: هغه موندنه چې د افغانستان تر ټولو اوږد سیند دمخه سپېڅلې جغرافیه وه کله چې سرودونه ځوان وو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Haētumant, the Helmand region, is land #11 in the Videvdād’s list of sixteen districts.', fa: 'هئتومنت، ناحیهٔ هلمند، سرزمین شمارهٔ ۱۱ در فهرست شانزده ناحیهٔ ویدوداد است.', ps: 'هئتومنت، د هلمند ناحیه، د ویدېوداد د شپاړسو ناحیو په لېست کې ۱۱ ځمکه ده.' }, source: 'Encyclopaedia Iranica, “Avestan Geography” (Gnoli)' },
      { text: { en: 'The Zamyād Yašt (19.66–77) names nine rivers of the Helmand region flowing toward Lake Kasaoya.', fa: 'زمیاد یشت (۱۹٫۶۶–۷۷) نه رود ناحیهٔ هلمند را نام می‌برد که به سوی دریاچهٔ کسویه می‌دوند.', ps: 'زمیاد یشت (۱۹٫۶۶–۷۷) د هلمند ناحیې نهه سیندونه نوموي چې د کسویه جهیل خوا ته ځي.' }, source: 'Encyclopaedia Iranica, “Avestan Geography” (Gnoli)' },
      { text: { en: 'Gnoli dates the Avestan list’s composition likely to the 9th–7th c. BC, with scholarly disagreement noted.', fa: 'گنولی ترکیب فهرست اوستایی را احتمالاً به قرن‌های نهم–هفتم پیش از میلاد تاریخ می‌دهد، با اختلاف دانشمندان یادشده.', ps: 'ګنولي د اوستایي لېست جوړونه کېدای شي نهمې–اوومې مخزېږد پېړیو ته نېټه ورکوي، د پوهانو په یاد شوي اختلاف سره.' }, source: 'Encyclopaedia Iranica, “Avestan Geography” (Gnoli)' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Avestan Geography (Gnoli)', url: 'https://www.iranicaonline.org/articles/avestan-geography/' },
      { label: 'Encyclopaedia Britannica — Helmand River', url: 'https://www.britannica.com/place/Helmand-River' },
    ],
    credits: [
      'Hero photograph: Abdul Wali — public domain — via Wikimedia Commons.',
    ],
    related: ['deh-rawood-rivers', 'kajaki-third-turbine', 'charkh-avesta'],
  },
  {
    slug: 'logar-river',
    sections: [
      {
        heading: { en: 'A tributary with a province on it', fa: 'شاخه‌ای با ولایتی بر آن', ps: 'یو مرستیال چې ولایت پرې دی' },
        body: [
          {
            en: 'The Logar River is a tributary of the Kabul River — the Encyclopaedia Iranica’s hydrology of the Kabul network names the Logar among its feeders. But this tributary carries a whole province on its back: Logar is the valley, the river is its spine, and nearly everything in the province stands within sight of its water.',
            fa: 'رود لوگر شاخه‌ای از رود کابل است — آب‌شناسی ایرانیکا از شبکهٔ کابل لوگر را در میان خوراک‌دهندگانش نام می‌برد. اما این شاخه ولایتی کامل را بر پشت دارد: لوگر دره است، رود ستون فقراتش، و تقریباً همه چیز در ولایت در دیدرس آبش ایستاده است.',
            ps: 'د لوګر سیند د کابل سیند مرستیال دی — د کابل شبکې د ایرانیکا اوبلیک لوګر په خپلو خوړونکو کې نوموي. خو دا مرستیال یو بشپړ ولایت پر شا لري: لوګر دره ده، سیند یې ملا ده، او نږدې هر څه په ولایت کې د اوبو په لید کې ولاړ دی.',
          },
          {
            en: 'The ATIS province account gives the valley its measure: the floor lies at about 1,800 to 2,000 metres — a high, green farming valley immediately south of the capital, patchworked with wheat fields, orchards and walled compounds lined with poplars and willows.',
            fa: 'گزارش ولایتی ATIS به دره اندازه‌اش را می‌دهد: کف در نزدیک ۱٬۸۰۰ تا ۲٬۰۰۰ متر خفته است — دره‌ای بلند و سبز و کشتکار بی‌درنگ جنوب پایتخت، تکه‌تکه با کشتزارهای گندم، باغ‌ها و محوطه‌های دیواردار پوشیده با سپیدار و بید.',
            ps: 'د ATIS ولایتي راپور درې ته یې اندازه ورکوي: پوړ په نږدې ۱٬۸۰۰ تر ۲٬۰۰۰ مترو کې پروت دی — یوه لوړه، شنه او کرونکې دره نېغ د پلازمېنې سوېل ته، د غنمو پټیو، باغونو او سپیدار او ولو په دېوال لرونکو انګړونو ټوټه شوې.',
          },
        ],
        image: {
          src: worldMedia('logar-river/s1.webp'),
          caption: { en: 'Boys in the Khoshi valley, 2011 — the Logar river country east of the highway.', fa: 'پسران در درهٔ خوشی، ۲۰۱۱ — سرزمین رود لوگر شرق شاهراه.', ps: 'د خوشي په دره کې هلکان، ۲۰۱۱ — د لویې لارې ختیځ د لوګر سیند ځمکه.' },
          credit: P('SPC Austin Berner (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Boys_in_the_Khoshi_valley_in_Logar_province,_Afghanistan,_stand_for_a_photo_Nov._17,_2011_111117-A-BZ540-050.jpg'),
        },
      },
      {
        heading: { en: 'Seven districts, one valley', fa: 'هفت ولسوالی، یک دره', ps: 'اووه ولسوالۍ، یوه دره' },
        body: [
          {
            en: 'The province the river organises has seven districts, as ATIS lists them: Pul-i-Alam, Mohammad Agha, Baraki Barak, Charkh, Khoshi, Azra and Kharwar. Two of them anchor this library’s deep history — Charkh, the Avesta’s land thirteen, at one end; Kharwar, with the ruins of Kafir Kot, at the other.',
            fa: 'ولایتی که رود سامان می‌دهد هفت ولسوالی دارد، چنان‌که ATIS فهرست می‌کند: پل‌علم، محمدآغه، برکی‌برک، چرخ، خوشی، ازره و خوارور. دو از آنان تاریخ ژرف این کتابخانه را لنگر می‌اندازند — چرخ، سرزمین سیزده اوستا، در یک سر؛ خوارور، با ویرانه‌های کافرکوت، در سر دیگر.',
            ps: 'هغه ولایت چې سیند یې سموي اووه ولسوالۍ لري، لکه ATIS یې لېست کوي: پل علم، محمد آغه، برکي برک، چرخ، خوشي، ازره او خوارور. دوې یې د دې کتابتون ژور تاریخ لنګروي — چرخ، د اوستا دیارلسمه ځمکه، په یوه سر؛ خوارور، د کافر کوټ په کنډوالو، په بل سر.',
          },
          {
            en: 'The capital, Pul-i-Alam, sits on the Kabul–Gardez highway about 65 kilometres — roughly an hour — from Kabul. No province in this harvest lives closer to the capital it feeds.',
            fa: 'مرکز، پل‌علم، بر شاهراه کابل–گردیز نزدیک ۶۵ کیلومتر — تقریباً یک ساعت — از کابل نشسته است. هیچ ولایتی در این برداشت نزدیک‌تر به پایتختی نمی‌زید که سیرش می‌کند.',
            ps: 'مرکز، پل علم، د کابل-ګردېز پر لویه لار نږدې ۶۵ کیلومتره — تقریبا یو ساعت — له کابل څخه ناست دی. په دې حاصل کې هېڅ ولایت هغې پلازمېنې ته نږدې نه اوسي چې مړوي یې.',
          },
        ],
      },
      {
        heading: { en: 'Kabul’s kitchen garden', fa: 'باغچهٔ آشپزخانهٔ کابل', ps: 'د کابل د پخلنځي باغچه' },
        body: [
          {
            en: 'ATIS’s summary line for the valley is the story’s close, and it is quoted in substance: the valley “has long supplied fresh produce to Kabul’s markets”. An hour south of a capital of millions, a green valley at 1,900 metres grows the city’s vegetables, fruit and dairy — and has done for as long as the road has run.',
            fa: 'سطر خلاصهٔ ATIS برای دره پایان داستان است، و در مضمون نقل می‌شود: دره «دیرگاهی است که محصولات تازه به بازارهای کابل می‌رساند». یک ساعت جنوب پایتختی میلیونی، دره‌ای سبز در ۱٬۹۰۰ متر سبزی، میوه و لبنیات شهر را می‌رویاند — و تا آنجا کرده که راه دویده است.',
            ps: 'د ATIS د درې لپاره لنډیز کرښه د کیسې پای دی، او په مضمون نقلېږي: درې «له پخوا د کابل بازارونو ته تازه محصولات رسوي». د میلیونونو پلازمېنې یو ساعت سوېل ته، په ۱٬۹۰۰ مترو کې یوه شنه دره د ښار سبزي، میوه او لبنیات کروي — او هومره یې کړي چې لار ځي.',
          },
          {
            en: 'Unglamorous, essential, and one hour away: that is Logar. The river that feeds Kabul first feeds its own valley — and the valley has never needed to be famous to be indispensable.',
            fa: 'بی‌زرق‌وبرق، ضروری، و یک ساعت دور: این لوگر است. رودی که کابل را سیر می‌کند نخست درهٔ خودش را سیر می‌کند — و دره هرگز نیاز نداشته نام‌آور باشد تا ناگزیر باشد.',
            ps: 'بې ښکلاوو، اړین، او یو ساعت لرې: دا لوګر دی. هغه سیند چې کابل مړوي لومړی خپله دره مړوي — او درې هېڅکله اړتیا نه درلوده مشهوره وي چې اړینه وي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The Logar is a tributary of the Kabul River (Encyclopaedia Iranica, “Hydrology”).', fa: 'لوگر شاخه‌ای از رود کابل است (دایرةالمعارف ایرانیکا، «آب‌شناسی»).', ps: 'لوګر د کابل سیند مرستیال دی (ایرانیکا انسایکلوپیډیا، «اوبلیک»).' }, source: 'Encyclopaedia Iranica, “Hydrology”' },
      { text: { en: 'The valley floor lies at about 1,800–2,000 m; Pul-i-Alam is about 65 km, roughly an hour, from Kabul (ATIS, re-read at build).', fa: 'کف دره در نزدیک ۱٬۸۰۰–۲٬۰۰۰ متر است؛ پل‌علم نزدیک ۶۵ کیلومتر، تقریباً یک ساعت، از کابل است (ATIS، بازخوانده در ساخت).', ps: 'د درې پوړ په نږدې ۱٬۸۰۰–۲٬۰۰۰ مترو کې دی؛ پل علم نږدې ۶۵ کیلومتره، تقریبا یو ساعت، له کابل څخه دی (ATIS، په جوړونه کې بیا لوستل شوی).' }, source: 'ATIS — Logar province page (atis.af/en/logar)' },
      { text: { en: 'Logar’s seven districts: Pul-i-Alam, Mohammad Agha, Baraki Barak, Charkh, Khoshi, Azra, Kharwar (ATIS).', fa: 'هفت ولسوالی لوگر: پل‌علم، محمدآغه، برکی‌برک، چرخ، خوشی، ازره، خوارور (ATIS).', ps: 'د لوګر اووه ولسوالۍ: پل علم، محمد آغه، برکي برک، چرخ، خوشي، ازره، خوارور (ATIS).' }, source: 'ATIS — Logar province page (atis.af/en/logar)' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Hydrology', url: 'https://www.iranicaonline.org/articles/hydrology/' },
      { label: 'ATIS — Logar province', url: 'https://atis.af/en/logar' },
    ],
    credits: [
      'Hero photograph: 1st Lt. John Severns (U.S. Air Force) — public domain — via Wikimedia Commons.',
      'Section photograph: SPC Austin Berner (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['logar-onions', 'charkh-avesta', 'kafir-kot'],
  },
  {
    slug: 'kabul-river-source',
    sections: [
      {
        heading: { en: 'Two birthplaces, both printed', fa: 'دو زادگاه، هر دو چاپ‌شده', ps: 'دوه زېږون ځایونه، دواړه چاپ شوي' },
        body: [
          {
            en: 'The Kabul River — 435 miles, some 700 kilometres of it, per Britannica — begins in Wardak’s north-western mountains. But where exactly? This page prints both of its sources side by side, attributed, because they genuinely differ in wording and this library does not merge what its sources keep apart.',
            fa: 'رود کابل — ۴۳۵ مایل، نزدیک ۷۰۰ کیلومتر از آن، به گفتهٔ بریتانیکا — در کوه‌های شمال‌غربی وردک آغاز می‌شود. اما دقیقاً کجا؟ این صفحه هر دو منبع‌اش را کنار هم چاپ می‌کند، نسبت‌داده‌شده، چون آنان واقعاً در واژگان فرق دارند و این کتابخانه آنچه را منابع‌اش جدا نگه می‌دارند نمی‌آمیزد.',
            ps: 'د کابل سیند — ۴۳۵ میله، نږدې ۷۰۰ کیلومتره یې، د بریتانیکا په وینا — د وردګو په شمال لوېدیځو غرونو کې پیلېږي. خو کره چېرته؟ دا پاڼه خپلې دواړه سرچینې څنګ په څنګ چاپوي، منسوب شوې، ځکه هغه په رښتیا په کلمو کې توپیر لري او دا کتابتون هغه نه ګډوي چې سرچینې یې جلا ساتي.',
          },
          {
            en: 'Britannica: the river rises “in the Sanglākh Range 45 mi (72 km) west of Kabul city”. ATIS: it rises “in the mountains of the north-west near the Unai Pass”, flowing east through Jalrez and the Maidan valley toward the capital. The two ranges are neighbours; the two wordings are both on the record. Choose neither — read both.',
            fa: 'بریتانیکا: رود «در سلسلهٔ سنگلاخ ۴۵ مایل (۷۲ کیلومتر) غرب شهر کابل» برمی‌خیزد. ATIS: «در کوه‌های شمال‌غرب نزدیک گذرگاه اونای» برمی‌خیزد، و شرق از جلریز و درهٔ میدان به سوی پایتخت می‌دود. دو سلسله همسایه‌اند؛ دو واژگان هر دو بر ثبت‌اند. هیچ‌یک را برنگزینید — هر دو را بخوانید.',
            ps: 'بریتانیکا: سیند «د کابل ښار ۴۵ میله (۷۲ کیلومتره) لوېدیځ د سنګلاخ په لړۍ کې» راپورته کېږي. ATIS: هغه «د شمال لوېدیځ په غرونو کې د اونای کوتل ته نږدې» راپورته کېږي، ختیځ د جلریز او میدان درې له لارې پلازمېنې خوا ته ځي. دواړه لړۍ ګاونډۍ دي؛ دواړه کلمې پر ثبت دي. هېڅ یو مه ټاکئ — دواړه ولولئ.',
          },
        ],
        image: {
          src: worldMedia('kabul-river-source/s1.webp'),
          caption: { en: 'A settlement in the Wardak valleys the young river drains.', fa: 'آبادی‌ای در دره‌های وردک که رود جوان خشک می‌کند.', ps: 'د وردګو په درو کې یو کلی چې ځوان سیند یې وچوي.' },
          credit: P('Carl Montgomery', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Settlement_in_Wardak_Province.jpg'),
        },
      },
      {
        heading: { en: 'Both ends of a lifeline', fa: 'هر دو سر یک شریان', ps: 'د یوه شریان دواړه سرونه' },
        body: [
          {
            en: 'So Wardak holds the first chapter of the capital’s river: born as snowmelt in the high north-west, already a working river by Maidan Shahr — watering the apple valley of Jalrez on its way — and still young when it reaches the city whose name it takes.',
            fa: 'پس وردک فصل نخست رود پایتخت را دارد: زاده چون آب برف در بلندی شمال‌غرب، پیش‌تر رودی کاری تا میدان‌شهر — که درهٔ سیب جلریز را در راهش آب می‌دهد — و هنوز جوان وقتی به شهری می‌رسد که نامش را می‌گیرد.',
            ps: 'نو وردګ د پلازمېنې د سیند لومړی څپرکی لري: د لوړ شمال لوېدیځ د واورې اوبو په توګه زېږېدلی، دمخه یو کاري سیند تر میدان ښار پورې — چې په لار کې یې د جلریز د مڼو دره اوبه کوي — او لا ځوان کله چې هغه ښار ته رسېږي چې نوم یې اخلي.',
          },
          {
            en: 'From there the river’s story belongs to other pages of this library: through Kabul, down to Jalalabad, gathering the Kunar, and out at Attock into the Indus. Its last Afghan chapter is as long as its first is high.',
            fa: 'از آنجا داستان رود از آن صفحه‌های دیگر این کتابخانه است: از کابل، پایین تا جلال‌آباد، کنر را گردآورده، و بیرون در اتک به سند. واپسین فصل افغانش چندان دراز است که نخستین‌اش بلند.',
            ps: 'له هغه ځایه د سیند کیسه د دې کتابتون د نورو پاڼو ده: له کابل، ښکته تر جلال آباد، کونړ راټول کړی، او بهر په اټک کې سند ته. وروستی افغان څپرکی یې هومره اوږد دی چې لومړی یې لوړ دی.',
          },
        ],
      },
      {
        heading: { en: 'Snowmelt in every glass', fa: 'آب برف در هر لیوان', ps: 'په هر ګیلاس کې د واورې اوبه' },
        body: [
          {
            en: 'The close is a glass of water. Every glass drawn in Kabul began as snow on Wardak’s ridges — in the Sanglakh, near the Unai, in the high valleys this province keeps. Capitals rarely know their own headwaters. Kabul’s is an hour’s drive west, and it is in this library because the river is.',
            fa: 'پایان لیوانی آب است. هر لیوانی که در کابل کشیده می‌شود چون برف بر ستیغ‌های وردک آغاز شد — در سنگلاخ، نزدیک اونای، در دره‌های بلندی که این ولایت نگه می‌دارد. پایتخت‌ها به ندرت سرچشمه‌های خود را می‌شناسند. از کابل یک ساعت رانندگی غرب است، و در این کتابخانه است چون رود هست.',
            ps: 'پای یو ګیلاس اوبه دي. هر ګیلاس چې په کابل کې راښکل کېږي د وردګو پر څوکو د واورې په توګه پیل شو — په سنګلاخ کې، اونای ته نږدې، په هغو لوړو درو کې چې دا ولایت یې ساتي. پلازمېنې په ندرت خپلې سرچینې پېژني. د کابل یې یو ساعت لوېدیځ موټر چلول دي، او په دې کتابتون کې دی ځکه سیند شته.',
          },
          {
            en: 'A province of two altitudes, as its wool story also tells: orchards below, snowfields above — and between them, the birth of a great river.',
            fa: 'ولایتی از دو ارتفاع، چنان‌که داستان پشم‌اش نیز می‌گوید: باغ‌ها زیر، برف‌زارها بالا — و میان‌شان، زادن رودی بزرگ.',
            ps: 'د دوو لوړوالیو ولایت، لکه د وړیو کیسه یې هم وايي: لاندې باغونه، پورته واوره ځایونه — او په منځ کې یې، د یوه لوی سیند زېږېدنه.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Britannica: the Kabul River is 435 mi (700 km) long, “rising in the Sanglākh Range 45 mi (72 km) west of Kabul city”.', fa: 'بریتانیکا: رود کابل ۴۳۵ مایل (۷۰۰ کیلومتر) دراز است، «خیزان در سلسلهٔ سنگلاخ ۴۵ مایل (۷۲ کیلومتر) غرب شهر کابل».', ps: 'بریتانیکا: د کابل سیند ۴۳۵ میله (۷۰۰ کیلومتره) اوږد دی، «د کابل ښار ۴۵ میله (۷۲ کیلومتره) لوېدیځ د سنګلاخ په لړۍ کې راپورته کېږي».' }, source: 'Encyclopaedia Britannica, “Kabul River”' },
      { text: { en: 'ATIS: the river rises “in the mountains of the north-west near the Unai Pass” and flows east through Jalrez and the Maidan valley.', fa: 'ATIS: رود «در کوه‌های شمال‌غرب نزدیک گذرگاه اونای» برمی‌خیزد و شرق از جلریز و درهٔ میدان می‌دود.', ps: 'ATIS: سیند «د شمال لوېدیځ په غرونو کې د اونای کوتل ته نږدې» راپورته کېږي او ختیځ د جلریز او میدان درې له لارې ځي.' }, source: 'ATIS — Maidan Wardak province page' },
      { text: { en: 'The two source wordings are printed side by side, unmerged — the ranges are neighbours and the sources differ.', fa: 'دو واژگان منبع کنار هم چاپ می‌شوند، نیامیخته — سلسله‌ها همسایه‌اند و منابع فرق دارند.', ps: 'د دوو سرچینو کلمې څنګ په څنګ چاپېږي، نه ګډې شوې — لړۍ ګاونډۍ دي او سرچینې توپیر لري.' }, source: 'Editorial note, after Britannica and ATIS' },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kabul River', url: 'https://www.britannica.com/place/Kabul-River' },
      { label: 'ATIS — Maidan Wardak province', url: 'https://atis.af/en/maidan-wardak' },
    ],
    credits: [
      'Hero photograph: Carl Montgomery — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph: Carl Montgomery — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['maidan-shahr', 'jalrez-apples', 'kunar-river'],
  },

  {
    slug: 'farah-rud',
    sections: [
      {
        heading: { en: 'From the Band-e Bayan', fa: 'از بند بیان', ps: 'له بند بیان څخه' },
        body: [
          {
            en: 'The Farah Rud rises on the southern slopes of the Band-e Bayan Range and flows south-west, past the town of Farah that took its name, for 350 miles (560 km) before it gives out.',
            fa: 'فراه‌رود از دامنه‌های جنوبی سلسلهٔ بند بیان برمی‌خیزد و جنوب‌غرب روان می‌شود، از کنار شهر فراه که نامش را گرفت می‌گذرد، و ۳۵۰ مایل (۵۶۰ کیلومتر) می‌رود پیش از آن‌که تمام شود.',
            ps: 'فراه رود د بند بیان لړۍ په سوېلي لمنو کې راټوکېږي او سوېل لوېدیځ بهېږي، د فراه ښار تر څنګ تېرېږي چې نوم یې ترې واخیست، او ۳۵۰ میله (۵۶۰ کیلومتره) ځي مخکې له دې چې وچ شي.',
          },
          {
            en: 'Its end is not a sea or a lake but the Helmand swamps of Sistan, on the Iranian border — the same border wetlands the Helmand itself dies into.',
            fa: 'پایانش دریا یا دریاچه نیست بل مرداب‌های هلمند سیستان است، بر مرز ایران — همان تالاب‌های مرزی که هلمند خود در آن‌ها می‌میرد.',
            ps: 'پای یې سمندر یا جهیل نه دی بلکې د سیستان د هلمند ډنډونه دي، د ایران پر پوله — هماغه سرحدي لمدې ځمکې چې هلمند خپله پکې مري.',
          },
        ],
      },
      {
        heading: { en: 'A river of seasons', fa: 'رود فصل‌ها', ps: 'د موسمونو سیند' },
        body: [
          {
            en: 'Britannica\'s account stresses how much the river changes: its flow fluctuates greatly, and in the spring flooding it sometimes cannot be crossed at all. The 1958 bridge at Farah town was a small national event for a reason.',
            fa: 'گزارش بریتانیکا بر این تأکید دارد که رود چه اندازه دگرگون می‌شود: جریانش سخت نوسان می‌کند، و در سیلاب بهاری گاه اصلاً نمی‌توان از آن گذشت. پل ۱۹۵۸ در شهر فراه بی‌دلیل رویدادی ملی نبود.',
            ps: 'د برېټانیکا راپور ټینګار کوي چې سیند څومره بدلېږي: بهېدل یې ډېر نوسان کوي، او په پسرلني سېلاب کې کله کله هېڅ ترې نه شي تېرېدای. په ۱۹۵۸ کې د فراه ښار پول بې دلیله ملي پېښه نه وه.',
          },
          {
            en: 'Along much of its length, the valley is irrigated — fields taking water from a river that cannot be relied on twice in the same year, in one of the driest corners of the country.',
            fa: 'در بخش بزرگی از درازایش، دره آبیاری می‌شود — کشتزارهایی که از رودی آب می‌گیرند که در یک سال دو بار نمی‌توان بر آن تکیه کرد، در یکی از خشک‌ترین گوشه‌های کشور.',
            ps: 'د خپل اوږدوالي په ډېره برخه کې، دره اوبېږي — پټي چې له یوه سیند څخه اوبه اخلي چې په یوه کال کې دوه ځله پرې باور نه شي کېدای، د هېواد په یوه تر ټولو وچو ګوټونو کې.',
          },
        ],
      },
      {
        heading: { en: 'The town\'s river', fa: 'رود شهر', ps: 'د ښار سیند' },
        body: [
          {
            en: 'Farah town\'s whole history runs on this water: Phrada\'s fields, the caravan stop, the modern bridge. When the river floods, the town is cut off; when it fails, the town thirsts.',
            fa: 'تمام تاریخ شهر فراه بر این آب می‌گردد: کشتزارهای فرادا، ایستگاه کاروان، پل امروزی. وقتی رود سیلاب می‌کند، شهر بریده می‌شود؛ وقتی ناکام می‌ماند، شهر تشنه می‌ماند.',
            ps: 'د فراه ښار ټول تاریخ پر دې اوبو څرخي: د فراډا پټي، د کاروان تمځای، نننی پول. کله چې سیند سېلاب کوي، ښار پرې کېږي؛ کله چې ناکامېږي، ښار تږی کېږي.',
          },
          {
            en: 'No freely licensed photograph of the river itself was verified for this page — the hero shows the province it waters, and says so. The river keeps its privacy a little longer.',
            fa: 'هیچ عکس آزاد تأییدشده‌ای از خود رود برای این صفحه یافت نشد — عکس اصلی ولایتی را نشان می‌دهد که رود آبش می‌دهد، و همان را می‌گوید. رود کمی دیگر خلوتش را نگه می‌دارد.',
            ps: 'د سیند خپله هېڅ تایید شوی وړیا انځور دې پاڼې ته ونه موندل شو — اصلي انځور هغه ولایت ښيي چې سیند یې اوبوي، او هماغه وايي. سیند خپل خلوت لږ نور ساتي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Farah Rud flows 350 miles (560 km) from the Band-e Bayan Range to the Helmand swamps of Sistan.',
          fa: 'فراه‌رود ۳۵۰ مایل (۵۶۰ کیلومتر) از سلسلهٔ بند بیان تا مرداب‌های هلمند سیستان جریان دارد.',
          ps: 'فراه رود ۳۵۰ میله (۵۶۰ کیلومتره) د بند بیان له لړۍ څخه د سیستان تر هلمند ډنډونو پورې بهېږي.',
        },
        source: 'Encyclopaedia Britannica — “Farāh River”',
      },
      {
        text: {
          en: 'Its flow fluctuates greatly; spring flooding sometimes makes it impassable.',
          fa: 'جریانش سخت نوسان می‌کند؛ سیلاب بهاری گاه آن را ناگذر می‌سازد.',
          ps: 'بهېدل یې ډېر نوسان کوي؛ پسرلنی سېلاب کله کله هغه ناتېرېدونکی کوي.',
        },
        source: 'Encyclopaedia Britannica — “Farāh River”',
      },
      {
        text: {
          en: 'Irrigation is practised along much of the river\'s length.',
          fa: 'در بخش بزرگی از درازای رود آبیاری انجام می‌شود.',
          ps: 'د سیند د اوږدوالي په ډېره برخه کې اوبولګول کېږي.',
        },
        source: 'Encyclopaedia Britannica — “Farāh River”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — “Farāh River”' },
    ],
    credits: [
      'Hero photograph: Sgt. Aaron Rooks (U.S. Marine Corps) — Public domain — via Wikimedia Commons. A Farah province scene; no verified photograph of the river itself is freely licensed.',
    ],
    related: ['farah-phrada', 'haetumant-river', 'zaranj-and-yaqub'],
  },
  {
    slug: 'sheberghan-gas',
    sections: [
      {
        heading: { en: 'Gas under the plain', fa: 'گاز زیر دشت', ps: 'د ډاګ لاندې ګاز' },
        body: [
          {
            en: 'Northern Afghanistan\'s hydrocarbon production, the World Bank\'s mineral-sector account states in one sentence, consists of natural gas from the Sheberghan area and very limited oil from Sar-i-Pol. That sentence is the north\'s whole energy map: one gas town, one oil town.',
            fa: 'تولید هیدروکربن شمال افغانستان، گزارش بخش معدن بانک جهانی در یک جمله می‌گوید، گاز طبیعی ناحیهٔ شبرغان است و نفت بسیار محدود سرپل. آن جمله تمام نقشهٔ انرژی شمال است: یک شهر گاز، یک شهر نفت.',
            ps: 'د شمالي افغانستان د هایدروکاربن تولید، د نړیوال بانک د کانونو برخې راپور په یوه جمله کې وايي، د شبرغان سیمې طبیعي ګاز دی او د سرپل ډېر محدود تېل. هغه جمله د شمال د انرژۍ ټوله نقشه ده: یو د ګازو ښار، یو د تېلو ښار.',
          },
          {
            en: 'The fields were found and developed in the Soviet era. Three of them have names in the engineering record: Jarquduq, Khoja Gogerdak and Yatimtaq, all within about twenty miles of Sheberghan.',
            fa: 'میدان‌ها در دوران شوروی یافت و ساخته شدند. سه‌تای آن‌ها در اسناد مهندسی نام دارند: جرقودوق، خواجه گوگردک و یتیم‌تاق، همه در حدود بیست مایلی شبرغان.',
            ps: 'ډاګونه په شوروي دوره کې وموندل شول او جوړ شول. درې یې په انجینرۍ اسنادو کې نومونه لري: جرقودوق، خواجه ګوګردک او یتیم تاق، ټول د شبرغان شاوخوا شل میله دننه.',
          },
        ],
      },
      {
        heading: { en: 'The peak and the shut-in', fa: 'اوج و بستن چاه‌ها', ps: 'اوج او د څاګانو بندېدل' },
        body: [
          {
            en: 'At the late-1970s peak, the Society of Petroleum Engineers\' account records, the fields produced about ten million cubic metres a day, and the majority of the gas was exported north, into the Soviet Union. A blowout at Yatimtaq in 1962 burned for about three years.',
            fa: 'در اوج پایان دههٔ ۱۹۷۰، گزارش انجمن مهندسان نفت ثبت می‌کند، میدان‌ها روزی حدود ده میلیون متر مکعب تولید می‌کردند، و بیشتر گاز شمال، به شوروی، صادر می‌شد. فورانی در یتیم‌تاق در ۱۹۶۲ حدود سه سال سوخت.',
            ps: 'د ۱۹۷۰ لسیزې په وروستي اوج کې، د نفتو انجینرانو ټولنې راپور ثبتوي، ډاګونو ورځ شاوخوا لس میلیونه متر مکعب تولیدول، او ډېری ګاز شمال ته، شوروي ته، صادرېده. په یتیم تاق کې په ۱۹۶۲ کې یوه فوران شاوخوا درې کاله وسوځېد.',
          },
          {
            en: 'When the Soviets left in 1989, the same account says, they shut in the producing wells and took most of the records with them. The fields have worked at a fraction of their peak since — gas for the Sheberghan power plant and the Mazar-i-Sharif fertiliser plant, when the wells allow.',
            fa: 'وقتی شوروی در ۱۹۸۹ رفت، همان گزارش می‌گوید، چاه‌های تولیدی را بستند و بیشتر اسناد را با خود بردند. میدان‌ها از آن پس در بخشی از اوجشان کار کرده‌اند — گاز برای نیروگاه شبرغان و کارخانهٔ کود مزار شریف، وقتی چاه‌ها اجازه دهند.',
            ps: 'کله چې شورویان په ۱۹۸۹ کې لاړل، هماغه راپور وايي، تولیدي څاګانې یې بندې کړې او ډېری اسناد یې له ځان سره یووړل. ډاګونه له هغه راهیسې د خپل اوج په یوه برخه کار کوي — د شبرغان د برېښنا فابریکې او د مزار شریف د سرې فابریکې لپاره ګاز، کله چې څاګانې اجازه ورکړي.',
          },
        ],
        image: {
          src: worldMedia('sheberghan-gas/s1.webp'),
          caption: { en: 'A building in a Sheberghan park, 1970s.', fa: 'ساختمانی در پارکی در شبرغان، دههٔ ۱۹۷۰.', ps: 'په شبرغان کې په یوه پارک کې یوه ودانۍ، ۱۹۷۰ لسیزه.' },
          credit: P('Marek Bero', 'CC BY-SA 3.0 pl', 'https://commons.wikimedia.org/wiki/File:Budynek_w_parku_-_Szeberghan_-_002500n.jpg'),
        },
      },
      {
        heading: { en: 'The assessment years', fa: 'سال‌های ارزیابی', ps: 'د ارزونې کلونه' },
        body: [
          {
            en: 'In May 2006, Geotimes reported the USGS–Afghan assessment on the ground at the Jarkaduk field near Sheberghan — geologists re-measuring a resource the shut-in wells had kept unproven for a generation. The assessment\'s undiscovered-resource figures are estimates, and this page does not print them.',
            fa: 'در می ۲۰۰۶، جیوتایمز گزارش داد که ارزیابی USGS و افغان بر زمین در میدان جرقودوق نزدیک شبرغان است — زمین‌شناسانی که منبعی را از نو می‌سنجیدند که چاه‌های بسته نسلی آن را ناسنجیده نگه داشته بود. ارقام منابع کشف‌نشدهٔ ارزیابی برآوردند، و این صفحه چاپشان نمی‌کند.',
            ps: 'په ۲۰۰۶ مې کې، جیوټایمز راپور ورکړ چې د USGS او افغان ارزونه د شبرغان نږدې د جرقودوق په ډاګ کې پر ځمکه ده — ځمکپوهان یوه سرچینه بیا اندازه کوي چې بندو څاګانو یو نسل ناسنجولې ساتلې وه. د ارزونې د نه موندل شوو سرچینو شمېرې اټکلونه دي، او دا پاڼه یې نه چاپوي.',
          },
          {
            en: 'What stands is simpler and older: gas was found here, piped north in quantity, shut in at a war\'s end, and still burns in the north\'s power and fertiliser. Sheberghan is the country\'s gas address.',
            fa: 'آنچه برجاست ساده‌تر و کهن‌تر است: گاز اینجا یافت شد، به‌شمار شمال لوله شد، در پایان جنگی بسته شد، و هنوز در برق و کود شمال می‌سوزد. شبرغان نشانی گاز کشور است.',
            ps: 'هغه څه چې پاتې دي ساده او زاړه دي: ګاز دلته وموندل شو، په شمېر شمال ته نل شو، د یوې جګړې په پای کې بند شو، او لا د شمال په برېښنا او سره کې سوځي. شبرغان د هېواد د ګازو پته ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Afghan hydrocarbon production is Sheberghan-area natural gas plus very limited Sar-i-Pol oil.',
          fa: 'تولید هیدروکربن افغانستان گاز طبیعی ناحیهٔ شبرغان است و نفت بسیار محدود سرپل.',
          ps: 'د افغانستان د هایدروکاربن تولید د شبرغان سیمې طبیعي ګاز دی او د سرپل ډېر محدود تېل.',
        },
        source: 'World Bank — Afghanistan mineral sector documentation (25 November 2011)',
      },
      {
        text: {
          en: 'Three developed fields — Jarquduq, Yatimtaq and Khvajeh Gogerdag — stand near Sheberghan; at the late-1970s peak they produced about 10 million cubic metres a day, most of it exported north.',
          fa: 'سه میدان ساخته‌شده — جرقودوق، یتیم‌تاق و خواجه گوگردک — نزدیک شبرغان‌اند؛ در اوج پایان دههٔ ۱۹۷۰ روزی حدود ۱۰ میلیون متر مکعب تولید می‌کردند، بیشترش صادر به شمال.',
          ps: 'درې جوړ شوي ډاګونه — جرقودوق، یتیم تاق او خواجه ګوګردک — شبرغان ته نږدې دي؛ د ۱۹۷۰ لسیزې په وروستي اوج کې یې ورځ شاوخوا ۱۰ میلیونه متر مکعب تولیدول، ډېری یې شمال ته صادرېدل.',
        },
        source: 'Society of Petroleum Engineers — Afghanistan gas sector paper',
      },
      {
        text: {
          en: 'In 2006 the USGS–Afghan assessment was working at the Jarkaduk field near Sheberghan.',
          fa: 'در ۲۰۰۶ ارزیابی USGS و افغان در میدان جرقودوق نزدیک شبرغان کار می‌کرد.',
          ps: 'په ۲۰۰۶ کې د USGS او افغان ارزونه د شبرغان نږدې د جرقودوق په ډاګ کې کار کاوه.',
        },
        source: 'Geotimes (May 2006)',
      },
    ],
    sources: [
      { label: 'World Bank — Afghanistan mineral sector documentation (25 November 2011)' },
      { label: 'Society of Petroleum Engineers — Afghanistan gas sector paper' },
      { label: 'Geotimes (May 2006)' },
    ],
    credits: [
      'Hero photograph: U.S. Embassy Kabul — Public domain — via Wikimedia Commons.',
      'Section photograph: Marek Bero — CC BY-SA 3.0 pl — via Wikimedia Commons.',
    ],
    related: ['sar-e-pol-oil-1938', 'yemshi-tepe', 'guzgan-farighunids'],
  },
  {
    slug: 'sar-e-pol-oil-1938',
    sections: [
      {
        heading: { en: 'Geologists in the north', fa: 'زمین‌شناسان در شمال', ps: 'په شمال کې ځمکپوهان' },
        body: [
          {
            en: 'In the 1930s an exploration company\'s geologists surveyed northern Afghanistan and reported a promising area near Sar-i-Pul — sixty-five miles south-west of Balkh, and about the same distance north-east of Maimana, in the file the India Office kept.',
            fa: 'در دههٔ ۱۹۳۰ زمین‌شناسان شرکتی کاوشگر شمال افغانستان را پیمودند و ناحیه‌ای امیدبخش نزدیک سرپل گزارش دادند — شصت‌وپنج مایل جنوب‌غرب بلخ، و حدود همان فاصله شمال‌شرق میمنه، در پرونده‌ای که دفتر هند نگه می‌داشت.',
            ps: 'په ۱۹۳۰ لسیزه کې د یوه پلټونکي شرکت ځمکپوهانو شمالي افغانستان وڅېړه او سرپل ته نږدې یې یوه هیله بښونکې سیمه راپور کړه — پنځه شپېته میله د بلخ سوېل لوېدیځ ته، او شاوخوا هماغه واټن د میمنې شمال ختیځ ته، په هغه دوسیه کې چې د هند دفتر ساتله.',
          },
          {
            en: 'Promising was as far as it went. A survey is not a well, and the next step — test drilling — needed Kabul\'s permission.',
            fa: 'امیدبخش همان‌جا ماند که بود. پیمایش چاه نیست، و گام بعدی — حفاری آزمایشی — اجازهٔ کابل را می‌خواست.',
            ps: 'هیله بښونکې هماغلته پاتې شوه چې وه. سروې څاه نه ده، او بل ګام — ازمایښتي برمه کول — د کابل اجازې ته اړتیا درلوده.',
          },
        ],
      },
      {
        heading: { en: 'The refusal', fa: 'رد', ps: 'رد' },
        body: [
          {
            en: 'The Afghan Government refused to allow test wells in the northern territory. The file, preserved in the Qatar Digital Library, records the end plainly: refused the wells, the company abandoned its concession in June 1938.',
            fa: 'دولت افغانستان اجازهٔ چاه‌های آزمایشی در سرزمین شمالی را رد کرد. پرونده، که در کتابخانهٔ دیجیتال قطر نگه داشته می‌شود، پایان را ساده ثبت می‌کند: با رد چاه‌ها، شرکت در جون ۱۹۳۸ امتیازش را رها کرد.',
            ps: 'افغان حکومت په شمالي خاوره کې د ازمایښتي څاګانو اجازه رد کړه. دوسیه، چې د قطر په ډیجیټل کتابتون کې ساتل کېږي، پای په ساده ډول ثبتوي: د څاګانو په رد سره، شرکت په جون ۱۹۳۸ کې خپل امتیاز پرېښود.',
          },
          {
            en: 'The north kept its oil unproven for another seventy years. The World Bank\'s modern account still describes Sar-i-Pol\'s production as very limited — the 1938 promise was real, and it stayed small.',
            fa: 'شمال نفتش را هفتاد سال دیگر ناسنجیده نگه داشت. گزارش امروزی بانک جهانی هنوز تولید سرپل را بسیار محدود می‌خواند — وعدهٔ ۱۹۳۸ راست بود، و کوچک ماند.',
            ps: 'شمال خپل تېل اویا نور کاله ناسنجولي وساتل. د نړیوال بانک نننی راپور لا د سرپل تولید ډېر محدود بولي — د ۱۹۳۸ ژمنه رښتیا وه، او کوچنۍ پاتې شوه.',
          },
        ],
      },
      {
        heading: { en: 'A file, not a field', fa: 'پرونده‌ای، نه میدانی', ps: 'یوه دوسیه، نه یو ډاګ' },
        body: [
          {
            en: 'Sar-e Pol\'s oil story begins, unusually, with a refusal — a province whose underground wealth was surveyed, reported and deliberately left alone. The Amu Darya fields near the river would be drilled generations later, by other hands; that story is held in the research bank until it can be told from opened sources.',
            fa: 'داستان نفت سرپل، به‌گونه‌ای نادر، با رد آغاز می‌شود — ولایتی که ثروت زیرزمینی‌اش پیموده، گزارش و آگاهانه تنها گذاشته شد. میدان‌های آمودریا نزدیک رود نسل‌ها بعد، به دست دیگران، حفر شدند؛ آن داستان در بانک پژوهش می‌ماند تا از منابع گشوده گفته شود.',
            ps: 'د سرپل د تېلو کیسه، په نادره توګه، په یوه رد سره پیلېږي — یو ولایت چې ځمکلاندې شتمني یې وڅېړل شوه، راپور شوه او په شعوري توګه یواځې پرېښودل شوه. سیند ته نږدې د امو دریا ډاګونه نسلونه وروسته، د نورو په لاسونو، وبرمه شول؛ هغه کیسه د څېړنې په بانک کې پاتې کېږي تر څو له پرانیستل شوو سرچینو وویل شي.',
          },
          {
            en: 'What the town has instead is its place in the old Guzgan — the Farighunids\' region — and a single surveyed promise from 1938, kept in a file in London and Doha.',
            fa: 'آنچه شهر به جایش دارد جایگاهش در گوزگان کهن است — ناحیهٔ فریغونیان — و وعده‌ای پیموده از ۱۹۳۸، نگه‌داشته در پرونده‌ای در لندن و دوحه.',
            ps: 'هغه څه چې ښار یې پر ځای لري په زاړه ګوزګان کې یې ځای دی — د فریغونیانو سیمه — او له ۱۹۳۸ څخه یوه څېړل شوې ژمنه، په لندن او دوحه کې په یوه دوسیه کې ساتل شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Company geologists found a promising area near Sar-i-Pul, 65 miles south-west of Balkh.',
          fa: 'زمین‌شناسان شرکت ناحیه‌ای امیدبخش نزدیک سرپل یافتند، ۶۵ مایل جنوب‌غرب بلخ.',
          ps: 'د شرکت ځمکپوهانو سرپل ته نږدې یوه هیله بښونکې سیمه ومونده، ۶۵ میله د بلخ سوېل لوېدیځ ته.',
        },
        source: 'Qatar Digital Library — India Office file Coll 30/216',
      },
      {
        text: {
          en: 'The Afghan Government refused test wells in the northern territory.',
          fa: 'دولت افغانستان چاه‌های آزمایشی در سرزمین شمالی را رد کرد.',
          ps: 'افغان حکومت په شمالي خاوره کې ازمایښتي څاګانې رد کړې.',
        },
        source: 'Qatar Digital Library — India Office file Coll 30/216',
      },
      {
        text: {
          en: 'The company abandoned its concession in June 1938.',
          fa: 'شرکت در جون ۱۹۳۸ امتیازش را رها کرد.',
          ps: 'شرکت په جون ۱۹۳۸ کې خپل امتیاز پرېښود.',
        },
        source: 'Qatar Digital Library — India Office file Coll 30/216',
      },
    ],
    sources: [
      { label: 'Qatar Digital Library — India Office file Coll 30/216' },
    ],
    credits: [
      'Hero photograph: Alizi — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['sheberghan-gas', 'guzgan-farighunids', 'maymana-khanate'],
  },
  {
    slug: 'upper-helmand-daykundi',
    sections: [
      {
        heading: { en: 'Born in the Baba Mountains', fa: 'زادهٔ کوه بابا', ps: 'د بابا په غرونو کې زېږېدلی' },
        body: [
          {
            en: 'The Helmand — at some 715 miles (1,150 km) the longest river in Afghanistan, in Britannica\'s measure — rises in the Baba Mountains about fifty miles (80 km) west of Kabul. Its first provinces are the high ones: it gathers itself in the mountains and crosses Daykundi young, on its long south-west road.',
            fa: 'هلمند — با حدود ۷۱۵ مایل (۱۱۵۰ کیلومتر) طولانی‌ترین رود افغانستان، به اندازهٔ بریتانیکا — در کوه بابا حدود پنجاه مایل (۸۰ کیلومتر) غرب کابل برمی‌خیزد. نخستین ولایت‌هایش بلندها‌یند: در کوهستان گرد می‌آید و جوان از دایکندی می‌گذرد، بر راه دراز جنوب‌غربش.',
            ps: 'هلمند — په شاوخوا ۷۱۵ میله (۱۱۵۰ کیلومتره) کې د افغانستان تر ټولو اوږد سیند، د برېټانیکا په اندازه — د بابا په غرونو کې د کابل شاوخوا پنځوس میله (۸۰ کیلومتره) لوېدیځ ته راټوکېږي. لومړي ولایتونه یې لوړ دي: په غرونو کې راټولېږي او ځوان له دایکندي تېرېږي، پر خپله اوږده سوېل لوېدیځه لار.',
          },
          {
            en: 'A record is claimed for it — the country\'s longest river — and it is printed here the way Britannica prints it: as the reference book\'s measurement, not as a boast.',
            fa: 'رکوردی برایش ادعا می‌شود — طولانی‌ترین رود کشور — و اینجا همان‌گونه چاپ می‌شود که بریتانیکا چاپش می‌کند: به‌سان اندازهٔ کتاب مرجع، نه لاف.',
            ps: 'یوه رېکارډ ورته ادعا کېږي — د هېواد تر ټولو اوږد سیند — او دلته هماغسې چاپېږي لکه برېټانیکا یې چې چاپوي: د مرجع کتاب د اندازې په توګه، نه د لاف په توګه.',
          },
        ],
      },
      {
        heading: { en: 'A basin of 100,000 square miles', fa: 'حوضه‌ای از ۱۰۰۰۰۰ مایل مربع', ps: 'د ۱۰۰۰۰۰ مربع میلو یوه حوزه' },
        body: [
          {
            en: 'With its tributaries, the Helmand drains more than 100,000 square miles — a basin that takes in the whole south-west of the country before the river ends, far below Daykundi, in the saline seasonal lakes of the Sistan depression.',
            fa: 'هلمند با شاخه‌هایش بیش از ۱۰۰۰۰۰ مایل مربع را زهکشی می‌کند — حوضه‌ای که تمام جنوب‌غرب کشور را در بر می‌گیرد پیش از آن‌که رود، بسیار پایین‌تر از دایکندی، در دریاچه‌های شور فصلی فرورفتگی سیستان پایان یابد.',
            ps: 'هلمند له خپلو څانګو سره له ۱۰۰۰۰۰ مربع میلو ډېر اوبه کوي — یوه حوزه چې د هېواد ټول سوېل لوېدیځ رانغاړي مخکې له دې چې سیند، له دایکندي ډېر لاندې، د سیستان د ژورې ځمکې په مالګینو موسمي جهیلونو کې پای ته ورسېږي.',
          },
          {
            en: 'Daykundi\'s share of the river is the young share: cold, fast water between high villages, before the dams and canals of the lower course. The province\'s almond story and its capital\'s story both live on these headwaters.',
            fa: 'سهم دایکندی از رود سهم جوان است: آبی سرد و تند میان روستاهای بلند، پیش از بندها و کانال‌های مسیر پایین. داستان بادام ولایت و داستان پایتختش هر دو بر این سرآب‌ها زندگی می‌کنند.',
            ps: 'د سیند د دایکندي برخه ځوانه برخه ده: د لوړو کلیو تر منځ سړې، تېزې اوبه، د لاندې لارې له بندونو او کانالونو مخکې. د ولایت د بادامو کیسه او د پلازمېنې کیسه یې دواړې پر دې سراوبو ژوند کوي.',
          },
        ],
      },
      {
        heading: { en: 'The river leaves the mountains', fa: 'رود کوهستان را ترک می‌کند', ps: 'سیند غرونه پرېږدي' },
        body: [
          {
            en: 'Below Daykundi the Helmand passes into Uruzgan — the two-river country of Deh Rawood, told on this site — and on toward the Kajaki dam and the plains of its own province. The longest journey in Afghan geography begins as a mountain stream a province away from the capital.',
            fa: 'پایین‌تر از دایکندی هلمند به ارزگان می‌رسد — سرزمین دو رود دهراوود، که در این سایت گفته شده — و پیش‌تر به سوی بند کجکی و دشت‌های ولایت خودش. درازترین سفر جغرافیای افغان به‌سان جویباری کوهستانی یک ولایت دور از پایتخت آغاز می‌شود.',
            ps: 'له دایکندي لاندې هلمند ارزګان ته رسېږي — د دهراود دوه سینده خاوره، چې په دې سایټ کې ویل شوې — او وړاندې د کجکي بند او د خپل ولایت ډاګونو ته. د افغان جغرافیې تر ټولو اوږد سفر د پلازمېنې یوه ولایت لرې د غرني ویالې په توګه پیلېږي.',
          },
          {
            en: 'For Daykundi, the river is the road out: its valley is the province\'s line to the lowlands, followed by paths long before it was followed by maps.',
            fa: 'برای دایکندی، رود راه بیرون است: دره‌اش خط ولایت به سوی پست‌زمین‌هاست، راه‌هایی آن را دنبال کرده‌اند دیر پیش از آن‌که نقشه‌ها دنبالش کنند.',
            ps: 'د دایکندي لپاره، سیند د وتلو لار ده: دره یې ټیټو ځمکو ته د ولایت کرښه ده، لارو هغه تعقیب کړی دی ډېر مخکې له دې چې نقشو تعقیب کړی وي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Helmand is some 715 miles (1,150 km) long — the longest river in Afghanistan.',
          fa: 'هلمند حدود ۷۱۵ مایل (۱۱۵۰ کیلومتر) درازا دارد — طولانی‌ترین رود افغانستان.',
          ps: 'هلمند شاوخوا ۷۱۵ میله (۱۱۵۰ کیلومتره) اوږد دی — د افغانستان تر ټولو اوږد سیند.',
        },
        source: 'Encyclopaedia Britannica — “Helmand River”',
      },
      {
        text: {
          en: 'It rises in the Baba Mountains about 50 miles (80 km) west of Kabul.',
          fa: 'در کوه بابا حدود ۵۰ مایل (۸۰ کیلومتر) غرب کابل برمی‌خیزد.',
          ps: 'د بابا په غرونو کې د کابل شاوخوا ۵۰ میله (۸۰ کیلومتره) لوېدیځ ته راټوکېږي.',
        },
        source: 'Encyclopaedia Britannica — “Helmand River”',
      },
      {
        text: {
          en: 'With its tributaries it drains over 100,000 square miles, ending in the saline lakes of the Sistan depression.',
          fa: 'با شاخه‌هایش بیش از ۱۰۰۰۰۰ مایل مربع را زهکشی می‌کند و در دریاچه‌های شور فرورفتگی سیستان پایان می‌یابد.',
          ps: 'له خپلو څانګو سره له ۱۰۰۰۰۰ مربع میلو ډېر اوبه کوي او د سیستان د ژورې ځمکې په مالګینو جهیلونو کې پای ته رسېږي.',
        },
        source: 'Encyclopaedia Britannica — “Helmand River”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — “Helmand River”' },
    ],
    credits: [
      'Hero photograph: ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons. People of Daykundi, 2009.',
    ],
    related: ['nili-capital', 'deh-rawood-rivers', 'haetumant-river'],
  },

];
